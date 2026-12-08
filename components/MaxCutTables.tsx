import { PRESET_GRAPHS, summarize, expectedBestOfK } from "../lib/quantum/maxcut";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const f = (x: number, d = 2) => x.toFixed(d);
const all = () => PRESET_GRAPHS().map((g) => summarize(g));

export function GraphTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">The seven graphs of the lab, with the best cut found by trying every split. A random split cuts half of the edges on average.</caption>
      <thead><tr><th className={th}>Graph</th><th className={th}>Nodes</th><th className={th}>Edges</th><th className={th}>Best cut</th><th className={th}>Splits reaching it</th><th className={th}>Random split, share of best</th></tr></thead>
      <tbody>{all().map((s) => <tr key={s.g.name}><td className={td}>{s.g.name}</td><td className={td}>{s.g.n}</td><td className={td}>{s.m}</td><td className={td}>{s.best}</td><td className={td}>{s.count}</td><td className={td}>{f(100 * (s.m / 2) / s.best, 1)}%</td></tr>)}</tbody></table></div>
  );
}
export function ClassicalTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Greedy and local search, 400 runs each from random orders and starts. Average cut as a share of the best, and the worst cut seen.</caption>
      <thead><tr><th className={th}>Graph</th><th className={th}>Best</th><th className={th}>Greedy average</th><th className={th}>Greedy worst</th><th className={th}>Local search average</th><th className={th}>Local search worst</th></tr></thead>
      <tbody>{all().map((s) => <tr key={s.g.name}><td className={td}>{s.g.name}</td><td className={td}>{s.best}</td><td className={td}>{f(s.heur.greedy, 2)} ({f(100 * s.heur.greedy / s.best, 1)}%)</td><td className={td}>{s.heur.greedyMin}</td><td className={td}>{f(s.heur.local, 2)} ({f(100 * s.heur.local / s.best, 1)}%)</td><td className={td}>{s.heur.localMin}</td></tr>)}</tbody></table></div>
  );
}
export function QaoaTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">One-layer QAOA on an exact statevector, with the best pair of angles on a grid of 24 by 24. Ratio is the expected cut divided by the best cut. The chance column is the probability that one measurement gives a best cut.</caption>
      <thead><tr><th className={th}>Graph</th><th className={th}>Gamma</th><th className={th}>Beta</th><th className={th}>Expected cut</th><th className={th}>Ratio</th><th className={th}>Chance of a best cut</th></tr></thead>
      <tbody>{all().map((s) => <tr key={s.g.name}><td className={td}>{s.g.name}</td><td className={td}>{f(s.q.gamma, 2)}</td><td className={td}>{f(s.q.beta, 2)}</td><td className={td}>{f(s.q.expected, 3)}</td><td className={td}>{f(s.q.ratio, 3)}</td><td className={td}>{f(100 * s.q.probOpt, 1)}%</td></tr>)}</tbody></table></div>
  );
}
export function SamplesTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Expected best cut among k samples, from uniformly random splits and from the one-layer QAOA state at its best grid angles. Exact calculation from the two distributions.</caption>
      <thead><tr><th className={th}>Graph</th><th className={th}>Best</th><th className={th}>k = 1, random / QAOA</th><th className={th}>k = 3</th><th className={th}>k = 10</th></tr></thead>
      <tbody>{all().map((s) => <tr key={s.g.name}><td className={td}>{s.g.name}</td><td className={td}>{s.best}</td>{[1, 3, 10].map((k) => <td key={k} className={td}>{f(expectedBestOfK(s.q.du, k), 2)} / {f(expectedBestOfK(s.q.dq, k), 2)}</td>)}</tr>)}</tbody></table></div>
  );
}
