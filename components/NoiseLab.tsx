"use client";

import { useMemo, useState } from "react";
import {
  relax, purity, len, pZero, runExperiment, fitDecay, pOne, CHANNELS, channelBloch, stretch, clampT2, pureDephasingTime,
  depolFidelityAfter, gatesUntil, gatesUntilCoherence, coherenceAfter, type ChannelId, type Experiment, type ExpParams, type V3,
} from "../lib/quantum/noise";

type Tab = "relax" | "measure" | "channels" | "budget";
const TABS: { id: Tab; label: string }[] = [
  { id: "relax", label: "Decay of a qubit" },
  { id: "measure", label: "Measure T1 and T2" },
  { id: "channels", label: "Noise channels" },
  { id: "budget", label: "Gate budget" },
];
const f3 = (x: number) => (Math.abs(x) < 5e-4 ? "0.000" : x.toFixed(3));
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
const deg = (x: number) => (x * Math.PI) / 180;
const fromAngles = (th: number, ph: number): V3 => [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];

type Line = { name: string; pts: { x: number; y: number }[]; dash?: string };
function Chart({ lines, xmax, ymin, ymax, xl, yl, dots }: { lines: Line[]; xmax: number; ymin: number; ymax: number; xl: string; yl: string; dots?: { x: number; y: number }[] }) {
  const W = 440, H = 230, L = 40, B = 34, T = 10, R = 10;
  const X = (x: number) => L + (x / xmax) * (W - L - R);
  const Y = (y: number) => H - B - ((y - ymin) / (ymax - ymin)) * (H - B - T);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto text-quantum" role="img" aria-label={`${yl} against ${xl}`}>
        {[ymin, (ymin + ymax) / 2, ymax].map((y) => <g key={y}><line x1={L} y1={Y(y)} x2={W - R} y2={Y(y)} stroke="currentColor" className="text-ink-soft" strokeOpacity={0.2} /><text x={L - 4} y={Y(y) + 3} fontSize={9} textAnchor="end" className="fill-current text-ink-soft">{y.toFixed(1)}</text></g>)}
        {[0, 0.5, 1].map((f) => <text key={f} x={X(f * xmax)} y={H - B + 12} fontSize={9} textAnchor="middle" className="fill-current text-ink-soft">{Math.round(f * xmax)}</text>)}
        {lines.map((l, i) => <polyline key={l.name} fill="none" stroke="currentColor" strokeWidth={l.dash ? 1.5 : 2.5} strokeDasharray={l.dash} className={i % 2 === 0 ? "text-quantum" : "text-ink"} points={l.pts.map((p) => `${X(p.x).toFixed(1)},${Y(p.y).toFixed(1)}`).join(" ")} />)}
        {dots?.map((d, i) => <circle key={i} cx={X(d.x)} cy={Y(d.y)} r={2.8} className="fill-current text-ink" opacity={0.8} />)}
        <text x={(L + W) / 2} y={H - 4} fontSize={10} textAnchor="middle" className="fill-current text-ink-soft">{xl}</text>
        <text x={4} y={T + 4} fontSize={10} className="fill-current text-ink-soft">{yl}</text>
      </svg>
      <div className="flex flex-wrap gap-x-4 text-[11px] text-ink-muted">{lines.map((l, i) => <span key={l.name} className="flex items-center gap-1"><svg width="22" height="6"><line x1="0" y1="3" x2="22" y2="3" stroke="currentColor" strokeWidth={2} strokeDasharray={l.dash} className={i % 2 === 0 ? "text-quantum" : "text-ink"} /></svg>{l.name}</span>)}{dots && <span>● simulated data</span>}</div>
    </div>
  );
}

