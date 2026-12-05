"use client";

import { useMemo, useState } from "react";
import {
  buildModel, exactU, trotterU, opDiff, opNorm, commutator, errorCurve, slope, stepsForError, gateCountTFIM, initialState, applyU, fidelity,
  zTrace, type ModelId, type Order, type StateId,
} from "../lib/quantum/trotter";

type Tab = "converge" | "time" | "scaling" | "cost";
const TABS: { id: Tab; label: string }[] = [
  { id: "converge", label: "Error against steps" },
  { id: "time", label: "Dynamics over time" },
  { id: "scaling", label: "Scaling of the error" },
  { id: "cost", label: "Gate cost" },
];

const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const sci = (x: number) => (x === 0 ? "0" : x < 1e-14 ? "below 1e-14" : x.toExponential(2));
const ORDERS: { o: Order; label: string; dash?: string; cls: string }[] = [
  { o: 1, label: "First order", cls: "text-ink-soft", dash: "2 3" },
  { o: 2, label: "Second order", cls: "text-quantum" },
  { o: 4, label: "Fourth order", cls: "text-ink", dash: "7 3" },
];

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

function ModelControls({ model, setModel, n, setN }: { model: ModelId; setModel: (m: ModelId) => void; n: number; setN: (n: number) => void }) {
  return (
    <>
      <label className="flex flex-col gap-1">Model
        <select className={sel} value={model} onChange={(e) => setModel(e.target.value as ModelId)}>
          <option value="tfim">Transverse-field Ising chain</option>
          <option value="heisenberg">Heisenberg chain</option>
          <option value="xxz">XXZ chain (Δ = 0.5)</option>
        </select>
      </label>
      <label className="flex flex-col gap-1">Qubits n = {n}<input type="range" min={2} max={4} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
    </>
  );
}

const mk = (model: ModelId, n: number) => buildModel(model, n, { delta: 0.5 });

// ------------------------------------------------------------------ converge

