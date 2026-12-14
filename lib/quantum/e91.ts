// Exact two-qubit model of the E91 protocol. Real 4x4 density matrices, basis order |00>,|01>,|10>,|11>.
// Measurement at angle th in the X-Z plane: observable cos(th) Z + sin(th) X. For the state |Phi+> the correlation is E = cos(a - b).
import { mulberry32 } from "./sim";

export type Mat = number[][];
const PI = Math.PI;

export const A_ANGLES = [0, PI / 4, PI / 2];
export const B_ANGLES = [PI / 4, PI / 2, (3 * PI) / 4];
export const A_DEG = [0, 45, 90];
export const B_DEG = [45, 90, 135];

export type Role = "key" | "chsh" | "discard";
export function roleOf(i: number, j: number): Role {
  if ((i === 1 && j === 0) || (i === 2 && j === 1)) return "key";
  if ((i === 0 || i === 2) && (j === 0 || j === 2)) return "chsh";
  return "discard";
}
/** Sign with which E(i,j) enters S = E(a1,b1) - E(a1,b3) + E(a3,b1) + E(a3,b3). */
export function chshSign(i: number, j: number): number {
  if (i === 0 && j === 2) return -1;
  return 1;
}

const zeros = (): Mat => Array.from({ length: 4 }, () => [0, 0, 0, 0]);
export const identity4 = (): Mat => { const m = zeros(); for (let i = 0; i < 4; i++) m[i][i] = 1; return m; };

export function phiPlus(): Mat {
  const m = zeros();
  m[0][0] = m[0][3] = m[3][0] = m[3][3] = 0.5;
  return m;
}
/** Werner state: visibility v of |Phi+>, white noise otherwise. */
export function werner(v: number): Mat {
  const a = phiPlus(), id = identity4();
  return a.map((r, i) => r.map((x, j) => v * x + ((1 - v) / 4) * id[i][j]));
}

const mul = (A: Mat, B: Mat): Mat => A.map((_, i) => B[0].map((__, j) => A[i].reduce((s, _x, k) => s + A[i][k] * B[k][j], 0)));
const add = (A: Mat, B: Mat): Mat => A.map((r, i) => r.map((x, j) => x + B[i][j]));
const scale = (A: Mat, c: number): Mat => A.map((r) => r.map((x) => x * c));
const trace = (A: Mat) => A[0][0] + A[1][1] + A[2][2] + A[3][3];

/** Projector onto outcome s (+1 or -1) of the observable at angle th, as 2x2. */
export function proj(th: number, s: number): number[][] {
  const c = Math.cos(th), sn = Math.sin(th);
  return [[(1 + s * c) / 2, (s * sn) / 2], [(s * sn) / 2, (1 - s * c) / 2]];
}
function kron(A: number[][], B: number[][]): Mat {
  const m = zeros();
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) for (let l = 0; l < 2; l++) m[i * 2 + k][j * 2 + l] = A[i][j] * B[k][l];
  return m;
}
const I2 = [[1, 0], [0, 1]];

/** Joint probability that Alice (angle a) gets sa and Bob (angle b) gets sb. */
export function joint(rho: Mat, a: number, b: number, sa: number, sb: number): number {
  return trace(mul(rho, kron(proj(a, sa), proj(b, sb))));
}
export function corr(rho: Mat, a: number, b: number): number {
  return joint(rho, a, b, 1, 1) + joint(rho, a, b, -1, -1) - joint(rho, a, b, 1, -1) - joint(rho, a, b, -1, 1);
}

