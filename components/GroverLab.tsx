"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  MAX_N, history, amplitudesFor, optimalK, pSuccess, noisyP, sample, bits,
  classicalExpected, classicalGuaranteed, toQiskitGrover, groverCircuit, Snap,
} from "../lib/quantum/grover";
import { encodeCircuit, MAX_COLS, mulberry32 } from "../lib/quantum/sim";

type Tab = "amps" | "curve" | "compare" | "shots" | "code";

const PRESETS: { name: string; n: number; marked: number[]; k: number }[] = [
  { name: "4 items: exact", n: 2, marked: [2], k: 1 },
  { name: "8 items: best count", n: 3, marked: [5], k: 2 },
  { name: "8 items: overshoot", n: 3, marked: [5], k: 3 },
  { name: "Two answers in 8", n: 3, marked: [1, 6], k: 1 },
  { name: "Half marked: the trap", n: 3, marked: [0, 1, 2, 3], k: 1 },
  { name: "About a million items", n: 20, marked: [123456], k: 804 },
];

const fmt = (x: number) => (x >= 1e9 ? x.toExponential(2) : x >= 1000 ? Math.round(x).toLocaleString("en-US") : x >= 10 ? x.toFixed(0) : x.toFixed(2));
const pct = (p: number) => `${(p * 100).toFixed(p > 0.9995 || p < 0.0005 ? 2 : 1)}%`;

function randomMarked(N: number, M: number, seed: number): number[] {
  const rnd = mulberry32(seed);
  const s = new Set<number>();
  while (s.size < Math.min(M, N)) s.add(Math.floor(rnd() * N));
  return Array.from(s).sort((a, b) => a - b);
}

