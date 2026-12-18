"use client";

import { useMemo, useState } from "react";
import { MAPS, DATASETS, featureState, kernelValue, rbfGram, makeData, split, gram, ridgeFit, predict, evaluate, shotAccuracy, kernelSpread, type MapId, type DataId } from "../lib/quantum/qkernel";

type Tab = "map" | "classify" | "shots" | "conc";
const TABS: { id: Tab; label: string }[] = [
  { id: "map", label: "Feature map and kernel" },
  { id: "classify", label: "Classify a dataset" },
  { id: "shots", label: "Shot noise" },
  { id: "conc", label: "Concentration" },
];
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const TWO_PI = 2 * Math.PI;
function f2(x: number) { return Math.abs(x) >= 1000 ? x.toFixed(0) : x.toFixed(2); }

type Curve = { name: string; xs: number[]; ys: number[]; cls: string; dash?: string };
type Dots = { xs: number[]; ys: number[]; cls: string };
function Plot({ curves, dots, xTitle, yTitle, label, yMin = 0, yMax = 1, logy }: { curves: Curve[]; dots?: Dots; xTitle: string; yTitle: string; label: string; yMin?: number; yMax?: number; logy?: boolean }) {
  const W = 560, H = 230, L = 52, R = 12, T = 10, B = 34;
  const xAll = curves.flatMap((c) => c.xs);
  const x0 = Math.min(...xAll), x1 = Math.max(...xAll);
  const fy = (y: number) => (logy ? Math.log10(Math.max(y, 1e-9)) : y);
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
const mapSelect = (v: MapId, set: (m: MapId) => void) => <label className="flex flex-col gap-1">Feature map<select className={sel} value={v} onChange={(e) => set(e.target.value as MapId)}>{MAPS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}</select></label>;
const gray = (v: number) => { const g = Math.round(255 * (1 - Math.min(1, Math.max(0, v)))); return `rgb(${g},${g},${Math.min(255, g + 40)})`; };

function Heat({ cells, n, mark, label }: { cells: number[]; n: number; mark?: [number, number][]; label: string }) {
  const S = 240, c = S / n;
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-xs border border-line rounded" role="img" aria-label={label}>
      {cells.map((v, i) => <rect key={i} x={(i % n) * c} y={S - (Math.floor(i / n) + 1) * c} width={c + 0.5} height={c + 0.5} fill={gray(v)} />)}
      {mark?.map(([x, y], i) => <circle key={i} cx={(x / TWO_PI) * S} cy={S - (y / TWO_PI) * S} r="4" className="fill-current text-quantum" stroke="white" />)}
    </svg>
  );
}

function MapTab() {
  const [map, setMap] = useState<MapId>("zz");
  const [reps, setReps] = useState(2);
  const [rx, setRx] = useState(2), [ry, setRy] = useState(3.5), [ax, setAx] = useState(1), [ay, setAy] = useState(5);
  const n = 28;
  const cells = useMemo(() => { const ref = featureState(map, [rx, ry], reps), out: number[] = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n) * TWO_PI, y = ((j + 0.5) / n) * TWO_PI, s = featureState(map, [x, y], reps); let a = 0, b = 0; for (let k = 0; k < s.re.length; k++) { a += ref.re[k] * s.re[k] + ref.im[k] * s.im[k]; b += ref.re[k] * s.im[k] - ref.im[k] * s.re[k]; } out.push(a * a + b * b); } return out; }, [map, reps, rx, ry]);
  const kv = kernelValue(map, [rx, ry], [ax, ay], reps);
  const rb = rbfGram([[rx, ry]], [[ax, ay]], 0.3)[0][0];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A quantum kernel maps a classical input x to a quantum state |φ(x)⟩ and defines the similarity of two inputs as k(x, x′) = |⟨φ(x)|φ(x′)⟩|². The picture shows the similarity of every point in the square to one reference point. Dark means similar.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {mapSelect(map, setMap)}
        {map === "zz" && slider(`repetitions = ${reps}`, reps, 1, 4, 1, setReps)}
        {slider(`reference x₁ = ${rx.toFixed(2)}`, rx, 0, TWO_PI, 0.05, setRx)}
        {slider(`reference x₂ = ${ry.toFixed(2)}`, ry, 0, TWO_PI, 0.05, setRy)}
      </div>
      <div className="grid md:grid-cols-2 gap-4 items-start">
        <Heat cells={cells} n={n} mark={[[rx, ry], [ax, ay]]} label="Kernel similarity to the reference point" />
        <div className="space-y-3">
          <div className="flex gap-4 text-xs">{slider(`second point x₁ = ${ax.toFixed(2)}`, ax, 0, TWO_PI, 0.05, setAx)}{slider(`x₂ = ${ay.toFixed(2)}`, ay, 0, TWO_PI, 0.05, setAy)}</div>
          <table className="text-sm"><tbody>
            <Row k="Quantum kernel between the two points" v={kv.toFixed(4)} note="exact state overlap" />
            <Row k="RBF kernel, γ = 0.3, same points" v={rb.toFixed(4)} note="classical comparison" />
          </tbody></table>
          <p className="text-xs text-ink-soft">Angle encoding gives a product of cos² terms that you could write down by hand. The ZZ map couples the two inputs through products (π − x₁)(π − x₂) and repeats, which makes the pattern harder to describe in closed form.</p>
        </div>
      </div>
    </div>
  );
}

