"use client";

import { useMemo, useState } from "react";
import { blockadeEvolve, czGate, decayErrorFormula, blockadeRadius, pairShiftMHz, neighboursWithin, loadTail, allSurvive } from "../lib/quantum/rydberg";

type Tab = "blockade" | "gate" | "tradeoff" | "array";
const TABS: { id: Tab; label: string }[] = [
  { id: "blockade", label: "Blockade" },
  { id: "gate", label: "Controlled-phase gate" },
  { id: "tradeoff", label: "Speed and decay" },
  { id: "array", label: "Arrays and loading" },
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

function Blockade() {
  const [v, setV] = useState(10);
  const ts = useMemo(() => Array.from({ length: 101 }, (_, i) => (i * 12) / 100), []);
  const a = useMemo(() => blockadeEvolve(v, ts), [v, ts]);
  const free = useMemo(() => blockadeEvolve(0, ts), [ts]);
  const peak = Math.max(...a.rr);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Two atoms are driven together by one laser, resonant with the transition from the ground state to a Rydberg state. If both could be excited independently, each would oscillate at the Rabi frequency Ω. Rydberg atoms interact strongly, so the doubly excited state is shifted by an energy V. When V is much larger than Ω, the laser cannot reach it, and the pair oscillates between the ground state and the shared excitation at a faster rate, √2 Ω. Time is in units of 1/Ω.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`V / Ω = ${v}`, v, 0, 40, 1, setV)}</div>
      <Plot curves={[{ name: "P(both in ground state)", xs: ts, ys: a.gg, cls: "text-quantum" }, { name: "P(one excited, shared) dashed", xs: ts, ys: a.w, cls: "text-ink", dash: "6 4" }, { name: "P(both excited) dotted", xs: ts, ys: a.rr, cls: "text-ink-soft", dash: "2 3" }, { name: "Both excited with V = 0, no interaction (dash-dot)", xs: ts, ys: free.rr, cls: "text-quantum", dash: "8 3 2 3" }]} xTitle="time (units of 1/Ω)" yTitle="population" label="Populations of two driven atoms with interaction V" />
      <table className="text-sm"><tbody>
        <Row k="Collective Rabi frequency, large V" v={`${(Math.SQRT2).toFixed(4)} Ω`} note="the factor √2 is the signature of the blockade" />
        <Row k="Highest probability of both excited" v={peak.toFixed(4)} note="small when V is much larger than Ω" />
        <Row k="First time the shared state is fullest" v={`${(ts[a.w.indexOf(Math.max(...a.w.slice(0, 50)))]).toFixed(2)} / Ω`} note="for large V this is π / (√2 Ω) = 2.22 / Ω" />
      </tbody></table>
      <p className="text-xs text-ink-soft">The two atoms are treated as identical and driven equally, so only three states matter. The dash-dot line is the V = 0 case, where both atoms oscillate on their own and the pair is often doubly excited.</p>
    </div>
  );
}

