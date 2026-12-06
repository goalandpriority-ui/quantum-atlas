/* Shor resource lab engine. ES2017, no BigInt: all moduli below 2^26 so products stay exact in doubles. */

export const gcd = (a: number, b: number): number => { while (b) { const t = a % b; a = b; b = t; } return a; };
export const mulmod = (a: number, b: number, n: number) => (a * b) % n;
export function powmod(a: number, e: number, n: number): number {
  let r = 1 % n, b = a % n;
  while (e > 0) { if (e & 1) r = mulmod(r, b, n); b = mulmod(b, b, n); e = Math.floor(e / 2); }
  return r;
}
/** Multiplicative order of a modulo n (a coprime to n), by stepping. */
export function order(a: number, n: number): number {
  let x = a % n, r = 1;
  while (x !== 1) { x = mulmod(x, a, n); r++; if (r > n) return 0; }
  return r;
}
export const coprimeBases = (n: number): number[] => { const out: number[] = []; for (let a = 2; a < n; a++) if (gcd(a, n) === 1) out.push(a); return out; };

export type ShorResult = { a: number; r: number; even: boolean; halfIsMinusOne: boolean; ok: boolean; p?: number; q?: number; why: string };
/** The classical post-processing of Shor's algorithm given the true period. */
export function factorFromPeriod(n: number, a: number, r: number): ShorResult {
  if (r % 2 === 1) return { a, r, even: false, halfIsMinusOne: false, ok: false, why: "The period is odd, so a^(r/2) is not defined." };
  const h = powmod(a, r / 2, n);
  if (h === n - 1) return { a, r, even: true, halfIsMinusOne: true, ok: false, why: "a^(r/2) is congruent to -1, so both gcds are trivial." };
  const p = gcd(h - 1, n), q = gcd(h + 1, n);
  const f = p > 1 && p < n ? p : q;
  if (f > 1 && f < n) return { a, r, even: true, halfIsMinusOne: false, ok: true, p: f, q: n / f, why: "A nontrivial factor appears from gcd(a^(r/2) - 1, N)." };
  return { a, r, even: true, halfIsMinusOne: false, ok: false, why: "Both gcds were trivial." };
}

export type BaseStats = { n: number; total: number; lucky: number; coprime: number; good: number; fraction: number; rows: ShorResult[] };
export function baseStats(n: number): BaseStats {
  const rows: ShorResult[] = []; let lucky = 0;
  for (let a = 2; a < n; a++) {
    const g = gcd(a, n);
    if (g > 1) { lucky++; continue; }
    rows.push(factorFromPeriod(n, a, order(a, n)));
  }
  const good = rows.filter((r) => r.ok).length;
  return { n, total: n - 2, lucky, coprime: rows.length, good, fraction: rows.length ? good / rows.length : 0, rows };
}

/** Exact output distribution of the phase-estimation register of size Q = 2^m for f(x) = a^x mod n. */
export function periodDist(n: number, a: number, m: number): { P: Float64Array; r: number } {
  const Q = 1 << m, r = order(a, n), P = new Float64Array(Q);
  for (let y = 0; y < Q; y++) {
    let tot = 0;
    const s = Math.sin((Math.PI * r * y) / Q);
    for (let x0 = 0; x0 < r; x0++) {
      const J = Math.floor((Q - 1 - x0) / r) + 1;
      if (J <= 0) continue;
      if (Math.abs(s) < 1e-12) tot += J * J;
      else { const t = Math.sin((Math.PI * J * r * y) / Q) / s; tot += t * t; }
    }
    P[y] = tot / (Q * Q);
  }
  return { P, r };
}

