import { tPhi, idleFidelity, idleErrorApprox, idleTimeFor, runT1, spread, t2Star } from "../lib/quantum/decoherence";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

export function RelationTable() {
  const R: [number, number][] = [[100, 200], [100, 100], [100, 80], [100, 40], [50, 30]];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">T1, T2 and the implied pure-dephasing time (microseconds)</caption>
      <thead><tr><th className={th}>T1</th><th className={th}>T2</th><th className={th}>T2 / T1</th><th className={th}>Tφ</th><th className={th}>Comment</th></tr></thead>
      <tbody>{R.map(([a, b]) => { const tp = tPhi(a, b); return <tr key={a + "-" + b}><td className={td}>{a}</td><td className={td}>{b}</td><td className={td}>{(b / a).toFixed(2)}</td><td className={td}>{tp === Infinity ? "none" : tp.toFixed(1)}</td><td className={td}>{b === 2 * a ? "limit: no pure dephasing" : b >= a ? "T2 at or above T1" : "T2 below T1"}</td></tr>; })}</tbody></table></div>
  );
}

export function RamseyTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Ramsey 1/e time T2* for T2 = 80 µs and a Gaussian detuning wander σ</caption>
      <thead><tr><th className={th}>σ (rad/µs)</th><th className={th}>T2* (µs)</th><th className={th}>Ratio to T2</th></tr></thead>
      <tbody>{[0, 0.01, 0.02, 0.05, 0.1].map((s) => { const v = t2Star(80, s); return <tr key={s}><td className={td}>{s}</td><td className={td}>{v.toFixed(1)}</td><td className={td}>{(v / 80).toFixed(2)}</td></tr>; })}</tbody></table></div>
  );
}

export function BudgetTable() {
  const R: [number, number, number][] = [[100, 80, 25], [100, 80, 50], [100, 80, 500], [20, 15, 50], [300, 300, 50]];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Idle error of one gate time, from T1 and T2 alone</caption>
      <thead><tr><th className={th}>T1 (µs)</th><th className={th}>T2 (µs)</th><th className={th}>Time (ns)</th><th className={th}>Error, exact</th><th className={th}>Error, approximation</th><th className={th}>Idle time for 10⁻³ (ns)</th></tr></thead>
      <tbody>{R.map(([a, b, g]) => { const t = g / 1000; return <tr key={a + "-" + b + "-" + g}><td className={td}>{a}</td><td className={td}>{b}</td><td className={td}>{g}</td><td className={td}>{(1 - idleFidelity(t, a, b)).toExponential(2)}</td><td className={td}>{idleErrorApprox(t, a, b).toExponential(2)}</td><td className={td}>{(idleTimeFor(0.001, a, b) * 1000).toFixed(0)}</td></tr>; })}</tbody></table></div>
  );
}

let cache: { shots: number; mean: number; sd: number }[] | null = null;
export function FitSpreadTable() {
  if (!cache) cache = [20, 100, 1000, 5000].map((shots) => { const s = spread(Array.from({ length: 200 }, (_, i) => runT1(100, 400, 16, shots, 500 + i * 31).fit)); return { shots, ...s }; });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Fitted T1 over 200 simulated experiments, true T1 = 100 µs, 16 points up to 400 µs</caption>
      <thead><tr><th className={th}>Shots per point</th><th className={th}>Mean of fits (µs)</th><th className={th}>Spread (µs)</th><th className={th}>Spread, percent</th></tr></thead>
      <tbody>{cache.map((r) => <tr key={r.shots}><td className={td}>{r.shots}</td><td className={td}>{r.mean.toFixed(2)}</td><td className={td}>{r.sd.toFixed(2)}</td><td className={td}>{(100 * r.sd / r.mean).toFixed(1)}</td></tr>)}</tbody></table></div>
  );
}