function Scatter({ X, y, nTr, grid }: { X: number[][]; y: number[]; nTr: number; grid?: number[] }) {
  const S = 260, g = 26;
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-sm border border-line rounded" role="img" aria-label="Dataset and quantum classifier regions">
      {grid && grid.map((v, i) => <rect key={i} x={(i % g) * (S / g)} y={S - (Math.floor(i / g) + 1) * (S / g)} width={S / g + 0.5} height={S / g + 0.5} fill={v >= 0 ? "rgba(59,130,246,0.18)" : "rgba(234,88,12,0.18)"} />)}
      {X.map((p, i) => <circle key={i} cx={(Math.min(p[0], TWO_PI) / TWO_PI) * S} cy={S - (Math.min(p[1], TWO_PI) / TWO_PI) * S} r="3.5" fill={y[i] === 1 ? "rgb(37,99,235)" : "rgb(234,88,12)"} stroke={i < nTr ? "none" : "black"} strokeWidth="1.2" />)}
    </svg>
  );
}

function Classify() {
  const [ds, setDs] = useState<DataId>("engineered");
  const [map, setMap] = useState<MapId>("zz");
  const [reps, setReps] = useState(2);
  const [lam, setLam] = useState(0.01);
  const [seed, setSeed] = useState(1);
  const d = useMemo(() => makeData(ds, 60, seed), [ds, seed]);
  const ev = useMemo(() => evaluate(d, map, reps, lam), [d, map, reps, lam]);
  const grid = useMemo(() => {
    const { tr } = split(d, 0.6), g = 26, pts: number[][] = [];
    for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) pts.push([((i + 0.5) / g) * TWO_PI, ((j + 0.5) / g) * TWO_PI]);
    const a = ridgeFit(gram(map, tr.X, tr.X, reps), tr.y, lam);
    return predict(gram(map, pts, tr.X, reps), a);
  }, [d, map, reps, lam]);
  const nTr = Math.round(d.y.length * 0.6);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Train a kernel ridge classifier on 36 points and test it on 24 (outlined). The comparison is the best of five classical RBF kernels, each fitted the same way. The datasets are two-dimensional so both kernels can be computed exactly on any computer.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        <label className="flex flex-col gap-1">Dataset<select className={sel} value={ds} onChange={(e) => setDs(e.target.value as DataId)}>{DATASETS.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
        {mapSelect(map, setMap)}
        {map === "zz" && slider(`repetitions = ${reps}`, reps, 1, 4, 1, setReps)}
        <label className="flex flex-col gap-1">Regularisation λ<select className={sel} value={lam} onChange={(e) => setLam(Number(e.target.value))}>{[0.001, 0.01, 0.1, 0.5, 1].map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
        <button className={btn} onClick={() => setSeed(seed + 1)}>New sample</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4 items-start">
        <Scatter X={d.X} y={d.y} nTr={nTr} grid={grid} />
        <table className="text-sm"><tbody>
          <Row k="Quantum kernel test accuracy" v={`${(100 * ev.quantum).toFixed(0)}%`} note="24 test points" />
          <Row k="Best RBF kernel test accuracy" v={`${(100 * ev.rbf).toFixed(0)}%`} note={`γ = ${ev.gamma}`} />
          <Row k="Kernel-target alignment" v={ev.align.toFixed(3)} note="how well the kernel matches the labels, 1 is perfect" />
          <Row k="Smallest Gram eigenvalue" v={ev.minEig.toExponential(1)} note="a valid kernel is never below zero beyond rounding" />
        </tbody></table>
      </div>
      <p className="text-xs text-ink-soft">With 24 test points one point is about 4 percent, so single runs are noisy. The guide gives averages over 20 samples. The engineered dataset is labelled by a property of the ZZ-map state itself, which favours that kernel by construction.</p>
    </div>
  );
}

