"use client";

import { useMemo, useState } from "react";
import { mziProb, mziVisibility, nsGate, czPost, allPhotonsSurvive, expectedTries } from "../lib/quantum/photonic";

type Tab = "mzi" | "ns" | "cz" | "loss";
const TABS: { id: Tab; label: string }[] = [
  { id: "mzi", label: "Interferometer qubit" },
  { id: "ns", label: "Nonlinear-sign gate" },
  { id: "cz", label: "Two-photon gate" },
  { id: "loss", label: "Loss and resources" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
function f2(x: number) { return Math.abs(x) >= 1000 ? x.toFixed(0) : Math.abs(x) < 0.01 && x !== 0 ? x.toExponential(0) : x.toFixed(2); }
type Curve = { name: string; xs: number[]; ys: number[]; cls: string; dash?: string };
type Dots = { xs: number[]; ys: number[]; cls: string };
function Plot({ curves, dots, xTitle, yTitle, label, yMin = 0, yMax = 1, logy }: { curves: Curve[]; dots?: Dots; xTitle: string; yTitle: string; label: string; yMin?: number; yMax?: number; logy?: boolean }) {
  const W = 560, H = 230, L = 52, R = 12, T = 10, B = 34;
  const xAll = curves.flatMap((c) => c.xs);
  const x0 = Math.min(...xAll), x1 = Math.max(...xAll);
  const fy = (y: number) => (logy ? Math.log10(Math.max(y, 1e-9)) : y);
  const a = fy(yMin), b = fy(yMax);
  const px = (x: number) => L + ((x - x0) / (x1 - x0 || 1)) * (W - L - R), py = (y: number) => T + (1 - (fy(y) - a) / (b - a)) * (H - T - B);
  const yt = logy ? [yMin, Math.sqrt(yMin * yMax), yMax] : [yMin, (yMin + yMax) / 2, yMax];
  const xt = [0, 0.25, 0.5, 0.75, 1].map((q) => x0 + q * (x1 - x0));
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label={label}>
        {yt.map((t, i) => <g key={i}><line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="stroke-current text-line" /><text x={L - 6} y={py(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{logy ? t.toExponential(0) : t.toFixed(2)}</text></g>)}
        {xt.map((t, i) => <text key={i} x={px(t)} y={H - 16} textAnchor="middle" className="fill-current text-ink-soft" fontSize="11">{f2(t)}</text>)}
        {curves.map((c) => <polyline key={c.name} fill="none" strokeWidth="2" strokeDasharray={c.dash} className={`stroke-current ${c.cls}`} points={c.xs.map((x, i) => `${px(x)},${py(c.ys[i])}`).join(" ")} />)}
        {dots && dots.xs.map((x, i) => <circle key={i} cx={px(x)} cy={py(dots.ys[i])} r="3" className={`fill-current ${dots.cls}`} />)}
        <text x={W / 2} y={H - 2} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">{xTitle}</text>
        <text x={12} y={H / 2} transform={`rotate(-90 12 ${H / 2})`} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">{yTitle}</text>
      </svg>
      <p className="text-xs text-ink-soft mt-1">{curves.map((c) => c.name).join(". ")}{dots ? ". Dots: simulated data." : ""}</p>
    </div>
  );
}

function Row({ k, v, note }: { k: string; v: string; note?: string }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;

function Mzi() {
  const [r1, setR1] = useState(0.5), [r2, setR2] = useState(0.5), [loss, setLoss] = useState(1);
  const xs = useMemo(() => Array.from({ length: 73 }, (_, i) => (i * 2 * Math.PI) / 72), []);
  const ys = useMemo(() => xs.map((x) => mziProb(r1, r2, x)), [xs, r1, r2]);
  const vis = mziVisibility(r1, r2);
  const hi = Math.max(...ys), lo = Math.min(...ys);
  const thru = Math.pow(1 - loss / 100, 3);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">In a dual-rail qubit one photon sits in one of two paths: path 0 is the state |0⟩ and path 1 is |1⟩. A beam splitter mixes the two paths, a phase shifter changes the relative phase, and a second beam splitter mixes them again. This Mach–Zehnder interferometer rotates the qubit, and its output depends on the phase. With two perfect 50:50 beam splitters, the photon can be switched fully from one path to the other. Real beam splitters are not exactly 50:50.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`First splitter reflectivity = ${r1.toFixed(2)}`, r1, 0.05, 0.95, 0.01, setR1)}{slider(`Second splitter reflectivity = ${r2.toFixed(2)}`, r2, 0.05, 0.95, 0.01, setR2)}{slider(`Loss per component = ${loss}%`, loss, 0, 5, 0.5, setLoss)}</div>
      <Plot curves={[{ name: "Probability that the photon leaves in path 1", xs, ys, cls: "text-quantum" }]} xTitle="phase (radians)" yTitle="probability" label="Mach-Zehnder output probability against phase" />
      <table className="text-sm"><tbody>
        <Row k="Highest output probability" v={hi.toFixed(4)} />
        <Row k="Lowest output probability" v={lo.toFixed(4)} note="zero means the photon can be fully switched off" />
        <Row k="Fringe visibility" v={vis.toFixed(4)} note="(max − min) / (max + min)" />
        <Row k="Probability that the photon survives three components" v={thru.toFixed(4)} note="two splitters and one phase shifter, equal loss each" />
      </tbody></table>
      <p className="text-xs text-ink-soft">Single photon, ideal detectors. Loss is a probability of losing the photon at each component, and it reduces the signal without changing the fringes. Photon sources, detectors and the stability of the phase are not modelled.</p>
    </div>
  );
}

function Ns() {
  const [a0, setA0] = useState(0.6), [a1, setA1] = useState(0.8), [a2, setA2] = useState(0.5), [d, setD] = useState(0);
  const r = nsGate([a0, a1, a2], d);
  const nrm = Math.hypot(a0, a1, a2) || 1;
  const ds = useMemo(() => Array.from({ length: 61 }, (_, i) => -0.3 + (i * 0.6) / 60), []);
  const fid = useMemo(() => ds.map((x) => nsGate([a0, a1, a2], x).fidelity), [ds, a0, a1, a2]);
  const suc = useMemo(() => ds.map((x) => nsGate([a0, a1, a2], x).success), [ds, a0, a1, a2]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The nonlinear-sign gate is the key piece of the Knill–Laflamme–Milburn scheme. It acts on a light mode that holds 0, 1 or 2 photons and flips the sign of the 2-photon part. The mode is mixed on a three-mode network with an extra single photon and an empty mode, and the gate has worked when the detectors see exactly one photon in the first extra mode and none in the other. That event happens with probability 1/4, and when it does, the signal mode is in the state c₀|0⟩ + c₁|1⟩ − c₂|2⟩.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`c₀ = ${a0.toFixed(2)}`, a0, 0, 1, 0.05, setA0)}{slider(`c₁ = ${a1.toFixed(2)}`, a1, 0, 1, 0.05, setA1)}{slider(`c₂ = ${a2.toFixed(2)}`, a2, 0, 1, 0.05, setA2)}{slider(`Component error angle = ${d.toFixed(2)} rad`, d, -0.3, 0.3, 0.01, setD)}</div>
      <table className="text-sm"><tbody>
        <Row k="Amplitude factors for 0, 1, 2 photons" v={r.factors.map((x) => x.toFixed(4)).join("  ")} note="ideal: 0.5, 0.5, −0.5" />
        <Row k="Success probability" v={r.success.toFixed(4)} note="ideal: 0.25 for every input" />
        <Row k="Input state (normalised)" v={[a0, a1, a2].map((x) => (x / nrm).toFixed(3)).join("  ")} />
        <Row k="Heralded output state" v={r.out.map((x) => x.toFixed(3)).join("  ")} note="ideal: same with the last sign flipped" />
        <Row k="Fidelity with the ideal output" v={r.fidelity.toFixed(6)} />
      </tbody></table>
      <div className="grid md:grid-cols-2 gap-4">
        <Plot curves={[{ name: "Fidelity of the heralded output", xs: ds, ys: fid, cls: "text-quantum" }]} xTitle="error angle (radians)" yTitle="fidelity" label="Fidelity against component error angle" yMin={Math.max(0, Math.min(...fid) - 0.01)} yMax={1} />
        <Plot curves={[{ name: "Success probability", xs: ds, ys: suc, cls: "text-ink" }]} xTitle="error angle (radians)" yTitle="probability" label="Success probability against component error angle" yMin={0} yMax={0.3} />
      </div>
      <p className="text-xs text-ink-soft">Ideal single-photon sources, perfect photon-number-resolving detectors and lossless components. The error angle rotates the two extra modes before the network. It is a simple stand-in for component error and is not a model of a particular device.</p>
    </div>
  );
}

function Cz() {
  const [v, setV] = useState(1), [T, setT] = useState(1 / 3), [att, setAtt] = useState(0);
  const attv = att === 0 ? Math.sqrt(T) : att;
  const r = czPost(T, attv, v);
  const vs = useMemo(() => Array.from({ length: 41 }, (_, i) => i / 40), []);
  const f1 = useMemo(() => vs.map((x) => czPost(1 / 3, Math.sqrt(1 / 3), x).fidelity), [vs]);
  const f2c = useMemo(() => vs.map((x) => czPost(T, attv, x).fidelity), [vs, T, attv]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Two dual-rail qubits are made to interact by overlapping the two |1⟩ paths on a beam splitter of transmissivity 1/3, with the two |0⟩ paths dimmed by the matching amount. Only events with one photon at each qubit are kept. The two photons interfere only when they are identical, and that interference puts the minus sign on |11⟩. Each of the four outcomes has amplitude 1/3 in size, so the gate works with probability 1/9, and the fidelity falls as the photons become distinguishable. The input is |+⟩|+⟩ and the target is the state with the sign of |11⟩ flipped.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Photon overlap v = ${v.toFixed(2)}`, v, 0, 1, 0.01, setV)}{slider(`Splitter transmissivity = ${T.toFixed(3)}`, T, 0.2, 0.5, 0.005, setT)}{slider(`Dimming amplitude = ${att === 0 ? "matched" : att.toFixed(2)}`, att, 0, 0.9, 0.01, setAtt)}</div>
      <table className="text-sm"><tbody>
        <Row k="Success probability" v={r.success.toFixed(4)} note="ideal: 1/9 = 0.1111 with identical photons" />
        <Row k="Fidelity with the ideal entangled state" v={r.fidelity.toFixed(4)} />
        <Row k="Amplitudes for 00, 01, 10, 11" v={r.amps.map((x) => x.toFixed(3)).join("  ")} note="ideal: 1/3, 1/3, 1/3, −1/3" />
        <Row k="Incoherent weight on |11⟩" v={r.incoherent11.toFixed(4)} note="zero for identical photons" />
      </tbody></table>
      <Plot curves={[{ name: "Ideal splitter and dimming", xs: vs, ys: f1, cls: "text-quantum" }, { name: "Chosen splitter and dimming (dashed)", xs: vs, ys: f2c, cls: "text-ink", dash: "6 4" }]} xTitle="photon overlap v" yTitle="fidelity" label="Fidelity against photon overlap" />
      <p className="text-xs text-ink-soft">For identical photons the closed form is checked by an explicit calculation with permanents. For partly distinguishable photons the lab uses a formula, F = (1 + v) / (2(2 − v)) at the ideal settings, that I derived and compared with a separate calculation that includes the photons&apos; internal states. This is one gate on one input state, and not a full process fidelity. Dark counts, detector efficiency and source brightness are not modelled.</p>
    </div>
  );
}

function Loss() {
  const [n, setN] = useState(10), [d, setD] = useState(10), [l, setL] = useState(1), [p, setP] = useState(0.25);
  const depths = useMemo(() => Array.from({ length: 50 }, (_, i) => i + 1), []);
  const curves = useMemo(() => [2, 10, 50].map((nn, a) => ({ name: `${nn} photons`, xs: depths, ys: depths.map((dd) => Math.max(1e-6, allPhotonsSurvive(nn, dd, l / 100))), cls: ["text-quantum", "text-ink", "text-ink-soft"][a], dash: [undefined, "6 4", "2 3"][a] })), [depths, l]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A photon that is lost is gone. In a photonic circuit every component has a small chance of losing the photon, and a circuit with many photons and many components needs all photons to survive. The other cost is that the gates succeed only some of the time. A heralded gate announces its failure, and you can try again, at the price of the extra photons and time. This tab does the arithmetic for both.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Photons = ${n}`, n, 2, 50, 1, setN)}{slider(`Components per photon path = ${d}`, d, 1, 50, 1, setD)}{slider(`Loss per component = ${l}%`, l, 0.1, 5, 0.1, setL)}{slider(`Gate success probability = ${p.toFixed(3)}`, p, 0.05, 1, 0.005, setP)}</div>
      <Plot curves={curves} xTitle="components each photon passes through" yTitle="probability that all survive (log)" label="Probability that all photons survive" yMin={1e-6} yMax={1} logy />
      <table className="text-sm"><tbody>
        <Row k="Probability that all photons survive" v={allPhotonsSurvive(n, d, l / 100).toExponential(2)} note="(1 − loss) to the power photons × components" />
        <Row k="Expected tries per heralded gate" v={expectedTries(p).toFixed(1)} note="1 / success probability" />
        <Row k="Probability that 10 gates in a row all succeed first time" v={Math.pow(p, 10).toExponential(2)} note="without heralding and repeating" />
        <Row k="Photons lost per 100 passes" v={(l).toFixed(1)} />
      </tbody></table>
      <p className="text-xs text-ink-soft">The survival probability assumes independent, equal loss at each component and ignores source and detector efficiency. Real schemes use heralding, extra photons and error correction to cope with loss, and the arithmetic here is only a measure of the scale of the problem.</p>
    </div>
  );
}

export default function PhotonicLab({ initial = "mzi" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "mzi" && <Mzi />}
      {tab === "ns" && <Ns />}
      {tab === "cz" && <Cz />}
      {tab === "loss" && <Loss />}
    </div>
  );
}
