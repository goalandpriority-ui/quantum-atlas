import { GAMES, pureNash, mixedNash, STRAT, quantumPay, strategyGrid, bestGain, isEquilibrium, thresholdDD, thresholdGamma } from "../lib/quantum/gametheory";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const f = (x: number, d = 3) => (Math.abs(x) < 5e-10 ? (0).toFixed(d) : x.toFixed(d));
const GRID = strategyGrid(24);

export function ClassicalTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Four classic two-player games with two choices each, with their pure and fully mixed equilibria found exactly. Payoffs are listed as row player, column player.</caption>
      <thead><tr><th className={th}>Game</th><th className={th}>Payoffs, cells in order</th><th className={th}>Pure equilibria</th><th className={th}>Mixed equilibrium</th></tr></thead>
      <tbody>{GAMES.map((g) => { const p = pureNash(g), m = mixedNash(g); return <tr key={g.name}><td className={td}>{g.name}</td><td className={td}>{g.pay.map((r) => r.map((c) => `(${c[0]},${c[1]})`).join(" ")).join("  |  ")}</td><td className={td}>{p.map(([r, c]) => `${g.rows[r]} / ${g.cols[c]}`).join("; ")}</td><td className={td}>{m ? `row ${f(m.p, 2)}, column ${f(m.q, 2)}, payoffs ${f(m.payA, 2)} and ${f(m.payB, 2)}` : "none"}</td></tr>; })}</tbody></table></div>
  );
}
export function PayoffTable() {
  const names = ["C", "D", "Q"] as const, label: { [k: string]: string } = { C: "Cooperate", D: "Defect", Q: "Q" };
  const block = (g: number, title: string) => (
    <div key={title} className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">{title}. Alice's payoff and Bob's payoff for each pair of moves, Alice's move down the side.</caption>
      <thead><tr><th className={th}></th>{names.map((n) => <th key={n} className={th}>Bob: {label[n]}</th>)}</tr></thead>
      <tbody>{names.map((x) => <tr key={x}><td className={td}>Alice: {label[x]}</td>{names.map((y) => { const r = quantumPay(g, STRAT[x], STRAT[y]); return <td key={y} className={td}>{f(r.a, 2)}, {f(r.b, 2)}</td>; })}</tr>)}</tbody></table></div>
  );
  return <div className="space-y-4">{block(0, "No entanglement, gamma = 0, the classical game")}{block(Math.PI / 2, "Maximal entanglement, gamma = pi/2")}</div>;
}
export function EquilibriumTable() {
  const gs = [0, 0.2, 0.4, 0.4636, 0.5, 0.6, 0.6847, 0.7, 0.9, Math.PI / 2];
  const dd = thresholdDD(GRID), qq = thresholdGamma(GRID);
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Best gain from deviating, over a grid of 25 by 25 angles plus the three named moves, when both players hold the pair shown. Zero means an equilibrium. Defect against Defect stops being one at {f(dd, 4)} and Q against Q starts at {f(qq, 4)}, both found by bisection and stable under a finer grid. These are arcsin of the square root of 1/5 and of 2/5. The row at 0.6847 lies just below the upper threshold, so its gain is small but not zero.</caption>
      <thead><tr><th className={th}>Gamma</th><th className={th}>Defect, Defect: payoff</th><th className={th}>best gain</th><th className={th}>Q, Q: payoff</th><th className={th}>best gain</th></tr></thead>
      <tbody>{gs.map((g) => <tr key={g}><td className={td}>{f(g, 4)}</td><td className={td}>{f(quantumPay(g, STRAT.D, STRAT.D).a, 3)}</td><td className={td}>{f(bestGain(g, STRAT.D, STRAT.D, "A", GRID), 3)}{isEquilibrium(g, STRAT.D, GRID) ? " (equilibrium)" : ""}</td><td className={td}>{f(quantumPay(g, STRAT.Q, STRAT.Q).a, 3)}</td><td className={td}>{f(bestGain(g, STRAT.Q, STRAT.Q, "A", GRID), 3)}{isEquilibrium(g, STRAT.Q, GRID) ? " (equilibrium)" : ""}</td></tr>)}</tbody></table></div>
  );
}
export function NoiseTable() {
  const ps = [0, 0.1, 0.3, 0.5, 0.8, 1];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Fully entangled game, gamma = pi/2, with a chance p that the final state is replaced by a random one. The payoff at Q against Q falls in a straight line from 3 to 2.25. The best deviation gain scales by 1 minus p, so Q against Q stays an equilibrium for every p, trivially so at p = 1, where all payoffs are equal.</caption>
      <thead><tr><th className={th}>Noise p</th><th className={th}>Q, Q: payoff</th><th className={th}>Defect, Defect: payoff</th><th className={th}>Q, Q: best gain</th><th className={th}>Equilibrium?</th></tr></thead>
      <tbody>{ps.map((p) => <tr key={p}><td className={td}>{f(p, 2)}</td><td className={td}>{f(quantumPay(Math.PI / 2, STRAT.Q, STRAT.Q, p).a, 3)}</td><td className={td}>{f(quantumPay(Math.PI / 2, STRAT.D, STRAT.D, p).a, 3)}</td><td className={td}>{f(bestGain(Math.PI / 2, STRAT.Q, STRAT.Q, "A", GRID, p), 3)}</td><td className={td}>{isEquilibrium(Math.PI / 2, STRAT.Q, GRID, p) ? "yes" : "no"}</td></tr>)}</tbody></table></div>
  );
}
