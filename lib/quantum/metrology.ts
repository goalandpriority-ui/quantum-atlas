// Quantum metrology engine.
// A probe of N qubits picks up a phase phi through U(phi) = exp(-i phi Jz), Jz = (1/2) sum of Z. We want phi.
// - Quantum Fisher information of a pure state for this generator: F_Q = 4 Var(Jz). The best possible error from M runs is 1 / sqrt(M F_Q).
// - Product states give F_Q = N (the standard quantum limit), GHZ states give N^2 (the Heisenberg limit).
// - Dephasing noise multiplies the visibility of a k-qubit GHZ parity signal by (1 - 2p)^k.
// - One-axis twisting of N spin-1/2 particles, computed exactly in the symmetric (Dicke) subspace of dimension N + 1.
import { mulberry32 } from "./sim";

export type Amps = { re: Float64Array; im: Float64Array };
const pc = (x: number) => { let c = 0; while (x) { x &= x - 1; c++; } return c; };

// ---------------------------------------------------------------- probe states and Fisher information

export function productPlus(N: number): Amps {
  const d = 1 << N, a = 1 / Math.sqrt(d);
  return { re: new Float64Array(d).fill(a), im: new Float64Array(d) };
}
// GHZ state on the first k qubits, |+> on the other N - k.
export function ghzOn(N: number, k: number): Amps {
  const d = 1 << N, re = new Float64Array(d), im = new Float64Array(d);
  const low = (1 << k) - 1, a = (1 / Math.sqrt(2)) / Math.sqrt(1 << (N - k));
  for (let i = 0; i < d; i++) { const l = i & low; if (l === 0 || l === low) re[i] = a; }
  return { re, im };
}
// N/k independent GHZ groups of size k (N must be a multiple of k).
export function ghzGroups(N: number, k: number): Amps {
  const g = N / k;
  let cur: Amps = { re: new Float64Array([1]), im: new Float64Array([0]) };
  for (let j = 0; j < g; j++) {
    const grp = ghzOn(k, k);
    const nr = new Float64Array(cur.re.length * grp.re.length), ni = new Float64Array(nr.length);
    for (let a = 0; a < cur.re.length; a++) for (let b = 0; b < grp.re.length; b++) {
      const idx = a * grp.re.length + b; // later groups occupy the low bits
      nr[idx] = cur.re[a] * grp.re[b] - cur.im[a] * grp.im[b];
      ni[idx] = cur.re[a] * grp.im[b] + cur.im[a] * grp.re[b];
    }
    cur = { re: nr, im: ni };
  }
  return cur;
}
export const jzValue = (i: number, N: number) => pc(i) - N / 2;
export function fisherJz(s: Amps, N: number): number {
  let m1 = 0, m2 = 0;
  for (let i = 0; i < s.re.length; i++) { const p = s.re[i] ** 2 + s.im[i] ** 2, m = jzValue(i, N); m1 += p * m; m2 += p * m * m; }
  return 4 * (m2 - m1 * m1);
}
// Closed forms, checked against fisherJz in the tests.
export const fisherProduct = (N: number) => N;
export const fisherGhz = (N: number) => N * N;
export const fisherPartialGhz = (N: number, k: number) => k * k + (N - k);
export const fisherGroups = (N: number, k: number) => (N / k) * k * k;

export const cramerRao = (F: number, M: number) => 1 / Math.sqrt(M * F);

// Expectation of X on all N qubits after the phase, for a pure state: sum_i conj(psi_i) psi_{~i} with the phase applied.
export function parityAfterPhase(s: Amps, N: number, phi: number): number {
  const d = s.re.length, mask = d - 1;
  let tot = 0;
  for (let i = 0; i < d; i++) {
    const j = i ^ mask;
    const pi = -phi * jzValue(i, N), pj = -phi * jzValue(j, N);
    const ar = s.re[i] * Math.cos(pi) - s.im[i] * Math.sin(pi), ai = s.re[i] * Math.sin(pi) + s.im[i] * Math.cos(pi);
    const br = s.re[j] * Math.cos(pj) - s.im[j] * Math.sin(pj), bi = s.re[j] * Math.sin(pj) + s.im[j] * Math.cos(pj);
    tot += ar * br + ai * bi; // Re(conj(a) b)
  }
  return tot;
}

// ---------------------------------------------------------------- noise

