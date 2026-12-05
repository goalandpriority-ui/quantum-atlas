import { averages, cfBosonClosed, hom11, splitter, probBoson, ryserOps, binom, allSurvive } from "../lib/quantum/boson";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

export function HomTable() {
  const xs = [1, 0.9, 0.75, 0.5, 0.25, 0];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Two photons on a 50:50 beam splitter: probability of one photon in each output, against photon overlap</caption>
      <thead><tr><th className={th}>Overlap x</th><th className={th}>One in each output</th><th className={th}>Both in output 1</th><th className={th}>Check by permanent (x = 1 only)</th></tr></thead>
      <tbody>{xs.map((x) => { const p = hom11(0.5, x); return <tr key={x}><td className={td}>{x}</td><td className={td}>{(100 * p).toFixed(1)}%</td><td className={td}>{(100 * (1 - p) / 2).toFixed(1)}%</td><td className={td}>{x === 1 ? `${(100 * probBoson(splitter(0.5), [1, 1], 2)).toFixed(1)}%` : ""}</td></tr>; })}</tbody></table></div>
  );
}

let avgCache: { n: number; m: number; patterns: number; cfB: number; closed: number; cfD: number; tv: number; kl: number }[] | null = null;
export function AverageTable() {
  if (!avgCache) avgCache = ([[2, 4], [2, 8], [3, 6], [3, 9], [3, 12], [4, 8], [4, 12]] as [number, number][]).map(([n, m]) => { const a = averages(m, n, 60, 1000 + 10 * m + n); return { n, m, patterns: binom(m + n - 1, n), cfB: a.cfBoson, closed: cfBosonClosed(m, n), cfD: a.cfDist, tv: a.tv, kl: a.kl }; });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Average over 60 Haar-random networks per row: collision-free probability for bosons and for distinguishable particles, and how far apart the two distributions are</caption>
      <thead><tr><th className={th}>Photons</th><th className={th}>Modes</th><th className={th}>Patterns</th><th className={th}>Bosons collision-free</th><th className={th}>Closed form C(m,n) / C(m+n−1,n)</th><th className={th}>Distinguishable collision-free</th><th className={th}>Total variation</th><th className={th}>KL divergence</th></tr></thead>
      <tbody>{avgCache.map((r) => <tr key={`${r.n}-${r.m}`}><td className={td}>{r.n}</td><td className={td}>{r.m}</td><td className={td}>{r.patterns}</td><td className={td}>{(100 * r.cfB).toFixed(1)}%</td><td className={td}>{(100 * r.closed).toFixed(1)}%</td><td className={td}>{(100 * r.cfD).toFixed(1)}%</td><td className={td}>{r.tv.toFixed(3)}</td><td className={td}>{r.kl.toFixed(3)}</td></tr>)}</tbody></table></div>
  );
}

export function CostTable() {
  const ns = [10, 20, 30, 40, 50, 60];
  const fmt = (s: number) => s < 1e-3 ? `${(s * 1e6).toFixed(0)} microseconds` : s < 1 ? `${(s * 1000).toFixed(1)} ms` : s < 3600 ? `${s.toFixed(1)} s` : s < 86400 * 365 ? `${(s / 3600).toFixed(1)} hours` : s / 86400 / 365 < 1000 ? `${(s / 86400 / 365).toFixed(1)} years` : `${(s / 86400 / 365).toExponential(1)} years`;
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Cost of one permanent by Ryser&apos;s formula. Time assumes a made-up machine that does 10⁹ such operations per second, as a way of seeing the growth.</caption>
      <thead><tr><th className={th}>n</th><th className={th}>n · 2ⁿ</th><th className={th}>Time at 10⁹ per second</th><th className={th}>Output patterns for m = n²</th></tr></thead>
      <tbody>{ns.map((n) => <tr key={n}><td className={td}>{n}</td><td className={td}>{ryserOps(n).toExponential(2)}</td><td className={td}>{fmt(ryserOps(n) / 1e9)}</td><td className={td}>{binom(n * n + n - 1, n).toExponential(2)}</td></tr>)}</tbody></table></div>
  );
}

export function LossTable() {
  const es = [0.99, 0.95, 0.9, 0.8, 0.5], ns = [5, 10, 20, 30, 50];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Probability that all n photons arrive, η^n, for survival probability η per photon</caption>
      <thead><tr><th className={th}>η</th>{ns.map((n) => <th key={n} className={th}>n = {n}</th>)}</tr></thead>
      <tbody>{es.map((e) => <tr key={e}><td className={td}>{e}</td>{ns.map((n) => <td key={n} className={td}>{allSurvive(e, n) >= 0.001 ? `${(100 * allSurvive(e, n)).toFixed(1)}%` : allSurvive(e, n).toExponential(1)}</td>)}</tr>)}</tbody></table></div>
  );
}
