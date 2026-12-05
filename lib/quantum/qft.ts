// Quantum Fourier transform and quantum phase estimation.
// Exact state-vector simulation. Qubit 0 is the most significant bit of the basis index.
import { basis, hadamard, sampleFrom, type Vec } from "./oracle";
import { mulberry32 } from "./sim";

export { sampleFrom };
export type { Vec };
export const TAU = Math.PI * 2;
export const bits = (x: number, n: number) => x.toString(2).padStart(n, "0");

// ---------------------------------------------------------------- gates

/** Multiply amplitudes where qubits c and t are both 1 by e^{i theta}. */
export function cphase(v: Vec, c: number, t: number, theta: number) {
  const sc = 1 << (v.t - 1 - c), st = 1 << (v.t - 1 - t);
  const cs = Math.cos(theta), sn = Math.sin(theta);
  for (let i = 0; i < 1 << v.t; i++) {
    if ((i & sc) && (i & st)) {
      const r = v.re[i], m = v.im[i];
      v.re[i] = r * cs - m * sn; v.im[i] = r * sn + m * cs;
    }
  }
}

/** Multiply amplitudes where qubit q is 1 by e^{i theta}. */
export function phaseOn(v: Vec, q: number, theta: number) {
  const s = 1 << (v.t - 1 - q);
  const cs = Math.cos(theta), sn = Math.sin(theta);
  for (let i = 0; i < 1 << v.t; i++) {
    if (i & s) { const r = v.re[i], m = v.im[i]; v.re[i] = r * cs - m * sn; v.im[i] = r * sn + m * cs; }
  }
}

export function swapQ(v: Vec, a: number, b: number) {
  if (a === b) return;
  const sa = 1 << (v.t - 1 - a), sb = 1 << (v.t - 1 - b);
  for (let i = 0; i < 1 << v.t; i++) {
    if ((i & sa) && !(i & sb)) {
      const j = (i ^ sa) | sb;
      [v.re[i], v.re[j]] = [v.re[j], v.re[i]];
      [v.im[i], v.im[j]] = [v.im[j], v.im[i]];
    }
  }
}

export const clone = (v: Vec): Vec => ({ t: v.t, re: Float64Array.from(v.re), im: Float64Array.from(v.im) });
export const probsOf = (v: Vec) => Array.from(v.re, (r, i) => r * r + v.im[i] * v.im[i]);

// ---------------------------------------------------------------- input states

export type InputKind = "basis" | "periodic" | "uniform" | "random";

export function inputState(n: number, kind: InputKind, o: { j?: number; r?: number; a?: number; seed?: number } = {}): Vec {
  const N = 1 << n;
  const v = basis(n, 0);
  v.re.fill(0);
  if (kind === "basis") { v.re[(o.j ?? 0) % N] = 1; return v; }
  if (kind === "uniform") { v.re.fill(1 / Math.sqrt(N)); return v; }
  if (kind === "periodic") {
    const r = Math.max(1, o.r ?? 2), a = (o.a ?? 0) % r;
    const xs: number[] = [];
    for (let x = a; x < N; x += r) xs.push(x);
    xs.forEach((x) => { v.re[x] = 1 / Math.sqrt(xs.length); });
    return v;
  }
  const rng = mulberry32(o.seed ?? 1);
  let s = 0;
  for (let i = 0; i < N; i++) { v.re[i] = rng() * 2 - 1; v.im[i] = rng() * 2 - 1; s += v.re[i] ** 2 + v.im[i] ** 2; }
  const k = 1 / Math.sqrt(s);
  for (let i = 0; i < N; i++) { v.re[i] *= k; v.im[i] *= k; }
  return v;
}

// ---------------------------------------------------------------- QFT circuit

export type Stage = { name: string; note: string; re: number[]; im: number[] };

/** Forward QFT circuit. maxK keeps only controlled phases R_k with k <= maxK (approximate QFT). */
export function qftApply(v: Vec, n: number, o: { maxK?: number; inverse?: boolean } = {}) {
  const keep = (d: number) => !o.maxK || d <= o.maxK;
  if (!o.inverse) {
    for (let j = 0; j < n; j++) {
      hadamard(v, j);
      for (let k = j + 1; k < n; k++) if (keep(k - j + 1)) cphase(v, k, j, TAU / 2 ** (k - j + 1));
    }
    for (let j = 0; j < Math.floor(n / 2); j++) swapQ(v, j, n - 1 - j);
  } else {
    for (let j = 0; j < Math.floor(n / 2); j++) swapQ(v, j, n - 1 - j);
    for (let j = n - 1; j >= 0; j--) {
      for (let k = n - 1; k > j; k--) if (keep(k - j + 1)) cphase(v, k, j, -TAU / 2 ** (k - j + 1));
      hadamard(v, j);
    }
  }
}

