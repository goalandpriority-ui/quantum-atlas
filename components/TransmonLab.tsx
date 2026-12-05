"use client";

import { useMemo, useState } from "react";
import { levels, spectrum, f01Approx, dispersionApprox, piPulseErrors, idleFidelity, twoPi } from "../lib/quantum/transmon";

type Tab = "spectrum" | "charge" | "drive" | "budget";
const TABS: { id: Tab; label: string }[] = [
  { id: "spectrum", label: "Energy levels" },
  { id: "charge", label: "Charge noise" },
  { id: "drive", label: "Drive and leakage" },
  { id: "budget", label: "Speed and decoherence" },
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

function Levels() {
  const [r, setR] = useState(50), [ec, setEc] = useState(0.3);
  const sp = useMemo(() => spectrum(r, 1), [r]);
  const xs = useMemo(() => Array.from({ length: 41 }, (_, i) => i / 40), []);
  const curves = useMemo(() => [0, 1, 2].map((m) => xs.map((x) => levels(r, 1, x, 3)[m])), [r, xs]);
  const lo = Math.min(...curves[0]), hi = Math.max(...curves[2]);
  const W = 560, H = 230, L = 52, R = 12, T = 10, B = 34, px = (v: number) => L + v * (W - L - R), py = (y: number) => T + (1 - (y - lo) / (hi - lo)) * (H - T - B);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A transmon is a Josephson junction shunted by a large capacitor. Its Hamiltonian is H = 4E<sub>C</sub>(n − n<sub>g</sub>)² − E<sub>J</sub> cos φ, where n counts Cooper pairs on the island and n<sub>g</sub> is a gate charge. The ratio E<sub>J</sub>/E<sub>C</sub> sets the regime. At small ratio the levels move strongly with n<sub>g</sub>. At large ratio they flatten, and the potential looks like a slightly anharmonic oscillator. Energies below are in units of E<sub>C</sub>.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`EJ / EC = ${r}`, r, 1, 100, 1, setR)}{slider(`EC = ${(1000 * ec).toFixed(0)} MHz`, ec, 0.1, 0.5, 0.01, setEc)}</div>
      <div className="grid md:grid-cols-2 gap-4 items-start">
        <div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-xl" role="img" aria-label="Lowest three energy levels against gate charge">
            {[lo, (lo + hi) / 2, hi].map((t) => <g key={t}><line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="stroke-current text-line" /><text x={L - 6} y={py(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{f2(t)}</text></g>)}
            {[0, 0.25, 0.5, 0.75, 1].map((t) => <text key={t} x={px(t)} y={H - 16} textAnchor="middle" className="fill-current text-ink-soft" fontSize="11">{t.toFixed(2)}</text>)}
            {curves.map((c, m) => <polyline key={m} fill="none" strokeWidth="2" className={`stroke-current ${m === 0 ? "text-quantum" : m === 1 ? "text-ink" : "text-ink-soft"}`} points={c.map((y, i) => `${px(xs[i])},${py(y)}`).join(" ")} />)}
            <text x={W / 2} y={H - 2} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">gate charge ng (units of 2e)</text>
            <text x={12} y={H / 2} transform={`rotate(-90 12 ${H / 2})`} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">energy / EC</text>
          </svg>
          <p className="text-xs text-ink-soft mt-1">Lowest three levels. Flat lines mean insensitivity to charge.</p>
        </div>
        <table className="text-sm"><tbody>
          <Row k="Qubit frequency f01" v={`${(sp.f01 * ec).toFixed(3)} GHz`} note={`${sp.f01.toFixed(3)} EC`} />
          <Row k="Leading-order estimate" v={`${(f01Approx(r, 1) * ec).toFixed(3)} GHz`} note="√(8 EJ EC) − EC" />
          <Row k="Anharmonicity α = f12 − f01" v={`${(1000 * sp.alpha * ec).toFixed(0)} MHz`} note={`${sp.alpha.toFixed(3)} EC; approaches −EC`} />
          <Row k="Relative anharmonicity |α| / f01" v={`${(100 * Math.abs(sp.alpha / sp.f01)).toFixed(1)}%`} />
          <Row k="Charge dispersion of f01" v={`${Math.abs(1000 * sp.disp01 * ec).toExponential(2)} MHz`} note="peak-to-peak over ng, exact diagonalisation" />
        </tbody></table>
      </div>
      <p className="text-xs text-ink-soft">The anharmonicity is what lets you address the 0-1 transition without driving 1-2. It must stay large enough for fast gates and the charge dispersion small enough for stable frequency. That tension fixes the usual range, EJ/EC of tens.</p>
    </div>
  );
}

