"use client";

import { useMemo, useState } from "react";
import { system2, system4, toMatrix, kappa, overlaps, exactSolution, runHHL, ampRounds, type System } from "../lib/quantum/hhl";

type Tab = "solve" | "clock" | "cond" | "cost";
const TABS: { id: Tab; label: string }[] = [
  { id: "solve", label: "Solve a system" },
  { id: "clock", label: "Clock precision" },
  { id: "cond", label: "Condition number" },
  { id: "cost", label: "Cost sketch" },
];
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const f3 = (x: number) => (Math.abs(x) < 5e-4 ? "0" : x.toFixed(3));
const f4 = (x: number) => x.toFixed(4);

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

function Bars({ exact, got }: { exact: number[]; got: number[] }) {
  const W = 560, H = 170, L = 30, n = exact.length, bw = Math.min(40, (W - L - 10) / (n * 2.6));
  const mx = Math.max(1, ...exact.map(Math.abs), ...got.map(Math.abs));
  const y = (v: number) => H / 2 - (v / mx) * (H / 2 - 14);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-xl" role="img" aria-label="Components of the exact solution and the HHL output state">
      <line x1={L} x2={W - 6} y1={H / 2} y2={H / 2} className="stroke-current text-line" />
      {exact.map((v, i) => {
        const x0 = L + 14 + i * ((W - L - 20) / n);
        return <g key={i}>
          <rect x={x0} y={Math.min(y(v), H / 2)} width={bw} height={Math.abs(y(v) - H / 2)} className="fill-current text-ink" />
          <rect x={x0 + bw + 4} y={Math.min(y(got[i]), H / 2)} width={bw} height={Math.abs(y(got[i]) - H / 2)} className="fill-current text-quantum" />
          <text x={x0 + bw} y={H - 2} textAnchor="middle" className="fill-current text-ink-soft" fontSize="11">{n === 2 ? ["|0⟩", "|1⟩"][i] : `|${i.toString(2).padStart(2, "0")}⟩`}</text>
        </g>;
      })}
    </svg>
  );
}

const PRESET4: { id: string; label: string; lambda: number[] }[] = [
  { id: "a", label: "1, 0.7, 0.4, 0.2 (condition number 5)", lambda: [1, 0.7, 0.4, 0.2] },
  { id: "b", label: "1, 0.9, 0.8, 0.7 (condition number 1.4)", lambda: [1, 0.9, 0.8, 0.7] },
  { id: "c", label: "1, 0.5, 0.1, 0.05 (condition number 20)", lambda: [1, 0.5, 0.1, 0.05] },
];
const B4: { id: string; label: string; b: number[] }[] = [
  { id: "a", label: "(1, 2, 0, −1)", b: [1, 2, 0, -1] },
  { id: "b", label: "(1, 0, 0, 0)", b: [1, 0, 0, 0] },
  { id: "c", label: "(3, −1, 2, 1)", b: [3, -1, 2, 1] },
];

