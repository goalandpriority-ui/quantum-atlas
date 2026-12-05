/* Single-qubit randomized benchmarking on the 24 Clifford rotations.
   The qubit state is a Bloch vector v. A Clifford is a 3x3 rotation matrix (a signed permutation with determinant +1).
   A noise channel is an affine map v -> M v + t on the Bloch vector. */

export type Mat3 = number[][];
export type Aff = { M: Mat3; t: number[] };

const I3: Mat3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export function mul(A: Mat3, B: Mat3): Mat3 { return A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j])); }
export function transpose(A: Mat3): Mat3 { return [0, 1, 2].map((i) => [A[0][i], A[1][i], A[2][i]]); }
function det(A: Mat3): number { return A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]); }
export function apply(A: Mat3, v: number[]): number[] { return A.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]); }

function buildCliffords(): Mat3[] {
  const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const out: Mat3[] = [];
  for (const p of perms) for (let s = 0; s < 8; s++) {
    const sg = [s & 1 ? -1 : 1, s & 2 ? -1 : 1, s & 4 ? -1 : 1];
    const M: Mat3 = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (p[i] === j ? sg[i] : 0)));
    if (det(M) > 0) out.push(M);
  }
  return out;
}
export const CLIFFORDS: Mat3[] = buildCliffords();

/* ---------- Noise channels ---------- */
export const identityNoise = (): Aff => ({ M: I3.map((r) => r.slice()), t: [0, 0, 0] });
export function depolarizing(p: number): Aff { return { M: [[p, 0, 0], [0, p, 0], [0, 0, p]], t: [0, 0, 0] }; }
export function coherentX(theta: number): Aff { const c = Math.cos(theta), s = Math.sin(theta); return { M: [[1, 0, 0], [0, c, -s], [0, s, c]], t: [0, 0, 0] }; }
/* Relaxation and dephasing during a time tg (same units as T1 and T2). The state relaxes toward |0>, which is z = +1. */
export function relaxation(tg: number, T1: number, T2: number): Aff {
  const a = Math.exp(-tg / T2), b = Math.exp(-tg / T1);
  return { M: [[a, 0, 0], [0, a, 0], [0, 0, b]], t: [0, 0, 1 - b] };
}
export function applyAff(a: Aff, v: number[]): number[] { const w = apply(a.M, v); return [w[0] + a.t[0], w[1] + a.t[1], w[2] + a.t[2]]; }
export const traceM = (a: Aff) => a.M[0][0] + a.M[1][1] + a.M[2][2];
/* Average gate infidelity of a noise channel: (3 - Tr M) / 6. For depolarizing noise with parameter p this is (1 - p)/2. */
export function avgInfidelity(a: Aff): number { return (3 - traceM(a)) / 6; }
/* RB error rate r = (d - 1)/d (1 - p) with d = 2, and the inverse. */
export const rFromP = (p: number) => (1 - p) / 2;
export const pFromR = (r: number) => 1 - 2 * r;

/* ---------- Random sequences ---------- */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export type Spam = { prep: number; meas: number };

/* Survival probability of |0> after m random Cliffords and the recovery Clifford, each followed by the noise channel.
   If interleave is given, the gate G with channel noiseG follows each random Clifford. */
export function sequenceSurvival(m: number, noise: Aff, rand: () => number, spam: Spam = { prep: 0, meas: 0 }, interleave?: { G: Mat3; noiseG: Aff }): number {
  let v = [0, 0, 1 - 2 * spam.prep];
  let ideal: Mat3 = I3;
  for (let k = 0; k < m; k++) {
    const C = CLIFFORDS[Math.floor(rand() * 24)];
    v = applyAff(noise, apply(C, v)); ideal = mul(C, ideal);
    if (interleave) { v = applyAff(interleave.noiseG, apply(interleave.G, v)); ideal = mul(interleave.G, ideal); }
  }
  v = applyAff(noise, apply(transpose(ideal), v));
  const p0 = (1 + v[2]) / 2;
  return spam.meas + (1 - 2 * spam.meas) * p0;
}
export function meanSurvival(m: number, noise: Aff, K: number, seed: number, spam?: Spam, interleave?: { G: Mat3; noiseG: Aff }): { mean: number; std: number } {
  const r = rng(seed + 7919 * m);
  let s = 0, s2 = 0;
  for (let k = 0; k < K; k++) { const x = sequenceSurvival(m, noise, r, spam, interleave); s += x; s2 += x * x; }
  const mean = s / K;
  return { mean, std: Math.sqrt(Math.max(0, s2 / K - mean * mean)) };
}

/* ---------- Fitting P(m) = A p^m + B ---------- */
export function fitDecay(ms: number[], ys: number[]): { A: number; B: number; p: number } {
  const lin = (p: number) => {
    const n = ms.length; let sx = 0, sy = 0, sxx = 0, sxy = 0;
    for (let i = 0; i < n; i++) { const x = Math.pow(p, ms[i]); sx += x; sy += ys[i]; sxx += x * x; sxy += x * ys[i]; }
    const den = n * sxx - sx * sx;
    const A = den === 0 ? 0 : (n * sxy - sx * sy) / den, B = (sy - A * sx) / n;
    let e = 0; for (let i = 0; i < n; i++) { const d = A * Math.pow(p, ms[i]) + B - ys[i]; e += d * d; }
    return { A, B, e };
  };
  let lo = 0.5, hi = 1, best = { p: 0.9, e: Infinity };
  for (let it = 0; it < 4; it++) {
    const N = 80;
    for (let i = 0; i <= N; i++) { const p = lo + ((hi - lo) * i) / N; const e = lin(p).e; if (e < best.e) best = { p, e }; }
    const w = (hi - lo) / N * 2; lo = Math.max(0.0001, best.p - w); hi = Math.min(0.99999999, best.p + w);
  }
  const f = lin(best.p);
  return { A: f.A, B: f.B, p: best.p };
}

/* ---------- Interleaved RB ---------- */
/* Estimate of the error of the interleaved gate: r_gate = (1 - p_int / p_ref) / 2 for one qubit. */
export function interleavedError(pInt: number, pRef: number): number { return (1 - pInt / pRef) / 2; }

/* ---------- Precision of the decay constant ---------- */
/* With the model P = (1 + p^m)/2 and S shots at one length m, the standard error of p is
   p |ln p| sqrt(1 - x^2) / (|ln x| x sqrt(S)) with x = p^m. */
export function sigmaR(m: number, p: number, S: number): number {
  const x = Math.pow(p, m);
  if (x <= 0 || x >= 1) return Infinity;
  const sp = Math.sqrt((1 - x * x) / 4 / S) / (0.5 * m * x / p);
  return sp / 2;
}
export function bestLength(p: number): { m: number; x: number } {
  let bx = 0.5, bf = Infinity;
  for (let i = 1; i < 2000; i++) { const x = i / 2000; const f = Math.sqrt(1 - x * x) / (x * Math.abs(Math.log(x))); if (f < bf) { bf = f; bx = x; } }
  return { m: Math.log(bx) / Math.log(p), x: bx };
}
