"use client";

import { useState } from "react";
import { moscaMargin, exposedFraction, latestStart, triCdf, triQuantile, probLate, planYears, DEFAULT_PHASES, assessAssets, fmtYears } from "../lib/quantum/migration";
import type { Phases, Tri } from "../lib/quantum/migration";

type Tab = "mosca" | "arrival" | "inventory" | "plan";
const TABS: { id: Tab; label: string }[] = [
  { id: "mosca", label: "Three numbers" },
  { id: "arrival", label: "Uncertain arrival" },
  { id: "inventory", label: "Asset classes" },
  { id: "plan", label: "Schedule" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const f = (x: number, d = 1) => x.toFixed(d);
function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}

function Bars({ x, y, z }: { x: number; y: number; z: number }) {
  const W = 560, H = 130, L = 8, R = 8, mx = Math.max(x + y, z, 1) * 1.08;
  const px = (t: number) => L + (t / mx) * (W - L - R);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label="Timeline of migration, data shelf life and the arrival of a quantum computer">
      <rect x={px(0)} y={14} width={Math.max(1, px(y) - px(0))} height={22} className="fill-current text-quantum" opacity="0.8" />
      <text x={px(0) + 4} y={29} fontSize="11" className="fill-current text-surface">migration y = {fmtYears(y)}</text>
      <rect x={px(y)} y={44} width={Math.max(1, px(x + y) - px(y))} height={22} className="fill-current text-ink-soft" opacity="0.6" />
      <text x={px(y) + 4} y={59} fontSize="11" className="fill-current text-surface">data stays sensitive x = {fmtYears(x)}</text>
      <line x1={px(z)} x2={px(z)} y1={6} y2={84} strokeWidth="2" className="stroke-current text-ink" />
      <text x={Math.min(px(z) + 4, W - 150)} y={96} fontSize="11" className="fill-current text-ink">quantum computer arrives, z = {fmtYears(z)}</text>
      <text x={L} y={H - 6} fontSize="10" className="fill-current text-ink-soft">years from now</text>
    </svg>
  );
}