function Charge() {
  const [ec, setEc] = useState(0.3);
  const rs = useMemo(() => Array.from({ length: 24 }, (_, i) => 4 + i * 4), []);
  const exact = useMemo(() => rs.map((r) => Math.abs(spectrum(r, 1).disp01) * 1000 * ec), [rs, ec]);
  const approx = useMemo(() => rs.map((r) => Math.abs(dispersionApprox(r, 1, 1) - dispersionApprox(r, 1, 0)) * 1000 * ec), [rs, ec]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Fluctuating offset charge moves the qubit along the n<sub>g</sub> axis of the previous tab, and the qubit frequency changes by up to the charge dispersion. The dispersion falls exponentially with √(E<sub>J</sub>/E<sub>C</sub>), which is why the transmon is called charge-insensitive. The price is a smaller relative anharmonicity.</p>
      <div className="flex gap-4 text-xs">{slider(`EC = ${(1000 * ec).toFixed(0)} MHz`, ec, 0.1, 0.5, 0.01, setEc)}</div>
      <Plot curves={[{ name: "Exact diagonalisation (MHz, log scale)", xs: rs, ys: exact, cls: "text-quantum" }, { name: "Large-ratio formula, as I recall it (dashed)", xs: rs, ys: approx, cls: "text-ink", dash: "5 4" }]} xTitle="EJ / EC" yTitle="peak-to-peak dispersion of f01 (MHz)" label="Charge dispersion against EJ over EC" yMin={1e-8} yMax={1e3} logy />
      <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">EJ / EC</th><th className="py-1 pr-3 font-normal">Exact (MHz)</th><th className="py-1 pr-3 font-normal">Formula (MHz)</th><th className="py-1 pr-3 font-normal">|α| / f01</th></tr></thead><tbody>{[10, 20, 30, 50, 80].map((r) => { const s = spectrum(r, 1); return <tr key={r} className="border-t border-line"><td className="py-1 pr-3 font-mono">{r}</td><td className="py-1 pr-3 font-mono">{(Math.abs(s.disp01) * 1000 * ec).toExponential(2)}</td><td className="py-1 pr-3 font-mono">{(Math.abs(dispersionApprox(r, 1, 1) - dispersionApprox(r, 1, 0)) * 1000 * ec).toExponential(2)}</td><td className="py-1 pr-3 font-mono">{(100 * Math.abs(s.alpha / s.f01)).toFixed(1)}%</td></tr>; })}</tbody></table></div>
      <p className="text-xs text-ink-soft">The formula is the leading large-ratio expansion and overestimates at moderate ratios. It is shown for comparison only. The dispersion here is for a fixed EC, so a different EC rescales every number.</p>
    </div>
  );
}

function Drive() {
  const [alpha, setAlpha] = useState(300), [drag, setDrag] = useState(false);
  const tgs = useMemo(() => [4, 6, 8, 12, 16, 24, 32, 48], []);
  const rows = useMemo(() => tgs.map((tg) => { const a = piPulseErrors({ tg, alpha: -twoPi * alpha / 1000, drag: 0 }), b = piPulseErrors({ tg, alpha: -twoPi * alpha / 1000, drag: 1 }); return { tg, a, b }; }), [alpha, tgs]);
  const cur = rows[3];
  const sel = drag ? cur.b : cur.a;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A transmon has more than two levels. A microwave pulse that rotates 0 to 1 also drives 1 to 2, detuned by the anharmonicity α. A short pulse has a broad spectrum and leaks population into level 2. A derivative-shaped second quadrature (DRAG) can reduce the error. In this model it lowers leakage only for the shortest pulses, and roughly halves the remaining population error at longer ones. This tab integrates the three-level equation in the rotating frame for a Gaussian π pulse starting from |0⟩.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`|α| = ${alpha} MHz`, alpha, 150, 450, 10, setAlpha)}<label className="flex items-center gap-2"><input type="checkbox" checked={drag} onChange={(e) => setDrag(e.target.checked)} /> DRAG quadrature on</label></div>
      <table className="text-sm"><tbody>
        <Row k="Pulse length 12 ns: P(|1⟩)" v={sel.p1.toFixed(5)} note={drag ? "with DRAG" : "plain Gaussian"} />
        <Row k="Pulse length 12 ns: P(|2⟩), leakage" v={sel.leak.toExponential(2)} />
        <Row k="Pulse length 12 ns: P(|0⟩), left behind" v={sel.p0.toFixed(5)} />
      </tbody></table>
      <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Pulse length (ns)</th><th className="py-1 pr-3 font-normal">Plain: 1 − P1</th><th className="py-1 pr-3 font-normal">Plain: leakage P2</th><th className="py-1 pr-3 font-normal">DRAG: 1 − P1</th><th className="py-1 pr-3 font-normal">DRAG: leakage P2</th></tr></thead><tbody>{rows.map((r) => <tr key={r.tg} className="border-t border-line"><td className="py-1 pr-3 font-mono">{r.tg}</td><td className="py-1 pr-3 font-mono">{(1 - r.a.p1).toExponential(2)}</td><td className="py-1 pr-3 font-mono">{r.a.leak.toExponential(2)}</td><td className="py-1 pr-3 font-mono">{(1 - r.b.p1).toExponential(2)}</td><td className="py-1 pr-3 font-mono">{r.b.leak.toExponential(2)}</td></tr>)}</tbody></table></div>
      <p className="text-xs text-ink-soft">The sign convention of the DRAG term matters. In this lab&apos;s convention the sign that reduces the error is the one used here, found by trying both. At 10 ns and longer the leakage column barely changes while 1 − P1 roughly halves, so most of the gain is not leakage removal. The correction removes a part of the error, and not all of it. The 1 − P1 column also contains the phase and population error from the finite pulse and the |2⟩ level, and it is not a full gate fidelity.</p>
    </div>
  );
}

