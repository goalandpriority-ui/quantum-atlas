"use client";

import { useMemo, useState } from "react";
import { randomCircuit, run, probs, porterThomas, gateCounts, xebExact, xebSampled, noisyDistribution, predictedFidelity, droppedDistribution, cutDistribution, memoryBytes, GATE_NAMES } from "../lib/quantum/rcs";
import { mulberry32 } from "../lib/quantum/sim";

type Tab = "pt" | "xeb" | "short" | "cost";
const TABS: { id: Tab; label: string }[] = [
  { id: "pt", label: "Circuit and Porter-Thomas" },
  { id: "xeb", label: "XEB and noise" },
  { id: "short", label: "Shortcuts and sampling" },
  { id: "cost", label: "Memory and time" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
function Row({ k, v, note }: { k: string; v: string; note?: string }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
function bytesText(b: number) { const u = ["bytes", "kB", "MB", "GB", "TB", "PB", "EB", "ZB"]; let i = 0; while (b >= 1000 && i < u.length - 1) { b /= 1000; i++; } return `${b.toPrecision(3)} ${u[i]}`; }

function Pt() {
  const [n, setN] = useState(8), [d, setD] = useState(12), [seed, setSeed] = useState(1);
  const c = useMemo(() => randomCircuit(n, d, seed), [n, d, seed]);
  const p = useMemo(() => probs(run(c)), [c]);
  const N = 1 << n, bins = 24, xmax = 6, pt = useMemo(() => porterThomas(p, bins, xmax), [p]);
  const W = 560, H = 220, L = 46, R = 12, T = 10, B = 32, ymax = Math.max(1.05, ...pt.density), px = (x: number) => L + (x / xmax) * (W - L - R), py = (y: number) => T + (1 - y / ymax) * (H - T - B);
  const g = gateCounts(c);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A random circuit applies a random single-qubit gate to every qubit and then entangling CZ gates on neighbouring pairs, layer after layer. After enough layers the output probabilities p look like random numbers with a known shape: N·p, where N = 2ⁿ, follows an exponential distribution, called Porter-Thomas. The bars show the simulated values and the curve is e⁻ˣ.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`qubits n = ${n}`, n, 4, 12, 1, setN)}{slider(`layers (depth) = ${d}`, d, 1, 24, 1, setD)}<button className={btn} onClick={() => setSeed(seed + 1)}>New random circuit</button></div>
      <div className="grid md:grid-cols-2 gap-4 items-start">
        <div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-xl" role="img" aria-label="Histogram of N times probability against the exponential curve">
            {[0, ymax / 2, ymax].map((t) => <g key={t}><line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="stroke-current text-line" /><text x={L - 6} y={py(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{t.toFixed(2)}</text></g>)}
            {[0, 1, 2, 3, 4, 5, 6].map((t) => <text key={t} x={px(t)} y={H - 16} textAnchor="middle" className="fill-current text-ink-soft" fontSize="11">{t}</text>)}
            {pt.density.map((v, i) => <rect key={i} x={px((i * xmax) / bins) + 1} y={py(v)} width={(W - L - R) / bins - 2} height={Math.max(0, H - B - py(v))} className="fill-current text-quantum" opacity="0.55" />)}
            <polyline fill="none" strokeWidth="2" className="stroke-current text-ink" points={Array.from({ length: 61 }, (_, i) => `${px((i / 60) * xmax)},${py(Math.exp(-(i / 60) * xmax))}`).join(" ")} />
            <text x={W / 2} y={H - 2} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">N · probability of an outcome</text>
          </svg>
          <p className="text-xs text-ink-soft mt-1">Bars: share of outcomes at each value of N·p. Line: e⁻ˣ.</p>
        </div>
        <table className="text-sm"><tbody>
          <Row k="Outcomes N" v={String(N)} />
          <Row k="Gates" v={`${g.one} one-qubit, ${g.two} CZ`} />
          <Row k="N · Σp²" v={(N * pt.collision).toFixed(3)} note={`Porter-Thomas gives ${(2 * N / (N + 1)).toFixed(3)}`} />
          <Row k="ln N minus entropy" v={(pt.maxEntropy - pt.entropy).toFixed(3)} note="Porter-Thomas gives about 0.423 for large N" />
          <Row k="Largest N · p" v={(N * Math.max(...p)).toFixed(2)} />
          <Row k="Layer 1 gates" v={c.layers[0].g.slice(0, 8).map((x) => GATE_NAMES[x]).join(" ")} note="first eight qubits" />
        </tbody></table>
      </div>
      <p className="text-xs text-ink-soft">At depth 1 there is no entanglement and the probabilities are a product, far from Porter-Thomas. As depth grows N · Σp² falls toward 2 and the histogram follows the curve. A single circuit at eight qubits scatters around the ideal values, so press the button a few times.</p>
    </div>
  );
}

function Xeb() {
  const [n, setN] = useState(8), [d, setD] = useState(12), [eps, setEps] = useState(0.006), [res, setRes] = useState<null | { x: number; pred: number; self: number }>(null);
  const run1 = () => { const c = randomCircuit(n, d, 5), p = probs(run(c)), q = noisyDistribution(c, eps / 5, eps, 120, 11); setRes({ x: xebExact(p, q), pred: predictedFidelity(c, eps / 5, eps), self: xebExact(p, p) }); };
  const c0 = useMemo(() => randomCircuit(n, d, 5), [n, d]);
  const g = gateCounts(c0);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Linear cross-entropy benchmarking (XEB) scores a noisy device by how much probability it puts on outcomes that the ideal circuit favours: F = N · Σ q(x) p(x) − 1, where p is the ideal distribution and q the device distribution. It is near 1 for a perfect device and 0 for uniform noise. Here random Pauli errors are inserted after each gate with probability ε on two-qubit gates and ε/5 on one-qubit gates, and the noisy distribution is averaged over 120 runs.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`qubits n = ${n}`, n, 4, 10, 1, (v) => { setN(v); setRes(null); })}{slider(`layers = ${d}`, d, 2, 20, 1, (v) => { setD(v); setRes(null); })}{slider(`two-qubit error ε = ${(100 * eps).toFixed(2)}%`, eps, 0.001, 0.03, 0.001, (v) => { setEps(v); setRes(null); })}<button className={btn} onClick={run1}>Run (a few seconds)</button></div>
      <table className="text-sm"><tbody>
        <Row k="Gates in this circuit" v={`${g.one} + ${g.two}`} note="one-qubit and CZ" />
        <Row k="Product of gate fidelities" v={predictedFidelity(c0, eps / 5, eps).toFixed(4)} note="(1 − ε/5)^G1 · (1 − ε)^G2" />
        {res && <Row k="Noise-free XEB of this circuit" v={res.self.toFixed(3)} note="N Σp² − 1, close to 1 only when Porter-Thomas holds" />}
        {res && <Row k="Measured XEB with noise" v={res.x.toFixed(3)} note="average over 120 noisy runs, exact expectation" />}
        {res && <Row k="Product times noise-free XEB" v={(res.pred * res.self).toFixed(3)} note="the simple prediction" />}
      </tbody></table>
      <p className="text-xs text-ink-soft">The product of gate fidelities is a simple prediction for XEB, the model the 2019 experiment reports predicts its scores. In small circuits it is only roughly right, and it tends to underestimate XEB when the fidelity is low, because a few errors do not fully scramble the output. The page&apos;s table shows numbers averaged over three circuits.</p>
    </div>
  );
}

