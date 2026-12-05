// Quantum walks: coined discrete-time walk on a line and a cycle, and continuous-time walk on a cycle.
// Exact simulation, compared with the classical random walk.

export const TAU = Math.PI * 2;

// ---------------------------------------------------------------- coins and starting states

export type CoinId = "hadamard" | "grover" | "identity" | "x";
export type Coin = { id: CoinId; label: string; m: [number, number, number, number] }; // real 2x2, row-major
const R = Math.SQRT1_2;
export const COINS: Coin[] = [
  { id: "hadamard", label: "Hadamard", m: [R, R, R, -R] },
  { id: "grover", label: "Swap (Pauli X)", m: [0, 1, 1, 0] },
  { id: "identity", label: "Identity (no mixing)", m: [1, 0, 0, 1] },
  { id: "x", label: "Biased rotation (30 degrees)", m: [Math.cos(Math.PI / 6), Math.sin(Math.PI / 6), -Math.sin(Math.PI / 6), Math.cos(Math.PI / 6)] },
];
export const coinOf = (id: CoinId) => COINS.find((c) => c.id === id)!;

export type StartId = "left" | "right" | "symmetric";
/** Starting coin state (a0, a1) as complex amplitudes: [re0, im0, re1, im1]. Coin 0 steps left, coin 1 steps right. */
export function startState(id: StartId): [number, number, number, number] {
  if (id === "left") return [1, 0, 0, 0];
  if (id === "right") return [0, 0, 1, 0];
  return [R, 0, 0, R]; // (|0> + i|1>)/sqrt2
}

// ---------------------------------------------------------------- walk on a line

export type LineWalk = {
  steps: number;
  xs: number[]; // positions -steps..steps
  prob: number[]; // probability at each position, by index
  mean: number;
  variance: number;
  sigma: number;
  total: number;
  peakLeft: number; // position of the largest probability on the left half
  peakRight: number;
};

/** Coined walk on the integer line. State is amplitude per (position, coin). Coin 0 moves to x-1, coin 1 to x+1. */
export function lineWalk(steps: number, coin: CoinId, start: StartId): LineWalk {
  const W = 2 * steps + 3, off = steps + 1;
  let a0r = new Float64Array(W), a0i = new Float64Array(W), a1r = new Float64Array(W), a1i = new Float64Array(W);
  const s = startState(start);
  a0r[off] = s[0]; a0i[off] = s[1]; a1r[off] = s[2]; a1i[off] = s[3];
  const [m00, m01, m10, m11] = coinOf(coin).m;
  for (let t = 0; t < steps; t++) {
    const b0r = new Float64Array(W), b0i = new Float64Array(W), b1r = new Float64Array(W), b1i = new Float64Array(W);
    for (let x = 1; x < W - 1; x++) {
      const c0r = m00 * a0r[x] + m01 * a1r[x], c0i = m00 * a0i[x] + m01 * a1i[x];
      const c1r = m10 * a0r[x] + m11 * a1r[x], c1i = m10 * a0i[x] + m11 * a1i[x];
      b0r[x - 1] += c0r; b0i[x - 1] += c0i; // coin 0 -> left
      b1r[x + 1] += c1r; b1i[x + 1] += c1i; // coin 1 -> right
    }
    a0r = b0r; a0i = b0i; a1r = b1r; a1i = b1i;
  }
  const xs: number[] = [], prob: number[] = [];
  let total = 0, mean = 0;
  for (let x = 0; x < W; x++) {
    const p = a0r[x] ** 2 + a0i[x] ** 2 + a1r[x] ** 2 + a1i[x] ** 2;
    xs.push(x - off); prob.push(p); total += p; mean += p * (x - off);
  }
  let variance = 0;
  for (let i = 0; i < W; i++) variance += prob[i] * (xs[i] - mean) ** 2;
  let pl = 0, pr = 0;
  for (let i = 0; i < W; i++) { if (xs[i] < 0 && prob[i] > prob[pl]) pl = i; if (xs[i] > 0 && prob[i] > prob[pr]) pr = i; }
  return { steps, xs, prob, mean, variance, sigma: Math.sqrt(variance), total, peakLeft: xs[pl], peakRight: xs[pr] };
}

/** Classical unbiased walk, exact binomial distribution on positions -steps..steps. */
export function classicalLine(steps: number) {
  let p = new Array<number>(2 * steps + 3).fill(0);
  const off = steps + 1;
  p[off] = 1;
  for (let t = 0; t < steps; t++) {
    const q = new Array<number>(p.length).fill(0);
    for (let x = 1; x < p.length - 1; x++) { q[x - 1] += p[x] / 2; q[x + 1] += p[x] / 2; }
    p = q;
  }
  const xs = p.map((_, i) => i - off);
  return { xs, prob: p, variance: steps, sigma: Math.sqrt(steps) };
}

/** Probability of finding the walker at distance at least d from the start. */
export const tailBeyond = (xs: number[], prob: number[], d: number) => prob.reduce((s, p, i) => (Math.abs(xs[i]) >= d ? s + p : s), 0);

