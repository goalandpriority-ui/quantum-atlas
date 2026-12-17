// Quantum annealing of small Ising problems, simulated exactly, with a classical simulated-annealing comparison.
// H(s) = -(1-s) sum_i X_i + s H_P,   H_P = sum_i h_i Z_i + sum_{i<j} J_ij Z_i Z_j,   s = t/T. Units: hbar = 1, transverse-field coefficient 1.
import { jacobi } from "./linalg";
import { mulberry32 } from "./sim";

export type Problem = { name: string; n: number; h: number[]; J: [number, number, number][] };

/** Spin of qubit q in basis state z: bit 0 -> +1, bit 1 -> -1, qubit 0 is the leftmost bit. */
const spin = (z: number, n: number, q: number) => (((z >> (n - 1 - q)) & 1) ? -1 : 1);
export function energy(p: Problem, z: number): number {
  let e = 0;
  for (let i = 0; i < p.n; i++) e += p.h[i] * spin(z, p.n, i);
  for (const [i, j, w] of p.J) e += w * spin(z, p.n, i) * spin(z, p.n, j);
  return e;
}
export function allEnergies(p: Problem): number[] { return Array.from({ length: 2 ** p.n }, (_, z) => energy(p, z)); }
export function bruteForce(p: Problem): { e0: number; ground: number[]; gap: number } {
  const E = allEnergies(p), e0 = Math.min(...E), ground = E.map((e, z) => (Math.abs(e - e0) < 1e-9 ? z : -1)).filter((z) => z >= 0);
  const higher = E.filter((e) => e > e0 + 1e-9);
  return { e0, ground, gap: higher.length ? Math.min(...higher) - e0 : 0 };
}
export const bits = (z: number, n: number) => z.toString(2).padStart(n, "0");

/** Dense Hamiltonian at s. */
export function hamiltonian(p: Problem, s: number): number[][] {
  const N = 2 ** p.n, E = allEnergies(p), H = Array.from({ length: N }, () => new Array<number>(N).fill(0));
  for (let z = 0; z < N; z++) { H[z][z] = s * E[z]; for (let q = 0; q < p.n; q++) H[z][z ^ (1 << (p.n - 1 - q))] -= 1 - s; }
  return H;
}
const noField = (p: Problem) => p.h.every((x) => Math.abs(x) < 1e-12);
/** Hamiltonian restricted to the sector that is even under flipping every spin (valid when there is no longitudinal field). Basis: (|z> + |complement of z>)/sqrt 2. */
export function sectorHamiltonian(p: Problem, s: number): number[][] {
  const N = 2 ** p.n, M = N / 2, E = allEnergies(p), idx = (z: number) => Math.min(z, N - 1 - z);
  const H = Array.from({ length: M }, () => new Array<number>(M).fill(0));
  for (let k = 0; k < M; k++) { H[k][k] += s * E[k]; for (let q = 0; q < p.n; q++) H[k][idx(k ^ (1 << (p.n - 1 - q)))] -= 1 - s; }
  return H;
}

/** Lowest k eigenvalues at s, ascending. If sector is true and there is no longitudinal field, the even-parity sector (the sector of the start state) is used. */
export function levels(p: Problem, s: number, k: number, sector: boolean): number[] {
  const H = sector && noField(p) ? sectorHamiltonian(p, s) : hamiltonian(p, s);
  return jacobi(H).values.slice().sort((a, b) => a - b).slice(0, k);
}
/** Number of classical ground states that the dynamics can reach: half of them when the global flip symmetry pairs them up. */
export function groundManifold(p: Problem): number { const g = bruteForce(p).ground.length; return noField(p) ? Math.max(1, g / 2) : g; }
/** Gap between the ground manifold and the first level above it, scanned along the schedule. For a non-degenerate problem this is the usual gap. */
export function gapScan(p: Problem, m: number): { s: number[]; gap: number[]; minGap: number; at: number; d: number } {
  const d = groundManifold(p), s = Array.from({ length: m + 1 }, (_, i) => i / m), gap: number[] = [];
  for (const x of s) { const l = levels(p, x, d + 1, true); gap.push(l[d] - l[d - 1]); }
  let at = 0; gap.forEach((g, i) => { if (g < gap[at]) at = i; });
  return { s, gap, minGap: gap[at], at: s[at], d };
}

/** Time evolution with a linear schedule by second-order split steps. Returns the probability of each basis state at the end and, optionally, the ground-set population along the way. */
export function anneal(p: Problem, T: number, steps: number, trace = 0): { prob: number[]; success: number; trace: { s: number; pop: number }[] } {
  const n = p.n, N = 2 ** n, E = allEnergies(p), { ground } = bruteForce(p);
  let re = new Array<number>(N).fill(1 / Math.sqrt(N)), im = new Array<number>(N).fill(0);
  const dt = T / steps, out: { s: number; pop: number }[] = [];
  const pop = () => ground.reduce((a, z) => a + re[z] * re[z] + im[z] * im[z], 0);
  const every = trace > 0 ? Math.max(1, Math.floor(steps / trace)) : 0;
  for (let k = 0; k < steps; k++) {
    const s = (k + 0.5) / steps, A = (1 - s) * dt, B = s * dt;
    // diagonal half step
    for (let z = 0; z < N; z++) { const ph = -0.5 * B * E[z], c = Math.cos(ph), sn = Math.sin(ph), a = re[z], b = im[z]; re[z] = a * c - b * sn; im[z] = a * sn + b * c; }
    // exp(+i A X_q) on every qubit: cos A + i sin A X
    const c = Math.cos(A), sn = Math.sin(A);
    for (let q = 0; q < n; q++) {
      const bit = 1 << (n - 1 - q);
      for (let z = 0; z < N; z++) if (!(z & bit)) {
        const w = z | bit, ar = re[z], ai = im[z], br = re[w], bi = im[w];
        re[z] = c * ar - sn * bi; im[z] = c * ai + sn * br;
        re[w] = c * br - sn * ai; im[w] = c * bi + sn * ar;
      }
    }
    for (let z = 0; z < N; z++) { const ph = -0.5 * B * E[z], cc = Math.cos(ph), ss = Math.sin(ph), a = re[z], b = im[z]; re[z] = a * cc - b * ss; im[z] = a * ss + b * cc; }
    if (every && (k + 1) % every === 0) out.push({ s: (k + 1) / steps, pop: pop() });
  }
  const prob = re.map((x, z) => x * x + im[z] * im[z]);
  return { prob, success: pop(), trace: out };
}

