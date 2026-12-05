"use client";

import { useMemo, useState } from "react";
import { trueState2, KIND_LABEL, repeat2, run2, mulberry32, measure1, len3, proj3, dist3, fid1, channel, processTomography, avgInfidelityChan, CHAN_LABEL } from "../lib/quantum/tomo";
import type { Kind2, V3, ChanKind } from "../lib/quantum/tomo";

type Tab = "one" | "two" | "physical" | "process";
const TABS: { id: Tab; label: string }[] = [
  { id: "one", label: "One qubit" },
  { id: "two", label: "Two qubits" },
  { id: "physical", label: "Unphysical estimates" },
  { id: "process", label: "Process and readout error" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const sel = "rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink";
function f2(x: number) { return Math.abs(x) >= 1000 ? x.toFixed(0) : Math.abs(x) < 0.01 && x !== 0 ? x.toExponential(0) : Math.abs(x) < 1 ? x.toFixed(3) : x.toFixed(2); }
type Curve = { name: string; xs: number[]; ys: number[]; cls: string; dash?: string };
function Plot({ curves, xTitle, yTitle, label, yMin = 0, yMax = 1, logx, logy }: { curves: Curve[]; xTitle: string; yTitle: string; label: string; yMin?: number; yMax?: number; logx?: boolean; logy?: boolean }) {
  const W = 560, H = 230, L = 56, R = 12, T = 10, B = 34;
  const xAll = curves.flatMap((c) => c.xs);
  const x0 = Math.min(...xAll), x1 = Math.max(...xAll);
  const fx = (x: number) => (logx ? Math.log10(Math.max(x, 1e-12)) : x);
  const fy = (y: number) => (logy ? Math.log10(Math.max(y, 1e-12)) : y);
  const a = fy(yMin), b = fy(yMax);
  const px = (x: number) => L + ((fx(x) - fx(x0)) / (fx(x1) - fx(x0) || 1)) * (W - L - R), py = (y: number) => T + (1 - (fy(y) - a) / (b - a || 1)) * (H - T - B);
  const yt = logy ? [yMin, Math.sqrt(yMin * yMax), yMax] : [yMin, (yMin + yMax) / 2, yMax];
  const xt = [0, 0.25, 0.5, 0.75, 1].map((q) => (logx ? Math.pow(10, fx(x0) + q * (fx(x1) - fx(x0))) : x0 + q * (x1 - x0)));
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label={label}>
        {yt.map((t, i) => <g key={i}><line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="stroke-current text-line" /><text x={L - 6} y={py(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{logy ? t.toExponential(0) : t.toFixed(2)}</text></g>)}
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
const kinds: Kind2[] = ["bell", "werner", "product", "classical", "mixed"];
const KindSelect = ({ v, set }: { v: Kind2; set: (k: Kind2) => void }) => <label className="flex flex-col gap-1">True state<select className={sel} value={v} onChange={(e) => set(e.target.value as Kind2)}>{kinds.map((k) => <option key={k} value={k}>{KIND_LABEL[k]}</option>)}</select></label>;
const NGRID = [20, 50, 100, 300, 1000, 3000, 10000, 30000];

function One() {
  const [len, setLen] = useState(0.9), [ang, setAng] = useState(40), [lN, setLN] = useState(2), [seed, setSeed] = useState(1);
  const N = Math.round(Math.pow(10, lN));
  const th = (ang * Math.PI) / 180;
  const truth: V3 = [len * Math.sin(th), 0, len * Math.cos(th)];
  const runs = useMemo(() => { const r = mulberry32(seed * 313); return Array.from({ length: 40 }, () => measure1(truth, N, r)); }, [len, ang, N, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const est = runs[0];
  const el = len3(est), unph = runs.filter((v) => len3(v) > 1).length;
  const S = 120, c = 130, sc = 110;
  const X = (v: V3) => c + sc * v[0], Z = (v: V3) => c - sc * v[2];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A single qubit state is fixed by three numbers, the expectation values of the Pauli operators X, Y and Z, which form the Bloch vector. Tomography estimates each by measuring many copies and counting. With a finite number of shots the estimate has statistical noise, and the estimated vector can fall outside the Bloch ball, which no real state does. This tab prepares a state, measures N copies in each of the three bases, and shows the estimate, with 40 repeated experiments as faint dots.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Bloch vector length = ${len.toFixed(2)}`, len, 0, 1, 0.01, setLen)}{slider(`Angle from z in the x-z plane = ${ang} degrees`, ang, 0, 180, 5, setAng)}{slider(`Shots per basis N = ${N}`, lN, 1, 5, 0.1, setLN)}<button className={btn} onClick={() => setSeed(seed + 1)}>New experiments</button></div>
      <svg viewBox={`0 0 ${2 * c} ${2 * c}`} className="w-full max-w-xs" role="img" aria-label="Bloch ball seen in the x-z plane with the true state and estimates">
        <circle cx={c} cy={c} r={sc} fill="none" className="stroke-current text-line" />
        <line x1={c - sc} x2={c + sc} y1={c} y2={c} className="stroke-current text-line" /><line x1={c} x2={c} y1={c - sc} y2={c + sc} className="stroke-current text-line" />
        {runs.slice(1).map((v, i) => <circle key={i} cx={X(v)} cy={Z(v)} r="2.5" className="fill-current text-ink-soft" opacity="0.5" />)}
        <circle cx={X(est)} cy={Z(est)} r="4" className="fill-current text-quantum" />
        <circle cx={X(truth)} cy={Z(truth)} r="4" fill="none" strokeWidth="2" className="stroke-current text-ink" />
        <text x={c + sc + 4} y={c + 4} fontSize="10" className="fill-current text-ink-soft">x</text><text x={c - 3} y={c - sc - 4} fontSize="10" className="fill-current text-ink-soft">z</text>
      </svg>
      <p className="text-xs text-ink-soft">The picture shows the x-z plane. Hollow circle: the true state. Blue dot: this experiment's estimate. Grey dots: 39 other experiments. The y component of each estimate is not drawn, and it is also noisy.</p>
      <table className="text-sm"><tbody>
        <Row k="True Bloch vector" v={truth.map((x) => x.toFixed(3)).join(", ")} />
        <Row k="Estimated Bloch vector" v={est.map((x) => x.toFixed(3)).join(", ")} note={`distance from the truth ${dist3(est, truth).toFixed(3)}`} />
        <Row k="Length of the estimate" v={el.toFixed(3)} note={el > 1 ? "above 1: not a physical state" : "inside the ball"} />
        <Row k="Eigenvalues of the estimate" v={`${((1 + el) / 2).toFixed(3)} and ${((1 - el) / 2).toFixed(3)}`} note={el > 1 ? "one is negative" : "both non-negative"} />
        <Row k="After projection into the ball" v={proj3(est).map((x) => x.toFixed(3)).join(", ")} note={`fidelity with the truth ${fid1(truth, proj3(est)).toFixed(4)}`} />
        <Row k="Typical error per component" v={(Math.sqrt((1 - Math.pow(Math.max(Math.abs(truth[0]), Math.abs(truth[2])), 2)) / N)).toFixed(4)} note="sqrt((1 − r_i^2)/N), for the larger component" />
        <Row k="Share of 40 experiments outside the ball" v={`${unph} of 40`} />
      </tbody></table>
      <p className="text-xs text-ink-soft">Preparation and measurement are assumed perfect here. For a state on the surface, a little more than half of the estimates are outside the ball (53 to 59 percent in the lab's table). For a mixed state far from the surface it almost never is.</p>
    </div>
  );
}

function Two() {
  const [kind, setKind] = useState<Kind2>("bell"), [v, setV] = useState(0.8), [lN, setLN] = useState(3), [seed, setSeed] = useState(1);
  const N = Math.round(Math.pow(10, lN));
  const rho = useMemo(() => trueState2(kind, v), [kind, v]);
  const one = useMemo(() => run2(rho, N, mulberry32(seed * 71)), [rho, N, seed]);
  const curve = useMemo(() => NGRID.map((n) => repeat2(rho, n, 30, 5)), [rho]);
  const ref = curve[0].tdLin * Math.sqrt(NGRID[0]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Two qubits have 15 independent Pauli expectation values, from the products of X, Y and Z on each qubit. Nine measurement settings (each qubit measured in X, Y or Z) give all of them, and each setting is repeated N times. The lab combines the counts into the 15 values and builds the density matrix by linear inversion. The plot shows how the distance between the estimate and the true state falls as N grows, for the raw estimate and after projection onto physical states.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs"><KindSelect v={kind} set={setKind} />{kind === "werner" && slider(`Bell fraction = ${v.toFixed(2)}`, v, 0, 1, 0.05, setV)}{slider(`Shots per setting N = ${N}`, lN, 1, 4.5, 0.1, setLN)}<button className={btn} onClick={() => setSeed(seed + 1)}>New experiment</button></div>
      <Plot curves={[{ name: "Raw linear inversion", xs: NGRID, ys: curve.map((c) => c.tdLin), cls: "text-ink" }, { name: "After projection onto physical states", xs: NGRID, ys: curve.map((c) => c.tdProj), cls: "text-quantum" }, { name: "A line falling as 1/√N through the first point", xs: NGRID, ys: NGRID.map((n) => ref / Math.sqrt(n)), cls: "text-ink-soft", dash: "5 4" }]} xTitle="shots per setting N (log scale)" yTitle="trace distance to the true state (log)" label="Trace distance against number of shots" yMin={0.003} yMax={0.5} logx logy />
      <table className="text-sm"><tbody>
        <Row k="Measurement settings and Pauli values" v="9 and 15" note="for n qubits: 3^n settings and 4^n − 1 values" />
        <Row k="Total shots" v={String(9 * N)} />
        <Row k="This experiment: smallest eigenvalue" v={one.minEig.toFixed(4)} note={one.physical ? "non-negative" : "negative: not a physical state"} />
        <Row k="This experiment: trace distance, raw and projected" v={`${one.tdLin.toFixed(4)} and ${one.tdProj.toFixed(4)}`} />
        <Row k="This experiment: overlap with the Bell state, raw and projected" v={`${one.fLin.toFixed(4)} and ${one.fProj.toFixed(4)}`} note="for a state that is not the Bell state this is not 1" />
      </tbody></table>
      <p className="text-xs text-ink-soft">The curves are means of 30 repeated experiments per point, so they are slightly irregular. Perfect measurements are assumed. The cost of full tomography grows by a factor of 3 in settings and 4 in parameters for each added qubit.</p>
    </div>
  );
}

function Physical() {
  const [kind, setKind] = useState<Kind2>("bell"), [v, setV] = useState(0.8);
  const rho = useMemo(() => trueState2(kind, v), [kind, v]);
  const data = useMemo(() => NGRID.map((n) => repeat2(rho, n, 60, 9)), [rho]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A density matrix must have no negative eigenvalues. Linear inversion does not enforce that, and with finite statistics the estimate often has a negative eigenvalue. This is most likely when the true state has eigenvalues at or near zero, which pure states and states of low rank do, and rare when the true state is full rank and the number of shots is large. This tab shows the share of experiments with a negative eigenvalue, and how large the most negative one is.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs"><KindSelect v={kind} set={setKind} />{kind === "werner" && slider(`Bell fraction = ${v.toFixed(2)}`, v, 0, 1, 0.05, setV)}</div>
      <Plot curves={[{ name: "Share of experiments with a negative eigenvalue", xs: NGRID, ys: data.map((d) => d.fracUnphysical), cls: "text-quantum" }]} xTitle="shots per setting N (log scale)" yTitle="share unphysical" label="Share of unphysical estimates against number of shots" yMin={0} yMax={1} logx />
      <div className="overflow-x-auto"><table className="text-sm"><thead><tr className="text-left text-ink-soft"><th className="pr-4">N</th><th className="pr-4">unphysical</th><th className="pr-4">mean smallest eigenvalue</th><th className="pr-4">trace distance, raw</th><th>projected</th></tr></thead><tbody>
        {data.map((d, i) => <tr key={NGRID[i]}><td className="pr-4 font-mono">{NGRID[i]}</td><td className="pr-4 font-mono">{(100 * d.fracUnphysical).toFixed(0)}%</td><td className="pr-4 font-mono">{d.meanMinEig.toFixed(4)}</td><td className="pr-4 font-mono">{d.tdLin.toFixed(4)}</td><td className="font-mono">{d.tdProj.toFixed(4)}</td></tr>)}
      </tbody></table></div>
      <p className="text-xs text-ink-soft">Each row is the mean of 60 experiments. The projection finds the closest physical state in the Frobenius norm, by setting negative eigenvalues to zero and subtracting the deficit equally from the rest. It lowers the distance to the true state when the true state is on the boundary, and does nothing when the estimate is already physical. It is one choice, and maximum likelihood is another, which this lab does not simulate.</p>
    </div>
  );
}

function Process() {
  const [kind, setKind] = useState<ChanKind>("dep"), [lx, setLx] = useState(-2), [lN, setLN] = useState(4), [prep, setPrep] = useState(0), [meas, setMeas] = useState(2), [seed, setSeed] = useState(1);
  const x = kind === "rot" ? Math.pow(10, lx) * 10 : Math.pow(10, lx);
  const N = Math.round(Math.pow(10, lN));
  const ch = useMemo(() => channel(kind, x), [kind, x]);
  const est = useMemo(() => processTomography(ch, N, prep / 100, meas / 100, mulberry32(seed * 17)), [ch, N, prep, meas, seed]);
  const rTrue = avgInfidelityChan(ch), rEst = avgInfidelityChan(est);
  const ms = [0, 0.5, 1, 1.5, 2, 3, 4, 5];
  const curve = useMemo(() => ms.map((m) => avgInfidelityChan(processTomography(ch, 1e6, prep / 100, m / 100, mulberry32(3)))), [ch, prep]); // eslint-disable-line react-hooks/exhaustive-deps
  const d = (m: number[][]) => m.map((r, i) => r[i].toFixed(4)).join(", ");
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Process tomography finds what a gate or channel does to every state. For one qubit the lab sends in six states, along plus and minus x, y and z, measures each output by state tomography, and rebuilds the map on the Bloch vector: a three by three matrix M and a shift t. The average gate infidelity follows from the trace of M. The catch is that the input states and the measurements are used as if perfect. If they are not, their errors are read as errors of the channel, which randomized benchmarking avoids.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs"><label className="flex flex-col gap-1">Channel<select className={sel} value={kind} onChange={(e) => setKind(e.target.value as ChanKind)}>{(Object.keys(CHAN_LABEL) as ChanKind[]).map((k) => <option key={k} value={k}>{CHAN_LABEL[k]}</option>)}</select></label>{slider(`${kind === "rot" ? "Angle" : "Strength"} = ${x.toExponential(1)}${kind === "rot" ? " rad" : ""}`, lx, -3, -0.5, 0.1, setLx)}{slider(`Shots per basis N = ${N}`, lN, 2, 6, 0.1, setLN)}{slider(`State preparation error = ${prep}%`, prep, 0, 5, 1, setPrep)}{slider(`Measurement error = ${meas}%`, meas, 0, 5, 0.5, setMeas)}<button className={btn} onClick={() => setSeed(seed + 1)}>New experiment</button></div>
      <Plot curves={[{ name: "Infidelity found by process tomography", xs: ms, ys: curve, cls: "text-quantum" }, { name: "True infidelity of the channel", xs: ms, ys: ms.map(() => rTrue), cls: "text-ink-soft", dash: "5 4" }]} xTitle="measurement error (%)" yTitle="average gate infidelity" label="Infidelity from process tomography against measurement error" yMin={0} yMax={Math.max(0.06, Math.max(...curve) * 1.1)} />
      <table className="text-sm"><tbody>
        <Row k="True average infidelity" v={rTrue.toExponential(3)} note="(3 − Tr M)/6" />
        <Row k="Estimated average infidelity" v={rEst.toExponential(3)} note={`${prep}% preparation and ${meas}% measurement error, N = ${N}`} />
        <Row k="Diagonal of M, true" v={d(ch.M)} />
        <Row k="Diagonal of M, estimated" v={d(est.M)} />
        <Row k="Shift t, true and estimated" v={`${ch.t.map((a) => a.toFixed(3)).join(", ")} and ${est.t.map((a) => a.toFixed(3)).join(", ")}`} />
      </tbody></table>
      <p className="text-xs text-ink-soft">The plot uses a million shots per basis so that the counting noise is small, and shows the bias. With the preparation error set to zero, a measurement error e adds about e to the infidelity of a perfect gate, whatever the gate. The reconstruction is not constrained to be a physical channel, and this lab does not simulate maximum likelihood.</p>
    </div>
  );
}

export default function TomographyLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "one");
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>
      {tab === "one" && <One />}
      {tab === "two" && <Two />}
      {tab === "physical" && <Physical />}
      {tab === "process" && <Process />}
    </div>
  );
}
