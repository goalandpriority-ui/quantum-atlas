"use client";

import { useMemo, useState } from "react";
import { pulse, idealX, avgInfidelity, processFidelity, p1, peakRate, rabiP1, rabiFirstMax, ramseyP1, ramseySigma, ramseyBest, amplifyP1, amplifySigma, amplifyBestN } from "../lib/quantum/pulsecal";
import type { Shape } from "../lib/quantum/pulsecal";

type Tab = "rabi" | "ramsey" | "amplify" | "pulse";
const TABS: { id: Tab; label: string }[] = [
  { id: "rabi", label: "Rabi oscillation" },
  { id: "ramsey", label: "Ramsey and frequency" },
  { id: "amplify", label: "Error amplification" },
  { id: "pulse", label: "Pulse shape and gate error" },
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

function Rabi() {
  const [om, setOm] = useState(10), [dl, setDl] = useState(0), [ep, setEp] = useState(0);
  const oa = om * (1 + ep / 100);
  const w = Math.hypot(oa, dl);
  const tmax = 2.2 / w;
  const ts = useMemo(() => Array.from({ length: 161 }, (_, i) => (i * tmax) / 160), [tmax]);
  const ys = useMemo(() => ts.map((t) => rabiP1(oa, dl, t)), [ts, oa, dl]);
  const f = rabiFirstMax(oa, dl);
  const tNom = 1 / (2 * om);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A qubit driven by a resonant microwave or laser pulse rotates between its two states. The population of the upper state oscillates with the pulse length, and these are Rabi oscillations. The first calibration of any qubit is to find the pulse length, or the amplitude, that gives a half-turn rotation, a π pulse. If the drive is off resonance by a detuning δ, the rotation is faster and never reaches the upper state completely. If the real drive strength differs from the one assumed, the π pulse is wrong by the same fraction.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Rabi rate Ω = ${om} MHz`, om, 2, 30, 1, setOm)}{slider(`Detuning δ = ${dl} MHz`, dl, 0, 20, 1, setDl)}{slider(`Amplitude error = ${ep}%`, ep, -10, 10, 1, setEp)}</div>
      <Plot curves={[{ name: "Probability of the upper state against pulse length", xs: ts.map((t) => t * 1000), ys, cls: "text-quantum" }]} xTitle="pulse length (ns)" yTitle="probability" label="Rabi oscillation" />
      <table className="text-sm"><tbody>
        <Row k="Oscillation frequency √(Ω² + δ²)" v={`${w.toFixed(3)} MHz`} />
        <Row k="Highest population" v={f.p.toFixed(4)} note="Ω² / (Ω² + δ²)" />
        <Row k="Pulse length of the first maximum" v={`${(1000 * f.t).toFixed(2)} ns`} note="1 / (2 √(Ω² + δ²))" />
        <Row k="Nominal π pulse length from the assumed Ω" v={`${(1000 * tNom).toFixed(2)} ns`} note="1 / (2Ω)" />
        <Row k="Population after the nominal pulse" v={rabiP1(oa, dl, tNom).toFixed(4)} note="1 means a perfect π pulse" />
      </tbody></table>
      <p className="text-xs text-ink-soft">Square pulse, two levels, no decay. A real qubit has relaxation and dephasing that damp the oscillation, and a transmon has a third level. The amplitude error stands for any difference between the drive that was assumed and the drive that arrives at the qubit.</p>
    </div>
  );
}

function Ramsey() {
  const [dl, setDl] = useState(0.5), [t2, setT2] = useState(5), [M, setM] = useState(1000), [tau, setTau] = useState(1);
  const tmax = 2 * t2;
  const ts = useMemo(() => Array.from({ length: 481 }, (_, i) => (i * tmax) / 480), [tmax]);
  const ys = useMemo(() => ts.map((t) => ramseyP1(dl, t, t2)), [ts, dl, t2]);
  const best = ramseyBest(t2, M);
  const sg = ramseySigma(tau, t2, M);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A Ramsey experiment finds the qubit frequency. A π/2 pulse puts the qubit on the equator, the qubit then evolves freely for a delay τ, and a second π/2 pulse turns the phase it gained into a population. If the drive frequency is off by δ, the population oscillates with the delay at the frequency δ. Dephasing makes the fringes fade with the time T2*. The delay trades off two things: a longer delay is more sensitive to δ, and a longer delay has less contrast.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Detuning δ = ${dl.toFixed(2)} MHz`, dl, 0, 2, 0.05, setDl)}{slider(`T2* = ${t2} µs`, t2, 1, 20, 1, setT2)}{slider(`Shots = ${M}`, M, 100, 10000, 100, setM)}{slider(`Delay used for the estimate = ${tau.toFixed(1)} µs`, tau, 0.1, 15, 0.1, setTau)}</div>
      <Plot curves={[{ name: "Probability of the upper state against delay", xs: ts, ys, cls: "text-quantum" }]} xTitle="delay (µs)" yTitle="probability" label="Ramsey fringes" />
      <table className="text-sm"><tbody>
        <Row k="Fringe period" v={dl === 0 ? "no fringes" : `${(1 / dl).toFixed(2)} µs`} note="1 / δ" />
        <Row k="Contrast at the chosen delay" v={Math.exp(-Math.pow(tau / t2, 2)).toFixed(4)} />
        <Row k="Standard error of δ from that delay" v={`${(1000 * sg).toFixed(3)} kHz`} note="1 / (2π τ c √shots), at the steepest point of the fringe" />
        <Row k="Best delay" v={`${best.tau.toFixed(2)} µs`} note="T2* / √2" />
        <Row k="Standard error at the best delay" v={`${(1000 * best.sigma).toFixed(3)} kHz`} note="√(2e) / (2π T2* √shots)" />
        <Row k="Detunings that look the same at this delay" v={`δ + k × ${(1 / tau).toFixed(3)} MHz`} note="the fringe repeats; a short delay is needed to remove the ambiguity" />
      </tbody></table>
      <p className="text-xs text-ink-soft">Gaussian decay from static noise, ideal π/2 pulses, ideal readout. The standard error is the shot-noise limit at the steepest point of the fringe, and it is checked against random sampling. A drifting frequency during the scan is not modelled.</p>
    </div>
  );
}