/** Simulated annealing: single-spin Metropolis with inverse temperature rising linearly. Returns the fraction of runs ending in a ground state. */
export function simulatedAnnealing(p: Problem, sweeps: number, runs: number, seed: number): number {
  const rnd = mulberry32(seed), n = p.n, E = allEnergies(p), { e0 } = bruteForce(p);
  const mags = [...p.J.map((x) => Math.abs(x[2])), ...p.h.map(Math.abs)].filter((x) => x > 0), c = mags.reduce((x, y) => x + y, 0) / Math.max(1, mags.length);
  const b0 = 0.2 / c, b1 = 6 / c;
  let hit = 0;
  for (let r = 0; r < runs; r++) {
    let z = Math.floor(rnd() * 2 ** n), e = E[z];
    for (let t = 0; t < sweeps; t++) {
      const beta = b0 + ((b1 - b0) * t) / Math.max(1, sweeps - 1);
      for (let k = 0; k < n; k++) { const zn = z ^ (1 << Math.floor(rnd() * n)), d = E[zn] - e; if (d <= 0 || rnd() < Math.exp(-beta * d)) { z = zn; e = E[zn]; } }
    }
    if (Math.abs(e - e0) < 1e-9) hit++;
  }
  return hit / runs;
}

export function randomProblem(n: number, seed: number, field = false): Problem {
  const rnd = mulberry32(seed), g = () => { const u = Math.max(rnd(), 1e-12), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const J: [number, number, number][] = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) J.push([i, j, g()]);
  return { name: `Random spin glass, ${n} spins`, n, h: Array.from({ length: n }, () => (field ? 0.5 * g() : 0)), J };
}
/** Max-Cut as an Ising problem: minimise sum w_ij s_i s_j, so edges between opposite spins lower the energy. */
export function maxCut(name: string, n: number, edges: [number, number, number][]): Problem { return { name, n, h: new Array(n).fill(0), J: edges.map(([i, j, w]) => [i, j, w]) }; }
export const cutValue = (edges: [number, number, number][], z: number, n: number) => edges.reduce((a, [i, j, w]) => a + (spin(z, n, i) !== spin(z, n, j) ? w : 0), 0);

const RING5: [number, number, number][] = [[0, 1, 1.0], [1, 2, 1.2], [2, 3, 0.9], [3, 4, 1.1], [4, 0, 1.3]];
const GRAPH6: [number, number, number][] = [[0, 1, 1.0], [0, 2, 1.3], [1, 2, 0.8], [1, 3, 1.1], [2, 4, 0.9], [3, 4, 1.2], [3, 5, 0.7], [4, 5, 1.4], [0, 5, 1.05]];
export const PRESETS: { id: string; edges?: [number, number, number][]; problem: Problem }[] = [
  { id: "ring5", edges: RING5, problem: maxCut("Max-Cut on a weighted 5-cycle", 5, RING5) },
  { id: "graph6", edges: GRAPH6, problem: maxCut("Max-Cut on a weighted 6-node graph", 6, GRAPH6) },
  { id: "glass6", problem: randomProblem(6, 11) },
  { id: "field5", problem: { name: "Ising chain of 5 spins with local fields", n: 5, h: [0.6, -0.4, 0.3, -0.5, 0.2], J: [[0, 1, -1], [1, 2, -1], [2, 3, -1], [3, 4, -1]] } },
];
/** The unweighted 5-cycle, kept for the explanation of degenerate ground states. */
export const RING5_UNWEIGHTED: Problem = maxCut("Max-Cut on an unweighted 5-cycle (degenerate)", 5, [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 4, 1], [4, 0, 1]]);

/** Smallest total time T (on a doubling-then-bisect search) at which the linear anneal reaches the target success probability; returns null if not reached by Tmax. The doubling tests T = 1, 2, 4, ... up to Tmax, so Tmax should be a power of two (it was 320 until December 2026, when the last time actually tested was 256). */
export function timeToTarget(p: Problem, target: number, Tmax = 256): number | null {
  const run = (T: number) => anneal(p, T, Math.min(3000, Math.max(200, Math.round(25 * T)))).success;
  let lo = 0.5, hi = 1;
  while (run(hi) < target) { lo = hi; hi *= 2; if (hi > Tmax) return null; }
  for (let k = 0; k < 8; k++) { const mid = (lo + hi) / 2; if (run(mid) >= target) hi = mid; else lo = mid; }
  return hi;
}
/** Statistics over random spin glasses of size n: minimum gap and time to reach 90 percent. */
export function gapStats(n: number, count: number, seed0: number, withTime: boolean): { gaps: number[]; times: (number | null)[] } {
  const gaps: number[] = [], times: (number | null)[] = [];
  for (let k = 0; k < count; k++) { const p = randomProblem(n, seed0 + k, true); gaps.push(gapScan(p, 40).minGap); times.push(withTime ? timeToTarget(p, 0.9) : null); }
  return { gaps, times };
}