function Mosca() {
  const [x, setX] = useState(10), [y, setY] = useState(6), [z, setZ] = useState(12);
  const m = moscaMargin(x, y, z), ex = exposedFraction(x, y, z), ls = latestStart(x, y, z);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Three numbers, all in years from now. x is how long the information must stay secret. y is how long it takes to move your systems to quantum-resistant cryptography. z is how long until a quantum computer able to break today&apos;s public-key schemes exists. The inequality x + y &gt; z says that something encrypted just before you finish migrating will still be sensitive when the machine arrives, and that anyone who recorded it can read it then. The picture puts the three on one line.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Shelf life x = ${x} years`, x, 0, 50, 1, setX)}
        {slider(`Migration time y = ${y} years`, y, 0, 20, 1, setY)}
        {slider(`Arrival z = ${z} years`, z, 1, 50, 1, setZ)}
      </div>
      <Bars x={x} y={y} z={z} />
      <table className="text-sm"><tbody>
        <Row k="x + y" v={`${x + y} years`} note={`z = ${z}`} />
        <Row k="Margin z − (x + y)" v={`${m} years`} note={m >= 0 ? "No data created during migration is still sensitive on arrival." : "The inequality holds. Some data is exposed."} />
        <Row k="Share of data created during migration that is exposed" v={`${f(100 * ex, 0)}%`} note="Data created at a uniform rate from now until migration ends" />
        <Row k="Latest start" v={ls >= 0 ? `${ls} years from now` : `${-ls} years ago`} note="The last moment to begin and keep a margin of zero" />
      </tbody></table>
      <p className="text-xs text-ink-soft">The model is the standard inequality attributed to Michele Mosca, cited from memory, with one addition of my own: the exposed share, which assumes data is created at an even rate. The three inputs are yours. The lab does not know when a quantum computer will exist.</p>
    </div>
  );
}

function Arrival() {
  const [lo, setLo] = useState(8), [mode, setMode] = useState(15), [hi, setHi] = useState(35), [x, setX] = useState(10), [y, setY] = useState(6);
  const mo = Math.min(Math.max(mode, lo), hi), t: Tri = { lo, mode: mo, hi };
  const W = 560, H = 150, L = 36, R = 10, T = 10, B = 26;
  const px = (v: number) => L + ((v - 0) / 50) * (W - L - R), py = (p: number) => T + (1 - p) * (H - T - B);
  const pts: string[] = []; for (let v = 0; v <= 50; v += 0.5) pts.push(`${px(v)},${py(triCdf(t, v))}`);
  const late0 = probLate(t, x, y, 0);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Nobody knows z. Instead of one value, give a lowest, most likely and highest value, which the lab turns into a triangular distribution of arrival times. The curve is the chance that the machine has arrived by each year. The chance that you are late is the height of the curve at x + y, and each year of delay in starting moves that point to the right. The triangular shape is a convenience, not a forecast.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Earliest arrival = ${lo} years`, lo, 3, 30, 1, (v) => { setLo(v); if (mode < v) setMode(v); if (hi < v + 1) setHi(v + 1); })}
        {slider(`Most likely = ${mo} years`, mo, lo, hi, 1, setMode)}
        {slider(`Latest = ${hi} years`, hi, lo + 1, 50, 1, setHi)}
        {slider(`Shelf life x = ${x}`, x, 0, 50, 1, setX)}
        {slider(`Migration y = ${y}`, y, 0, 20, 1, setY)}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label="Probability that a quantum computer has arrived by each year">
        {[0, 0.5, 1].map((p) => <g key={p}><line x1={L} x2={W - R} y1={py(p)} y2={py(p)} className="stroke-current text-line" /><text x={L - 4} y={py(p) + 4} textAnchor="end" fontSize="10" className="fill-current text-ink-soft">{p}</text></g>)}
        <polyline fill="none" strokeWidth="2" className="stroke-current text-quantum" points={pts.join(" ")} />
        <line x1={px(Math.min(50, x + y))} x2={px(Math.min(50, x + y))} y1={T} y2={H - B} strokeDasharray="4 3" className="stroke-current text-ink" />
        <text x={W / 2} y={H - 6} textAnchor="middle" fontSize="10" className="fill-current text-ink-soft">years from now (dashed line at x + y)</text>
      </svg>
      <table className="text-sm"><tbody>
        <Row k="Chance you are late if you start now" v={`${f(100 * late0, 1)}%`} note="Probability that z is below x + y" />
        <Row k="Arrival: 10th, 50th, 90th percentile" v={`${f(triQuantile(t, 0.1))}, ${f(triQuantile(t, 0.5))}, ${f(triQuantile(t, 0.9))} years`} />
      </tbody></table>
      <table className="text-sm"><thead><tr><th className="text-left font-normal text-ink-soft pr-6">Start delayed by</th><th className="text-left font-normal text-ink-soft">Chance of being late</th></tr></thead>
        <tbody>{[0, 2, 4, 6, 8, 10].map((d) => <tr key={d}><td className="pr-6 font-mono">{d} years</td><td className="font-mono">{f(100 * probLate(t, x, y, d), 1)}%</td></tr>)}</tbody></table>
    </div>
  );
}

