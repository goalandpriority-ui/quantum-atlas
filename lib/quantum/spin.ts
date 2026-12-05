/* Two exchange-coupled spin qubits in a double quantum dot.
   Hamiltonian (frequency units, hbar = 1 absorbed): H = J (S1.S2 - 1/4) + Ez1 S1z + Ez2 S2z.
   Energies in MHz, times in microseconds, so a phase is 2*pi*E*t.
   Basis order: |up up>, |up down>, |down up>, |down down>.
   The common Zeeman term (Ez1 + Ez2) only adds single-spin Z phases, so only the
   difference dE = Ez1 - Ez2 enters the two-spin block. */

const TAU = 2 * Math.PI;

export type U4 = { re: number[]; im: number[] };

/* Exact 4x4 evolution under a constant J and gradient dE for time t.
   dSum and dDiff are static shifts of (delta1 + delta2) and (delta1 - delta2) from nuclear noise. */
export function evolve(J: number, dE: number, t: number, dSum = 0, dDiff = 0): U4 {
  const D = dE + dDiff;
  const Om = Math.sqrt(J * J + D * D);
  const th = (TAU * t * Om) / 2;
  const c = Math.cos(th), s = Math.sin(th);
  const nz = Om === 0 ? 0 : D / Om, nx = Om === 0 ? 0 : J / Om;
  const gp = (TAU * t * J) / 2;
  const gr = Math.cos(gp), gi = Math.sin(gp);
  const mul = (ar: number, ai: number) => [gr * ar - gi * ai, gr * ai + gi * ar];
  const re = new Array(16).fill(0), im = new Array(16).fill(0);
  const put = (i: number, j: number, v: number[]) => { re[4 * i + j] = v[0]; im[4 * i + j] = v[1]; };
  const pa = (TAU * t * dSum) / 2;
  put(0, 0, [Math.cos(pa), -Math.sin(pa)]);
  put(3, 3, [Math.cos(pa), Math.sin(pa)]);
  put(1, 1, mul(c, -s * nz));
  put(2, 2, mul(c, s * nz));
  put(1, 2, mul(0, -s * nx));
  put(2, 1, mul(0, -s * nx));
  return { re, im };
}

/* |Tr(T^dagger U)|^2 / 16 for two 4x4 matrices. */
function overlap(T: U4, U: U4): number {
  let r = 0, i = 0;
  for (let k = 0; k < 16; k++) {
    r += T.re[k] * U.re[k] + T.im[k] * U.im[k];
    i += T.re[k] * U.im[k] - T.im[k] * U.re[k];
  }
  return (r * r + i * i) / 16;
}

/* Probability that |up down> ends in |down up> (the exchange oscillation). */
export function swapProb(J: number, dE: number, t: number): number {
  const Om = Math.sqrt(J * J + dE * dE);
  if (Om === 0) return 0;
  const s = Math.sin(Math.PI * Om * t);
  return ((J * J) / (Om * Om)) * s * s;
}

export const SQRT_SWAP: U4 = {
  re: [1, 0, 0, 0, 0, 0.5, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 0, 1],
  im: [0, 0, 0, 0, 0, 0.5, -0.5, 0, 0, -0.5, 0.5, 0, 0, 0, 0, 0],
};

/* Best controlled-Z target for a given noiseless unitary: a diagonal gate
   diag(e^{iu}, e^{iv}, e^{-iv}, -e^{-iu}), which is CZ times local Z rotations.
   The phases u, v are searched numerically. */
export function czTarget(U0: U4): { T: U4; fidelity: number; u: number; v: number } {
  const d = (k: number) => [U0.re[5 * k], U0.im[5 * k]];
  const d0 = d(0), d1 = d(1), d2 = d(2), d3 = d(3);
  const S = (u: number, v: number) => {
    const cu = Math.cos(u), su = Math.sin(u), cv = Math.cos(v), sv = Math.sin(v);
    const rot = (z: number[], c: number, s: number) => [z[0] * c - z[1] * s, z[0] * s + z[1] * c];
    const a = rot(d0, cu, -su), b = rot(d1, cv, -sv), c = rot(d2, cv, sv), e = rot(d3, cu, su);
    const re = a[0] + b[0] + c[0] - e[0], im = a[1] + b[1] + c[1] - e[1];
    return (re * re + im * im) / 16;
  };
  let bu = 0, bv = 0, bf = -1;
  const N = 48;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const u = (TAU * i) / N, v = (TAU * j) / N, f = S(u, v);
    if (f > bf) { bf = f; bu = u; bv = v; }
  }
  let h = TAU / N;
  for (let it = 0; it < 40; it++) {
    let improved = false;
    for (const [du, dv] of [[h, 0], [-h, 0], [0, h], [0, -h], [h, h], [-h, -h], [h, -h], [-h, h]]) {
      const f = S(bu + du, bv + dv);
      if (f > bf) { bf = f; bu += du; bv += dv; improved = true; }
    }
    if (!improved) h /= 2;
  }
  const T: U4 = { re: new Array(16).fill(0), im: new Array(16).fill(0) };
  const set = (k: number, a: number, sgn: number) => { T.re[5 * k] = sgn * Math.cos(a); T.im[5 * k] = sgn * Math.sin(a); };
  set(0, bu, 1); set(1, bv, 1); set(2, -bv, 1); set(3, -bu, -1);
  return { T, fidelity: bf, u: bu, v: bv };
}

