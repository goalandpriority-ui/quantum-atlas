"use client";

import { useMemo, useState } from "react";
import {
  blochToRho, rhoToBloch, purity, entropy, eigenvalues, ensemble, KETS, partialTrace, multiQubitState, fidelity, traceDistance, type NamedState,
} from "../lib/quantum/density";
import type { CM } from "../lib/quantum/linalg";

type Tab = "qubit" | "ensembles" | "subsystems" | "distance";
const TABS: { id: Tab; label: string }[] = [
  { id: "qubit", label: "One qubit" },
  { id: "ensembles", label: "Same state, different ensembles" },
  { id: "subsystems", label: "Subsystems" },
  { id: "distance", label: "Fidelity and distance" },
];

const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const num = (x: number) => (Math.abs(x) < 5e-10 ? "0" : x.toFixed(4));
const cx = (re: number, im: number) => (Math.abs(im) < 5e-10 ? num(re) : `${num(re)}${im < 0 ? " − " : " + "}${num(Math.abs(im))}i`);

function MatrixView({ m, label }: { m: CM; label: string }) {
  return (
    <div className="text-xs">
      <p className="text-ink-soft mb-1">{label}</p>
      <table className="font-mono border border-line rounded"><tbody>
        {Array.from({ length: m.n }, (_, i) => (
          <tr key={i}>{Array.from({ length: m.n }, (_, j) => <td key={j} className="px-2 py-0.5 text-right whitespace-nowrap">{cx(m.re[i * m.n + j], m.im[i * m.n + j])}</td>)}</tr>
        ))}
      </tbody></table>
    </div>
  );
}

function Disc({ pts, label }: { pts: { x: number; z: number; cls: string; name: string }[]; label: string }) {
  const R = 70, C = 90;
  return (
    <svg viewBox="0 0 180 180" className="w-44 h-44" role="img" aria-label={label}>
      <circle cx={C} cy={C} r={R} fill="none" stroke="currentColor" className="text-line" />
      <line x1={C - R} x2={C + R} y1={C} y2={C} stroke="currentColor" className="text-line" strokeDasharray="3 3" />
      <line x1={C} x2={C} y1={C - R} y2={C + R} stroke="currentColor" className="text-line" strokeDasharray="3 3" />
      <text x={C} y={12} textAnchor="middle" fontSize={9} fill="currentColor" className="text-ink-soft">|0⟩</text>
      <text x={C} y={176} textAnchor="middle" fontSize={9} fill="currentColor" className="text-ink-soft">|1⟩</text>
      <text x={C + R + 4} y={C + 3} fontSize={9} fill="currentColor" className="text-ink-soft">+x</text>
      {pts.map((p, i) => (
        <g key={i}><line x1={C} y1={C} x2={C + p.x * R} y2={C - p.z * R} stroke="currentColor" className={p.cls} strokeWidth={1.5} /><circle cx={C + p.x * R} cy={C - p.z * R} r={3.5} fill="currentColor" className={p.cls} /></g>
      ))}
    </svg>
  );
}

// ------------------------------------------------------------------ one qubit