/** The textbook definition: F|j> = N^(-1/2) sum_k e^{2 pi i jk/N} |k>, applied to a whole state by direct sums. */
export function qftDirect(v: Vec, inverse = false): Vec {
  const N = 1 << v.t, sign = inverse ? -1 : 1, s = 1 / Math.sqrt(N);
  const out = { t: v.t, re: new Float64Array(N), im: new Float64Array(N) };
  for (let k = 0; k < N; k++) {
    let re = 0, im = 0;
    for (let j = 0; j < N; j++) {
      const ang = (sign * TAU * ((j * k) % N)) / N, c = Math.cos(ang), sn = Math.sin(ang);
      re += v.re[j] * c - v.im[j] * sn; im += v.re[j] * sn + v.im[j] * c;
    }
    out.re[k] = re * s; out.im[k] = im * s;
  }
  return out;
}

const snap = (v: Vec) => ({ re: Array.from(v.re), im: Array.from(v.im) });

export function qftStages(input: Vec, n: number): Stage[] {
  const v = clone(input);
  const stages: Stage[] = [{ name: "Input state", note: "The state you chose, before any gate.", ...snap(v) }];
  for (let j = 0; j < n; j++) {
    hadamard(v, j);
    const used: string[] = [];
    for (let k = j + 1; k < n; k++) { cphase(v, k, j, TAU / 2 ** (k - j + 1)); used.push(`R${k - j + 1} from qubit ${k + 1}`); }
    stages.push({
      name: `Qubit ${j + 1}`,
      note: `Hadamard on qubit ${j + 1}${used.length ? `, then controlled phase rotations: ${used.join(", ")}` : ""}. Each rotation R_k turns the phase by 2π/2^k when both qubits are 1.`,
      ...snap(v),
    });
  }
  const sw = Math.floor(n / 2);
  for (let j = 0; j < sw; j++) swapQ(v, j, n - 1 - j);
  stages.push({
    name: "Reverse qubit order",
    note: sw ? `Swap ${Array.from({ length: sw }, (_, j) => `qubit ${j + 1} with qubit ${n - j}`).join(", ")}. The rotations leave the output bits in reverse order; the swaps put them right.` : "A single qubit needs no swap.",
    ...snap(v),
  });
  return stages;
}

export function qftGateCount(n: number, maxK?: number) {
  let cp = 0;
  for (let j = 0; j < n; j++) cp += maxK ? Math.min(n - 1 - j, maxK - 1) : n - 1 - j;
  const h = n, sw = Math.floor(n / 2);
  return { h, cp, sw, total: h + cp + sw };
}

/** Fidelity |<exact|approx>|^2 averaged over `trials` random input states. */
export function aqftFidelity(n: number, maxK: number, trials = 6, seed = 11): number {
  let acc = 0;
  for (let t = 0; t < trials; t++) {
    const a = inputState(n, "random", { seed: seed + t * 17 });
    const b = clone(a);
    qftApply(a, n);
    qftApply(b, n, { maxK });
    let re = 0, im = 0;
    for (let i = 0; i < a.re.length; i++) { re += a.re[i] * b.re[i] + a.im[i] * b.im[i]; im += a.re[i] * b.im[i] - a.im[i] * b.re[i]; }
    acc += re * re + im * im;
  }
  return acc / trials;
}

// ---------------------------------------------------------------- periodic states and continued fractions

/** Output probabilities of the QFT on the uniform superposition of x = a, a+r, a+2r, ... below N. Exact. */
export function periodicDist(N: number, r: number, a = 0): number[] {
  const xs: number[] = [];
  for (let x = a % r; x < N; x += r) xs.push(x);
  const out = new Array<number>(N).fill(0);
  for (let k = 0; k < N; k++) {
    let re = 0, im = 0;
    for (const x of xs) { const ang = (TAU * ((x * k) % N)) / N; re += Math.cos(ang); im += Math.sin(ang); }
    out[k] = (re * re + im * im) / (N * xs.length);
  }
  return out;
}

export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
export const totient = (n: number) => { let c = 0; for (let i = 1; i <= n; i++) if (gcd(i, n) === 1) c++; return c; };