function Ball({ v, path, shape }: { v: V3; path?: V3[]; shape?: { sx: number; sz: number; dz: number } }) {
  const S = 220, C = 110, R = 84;
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[260px] h-auto text-quantum" role="img" aria-label={`Bloch vector x ${f3(v[0])}, y ${f3(v[1])}, z ${f3(v[2])}`}>
      <circle cx={C} cy={C} r={R} fill="none" stroke="currentColor" className="text-ink-soft" strokeOpacity={0.5} />
      <line x1={C - R} y1={C} x2={C + R} y2={C} stroke="currentColor" className="text-ink-soft" strokeOpacity={0.25} />
      <line x1={C} y1={C - R} x2={C} y2={C + R} stroke="currentColor" className="text-ink-soft" strokeOpacity={0.25} />
      <text x={C} y={12} fontSize={10} textAnchor="middle" className="fill-current text-ink-soft">|0⟩</text>
      <text x={C} y={S - 4} fontSize={10} textAnchor="middle" className="fill-current text-ink-soft">|1⟩</text>
      <text x={S - 4} y={C - 4} fontSize={10} textAnchor="end" className="fill-current text-ink-soft">+x</text>
      {shape && <ellipse cx={C} cy={C - shape.dz * R} rx={Math.max(0.5, shape.sx * R)} ry={Math.max(0.5, shape.sz * R)} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.5} />}
      {path && path.length > 1 && <polyline fill="none" stroke="currentColor" strokeOpacity={0.5} strokeDasharray="3 3" points={path.map((p) => `${(C + p[0] * R).toFixed(1)},${(C - p[2] * R).toFixed(1)}`).join(" ")} className="text-ink" />}
      <line x1={C} y1={C} x2={C + v[0] * R} y2={C - v[2] * R} stroke="currentColor" strokeWidth={2.5} />
      <circle cx={C + v[0] * R} cy={C - v[2] * R} r={5} className="fill-current" />
    </svg>
  );
}

