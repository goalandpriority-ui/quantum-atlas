// Quantum volume model circuits: Haar-random SU(4)-type blocks on random pairs, heavy output probability.
// Noise model: after every two-qubit block the pair is replaced by the maximally mixed state with probability q,
// plus an independent bit flip of probability e on each qubit at readout.

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(r: () => number): number {
  const u = Math.max(r(), 1e-300);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

/** Haar-random 4x4 unitary, as re[16], im[16], row-major. Gram-Schmidt on Gaussian columns gives the Haar measure. */
export function haar4(r: () => number): { re: number[]; im: number[] } {
  const cr: number[][] = [], ci: number[][] = [];
  for (let c = 0; c < 4; c++) {
    let vr: number[] = [], vi: number[] = [];
    for (let k = 0; k < 4; k++) { vr.push(gauss(r)); vi.push(gauss(r)); }
    for (let p = 0; p < c; p++) {
      let dr = 0, di = 0;
      for (let k = 0; k < 4; k++) { dr += cr[p][k] * vr[k] + ci[p][k] * vi[k]; di += cr[p][k] * vi[k] - ci[p][k] * vr[k]; }
      for (let k = 0; k < 4; k++) { vr[k] -= dr * cr[p][k] - di * ci[p][k]; vi[k] -= dr * ci[p][k] + di * cr[p][k]; }
    }
    let nn = 0;
    for (let k = 0; k < 4; k++) nn += vr[k] * vr[k] + vi[k] * vi[k];
    nn = Math.sqrt(nn);
    cr.push(vr.map((x) => x / nn)); ci.push(vi.map((x) => x / nn));
  }
  const re: number[] = [], im: number[] = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { re.push(cr[j][i]); im.push(ci[j][i]); }
  return { re, im };
}

export type Block = { a: number; b: number; re: number[]; im: number[] };
export type Circuit = { n: number; layers: Block[][] };

/** Model circuit: d layers (default n); each layer is a random permutation of the qubits, paired up, with an independent Haar block per pair. */
export function modelCircuit(n: number, seed: number, d?: number): Circuit {
  const r = mulberry32(seed);
  const depth = d === undefined ? n : d;
  const layers: Block[][] = [];
  for (let l = 0; l < depth; l++) {
    const perm = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = perm[i]; perm[i] = perm[j]; perm[j] = t; }
    const L: Block[] = [];
    for (let k = 0; k + 1 < n; k += 2) { const u = haar4(r); L.push({ a: perm[k], b: perm[k + 1], re: u.re, im: u.im }); }
    layers.push(L);
  }
  return { n, layers };
}

export const gateCount = (c: Circuit) => c.layers.reduce((s, l) => s + l.length, 0);

// local pair index = 2*bit(b) + bit(a)
function pairIdx(i: number, a: number, b: number) { return 2 * ((i >> b) & 1) + ((i >> a) & 1); }

export function idealProbs(c: Circuit): number[] {
  const D = 1 << c.n;
  let re = new Float64Array(D), im = new Float64Array(D);
  re[0] = 1;
  for (const L of c.layers) for (const g of L) {
    const nr = new Float64Array(D), ni = new Float64Array(D);
    const ma = ~((1 << g.a) | (1 << g.b));
    for (let base = 0; base < D; base++) {
      if (base & ~ma) continue;
      const idx = [base, base | (1 << g.a), base | (1 << g.b), base | (1 << g.a) | (1 << g.b)];
      for (let x = 0; x < 4; x++) {
        let sr = 0, si = 0;
        for (let y = 0; y < 4; y++) {
          const ur = g.re[x * 4 + y], ui = g.im[x * 4 + y];
          sr += ur * re[idx[y]] - ui * im[idx[y]];
          si += ur * im[idx[y]] + ui * re[idx[y]];
        }
        nr[idx[x]] = sr; ni[idx[x]] = si;
      }
    }
    re = nr; im = ni;
  }
  return Array.from(re, (x, i) => x * x + im[i] * im[i]);
}

