import { PRESETS, RING5_UNWEIGHTED, bruteForce, gapScan, anneal, timeToTarget, simulatedAnnealing, gapStats } from "../lib/quantum/annealing";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const ALL = [...PRESETS.map((p) => ({ id: p.id, p: p.problem })), { id: "ring5u", p: RING5_UNWEIGHTED }];
const steps = (T: number) => Math.min(3000, Math.max(300, Math.round(25 * T)));

type Prob = { id: string; name: string; n: number; grounds: number; cgap: number; mingap: number; at: number; t90: number | null; inv: number };
let probCache: Prob[] | null = null;
export function ProblemTable() {
  if (!probCache) probCache = ALL.map(({ id, p }) => {
    const b = bruteForce(p), g = gapScan(p, 40);
    return { id, name: p.name, n: p.n, grounds: b.ground.length, cgap: b.gap, mingap: g.minGap, at: g.at, t90: timeToTarget(p, 0.9), inv: 1 / (g.minGap * g.minGap) };
  });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Five small problems: classical structure, minimum gap on the linear sweep, and the anneal time needed for 90 percent success</caption>
      <thead><tr><th className={th}>Problem</th><th className={th}>Spins</th><th className={th}>Lowest-energy states</th><th className={th}>Minimum gap</th><th className={th}>Position of minimum</th><th className={th}>Time to 90%</th><th className={th}>1 / gap²</th></tr></thead>
      <tbody>{probCache.map((r) => <tr key={r.id}><td className={td}>{r.name}</td><td className={td}>{r.n}</td><td className={td}>{r.grounds}</td><td className={td}>{r.mingap < 1e-3 ? "about 0" : r.mingap.toFixed(4)}</td><td className={td}>{r.mingap < 1e-3 ? "not meaningful" : r.at.toFixed(3)}</td><td className={td}>{r.t90 === null ? "not reached" : r.t90.toFixed(1)}</td><td className={td}>{r.mingap < 1e-3 ? "not meaningful" : r.inv.toFixed(1)}</td></tr>)}</tbody></table></div>
  );
}

let sucCache: { id: string; name: string; v: number[] }[] | null = null;
const TS = [2, 5, 10, 20, 40, 80, 160];
export function SuccessTable() {
  if (!sucCache) sucCache = ALL.map(({ id, p }) => ({ id, name: p.name, v: TS.map((T) => anneal(p, T, steps(T)).success) }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Success probability against total anneal time T (exact state-vector evolution, linear schedule)</caption>
      <thead><tr><th className={th}>Problem</th>{TS.map((T) => <th key={T} className={th}>T = {T}</th>)}</tr></thead>
      <tbody>{sucCache.map((r) => <tr key={r.id}><td className={td}>{r.name}</td>{r.v.map((x, i) => <td key={i} className={td}>{(100 * x).toFixed(1)}%</td>)}</tr>)}</tbody></table></div>
  );
}

let saCache: { id: string; name: string; v: number[] }[] | null = null;
const SW = [1, 5, 20, 100, 500];
export function SATable() {
  if (!saCache) saCache = ALL.map(({ id, p }) => ({ id, name: p.name, v: SW.map((s) => simulatedAnnealing(p, s, 400, 5)) }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Simulated annealing on the same problems: fraction of 400 runs ending in a lowest-energy state, against sweeps per run</caption>
      <thead><tr><th className={th}>Problem</th>{SW.map((s) => <th key={s} className={th}>{s} sweeps</th>)}</tr></thead>
      <tbody>{saCache.map((r) => <tr key={r.id}><td className={td}>{r.name}</td>{r.v.map((x, i) => <td key={i} className={td}>{(100 * x).toFixed(1)}%</td>)}</tr>)}</tbody></table></div>
  );
}

let scCache: { n: number; min: number; med: number; max: number; t: number | null; fail: number; count: number }[] | null = null;
export function ScalingTable() {
  if (!scCache) scCache = [3, 4, 5].map((n) => {
    const s = gapStats(n, 12, 100, true), g = s.gaps.slice().sort((a, b) => a - b), tt = (s.times.filter((x) => x !== null) as number[]).sort((a, b) => a - b);
    return { n, min: g[0], med: g[Math.floor(g.length / 2)], max: g[g.length - 1], t: tt.length ? tt[Math.floor(tt.length / 2)] : null, fail: s.times.length - tt.length, count: s.gaps.length };
  });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Twelve random spin glasses with local fields at each size (fixed seeds).</caption>
      <thead><tr><th className={th}>Spins</th><th className={th}>Smallest gap</th><th className={th}>Median gap</th><th className={th}>Largest gap</th><th className={th}>Median time to 90%</th><th className={th}>Not reaching 90% by T = 256</th></tr></thead>
      <tbody>{scCache.map((r) => <tr key={r.n}><td className={td}>{r.n}</td><td className={td}>{r.min.toFixed(3)}</td><td className={td}>{r.med.toFixed(3)}</td><td className={td}>{r.max.toFixed(3)}</td><td className={td}>{r.t === null ? "not computed" : r.t.toFixed(1)}</td><td className={td}>{r.fail < 0 ? "not computed" : `${r.fail} of ${r.count}`}</td></tr>)}</tbody></table></div>
  );
}
