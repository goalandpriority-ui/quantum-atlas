import { lll, qaryLattice, enumerateSvp, absDet, gaussianHeuristic, rootHermite, scramble, cvpRate, gauss2d, norm, norm2 } from "../lib/quantum/lattice";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const pct = (x: number) => (100 * x).toFixed(x === 1 || x === 0 ? 0 : 1) + "%";

const TWO: number[][][] = [[[3, 1], [-1, 3]], [[1, 0], [100, 1]], [[7, 3], [19, 8]], [[34, 21], [55, 34]], [[10, 1], [99, 11]], [[120, 55], [233, 107]]];
export type TwoRow = { b1: number[]; b2: number[]; det: number; defect: number; steps: number; r1: number[]; r2: number[]; len: number };
let tCache: TwoRow[] | null = null;
export function twoRows(): TwoRow[] {
  if (!tCache) tCache = TWO.map(([b1, b2]) => {
    const g = gauss2d(b1, b2);
    const det = Math.abs(b1[0] * b2[1] - b1[1] * b2[0]);
    return { b1, b2, det, defect: (norm(b1) * norm(b2)) / det, steps: g.steps.length - 1, r1: g.b1, r2: g.b2, len: norm(g.b1) };
  });
  return tCache;
}
export function TwoTable() {
  const rows = twoRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Two-dimensional bases reduced by Lagrange-Gauss reduction. The orthogonality defect is |b1| |b2| divided by the determinant, 1 for perpendicular vectors.</caption>
      <thead><tr><th className={th}>Basis b1, b2</th><th className={th}>Determinant</th><th className={th}>Defect</th><th className={th}>Steps</th><th className={th}>Reduced basis</th><th className={th}>Shortest vector</th></tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}><td className={td}>({r.b1.join(", ")}), ({r.b2.join(", ")})</td><td className={td}>{r.det}</td><td className={td}>{r.defect.toFixed(1)}</td><td className={td}>{r.steps}</td><td className={td}>({r.r1.join(", ")}), ({r.r2.join(", ")})</td><td className={td}>{r.len.toFixed(2)}</td></tr>)}</tbody></table></div>
  );
}

const LN = [4, 6, 8, 10, 12, 14, 16, 18, 20];
export type LllRow = { n: number; b1: number; lllLen: number; svp: number; gh: number; rhf: number; swaps: number; nodes: number };
let lCache: LllRow[] | null = null;
export function lllRows(): LllRow[] {
  if (!lCache) lCache = LN.map((n) => {
    const T = 8; let b1 = 0, ll = 0, sv = 0, gh = 0, rh = 0, sw = 0, nd = 0;
    for (let s = 1; s <= T; s++) {
      const B = qaryLattice(n, 1000003, s); const L = lll(B); const e = enumerateSvp(L.B);
      b1 += norm(B[0]); ll += norm(L.B[0]); sv += e.len; gh += gaussianHeuristic(n, absDet(B)); rh += rootHermite(L.B); sw += L.swaps; nd += e.nodes;
    }
    return { n, b1: b1 / T, lllLen: ll / T, svp: sv / T, gh: gh / T, rhf: rh / T, swaps: sw / T, nodes: nd / T };
  });
  return lCache;
}
export function LllTable() {
  const rows = lllRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">LLL reduction of q-ary lattices with q = 1,000,003 (determinant q), averaged over 8 random lattices per row. The exact shortest vector comes from enumeration. The Gaussian heuristic is a rule of thumb for the shortest length, and the root Hermite factor is (|b1| / det^(1/n))^(1/n).</caption>
      <thead><tr><th className={th}>Dimension</th><th className={th}>Input |b1|</th><th className={th}>After LLL |b1|</th><th className={th}>Exact shortest</th><th className={th}>Gaussian heuristic</th><th className={th}>Root Hermite factor</th><th className={th}>Swaps</th><th className={th}>Enumeration nodes</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.n}><td className={td}>{r.n}</td><td className={td}>{r.b1.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td><td className={td}>{r.lllLen.toFixed(1)}</td><td className={td}>{r.svp.toFixed(1)}</td><td className={td}>{r.gh.toFixed(1)}</td><td className={td}>{r.rhf.toFixed(4)}</td><td className={td}>{r.swaps.toFixed(0)}</td><td className={td}>{r.nodes.toFixed(0)}</td></tr>)}</tbody></table></div>
  );
}

const CS = [0.2, 0.4, 0.6, 0.8, 1.0];
export type CvpRow = { s: number; v: number[] };
let cCache: { n: number; safeGood: number; safeBad: number; rows: CvpRow[] } | null = null;
export function cvpRows() {
  if (!cCache) {
    const n = 6, B = qaryLattice(n, 257, 3), R = lll(B).B, S = scramble(B, 40, 5);
    const safe = (M: number[][]) => { let m = Infinity; const { Bs } = gsoLocal(M); for (const v of Bs) m = Math.min(m, norm(v) / 2); return m; };
    cCache = { n, safeGood: safe(R), safeBad: safe(S), rows: CS.map((s) => ({ s, v: [cvpRate(R, s, 1000, 1, false), cvpRate(R, s, 1000, 1, true), cvpRate(S, s, 1000, 1, false), cvpRate(S, s, 1000, 1, true)] })) };
  }
  return cCache;
}
import { gso as gsoLocal } from "../lib/quantum/lattice";
export function CvpTable() {
  const c = cvpRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Share of noisy targets (a lattice point plus Gaussian noise of standard deviation sigma in each coordinate) decoded exactly by Babai methods, in dimension {c.n} with q = 257, 1,000 targets per cell. The good basis is LLL-reduced and the bad one is the same lattice scrambled by 40 row additions. Half the shortest Gram-Schmidt length is {c.safeGood.toFixed(2)} for the good basis and {c.safeBad.toFixed(2)} for the bad one.</caption>
      <thead><tr><th className={th}>Noise sigma</th><th className={th}>Good basis, rounding</th><th className={th}>Good basis, nearest plane</th><th className={th}>Bad basis, rounding</th><th className={th}>Bad basis, nearest plane</th></tr></thead>
      <tbody>{c.rows.map((r) => <tr key={r.s}><td className={td}>{r.s}</td>{r.v.map((x, i) => <td key={i} className={td}>{pct(x)}</td>)}</tr>)}</tbody></table></div>
  );
}

export function CostTable() {
  const rows = lllRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Nodes visited by exact shortest-vector enumeration after LLL, same lattices as the reduction table. The last column is the factor between this row and the one two dimensions lower. These are toy dimensions, and real lattice problems used in cryptography have hundreds of dimensions.</caption>
      <thead><tr><th className={th}>Dimension</th><th className={th}>Nodes</th><th className={th}>Factor per 2 dimensions</th></tr></thead>
      <tbody>{rows.map((r, i) => <tr key={r.n}><td className={td}>{r.n}</td><td className={td}>{r.nodes.toFixed(0)}</td><td className={td}>{i === 0 ? "" : (r.nodes / rows[i - 1].nodes).toFixed(2)}</td></tr>)}</tbody></table></div>
  );
}
void norm2;
