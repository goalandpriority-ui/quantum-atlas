"use client";

import { useMemo, useState } from "react";
import { modes, gateAt, finalFidelity, rabiOverNu, ldParam } from "../lib/quantum/ion";

type Tab = "chain" | "gate" | "robust" | "speed";
const TABS: { id: Tab; label: string }[] = [
  { id: "chain", label: "Ion chain" },
  { id: "gate", label: "Entangling gate" },
  { id: "robust", label: "Errors and motion" },
  { id: "speed", label: "Chain size and speed" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
function f2(x: number) { return Math.abs(x) >= 1000 ? x.toFixed(0) : Math.abs(x) < 0.01 && x !== 0 ? x.toExponential(0) : x.toFixed(2); }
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

const centre = (N: number) => Math.floor(N / 2) - 1;
const DASH = [undefined, "6 4", "2 3", "8 3 2 3", "1 2"];
const CLS = ["text-quantum", "text-ink", "text-ink-soft", "text-quantum", "text-ink"];

function Chain() {
  const [N, setN] = useState(5), [k, setK] = useState(0);
  const m = useMemo(() => modes(N), [N]);
  const kk = Math.min(k, N - 1);
  const W = 560, H = 120, cx = (u: number) => W / 2 + u * 80;
  const mx = Math.max(...m.vec[kk].map(Math.abs)) || 1;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Ions in a linear trap repel each other and sit in a line. Their equilibrium positions balance the trap&apos;s pull toward the centre against the Coulomb push between neighbours. Small motions about equilibrium are collective normal modes. Lengths below are in units of l = (e²/4πε₀mν²)^(1/3) and frequencies in units of the axial trap frequency ν.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Ions N = ${N}`, N, 2, 10, 1, setN)}{slider(`Mode ${kk + 1} of ${N}`, kk + 1, 1, N, 1, (v) => setK(v - 1))}</div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label="Ion positions with the displacement pattern of the chosen normal mode">
        <line x1={20} x2={W - 20} y1={70} y2={70} className="stroke-current text-line" />
        {m.pos.map((u, i) => <g key={i}><circle cx={cx(u)} cy={70} r="9" className="fill-current text-quantum" /><line x1={cx(u)} x2={cx(u) + 38 * m.vec[kk][i] / mx} y1={40} y2={40} strokeWidth="3" className="stroke-current text-ink" /><circle cx={cx(u) + 38 * m.vec[kk][i] / mx} cy={40} r="3" className="fill-current text-ink" /></g>)}
        <text x={20} y={110} className="fill-current text-ink-soft" fontSize="11">Dark bars show the displacement pattern of the chosen mode. Circles are equilibrium positions.</text>
      </svg>
      <table className="text-sm"><tbody>
        <Row k="Mode frequency" v={`${m.freq[kk].toFixed(5)} ν`} note={kk === 0 ? "centre-of-mass mode, equal to the trap frequency" : kk === 1 ? "breathing mode, square root of 3 for any N" : "higher mode"} />
        <Row k="Outermost ion position" v={m.pos[N - 1].toFixed(4)} note="in units of l" />
        <Row k="Closest spacing" v={Math.min(...m.pos.slice(1).map((x, i) => x - m.pos[i])).toFixed(4)} note="in units of l, found at the centre" />
        <Row k="All mode frequencies" v={m.freq.map((x) => x.toFixed(3)).join("  ")} />
      </tbody></table>
      <p className="text-xs text-ink-soft">Checks: for N = 2 the second mode is √3 = 1.73205, and for N = 3 the third is √(29/5) = 2.40832. Both appear above. The lab treats only motion along the chain.</p>
    </div>
  );
}

function Gate() {
  const [N, setN] = useState(2), [T, setT] = useState(20), [eta, setEta] = useState(0.1), [nb, setNb] = useState(0), [com, setCom] = useState(false);
  const i = centre(N);
  const p = useMemo(() => ({ N, i, j: i + 1, T, eta, nbar: nb, use: com ? [0] : undefined }), [N, i, T, eta, nb, com]);
  const pts = useMemo(() => Array.from({ length: 81 }, (_, q) => gateAt(p, (T * q) / 80)), [p, T]);
  const end = pts[80], rabi = rabiOverNu(p);
  const loops = [0, 3].map((a) => pts.map((s) => s.alpha[a]));
  const mxA = Math.max(0.05, ...loops.flat().map((v) => Math.max(Math.abs(v.re), Math.abs(v.im))));
  const S = 170, sx = (v: number) => S / 2 + (v / mxA) * (S / 2 - 12);
  const xs = pts.map((s) => s.t);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The Mølmer–Sørensen gate shines two laser tones, detuned symmetrically from the qubit transition, on two ions. Each spin pattern pushes the shared motion around a loop in phase space. After the gate time T the loops close, the motion is left unchanged, and the spins have picked up a phase that makes a maximally entangled state from |00⟩. Time is in trap periods, so for ν/2π = 1 MHz one unit is 1 µs. The laser power is calibrated so that the pair phase is exactly π/4 at the end.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Ions N = ${N}`, N, 2, 8, 1, setN)}{slider(`Gate time T = ${T} periods`, T, 6, 60, 1, setT)}{slider(`η = ${eta.toFixed(2)}`, eta, 0.05, 0.2, 0.01, setEta)}{slider(`n̄ = ${nb}`, nb, 0, 10, 1, setNb)}<label className="flex items-center gap-2"><input type="checkbox" checked={com} onChange={(e) => setCom(e.target.checked)} /> Centre-of-mass mode only</label></div>
      <div className="grid md:grid-cols-2 gap-4 items-start">
        <Plot curves={[{ name: "P(00)", xs, ys: pts.map((s) => s.p00), cls: "text-quantum" }, { name: "P(11) dashed", xs, ys: pts.map((s) => s.p11), cls: "text-ink", dash: "6 4" }, { name: "P(01) + P(10) dotted", xs, ys: pts.map((s) => s.p01 + s.p10), cls: "text-ink-soft", dash: "2 3" }]} xTitle="time (trap periods)" yTitle="population" label="Spin populations during the gate" />
        <Plot curves={[{ name: "Overlap with the ideal final state", xs, ys: pts.map((s) => Math.max(0, s.fidelity)), cls: "text-quantum" }]} xTitle="time (trap periods)" yTitle="overlap" label="Overlap with the ideal final state during the gate" />
      </div>
      <div className="grid md:grid-cols-2 gap-4 items-start">
        <div>
          <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[220px]" role="img" aria-label="Phase-space loops of the first mode for the two spin patterns that move it">
            <line x1={0} x2={S} y1={S / 2} y2={S / 2} className="stroke-current text-line" /><line y1={0} y2={S} x1={S / 2} x2={S / 2} className="stroke-current text-line" />
            {loops.map((L, a) => <polyline key={a} fill="none" strokeWidth="2" strokeDasharray={a ? "5 4" : undefined} className={`stroke-current ${a ? "text-ink" : "text-quantum"}`} points={L.map((v) => `${sx(v.re)},${S - sx(v.im)}`).join(" ")} />)}
          </svg>
          <p className="text-xs text-ink-soft mt-1">Phase-space path of the first mode for the patterns ↑↑ (solid) and ↓↓ (dashed). The patterns ↑↓ and ↓↑ do not move this mode.</p>
        </div>
        <table className="text-sm"><tbody>
          <Row k="Fidelity at the end" v={end.fidelity.toFixed(6)} note="overlap of the spin state with the ideal Bell-type state" />
          <Row k="Error" v={(1 - end.fidelity).toExponential(2)} />
          <Row k="P(00), P(11) at the end" v={`${end.p00.toFixed(4)}, ${end.p11.toFixed(4)}`} note="0.5 each when ideal" />
          <Row k="Carrier Rabi frequency Ω" v={`${rabi.toFixed(3)} ν`} note={rabi > 0.5 ? "too large: the model ignores carrier coupling" : "should be well below ν"} />
          <Row k="Lamb–Dicke size η√(2n̄+1)" v={ldParam(eta, nb).toFixed(2)} note={ldParam(eta, nb) > 0.3 ? "outside the first-order model" : "inside the model"} />
          <Row k="Ions driven" v={`${i + 1} and ${i + 2} of ${N}`} />
        </tbody></table>
      </div>
      <p className="text-xs text-ink-soft">First-order Lamb–Dicke model with rotating-wave coupling. The same mean phonon number n̄ is used in every mode. Heating, laser noise, spontaneous scattering and mode-frequency drift are not included.</p>
    </div>
  );
}

