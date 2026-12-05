"use client";

import { useMemo, useState } from "react";
import {
  CHANNELS, makeMap, compose, isTracePreserving, isCP, choi, choiEigenvalues, blochMap, semiAxes, isUnital, avgFidelityBloch, iterate, fixedPoint, kausSum, type ChannelId,
} from "../lib/quantum/channels";
import { blochToRho, rhoToBloch, purity, entropy } from "../lib/quantum/density";
import type { CM } from "../lib/quantum/linalg";

type Tab = "ball" | "kraus" | "repeat" | "compose";
const TABS: { id: Tab; label: string }[] = [
  { id: "ball", label: "Image of the Bloch ball" },
  { id: "kraus", label: "Kraus operators and Choi matrix" },
  { id: "repeat", label: "Repeated use" },
  { id: "compose", label: "Composition" },
];

const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const num = (x: number) => (Math.abs(x) < 5e-10 ? "0" : x.toFixed(4));
const cx = (re: number, im: number) => (Math.abs(im) < 5e-10 ? num(re) : `${num(re)}${im < 0 ? " − " : " + "}${num(Math.abs(im))}i`);

function MatrixView({ m, label }: { m: CM; label: string }) {
  return (
    <div className="text-xs">
      <p className="text-ink-soft mb-1">{label}</p>
      <table className="font-mono border border-line rounded"><tbody>
        {Array.from({ length: m.n }, (_, i) => (
          <tr key={i}>{Array.from({ length: m.n }, (_, j) => <td key={j} className="px-2 py-0.5 text-right whitespace-nowrap">{cx(m.re[i * m.n + j], m.im[i * m.n + j])}</td>)}</tr>
        ))}
      </tbody></table>
    </div>
  );
}

function ChannelPick({ id, p, setId, setP, label }: { id: ChannelId; p: number; setId: (x: ChannelId) => void; setP: (x: number) => void; label: string }) {
  const c = CHANNELS.find((x) => x.id === id)!;
  return (
    <div className="flex flex-wrap gap-4 items-end text-xs">
      <label className="flex flex-col gap-1">{label}<select className={sel} value={id} onChange={(e) => setId(e.target.value as ChannelId)}>{CHANNELS.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
      {id !== "transpose" && <label className="flex flex-col gap-1">{c.paramName} = {p.toFixed(2)}<input type="range" min={0} max={1} step={0.01} value={p} onChange={(e) => setP(Number(e.target.value))} /></label>}
    </div>
  );
}

type Series = { name: string; xs: number[]; ys: number[]; cls: string; dash?: string };
function LineChart({ series, logx, logy, label, xTitle, yTitle, yTicks }: { series: Series[]; logx?: boolean; logy?: boolean; label: string; xTitle: string; yTitle: string; yTicks?: number[] }) {
  const W = 560, H = 230, L = 52, R = 12, T = 10, B = 34;
  const fx = (x: number) => (logx ? Math.log10(x) : x), fy = (y: number) => (logy ? Math.log10(Math.max(y, 1e-16)) : y);
  const all = series.flatMap((s) => s.xs.map((x, i) => [fx(x), fy(s.ys[i])]));
  let x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0]));
  let y0 = Math.min(...all.map((p) => p[1])), y1 = Math.max(...all.map((p) => p[1]));
  if (logy) { y0 = Math.floor(y0); y1 = Math.ceil(y1); } else if (!yTicks) { const pad = (y1 - y0) * 0.08 || 0.1; y0 -= pad; y1 += pad; } else { y0 = Math.min(y0, ...yTicks); y1 = Math.max(y1, ...yTicks); }
  if (x1 === x0) x1 += 1;
  if (y1 === y0) y1 += 1;
  const px = (x: number) => L + ((fx(x) - x0) / (x1 - x0)) * (W - L - R), py = (y: number) => T + (1 - (fy(y) - y0) / (y1 - y0)) * (H - T - B);
  const ticks = logy ? Array.from({ length: Math.min(8, y1 - y0 + 1) }, (_, i) => y0 + Math.round(((y1 - y0) / Math.max(1, Math.min(7, y1 - y0))) * i)) : yTicks ?? [y0, (y0 + y1) / 2, y1];
  const xs0 = series[0].xs;
  const xTicks = logx ? xs0.filter((x) => Math.abs(Math.log10(x) - Math.round(Math.log10(x))) < 1e-9) : xs0.filter((_, i) => i % Math.max(1, Math.ceil(xs0.length / 6)) === 0);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={label}>
        {ticks.map((v, i) => { const yy = T + (1 - ((logy ? v : v) - y0) / (y1 - y0)) * (H - T - B); return (
          <g key={i}><line x1={L} x2={W - R} y1={yy} y2={yy} stroke="currentColor" className="text-line" strokeWidth={1} /><text x={L - 6} y={yy + 3} textAnchor="end" fontSize={9} fill="currentColor" className="text-ink-soft">{logy ? `1e${v}` : Number.isInteger(v) ? v : v.toFixed(2)}</text></g>
        ); })}
        {xTicks.map((x, i) => <text key={i} x={px(x)} y={H - B + 12} textAnchor="middle" fontSize={9} fill="currentColor" className="text-ink-soft">{Number.isInteger(x) ? x : x.toFixed(2)}</text>)}
        <line x1={L} x2={L} y1={T} y2={H - B} stroke="currentColor" className="text-line" />
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="currentColor" className="text-line" />
        {series.map((s) => <polyline key={s.name} fill="none" stroke="currentColor" strokeWidth={1.8} strokeDasharray={s.dash} className={s.cls} points={s.xs.map((x, i) => `${px(x).toFixed(1)},${py(s.ys[i]).toFixed(1)}`).join(" ")} />)}
        <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fontSize={10} fill="currentColor" className="text-ink-soft">{xTitle}</text>
        <text x={10} y={(T + H - B) / 2} textAnchor="middle" fontSize={10} fill="currentColor" className="text-ink-soft" transform={`rotate(-90 10 ${(T + H - B) / 2})`}>{yTitle}</text>
      </svg>
      <div className="flex flex-wrap gap-4 text-[11px] text-ink-soft mt-1">
        {series.map((s) => <span key={s.name} className="flex items-center gap-1"><svg width="22" height="6"><line x1="0" x2="22" y1="3" y2="3" stroke="currentColor" strokeWidth={2} strokeDasharray={s.dash} className={s.cls} /></svg>{s.name}</span>)}
      </div>
    </div>
  );
}



