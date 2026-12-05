"use client";

import { useMemo, useState } from "react";
import { swapProb, sqrtSwapInfidelity, czCalib, czInfidelity, evolve, condPhaseTurns, noisyInfidelity, t2StarFromSigma, ramseyDrift, echoDrift } from "../lib/quantum/spin";

type Tab = "swap" | "cz" | "noise" | "coherence";
const TABS: { id: Tab; label: string }[] = [
  { id: "swap", label: "Exchange oscillations" },
  { id: "cz", label: "Controlled-Z gate" },
  { id: "noise", label: "Noise and gate error" },
  { id: "coherence", label: "Ramsey and echo" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
function f2(x: number) { return Math.abs(x) >= 1000 ? x.toFixed(0) : Math.abs(x) < 0.01 && x !== 0 ? x.toExponential(0) : x.toFixed(2); }
type Curve = { name: string; xs: number[]; ys: number[]; cls: string; dash?: string };
type Dots = { xs: number[]; ys: number[]; cls: string };
function Plot({ curves, dots, xTitle, yTitle, label, yMin = 0, yMax = 1, logy }: { curves: Curve[]; dots?: Dots; xTitle: string; yTitle: string; label: string; yMin?: number; yMax?: number; logy?: boolean }) {
  const W = 560, H = 230, L = 52, R = 12, T = 10, B = 34;
  const xAll = curves.flatMap((c) => c.xs);
  const x0 = Math.min(...xAll), x1 = Math.max(...xAll);
  const fy = (y: number) => (logy ? Math.log10(Math.max(y, 1e-6)) : y);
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

function fe(x: number) { return x === 0 ? "0" : x < 0.001 ? x.toExponential(2) : x.toFixed(4); }

function Swap() {
  const [J, setJ] = useState(10), [dE, setDE] = useState(0);
  const Om = Math.hypot(J, dE);
  const tmax = Math.max(2 / Om, 0.05);
  const ts = useMemo(() => Array.from({ length: 121 }, (_, i) => (i * tmax) / 120), [tmax]);
  const ys = useMemo(() => ts.map((t) => swapProb(J, dE, t)), [ts, J, dE]);
  const maxP = (J * J) / (Om * Om);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Two electrons sit in neighbouring quantum dots, each holding one spin. When the barrier between the dots is lowered, the electrons can swap places virtually, and this makes the spins interact with a strength J called the exchange. Start with the spins opposite, up and down. If the two dots feel the same magnetic field, a pulse of exchange swaps the spins completely. A magnetic field difference ΔE between the dots makes the swap incomplete, because it favours the starting arrangement.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Exchange J = ${J} MHz`, J, 1, 30, 1, setJ)}{slider(`Field difference ΔE = ${dE} MHz`, dE, 0, 60, 1, setDE)}</div>
      <Plot curves={[{ name: "Probability that |↑↓⟩ has become |↓↑⟩", xs: ts.map((t) => t * 1000), ys, cls: "text-quantum" }]} xTitle="pulse length (ns)" yTitle="probability" label="Probability of a swapped spin pair against pulse length" />
      <table className="text-sm"><tbody>
        <Row k="Oscillation frequency Ω = √(J² + ΔE²)" v={`${Om.toFixed(2)} MHz`} note="the period is 1/Ω" />
        <Row k="Largest swap probability" v={maxP.toFixed(4)} note="J² / Ω²" />
        <Row k="Period of the oscillation" v={`${(1000 / Om).toFixed(1)} ns`} />
        <Row k="Pulse length for a half-way swap at ΔE = 0" v={`${(1000 / (4 * J)).toFixed(1)} ns`} note="J t = 1/4 gives the square root of swap" />
        <Row k="Infidelity of the square-root-of-swap gate at this J and ΔE" v={fe(sqrtSwapInfidelity(J, dE, 1 / (4 * J)))} note="pulse length 1/(4J), process infidelity" />
      </tbody></table>
      <p className="text-xs text-ink-soft">Exact solution of two spins with a constant exchange pulse, no noise, square pulse edges. Real pulses have finite rise times, and J depends exponentially on a gate voltage. Neither is modelled here.</p>
    </div>
  );
}

const RATIOS = Array.from({ length: 106 }, (_, i) => 0.3 + i * 0.075);

function Cz() {
  const [J, setJ] = useState(5), [n, setN] = useState(1), [eJ, setEJ] = useState(0), [eD, setED] = useState(0), [eT, setET] = useState(0);
  const inf = useMemo(() => RATIOS.map((r) => Math.max(czInfidelity(1, r, 0.5), 1e-6)), []);
  const c = czCalib(n, J);
  const J2 = J * (1 + eJ / 100), dE2 = c.dE * (1 + eD / 100), t2 = c.t * (1 + eT / 100);
  const U = evolve(J2, dE2, t2);
  const i2 = czInfidelity(J2, dE2, t2);
  const leak = U.re[6] * U.re[6] + U.im[6] * U.im[6];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A controlled-Z gate needs the exchange to add a phase of one half turn only when the spins are opposite. When there is a field difference ΔE, exchange swaps opposite spins only slightly, and the phase is the main effect. The simplest pulse is a square pulse with J t = 1/2. It leaves a swap error unless the swap oscillation completes a whole number n of turns during the pulse, which happens when ΔE = J√(4n² − 1). The curve shows the infidelity for the pulse length 1/(2J) as a function of ΔE/J.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Exchange J = ${J} MHz`, J, 1, 20, 1, setJ)}{slider(`Whole turns n = ${n}`, n, 1, 5, 1, setN)}{slider(`J error = ${eJ}%`, eJ, -10, 10, 1, setEJ)}{slider(`ΔE error = ${eD}%`, eD, -10, 10, 1, setED)}{slider(`Pulse length error = ${eT}%`, eT, -10, 10, 1, setET)}</div>
      <Plot curves={[{ name: "Infidelity of the square-pulse controlled-Z gate, pulse length 1/(2J)", xs: RATIOS, ys: inf, cls: "text-quantum" }]} xTitle="ΔE / J" yTitle="infidelity" label="Controlled-Z infidelity against ΔE over J" yMin={1e-6} yMax={1} logy />
      <table className="text-sm"><tbody>
        <Row k="Calibrated ΔE" v={`${c.dE.toFixed(3)} MHz`} note="J √(4n² − 1)" />
        <Row k="Calibrated pulse length" v={`${(1000 * c.t).toFixed(1)} ns`} note="1/(2J)" />
        <Row k="Infidelity with the errors set above" v={fe(i2)} note="process infidelity, up to single-spin Z rotations" />
        <Row k="Conditional phase" v={`${condPhaseTurns(U).toFixed(4)} turns`} note="exactly 2π J t for a square pulse; the target is 0.5" />
        <Row k="Probability that |↑↓⟩ ends as |↓↑⟩" v={fe(leak)} note="the unwanted swap" />
      </tbody></table>
      <p className="text-xs text-ink-soft">The target is a controlled-Z gate followed by whatever single-spin Z rotations are needed, because those are fixed in software or by the clock. Square pulses with no noise. Smooth pulses and the adiabatic limit are not modelled.</p>
    </div>
  );
}