/** Output distribution with pair-depolarizing probability q after each block and readout flip e on each qubit. */
export function noisyProbs(c: Circuit, q: number, e: number): number[] {
  const n = c.n, D = 1 << n;
  let re = new Float64Array(D * D), im = new Float64Array(D * D);
  re[0] = 1;
  for (const L of c.layers) for (const g of L) {
    const ma = ~((1 << g.a) | (1 << g.b));
    // rows: rho <- U rho
    let nr = new Float64Array(D * D), ni = new Float64Array(D * D);
    for (let col = 0; col < D; col++) for (let base = 0; base < D; base++) {
      if (base & ~ma) continue;
      const idx = [base, base | (1 << g.a), base | (1 << g.b), base | (1 << g.a) | (1 << g.b)];
      for (let x = 0; x < 4; x++) {
        let sr = 0, si = 0;
        for (let y = 0; y < 4; y++) {
          const ur = g.re[x * 4 + y], ui = g.im[x * 4 + y];
          const rr = re[idx[y] * D + col], ii = im[idx[y] * D + col];
          sr += ur * rr - ui * ii; si += ur * ii + ui * rr;
        }
        nr[idx[x] * D + col] = sr; ni[idx[x] * D + col] = si;
      }
    }
    // columns: rho <- rho U^dagger
    const mr = new Float64Array(D * D), mi = new Float64Array(D * D);
    for (let row = 0; row < D; row++) for (let base = 0; base < D; base++) {
      if (base & ~ma) continue;
      const idx = [base, base | (1 << g.a), base | (1 << g.b), base | (1 << g.a) | (1 << g.b)];
      for (let x = 0; x < 4; x++) {
        let sr = 0, si = 0;
        for (let y = 0; y < 4; y++) {
          const ur = g.re[x * 4 + y], ui = -g.im[x * 4 + y]; // conj(U[x][y])
          const rr = nr[row * D + idx[y]], ii = ni[row * D + idx[y]];
          sr += rr * ur - ii * ui; si += rr * ui + ii * ur;
        }
        mr[row * D + idx[x]] = sr; mi[row * D + idx[x]] = si;
      }
    }
    re = mr; im = mi;
    if (q > 0) {
      // rho <- (1-q) rho + q (Tr_pair rho) (x) I/4
      const T_r = new Float64Array(D * D), T_i = new Float64Array(D * D);
      for (let i = 0; i < D; i++) for (let j = 0; j < D; j++) {
        if (pairIdx(i, g.a, g.b) !== pairIdx(j, g.a, g.b)) continue;
        const ri = i & ma, rj = j & ma;
        T_r[ri * D + rj] += re[i * D + j]; T_i[ri * D + rj] += im[i * D + j];
      }
      const nr2 = new Float64Array(D * D), ni2 = new Float64Array(D * D);
      for (let i = 0; i < D; i++) for (let j = 0; j < D; j++) {
        let vr = (1 - q) * re[i * D + j], vi = (1 - q) * im[i * D + j];
        if (pairIdx(i, g.a, g.b) === pairIdx(j, g.a, g.b)) {
          const ri = i & ma, rj = j & ma;
          vr += (q / 4) * T_r[ri * D + rj]; vi += (q / 4) * T_i[ri * D + rj];
        }
        nr2[i * D + j] = vr; ni2[i * D + j] = vi;
      }
      re = nr2; im = ni2;
    }
  }
  let p = Array.from({ length: D }, (_, i) => re[i * D + i]);
  if (e > 0) {
    for (let k = 0; k < n; k++) {
      const np = new Array(D).fill(0);
      for (let i = 0; i < D; i++) { np[i] += (1 - e) * p[i]; np[i ^ (1 << k)] += e * p[i]; }
      p = np;
    }
  }
  return p;
}

/** Average infidelity of a two-qubit block followed by pair depolarizing with probability q is 3q/4; and its inverse. */
export const infidelityFromQ = (q: number) => 0.75 * q;
export const qFromInfidelity = (r: number) => (4 * r) / 3;

export function median(p: number[]): number {
  const s = p.slice().sort((x, y) => x - y);
  const m = s.length;
  return m % 2 ? s[(m - 1) / 2] : 0.5 * (s[m / 2 - 1] + s[m / 2]);
}

export function heavySet(p: number[]): boolean[] {
  const md = median(p);
  return p.map((x) => x > md);
}

export const heavyWeight = (p: number[], hs: boolean[]) => p.reduce((s, x, i) => s + (hs[i] ? x : 0), 0);

export type CircResult = { ideal: number; noisy: number };

export function circuitHop(n: number, seed: number, q: number, e: number, d?: number): CircResult {
  const c = modelCircuit(n, seed, d);
  const pi = idealProbs(c);
  const hs = heavySet(pi);
  const pn = noisyProbs(c, q, e);
  return { ideal: heavyWeight(pi, hs), noisy: heavyWeight(pn, hs) };
}

export function meanHop(n: number, N: number, seed: number, q: number, e: number): { ideal: number; noisy: number; per: number[] } {
  let si = 0, sn = 0;
  const per: number[] = [];
  for (let k = 0; k < N; k++) {
    const r = circuitHop(n, seed * 1000 + k, q, e);
    si += r.ideal; sn += r.noisy; per.push(r.noisy);
  }
  return { ideal: si / N, noisy: sn / N, per };
}

