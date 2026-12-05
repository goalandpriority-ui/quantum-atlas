"use client";

import { useMemo, useState } from "react";
import { FAMILIES, familyState, concurrence, eof, negativity, logNegativity, ptEigenvalues, partialTransposeB, entanglementEntropy, maxCHSH, purity4, bellDiagonal, schmidtState, bellState, applyLocal, type Family } from "../lib/quantum/entanglement";
import { krausOf } from "../lib/quantum/channels";
import type { CM } from "../lib/quantum/linalg";

type Tab = "states" | "pure" | "ppt" | "noise";
const TABS: { id: Tab; label: string }[] = [
  { id: "states", label: "Two-qubit states" },
  { id: "pure", label: "Pure states and Schmidt" },
  { id: "ppt", label: "PPT test" },
  { id: "noise", label: "Noise on one or both sides" },
];
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const f4 = (x: number) => (Math.abs(x) < 5e-10 ? "0" : x.toFixed(4));
const cx = (re: number, im: number) => (Math.abs(im) < 5e-10 ? f4(re) : `${f4(re)}${im < 0 ? " − " : " + "}${f4(Math.abs(im))}i`);
const RANGE: Record<Family, [number, number, number]> = { werner: [0, 1, 0.8], schmidt: [0, 90, 30], mixed00: [0, 1, 0.5], noisySchmidt: [0, 1, 0.7] };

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



const MEAS = (r: CM) => ({ C: concurrence(r), N: negativity(r), S: maxCHSH(r), P: purity4(r) });

function Row({ k, v, note }: { k: string; v: string; note?: string }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}

function States() {
  const [fam, setFam] = useState<Family>("werner");
  const [x, setX] = useState(0.8);
  const [lo, hi] = RANGE[fam as Family];
  const xv = Math.min(hi, Math.max(lo, x));
  const r = useMemo(() => familyState(fam, xv), [fam, xv]);
  const m = MEAS(r);
  const xs = useMemo(() => Array.from({ length: 41 }, (_, i) => lo + ((hi - lo) * i) / 40), [lo, hi]);
  const series = useMemo(() => {
    const st = xs.map((v) => familyState(fam, v));
    return [
      { name: "concurrence", xs, ys: st.map((s) => concurrence(s)), cls: "text-quantum" },
      { name: "negativity (times 2)", xs, ys: st.map((s) => 2 * negativity(s)), cls: "text-ink-soft", dash: "5 4" },
      { name: "entanglement of formation", xs, ys: st.map((s) => eof(concurrence(s))), cls: "text-ink", dash: "2 3" },
    ];
  }, [fam, xs]);
  const ent = m.C > 1e-9;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4 items-end text-xs">
        <label className="flex flex-col gap-1">Family<select className={sel} value={fam} onChange={(e) => { const f = e.target.value as Family; setFam(f); setX(RANGE[f][2]); }}>{FAMILIES.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}</select></label>
        <label className="flex flex-col gap-1">{FAMILIES.find((f) => f.id === fam)!.param} = {xv.toFixed(fam === "schmidt" ? 0 : 2)}<input type="range" min={lo} max={hi} step={fam === "schmidt" ? 1 : 0.01} value={xv} onChange={(e) => setX(Number(e.target.value))} /></label>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <table className="text-sm"><tbody>
          <Row k="Concurrence" v={f4(m.C)} note="Wootters formula" />
          <Row k="Entanglement of formation" v={f4(eof(m.C))} note="ebits" />
          <Row k="Negativity" v={f4(m.N)} note="sum of |negative eigenvalues| of the partial transpose" />
          <Row k="Log-negativity" v={f4(logNegativity(r))} />
          <Row k="Purity" v={f4(m.P)} />
          <Row k="Largest CHSH value" v={f4(m.S)} note={m.S > 2 ? "above 2: violates the CHSH inequality" : "at most 2: no CHSH violation"} />
        </tbody></table>
        <MatrixView m={r} label="Density matrix, basis 00, 01, 10, 11" />
      </div>
      <p className="text-sm text-ink-muted">{ent ? "The state is entangled." : "The concurrence is zero, so the state is separable."} {ent && m.S <= 2 + 1e-9 ? "It is entangled but gives no CHSH violation." : ""}</p>
      <LineChart series={series} label="Entanglement measures along the family" xTitle={FAMILIES.find((f) => f.id === fam)!.param} yTitle="value" yTicks={[0, 0.25, 0.5, 0.75, 1]} />
      <p className="text-xs text-ink-soft">Solid: concurrence. Dashed: twice the negativity. Dotted: entanglement of formation.</p>
    </div>
  );
}