function Noise() {
  const [J, setJ] = useState(5), [n, setN] = useState(1), [sE, setSE] = useState(0.1), [sJ, setSJ] = useState(0);
  const c = czCalib(n, J);
  const tSw = 1 / (4 * J);
  const sweep = useMemo(() => Array.from({ length: 21 }, (_, i) => (i * 0.5) / 20), []);
  const czs = useMemo(() => sweep.map((s) => Math.max(noisyInfidelity("cz", J, c.dE, c.t, s, 0, 13), 1e-6)), [sweep, J, c.dE, c.t]);
  const sws = useMemo(() => sweep.map((s) => Math.max(noisyInfidelity("sqrtswap", J, 0, tSw, s, 0, 13), 1e-6)), [sweep, J, tSw]);
  const iCz = noisyInfidelity("cz", J, c.dE, c.t, sE, sJ / 100, 13);
  const iSw = noisyInfidelity("sqrtswap", J, 0, tSw, sE, sJ / 100, 13);
  const st = sE * c.t;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Spins in silicon feel the magnetic moments of nuclei in the crystal and the charge noise of the gates. Over one gate the nuclear field barely changes, so the simplest model treats it as a random but constant shift of each spin&apos;s frequency, different in every run. Averaging over this spread gives the gate error. The model also lets J carry a random relative error. Errors are averaged on a fixed grid, so the numbers do not jump from run to run.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Exchange J = ${J} MHz`, J, 1, 20, 1, setJ)}{slider(`Whole turns n = ${n}`, n, 1, 3, 1, setN)}{slider(`Nuclear field spread σ = ${sE.toFixed(2)} MHz`, sE, 0, 0.5, 0.01, setSE)}{slider(`J spread = ${sJ.toFixed(1)}%`, sJ, 0, 5, 0.1, setSJ)}</div>
      <Plot curves={[{ name: "Controlled-Z at the calibrated ΔE", xs: sweep, ys: czs, cls: "text-quantum" }, { name: "Square root of swap at ΔE = 0", xs: sweep, ys: sws, cls: "text-ink", dash: "5 4" }]} xTitle="nuclear field spread σ (MHz)" yTitle="infidelity" label="Gate infidelity against nuclear field spread" yMin={1e-6} yMax={1} logy />
      <table className="text-sm"><tbody>
        <Row k="Dephasing time T2* of a single spin" v={sE === 0 ? "no noise" : `${t2StarFromSigma(sE).toFixed(2)} µs`} note="1 / (√2 π σ)" />
        <Row k="Controlled-Z pulse length" v={`${(1000 * c.t).toFixed(1)} ns`} />
        <Row k="Controlled-Z infidelity" v={fe(iCz)} note="process infidelity, up to single-spin Z rotations" />
        <Row k="Square-root-of-swap pulse length" v={`${(1000 * tSw).toFixed(1)} ns`} />
        <Row k="Square-root-of-swap infidelity" v={fe(iSw)} />
        <Row k="Controlled-Z infidelity ÷ (σ × pulse length)²" v={sE === 0 ? "n/a" : (iCz / (st * st)).toFixed(2)} note="nearly constant when J noise is zero" />
      </tbody></table>
      <p className="text-xs text-ink-soft">Quasi-static Gaussian noise only. There is no fast noise, no 1/f spectrum, no relaxation, no leakage out of the two-spin space, and no crosstalk. The controlled-Z target uses the single-spin Z rotations found for the noiseless pulse.</p>
    </div>
  );
}

function Coherence() {
  const [sig, setSig] = useState(0.1), [sg, setSg] = useState(0.005);
  const t2s = t2StarFromSigma(sig);
  const tEcho = Math.sqrt((4 * Math.SQRT2) / (2 * Math.PI * sg));
  const tmax = Math.max(3 * t2s, 1.5 * tEcho);
  const ts = useMemo(() => Array.from({ length: 121 }, (_, i) => (i * tmax) / 120), [tmax]);
  const ram = useMemo(() => ts.map((t) => ramseyDrift(t, sig, sg)), [ts, sig, sg]);
  const ech = useMemo(() => ts.map((t) => echoDrift(t, sg)), [ts, sg]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A single spin precesses at a frequency set by the field it feels. If the field is different in each run, the average signal decays. A Ramsey experiment lets the spin precess freely and sees the full decay. A Hahn echo flips the spin halfway through, so a constant error is cancelled, and only a field that changes during the run is left. The model has a constant spread σ and a drift whose rate varies from run to run, with a spread σg in MHz per microsecond.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Constant field spread σ = ${sig.toFixed(2)} MHz`, sig, 0.01, 0.5, 0.01, setSig)}{slider(`Drift rate spread σg = ${sg.toFixed(3)} MHz/µs`, sg, 0.001, 0.05, 0.001, setSg)}</div>
      <Plot curves={[{ name: "Ramsey signal", xs: ts, ys: ram, cls: "text-ink-soft" }, { name: "Echo signal", xs: ts, ys: ech, cls: "text-quantum" }]} xTitle="free evolution time (µs)" yTitle="signal" label="Ramsey and echo signal against time" />
      <table className="text-sm"><tbody>
        <Row k="T2* from the constant spread alone" v={`${t2s.toFixed(2)} µs`} note="1 / (√2 π σ)" />
        <Row k="Time at which the echo signal falls to 1/e" v={`${tEcho.toFixed(2)} µs`} note="from the drift alone" />
        <Row k="Ratio of the echo time to T2*" v={(tEcho / t2s).toFixed(1)} />
        <Row k="Ramsey signal at the echo 1/e time" v={ramseyDrift(tEcho, sig, sg).toExponential(1)} />
      </tbody></table>
      <p className="text-xs text-ink-soft">A constant spread plus a linear drift is a toy model. Real noise has a spectrum, and the echo time then depends on that spectrum. Measured echo times of spin qubits are reported in the literature, and this lab does not predict them.</p>
    </div>
  );
}

export default function SpinQubitLab({ initial = "swap" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "swap" && <Swap />}
      {tab === "cz" && <Cz />}
      {tab === "noise" && <Noise />}
      {tab === "coherence" && <Coherence />}
    </div>
  );
}