export default function GroverLab() {
  const [n, setN] = useState<number>(3);
  const [marked, setMarked] = useState<number[]>([5]);
  const [k, setK] = useState<number>(2);
  const [step, setStep] = useState<number | null>(null);
  const [tab, setTab] = useState<Tab>("amps");
  const [shots, setShots] = useState<number>(1000);
  const [err, setErr] = useState<number>(0);
  const [seed, setSeed] = useState<number>(11);
  const [copied, setCopied] = useState<string>("");

  const N = 1 << n;
  const M = marked.length;
  const opt = optimalK(N, M);
  const kMax = Math.min(400, Math.max(6, opt * 2 + 3));
  const small = N <= 32;

  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const qn = Number(p.get("n"));
      if (qn >= 2 && qn <= MAX_N) {
        const NN = 1 << qn;
        const raw = (p.get("marked") ?? "").split(",").map((x) => Number(x)).filter((x) => Number.isInteger(x) && x >= 0 && x < NN);
        const ms = raw.length ? Array.from(new Set(raw)).slice(0, NN - 1) : [Math.min(5, NN - 1)];
        setN(qn);
        setMarked(ms);
        const kk = p.get("k");
        setK(kk !== null && Number(kk) >= 0 ? Math.min(400, Number(kk)) : optimalK(NN, ms.length));
      }
    } catch { /* ignore */ }
  }, []);

  function applyN(next: number) {
    const NN = 1 << next;
    const ms = [Math.min(5, NN - 1)];
    setN(next); setMarked(ms); setK(optimalK(NN, 1)); setStep(null);
  }
  function toggle(i: number) {
    const has = marked.includes(i);
    if (has && marked.length === 1) return;
    if (!has && marked.length >= N - 1) return;
    const ms = has ? marked.filter((x) => x !== i) : [...marked, i].sort((a, b) => a - b);
    setMarked(ms); setK(optimalK(N, ms.length)); setStep(null);
  }
  function setCount(m: number) {
    const mm = Math.max(1, Math.min(N - 1, m));
    const ms = randomMarked(N, mm, seed + mm);
    setMarked(ms); setK(optimalK(N, mm)); setStep(null);
  }

  const hist: Snap[] = useMemo(() => history(N, M, k).slice(1), [N, M, k]);
  const idx = step === null ? hist.length - 1 : Math.min(step, hist.length - 1);
  const snap: Snap = hist[idx];
  const p = pSuccess(N, M, k);
  const pBest = pSuccess(N, M, opt);
  const curve: number[] = useMemo(() => {
    const top = Math.min(kMax, 400);
    return Array.from({ length: top + 1 }, (_, j) => pSuccess(N, M, j));
  }, [N, M, kMax]);
  const pe = noisyP(N, M, k, err / 100);
  const res = useMemo(() => sample(N, marked, pe, shots, seed), [N, marked, pe, shots, seed]);
  const code = useMemo(() => toQiskitGrover(n, marked, k), [n, marked, k]);
  const circ = useMemo(() => groverCircuit(n, marked, k), [n, marked, k]);
  const circLink = circ && circ.cols.length <= MAX_COLS ? `/circuit-builder?c=${encodeCircuit(circ)}` : null;

  const stageLabel = (s: Snap) => s.stage === "hadamard" ? "After the Hadamards: equal superposition" : s.stage === "oracle" ? `Iteration ${s.k}: after the oracle (marked sign flipped)` : `Iteration ${s.k}: after diffusion (reflected about the mean)`;

  const warn: string[] = [];
  if (M * 2 >= N) warn.push("Half or more of the items are marked, so a plain guess already succeeds at least half the time and Grover’s iterations stop helping. Mark fewer items or add a qubit.");
  if (k > opt) warn.push(`You are past the best iteration count (${opt}). The state has rotated beyond the target, so the success chance is falling.`);
  if (k < opt && k > 0) warn.push(`The best count here is ${opt}. You are stopping early.`);

  const tabs: [Tab, string][] = [["amps", "Amplitudes"], ["curve", "Success curve"], ["compare", "Versus classical"], ["shots", "Shots and noise"], ["code", "Code"]];
  const copy = async (what: string, v: string) => { try { await navigator.clipboard.writeText(v); setCopied(what); setTimeout(() => setCopied(""), 1500); } catch { setCopied("failed"); } };

  return (
    <div className="space-y-5">
      {/* presets */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-xs text-ink-soft">Presets:</span>
        {PRESETS.map((s) => (
          <button key={s.name} type="button" onClick={() => { setN(s.n); setMarked(s.marked); setK(s.k); setStep(null); }}
            className="rounded-full border border-line px-3 py-1 text-xs text-ink-muted hover:border-quantum">{s.name}</button>
        ))}
      </div>

      <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
        <div className="flex flex-wrap gap-x-6 gap-y-3 items-end text-xs text-ink-muted">
          <label className="flex flex-col gap-1">Qubits (n): N = 2ⁿ = {N.toLocaleString("en-US")} items
            <input type="range" min={2} max={MAX_N} value={n} onChange={(e) => applyN(Number(e.target.value))} aria-label="Number of qubits" />
          </label>
          <label className="flex flex-col gap-1">Iterations (k): {k}
            <input type="range" min={0} max={kMax} value={Math.min(k, kMax)} onChange={(e) => { setK(Number(e.target.value)); setStep(null); }} aria-label="Grover iterations" />
          </label>
          <button type="button" onClick={() => { setK(opt); setStep(null); }} className="rounded-md border border-quantum px-3 py-1 text-quantum">Set best k = {opt}</button>
          {!small && (
            <label className="flex flex-col gap-1">Marked items
              <input type="number" min={1} max={N - 1} value={M} onChange={(e) => setCount(Number(e.target.value))} className="w-24 rounded-md border border-line bg-surface px-2 py-1" />
            </label>
          )}
          {!small && <button type="button" onClick={() => { setSeed((s) => s + 1); setMarked(randomMarked(N, M, seed + 1 + M)); }} className="rounded-md border border-line px-3 py-1">Pick other items</button>}
        </div>

        {small ? (
          <div>
            <p className="text-xs text-ink-soft mb-2">Click items to mark or unmark them. These are the answers the oracle will recognise. Item labels are bitstrings with q0 on the left.</p>
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: N }, (_, i) => (
                <button key={i} type="button" onClick={() => toggle(i)} aria-pressed={marked.includes(i)}
                  className={`rounded-md border px-2 py-1 font-mono text-xs ${marked.includes(i) ? "border-quantum bg-quantum text-white" : "border-line text-ink-muted hover:border-quantum"}`}>{bits(i, n)}</button>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-xs text-ink-soft">Marked: {M <= 8 ? marked.map((m) => bits(m, n)).join(", ") : `${M} items`}. Because the algorithm treats all marked items alike and all unmarked items alike, the lab computes this exactly even for thousands of items.</p>
        )}

        <div className="grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Chance of reading a marked item</p><p className="font-mono text-lg text-ink">{pct(p)}</p></div>
          <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Best k and its chance</p><p className="font-mono text-lg text-ink">{opt} · {pct(pBest)}</p></div>
          <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft">Plain guessing</p><p className="font-mono text-lg text-ink">{pct(M / N)}</p></div>
        </div>
        {warn.map((w, i) => <p key={i} className="text-xs text-ink-muted rounded-lg bg-quantum-50 border border-quantum px-3 py-2" role="status">{w}</p>)}
      </div>

      <div className="rounded-2xl border border-line bg-surface p-5">
        <div role="tablist" className="flex flex-wrap gap-2 mb-4">
          {tabs.map(([t, l]) => (
            <button key={t} role="tab" aria-selected={tab === t} type="button" onClick={() => setTab(t)}
              className={`rounded-full border px-3 py-1 text-xs ${tab === t ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>{l}</button>
          ))}
        </div>

        {tab === "amps" && (
          <div>
            <label className="flex items-center gap-2 text-xs text-ink-muted mb-1">Stage
              <input type="range" min={0} max={hist.length - 1} value={idx} onChange={(e) => setStep(Number(e.target.value))} aria-label="Stage slider" className="flex-1" />
              <span className="font-mono">{idx + 1}/{hist.length}</span>
            </label>
            <p className="text-sm text-ink mb-3">{stageLabel(snap)}</p>
            <AmpChart N={N} n={n} marked={marked} snap={snap} small={small} />
            <p className="text-xs text-ink-muted mt-3">
              Marked amplitude {snap.aM.toFixed(3)} · unmarked amplitude {snap.aU.toFixed(3)} · mean {snap.mean.toFixed(3)} · chance of a marked result {pct(M * snap.aM * snap.aM)}.
              {snap.stage === "oracle" ? " The sign flip changed no probability, yet the marked amplitude is now below the mean." : ""}
              {snap.stage === "diffusion" ? " Each amplitude was replaced by 2 × mean − amplitude." : ""}
            </p>
          </div>
        )}

        {tab === "curve" && (
          <div>
            <CurveChart curve={curve} k={k} opt={opt} />
            <p className="text-xs text-ink-muted mt-3">The curve is sin²((2k + 1)θ) with θ = arcsin(√(M/N)) = {Math.asin(Math.sqrt(M / N)).toFixed(4)} rad. Each iteration rotates the state by 2θ = {(2 * Math.asin(Math.sqrt(M / N))).toFixed(4)} rad. The first peak is at k = {opt}.</p>
          </div>
        )}

        {tab === "compare" && (
          <div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[480px]">
                <thead><tr className="text-left text-xs text-ink-soft"><th className="py-1">For this N and M</th><th>Classical average</th><th>Classical, guaranteed</th><th>Grover (best k)</th></tr></thead>
                <tbody>
                  <tr className="border-t border-line font-mono text-ink"><td className="py-2">N = {N.toLocaleString("en-US")}, M = {M}</td><td>{fmt(classicalExpected(N, M))}</td><td>{fmt(classicalGuaranteed(N, M))}</td><td>{opt}</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-ink-soft mt-2">Counts are oracle or checker calls. They ignore the cost of building the oracle and of running a quantum computer. See the real-world limits guide.</p>
          </div>
        )}

        {tab === "shots" && (
          <div>
            <div className="flex flex-wrap gap-4 text-xs text-ink-muted mb-4 items-end">
              <label className="flex flex-col gap-1">Shots
                <select value={shots} onChange={(e) => setShots(Number(e.target.value))} className="rounded-md border border-line bg-surface px-2 py-1">
                  {[100, 1000, 10000].map((v) => <option key={v} value={v}>{v}</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-1">Error per iteration {err.toFixed(1)}%
                <input type="range" min={0} max={5} step={0.1} value={err} onChange={(e) => setErr(Number(e.target.value))} />
              </label>
              <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-md border border-line px-3 py-1">Run again</button>
            </div>
            <ShotBars N={N} n={n} marked={marked} res={res} shots={shots} />
            <p className="text-xs text-ink-muted mt-3">Success rate in this run: {pct(res.hits / shots)} (model value {pct(pe)}). The noise model is deliberately simple: each iteration has the stated chance of ruining the state, after which the read-out is no better than guessing. Real devices are more complicated.</p>
          </div>
        )}

        {tab === "code" && (
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs">
              <span className="text-ink-muted">Qiskit code for these settings</span>
              <button type="button" onClick={() => copy("code", code)} className="ml-auto rounded-md border border-line px-2 py-1">{copied === "code" ? "Copied" : "Copy"}</button>
            </div>
            <pre className="rounded-lg bg-line/30 p-3 text-xs font-mono overflow-x-auto whitespace-pre">{code}</pre>
            <p className="text-xs text-ink-soft mt-2">
              {circLink ? <>Open this exact circuit gate by gate: <Link href={circLink} className="text-quantum hover:underline">Circuit Builder</Link>.</> : n > 3 ? "The Circuit Builder only holds circuits of up to 3 qubits here, so the gate-level link is available for n = 2 or 3." : "This circuit is too long for the Circuit Builder’s 16 steps. Reduce k to 1 for the gate-level view."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function AmpChart({ N, n, marked, snap, small }: { N: number; n: number; marked: number[]; snap: Snap; small: boolean }) {
  const W = 640, H = 220, mid = 120, scale = 90;
  const vals: { label: string; v: number; hot: boolean }[] = small
    ? amplitudesFor(N, marked, snap).map((v: number, i: number) => ({ label: bits(i, n), v, hot: marked.includes(i) }))
    : [{ label: `${marked.length} marked`, v: snap.aM, hot: true }, { label: `${N - marked.length} unmarked`, v: snap.aU, hot: false }];
  const bw = Math.min(48, (W - 40) / vals.length - 6);
  const x0 = (i: number) => 20 + i * ((W - 40) / vals.length) + ((W - 40) / vals.length - bw) / 2;
  const my = mid - snap.mean * scale;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Amplitude of each item">
      <line x1={10} x2={W - 10} y1={mid} y2={mid} stroke="currentColor" className="text-line" />
      {vals.map((b, i) => {
        const h = Math.abs(b.v) * scale;
        const y = b.v >= 0 ? mid - h : mid;
        return (
          <g key={i}>
            <rect x={x0(i)} y={y} width={bw} height={Math.max(1, h)} rx={2} className={b.hot ? "fill-current text-quantum" : "fill-current text-ink-soft"} opacity={b.hot ? 1 : 0.55} />
            <text x={x0(i) + bw / 2} y={H - 8} textAnchor="middle" fontSize={vals.length > 16 ? 7 : 10} fontFamily="monospace" className="fill-current text-ink-muted">{b.label}</text>
          </g>
        );
      })}
      <line x1={10} x2={W - 10} y1={my} y2={my} stroke="currentColor" className="text-ink" strokeDasharray="5 4" />
      <text x={W - 12} y={my - 4} textAnchor="end" fontSize={10} className="fill-current text-ink">mean {snap.mean.toFixed(3)}</text>
      <text x={14} y={14} fontSize={10} className="fill-current text-ink-soft">amplitude (the sign matters)</text>
    </svg>
  );
}

function CurveChart({ curve, k, opt }: { curve: number[]; k: number; opt: number }) {
  const W = 640, H = 220, L = 38, B = 28, T = 10;
  const top = curve.length - 1;
  const x = (j: number) => L + (j / Math.max(1, top)) * (W - L - 12);
  const y = (p: number) => T + (1 - p) * (H - T - B);
  const d = curve.map((p, j) => `${j === 0 ? "M" : "L"}${x(j).toFixed(1)},${y(p).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Success probability against iterations">
      {[0, 0.25, 0.5, 0.75, 1].map((g) => (
        <g key={g}><line x1={L} x2={W - 12} y1={y(g)} y2={y(g)} stroke="currentColor" className="text-line" strokeWidth={0.7} /><text x={L - 4} y={y(g) + 3} textAnchor="end" fontSize={9} className="fill-current text-ink-soft">{Math.round(g * 100)}%</text></g>
      ))}
      <path d={d} fill="none" stroke="currentColor" className="text-quantum" strokeWidth={2} />
      <line x1={x(opt)} x2={x(opt)} y1={T} y2={H - B} stroke="currentColor" className="text-ink-soft" strokeDasharray="4 3" />
      <text x={x(opt)} y={H - 14} textAnchor="middle" fontSize={9} className="fill-current text-ink-soft">best k={opt}</text>
      {k <= top && <circle cx={x(k)} cy={y(curve[k])} r={5} className="fill-current text-ink" />}
      <text x={W / 2} y={H - 2} textAnchor="middle" fontSize={10} className="fill-current text-ink-muted">iterations</text>
    </svg>
  );
}

function ShotBars({ N, n, marked, res, shots }: { N: number; n: number; marked: number[]; res: { counts: Map<number, number>; hits: number }; shots: number }) {
  const rows: { label: string; v: number; hot: boolean }[] = [];
  const set = new Set(marked);
  let other = 0, otherKinds = 0;
  res.counts.forEach((v, i) => {
    if (set.has(i)) rows.push({ label: bits(i, n), v, hot: true });
    else { other += v; otherKinds++; }
  });
  rows.sort((a, b) => b.v - a.v);
  const shown = rows.slice(0, 10);
  if (other > 0) shown.push({ label: `${otherKinds} unmarked items`, v: other, hot: false });
  const max = Math.max(1, ...shown.map((r) => r.v));
  return (
    <div className="space-y-1.5">
      {shown.map((r) => (
        <div key={r.label} className="flex items-center gap-2 text-xs font-mono">
          <span className="w-36 text-ink truncate">{r.label}</span>
          <div className="flex-1 h-4 rounded bg-line/40 overflow-hidden"><div className={`h-full ${r.hot ? "bg-quantum" : "bg-ink-soft"}`} style={{ width: `${(r.v / max) * 100}%` }} /></div>
          <span className="w-24 text-right text-ink-muted">{r.v} ({((r.v / shots) * 100).toFixed(1)}%)</span>
        </div>
      ))}
    </div>
  );
}