export type PairInfo = { i: number; j: number; aDeg: number; bDeg: number; E: number; pMatch: number; role: Role };
export function pairTable(rho: Mat): PairInfo[] {
  const out: PairInfo[] = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const E = corr(rho, A_ANGLES[i], B_ANGLES[j]);
    out.push({ i, j, aDeg: A_DEG[i], bDeg: B_DEG[j], E, pMatch: (1 + E) / 2, role: roleOf(i, j) });
  }
  return out;
}
export function chshS(rho: Mat): number {
  let s = 0;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (roleOf(i, j) === "chsh") s += chshSign(i, j) * corr(rho, A_ANGLES[i], B_ANGLES[j]);
  return s;
}
/** Error rate on the two key pairs (equal weight). */
export function qber(rho: Mat): number {
  let q = 0, n = 0;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (roleOf(i, j) === "key") { q += (1 - corr(rho, A_ANGLES[i], B_ANGLES[j])) / 2; n++; }
  return q / n;
}

// ------------------------------------------------------------------ eavesdropper

export type EveMode = "z" | "x" | "diag" | "random";
export const EVE_LABEL: Record<EveMode, string> = { z: "Z basis (0°)", x: "X basis (90°)", diag: "45° basis", random: "Z or X at random" };
const EVE_ANGLE: Record<string, number> = { z: 0, x: PI / 2, diag: PI / 4 };

/** Measure Bob's qubit at angle th, resend the collapsed qubit: rho -> sum_s (I x P_s) rho (I x P_s). */
export function collapseBob(rho: Mat, th: number): Mat {
  let out = zeros();
  for (const s of [1, -1]) {
    const P = kron(I2, proj(th, s));
    out = add(out, mul(mul(P, rho), P));
  }
  return out;
}
/** Eve intercepts a fraction f of the pairs on Bob's side with the chosen basis. */
export function eveState(rho: Mat, f: number, mode: EveMode): Mat {
  const hit = mode === "random" ? scale(add(collapseBob(rho, 0), collapseBob(rho, PI / 2)), 0.5) : collapseBob(rho, EVE_ANGLE[mode]);
  return add(scale(rho, 1 - f), scale(hit, f));
}

// ------------------------------------------------------------------ key rates (Shor and Preskill 2000; Pironio et al. 2009, Eq. 12)

export const h2 = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));
/** BB84-style asymptotic rate 1 - 2 h(Q) per sifted bit (Shor-Preskill), not a proof for this exact setup. */
export const rateBB84 = (Q: number) => Math.max(0, 1 - 2 * h2(Q));
/** Device-independent rate bound for collective attacks, 1 - h(Q) - h((1 + sqrt((S/2)^2 - 1))/2), Pironio et al. (2009), Eq. (12). */
export function rateDI(S: number, Q: number): number {
  if (S <= 2) return 0;
  const x = Math.min(S, 2 * Math.SQRT2) / 2;
  return Math.max(0, 1 - h2(Q) - h2((1 + Math.sqrt(x * x - 1)) / 2));
}
/** Smallest-visibility threshold of a rate function on Werner states, by bisection. */
export function wernerThreshold(rate: (S: number, Q: number) => number): number {
  let lo = 0.5, hi = 1;
  for (let k = 0; k < 60; k++) {
    const mid = (lo + hi) / 2, r = werner(mid);
    if (rate(chshS(r), qber(r)) > 0) hi = mid; else lo = mid;
  }
  return hi;
}

// ------------------------------------------------------------------ statistics

/** Predicted standard deviation of the CHSH estimate from N rounds, each of the 9 setting pairs used N/9 times. */
export function sigmaS(rho: Mat, N: number): number {
  let v = 0;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (roleOf(i, j) === "chsh") { const E = corr(rho, A_ANGLES[i], B_ANGLES[j]); v += (1 - E * E) / (N / 9); }
  return Math.sqrt(v);
}
/** Rounds needed for S - 2 to exceed z standard deviations, using the large-N formula. */
export function roundsToCertify(rho: Mat, z: number): number {
  const S = chshS(rho);
  if (S <= 2) return Infinity;
  let sum = 0;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (roleOf(i, j) === "chsh") { const E = corr(rho, A_ANGLES[i], B_ANGLES[j]); sum += 1 - E * E; }
  return 9 * sum * (z / (S - 2)) ** 2;
}

