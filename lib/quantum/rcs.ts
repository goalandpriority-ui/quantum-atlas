// Random circuit sampling on a chain of qubits, simulated exactly, with cross-entropy benchmarking.
// Layer l: a random single-qubit gate from {sqrt X, sqrt Y, sqrt W} on every qubit (never the same gate twice in a row on one qubit),
// then CZ on neighbouring pairs (i, i+1) with i of the same parity as l. Qubit 0 is the leftmost bit of a basis label.
import { mulberry32 } from "./sim";

export type Gate1 = 0 | 1 | 2; // sqrt X, sqrt Y, sqrt W
export type Layer = { g: Gate1[]; cz: number[] }; // cz holds the left index of each CZ pair
export type Circ = { n: number; layers: Layer[] };

export const GATE_NAMES = ["√X", "√Y", "√W"];
const h = Math.SQRT1_2;
// sqrt(P) = ((1+i) I + (1-i) P) / 2 for P in {X, Y, W} since P^2 = I. Entries as [re, im] of [[a,b],[c,d]].
type C = [number, number];
const U: C[][] = [
  [[0.5, 0.5], [0.5, -0.5], [0.5, -0.5], [0.5, 0.5]], // sqrt X
  [[0.5, 0.5], [-0.5, -0.5], [0.5, 0.5], [0.5, 0.5]], // sqrt Y
  [[0, 0], [0, 0], [0, 0], [0, 0]], // sqrt W, filled in below
];
// sqrt W with W = (X + Y)/sqrt2: W = [[0, (1-i)/sqrt2],[(1+i)/sqrt2, 0]]. Off-diagonals are (1-i)/2 * W[0][1] and (1-i)/2 * W[1][0].
{
  const w01: C = [h, -h], w10: C = [h, h], f: C = [0.5, -0.5];
  const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  U[2] = [[0.5, 0.5], mul(f, w01), mul(f, w10), [0.5, 0.5]];
}

export function randomCircuit(n: number, depth: number, seed: number): Circ {
  const rnd = mulberry32(seed), layers: Layer[] = [], prev = new Array<number>(n).fill(-1);
  for (let l = 0; l < depth; l++) {
    const g: Gate1[] = [];
    for (let q = 0; q < n; q++) { let x = Math.floor(rnd() * 3); if (x === prev[q]) x = (x + 1 + Math.floor(rnd() * 2)) % 3; prev[q] = x; g.push(x as Gate1); }
    const cz: number[] = []; for (let i = l % 2; i + 1 < n; i += 2) cz.push(i);
    layers.push({ g, cz });
  }
  return { n, layers };
}
export const gateCounts = (c: Circ) => ({ one: c.n * c.layers.length, two: c.layers.reduce((a, l) => a + l.cz.length, 0) });

export type St = { re: Float64Array; im: Float64Array };
const fresh = (n: number): St => { const re = new Float64Array(1 << n); re[0] = 1; return { re, im: new Float64Array(1 << n) }; };
function apply1(s: St, n: number, q: number, m: C[]) {
  const bit = 1 << (n - 1 - q), N = 1 << n;
  const [ar, ai] = m[0], [br, bi] = m[1], [cr, ci] = m[2], [dr, di] = m[3];
  for (let z = 0; z < N; z++) if (!(z & bit)) {
    const w = z | bit, xr = s.re[z], xi = s.im[z], yr = s.re[w], yi = s.im[w];
    s.re[z] = ar * xr - ai * xi + br * yr - bi * yi; s.im[z] = ar * xi + ai * xr + br * yi + bi * yr;
    s.re[w] = cr * xr - ci * xi + dr * yr - di * yi; s.im[w] = cr * xi + ci * xr + dr * yi + di * yr;
  }
}
const PX: C[] = [[0, 0], [1, 0], [1, 0], [0, 0]], PY: C[] = [[0, 0], [0, -1], [0, 1], [0, 0]], PZ: C[] = [[1, 0], [0, 0], [0, 0], [-1, 0]];
const PAULI = [PX, PY, PZ];
function applyCZ(s: St, n: number, a: number, b: number) {
  const ba = 1 << (n - 1 - a), bb = 1 << (n - 1 - b), N = 1 << n;
  for (let z = 0; z < N; z++) if ((z & ba) && (z & bb)) { s.re[z] = -s.re[z]; s.im[z] = -s.im[z]; }
}
export const probs = (s: St) => Array.from(s.re, (x, z) => x * x + s.im[z] * s.im[z]);

