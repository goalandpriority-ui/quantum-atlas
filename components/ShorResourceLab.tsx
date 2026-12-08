"use client";

import { useMemo, useState } from "react";
import { baseStats, periodDist, runStats, peakPositions, coprimeBases, order, factorFromPeriod, estimate, DEFAULT_RES, fmtBig, fmtTime, log2, powmod } from "@/lib/quantum/shorresource";
import type { ResParams } from "@/lib/quantum/shorresource";

type Tab = "period" | "bases" | "scaling" | "sweep";
const TABS: { id: Tab; label: string }[] = [
  { id: "period", label: "Period finding" },
  { id: "bases", label: "Choosing a base" },
  { id: "scaling", label: "Resources" },
  { id: "sweep", label: "Error-rate sweep" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const f = (x: number, d = 1) => x.toFixed(d);
function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const NS = [15, 21, 33, 35, 39, 55, 77, 91];

function Period() {
  const [n, setN] = useState(21), [ai, setAi] = useState(0), [m, setM] = useState(10);
  const bases = useMemo(() => coprimeBases(n), [n]);
  const a = bases[Math.min(ai, bases.length - 1)];
  const r = order(a, n);
  const st = useMemo(() => runStats(n, a, m), [n, a, m]);
  const dist = useMemo(() => periodDist(n, a, m), [n, a, m]);
  const Q = 1 << m, pk = peakPositions(Q, r);
  const Pa: number[] = []; for (let i = 0; i < dist.P.length; i++) Pa.push(dist.P[i]);
  const mx = Math.max(...Pa);
  const W = 560, H = 160, L = 14, R = 10, T = 10, B = 24;
  const px = (y: number) => L + (y / (Q - 1)) * (W - L - R), py = (p: number) => T + (1 - p / mx) * (H - T - B);
  const seq: number[] = []; for (let x = 0; x < Math.min(2 * r + 2, 16); x++) seq.push(powmod(a, x, n));
  const res = factorFromPeriod(n, a, r);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The quantum computer in Shor&apos;s algorithm does one job: it finds the period r of a^x mod N. A register of m qubits is put in superposition over x, a^x mod N is computed into a second register, and a Fourier transform of the first register is measured. The result y is close to a multiple of Q/r, where Q = 2^m. The graph is the exact probability of each y, computed from the formula for the whole circuit. Continued fractions then turn y/Q into a candidate for r.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        <label className="flex flex-col gap-1">N<select className="rounded border border-line bg-surface px-2 py-1 text-sm" value={n} onChange={(e) => { setN(Number(e.target.value)); setAi(0); }}>{NS.map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
        {slider(`Base a = ${a}`, Math.min(ai, bases.length - 1), 0, bases.length - 1, 1, setAi)}
        {slider(`Register bits m = ${m} (Q = ${Q})`, m, 4, 12, 1, setM)}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label="Probability of each measured value y">
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} className="stroke-current text-line" />
        {Pa.map((p, y) => p > mx * 0.002 ? <line key={y} x1={px(y)} x2={px(y)} y1={py(0)} y2={py(p)} strokeWidth={Q > 512 ? 1 : 2} className="stroke-current text-quantum" /> : null)}
        {pk.map((y, j) => <text key={j} x={px(y)} y={H - 8} textAnchor="middle" fontSize="9" className="fill-current text-ink-soft">{j}Q/r</text>)}
        <text x={W / 2} y={H - 0} textAnchor="middle" fontSize="9" className="fill-current text-ink-soft">y from 0 to Q − 1</text>
      </svg>
      <table className="text-sm"><tbody>
        <Row k="Sequence a^x mod N" v={seq.join(", ") + " ..."} note="repeats with period r" />
        <Row k="Period r" v={String(r)} note="found here by stepping classically" />
        <Row k="Peaks" v={`${r} peaks near j Q / r`} note={`Q / r = ${f(Q / r, 2)}${Q % r === 0 ? "" : ", not a whole number, so each peak is spread over neighbours"}`} />
        <Row k="One run recovers r exactly" v={`${f(100 * st.pExact, 1)}%`} note="Smallest convergent denominator q with a^q = 1" />
        <Row k="One run gives nothing usable" v={`${f(100 * st.pNone, 1)}%`} note="y = 0, or the fraction reduces to a proper divisor of r" />
        <Row k="Factors from this r" v={res.ok ? `${res.p} x ${res.q}` : "none"} note={res.why} />
      </tbody></table>
      {Q < n * n && <p className="text-xs text-ink-soft">Q is below N squared ({n * n}). The standard analysis wants Q at least N squared, so the peaks are blurred and recovery is less reliable. Raise m to see it improve.</p>}
    </div>
  );
}

function Bases() {
  const [n, setN] = useState(35);
  const bs = useMemo(() => baseStats(n), [n]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The algorithm works for a base a only if the period r is even and a^(r/2) is not congruent to −1 modulo N. The table lists every base. A random base succeeds often, but not always, which is why the algorithm is repeated with a new base after a failure. A base that shares a factor with N gives a factor at once through the gcd, which the lab counts separately.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        <label className="flex flex-col gap-1">N<select className="rounded border border-line bg-surface px-2 py-1 text-sm" value={n} onChange={(e) => setN(Number(e.target.value))}>{NS.concat([143, 221]).map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
      </div>
      <table className="text-sm"><tbody>
        <Row k="Bases 2 to N − 1" v={String(bs.total)} />
        <Row k="Sharing a factor with N (gcd gives a factor at once)" v={String(bs.lucky)} />
        <Row k="Coprime bases" v={String(bs.coprime)} />
        <Row k="Coprime bases that give a factor" v={String(bs.good)} note={`${f(100 * bs.fraction, 1)}%`} />
      </tbody></table>
      <div className="max-h-64 overflow-y-auto rounded-xl border border-line">
        <table className="w-full text-xs"><thead><tr><th className="text-left font-normal text-ink-soft px-2 py-1">a</th><th className="text-left font-normal text-ink-soft px-2">Period r</th><th className="text-left font-normal text-ink-soft px-2">Outcome</th></tr></thead>
          <tbody>{bs.rows.map((r) => <tr key={r.a} className="border-t border-line"><td className="px-2 py-1">{r.a}</td><td className="px-2">{r.r}</td><td className="px-2">{r.ok ? `${r.p} x ${r.q}` : r.why}</td></tr>)}</tbody></table>
      </div>
    </div>
  );
}

function Scaling() {
  const [n, setN] = useState(2048), [pe, setPe] = useState(-3), [cy, setCy] = useState(1), [qb, setQb] = useState(3);
  const par: ResParams = { ...DEFAULT_RES, n, p: Math.pow(10, pe), cycleUs: cy, qPerBit: qb };
  const e = estimate(par);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A deliberately simple model, mine and not a published one. Logical qubits are a multiple of the key length n. The number of Toffoli gates is a coefficient times n cubed. An error-corrected qubit in a surface code of distance d fails per cycle with probability 0.1 (p / 0.01)^((d + 1) / 2), and each logical qubit uses 2 (d + 1)^2 physical ones. The lab picks the smallest odd d for which the whole run fails with probability at most 10 percent, and adds 25 percent for the machinery that makes magic states. It is an order-of-magnitude tool. Published estimates are more detailed, and I cite them from memory in the guides.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Modulus bits n = ${n}`, n, 256, 4096, 256, setN)}
        {slider(`Physical error rate p = 1e${pe}`, pe, -4, -2.5, 0.25, setPe)}
        {slider(`Cycle time = ${cy} microseconds`, cy, 0.25, 10, 0.25, setCy)}
        {slider(`Logical qubits per bit = ${qb}`, qb, 2, 5, 0.5, setQb)}
      </div>
      {e.feasible ? (
        <table className="text-sm"><tbody>
          <Row k="Logical qubits" v={e.logical.toLocaleString("en-US")} note={`${qb} x n`} />
          <Row k="Toffoli gates" v={fmtBig(e.toffoli)} note={`0.3 n^3 = 2^${f(log2(e.toffoli))}`} />
          <Row k="Code distance d" v={String(e.d)} note={`${e.perLogical.toLocaleString("en-US")} physical qubits per logical qubit`} />
          <Row k="Physical qubits" v={fmtBig(e.physical)} note="including 25 percent for magic-state machinery" />
          <Row k="Run time" v={fmtTime(e.seconds)} note="Toffoli count x d cycles each, one after another" />
          <Row k="Failure probability of one run" v={`${f(100 * e.failure, 1)}%`} note="the budget is 10 percent" />
        </tbody></table>
      ) : <p className="text-sm text-ink-muted">At this error rate the model finds no distance that fits the budget.</p>}
    </div>
  );
}

function Sweep() {
  const [n, setN] = useState(2048);
  const ps = [-2.5, -3, -3.5, -4];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">How the same task changes with the physical error rate. A lower rate lets a smaller code do the job, so the physical qubit count and the run time both fall. Near the threshold of 1 percent the distance grows without bound.</p>
      {slider(`Modulus bits n = ${n}`, n, 256, 4096, 256, setN)}
      <table className="text-sm"><thead><tr><th className="text-left font-normal text-ink-soft pr-6">Physical error rate</th><th className="text-left font-normal text-ink-soft pr-6">Distance</th><th className="text-left font-normal text-ink-soft pr-6">Physical qubits</th><th className="text-left font-normal text-ink-soft">Run time</th></tr></thead>
        <tbody>{ps.map((pe) => { const e = estimate({ ...DEFAULT_RES, n, p: Math.pow(10, pe) }); return <tr key={pe}><td className="pr-6 font-mono">1e{pe}</td><td className="pr-6 font-mono">{e.feasible ? e.d : "none"}</td><td className="pr-6 font-mono">{e.feasible ? fmtBig(e.physical) : ""}</td><td className="font-mono">{e.feasible ? fmtTime(e.seconds) : ""}</td></tr>; })}</tbody></table>
      <p className="text-xs text-ink-soft">Same model as the Resources tab: 3n logical qubits, 0.3 n^3 Toffoli gates, one-microsecond cycles, a 10 percent failure budget.</p>
    </div>
  );
}

export default function ShorResourceLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "period");
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>
      {tab === "period" && <Period />}
      {tab === "bases" && <Bases />}
      {tab === "scaling" && <Scaling />}
      {tab === "sweep" && <Sweep />}
    </div>
  );
}
