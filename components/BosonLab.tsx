"use client";

import { useMemo, useState } from "react";
import { haarUnitary, splitter, distribution, hom11, probBoson, permanent, permanentBrute, binom, ryserOps, isCollisionFree, tvDistance, klDivergence, allSurvive } from "../lib/quantum/boson";

type Tab = "hom" | "many" | "cost" | "loss";
const TABS: { id: Tab; label: string }[] = [
  { id: "hom", label: "Two photons" },
  { id: "many", label: "Many photons" },
  { id: "cost", label: "Permanent cost" },
  { id: "loss", label: "Photon loss" },
];
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
function f2(x: number) { return Math.abs(x) >= 1000 ? x.toFixed(0) : Math.abs(x) < 0.01 && x !== 0 ? x.toExponential(0) : x.toFixed(2); }

function Row({ k, v, note }: { k: string; v: string; note?: string }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const pct = (x: number) => `${(100 * x).toFixed(1)}%`;

function Hom() {
  const [r, setR] = useState(0.5), [x, setX] = useState(1);
  const U = useMemo(() => splitter(r), [r]);
  const bosonExact = probBoson(U, [1, 1], 2), p11 = hom11(r, x), pDist = hom11(r, 0), pBunch = (1 - p11) / 2;
  const xs = Array.from({ length: 41 }, (_, i) => i / 40);
  const W = 560, H = 210, L = 46, R = 12, T = 10, B = 32, px = (v: number) => L + v * (W - L - R), py = (v: number) => T + (1 - v) * (H - T - B);
  const line = (rr: number) => xs.map((v) => `${px(v)},${py(hom11(rr, v))}`).join(" ");
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">One photon enters each input of a beam splitter. Classical particles would leave in different outputs with probability r² + (1 − r)². Identical photons interfere, and for a 50:50 splitter they never leave in different outputs. Both photons exit together, in the same port, half the time in each. Make the photons less identical and the dip fills in. This is the basic effect behind boson sampling.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`reflectivity r = ${r.toFixed(2)}`, r, 0.05, 0.95, 0.01, setR)}{slider(`photon overlap x = ${x.toFixed(2)}`, x, 0, 1, 0.01, setX)}</div>
      <div className="grid md:grid-cols-2 gap-4 items-start">
        <table className="text-sm"><tbody>
          <Row k="One photon in each output" v={pct(p11)} note="r² + (1 − r)² − 2x r (1 − r)" />
          <Row k="Both photons in output 1" v={pct(pBunch)} note="the same as for output 2" />
          <Row k="Distinguishable photons, one in each" v={pct(pDist)} note="x = 0" />
          <Row k="Identical photons by the permanent" v={pct(bosonExact)} note="(1 − 2r)², from the engine, x = 1" />
        </tbody></table>
        <div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-xl" role="img" aria-label="Coincidence probability against photon overlap">
            {[0, 0.5, 1].map((t) => <g key={t}><line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="stroke-current text-line" /><text x={L - 6} y={py(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{t.toFixed(1)}</text></g>)}
            {[0, 0.25, 0.5, 0.75, 1].map((t) => <text key={t} x={px(t)} y={H - 16} textAnchor="middle" className="fill-current text-ink-soft" fontSize="11">{t.toFixed(2)}</text>)}
            <polyline fill="none" strokeWidth="2" className="stroke-current text-quantum" points={line(r)} />
            <circle cx={px(x)} cy={py(p11)} r="4" className="fill-current text-ink" />
            <text x={W / 2} y={H - 2} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">photon overlap x (1 = identical)</text>
            <text x={12} y={H / 2} transform={`rotate(-90 12 ${H / 2})`} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">P(one in each output)</text>
          </svg>
          <p className="text-xs text-ink-soft mt-1">Curve for the chosen reflectivity. At r = 0.5 it falls from 50 percent to zero.</p>
        </div>
      </div>
      <p className="text-xs text-ink-soft">The overlap model mixes interfering and non-interfering contributions for two photons. For more photons, partial distinguishability needs a fuller treatment that this lab does not include.</p>
    </div>
  );
}

function Many() {
  const [n, setN] = useState(3), [m, setM] = useState(6), [seed, setSeed] = useState(1);
  const mm = Math.max(m, n);
  const d = useMemo(() => distribution(haarUnitary(mm, seed), n), [mm, n, seed]);
  const cf = d.pat.reduce((a, s, i) => a + (isCollisionFree(s) ? d.boson[i] : 0), 0), cfd = d.pat.reduce((a, s, i) => a + (isCollisionFree(s) ? d.dist[i] : 0), 0);
  const order = d.boson.map((_, i) => i).sort((a, b) => d.boson[b] - d.boson[a]).slice(0, 16);
  const mx = Math.max(...order.map((i) => Math.max(d.boson[i], d.dist[i])));
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Send n photons into the first n modes of a random m-mode network and compute the exact probability of every output pattern with permanents. Blue bars are identical bosons. Grey bars are distinguishable particles sent through the same network. The two differ, and the difference grows with the size of the network.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`photons n = ${n}`, n, 2, 4, 1, (v) => { setN(v); if (m < v) setM(v); })}
        {slider(`modes m = ${mm}`, mm, n, 10, 1, setM)}
        <button className={btn} onClick={() => setSeed(seed + 1)}>New random network</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4 items-start">
        <div className="space-y-3">
          <table className="text-sm"><tbody>
            <Row k="Output patterns" v={String(d.pat.length)} note={`C(${mm}+${n}−1, ${n})`} />
            <Row k="Total probability, bosons" v={d.boson.reduce((a, b) => a + b, 0).toFixed(6)} note="must be 1" />
            <Row k="Collision-free outcomes, bosons" v={pct(cf)} note="no two photons in one mode" />
            <Row k="Collision-free outcomes, distinguishable" v={pct(cfd)} />
            <Row k="Total variation distance" v={tvDistance(d.boson, d.dist).toFixed(3)} note="0 identical, 1 disjoint" />
            <Row k="KL divergence boson to distinguishable" v={klDivergence(d.boson, d.dist).toFixed(3)} note="in nats" />
          </tbody></table>
        </div>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 380 250" className="w-full border border-line rounded" role="img" aria-label="Probabilities of the sixteen likeliest output patterns">
            {order.map((i, k) => { const y = 8 + k * 15; return <g key={i}><text x="4" y={y + 9} className="fill-current text-ink-soft" fontSize="8" fontFamily="monospace">{d.pat[i].join("")}</text><rect x="64" y={y} width={(d.boson[i] / mx) * 300} height="6" className="fill-current text-quantum" /><rect x="64" y={y + 6} width={(d.dist[i] / mx) * 300} height="5" fill="rgb(160,160,170)" /></g>; })}
          </svg>
          <p className="text-xs text-ink-soft mt-1">Sixteen likeliest patterns for bosons. Each label lists the photon number in each mode.</p>
        </div>
      </div>
      <p className="text-xs text-ink-soft">The exact calculation is fine at this size. The number of patterns and the cost of each permanent are what grow. See the next tab.</p>
    </div>
  );
}

