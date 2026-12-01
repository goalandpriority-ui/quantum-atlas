"use client";

import { useMemo, useState } from "react";
import {
  GRAPHS, maxCut, cutValue, expectedCut, qaoaState, probs, landscape, optimiseQaoa, sampleCuts, bit,
  MODELS, hamiltonian, toMatrix, exactGround, runVqe, numParams, bestVqe, type Graph,
} from "../lib/quantum/variational";

type Tab = "qaoa" | "vqe" | "depth" | "cost";
const TABS: { id: Tab; label: string }[] = [
  { id: "qaoa", label: "QAOA: MaxCut" },
  { id: "vqe", label: "VQE: ground state" },
  { id: "depth", label: "Layers vs accuracy" },
  { id: "cost", label: "Cost of running it" },
];
const f2 = (x: number) => x.toFixed(2);
const f4 = (x: number) => x.toFixed(4);
const bits = (x: number, n: number) => Array.from({ length: n }, (_, q) => bit(x, q)).join("");

function Slider({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <label className="block text-xs text-ink-muted">
      <span className="flex justify-between"><span>{label}</span><span className="font-mono">{value.toFixed(step < 0.1 ? 2 : step < 1 ? 1 : 0)}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-current text-quantum" aria-label={label} />
    </label>
  );
}
function Stat({ k, v }: { k: string; v: string }) {
  return <div className="rounded-lg border border-line px-3 py-2"><p className="text-[11px] text-ink-soft">{k}</p><p className="font-mono text-sm text-ink">{v}</p></div>;
}

function GraphView({ g, x }: { g: Graph; x: number }) {
  const S = 200, C = 100, R = 72;
  const P = g.layout.map(([a, b]) => [C + a * R, C + b * R] as [number, number]);
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[220px] h-auto text-quantum" role="img" aria-label={`Graph with the cut ${bits(x, g.n)}`}>
      {g.edges.map(([a, b], i) => { const cut = bit(x, a) !== bit(x, b); return <line key={i} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} stroke="currentColor" strokeWidth={cut ? 3 : 1.5} strokeDasharray={cut ? undefined : "4 3"} className={cut ? "text-quantum" : "text-ink-soft"} strokeOpacity={cut ? 1 : 0.6} />; })}
      {P.map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r={11} className={bit(x, i) ? "fill-current text-quantum" : "fill-current text-surface"} stroke="currentColor" strokeWidth={1.5} /><text x={p[0]} y={p[1] + 3.5} fontSize={10} textAnchor="middle" className={bit(x, i) ? "fill-white" : "fill-current text-ink"}>{i}</text></g>)}
    </svg>
  );
}

function Heat({ z, vmax, mark }: { z: number[][]; vmax: number; mark: { x: number; y: number } }) {
  const N = z.length, W = 260, cell = W / N;
  return (
    <svg viewBox={`0 0 ${W + 30} ${W + 26}`} className="w-full max-w-[300px] h-auto text-quantum" role="img" aria-label="Expected cut for each gamma and beta">
      {z.map((row, j) => row.map((v, i) => <rect key={`${i}-${j}`} x={30 + i * cell} y={(N - 1 - j) * cell} width={cell + 0.4} height={cell + 0.4} fill="currentColor" fillOpacity={Math.max(0, Math.min(1, (v - 0) / vmax)) * 0.95 + 0.03} />))}
      <circle cx={30 + mark.x * W} cy={(1 - mark.y) * W} r={5} fill="none" stroke="currentColor" strokeWidth={2} className="text-ink" />
      <text x={30 + W / 2} y={W + 20} fontSize={10} textAnchor="middle" className="fill-current text-ink-soft">γ from 0 to 2π</text>
      <text x={2} y={12} fontSize={10} className="fill-current text-ink-soft">β: 0 to π</text>
    </svg>
  );
}

