/* Portfolio optimisation lab engine. Synthetic data, ES2017, plain numbers, no BigInt. */

export const ASSET_NAMES = ["Asset A", "Asset B", "Asset C", "Asset D", "Asset E", "Asset F"];
export const MU = [0.06, 0.08, 0.10, 0.12, 0.07, 0.15];
export const SIGMA = [0.10, 0.14, 0.18, 0.22, 0.12, 0.30];
/** One-factor correlation: rho_ij = b_i b_j for i != j. */
export const LOAD = [0.6, 0.5, 0.7, 0.65, 0.4, 0.55];
export const N = 6;

export function corr(i: number, j: number): number { return i === j ? 1 : LOAD[i] * LOAD[j]; }
export function cov(i: number, j: number): number { return SIGMA[i] * SIGMA[j] * corr(i, j); }
export function covMatrix(): number[][] { const m: number[][] = []; for (let i = 0; i < N; i++) { const r: number[] = []; for (let j = 0; j < N; j++) r.push(cov(i, j)); m.push(r); } return m; }

export function variance(w: number[]): number { let v = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) v += w[i] * w[j] * cov(i, j); return v; }
export function expReturn(w: number[]): number { let r = 0; for (let i = 0; i < N; i++) r += w[i] * MU[i]; return r; }
/** Mean-variance cost: q * variance - expected return. Lower is better. */
export function cost(w: number[], q: number): number { return q * variance(w) - expReturn(w); }
export const popcount = (k: number): number => { let c = 0; while (k) { c += k & 1; k >>= 1; } return c; };
export function equalWeights(mask: number): number[] { const c = popcount(mask), w: number[] = []; for (let i = 0; i < N; i++) w.push((mask >> i) & 1 ? 1 / c : 0); return w; }

/* ---------- choose K assets, equal weights ---------- */
export type SubsetBest = { mask: number; cost: number; vol: number; ret: number; feasible: number };
export function bestSubset(K: number, q: number): SubsetBest {
  let best = Infinity, bm = 0, feas = 0;
  for (let k = 1; k < (1 << N); k++) { if (popcount(k) !== K) continue; feas++; const w = equalWeights(k), c = cost(w, q); if (c < best - 1e-12) { best = c; bm = k; } }
  const w = equalWeights(bm);
  return { mask: bm, cost: best, vol: Math.sqrt(variance(w)), ret: expReturn(w), feasible: feas };
}
export type Qubo = { n: number; Q: number[][]; c: number };
export function subsetQubo(K: number, q: number, lambda: number): Qubo {
  const Q: number[][] = []; for (let i = 0; i < N; i++) Q.push(new Array(N).fill(0));
  for (let i = 0; i < N; i++) { Q[i][i] = q * cov(i, i) / (K * K) - MU[i] / K + lambda * (1 - 2 * K); for (let j = i + 1; j < N; j++) Q[i][j] = 2 * q * cov(i, j) / (K * K) + 2 * lambda; }
  return { n: N, Q, c: lambda * K * K };
}
export function quboEnergy(m: Qubo, k: number): number { let e = m.c; for (let i = 0; i < m.n; i++) { if (!((k >> i) & 1)) continue; e += m.Q[i][i]; for (let j = i + 1; j < m.n; j++) if ((k >> j) & 1) e += m.Q[i][j]; } return e; }
export function quboGround(m: Qubo): { k: number; e: number; count: number } {
  let best = Infinity, bk = 0, count = 0;
  for (let k = 0; k < (1 << m.n); k++) { const e = quboEnergy(m, k); if (e < best - 1e-10) { best = e; bk = k; count = 1; } else if (Math.abs(e - best) <= 1e-10) count++; }
  return { k: bk, e: best, count };
}
/** Smallest penalty at which the lowest-energy assignment has exactly K assets.
 *  The objective of an illegal string is the QUBO's own objective, with weight 1/K on every held asset,
 *  so the weights of a string with more or fewer than K assets do not add up to one. */
export function minPenaltySubset(K: number, q: number): number {
  const m0 = subsetQubo(K, q, 0), obj = (k: number) => quboEnergy(m0, k);
  let bestF = Infinity; for (let k = 1; k < (1 << N); k++) if (popcount(k) === K) bestF = Math.min(bestF, obj(k));
  let need = 0;
  for (let k = 0; k < (1 << N); k++) {
    const d = popcount(k) - K; if (d === 0) continue;
    const o = obj(k);
    need = Math.max(need, (bestF - o) / (d * d));
  }
  return need;
}
/** Subsets and frontier: for every non-empty subset, volatility and return with equal weights. */
export function allSubsets(): { mask: number; vol: number; ret: number }[] { const out: { mask: number; vol: number; ret: number }[] = []; for (let k = 1; k < (1 << N); k++) { const w = equalWeights(k); out.push({ mask: k, vol: Math.sqrt(variance(w)), ret: expReturn(w) }); } return out; }
export function paretoSubsets(): { mask: number; vol: number; ret: number }[] {
  const a = allSubsets(); const keep: { mask: number; vol: number; ret: number }[] = [];
  for (const s of a) { let dom = false; for (const t of a) if (t !== s && t.vol <= s.vol + 1e-12 && t.ret >= s.ret - 1e-12 && (t.vol < s.vol - 1e-12 || t.ret > s.ret + 1e-12)) { dom = true; break; } if (!dom) keep.push(s); }
  keep.sort((x, y) => x.vol - y.vol); return keep;
}