function Cost() {
  const [rows, setRows] = useState<{ n: number; ms: number }[] | null>(null);
  const [check, setCheck] = useState<string>("");
  const run = () => {
    const out: { n: number; ms: number }[] = [];
    for (const n of [8, 10, 12, 14, 16, 18, 20]) { const U = haarUnitary(n, 3); const t0 = performance.now(); permanent(U.re, U.im); out.push({ n, ms: performance.now() - t0 }); }
    setRows(out);
    let w = 0; for (let k = 1; k <= 7; k++) { const U = haarUnitary(k + 1, 40 + k), a = permanent(U.re.slice(0, k).map((r) => r.slice(0, k)), U.im.slice(0, k).map((r) => r.slice(0, k))), b = permanentBrute(U.re.slice(0, k).map((r) => r.slice(0, k)), U.im.slice(0, k).map((r) => r.slice(0, k))); w = Math.max(w, Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])); }
    setCheck(w.toExponential(1));
  };
  const ns = [4, 8, 12, 16, 20, 30, 40, 50];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Every output probability is the squared magnitude of a permanent. The permanent looks like a determinant without the minus signs, yet it has no known efficient algorithm. The best general methods, such as Ryser&apos;s formula with Gray-code updates used here, take about n · 2ⁿ operations for an n × n matrix. Run the timing to see the doubling per photon on your own machine.</p>
      <button className={btn} onClick={run}>Time n = 8 to 20 (takes a moment)</button>
      {rows && (<>
        <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">n</th><th className="py-1 pr-3 font-normal">Measured time (ms)</th><th className="py-1 pr-3 font-normal">n · 2ⁿ</th><th className="py-1 pr-3 font-normal">Time ratio to previous row</th></tr></thead>
          <tbody>{rows.map((r, i) => <tr key={r.n} className="border-t border-line"><td className="py-1 pr-3 font-mono">{r.n}</td><td className="py-1 pr-3 font-mono">{r.ms.toFixed(1)}</td><td className="py-1 pr-3 font-mono">{ryserOps(r.n).toExponential(2)}</td><td className="py-1 pr-3 font-mono">{i === 0 ? "" : (r.ms / Math.max(rows[i - 1].ms, 0.05)).toFixed(1)}</td></tr>)}</tbody></table></div>
        <p className="text-xs text-ink-soft">Gray-code Ryser against brute-force sum over all permutations, n = 1 to 7: largest difference {check}. Two steps in n multiply the work by about 4 to 5, with early rows noisy because they take under a millisecond.</p>
      </>)}
      <div className="overflow-x-auto"><table className="text-xs w-full"><caption className="text-left text-ink-soft py-1">Operation counts and patterns for larger sizes (this page&apos;s own arithmetic)</caption><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">n photons</th><th className="py-1 pr-3 font-normal">n · 2ⁿ operations, one permanent</th><th className="py-1 pr-3 font-normal">Output patterns for m = n²</th></tr></thead>
        <tbody>{ns.map((n) => <tr key={n} className="border-t border-line"><td className="py-1 pr-3 font-mono">{n}</td><td className="py-1 pr-3 font-mono">{ryserOps(n).toExponential(2)}</td><td className="py-1 pr-3 font-mono">{binom(n * n + n - 1, n).toExponential(2)}</td></tr>)}</tbody></table></div>
      <p className="text-xs text-ink-soft">Sampling one outcome does not need all patterns, and cleverer classical algorithms than this one exist, so these counts are not the cost of classically sampling. They show why exact enumeration stops early.</p>
    </div>
  );
}

