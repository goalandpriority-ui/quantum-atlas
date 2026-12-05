// Amplitude estimation and quantum counting.
// Exact simulation of phase estimation applied to the Grover operator, plus closed forms and a classical sampling comparison.
import { basis, hadamard, type Vec } from "./oracle";
import { qftApply, cphase, qpeClosed, bits } from "./qft";

export { bits };

/** Grover angle: a = sin^2(theta) with a = M/N the fraction of marked items. */
export const groverAngle = (M: number, N: number) => Math.asin(Math.sqrt(M / N));
/** Chance of measuring a marked item after k Grover iterations: sin^2((2k+1) theta). */
export const successAfter = (k: number, M: number, N: number) => Math.sin((2 * k + 1) * groverAngle(M, N)) ** 2;
/** Iteration count that brings the success chance closest to 1 (floor of pi/(4 theta)); for M = 0 or M = N it is 0. */
export const bestIterations = (M: number, N: number) => { const th = groverAngle(M, N); return th > 0 ? Math.max(0, Math.round(Math.PI / (4 * th) - 0.5)) : 0; };

// ---------------------------------------------------------------- phase estimation on the Grover operator

export type AmpRun = { t: number; Nc: number; a: number; theta: number; probs: number[]; closed: number[] };

/** Circuit simulation. System qubit (last): |0> = unmarked part, |1> = marked part. G is a rotation by 2 theta in that plane.
 *  Counting qubit j (qubit 0 most significant) controls G^(2^(t-1-j)). Then the inverse QFT, then read the counting register. */
export function ampRun(t: number, a: number): AmpRun {
  const theta = Math.asin(Math.sqrt(a));
  const Nc = 1 << t;
  const v: Vec = basis(t + 1, 0);
  v.re.fill(0);
  // system state cos(theta)|0> + sin(theta)|1>, counting register |0...0>
  v.re[0] = Math.cos(theta); v.re[1] = Math.sin(theta);
  for (let q = 0; q < t; q++) hadamard(v, q);
  for (let q = 0; q < t; q++) {
    const ang = 2 * theta * 2 ** (t - 1 - q);
    const c = Math.cos(ang), s = Math.sin(ang);
    const bit = 1 << (t - q); // mask of counting qubit q in a (t+1)-qubit index
    for (let i = 0; i < v.re.length; i++) {
      if (!(i & bit) || (i & 1)) continue;
      const j = i | 1; // system 0 -> 1 partner
      const x0 = v.re[i], x1 = v.re[j];
      v.re[i] = c * x0 - s * x1; v.re[j] = s * x0 + c * x1;
    }
  }
  qftApply(v, t, { inverse: true });
  const probs = new Array<number>(Nc).fill(0);
  for (let i = 0; i < v.re.length; i++) probs[i >> 1] += v.re[i] ** 2 + v.im[i] ** 2;
  return { t, Nc, a, theta, probs, closed: ampClosed(t, a) };
}

/** Closed form: the starting state is an equal mixture of the two Grover eigenvectors, with phases theta/pi and 1 - theta/pi. */
export function ampClosed(t: number, a: number): number[] {
  const phi = Math.asin(Math.sqrt(a)) / Math.PI;
  const p1 = qpeClosed(t, phi), p2 = qpeClosed(t, (1 - phi) % 1);
  return p1.map((p, i) => 0.5 * p + 0.5 * p2[i]);
}

/** Estimate of a from outcome m: sin^2(pi m / Nc). Outcomes m and Nc - m give the same estimate. */
export const estimateOf = (m: number, Nc: number) => Math.sin((Math.PI * m) / Nc) ** 2;

/** Probability distribution over the estimate: outcomes m and Nc - m are merged. Sorted by estimate. */
export function estimateDist(t: number, a: number) {
  const Nc = 1 << t, pr = ampClosed(t, a), out: { m: number; est: number; p: number }[] = [];
  for (let m = 0; m <= Nc / 2; m++) {
    const p = m === 0 || m === Nc / 2 ? pr[m] + (m === 0 ? 0 : 0) : pr[m] + pr[Nc - m];
    out.push({ m, est: estimateOf(m, Nc), p });
  }
  return out;
}

