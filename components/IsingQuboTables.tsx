import { quboToIsing, quboEnergy, isingEnergy, bitsOf, spinsOf, minDifference, partitionIsing, groundIsing, dynamicRange, selectGround, selectQubo, minPenalty, heuristicTrial } from "../lib/quantum/ising";
import type { Qubo } from "../lib/quantum/ising";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const f = (x: number, d = 2) => (Math.abs(x) < 5e-13 ? (0).toFixed(d) : x.toFixed(d));

const EX: Qubo = { n: 3, Q: [[-2, 3, 0], [0, -3, 1], [0, 0, -1]] };
export function ConvertTable() {
  const m = quboToIsing(EX);
  const rows: number[] = []; for (let k = 0; k < 8; k++) rows.push(k);
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">One three-bit QUBO and its Ising form under x = (1 + s) / 2. Costs: −2, −3, −1 for bits 1, 2, 3, and 3 and 1 for the pairs (1, 2) and (2, 3). The Ising form has fields {f(m.h[0])}, {f(m.h[1])}, {f(m.h[2])}, couplings {f(m.J[0][1])} and {f(m.J[1][2])} and offset {f(m.c)}. Both give the same energy on every assignment.</caption>
      <thead><tr><th className={th}>Bits x</th><th className={th}>Spins s</th><th className={th}>QUBO energy</th><th className={th}>Ising energy</th></tr></thead>
      <tbody>{rows.map((k) => <tr key={k}><td className={td + " font-mono"}>{bitsOf(k, 3).join("")}</td><td className={td + " font-mono"}>{spinsOf(k, 3).map((s) => (s > 0 ? "+" : "-")).join("")}</td><td className={td}>{f(quboEnergy(EX, bitsOf(k, 3)))}</td><td className={td}>{f(isingEnergy(m, spinsOf(k, 3)))}</td></tr>)}</tbody></table></div>
  );
}

const SETS: number[][] = [[4, 5, 6, 7, 8], [3, 1, 1, 2, 2, 1], [7, 9, 13, 21, 34, 55], [12, 15, 31, 40, 52, 66, 71]];
export function PartitionTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Number partitioning as an Ising model. The lowest energy is the square of the smallest difference, found here by trying every split. Assignments that reach it come in mirror pairs.</caption>
      <thead><tr><th className={th}>Numbers</th><th className={th}>Total</th><th className={th}>Smallest difference</th><th className={th}>Lowest energy</th><th className={th}>Assignments at the minimum</th><th className={th}>Coupling range, largest over smallest</th></tr></thead>
      <tbody>{SETS.map((a) => { const md = minDifference(a), g = groundIsing(partitionIsing(a), 1), dr = dynamicRange(partitionIsing(a)); return <tr key={a.join(",")}><td className={td}>{a.join(", ")}</td><td className={td}>{a.reduce((x, y) => x + y, 0)}</td><td className={td}>{md.diff}</td><td className={td}>{g.e}</td><td className={td}>{g.count}</td><td className={td}>{f(dr.ratio, 1)}</td></tr>; })}</tbody></table></div>
  );
}

const VALUES = [5, 3, 8, 6, 2, 7];
export function PenaltyTable() {
  const need = minPenalty(VALUES, 3), lams = [0.5, 2, 4, need - 0.05, need + 0.05, 10, 30];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Choose exactly 3 of six items with values 5, 3, 8, 6, 2, 7 to maximise the total, with penalty weight lambda. The smallest penalty that gives a legal minimum is {f(need)}. The last column is the ratio of the largest to the smallest nonzero coefficient in the Ising form.</caption>
      <thead><tr><th className={th}>Lambda</th><th className={th}>Items chosen at the minimum</th><th className={th}>Legal?</th><th className={th}>Total value of the choice</th><th className={th}>Coefficient range</th></tr></thead>
      <tbody>{lams.map((l) => { const s = selectGround(VALUES, 3, l), dr = dynamicRange(quboToIsing(selectQubo(VALUES, 3, l))); return <tr key={l}><td className={td}>{f(l)}</td><td className={td}>{s.count}</td><td className={td}>{s.count === 3 ? "yes" : "no"}</td><td className={td}>{s.chosen.reduce((t, b, i) => t + b * VALUES[i], 0)}</td><td className={td}>{f(dr.ratio, 1)}</td></tr>; })}</tbody></table></div>
  );
}

let cache: ReturnType<typeof heuristicTrial>[] | null = null;
export function trialRows() { if (!cache) cache = [6, 8, 10, 12, 14, 16].map((n) => heuristicTrial(n, 20, 20, 100)); return cache; }
export function HeuristicTable() {
  const rows = trialRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Random Ising models with Gaussian couplings between all pairs, 20 instances per size and 20 random starts per instance, so 400 runs per entry. The scatter of each rate is about 2 to 3 percentage points, and instances differ in difficulty. An independent Python implementation, with a different random generator, agreed within that scatter for sizes 6 to 12.</caption>
      <thead><tr><th className={th}>Spins</th><th className={th}>Assignments</th><th className={th}>Local minima, average</th><th className={th}>Greedy finds minimum</th><th className={th}>Annealing, 10 sweeps</th><th className={th}>Annealing, 100 sweeps</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.n}><td className={td}>{r.n}</td><td className={td}>{(1 << r.n).toLocaleString("en-US")}</td><td className={td}>{f(r.localMin, 1)}</td><td className={td}>{f(100 * r.greedyRate, 1)}%</td><td className={td}>{f(100 * r.sa10, 1)}%</td><td className={td}>{f(100 * r.sa100, 1)}%</td></tr>)}</tbody></table></div>
  );
}
