// Single-qubit quantum channels: Kraus operators, Choi matrix, Bloch-ball image, composition and repetition.
import { CM, zeros, eye, fromRows, mul, add, sub, scale, dagger, trace, eigvalsH, jacobi } from "./linalg";
import { PAULI_X, PAULI_Y, PAULI_Z, I2, blochToRho, rhoToBloch } from "./density";

export type MapDef = { name: string; param: number; act: (r: CM) => CM; kraus?: CM[] };
export type ChannelId = "bitflip" | "phaseflip" | "bitphaseflip" | "depolarizing" | "ampdamp" | "phasedamp" | "thermal" | "transpose";

export const CHANNELS: { id: ChannelId; label: string; paramName: string; max: number; note: string }[] = [
  { id: "bitflip", label: "Bit flip", paramName: "flip chance p", max: 1, note: "Applies X with chance p." },
  { id: "phaseflip", label: "Phase flip", paramName: "flip chance p", max: 1, note: "Applies Z with chance p." },
  { id: "bitphaseflip", label: "Bit-phase flip", paramName: "flip chance p", max: 1, note: "Applies Y with chance p." },
  { id: "depolarizing", label: "Depolarizing", paramName: "p, in ρ → (1 − p) ρ + p I/2", max: 1, note: "Replaces the state with the maximally mixed state with chance p." },
  { id: "ampdamp", label: "Amplitude damping", paramName: "decay chance γ", max: 1, note: "Energy relaxation toward |0⟩. Not unital." },
  { id: "phasedamp", label: "Phase damping", paramName: "dephasing λ", max: 1, note: "Loses coherence and keeps populations." },
  { id: "thermal", label: "Thermal amplitude damping", paramName: "γ, with excited population N = 0.2", max: 1, note: "Relaxation toward a mixed state with population N in |1⟩." },
  { id: "transpose", label: "Transpose (not a channel)", paramName: "unused", max: 1, note: "Positive on states but not completely positive." },
];

const diag = (a: number, b: number) => fromRows([[a, 0], [0, b]]);
const sq = Math.sqrt;

export function krausOf(id: ChannelId, p: number): CM[] | undefined {
  switch (id) {
    case "bitflip": return [scale(I2, sq(1 - p)), scale(PAULI_X, sq(p))];
    case "phaseflip": return [scale(I2, sq(1 - p)), scale(PAULI_Z, sq(p))];
    case "bitphaseflip": return [scale(I2, sq(1 - p)), scale(PAULI_Y, sq(p))];
    case "depolarizing": return [scale(I2, sq(1 - (3 * p) / 4)), scale(PAULI_X, sq(p / 4)), scale(PAULI_Y, sq(p / 4)), scale(PAULI_Z, sq(p / 4))];
    case "ampdamp": return [diag(1, sq(1 - p)), fromRows([[0, sq(p)], [0, 0]])];
    case "phasedamp": return [diag(1, sq(1 - p)), diag(0, sq(p))];
    case "thermal": { const N = 0.2; return [scale(diag(1, sq(1 - p)), sq(1 - N)), scale(fromRows([[0, sq(p)], [0, 0]]), sq(1 - N)), scale(diag(sq(1 - p), 1), sq(N)), scale(fromRows([[0, 0], [sq(p), 0]]), sq(N))]; }
    default: return undefined;
  }
}
export function applyKraus(ks: CM[], r: CM): CM {
  let out = zeros(2);
  for (const k of ks) out = add(out, mul(mul(k, r), dagger(k)));
  return out;
}
export function transposeCM(r: CM): CM { const o = zeros(2); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { o.re[j * 2 + i] = r.re[i * 2 + j]; o.im[j * 2 + i] = r.im[i * 2 + j]; } return o; }

export function makeMap(id: ChannelId, p: number): MapDef {
  const label = CHANNELS.find((c) => c.id === id)!.label;
  const ks = krausOf(id, p);
  if (!ks) return { name: label, param: p, act: transposeCM };
  return { name: label, param: p, act: (r) => applyKraus(ks, r), kraus: ks };
}
export const compose = (first: MapDef, second: MapDef): MapDef => ({
  name: `${first.name}, then ${second.name}`, param: NaN, act: (r) => second.act(first.act(r)),
  kraus: first.kraus && second.kraus ? second.kraus.flatMap((b) => first.kraus!.map((a) => mul(b, a))) : undefined,
});