export type Run = {
  N: number; keyBits: number; keyErrors: number; qberHat: number; Shat: number; sigmaHat: number;
  chshRounds: number; discarded: number;
  perPair: { i: number; j: number; n: number; Ehat: number }[];
  keyAlice: string; keyBob: string;
};

export function runProtocol(rho: Mat, N: number, seed: number): Run {
  const rng = mulberry32(seed);
  const probs: number[][][] = [];
  for (let i = 0; i < 3; i++) { probs.push([]); for (let j = 0; j < 3; j++) {
    const a = A_ANGLES[i], b = B_ANGLES[j];
    probs[i].push([joint(rho, a, b, 1, 1), joint(rho, a, b, 1, -1), joint(rho, a, b, -1, 1), joint(rho, a, b, -1, -1)]);
  } }
  const n = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], sumE = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  let keyBits = 0, keyErrors = 0, discarded = 0, keyA = "", keyB = "";
  for (let r = 0; r < N; r++) {
    const i = Math.min(2, Math.floor(rng() * 3)), j = Math.min(2, Math.floor(rng() * 3));
    const p = probs[i][j], u = rng();
    let o = 3;
    if (u < p[0]) o = 0; else if (u < p[0] + p[1]) o = 1; else if (u < p[0] + p[1] + p[2]) o = 2;
    const sa = o < 2 ? 1 : -1, sb = o % 2 === 0 ? 1 : -1;
    n[i][j]++; sumE[i][j] += sa * sb;
    const role = roleOf(i, j);
    if (role === "key") { keyBits++; if (sa !== sb) keyErrors++; if (keyA.length < 64) { keyA += sa === 1 ? "0" : "1"; keyB += sb === 1 ? "0" : "1"; } }
    else if (role === "discard") discarded++;
  }
  let Shat = 0, varS = 0, chshRounds = 0;
  const perPair: Run["perPair"] = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const Eh = n[i][j] ? sumE[i][j] / n[i][j] : 0;
    perPair.push({ i, j, n: n[i][j], Ehat: Eh });
    if (roleOf(i, j) === "chsh") { Shat += chshSign(i, j) * Eh; varS += n[i][j] ? (1 - Eh * Eh) / n[i][j] : 0; chshRounds += n[i][j]; }
  }
  return { N, keyBits, keyErrors, qberHat: keyBits ? keyErrors / keyBits : 0, Shat, sigmaHat: Math.sqrt(varS), chshRounds, discarded, perPair, keyAlice: keyA, keyBob: keyB };
}

export function repeatRuns(rho: Mat, N: number, reps: number, seed: number) {
  let mS = 0, mS2 = 0, mQ = 0, mQ2 = 0, below = 0;
  for (let r = 0; r < reps; r++) {
    const x = runProtocol(rho, N, seed + r * 7919);
    mS += x.Shat; mS2 += x.Shat * x.Shat; mQ += x.qberHat; mQ2 += x.qberHat * x.qberHat;
    if (x.Shat <= 2) below++;
  }
  mS /= reps; mQ /= reps;
  return { meanS: mS, sdS: Math.sqrt(Math.max(0, mS2 / reps - mS * mS)), meanQ: mQ, sdQ: Math.sqrt(Math.max(0, mQ2 / reps - mQ * mQ)), failRate: below / reps };
}

/** Largest CHSH value over all 16 deterministic local strategies (the classical bound). */
export function localBound(): number {
  let best = -Infinity;
  for (let m = 0; m < 16; m++) {
    const a0 = m & 1 ? 1 : -1, a1 = m & 2 ? 1 : -1, b0 = m & 4 ? 1 : -1, b1 = m & 8 ? 1 : -1;
    best = Math.max(best, a0 * b0 + a0 * b1 + a1 * b0 - a1 * b1);
  }
  return best;
}
