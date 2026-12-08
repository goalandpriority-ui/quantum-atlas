/* Ising and QUBO lab engine. ES2017, plain numbers, no BigInt. n is at most about 20 for exhaustive work. */

export function mulberry32(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function gauss(r: () => number) { const u = Math.max(r(), 1e-12), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

/** QUBO: E(x) = sum_i Q[i][i] x_i + sum_{i<j} Q[i][j] x_i x_j, with x in {0,1}. Only the upper triangle is used. */
export type Qubo = { n: number; Q: number[][] };
/** Ising: E(s) = c + sum_i h[i] s_i + sum_{i<j} J[i][j] s_i s_j, with s in {-1,+1}. Only the upper triangle of J is used. */
export type Ising = { n: number; h: number[]; J: number[][]; c: number };

export const zeros2 = (n: number): number[][] => { const m: number[][] = []; for (let i = 0; i < n; i++) m.push(new Array(n).fill(0)); return m; };

export function quboEnergy(q: Qubo, x: number[]): number {
  let e = 0;
  for (let i = 0; i < q.n; i++) { if (!x[i]) continue; e += q.Q[i][i]; for (let j = i + 1; j < q.n; j++) if (x[j]) e += q.Q[i][j]; }
  return e;
}
export function isingEnergy(m: Ising, s: number[]): number {
  let e = m.c;
  for (let i = 0; i < m.n; i++) { e += m.h[i] * s[i]; for (let j = i + 1; j < m.n; j++) e += m.J[i][j] * s[i] * s[j]; }
  return e;
}
/** Substitute x = (1 + s) / 2, so s = +1 means x = 1. */
export function quboToIsing(q: Qubo): Ising {
  const n = q.n, h = new Array(n).fill(0), J = zeros2(n); let c = 0;
  for (let i = 0; i < n; i++) { h[i] += q.Q[i][i] / 2; c += q.Q[i][i] / 2; }
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const v = q.Q[i][j]; J[i][j] = v / 4; h[i] += v / 4; h[j] += v / 4; c += v / 4; }
  return { n, h, J, c };
}
/** Inverse substitution, s = 2x - 1. */
export function isingToQubo(m: Ising): Qubo {
  const n = m.n, Q = zeros2(n); let c = m.c;
  for (let i = 0; i < n; i++) { Q[i][i] += 2 * m.h[i]; c -= m.h[i]; }
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const v = m.J[i][j]; Q[i][j] += 4 * v; Q[i][i] -= 2 * v; Q[j][j] -= 2 * v; c += v; }
  return { n, Q, c } as Qubo & { c: number };
}

export const bitsOf = (k: number, n: number): number[] => { const x: number[] = []; for (let i = 0; i < n; i++) x.push((k >> i) & 1); return x; };
export const spinsOf = (k: number, n: number): number[] => bitsOf(k, n).map((b) => 2 * b - 1);

export type Ground = { e: number; count: number; states: number[]; second: number; gap: number };
/** Exhaustive lowest energy, how many assignments reach it, and the first few of them. */
export function groundOf(n: number, energyOf: (k: number) => number, keep = 6): Ground {
  let best = Infinity, count = 0, states: number[] = [], second = Infinity;
  const tol = 1e-9;
  for (let k = 0; k < (1 << n); k++) {
    const e = energyOf(k);
    if (e < best - tol) { if (best < Infinity) second = Math.min(second, best); best = e; count = 1; states = [k]; }
    else if (Math.abs(e - best) <= tol) { count++; if (states.length < keep) states.push(k); }
    else if (e < second) second = e;
  }
  return { e: best, count, states, second, gap: second - best };
}
export const groundIsing = (m: Ising, keep = 6) => groundOf(m.n, (k) => isingEnergy(m, spinsOf(k, m.n)), keep);
export const groundQubo = (q: Qubo, keep = 6) => groundOf(q.n, (k) => quboEnergy(q, bitsOf(k, q.n)), keep);

/* ---------- number partitioning ---------- */
/** H = (sum a_i s_i)^2 as an Ising model. The ground energy is the square of the smallest possible difference. */
export function partitionIsing(a: number[]): Ising {
  const n = a.length, J = zeros2(n); let c = 0;
  for (let i = 0; i < n; i++) { c += a[i] * a[i]; for (let j = i + 1; j < n; j++) J[i][j] = 2 * a[i] * a[j]; }
  return { n, h: new Array(n).fill(0), J, c };
}
export function minDifference(a: number[]): { diff: number; count: number } {
  const n = a.length; let best = Infinity, count = 0;
  for (let k = 0; k < (1 << n); k++) { let d = 0; for (let i = 0; i < n; i++) d += ((k >> i) & 1 ? a[i] : -a[i]); d = Math.abs(d); if (d < best) { best = d; count = 1; } else if (d === best) count++; }
  return { diff: best, count };
}

