"use client";

import { useMemo, useState } from "react";
import { CLIFFORDS, depolarizing, coherentX, relaxation, avgInfidelity, meanSurvival, sequenceSurvival, rng, fitDecay, pFromR, rFromP, interleavedError, sigmaR, bestLength, traceM } from "../lib/quantum/rb";
import type { Aff } from "../lib/quantum/rb";

type Tab = "decay" | "noise" | "precision" | "interleaved";
const TABS: { id: Tab; label: string }[] = [
  { id: "decay", label: "Decay and fit" },
  { id: "noise", label: "Types of noise" },
  { id: "precision", label: "How precise" },
  { id: "interleaved", label: "Interleaved" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
function f2(x: number) { return Math.abs(x) >= 1000 ? x.toFixed(0) : Math.abs(x) < 0.01 && x !== 0 ? x.toExponential(0) : x.toFixed(2); }
type Curve = { name: string; xs: number[]; ys: number[]; cls: string; dash?: string };
type Dots = { xs: number[]; ys: number[]; cls: string };
function Plot({ curves, dots, xTitle, yTitle, label, yMin = 0, yMax = 1, logy }: { curves: Curve[]; dots?: Dots; xTitle: string; yTitle: string; label: string; yMin?: number; yMax?: number; logy?: boolean }) {
  const W = 560, H = 230, L = 52, R = 12, T = 10, B = 34;
  const xAll = curves.flatMap((c) => c.xs);
  const x0 = Math.min(...xAll), x1 = Math.max(...xAll);
  const fy = (y: number) => (logy ? Math.log10(Math.max(y, 1e-6)) : y);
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

function fe(x: number) { return x === 0 ? "0" : Math.abs(x) < 0.001 ? x.toExponential(2) : x.toFixed(4); }
const XGATE = CLIFFORDS.find((R) => R[0][0] === 1 && R[1][1] === -1 && R[2][2] === -1) || CLIFFORDS[0];
function binom(n: number, p: number, rand: () => number) { let k = 0; for (let i = 0; i < n; i++) if (rand() < p) k++; return k; }
function lengths(r: number, cap = 1000) {
  const top = Math.min(cap, Math.max(10, Math.round(2.5 / (2 * r))));
  const out: number[] = [];
  for (let i = 0; i < 14; i++) out.push(Math.max(1, Math.round(Math.pow(top, i / 13))));
  return out.filter((m, i) => i === 0 || m !== out[i - 1]);
}

function Decay() {
  const [lr, setLr] = useState(-2), [K, setK] = useState(20), [S, setS] = useState(100), [pr, setPr] = useState(2), [me, setMe] = useState(3), [seed, setSeed] = useState(1);
  const r = Math.pow(10, lr), p = pFromR(r);
  const ms = useMemo(() => lengths(r), [r]);
  const data = useMemo(() => {
    const rand = rng(seed * 101);
    return ms.map((m) => { let tot = 0; for (let k = 0; k < K; k++) { const P = sequenceSurvival(m, depolarizing(p), rand, { prep: pr / 100, meas: me / 100 }); tot += binom(S, Math.min(1, Math.max(0, P)), rand); } return tot / (K * S); });
  }, [ms, p, K, S, pr, me, seed]);
  const fit = useMemo(() => fitDecay(ms, data), [ms, data]);
  const xs = useMemo(() => Array.from({ length: 121 }, (_, i) => (i * ms[ms.length - 1]) / 120), [ms]);
  const A = (1 - 2 * me / 100) * (1 - 2 * pr / 100) * p / 2, B = 0.5;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Randomized benchmarking measures the average error of quantum gates without needing the state preparation and the measurement to be perfect. The qubit is prepared in |0⟩, a random sequence of m gates from the Clifford group is applied, followed by one more gate that would undo the whole sequence if the gates were perfect, and the qubit is measured. The probability of finding |0⟩ falls as the sequence gets longer, and the decay rate gives the error per gate. This tab simulates the experiment with depolarizing noise, finite sequences and finite shots.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Error per Clifford r = ${r.toExponential(1)}`, lr, -4, -1, 0.1, setLr)}{slider(`Random sequences per length = ${K}`, K, 1, 100, 1, setK)}{slider(`Shots per sequence = ${S}`, S, 10, 500, 10, setS)}{slider(`State preparation error = ${pr}%`, pr, 0, 10, 1, setPr)}{slider(`Measurement error = ${me}%`, me, 0, 10, 1, setMe)}<button className={btn} onClick={() => setSeed(seed + 1)}>New random draw</button></div>
      <Plot curves={[{ name: "Exact average, A p^m + B", xs, ys: xs.map((m) => A * Math.pow(p, m) + B), cls: "text-ink-soft", dash: "5 4" }, { name: "Fit to the simulated data", xs, ys: xs.map((m) => fit.A * Math.pow(fit.p, m) + fit.B), cls: "text-quantum" }]} dots={{ xs: ms, ys: data, cls: "text-ink" }} xTitle="number of random Cliffords m" yTitle="probability of |0⟩" label="Randomized benchmarking decay" yMin={0.4} yMax={1} />
      <table className="text-sm"><tbody>
        <Row k="Input error per Clifford" v={r.toExponential(3)} note="average gate infidelity, r = (1 − p)/2" />
        <Row k="Error from the fit" v={rFromP(fit.p).toExponential(3)} note={`${(100 * (rFromP(fit.p) / r - 1)).toFixed(1)}% from the input`} />
        <Row k="Fitted prefactor A and offset B" v={`${fit.A.toFixed(3)} and ${fit.B.toFixed(3)}`} note={`exact: ${A.toFixed(3)} and ${B.toFixed(3)}`} />
        <Row k="Total shots" v={String(ms.length * K * S)} />
      </tbody></table>
      <p className="text-xs text-ink-soft">One qubit, 24 Cliffords, the same depolarizing noise after every gate, symmetric preparation and measurement errors. The prefactor and offset absorb the state preparation and measurement errors, and the fitted r does not depend on them. Raise the preparation error to 10 percent and watch A fall while r stays put.</p>
    </div>
  );
}

type NoiseKind = "dep" | "coh" | "rel";
function Noise() {
  const [kind, setKind] = useState<NoiseKind>("coh");
  const [lr, setLr] = useState(-2.5), [th, setTh] = useState(0.1), [T1, setT1] = useState(50), [T2, setT2] = useState(40), [tg, setTg] = useState(50), [K, setK] = useState(200);
  const nz: Aff = kind === "dep" ? depolarizing(pFromR(Math.pow(10, lr))) : kind === "coh" ? coherentX(th) : relaxation(tg / 1000, T1, Math.min(T2, 2 * T1));
  const rAna = avgInfidelity(nz);
  const ms = useMemo(() => lengths(Math.max(rAna, 1e-5), 600), [rAna]);
  const stats = useMemo(() => ms.map((m) => meanSurvival(m, nz, K, 5)), [ms, kind, lr, th, T1, T2, tg, K]); // eslint-disable-line react-hooks/exhaustive-deps
  const fit = useMemo(() => fitDecay(ms, stats.map((s) => s.mean)), [ms, stats]);
  const xs = useMemo(() => Array.from({ length: 121 }, (_, i) => (i * ms[ms.length - 1]) / 120), [ms]);
  const pAna = traceM(nz) / 3;
  const last = stats[Math.min(stats.length - 1, Math.floor(stats.length * 0.7))];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Randomized benchmarking reports one number, the average error per gate, whatever the kind of noise. This tab compares three kinds. Depolarizing noise shrinks the Bloch vector equally in every direction. A coherent error is a small unwanted rotation, here about the x axis, that is the same every time. Relaxation and dephasing come from a finite T1 and T2 over the length of each gate. For each, the lab prints the average gate infidelity computed directly from the channel, and the error found by fitting a simulated experiment.</p>
      <div className="flex flex-wrap gap-2">{([["dep", "Depolarizing"], ["coh", "Coherent rotation"], ["rel", "Relaxation and dephasing"]] as [NoiseKind, string][]).map(([id, l]) => <button key={id} className={`${btn} ${kind === id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setKind(id)}>{l}</button>)}</div>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {kind === "dep" && slider(`Error per gate r = ${Math.pow(10, lr).toExponential(1)}`, lr, -4, -1.5, 0.1, setLr)}
        {kind === "coh" && slider(`Rotation angle = ${th.toFixed(2)} rad`, th, 0.01, 0.3, 0.01, setTh)}
        {kind === "rel" && <>{slider(`T1 = ${T1} µs`, T1, 10, 300, 5, setT1)}{slider(`T2 = ${Math.min(T2, 2 * T1)} µs`, T2, 10, 300, 5, setT2)}{slider(`Gate time = ${tg} ns`, tg, 10, 200, 5, setTg)}</>}
        {slider(`Random sequences per length = ${K}`, K, 20, 2000, 20, setK)}
      </div>
      <Plot curves={[...(kind !== "rel" ? [{ name: "Exact average, (1 + p^m)/2 with p = Tr M / 3", xs, ys: xs.map((m) => 0.5 * (1 + Math.pow(pAna, m))), cls: "text-ink-soft", dash: "5 4" }] : []), { name: "Fit to the simulated average", xs, ys: xs.map((m) => fit.A * Math.pow(fit.p, m) + fit.B), cls: "text-quantum" }]} dots={{ xs: ms, ys: stats.map((s) => s.mean), cls: "text-ink" }} xTitle="number of random Cliffords m" yTitle="average probability of |0⟩" label="Average survival probability for the chosen noise" yMin={0.4} yMax={1} />
      <table className="text-sm"><tbody>
        <Row k="Average gate infidelity of the noise" v={rAna.toExponential(3)} note="(3 − Tr M)/6, from the channel" />
        <Row k="Error per Clifford from the fit" v={rFromP(fit.p).toExponential(3)} note={`${(100 * (rFromP(fit.p) / rAna - 1)).toFixed(1)}% from the channel value`} />
        <Row k="Spread of survival between single sequences, near the longest lengths" v={last.std.toFixed(3)} note="standard deviation over the sequences of one length" />
        <Row k="Fitted offset B" v={fit.B.toFixed(3)} note="0.5 for unital noise; relaxation can move it slightly" />
      </tbody></table>
      <p className="text-xs text-ink-soft">The same noise follows every gate, which is the case in which the theory gives a single exponential. With few sequences the fit for a coherent error can be far from the channel value, because single sequences scatter widely. Gate-dependent noise, leakage and correlated errors are not modelled.</p>
    </div>
  );
}

