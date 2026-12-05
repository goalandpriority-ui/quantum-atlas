// Rotated surface code engine.
// Data qubits sit on a d x d grid, qubit index q = row * d + col. Faces (i, j) with 0 <= i, j <= d sit between four
// data qubits. A face is a Z check when i + j is even and an X check when i + j is odd. Interior faces have weight 4.
// Weight-2 faces are kept on the top and bottom edges when they are X checks, and on the left and right edges when
// they are Z checks. That gives (d*d - 1) / 2 checks of each kind, d*d data qubits and 2*d*d - 1 qubits in all.
//
// Noise is code-capacity noise: perfect measurements, errors only on data qubits.
// Decoder: exact minimum-weight perfect matching of the triggered checks, with a boundary option for each one,
// solved by dynamic programming over subsets (up to MAX_EXACT triggered checks, then a greedy fallback that is counted).
import { mulberry32 } from "./sim";

export type Kind = "X" | "Z";
export type Check = { kind: Kind; qubits: number[]; i: number; j: number };
export type Layout = {
  d: number;
  n: number;
  checks: Check[];
  xIdx: number[]; // indices into checks, X-type
  zIdx: number[]; // indices into checks, Z-type
  logicalX: number[]; // column 0
  logicalZ: number[]; // row 0
};

const MAX_EXACT = 26;
const layoutCache = new Map<number, Layout>();

export function layout(d: number): Layout {
  const hit = layoutCache.get(d);
  if (hit) return hit;
  const checks: Check[] = [];
  for (let i = 0; i <= d; i++) {
    for (let j = 0; j <= d; j++) {
      const kind: Kind = (i + j) % 2 === 0 ? "Z" : "X";
      const interior = i >= 1 && i <= d - 1 && j >= 1 && j <= d - 1;
      const topBottom = (i === 0 || i === d) && j >= 1 && j <= d - 1 && kind === "X";
      const leftRight = (j === 0 || j === d) && i >= 1 && i <= d - 1 && kind === "Z";
      if (!interior && !topBottom && !leftRight) continue;
      const qs: number[] = [];
      for (const [r, c] of [[i - 1, j - 1], [i - 1, j], [i, j - 1], [i, j]]) if (r >= 0 && r < d && c >= 0 && c < d) qs.push(r * d + c);
      checks.push({ kind, qubits: qs, i, j });
    }
  }
  const xIdx: number[] = [], zIdx: number[] = [];
  checks.forEach((c, k) => (c.kind === "X" ? xIdx : zIdx).push(k));
  const logicalX = Array.from({ length: d }, (_, r) => r * d);
  const logicalZ = Array.from({ length: d }, (_, c) => c);
  const L: Layout = { d, n: d * d, checks, xIdx, zIdx, logicalX, logicalZ };
  layoutCache.set(d, L);
  return L;
}

export const dataQubits = (d: number) => d * d;
export const physicalQubits = (d: number) => 2 * d * d - 1;
export const qubitRC = (d: number, q: number): [number, number] => [Math.floor(q / d), q % d];

// ---------------------------------------------------------------- decoding graph

type Graph = {
  m: number; // number of detecting checks; node m is the boundary
  checkIds: number[]; // index into layout.checks for each node
  dist: Int32Array[]; // dist[s][v]
  prevNode: Int32Array[];
  prevQ: Int32Array[];
};
const graphCache = new Map<string, Graph>();

// errType "X": bit flips, detected by Z checks. errType "Z": phase flips, detected by X checks.
function graphFor(L: Layout, errType: Kind): Graph {
  const key = `${L.d}${errType}`;
  const hit = graphCache.get(key);
  if (hit) return hit;
  const ids = errType === "X" ? L.zIdx : L.xIdx;
  const m = ids.length;
  const inNode: number[][] = Array.from({ length: L.n }, () => []);
  ids.forEach((cid, node) => L.checks[cid].qubits.forEach((q) => inNode[q].push(node)));
  const adj: { to: number; q: number }[][] = Array.from({ length: m + 1 }, () => []);
  for (let q = 0; q < L.n; q++) {
    const ns = inNode[q];
    if (ns.length === 1) { adj[ns[0]].push({ to: m, q }); adj[m].push({ to: ns[0], q }); }
    else if (ns.length === 2) { adj[ns[0]].push({ to: ns[1], q }); adj[ns[1]].push({ to: ns[0], q }); }
    else throw new Error(`qubit ${q} lies in ${ns.length} ${errType}-detecting checks`);
  }
  const dist: Int32Array[] = [], prevNode: Int32Array[] = [], prevQ: Int32Array[] = [];
  for (let s = 0; s <= m; s++) {
    const dd = new Int32Array(m + 1).fill(-1), pn = new Int32Array(m + 1).fill(-1), pq = new Int32Array(m + 1).fill(-1);
    dd[s] = 0;
    const queue = [s];
    for (let h = 0; h < queue.length; h++) {
      const u = queue[h];
      for (const e of adj[u]) if (dd[e.to] < 0) { dd[e.to] = dd[u] + 1; pn[e.to] = u; pq[e.to] = e.q; queue.push(e.to); }
    }
    dist.push(dd); prevNode.push(pn); prevQ.push(pq);
  }
  const g: Graph = { m, checkIds: ids, dist, prevNode, prevQ };
  graphCache.set(key, g);
  return g;
}

