"use client";

import { useMemo, useState } from "react";
import { PRESETS, RING5_UNWEIGHTED, bruteForce, gapScan, levels, anneal, simulatedAnnealing, gapStats, bits, type Problem } from "../lib/quantum/annealing";

type Tab = "spectrum" | "anneal" | "sa" | "scaling";
const TABS: { id: Tab; label: string }[] = [
  { id: "spectrum", label: "Spectrum and gap" },
  { id: "anneal", label: "Run the anneal" },
  { id: "sa", label: "Versus simulated annealing" },
  { id: "scaling", label: "Gap scaling" },
];
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
function f2(x: number) { return Math.abs(x) >= 1000 ? x.toFixed(0) : Math.abs(x) < 0.01 && x !== 0 ? x.toExponential(0) : x.toFixed(2); }

function Row({ k, v, note }: { k: string; v: string; note?: string }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const ALL = [...PRESETS.map((p) => ({ id: p.id, problem: p.problem })), { id: "ring5u", problem: RING5_UNWEIGHTED }];
const probSelect = (v: string, set: (x: string) => void) => <label className="flex flex-col gap-1">Problem<select className={sel} value={v} onChange={(e) => set(e.target.value)}>{ALL.map((p) => <option key={p.id} value={p.id}>{p.problem.name}</option>)}</select></label>;
const pick = (id: string): Problem => ALL.find((p) => p.id === id)!.problem;

function Describe({ p }: { p: Problem }) {
  const b = bruteForce(p);
  return (
    <table className="text-sm"><tbody>
      <Row k="Spins" v={String(p.n)} />
      <Row k="Lowest classical energy" v={b.e0.toFixed(3)} note={`${b.ground.length} state${b.ground.length === 1 ? "" : "s"}: ${b.ground.slice(0, 4).map((z) => bits(z, p.n)).join(", ")}${b.ground.length > 4 ? ", ..." : ""}`} />
      <Row k="Classical gap to the next energy" v={b.gap.toFixed(3)} note="gap at the end of the anneal (s = 1)" />
    </tbody></table>
  );
}

function Spectrum() {
  const [id, setId] = useState("glass6");
  const p = pick(id);
  const scan = useMemo(() => gapScan(p, 40), [p]);
  const lv = useMemo(() => { const m = 40, k = Math.min(6, 2 ** p.n / (p.h.every((x) => x === 0) ? 2 : 1)), rows: number[][] = []; for (let i = 0; i <= m; i++) rows.push(levels(p, i / m, k, true)); return { m, k, rows }; }, [p]);
  const W = 560, H = 240, L = 44, R = 12, T = 10, B = 30;
  const all = lv.rows.flat(), lo = Math.min(...all), hi = Math.max(...all);
  const px = (i: number) => L + (i / lv.m) * (W - L - R), py = (y: number) => T + (1 - (y - lo) / (hi - lo)) * (H - T - B);
  const [s, setS] = useState(0.5);
  const near = Math.round(s * lv.m);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The Hamiltonian is H(s) = −(1 − s) ΣX + s H<sub>P</sub>. At s = 0 the ground state is the uniform superposition. At s = 1 the ground state is the answer. The energy levels in between decide how fast the sweep may be: the smallest distance between the lowest two levels is the minimum gap. Levels shown are in the sector that the starting state can reach.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{probSelect(id, setId)}{slider(`schedule position s = ${s.toFixed(2)}`, s, 0, 1, 0.025, setS)}</div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label="Energy levels against schedule position">
        {[0, 0.25, 0.5, 0.75, 1].map((q) => <text key={q} x={px(q * lv.m)} y={H - 14} textAnchor="middle" className="fill-current text-ink-soft" fontSize="11">{q.toFixed(2)}</text>)}
        {[lo, (lo + hi) / 2, hi].map((t, i) => <g key={i}><line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="stroke-current text-line" /><text x={L - 6} y={py(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{f2(t)}</text></g>)}
        {Array.from({ length: lv.k }, (_, j) => <polyline key={j} fill="none" strokeWidth={j < 2 ? 2.2 : 1.2} className={`stroke-current ${j === 0 ? "text-quantum" : j === 1 ? "text-ink" : "text-ink-soft"}`} points={lv.rows.map((r, i) => `${px(i)},${py(r[j])}`).join(" ")} />)}
        <line x1={px(near)} x2={px(near)} y1={T} y2={H - B} strokeDasharray="4 4" className="stroke-current text-ink-soft" />
        <text x={W / 2} y={H - 2} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">schedule position s</text>
      </svg>
      <div className="grid md:grid-cols-2 gap-4">
        <Describe p={p} />
        <table className="text-sm"><tbody>
          <Row k={`Gap at s = ${(near / lv.m).toFixed(2)}`} v={(lv.rows[near][1] - lv.rows[near][0]).toFixed(4)} note="lowest two levels in the reachable sector" />
          <Row k="Minimum gap along the sweep" v={scan.minGap.toFixed(4)} note={`at s = ${scan.at.toFixed(3)}, 40-point scan`} />
          <Row k="Rough time scale 1 / gap²" v={(1 / scan.minGap ** 2).toFixed(1)} note="a guide only, see the tab on running the anneal" />
        </tbody></table>
      </div>
      <p className="text-xs text-ink-soft">When no spin has a local field the problem has a global flip symmetry (every spin reversed gives the same energy). The starting state is even under it, so the dynamics never reaches odd states, and the gap that matters is within the even sector. With local fields the plain gap is used.</p>
    </div>
  );
}

function Anneal() {
  const [id, setId] = useState("graph6");
  const [T, setT] = useState(20);
  const p = pick(id);
  const run = useMemo(() => anneal(p, T, Math.min(3000, Math.max(300, Math.round(25 * T))), 40), [p, T]);
  const curve = useMemo(() => [5, 10, 20, 40, 80, 160].map((t) => ({ t, v: anneal(p, t, Math.min(3000, Math.max(300, Math.round(25 * t)))).success })), [p]);
  const b = bruteForce(p);
  const top = run.prob.map((v, z) => ({ z, v })).sort((a, c) => c.v - a.v).slice(0, 6);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">This evolves the full state vector under H(s) with s = t/T, using second-order split steps (units where the transverse-field strength is 1 and ħ = 1). Success is the probability of finding a lowest-energy configuration when you measure at the end. There is no noise, no heat bath and no control error in this model.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{probSelect(id, setId)}{slider(`total anneal time T = ${T}`, T, 2, 160, 1, setT)}</div>
      <div className="grid md:grid-cols-2 gap-4 items-start">
        <div className="space-y-3">
          <table className="text-sm"><tbody>
            <Row k="Success probability at this T" v={`${(100 * run.success).toFixed(1)}%`} note="mass on the lowest-energy states" />
            <Row k="Ground states of the problem" v={String(b.ground.length)} />
          </tbody></table>
          <table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Outcome</th><th className="py-1 pr-3 font-normal">Energy</th><th className="py-1 pr-3 font-normal">Probability</th></tr></thead>
            <tbody>{top.map((r) => <tr key={r.z} className="border-t border-line"><td className="py-1 pr-3 font-mono">{bits(r.z, p.n)}</td><td className="py-1 pr-3 font-mono">{b.ground.includes(r.z) ? "lowest" : "higher"}</td><td className="py-1 pr-3 font-mono">{(100 * r.v).toFixed(1)}%</td></tr>)}</tbody></table>
        </div>
        <div className="space-y-2">
          <svg viewBox="0 0 280 150" className="w-full border border-line rounded" role="img" aria-label="Ground-state population during the sweep">
            <polyline fill="none" strokeWidth="2" className="stroke-current text-quantum" points={run.trace.map((q) => `${10 + q.s * 260},${140 - q.pop * 125}`).join(" ")} />
            <text x="140" y="148" textAnchor="middle" className="fill-current text-ink-soft" fontSize="9">schedule position s (population on the answer, 0 to 1)</text>
          </svg>
          <p className="text-xs text-ink-soft">Population on the answer states along the sweep. It stays low until the problem term is strong, then rises. A slow sweep keeps the state near the instantaneous ground state, a fast one leaves it behind.</p>
        </div>
      </div>
      <div className="overflow-x-auto"><table className="text-xs w-full"><caption className="text-left text-ink-soft py-1">Success against total time for this problem</caption><thead><tr className="text-ink-soft text-left">{curve.map((c) => <th key={c.t} className="py-1 pr-3 font-normal">T = {c.t}</th>)}</tr></thead><tbody><tr className="border-t border-line">{curve.map((c) => <td key={c.t} className="py-1 pr-3 font-mono">{(100 * c.v).toFixed(1)}%</td>)}</tr></tbody></table></div>
      <p className="text-xs text-ink-soft">The time to reach 90 percent is typically a few times 1/gap², not 1/gap², and the relation is only a loose guide: the matrix element between the levels and the shape of the schedule also matter. See the tables on the page for the measured numbers.</p>
    </div>
  );
}

function SA() {
  const [id, setId] = useState("graph6");
  const [res, setRes] = useState<{ sw: number; v: number }[] | null>(null);
  const p = pick(id);
  const run = () => setRes([1, 2, 5, 10, 20, 50, 100, 300].map((sw) => ({ sw, v: simulatedAnnealing(p, sw, 400, 5) })));
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Simulated annealing is a classical algorithm: random single-spin flips accepted by the Metropolis rule while the temperature falls. This tab runs it on the same small problem. It is here to show what the comparison would look like, not to claim a winner. Problems with six spins are trivial for any method, and a sweep (one attempted flip per spin) is not the same cost as a unit of quantum anneal time.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{probSelect(id, (x) => { setId(x); setRes(null); })}<button className={btn} onClick={run}>Run 400 runs per setting</button></div>
      {res && <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Sweeps per run</th><th className="py-1 pr-3 font-normal">Success</th></tr></thead><tbody>{res.map((r) => <tr key={r.sw} className="border-t border-line"><td className="py-1 pr-3 font-mono">{r.sw}</td><td className="py-1 pr-3 font-mono">{(100 * r.v).toFixed(1)}%</td></tr>)}</tbody></table></div>}
      <p className="text-xs text-ink-soft">Success is the fraction of runs that ended in a lowest-energy state. The temperature schedule is a simple linear ramp in inverse temperature with fixed endpoints, so it is not tuned per problem, and a tuned schedule would do better.</p>
    </div>
  );
}

