"use client";

import { useMemo, useState } from "react";
import {
  productPlus, ghzOn, ghzGroups, fisherJz, cramerRao, fisherPartialGhz, productSens, ghzSens, groupSens, bestGroupSize, ghzBeatsProductUpTo, visibility1,
  estimateRuns, squeezing, bestSqueeze, squeezedSens,
} from "../lib/quantum/metrology";

type Tab = "probes" | "noise" | "fringes" | "squeezing";
const TABS: { id: Tab; label: string }[] = [
  { id: "probes", label: "Probes and Fisher information" },
  { id: "noise", label: "Dephasing" },
  { id: "fringes", label: "Fringes and repeated runs" },
  { id: "squeezing", label: "Spin squeezing" },
];

const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const sci = (x: number) => (x >= 0.01 && x < 1000 ? x.toFixed(3) : x.toExponential(2));

type Series = { name: string; xs: number[]; ys: number[]; cls: string; dash?: string };
function LineChart({ series, logx, logy, label, xTitle, yTitle, yTicks }: { series: Series[]; logx?: boolean; logy?: boolean; label: string; xTitle: string; yTitle: string; yTicks?: number[] }) {
  const W = 560, H = 230, L = 52, R = 12, T = 10, B = 34;
  const fx = (x: number) => (logx ? Math.log10(x) : x), fy = (y: number) => (logy ? Math.log10(Math.max(y, 1e-16)) : y);
  const all = series.flatMap((s) => s.xs.map((x, i) => [fx(x), fy(s.ys[i])]));
  let x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0]));
  let y0 = Math.min(...all.map((p) => p[1])), y1 = Math.max(...all.map((p) => p[1]));
  if (logy) { y0 = Math.floor(y0); y1 = Math.ceil(y1); } else if (!yTicks) { const pad = (y1 - y0) * 0.08 || 0.1; y0 -= pad; y1 += pad; } else { y0 = Math.min(y0, ...yTicks); y1 = Math.max(y1, ...yTicks); }
  if (x1 === x0) x1 += 1;
  if (y1 === y0) y1 += 1;
  const px = (x: number) => L + ((fx(x) - x0) / (x1 - x0)) * (W - L - R), py = (y: number) => T + (1 - (fy(y) - y0) / (y1 - y0)) * (H - T - B);
  const ticks = logy ? Array.from({ length: Math.min(8, y1 - y0 + 1) }, (_, i) => y0 + Math.round(((y1 - y0) / Math.max(1, Math.min(7, y1 - y0))) * i)) : yTicks ?? [y0, (y0 + y1) / 2, y1];
  const xs0 = series[0].xs;
  const xTicks = logx ? xs0.filter((x) => Math.abs(Math.log10(x) - Math.round(Math.log10(x))) < 1e-9) : xs0.filter((_, i) => i % Math.max(1, Math.ceil(xs0.length / 6)) === 0);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={label}>
        {ticks.map((v, i) => { const yy = T + (1 - ((logy ? v : v) - y0) / (y1 - y0)) * (H - T - B); return (
          <g key={i}><line x1={L} x2={W - R} y1={yy} y2={yy} stroke="currentColor" className="text-line" strokeWidth={1} /><text x={L - 6} y={yy + 3} textAnchor="end" fontSize={9} fill="currentColor" className="text-ink-soft">{logy ? `1e${v}` : Number.isInteger(v) ? v : v.toFixed(2)}</text></g>
        ); })}
        {xTicks.map((x, i) => <text key={i} x={px(x)} y={H - B + 12} textAnchor="middle" fontSize={9} fill="currentColor" className="text-ink-soft">{Number.isInteger(x) ? x : x.toFixed(2)}</text>)}
        <line x1={L} x2={L} y1={T} y2={H - B} stroke="currentColor" className="text-line" />
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="currentColor" className="text-line" />
        {series.map((s) => <polyline key={s.name} fill="none" stroke="currentColor" strokeWidth={1.8} strokeDasharray={s.dash} className={s.cls} points={s.xs.map((x, i) => `${px(x).toFixed(1)},${py(s.ys[i]).toFixed(1)}`).join(" ")} />)}
        <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fontSize={10} fill="currentColor" className="text-ink-soft">{xTitle}</text>
        <text x={10} y={(T + H - B) / 2} textAnchor="middle" fontSize={10} fill="currentColor" className="text-ink-soft" transform={`rotate(-90 10 ${(T + H - B) / 2})`}>{yTitle}</text>
      </svg>
      <div className="flex flex-wrap gap-4 text-[11px] text-ink-soft mt-1">
        {series.map((s) => <span key={s.name} className="flex items-center gap-1"><svg width="22" height="6"><line x1="0" x2="22" y1="3" y2="3" stroke="currentColor" strokeWidth={2} strokeDasharray={s.dash} className={s.cls} /></svg>{s.name}</span>)}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ probes