function Robust() {
  const [N, setN] = useState(2), [T, setT] = useState(20), [nb, setNb] = useState(2), [eta, setEta] = useState(0.1);
  const i = centre(N);
  const base = { N, i, j: i + 1, T, eta, nbar: 0 };
  const eps = useMemo(() => Array.from({ length: 41 }, (_, q) => -0.01 + (0.02 * q) / 40), []);
  const clamp = (e: number) => Math.max(e, 1e-6);
  const c1 = useMemo(() => eps.map((e) => clamp(1 - finalFidelity({ ...base, use: [0], eps: e, nbar: 0 }))), [eps, N, T, eta]);
  const c2 = useMemo(() => eps.map((e) => clamp(1 - finalFidelity({ ...base, use: [0], eps: e, nbar: nb }))), [eps, N, T, eta, nb]);
  const nbs = Array.from({ length: 21 }, (_, q) => q / 2);
  const d1 = useMemo(() => nbs.map((n) => clamp(1 - finalFidelity({ ...base, use: [0], nbar: n }))), [N, T, eta]);
  const d2 = useMemo(() => nbs.map((n) => clamp(1 - finalFidelity({ ...base, nbar: n }))), [N, T, eta]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A famous property of the Mølmer–Sørensen gate is that, with a single motional mode in the first-order Lamb–Dicke model, the result does not depend on how hot the motion is. The loops close whatever the phonon number. This tab tests that claim and shows where it stops being true: a laser detuning error that stops the loop closing, and spectator modes that are not exactly closed.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Ions N = ${N}`, N, 2, 8, 1, setN)}{slider(`Gate time T = ${T} periods`, T, 6, 60, 1, setT)}{slider(`η = ${eta.toFixed(2)}`, eta, 0.05, 0.2, 0.01, setEta)}{slider(`n̄ = ${nb}`, nb, 0, 10, 1, setNb)}</div>
      <Plot curves={[{ name: "n̄ = 0", xs: eps, ys: c1, cls: "text-quantum" }, { name: `n̄ = ${nb} (dashed)`, xs: eps, ys: c2, cls: "text-ink", dash: "6 4" }]} xTitle="laser detuning error (units of ν)" yTitle="gate error (log)" label="Gate error against laser detuning error, centre-of-mass mode only" yMin={1e-5} yMax={1} logy />
      <Plot curves={[{ name: "Centre-of-mass mode only", xs: nbs, ys: d1, cls: "text-quantum" }, { name: "All modes (dashed)", xs: nbs, ys: d2, cls: "text-ink", dash: "6 4" }]} xTitle="mean phonon number n̄" yTitle="gate error (log)" label="Gate error against mean phonon number, no detuning error" yMin={1e-5} yMax={1} logy />
      <p className="text-xs text-ink-soft">Floor of the log plots is 10⁻⁶. In the first plot the n̄ = 0 curve is a pure loop-closure error. In the second, the single-mode curve sits on the floor because the error is zero to rounding, and the all-modes curve rises with n̄ because spectator modes are not closed exactly. Higher-order Lamb–Dicke terms, which make the true gate depend on n̄ even for one mode, are not in the model.</p>
    </div>
  );
}

function Speed() {
  const [T, setT] = useState(20), [nb, setNb] = useState(0), [eta, setEta] = useState(0.1);
  const Ns = [2, 4, 6, 8, 10];
  const Ts = useMemo(() => Array.from({ length: 30 }, (_, q) => 4 + q * 2), []);
  const curves = useMemo(() => Ns.map((N, a) => ({ name: `N = ${N}`, xs: Ts, ys: Ts.map((t) => Math.max(1e-6, 1 - finalFidelity({ N, i: centre(N), j: centre(N) + 1, T: t, eta, nbar: nb }))), cls: CLS[a], dash: DASH[a] })), [Ts, nb, eta]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A longer chain has more modes, closer together, and each ion takes a smaller share of every mode. In this scheme the second effect is the one that matters: the laser power needed grows about as √N, while the central pair&apos;s spectator error does not grow. This tab drives the two central neighbouring ions with all modes included. The laser sits near the centre-of-mass mode, and the other modes are spectators whose loops do not close exactly at time T.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">{slider(`Gate time T = ${T} periods`, T, 4, 60, 1, setT)}{slider(`η = ${eta.toFixed(2)}`, eta, 0.05, 0.2, 0.01, setEta)}{slider(`n̄ = ${nb}`, nb, 0, 10, 1, setNb)}</div>
      <Plot curves={curves} xTitle="gate time (trap periods)" yTitle="gate error (log)" label="Gate error against gate time for several chain lengths" yMin={1e-5} yMax={1} logy />
      <div className="overflow-x-auto"><table className="text-xs w-full"><thead><tr className="text-ink-soft text-left"><th className="py-1 pr-3 font-normal">Chain length</th><th className="py-1 pr-3 font-normal">Error at T</th><th className="py-1 pr-3 font-normal">Carrier Rabi frequency Ω / ν</th><th className="py-1 pr-3 font-normal">Model valid?</th></tr></thead><tbody>{Ns.map((N) => { const q = { N, i: centre(N), j: centre(N) + 1, T, eta, nbar: nb }; const r = rabiOverNu(q); return <tr key={N} className="border-t border-line"><td className="py-1 pr-3 font-mono">{N}</td><td className="py-1 pr-3 font-mono">{(1 - finalFidelity(q)).toExponential(2)}</td><td className="py-1 pr-3 font-mono">{r.toFixed(2)}</td><td className="py-1 pr-3">{r > 0.5 ? "no, Ω too large" : "yes"}</td></tr>; })}</tbody></table></div>
      <p className="text-xs text-ink-soft">Gate error is 1 minus the overlap with the ideal state, floor 10⁻⁶. The Rabi frequency is the value that makes the pair phase π/4. Where it approaches ν the model, which ignores the carrier transition, is no longer reliable.</p>
    </div>
  );
}

export default function TrappedIonLab({ initial = "chain" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "chain" && <Chain />}
      {tab === "gate" && <Gate />}
      {tab === "robust" && <Robust />}
      {tab === "speed" && <Speed />}
    </div>
  );
}