function Scaling() {
  const [rows, setRows] = useState<{ n: number; gaps: number[]; t: (number | null)[] }[] | null>(null);
  const run = () => setRows([3, 4, 5].map((n) => { const s = gapStats(n, 12, 100, true); return { n, gaps: s.gaps, t: s.times }; }));
  const med = (a: number[]) => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Draw 12 random spin glasses with local fields at each size, find each one&apos;s minimum gap, and find the anneal time needed for 90 percent success. Sizes of three to five spins are far too small to read off a scaling law. The point is the spread between instances: some are easy and a few are hard, and hardness is set by the gap, not by the size alone.</p>
      <button className={btn} onClick={run}>Run (takes a few seconds)</button>
      {rows && <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Spins</th><th className="py-1 pr-3 font-normal">Smallest gap</th><th className="py-1 pr-3 font-normal">Median gap</th><th className="py-1 pr-3 font-normal">Median time to 90%</th><th className="py-1 pr-3 font-normal">Instances not reaching 90% by T = 320</th></tr></thead><tbody>{rows.map((r) => { const tt = r.t.filter((x): x is number => x !== null); return <tr key={r.n} className="border-t border-line"><td className="py-1 pr-3 font-mono">{r.n}</td><td className="py-1 pr-3 font-mono">{Math.min(...r.gaps).toFixed(3)}</td><td className="py-1 pr-3 font-mono">{med(r.gaps).toFixed(3)}</td><td className="py-1 pr-3 font-mono">{tt.length ? med(tt).toFixed(1) : "none"}</td><td className="py-1 pr-3 font-mono">{r.t.length - tt.length} of {r.t.length}</td></tr>; })}</tbody></table></div>}
      <p className="text-xs text-ink-soft">The seeds are fixed, so the numbers repeat. Whether minimum gaps shrink exponentially with size for hard problem families is a research question that this toy cannot settle.</p>
    </div>
  );
}

export default function AnnealingLab({ initial = "spectrum" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "spectrum" && <Spectrum />}
      {tab === "anneal" && <Anneal />}
      {tab === "sa" && <SA />}
      {tab === "scaling" && <Scaling />}
    </div>
  );
}