function Pure() {
  const [deg, setDeg] = useState(30);
  const t = (deg * Math.PI) / 180;
  const r = useMemo(() => schmidtState(t), [t]);
  const c = Math.cos(t) ** 2, s = Math.sin(t) ** 2;
  const degs = useMemo(() => Array.from({ length: 46 }, (_, i) => i * 2), []);
  const series = useMemo(() => {
    const st = degs.map((d) => schmidtState((d * Math.PI) / 180));
    return [
      { name: "entropy of entanglement", xs: degs, ys: st.map((q) => entanglementEntropy(q)), cls: "text-quantum" },
      { name: "concurrence", xs: degs, ys: st.map((q) => concurrence(q)), cls: "text-ink-soft", dash: "5 4" },
      { name: "largest CHSH / (2 sqrt 2)", xs: degs, ys: st.map((q) => maxCHSH(q) / (2 * Math.SQRT2)), cls: "text-ink", dash: "2 3" },
    ];
  }, [degs]);
  return (
    <div className="space-y-4">
      <label className="flex flex-col gap-1 text-xs max-w-xs">State cos θ |00⟩ + sin θ |11⟩, θ = {deg} degrees<input type="range" min={0} max={90} step={1} value={deg} onChange={(e) => setDeg(Number(e.target.value))} /></label>
      <table className="text-sm"><tbody>
        <Row k="Schmidt coefficients squared" v={`${c.toFixed(4)}, ${s.toFixed(4)}`} note="eigenvalues of the reduced state" />
        <Row k="Entropy of entanglement" v={f4(entanglementEntropy(r))} note="bits; also equals the entanglement of formation for a pure state" />
        <Row k="Concurrence" v={f4(concurrence(r))} note="2 sin θ cos θ = sin 2θ" />
        <Row k="Negativity" v={f4(negativity(r))} note="sin θ cos θ" />
        <Row k="Largest CHSH value" v={f4(maxCHSH(r))} note="2 sqrt(1 + sin² 2θ)" />
      </tbody></table>
      <LineChart series={series} label="Pure-state measures against the angle" xTitle="θ (degrees)" yTitle="value" yTicks={[0, 0.25, 0.5, 0.75, 1]} />
      <p className="text-xs text-ink-soft">Every pure entangled two-qubit state violates CHSH, however small the entanglement, because the largest value 2 sqrt(1 + sin² 2θ) is above 2 for any θ strictly between 0 and 90 degrees.</p>
    </div>
  );
}

function Ppt() {
  const [w, setW] = useState([0.7, 0.1, 0.1, 0.1]);
  const tot = w.reduce((a, b) => a + b, 0) || 1;
  const wn = w.map((x) => x / tot);
  const r = useMemo(() => bellDiagonal(wn), [wn.join(",")]);
  const ev = ptEigenvalues(r).slice().sort((a, b) => a - b);
  const names = ["Φ+", "Φ−", "Ψ+", "Ψ−"];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A state diagonal in the Bell basis. Set the four weights; they are normalised to sum to 1. For two qubits the partial transpose has a negative eigenvalue exactly when the state is entangled, and for these states that happens when one weight exceeds 1/2.</p>
      <div className="grid sm:grid-cols-4 gap-3 text-xs">
        {w.map((x, i) => <label key={i} className="flex flex-col gap-1">{names[i]} weight {wn[i].toFixed(3)}<input type="range" min={0} max={1} step={0.01} value={x} onChange={(e) => setW(w.map((y, j) => (j === i ? Number(e.target.value) : y)))} /></label>)}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <MatrixView m={partialTransposeB(r)} label="Partial transpose on the second qubit" />
        <table className="text-sm"><tbody>
          {ev.map((e, i) => <Row key={i} k={`Eigenvalue ${i + 1}`} v={f4(e)} note={e < -1e-9 ? "negative" : ""} />)}
          <Row k="Verdict" v={ev[0] < -1e-9 ? "entangled (NPT)" : "separable (PPT)"} />
          <Row k="Negativity" v={f4(negativity(r))} />
          <Row k="Concurrence" v={f4(concurrence(r))} />
        </tbody></table>
      </div>
    </div>
  );
}

function Noise() {
  const [ch, setCh] = useState<"ampdamp" | "depolarizing" | "phasedamp">("ampdamp");
  const [g, setG] = useState(0.5);
  const phi = useMemo(() => bellState(0), []);
  const ks = krausOf(ch, g)!;
  const one = applyLocal(phi, ks, "B"), both = applyLocal(phi, ks, "both");
  const gs = useMemo(() => Array.from({ length: 41 }, (_, i) => i / 40), []);
  const series = useMemo(() => {
    const a = gs.map((v) => concurrence(applyLocal(phi, krausOf(ch, v)!, "B")));
    const b = gs.map((v) => concurrence(applyLocal(phi, krausOf(ch, v)!, "both")));
    return [{ name: "one side", xs: gs, ys: a, cls: "text-quantum" }, { name: "both sides", xs: gs, ys: b, cls: "text-ink", dash: "5 4" }];
  }, [ch, gs, phi]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Start from a Bell state and let a noise channel act on one qubit or on both. Concurrence is read from the output state.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        <label className="flex flex-col gap-1">Channel<select className={sel} value={ch} onChange={(e) => setCh(e.target.value as typeof ch)}><option value="ampdamp">Amplitude damping</option><option value="depolarizing">Depolarizing</option><option value="phasedamp">Phase damping</option></select></label>
        <label className="flex flex-col gap-1">parameter = {g.toFixed(2)}<input type="range" min={0} max={1} step={0.01} value={g} onChange={(e) => setG(Number(e.target.value))} /></label>
      </div>
      <table className="text-sm"><tbody>
        <Row k="Concurrence, one side" v={f4(concurrence(one))} note={`negativity ${f4(negativity(one))}`} />
        <Row k="Concurrence, both sides" v={f4(concurrence(both))} note={`negativity ${f4(negativity(both))}`} />
      </tbody></table>
      <LineChart series={series} label="Concurrence of a Bell state after noise" xTitle="channel parameter" yTitle="concurrence" yTicks={[0, 0.25, 0.5, 0.75, 1]} />
      <p className="text-xs text-ink-soft">Amplitude damping on one side gives sqrt(1 − γ) and on both sides (1 − γ)², as the lab computes. Depolarizing noise on both sides reaches zero before the parameter reaches 1.</p>
    </div>
  );
}

export default function EntanglementLab({ initial = "states" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "states" && <States />}
      {tab === "pure" && <Pure />}
      {tab === "ppt" && <Ppt />}
      {tab === "noise" && <Noise />}
    </div>
  );
}
