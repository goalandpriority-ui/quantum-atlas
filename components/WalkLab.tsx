"use client";

import { useMemo, useState } from "react";
import {
  COINS, lineWalk, classicalLine, tailBeyond, cycleWalk, classicalCycle, cycleCurve, cycleTimeAverage,
  ctqwCycle, ctrwCycle, displacementVariance, type CoinId, type StartId,
} from "../lib/quantum/walk";

type Tab = "line" | "compare" | "cycle" | "ctqw";
const TABS: { id: Tab; label: string }[] = [
  { id: "line", label: "Walk on a line" },
  { id: "compare", label: "Quantum against classical" },
  { id: "cycle", label: "Walk on a cycle" },
  { id: "ctqw", label: "Continuous-time walk" },
];

const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";

function Bars({ xs, series, label }: { xs: number[]; series: { name: string; prob: number[]; cls: string }[]; label: string }) {
  const max = Math.max(...series.flatMap((s) => s.prob), 1e-12);
  return (
    <div>
      <div className="flex items-end gap-px h-32 rounded-lg border border-line p-1" role="img" aria-label={label}>
        {xs.map((x, i) => (
          <div key={x} className="flex-1 min-w-px h-full flex items-end gap-px" title={`${x}: ${series.map((s) => `${s.name} ${pct(s.prob[i], 2)}`).join(", ")}`}>
            {series.map((s) => <div key={s.name} className={`flex-1 rounded-sm ${s.cls}`} style={{ height: `${Math.max(s.prob[i] > 1e-9 ? 2 : 0, (s.prob[i] / max) * 100)}%` }} />)}
          </div>
        ))}
      </div>
      <div className="flex justify-between text-[10px] text-ink-soft mt-1 font-mono"><span>{xs[0]}</span><span>{xs[Math.floor(xs.length / 2)]}</span><span>{xs[xs.length - 1]}</span></div>
      {series.length > 1 && <div className="flex gap-4 text-[11px] text-ink-soft mt-1">{series.map((s) => <span key={s.name} className="flex items-center gap-1"><span className={`inline-block w-3 h-2 rounded-sm ${s.cls}`} />{s.name}</span>)}</div>}
    </div>
  );
}