function Budget() {
  const [t1, setT1] = useState(100), [t2, setT2] = useState(100), [drag, setDrag] = useState(true);
  const tgs = useMemo(() => [4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80], []);
  const pulse = useMemo(() => tgs.map((tg) => piPulseErrors({ tg, alpha: -twoPi * 0.3, drag: drag ? 1 : 0 })), [tgs, drag]);
  const rows = tgs.map((tg, i) => { const coh = 1 - idleFidelity(tg, t1 * 1000, Math.min(t2, 2 * t1) * 1000), pu = 1 - pulse[i].p1; return { tg, coh, pu, tot: coh + pu }; });
  const best = rows.reduce((a, b) => (b.tot < a.tot ? b : a));
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Fast gates leak and suffer pulse-shape errors. Slow gates give decoherence more time. The sum has a minimum. This tab adds the π-pulse population error from the previous tab (|α| = 300 MHz) to the idle-decoherence error for the same duration, using the T<sub>1</sub> and T<sub>2</sub> you choose. It is a simple estimate, not a full randomised-benchmarking prediction.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`T1 = ${t1} µs`, t1, 20, 400, 10, setT1)}{slider(`T2 = ${t2} µs`, t2, 20, 400, 10, setT2)}<label className="flex items-center gap-2"><input type="checkbox" checked={drag} onChange={(e) => setDrag(e.target.checked)} /> DRAG on</label></div>
      <Plot curves={[{ name: "Total error", xs: rows.map((r) => r.tg), ys: rows.map((r) => r.tot), cls: "text-quantum" }, { name: "Pulse error (dashed)", xs: rows.map((r) => r.tg), ys: rows.map((r) => r.pu), cls: "text-ink", dash: "5 4" }, { name: "Decoherence (dotted)", xs: rows.map((r) => r.tg), ys: rows.map((r) => r.coh), cls: "text-ink-soft", dash: "2 3" }]} xTitle="pulse length (ns)" yTitle="error (log scale)" label="Pulse and decoherence error against pulse length" yMin={1e-6} yMax={1} logy />
      <table className="text-sm"><tbody>
        <Row k="Best pulse length in this list" v={`${best.tg} ns`} note="smallest total of the two errors" />
        <Row k="Total error there" v={best.tot.toExponential(2)} />
        <Row k="Decoherence error there" v={best.coh.toExponential(2)} />
        <Row k="Pulse error there" v={best.pu.toExponential(2)} />
      </tbody></table>
      <p className="text-xs text-ink-soft">T2 is capped at 2·T1, the physical limit. Real devices add two-qubit gate error, readout error, crosstalk and drifts, so the numbers here are a floor for single-qubit gates in this simple model.</p>
    </div>
  );
}

export default function TransmonLab({ initial = "spectrum" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "spectrum" && <Levels />}
      {tab === "charge" && <Charge />}
      {tab === "drive" && <Drive />}
      {tab === "budget" && <Budget />}
    </div>
  );
}