/* Controlled phase accumulated, in turns of 2*pi: arg(d00 d11 / (d01 d10)) / 2*pi, taken from the diagonal. */
export function condPhaseTurns(U: U4): number {
  const z = (k: number): number[] => [U.re[5 * k], U.im[5 * k]];
  const m = (a: number[], b: number[]) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const num = m(z(0), z(3)), den = m(z(1), z(2));
  const q = m(num, [den[0], -den[1]]);
  let x = Math.atan2(q[1], q[0]) / TAU;
  if (x < 0) x += 1;
  return x;
}

/* Calibration for a square-pulse CZ with J t = 1/2 and the gradient chosen so that the
   two-spin block returns to the identity after n full turns: dE = J sqrt(4 n^2 - 1). */
export function czCalib(n: number, J: number): { dE: number; t: number } {
  return { dE: J * Math.sqrt(4 * n * n - 1), t: 1 / (2 * J) };
}

/* Process (entanglement) infidelity of a square-pulse CZ with no noise, up to local Z rotations. */
export function czInfidelity(J: number, dE: number, t: number): number {
  return Math.max(0, 1 - czTarget(evolve(J, dE, t)).fidelity);
}

export function sqrtSwapInfidelity(J: number, dE: number, t: number): number {
  return Math.max(0, 1 - overlap(SQRT_SWAP, evolve(J, dE, t)));
}

/* Quasi-static noise: nuclear (Overhauser) field on each spin, Gaussian with std sigmaE (MHz),
   independent per spin; relative exchange noise, Gaussian with std sigmaJ (fraction of J).
   The average is taken on a fixed grid of nodes weighted by the normal density, so the result
   is deterministic. */
function nodes(sigma: number, n: number): { x: number[]; w: number[] } {
  if (sigma === 0) return { x: [0], w: [1] };
  const x: number[] = [], w: number[] = [];
  let tot = 0;
  for (let i = 0; i < n; i++) {
    const z = -4.5 + (9 * i) / (n - 1);
    x.push(z * sigma);
    const g = Math.exp(-0.5 * z * z);
    w.push(g); tot += g;
  }
  return { x, w: w.map((g) => g / tot) };
}

export function noisyInfidelity(kind: "cz" | "sqrtswap", J: number, dE: number, t: number, sigmaE: number, sigmaJ: number, n = 15): number {
  const U0 = evolve(J, dE, t);
  const T = kind === "cz" ? czTarget(U0).T : SQRT_SWAP;
  const s = sigmaE * Math.SQRT2;
  const A = nodes(s, n), B = nodes(s, n), C = nodes(sigmaJ, n);
  let F = 0;
  for (let i = 0; i < A.x.length; i++) for (let j = 0; j < B.x.length; j++) for (let k = 0; k < C.x.length; k++) {
    F += A.w[i] * B.w[j] * C.w[k] * overlap(T, evolve(J * (1 + C.x[k]), dE, t, A.x[i], B.x[j]));
  }
  return Math.max(0, 1 - F);
}

/* ---------- Single-spin coherence ---------- */
/* For static Gaussian frequency noise with std sigma (MHz), the Ramsey signal decays as exp(-(t/T2*)^2),
   with T2* = 1 / (sqrt(2) pi sigma). */
export function t2StarFromSigma(sigmaMHz: number): number { return 1 / (Math.SQRT2 * Math.PI * sigmaMHz); }
export function sigmaFromT2Star(t2us: number): number { return 1 / (Math.SQRT2 * Math.PI * t2us); }
export function ramsey(t: number, sigma: number): number { const a = TAU * sigma * t; return Math.exp(-0.5 * a * a); }
/* Hahn echo with a field that drifts linearly during the run, delta(t) = d0 + g t. The constant part cancels.
   The phase left over is 2 pi g (t/2)^2, so the echo signal is exp(-(2 pi sigmaG (t/2)^2)^2 / 2). */
export function echoDrift(t: number, sigmaG: number): number { const a = TAU * sigmaG * (t / 2) * (t / 2); return Math.exp(-0.5 * a * a); }

/* Ramsey signal when the field has a static part (std sigma) and a linear drift (std sigmaG per microsecond):
   phase = 2 pi (d0 t + g t^2 / 2), so the variance of the phase is (2 pi)^2 (sigma^2 t^2 + sigmaG^2 t^4 / 4). */
export function ramseyDrift(t: number, sigma: number, sigmaG: number): number {
  const v = TAU * TAU * (sigma * sigma * t * t + (sigmaG * sigmaG * Math.pow(t, 4)) / 4);
  return Math.exp(-0.5 * v);
}
