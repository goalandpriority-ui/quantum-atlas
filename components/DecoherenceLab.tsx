"use client";

import { useMemo, useState } from "react";
import { tPhi, clampT2, inversionRecovery, echoSignal, ramseyExact, t2Star, idleFidelity, idleErrorApprox, idleTimeFor, runT1, runEcho, spread, timesLinear } from "../lib/quantum/decoherence";

type Tab = "t1" | "t2" | "fit" | "budget";
const TABS: { id: Tab; label: string }[] = [
  { id: "t1", label: "T1: inversion recovery" },
  { id: "t2", label: "T2: Ramsey and echo" },
  { id: "fit", label: "Fits and shot noise" },
  { id: "budget", label: "Idle gate budget" },
];
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const f2 = (x: number) => (Math.abs(x) >= 1000 ? x.toFixed(0) : x.toFixed(2));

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

function T1Tab() {
  const [t1, setT1] = useState(100);
  const [shots, setShots] = useState(200);
  const [seed, setSeed] = useState(1);
  const tmax = 4 * t1;
  const run = useMemo(() => runT1(t1, tmax, 16, shots, seed), [t1, tmax, shots, seed]);
  const fine = useMemo(() => timesLinear(tmax, 80), [tmax]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Prepare |1⟩ with a π pulse, wait a time t, measure. The chance of still finding |1⟩ is e^(−t/T1). Times are in microseconds.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`T1 = ${t1} µs`, t1, 10, 300, 5, setT1)}
        <label className="flex flex-col gap-1">shots per point<select className={sel} value={shots} onChange={(e) => setShots(Number(e.target.value))}>{[20, 100, 200, 1000, 5000].map((x) => <option key={x}>{x}</option>)}</select></label>
        <button className={btn} onClick={() => setSeed(seed + 1)}>New run</button>
      </div>
      <Plot curves={[{ name: "Solid: e^(−t/T1)", xs: fine, ys: fine.map((t) => inversionRecovery(t, t1)), cls: "text-quantum" }]} dots={{ xs: run.ts, ys: run.p, cls: "text-ink" }} xTitle="wait time (µs)" yTitle="probability of |1⟩" label="Inversion recovery" />
      <table className="text-sm"><tbody>
        <Row k="True T1" v={`${t1} µs`} />
        <Row k="Fitted T1" v={`${run.fit.toFixed(1)} µs`} note={`${(100 * (run.fit / t1 - 1)).toFixed(1)}% from the true value`} />
      </tbody></table>
    </div>
  );
}

function T2Tab() {
  const [t1, setT1] = useState(100);
  const [t2r, setT2] = useState(80);
  const [sig, setSig] = useState(0.05);
  const [delta, setDelta] = useState(1);
  const t2 = clampT2(t1, t2r);
  const tp = tPhi(t1, t2), t2s = t2Star(t2, sig);
  const tmax = 3 * Math.max(t2, 10);
  const ts = useMemo(() => timesLinear(tmax, 600), [tmax]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A Ramsey fringe oscillates at the detuning and fades with T2, and faster if the detuning wanders slowly between runs (Gaussian spread σ). A Hahn echo cancels the slow wander and shows the T2 decay alone. Rates are per microsecond, and T2 cannot exceed 2 T1.</p>
      <div className="grid sm:grid-cols-4 gap-3 text-xs">
        {slider(`T1 = ${t1} µs`, t1, 10, 300, 5, setT1)}
        {slider(`T2 = ${t2.toFixed(0)} µs${t2r > 2 * t1 ? " (capped at 2 T1)" : ""}`, t2r, 5, 400, 5, setT2)}
        {slider(`detuning wander σ = ${sig.toFixed(3)} rad/µs`, sig, 0, 0.2, 0.005, setSig)}
        {slider(`detuning Δ = ${delta.toFixed(1)} rad/µs`, delta, 0.2, 3, 0.1, setDelta)}
      </div>
      <Plot curves={[{ name: "Solid: Ramsey fringe", xs: ts, ys: ts.map((t) => ramseyExact(t, t2, delta, sig)), cls: "text-quantum" }, { name: "Dashed: Hahn echo", xs: ts, ys: ts.map((t) => echoSignal(t, t2)), cls: "text-ink", dash: "5 4" }]} xTitle="time (µs)" yTitle="signal" label="Ramsey and echo" />
      <table className="text-sm"><tbody>
        <Row k="T2 (echo decay)" v={`${t2.toFixed(1)} µs`} />
        <Row k="Pure dephasing time Tφ" v={tp === Infinity ? "none (T2 = 2 T1)" : `${tp.toFixed(1)} µs`} note="1/T2 = 1/(2 T1) + 1/Tφ" />
        <Row k="Ramsey 1/e time T2*" v={`${t2s.toFixed(1)} µs`} note="envelope e^(−t/T2) e^(−σ²t²/2) falls to 1/e" />
      </tbody></table>
    </div>
  );
}