function Amplify() {
  const [ep, setEp] = useState(0.05), [loss, setLoss] = useState(0.1), [M, setM] = useState(1000), [Nmax, setNmax] = useState(400);
  const c = 1 - loss / 100;
  const Ns = useMemo(() => Array.from({ length: Math.floor(Nmax / 2) }, (_, i) => 2 * (i + 1)), [Nmax]);
  const ys = useMemo(() => Ns.map((n) => amplifyP1(n, ep / 100, c)), [Ns, ep, c]);
  const sg = useMemo(() => Ns.map((n) => Math.max(amplifySigma(n, c, M), 1e-6)), [Ns, c, M]);
  const nb = amplifyBestN(c);
  const sNb = amplifySigma(nb, c, M);
  const s2 = amplifySigma(2, c, M);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A small error in a pulse is hard to see in one pulse, because a population of 0.9999 is hard to tell from 1. Error amplification repeats the pulse N times so that the small rotation error adds up. After an ideal π/2 pulse and N pulses of angle π(1 + ε), the population is ½(1 + sin(Nπε)), which has a slope proportional to N. The price is that every pulse also loses a little contrast, so there is a best N.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Amplitude error ε = ${ep.toFixed(2)}%`, ep, -1, 1, 0.01, setEp)}{slider(`Contrast lost per pulse = ${loss.toFixed(2)}%`, loss, 0.01, 1, 0.01, setLoss)}{slider(`Shots = ${M}`, M, 100, 10000, 100, setM)}{slider(`Largest N shown = ${Nmax}`, Nmax, 100, 2000, 100, setNmax)}</div>
      <div className="grid md:grid-cols-2 gap-4">
        <Plot curves={[{ name: "Population after N pulses", xs: Ns, ys, cls: "text-quantum" }]} xTitle="number of pulses N" yTitle="probability" label="Population against number of pulses" />
        <Plot curves={[{ name: "Standard error of ε near ε = 0", xs: Ns, ys: sg, cls: "text-ink" }]} xTitle="number of pulses N" yTitle="standard error of ε" label="Standard error against number of pulses" yMin={1e-6} yMax={1e-1} logy />
      </div>
      <table className="text-sm"><tbody>
        <Row k="Best number of pulses" v={nb.toFixed(0)} note="−1 / ln c" />
        <Row k="Standard error of ε at the best N" v={sNb.toExponential(2)} note="1 / (N π c^N √shots)" />
        <Row k="Standard error with N = 2" v={s2.toExponential(2)} />
        <Row k="Improvement from N = 2 to the best N" v={`${(s2 / sNb).toFixed(0)} times`} />
        <Row k="Largest |ε| that is not ambiguous at the best N" v={`${(100 / (2 * nb)).toExponential(1)} %`} note="the signal wraps when N π |ε| passes π/2" />
      </tbody></table>
      <p className="text-xs text-ink-soft">The initial π/2 pulse is ideal, the contrast falls by the same factor at every pulse, and the readout is ideal. Real sequences also pick up errors from the π/2 pulse itself and from non-ideal decay. The standard error is the shot-noise limit and is checked against random sampling.</p>
    </div>
  );
}

const SHAPES: { id: Shape; label: string }[] = [{ id: "square", label: "Square" }, { id: "gaussian", label: "Gaussian" }, { id: "hann", label: "Sine-squared" }];
const DLS = Array.from({ length: 41 }, (_, i) => (i * 10) / 40);

function PulseTab() {
  const [T, setT] = useState(50), [sh, setSh] = useState<Shape>("square"), [dl, setDl] = useState(1), [ep, setEp] = useState(0);
  const Tu = T / 1000;
  const curves = useMemo(() => SHAPES.map((s, k) => ({ name: s.label, xs: DLS, ys: DLS.map((d) => Math.max(avgInfidelity(idealX(Math.PI), pulse(s.id, Math.PI, Tu, ep / 100, d, 200)), 1e-6)), cls: ["text-quantum", "text-ink", "text-ink-soft"][k], dash: k === 2 ? "5 4" : undefined })), [Tu, ep]);
  const q = pulse(sh, Math.PI, Tu, ep / 100, dl, 400);
  const tgt = idealX(Math.PI);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The envelope of the pulse matters. A square pulse is the simplest, but it has the sharpest edges and the highest sensitivity to a detuning for a given length. A smooth envelope, such as a Gaussian or a sine-squared shape, needs a larger peak rate for the same rotation and is less sensitive to detuning. This tab compares the three for a π rotation of fixed length, with an amplitude error and a detuning that you set. The curves show the average gate infidelity against detuning.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Pulse length = ${T} ns`, T, 10, 200, 5, setT)}{slider(`Detuning for the table = ${dl} MHz`, dl, 0, 10, 0.5, setDl)}{slider(`Amplitude error = ${ep}%`, ep, -5, 5, 0.5, setEp)}</div>
      <div className="flex flex-wrap gap-2">{SHAPES.map((s) => <button key={s.id} className={`${btn} ${sh === s.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setSh(s.id)}>{s.label}</button>)}</div>
      <Plot curves={curves} xTitle="detuning (MHz)" yTitle="average gate infidelity" label="Average gate infidelity of a π pulse against detuning" yMin={1e-6} yMax={1} logy />
      <table className="text-sm"><tbody>
        <Row k="Peak Rabi rate for this shape" v={`${peakRate(sh, Math.PI, Tu).toFixed(2)} MHz`} note="needed for a π rotation in this length" />
        <Row k="Population of the upper state" v={p1(q).toFixed(4)} />
        <Row k="Process fidelity with an ideal π pulse" v={processFidelity(tgt, q).toFixed(6)} />
        <Row k="Average gate infidelity" v={fe(avgInfidelity(tgt, q))} note="2/3 of the process infidelity" />
        <Row k="Average infidelity from the amplitude error alone" v={fe(avgInfidelity(tgt, pulse(sh, Math.PI, Tu, ep / 100, 0, 400)))} note="π² ε² / 6 for every shape" />
      </tbody></table>
      <p className="text-xs text-ink-soft">Two levels, no decay, no leakage and no pulse distortion. Gaussian pulses are cut at three standard deviations on each side. Leakage to a third level and the DRAG correction for it are covered in the Transmon Qubit Lab.</p>
    </div>
  );
}

export default function PulseCalibrationLab({ initial = "rabi" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "rabi" && <Rabi />}
      {tab === "ramsey" && <Ramsey />}
      {tab === "amplify" && <Amplify />}
      {tab === "pulse" && <PulseTab />}
    </div>
  );
}
