"use client";

import { useMemo, useState } from "react";
import { benchmark, BENCH_LABEL, TOPO_LABEL, edges, compile, toNative, decomposeTo2q, stats, equivalence, successEstimate } from "../lib/quantum/qc";
import type { Bench, Topo, Level, Op, Circ } from "../lib/quantum/qc";

type Tab = "gates" | "optimize" | "route" | "success";
const TABS: { id: Tab; label: string }[] = [
  { id: "gates", label: "Gate decomposition" },
  { id: "optimize", label: "Optimization" },
  { id: "route", label: "Routing" },
  { id: "success", label: "Success estimate" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const sel = "rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink";
function f2(x: number) { return Math.abs(x) < 0.01 && x !== 0 ? x.toExponential(0) : Math.abs(x) < 1 ? x.toFixed(3) : x.toFixed(2); }
type Curve = { name: string; xs: number[]; ys: number[]; cls: string; dash?: string };
function Plot({ curves, xTitle, yTitle, label }: { curves: Curve[]; xTitle: string; yTitle: string; label: string }) {
  const W = 560, H = 230, L = 52, R = 12, T = 10, B = 34;
  const xAll = curves.flatMap((c) => c.xs);
  const x0 = Math.min(...xAll), x1 = Math.max(...xAll);
  const fx = (x: number) => Math.log10(x);
  const px = (x: number) => L + ((fx(x) - fx(x0)) / (fx(x1) - fx(x0) || 1)) * (W - L - R), py = (y: number) => T + (1 - y) * (H - T - B);
  const xt = [0, 0.25, 0.5, 0.75, 1].map((q) => Math.pow(10, fx(x0) + q * (fx(x1) - fx(x0))));
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label={label}>
        {[0, 0.5, 1].map((t, i) => <g key={i}><line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="stroke-current text-line" /><text x={L - 6} y={py(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{t.toFixed(2)}</text></g>)}
        {xt.map((t, i) => <text key={i} x={px(t)} y={H - 16} textAnchor="middle" className="fill-current text-ink-soft" fontSize="11">{f2(t)}</text>)}
        {curves.map((c) => <polyline key={c.name} fill="none" strokeWidth="2" strokeDasharray={c.dash} className={`stroke-current ${c.cls}`} points={c.xs.map((x, i) => `${px(x)},${py(c.ys[i])}`).join(" ")} />)}
        <text x={W / 2} y={H - 2} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">{xTitle}</text>
        <text x={12} y={H / 2} transform={`rotate(-90 12 ${H / 2})`} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">{yTitle}</text>
      </svg>
      <p className="text-xs text-ink-soft mt-1">{curves.map((c) => c.name).join(". ")}</p>
    </div>
  );
}
function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const BENCHES: Bench[] = ["ghz", "qft", "toffoli", "random"];
const TOPOS: Topo[] = ["all", "line", "ring", "star"];
const opText = (o: Op) => `${o.g}${o.a !== undefined ? `(${o.a.toFixed(3)})` : ""} ${o.q.join(",")}`;
const gateName: Record<string, string> = { h: "Hadamard", x: "X", s: "S", t: "T", cz: "controlled-Z", swap: "SWAP", cp: "controlled phase", ccx: "Toffoli" };
const GATES = ["h", "x", "s", "t", "cz", "swap", "cp", "ccx"];
const gateQ: Record<string, number[]> = { h: [0], x: [0], s: [0], t: [0], cz: [0, 1], swap: [0, 1], cp: [0, 1], ccx: [0, 1, 2] };

function Gates() {
  const [g, setG] = useState("h"), [ang, setAng] = useState(0.8);
  const n = g === "ccx" ? 3 : g === "h" || g === "x" || g === "s" || g === "t" ? 1 : 2;
  const c: Circ = { n, ops: [{ g, q: gateQ[g], a: g === "cp" ? ang : undefined }] };
  const d = useMemo(() => toNative(c, 0), [g, ang]); // eslint-disable-line react-hooks/exhaustive-deps
  const err = useMemo(() => equivalence(c, d), [g, ang]); // eslint-disable-line react-hooks/exhaustive-deps
  const s = stats(d);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A compiler turns the gates of an algorithm into the gates a device can run. This lab's target set is rz, sx and cx: a virtual z rotation, a square root of X, and a controlled-NOT. Pick a gate to see how it is expressed in that set, how many two-qubit gates it costs, and a numerical check that the result is the same operation up to a global phase. The check builds the full unitary matrix of both circuits and compares them.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs"><label className="flex flex-col gap-1">Gate<select className={sel} value={g} onChange={(e) => setG(e.target.value)}>{GATES.map((k) => <option key={k} value={k}>{gateName[k]}</option>)}</select></label>{g === "cp" && slider(`Phase = ${ang.toFixed(2)} rad`, ang, -3, 3, 0.1, setAng)}</div>
      <table className="text-sm"><tbody>
        <Row k="Native two-qubit gates (cx)" v={String(s.cx)} />
        <Row k="One-qubit gates (rz and sx)" v={`${s.rz + s.sx}`} note={`${s.rz} rz and ${s.sx} sx`} />
        <Row k="Depth" v={String(s.depth)} />
        <Row k="Largest difference from the original unitary" v={err.toExponential(1)} note="after removing a global phase" />
      </tbody></table>
      <pre className="text-xs bg-surface-2 rounded-lg p-3 overflow-x-auto text-ink-muted">{d.ops.map(opText).join("\n")}</pre>
      <p className="text-xs text-ink-soft">The list shows each native gate with its angle and qubits, in time order. Qubits are numbered from 0. The rz gates are virtual on many devices, which means they cost no time and almost no error, and the lab's success estimate treats them as free. A controlled phase uses 2 cx, a controlled-Z 1, a SWAP 3 and a Toffoli 6, and the lab's decompositions are standard ones, not the cheapest possible.</p>
    </div>
  );
}

function CircuitPick({ kind, setKind, n, setN, seed, setSeed }: { kind: Bench; setKind: (k: Bench) => void; n: number; setN: (n: number) => void; seed: number; setSeed: (s: number) => void }) {
  return (<>
    <label className="flex flex-col gap-1">Circuit<select className={sel} value={kind} onChange={(e) => setKind(e.target.value as Bench)}>{BENCHES.map((k) => <option key={k} value={k}>{BENCH_LABEL[k]}</option>)}</select></label>
    {slider(`Qubits = ${n}`, n, 3, 5, 1, setN)}
    {kind === "random" && <button className={btn} onClick={() => setSeed(seed + 1)}>New random circuit</button>}
  </>);
}
function useCirc(kind: Bench, n: number, seed: number) { return useMemo(() => benchmark(kind, n, seed), [kind, n, seed]); }
const countGates = (c: Circ) => { const m: Record<string, number> = {}; c.ops.forEach((o) => { m[o.g] = (m[o.g] || 0) + 1; }); return Object.entries(m).map(([k, v]) => `${v} ${k}`).join(", "); };

function Optimize() {
  const [kind, setKind] = useState<Bench>("toffoli"), [n, setN] = useState(4), [lv, setLv] = useState<Level>(2), [seed, setSeed] = useState(1);
  const c = useCirc(kind, n, seed);
  const rows = useMemo(() => ([0, 1, 2] as Level[]).map((l) => { const d = toNative(c, l); return { l, s: stats(d), d }; }), [c]);
  const cur = rows[lv];
  const err = useMemo(() => equivalence(c, cur.d), [c, cur]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">After translation, a compiler looks for savings. Level 0 only translates every gate. Level 1 also merges each uninterrupted run of one-qubit gates on a qubit into a single rotation, which is then written with at most two sx gates. Level 2 also cancels pairs of identical cx gates that meet with nothing between them, and repeats until nothing changes. The check at the bottom confirms that the optimised circuit is still the same operation.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs"><CircuitPick kind={kind} setKind={setKind} n={n} setN={setN} seed={seed} setSeed={setSeed} /><label className="flex flex-col gap-1">Level<select className={sel} value={lv} onChange={(e) => setLv(Number(e.target.value) as Level)}>{[0, 1, 2].map((l) => <option key={l} value={l}>{l}</option>)}</select></label></div>
      <div className="overflow-x-auto"><table className="text-sm"><thead><tr className="text-left text-ink-soft"><th className="pr-4">Level</th><th className="pr-4">cx</th><th className="pr-4">rz</th><th className="pr-4">sx</th><th className="pr-4">total</th><th>depth</th></tr></thead><tbody>
        {rows.map((r) => <tr key={r.l} className={r.l === lv ? "text-ink" : "text-ink-muted"}><td className="pr-4 font-mono">{r.l}</td><td className="pr-4 font-mono">{r.s.cx}</td><td className="pr-4 font-mono">{r.s.rz}</td><td className="pr-4 font-mono">{r.s.sx}</td><td className="pr-4 font-mono">{r.s.total}</td><td className="font-mono">{r.s.depth}</td></tr>)}
      </tbody></table></div>
      <table className="text-sm"><tbody>
        <Row k="Input circuit" v={`${c.ops.length} gates`} note={countGates(c)} />
        <Row k="After decomposition, before translation" v={`${decomposeTo2q(c).ops.length} gates`} />
        <Row k="Difference from the original unitary" v={err.toExponential(1)} note="after removing a global phase" />
      </tbody></table>
      <p className="text-xs text-ink-soft">The savings are in one-qubit gates and depth. The cx count stays the same here, because the circuits have no adjacent identical cx pairs until routing inserts SWAPs, which the next tab shows. The optimiser is a simple peephole one and does not search for cheaper decompositions of the whole circuit.</p>
    </div>
  );
}

function TopoDraw({ topo, n, initial }: { topo: Topo; n: number; initial: number[] }) {
  const R = 60, c = 80;
  const pos = (i: number) => (topo === "star" && i === 0 ? [c, c] : topo === "star" ? [c + R * Math.cos((2 * Math.PI * (i - 1)) / (n - 1)), c + R * Math.sin((2 * Math.PI * (i - 1)) / (n - 1))] : topo === "line" ? [20 + (i * 120) / (n - 1), c] : [c + R * Math.cos((2 * Math.PI * i) / n - Math.PI / 2), c + R * Math.sin((2 * Math.PI * i) / n - Math.PI / 2)]);
  const es = edges(topo, n);
  const logical = (p: number) => initial.indexOf(p);
  return (
    <svg viewBox="0 0 160 160" className="w-40" role="img" aria-label={`${TOPO_LABEL[topo]} coupling map, with the logical qubit that starts on each physical qubit`}>
      {es.map(([a, b], i) => <line key={i} x1={pos(a)[0]} y1={pos(a)[1]} x2={pos(b)[0]} y2={pos(b)[1]} className="stroke-current text-line" strokeWidth="2" />)}
      {Array.from({ length: n }, (_, p) => <g key={p}><circle cx={pos(p)[0]} cy={pos(p)[1]} r="11" className="fill-current text-surface stroke-current text-quantum" strokeWidth="2" /><text x={pos(p)[0]} y={pos(p)[1] + 4} textAnchor="middle" fontSize="11" className="fill-current text-ink">{logical(p)}</text></g>)}
    </svg>
  );
}

function Route() {
  const [kind, setKind] = useState<Bench>("qft"), [n, setN] = useState(5), [topo, setTopo] = useState<Topo>("line"), [tries, setTries] = useState(1), [seed, setSeed] = useState(1);
  const c = useCirc(kind, n, seed);
  const base = useMemo(() => compile(c, "all", 2, 1), [c]);
  const r = useMemo(() => compile(c, topo, 2, tries, 3), [c, topo, tries]);
  const err = useMemo(() => equivalence(c, r.circ, r.initial, r.final), [c, r]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A real device lets only some pairs of qubits interact. When the circuit asks for a cx between two qubits that are not neighbours, the router inserts SWAP gates to bring them together along a shortest path, and each SWAP costs three cx before optimisation. This tab routes a circuit onto a line, a ring, a star or an all-to-all device. With more than one try, it also searches random starting placements of the qubits and keeps the one with the fewest cx.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs"><CircuitPick kind={kind} setKind={setKind} n={n} setN={setN} seed={seed} setSeed={setSeed} /><label className="flex flex-col gap-1">Coupling map<select className={sel} value={topo} onChange={(e) => setTopo(e.target.value as Topo)}>{TOPOS.map((k) => <option key={k} value={k}>{TOPO_LABEL[k]}</option>)}</select></label>{slider(`Layout tries = ${tries}`, tries, 1, 40, 1, setTries)}</div>
      <div className="flex flex-wrap gap-6 items-center"><TopoDraw topo={topo} n={n} initial={r.initial} />
        <table className="text-sm"><tbody>
          <Row k="SWAPs inserted" v={String(r.swaps)} />
          <Row k="cx after routing and optimisation" v={String(r.stats.cx)} note={`all-to-all: ${base.stats.cx}`} />
          <Row k="Extra cx from routing" v={String(r.stats.cx - base.stats.cx)} note={`${(r.stats.cx / base.stats.cx).toFixed(2)} times the all-to-all count`} />
          <Row k="Depth" v={String(r.stats.depth)} note={`all-to-all: ${base.stats.depth}`} />
          <Row k="Difference from the original, allowing the qubit permutation" v={err.toExponential(1)} />
        </tbody></table></div>
      <p className="text-xs text-ink-soft">The drawing shows the physical qubits, each labelled with the logical qubit placed on it at the start. The routed circuit ends with the qubits in a different order, and the check accounts for that. The SWAP count is before the cancellation of neighbouring cx pairs, which can remove some of the cost for circuits such as the GHZ fan-out, and none for the QFT or the Toffoli chain. The router is a simple greedy one and is not the best possible.</p>
    </div>
  );
}

const E2 = Array.from({ length: 13 }, (_, i) => Math.pow(10, -3 + (i / 12) * 1.7));
function Success() {
  const [kind, setKind] = useState<Bench>("qft"), [n, setN] = useState(4), [e1, setE1] = useState(0.0003), [tries, setTries] = useState(10), [seed, setSeed] = useState(1);
  const c = useCirc(kind, n, seed);
  const res = useMemo(() => TOPOS.map((t) => ({ t, r: compile(c, t, 2, t === "all" ? 1 : tries, 3) })), [c, tries]);
  const cls = ["text-ink", "text-quantum", "text-ink-soft", "text-ink-muted"], dash = [undefined, undefined, "5 4", "2 3"];
  const e2 = 0.01;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Every extra gate costs a little fidelity. A first-order estimate multiplies one factor for each gate: the chance that the whole circuit runs without an error is about (1 − e2) to the power of the cx count, times (1 − e1) to the power of the sx count, with rz taken as free. This tab uses it to show what routing costs in success probability, as a function of the two-qubit error.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs"><CircuitPick kind={kind} setKind={setKind} n={n} setN={setN} seed={seed} setSeed={setSeed} />{slider(`One-qubit error e1 = ${(100 * e1).toFixed(3)}%`, e1, 0, 0.002, 0.0001, setE1)}{slider(`Layout tries = ${tries}`, tries, 1, 40, 1, setTries)}</div>
      <Plot curves={res.map((x, i) => ({ name: TOPO_LABEL[x.t as Topo], xs: E2, ys: E2.map((e) => successEstimate(x.r.stats, e1, e)), cls: cls[i], dash: dash[i] }))} xTitle="two-qubit gate error e2 (log scale)" yTitle="estimated success probability" label="Estimated success probability against two-qubit error for four coupling maps" />
      <div className="overflow-x-auto"><table className="text-sm"><thead><tr className="text-left text-ink-soft"><th className="pr-4">Coupling map</th><th className="pr-4">cx</th><th className="pr-4">sx</th><th className="pr-4">depth</th><th>success at e2 = 1%</th></tr></thead><tbody>
        {res.map((x) => <tr key={x.t}><td className="pr-4">{TOPO_LABEL[x.t as Topo]}</td><td className="pr-4 font-mono">{x.r.stats.cx}</td><td className="pr-4 font-mono">{x.r.stats.sx}</td><td className="pr-4 font-mono">{x.r.stats.depth}</td><td className="font-mono">{successEstimate(x.r.stats, e1, e2).toFixed(3)}</td></tr>)}
      </tbody></table></div>
      <p className="text-xs text-ink-soft">The product formula is a rough guide. Checked against a density-matrix simulation with depolarizing noise after each cx, for five compiled circuits of four qubits, it was within 0.003 at e2 = 0.5% and within 0.02 at 2%. It ignores errors from idling, from crosstalk and from readout, and the lab has no model of them.</p>
    </div>
  );
}

export default function CompilerLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "gates");
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>
      {tab === "gates" && <Gates />}
      {tab === "optimize" && <Optimize />}
      {tab === "route" && <Route />}
      {tab === "success" && <Success />}
    </div>
  );
}