function Converge() {
  const [model, setModel] = useState<ModelId>("tfim");
  const [n, setN] = useState(3);
  const [t, setT] = useState(1.5);
  const [r, setR] = useState(8);
  const [state, setState] = useState<StateId>("zeros");
  const m = useMemo(() => mk(model, n), [model, n]);
  const ex = useMemo(() => exactU(m, t), [m, t]);
  const v0 = useMemo(() => initialState(n, state), [n, state]);
  const exV = useMemo(() => applyU(ex, v0), [ex, v0]);
  const rows = useMemo(() => ORDERS.map((o) => {
    const u = trotterU(m, t, r, o.o);
    return { ...o, err: opDiff(ex, u), fid: fidelity(exV, applyU(u, v0)) };
  }), [m, t, r, ex, v0, exV]);
  const comm = useMemo(() => (m.groups.length === 2 ? opNorm(commutator(m.groups[0].h, m.groups[1].h)) : null), [m]);
  const bound = comm !== null ? (t * t / (2 * r)) * comm : null;
  const first = rows[0].err;

  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <ModelControls model={model} setModel={setModel} n={n} setN={setN} />
        <label className="flex flex-col gap-1">Evolution time t = {t.toFixed(2)}<input type="range" min={0.25} max={4} step={0.25} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Trotter steps r = {r}<input type="range" min={1} max={64} value={r} onChange={(e) => setR(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Starting state
          <select className={sel} value={state} onChange={(e) => setState(e.target.value as StateId)}>
            <option value="zeros">All spins up |00…0⟩</option>
            <option value="neel">Alternating |0101…⟩</option>
            <option value="plus">Equal superposition</option>
          </select>
        </label>
      </div>
      <p className="text-xs mb-3">{m.note} The target is exp(−iHt). A product formula replaces it by r small steps, each step a product of exact exponentials of the groups: {m.groups.map((g) => g.name).join(", ")}.</p>
      <div className="rounded-xl border border-line p-3 overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="text-ink-soft"><tr className="text-left"><th className="font-normal">Formula</th><th className="font-normal">Operator-norm error</th><th className="font-normal">State fidelity</th><th className="font-normal">Infidelity</th><th className="font-normal">Error against first order</th></tr></thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.o} className="border-t border-line">
                <td className="py-1">{x.label}</td>
                <td className="font-mono text-ink">{sci(x.err)}</td>
                <td className="font-mono">{x.fid.toFixed(8)}</td>
                <td className="font-mono">{sci(1 - x.fid)}</td>
                <td className="font-mono">{x.o === 1 ? "1" : x.err > 0 ? `${(first / x.err).toFixed(1)}× smaller` : "n/a"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs">The operator-norm error is the worst case over all input states. The fidelity is for the state you chose, and is usually much better.</p>
      </div>
      <div className="rounded-xl border border-line p-3 mt-4 text-xs leading-relaxed">
        <p className="text-ink mb-1">The commutator bound</p>
        {bound !== null ? (
          <p>For two groups A and B, the first-order error is at most t²/(2r) · ‖[A,B]‖. Here ‖[A,B]‖ = <span className="font-mono text-ink">{comm!.toFixed(3)}</span>, so the bound is <span className="font-mono text-ink">{sci(bound)}</span> and the actual error is <span className="font-mono text-ink">{sci(first)}</span>, which is {first > 0 ? `${(first / bound * 100).toFixed(0)}%` : "0%"} of the bound. The bound is tight when t/r is small and loose for long times, because errors from different steps partly cancel.</p>
        ) : (
          <p>This model has three groups, so the two-group bound is not shown. The error comes from the three pairwise commutators.</p>
        )}
        {model === "heisenberg" && n === 2 && <p className="mt-1">With two sites the three Heisenberg groups commute with one another, so the error is zero at every r. Increase to 3 qubits to see a real error.</p>}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ time

function Dynamics() {
  const [model, setModel] = useState<ModelId>("tfim");
  const [n, setN] = useState(4);
  const [r, setR] = useState(1);
  const [order, setOrder] = useState<Order>(1);
  const [state, setState] = useState<StateId>("zeros");
  const tMax = 8;
  const m = useMemo(() => mk(model, n), [model, n]);
  const tr = useMemo(() => zTrace(m, n, 0, state, tMax, 48, r, order), [m, n, state, r, order]);
  const dev = Math.max(...tr.exact.map((x, i) => Math.abs(x - tr.trotter[i])));
  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <ModelControls model={model} setModel={setModel} n={n} setN={setN} />
        <label className="flex flex-col gap-1">Trotter steps per time block r = {r}<input type="range" min={1} max={8} value={r} onChange={(e) => setR(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Formula
          <select className={sel} value={order} onChange={(e) => setOrder(Number(e.target.value) as Order)}>
            <option value={1}>First order</option><option value={2}>Second order</option><option value={4}>Fourth order</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">Starting state
          <select className={sel} value={state} onChange={(e) => setState(e.target.value as StateId)}>
            <option value="zeros">All spins up</option><option value="neel">Alternating</option><option value="plus">Equal superposition</option>
          </select>
        </label>
      </div>
      <p className="text-xs mb-3">The plot follows the average of Z on the first qubit as time runs from 0 to {tMax}. Each time block of length {(tMax / 48).toFixed(3)} is simulated with r Trotter steps. The exact curve uses the full matrix exponential.</p>
      <div className="rounded-xl border border-line p-3">
        <LineChart label="Expectation of Z on qubit 1 against time, exact and product formula" xTitle="Time" yTitle="⟨Z₁⟩"
          series={[{ name: "Exact", xs: tr.times, ys: tr.exact, cls: "text-ink" }, { name: `Trotter, ${order === 1 ? "first" : order === 2 ? "second" : "fourth"} order, r = ${r} per block`, xs: tr.times, ys: tr.trotter, cls: "text-quantum", dash: "5 3" }]} />
        <p className="text-xs mt-2">Largest gap between the two curves: <strong className="text-ink font-mono">{dev.toFixed(4)}</strong>. {dev < 0.01 ? "The curves lie almost on top of each other." : "The Trotter curve drifts from the exact one as errors build up over many blocks."}</p>
      </div>
      <p className="text-xs mt-3 leading-relaxed">Product-formula errors accumulate with time. Over a short time the two curves agree. Over a long time a coarse formula can lose the shape completely. More steps, or a higher order, restores it.</p>
    </div>
  );
}

// ------------------------------------------------------------------ scaling

function Scaling() {
  const [model, setModel] = useState<ModelId>("tfim");
  const [n, setN] = useState(3);
  const [t, setT] = useState(1);
  const m = useMemo(() => mk(model, n), [model, n]);
  const rs = [1, 2, 4, 8, 16, 32, 64, 128];
  const data = useMemo(() => ORDERS.map((o) => { const e = errorCurve(m, t, rs, o.o); return { ...o, e, s: slope(rs.slice(2), e.slice(2), 1e-11) }; }), [m, t]);
  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <ModelControls model={model} setModel={setModel} n={n} setN={setN} />
        <label className="flex flex-col gap-1">Evolution time t = {t.toFixed(2)}<input type="range" min={0.25} max={3} step={0.25} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
      </div>
      <div className="rounded-xl border border-line p-3">
        <LineChart logx logy label="Operator-norm error against number of steps, log scale" xTitle="Steps r" yTitle="Error"
          series={data.map((d) => ({ name: d.label, xs: rs, ys: d.e.map((x) => Math.max(x, 1e-15)), cls: d.cls, dash: d.dash }))} />
      </div>
      <div className="rounded-xl border border-line p-3 mt-4 overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="text-ink-soft"><tr className="text-left"><th className="font-normal">Formula</th><th className="font-normal">Fitted slope (r ≥ 4)</th><th className="font-normal">Expected</th><th className="font-normal">Error at r = 128</th></tr></thead>
          <tbody>{data.map((d) => <tr key={d.o} className="border-t border-line"><td className="py-1">{d.label}</td><td className="font-mono text-ink">{Number.isNaN(d.s) ? "n/a (at floor)" : d.s.toFixed(2)}</td><td className="font-mono">{-d.o}</td><td className="font-mono">{sci(d.e[d.e.length - 1])}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="text-xs mt-3 leading-relaxed">On a log–log plot the error of a formula of order p falls as a straight line of slope −p. Doubling r cuts the error by 2 for first order, 4 for second order and 16 for fourth order. The fourth-order curve may hit the numerical floor of the simulator, near 1e-14, and flatten there. That is rounding, not physics.</p>
    </div>
  );
}

// ------------------------------------------------------------------ cost

function Cost() {
  const [n, setN] = useState(4);
  const [t, setT] = useState(2);
  const [eps, setEps] = useState(1e-3);
  const m = useMemo(() => buildModel("tfim", n), [n]);
  const rows = useMemo(() => ORDERS.map((o) => {
    const r = stepsForError(m, t, eps, o.o, 4096);
    return { ...o, r, g: r ? gateCountTFIM(n, r, o.o) : null };
  }), [m, n, t, eps]);
  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Qubits n = {n}<input type="range" min={2} max={4} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Evolution time t = {t.toFixed(1)}<input type="range" min={0.5} max={4} step={0.5} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Target error
          <select className={sel} value={eps} onChange={(e) => setEps(Number(e.target.value))}>
            <option value={1e-2}>1e-2</option><option value={1e-3}>1e-3</option><option value={1e-4}>1e-4</option><option value={1e-6}>1e-6</option>
          </select>
        </label>
      </div>
      <p className="text-xs mb-3">Transverse-field Ising chain. The lab finds the fewest steps r whose operator-norm error is at most the target, then counts the gates of one circuit: a ZZ rotation costs 2 CNOT and 1 single-qubit rotation, an X rotation costs 1.</p>
      <div className="rounded-xl border border-line p-3 overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="text-ink-soft"><tr className="text-left"><th className="font-normal">Formula</th><th className="font-normal">Steps r needed</th><th className="font-normal">ZZ layers</th><th className="font-normal">X layers</th><th className="font-normal">CNOT gates</th><th className="font-normal">Rotations</th></tr></thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.o} className="border-t border-line">
                <td className="py-1">{x.label}</td>
                <td className="font-mono text-ink">{x.r ?? "more than 4096"}</td>
                <td className="font-mono">{x.g?.layersA ?? "–"}</td><td className="font-mono">{x.g?.layersB ?? "–"}</td>
                <td className="font-mono text-ink">{x.g ? x.g.cnot.toLocaleString() : "–"}</td><td className="font-mono">{x.g ? x.g.rot.toLocaleString() : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs mt-3 leading-relaxed">At loose accuracy the formulas cost about the same, and the extra layers of the fourth-order formula can make it the more expensive one. At tight accuracy the higher orders win by a large margin. Layers are counted after merging neighbouring layers of the same kind, which is this page’s own accounting and not a compiled circuit.</p>
    </div>
  );
}

export default function TrotterLab({ initial = "converge" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>
      {tab === "converge" && <Converge />}
      {tab === "time" && <Dynamics />}
      {tab === "scaling" && <Scaling />}
      {tab === "cost" && <Cost />}
    </div>
  );
}
