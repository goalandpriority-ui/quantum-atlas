import { moscaMargin, exposedFraction, probLate, planYears, latestStart, DEFAULT_PHASES, assessAssets, fmtYears } from "../lib/quantum/migration";
import type { Tri } from "../lib/quantum/migration";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const f = (x: number, d = 1) => x.toFixed(d);

const XS = [2, 5, 10, 20, 30], ZS = [8, 12, 15, 20, 30];
export function MoscaTable() {
  const y = 6;
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Margin z − (x + y) in years for a migration of y = 6 years. A negative number means the inequality holds. The exposed share in brackets is the part of the data created during the migration that is still sensitive when the machine arrives, for even creation.</caption>
      <thead><tr><th className={th}>Shelf life x</th>{ZS.map((z) => <th key={z} className={th}>z = {z}</th>)}</tr></thead>
      <tbody>{XS.map((x) => <tr key={x}><td className={td}>{x} years</td>{ZS.map((z) => <td key={z} className={td}>{moscaMargin(x, y, z)} ({f(100 * exposedFraction(x, y, z), 0)}%)</td>)}</tr>)}</tbody></table></div>
  );
}

const TRI: Tri = { lo: 8, mode: 15, hi: 35 };
export function ArrivalTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Chance of being late when the arrival time follows a triangular distribution with lowest 8, most likely 15 and highest 35 years, for a few shelf lives and migration times, by how long the start is delayed. The distribution is an assumption chosen to illustrate the calculation. The values were checked by simulating two million draws.</caption>
      <thead><tr><th className={th}>x</th><th className={th}>y</th><th className={th}>Start now</th><th className={th}>Delay 2</th><th className={th}>Delay 5</th><th className={th}>Delay 10</th></tr></thead>
      <tbody>{[[5, 4], [10, 6], [10, 10], [20, 6], [30, 8]].map(([x, y]) => <tr key={x + "-" + y}><td className={td}>{x}</td><td className={td}>{y}</td>{[0, 2, 5, 10].map((d) => <td key={d} className={td}>{f(100 * probLate(TRI, x, y, d), 1)}%</td>)}</tr>)}</tbody></table></div>
  );
}

export function InventoryTable() {
  const rows = assessAssets(15, 1);
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">The ten illustrative asset classes of the lab, with z = 15 years and the listed migration times. Shelf lives and times are my assumptions, not data. Sorted from most to least urgent.</caption>
      <thead><tr><th className={th}>Asset class</th><th className={th}>Kind</th><th className={th}>x</th><th className={th}>y</th><th className={th}>Margin</th><th className={th}>Exposed share</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.name}><td className={td}>{r.name}</td><td className={td}>{r.kind}</td><td className={td}>{r.life}</td><td className={td}>{fmtYears(r.y)}</td><td className={td}>{fmtYears(r.margin)}</td><td className={td}>{f(100 * r.exposed, 0)}%</td></tr>)}</tbody></table></div>
  );
}

export function PlanTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">A four-phase plan of 1, 1.5, 4 and 2 years, 8.5 years in all, with three overrun factors. The latest start is for a shelf life of 10 years and an arrival at 15 or 25 years. Negative means the start date has already passed.</caption>
      <thead><tr><th className={th}>Overrun factor</th><th className={th}>Duration y</th><th className={th}>Latest start, z = 15</th><th className={th}>Latest start, z = 25</th></tr></thead>
      <tbody>{[1, 1.5, 2].map((o) => { const y = planYears(DEFAULT_PHASES, o); return <tr key={o}><td className={td}>{o}x</td><td className={td}>{fmtYears(y)} years</td><td className={td}>{fmtYears(latestStart(10, y, 15))}</td><td className={td}>{fmtYears(latestStart(10, y, 25))}</td></tr>; })}</tbody></table></div>
  );
}