export default function NoiseLab() {
  const [tab, setTab] = useState<Tab>("relax");
  const [t1, setT1] = useState(80), [t2in, setT2] = useState(60);
  const [th, setTh] = useState(90), [ph, setPh] = useState(0);
  const [t, setT] = useState(40);
  const [exp, setExp] = useState<Experiment>("t1");
  const [shots, setShots] = useState(200), [seed, setSeed] = useState(1);
  const [det, setDet] = useState(0.4), [rabi, setRabi] = useState(0.5);
  const [ch, setCh] = useState<ChannelId>("amp");
  const [cp, setCp] = useState(0.3);
  const [pg, setPg] = useState(0.01), [ng, setNg] = useState(20);
  const [gt, setGt] = useState(0.05), [bt2, setBt2] = useState(50);

  const t2 = clampT2(t1, t2in);
  const v0 = useMemo(() => fromAngles(deg(th), deg(ph)), [th, ph]);
  const vt = relax(v0, t, t1, t2);
  const path = useMemo(() => Array.from({ length: 61 }, (_, i) => relax(v0, (i / 60) * 400, t1, t2)), [v0, t1, t2]);
  const curves = useMemo(() => {
    const pts = (f: (tt: number) => number) => Array.from({ length: 81 }, (_, i) => ({ x: (i / 80) * 400, y: f((i / 80) * 400) }));
    return [
      { name: "z (population)", pts: pts((tt) => relax(v0, tt, t1, t2)[2]) },
      { name: "coherence √(x²+y²)", pts: pts((tt) => { const r = relax(v0, tt, t1, t2); return Math.hypot(r[0], r[1]); }), dash: "4 3" },
    ];
  }, [v0, t1, t2]);

  const q: ExpParams = { t1, t2, detuning: det, rabi, shots, points: 40, tmax: exp === "t1" ? t1 * 4 : Math.max(t2 * 4, 20), seed };
  const data = useMemo(() => (tab === "measure" ? runExperiment(exp, q) : []), [tab, exp, t1, t2, det, rabi, shots, seed]);
  const fit = useMemo(() => (data.length ? fitDecay(exp, data, q) : null), [data]);
  const truth = exp === "t1" ? t1 : t2;
  const fitted = fit ? fit.value : 0;
  const fitCurve = fit ? Array.from({ length: 121 }, (_, i) => { const tt = (i / 120) * q.tmax; return { x: tt, y: pOne(exp, tt, { ...q, t1: fitted, t2: fitted }) }; }) : [];
  const trueCurve = Array.from({ length: 121 }, (_, i) => { const tt = (i / 120) * q.tmax; return { x: tt, y: pOne(exp, tt, q) }; });

  const chInfo = CHANNELS.find((x) => x.id === ch)!;
  const sh = stretch(ch, cp);
  const named: { n: string; v: V3 }[] = [{ n: "|0⟩", v: [0, 0, 1] }, { n: "|1⟩", v: [0, 0, -1] }, { n: "|+⟩", v: [1, 0, 0] }, { n: "|−⟩", v: [-1, 0, 0] }, { n: "|+i⟩", v: [0, 1, 0] }];
  const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
  const sl = "w-full";

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>

      {tab === "relax" && (
        <div className="text-sm text-ink-muted">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4 text-xs">
            <label className="flex flex-col gap-1">T1 (energy relaxation): {t1}<input className={sl} type="range" min={10} max={200} value={t1} onChange={(e) => setT1(Number(e.target.value))} /></label>
            <label className="flex flex-col gap-1">T2 (phase coherence): {t2}{t2 !== t2in ? ` (limited to 2·T1)` : ""}<input className={sl} type="range" min={5} max={400} value={t2in} onChange={(e) => setT2(Number(e.target.value))} /></label>
            <label className="flex flex-col gap-1">Elapsed time t: {t}<input className={sl} type="range" min={0} max={400} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
            <label className="flex flex-col gap-1">Start state θ: {th}°<input className={sl} type="range" min={0} max={180} value={th} onChange={(e) => setTh(Number(e.target.value))} /></label>
            <label className="flex flex-col gap-1">Start state φ: {ph}°<input className={sl} type="range" min={0} max={360} value={ph} onChange={(e) => setPh(Number(e.target.value))} /></label>
            <div className="flex flex-wrap gap-2 items-end"><button className={btn} onClick={() => { setTh(180); setPh(0); }}>Start in |1⟩</button><button className={btn} onClick={() => { setTh(90); setPh(0); }}>Start in |+⟩</button></div>
          </div>
          <p className="text-[11px] text-ink-soft mb-3">Times are in arbitrary units (microseconds, for example). Real values depend on the device.</p>
          <div className="grid lg:grid-cols-[260px_1fr] gap-6">
            <div>
              <Ball v={vt} path={path} />
              <div className="grid grid-cols-2 gap-2 text-xs mt-2">
                <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">x, y, z</p><p className="font-mono text-ink">{vt.map(f3).join(", ")}</p></div>
                <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">P(0)</p><p className="font-mono text-ink">{pct(pZero(vt))}</p></div>
                <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">Purity</p><p className="font-mono text-ink">{purity(vt).toFixed(3)}</p></div>
                <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">Vector length</p><p className="font-mono text-ink">{len(vt).toFixed(3)}</p></div>
              </div>
            </div>
            <div>
              <Chart lines={curves} xmax={400} ymin={-1} ymax={1} xl="time" yl="value" />
              <p className="text-xs mt-2">Populations relax with T1 towards |0⟩ (z → 1). Coherence, the part of the state that sits on the equator, fades with T2. Pure dephasing time Tφ = {pureDephasingTime(t1, t2) === Infinity ? "infinite (T2 = 2·T1, the best case)" : pureDephasingTime(t1, t2).toFixed(1)}, from 1/T2 = 1/(2·T1) + 1/Tφ.</p>
            </div>
          </div>
        </div>
      )}

      {tab === "measure" && (
        <div className="text-sm text-ink-muted">
          <div className="flex flex-wrap gap-2 mb-3">
            {([["t1", "T1 decay"], ["ramsey", "Ramsey"], ["echo", "Spin echo"], ["rabi", "Rabi"]] as [Experiment, string][]).map(([id, name]) => <button key={id} onClick={() => setExp(id)} className={`rounded-full px-3 py-1 text-xs border ${exp === id ? "border-quantum bg-quantum-50 text-ink" : "border-line hover:border-quantum"}`}>{name}</button>)}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-3 text-xs">
            <label className="flex flex-col gap-1">True T1: {t1}<input className={sl} type="range" min={10} max={200} value={t1} onChange={(e) => setT1(Number(e.target.value))} /></label>
            <label className="flex flex-col gap-1">True T2: {t2}<input className={sl} type="range" min={5} max={400} value={t2in} onChange={(e) => setT2(Number(e.target.value))} /></label>
            <label className="flex flex-col gap-1">Shots per point: {shots}<input className={sl} type="range" min={10} max={4000} step={10} value={shots} onChange={(e) => setShots(Number(e.target.value))} /></label>
            {exp === "ramsey" && <label className="flex flex-col gap-1">Detuning: {det.toFixed(2)}<input className={sl} type="range" min={0.05} max={1.5} step={0.05} value={det} onChange={(e) => setDet(Number(e.target.value))} /></label>}
            {exp === "rabi" && <label className="flex flex-col gap-1">Rabi frequency: {rabi.toFixed(2)}<input className={sl} type="range" min={0.05} max={1.5} step={0.05} value={rabi} onChange={(e) => setRabi(Number(e.target.value))} /></label>}
          </div>
          <div className="flex gap-2 mb-3"><button className={btn} onClick={() => setSeed(seed + 1)}>Run again (new shot noise)</button></div>
          <div className="grid lg:grid-cols-2 gap-6">
            <Chart lines={[{ name: "true curve", pts: trueCurve }, { name: "fitted curve", pts: fitCurve, dash: "4 3" }]} dots={data.map((d) => ({ x: d.t, y: d.est }))} xmax={q.tmax} ymin={0} ymax={1} xl="wait time" yl="P(reading 1)" />
            <div className="text-xs leading-relaxed">
              <div className={`rounded-xl border p-3 ${Math.abs(fitted - truth) / truth < 0.1 ? "border-quantum bg-quantum-50" : "border-line"}`}>
                <p className="text-ink font-semibold">Fitted {exp === "t1" ? "T1" : exp === "ramsey" ? "T2*" : "T2"} = {fitted.toFixed(1)} (true {truth.toFixed(1)}, off by {pct(Math.abs(fitted - truth) / truth)})</p>
                <p className="mt-1">Fit by least squares over a grid of decay times. With few shots the data scatter and the fit drifts. Raise the shots to tighten it.</p>
              </div>
              <p className="mt-3 text-ink">{exp === "t1" && "Prepare |1⟩ with a π pulse, wait, then read. The chance of still reading 1 falls as e^(−t/T1)."}{exp === "ramsey" && "π/2 pulse, wait, π/2 pulse, read. The detuning makes the result oscillate while the envelope decays with T2* (the single-run dephasing time)."}{exp === "echo" && "π/2, wait, π, wait, π/2. The middle π pulse cancels slow, static frequency errors, so the decay shows the true T2. Here the wait time is the total time."}{exp === "rabi" && "Drive the qubit for a time t and read. The population oscillates at the Rabi frequency, and the oscillation fades with the decay time. This lab uses a simple decaying cosine as a model."}</p>
            </div>
          </div>
        </div>
      )}

      {tab === "channels" && (
        <div className="text-sm text-ink-muted">
          <div className="flex flex-wrap gap-2 mb-3">{CHANNELS.map((c2) => <button key={c2.id} onClick={() => setCh(c2.id)} className={`rounded-full px-3 py-1 text-xs border ${ch === c2.id ? "border-quantum bg-quantum-50 text-ink" : "border-line hover:border-quantum"}`}>{c2.name}</button>)}</div>
          <label className="flex flex-col gap-1 text-xs max-w-xs mb-3">Strength {chInfo.param} = {cp.toFixed(2)}<input className={sl} type="range" min={0} max={1} step={0.01} value={cp} onChange={(e) => setCp(Number(e.target.value))} /></label>
          <div className="grid lg:grid-cols-[260px_1fr] gap-6">
            <div><Ball v={[0, 0, 0]} shape={{ sx: sh.sx, sz: sh.sz, dz: sh.dz }} /><p className="text-[11px] text-ink-soft">Side view (x and z). The shaded shape is where the Bloch sphere ends up. The y axis is squeezed by {f3(sh.sy)}.</p></div>
            <div>
              <p className="mb-2 text-xs">{chInfo.blurb}</p>
              <table className="w-full text-xs">
                <thead className="text-ink-soft"><tr className="text-left"><th className="py-1 font-normal">Start</th><th className="font-normal">x, y, z before</th><th className="font-normal">after</th><th className="font-normal">P(0) after</th></tr></thead>
                <tbody>{named.map((s) => { const a = channelBloch(ch, cp, s.v); return <tr key={s.n} className="border-t border-line font-mono"><td className="py-1 text-ink">{s.n}</td><td>{s.v.join(", ")}</td><td>{a.map(f3).join(", ")}</td><td>{pct(pZero(a))}</td></tr>; })}</tbody>
              </table>
              <p className="text-xs mt-3">Link to T1 and T2: amplitude damping with γ = 1 − e^(−t/T1) is the T1 process, and phase damping supplies the extra dephasing needed to reach T2. The two channels together reproduce the first tab exactly; the code checks this against the Bloch equations.</p>
            </div>
          </div>
        </div>
      )}

      {tab === "budget" && (
        <div className="text-sm text-ink-muted">
          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <p className="font-semibold text-ink mb-2">Gate errors (depolarizing)</p>
              <div className="grid sm:grid-cols-2 gap-4 mb-3 text-xs">
                <label className="flex flex-col gap-1">Error per gate: {pct(pg, 2)}<input className={sl} type="range" min={0.0005} max={0.05} step={0.0005} value={pg} onChange={(e) => setPg(Number(e.target.value))} /></label>
                <label className="flex flex-col gap-1">Gates applied: {ng}<input className={sl} type="range" min={1} max={500} value={ng} onChange={(e) => setNg(Number(e.target.value))} /></label>
              </div>
              <Chart lines={[{ name: "state fidelity", pts: Array.from({ length: 101 }, (_, i) => ({ x: (i / 100) * 500, y: depolFidelityAfter(pg, (i / 100) * 500) })) }]} xmax={500} ymin={0.5} ymax={1} xl="number of gates" yl="fidelity" />
              <p className="text-xs mt-2">After {ng} gates the fidelity is <span className="font-mono text-ink">{pct(depolFidelityAfter(pg, ng), 2)}</span>. It stays above 90% for about {gatesUntil(pg, 0.9)} gates and above 99% for about {gatesUntil(pg, 0.99)}.</p>
            </div>
            <div>
              <p className="font-semibold text-ink mb-2">Idle decoherence (T2 budget)</p>
              <div className="grid sm:grid-cols-2 gap-4 mb-3 text-xs">
                <label className="flex flex-col gap-1">Gate time: {gt.toFixed(2)}<input className={sl} type="range" min={0.01} max={1} step={0.01} value={gt} onChange={(e) => setGt(Number(e.target.value))} /></label>
                <label className="flex flex-col gap-1">T2: {bt2}<input className={sl} type="range" min={5} max={400} value={bt2} onChange={(e) => setBt2(Number(e.target.value))} /></label>
              </div>
              <table className="w-full text-xs">
                <thead className="text-ink-soft"><tr className="text-left"><th className="py-1 font-normal">Coherence left</th><th className="font-normal">Gates (in time {gt.toFixed(2)} each)</th></tr></thead>
                <tbody>{[0.9, 0.5, 1 / Math.E].map((lv) => <tr key={lv} className="border-t border-line font-mono"><td className="py-1">{pct(lv, 0)}</td><td>{gatesUntilCoherence(gt, bt2, lv)}</td></tr>)}</tbody>
              </table>
              <p className="text-xs mt-2">After {ng} gates the coherence factor is {pct(coherenceAfter(gt, bt2, ng), 1)}. The ratio of T2 to gate time is a rough budget for how deep a circuit can be before the state loses its phase.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