function Inventory() {
  const [z, setZ] = useState(15), [sp, setSp] = useState(1);
  const rows = assessAssets(z, sp);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Ten kinds of asset with shelf lives and migration times that I made up to illustrate the idea. They are not data about any organisation. For confidentiality assets x is how long the information stays sensitive. For authenticity assets x is how long signatures or trust anchors made now are still relied on. The ranking depends only on the assumptions, so change them and see what moves.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Arrival z = ${z} years`, z, 5, 40, 1, setZ)}
        {slider(`Migration speed factor = ${sp}x the listed time`, sp, 0.5, 2, 0.25, setSp)}
      </div>
      <div className="overflow-x-auto rounded-xl border border-line"><table className="w-full text-xs"><thead><tr><th className="text-left font-normal text-ink-soft px-2 py-1">Asset class</th><th className="text-left font-normal text-ink-soft px-2">Kind</th><th className="text-left font-normal text-ink-soft px-2">x</th><th className="text-left font-normal text-ink-soft px-2">y</th><th className="text-left font-normal text-ink-soft px-2">Margin</th><th className="text-left font-normal text-ink-soft px-2">Exposed share</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.name} className="border-t border-line"><td className="px-2 py-1">{r.name}</td><td className="px-2">{r.kind}</td><td className="px-2">{r.life}</td><td className="px-2">{fmtYears(r.y)}</td><td className="px-2 font-mono">{fmtYears(r.margin)}</td><td className="px-2 font-mono">{f(100 * r.exposed, 0)}%</td></tr>)}</tbody></table></div>
      <p className="text-xs text-ink-soft">Sorted by margin, the most urgent first. A negative margin means the inequality holds. For authenticity assets there is no past data to harvest, so the exposed share reads as the share of the migration window in which forgery would already be possible.</p>
    </div>
  );
}

function Plan() {
  const [ph, setPh] = useState<Phases>(DEFAULT_PHASES), [ov, setOv] = useState(1.5), [x, setX] = useState(10), [z, setZ] = useState(15);
  const set = (k: keyof Phases) => (v: number) => setPh({ ...ph, [k]: v });
  const y = planYears(ph, ov), base = planYears(ph, 1);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Migration is a project with phases: find out what uses public-key cryptography, test replacements, roll them out, and retire the old ones. The planned duration is the sum of the phases. Large projects usually run over their plans, so the lab multiplies by an overrun factor you choose. The result is y for the first tab and the latest date at which you can start.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Inventory = ${ph.inventory} years`, ph.inventory, 0.25, 4, 0.25, set("inventory"))}
        {slider(`Pilot and test = ${ph.pilot} years`, ph.pilot, 0.25, 4, 0.25, set("pilot"))}
        {slider(`Roll-out = ${ph.rollout} years`, ph.rollout, 0.5, 10, 0.5, set("rollout"))}
        {slider(`Retire old = ${ph.retire} years`, ph.retire, 0.25, 6, 0.25, set("retire"))}
        {slider(`Overrun factor = ${ov}x`, ov, 1, 3, 0.25, setOv)}
        {slider(`Shelf life x = ${x}`, x, 0, 50, 1, setX)}
        {slider(`Arrival z = ${z}`, z, 5, 40, 1, setZ)}
      </div>
      <table className="text-sm"><tbody>
        <Row k="Planned duration" v={`${fmtYears(base)} years`} />
        <Row k="Duration with overrun, y" v={`${fmtYears(y)} years`} />
        <Row k="Margin z − (x + y)" v={`${fmtYears(moscaMargin(x, y, z))} years`} />
        <Row k="Latest start" v={latestStart(x, y, z) >= 0 ? `${fmtYears(latestStart(x, y, z))} years from now` : `${fmtYears(-latestStart(x, y, z))} years ago`} />
        <Row k="Latest start with no overrun" v={latestStart(x, base, z) >= 0 ? `${fmtYears(latestStart(x, base, z))} years from now` : `${fmtYears(-latestStart(x, base, z))} years ago`} />
      </tbody></table>
      <p className="text-xs text-ink-soft">The phases and the overrun factor are assumptions. The lab has no data on how long real migrations take.</p>
    </div>
  );
}

export default function MigrationLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "mosca");
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>
      {tab === "mosca" && <Mosca />}
      {tab === "arrival" && <Arrival />}
      {tab === "inventory" && <Inventory />}
      {tab === "plan" && <Plan />}
    </div>
  );
}
