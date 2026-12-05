// Oracle algorithms: Deutsch-Jozsa, Bernstein-Vazirani and Simon.
// Exact state-vector simulation. Qubit 0 is the most significant bit of the basis index.
import { mulberry32 } from "./sim";

export type Vec = { t: number; re: Float64Array; im: Float64Array };

export function basis(t: number, idx = 0): Vec {
  const re = new Float64Array(1 << t);
  re[idx] = 1;
  return { t, re, im: new Float64Array(1 << t) };
}

const R2 = Math.SQRT1_2;

export function hadamard(v: Vec, q: number) {
  const stride = 1 << (v.t - 1 - q);
  for (let i = 0; i < 1 << v.t; i++) {
    if (i & stride) continue;
    const j = i | stride;
    const ar = v.re[i], ai = v.im[i], br = v.re[j], bi = v.im[j];
    v.re[i] = (ar + br) * R2; v.im[i] = (ai + bi) * R2;
    v.re[j] = (ar - br) * R2; v.im[j] = (ai - bi) * R2;
  }
}

export function hadamardAll(v: Vec, qubits: number[]) {
  for (const q of qubits) hadamard(v, q);
}

export function pauliX(v: Vec, q: number) {
  const stride = 1 << (v.t - 1 - q);
  for (let i = 0; i < 1 << v.t; i++) {
    if (i & stride) continue;
    const j = i | stride;
    [v.re[i], v.re[j]] = [v.re[j], v.re[i]];
    [v.im[i], v.im[j]] = [v.im[j], v.im[i]];
  }
}

/** |x>|y> -> |x>|y xor f(x)> with the ancilla as the last qubit (t = n + 1). */
export function applyBitOracle(v: Vec, n: number, f: number[]) {
  for (let x = 0; x < 1 << n; x++) {
    if (!f[x]) continue;
    const i = x * 2, j = x * 2 + 1;
    [v.re[i], v.re[j]] = [v.re[j], v.re[i]];
    [v.im[i], v.im[j]] = [v.im[j], v.im[i]];
  }
}

/** |x>|y> -> |x>|y xor g(x)> for n-bit outputs (t = 2n). */
export function applyWideOracle(v: Vec, n: number, g: number[]) {
  const size = 1 << n;
  const re = new Float64Array(size * size), im = new Float64Array(size * size);
  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      const from = x * size + y, to = x * size + (y ^ g[x]);
      re[to] = v.re[from]; im[to] = v.im[from];
    }
  }
  v.re.set(re); v.im.set(im);
}

/** Probability of each value of the first k qubits. */
export function marginal(v: Vec, k: number): number[] {
  const rest = v.t - k;
  const out = new Array<number>(1 << k).fill(0);
  for (let i = 0; i < 1 << v.t; i++) out[i >> rest] += v.re[i] ** 2 + v.im[i] ** 2;
  return out;
}

export const parity = (x: number) => { let p = 0; while (x) { p ^= x & 1; x >>= 1; } return p; };
export const popcount = (x: number) => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
export const bits = (x: number, n: number) => x.toString(2).padStart(n, "0");

// ---------------------------------------------------------------- functions

export type FnKind = "const0" | "const1" | "parity" | "msb" | "random" | "custom";