function Loss() {
  const [eta, setEta] = useState(0.8), [n, setN] = useState(20);
  const ns = Array.from({ length: 50 }, (_, i) => i + 1);
  const W = 560, H = 220, L = 52, R = 12, T = 10, B = 32, lo = -12, px = (v: number) => L + ((v - 1) / 49) * (W - L - R), py = (y: number) => T + (1 - (Math.log10(Math.max(y, 1e-12)) - lo) / (0 - lo)) * (H - T - B);
  const curve = (e: number) => ns.map((k) => `${px(k)},${py(allSurvive(e, k))}`).join(" ");
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Real photons are lost in sources, circuits and detectors. If each photon survives with probability η, the chance that all n arrive is ηⁿ. Boson sampling counts only the events in which all n photons are detected, so the useful event rate falls exponentially with n, and the lost photons also change what the interference looks like.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`survival per photon η = ${eta.toFixed(2)}`, eta, 0.3, 0.99, 0.01, setEta)}{slider(`photons n = ${n}`, n, 2, 50, 1, setN)}</div>
      <table className="text-sm"><tbody>
        <Row k="Probability that all photons arrive" v={allSurvive(eta, n).toExponential(2)} note="η to the power n" />
        <Row k="Source pulses per complete event" v={(1 / allSurvive(eta, n)).toExponential(2)} note="one over that probability" />
      </tbody></table>
      <div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label="Probability that all photons arrive against photon number">
          {[0, -4, -8, -12].map((t) => <g key={t}><line x1={L} x2={W - R} y1={T + (1 - (t - lo) / (0 - lo)) * (H - T - B)} y2={T + (1 - (t - lo) / (0 - lo)) * (H - T - B)} className="stroke-current text-line" /><text x={L - 6} y={T + (1 - (t - lo) / (0 - lo)) * (H - T - B) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">1e{t}</text></g>)}
          {[1, 10, 20, 30, 40, 50].map((t) => <text key={t} x={px(t)} y={H - 16} textAnchor="middle" className="fill-current text-ink-soft" fontSize="11">{t}</text>)}
          {[0.5, 0.8, 0.95].map((e, i) => <polyline key={e} fill="none" strokeWidth="1.6" strokeDasharray={i === 0 ? "2 3" : i === 1 ? "6 4" : undefined} className="stroke-current text-ink-soft" points={curve(e)} />)}
          <polyline fill="none" strokeWidth="2.2" className="stroke-current text-quantum" points={curve(eta)} />
          <text x={W / 2} y={H - 2} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">photons n</text>
        </svg>
        <p className="text-xs text-ink-soft mt-1">Blue: chosen η. Grey: η = 0.5 (dotted), 0.8 (dashed), 0.95 (solid).</p>
      </div>
      <p className="text-xs text-ink-soft">This is the loss of whole events only. It ignores dark counts, imperfect photon purity and the question of whether sampling with some photons lost can still be hard for classical computers. That is an active research question, and the guide on photon loss below summarises what the papers in the references show.</p>
    </div>
  );
}

export default function BosonLab({ initial = "hom" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "hom" && <Hom />}
      {tab === "many" && <Many />}
      {tab === "cost" && <Cost />}
      {tab === "loss" && <Loss />}
    </div>
  );
}
