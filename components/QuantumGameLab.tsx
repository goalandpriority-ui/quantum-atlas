"use client";

import { useMemo, useState } from "react";
import { GAMES, pureNash, mixedNash, STRAT, quantumPay, strategyGrid, bestGain, isEquilibrium, thresholdDD, thresholdGamma } from "../lib/quantum/gametheory";
import type { Strategy } from "../lib/quantum/gametheory";

type Tab = "classical" | "quantum" | "equilibria" | "noise";
const TABS: { id: Tab; label: string }[] = [
  { id: "classical", label: "Classical 2 by 2 games" },
  { id: "quantum", label: "Quantum Prisoner's Dilemma" },
  { id: "equilibria", label: "Entanglement and equilibria" },
  { id: "noise", label: "Noise" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const f = (x: number, d = 3) => (Math.abs(x) < 5e-10 ? (0).toFixed(d) : x.toFixed(d));
function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const PRESETS: { name: string; s: Strategy }[] = [{ name: "Cooperate", s: STRAT.C }, { name: "Defect", s: STRAT.D }, { name: "Q", s: STRAT.Q }];
const GRID = strategyGrid(24);

export default function QuantumGameLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "classical");
  const [gi, setGi] = useState(0);
  const [gamma, setGamma] = useState(Math.PI / 2);
  const [a, setA] = useState<Strategy>(STRAT.Q), [b, setB] = useState<Strategy>(STRAT.Q);
  const [noise, setNoise] = useState(0);
  const game = GAMES[gi], pure = useMemo(() => pureNash(game), [game]), mixed = useMemo(() => mixedNash(game), [game]);
  const pay = useMemo(() => quantumPay(gamma, a, b, noise), [gamma, a, b, noise]);
  const eq = useMemo(() => ({ qq: isEquilibrium(gamma, STRAT.Q, GRID, noise), dd: isEquilibrium(gamma, STRAT.D, GRID, noise), gq: bestGain(gamma, STRAT.Q, STRAT.Q, "A", GRID, noise), gd: bestGain(gamma, STRAT.D, STRAT.D, "A", GRID, noise) }), [gamma, noise]);
  const thr = useMemo(() => ({ dd: thresholdDD(GRID), qq: thresholdGamma(GRID) }), []);
  const stratSliders = (who: string, s: Strategy, set: (s: Strategy) => void) => (
    <div className="space-y-2 text-xs">
      <div className="font-semibold text-ink">{who}</div>
      <div className="flex gap-2">{PRESETS.map((p) => <button key={p.name} className={btn} onClick={() => set(p.s)}>{p.name}</button>)}</div>
      {slider(`theta = ${f(s.theta, 2)}`, s.theta, 0, Math.PI, 0.02, (x) => set({ theta: x, phi: s.phi }))}
      {slider(`phi = ${f(s.phi, 2)}`, s.phi, 0, Math.PI / 2, 0.02, (x) => set({ theta: s.theta, phi: x }))}
    </div>
  );
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>

      {tab === "classical" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">A two-player game with two choices each. The table gives each player's payoff for every pair of choices. A pure equilibrium is a cell where neither player gains by switching alone. Some games also have a mixed equilibrium, where each player randomises so that the other is indifferent. The lab finds both exactly. Pick a game.</p>
          <div className="flex flex-wrap gap-2 text-xs">{GAMES.map((g, i) => <button key={g.name} className={`${btn} ${gi === i ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setGi(i)}>{g.name}</button>)}</div>
          <p className="text-xs text-ink-soft">{game.blurb}</p>
          <table className="text-sm"><thead><tr><th></th>{game.cols.map((c) => <th key={c} className="text-left font-normal text-ink-soft px-3">{c}</th>)}</tr></thead>
            <tbody>{game.rows.map((r, i) => <tr key={r}><td className="text-ink-soft pr-3">{r}</td>{game.cols.map((c, j) => <td key={c} className="px-3 py-1 font-mono">{game.pay[i][j][0]}, {game.pay[i][j][1]}</td>)}</tr>)}</tbody></table>
          <table className="text-sm"><tbody>
            <Row k="Pure equilibria" v={pure.length ? pure.map(([r, c]) => `${game.rows[r]} / ${game.cols[c]}`).join("; ") : "none"} note="row player's choice first" />
            <Row k="Mixed equilibrium" v={mixed ? `row ${f(mixed.p, 2)}, column ${f(mixed.q, 2)}` : "none"} note={mixed ? `chance of the first choice; payoffs ${f(mixed.payA, 2)} and ${f(mixed.payB, 2)}` : "the game has no fully mixed equilibrium"} />
          </tbody></table>
        </div>
      )}

      {tab === "quantum" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">The Eisert, Wilkens and Lewenstein version of the Prisoner's Dilemma. Two qubits start together, an entangling gate of strength gamma acts, each player applies a one-qubit move set by two angles, the entangling gate is undone, and the two qubits are measured. The result 0 means cooperate and 1 means defect, and the payoffs are those of the classical game. At gamma = 0 there is no entanglement and the game is the classical one.</p>
          <div className="flex flex-wrap gap-6 items-start">
            {slider(`Entanglement gamma = ${f(gamma, 2)}`, gamma, 0, Math.PI / 2, 0.02, setGamma)}
            {stratSliders("Alice", a, setA)}
            {stratSliders("Bob", b, setB)}
          </div>
          <table className="text-sm"><tbody>
            <Row k="Chance of each outcome (CC, CD, DC, DD)" v={pay.probs.map((p) => f(p, 3)).join("  ")} />
            <Row k="Alice's payoff" v={f(pay.a, 3)} />
            <Row k="Bob's payoff" v={f(pay.b, 3)} />
          </tbody></table>
          <p className="text-xs text-ink-soft">Cooperate is theta = 0, phi = 0. Defect is theta = pi, phi = 0. Q is theta = 0, phi = pi/2, a move with no classical counterpart. Try Q against Q at gamma = pi/2 (1.57).</p>
        </div>
      )}

      {tab === "equilibria" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">Is Defect against Defect still an equilibrium once the game is entangled, and does Q against Q become one? For each gamma the lab tries every move on a grid of 25 by 25 angles, plus the three named moves, as a deviation for one player while the other holds still, and reports the best gain. Zero means no gain, so the pair is an equilibrium on that grid.</p>
          <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Entanglement gamma = ${f(gamma, 2)}`, gamma, 0, Math.PI / 2, 0.01, setGamma)}</div>
          <table className="text-sm"><tbody>
            <Row k="Defect against Defect, best deviation gain" v={f(eq.gd)} note={eq.dd ? "an equilibrium" : "not an equilibrium"} />
            <Row k="Q against Q, best deviation gain" v={f(eq.gq)} note={eq.qq ? "an equilibrium" : "not an equilibrium"} />
            <Row k="Payoffs at Defect against Defect" v={f(quantumPay(gamma, STRAT.D, STRAT.D).a)} />
            <Row k="Payoffs at Q against Q" v={f(quantumPay(gamma, STRAT.Q, STRAT.Q).a)} />
            <Row k="Defect, Defect stops being an equilibrium at" v={f(thr.dd, 4)} note="found by bisection on the grid" />
            <Row k="Q, Q becomes an equilibrium at" v={f(thr.qq, 4)} note="found by bisection on the grid" />
          </tbody></table>
          <p className="text-xs text-ink-soft">Between the two thresholds neither pair is an equilibrium of this kind. The result depends on the move set the players are allowed. The lab uses the original two-angle family.</p>
        </div>
      )}

      {tab === "noise" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">Real qubits are noisy. The lab uses the simplest model: with probability p the final state is replaced by a completely random one, so every outcome has chance one quarter. Payoffs then become a blend of the noiseless payoff and the average of the four payoffs, 2.25 for Alice. Move p and see what happens to the Q against Q payoff and to whether it stays an equilibrium.</p>
          <div className="flex flex-wrap gap-4 items-end text-xs">
            {slider(`Entanglement gamma = ${f(gamma, 2)}`, gamma, 0, Math.PI / 2, 0.02, setGamma)}
            {slider(`Noise p = ${f(noise, 2)}`, noise, 0, 1, 0.02, setNoise)}
          </div>
          <table className="text-sm"><tbody>
            <Row k="Alice's payoff at Q against Q" v={f(quantumPay(gamma, STRAT.Q, STRAT.Q, noise).a)} note="3 without noise at gamma = pi/2" />
            <Row k="Alice's payoff at Defect against Defect" v={f(quantumPay(gamma, STRAT.D, STRAT.D, noise).a)} />
            <Row k="Q against Q, best deviation gain" v={f(eq.gq)} note={eq.qq ? "still an equilibrium" : "not an equilibrium"} />
          </tbody></table>
          <p className="text-xs text-ink-soft">This noise model scales every payoff difference by 1 minus p, so below p = 1 it never changes which pairs are equilibria, only how far the payoffs fall. At p = 1 every payoff is the same, so every pair is trivially an equilibrium. Other kinds of noise, such as dephasing or energy loss, can behave differently. The lab does not model them.</p>
        </div>
      )}
    </div>
  );
}
