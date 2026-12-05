// Entanglement of two qubits: concurrence, entanglement of formation, negativity, partial transpose, entropy of entanglement, Horodecki CHSH bound.
import { CM, zeros, eye, fromRows, mul, add, scale, kron, outer, eigvalsH, sqrtH, jacobi, dagger } from "./linalg";
import { PAULI_X, PAULI_Y, PAULI_Z, I2, entropy, partialTrace } from "./density";
import { applyKraus } from "./channels";

const s2 = Math.SQRT1_2;
export const h2 = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));

export const ketPure = (a00: number, a01: number, a10: number, a11: number) => outer([a00, a01, a10, a11], [0, 0, 0, 0]);
export const bellState = (k: 0 | 1 | 2 | 3): CM => {
  const v = [[s2, 0, 0, s2], [s2, 0, 0, -s2], [0, s2, s2, 0], [0, s2, -s2, 0]][k];
  return outer(v, [0, 0, 0, 0]);
};
/** cos(t)|00> + sin(t)|11>. */
export const schmidtState = (t: number) => outer([Math.cos(t), 0, 0, Math.sin(t)], [0, 0, 0, 0]);
export const maxMixed4 = () => scale(eye(4), 0.25);
export const mixStates = (p: number, a: CM, b: CM): CM => add(scale(a, p), scale(b, 1 - p));
export const werner = (p: number) => mixStates(p, bellState(0), maxMixed4());
/** Bell-diagonal state with weights on the four Bell states. */
export const bellDiagonal = (w: number[]): CM => w.reduce((acc, x, k) => add(acc, scale(bellState(k as 0 | 1 | 2 | 3), x)), zeros(4));

const YY = kron(PAULI_Y, PAULI_Y);
const conjCM = (a: CM): CM => ({ n: a.n, re: a.re.slice(), im: a.im.map((x) => -x) });

/** Wootters concurrence. */
export function concurrence(rho: CM): number {
  const tilde = mul(mul(YY, conjCM(rho)), YY);
  const sr = sqrtH(rho);
  const M = mul(mul(sr, tilde), sr);
  // M is Hermitian up to rounding; symmetrise
  const Mh = scale(add(M, dagger(M)), 0.5);
  const l = eigvalsH(Mh).map((x) => Math.sqrt(Math.max(0, x))).sort((a, b) => b - a);
  return Math.max(0, l[0] - l[1] - l[2] - l[3]);
}
export const eof = (C: number) => h2((1 + Math.sqrt(Math.max(0, 1 - C * C))) / 2);

/** Partial transpose on the second qubit. */
export function partialTransposeB(rho: CM): CM {
  const out = zeros(4);
  for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) for (let d = 0; d < 2; d++) {
    const i = a * 2 + b, j = c * 2 + d, ip = a * 2 + d, jp = c * 2 + b;
    out.re[ip * 4 + jp] = rho.re[i * 4 + j]; out.im[ip * 4 + jp] = rho.im[i * 4 + j];
  }
  return out;
}
export const ptEigenvalues = (rho: CM) => eigvalsH(partialTransposeB(rho));
export const negativity = (rho: CM) => ptEigenvalues(rho).reduce((s, x) => (x < 0 ? s - x : s), 0);
export const logNegativity = (rho: CM) => Math.log2(2 * negativity(rho) + 1);
export const minPT = (rho: CM) => Math.min(...ptEigenvalues(rho));

/** Entropy of entanglement of a pure two-qubit state: entropy of the reduced state. */
export const entanglementEntropy = (rho: CM) => entropy(partialTrace(rho, 2, [0]));

/** Correlation matrix T_ij = Tr(rho sigma_i x sigma_j). */
export function correlationMatrix(rho: CM): number[][] {
  const P = [PAULI_X, PAULI_Y, PAULI_Z];
  return P.map((a) => P.map((b) => { const m = mul(rho, kron(a, b)); return m.re[0] + m.re[5] + m.re[10] + m.re[15]; }));
}
/** Horodecki: the largest CHSH value over all measurement settings is 2 sqrt(u1 + u2), u = two largest eigenvalues of T^T T. */
export function maxCHSH(rho: CM): number {
  const T = correlationMatrix(rho), G = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) G[i][j] += T[k][i] * T[k][j];
  const u = jacobi(G).values;
  return 2 * Math.sqrt(Math.max(0, u[0] + u[1]));
}
export const purity4 = (rho: CM) => { const m = mul(rho, rho); return m.re[0] + m.re[5] + m.re[10] + m.re[15]; };

/** Apply a single-qubit channel (Kraus operators) to qubit 0 or 1, or to both independently. */
export function applyLocal(rho: CM, ks: CM[], where: "A" | "B" | "both"): CM {
  let out = rho;
  const sides = where === "both" ? ["A", "B"] : [where];
  for (const s of sides) {
    let acc = zeros(4);
    for (const k of ks) { const K = s === "A" ? kron(k, I2) : kron(I2, k); acc = add(acc, mul(mul(K, out), dagger(K))); }
    out = acc;
  }
  return out;
}
export { applyKraus };

export type Family = "werner" | "schmidt" | "mixed00" | "noisySchmidt";
export const FAMILIES: { id: Family; label: string; param: string }[] = [
  { id: "werner", label: "Bell state mixed with white noise", param: "weight p of the Bell state" },
  { id: "schmidt", label: "Partially entangled pure state cos θ |00⟩ + sin θ |11⟩", param: "angle θ in degrees" },
  { id: "mixed00", label: "Bell state mixed with |00⟩", param: "weight p of the Bell state" },
  { id: "noisySchmidt", label: "Partially entangled state (θ = 30°) with white noise", param: "weight p of the pure state" },
];
export function familyState(f: Family, x: number): CM {
  switch (f) {
    case "werner": return werner(x);
    case "schmidt": return schmidtState((x * Math.PI) / 180);
    case "mixed00": return mixStates(x, bellState(0), ketPure(1, 0, 0, 0));
    default: return mixStates(x, schmidtState(Math.PI / 6), maxMixed4());
  }
}
export const fromRowsExport = fromRows;