export const visibility1 = (p: number) => 1 - 2 * p; // per-qubit dephasing: Z flip with chance p
// Best single-run phase error (error propagation at the best phase) for the two probe types.
export const productSens = (N: number, p: number) => 1 / (Math.sqrt(N) * visibility1(p));
export const ghzSens = (N: number, p: number) => 1 / (N * Math.pow(visibility1(p), N));
// g = floor(N / k) independent GHZ groups of size k, using g*k of the N qubits.
export const groupSens = (N: number, k: number, p: number) => {
  const g = Math.floor(N / k);
  return g < 1 ? Infinity : 1 / (Math.sqrt(g) * k * Math.pow(visibility1(p), k));
};
export function bestGroupSize(N: number, p: number): { k: number; sens: number; gain: number } {
  let best = 1, bs = groupSens(N, 1, p);
  for (let k = 2; k <= N; k++) { const s = groupSens(N, k, p); if (s < bs) { bs = s; best = k; } }
  return { k: best, sens: bs, gain: productSens(N, p) / bs };
}
// Largest N for which a single N-qubit GHZ state beats N independent qubits at dephasing p, or 1 if none.
export function ghzBeatsProductUpTo(p: number, nMax = 400): number {
  let last = 1;
  for (let N = 2; N <= nMax; N++) if (ghzSens(N, p) < productSens(N, p)) last = N;
  return last;
}

// ---------------------------------------------------------------- repeated runs

// Monte Carlo of M runs of a k-qubit GHZ parity measurement with visibility V, at true phase phi0.
export function estimateRuns(k: number, V: number, phi0: number, M: number, trials: number, seed: number): { std: number; bias: number; crb: number } {
  const rng = mulberry32(seed);
  const pPlus = (1 + V * Math.cos(k * phi0)) / 2;
  let sum = 0, sum2 = 0;
  for (let t = 0; t < trials; t++) {
    let plus = 0;
    for (let m = 0; m < M; m++) if (rng() < pPlus) plus++;
    const mean = (2 * plus) / M - 1;
    const c = Math.max(-1, Math.min(1, mean / V));
    const est = Math.acos(c) / k;
    sum += est; sum2 += est * est;
  }
  const mu = sum / trials;
  return { std: Math.sqrt(Math.max(0, sum2 / trials - mu * mu)), bias: mu - phi0, crb: 1 / (k * V * Math.sqrt(M)) };
}

// ---------------------------------------------------------------- one-axis twisting in the symmetric subspace

export type Dicke = { re: Float64Array; im: Float64Array }; // index k = 0..N, Jz = k - N/2

export function coherentX(N: number): Dicke {
  const re = new Float64Array(N + 1), im = new Float64Array(N + 1);
  let lc = 0; // log C(N, k)
  for (let k = 0; k <= N; k++) {
    if (k > 0) lc += Math.log(N - k + 1) - Math.log(k);
    re[k] = Math.exp(0.5 * (lc - N * Math.LN2));
  }
  return { re, im };
}
export function twist(s: Dicke, N: number, mu: number): Dicke {
  const re = new Float64Array(N + 1), im = new Float64Array(N + 1);
  for (let k = 0; k <= N; k++) {
    const m = k - N / 2, ph = -mu * m * m, c = Math.cos(ph), sn = Math.sin(ph);
    re[k] = s.re[k] * c - s.im[k] * sn; im[k] = s.re[k] * sn + s.im[k] * c;
  }
  return { re, im };
}
function jplus(s: Dicke, N: number): Dicke {
  const j = N / 2, re = new Float64Array(N + 1), im = new Float64Array(N + 1);
  for (let k = 0; k < N; k++) { const m = k - j, f = Math.sqrt(j * (j + 1) - m * (m + 1)); re[k + 1] = f * s.re[k]; im[k + 1] = f * s.im[k]; }
  return { re, im };
}
function jminus(s: Dicke, N: number): Dicke {
  const j = N / 2, re = new Float64Array(N + 1), im = new Float64Array(N + 1);
  for (let k = 1; k <= N; k++) { const m = k - j, f = Math.sqrt(j * (j + 1) - m * (m - 1)); re[k - 1] = f * s.re[k]; im[k - 1] = f * s.im[k]; }
  return { re, im };
}
const addScaled = (a: Dicke, b: Dicke, sa: [number, number], sb: [number, number]): Dicke => {
  const n = a.re.length, re = new Float64Array(n), im = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    re[i] = sa[0] * a.re[i] - sa[1] * a.im[i] + sb[0] * b.re[i] - sb[1] * b.im[i];
    im[i] = sa[0] * a.im[i] + sa[1] * a.re[i] + sb[0] * b.im[i] + sb[1] * b.re[i];
  }
  return { re, im };
};
const inner = (a: Dicke, b: Dicke): [number, number] => { // <a|b>
  let r = 0, i = 0;
  for (let k = 0; k < a.re.length; k++) { r += a.re[k] * b.re[k] + a.im[k] * b.im[k]; i += a.re[k] * b.im[k] - a.im[k] * b.re[k]; }
  return [r, i];
};
export function applyJ(s: Dicke, N: number, which: "x" | "y" | "z"): Dicke {
  if (which === "z") { const re = new Float64Array(N + 1), im = new Float64Array(N + 1); for (let k = 0; k <= N; k++) { re[k] = (k - N / 2) * s.re[k]; im[k] = (k - N / 2) * s.im[k]; } return { re, im }; }
  const p = jplus(s, N), m = jminus(s, N);
  // Jx = (J+ + J-)/2 ; Jy = (J+ - J-)/(2i) = -i (J+ - J-)/2
  return which === "x" ? addScaled(p, m, [0.5, 0], [0.5, 0]) : addScaled(p, m, [0, -0.5], [0, 0.5]);
}

