"use client";

import { useMemo, useState } from "react";
import { werner, bellState, chsh, corr, IDEAL, planar, localMax, gameWin, chshWithEfficiency, etaThreshold, sigmaS, simulate, searchCHSH, maxCHSH } from "../lib/quantum/bell";

type Tab = "worlds" | "state" | "efficiency" | "sampling";
const TABS: { id: Tab; label: string }[] = [
  { id: "worlds", label: "Three worlds" },
  { id: "state", label: "State and settings" },
  { id: "efficiency", label: "Detection efficiency" },
  { id: "sampling", label: "A finite experiment" },
];
const f4 = (x: number) => x.toFixed(4);
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";

function Row({ k, v, note }: { k: string; v: string; note?: string }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}

function Worlds() {
  const lm = localMax().max, q = 2 * Math.SQRT2;
  const W: { n: string; s: number; note: string }[] = [
    { n: "Local hidden variables", s: lm, note: "best of 16 deterministic strategies; mixing cannot do better" },
    { n: "Quantum mechanics", s: q, note: "Tsirelson bound, reached by Bell state with the ideal angles" },
    { n: "No-signalling box (PR box)", s: 4, note: "algebraic maximum; not known to occur in nature" },
  ];
  const max = 4;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The CHSH value S = E(a0,b0) + E(a0,b1) + E(a1,b0) − E(a1,b1) has three different ceilings, depending on what kind of theory describes the correlations. The same number sets the winning chance in the CHSH game, 1/2 + S/8.</p>
      <div className="space-y-3">
        {W.map((w) => (
          <div key={w.n}>
            <div className="flex justify-between text-sm"><span className="text-ink">{w.n}</span><span className="font-mono text-ink">S = {f4(w.s)}, game win {(100 * gameWin(w.s)).toFixed(2)}%</span></div>
            <svg viewBox="0 0 400 14" className="w-full h-3.5" role="img" aria-label={`${w.n}: S = ${f4(w.s)} out of 4`}><rect x="0" y="2" width="400" height="10" rx="3" className="fill-current text-line" /><rect x="0" y="2" width={(400 * w.s) / max} height="10" rx="3" className="fill-current text-quantum" /><line x1="200" x2="200" y1="0" y2="14" className="stroke-current text-ink" strokeWidth="1.5" /></svg>
            <p className="text-xs text-ink-soft">{w.note}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-ink-soft">The vertical line marks S = 2, the local bound. The quantum bar stops at 2.8284 and the box bar at 4.</p>
    </div>
  );
}

function State() {
  const [v, setV] = useState(1);
  const [a0, setA0] = useState(0), [a1, setA1] = useState(90), [b0, setB0] = useState(45), [b1, setB1] = useState(-45);
  const rho = useMemo(() => werner(v), [v]);
  const s = { a0: planar(a0), a1: planar(a1), b0: planar(b0), b1: planar(b1) };
  const S = chsh(rho, s);
  const best = useMemo(() => searchCHSH(rho, 4, 6, 300).value, [rho]);
  const E = [corr(rho, s.a0, s.b0), corr(rho, s.a0, s.b1), corr(rho, s.a1, s.b0), corr(rho, s.a1, s.b1)];
  const sl = (lab: string, val: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab} = {val}°<input type="range" min={-180} max={180} step={5} value={val} onChange={(e) => set(Number(e.target.value))} /></label>;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A Bell state mixed with white noise, measured along directions in one plane. The correlator for the Bell state is cos of the angle difference.</p>
      <div className="grid sm:grid-cols-5 gap-3 text-xs">
        <label className="flex flex-col gap-1">weight v = {v.toFixed(2)}<input type="range" min={0} max={1} step={0.01} value={v} onChange={(e) => setV(Number(e.target.value))} /></label>
        {sl("Alice a0", a0, setA0)}{sl("Alice a1", a1, setA1)}{sl("Bob b0", b0, setB0)}{sl("Bob b1", b1, setB1)}
      </div>
      <div className="flex gap-2"><button className={btn} onClick={() => { setA0(0); setA1(90); setB0(45); setB1(-45); }}>Ideal angles</button><button className={btn} onClick={() => { setA0(0); setA1(0); setB0(0); setB1(0); }}>All the same</button></div>
      <table className="text-sm"><tbody>
        <Row k="E(a0,b0), E(a0,b1)" v={`${f4(E[0])}, ${f4(E[1])}`} />
        <Row k="E(a1,b0), E(a1,b1)" v={`${f4(E[2])}, ${f4(E[3])}`} />
        <Row k="CHSH value S" v={f4(S)} note={Math.abs(S) > 2 ? "beyond the local bound of 2" : "within the local bound"} />
        <Row k="Best over all settings" v={f4(maxCHSH(rho))} note={`numerical search found ${f4(best)}`} />
        <Row k="CHSH game win chance" v={`${(100 * gameWin(Math.abs(S))).toFixed(2)}%`} note="1/2 + |S|/8 with the matching relabelling" />
      </tbody></table>
      <p className="text-xs text-ink-soft">With white noise the best value is 2√2 v, so the state stops violating the inequality at v = 1/√2, about 0.7071.</p>
    </div>
  );
}

function Efficiency() {
  const [eta, setEta] = useState(0.9);
  const etas = useMemo(() => Array.from({ length: 21 }, (_, i) => 0.5 + i * 0.025), []);
  const S = chshWithEfficiency(eta), thr = etaThreshold();
  const W = 520, H = 200, L = 44, B = 30, T = 10, R = 10;
  const xs = (x: number) => L + ((x - 0.5) / 0.5) * (W - L - R), ys = (y: number) => T + (1 - (y - 1.5) / 1.5) * (H - T - B);
  const pts = etas.map((e) => `${xs(e)},${ys(chshWithEfficiency(e))}`).join(" ");
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Each particle is detected with probability η. When a detector does not click, the party records +1. For a Bell state with the ideal angles this gives S = 2√2 η² + 2(1 − η)², which is this page’s own calculation, checked against the lab’s exact matrices.</p>
      <label className="flex flex-col gap-1 text-xs max-w-xs">efficiency η = {eta.toFixed(3)}<input type="range" min={0.5} max={1} step={0.005} value={eta} onChange={(e) => setEta(Number(e.target.value))} /></label>
      <table className="text-sm"><tbody>
        <Row k="S at this efficiency" v={f4(S)} note={S > 2 ? "violation survives" : "no violation: the loophole is open"} />
        <Row k="Threshold efficiency" v={f4(thr)} note="2/(1 + √2); S = 2 exactly here" />
      </tbody></table>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-xl" role="img" aria-label="CHSH value against detection efficiency">
        {[2, 2.5].map((t) => <g key={t}><line x1={L} x2={W - R} y1={ys(t)} y2={ys(t)} className="stroke-current text-line" /><text x={L - 6} y={ys(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{t}</text></g>)}
        <line x1={L} x2={W - R} y1={ys(2)} y2={ys(2)} className="stroke-current text-ink" strokeDasharray="5 4" />
        <polyline points={pts} fill="none" className="stroke-current text-quantum" strokeWidth="2" />
        <circle cx={xs(eta)} cy={ys(S)} r="4" className="fill-current text-ink" />
        {[0.5, 0.75, 1].map((t) => <text key={t} x={xs(t)} y={H - 10} textAnchor="middle" className="fill-current text-ink-soft" fontSize="11">{t}</text>)}
        <text x={W / 2} y={H - 1} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">detection efficiency</text>
      </svg>
      <p className="text-xs text-ink-soft">Dashed line: S = 2. With this simple binning rule the threshold is about 82.8 percent. Other strategies and non-maximally entangled states can tolerate lower efficiency, which I state from the literature and do not simulate.</p>
    </div>
  );
}

function Sampling() {
  const [v, setV] = useState(1);
  const [n, setN] = useState(500);
  const [seed, setSeed] = useState(1);
  const [reps, setReps] = useState<number[] | null>(null);
  const rho = useMemo(() => (v === 1 ? bellState(0) : werner(v)), [v]);
  const one = useMemo(() => simulate(rho, IDEAL, n, seed), [rho, n, seed]);
  const pred = sigmaS(rho, IDEAL, n), exact = chsh(rho, IDEAL);
  const z = (one.S - 2) / one.sigma;
  const stats = reps && { m: reps.reduce((a, b) => a + b, 0) / reps.length, sd: Math.sqrt(reps.reduce((a, b) => a + (b - reps.reduce((x, y) => x + y, 0) / reps.length) ** 2, 0) / (reps.length - 1)), below: reps.filter((x) => x <= 2).length };
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Simulate a real experiment: n rounds for each of the four setting pairs, each round giving ±1 outcomes drawn from the quantum probabilities. The estimate S is a random number with a standard error that shrinks like 1/√n.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        <label className="flex flex-col gap-1">weight v = {v.toFixed(2)}<input type="range" min={0.5} max={1} step={0.01} value={v} onChange={(e) => { setV(Number(e.target.value)); setReps(null); }} /></label>
        <label className="flex flex-col gap-1">rounds per setting pair<select className={sel} value={n} onChange={(e) => { setN(Number(e.target.value)); setReps(null); }}>{[50, 100, 250, 500, 1000, 5000].map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
        <button className={btn} onClick={() => setSeed(seed + 1)}>New run</button>
        <button className={btn} onClick={() => setReps(Array.from({ length: 200 }, (_, i) => simulate(rho, IDEAL, n, 1000 + i * 977).S))}>Repeat 200 times</button>
      </div>
      <table className="text-sm"><tbody>
        <Row k="Exact S" v={f4(exact)} />
        <Row k="This run: S ± standard error" v={`${f4(one.S)} ± ${f4(one.sigma)}`} note={`predicted standard error ${f4(pred)}`} />
        <Row k="Distance above 2" v={`${z.toFixed(1)} standard errors`} note={z > 3 ? "a clear violation" : z > 0 ? "not yet convincing" : "no violation seen"} />
        {stats && <Row k="200 runs: mean, spread" v={`${f4(stats.m)}, ${f4(stats.sd)}`} note={`${stats.below} of 200 runs at or below 2`} />}
      </tbody></table>
    </div>
  );
}

export default function BellLab({ initial = "worlds" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "worlds" && <Worlds />}
      {tab === "state" && <State />}
      {tab === "efficiency" && <Efficiency />}
      {tab === "sampling" && <Sampling />}
    </div>
  );
}