function Solve() {
  const [size, setSize] = useState<2 | 4>(2);
  const [l2, setL2] = useState(0.25), [th, setTh] = useState(30), [ph, setPh] = useState(20), [m, setM] = useState(6);
  const [p4, setP4] = useState("a"), [b4, setB4] = useState("a");
  const sys: System = useMemo(() => (size === 2 ? system2(1, l2, th, ph) : system4(PRESET4.find((x) => x.id === p4)!.lambda, B4.find((x) => x.id === b4)!.b)), [size, l2, th, ph, p4, b4]);
  const A = useMemo(() => toMatrix(sys), [sys]);
  const ex = useMemo(() => exactSolution(sys), [sys]);
  const r = useMemo(() => runHHL(sys, m), [sys, m]);
  const sign = r.state.reduce((a, x, i) => a + x * ex.x[i], 0) < 0 ? -1 : 1;
  const be = overlaps(sys);
  const ideal = be.reduce((a, b, j) => a + (b * Math.min(...sys.lambda) / sys.lambda[j]) ** 2, 0);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">HHL prepares a quantum state proportional to the solution of A x = b. The lab simulates it exactly: the clock register estimates each eigenvalue of A with the exact phase-estimation amplitudes, a controlled rotation writes C/λ onto an ancilla, and success means the clock returns to zero and the ancilla reads 1. The output is a state, not a list of numbers.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        <label className="flex flex-col gap-1">System size<select className={sel} value={size} onChange={(e) => setSize(Number(e.target.value) as 2 | 4)}><option value={2}>2 by 2 (one qubit)</option><option value={4}>4 by 4 (two qubits)</option></select></label>
        {size === 2 ? (<>
          {slider(`smaller eigenvalue = ${l2.toFixed(2)} (largest is 1)`, l2, 0.05, 1, 0.01, setL2)}
          {slider(`eigenvector angle = ${th}°`, th, 0, 90, 1, setTh)}
          {slider(`b angle = ${ph}°`, ph, 0, 90, 1, setPh)}
        </>) : (<>
          <label className="flex flex-col gap-1">Eigenvalues<select className={sel} value={p4} onChange={(e) => setP4(e.target.value)}>{PRESET4.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
          <label className="flex flex-col gap-1">Vector b<select className={sel} value={b4} onChange={(e) => setB4(e.target.value)}>{B4.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
        </>)}
        {slider(`clock qubits = ${m}`, m, 2, 10, 1, setM)}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="text-xs"><p className="text-ink-soft mb-1">Matrix A</p><table className="font-mono border border-line rounded"><tbody>{A.map((row, i) => <tr key={i}>{row.map((x, j) => <td key={j} className="px-2 py-0.5 text-right">{f3(x)}</td>)}</tr>)}</tbody></table></div>
        <table className="text-sm"><tbody>
          <Row k="Condition number" v={f3(kappa(sys))} note="largest over smallest eigenvalue" />
          <Row k="Fidelity with the exact solution" v={f4(r.fidelity)} note="squared overlap of the normalised states" />
          <Row k="Success probability" v={f4(r.success)} note={`ideal limit ${f4(ideal)}, with C = smallest eigenvalue`} />
          <Row k="Amplitude amplification rounds" v={ampRounds(r.success).toFixed(1)} note="about (π/4)/√P repetitions" />
        </tbody></table>
      </div>
      <Bars exact={ex.x} got={r.state.map((x) => x * sign)} />
      <p className="text-xs text-ink-soft">Dark bars: exact normalised solution A⁻¹b. Light bars: HHL output state. The overall sign of a state is not physical, so the output is shown with the sign that matches.</p>
      <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Eigenvalue</th><th className="py-1 pr-3 font-normal">Weight of b</th><th className="py-1 pr-3 font-normal">Most likely clock estimate</th><th className="py-1 pr-3 font-normal">Rotation amplitude</th></tr></thead><tbody>{sys.lambda.map((l, j) => <tr key={j} className="border-t border-line"><td className="py-1 pr-3 font-mono">{f4(l)}</td><td className="py-1 pr-3 font-mono">{f4(be[j] ** 2)}</td><td className="py-1 pr-3 font-mono">{f4(r.expected[j].est)} (k = {r.expected[j].k})</td><td className="py-1 pr-3 font-mono">{f4(r.g[j])}</td></tr>)}</tbody></table></div>
    </div>
  );
}

function Clock() {
  const [l2, setL2] = useState(0.25), [th, setTh] = useState(30), [ph, setPh] = useState(20);
  const sys = useMemo(() => system2(1, l2, th, ph), [l2, th, ph]);
  const ms = useMemo(() => [2, 3, 4, 5, 6, 7, 8, 9, 10], []);
  const res = useMemo(() => ms.map((m) => runHHL(sys, m)), [sys, ms]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A clock register of m qubits can only place an eigenvalue on a grid of 2^m points. Eigenvalues that fall between grid points are smeared over neighbouring outcomes, so the rotation is slightly wrong. More clock qubits mean a finer grid and a better answer, at the cost of a longer evolution time and more gates.</p>
      <div className="grid sm:grid-cols-3 gap-3 text-xs">
        {slider(`smaller eigenvalue = ${l2.toFixed(2)}`, l2, 0.05, 1, 0.01, setL2)}
        {slider(`eigenvector angle = ${th}°`, th, 0, 90, 1, setTh)}
        {slider(`b angle = ${ph}°`, ph, 0, 90, 1, setPh)}
      </div>
      <Plot curves={[{ name: "Infidelity, 1 − F (log scale)", xs: ms, ys: res.map((r) => Math.max(1 - r.fidelity, 1e-9)), cls: "text-quantum" }]} xTitle="clock qubits" yTitle="1 − fidelity" label="Infidelity against clock qubits" yMin={1e-7} yMax={1} logy />
      <Plot curves={[{ name: "Success probability", xs: ms, ys: res.map((r) => r.success), cls: "text-ink" }]} xTitle="clock qubits" yTitle="success probability" label="Success probability against clock qubits" yMin={0} yMax={Math.max(0.1, ...res.map((r) => r.success)) * 1.1} />
      <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Clock qubits</th><th className="py-1 pr-3 font-normal">Grid points</th><th className="py-1 pr-3 font-normal">Fidelity</th><th className="py-1 pr-3 font-normal">Success</th></tr></thead><tbody>{res.map((r) => <tr key={r.m} className="border-t border-line"><td className="py-1 pr-3 font-mono">{r.m}</td><td className="py-1 pr-3 font-mono">{2 ** r.m}</td><td className="py-1 pr-3 font-mono">{r.fidelity.toFixed(6)}</td><td className="py-1 pr-3 font-mono">{r.success.toFixed(5)}</td></tr>)}</tbody></table></div>
      <p className="text-xs text-ink-soft">The curve is not perfectly smooth, because it depends on where each eigenvalue happens to fall between grid points.</p>
    </div>
  );
}

function Cond() {
  const [m, setM] = useState(6);
  const ks = useMemo(() => [1.5, 2, 3, 4, 5, 7, 10, 14, 20, 30, 50], []);
  const res = useMemo(() => ks.map((k) => { const s = system2(1, 1 / k, 30, 20), r = runHHL(s, m), be = overlaps(s); return { k, r, ideal: be.reduce((a, b, j) => a + (b / (s.lambda[j] * k)) ** 2, 0) }; }), [ks, m]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The condition number κ is the ratio of the largest to the smallest eigenvalue. A small eigenvalue means a large 1/λ, so the rotation constant C must be small to keep the rotation valid, and the success probability falls. Here the eigenvalues are 1 and 1/κ.</p>
      {slider(`clock qubits = ${m}`, m, 3, 10, 1, setM)}
      <Plot curves={[{ name: "Solid: simulated success probability", xs: ks, ys: res.map((x) => x.r.success), cls: "text-quantum" }, { name: "Dashed: ideal limit Σ β² (C/λ)²", xs: ks, ys: res.map((x) => x.ideal), cls: "text-ink", dash: "5 4" }]} xTitle="condition number κ" yTitle="success probability" label="Success probability against condition number" yMin={0.01} yMax={1} logy />
      <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">κ</th><th className="py-1 pr-3 font-normal">Success</th><th className="py-1 pr-3 font-normal">Rounds of amplification</th><th className="py-1 pr-3 font-normal">Fidelity</th></tr></thead><tbody>{res.map((x) => <tr key={x.k} className="border-t border-line"><td className="py-1 pr-3 font-mono">{x.k}</td><td className="py-1 pr-3 font-mono">{x.r.success.toFixed(4)}</td><td className="py-1 pr-3 font-mono">{ampRounds(x.r.success).toFixed(1)}</td><td className="py-1 pr-3 font-mono">{x.r.fidelity.toFixed(5)}</td></tr>)}</tbody></table></div>
      <p className="text-xs text-ink-soft">Success settles near a floor in this example, because b has a small weight on the small-eigenvalue direction, where the rotation amplitude is close to one. The general scaling statements are in the guides.</p>
    </div>
  );
}

function Cost() {
  const [logN, setLogN] = useState(20), [kap, setKap] = useState(100), [s, setS] = useState(10), [epsExp, setEps] = useState(3);
  const N = 2 ** logN, eps = 10 ** -epsExp;
  const dense = (2 / 3) * N ** 3, cgIter = 0.5 * Math.sqrt(kap) * Math.log(2 / eps), cg = s * N * cgIter;
  const hhl = logN * s * s * kap * kap / eps;
  const fmt = (x: number) => x.toExponential(2);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A sketch of the scaling expressions the literature quotes, with all constants dropped. These are not runtimes. They leave out how the state b is loaded and how the answer is read, which can dominate, and they assume the matrix is sparse and well conditioned.</p>
      <div className="grid sm:grid-cols-4 gap-3 text-xs">
        {slider(`log₂ N = ${logN} (N = ${N.toLocaleString("en-US")})`, logN, 4, 40, 1, setLogN)}
        {slider(`κ = ${kap}`, kap, 2, 10000, 2, setKap)}
        {slider(`non-zeros per row s = ${s}`, s, 2, 100, 1, setS)}
        {slider(`target error ε = 10^−${epsExp}`, epsExp, 1, 8, 1, setEps)}
      </div>
      <table className="text-sm"><tbody>
        <Row k="Dense classical solve, about (2/3) N³ operations" v={fmt(dense)} note="Gaussian elimination" />
        <Row k="Sparse conjugate gradient, s N × (½ √κ ln(2/ε))" v={fmt(cg)} note={`about ${cgIter.toFixed(0)} iterations, textbook bound as I recall it`} />
        <Row k="HHL scaling expression, s² κ² log₂ N / ε" v={fmt(hhl)} note="quantum gate count scaling as I recall it, constants dropped" />
      </tbody></table>
      <ul className="list-disc pl-5 text-xs text-ink-soft space-y-1">
        <li>The HHL line has no N in it except through log N, which is the source of the exponential claim. It counts only the circuit, not state preparation or readout.</li>
        <li>To read out all N entries of the solution you need at least N repeated runs, which removes the advantage for that task. Estimating one number, such as an overlap of x with a chosen vector, avoids this.</li>
        <li>Better classical methods exist for structured problems, and the quantum expression is for the original algorithm. Check the literature before drawing a conclusion for a real problem.</li>
      </ul>
    </div>
  );
}

export default function HHLLab({ initial = "solve" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "solve" && <Solve />}
      {tab === "clock" && <Clock />}
      {tab === "cond" && <Cond />}
      {tab === "cost" && <Cost />}
    </div>
  );
}