// ---------------------------------------------------------------- walk on a cycle

export type CycleRun = { n: number; prob: number[]; tv: number; total: number };

const tvUniform = (p: number[]) => { const u = 1 / p.length; return 0.5 * p.reduce((s, x) => s + Math.abs(x - u), 0); };

export function cycleWalk(n: number, steps: number, coin: CoinId, start: StartId): CycleRun {
  let a0r = new Float64Array(n), a0i = new Float64Array(n), a1r = new Float64Array(n), a1i = new Float64Array(n);
  const s = startState(start);
  a0r[0] = s[0]; a0i[0] = s[1]; a1r[0] = s[2]; a1i[0] = s[3];
  const [m00, m01, m10, m11] = coinOf(coin).m;
  for (let t = 0; t < steps; t++) {
    const b0r = new Float64Array(n), b0i = new Float64Array(n), b1r = new Float64Array(n), b1i = new Float64Array(n);
    for (let x = 0; x < n; x++) {
      const l = (x + n - 1) % n, r = (x + 1) % n;
      b0r[l] += m00 * a0r[x] + m01 * a1r[x]; b0i[l] += m00 * a0i[x] + m01 * a1i[x];
      b1r[r] += m10 * a0r[x] + m11 * a1r[x]; b1i[r] += m10 * a0i[x] + m11 * a1i[x];
    }
    a0r = b0r; a0i = b0i; a1r = b1r; a1i = b1i;
  }
  const prob = Array.from({ length: n }, (_, x) => a0r[x] ** 2 + a0i[x] ** 2 + a1r[x] ** 2 + a1i[x] ** 2);
  return { n, prob, tv: tvUniform(prob), total: prob.reduce((a, b) => a + b, 0) };
}

export function classicalCycle(n: number, steps: number): CycleRun {
  let p = new Array<number>(n).fill(0);
  p[0] = 1;
  for (let t = 0; t < steps; t++) {
    const q = new Array<number>(n).fill(0);
    for (let x = 0; x < n; x++) { q[(x + 1) % n] += p[x] / 2; q[(x + n - 1) % n] += p[x] / 2; }
    p = q;
  }
  return { n, prob: p, tv: tvUniform(p), total: 1 };
}

/** Total-variation distance from uniform at each step 0..maxSteps, quantum and classical. */
export function cycleCurve(n: number, maxSteps: number, coin: CoinId, start: StartId) {
  const q: number[] = [], c: number[] = [];
  for (let t = 0; t <= maxSteps; t++) { q.push(cycleWalk(n, t, coin, start).tv); c.push(classicalCycle(n, t).tv); }
  return { q, c };
}

// ---------------------------------------------------------------- continuous-time walk on a cycle

/** Exact: psi_x(t) = (1/n) sum_k e^{2 pi i k x / n} e^{-i t (2 cos(2 pi k / n))}, start at site 0, Hamiltonian = adjacency matrix. */
export function ctqwCycle(n: number, t: number): number[] {
  const out = new Array<number>(n).fill(0);
  for (let x = 0; x < n; x++) {
    let re = 0, im = 0;
    for (let k = 0; k < n; k++) {
      const th = (TAU * k) / n;
      const ang = th * x - 2 * Math.cos(th) * t;
      re += Math.cos(ang); im += Math.sin(ang);
    }
    out[x] = (re * re + im * im) / (n * n);
  }
  return out;
}

/** Classical continuous-time walk, hopping to each neighbour at rate 1. */
export function ctrwCycle(n: number, t: number): number[] {
  const out = new Array<number>(n).fill(0);
  for (let x = 0; x < n; x++) {
    let re = 0;
    for (let k = 0; k < n; k++) {
      const th = (TAU * k) / n;
      re += Math.cos(th * x) * Math.exp(-(2 - 2 * Math.cos(th)) * t);
    }
    out[x] = re / n;
  }
  return out;
}

/** Variance of the signed displacement on a ring large enough that the walker has not wrapped. */
export function displacementVariance(prob: number[]) {
  const n = prob.length;
  let mean = 0, v = 0;
  const pos = (x: number) => (x > n / 2 ? x - n : x);
  prob.forEach((p, x) => { mean += p * pos(x); });
  prob.forEach((p, x) => { v += p * (pos(x) - mean) ** 2; });
  return { mean, variance: v };
}

export const ratio = (a: number, b: number) => (b === 0 ? 0 : a / b);

/** Probability averaged over steps 0..maxSteps, and its distance from uniform. */
export function cycleTimeAverage(n: number, maxSteps: number, coin: CoinId, start: StartId) {
  const acc = new Array<number>(n).fill(0);
  for (let t = 0; t <= maxSteps; t++) cycleWalk(n, t, coin, start).prob.forEach((p, x) => { acc[x] += p / (maxSteps + 1); });
  return { prob: acc, tv: tvUniform(acc) };
}
