"use client";

import { useMemo, useState } from "react";
import { ASSET_NAMES, MU, SIGMA, LOAD, N, equalWeights, variance, expReturn, popcount, bestSubset, subsetQubo, quboGround, minPenaltySubset, gridBest, continuousBest, encodedGround, encodedMinPenalty, qubitCount, pairTerms } from "../lib/quantum/portfolio";

type Tab = "assets" | "choose" | "grid" | "encode";
const TABS: { id: Tab; label: string }[] = [
  { id: "assets", label: "Assets and risk" },
  { id: "choose", label: "Choose K assets" },
  { id: "grid", label: "Weights on a grid" },
  { id: "encode", label: "Encoded on qubits" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const pc = (x: number, d = 1) => (100 * x).toFixed(d) + "%";
const f = (x: number, d = 4) => x.toFixed(d);
function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const names = (mask: number) => ASSET_NAMES.filter((_, i) => (mask >> i) & 1).map((s) => s.replace("Asset ", "")).join(", ");

export default function PortfolioLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "assets");
  const [mask, setMask] = useState(63);
  const [K, setK] = useState(3), [q, setQ] = useState(3), [lam, setLam] = useState(0.02);
  const [T, setT] = useState(6);
  const [lam2, setLam2] = useState(0.02);

  const sel = useMemo(() => { const w = equalWeights(mask || 1), c = mask ? popcount(mask) : 1; let avg = 0; for (let i = 0; i < N; i++) if ((mask >> i) & 1) avg += SIGMA[i]; avg /= c; return { vol: Math.sqrt(variance(w)), ret: expReturn(w), avg, c }; }, [mask]);
  const best = useMemo(() => bestSubset(K, q), [K, q]);
  const need = useMemo(() => minPenaltySubset(K, q), [K, q]);
  const gnd = useMemo(() => { const g = quboGround(subsetQubo(K, q, lam)); return { k: g.k, n: popcount(g.k), e: g.e }; }, [K, q, lam]);
  const grid = useMemo(() => gridBest(T, q), [T, q]);
  const cont = useMemo(() => continuousBest(q), [q]);
  const enc = useMemo(() => encodedGround(6, q, lam2, 2), [q, lam2]);
  const encNeed = useMemo(() => encodedMinPenalty(6, q, 2), [q]);

  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>

      {tab === "assets" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">Six made-up assets, with expected returns and volatilities of my own choosing and a single common factor that makes them move together. They are not real securities and the numbers are not forecasts. Tick any set of them: the lab spreads money equally across the ticked assets and reports the return, the volatility, and how much risk the mixing removes compared with the average volatility of its parts.</p>
          <table className="text-sm"><thead><tr><th className="text-left font-normal text-ink-soft pr-4">Asset</th><th className="text-left font-normal text-ink-soft pr-4">Expected return</th><th className="text-left font-normal text-ink-soft pr-4">Volatility</th><th className="text-left font-normal text-ink-soft pr-4">Factor loading</th><th className="text-left font-normal text-ink-soft">In portfolio</th></tr></thead>
            <tbody>{ASSET_NAMES.map((n, i) => <tr key={n}><td className="pr-4 py-0.5">{n}</td><td className="pr-4 font-mono">{pc(MU[i])}</td><td className="pr-4 font-mono">{pc(SIGMA[i])}</td><td className="pr-4 font-mono">{LOAD[i].toFixed(2)}</td><td><input type="checkbox" checked={((mask >> i) & 1) === 1} onChange={() => setMask(mask ^ (1 << i))} aria-label={n} /></td></tr>)}</tbody></table>
          <table className="text-sm"><tbody>
            <Row k="Assets held, equal weights" v={String(mask ? sel.c : 0)} note={mask ? names(mask) : "none ticked"} />
            <Row k="Expected return" v={mask ? pc(sel.ret, 2) : "-"} />
            <Row k="Volatility of the mix" v={mask ? pc(sel.vol, 2) : "-"} />
            <Row k="Average volatility of the parts" v={mask ? pc(sel.avg, 2) : "-"} note="what the mix would have if the assets moved in lockstep" />
            <Row k="Risk removed by mixing" v={mask ? pc(sel.avg - sel.vol, 2) : "-"} note="small when the common factor is strong" />
          </tbody></table>
        </div>
      )}

      {tab === "choose" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">Choose exactly K of the six assets and hold them in equal weights, to minimise risk aversion q times the variance minus the expected return. With six assets there are only 63 non-empty subsets, so the lab finds the exact best by trying them all. It then writes the same problem as a QUBO with a penalty for holding the wrong number of assets, finds the lowest-energy bit string, and shows when the penalty is large enough for that string to be legal.</p>
          <div className="flex flex-wrap gap-4 items-end text-xs">
            {slider(`Assets to hold, K = ${K}`, K, 1, 6, 1, setK)}
            {slider(`Risk aversion q = ${q}`, q, 0.5, 10, 0.5, setQ)}
            {slider(`Penalty weight = ${lam.toFixed(3)}`, lam, 0, 0.1, 0.002, setLam)}
          </div>
          <table className="text-sm"><tbody>
            <Row k="Exact best subset" v={names(best.mask)} note={`${best.feasible} subsets of size ${K} tried`} />
            <Row k="Return and volatility" v={`${pc(best.ret, 2)} and ${pc(best.vol, 2)}`} />
            <Row k="Cost, q times variance minus return" v={f(best.cost)} />
            <Row k="Smallest penalty that works" v={f(need, 4)} note="found by checking every bit string" />
            <Row k="Lowest-energy bit string at this penalty" v={names(gnd.k) || "none"} note={`${gnd.n} assets held, ${gnd.n === K ? "legal" : "illegal, penalty too small"}`} />
          </tbody></table>
        </div>
      )}

      {tab === "grid" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">Instead of equal weights, let each asset take any whole number of units of 1/T, with all units spent and none borrowed. The lab tries every such allocation and keeps the best. A finer grid can represent more allocations, so the best grid cost tends toward the best possible long-only portfolio, which the lab finds separately by a convex optimiser. Grids of different T are not nested, though, so the cost does not fall at every step. The cost of the exact search grows quickly, and that is the point of the last tab.</p>
          <div className="flex flex-wrap gap-4 items-end text-xs">
            {slider(`Units T = ${T}`, T, 2, 12, 1, setT)}
            {slider(`Risk aversion q = ${q}`, q, 0.5, 10, 0.5, setQ)}
          </div>
          <table className="text-sm"><tbody>
            <Row k="Allocations tried" v={grid.count.toLocaleString("en-US")} note="every way to split T units among six assets" />
            <Row k="Best grid weights" v={grid.weights.map((w) => pc(w, 0)).join(" ")} note="in the order A to F" />
            <Row k="Best grid cost" v={f(grid.cost)} />
            <Row k="Best possible long-only weights" v={cont.weights.map((w) => pc(w, 0)).join(" ")} />
            <Row k="Best possible cost" v={f(cont.cost)} />
            <Row k="Gap from the grid" v={f(grid.cost - cont.cost, 5)} note="never negative, and not always smaller for a larger T" />
          </tbody></table>
        </div>
      )}

      {tab === "encode" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">Now put the grid problem on qubits. Each asset gets two bits, which count its units from 0 to 3, and the six units of 1/6 must all be spent. The budget rule is a penalty, as in the Ising and QUBO Lab. The lab tries all 4,096 bit strings. Below a certain penalty the best string spends too many or too few units, and the answer is not a portfolio at all.</p>
          <div className="flex flex-wrap gap-4 items-end text-xs">
            {slider(`Risk aversion q = ${q}`, q, 0.5, 10, 0.5, setQ)}
            {slider(`Budget penalty = ${lam2.toFixed(4)}`, lam2, 0, 0.03, 0.0005, setLam2)}
          </div>
          <table className="text-sm"><tbody>
            <Row k="Qubits and pair terms" v={`${qubitCount(N, 2)} and ${pairTerms(N, 2)}`} note="two bits per asset" />
            <Row k="Units per asset in the lowest-energy string" v={enc.units.join(" ")} note={`${enc.total} of 6 units spent`} />
            <Row k="Budget respected?" v={enc.legal ? "yes" : "no"} note={enc.legal ? "the string is a real portfolio" : "the penalty is too small"} />
            <Row k="Smallest penalty that works" v={Number.isFinite(encNeed) ? encNeed.toFixed(4) : "above the search range"} />
          </tbody></table>
        </div>
      )}
    </div>
  );
}