// ------------------------------------------------------------------ ball

function Ball() {
  const [id, setId] = useState<ChannelId>("ampdamp");
  const [p, setP] = useState(0.4);
  const [plane, setPlane] = useState<"xz" | "xy" | "yz">("xz");
  const m = useMemo(() => makeMap(id, p), [id, p]);
  const { M, t } = useMemo(() => blochMap(m), [m]);
  const axes = semiAxes(M);
  const pts = useMemo(() => {
    const inp: number[][] = [], out: number[][] = [];
    for (let k = 0; k <= 120; k++) {
      const a = (k / 120) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a);
      const v: [number, number, number] = plane === "xz" ? [c, 0, s] : plane === "xy" ? [c, s, 0] : [0, c, s];
      inp.push(v); out.push(rhoToBloch(m.act(blochToRho(v[0], v[1], v[2]))));
    }
    return { inp, out };
  }, [m, plane]);
  const ax = plane === "xz" ? [0, 2] : plane === "xy" ? [0, 1] : [1, 2];
  const R = 70, C = 90;
  const poly = (arr: number[][]) => arr.map((v) => `${(C + v[ax[0]] * R).toFixed(1)},${(C - v[ax[1]] * R).toFixed(1)}`).join(" ");
  const c = CHANNELS.find((x) => x.id === id)!;
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">A qubit channel acts on the Bloch vector as r → M r + t. It maps the Bloch sphere to an ellipsoid with semi-axes equal to the singular values of M, centred at t. The picture shows the image of the unit circle in one plane, computed by applying the channel to the density matrix at each point.</p>
      <ChannelPick id={id} p={p} setId={setId} setP={setP} label="Channel" />
      <div className="flex gap-2 mt-3 mb-4 text-xs items-center">Plane: {(["xz", "xy", "yz"] as const).map((q) => <button key={q} className={`${btn} ${plane === q ? "border-quantum" : ""}`} onClick={() => setPlane(q)}>{q}</button>)}</div>
      <div className="grid md:grid-cols-3 gap-4 items-start">
        <svg viewBox="0 0 180 180" className="w-48 h-48" role="img" aria-label="Image of a Bloch circle under the channel">
          <line x1={C - R} x2={C + R} y1={C} y2={C} stroke="currentColor" className="text-line" strokeDasharray="3 3" />
          <line x1={C} x2={C} y1={C - R} y2={C + R} stroke="currentColor" className="text-line" strokeDasharray="3 3" />
          <polyline fill="none" stroke="currentColor" className="text-ink-soft" strokeDasharray="4 3" points={poly(pts.inp)} />
          <polyline fill="none" stroke="currentColor" strokeWidth={2} className="text-quantum" points={poly(pts.out)} />
          <text x={C + R + 3} y={C + 3} fontSize={9} fill="currentColor" className="text-ink-soft">{plane[0]}</text>
          <text x={C - 3} y={10} fontSize={9} fill="currentColor" className="text-ink-soft">{plane[1]}</text>
        </svg>
        <div>
          <p className="text-xs text-ink-soft mb-1">Matrix M</p>
          <table className="font-mono text-xs border border-line rounded"><tbody>{M.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j} className="px-2 py-0.5 text-right">{num(v)}</td>)}</tr>)}</tbody></table>
          <p className="text-xs mt-2">Shift t = ({t.map(num).join(", ")})</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs">
          <p>Semi-axes: <span className="font-mono text-ink">{axes.map((x) => x.toFixed(4)).join(", ")}</span></p>
          <p>Trace preserving: <span className="text-ink">{isTracePreserving(m) ? "yes" : "no"}</span>. Completely positive: <span className="text-ink">{isCP(m) ? "yes" : "no"}</span></p>
          <p>Unital (keeps I/2 fixed): <span className="text-ink">{isUnital(m) ? "yes" : "no"}</span></p>
          <p>Average fidelity with no channel: <span className="font-mono text-ink">{avgFidelityBloch(M).toFixed(4)}</span></p>
          <p className="text-ink-soft mt-2">{c.note}</p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ kraus