/* ---------- weights on a grid of 1/T ---------- */
export type GridBest = { weights: number[]; cost: number; count: number };
export function gridBest(T: number, q: number): GridBest {
  const c = new Array(N).fill(0); let best = Infinity, bw: number[] = [], count = 0;
  const rec = (i: number, left: number) => {
    if (i === N - 1) { c[i] = left; count++; const w: number[] = []; for (let k = 0; k < N; k++) w.push(c[k] / T); const v = cost(w, q); if (v < best - 1e-12) { best = v; bw = w; } return; }
    for (let a = 0; a <= left; a++) { c[i] = a; rec(i + 1, left - a); }
  };
  rec(0, T);
  return { weights: bw, cost: best, count };
}
function projectSimplex(v: number[]): number[] {
  const u = v.slice().sort((a, b) => b - a); let css = 0, rho = 0, theta = 0;
  for (let i = 0; i < u.length; i++) { css += u[i]; const t = (css - 1) / (i + 1); if (u[i] - t > 0) { rho = i; theta = t; } }
  void rho; return v.map((x) => Math.max(0, x - theta));
}
/** Long-only, fully invested optimum by projected gradient. The problem is convex, so the limit is the global optimum. */
export function continuousBest(q: number): { weights: number[]; cost: number } {
  let w = new Array(N).fill(1 / N); const step = 1 / (2 * q * 0.5 + 1e-9);
  const S = covMatrix(); let L = 0; for (let i = 0; i < N; i++) { let r = 0; for (let j = 0; j < N; j++) r += Math.abs(S[i][j]); L = Math.max(L, r); }
  const eta = 1 / (2 * q * L + 1e-9); void step;
  for (let it = 0; it < 20000; it++) {
    const g: number[] = []; for (let i = 0; i < N; i++) { let s = 0; for (let j = 0; j < N; j++) s += S[i][j] * w[j]; g.push(2 * q * s - MU[i]); }
    w = projectSimplex(w.map((x, i) => x - eta * g[i]));
  }
  return { weights: w, cost: cost(w, q) };
}

/* ---------- binary encoding of integer weight units ---------- */
export type EncodedProblem = { qubo: Qubo; bits: number; unitsTotal: number };
export function encodedQubo(U: number, q: number, lambda: number, b: number): EncodedProblem {
  const n = N * b, Q: number[][] = []; for (let i = 0; i < n; i++) Q.push(new Array(n).fill(0));
  const asset = (a: number) => Math.floor(a / b), coef = (a: number) => 1 << (a % b);
  for (let a = 0; a < n; a++) {
    for (let c2 = a; c2 < n; c2++) {
      const m = coef(a) * coef(c2) * (q * cov(asset(a), asset(c2)) / (U * U) + lambda);
      if (a === c2) Q[a][a] += m; else Q[a][c2] += 2 * m;
    }
    Q[a][a] += -MU[asset(a)] * coef(a) / U - 2 * lambda * U * coef(a);
  }
  return { qubo: { n, Q, c: lambda * U * U }, bits: b, unitsTotal: U };
}
export function decodeUnits(k: number, b: number): number[] { const u: number[] = []; for (let i = 0; i < N; i++) { let s = 0; for (let t = 0; t < b; t++) if ((k >> (i * b + t)) & 1) s += 1 << t; u.push(s); } return u; }
export function encodedGround(U: number, q: number, lambda: number, b: number) {
  const p = encodedQubo(U, q, lambda, b), g = quboGround(p.qubo), u = decodeUnits(g.k, b), tot = u.reduce((a, x) => a + x, 0);
  return { units: u, total: tot, legal: tot === U, energy: g.e, count: g.count };
}
/** Smallest penalty for which the encoded minimum spends exactly U units, by scanning candidate values. */
export function encodedMinPenalty(U: number, q: number, b: number): number {
  let lo = 0, hi = 5;
  if (!encodedGround(U, q, hi, b).legal) return Infinity;
  for (let it = 0; it < 30; it++) { const mid = (lo + hi) / 2; if (encodedGround(U, q, mid, b).legal) hi = mid; else lo = mid; }
  return hi;
}
/** Rough size of a QUBO for n assets with b bits each. */
export function qubitCount(n: number, b: number): number { return n * b; }
export function pairTerms(n: number, b: number): number { const m = n * b; return m * (m - 1) / 2; }
export function unitsFor(b: number): number { return (1 << b) - 1; }
