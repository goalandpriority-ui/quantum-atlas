// Density matrices: Bloch picture, purity, entropy, ensembles, partial trace, fidelity and trace distance.
import { CM, zeros, eye, fromRows, mul, add, sub, scale, trace, kron, outer, eigvalsH, sqrtH, dagger } from "./linalg";

export const PAULI_X = fromRows([[0, 1], [1, 0]]);
export const PAULI_Y = fromRows([[0, 0], [0, 0]], [[0, -1], [1, 0]]);
export const PAULI_Z = fromRows([[1, 0], [0, -1]]);
export const I2 = eye(2);

export function blochToRho(x: number, y: number, z: number): CM {
  return add(scale(I2, 0.5), add(scale(PAULI_X, x / 2), add(scale(PAULI_Y, y / 2), scale(PAULI_Z, z / 2))));
}
export function rhoToBloch(r: CM): [number, number, number] {
  return [trace(mul(r, PAULI_X))[0], trace(mul(r, PAULI_Y))[0], trace(mul(r, PAULI_Z))[0]];
}
export const purity = (r: CM) => trace(mul(r, r))[0];
export function entropy(r: CM): number {
  return -eigvalsH(r).reduce((s, l) => (l > 1e-12 ? s + l * Math.log2(l) : s), 0);
}
export const eigenvalues = (r: CM) => eigvalsH(r);

/** Mixture of pure states: weights p_i and amplitude vectors. */
export function ensemble(ps: number[], states: { re: number[]; im: number[] }[]): CM {
  let rho = zeros(states[0].re.length);
  ps.forEach((p, i) => { rho = add(rho, scale(outer(states[i].re, states[i].im), p)); });
  return rho;
}
const s2 = Math.SQRT1_2;
export const KETS = {
  zero: { re: [1, 0], im: [0, 0] }, one: { re: [0, 1], im: [0, 0] },
  plus: { re: [s2, s2], im: [0, 0] }, minus: { re: [s2, -s2], im: [0, 0] },
  plusI: { re: [s2, 0], im: [0, s2] }, minusI: { re: [s2, 0], im: [0, -s2] },
};

/** Partial trace over the qubits not in `keep`, for n qubits (qubit 0 is the most significant bit). */
export function partialTrace(r: CM, nq: number, keep: number[]): CM {
  const dim = 1 << nq, kept = keep.slice().sort((a, b) => a - b), traced = Array.from({ length: nq }, (_, i) => i).filter((i) => !kept.includes(i));
  const dk = 1 << kept.length, out = zeros(dk);
  const bit = (idx: number, q: number) => (idx >> (nq - 1 - q)) & 1;
  const sub = (idx: number, qs: number[]) => qs.reduce((acc, q) => (acc << 1) | bit(idx, q), 0);
  for (let i = 0; i < dim; i++) for (let j = 0; j < dim; j++) {
    if (sub(i, traced) !== sub(j, traced)) continue;
    const a = sub(i, kept), b = sub(j, kept);
    out.re[a * dk + b] += r.re[i * dim + j]; out.im[a * dk + b] += r.im[i * dim + j];
  }
  return out;
}

export type NamedState = "bell" | "ghz" | "w" | "product" | "mixed" | "cluster";
export function multiQubitState(kind: NamedState, nq: number): CM {
  const dim = 1 << nq, re = new Array(dim).fill(0), im = new Array(dim).fill(0);
  if (kind === "bell" || kind === "ghz") { re[0] = s2; re[dim - 1] = s2; return outer(re, im); }
  if (kind === "w") { for (let q = 0; q < nq; q++) re[1 << q] = 1 / Math.sqrt(nq); return outer(re, im); }
  if (kind === "product") { re[0] = 1; return outer(re, im); }
  return scale(eye(dim), 1 / dim);
}

/** Uhlmann fidelity (Tr sqrt(sqrt(rho) sigma sqrt(rho)))^2. */
export function fidelity(r: CM, s: CM): number {
  const sr = sqrtH(r), m = mul(mul(sr, s), sr);
  const t = eigvalsH(m).reduce((a, l) => a + Math.sqrt(Math.max(0, l)), 0);
  return t * t;
}
export function traceDistance(r: CM, s: CM): number {
  return 0.5 * eigvalsH(sub(r, s)).reduce((a, l) => a + Math.abs(l), 0);
}
/** Closed form for qubits: F = Tr(rho sigma) + 2 sqrt(det rho det sigma). */
export function fidelityQubit(r: CM, s: CM): number {
  const det = (m: CM) => m.re[0] * m.re[3] - m.im[0] * m.im[3] - (m.re[1] * m.re[2] - m.im[1] * m.im[2]);
  return trace(mul(r, s))[0] + 2 * Math.sqrt(Math.max(0, det(r) * det(s)));
}
export const isHermitian = (r: CM) => { const d = dagger(r); return r.re.every((x, i) => Math.abs(x - d.re[i]) < 1e-12) && r.im.every((x, i) => Math.abs(x - d.im[i]) < 1e-12); };