function FitTab() {
  const [shots, setShots] = useState(200);
  const [kind, setKind] = useState<"t1" | "echo">("t1");
  const [res, setRes] = useState<{ mean: number; sd: number } | null>(null);
  const truth = kind === "t1" ? 100 : 80;
  const go = () => setRes(spread(Array.from({ length: 200 }, (_, i) => (kind === "t1" ? runT1(100, 400, 16, shots, 500 + i * 31) : runEcho(80, 320, 16, shots, 500 + i * 31)).fit)));
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">How well does a fit recover the true time? Repeat the experiment 200 times with 16 points spread over four times the true value, and look at the spread of the fitted result. T1 = 100 µs and T2 = 80 µs here.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        <label className="flex flex-col gap-1">Experiment<select className={sel} value={kind} onChange={(e) => { setKind(e.target.value as "t1" | "echo"); setRes(null); }}><option value="t1">Inversion recovery (T1)</option><option value="echo">Hahn echo (T2)</option></select></label>
        <label className="flex flex-col gap-1">shots per point<select className={sel} value={shots} onChange={(e) => { setShots(Number(e.target.value)); setRes(null); }}>{[20, 100, 200, 1000, 5000].map((x) => <option key={x}>{x}</option>)}</select></label>
        <button className={btn} onClick={go}>Run 200 experiments</button>
      </div>
      {res && (
        <table className="text-sm"><tbody>
          <Row k="True value" v={`${truth} µs`} />
          <Row k="Mean of fits" v={`${res.mean.toFixed(2)} µs`} />
          <Row k="Spread of fits" v={`${res.sd.toFixed(2)} µs`} note={`${(100 * res.sd / res.mean).toFixed(1)}% of the mean`} />
        </tbody></table>
      )}
      <p className="text-xs text-ink-soft">The spread falls roughly as one over the square root of the shots. Real fits also carry offsets, readout error and drift in T1 between runs, which this model leaves out.</p>
    </div>
  );
}

function BudgetTab() {
  const [t1, setT1] = useState(100);
  const [t2r, setT2] = useState(80);
  const [gate, setGate] = useState(50);
  const [eps, setEps] = useState(0.001);
  const t2 = clampT2(t1, t2r);
  const tg = gate / 1000;
  const ts = useMemo(() => timesLinear(Math.min(5, 0.1 * t2), 100), [t2]);
  const err = 1 - idleFidelity(tg, t1, t2), ap = idleErrorApprox(tg, t1, t2);
  const tmax = idleTimeFor(eps, t1, t2);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A qubit left idle for time t suffers amplitude damping and dephasing. The average gate fidelity of that idle step is (3 + 2e^(−t/T2) + e^(−t/T1))/6, and for short times the error is about t/(3 T2) + t/(6 T1).</p>
      <div className="grid sm:grid-cols-4 gap-3 text-xs">
        {slider(`T1 = ${t1} µs`, t1, 10, 500, 5, setT1)}
        {slider(`T2 = ${t2.toFixed(0)} µs`, t2r, 5, 500, 5, setT2)}
        {slider(`gate time = ${gate} ns`, gate, 10, 1000, 10, setGate)}
        <label className="flex flex-col gap-1">target error per step<select className={sel} value={eps} onChange={(e) => setEps(Number(e.target.value))}>{[0.01, 0.001, 0.0001].map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
      </div>
      <table className="text-sm"><tbody>
        <Row k="Idle error over one gate time" v={err.toExponential(3)} note={`short-time approximation ${ap.toExponential(3)}`} />
        <Row k="Steps of that length before error reaches 10%" v={`about ${Math.floor(0.1 / Math.max(err, 1e-12))}`} note="errors treated as adding, which is crude" />
        <Row k={`Idle time allowed for error ${eps}`} v={`${(tmax * 1000).toFixed(0)} ns`} />
      </tbody></table>
      <Plot curves={[{ name: "Idle error against time", xs: ts, ys: ts.map((t) => 1 - idleFidelity(t, t1, t2)), cls: "text-quantum" }, { name: "Dashed: short-time approximation", xs: ts, ys: ts.map((t) => idleErrorApprox(t, t1, t2)), cls: "text-ink", dash: "5 4" }]} xTitle="idle time (µs)" yTitle="error" label="Idle error against time" yMin={0} yMax={Math.max(1 - idleFidelity(ts[ts.length - 1], t1, t2), 1e-4)} />
      <p className="text-xs text-ink-soft">This counts only decoherence during idle time. Control errors, crosstalk and readout are separate, and real devices often fall short of the T1 and T2 limit.</p>
    </div>
  );
}

export default function DecoherenceLab({ initial = "t1" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "t1" && <T1Tab />}
      {tab === "t2" && <T2Tab />}
      {tab === "fit" && <FitTab />}
      {tab === "budget" && <BudgetTab />}
    </div>
  );
}