export type Squeeze = { N: number; mu: number; meanX: number; meanY: number; meanZ: number; varMin: number; varMax: number; angle: number; xi2: number };

// Wineland squeezing parameter: xi^2 = N * (smallest variance of a spin component perpendicular to the mean spin) / |<J>|^2.
export function squeezing(N: number, mu: number): Squeeze {
  const s = twist(coherentX(N), N, mu);
  const sx = applyJ(s, N, "x"), sy = applyJ(s, N, "y"), sz = applyJ(s, N, "z");
  const mx = inner(s, sx)[0], my = inner(s, sy)[0], mz = inner(s, sz)[0];
  const mean = Math.hypot(mx, my, mz);
  // two axes perpendicular to the mean spin
  const n = [mx / mean, my / mean, mz / mean];
  const ref = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  let e1 = [ref[1] * n[2] - ref[2] * n[1], ref[2] * n[0] - ref[0] * n[2], ref[0] * n[1] - ref[1] * n[0]];
  const l1 = Math.hypot(e1[0], e1[1], e1[2]); e1 = e1.map((v) => v / l1);
  const e2 = [n[1] * e1[2] - n[2] * e1[1], n[2] * e1[0] - n[0] * e1[2], n[0] * e1[1] - n[1] * e1[0]];
  const comp = (e: number[]): Dicke => {
    const a = addScaled(sx, sy, [e[0], 0], [e[1], 0]);
    return addScaled(a, sz, [1, 0], [e[2], 0]);
  };
  const c1 = comp(e1), c2 = comp(e2);
  const m1 = inner(s, c1)[0], m2 = inner(s, c2)[0];
  const v11 = inner(c1, c1)[0] - m1 * m1, v22 = inner(c2, c2)[0] - m2 * m2, v12 = inner(c1, c2)[0] - m1 * m2; // real part is the symmetrised covariance
  const tr = (v11 + v22) / 2, df = Math.sqrt(((v11 - v22) / 2) ** 2 + v12 * v12);
  const varMin = tr - df, varMax = tr + df;
  const angle = 0.5 * Math.atan2(2 * v12, v11 - v22);
  return { N, mu, meanX: mx, meanY: my, meanZ: mz, varMin, varMax, angle, xi2: (N * varMin) / (mean * mean) };
}
export function bestSqueeze(N: number): Squeeze {
  let best = squeezing(N, 1e-4), lo = 1e-4, hi = Math.PI / 2;
  const grid = 240;
  for (let i = 1; i <= grid; i++) {
    const mu = lo * Math.pow(hi / lo, i / grid);
    const q = squeezing(N, mu);
    if (q.xi2 < best.xi2) best = q;
  }
  // refine by golden section around the best grid point
  let a = best.mu / Math.pow(hi / lo, 1 / grid), b = best.mu * Math.pow(hi / lo, 1 / grid);
  const gr = (Math.sqrt(5) - 1) / 2;
  let c = b - gr * (b - a), d = a + gr * (b - a);
  let fc = squeezing(N, c).xi2, fd = squeezing(N, d).xi2;
  for (let it = 0; it < 40; it++) {
    if (fc < fd) { b = d; d = c; fd = fc; c = b - gr * (b - a); fc = squeezing(N, c).xi2; }
    else { a = c; c = d; fc = fd; d = a + gr * (b - a); fd = squeezing(N, d).xi2; }
  }
  return squeezing(N, (a + b) / 2);
}
// Phase error with a squeezed probe at its best twist: xi / sqrt(N).
export const squeezedSens = (N: number, xi2: number) => Math.sqrt(xi2 / N);
export function logSlope(xs: number[], ys: number[]): number {
  const lx = xs.map(Math.log), ly = ys.map(Math.log), n = xs.length;
  const mx = lx.reduce((a, b) => a + b, 0) / n, my = ly.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0;
  for (let i = 0; i < n; i++) { num += (lx[i] - mx) * (ly[i] - my); den += (lx[i] - mx) ** 2; }
  return num / den;
}