/** Expected absolute error of the estimate, exactly from the distribution. */
export function expectedAbsError(t: number, a: number) {
  return estimateDist(t, a).reduce((s, x) => s + x.p * Math.abs(x.est - a), 0);
}

/** Textbook error bound |est - a| <= 2 pi sqrt(a(1-a))/Nc + pi^2/Nc^2, which holds with chance at least 8/pi^2. */
export const errorBound = (t: number, a: number) => { const Nc = 1 << t; return (2 * Math.PI * Math.sqrt(a * (1 - a))) / Nc + (Math.PI * Math.PI) / (Nc * Nc); };

export function probWithinBound(t: number, a: number, bound = errorBound(t, a)) {
  return estimateDist(t, a).reduce((s, x) => (Math.abs(x.est - a) <= bound + 1e-12 ? s + x.p : s), 0);
}

/** Number of applications of the Grover operator used by a t-qubit estimation: 2^t - 1. */
export const groverCalls = (t: number) => (1 << t) - 1;

// ---------------------------------------------------------------- classical sampling comparison

const lgam = (z: number): number => {
  // Lanczos approximation of ln Gamma
  const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgam(1 - z);
  z -= 1;
  let x = c[0];
  for (let i = 1; i < g + 2; i++) x += c[i] / (z + i);
  const tt = z + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(tt) - tt + Math.log(x);
};

/** Exact expected absolute error of a sample mean of S independent Bernoulli(a) draws. */
export function mcExpectedAbsError(S: number, a: number): number {
  if (a <= 0 || a >= 1) return 0;
  let s = 0;
  for (let k = 0; k <= S; k++) {
    const lp = lgam(S + 1) - lgam(k + 1) - lgam(S - k + 1) + k * Math.log(a) + (S - k) * Math.log(1 - a);
    s += Math.exp(lp) * Math.abs(k / S - a);
  }
  return s;
}

/** Smallest S with expected error at most e, by doubling and bisection. */
export function mcSamplesFor(e: number, a: number, cap = 1e7): number | null {
  let hi = 1;
  while (mcExpectedAbsError(hi, a) > e) { hi *= 2; if (hi > cap) return null; }
  let lo = Math.floor(hi / 2);
  while (hi - lo > 1) { const mid = Math.floor((lo + hi) / 2); if (mcExpectedAbsError(mid, a) <= e) hi = mid; else lo = mid; }
  return hi;
}

// ---------------------------------------------------------------- quantum counting

/** Counting estimate of M from outcome m on a space of N items: N sin^2(pi m / Nc). */
export const countOf = (m: number, Nc: number, N: number) => N * estimateOf(m, Nc);

export function countDist(t: number, M: number, N: number) {
  return estimateDist(t, M / N).map((x) => ({ m: x.m, est: x.est * N, p: x.p }));
}

/** Chance that the rounded count equals M exactly. */
export function probExactCount(t: number, M: number, N: number) {
  return countDist(t, M, N).reduce((s, x) => (Math.round(x.est) === M ? s + x.p : s), 0);
}

/** Smallest t (up to tMax) for which the exact count is returned with chance at least conf. */
export function countingQubitsFor(M: number, N: number, conf: number, tMax = 14): number | null {
  for (let t = 1; t <= tMax; t++) if (probExactCount(t, M, N) >= conf) return t;
  return null;
}

// ---------------------------------------------------------------- typical error over many values of a

/** Average, over 40 values of a spread across (0.02, 0.98), of the exact expected absolute error of a t-qubit estimate. */
export function typicalQaeError(t: number): number {
  let s = 0; const K = 40;
  for (let i = 0; i < K; i++) s += expectedAbsError(t, 0.02 + (0.96 * (i + 0.5)) / K);
  return s / K;
}

/** Same average for a sample mean of S draws. */
export function typicalMcError(S: number): number {
  let s = 0; const K = 40;
  for (let i = 0; i < K; i++) s += mcExpectedAbsError(S, 0.02 + (0.96 * (i + 0.5)) / K);
  return s / K;
}
