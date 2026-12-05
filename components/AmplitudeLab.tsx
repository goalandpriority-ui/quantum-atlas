"use client";

import { useMemo, useState } from "react";
import {
  ampRun, ampClosed, estimateDist, expectedAbsError, errorBound, probWithinBound, groverCalls, mcExpectedAbsError, typicalQaeError, typicalMcError,
  groverAngle, successAfter, bestIterations, countDist, probExactCount, countingQubitsFor, bits,
} from "../lib/quantum/amplitude";

type Tab = "estimate" | "grover" | "compare" | "counting";
const TABS: { id: Tab; label: string }[] = [
  { id: "estimate", label: "Estimate an amplitude" },
  { id: "grover", label: "Grover rotation" },
  { id: "compare", label: "Against sampling" },
  { id: "counting", label: "Quantum counting" },
];

const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const sci = (x: number) => (x === 0 ? "0" : x < 1e-14 ? "below 1e-14" : x.toExponential(2));

function Bars({ probs, n, label, mark }: { probs: number[]; n: number; label: string; mark?: number[] }) {
  const max = Math.max(...probs, 1e-12);
  return (
    <div>
      <div className="flex items-end gap-px h-24 rounded-lg border border-line p-1" role="img" aria-label={label}>
        {probs.map((p, i) => (
          <div key={i} title={`${bits(i, n)}: ${pct(p, 2)}`} className={`flex-1 min-w-px rounded-sm ${mark?.includes(i) ? "bg-quantum" : "bg-quantum/50"}`} style={{ height: `${Math.max(p > 1e-9 ? 3 : 0, (p / max) * 100)}%` }} />
        ))}
      </div>
      <div className="flex justify-between text-[10px] text-ink-soft mt-1 font-mono"><span>{bits(0, n)}</span><span>{bits(probs.length - 1, n)}</span></div>
    </div>
  );
}

function LineChart({ series, logx, logy, label, xTitle, yTitle }: {
  series: { name: string; xs: number[]; ys: number[]; cls: string; dash?: string }[]; logx?: boolean; logy?: boolean; label: string; xTitle: string; yTitle: string;
}) {
  const W = 560, H = 220, L = 52, R = 12, T = 10, B = 34;
  const fx = (x: number) => (logx ? Math.log10(x) : x), fy = (y: number) => (logy ? Math.log10(Math.max(y, 1e-16)) : y);
  const all = series.flatMap((s) => s.xs.map((x, i) => [fx(x), fy(s.ys[i])]));
  let x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0]));
  let y0 = Math.min(...all.map((p) => p[1])), y1 = Math.max(...all.map((p) => p[1]));
  if (logy) { y0 = Math.floor(y0); y1 = Math.ceil(y1); } else { const pad = (y1 - y0) * 0.08 || 0.1; y0 -= pad; y1 += pad; }
  if (x1 === x0) x1 += 1;
  if (y1 === y0) y1 += 1;
  const px = (x: number) => L + ((fx(x) - x0) / (x1 - x0)) * (W - L - R), py = (y: number) => T + (1 - (fy(y) - y0) / (y1 - y0)) * (H - T - B);
  const yTicks = logy ? Array.from({ length: Math.min(8, y1 - y0 + 1) }, (_, i) => y0 + Math.round(((y1 - y0) / Math.max(1, Math.min(7, y1 - y0))) * i)) : [y0, (y0 + y1) / 2, y1];
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={label}>
        {yTicks.map((v, i) => { const yy = T + (1 - (v - y0) / (y1 - y0)) * (H - T - B); return (
          <g key={i}><line x1={L} x2={W - R} y1={yy} y2={yy} stroke="currentColor" className="text-line" strokeWidth={1} /><text x={L - 6} y={yy + 3} textAnchor="end" fontSize={9} fill="currentColor" className="text-ink-soft">{logy ? `1e${v}` : v.toFixed(2)}</text></g>
        ); })}
        <line x1={L} x2={L} y1={T} y2={H - B} stroke="currentColor" className="text-line" />
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="currentColor" className="text-line" />
        {series.map((s) => (
          <polyline key={s.name} fill="none" stroke="currentColor" strokeWidth={1.8} strokeDasharray={s.dash} className={s.cls}
            points={s.xs.map((x, i) => `${px(x).toFixed(1)},${py(s.ys[i]).toFixed(1)}`).join(" ")} />
        ))}
        <text x={(L + W - R) / 2} y={H - 6} textAnchor="middle" fontSize={10} fill="currentColor" className="text-ink-soft">{xTitle}</text>
        <text x={10} y={(T + H - B) / 2} textAnchor="middle" fontSize={10} fill="currentColor" className="text-ink-soft" transform={`rotate(-90 10 ${(T + H - B) / 2})`}>{yTitle}</text>
      </svg>
      <div className="flex flex-wrap gap-4 text-[11px] text-ink-soft mt-1">
        {series.map((s) => <span key={s.name} className="flex items-center gap-1"><svg width="22" height="6"><line x1="0" x2="22" y1="3" y2="3" stroke="currentColor" strokeWidth={2} strokeDasharray={s.dash} className={s.cls} /></svg>{s.name}</span>)}
      </div>
    </div>
  );
}