export type Pair = [number, number]; // node indices; second is -1 for the boundary

function matchDefects(g: Graph, defects: number[]): { pairs: Pair[]; fallback: boolean } {
  const k = defects.length;
  if (k === 0) return { pairs: [], fallback: false };
  const D = (a: number, b: number) => g.dist[defects[a]][defects[b]];
  const B = (a: number) => g.dist[defects[a]][g.m];
  if (k > MAX_EXACT) {
    const left = new Set<number>(defects.map((_, i) => i));
    const pairs: Pair[] = [];
    while (left.size) {
      let best = Infinity, bi = -1, bj = -1;
      for (const a of left) {
        if (B(a) < best) { best = B(a); bi = a; bj = -1; }
        for (const b of left) if (b > a && D(a, b) < best) { best = D(a, b); bi = a; bj = b; }
      }
      pairs.push([defects[bi], bj < 0 ? -1 : defects[bj]]);
      left.delete(bi);
      if (bj >= 0) left.delete(bj);
    }
    return { pairs, fallback: true };
  }
  const memo = new Map<number, number>();
  const choice = new Map<number, number>();
  const low = (mask: number) => 31 - Math.clz32(mask & -mask);
  const f = (mask: number): number => {
    if (mask === 0) return 0;
    const cached = memo.get(mask);
    if (cached !== undefined) return cached;
    const i = low(mask);
    const rest = mask & (mask - 1);
    let best = f(rest) + B(i), bc = -1;
    let r = rest;
    while (r) {
      const j = low(r);
      r &= r - 1;
      const v = f(rest & ~(1 << j)) + D(i, j);
      if (v < best) { best = v; bc = j; }
    }
    memo.set(mask, best);
    choice.set(mask, bc);
    return best;
  };
  const full = k === 31 ? -1 : (1 << k) - 1;
  f(full);
  const pairs: Pair[] = [];
  let mask = full;
  while (mask) {
    const i = low(mask);
    const c = choice.get(mask)!;
    mask &= mask - 1;
    if (c < 0) pairs.push([defects[i], -1]);
    else { pairs.push([defects[i], defects[c]]); mask &= ~(1 << c); }
  }
  return { pairs, fallback: false };
}

function pathQubits(g: Graph, src: number, dst: number, flip: Uint8Array) {
  let v = dst;
  while (v !== src) { flip[g.prevQ[src][v]] ^= 1; v = g.prevNode[src][v]; }
}

export type SideResult = {
  errType: Kind;
  defects: number[]; // indices into layout.checks
  pairs: { a: number; b: number }[]; // check indices; b = -1 for boundary
  correction: Uint8Array;
  residual: Uint8Array;
  fail: boolean;
  fallback: boolean;
};

export function syndromeOf(L: Layout, errType: Kind, err: ArrayLike<number>): number[] {
  const ids = errType === "X" ? L.zIdx : L.xIdx;
  const out: number[] = [];
  for (const cid of ids) {
    let s = 0;
    for (const q of L.checks[cid].qubits) s ^= err[q] & 1;
    if (s) out.push(cid);
  }
  return out;
}

export function decodeSide(L: Layout, errType: Kind, err: ArrayLike<number>): SideResult {
  const g = graphFor(L, errType);
  const defects = syndromeOf(L, errType, err);
  const nodeOf = new Map<number, number>();
  g.checkIds.forEach((cid, node) => nodeOf.set(cid, node));
  const dn = defects.map((cid) => nodeOf.get(cid)!);
  const { pairs, fallback } = matchDefects(g, dn);
  const correction = new Uint8Array(L.n);
  for (const [a, b] of pairs) pathQubits(g, a, b < 0 ? g.m : b, correction);
  const residual = new Uint8Array(L.n);
  for (let q = 0; q < L.n; q++) residual[q] = (err[q] & 1) ^ correction[q];
  const logical = errType === "X" ? L.logicalZ : L.logicalX;
  let par = 0;
  for (const q of logical) par ^= residual[q];
  return {
    errType, defects, correction, residual, fail: par === 1, fallback,
    pairs: pairs.map(([a, b]) => ({ a: g.checkIds[a], b: b < 0 ? -1 : g.checkIds[b] })),
  };
}

export const weightOf = (v: ArrayLike<number>) => { let w = 0; for (let i = 0; i < v.length; i++) w += v[i] & 1; return w; };

// ---------------------------------------------------------------- noise and Monte Carlo