/** Continued-fraction convergent denominators of y/Q, in order, not exceeding n. */
export function convergents(y: number, Q: number, n: number): { num: number; den: number }[] {
  const out: { num: number; den: number }[] = [];
  let a = y, b = Q, h1 = 1, h0 = 0, k1 = 0, k0 = 1;
  while (b !== 0) {
    const t = Math.floor(a / b);
    const h = t * h1 + h0, k = t * k1 + k0;
    if (k > n) break;
    out.push({ num: h, den: k });
    h0 = h1; h1 = h; k0 = k1; k1 = k;
    const rem = a - t * b; a = b; b = rem;
  }
  return out;
}
/** Smallest convergent denominator q of y/Q with a^q = 1 mod n, or 0 if none. */
export function recoverPeriod(y: number, Q: number, n: number, a: number): number {
  if (y === 0) return 0;
  for (const c of convergents(y, Q, n)) if (c.den >= 1 && powmod(a, c.den, n) === 1) return c.den;
  return 0;
}

export type RunStats = { r: number; Q: number; pExact: number; pMultiple: number; pNone: number; byQ: { q: number; p: number }[] };
export function runStats(n: number, a: number, m: number): RunStats {
  const { P, r } = periodDist(n, a, m), Q = 1 << m;
  const map: { [k: number]: number } = {};
  for (let y = 0; y < Q; y++) { const q = recoverPeriod(y, Q, n, a); map[q] = (map[q] || 0) + P[y]; }
  const byQ = Object.keys(map).map((k) => ({ q: Number(k), p: map[Number(k)] })).sort((x, y) => y.p - x.p);
  const pExact = map[r] || 0, pNone = map[0] || 0;
  const pMultiple = byQ.filter((e) => e.q > r && e.q % r === 0).reduce((s, e) => s + e.p, 0);
  return { r, Q, pExact, pMultiple, pNone, byQ };
}
/** Peaks of the distribution: the r values of y nearest to jQ/r. */
export function peakPositions(Q: number, r: number): number[] { const out: number[] = []; for (let j = 0; j < r; j++) out.push(Math.round((j * Q) / r)); return out; }

/* ---------- resource model (own, illustrative) ---------- */
export type ResParams = { n: number; p: number; cycleUs: number; qPerBit: number; toffCoef: number; budget: number; overhead: number };
export const DEFAULT_RES: ResParams = { n: 2048, p: 1e-3, cycleUs: 1, qPerBit: 3, toffCoef: 0.3, budget: 0.1, overhead: 0.25 };
export const P_TH = 0.01, A_LOGICAL = 0.1;
/** Logical error per qubit per code cycle at distance d: A (p/pth)^((d+1)/2). */
export const logicalRate = (p: number, d: number) => A_LOGICAL * Math.pow(p / P_TH, (d + 1) / 2);
export type ResResult = { feasible: boolean; logical: number; toffoli: number; d: number; perLogical: number; physical: number; seconds: number; failure: number };
export function estimate(q: ResParams): ResResult {
  const logical = Math.ceil(q.qPerBit * q.n), toffoli = q.toffCoef * Math.pow(q.n, 3);
  if (q.p >= P_TH) return { feasible: false, logical, toffoli, d: 0, perLogical: 0, physical: 0, seconds: 0, failure: 1 };
  let d = 3;
  while (d < 201 && logical * toffoli * d * logicalRate(q.p, d) > q.budget) d += 2;
  const perLogical = 2 * (d + 1) * (d + 1);
  return { feasible: d < 201, logical, toffoli, d, perLogical, physical: Math.ceil(logical * perLogical * (1 + q.overhead)), seconds: (toffoli * d * q.cycleUs) / 1e6, failure: logical * toffoli * d * logicalRate(q.p, d) };
}
export const fmtTime = (s: number) => s < 3600 ? `${(s / 60).toFixed(1)} minutes` : s < 86400 * 2 ? `${(s / 3600).toFixed(1)} hours` : `${(s / 86400).toFixed(1)} days`;
export const fmtBig = (x: number) => x >= 1e9 ? `${(x / 1e9).toFixed(2)} billion` : x >= 1e6 ? `${(x / 1e6).toFixed(1)} million` : x >= 1e3 ? `${(x / 1e3).toFixed(1)} thousand` : x.toFixed(0);
export const log2 = (x: number) => Math.log(x) / Math.LN2;
export const smallComposites = [15, 21, 33, 35, 39, 51, 55, 65, 77, 91, 143, 221];
