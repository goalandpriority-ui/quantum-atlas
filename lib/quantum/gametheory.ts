/* Quantum game theory lab engine. ES2017, plain numbers, no BigInt. */

export type Game = { name: string; blurb: string; rows: string[]; cols: string[]; pay: [number, number][][] };

export const GAMES: Game[] = [
  { name: "Prisoner's Dilemma", blurb: "Each player gains by defecting whatever the other does, yet both do better if both cooperate.", rows: ["Cooperate", "Defect"], cols: ["Cooperate", "Defect"], pay: [[[3, 3], [0, 5]], [[5, 0], [1, 1]]] },
  { name: "Chicken", blurb: "Each wants to dare while the other swerves, but two daring players do worst of all.", rows: ["Swerve", "Dare"], cols: ["Swerve", "Dare"], pay: [[[3, 3], [1, 4]], [[4, 1], [0, 0]]] },
  { name: "Battle of the Sexes", blurb: "Both prefer to be together, but each prefers a different place.", rows: ["Opera", "Football"], cols: ["Opera", "Football"], pay: [[[3, 2], [0, 0]], [[0, 0], [2, 3]]] },
  { name: "Stag Hunt", blurb: "Hunting together pays most, but a lone hunter risks getting nothing.", rows: ["Stag", "Hare"], cols: ["Stag", "Hare"], pay: [[[4, 4], [0, 3]], [[3, 0], [3, 3]]] },
];

/** Pure-strategy Nash equilibria: cells (r, c) where neither player gains by switching. */
export function pureNash(g: Game): [number, number][] {
  const out: [number, number][] = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
    const a = g.pay[r][c][0], b = g.pay[r][c][1];
    if (a >= g.pay[1 - r][c][0] - 1e-12 && b >= g.pay[r][1 - c][1] - 1e-12) out.push([r, c]);
  }
  return out;
}
/** Fully mixed equilibrium of a 2 by 2 game, if one exists: p is the row player's chance of the first row, q the column player's chance of the first column. */
export function mixedNash(g: Game): { p: number; q: number; payA: number; payB: number } | null {
  const a = (r: number, c: number) => g.pay[r][c][0], b = (r: number, c: number) => g.pay[r][c][1];
  const dp = b(0, 0) - b(1, 0) - b(0, 1) + b(1, 1), dq = a(0, 0) - a(0, 1) - a(1, 0) + a(1, 1);
  if (Math.abs(dp) < 1e-12 || Math.abs(dq) < 1e-12) return null;
  const p = (b(1, 1) - b(1, 0)) / dp, q = (a(1, 1) - a(0, 1)) / dq;
  if (!(p > 1e-12 && p < 1 - 1e-12 && q > 1e-12 && q < 1 - 1e-12)) return null;
  const pa = p * q * a(0, 0) + p * (1 - q) * a(0, 1) + (1 - p) * q * a(1, 0) + (1 - p) * (1 - q) * a(1, 1);
  const pb = p * q * b(0, 0) + p * (1 - q) * b(0, 1) + (1 - p) * q * b(1, 0) + (1 - p) * (1 - q) * b(1, 1);
  return { p, q, payA: pa, payB: pb };
}