/** Run the circuit. Optional Pauli noise: after each one-qubit gate with probability e1, after each CZ with probability e2 on each of its qubits' pair, a random Pauli error. Optional dropped CZ gates (set of "layer:index" keys). */
export function run(c: Circ, opt?: { e1: number; e2: number; rnd: () => number; drop?: Set<string> }): St {
  const n = c.n, s = fresh(n);
  c.layers.forEach((L, li) => {
    for (let q = 0; q < n; q++) { apply1(s, n, q, U[L.g[q]]); if (opt && opt.rnd() < opt.e1) apply1(s, n, q, PAULI[Math.floor(opt.rnd() * 3)]); }
    L.cz.forEach((a) => {
      if (opt?.drop?.has(`${li}:${a}`)) return;
      applyCZ(s, n, a, a + 1);
      if (opt && opt.rnd() < opt.e2) { // a random non-identity two-qubit Pauli
        let k = 1 + Math.floor(opt.rnd() * 15); const pa = k & 3, pb = k >> 2;
        if (pa) apply1(s, n, a, PAULI[pa - 1]); if (pb) apply1(s, n, a + 1, PAULI[pb - 1]);
      }
    });
  });
  return s;
}

/** Linear cross-entropy fidelity of a distribution q against the ideal distribution p: N sum q p - 1. */
export function xebExact(p: number[], q: number[]): number { let t = 0; for (let i = 0; i < p.length; i++) t += p[i] * q[i]; return p.length * t - 1; }
/** XEB estimated from M samples drawn from q. */
export function xebSampled(p: number[], q: number[], M: number, rnd: () => number): number {
  const cum = new Float64Array(q.length); let t = 0; for (let i = 0; i < q.length; i++) { t += q[i]; cum[i] = t; }
  let acc = 0; for (let k = 0; k < M; k++) { const u = rnd() * t; let lo = 0, hi = q.length - 1; while (lo < hi) { const mid = (lo + hi) >> 1; if (cum[mid] < u) lo = mid + 1; else hi = mid; } acc += p[lo]; }
  return (p.length * acc) / M - 1;
}
/** Average noisy-circuit distribution over trajectories. */
export function noisyDistribution(c: Circ, e1: number, e2: number, traj: number, seed: number): number[] {
  const rnd = mulberry32(seed), N = 1 << c.n, avg = new Array<number>(N).fill(0);
  for (let t = 0; t < traj; t++) { const p = probs(run(c, { e1, e2, rnd })); for (let i = 0; i < N; i++) avg[i] += p[i] / traj; }
  return avg;
}
/** Product-of-fidelities prediction, the digital error model: (1-e1)^G1 (1-e2)^G2. */
export function predictedFidelity(c: Circ, e1: number, e2: number) { const g = gateCounts(c); return Math.pow(1 - e1, g.one) * Math.pow(1 - e2, g.two); }

/** Distribution of the circuit with a chosen fraction of its CZ gates removed (a crude classical shortcut). */
export function droppedDistribution(c: Circ, frac: number, seed: number): number[] {
  const rnd = mulberry32(seed), drop = new Set<string>();
  c.layers.forEach((L, li) => L.cz.forEach((a) => { if (rnd() < frac) drop.add(`${li}:${a}`); }));
  return probs(run(c, { e1: 0, e2: 0, rnd: () => 1, drop }));
}
/** Remove every CZ that crosses the cut between qubit k-1 and k. */
export function cutDistribution(c: Circ, k: number): number[] {
  const drop = new Set<string>(); c.layers.forEach((L, li) => L.cz.forEach((a) => { if (a === k - 1) drop.add(`${li}:${a}`); }));
  return probs(run(c, { e1: 0, e2: 0, rnd: () => 1, drop }));
}
/** Moments for Porter-Thomas: histogram of N p, collision probability, entropy. */
export function porterThomas(p: number[], bins: number, xmax: number) {
  const N = p.length, hist = new Array<number>(bins).fill(0); let sum2 = 0, ent = 0;
  for (const x of p) { const y = N * x, b = Math.min(bins - 1, Math.floor((y / xmax) * bins)); if (y < xmax) hist[b]++; sum2 += x * x; if (x > 0) ent -= x * Math.log(x); }
  return { density: hist.map((c) => c / N / (xmax / bins)), collision: sum2, expectedCollision: 2 / (N + 1), entropy: ent, maxEntropy: Math.log(N), pt: ent !== 0 ? Math.log(N) - 1 + 0.5772156649 : 0 };
}
export const memoryBytes = (n: number) => 16 * Math.pow(2, n);
export const dumpCircuit = (c: Circ) => JSON.stringify(c);
