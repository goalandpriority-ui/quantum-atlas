"use client";

import { useMemo, useState } from "react";
import { modelCircuit, idealProbs, noisyProbs, heavySet, heavyWeight, median, sweepHop, qFromInfidelity, passTest, passTestPublished, publishedLevel, blocksFor, hopEstimate, mulberry32, sampleHeavy, PT_HEAVY, gateCount } from "../lib/quantum/qv";

type Tab = "model" | "noise" | "stats" | "scale";
const TABS: { id: Tab; label: string }[] = [
  { id: "model", label: "One circuit" },
  { id: "noise", label: "Noise and heavy outputs" },
  { id: "stats", label: "Pass or fail" },
  { id: "scale", label: "Largest passing size" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
function f2(x: number) { return Math.abs(x) >= 1000 ? x.toFixed(0) : Math.abs(x) < 0.01 && x !== 0 ? x.toExponential(0) : Math.abs(x) < 1 ? x.toFixed(3) : x.toFixed(2); }
type Curve = { name: string; xs: number[]; ys: number[]; cls: string; dash?: string };
type Dots = { xs: number[]; ys: number[]; cls: string };
function Plot({ curves, dots, xTitle, yTitle, label, yMin = 0, yMax = 1, logx }: { curves: Curve[]; dots?: Dots; xTitle: string; yTitle: string; label: string; yMin?: number; yMax?: number; logx?: boolean }) {
  const W = 560, H = 230, L = 52, R = 12, T = 10, B = 34;
  const xAll = curves.flatMap((c) => c.xs);
  const x0 = Math.min(...xAll), x1 = Math.max(...xAll);
  const fx = (x: number) => (logx ? Math.log10(Math.max(x, 1e-9)) : x);
  const px = (x: number) => L + ((fx(x) - fx(x0)) / (fx(x1) - fx(x0) || 1)) * (W - L - R), py = (y: number) => T + (1 - (y - yMin) / (yMax - yMin || 1)) * (H - T - B);
  const yt = [yMin, (yMin + yMax) / 2, yMax];
  const xt = [0, 0.25, 0.5, 0.75, 1].map((q) => (logx ? Math.pow(10, fx(x0) + q * (fx(x1) - fx(x0))) : x0 + q * (x1 - x0)));
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label={label}>
        {yt.map((t, i) => <g key={i}><line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="stroke-current text-line" /><text x={L - 6} y={py(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{t.toFixed(2)}</text></g>)}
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

function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const grid = (lo: number, hi: number, k: number) => Array.from({ length: k }, (_, i) => Math.pow(10, Math.log10(lo) + (i / (k - 1)) * (Math.log10(hi) - Math.log10(lo))));
const R_GRID = grid(0.002, 0.2, 9);

function Model() {
  const [n, setN] = useState(4), [lr, setLr] = useState(-1.3), [er, setEr] = useState(0), [seed, setSeed] = useState(1);
  const r = Math.pow(10, lr), q = qFromInfidelity(r);
  const d = useMemo(() => {
    const c = modelCircuit(n, seed);
    const pi = idealProbs(c);
    const order = pi.map((p, i) => i).sort((a, b) => pi[b] - pi[a]);
    const hs = heavySet(pi);
    const pn = noisyProbs(c, q, er / 100);
    return { c, pi, pn, order, hs, md: median(pi), hi: heavyWeight(pi, hs), hn: heavyWeight(pn, hs) };
  }, [n, seed, q, er]);
  const D = 1 << n;
  const xs = d.order.map((_, i) => i);
  const yMax = Math.ceil(Math.max(...d.pi, ...d.pn) * 40) / 40;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A quantum volume model circuit has n qubits and n layers. In each layer the qubits are shuffled at random, paired, and each pair gets a random two-qubit operation. The ideal circuit gives a probability to each of the 2^n outputs. The outputs more likely than the median are the heavy outputs. A noiseless device lands on a heavy output about 85 percent of the time, a device that is all noise 50 percent. This tab shows one circuit, its ideal output probabilities sorted from largest to smallest, and what the same circuit gives with noise.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Qubits n = ${n}`, n, 2, 6, 1, setN)}{slider(`Infidelity per two-qubit block r = ${r.toExponential(1)}`, lr, -3, -0.5, 0.05, setLr)}{slider(`Readout flip per qubit = ${er}%`, er, 0, 10, 1, setEr)}<button className={btn} onClick={() => setSeed(seed + 1)}>New circuit</button></div>
      <Plot curves={[{ name: "Ideal probability, outputs sorted from largest", xs, ys: d.order.map((i) => d.pi[i]), cls: "text-ink" }, { name: "Noisy probability of the same outputs", xs, ys: d.order.map((i) => d.pn[i]), cls: "text-quantum" }, { name: "Median of the ideal probabilities", xs, ys: xs.map(() => d.md), cls: "text-ink-soft", dash: "5 4" }]} xTitle={`output rank, 0 to ${D - 1}`} yTitle="probability" label="Ideal and noisy output probabilities of one model circuit" yMin={0} yMax={yMax} />
      <table className="text-sm"><tbody>
        <Row k="Two-qubit blocks in the circuit" v={String(gateCount(d.c))} note={`${n} layers of ${Math.floor(n / 2)} blocks`} />
        <Row k="Ideal heavy output probability" v={d.hi.toFixed(3)} note="of this one circuit, which varies from circuit to circuit" />
        <Row k="Noisy heavy output probability" v={d.hn.toFixed(3)} note={d.hn > 2 / 3 ? "above two thirds for this circuit" : "at or below two thirds for this circuit"} />
        <Row k="Excess over one half kept" v={`${((d.hn - 0.5) / (d.hi - 0.5)).toFixed(2)}`} note="noisy excess divided by ideal excess" />
      </tbody></table>
      <p className="text-xs text-ink-soft">Each block is a random two-qubit unitary drawn uniformly, and the noise replaces the pair by the maximally mixed state with probability 4r/3 after each block, which gives an average infidelity of r per block. The full density matrix is simulated, up to 6 qubits. The real test needs the pass criterion over many circuits, and the next tabs show that.</p>
    </div>
  );
}

function NoiseTab() {
  const [N, setN] = useState(30), [er, setEr] = useState(0), [six, setSix] = useState(false), [seed, setSeed] = useState(1);
  const ns = six ? [2, 3, 4, 5, 6] : [2, 3, 4, 5];
  const data = useMemo(() => ns.map((n) => sweepHop(n, six && n === 6 ? Math.min(N, 15) : N, seed, R_GRID.map(qFromInfidelity), er / 100)), [N, er, six, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const cls = ["text-ink", "text-quantum", "text-ink-soft", "text-ink-muted", "text-quantum"];
  const dash = [undefined, undefined, "5 4", "2 3", "7 3"];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">This tab plots the mean heavy output probability against the infidelity of the two-qubit block, for several sizes. The test passes only if the mean, less a margin for statistics, stays above two thirds. A bigger circuit has more blocks and loses its advantage sooner, and the two-thirds line is the point where a size fails.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Circuits per size = ${N}`, N, 5, 80, 5, setN)}{slider(`Readout flip per qubit = ${er}%`, er, 0, 5, 1, setEr)}<label className="flex items-center gap-2"><input type="checkbox" checked={six} onChange={(e) => setSix(e.target.checked)} />include n = 6 (slower, 15 circuits)</label><button className={btn} onClick={() => setSeed(seed + 1)}>New circuits</button></div>
      <Plot curves={[...ns.map((n, i) => ({ name: `n = ${n}`, xs: R_GRID, ys: data[i].noisy, cls: cls[i], dash: dash[i] })), { name: "Two thirds, the pass line", xs: R_GRID, ys: R_GRID.map(() => 2 / 3), cls: "text-ink-soft", dash: "1 3" }]} xTitle="infidelity per two-qubit block r (log scale)" yTitle="mean heavy output probability" label="Heavy output probability against error for several sizes" yMin={0.5} yMax={0.9} logx />
      <table className="text-sm"><tbody>
        {ns.map((n, i) => <Row key={n} k={`n = ${n}, ideal and at r = 0.05`} v={`${data[i].ideal.toFixed(3)} and ${data[i].noisy[R_GRID.findIndex((x) => x > 0.045)].toFixed(3)}`} note={`${blocksFor(n)} blocks`} />)}
      </tbody></table>
      <p className="text-xs text-ink-soft">Curves are means over the number of circuits you choose, and neighbouring sizes can cross when the sample is small. The one-half floor is what a device gives when the output is pure noise.</p>
    </div>
  );
}

function Stats() {
  const [n, setN] = useState(4), [N, setN2] = useState(100), [S, setS] = useState(100), [seed, setSeed] = useState(1);
  const data = useMemo(() => sweepHop(n, 30, 1, R_GRID.map(qFromInfidelity), 0), [n]);
  const lower = data.noisy.map((h) => passTest(h, N * S).lower);
  const lowerPub = data.noisy.map((h) => passTestPublished(h, N).lower);
  const hasAll = useMemo(() => {
    const rand = mulberry32(seed * 977);
    return data.per.map((per) => {
      let ks = 0;
      for (let i = 0; i < N; i++) ks += sampleHeavy(per[i % per.length], S, rand);
      return ks / (N * S);
    });
  }, [data, N, S, seed]);
  const first = (arr: number[], f: (x: number) => boolean) => { const i = arr.findIndex(f); return i < 0 ? "above the grid" : R_GRID[i].toExponential(1); };
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The test is statistical. Run N random circuits, take S shots of each, and find the fraction of shots that landed on a heavy output of the ideal circuit. The device passes if that fraction, less two standard errors, is above two thirds. The lab’s margin uses the total number of shots. The published test of Cross et al. assumes the worst case, that each circuit’s heavy probability is 0 or 1, so its margin depends only on the number of circuits and is much wider. Both are shown. This tab shows how the margin moves the failing point to a lower error, and how a simulated experiment scatters around the true mean.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Qubits n = ${n}`, n, 2, 5, 1, setN)}{slider(`Circuits N = ${N}`, N, 10, 400, 10, setN2)}{slider(`Shots per circuit S = ${S}`, S, 10, 1000, 10, setS)}<button className={btn} onClick={() => setSeed(seed + 1)}>New experiment</button></div>
      <Plot curves={[{ name: "True mean over 30 circuits", xs: R_GRID, ys: data.noisy, cls: "text-ink" }, { name: "Mean less two standard errors", xs: R_GRID, ys: lower, cls: "text-quantum" }, { name: "Published lower bound, N circuits", xs: R_GRID, ys: lowerPub, cls: "text-ink-soft", dash: "4 3" }, { name: "Two thirds", xs: R_GRID, ys: R_GRID.map(() => 2 / 3), cls: "text-ink-soft", dash: "1 3" }]} dots={{ xs: R_GRID, ys: hasAll, cls: "text-ink" }} xTitle="infidelity per two-qubit block r (log scale)" yTitle="heavy output fraction" label="Heavy output fraction, mean, lower bound and two thirds" yMin={0.5} yMax={0.9} logx />
      <table className="text-sm"><tbody>
        <Row k="Total shots N × S" v={String(N * S)} />
        <Row k="Standard error at h = 0.75" v={passTest(0.75, N * S).sigma.toFixed(4)} note="sqrt(h(1 − h)/(N S))" />
        <Row k="Mean first below two thirds at r =" v={first(data.noisy, (h) => h < 2 / 3)} note="grid point, 30 circuits" />
        <Row k="Lower bound first below two thirds at r =" v={first(lower, (h) => h < 2 / 3)} note="grid point, using your N and S" />
        <Row k="Published test: mean needed to pass" v={publishedLevel(N).toFixed(3)} note={`h − 2 sqrt(h(1 − h)/N), N = ${N}${N < 100 ? ", below the 100 circuits the paper asks for" : ""}`} />
        <Row k="Published lower bound first below two thirds at r =" v={first(lowerPub, (h) => h < 2 / 3)} note="grid point, using your N" />
      </tbody></table>
      <p className="text-xs text-ink-soft">Dots are single simulated experiments that reuse the 30 circuits cyclically for the N you choose and draw shots at random, so they show shot noise and not the variation between circuits. More shots narrow the margin, and past a few hundred shots per circuit, more circuits matter more.</p>
    </div>
  );
}

function Scale() {
  const [lr, setLr] = useState(-1.7), [N, setN] = useState(40), [S, setS] = useState(200), [er, setEr] = useState(0);
  const r = Math.pow(10, lr), q = qFromInfidelity(r);
  const rows = useMemo(() => [2, 3, 4, 5, 6].map((n) => {
    const m = sweepHop(n, n === 6 ? 12 : 30, 7, [q], er / 100);
    const h = m.noisy[0];
    const t = passTest(h, N * S);
    return { n, G: blocksFor(n), ideal: m.ideal, h, est: hopEstimate(m.ideal, q, blocksFor(n)), lower: t.lower, pass: t.pass, pub: passTestPublished(h, N).pass };
  }), [q, N, S, er]);
  let best = 0; for (const x of rows) { if (x.pass) best = x.n; else break; }
  let bestPub = 0; for (const x of rows) { if (x.pub) bestPub = x.n; else break; }
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The quantum volume is 2 to the power n, where n is the largest size for which the device passes. Here the device is described by a single number, the infidelity of each two-qubit block, and the lab finds the largest size that passes the test. It also shows a crude estimate, one half plus the ideal excess times the chance that no block was hit by noise, and how far it is from the exact calculation.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Infidelity per block r = ${r.toExponential(1)}`, lr, -3, -0.5, 0.05, setLr)}{slider(`Circuits N = ${N}`, N, 10, 400, 10, setN)}{slider(`Shots S = ${S}`, S, 10, 1000, 10, setS)}{slider(`Readout flip = ${er}%`, er, 0, 5, 1, setEr)}</div>
      <div className="overflow-x-auto"><table className="text-sm"><thead><tr className="text-left text-ink-soft"><th className="pr-4">n</th><th className="pr-4">blocks</th><th className="pr-4">ideal</th><th className="pr-4">noisy</th><th className="pr-4">estimate</th><th className="pr-4">lower bound</th><th>result</th></tr></thead><tbody>
        {rows.map((x) => <tr key={x.n}><td className="pr-4 font-mono">{x.n}</td><td className="pr-4 font-mono">{x.G}</td><td className="pr-4 font-mono">{x.ideal.toFixed(3)}</td><td className="pr-4 font-mono">{x.h.toFixed(3)}</td><td className="pr-4 font-mono">{x.est.toFixed(3)}</td><td className="pr-4 font-mono">{x.lower.toFixed(3)}</td><td className="font-mono">{x.pass ? "pass" : "fail"}</td></tr>)}
      </tbody></table></div>
      <table className="text-sm"><tbody>
        <Row k="Largest passing size, all smaller sizes passing" v={best === 0 ? "none" : String(best)} note={best === 0 ? "no size passes" : `quantum volume 2^${best} = ${Math.pow(2, best)}`} />
        <Row k="The same with the published test, N circuits" v={bestPub === 0 ? "none" : String(bestPub)} note={bestPub === 0 ? "no size passes" : `quantum volume 2^${bestPub} = ${Math.pow(2, bestPub)}`} />
      </tbody></table>
      <p className="text-xs text-ink-soft">Means come from 30 circuits for n up to 5 and 12 for n = 6, so small differences between sizes are partly sampling. Real devices compile each random block into native gates, which costs up to three two-qubit gates, so this lab's r per block is not a native gate error. Nothing here is a device number.</p>
    </div>
  );
}

export default function QuantumVolumeLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "model");
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>
      {tab === "model" && <Model />}
      {tab === "noise" && <NoiseTab />}
      {tab === "stats" && <Stats />}
      {tab === "scale" && <Scale />}
      <p className="sr-only">Reference value for large circuits: {PT_HEAVY.toFixed(3)}</p>
    </div>
  );
}
