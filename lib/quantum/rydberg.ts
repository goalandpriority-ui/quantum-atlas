/* Rydberg blockade, the pi - 2pi - pi controlled-phase gate with decay, and
   array statistics for neutral-atom processors. Frequencies given as f (cycles
   per microsecond, i.e. MHz) are converted to angular units 2 pi f rad/us. */

export const twoPi = 2 * Math.PI;

type CM = { re: number[][]; im: number[][] };
const zeros = (n: number): number[][] => Array.from({ length: n }, () => new Array(n).fill(0));
const eye = (n: number): CM => { const re = zeros(n); for (let i = 0; i < n; i++) re[i][i] = 1; return { re, im: zeros(n) }; };
function mul(a: CM, b: CM): CM {
  const n = a.re.length, re = zeros(n), im = zeros(n);
  for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) {
    const ar = a.re[i][k], ai = a.im[i][k];
    if (ar === 0 && ai === 0) continue;
    for (let j = 0; j < n; j++) { re[i][j] += ar * b.re[k][j] - ai * b.im[k][j]; im[i][j] += ar * b.im[k][j] + ai * b.re[k][j]; }
  }
  return { re, im };
}
/* exp(M) by scaling and squaring with a Taylor series. */
function expm(M: CM): CM {
  const n = M.re.length;
  let nrm = 0;
  for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < n; j++) s += Math.hypot(M.re[i][j], M.im[i][j]); nrm = Math.max(nrm, s); }
  let sq = 0;
  while (nrm > 0.4) { nrm /= 2; sq++; }
  const f = Math.pow(2, -sq);
  const A: CM = { re: M.re.map((r) => r.map((x) => x * f)), im: M.im.map((r) => r.map((x) => x * f)) };
  let term = eye(n), sum = eye(n);
  for (let k = 1; k <= 16; k++) {
    term = mul(term, A);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { term.re[i][j] /= k; term.im[i][j] /= k; sum.re[i][j] += term.re[i][j]; sum.im[i][j] += term.im[i][j]; }
  }
  for (let s = 0; s < sq; s++) sum = mul(sum, sum);
  return sum;
}
/* exp(-i t (H - i G/2)) with real symmetric H and real diagonal decay rates G. */
function propagator(H: number[][], G: number[], t: number): CM {
  const n = H.length;
  const re = zeros(n), im = zeros(n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) im[i][j] = -t * H[i][j];
  for (let i = 0; i < n; i++) re[i][i] = -t * G[i] / 2;
  return expm({ re, im });
}

/* Two atoms, global resonant drive, interaction V on the doubly excited state.
   Symmetric subspace {gg, W, rr}. Returns populations at the given times. */
export function blockadeEvolve(vOverOmega: number, times: number[]): { gg: number[]; w: number[]; rr: number[] } {
  const a = Math.SQRT1_2;
  const H = [[0, a, 0], [a, 0, a], [0, a, vOverOmega]];
  const out = { gg: [] as number[], w: [] as number[], rr: [] as number[] };
  for (const t of times) {
    const U = propagator(H, [0, 0, 0], t);
    out.gg.push(U.re[0][0] ** 2 + U.im[0][0] ** 2);
    out.w.push(U.re[1][0] ** 2 + U.im[1][0] ** 2);
    out.rr.push(U.re[2][0] ** 2 + U.im[2][0] ** 2);
  }
  return out;
}

export type CzParams = {
  omegaMHz: number;   // Rabi frequency / 2 pi
  vMHz: number;       // interaction V / 2 pi
  tauUs: number;      // Rydberg lifetime in microseconds
  ampErr?: number;    // fractional error of the Rabi frequency during the pulses
  detMHz?: number;    // laser detuning error / 2 pi
};
export type CzResult = {
  fidelity: number;
  gateTimeUs: number;
  diag: { re: number; im: number }[];  // <i|U|i> for 00, 01, 10, 11 relative to the ideal diag(1,-1,-1,-1)
  stay: number[];                      // probability to remain in the computational space
};

type Seg = { t: number; ctl: boolean; tgt: boolean };

