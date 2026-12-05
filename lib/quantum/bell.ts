// CHSH and Bell tests for two-qubit states: settings, optimisation, the three worlds, detection efficiency and sampling.
import { CM, zeros, add, scale, kron, mul } from "./linalg";
import { PAULI_X, PAULI_Y, PAULI_Z, I2 } from "./density";
import { maxCHSH, bellState, werner } from "./entanglement";
import { mulberry32 } from "./sim";

export { maxCHSH, bellState, werner };
export type V3 = [number, number, number];
export const planar = (deg: number): V3 => [Math.sin((deg * Math.PI) / 180), 0, Math.cos((deg * Math.PI) / 180)];

const obs = (v: V3): CM => add(add(scale(PAULI_X, v[0]), scale(PAULI_Y, v[1])), scale(PAULI_Z, v[2]));
const proj = (v: V3, s: 1 | -1): CM => scale(add(I2, scale(obs(v), s)), 0.5);
const trRe = (m: CM) => m.re[0] + m.re[5] + m.re[10] + m.re[15];

/** Correlator E(a,b) = Tr(rho A x B). */
export function corr(rho: CM, a: V3, b: V3): number { return trRe(mul(rho, kron(obs(a), obs(b)))); }
/** Joint probability of outcomes (s, t) for settings a, b. */
export function joint(rho: CM, a: V3, b: V3, s: 1 | -1, t: 1 | -1): number { return trRe(mul(rho, kron(proj(a, s), proj(b, t)))); }

export type Settings = { a0: V3; a1: V3; b0: V3; b1: V3 };
export const chsh = (rho: CM, s: Settings) => corr(rho, s.a0, s.b0) + corr(rho, s.a0, s.b1) + corr(rho, s.a1, s.b0) - corr(rho, s.a1, s.b1);
/** Settings that reach 2 sqrt 2 on the Bell state Phi+ (planar, degrees). */
export const IDEAL: Settings = { a0: planar(0), a1: planar(90), b0: planar(45), b1: planar(-45) };

const unit = (v: V3): V3 => { const n = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / n, v[1] / n, v[2] / n]; };

/** Random search with hill climbing over four unit vectors in 3D. Returns the best CHSH value found. */
export function searchCHSH(rho: CM, seed = 1, restarts = 12, steps = 400): { value: number; s: Settings } {
  const rnd = mulberry32(seed);
  const rv = (): V3 => unit([rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1]);
  let best = -Infinity, bs: Settings = IDEAL;
  for (let r = 0; r < restarts; r++) {
    let s: Settings = { a0: rv(), a1: rv(), b0: rv(), b1: rv() };
    let val = chsh(rho, s), h = 0.6;
    for (let k = 0; k < steps; k++) {
      const key = (["a0", "a1", "b0", "b1"] as const)[Math.floor(rnd() * 4)];
      const nv = unit([s[key][0] + (rnd() - 0.5) * h, s[key][1] + (rnd() - 0.5) * h, s[key][2] + (rnd() - 0.5) * h]);
      const t = { ...s, [key]: nv } as Settings;
      const tv = chsh(rho, t);
      if (tv > val) { s = t; val = tv; }
      if (k % 100 === 99) h *= 0.5;
    }
    if (val > best) { best = val; bs = s; }
  }
  return { value: best, s: bs };
}

/** All 16 local deterministic strategies give CHSH value +-2 or 0; returns the largest. */
export function localMax(): { max: number; count: number } {
  let max = -Infinity;
  for (let m = 0; m < 16; m++) {
    const a0 = m & 1 ? 1 : -1, a1 = m & 2 ? 1 : -1, b0 = m & 4 ? 1 : -1, b1 = m & 8 ? 1 : -1;
    max = Math.max(max, a0 * b0 + a0 * b1 + a1 * b0 - a1 * b1);
  }
  return { max, count: 16 };
}
export const gameWin = (S: number) => 0.5 + S / 8;

/** Detection model: each side detects with probability eta, a missing click is binned as +1. State Phi+ with the IDEAL settings. */
export function chshWithEfficiency(eta: number, v = 1): number {
  const e = (a: V3, b: V3) => eta * eta * corr(werner(v), a, b) + (1 - eta) * (1 - eta);
  const s = IDEAL;
  return e(s.a0, s.b0) + e(s.a0, s.b1) + e(s.a1, s.b0) - e(s.a1, s.b1);
}
export const etaThreshold = () => 2 / (1 + Math.SQRT2);

/** Standard error of an S estimate from n rounds per setting pair. */
export function sigmaS(rho: CM, s: Settings, n: number): number {
  const es = [corr(rho, s.a0, s.b0), corr(rho, s.a0, s.b1), corr(rho, s.a1, s.b0), corr(rho, s.a1, s.b1)];
  return Math.sqrt(es.reduce((a, e) => a + (1 - e * e) / n, 0));
}

/** Simulated Bell test: n rounds for each of the four setting pairs. */
export function simulate(rho: CM, s: Settings, n: number, seed: number, eta = 1): { S: number; sigma: number; E: number[] } {
  const rnd = mulberry32(seed);
  const pairs: [V3, V3][] = [[s.a0, s.b0], [s.a0, s.b1], [s.a1, s.b0], [s.a1, s.b1]];
  const E: number[] = [];
  for (const [a, b] of pairs) {
    const p = [joint(rho, a, b, 1, 1), joint(rho, a, b, 1, -1), joint(rho, a, b, -1, 1), joint(rho, a, b, -1, -1)];
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const u = rnd();
      let k = 0, c = p[0];
      while (u > c && k < 3) { k++; c += p[k]; }
      let oa = k < 2 ? 1 : -1, ob = k % 2 === 0 ? 1 : -1;
      if (eta < 1) { if (rnd() > eta) oa = 1; if (rnd() > eta) ob = 1; }
      sum += oa * ob;
    }
    E.push(sum / n);
  }
  const S = E[0] + E[1] + E[2] - E[3];
  return { S, sigma: Math.sqrt(E.reduce((a, e) => a + (1 - e * e) / n, 0)), E };
}
export const emptyState = () => zeros(4);