function Precision() {
  const [lr, setLr] = useState(-2), [ls, setLs] = useState(4);
  const r = Math.pow(10, lr), p = pFromR(r), S = Math.pow(10, ls);
  const best = bestLength(p);
  const ms = useMemo(() => Array.from({ length: 121 }, (_, i) => Math.max(1, (best.m * (0.05 + (i * 3.5) / 120)))), [best.m]);
  const ys = useMemo(() => ms.map((m) => Math.min(1, sigmaR(m, p, S) / r)), [ms, p, S, r]);
  const rel = sigmaR(best.m, p, S) / r;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">How many gates should the sequences contain? Very short sequences barely decay, so the signal tells little about the error. Very long sequences have decayed to one half, so the signal tells nothing either. In between there is a best length. This tab uses the shot-noise limit for the decay constant, measured at one length with the other parameters known. The curve shows the relative standard error of r against the length, for a fixed total number of shots.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Error per Clifford r = ${r.toExponential(1)}`, lr, -4, -1, 0.1, setLr)}{slider(`Total shots = ${S.toExponential(0)}`, ls, 2, 7, 0.5, setLs)}</div>
      <Plot curves={[{ name: "Relative standard error of r, σr / r", xs: ms, ys, cls: "text-quantum" }]} xTitle="sequence length m" yTitle="σr / r" label="Relative error of r against sequence length" yMin={0.001} yMax={1} logy />
      <table className="text-sm"><tbody>
        <Row k="Best length" v={best.m.toFixed(1)} note="where p^m = 0.45, so the signal has fallen to 0.73" />
        <Row k="Relative standard error at the best length" v={`${(100 * rel).toFixed(2)}%`} note="about 2.5 / √shots" />
        <Row k="Standard error of r at the best length" v={(rel * r).toExponential(2)} />
        <Row k="Rule of thumb for the best length" v={`${(0.8 / (2 * r)).toFixed(1)}`} note="0.8 / (2 r)" />
      </tbody></table>
      <p className="text-xs text-ink-soft">Shot noise only, one length, known A = B = 1/2. Real experiments fit A, B and p together over many lengths, which raises the uncertainty, and they also have sequence-to-sequence scatter, which this model leaves out. Treat the numbers as lower bounds.</p>
    </div>
  );
}