function Controls({ coin, setCoin, start, setStart }: { coin: CoinId; setCoin: (c: CoinId) => void; start: StartId; setStart: (s: StartId) => void }) {
  return (
    <>
      <label className="flex flex-col gap-1">Coin
        <select className={sel} value={coin} onChange={(e) => setCoin(e.target.value as CoinId)}>{COINS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</select>
      </label>
      <label className="flex flex-col gap-1">Starting coin state
        <select className={sel} value={start} onChange={(e) => setStart(e.target.value as StartId)}>
          <option value="symmetric">Balanced: (|L⟩ + i|R⟩)/√2</option>
          <option value="left">|L⟩ (coin says left)</option>
          <option value="right">|R⟩ (coin says right)</option>
        </select>
      </label>
    </>
  );
}

// ------------------------------------------------------------------ line

function Line() {
  const [steps, setSteps] = useState(60);
  const [coin, setCoin] = useState<CoinId>("hadamard");
  const [start, setStart] = useState<StartId>("symmetric");
  const w = useMemo(() => lineWalk(steps, coin, start), [steps, coin, start]);
  const d = Math.max(1, Math.round(2 * Math.sqrt(steps)));
  const classicalTail = useMemo(() => { const c = classicalLine(steps); return tailBeyond(c.xs, c.prob, d); }, [steps, d]);
  const quantumTail = tailBeyond(w.xs, w.prob, d);
  const trim = Math.min(steps, 150);
  const idx = w.xs.map((x, i) => (Math.abs(x) <= trim ? i : -1)).filter((i) => i >= 0);

  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Steps t = {steps}<input type="range" min={1} max={150} value={steps} onChange={(e) => setSteps(Number(e.target.value))} /></label>
        <Controls coin={coin} setCoin={setCoin} start={start} setStart={setStart} />
      </div>
      <p className="text-xs mb-3">Each step flips the coin, then moves the walker one site left or right depending on the coin. The bars show the chance of finding the walker at each site after t steps. Hover a bar for its value.</p>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 rounded-xl border border-line p-3">
          <Bars xs={idx.map((i) => w.xs[i])} series={[{ name: "Quantum walk", prob: idx.map((i) => w.prob[i]), cls: "bg-quantum" }]} label={`Quantum walk distribution after ${steps} steps`} />
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Numbers</p>
          <p>Total chance: <span className="font-mono">{w.total.toFixed(6)}</span></p>
          <p>Average position: <span className="font-mono text-ink">{w.mean.toFixed(2)}</span></p>
          <p>Spread (standard deviation): <span className="font-mono text-ink">{w.sigma.toFixed(2)}</span>, which is {(w.sigma / steps).toFixed(3)} × t.</p>
          <p>Classical walk spread: <span className="font-mono">{Math.sqrt(steps).toFixed(2)}</span> (√t).</p>
          <p>Largest bars at <span className="font-mono">{w.peakLeft}</span> and <span className="font-mono">{w.peakRight}</span>.</p>
          <p>Chance of being {d} or more sites from the start: quantum <strong className="text-ink font-mono">{pct(quantumTail, 1)}</strong>, classical <strong className="text-ink font-mono">{pct(classicalTail, 1)}</strong>.</p>
        </div>
      </div>
      <div className="rounded-xl border border-line p-3 mt-4 text-xs leading-relaxed">
        <p className="text-ink mb-1">What to look for</p>
        {coin === "hadamard" && start === "symmetric" && <p>The walk is symmetric and the bars pile up near the two edges, close to 0.7 × t, just inside the 0.71 × t limit, with a dip in the middle. A classical walk would give a single bell curve of width √t. The quantum spread grows in proportion to t, not √t.</p>}
        {coin === "hadamard" && start !== "symmetric" && <p>With the Hadamard coin, starting the coin in one definite direction gives a lopsided distribution: the interference favours the same side the coin started on. The average position drifts away from 0. The balanced start removes the drift.</p>}
        {coin === "identity" && <p>The identity coin never mixes the directions, so a walker that starts moving left keeps going left. There is no interference and no spreading, only a straight line.</p>}
        {coin === "grover" && <p>This coin swaps the two directions at every step, so the walker steps one way and then straight back, bouncing between two neighbouring sites. It is a useful example of a coin that prevents spreading.</p>}
        {coin === "x" && <p>A coin that rotates by 30 degrees mixes the two directions less strongly, so the walker tends to keep going the way it was heading. With the balanced start the distribution is symmetric, the edges sit farther out (about 0.87 × t) and the spread is larger than for the Hadamard coin. Try the one-sided starts and watch the drift appear.</p>}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ compare

function Compare() {
  const [steps, setSteps] = useState(80);
  const q = useMemo(() => lineWalk(steps, "hadamard", "symmetric"), [steps]);
  const c = useMemo(() => classicalLine(steps), [steps]);
  const idx = q.xs.map((x, i) => (Math.abs(x) <= Math.min(steps, 150) ? i : -1)).filter((i) => i >= 0);
  const rows = useMemo(() => [10, 25, 50, 100, 200].map((t) => { const r = lineWalk(t, "hadamard", "symmetric"); return { t, qs: r.sigma, cs: Math.sqrt(t) }; }), []);
  return (
    <div className="text-sm text-ink-muted">
      <label className="flex flex-col gap-1 text-xs max-w-xs mb-4">Steps t = {steps}<input type="range" min={5} max={150} value={steps} onChange={(e) => setSteps(Number(e.target.value))} /></label>
      <div className="rounded-xl border border-line p-3">
        <Bars xs={idx.map((i) => q.xs[i])} label="Quantum and classical walk distributions" series={[
          { name: "Quantum (Hadamard, balanced start)", prob: idx.map((i) => q.prob[i]), cls: "bg-quantum" },
          { name: "Classical (fair coin)", prob: idx.map((i) => c.prob[i]), cls: "bg-ink-soft/50" },
        ]} />
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">At t = {steps}</p>
          <p>Quantum spread: <strong className="text-ink font-mono">{q.sigma.toFixed(2)}</strong> ({(q.sigma / steps).toFixed(3)} × t)</p>
          <p>Classical spread: <strong className="text-ink font-mono">{c.sigma.toFixed(2)}</strong> (√t)</p>
          <p>Ratio quantum to classical: <strong className="text-ink font-mono">{(q.sigma / c.sigma).toFixed(2)}</strong></p>
          <p>For comparison, the ratio grows like √t: at t = {steps} that is about {(0.5412 * Math.sqrt(steps)).toFixed(2)} (this page’s own arithmetic from the limit 0.5412).</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs">
          <p className="text-ink mb-2">Spread at fixed step counts</p>
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">t</th><th className="font-normal">Quantum</th><th className="font-normal">Classical</th><th className="font-normal">Ratio</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.t} className="border-t border-line"><td>{r.t}</td><td>{r.qs.toFixed(2)}</td><td>{r.cs.toFixed(2)}</td><td>{(r.qs / r.cs).toFixed(2)}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">The quantum walk reaches farther because amplitudes, not probabilities, are added. Paths interfere, and the interference pushes weight to the edges. The quantum spread is faster by a factor that grows like √t. A faster spread is not by itself a faster algorithm. See the guide on what a quantum walk is good for.</p>
    </div>
  );
}

// ------------------------------------------------------------------ cycle

function Cycle() {
  const [n, setN] = useState(11);
  const [steps, setSteps] = useState(40);
  const [coin, setCoin] = useState<CoinId>("hadamard");
  const [start, setStart] = useState<StartId>("symmetric");
  const q = useMemo(() => cycleWalk(n, steps, coin, start), [n, steps, coin, start]);
  const c = useMemo(() => classicalCycle(n, steps), [n, steps]);
  const curve = useMemo(() => cycleCurve(n, 200, coin, start), [n, coin, start]);
  const avg = useMemo(() => cycleTimeAverage(n, 200, coin, start), [n, coin, start]);
  const sites = Array.from({ length: n }, (_, i) => i);
  const marks = [10, 25, 50, 100, 200];
  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Sites n = {n}<input type="range" min={5} max={31} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Steps t = {steps}<input type="range" min={0} max={200} value={steps} onChange={(e) => setSteps(Number(e.target.value))} /></label>
        <Controls coin={coin} setCoin={setCoin} start={start} setStart={setStart} />
      </div>
      <p className="text-xs mb-3">The walker lives on a ring of n sites and starts at site 0. A classical walk on an odd ring settles to the uniform distribution. Does the quantum one? Compare the two distance-from-uniform numbers.</p>
      <div className="rounded-xl border border-line p-3">
        <Bars xs={sites} label="Distribution on the ring" series={[{ name: "Quantum", prob: q.prob, cls: "bg-quantum" }, { name: "Classical", prob: c.prob, cls: "bg-ink-soft/50" }]} />
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Distance from uniform (total variation, 0 is perfectly even)</p>
          <p>At t = {steps}: quantum <strong className="text-ink font-mono">{q.tv.toFixed(4)}</strong>, classical <strong className="text-ink font-mono">{c.tv.toFixed(4)}</strong>.</p>
          <p>Quantum distribution averaged over steps 0 to 200: <strong className="text-ink font-mono">{avg.tv.toFixed(4)}</strong>.</p>
          {n % 2 === 0 && <p>Even ring: the walker is on sites of one parity at each step, so both walks stay at distance 0.5 or more. Use an odd ring to see mixing.</p>}
        </div>
        <div className="rounded-xl border border-line p-3 text-xs">
          <p className="text-ink mb-2">Distance from uniform over time</p>
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">t</th><th className="font-normal">Quantum</th><th className="font-normal">Classical</th></tr></thead>
            <tbody>{marks.map((t) => <tr key={t} className="border-t border-line"><td>{t}</td><td>{curve.q[t].toFixed(4)}</td><td>{curve.c[t].toFixed(4)}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">The quantum walk is unitary, so it never settles. It keeps oscillating. Only its average over time approaches the uniform distribution. That is a real difference in how quantum walks mix, and why walk-based algorithms are designed around hitting times and not around convergence.</p>
    </div>
  );
}

// ------------------------------------------------------------------ continuous

function Ctqw() {
  const [n, setN] = useState(41);
  const [t, setT] = useState(6);
  const q = useMemo(() => ctqwCycle(n, t), [n, t]);
  const c = useMemo(() => ctrwCycle(n, t), [n, t]);
  const big = useMemo(() => ({ q: displacementVariance(ctqwCycle(512, t)), c: displacementVariance(ctrwCycle(512, t)) }), [t]);
  const sites = Array.from({ length: n }, (_, i) => (i > n / 2 ? i - n : i));
  const order = sites.map((_, i) => i).sort((a, b) => sites[a] - sites[b]);
  const wrapped = 2 * t > n / 2;
  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Ring sites n = {n}<input type="range" min={9} max={101} step={2} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Time t = {t.toFixed(2)}<input type="range" min={0} max={20} step={0.25} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
      </div>
      <p className="text-xs mb-3">No coin. The walker hops to either neighbour with a quantum amplitude, driven by the adjacency matrix of the ring as a Hamiltonian. The classical comparison hops to each neighbour at rate 1. Both start at site 0.</p>
      <div className="rounded-xl border border-line p-3">
        <Bars xs={order.map((i) => sites[i])} label="Continuous-time walk distributions" series={[{ name: "Quantum", prob: order.map((i) => q[i]), cls: "bg-quantum" }, { name: "Classical", prob: order.map((i) => c[i]), cls: "bg-ink-soft/50" }]} />
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Spread on a large ring (512 sites, so no wrap-around)</p>
          <p>Quantum variance: <strong className="text-ink font-mono">{big.q.variance.toFixed(2)}</strong>. Formula 2t² = <span className="font-mono">{(2 * t * t).toFixed(2)}</span>.</p>
          <p>Classical variance: <strong className="text-ink font-mono">{big.c.variance.toFixed(2)}</strong>. Formula 2t = <span className="font-mono">{(2 * t).toFixed(2)}</span>.</p>
          <p>Chance of still being at site 0 (n = {n}): quantum <span className="font-mono text-ink">{pct(q[0], 2)}</span>, classical <span className="font-mono text-ink">{pct(c[0], 2)}</span>.</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Reading it</p>
          <p>The quantum distribution has a front moving at speed 2 sites per unit time, with strong peaks at the front. The classical one is a widening bell.</p>
          {wrapped ? <p>At this t the front has gone round the ring of {n} sites and met itself, so the picture shows interference between the two arms. Raise n to see the unwrapped shape.</p> : <p>At this t the front has not yet reached the far side of the ring.</p>}
        </div>
      </div>
    </div>
  );
}

export default function WalkLab({ initial = "line" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>
      {tab === "line" && <Line />}
      {tab === "compare" && <Compare />}
      {tab === "cycle" && <Cycle />}
      {tab === "ctqw" && <Ctqw />}
    </div>
  );
}