// ------------------------------------------------------------------ estimate

function Estimate() {
  const [a, setA] = useState(0.3);
  const [t, setT] = useState(6);
  const Nc = 1 << t;
  const run = useMemo(() => (t <= 8 ? ampRun(t, a) : null), [t, a]);
  const probs = useMemo(() => ampClosed(t, a), [t, a]);
  const dist = useMemo(() => estimateDist(t, a).slice().sort((x, y) => y.p - x.p).slice(0, 6), [t, a]);
  const bound = errorBound(t, a);
  const within = probWithinBound(t, a);
  const eAbs = expectedAbsError(t, a);
  const calls = groverCalls(t);
  const mc = mcExpectedAbsError(calls, a);
  const diff = run ? Math.max(...run.probs.map((p, i) => Math.abs(p - probs[i]))) : null;
  const best = dist[0];
  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">True amplitude squared a = {a.toFixed(3)}<input type="range" min={0.005} max={0.995} step={0.005} value={a} onChange={(e) => setA(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Counting qubits t = {t} (grid of {Nc})<input type="range" min={2} max={9} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
      </div>
      <p className="text-xs mb-3">An oracle marks a fraction a of all items, so measuring a uniform superposition gives a marked item with chance a. Amplitude estimation finds a without sampling that chance directly: it runs phase estimation on the Grover operator, whose eigenphases are ±θ/π with sin²θ = a.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Counting register outcomes</p>
          <Bars probs={probs} n={t} label={`Outcome probabilities over ${Nc} counting values`} mark={dist.slice(0, 1).flatMap((d) => [d.m, (Nc - d.m) % Nc])} />
          <p>Two peaks, at m and N − m, because the start state is a mix of the two Grover eigenvectors. They give the same estimate sin²(πm/N).</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Estimates, most likely first</p>
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">m (or N−m)</th><th className="font-normal">Estimate of a</th><th className="font-normal">Chance</th></tr></thead>
            <tbody>{dist.map((d) => <tr key={d.m} className="border-t border-line"><td>{d.m}</td><td>{d.est.toFixed(5)}</td><td>{pct(d.p, 2)}</td></tr>)}</tbody>
          </table>
          <p className="font-sans">Best estimate {best.est.toFixed(4)} against true {a.toFixed(4)}: off by {Math.abs(best.est - a).toExponential(1)}.</p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Accuracy</p>
          <p>Textbook bound: |estimate − a| ≤ 2π√(a(1−a))/N + π²/N² = <strong className="text-ink font-mono">{bound.toExponential(2)}</strong>, which holds with chance at least 8/π² = 81.1%.</p>
          <p>Exact chance of landing within that bound: <strong className="text-ink font-mono">{pct(within, 2)}</strong>. Expected absolute error: <strong className="text-ink font-mono">{eAbs.toExponential(2)}</strong>.</p>
          {diff !== null && <p>Largest difference between the circuit simulation and the closed form: <span className="font-mono">{diff < 1e-12 ? "below 1e-12" : diff.toExponential(1)}</span>.</p>}
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Cost</p>
          <p>Grover operator applications: 2^t − 1 = <strong className="text-ink font-mono">{calls.toLocaleString()}</strong>.</p>
          <p>A classical sample mean using the same number of oracle calls has expected error <strong className="text-ink font-mono">{mc.toExponential(2)}</strong>, which is {mc > eAbs ? `${(mc / eAbs).toFixed(1)}× larger` : `${(eAbs / mc).toFixed(1)}× smaller`} than the quantum value for this a.</p>
          <p>The quantum error jumps up and down as a moves, because it depends on how close a sits to a grid point. See the Against sampling tab for the average.</p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ grover

function GroverRot() {
  const [n, setN] = useState(10);
  const [M, setM] = useState(1);
  const [k, setK] = useState(0);
  const N = 1 << n;
  const Mm = Math.min(M, N - 1);
  const th = groverAngle(Mm, N);
  const kb = bestIterations(Mm, N);
  const rows = Array.from({ length: Math.min(kb + 3, 16) }, (_, i) => i);
  const kk = Math.min(k, 200);
  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Search qubits n = {n} (N = {N.toLocaleString()})<input type="range" min={2} max={20} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Marked items M = {Mm}<input type="range" min={1} max={Math.min(64, N - 1)} value={Mm} onChange={(e) => setM(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Iterations k = {kk}<input type="range" min={0} max={200} value={kk} onChange={(e) => setK(Number(e.target.value))} /></label>
      </div>
      <p className="text-xs mb-3">Each Grover iteration rotates the state by 2θ in a plane spanned by the unmarked and marked parts, where sin²θ = M/N. After k iterations the angle is (2k + 1)θ and the chance of a marked result is sin²((2k + 1)θ).</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">The numbers</p>
          <p>θ = <span className="font-mono text-ink">{th.toFixed(5)}</span> rad = {(th * 180 / Math.PI).toFixed(3)}°. Step size 2θ = {(2 * th * 180 / Math.PI).toFixed(3)}°.</p>
          <p>a = M/N = <span className="font-mono">{(Mm / N).toExponential(3)}</span>.</p>
          <p>After {kk} iterations: angle {(((2 * kk + 1) * th) * 180 / Math.PI).toFixed(2)}°, chance of a marked result <strong className="text-ink font-mono">{pct(successAfter(kk, Mm, N), 3)}</strong>.</p>
          <p>Best number of iterations: <strong className="text-ink font-mono">{kb}</strong>, about π/(4θ) − ½ = {(Math.PI / (4 * th) - 0.5).toFixed(2)}, giving {pct(successAfter(kb, Mm, N), 3)}.</p>
          <p>The Grover operator has eigenvalues e^(±2iθ). Phase estimation reads θ from them, and that is amplitude estimation.</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs">
          <p className="text-ink mb-2">Success chance by iteration</p>
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">k</th><th className="font-normal">Angle</th><th className="font-normal">Chance</th></tr></thead>
            <tbody>{rows.map((i) => <tr key={i} className={`border-t border-line ${i === kb ? "text-ink" : ""}`}><td>{i}{i === kb ? " (best)" : ""}</td><td>{(((2 * i + 1) * th) * 180 / Math.PI).toFixed(1)}°</td><td>{pct(successAfter(i, Mm, N), 2)}</td></tr>)}</tbody>
          </table>
          <p className="mt-2 font-sans">Past the best k the rotation overshoots and the chance falls again. Knowing M, or at least a, in advance is what lets you stop at the right iteration. Counting finds M.</p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ compare

function Compare() {
  const [t, setT] = useState(7);
  const ts = [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const data = useMemo(() => ts.map((x) => ({ t: x, calls: groverCalls(x), q: typicalQaeError(x), m: typicalMcError(groverCalls(x)) })), []);
  const row = data.find((d) => d.t === t)!;
  return (
    <div className="text-sm text-ink-muted">
      <label className="flex flex-col gap-1 text-xs max-w-xs mb-4">Highlight t = {t} ({groverCalls(t).toLocaleString()} oracle-level calls)<input type="range" min={2} max={10} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
      <div className="rounded-xl border border-line p-3">
        <LineChart logx logy label="Expected absolute error against Grover operator applications, quantum and classical" xTitle="Applications of the Grover operator (or samples)" yTitle="Expected error"
          series={[
            { name: "Amplitude estimation (average over a)", xs: data.map((d) => d.calls), ys: data.map((d) => d.q), cls: "text-quantum" },
            { name: "Classical sampling, same number of calls", xs: data.map((d) => d.calls), ys: data.map((d) => d.m), cls: "text-ink-soft", dash: "5 3" },
          ]} />
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">At t = {t}</p>
          <p>Quantum: <strong className="text-ink font-mono">{row.q.toExponential(2)}</strong>. Classical with {row.calls.toLocaleString()} samples: <strong className="text-ink font-mono">{row.m.toExponential(2)}</strong>.</p>
          <p>Ratio classical / quantum: <strong className="text-ink font-mono">{(row.m / row.q).toFixed(1)}</strong>.</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Reading it</p>
          <p>On the log-log plot, sampling error falls with slope about −½ and amplitude estimation with a slope between −½ and −1 here, approaching −1 as t grows. That is the quadratic speedup: error 1/N for N calls against 1/√N.</p>
          <p>For very few calls the two are about equal, and the quantum method pulls ahead from about 15 calls, reaching a factor of about 4 at 1,000 calls. The averages are over 40 values of a spread between 0.02 and 0.98.</p>
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">A call here means one application of the Grover operator, which itself contains one run of the oracle and one run of the state-preparation circuit. A sample for the classical method means one run of the same state-preparation circuit and a measurement. The comparison counts both as one call, which is the usual convention but ignores that a quantum call acts on a larger register and needs error correction.</p>
    </div>
  );
}

// ------------------------------------------------------------------ counting

function Counting() {
  const [n, setN] = useState(10);
  const [M, setM] = useState(5);
  const [t, setT] = useState(9);
  const N = 1 << n;
  const Mm = Math.min(M, Math.floor(N / 2));
  const dist = useMemo(() => countDist(t, Mm, N).slice().sort((x, y) => y.p - x.p).slice(0, 6), [t, Mm, N]);
  const exact = useMemo(() => probExactCount(t, Mm, N), [t, Mm, N]);
  const need50 = useMemo(() => countingQubitsFor(Mm, N, 0.5), [Mm, N]);
  const need90 = useMemo(() => countingQubitsFor(Mm, N, 0.9), [Mm, N]);
  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Search qubits n = {n} (N = {N.toLocaleString()})<input type="range" min={4} max={12} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">True number of marked items M = {Mm}<input type="range" min={1} max={Math.min(200, Math.floor(N / 2))} value={Mm} onChange={(e) => setM(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Counting qubits t = {t}<input type="range" min={2} max={12} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
      </div>
      <p className="text-xs mb-3">Quantum counting is amplitude estimation with a = M/N. The estimate of M is N·sin²(πm/2^t). Because M is a whole number, rounding the estimate gives the exact count when t is large enough.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Estimates of M, most likely first</p>
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">m</th><th className="font-normal">Estimate of M</th><th className="font-normal">Rounded</th><th className="font-normal">Chance</th></tr></thead>
            <tbody>{dist.map((d) => <tr key={d.m} className="border-t border-line"><td>{d.m}</td><td>{d.est.toFixed(3)}</td><td>{Math.round(d.est)}</td><td>{pct(d.p, 2)}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">How good is the count?</p>
          <p>Chance that the rounded count equals the true M = {Mm}: <strong className="text-ink font-mono">{pct(exact, 1)}</strong>.</p>
          <p>Counting qubits needed for the exact count with chance at least 50%: <strong className="text-ink font-mono">{need50 ?? "over 14"}</strong>; at least 90%: <strong className="text-ink font-mono">{need90 ?? "over 14"}</strong>.</p>
          <p>Grover operator applications at t = {t}: <span className="font-mono text-ink">{groverCalls(t).toLocaleString()}</span>. A classical scan of all {N.toLocaleString()} items would need {N.toLocaleString()} oracle calls.</p>
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">Counting is useful before a search: once M is known, Grover search can be stopped at the right iteration. Note the cost: an exact count at high confidence needs about 4π√(N·M) calls. That is of order √N for a single marked item, but with the constant 4π it is already close to N at N = 1,024, so the saving only appears for larger N.</p>
    </div>
  );
}

export default function AmplitudeLab({ initial = "estimate" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>
      {tab === "estimate" && <Estimate />}
      {tab === "grover" && <GroverRot />}
      {tab === "compare" && <Compare />}
      {tab === "counting" && <Counting />}
    </div>
  );
}