/** Simplified pass test: mean heavy-output probability minus two binomial standard errors over all shots exceeds 2/3. */
export function passTest(hbar: number, totalShots: number) {
  const sigma = Math.sqrt(Math.max(hbar * (1 - hbar), 0) / totalShots);
  return { sigma, lower: hbar - 2 * sigma, pass: hbar - 2 * sigma > 2 / 3 };
}

/**
 * The published pass test, eq. 32 of Cross, Bishop, Sheldon, Nation and Gambetta, Phys. Rev. A 100, 032328 (2019):
 * (n_h - 2 sqrt(n_h (n_s - n_h / n_c))) / (n_c n_s) > 2/3. It assumes the worst case, in which each circuit's heavy
 * probability is 0 or 1, so the count is binomial in the number of circuits n_c. Divided through, the lower bound is
 * h - 2 sqrt(h (1 - h) / n_c), whatever the number of shots. The paper asks for at least 100 circuits.
 */
export function passTestPublished(hbar: number, circuits: number) {
  const sigma = Math.sqrt(Math.max(hbar * (1 - hbar), 0) / circuits);
  return { sigma, lower: hbar - 2 * sigma, pass: hbar - 2 * sigma > 2 / 3 };
}

/** The smallest mean heavy output probability that passes the published test with the given number of circuits. */
export function publishedLevel(circuits: number): number {
  let lo = 2 / 3, hi = 1;
  for (let i = 0; i < 60; i++) { const mid = 0.5 * (lo + hi); if (passTestPublished(mid, circuits).pass) hi = mid; else lo = mid; }
  return hi;
}

/** Binomial draw of heavy counts from a circuit's noisy heavy weight. */
export function sampleHeavy(h: number, shots: number, r: () => number): number {
  let k = 0;
  for (let i = 0; i < shots; i++) if (r() < h) k++;
  return k;
}

/** Number of block gates in an n-qubit, depth-n model circuit. */
export const blocksFor = (n: number, d?: number) => Math.floor(n / 2) * (d === undefined ? n : d);

/** Haar-random asymptotic ideal heavy output probability, (1 + ln 2)/2. */
export const PT_HEAVY = (1 + Math.LN2) / 2;

/** Crude estimate: h approx 1/2 + (hIdeal - 1/2) (1 - q)^G, the probability that no pair is depolarized, times the ideal excess. */
export const hopEstimate = (hIdeal: number, q: number, G: number) => 0.5 + (hIdeal - 0.5) * Math.pow(1 - q, G);

/** Largest log2 QV from a list of (n, pass) results where all smaller n also passed. */
export function quantumVolumeLog2(passes: { n: number; pass: boolean }[]): number {
  let best = 0;
  const s = passes.slice().sort((a, b) => a.n - b.n);
  for (const x of s) { if (x.pass) best = x.n; else break; }
  return best;
}

/** For one set of N circuits, the mean ideal heavy weight and the mean noisy heavy weight at each pair-depolarizing probability in qs. */
export function sweepHop(n: number, N: number, seed: number, qs: number[], e: number): { ideal: number; noisy: number[]; per: number[][] } {
  let si = 0;
  const sn = qs.map(() => 0);
  const per: number[][] = qs.map(() => []);
  for (let k = 0; k < N; k++) {
    const c = modelCircuit(n, seed * 1000 + k);
    const pi = idealProbs(c);
    const hs = heavySet(pi);
    si += heavyWeight(pi, hs);
    qs.forEach((q, j) => { const h = heavyWeight(noisyProbs(c, q, e), hs); sn[j] += h; per[j].push(h); });
  }
  return { ideal: si / N, noisy: sn.map((x) => x / N), per };
}

/** Infidelity r (per block) at which the mean heavy weight falls to the target, by bisection on a fixed set of circuits. */
export function crossingR(n: number, N: number, seed: number, target: number, e: number): number {
  const cs = Array.from({ length: N }, (_, k) => {
    const c = modelCircuit(n, seed * 1000 + k);
    const pi = idealProbs(c);
    return { c, hs: heavySet(pi) };
  });
  const mean = (r: number) => cs.reduce((s, x) => s + heavyWeight(noisyProbs(x.c, qFromInfidelity(r), e), x.hs), 0) / N;
  let lo = 0, hi = 0.5;
  if (mean(hi) > target) return Infinity;
  for (let i = 0; i < 12; i++) { const mid = 0.5 * (lo + hi); if (mean(mid) > target) lo = mid; else hi = mid; }
  return 0.5 * (lo + hi);
}
