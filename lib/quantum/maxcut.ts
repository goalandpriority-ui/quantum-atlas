/* Max-Cut lab engine. ES2017, plain numbers. Statevector QAOA for n up to about 10. */

export function mulberry32(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export type Graph = { name: string; n: number; edges: [number, number][] };

export function ring(n: number): Graph { const e: [number, number][] = []; for (let i = 0; i < n; i++) e.push([i, (i + 1) % n]); return { name: "Ring of " + n, n, edges: e }; }
export function complete(n: number): Graph { const e: [number, number][] = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) e.push([i, j]); return { name: "Complete graph on " + n, n, edges: e }; }
export function cube(): Graph { const e: [number, number][] = []; for (let i = 0; i < 8; i++) for (let b = 0; b < 3; b++) { const j = i ^ (1 << b); if (i < j) e.push([i, j]); } return { name: "Cube", n: 8, edges: e }; }
export function petersen(): Graph { const e: [number, number][] = []; for (let i = 0; i < 5; i++) { e.push([i, (i + 1) % 5]); e.push([i, i + 5]); e.push([5 + i, 5 + ((i + 2) % 5)]); } return { name: "Petersen graph", n: 10, edges: e.map(([a, b]) => (a < b ? [a, b] : [b, a]) as [number, number]) }; }
export function randomGraph(n: number, p: number, seed: number): Graph { const r = mulberry32(seed), e: [number, number][] = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) e.push([i, j]); return { name: "Random graph, " + n + " nodes", n, edges: e }; }
export function twoTriangles(): Graph { return { name: "Two triangles joined by an edge", n: 6, edges: [[0, 1], [1, 2], [0, 2], [3, 4], [4, 5], [3, 5], [2, 3]] }; }

export function cutValue(g: Graph, mask: number): number { let c = 0; for (const [i, j] of g.edges) if (((mask >> i) ^ (mask >> j)) & 1) c++; return c; }
export function cutTable(g: Graph): number[] { const t: number[] = []; for (let k = 0; k < (1 << g.n); k++) t.push(cutValue(g, k)); return t; }

export type Exact = { best: number; count: number; example: number; table: number[] };
export function exactMaxCut(g: Graph): Exact {
  const t = cutTable(g); let best = -1, count = 0, ex = 0;
  for (let k = 0; k < t.length; k++) { if (t[k] > best) { best = t[k]; count = 1; ex = k; } else if (t[k] === best) count++; }
  return { best, count, example: ex, table: t };
}
export const degree = (g: Graph): number[] => { const d = new Array(g.n).fill(0); for (const [i, j] of g.edges) { d[i]++; d[j]++; } return d; };
export const isBipartite = (g: Graph): boolean => exactMaxCut(g).best === g.edges.length;

/** Greedy: take the nodes in the given order and put each on the side that cuts more of its edges to nodes already placed. */
export function greedyCut(g: Graph, order: number[]): number {
  const side: number[] = new Array(g.n).fill(-1);
  const adj: number[][] = []; for (let i = 0; i < g.n; i++) adj.push([]);
  for (const [i, j] of g.edges) { adj[i].push(j); adj[j].push(i); }
  for (const v of order) { let a = 0, b = 0; for (const u of adj[v]) { if (side[u] === 0) a++; else if (side[u] === 1) b++; } side[v] = a >= b ? 1 : 0; }
  let c = 0; for (const [i, j] of g.edges) if (side[i] !== side[j]) c++;
  return c;
}
/** Local search from a random cut: move any node whose move cuts more edges. Returns the cut reached. */
export function localSearch(g: Graph, seed: number): number {
  const r = mulberry32(seed), side: number[] = []; for (let i = 0; i < g.n; i++) side.push(r() < 0.5 ? 0 : 1);
  const adj: number[][] = []; for (let i = 0; i < g.n; i++) adj.push([]);
  for (const [i, j] of g.edges) { adj[i].push(j); adj[j].push(i); }
  let moved = true;
  while (moved) { moved = false; for (let v = 0; v < g.n; v++) { let same = 0, diff = 0; for (const u of adj[v]) { if (side[u] === side[v]) same++; else diff++; } if (same > diff) { side[v] = 1 - side[v]; moved = true; } } }
  let c = 0; for (const [i, j] of g.edges) if (side[i] !== side[j]) c++;
  return c;
}
export function heuristicAverages(g: Graph, runs: number) {
  const r = mulberry32(5); let gs = 0, ls = 0, gmin = Infinity, lmin = Infinity;
  for (let k = 0; k < runs; k++) {
    const order: number[] = []; for (let i = 0; i < g.n; i++) order.push(i);
    for (let i = g.n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = order[i]; order[i] = order[j]; order[j] = t; }
    const a = greedyCut(g, order), b = localSearch(g, 100 + k);
    gs += a; ls += b; gmin = Math.min(gmin, a); lmin = Math.min(lmin, b);
  }
  return { greedy: gs / runs, local: ls / runs, greedyMin: gmin, localMin: lmin };
}