function Curve({ ys, exact, w = 440, h = 220 }: { ys: number[]; exact?: number; w?: number; h?: number }) {
  const L = 44, B = 30, T = 10, R = 10;
  const all = exact !== undefined ? [...ys, exact] : ys; let lo = Math.min(...all), hi = Math.max(...all); if (hi - lo < 1e-6) { hi += 1; lo -= 1; }
  const pad = (hi - lo) * 0.05; lo -= pad; hi += pad;
  const X = (i: number) => L + (i / Math.max(1, ys.length - 1)) * (w - L - R), Y = (y: number) => h - B - ((y - lo) / (hi - lo)) * (h - B - T);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto text-quantum" role="img" aria-label="Energy against optimisation step">
      {[lo + pad, (lo + hi) / 2, hi - pad].map((y, i) => <g key={i}><line x1={L} y1={Y(y)} x2={w - R} y2={Y(y)} stroke="currentColor" className="text-ink-soft" strokeOpacity={0.2} /><text x={L - 4} y={Y(y) + 3} fontSize={9} textAnchor="end" className="fill-current text-ink-soft">{y.toFixed(2)}</text></g>)}
      {exact !== undefined && <line x1={L} y1={Y(exact)} x2={w - R} y2={Y(exact)} stroke="currentColor" strokeDasharray="5 4" strokeWidth={1.5} className="text-ink" />}
      <polyline fill="none" stroke="currentColor" strokeWidth={2.5} points={ys.map((y, i) => `${X(i).toFixed(1)},${Y(y).toFixed(1)}`).join(" ")} />
      <text x={(L + w) / 2} y={h - 4} fontSize={10} textAnchor="middle" className="fill-current text-ink-soft">optimiser step</text>
    </svg>
  );
}

function Bars({ items, ymax }: { items: { label: string; v: number; hi?: boolean }[]; ymax: number }) {
  return (
    <div className="space-y-1">
      {items.map((it) => (
        <div key={it.label} className="flex items-center gap-2 text-[11px]">
          <span className="w-14 font-mono text-ink-muted">{it.label}</span>
          <div className="flex-1 h-3 rounded bg-quantum-50"><div className={`h-3 rounded ${it.hi ? "bg-quantum" : "bg-ink-soft"}`} style={{ width: `${Math.max(1, (it.v / ymax) * 100)}%` }} /></div>
          <span className="w-12 text-right font-mono text-ink-muted">{(it.v * 100).toFixed(1)}%</span>
        </div>
      ))}
    </div>
  );
}

