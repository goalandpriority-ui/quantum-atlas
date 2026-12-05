// T1 and T2 experiments: inversion recovery, Ramsey with quasi-static detuning noise, Hahn echo, decay fits and idle gate error.
import { mulberry32 } from "./sim";

/** 1/T2 = 1/(2 T1) + 1/Tphi. Returns the pure-dephasing time (Infinity when T2 = 2 T1). */
export function tPhi(t1: number, t2: number): number {
  const r = 1 / t2 - 1 / (2 * t1);
  return r <= 1e-15 ? Infinity : 1 / r;
}
export const maxT2 = (t1: number) => 2 * t1;
export const clampT2 = (t1: number, t2: number) => Math.min(t2, 2 * t1);

/** Probability of finding |1> after a pi pulse and waiting t. */
export const inversionRecovery = (t: number, t1: number) => Math.exp(-t / t1);
/** Echo signal: probability of the expected outcome after a Hahn echo of total time t. */
export const echoSignal = (t: number, t2: number) => 0.5 * (1 + Math.exp(-t / t2));
/** Ramsey fringe with exponential decay T2 and quasi-static Gaussian detuning noise of standard deviation sigma (rad per unit time) around mean detuning delta. */
export function ramseyExact(t: number, t2: number, delta: number, sigma: number): number {
  const env = Math.exp(-t / t2) * Math.exp(-0.5 * sigma * sigma * t * t);
  return 0.5 * (1 + env * Math.cos(delta * t));
}
/** The same fringe by averaging the detuning over a Gaussian numerically. */
export function ramseyAveraged(t: number, t2: number, delta: number, sigma: number, k = 2001): number {
  if (sigma === 0) return ramseyExact(t, t2, delta, 0);
  let acc = 0, wsum = 0;
  for (let i = 0; i < k; i++) {
    const z = -6 + (12 * i) / (k - 1), w = Math.exp(-0.5 * z * z);
    acc += w * Math.cos((delta + sigma * z) * t); wsum += w;
  }
  return 0.5 * (1 + Math.exp(-t / t2) * (acc / wsum));
}
/** The Gaussian-envelope time T2*: the time at which the quasi-static envelope alone falls to 1/e. */
export const t2Star = (t2: number, sigma: number) => {
  // solve t/t2 + sigma^2 t^2 / 2 = 1 for t
  if (sigma === 0) return t2;
  const a = (sigma * sigma) / 2, b = 1 / t2;
  return (-b + Math.sqrt(b * b + 4 * a)) / (2 * a);
};

/** Idle error of a qubit with T1 and T2 over time t: average gate fidelity of the identity channel. */
export const idleFidelity = (t: number, t1: number, t2: number) => (3 + 2 * Math.exp(-t / t2) + Math.exp(-t / t1)) / 6;
export const idleErrorApprox = (t: number, t1: number, t2: number) => t / (3 * t2) + t / (6 * t1);
/** Largest idle time keeping the average error below eps. */
export function idleTimeFor(eps: number, t1: number, t2: number): number {
  let lo = 0, hi = 50 * Math.max(t1, t2);
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (1 - idleFidelity(m, t1, t2) < eps) lo = m; else hi = m; }
  return lo;
}

/** Draw a binomial count by direct trials (shots are modest). */
export function binom(n: number, p: number, rnd: () => number): number {
  let k = 0;
  for (let i = 0; i < n; i++) if (rnd() < p) k++;
  return k;
}
export function timesLinear(tmax: number, n: number): number[] { return Array.from({ length: n }, (_, i) => (i * tmax) / (n - 1)); }

/** Fit y = exp(-t/T) (amplitude one, offset zero) by golden-section search on log T. */
export function fitExp(ts: number[], ys: number[], guess: number): number {
  const sse = (lt: number) => ts.reduce((a, t, i) => a + (ys[i] - Math.exp(-t / Math.exp(lt))) ** 2, 0);
  let lo = Math.log(guess) - 4, hi = Math.log(guess) + 4;
  const g = (Math.sqrt(5) - 1) / 2;
  let c = hi - g * (hi - lo), d = lo + g * (hi - lo);
  for (let i = 0; i < 80; i++) { if (sse(c) < sse(d)) hi = d; else lo = c; c = hi - g * (hi - lo); d = lo + g * (hi - lo); }
  return Math.exp((lo + hi) / 2);
}

/** One simulated inversion-recovery experiment and its fit. */
export function runT1(t1: number, tmax: number, points: number, shots: number, seed: number): { ts: number[]; p: number[]; fit: number } {
  const rnd = mulberry32(seed), ts = timesLinear(tmax, points);
  const p = ts.map((t) => binom(shots, inversionRecovery(t, t1), rnd) / shots);
  return { ts, p, fit: fitExp(ts, p, t1) };
}
/** One simulated echo experiment: the signal is 0.5(1+e^{-t/T2}); the fit works on 2P-1. */
export function runEcho(t2: number, tmax: number, points: number, shots: number, seed: number): { ts: number[]; p: number[]; fit: number } {
  const rnd = mulberry32(seed), ts = timesLinear(tmax, points);
  const p = ts.map((t) => binom(shots, echoSignal(t, t2), rnd) / shots);
  return { ts, p, fit: fitExp(ts, p.map((x) => 2 * x - 1), t2) };
}
export function spread(vals: number[]): { mean: number; sd: number } {
  const m = vals.reduce((a, b) => a + b, 0) / vals.length;
  return { mean: m, sd: Math.sqrt(vals.reduce((a, b) => a + (b - m) ** 2, 0) / (vals.length - 1)) };
}