function Shots() {
  const [lam, setLam] = useState(0.5);
  const [res, setRes] = useState<{ shots: number; acc: number; minEig: number }[] | null>(null);
  const d = useMemo(() => makeData("engineered", 60, 100), []);
  const exact = useMemo(() => evaluate(d, "zz", 2, lam).quantum, [d, lam]);
  const run = () => setRes([10, 100, 1000, 10000].map((s) => { let a = 0, m = 0; for (let k = 0; k < 3; k++) { const r = shotAccuracy(d, "zz", 2, s, 10 + 7 * k, lam); a += r.acc / 3; m += r.minEig / 3; } return { shots: s, acc: a, minEig: m }; }));
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">On hardware each kernel entry is estimated from a finite number of shots. The estimated Gram matrix is noisy, can have negative eigenvalues, and a classifier trained on it can lose accuracy. A stronger regularisation λ reduces the damage. This uses the engineered dataset and the ZZ map with two repetitions, averaged over three noise draws.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        <label className="flex flex-col gap-1">Regularisation λ<select className={sel} value={lam} onChange={(e) => { setLam(Number(e.target.value)); setRes(null); }}>{[0.01, 0.1, 0.5, 1].map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
        <button className={btn} onClick={run}>Run (takes a few seconds)</button>
      </div>
      <table className="text-sm"><tbody><Row k="Exact kernel accuracy" v={`${(100 * exact).toFixed(0)}%`} note="no shot noise, same λ" /></tbody></table>
      {res && (
        <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Shots per entry</th><th className="py-1 pr-3 font-normal">Test accuracy</th><th className="py-1 pr-3 font-normal">Smallest eigenvalue of the noisy Gram matrix</th></tr></thead><tbody>{res.map((r) => <tr key={r.shots} className="border-t border-line"><td className="py-1 pr-3 font-mono">{r.shots}</td><td className="py-1 pr-3 font-mono">{(100 * r.acc).toFixed(0)}%</td><td className="py-1 pr-3 font-mono">{r.minEig.toExponential(1)}</td></tr>)}</tbody></table></div>
      )}
      <p className="text-xs text-ink-soft">A noisy entry has a standard error near √(k(1 − k)/shots), so 100 shots give about 0.05 and 10,000 give about 0.005. A negative eigenvalue means the estimated matrix is not a valid kernel, and the usual repair is to project it onto the nearest valid one.</p>
    </div>
  );
}

type CRow = { nq: number; mean: number; variance: number };
function Conc() {
  const [reps, setReps] = useState(2);
  const [rows, setRows] = useState<CRow[] | null>(null);
  const run = () => setRows([2, 3, 4, 5, 6, 7, 8, 9, 10].map((nq) => ({ nq, ...kernelSpread(nq, reps, 300, 7 + nq) })));
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Draw 300 random pairs of inputs and compute the ZZ-map kernel for each. As the number of qubits grows, the kernel values pile up near a small number and stop discriminating between inputs. A classifier needs values that differ between inputs, so this is a warning about wide feature maps.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`repetitions = ${reps}`, reps, 1, 4, 1, (x) => { setReps(x); setRows(null); })}
        <button className={btn} onClick={run}>Run 2 to 10 qubits</button>
      </div>
      {rows && (<>
        <Plot curves={[{ name: "Variance of the kernel value (log scale)", xs: rows.map((r) => r.nq), ys: rows.map((r) => r.variance), cls: "text-quantum" }, { name: "Dashed: mean kernel value", xs: rows.map((r) => r.nq), ys: rows.map((r) => r.mean), cls: "text-ink", dash: "5 4" }]} xTitle="qubits" yTitle="value" label="Kernel concentration against qubits" yMin={1e-7} yMax={1} logy />
        <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Qubits</th><th className="py-1 pr-3 font-normal">Mean</th><th className="py-1 pr-3 font-normal">Variance</th><th className="py-1 pr-3 font-normal">2^(−qubits)</th></tr></thead><tbody>{rows.map((r) => <tr key={r.nq} className="border-t border-line"><td className="py-1 pr-3 font-mono">{r.nq}</td><td className="py-1 pr-3 font-mono">{r.mean.toExponential(2)}</td><td className="py-1 pr-3 font-mono">{r.variance.toExponential(2)}</td><td className="py-1 pr-3 font-mono">{(2 ** -r.nq).toExponential(2)}</td></tr>)}</tbody></table></div>
      </>)}
      <p className="text-xs text-ink-soft">The mean tracks a small multiple of 2^(−n), the value for two random states in a space of dimension 2^n. Thanasilp and colleagues give the theory, with four sources of concentration, and the guide below summarises it.</p>
    </div>
  );
}

export default function QKernelLab({ initial = "map" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "map" && <MapTab />}
      {tab === "classify" && <Classify />}
      {tab === "shots" && <Shots />}
      {tab === "conc" && <Conc />}
    </div>
  );
}
