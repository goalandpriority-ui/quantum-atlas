// Quantum state and process tomography of one and two qubits: Pauli measurements, linear inversion,
// projection onto physical states, and a process reconstruction of a single-qubit channel.
import type { CM } from "./linalg";
import { zeros, eye, mul, kron, scale, add, trace, funcH, eigvalsH, sub, fromRows } from "./linalg";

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
function gauss(r: () => number) { return Math.sqrt(-2 * Math.log(Math.max(r(), 1e-300))) * Math.cos(2 * Math.PI * r()); }

/** Binomial draw; exact for small n, normal or Poisson approximation for large n. */
export function binom(n: number, p: number, r: () => number): number {
  if (p <= 0) return 0;
  if (p >= 1) return n;
  const v = n * p * (1 - p);
  if (n <= 200) { let k = 0; for (let i = 0; i < n; i++) if (r() < p) k++; return k; }
  if (v > 25) return Math.min(n, Math.max(0, Math.round(n * p + Math.sqrt(v) * gauss(r))));
  const flip = p > 0.5, q = flip ? 1 - p : p, lam = n * q;
  let L = Math.exp(-lam), k = 0, pr = 1;
  do { k++; pr *= r(); } while (pr > L && k < n);
  const x = Math.min(n, k - 1);
  return flip ? n - x : x;
}

const P1: CM[] = [
  eye(2),
  fromRows([[0, 1], [1, 0]]),
  fromRows([[0, 0], [0, 0]], [[0, -1], [1, 0]]),
  fromRows([[1, 0], [0, -1]]),
];
export const PAULI_NAMES = ["I", "X", "Y", "Z"];
const P2: CM[][] = P1.map((a) => P1.map((b) => kron(a, b)));

export const expect = (rho: CM, P: CM) => trace(mul(rho, P))[0];