export default function VariationalLab() {
  const [tab, setTab] = useState<Tab>("qaoa");
  // QAOA state
  const [gi, setGi] = useState(1);
  const [p, setP] = useState(1);
  const [gam, setGam] = useState<number[]>([0.8, 0.8, 0.8]);
  const [bet, setBet] = useState<number[]>([0.4, 0.4, 0.4]);
  const [shots, setShots] = useState(200);
  const [seed, setSeed] = useState(1);
  const [note, setNote] = useState("");
  const g = GRAPHS[gi];
  const mc = useMemo(() => maxCut(g), [g]);
  const land = useMemo(() => landscape(g, 36), [g]);
  const gs = gam.slice(0, p), bs = bet.slice(0, p);
  const pr = useMemo(() => probs(qaoaState(g, gs, bs)), [g, gs.join(), bs.join()]);
  const ec = pr.reduce((a, q, x) => a + q * cutValue(g, x), 0);
  const pOpt = mc.solutions.reduce((a, x) => a + pr[x], 0);
  const top = pr.map((v, x) => ({ x, v })).sort((a, b) => b.v - a.v).slice(0, 8);
  const sm = useMemo(() => sampleCuts(g, gs, bs, shots, seed), [g, gs.join(), bs.join(), shots, seed]);
  const shown = top[0].x;

  // VQE state
  const [mi, setMi] = useState(0);
  const [nq, setNq] = useState(4);
  const [par, setPar] = useState(1);
  const [layers, setLayers] = useState(2);
  const [steps, setSteps] = useState(150);
  const [lr, setLr] = useState(0.1);
  const [vseed, setVseed] = useState(1);
  const model = MODELS[mi];
  const M = useMemo(() => toMatrix(hamiltonian(model.id, nq, par), nq), [model.id, nq, par]);
  const exact = useMemo(() => exactGround(model.id, nq, par), [model.id, nq, par]);
  const run = useMemo(() => runVqe(M, nq, layers, steps, lr, vseed), [M, nq, layers, steps, lr, vseed]);
  const eFin = run.energies[run.energies.length - 1];

  // depth tab
  const [depth, setDepth] = useState<{ L: number; err: number; np: number }[] | null>(null);
  const [busy, setBusy] = useState(false);
  const runDepth = () => {
    setBusy(true);
    setTimeout(() => {
      const out = [0, 1, 2, 3, 4].map((L) => ({ L, np: numParams(nq, L), err: bestVqe(M, nq, L, 250, lr, [1, 2, 3, 4]) - exact }));
      setDepth(out); setBusy(false);
    }, 20);
  };

  // cost tab
  const [cn, setCn] = useState(5);
  const [cp, setCp] = useState(2);
  const edges = cn * (cn - 1) / 2;

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-5">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-4 py-1.5 text-sm border ${tab === t.id ? "bg-quantum text-white border-quantum" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>

      {tab === "qaoa" && (
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-6">
          <div className="space-y-3">
            <label className="block text-xs text-ink-muted">Graph
              <select value={gi} onChange={(e) => { setGi(Number(e.target.value)); setNote(""); }} className="mt-1 w-full rounded-lg border border-line bg-surface p-2 text-sm text-ink">
                {GRAPHS.map((x, i) => <option key={x.id} value={i}>{x.name}</option>)}
              </select>
            </label>
            <Slider label="Layers p" value={p} min={1} max={3} step={1} onChange={(v) => { setP(v); setNote(""); }} />
            {Array.from({ length: p }, (_, l) => (
              <div key={l} className="grid grid-cols-2 gap-3">
                <Slider label={`γ${l + 1}`} value={gam[l]} min={0} max={2 * Math.PI} step={0.02} onChange={(v) => setGam(gam.map((a, i) => (i === l ? v : a)))} />
                <Slider label={`β${l + 1}`} value={bet[l]} min={0} max={Math.PI} step={0.02} onChange={(v) => setBet(bet.map((a, i) => (i === l ? v : a)))} />
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              <button className="rounded-full border border-quantum text-quantum px-4 py-1.5 text-sm hover:bg-quantum-50" onClick={() => {
                const r = optimiseQaoa(g, p, 3, 6); setGam([...r.gammas, 0, 0, 0].slice(0, 3)); setBet([...r.betas, 0, 0, 0].slice(0, 3));
                setNote(`Optimiser: best of 6 random starts, ${r.evals} circuit evaluations, expected cut ${f4(r.value)}.`);
              }}>Optimise (6 random starts)</button>
              <button className="rounded-full border border-line text-ink-muted px-4 py-1.5 text-sm hover:border-quantum" onClick={() => { setGam([0.8, 0.8, 0.8]); setBet([0.4, 0.4, 0.4]); setNote(""); }}>Reset</button>
            </div>
            {note && <p className="text-xs text-ink-muted">{note}</p>}
            <div className="grid grid-cols-2 gap-2">
              <Stat k="Expected cut ⟨C⟩" v={f4(ec)} />
              <Stat k="Best possible cut" v={`${mc.best} of ${g.edges.length} edges`} />
              <Stat k="Approximation ratio" v={f4(ec / mc.best)} />
              <Stat k="Chance of an optimal cut" v={`${(pOpt * 100).toFixed(1)}%`} />
              <Stat k="Random guessing gives" v={`${f2(g.edges.length / 2)} (ratio ${f4(g.edges.length / 2 / mc.best)})`} />
              <Stat k="Parameters" v={`${2 * p}`} />
            </div>
          </div>
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4 items-start">
              <div><p className="text-xs text-ink-soft mb-1">Most likely cut: {bits(shown, g.n)} cuts {cutValue(g, shown)} edges</p><GraphView g={g} x={shown} /></div>
              <div><p className="text-xs text-ink-soft mb-1">Layer 1 landscape (p = 1 values)</p><Heat z={land.z} vmax={mc.best} mark={{ x: (gs[0] / (2 * Math.PI)), y: (bs[0] / Math.PI) }} /></div>
            </div>
            <div>
              <p className="text-xs text-ink-soft mb-1">Eight most likely outcomes (qubit 0 on the left). Highlighted: optimal cuts.</p>
              <Bars items={top.map((t) => ({ label: bits(t.x, g.n), v: t.v, hi: cutValue(g, t.x) === mc.best }))} ymax={Math.max(top[0].v, 0.05)} />
            </div>
            <div className="rounded-lg border border-line p-3 text-xs text-ink-muted">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <label>Shots <select value={shots} onChange={(e) => setShots(Number(e.target.value))} className="ml-1 rounded border border-line bg-surface p-1">{[20, 200, 2000].map((s) => <option key={s}>{s}</option>)}</select></label>
                <button className="rounded border border-line px-2 py-0.5 hover:border-quantum" onClick={() => setSeed(seed + 1)}>Resample</button>
              </div>
              Average cut from {shots} simulated shots: <span className="font-mono text-ink">{f2(sm.mean)}</span> (exact value {f2(ec)}). The gap is shot noise.
            </div>
          </div>
        </div>
      )}

      {tab === "vqe" && (
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6">
          <div className="space-y-3">
            <label className="block text-xs text-ink-muted">Model
              <select value={mi} onChange={(e) => { setMi(Number(e.target.value)); setPar(MODELS[Number(e.target.value)].pdef); setDepth(null); }} className="mt-1 w-full rounded-lg border border-line bg-surface p-2 text-sm text-ink">
                {MODELS.map((m, i) => <option key={m.id} value={i}>{m.name}</option>)}
              </select>
            </label>
            <p className="text-xs text-ink-soft font-mono">{model.blurb}</p>
            <Slider label="Qubits (chain length)" value={nq} min={2} max={4} step={1} onChange={(v) => { setNq(v); setDepth(null); }} />
            <Slider label={model.param} value={par} min={model.pmin} max={model.pmax} step={0.05} onChange={(v) => { setPar(v); setDepth(null); }} />
            <Slider label="Ansatz layers" value={layers} min={0} max={4} step={1} onChange={setLayers} />
            <Slider label="Optimiser steps" value={steps} min={10} max={300} step={10} onChange={setSteps} />
            <Slider label="Learning rate" value={lr} min={0.02} max={0.3} step={0.01} onChange={setLr} />
            <div className="flex gap-2 items-center"><button className="rounded-full border border-line text-ink-muted px-4 py-1.5 text-sm hover:border-quantum" onClick={() => setVseed(vseed + 1)}>New random start</button><span className="text-xs text-ink-soft">start #{vseed}</span></div>
          </div>
          <div className="space-y-4">
            <Curve ys={run.energies} exact={exact} />
            <p className="text-[11px] text-ink-muted">Solid: energy of the circuit at each step. Dashed: exact lowest energy from diagonalising the {1 << nq} × {1 << nq} matrix.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <Stat k="Final energy" v={f4(eFin)} />
              <Stat k="Exact ground energy" v={f4(exact)} />
              <Stat k="Error" v={f4(eFin - exact)} />
              <Stat k="Parameters" v={`${numParams(nq, layers)}`} />
              <Stat k="Circuit evaluations" v={`${run.evals}`} />
              <Stat k="Pauli terms in H" v={`${hamiltonian(model.id, nq, par).length}`} />
            </div>
            <p className="text-xs text-ink-muted">The gradient comes from the parameter-shift rule: two extra circuit runs for every parameter at every step. The energy can never fall below the exact value; a gap means the circuit is not expressive enough, the optimiser has not finished, or it is stuck in a local minimum. Try a new random start.</p>
          </div>
        </div>
      )}

      {tab === "depth" && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted max-w-3xl">Uses the model, size and parameter chosen on the VQE tab ({model.name}, {nq} qubits, {model.param} {par.toFixed(2)}). For each depth the optimiser runs from 4 random starts for 250 steps and keeps the best energy.</p>
          <button disabled={busy} onClick={runDepth} className="rounded-full border border-quantum text-quantum px-4 py-1.5 text-sm hover:bg-quantum-50 disabled:opacity-50">{busy ? "Running…" : "Run the comparison"}</button>
          {depth && (
            <div className="overflow-x-auto"><table className="text-sm min-w-[420px]"><thead><tr><th className="py-1 pr-4 text-left text-xs text-ink-soft font-normal">Layers</th><th className="py-1 pr-4 text-left text-xs text-ink-soft font-normal">Parameters</th><th className="py-1 pr-4 text-left text-xs text-ink-soft font-normal">Energy error</th></tr></thead>
              <tbody>{depth.map((d) => <tr key={d.L} className="border-t border-line"><td className="py-1.5 pr-4 font-mono text-xs text-ink-muted">{d.L}</td><td className="py-1.5 pr-4 font-mono text-xs text-ink-muted">{d.np}</td><td className="py-1.5 pr-4 font-mono text-xs text-ink-muted">{d.err.toFixed(5)}</td></tr>)}</tbody></table></div>
          )}
          <p className="text-xs text-ink-soft">More layers give the circuit more freedom, so the best reachable error should fall, but the optimiser may still miss it. A result that does not improve with depth is a real feature of these methods, not a bug.</p>
        </div>
      )}

      {tab === "cost" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-ink">QAOA on a complete graph</p>
            <Slider label="Nodes (qubits)" value={cn} min={3} max={12} step={1} onChange={setCn} />
            <Slider label="Layers p" value={cp} min={1} max={6} step={1} onChange={setCp} />
            <div className="grid grid-cols-2 gap-2">
              <Stat k="Edges" v={`${edges}`} />
              <Stat k="Parameters (2p)" v={`${2 * cp}`} />
              <Stat k="Hadamards" v={`${cn}`} />
              <Stat k="ZZ interactions" v={`${edges * cp}`} />
              <Stat k="Mixer rotations" v={`${cn * cp}`} />
              <Stat k="Cuts to search by brute force" v={`${(2 ** (cn - 1)).toLocaleString()}`} />
            </div>
            <p className="text-xs text-ink-muted">Each ZZ interaction usually compiles to two CNOT gates, so the CNOT count is about {2 * edges * cp} on a device that connects every pair; limited connectivity adds more.</p>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-semibold text-ink">Memory to simulate n qubits exactly</p>
            <table className="text-sm w-full"><thead><tr><th className="py-1 pr-4 text-left text-xs text-ink-soft font-normal">Qubits</th><th className="py-1 pr-4 text-left text-xs text-ink-soft font-normal">Amplitudes</th><th className="py-1 text-left text-xs text-ink-soft font-normal">Memory at 16 bytes each</th></tr></thead>
              <tbody>{[10, 20, 30, 40, 50].map((n) => { const b = 16 * 2 ** n; const u = b >= 2 ** 50 ? `${(b / 2 ** 50).toFixed(0)} PiB` : b >= 2 ** 40 ? `${(b / 2 ** 40).toFixed(0)} TiB` : b >= 2 ** 30 ? `${(b / 2 ** 30).toFixed(0)} GiB` : b >= 2 ** 20 ? `${(b / 2 ** 20).toFixed(0)} MiB` : `${(b / 1024).toFixed(0)} KiB`; return <tr key={n} className="border-t border-line"><td className="py-1.5 pr-4 font-mono text-xs text-ink-muted">{n}</td><td className="py-1.5 pr-4 font-mono text-xs text-ink-muted">2^{n}</td><td className="py-1.5 font-mono text-xs text-ink-muted">{u}</td></tr>; })}</tbody></table>
            <p className="text-xs text-ink-muted">This is why the playground stops at 6 qubits for QAOA and 4 for VQE, and why classical simulation is a fair baseline for small instances.</p>
          </div>
        </div>
      )}
    </div>
  );
}