function Kraus() {
  const [id, setId] = useState<ChannelId>("thermal");
  const [p, setP] = useState(0.5);
  const m = useMemo(() => makeMap(id, p), [id, p]);
  const J = useMemo(() => choi(m), [m]);
  const ev = choiEigenvalues(m);
  const tp = isTracePreserving(m), cp = isCP(m);
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Every physical channel can be written with Kraus operators K_i as ρ → Σ K_i ρ K_i†, with Σ K_i† K_i = I so that probability is kept. Equivalently, its Choi matrix, built by applying the channel to half of an unnormalised entangled pair, has no negative eigenvalue. The Choi test works for any linear map, including ones with no Kraus form. Try the transpose, which sends states to states but fails the test.</p>
      <ChannelPick id={id} p={p} setId={setId} setP={setP} label="Channel" />
      <div className="grid md:grid-cols-2 gap-4 mt-4 items-start">
        <div className="space-y-3">
          {m.kraus ? (<>
            <div className="flex flex-wrap gap-4">{m.kraus.map((k, i) => <MatrixView key={i} m={k} label={`K${i}`} />)}</div>
            <MatrixView m={kausSum(m.kraus)} label="Σ K†K (should be the identity)" />
          </>) : <p className="text-xs">The transpose has no Kraus operators, so only the Choi test applies.</p>}
        </div>
        <div className="space-y-3">
          <MatrixView m={J} label="Choi matrix" />
          <div className="rounded-xl border border-line p-3 text-xs">
            <p>Choi eigenvalues: <span className="font-mono text-ink">{ev.map((x) => x.toFixed(4)).join(", ")}</span></p>
            <p>Trace of Choi: <span className="font-mono text-ink">{ev.reduce((a, b) => a + b, 0).toFixed(4)}</span> (equals 2 for a trace-preserving qubit map)</p>
            <p>Completely positive: <span className="text-ink">{cp ? "yes, no negative eigenvalue" : "no, there is a negative eigenvalue"}</span></p>
            <p>Trace preserving: <span className="text-ink">{tp ? "yes" : "no"}</span></p>
            <p className="text-ink-soft mt-1">Number of non-zero Choi eigenvalues is the smallest number of Kraus operators needed: {ev.filter((x) => x > 1e-9).length}.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ repeat

const INPUTS: { id: string; label: string; v: [number, number, number] }[] = [
  { id: "z0", label: "|0⟩", v: [0, 0, 1] }, { id: "z1", label: "|1⟩", v: [0, 0, -1] }, { id: "x", label: "|+⟩", v: [1, 0, 0] }, { id: "y", label: "|+i⟩", v: [0, 1, 0] }, { id: "mix", label: "(0.3, −0.4, 0.5)", v: [0.3, -0.4, 0.5] },
];
function Repeat() {
  const [id, setId] = useState<ChannelId>("ampdamp");
  const [p, setP] = useState(0.1);
  const [inp, setInp] = useState("x");
  const [n, setN] = useState(30);
  const m = useMemo(() => makeMap(id, p), [id, p]);
  const v0 = INPUTS.find((i) => i.id === inp)!.v;
  const traj = useMemo(() => Array.from({ length: n + 1 }, (_, k) => { const r = iterate(m, blochToRho(v0[0], v0[1], v0[2]), k); const b = rhoToBloch(r); return { k, b, pur: purity(r), ent: entropy(r) }; }), [m, v0, n]);
  const { M, t } = useMemo(() => blochMap(m), [m]);
  const fp = fixedPoint(M, t);
  const ks = traj.map((x) => x.k);
  const series: Series[] = [
    { name: "x", xs: ks, ys: traj.map((x) => x.b[0]), cls: "text-quantum" },
    { name: "y", xs: ks, ys: traj.map((x) => x.b[1]), cls: "text-ink-soft", dash: "5 4" },
    { name: "z", xs: ks, ys: traj.map((x) => x.b[2]), cls: "text-ink", dash: "2 3" },
  ];
  const last = traj[traj.length - 1];
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Apply the same channel again and again, as a qubit idling through many noisy steps. Most channels pull the Bloch vector toward a fixed point. Unital channels shrink toward the centre, and amplitude damping pulls toward |0⟩.</p>
      <ChannelPick id={id} p={p} setId={setId} setP={setP} label="Channel" />
      <div className="flex flex-wrap gap-4 items-end my-3 text-xs">
        <label className="flex flex-col gap-1">Start state<select className={sel} value={inp} onChange={(e) => setInp(e.target.value)}>{INPUTS.map((i) => <option key={i.id} value={i.id}>{i.label}</option>)}</select></label>
        <label className="flex flex-col gap-1">Applications n = {n}<input type="range" min={1} max={100} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <LineChart series={series} label="Bloch vector components against number of applications" xTitle="applications" yTitle="component" yTicks={[-1, -0.5, 0, 0.5, 1]} />
        <div className="rounded-xl border border-line p-3 text-xs">
          <p>After {n}: Bloch vector (<span className="font-mono text-ink">{last.b.map(num).join(", ")}</span>)</p>
          <p>Purity <span className="font-mono text-ink">{last.pur.toFixed(4)}</span>, entropy <span className="font-mono text-ink">{last.ent.toFixed(4)}</span> bits</p>
          <p className="mt-2">Fixed point: <span className="font-mono text-ink">{fp ? `(${fp.map(num).join(", ")})` : "not unique"}</span></p>
          <p className="text-ink-soft mt-2">The fixed point solves r = M r + t. For repeated amplitude damping it is the north pole, for unital channels it is the centre, and for thermal damping it is on the z axis at height 1 − 2N = 0.6.</p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ compose

function Compose() {
  const [ia, setIa] = useState<ChannelId>("bitflip");
  const [pa, setPa] = useState(0.3);
  const [ib, setIb] = useState<ChannelId>("ampdamp");
  const [pb, setPb] = useState(0.5);
  const A = useMemo(() => makeMap(ia, pa), [ia, pa]), B = useMemo(() => makeMap(ib, pb), [ib, pb]);
  const AB = useMemo(() => compose(A, B), [A, B]), BA = useMemo(() => compose(B, A), [A, B]);
  const r0 = blochToRho(0.3, -0.4, 0.5);
  const x = rhoToBloch(AB.act(r0)), y = rhoToBloch(BA.act(r0));
  const mab = blochMap(AB), mba = blochMap(BA);
  let diff = 0; for (let i = 0; i < 3; i++) { diff = Math.max(diff, Math.abs(mab.t[i] - mba.t[i])); for (let j = 0; j < 3; j++) diff = Math.max(diff, Math.abs(mab.M[i][j] - mba.M[i][j])); }
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Doing one channel and then another is again a channel. Its Kraus operators are the products of the two sets, so the number of operators multiplies. The order matters in general: two channels commute only in special cases, such as two bit flips, or amplitude damping with phase damping.</p>
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <ChannelPick id={ia} p={pa} setId={setIa} setP={setPa} label="First channel A" />
        <ChannelPick id={ib} p={pb} setId={setIb} setP={setPb} label="Second channel B" />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs">
          <p>A then B, input Bloch vector (0.3, −0.4, 0.5):</p>
          <p className="font-mono text-ink">({x.map(num).join(", ")})</p>
          <p className="mt-2">B then A:</p>
          <p className="font-mono text-ink">({y.map(num).join(", ")})</p>
          <p className="mt-2">Largest difference between the two Bloch maps: <span className="font-mono text-ink">{diff.toExponential(2)}</span> {diff < 1e-10 ? "(they commute)" : "(order matters)"}</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs">
          <p>Kraus operators in A then B: <span className="font-mono text-ink">{AB.kraus ? AB.kraus.length : "none"}</span> ({A.kraus?.length ?? 0} × {B.kraus?.length ?? 0})</p>
          <p>Trace preserving: <span className="text-ink">{isTracePreserving(AB) ? "yes" : "no"}</span>. Completely positive: <span className="text-ink">{isCP(AB) ? "yes" : "no"}</span></p>
          <p className="text-ink-soft mt-2">With A = bit flip p1 and B = bit flip p2, the composition is a bit flip with chance p1(1 − p2) + p2(1 − p1), because two flips cancel. Set both and check the Bloch matrix against that formula.</p>
        </div>
      </div>
    </div>
  );
}

export default function ChannelsLab({ initial = "ball" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "ball" && <Ball />}
      {tab === "kraus" && <Kraus />}
      {tab === "repeat" && <Repeat />}
      {tab === "compose" && <Compose />}
    </div>
  );
}