export function pureRho(re: number[], im: number[]): CM {
  const n = re.length, m = zeros(n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { m.re[i * n + j] = re[i] * re[j] + im[i] * im[j]; m.im[i * n + j] = im[i] * re[j] - re[i] * im[j]; }
  return m;
}
const S2 = Math.SQRT1_2;
export const BELL = { re: [S2, 0, 0, S2], im: [0, 0, 0, 0] };

export type Kind2 = "bell" | "werner" | "product" | "classical" | "mixed";
export const KIND_LABEL: Record<Kind2, string> = { bell: "Bell state", werner: "Bell state with white noise", product: "Product state |0⟩|+⟩", classical: "Classical mixture of |00⟩ and |11⟩", mixed: "Maximally mixed" };
export function trueState2(kind: Kind2, v = 0.8): CM {
  if (kind === "bell") return pureRho(BELL.re, BELL.im);
  if (kind === "werner") return add(scale(pureRho(BELL.re, BELL.im), v), scale(eye(4), (1 - v) / 4));
  if (kind === "product") return pureRho([S2, S2, 0, 0], [0, 0, 0, 0]);
  if (kind === "classical") return add(scale(pureRho([1, 0, 0, 0], [0, 0, 0, 0]), 0.5), scale(pureRho([0, 0, 0, 1], [0, 0, 0, 0]), 0.5));
  return scale(eye(4), 0.25);
}
/** Overlap of an operator with a pure target: the fidelity if the operator is a state. */
export function overlap(rho: CM, psi: { re: number[]; im: number[] }): number { return trace(mul(rho, pureRho(psi.re, psi.im)))[0]; }

/** Estimated expectation values E[a][b] of the 16 two-qubit Pauli strings from N shots in each of the 9 settings. */
export function measure2(rho: CM, N: number, r: () => number): number[][] {
  const T: number[][] = P2.map((row) => row.map((P) => expect(rho, P)));
  const E: number[][] = [[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  const mA: number[][] = [[], [], [], []], mB: number[][] = [[], [], [], []];
  for (let a = 1; a <= 3; a++) for (let b = 1; b <= 3; b++) {
    const pa = T[a][0], pb = T[0][b], pab = T[a][b];
    const p = [(1 + pa + pb + pab) / 4, (1 + pa - pb - pab) / 4, (1 - pa + pb - pab) / 4, (1 - pa - pb + pab) / 4];
    const c = [0, 0, 0, 0];
    let left = N, rem = 1;
    for (let k = 0; k < 3; k++) { const q = rem > 1e-15 ? Math.min(1, Math.max(0, p[k] / rem)) : 0; c[k] = binom(left, q, r); left -= c[k]; rem -= p[k]; }
    c[3] = left;
    E[a][b] = (c[0] - c[1] - c[2] + c[3]) / N;
    mA[a].push((c[0] + c[1] - c[2] - c[3]) / N);
    mB[b].push((c[0] - c[1] + c[2] - c[3]) / N);
  }
  for (let a = 1; a <= 3; a++) E[a][0] = mA[a].reduce((x, y) => x + y, 0) / 3;
  for (let b = 1; b <= 3; b++) E[0][b] = mB[b].reduce((x, y) => x + y, 0) / 3;
  return E;
}
export function linearInversion2(E: number[][]): CM {
  let rho = zeros(4);
  for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) rho = add(rho, scale(P2[a][b], E[a][b] / 4));
  return rho;
}

/** Nearest physical state (Frobenius norm): negative eigenvalues removed and the deficit taken equally from the others. This is the 2-norm projection of Smolin, Gambetta and Smith (PRL 108, 070502, 2012). */
export function projectPhysical(rho: CM): CM {
  const ev = eigvalsH(rho); // descending
  const d = ev.length, lam = ev.slice();
  let acc = 0, i = d - 1;
  while (i >= 0 && lam[i] + acc / (i + 1) < 0) { acc += lam[i]; lam[i] = 0; i--; }
  for (let j = 0; j <= i; j++) lam[j] += acc / (i + 1);
  return funcH(rho, (x) => {
    let best = 0, bd = Infinity;
    for (let k = 0; k < d; k++) { const dd = Math.abs(ev[k] - x); if (dd < bd) { bd = dd; best = k; } }
    return lam[best];
  });
}
export const minEig = (rho: CM) => { const e = eigvalsH(rho); return e[e.length - 1]; };
export const traceDist = (a: CM, b: CM) => 0.5 * eigvalsH(sub(a, b)).reduce((s, l) => s + Math.abs(l), 0);

export type Run2 = { minEig: number; physical: boolean; fLin: number; fProj: number; tdLin: number; tdProj: number };
export function run2(rho: CM, N: number, r: () => number): Run2 {
  const est = linearInversion2(measure2(rho, N, r));
  const proj = projectPhysical(est);
  const me = minEig(est);
  return { minEig: me, physical: me >= 0, fLin: overlap(est, BELL), fProj: overlap(proj, BELL), tdLin: traceDist(est, rho), tdProj: traceDist(proj, rho) };
}
export type Agg2 = { fracUnphysical: number; meanMinEig: number; tdLin: number; tdProj: number; fLin: number; fProj: number };
export function repeat2(rho: CM, N: number, reps: number, seed: number): Agg2 {
  const r = mulberry32(seed);
  const a: Agg2 = { fracUnphysical: 0, meanMinEig: 0, tdLin: 0, tdProj: 0, fLin: 0, fProj: 0 };
  for (let k = 0; k < reps; k++) {
    const x = run2(rho, N, r);
    if (!x.physical) a.fracUnphysical++;
    a.meanMinEig += x.minEig; a.tdLin += x.tdLin; a.tdProj += x.tdProj; a.fLin += x.fLin; a.fProj += x.fProj;
  }
  (Object.keys(a) as (keyof Agg2)[]).forEach((k) => { a[k] /= reps; });
  return a;
}

// ---------- one qubit ----------
export type V3 = [number, number, number];
export function measure1(v: V3, N: number, r: () => number): V3 {
  return [0, 1, 2].map((i) => (2 * binom(N, (1 + v[i]) / 2, r)) / N - 1) as V3;
}
export const len3 = (v: V3) => Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
export const dist3 = (a: V3, b: V3) => len3([a[0] - b[0], a[1] - b[1], a[2] - b[2]]);
export const proj3 = (v: V3): V3 => { const l = len3(v); return l <= 1 ? v : [v[0] / l, v[1] / l, v[2] / l]; };
/** Fidelity of two qubit states from Bloch vectors, for a pure first argument or in general. */
export function fid1(a: V3, b: V3): number {
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const sa = Math.sqrt(Math.max(0, 1 - len3(a) * len3(a))), sb = Math.sqrt(Math.max(0, 1 - len3(b) * len3(b)));
  return (1 + dot + sa * sb) / 2;
}

// ---------- process tomography of one qubit ----------
export type Chan = { M: number[][]; t: V3 };
export const CHAN_LABEL = { dep: "Depolarizing", rot: "Rotation about x", amp: "Amplitude damping" } as const;
export type ChanKind = keyof typeof CHAN_LABEL;
export function channel(kind: ChanKind, x: number): Chan {
  if (kind === "dep") return { M: [[1 - x, 0, 0], [0, 1 - x, 0], [0, 0, 1 - x]], t: [0, 0, 0] };
  if (kind === "rot") { const c = Math.cos(x), s = Math.sin(x); return { M: [[1, 0, 0], [0, c, -s], [0, s, c]], t: [0, 0, 0] }; }
  const g = Math.sqrt(1 - x);
  return { M: [[g, 0, 0], [0, g, 0], [0, 0, 1 - x]], t: [0, 0, x] };
}
export const avgInfidelityChan = (c: Chan) => (3 - (c.M[0][0] + c.M[1][1] + c.M[2][2])) / 6;
const AX: V3[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
/** Reconstruct the affine map from tomography of the outputs for the six axis inputs. prep and meas are bit-flip probabilities. */
export function processTomography(c: Chan, N: number, prep: number, meas: number, r: () => number): Chan {
  const outs: V3[] = AX.map((s) => {
    const sp = s.map((x) => x * (1 - 2 * prep));
    const o = [0, 1, 2].map((i) => c.M[i][0] * sp[0] + c.M[i][1] * sp[1] + c.M[i][2] * sp[2] + c.t[i]) as V3;
    const om = o.map((x) => x * (1 - 2 * meas)) as V3;
    return measure1(om, N, r);
  });
  const M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  const t: V3 = [0, 0, 0];
  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < 3; i++) { M[i][k] = (outs[2 * k][i] - outs[2 * k + 1][i]) / 2; t[i] += (outs[2 * k][i] + outs[2 * k + 1][i]) / 6; }
  }
  return { M, t };
}