/* ---------- Eisert-Wilkens-Lewenstein quantum Prisoner's Dilemma ---------- */
export type Strategy = { theta: number; phi: number };
export const STRAT: { [k: string]: Strategy } = { C: { theta: 0, phi: 0 }, D: { theta: Math.PI, phi: 0 }, Q: { theta: 0, phi: Math.PI / 2 } };
export const PD_PAY = { cc: [3, 3], cd: [0, 5], dc: [5, 0], dd: [1, 1] };
type C2 = { re: number; im: number };
const cmul = (a: C2, b: C2): C2 => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
const cadd = (a: C2, b: C2): C2 => ({ re: a.re + b.re, im: a.im + b.im });
export function unitary(s: Strategy): C2[][] {
  const c = Math.cos(s.theta / 2), sn = Math.sin(s.theta / 2);
  return [[{ re: Math.cos(s.phi) * c, im: Math.sin(s.phi) * c }, { re: sn, im: 0 }], [{ re: -sn, im: 0 }, { re: Math.cos(s.phi) * c, im: -Math.sin(s.phi) * c }]];
}
/** Final state J-dagger (UA x UB) J |00>, with J = cos(g/2) I + i sin(g/2) D x D and D x D swapping |00> with |11> and |01> with -|10>. */
export function finalState(gamma: number, a: Strategy, b: Strategy): C2[] {
  const cg = Math.cos(gamma / 2), sg = Math.sin(gamma / 2);
  // D x D on basis (00,01,10,11): 00 -> 11, 01 -> -10, 10 -> -01, 11 -> 00
  const DD = (v: C2[]): C2[] => [v[3], { re: -v[2].re, im: -v[2].im }, { re: -v[1].re, im: -v[1].im }, v[0]];
  const lin = (x: C2[], y: C2[], cx: C2, cy: C2): C2[] => x.map((_, i) => cadd(cmul(cx, x[i]), cmul(cy, y[i])));
  let v: C2[] = [{ re: 1, im: 0 }, { re: 0, im: 0 }, { re: 0, im: 0 }, { re: 0, im: 0 }];
  v = lin(v, DD(v), { re: cg, im: 0 }, { re: 0, im: sg });
  const UA = unitary(a), UB = unitary(b), w: C2[] = [];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { let s: C2 = { re: 0, im: 0 }; for (let k = 0; k < 2; k++) for (let l = 0; l < 2; l++) s = cadd(s, cmul(cmul(UA[i][k], UB[j][l]), v[2 * k + l])); w.push(s); }
  return lin(w, DD(w), { re: cg, im: 0 }, { re: 0, im: -sg });
}
export type QPay = { probs: number[]; a: number; b: number };
export function quantumPay(gamma: number, sa: Strategy, sb: Strategy, noise = 0): QPay {
  const f = finalState(gamma, sa, sb), pr = f.map((z) => z.re * z.re + z.im * z.im);
  const mix = pr.map((p) => (1 - noise) * p + noise * 0.25);
  const A = [3, 0, 5, 1], B = [3, 5, 0, 1];
  let a = 0, b = 0; for (let i = 0; i < 4; i++) { a += mix[i] * A[i]; b += mix[i] * B[i]; }
  return { probs: mix, a, b };
}
/** Strategy grid: theta in [0, pi], phi in [0, pi/2], with the three named strategies included. */
export function strategyGrid(n: number): Strategy[] {
  const g: Strategy[] = [STRAT.C, STRAT.D, STRAT.Q];
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) g.push({ theta: Math.PI * i / n, phi: (Math.PI / 2) * j / n });
  return g;
}
/** Largest gain a player could get by deviating from their strategy, over the grid, when the other keeps theirs. */
export function bestGain(gamma: number, sa: Strategy, sb: Strategy, who: "A" | "B", grid: Strategy[], noise = 0): number {
  const base = quantumPay(gamma, sa, sb, noise); let best = 0;
  for (const s of grid) { const r = who === "A" ? quantumPay(gamma, s, sb, noise).a - base.a : quantumPay(gamma, sa, s, noise).b - base.b; if (r > best) best = r; }
  return best;
}
export function isEquilibrium(gamma: number, s: Strategy, grid: Strategy[], noise = 0, tol = 1e-9): boolean {
  return bestGain(gamma, s, s, "A", grid, noise) <= tol && bestGain(gamma, s, s, "B", grid, noise) <= tol;
}
/** Smallest entanglement at which Q,Q is an equilibrium on the grid, by bisection (assumes it is an equilibrium at pi/2 and not at 0). */
export function thresholdGamma(grid: Strategy[]): number {
  let lo = 0, hi = Math.PI / 2;
  for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2; if (isEquilibrium(mid, STRAT.Q, grid)) hi = mid; else lo = mid; }
  return hi;
}
/** Largest entanglement at which D,D is still an equilibrium on the grid, by bisection (assumes it is at 0 and not at pi/2). */
export function thresholdDD(grid: Strategy[]): number {
  let lo = 0, hi = Math.PI / 2;
  for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2; if (isEquilibrium(mid, STRAT.D, grid)) lo = mid; else hi = mid; }
  return lo;
}