function Interleaved() {
  const [lr, setLr] = useState(-2.7), [kind, setKind] = useState<"dep" | "coh">("dep"), [lg, setLg] = useState(-2.3), [th, setTh] = useState(0.1), [K, setK] = useState(300);
  const rRef = Math.pow(10, lr);
  const ref = depolarizing(pFromR(rRef));
  const ng: Aff = kind === "dep" ? depolarizing(pFromR(Math.pow(10, lg))) : coherentX(th);
  const rTrue = avgInfidelity(ng);
  const ms = useMemo(() => lengths(rRef + rTrue, 600), [rRef, rTrue]);
  const d0 = useMemo(() => ms.map((m) => meanSurvival(m, ref, K, 3).mean), [ms, lr, K]); // eslint-disable-line react-hooks/exhaustive-deps
  const d1 = useMemo(() => ms.map((m) => meanSurvival(m, ref, K, 4, undefined, { G: XGATE, noiseG: ng }).mean), [ms, lr, kind, lg, th, K]); // eslint-disable-line react-hooks/exhaustive-deps
  const f0 = fitDecay(ms, d0), f1 = fitDecay(ms, d1);
  const est = interleavedError(f1.p, f0.p);
  const xs = Array.from({ length: 121 }, (_, i) => (i * ms[ms.length - 1]) / 120);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Randomized benchmarking gives the average error over all Cliffords. To find the error of one particular gate, interleaved benchmarking inserts that gate between the random Cliffords, as in the sequence C₁, X, C₂, X, and so on. The decay is steeper than for the reference sequences, and the ratio of the two decay constants gives the error of the inserted gate. Here the inserted gate is an X rotation of half a turn, and its noise is either depolarizing or a coherent rotation.</p>
      <div className="flex flex-wrap gap-2">{([["dep", "Depolarizing gate error"], ["coh", "Coherent gate error"]] as ["dep" | "coh", string][]).map(([id, l]) => <button key={id} className={`${btn} ${kind === id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setKind(id)}>{l}</button>)}</div>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Reference error per Clifford = ${rRef.toExponential(1)}`, lr, -4, -2, 0.1, setLr)}{kind === "dep" ? slider(`Error of the X gate = ${Math.pow(10, lg).toExponential(1)}`, lg, -4, -1.5, 0.1, setLg) : slider(`X gate rotation error = ${th.toFixed(2)} rad`, th, 0.01, 0.3, 0.01, setTh)}{slider(`Random sequences per length = ${K}`, K, 20, 2000, 20, setK)}</div>
      <Plot curves={[{ name: "Reference sequences", xs, ys: xs.map((m) => f0.A * Math.pow(f0.p, m) + f0.B), cls: "text-quantum" }, { name: "Interleaved with X", xs, ys: xs.map((m) => f1.A * Math.pow(f1.p, m) + f1.B), cls: "text-ink", dash: "5 4" }]} dots={{ xs: ms, ys: d1, cls: "text-ink" }} xTitle="number of random Cliffords m" yTitle="average probability of |0⟩" label="Reference and interleaved decays" yMin={0.4} yMax={1} />
      <table className="text-sm"><tbody>
        <Row k="Reference decay constant p" v={f0.p.toFixed(5)} note={`error per Clifford from the fit: ${rFromP(f0.p).toExponential(2)}`} />
        <Row k="Interleaved decay constant p" v={f1.p.toFixed(5)} />
        <Row k="Estimated error of the X gate" v={est.toExponential(3)} note="(1 − p_interleaved / p_reference)/2" />
        <Row k="True average infidelity of the X gate's noise" v={rTrue.toExponential(3)} />
        <Row k="Ratio of the estimate to the true value" v={(est / rTrue).toFixed(2)} />
      </tbody></table>
      <p className="text-xs text-ink-soft">The reference noise is depolarizing. For a depolarizing gate error the estimate is exact in the model. For a coherent gate error it converges to the true value only with many sequences, and for a general gate error the published theory gives bounds on the estimate rather than an equality, as I recall.</p>
    </div>
  );
}

export default function RandomizedBenchmarkingLab({ initial = "decay" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "decay" && <Decay />}
      {tab === "noise" && <Noise />}
      {tab === "precision" && <Precision />}
      {tab === "interleaved" && <Interleaved />}
    </div>
  );
}