function OneQubit() {
  const [r, setR] = useState(0.8);
  const [th, setTh] = useState(60);
  const [ph, setPh] = useState(30);
  const v = useMemo(() => { const t = (th * Math.PI) / 180, p = (ph * Math.PI) / 180; return [r * Math.sin(t) * Math.cos(p), r * Math.sin(t) * Math.sin(p), r * Math.cos(t)] as [number, number, number]; }, [r, th, ph]);
  const rho = useMemo(() => blochToRho(v[0], v[1], v[2]), [v]);
  const ev = eigenvalues(rho);
  const preset = (a: number, t: number, p: number) => { setR(a); setTh(t); setPh(p); };
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">A qubit state is a 2×2 matrix ρ = (I + x X + y Y + z Z)/2 with a Bloch vector (x, y, z) of length at most 1. Length 1 is a pure state, shorter is mixed, and 0 is the maximally mixed state I/2. Purity and entropy are read from the matrix.</p>
      <div className="flex flex-wrap gap-2 mb-3 text-xs">
        <button className={btn} onClick={() => preset(1, 0, 0)}>|0⟩</button>
        <button className={btn} onClick={() => preset(1, 90, 0)}>|+⟩</button>
        <button className={btn} onClick={() => preset(1, 90, 90)}>|+i⟩</button>
        <button className={btn} onClick={() => preset(0.5, 0, 0)}>Half mixed toward |0⟩</button>
        <button className={btn} onClick={() => preset(0, 0, 0)}>Maximally mixed</button>
      </div>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Length r = {r.toFixed(2)}<input type="range" min={0} max={1} step={0.01} value={r} onChange={(e) => setR(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Polar angle θ = {th}°<input type="range" min={0} max={180} value={th} onChange={(e) => setTh(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Azimuth φ = {ph}°<input type="range" min={0} max={360} value={ph} onChange={(e) => setPh(Number(e.target.value))} /></label>
      </div>
      <div className="grid md:grid-cols-3 gap-4 items-start">
        <div><MatrixView m={rho} label="Density matrix ρ" /><p className="text-xs text-ink-soft mt-2">Bloch vector ({v.map((x) => x.toFixed(3)).join(", ")}). Check: reading it back from ρ gives ({rhoToBloch(rho).map((x) => x.toFixed(3)).join(", ")}).</p></div>
        <div className="rounded-xl border border-line p-3 text-xs">
          <p>Eigenvalues: <span className="font-mono text-ink">{ev.map((x) => x.toFixed(4)).join(", ")}</span> = (1 ± r)/2</p>
          <p>Purity Tr ρ²: <span className="font-mono text-ink">{purity(rho).toFixed(4)}</span> = (1 + r²)/2</p>
          <p>Von Neumann entropy: <span className="font-mono text-ink">{entropy(rho).toFixed(4)}</span> bits</p>
          <p className="text-ink-soft mt-2">{r > 0.9999 ? "Pure state: purity 1, entropy 0." : r < 0.0001 ? "Maximally mixed: purity 1/2, entropy 1 bit." : "Mixed state: inside the Bloch ball."}</p>
        </div>
        <Disc label="Bloch vector in the x-z plane" pts={[{ x: v[0], z: v[2], cls: "text-quantum", name: "state" }]} />
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ ensembles

function Ensembles() {
  const [r, setR] = useState(0.6);
  const [ang, setAng] = useState(40);
  const base: [number, number, number] = [0, 0, r];
  const rho = blochToRho(0, 0, r);
  // chord through the Bloch vector (0,0,r) in direction d in the x-z plane
  const a = (ang * Math.PI) / 180, d = [Math.sin(a), 0, Math.cos(a)];
  const bq = base[2] * d[2], disc = Math.sqrt(Math.max(0, bq * bq - (r * r - 1)));
  const t1 = -bq - disc, t2 = -bq + disc;
  const n1: [number, number, number] = [t1 * d[0], 0, r + t1 * d[2]], n2: [number, number, number] = [t2 * d[0], 0, r + t2 * d[2]];
  const p = t2 / (t2 - t1);
  const k = (n: [number, number, number]) => { const t = Math.acos(Math.max(-1, Math.min(1, n[2]))); return { re: [Math.cos(t / 2), Math.sin(t / 2) * (n[0] < 0 ? -1 : 1)], im: [0, 0] }; };
  const chord = ensemble([p, 1 - p], [k(n1), k(n2)]);
  const diff = Math.max(...chord.re.map((x, i) => Math.abs(x - rho.re[i])), ...chord.im.map((x, i) => Math.abs(x - rho.im[i])));
  const half = { z: ensemble([0.5, 0.5], [KETS.zero, KETS.one]), x: ensemble([0.5, 0.5], [KETS.plus, KETS.minus]), y: ensemble([0.5, 0.5], [KETS.plusI, KETS.minusI]) };
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">A density matrix does not remember how it was prepared. Different mixtures of pure states can give exactly the same ρ, and no measurement can tell them apart. The top row shows three equal mixtures that all equal I/2. The lower part decomposes one mixed state as two pure states along a chord of the Bloch ball. Change the chord angle and the weights change, but ρ does not.</p>
      <div className="grid md:grid-cols-3 gap-4 mb-5">
        <MatrixView m={half.z} label="50% |0⟩ and 50% |1⟩" />
        <MatrixView m={half.x} label="50% |+⟩ and 50% |−⟩" />
        <MatrixView m={half.y} label="50% |+i⟩ and 50% |−i⟩" />
      </div>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Mixed state, Bloch length r = {r.toFixed(2)} along z<input type="range" min={0.05} max={0.95} step={0.01} value={r} onChange={(e) => setR(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Chord direction = {ang}°<input type="range" min={0} max={89} value={ang} onChange={(e) => setAng(Number(e.target.value))} /></label>
      </div>
      <div className="grid md:grid-cols-3 gap-4 items-start">
        <MatrixView m={rho} label="Target ρ" />
        <div className="rounded-xl border border-line p-3 text-xs">
          <p>Pure state A at ({n1[0].toFixed(3)}, 0, {n1[2].toFixed(3)}), weight <span className="font-mono text-ink">{p.toFixed(4)}</span></p>
          <p>Pure state B at ({n2[0].toFixed(3)}, 0, {n2[2].toFixed(3)}), weight <span className="font-mono text-ink">{(1 - p).toFixed(4)}</span></p>
          <p className="mt-2">Largest difference between the mixture and ρ: <span className="font-mono text-ink">{diff.toExponential(1)}</span></p>
          <p className="text-ink-soft mt-2">At 0° the chord is the z axis and the ensemble is |0⟩ and |1⟩. Other angles give other pure-state pairs for the same matrix.</p>
        </div>
        <Disc label="Chord of two pure states through the mixed state" pts={[{ x: n1[0], z: n1[2], cls: "text-ink-soft", name: "A" }, { x: n2[0], z: n2[2], cls: "text-ink-soft", name: "B" }, { x: 0, z: r, cls: "text-quantum", name: "mixed" }]} />
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ subsystems

const STATE_LABEL: Record<NamedState, string> = { bell: "Bell or GHZ state", ghz: "GHZ state", w: "W state", product: "Product state |0…0⟩", mixed: "Maximally mixed", cluster: "" };
function Subsystems() {
  const [kind, setKind] = useState<NamedState>("ghz");
  const [nq, setNq] = useState(3);
  const [keep, setKeep] = useState<number[]>([0]);
  const rho = useMemo(() => multiQubitState(kind, nq), [kind, nq]);
  const kk = keep.filter((q) => q < nq);
  const red = kk.length ? partialTrace(rho, nq, kk) : null;
  const subsets = useMemo(() => {
    const out: { s: number[]; pur: number; ent: number }[] = [];
    for (let m = 1; m < (1 << nq) - 1; m++) { const s = Array.from({ length: nq }, (_, i) => i).filter((i) => (m >> i) & 1); const r = partialTrace(rho, nq, s); out.push({ s, pur: purity(r), ent: entropy(r) }); }
    return out;
  }, [rho, nq]);
  const toggle = (q: number) => setKeep((k) => (k.includes(q) ? k.filter((x) => x !== q) : [...k, q]));
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Ignoring part of a system turns a pure state into a mixed one, and how mixed the part is measures how entangled it is with the rest. Choose a state and the qubits to keep. The reduced state is found by the partial trace. For a pure whole, a mixed part means entanglement.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">State<select className={sel} value={kind} onChange={(e) => setKind(e.target.value as NamedState)}>{(["ghz", "w", "product", "mixed"] as NamedState[]).map((k) => <option key={k} value={k}>{k === "ghz" ? "GHZ state" : STATE_LABEL[k]}</option>)}</select></label>
        <label className="flex flex-col gap-1">Qubits<select className={sel} value={nq} onChange={(e) => { setNq(Number(e.target.value)); setKeep([0]); }}>{[2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
        <div className="flex gap-2 items-center">Keep: {Array.from({ length: nq }, (_, q) => <label key={q} className="flex items-center gap-1"><input type="checkbox" checked={kk.includes(q)} onChange={() => toggle(q)} />q{q}</label>)}</div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 items-start">
        <div className="rounded-xl border border-line p-3 text-xs">
          {red ? (<>
            <p>Kept qubits: {kk.map((q) => `q${q}`).join(", ")}</p>
            <p>Purity of the reduced state: <span className="font-mono text-ink">{purity(red).toFixed(4)}</span></p>
            <p>Entropy: <span className="font-mono text-ink">{entropy(red).toFixed(4)}</span> bits</p>
            <p>Eigenvalues: <span className="font-mono text-ink">{eigenvalues(red).map((x) => x.toFixed(4)).join(", ")}</span></p>
            {red.n <= 4 && <div className="mt-2"><MatrixView m={red} label="Reduced density matrix" /></div>}
          </>) : <p>Select at least one qubit.</p>}
        </div>
        <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
          <table className="w-full font-mono"><thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">Kept</th><th className="font-normal">Purity</th><th className="font-normal">Entropy</th></tr></thead>
            <tbody>{subsets.map((r) => <tr key={r.s.join("")} className="border-t border-line"><td>{r.s.map((q) => `q${q}`).join(" ")}</td><td>{r.pur.toFixed(4)}</td><td>{r.ent.toFixed(4)}</td></tr>)}</tbody></table>
          <p className="text-ink-soft mt-2 font-sans">For the three-qubit GHZ state every proper part has purity 1/2, and for the three-qubit W state every one-qubit or two-qubit part has purity 5/9.</p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ distance

function Distance() {
  const [a, setA] = useState({ r: 1, th: 0, ph: 0 });
  const [b, setB] = useState({ r: 1, th: 60, ph: 0 });
  const vec = (s: { r: number; th: number; ph: number }): [number, number, number] => { const t = (s.th * Math.PI) / 180, p = (s.ph * Math.PI) / 180; return [s.r * Math.sin(t) * Math.cos(p), s.r * Math.sin(t) * Math.sin(p), s.r * Math.cos(t)]; };
  const va = vec(a), vb = vec(b);
  const ra = blochToRho(va[0], va[1], va[2]), rb = blochToRho(vb[0], vb[1], vb[2]);
  const F = fidelity(ra, rb), T = traceDistance(ra, rb);
  const dist = Math.hypot(va[0] - vb[0], va[1] - vb[1], va[2] - vb[2]);
  const ctl = (s: typeof a, set: (x: typeof a) => void, name: string) => (
    <div className="rounded-xl border border-line p-3 text-xs space-y-2">
      <p className="text-ink">{name}</p>
      <label className="flex flex-col gap-1">Length r = {s.r.toFixed(2)}<input type="range" min={0} max={1} step={0.01} value={s.r} onChange={(e) => set({ ...s, r: Number(e.target.value) })} /></label>
      <label className="flex flex-col gap-1">Polar angle θ = {s.th}°<input type="range" min={0} max={180} value={s.th} onChange={(e) => set({ ...s, th: Number(e.target.value) })} /></label>
      <label className="flex flex-col gap-1">Azimuth φ = {s.ph}°<input type="range" min={0} max={360} value={s.ph} onChange={(e) => set({ ...s, ph: Number(e.target.value) })} /></label>
    </div>
  );
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Two measures of how close two states are. The fidelity F is 1 for equal states, and the trace distance T is 0 for equal states and 1 for perfectly distinguishable ones. T is the largest difference in outcome probabilities any measurement can show. They are tied by 1 − √F ≤ T ≤ √(1 − F). For qubits T is half the distance between the Bloch vectors.</p>
      <div className="grid md:grid-cols-3 gap-4 items-start">
        {ctl(a, setA, "State A")}
        {ctl(b, setB, "State B")}
        <div className="rounded-xl border border-line p-3 text-xs">
          <p>Fidelity F: <span className="font-mono text-ink">{F.toFixed(5)}</span></p>
          <p>Trace distance T: <span className="font-mono text-ink">{T.toFixed(5)}</span></p>
          <p>Bloch distance / 2: <span className="font-mono text-ink">{(dist / 2).toFixed(5)}</span></p>
          <p className="mt-2">Bounds: <span className="font-mono text-ink">{(1 - Math.sqrt(F)).toFixed(4)} ≤ T ≤ {Math.sqrt(Math.max(0, 1 - F)).toFixed(4)}</span></p>
          <p className="text-ink-soft mt-2">For two pure states T = √(1 − F), the upper bound. For commuting states the lower bound can be reached.</p>
          <Disc label="Two Bloch vectors in the x-z plane" pts={[{ x: va[0], z: va[2], cls: "text-quantum", name: "A" }, { x: vb[0], z: vb[2], cls: "text-ink", name: "B" }]} />
        </div>
      </div>
    </div>
  );
}

export default function DensityMatrixLab({ initial = "qubit" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "qubit" && <OneQubit />}
      {tab === "ensembles" && <Ensembles />}
      {tab === "subsystems" && <Subsystems />}
      {tab === "distance" && <Distance />}
    </div>
  );
}