/** Continued-fraction convergents p/q of num/den. */
export function convergents(num: number, den: number): { p: number; q: number }[] {
  const out: { p: number; q: number }[] = [];
  let a = num, b = den, p0 = 0, q0 = 1, p1 = 1, q1 = 0;
  while (b) {
    const c = Math.floor(a / b);
    const p2 = c * p1 + p0, q2 = c * q1 + q0;
    out.push({ p: p2, q: q2 });
    [p0, q0, p1, q1] = [p1, q1, p2, q2];
    [a, b] = [b, a - c * b];
  }
  return out;
}

/** Last convergent of m/N whose denominator does not exceed maxDen. */
export function recoverDenominator(m: number, N: number, maxDen: number) {
  const cs = convergents(m, N).filter((c) => c.q <= maxDen && c.q > 0);
  return cs.length ? cs[cs.length - 1] : null;
}

// ---------------------------------------------------------------- phase estimation

/** Probability of outcome m when estimating eigenphase phi (a fraction of a full turn) with t counting qubits. Closed form. */
export function qpeClosed(t: number, phi: number): number[] {
  const N = 1 << t;
  return Array.from({ length: N }, (_, m) => {
    const d = phi - m / N;
    const s = Math.sin(Math.PI * d);
    if (Math.abs(s) < 1e-12) return 1;
    return (Math.sin(Math.PI * N * d) / (N * s)) ** 2;
  });
}

export type QpeRun = { t: number; N: number; phi: number; probs: number[]; closed: number[]; best: number; stages: Stage[] };

/** Circuit simulation. The target register sits in the eigenstate |1> of U = diag(1, e^{2 pi i phi}),
 *  so controlled-U^(2^j) only puts a phase on the counting qubit (phase kickback); the target is left out of the simulation. */
export function qpeRun(t: number, phi: number): QpeRun {
  const N = 1 << t;
  const v = basis(t, 0);
  const stages: Stage[] = [{ name: "Start", note: `All ${t} counting qubits in |0⟩. The target qubit is in the eigenstate |1⟩ of U.`, ...snap(v) }];
  for (let q = 0; q < t; q++) hadamard(v, q);
  stages.push({ name: "Hadamards", note: "A Hadamard on every counting qubit makes an equal superposition of all N counting values.", ...snap(v) });
  for (let q = 0; q < t; q++) phaseOn(v, q, TAU * phi * 2 ** (t - 1 - q));
  stages.push({ name: "Controlled powers of U", note: `Counting qubit ${1} controls U^${2 ** (t - 1)}, the next U^${t > 1 ? 2 ** (t - 2) : 1}, and so on down to U^1. Each controlled power kicks a phase back onto its control qubit.`, ...snap(v) });
  qftApply(v, t, { inverse: true });
  stages.push({ name: "Inverse QFT", note: "The inverse QFT turns the stored phase pattern into a binary number. Read the counting register: m/N estimates the phase.", ...snap(v) });
  const probs = probsOf(v);
  const best = probs.reduce((b, p, i) => (p > probs[b] ? i : b), 0);
  return { t, N, phi, probs, closed: qpeClosed(t, phi), best, stages };
}

/** Circular distance between phi and m/N, in units of 1/N. */
const dist = (phi: number, m: number, N: number) => { let d = Math.abs(phi * N - m) % N; if (d > N / 2) d = N - d; return d; };

/** Probability that the outcome m satisfies |m - N phi| <= e (circularly), from the closed form. */
export function qpeWithin(t: number, phi: number, e: number): number {
  const N = 1 << t;
  const cl = qpeClosed(t, phi);
  let s = 0;
  for (let m = 0; m < N; m++) if (dist(phi, m, N) <= e + 1e-9) s += cl[m];
  return Math.min(1, s);
}

/** Two eigenvectors in the input, with weight w on the second: the outcome distribution is the weighted mix. */
export function qpeMixed(t: number, phi1: number, phi2: number, w: number): number[] {
  const a = qpeClosed(t, phi1), b = qpeClosed(t, phi2);
  return a.map((p, i) => (1 - w) * p + w * b[i]);
}

/** Counting qubits for n bits of accuracy with failure chance at most eps (Nielsen and Chuang, eq. 5.35). */
export function qpeRequiredT(n: number, eps: number): number {
  return n + Math.ceil(Math.log2(2 + 1 / (2 * eps)));
}

/** Binary expansion of a fraction in [0,1) to d digits. */
export function binaryFraction(x: number, d: number): string {
  let s = "", f = x - Math.floor(x);
  for (let i = 0; i < d; i++) { f *= 2; const b = Math.floor(f + 1e-12); s += b; f -= b; }
  return s;
}