function Gate() {
  const [om, setOm] = useState(2), [vv, setVv] = useState(50), [tau, setTau] = useState(100), [amp, setAmp] = useState(0), [det, setDet] = useState(0);
  const p = { omegaMHz: om, vMHz: vv, tauUs: tau, ampErr: amp / 100, detMHz: det };
  const r = useMemo(() => czGate(p), [om, vv, tau, amp, det]);
  const dec = useMemo(() => czGate({ ...p, vMHz: 1e5 }), [om, tau, amp, det]);
  const blk = useMemo(() => czGate({ ...p, tauUs: 1e9 }), [om, vv, amp, det]);
  const names = ["00", "01", "10", "11"];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The standard blockade gate has three pulses on the qubit state |1⟩ and the Rydberg state: a π pulse on the control atom, a 2π pulse on the target atom, and a second π pulse on the control. Every input state acquires a sign except |00⟩, which is untouched, and the result is the ideal operation diag(1, −1, −1, −1), a controlled-Z gate up to single-qubit phases. If both atoms are in |1⟩, the control sits in the Rydberg state during the target pulse and, if V is large, blocks it. Imperfect blockade, decay of the Rydberg state, and pulse errors spoil the signs.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Ω/2π = ${om} MHz`, om, 0.5, 20, 0.5, setOm)}{slider(`V/2π = ${vv} MHz`, vv, 1, 300, 1, setVv)}{slider(`Rydberg lifetime = ${tau} µs`, tau, 10, 500, 10, setTau)}{slider(`Rabi amplitude error = ${amp}%`, amp, -5, 5, 0.5, setAmp)}{slider(`Detuning error = ${det} MHz`, det, -0.5, 0.5, 0.05, setDet)}</div>
      <table className="text-sm"><tbody>
        <Row k="Gate fidelity" v={r.fidelity.toFixed(5)} note="average over inputs, with loss from the computational space counted as error" />
        <Row k="Gate error" v={(1 - r.fidelity).toExponential(2)} />
        <Row k="Gate time" v={`${r.gateTimeUs.toFixed(2)} µs`} note="4π / Ω" />
        <Row k="Error from decay alone (perfect blockade)" v={(1 - dec.fidelity).toExponential(2)} note={`formula 7π/(4Ωτ) = ${decayErrorFormula(om, tau).toExponential(2)}, pulse errors excluded`} />
        <Row k="Error from imperfect blockade alone (no decay)" v={(1 - blk.fidelity).toExponential(2)} />
      </tbody></table>
      <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Input</th><th className="py-1 pr-3 font-normal">Probability to stay in the qubit space</th><th className="py-1 pr-3 font-normal">Phase error (degrees)</th></tr></thead><tbody>{r.diag.map((z, i) => <tr key={i} className="border-t border-line"><td className="py-1 pr-3 font-mono">|{names[i]}⟩</td><td className="py-1 pr-3 font-mono">{r.stay[i].toFixed(5)}</td><td className="py-1 pr-3 font-mono">{((Math.atan2(z.im, z.re) * 180) / Math.PI).toFixed(2)}</td></tr>)}</tbody></table></div>
      <p className="text-xs text-ink-soft">Model: each atom has states |0⟩, |1⟩ and a Rydberg state, with only |1⟩ and the Rydberg state coupled. Decay is a loss out of the model space. Doppler shifts, laser phase noise, motion, and decay into other Rydberg states are not included. The lifetime is a slider, and no value is claimed for any real state.</p>
    </div>
  );
}

function Tradeoff() {
  const [vv, setVv] = useState(50), [tau, setTau] = useState(100);
  const oms = useMemo(() => Array.from({ length: 41 }, (_, i) => Math.pow(10, -0.5 + (i * 2) / 40)), []);
  const rows = useMemo(() => oms.map((o) => ({ o, tot: 1 - czGate({ omegaMHz: o, vMHz: vv, tauUs: tau }).fidelity, dec: 1 - czGate({ omegaMHz: o, vMHz: 1e5, tauUs: tau }).fidelity, blk: 1 - czGate({ omegaMHz: o, vMHz: vv, tauUs: 1e9 }).fidelity })), [oms, vv, tau]);
  const cl = (x: number) => Math.min(1, Math.max(x, 1e-6));
  const best = rows.reduce((a, b) => (b.tot < a.tot ? b : a));
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A faster gate spends less time in the short-lived Rydberg state, so decay costs less. But a stronger laser makes the blockade less effective, because the blockade needs V much larger than Ω. For a fixed interaction V there is therefore a best Rabi frequency. The curves below are the simulated error of the three-pulse gate, with the decay-only and blockade-only parts shown separately.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`V/2π = ${vv} MHz`, vv, 5, 300, 5, setVv)}{slider(`Rydberg lifetime = ${tau} µs`, tau, 10, 500, 10, setTau)}</div>
      <Plot curves={[{ name: "Total error", xs: rows.map((r) => Math.log10(r.o)), ys: rows.map((r) => cl(r.tot)), cls: "text-quantum" }, { name: "Decay only (dashed)", xs: rows.map((r) => Math.log10(r.o)), ys: rows.map((r) => cl(r.dec)), cls: "text-ink", dash: "6 4" }, { name: "Imperfect blockade only (dotted)", xs: rows.map((r) => Math.log10(r.o)), ys: rows.map((r) => cl(r.blk)), cls: "text-ink-soft", dash: "2 3" }]} xTitle="log10 of Ω/2π in MHz" yTitle="gate error (log)" label="Gate error against Rabi frequency" yMin={1e-6} yMax={1} logy />
      <table className="text-sm"><tbody>
        <Row k="Best Rabi frequency on this grid" v={`${best.o.toFixed(2)} MHz`} />
        <Row k="Error there" v={best.tot.toExponential(2)} />
        <Row k="Gate time there" v={`${(2 / best.o).toFixed(2)} µs`} note="4π/Ω = 2 / (Ω/2π)" />
        <Row k="Ratio V / Ω there" v={(vv / best.o).toFixed(1)} />
      </tbody></table>
      <p className="text-xs text-ink-soft">The grid has 41 Rabi frequencies from 0.3 to 30 MHz, and the floor of the plot is 10⁻⁶. The simulation excludes laser noise and motion, so the minimum is a lower bound within this model.</p>
    </div>
  );
}

function ArrayTab() {
  const [c6, setC6] = useState(500), [om, setOm] = useState(2), [sp, setSp] = useState(5);
  const [need, setNeed] = useState(100), [p, setP] = useState(0.5), [surv, setSurv] = useState(0.995);
  const R = blockadeRadius(c6, om), v = pairShiftMHz(c6, sp), nb = neighboursWithin(sp, R);
  const sites = useMemo(() => Array.from({ length: 41 }, (_, i) => Math.round(need * (1 + (i * 2) / 40))), [need]);
  const tail = useMemo(() => sites.map((m) => loadTail(m, p, need)), [sites, p, need]);
  const m95 = sites.find((m, i) => tail[i] >= 0.95);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Neutral atoms are held in an array of optical tweezers, tightly focused laser spots. The blockade radius is the distance within which two atoms cannot both be excited by the laser, R = (C₆/ħΩ)^(1/6), and it sets which atoms can interact. Loading is random: each tweezer captures an atom with some probability, and a camera image tells which are filled, after which atoms are moved to make a full array. This tab does the arithmetic for both.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`C₆/h = ${c6} GHz·µm⁶ (example)`, c6, 100, 2000, 50, setC6)}{slider(`Ω/2π = ${om} MHz`, om, 0.5, 20, 0.5, setOm)}{slider(`Lattice spacing = ${sp} µm`, sp, 2, 10, 0.5, setSp)}</div>
      <table className="text-sm"><tbody>
        <Row k="Blockade radius" v={`${R.toFixed(2)} µm`} note="(C₆/ħΩ)^(1/6), this page's arithmetic" />
        <Row k="Interaction V between neighbours" v={`${v.toFixed(2)} MHz`} note="C₆ / a⁶" />
        <Row k="V / Ω for neighbours" v={(v / om).toFixed(1)} note="should be much larger than 1 for a good blockade" />
        <Row k="Neighbours inside the radius on a square lattice" v={`${nb}`} note="atoms that one laser pulse cannot excite together with a given atom" />
      </tbody></table>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Atoms needed = ${need}`, need, 10, 400, 10, setNeed)}{slider(`Loading probability = ${p.toFixed(2)}`, p, 0.3, 0.9, 0.05, setP)}{slider(`Survival per atom per image = ${surv.toFixed(3)}`, surv, 0.95, 1, 0.001, setSurv)}</div>
      <Plot curves={[{ name: "Probability that enough traps load", xs: sites, ys: tail, cls: "text-quantum" }]} xTitle="number of tweezers" yTitle="probability" label="Probability that enough tweezers are loaded" />
      <table className="text-sm"><tbody>
        <Row k="Mean atoms loaded with as many tweezers as atoms needed" v={`${(need * p).toFixed(0)} of ${need}`} />
        <Row k="Tweezers for 95% chance of enough atoms, on this grid" v={m95 ? `${m95}` : "not reached on this grid (three times the number needed)"} />
        <Row k="Probability that all atoms survive one image" v={allSurvive(need, surv).toFixed(3)} note="survival to the power of the number of atoms" />
      </tbody></table>
      <p className="text-xs text-ink-soft">The C₆ value is an example, not the value of any particular Rydberg state. It rises steeply with the Rydberg level, roughly as the eleventh power of the principal quantum number according to the Saffman–Walker–Mølmer review. Loading is modelled as independent traps with one probability, and survival as independent atoms. The dictionary page on Rydberg blockade and the blockade-radius calculator on this site give more.</p>
    </div>
  );
}

export default function NeutralAtomLab({ initial = "blockade" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "blockade" && <Blockade />}
      {tab === "gate" && <Gate />}
      {tab === "tradeoff" && <Tradeoff />}
      {tab === "array" && <ArrayTab />}
    </div>
  );
}
