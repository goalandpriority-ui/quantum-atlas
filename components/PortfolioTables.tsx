import { ASSET_NAMES, MU, SIGMA, LOAD, N, corr, bestSubset, minPenaltySubset, gridBest, continuousBest, paretoSubsets, encodedGround, encodedMinPenalty, qubitCount, pairTerms, unitsFor, popcount } from "../lib/quantum/portfolio";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const pc = (x: number, d = 1) => (100 * x).toFixed(d) + "%";
const f = (x: number, d = 4) => x.toFixed(d);
const names = (mask: number) => ASSET_NAMES.filter((_, i) => (mask >> i) & 1).map((s) => s.replace("Asset ", "")).join(" ");

export function AssetTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">The six made-up assets. The correlation between two assets is the product of their loadings on one common factor, so every pair is positively correlated. None of this is market data.</caption>
      <thead><tr><th className={th}>Asset</th><th className={th}>Return</th><th className={th}>Volatility</th><th className={th}>Loading</th>{ASSET_NAMES.map((n) => <th key={n} className={th}>Corr. with {n.replace("Asset ", "")}</th>)}</tr></thead>
      <tbody>{ASSET_NAMES.map((n, i) => <tr key={n}><td className={td}>{n}</td><td className={td}>{pc(MU[i])}</td><td className={td}>{pc(SIGMA[i])}</td><td className={td}>{LOAD[i].toFixed(2)}</td>{ASSET_NAMES.map((m, j) => <td key={m} className={td}>{corr(i, j).toFixed(2)}</td>)}</tr>)}</tbody></table></div>
  );
}
export function SubsetTable() {
  const rows = [1, 2, 3, 4, 5, 6].map((K) => ({ K, b: bestSubset(K, 3), mp: minPenaltySubset(K, 3) }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Best equal-weight subset of each size at risk aversion q = 3, found by trying every subset, and the smallest QUBO penalty weight at which the lowest-energy bit string holds exactly K assets.</caption>
      <thead><tr><th className={th}>K</th><th className={th}>Subsets</th><th className={th}>Best subset</th><th className={th}>Return</th><th className={th}>Volatility</th><th className={th}>Cost</th><th className={th}>Smallest penalty</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.K}><td className={td}>{r.K}</td><td className={td}>{r.b.feasible}</td><td className={td}>{names(r.b.mask)}</td><td className={td}>{pc(r.b.ret, 2)}</td><td className={td}>{pc(r.b.vol, 2)}</td><td className={td}>{f(r.b.cost)}</td><td className={td}>{f(r.mp)}</td></tr>)}</tbody></table></div>
  );
}
export function GridTable() {
  const q = 3, c = continuousBest(q), Ts = [2, 3, 4, 6, 8, 10, 12];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Best long-only allocation on a grid of 1/T at q = 3, against the best possible long-only cost of {f(c.cost)} from a convex optimiser. Every allocation was tried.</caption>
      <thead><tr><th className={th}>T</th><th className={th}>Allocations</th><th className={th}>Best grid cost</th><th className={th}>Gap to the best possible</th><th className={th}>Weights, A to F</th></tr></thead>
      <tbody>{Ts.map((T) => { const g = gridBest(T, q); return <tr key={T}><td className={td}>{T}</td><td className={td}>{g.count.toLocaleString("en-US")}</td><td className={td}>{f(g.cost)}</td><td className={td}>{f(g.cost - c.cost, 5)}</td><td className={td}>{g.weights.map((w) => (100 * w).toFixed(0)).join(" ")}</td></tr>; })}
        <tr><td className={td}>limit</td><td className={td}>-</td><td className={td}>{f(c.cost)}</td><td className={td}>0</td><td className={td}>{c.weights.map((w) => (100 * w).toFixed(1)).join(" ")}</td></tr></tbody></table></div>
  );
}
export function SizeTable() {
  const rows = [[6, 2], [6, 4], [20, 2], [20, 4], [50, 3], [100, 4], [500, 4]];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Size of the qubit problem for n assets with b bits each. Each asset can hold between 0 and 2^b − 1 units. The number of bit strings is 2 to the power of the qubit count. These are counts for the simple encoding in the lab and do not include slack bits for other rules.</caption>
      <thead><tr><th className={th}>Assets n</th><th className={th}>Bits b</th><th className={th}>Units per asset</th><th className={th}>Qubits</th><th className={th}>Pair terms</th><th className={th}>Bit strings</th></tr></thead>
      <tbody>{rows.map(([n, b]) => <tr key={n + "_" + b}><td className={td}>{n}</td><td className={td}>{b}</td><td className={td}>0 to {unitsFor(b)}</td><td className={td}>{qubitCount(n, b)}</td><td className={td}>{pairTerms(n, b).toLocaleString("en-US")}</td><td className={td}>{qubitCount(n, b) <= 40 ? Math.pow(2, qubitCount(n, b)).toLocaleString("en-US") : "about 10^" + Math.floor(qubitCount(n, b) * Math.LOG10E * Math.LN2)}</td></tr>)}</tbody></table></div>
  );
}
export function EncodedTable() {
  const rows = [1, 3, 8].map((q) => ({ q, mp: encodedMinPenalty(6, q, 2) }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Six units of 1/6 on twelve qubits. For each risk aversion q, the smallest budget penalty at which the lowest-energy bit string spends exactly six units, and the string found just below and just above it.</caption>
      <thead><tr><th className={th}>q</th><th className={th}>Smallest penalty</th><th className={th}>Units at 80% of it</th><th className={th}>Spent</th><th className={th}>Units at 120% of it</th><th className={th}>Spent</th></tr></thead>
      <tbody>{rows.map((r) => { const a = encodedGround(6, r.q, r.mp * 0.8, 2), b = encodedGround(6, r.q, r.mp * 1.2, 2); return <tr key={r.q}><td className={td}>{r.q}</td><td className={td}>{f(r.mp)}</td><td className={td}>{a.units.join(" ")}</td><td className={td}>{a.total}</td><td className={td}>{b.units.join(" ")}</td><td className={td}>{b.total}</td></tr>; })}</tbody></table></div>
  );
}
export function FrontierTable() {
  const p = paretoSubsets();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Equal-weight subsets that no other equal-weight subset beats on both return and volatility, out of all 63. Sorted by volatility.</caption>
      <thead><tr><th className={th}>Subset</th><th className={th}>Assets</th><th className={th}>Volatility</th><th className={th}>Return</th></tr></thead>
      <tbody>{p.map((s) => <tr key={s.mask}><td className={td}>{names(s.mask)}</td><td className={td}>{popcount(s.mask)}</td><td className={td}>{pc(s.vol, 2)}</td><td className={td}>{pc(s.ret, 2)}</td></tr>)}</tbody></table></div>
  );
}