export function czGate(p: CzParams): CzResult {
  const Om = twoPi * p.omegaMHz, V = twoPi * p.vMHz, D = twoPi * (p.detMHz ?? 0), g = 1 / p.tauUs;
  const Oa = Om * (1 + (p.ampErr ?? 0));
  const segs: Seg[] = [{ t: Math.PI / Om, ctl: true, tgt: false }, { t: 2 * Math.PI / Om, ctl: false, tgt: true }, { t: Math.PI / Om, ctl: true, tgt: false }];
  // single driven atom, states {1, r}
  const two = (on: boolean) => ({ H: [[0, on ? Oa / 2 : 0], [on ? Oa / 2 : 0, -D]], G: [0, g] });
  // both atoms, states {11, r1, 1r, rr}
  const four = (s: Seg) => {
    const c = s.ctl ? Oa / 2 : 0, d = s.tgt ? Oa / 2 : 0;
    const H = [[0, c, d, 0], [c, -D, 0, d], [d, 0, -D, c], [0, d, c, -2 * D + V]];
    return { H, G: [0, g, g, 2 * g] };
  };
  const run = (mk: (s: Seg) => { H: number[][]; G: number[] }, n: number) => {
    let U = eye(n);
    for (const s of segs) { const m = mk(s); U = mul(propagator(m.H, m.G, s.t), U); }
    return U;
  };
  const U00 = { re: 1, im: 0 };
  // |01>: only the target is driven (control in |0>); |10>: only the control is driven
  const Ut = run((s) => two(s.tgt), 2);
  const Uc = run((s) => two(s.ctl), 2);
  const U11 = run(four, 4);
  const raw = [U00, { re: Ut.re[0][0], im: Ut.im[0][0] }, { re: Uc.re[0][0], im: Uc.im[0][0] }, { re: U11.re[0][0], im: U11.im[0][0] }];
  const ideal = [1, -1, -1, -1];
  const diag = raw.map((z, i) => ({ re: z.re * ideal[i], im: z.im * ideal[i] }));
  const stay = diag.map((z) => z.re * z.re + z.im * z.im);
  let tr = { re: 0, im: 0 }, sq = 0;
  for (const z of diag) { tr = { re: tr.re + z.re, im: tr.im + z.im }; sq += z.re * z.re + z.im * z.im; }
  const fidelity = (sq + tr.re * tr.re + tr.im * tr.im) / 20;
  return { fidelity, gateTimeUs: (4 * Math.PI) / Om, diag, stay };
}

/* Decay-limited error of the pi - 2pi - pi gate for perfect blockade, from time spent in the Rydberg state.
   Average time in the Rydberg state over the four inputs, times the decay rate (this page's derivation). */
export function decayErrorFormula(omegaMHz: number, tauUs: number): number {
  return (7 * Math.PI) / (4 * twoPi * omegaMHz * tauUs);
}

/* Blockade radius in micrometres: R = (C6 / (hbar Omega))^(1/6), with C6/h in GHz um^6 and Omega/2pi in MHz. */
export function blockadeRadius(c6GHz: number, omegaMHz: number): number {
  return Math.pow((c6GHz * 1000) / omegaMHz, 1 / 6);
}
/* V/h in MHz between two atoms a micrometres apart. */
export function pairShiftMHz(c6GHz: number, aUm: number): number {
  return (c6GHz * 1000) / Math.pow(aUm, 6);
}
/* Number of neighbours on a square lattice of spacing a that lie within radius R of a given site. */
export function neighboursWithin(aUm: number, R: number): number {
  let n = 0;
  const m = Math.ceil(R / aUm) + 1;
  for (let x = -m; x <= m; x++) for (let y = -m; y <= m; y++) if ((x || y) && aUm * Math.hypot(x, y) <= R + 1e-12) n++;
  return n;
}

/* Probability that at least `need` of `sites` independently loaded traps are occupied, each with probability p. */
export function loadTail(sites: number, p: number, need: number): number {
  if (need <= 0) return 1;
  if (need > sites) return 0;
  const lp = Math.log(p), lq = Math.log(1 - p);
  const lg: number[] = [0];
  for (let i = 1; i <= sites; i++) lg.push(lg[i - 1] + Math.log(i));
  let tot = 0;
  for (let k = need; k <= sites; k++) tot += Math.exp(lg[sites] - lg[k] - lg[sites - k] + k * lp + (sites - k) * lq);
  return Math.min(1, tot);
}
export function allSurvive(n: number, s: number): number {
  return Math.pow(s, n);
}