export type Model = "bitflip" | "depol";

export function sampleShot(n: number, p: number, model: Model, rng: () => number): { ex: Uint8Array; ez: Uint8Array } {
  const ex = new Uint8Array(n), ez = new Uint8Array(n);
  for (let q = 0; q < n; q++) {
    if (model === "bitflip") { if (rng() < p) ex[q] = 1; }
    else if (rng() < p) {
      const k = Math.floor(rng() * 3);
      if (k === 0 || k === 1) ex[q] = 1; // X or Y
      if (k === 1 || k === 2) ez[q] = 1; // Y or Z
    }
  }
  return { ex, ez };
}

export type McResult = { d: number; p: number; shots: number; fails: number; rate: number; se: number; fallbacks: number; avgDefects: number };

export function monteCarlo(d: number, p: number, shots: number, seed: number, model: Model): McResult {
  const L = layout(d);
  const rng = mulberry32(seed);
  let fails = 0, fallbacks = 0, defectSum = 0;
  for (let s = 0; s < shots; s++) {
    const { ex, ez } = sampleShot(L.n, p, model, rng);
    const a = decodeSide(L, "X", ex);
    let bad = a.fail;
    defectSum += a.defects.length;
    if (a.fallback) fallbacks++;
    if (model === "depol") {
      const b = decodeSide(L, "Z", ez);
      bad = bad || b.fail;
      defectSum += b.defects.length;
      if (b.fallback) fallbacks++;
    }
    if (bad) fails++;
  }
  const rate = fails / shots;
  return { d, p, shots, fails, rate, se: Math.sqrt(Math.max(rate * (1 - rate), 0) / shots), fallbacks, avgDefects: defectSum / shots };
}

// ---------------------------------------------------------------- exact enumeration

// For bit-flip noise, count the error patterns of each weight w that the decoder fails on.
// Enumerates all C(n, w) patterns for w up to wmax. Counts depend on the decoder's fixed tie-breaking.
export function weightCounts(d: number, wmax: number): { total: number[]; failing: number[] } {
  const L = layout(d);
  const n = L.n;
  const total: number[] = [], failing: number[] = [];
  for (let w = 0; w <= Math.min(wmax, n); w++) {
    let t = 0, f = 0;
    const err = new Uint8Array(n);
    const rec = (start: number, left: number) => {
      if (left === 0) { t++; if (decodeSide(L, "X", err).fail) f++; return; }
      for (let q = start; q <= n - left; q++) { err[q] = 1; rec(q + 1, left - 1); err[q] = 0; }
    };
    rec(0, w);
    total.push(t); failing.push(f);
  }
  return { total, failing };
}

// Enumerated with weightCounts (see the tests): the smallest error weight the decoder can fail on, how many patterns of
// that weight there are, and how many of them fail. Stored so the browser does not repeat a 200,000-pattern enumeration.
export const LEADING_COUNTS: Record<number, { w: number; failing: number; total: number }> = {
  3: { w: 2, failing: 18, total: 36 },
  5: { w: 3, failing: 292, total: 2300 },
  7: { w: 4, failing: 4606, total: 211876 },
};

// Exact logical failure probability for bit-flip noise from full weight counts (needs wmax = n; practical for d = 3).
export function exactFailure(counts: { total: number[]; failing: number[] }, n: number, p: number): number {
  let s = 0;
  for (let w = 0; w < counts.failing.length; w++) s += counts.failing[w] * Math.pow(p, w) * Math.pow(1 - p, n - w);
  return s;
}

// The p at which a code that fails with probability f(p) stops beating a single unprotected qubit (f(p) = p), by bisection.
export function pseudoThreshold(f: (p: number) => number, lo = 0.01, hi = 0.2): number {
  let a = lo, b = hi;
  for (let k = 0; k < 60; k++) { const m = (a + b) / 2; if (f(m) - m < 0) a = m; else b = m; }
  return (a + b) / 2;
}

// Leading-order estimate: the first failing weight w0 and its count, as F * p^w0 * (1-p)^(n-w0).
export function leadingEstimate(w0: number, count: number, n: number, p: number): number {
  return count * Math.pow(p, w0) * Math.pow(1 - p, n - w0);
}

// ---------------------------------------------------------------- resources (rule of thumb, not simulated)

// p_L ~ A (p / p_th)^((d+1)/2). A and p_th are literature-style round numbers, labelled as a rule of thumb on the page.
export function ruleOfThumb(p: number, d: number, pth = 0.01, A = 0.1): number {
  return A * Math.pow(p / pth, (d + 1) / 2);
}
export function distanceFor(target: number, p: number, pth = 0.01, A = 0.1, dMax = 99): number | null {
  if (p >= pth) return null;
  for (let d = 3; d <= dMax; d += 2) if (ruleOfThumb(p, d, pth, A) <= target) return d;
  return null;
}