function Short() {
  const [out, setOut] = useState<null | { frac: number; x: number }[]>(null);
  const [samp, setSamp] = useState<null | { M: number; mean: number; sd: number }[]>(null);
  const cs = useMemo(() => Array.from({ length: 5 }, (_, s) => { const c = randomCircuit(8, 12, 400 + s); return { c, p: probs(run(c)) }; }), []);
  const runDrop = () => setOut([0, 0.05, 0.1, 0.25, 0.5, 1].map((f) => ({ frac: f, x: cs.reduce((a, { c, p }, i) => a + (f === 0 ? xebExact(p, p) : xebExact(p, droppedDistribution(c, f, 40 + i))) / cs.length, 0) })));
  const runSamp = () => { const p = cs[0].p, rnd = mulberry32(9); setSamp([100, 1000, 10000].map((M) => { const xs = Array.from({ length: 20 }, () => xebSampled(p, p, M, rnd)), mean = xs.reduce((a, b) => a + b) / 20; return { M, mean, sd: Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / 19) }; }));};
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Two questions about the score itself. First, can a cheaper classical computation, with some entangling gates deleted, earn a good XEB? Second, how many samples does it take to measure XEB reliably? The first uses the average of five eight-qubit, twelve-layer circuits. The second uses one of them.</p>
      <div className="flex flex-wrap gap-3"><button className={btn} onClick={runDrop}>Delete a fraction of the CZ gates</button><button className={btn} onClick={runSamp}>Sample the ideal circuit</button></div>
      {out && <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">CZ gates deleted</th><th className="py-1 pr-3 font-normal">XEB of the shortcut (average of 5 circuits)</th></tr></thead><tbody>{out.map((r) => <tr key={r.frac} className="border-t border-line"><td className="py-1 pr-3 font-mono">{(100 * r.frac).toFixed(0)}%</td><td className="py-1 pr-3 font-mono">{r.x.toFixed(3)}</td></tr>)}</tbody></table></div>}
      {samp && <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Samples M</th><th className="py-1 pr-3 font-normal">Mean XEB estimate</th><th className="py-1 pr-3 font-normal">Spread over 20 repeats</th></tr></thead><tbody>{samp.map((r) => <tr key={r.M} className="border-t border-line"><td className="py-1 pr-3 font-mono">{r.M}</td><td className="py-1 pr-3 font-mono">{r.mean.toFixed(3)}</td><td className="py-1 pr-3 font-mono">{r.sd.toFixed(3)}</td></tr>)}</tbody></table></div>}
      <p className="text-xs text-ink-soft">In these circuits, deleting even a few entangling gates removes most of the XEB, so crude shortcuts of this kind do badly. This says nothing about cleverer classical methods, which the guide on classical simulation discusses. The spread of the estimate falls roughly as one over the square root of the number of samples.</p>
    </div>
  );
}