export function buildFunction(n: number, kind: FnKind, opts: { mask?: number; seed?: number; custom?: number[] } = {}): number[] {
  const N = 1 << n;
  switch (kind) {
    case "const0": return new Array(N).fill(0);
    case "const1": return new Array(N).fill(1);
    case "parity": { const a = opts.mask && opts.mask < N ? opts.mask : N - 1; return Array.from({ length: N }, (_, x) => parity(x & a)); }
    case "msb": return Array.from({ length: N }, (_, x) => (x >> (n - 1)) & 1);
    case "random": {
      const rng = mulberry32(opts.seed ?? 1);
      const idx = Array.from({ length: N }, (_, i) => i);
      for (let i = N - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      const f = new Array(N).fill(0);
      for (let k = 0; k < N / 2; k++) f[idx[k]] = 1;
      return f;
    }
    default: return opts.custom && opts.custom.length === N ? opts.custom.slice() : new Array(N).fill(0);
  }
}

export type Class = "constant" | "balanced" | "neither";
export function classify(f: number[]): Class {
  const ones = f.reduce((a, b) => a + b, 0);
  if (ones === 0 || ones === f.length) return "constant";
  return ones * 2 === f.length ? "balanced" : "neither";
}

// ---------------------------------------------------------------- Deutsch-Jozsa

export type Stage = { name: string; note: string; re: number[]; im: number[] };

/** Amplitudes of the n input qubits, read off the ancilla = |-> branch. */
function inputAmps(v: Vec, n: number) {
  const re: number[] = [], im: number[] = [];
  for (let x = 0; x < 1 << n; x++) { re.push(v.re[x * 2] * Math.SQRT2); im.push(v.im[x * 2] * Math.SQRT2); }
  return { re, im };
}

export type DJRun = { n: number; stages: Stage[]; probs: number[]; pZero: number; closedForm: number };

export function djRun(n: number, f: number[]): DJRun {
  const t = n + 1;
  const v = basis(t, 0);
  const stages: Stage[] = [];
  const zero = new Array(1 << n).fill(0); zero[0] = 1;
  stages.push({ name: "Start", note: "All n input qubits are 0 and the answer qubit is 0.", re: zero, im: new Array(1 << n).fill(0) });
  pauliX(v, n);
  stages.push({ name: "Flip answer qubit", note: "X on the last qubit puts it in |1>. The inputs are untouched.", re: zero, im: new Array(1 << n).fill(0) });
  hadamardAll(v, Array.from({ length: t }, (_, q) => q));
  let a = inputAmps(v, n);
  stages.push({ name: "Hadamard on every qubit", note: "The inputs hold every x with equal weight. The answer qubit is in |−>.", ...a });
  applyBitOracle(v, n, f);
  a = inputAmps(v, n);
  stages.push({ name: "Oracle: phase kickback", note: "Each x with f(x) = 1 has had its sign flipped. The answer qubit is still |−>.", ...a });
  hadamardAll(v, Array.from({ length: n }, (_, q) => q));
  a = inputAmps(v, n);
  stages.push({ name: "Hadamard on the inputs", note: "Interference: the amplitude of 00…0 is the average of all the signs.", ...a });
  const probs = marginal(v, n);
  const N = 1 << n;
  const closedForm = Math.abs(f.reduce((s, b) => s + (b ? -1 : 1), 0)) / N;
  return { n, stages, probs, pZero: probs[0], closedForm: closedForm * closedForm };
}

/** Chance that k distinct classical queries to a balanced function all agree (so a guesser is fooled). */
export function classicalFooled(n: number, k: number): number {
  const N = 1 << n, half = N / 2;
  if (k <= 1) return 1;
  if (k > half) return 0;
  let p = 1;
  for (let j = 0; j < k; j++) p *= (half - j) / (N - j);
  return Math.min(1, 2 * p);
}

// ---------------------------------------------------------------- Bernstein-Vazirani

export function bvFunction(n: number, s: number, b: number): number[] {
  return Array.from({ length: 1 << n }, (_, x) => parity(x & s) ^ b);
}

export function bvRun(n: number, s: number, b: number): DJRun {
  return djRun(n, bvFunction(n, s, b));
}

// ---------------------------------------------------------------- Simon

export type SimonRun = { n: number; s: number; g: number[]; dist: number[]; support: number[] };

export function simonFunction(n: number, s: number, seed: number): number[] {
  const N = 1 << n;
  const rng = mulberry32(seed);
  const perm = Array.from({ length: N }, (_, i) => i);
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  return Array.from({ length: N }, (_, x) => perm[Math.min(x, x ^ s)]);
}

export function simonRun(n: number, s: number, seed: number): SimonRun {
  const g = simonFunction(n, s, seed);
  const v = basis(2 * n, 0);
  hadamardAll(v, Array.from({ length: n }, (_, q) => q));
  applyWideOracle(v, n, g);
  hadamardAll(v, Array.from({ length: n }, (_, q) => q));
  const dist = marginal(v, n);
  const support = dist.map((p, y) => (p > 1e-9 ? y : -1)).filter((y) => y >= 0);
  return { n, s, g, dist, support };
}

export function sampleFrom(dist: number[], k: number, seed: number): number[] {
  const rng = mulberry32(seed);
  const cum: number[] = [];
  dist.reduce((a, p, i) => (cum[i] = a + p), 0);
  return Array.from({ length: k }, () => {
    const r = rng() * cum[cum.length - 1];
    let lo = 0;
    while (lo < cum.length - 1 && cum[lo] < r) lo++;
    return lo;
  });
}

/** Rank over GF(2) of a set of n-bit vectors. */
export function rankGF2(rows: number[]): number {
  const basisRows: number[] = [];
  for (let r of rows) {
    for (const b of basisRows) r = Math.min(r, r ^ b);
    if (r) basisRows.push(r);
  }
  return basisRows.length;
}

/** Every non-zero s that is orthogonal (mod 2) to all samples. */
export function simonCandidates(n: number, samples: number[]): number[] {
  const out: number[] = [];
  for (let s = 1; s < 1 << n; s++) if (samples.every((y) => parity(y & s) === 0)) out.push(s);
  return out;
}

/** Expected number of uniform draws from a d-dimensional GF(2) space until they span it. */
export function expectedSimonSamples(n: number): number {
  const d = n - 1;
  let e = 0;
  for (let i = 0; i < d; i++) e += 1 / (1 - 2 ** (i - d));
  return e;
}

/** Union-bound estimate of the chance that k classical queries already hold a collision. */
export function simonClassicalHit(n: number, k: number): number {
  return Math.min(1, ((k * (k - 1)) / 2) / ((1 << n) - 1));
}

export const djClassicalWorst = (n: number) => 2 ** (n - 1) + 1;