function Probes() {
  const [N, setN] = useState(8);
  const [k, setK] = useState(4);
  const [M, setM] = useState(100);
  const kk = Math.min(k, N);
  const f = useMemo(() => {
    const prod = fisherJz(productPlus(N), N), ghz = fisherJz(ghzOn(N, N), N), part = fisherJz(ghzOn(N, kk), N);
    const g = N % kk === 0 ? fisherJz(ghzGroups(N, kk), N) : null;
    return { prod, ghz, part, g };
  }, [N, kk]);
  const ns = Array.from({ length: 12 }, (_, i) => i + 1);
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">N qubits each pick up a phase φ. We want φ. The quantum Fisher information F measures how much a probe state can tell us, and the best error from M repeated runs is 1/√(M F). Independent qubits give F = N, the standard quantum limit. Entangling them into a GHZ state gives F = N², the Heisenberg limit. Slide to see the values from an exact state-vector calculation.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Qubits N = {N}<input type="range" min={2} max={12} value={N} onChange={(e) => setN(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Entangled group size k = {kk}<input type="range" min={1} max={N} value={kk} onChange={(e) => setK(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Repeated runs M = {M}<input type="range" min={1} max={1000} value={M} onChange={(e) => setM(Number(e.target.value))} /></label>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">Probe state</th><th className="font-normal">F</th><th className="font-normal">Best error, M runs</th></tr></thead>
            <tbody>
              <tr className="border-t border-line"><td className="font-sans">{N} separate qubits</td><td>{f.prod.toFixed(1)}</td><td>{cramerRao(f.prod, M).toExponential(2)}</td></tr>
              <tr className="border-t border-line"><td className="font-sans">One GHZ state of {N}</td><td>{f.ghz.toFixed(1)}</td><td>{cramerRao(f.ghz, M).toExponential(2)}</td></tr>
              <tr className="border-t border-line"><td className="font-sans">GHZ on {kk}, rest separate</td><td>{f.part.toFixed(1)}</td><td>{cramerRao(f.part, M).toExponential(2)}</td></tr>
              {f.g !== null && <tr className="border-t border-line"><td className="font-sans">{N / kk} independent GHZ groups of {kk}</td><td>{f.g.toFixed(1)}</td><td>{cramerRao(f.g, M).toExponential(2)}</td></tr>}
            </tbody>
          </table>
          <p className="font-sans mt-2">Formula check: partial GHZ k² + (N − k) = {fisherPartialGhz(N, kk)}. Gain of the GHZ state over separate qubits: {(f.ghz / f.prod).toFixed(1)}× in F, {Math.sqrt(f.ghz / f.prod).toFixed(2)}× in error.</p>
        </div>
        <div className="rounded-xl border border-line p-3">
          <LineChart logx logy label="Fisher information against number of qubits" xTitle="Number of qubits N" yTitle="Fisher information F"
            series={[
              { name: "Separate qubits, N", xs: ns, ys: ns, cls: "text-ink-soft", dash: "2 4" },
              { name: "One GHZ state, N²", xs: ns, ys: ns.map((n) => n * n), cls: "text-quantum" },
              { name: "GHZ pairs, 2N", xs: ns.filter((n) => n % 2 === 0), ys: ns.filter((n) => n % 2 === 0).map((n) => 2 * n), cls: "text-ink", dash: "7 3" },
            ]} />
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">Entanglement helps in proportion to how many qubits share it: groups of size k give F = N k, between the two limits. Fisher information is the ceiling. Reaching it needs the right measurement. For GHZ states, reading the parity of all N qubits does it, and the lab’s tests confirm that the error from that readout is exactly 1/N at the best phase.</p>
    </div>
  );
}

// ------------------------------------------------------------------ dephasing