function Cost() {
  const [rows, setRows] = useState<{ n: number; ms: number }[] | null>(null);
  const go = () => { const out: { n: number; ms: number }[] = []; for (const n of [12, 14, 16, 18, 20]) { const c = randomCircuit(n, 12, 1), t0 = performance.now(); run(c); out.push({ n, ms: performance.now() - t0 }); } setRows(out); };
  const ns = [20, 30, 40, 50, 53, 60];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The exact state vector of n qubits has 2ⁿ complex amplitudes. At 16 bytes each that is 16 · 2ⁿ bytes, which doubles with every added qubit. Run the timing to see the work double on your machine as well.</p>
      <button className={btn} onClick={go}>Time 12 to 20 qubits at 12 layers</button>
      {rows && <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Qubits</th><th className="py-1 pr-3 font-normal">Time (ms)</th><th className="py-1 pr-3 font-normal">Ratio to previous row</th></tr></thead><tbody>{rows.map((r, i) => <tr key={r.n} className="border-t border-line"><td className="py-1 pr-3 font-mono">{r.n}</td><td className="py-1 pr-3 font-mono">{r.ms.toFixed(1)}</td><td className="py-1 pr-3 font-mono">{i === 0 ? "" : (r.ms / Math.max(rows[i - 1].ms, 0.1)).toFixed(1)}</td></tr>)}</tbody></table></div>}
      <div className="overflow-x-auto"><table className="text-xs w-full"><caption className="text-left text-ink-soft py-1">Memory for the full state vector (this page&apos;s arithmetic, decimal units)</caption><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Qubits</th><th className="py-1 pr-3 font-normal">Memory</th></tr></thead><tbody>{ns.map((n) => <tr key={n} className="border-t border-line"><td className="py-1 pr-3 font-mono">{n}</td><td className="py-1 pr-3 font-mono">{bytesText(memoryBytes(n))}</td></tr>)}</tbody></table></div>
      <p className="text-xs text-ink-soft">The state vector is the most memory-hungry method, not the only one. Tensor-network and other methods can handle larger circuits that have limited entanglement, which is the subject of the guide on classical simulation.</p>
    </div>
  );
}

export default function RcsLab({ initial = "pt" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "pt" && <Pt />}
      {tab === "xeb" && <Xeb />}
      {tab === "short" && <Short />}
      {tab === "cost" && <Cost />}
    </div>
  );
}