/* ---------- choose exactly K items: value plus a penalty ---------- */
export function selectQubo(values: number[], K: number, lambda: number): Qubo & { c: number } {
  const n = values.length, Q = zeros2(n);
  for (let i = 0; i < n; i++) { Q[i][i] = -values[i] + lambda * (1 - 2 * K); for (let j = i + 1; j < n; j++) Q[i][j] = 2 * lambda; }
  return { n, Q, c: lambda * K * K } as Qubo & { c: number };
}
/** Smallest penalty weight for which the lowest energy is a feasible assignment (exactly K chosen). Zero if any weight works. */
export function minPenalty(values: number[], K: number): number {
  const n = values.length; let bestFeasible = Infinity;
  const obj = (k: number) => { let v = 0; for (let i = 0; i < n; i++) if ((k >> i) & 1) v -= values[i]; return v; };
  const pop = (k: number) => { let c = 0; for (let i = 0; i < n; i++) c += (k >> i) & 1; return c; };
  for (let k = 0; k < (1 << n); k++) if (pop(k) === K) bestFeasible = Math.min(bestFeasible, obj(k));
  let need = 0;
  for (let k = 0; k < (1 << n); k++) { const d = pop(k) - K; if (d === 0) continue; need = Math.max(need, (bestFeasible - obj(k)) / (d * d)); }
  return need;
}
export function selectGround(values: number[], K: number, lambda: number) {
  const q = selectQubo(values, K, lambda), g = groundQubo(q, 4), n = values.length;
  const k = g.states[0], chosen = bitsOf(k, n);
  return { ground: g, chosen, count: chosen.reduce((a, b) => a + b, 0), energy: g.e + q.c };
}
/** Largest and smallest nonzero coefficient magnitude in the Ising form: the dynamic range hardware must resolve. */
export function dynamicRange(m: Ising): { max: number; min: number; ratio: number } {
  const v: number[] = [];
  for (let i = 0; i < m.n; i++) { if (Math.abs(m.h[i]) > 1e-12) v.push(Math.abs(m.h[i])); for (let j = i + 1; j < m.n; j++) if (Math.abs(m.J[i][j]) > 1e-12) v.push(Math.abs(m.J[i][j])); }
  const mx = Math.max(...v), mn = Math.min(...v);
  return { max: mx, min: mn, ratio: mx / mn };
}

/* ---------- random instances and heuristics ---------- */
export function randomIsing(n: number, seed: number): Ising {
  const r = mulberry32(seed), J = zeros2(n);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) J[i][j] = gauss(r);
  return { n, h: new Array(n).fill(0), J, c: 0 };
}
function fieldOf(m: Ising, s: number[], i: number): number { let f = m.h[i]; for (let j = 0; j < m.n; j++) if (j !== i) f += (j > i ? m.J[i][j] : m.J[j][i]) * s[j]; return f; }
/** Greedy descent: flip any spin that lowers the energy until none does. Returns the energy reached. */
export function greedy(m: Ising, seed: number): number {
  const r = mulberry32(seed), s: number[] = []; for (let i = 0; i < m.n; i++) s.push(r() < 0.5 ? -1 : 1);
  let moved = true;
  while (moved) { moved = false; for (let i = 0; i < m.n; i++) { const f = fieldOf(m, s, i); if (-2 * s[i] * f < -1e-12) { s[i] = -s[i]; moved = true; } } }
  return isingEnergy(m, s);
}
/** Simulated annealing with Metropolis flips, a geometric temperature ladder and a fixed number of sweeps. */
export function anneal(m: Ising, seed: number, sweeps: number, t0 = 3, t1 = 0.05): number {
  const r = mulberry32(seed), s: number[] = []; for (let i = 0; i < m.n; i++) s.push(r() < 0.5 ? -1 : 1);
  let e = isingEnergy(m, s), best = e;
  for (let k = 0; k < sweeps; k++) {
    const T = t0 * Math.pow(t1 / t0, sweeps > 1 ? k / (sweeps - 1) : 1);
    for (let i = 0; i < m.n; i++) { const dE = -2 * s[i] * fieldOf(m, s, i); if (dE <= 0 || r() < Math.exp(-dE / T)) { s[i] = -s[i]; e += dE; if (e < best) best = e; } }
  }
  return best;
}
/** Number of single-flip local minima (including the ground states), by enumeration. */
export function localMinima(m: Ising): number {
  const n = m.n; let count = 0;
  for (let k = 0; k < (1 << n); k++) {
    const s = spinsOf(k, n); let ok = true;
    for (let i = 0; i < n && ok; i++) if (-2 * s[i] * fieldOf(m, s, i) < -1e-12) ok = false;
    if (ok) count++;
  }
  return count;
}
export type Trial = { n: number; instances: number; localMin: number; greedyRate: number; sa10: number; sa100: number };
export function heuristicTrial(n: number, instances: number, starts: number, seed0: number): Trial {
  let lm = 0, g = 0, a1 = 0, a2 = 0, tot = 0;
  for (let t = 0; t < instances; t++) {
    const m = randomIsing(n, seed0 + t), gr = groundIsing(m, 1).e;
    lm += localMinima(m);
    for (let k = 0; k < starts; k++) {
      tot++;
      if (greedy(m, 1000 + 17 * k + t) <= gr + 1e-9) g++;
      if (anneal(m, 2000 + 17 * k + t, 10) <= gr + 1e-9) a1++;
      if (anneal(m, 3000 + 17 * k + t, 100) <= gr + 1e-9) a2++;
    }
  }
  return { n, instances, localMin: lm / instances, greedyRate: g / tot, sa10: a1 / tot, sa100: a2 / tot };
}