function Noise() {
  const [p, setP] = useState(0.01);
  const [N, setN] = useState(32);
  const ns = Array.from({ length: 64 }, (_, i) => i + 1);
  const best = bestGroupSize(N, p);
  const up = ghzBeatsProductUpTo(p);
  const v1 = visibility1(p);
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Real probes lose their phase information to noise. Here each qubit independently suffers a Z flip with chance p during the probe time. A k-qubit GHZ state keeps only a fraction (1 − 2p)^k of its parity signal, so large entangled states are fragile. There is a best group size, and it shrinks as noise grows.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Dephasing per qubit p = {p.toFixed(3)}<input type="range" min={0.001} max={0.1} step={0.001} value={p} onChange={(e) => setP(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Total qubits N = {N}<input type="range" min={2} max={64} value={N} onChange={(e) => setN(Number(e.target.value))} /></label>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3">
          <LineChart logy label="Single-run phase error against number of qubits, with dephasing" xTitle="Number of qubits N" yTitle="Phase error (radians)"
            series={[
              { name: "Separate qubits", xs: ns, ys: ns.map((n) => productSens(n, p)), cls: "text-ink-soft", dash: "2 4" },
              { name: "One GHZ state", xs: ns, ys: ns.map((n) => Math.min(ghzSens(n, p), 1e3)), cls: "text-quantum" },
              { name: "Best groups", xs: ns, ys: ns.map((n) => bestGroupSize(n, p).sens), cls: "text-ink", dash: "7 3" },
            ]} />
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">At p = {p.toFixed(3)} and N = {N}</p>
          <p>Visibility kept per qubit: <span className="font-mono text-ink">{v1.toFixed(3)}</span>. For a GHZ state of all {N}: <span className="font-mono text-ink">{Math.pow(v1, N).toExponential(2)}</span>.</p>
          <p>Separate qubits: error <span className="font-mono text-ink">{sci(productSens(N, p))}</span>. One GHZ state: <span className="font-mono text-ink">{sci(ghzSens(N, p))}</span>. Best groups (size {best.k}): <span className="font-mono text-ink">{sci(best.sens)}</span>, which is <span className="font-mono text-ink">{best.gain.toFixed(2)}×</span> better than separate qubits.</p>
          <p>A single GHZ state beats separate qubits only up to N = <span className="font-mono text-ink">{up >= 400 ? "over 400" : up}</span> at this noise. Groups of {Math.min(best.k, N)} use {Math.floor(N / best.k) * best.k} of the {N} qubits, with error <span className="font-mono text-ink">{sci(groupSens(N, best.k, p))}</span>.</p>
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">With no noise the best group is the whole set and the error is 1/N. Raise p and the optimum group size falls, because each added qubit adds one factor of (1 − 2p) to the signal but only one qubit’s worth of phase. This is why practical entangled sensors use modest group sizes, or squeezed states, which are more tolerant.</p>
    </div>
  );
}

// ------------------------------------------------------------------ fringes

function Fringes() {
  const [k, setK] = useState(4);
  const [V, setV] = useState(1);
  const [M, setM] = useState(200);
  const [seed, setSeed] = useState(1);
  const phis = useMemo(() => Array.from({ length: 121 }, (_, i) => (i / 120) * Math.PI), []);
  const run = useMemo(() => estimateRuns(k, V, Math.PI / (2 * k), M, 1500, seed * 977 + k), [k, V, M, seed]);
  const period = (2 * Math.PI) / k;
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Reading out a GHZ state means measuring the parity of its qubits. The signal is V cos(kφ): it swings k times faster than for one qubit, so a small change in φ moves it more. The price is that it repeats every 2π/k, so φ is only known modulo that period. Press Run to repeat the experiment 1,500 times and see the spread of the estimates.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">GHZ size k
          <select className={sel} value={k} onChange={(e) => setK(Number(e.target.value))}>{[1, 2, 4, 8, 16].map((v) => <option key={v} value={v}>{v}</option>)}</select>
        </label>
        <label className="flex flex-col gap-1">Visibility V = {V.toFixed(2)}<input type="range" min={0.2} max={1} step={0.05} value={V} onChange={(e) => setV(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Runs M = {M}<input type="range" min={10} max={1000} step={10} value={M} onChange={(e) => setM(Number(e.target.value))} /></label>
        <button className={btn} onClick={() => setSeed((s) => s + 1)}>Run again, new seed</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3">
          <LineChart yTicks={[-1, 0, 1]} label="Parity signal against phase" xTitle="Phase φ (radians)" yTitle="Parity signal"
            series={[
              { name: "One qubit, cos φ", xs: phis, ys: phis.map((x) => Math.cos(x)), cls: "text-ink-soft", dash: "2 4" },
              { name: `GHZ of ${k}, ${V.toFixed(2)} cos(${k}φ)`, xs: phis, ys: phis.map((x) => V * Math.cos(k * x)), cls: "text-quantum" },
            ]} />
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Repeated runs at the best phase, k φ = π/2</p>
          <p>Spread of the estimate from {M} runs, over 1,500 simulated experiments: <span className="font-mono text-ink">{run.std.toExponential(3)}</span>.</p>
          <p>Formula 1/(k V √M): <span className="font-mono text-ink">{run.crb.toExponential(3)}</span>. Ratio <span className="font-mono text-ink">{(run.std / run.crb).toFixed(3)}</span>.</p>
          <p>The same number of runs with one qubit and V = 1 would give <span className="font-mono text-ink">{(1 / Math.sqrt(M)).toExponential(3)}</span>, which is <span className="font-mono text-ink">{(1 / Math.sqrt(M) / run.std).toFixed(2)}×</span> worse than this setting.</p>
          <p>Ambiguity: the signal repeats every <span className="font-mono text-ink">{period.toFixed(3)}</span> radians. Phases that differ by that amount give the same results, so the estimate is only valid inside one period. Practical schemes first measure with small k to locate the phase coarsely, then use larger k to refine it.</p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ squeezing

function Squeezing() {
  const [N, setN] = useState(50);
  const [muIdx, setMuIdx] = useState(60);
  const mus = useMemo(() => Array.from({ length: 121 }, (_, i) => 1e-3 * Math.pow(Math.PI / 2 / 1e-3, i / 120)), []);
  const mu = mus[muIdx];
  const q = useMemo(() => squeezing(N, mu), [N, mu]);
  const best = useMemo(() => bestSqueeze(N), [N]);
  const curve = useMemo(() => mus.map((m) => squeezing(N, m).xi2), [N, mus]);
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Entanglement does not have to mean a GHZ state. Start with N spins all pointing the same way (a coherent spin state), then twist them with an interaction proportional to Jz². That squeezes the spread of one spin component below the standard value at the cost of widening another, and the squeezing parameter ξ² tells how much better than the standard quantum limit the probe is: the phase error is ξ/√N. Computed exactly in the N + 1 dimensional symmetric subspace.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Spins N = {N}<input type="range" min={4} max={400} value={N} onChange={(e) => setN(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Twist strength μ = {mu.toFixed(4)}<input type="range" min={0} max={120} value={muIdx} onChange={(e) => setMuIdx(Number(e.target.value))} /></label>
        <button className={btn} onClick={() => setMuIdx(Math.round(120 * Math.log(best.mu / 1e-3) / Math.log(Math.PI / 2 / 1e-3)))}>Jump to the best twist</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3">
          <LineChart logx logy label="Squeezing parameter against twist strength" xTitle="Twist strength μ" yTitle="Squeezing ξ² (below 1 is useful)"
            series={[
              { name: "ξ² for this N", xs: mus, ys: curve, cls: "text-quantum" },
              { name: "Coherent spin state, ξ² = 1", xs: mus, ys: mus.map(() => 1), cls: "text-ink-soft", dash: "2 4" },
            ]} />
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">At μ = {mu.toFixed(4)}</p>
          <p>Squeezing ξ² = <span className="font-mono text-ink">{q.xi2.toFixed(4)}</span>. Length of the mean spin, as a fraction of N/2: <span className="font-mono text-ink">{(Math.hypot(q.meanX, q.meanY, q.meanZ) / (N / 2)).toFixed(4)}</span>.</p>
          <p>Smallest spin variance: <span className="font-mono text-ink">{q.varMin.toFixed(3)}</span>, against N/4 = {(N / 4).toFixed(2)} for a coherent state. Largest: <span className="font-mono text-ink">{q.varMax.toFixed(2)}</span>.</p>
          <p>Phase error ξ/√N: <span className="font-mono text-ink">{sci(squeezedSens(N, q.xi2))}</span>. Standard quantum limit 1/√N: <span className="font-mono text-ink">{sci(1 / Math.sqrt(N))}</span>. Heisenberg limit 1/N: <span className="font-mono text-ink">{sci(1 / N)}</span>.</p>
          <p>Best twist for this N: μ = <span className="font-mono text-ink">{best.mu.toFixed(4)}</span>, ξ² = <span className="font-mono text-ink">{best.xi2.toFixed(4)}</span>, giving <span className="font-mono text-ink">{(1 / Math.sqrt(N) / squeezedSens(N, best.xi2)).toFixed(2)}×</span> better than the standard limit.</p>
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">Past the best twist the state wraps around and the squeezing is lost, and the mean spin shrinks as the state spreads. Squeezing reaches only part of the way to the Heisenberg limit, but it can be made on hundreds or thousands of atoms, which is where GHZ states fail, and it is one of the routes pursued for better atomic clocks and magnetometers.</p>
    </div>
  );
}

export default function MetrologyLab({ initial = "probes" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>
      {tab === "probes" && <Probes />}
      {tab === "noise" && <Noise />}
      {tab === "fringes" && <Fringes />}
      {tab === "squeezing" && <Squeezing />}
    </div>
  );
}
