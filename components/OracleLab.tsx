"use client";

import { useMemo, useState } from "react";
import {
  buildFunction, classify, djRun, bvRun, bvFunction, simonRun, sampleFrom, rankGF2, simonCandidates, classicalFooled,
  djClassicalWorst, simonClassicalHit, expectedSimonSamples, bits, type FnKind,
} from "../lib/quantum/oracle";

type Tab = "dj" | "bv" | "simon" | "count";
const TABS: { id: Tab; label: string }[] = [
  { id: "dj", label: "Deutsch–Jozsa" },
  { id: "bv", label: "Bernstein–Vazirani" },
  { id: "simon", label: "Simon" },
  { id: "count", label: "Query counts" },
];

const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
const f3 = (x: number) => (Math.abs(x) < 5e-4 ? "0.000" : x.toFixed(3));
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";

const KINDS: { id: FnKind; label: string }[] = [
  { id: "const0", label: "Constant 0" },
  { id: "const1", label: "Constant 1" },
  { id: "parity", label: "Balanced: parity of all bits" },
  { id: "msb", label: "Balanced: first bit" },
  { id: "random", label: "Balanced: random half" },
  { id: "custom", label: "Custom truth table" },
];

function BitRow({ n, value, onChange, label }: { n: number; value: number; onChange: (v: number) => void; label: string }) {
  return (
    <div className="flex items-center gap-1" role="group" aria-label={label}>
      {Array.from({ length: n }, (_, i) => {
        const bit = (value >> (n - 1 - i)) & 1;
        return (
          <button key={i} aria-pressed={bit === 1} aria-label={`bit ${i + 1}: ${bit}`} onClick={() => onChange(value ^ (1 << (n - 1 - i)))}
            className={`w-8 h-8 rounded-md border font-mono text-sm ${bit ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>{bit}</button>
        );
      })}
    </div>
  );
}

function AmpTable({ n, re, im }: { n: number; re: number[]; im: number[] }) {
  const rows = re.map((r, x) => ({ x, r, i: im[x], p: r * r + im[x] * im[x] }));
  const shown = rows.length <= 16 ? rows : [...rows].sort((a, b) => b.p - a.p || a.x - b.x).slice(0, 12).sort((a, b) => a.x - b.x);
  return (
    <div className="rounded-xl border border-line p-3">
      <table className="w-full text-xs font-mono">
        <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">Input</th><th className="font-normal">Amplitude</th><th className="font-normal">Chance</th></tr></thead>
        <tbody>
          {shown.map((r) => (
            <tr key={r.x} className="border-t border-line"><td className="py-0.5">|{bits(r.x, n)}⟩</td><td>{f3(r.r)}{Math.abs(r.i) > 5e-4 ? ` ${r.i < 0 ? "−" : "+"} ${f3(Math.abs(r.i))}i` : ""}</td><td>{pct(r.p)}</td></tr>
          ))}
        </tbody>
      </table>
      {rows.length > shown.length && <p className="text-xs text-ink-soft mt-2 font-sans">Showing the {shown.length} largest of {rows.length} amplitudes.</p>}
    </div>
  );
}

function Shots({ probs, n, seed, k = 20 }: { probs: number[]; n: number; seed: number; k?: number }) {
  const counts = new Map<number, number>();
  sampleFrom(probs, k, seed).forEach((y) => counts.set(y, (counts.get(y) ?? 0) + 1));
  const list = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  return (
    <p className="text-xs font-mono text-ink-muted">
      {k} measurements: {list.map(([y, c]) => `${bits(y, n)} × ${c}`).join(",  ")}
    </p>
  );
}

function DJ() {
  const [n, setN] = useState(3);
  const [kind, setKind] = useState<FnKind>("parity");
  const [seed, setSeed] = useState(1);
  const [custom, setCustom] = useState<number[]>(() => buildFunction(3, "parity"));
  const [stage, setStage] = useState(4);
  const [k, setK] = useState(3);

  const f = useMemo(() => (kind === "custom" ? (custom.length === 1 << n ? custom : buildFunction(n, "const0")) : buildFunction(n, kind, { seed })), [kind, n, seed, custom]);
  const cls = classify(f);
  const run = useMemo(() => djRun(n, f), [n, f]);
  const st = run.stages[stage];
  const changeN = (v: number) => { setN(v); setCustom(buildFunction(v, "parity")); };
  const toggle = (x: number) => { const c = f.slice(); c[x] ^= 1; setCustom(c); setKind("custom"); };
  const verdict = run.pZero > 1 - 1e-9 ? "constant" : run.pZero < 1e-9 ? "balanced" : "outside the promise";

  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Input bits n = {n}<input type="range" min={2} max={6} value={n} onChange={(e) => changeN(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Hidden function
          <select className={sel} value={kind} onChange={(e) => { const v = e.target.value as FnKind; if (v === "custom") setCustom(f.slice()); setKind(v); }}>
            {KINDS.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
          </select>
        </label>
        {kind === "random" && <button className={btn} onClick={() => setSeed(seed + 1)}>New random function</button>}
      </div>

      <div className="mb-4">
        <p className="text-xs text-ink-soft mb-1">Truth table of f (click a cell to flip it). The promise: f is constant or balanced.</p>
        <div className="flex flex-wrap gap-1">
          {f.map((b, x) => (
            <button key={x} onClick={() => toggle(x)} aria-label={`f(${bits(x, n)}) = ${b}`}
              className={`rounded border px-1.5 py-1 font-mono text-xs ${b ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`}>
              {bits(x, n)}→{b}
            </button>
          ))}
        </div>
        <p className="text-xs mt-2">This f has <strong>{f.reduce((a, b) => a + b, 0)}</strong> ones out of {f.length}: <strong>{cls}</strong>{cls === "neither" ? ". The algorithm makes no promise here." : "."}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <button className={btn} disabled={stage === 0} onClick={() => setStage(stage - 1)}>Back</button>
        <button className={btn} disabled={stage === run.stages.length - 1} onClick={() => setStage(stage + 1)}>Next</button>
        <span className="text-xs">Step {stage + 1} of {run.stages.length}: <strong className="text-ink">{st.name}</strong></span>
      </div>
      <p className="text-xs mb-3">{st.note}</p>
      <div className="grid md:grid-cols-2 gap-4">
        <AmpTable n={n} re={st.re} im={st.im} />
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Result after the last step</p>
          <p>Chance of reading 00…0 on the input qubits: <strong className="text-ink font-mono">{pct(run.pZero, 2)}</strong></p>
          <p>Closed form |average of (−1)^f(x)|² = <span className="font-mono">{pct(run.closedForm, 2)}</span></p>
          <p>Verdict: <strong className="text-ink">{verdict}</strong>. {verdict === "constant" ? "All zeros every time." : verdict === "balanced" ? "All zeros never." : "Both kinds of outcome can appear, so one run cannot decide."}</p>
          <Shots probs={run.probs} n={n} seed={seed * 7 + n} />
        </div>
      </div>

      <div className="rounded-xl border border-line p-3 mt-4 text-xs">
        <p className="text-ink mb-2">The classical side</p>
        <label className="flex flex-col gap-1 max-w-xs mb-2">Distinct questions asked classically: k = {k}<input type="range" min={1} max={Math.min(1 << (n - 1), 40)} value={Math.min(k, 1 << (n - 1))} onChange={(e) => setK(Number(e.target.value))} /></label>
        <p>If f is balanced, the chance that all {Math.min(k, 1 << (n - 1))} answers agree (and you wrongly guess constant) is <strong className="text-ink font-mono">{pct(classicalFooled(n, Math.min(k, 1 << (n - 1))), 3)}</strong>.</p>
        <p className="mt-1">A guaranteed answer needs {djClassicalWorst(n)} queries in the worst case. The quantum circuit asks once.</p>
      </div>
    </div>
  );
}

function BV() {
  const [n, setN] = useState(5);
  const [s, setS] = useState(0b10110 & 31);
  const [b, setB] = useState(0);
  const sMask = (1 << n) - 1;
  const sv = s & sMask;
  const run = useMemo(() => bvRun(n, sv, b), [n, sv, b]);
  const f = useMemo(() => bvFunction(n, sv, b), [n, sv, b]);
  const f0 = f[0];
  const learned = Array.from({ length: n }, (_, i) => { const e = 1 << (n - 1 - i); return { e, ans: f[e], bit: f[e] ^ f0 }; });
  const best = run.probs.reduce((m, p, i) => (p > run.probs[m] ? i : m), 0);

  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Secret length n = {n}<input type="range" min={2} max={8} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
        <div className="flex flex-col gap-1"><span>Secret string s (click bits)</span><BitRow n={n} value={sv} onChange={setS} label="secret string" /></div>
        <button className={btn} onClick={() => setB(b ^ 1)} aria-pressed={b === 1}>Constant offset b = {b}</button>
      </div>
      <p className="text-xs mb-3">The oracle computes f(x) = s·x ⊕ b, where s·x is the parity of the bits of x that s has set. The algorithm is told only that f has this form.</p>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Quantum: one query</p>
          <p>Chance of reading s = {bits(sv, n)}: <strong className="text-ink font-mono">{pct(run.probs[sv], 2)}</strong></p>
          <p>Most likely reading: <span className="font-mono text-ink">{bits(best, n)}</span> {best === sv ? "(the secret)" : ""}</p>
          <p>The offset b only changes a global phase, so it never moves the result. Flip it and check.</p>
          <Shots probs={run.probs} n={n} seed={n * 13 + sv} k={10} />
        </div>
        <div className="rounded-xl border border-line p-3 text-xs">
          <p className="text-ink mb-2">Classical: ask f at one-hot inputs</p>
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">Query x</th><th className="font-normal">f(x)</th><th className="font-normal">Learned bit</th></tr></thead>
            <tbody>
              <tr className="border-t border-line"><td>{bits(0, n)}</td><td>{f0}</td><td className="font-sans text-ink-soft">b = {f0}</td></tr>
              {learned.map((r, i) => <tr key={r.e} className="border-t border-line"><td>{bits(r.e, n)}</td><td>{r.ans}</td><td>s{i + 1} = {r.bit}</td></tr>)}
            </tbody>
          </table>
          <p className="mt-2 font-sans">That is {n + 1} queries when b is unknown, or {n} when b is known to be 0. Learned s = <span className="font-mono text-ink">{learned.map((r) => r.bit).join("")}</span>.</p>
        </div>
      </div>
    </div>
  );
}

function Simon() {
  const [n, setN] = useState(3);
  const [s, setS] = useState(0b101);
  const [seed, setSeed] = useState(4);
  const [draws, setDraws] = useState(0);
  const sv = (s & ((1 << n) - 1)) || 1;
  const run = useMemo(() => simonRun(n, sv, seed), [n, sv, seed]);
  const pool = useMemo(() => sampleFrom(run.dist, 64, seed * 31 + n), [run, seed, n]);
  const samples = pool.slice(0, draws);
  const rank = rankGF2(samples);
  const cands = samples.length ? simonCandidates(n, samples) : [];
  const groups = useMemo(() => {
    const m = new Map<number, number[]>();
    run.g.forEach((v, x) => m.set(v, [...(m.get(v) ?? []), x]));
    return [...m.entries()];
  }, [run]);
  const reset = () => setDraws(0);

  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Bits n = {n}<input type="range" min={2} max={5} value={n} onChange={(e) => { setN(Number(e.target.value)); reset(); }} /></label>
        <div className="flex flex-col gap-1"><span>Hidden period s (not all zeros)</span><BitRow n={n} value={sv} onChange={(v) => { setS(v); reset(); }} label="hidden period" /></div>
        <button className={btn} onClick={() => { setSeed(seed + 1); reset(); }}>New hidden function</button>
      </div>
      <p className="text-xs mb-3">The oracle is two-to-one: f(x) = f(x ⊕ s) and no other pairs collide. The task is to find s. The table groups inputs by output; each row is one colliding pair.</p>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs">
          <p className="text-ink mb-2">The function, grouped by output</p>
          <div className="flex flex-wrap gap-1 font-mono">
            {groups.map(([v, xs]) => <span key={v} className="rounded border border-line px-1.5 py-0.5">{xs.map((x) => bits(x, n)).join(" , ")} → {bits(v, n)}</span>)}
          </div>
          <p className="mt-2 font-sans">Every pair differs by s = <span className="font-mono text-ink">{bits(sv, n)}</span>.</p>
          <p className="mt-1 font-sans">Quantum circuit output: the input register collapses to a y with y·s = 0, each of the {run.support.length} such strings equally likely ({pct(1 / run.support.length, 1)} each).</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs">
          <div className="flex gap-2 mb-2">
            <button className={btn} onClick={() => setDraws(Math.min(64, draws + 1))}>Run once</button>
            <button className={btn} onClick={() => setDraws(Math.min(64, draws + 5))}>Run 5 times</button>
            <button className={btn} onClick={reset}>Clear</button>
          </div>
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">Run</th><th className="font-normal">y read</th><th className="font-normal">Equation y·s = 0</th></tr></thead>
            <tbody>
              {samples.slice(-8).map((y, i) => <tr key={i} className="border-t border-line"><td>{samples.length - Math.min(8, samples.length) + i + 1}</td><td>{bits(y, n)}</td><td>{y === 0 ? "0 = 0 (no information)" : `${[...bits(y, n)].map((c, j) => (c === "1" ? `s${j + 1}` : "")).filter(Boolean).join(" ⊕ ")} = 0`}</td></tr>)}
            </tbody>
          </table>
          <p className="mt-2 font-sans">Independent equations so far: <strong className="text-ink">{rank}</strong> of {n - 1} needed.</p>
          <p className="font-sans">Candidates still consistent: <span className="font-mono text-ink">{samples.length === 0 ? "all non-zero strings" : cands.map((c) => bits(c, n)).join(", ") || "none"}</span>{cands.length === 1 ? (cands[0] === sv ? ". Found s." : ". (Unexpected.)") : ""}</p>
        </div>
      </div>

      <div className="rounded-xl border border-line p-3 mt-4 text-xs">
        <p className="text-ink mb-1">The classical side</p>
        <p>A classical algorithm must find two inputs with the same output. After k queries there are k(k−1)/2 pairs, and each pair differs by s with chance about 1/{(1 << n) - 1}. For k = {Math.ceil(2 ** (n / 2))} queries the union-bound estimate of success is {pct(simonClassicalHit(n, Math.ceil(2 ** (n / 2))), 0)} (this page’s own arithmetic, an upper bound). Quantum needs about {expectedSimonSamples(n).toFixed(2)} runs on average to collect {n - 1} independent equations.</p>
      </div>
    </div>
  );
}

function Count() {
  const [n, setN] = useState(20);
  const rows = [
    { name: "Deutsch–Jozsa, guaranteed answer", classical: djClassicalWorst(n).toLocaleString(), quantum: "1" },
    { name: "Bernstein–Vazirani, s unknown, b = 0", classical: String(n), quantum: "1" },
    { name: "Simon, classical order of growth", classical: `about 2^(n/2) = ${Math.round(2 ** (n / 2)).toLocaleString()}`, quantum: `about ${expectedSimonSamples(n).toFixed(1)} runs` },
  ];
  return (
    <div className="text-sm text-ink-muted">
      <label className="flex flex-col gap-1 text-xs max-w-xs mb-4">Input size n = {n}<input type="range" min={2} max={40} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
      <div className="rounded-xl border border-line p-3 overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="text-ink-soft"><tr className="text-left"><th className="font-normal">Problem</th><th className="font-normal">Classical queries</th><th className="font-normal">Quantum queries</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r.name} className="border-t border-line"><td className="py-1">{r.name}</td><td className="font-mono">{r.classical}</td><td className="font-mono">{r.quantum}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="text-xs mt-3 leading-relaxed">These count calls to the oracle, not time. Each quantum query runs a circuit whose size grows with n, and building an oracle that is cheap to call is part of the problem. See the guide on what a query advantage does and does not mean.</p>
    </div>
  );
}

export default function OracleLab({ initial = "dj" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>
      {tab === "dj" && <DJ />}
      {tab === "bv" && <BV />}
      {tab === "simon" && <Simon />}
      {tab === "count" && <Count />}
    </div>
  );
}