/** sum K^dagger K, which equals the identity for a trace-preserving channel. */
export function kausSum(ks: CM[]): CM { let s = zeros(2); for (const k of ks) s = add(s, mul(dagger(k), k)); return s; }
export function isTracePreserving(m: MapDef): boolean {
  if (m.kraus) { const s = kausSum(m.kraus); return s.re.every((x, i) => Math.abs(x - (i === 0 || i === 3 ? 1 : 0)) < 1e-12) && s.im.every((x) => Math.abs(x) < 1e-12); }
  const o = m.act(eye(2)); const t = trace(o); return Math.abs(t[0] - 2) < 1e-12;
}

/** Choi matrix J = sum_ij |i><j| (x) E(|i><j|), a 4x4 matrix. */
export function choi(m: MapDef): CM {
  const J = zeros(4);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const e = zeros(2); e.re[i * 2 + j] = 1;
    const o = m.act(e);
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { const r = i * 2 + a, c = j * 2 + b; J.re[r * 4 + c] = o.re[a * 2 + b]; J.im[r * 4 + c] = o.im[a * 2 + b]; }
  }
  return J;
}
export const choiEigenvalues = (m: MapDef) => eigvalsH(choi(m));
export const isCP = (m: MapDef) => choiEigenvalues(m).every((x) => x > -1e-10);

/** Affine action on the Bloch vector: r' = M r + t. */
export function blochMap(m: MapDef): { M: number[][]; t: [number, number, number] } {
  const t = rhoToBloch(m.act(blochToRho(0, 0, 0)));
  const M: number[][] = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  const dirs: [number, number, number][] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  dirs.forEach((d, k) => { const o = rhoToBloch(m.act(blochToRho(d[0], d[1], d[2]))); for (let i = 0; i < 3; i++) M[i][k] = o[i] - t[i]; });
  return { M, t };
}
/** Semi-axes of the image ellipsoid, the singular values of M, in descending order. */
export function semiAxes(M: number[][]): number[] {
  const G = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) G[i][j] += M[k][i] * M[k][j];
  return jacobi(G).values.map((x) => Math.sqrt(Math.max(0, x)));
}
export const isUnital = (m: MapDef) => { const o = m.act(eye(2)); return o.re.every((x, i) => Math.abs(x - (i === 0 || i === 3 ? 1 : 0)) < 1e-12) && o.im.every((x) => Math.abs(x) < 1e-12); };

/** Average fidelity with the identity channel over pure input states: 1/2 + Tr(M)/6. */
export const avgFidelityBloch = (M: number[][]) => 0.5 + (M[0][0] + M[1][1] + M[2][2]) / 6;
/** From Kraus operators: (sum |Tr K|^2 + 2)/6 for a qubit. */
export function avgFidelityKraus(ks: CM[]): number {
  let s = 0; for (const k of ks) { const t = trace(k); s += t[0] * t[0] + t[1] * t[1]; }
  return (s + 2) / 6;
}
export function iterate(m: MapDef, r: CM, n: number): CM { let x = r; for (let i = 0; i < n; i++) x = m.act(x); return x; }
/** Fixed point of the affine Bloch map, if I - M is invertible. */
export function fixedPoint(M: number[][], t: number[]): number[] | null {
  const A = [[1 - M[0][0], -M[0][1], -M[0][2]], [-M[1][0], 1 - M[1][1], -M[1][2]], [-M[2][0], -M[2][1], 1 - M[2][2]]];
  const det = A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
  if (Math.abs(det) < 1e-9) return null;
  const solve = (col: number) => { const B = A.map((r, i) => r.map((x, j) => (j === col ? t[i] : x))); return (B[0][0] * (B[1][1] * B[2][2] - B[1][2] * B[2][1]) - B[0][1] * (B[1][0] * B[2][2] - B[1][2] * B[2][0]) + B[0][2] * (B[1][0] * B[2][1] - B[1][1] * B[2][0])) / det; };
  return [solve(0), solve(1), solve(2)];
}
export const subCM = sub;