/* ---------- QAOA, depth one, exact statevector ---------- */
export type QaoaResult = { expected: number; probOpt: number; probs: Float64Array };
export function qaoaState(g: Graph, gammas: number[], betas: number[], table: number[]): { re: Float64Array; im: Float64Array } {
  const N = 1 << g.n, re = new Float64Array(N), im = new Float64Array(N), amp = 1 / Math.sqrt(N);
  for (let k = 0; k < N; k++) re[k] = amp;
  for (let layer = 0; layer < gammas.length; layer++) {
    const gm = gammas[layer], bt = betas[layer];
    for (let k = 0; k < N; k++) { const ph = -gm * table[k], c = Math.cos(ph), s = Math.sin(ph), a = re[k], b = im[k]; re[k] = a * c - b * s; im[k] = a * s + b * c; }
    const c = Math.cos(bt), s = Math.sin(bt);
    for (let q = 0; q < g.n; q++) {
      const bit = 1 << q;
      for (let k = 0; k < N; k++) {
        if (k & bit) continue;
        const k2 = k | bit, ar = re[k], ai = im[k], br = re[k2], bi = im[k2];
        re[k] = c * ar + s * bi; im[k] = c * ai - s * br;
        re[k2] = c * br + s * ai; im[k2] = c * bi - s * ar;
      }
    }
  }
  return { re, im };
}
export function qaoaEval(g: Graph, gammas: number[], betas: number[], table: number[], best: number): QaoaResult {
  const st = qaoaState(g, gammas, betas, table), N = 1 << g.n, probs = new Float64Array(N);
  let e = 0, po = 0;
  for (let k = 0; k < N; k++) { const p = st.re[k] * st.re[k] + st.im[k] * st.im[k]; probs[k] = p; e += p * table[k]; if (table[k] === best) po += p; }
  return { expected: e, probOpt: po, probs };
}
/** Best depth-one angles on a grid: gamma in (0, pi), beta in (0, pi/2). */
export function qaoaGrid(g: Graph, steps: number) {
  const ex = exactMaxCut(g); let bg = 0, bb = 0, be = -1;
  for (let a = 1; a <= steps; a++) for (let b = 1; b <= steps; b++) {
    const gm = Math.PI * a / (steps + 1), bt = (Math.PI / 2) * b / (steps + 1);
    const r = qaoaEval(g, [gm], [bt], ex.table, ex.best);
    if (r.expected > be) { be = r.expected; bg = gm; bb = bt; }
  }
  return { gamma: bg, beta: bb, expected: be, best: ex.best, ratio: be / ex.best, ex };
}
/** Distribution of cut values: probability of each value 0..m. */
export function valueDistribution(table: number[], probs: ArrayLike<number> | null, m: number): number[] {
  const d = new Array(m + 1).fill(0);
  for (let k = 0; k < table.length; k++) d[table[k]] += probs ? probs[k] : 1 / table.length;
  return d;
}
/** Expected maximum cut among k independent samples from a distribution over values 0..m. */
export function expectedBestOfK(dist: number[], k: number): number {
  let cum = 0, prev = 0, e = 0;
  for (let v = 0; v < dist.length; v++) { cum += dist[v]; const cur = Math.pow(Math.min(1, cum), k); e += v * (cur - prev); prev = cur; }
  return e;
}

export const PRESET_GRAPHS = (): Graph[] => [ring(5), ring(6), twoTriangles(), complete(5), cube(), petersen(), randomGraph(8, 0.5, 3)];
export type Summary = { g: Graph; m: number; best: number; count: number; bip: boolean; heur: ReturnType<typeof heuristicAverages>; q: { gamma: number; beta: number; expected: number; ratio: number; probOpt: number; dq: number[]; du: number[] } };
const cache: { [k: string]: Summary } = {};
export function summarize(g: Graph): Summary {
  const key = g.name + "|" + g.edges.length; if (cache[key]) return cache[key];
  const qg = qaoaGrid(g, 24), ex = qg.ex, r = qaoaEval(g, [qg.gamma], [qg.beta], ex.table, ex.best), m = g.edges.length;
  const s: Summary = { g, m, best: ex.best, count: ex.count, bip: ex.best === m, heur: heuristicAverages(g, 400), q: { gamma: qg.gamma, beta: qg.beta, expected: qg.expected, ratio: qg.ratio, probOpt: r.probOpt, dq: valueDistribution(ex.table, r.probs, m), du: valueDistribution(ex.table, null, m) } };
  cache[key] = s; return s;
}
