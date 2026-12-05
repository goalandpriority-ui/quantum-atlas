"use client";

import { useMemo, useState } from "react";
import {
  h2, hmin, genSource, SOURCE_LABEL, vonNeumann, vnYield, leftoverLength, toeplitz, runAllTests, passRate, certifiedMinEntropy, wernerS, type SourceKind,
} from "../lib/quantum/qrng";

type Tab = "source" | "extract" | "tests" | "bell";
const TABS: { id: Tab; label: string }[] = [
  { id: "source", label: "Source and entropy" },
  { id: "extract", label: "Extraction" },
  { id: "tests", label: "Statistical tests" },
  { id: "bell", label: "Certified randomness" },
];

const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const str = (b: ArrayLike<number>, k: number) => Array.from({ length: Math.min(k, b.length) }, (_, i) => b[i]).join("");
const frac = (b: ArrayLike<number>) => { let s = 0; for (let i = 0; i < b.length; i++) s += b[i]; return b.length ? s / b.length : 0; };
const pf = (p: number) => (p < 0.0001 ? "< 0.0001" : p.toFixed(4));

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



// ------------------------------------------------------------------ source

function Source() {
  const [p, setP] = useState(0.7);
  const [seed, setSeed] = useState(1);
  const bits = useMemo(() => genSource("biased", 2000, p, seed), [p, seed]);
  const ps = Array.from({ length: 50 }, (_, i) => 0.5 + i * 0.01);
  const series: Series[] = [
    { name: "Shannon entropy h(p)", xs: ps, ys: ps.map(h2), cls: "text-ink-soft", dash: "5 4" },
    { name: "Min-entropy", xs: ps, ys: ps.map(hmin), cls: "text-quantum" },
    { name: "Von Neumann yield per input bit", xs: ps, ys: ps.map(vnYield), cls: "text-ink", dash: "2 3" },
  ];
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">A photon meets a beam splitter and is detected in one of two outputs. If the splitter is not exactly balanced, one output has chance p and the other 1 − p. The quantum part is that each single outcome is not determined beforehand. The engineering part is that p is never exactly 1/2, so the raw bits are biased. Entropy measures how much randomness is left.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Chance of a 1, p = {p.toFixed(2)}<input type="range" min={0.5} max={0.99} step={0.01} value={p} onChange={(e) => setP(Number(e.target.value))} /></label>
        <button className={btn} onClick={() => setSeed(seed + 1)}>New sample</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs">
          <p>Shannon entropy per bit: <span className="font-mono text-ink">{h2(p).toFixed(4)}</span></p>
          <p>Min-entropy per bit: <span className="font-mono text-ink">{hmin(p).toFixed(4)}</span> (an attacker guesses each bit with chance {Math.max(p, 1 - p).toFixed(2)})</p>
          <p>128 raw bits are worth about <span className="font-mono text-ink">{(128 * hmin(p)).toFixed(1)}</span> bits of guessing resistance (this page&apos;s arithmetic).</p>
          <p className="mt-2">Sample of 2,000 bits: fraction of ones <span className="font-mono text-ink">{frac(bits).toFixed(4)}</span></p>
          <p className="font-mono break-all text-ink-soft mt-1">{str(bits, 96)}</p>
          <p className="text-ink-soft mt-2">Security needs min-entropy, not Shannon entropy, because an attacker uses the likeliest value. The gap between the two lines is largest for moderate bias.</p>
        </div>
        <LineChart series={series} label="Entropy against bias" xTitle="chance of a 1, p" yTitle="bits" yTicks={[0, 0.25, 0.5, 0.75, 1]} />
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ extraction

function Extract() {
  const [kind, setKind] = useState<"biased" | "sticky">("biased");
  const [param, setParam] = useState(0.7);
  const [n, setN] = useState(2000);
  const [eps, setEps] = useState(64);
  const [seed, setSeed] = useState(3);
  const r = useMemo(() => {
    const raw = genSource(kind, n, param, seed);
    const vn = vonNeumann(raw);
    const hm = kind === "biased" ? hmin(param) : NaN;
    const m = kind === "biased" ? leftoverLength(n, hm, eps) : 0;
    const th = m > 0 ? toeplitz(raw, m, seed + 1000) : new Uint8Array(0);
    return { raw, vn, m, th, hm };
  }, [kind, param, n, eps, seed]);
  const rawT = runAllTests(r.raw), vnT = r.vn.length >= 100 ? runAllTests(r.vn) : null, thT = r.th.length >= 100 ? runAllTests(r.th) : null;
  const cell = (t: ReturnType<typeof runAllTests> | null) => (t ? t.map((x) => <td key={x.name} className="px-2">{pf(x.p)}{x.pass ? "" : " fail"}</td>) : [<td key="a" className="px-2" colSpan={3}>too short or not applicable</td>]);
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Two ways to turn biased bits into fair ones. Von Neumann pairs: 01 gives 0, 10 gives 1, and 00 and 11 are discarded. It needs independent bits and needs no knowledge of p. Seeded hashing multiplies the raw bits by a random Toeplitz matrix and keeps about n times the min-entropy minus a safety margin. It needs a bound on the min-entropy and a random seed. Try the sticky source to see where the first fails.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Source<select className={sel} value={kind} onChange={(e) => { const k = e.target.value as "biased" | "sticky"; setKind(k); setParam(k === "biased" ? 0.7 : 0.7); }}><option value="biased">{SOURCE_LABEL.biased}</option><option value="sticky">{SOURCE_LABEL.sticky}</option></select></label>
        <label className="flex flex-col gap-1">{kind === "biased" ? "Chance of a 1, p" : "Repeat chance r"} = {param.toFixed(2)}<input type="range" min={kind === "biased" ? 0.5 : 0.5} max={0.95} step={0.01} value={param} onChange={(e) => setParam(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Raw bits n<select className={sel} value={n} onChange={(e) => setN(Number(e.target.value))}>{[1000, 2000, 4000].map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
        <label className="flex flex-col gap-1">Hash safety margin 2^−{eps}<select className={sel} value={eps} onChange={(e) => setEps(Number(e.target.value))}>{[32, 64, 128].map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
        <button className={btn} onClick={() => setSeed(seed + 1)}>New sample</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs">
          <p className="text-ink mb-1">Von Neumann</p>
          <p>Output {r.vn.length} bits from {n} ({(r.vn.length / n).toFixed(4)} per input bit{kind === "biased" ? `, exact p(1 − p) = ${vnYield(param).toFixed(4)}` : ""}). Fraction of ones {frac(r.vn).toFixed(4)}.</p>
          <p className="text-ink mt-3 mb-1">Seeded Toeplitz hashing</p>
          {kind === "biased" ? <p>Min-entropy {r.hm.toFixed(4)} per bit gives output length {r.m} = floor({n} × {r.hm.toFixed(4)} − {2 * eps}). Fraction of ones {r.m ? frac(r.th).toFixed(4) : "no output"}.</p> : <p>The length formula needs a min-entropy bound for the raw source, which this lab computes only for the biased source. Not applied.</p>}
        </div>
        <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
          <p className="text-ink mb-1">p-values of three tests (small means failed, below 0.01)</p>
          <table className="w-full font-mono"><thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">Bits</th><th className="font-normal px-2">Monobit</th><th className="font-normal px-2">Runs</th><th className="font-normal px-2">Block</th></tr></thead>
            <tbody>
              <tr className="border-t border-line"><td className="font-sans">Raw</td>{cell(rawT)}</tr>
              <tr className="border-t border-line"><td className="font-sans">Von Neumann</td>{cell(vnT)}</tr>
              <tr className="border-t border-line"><td className="font-sans">Hashed</td>{cell(thT)}</tr>
            </tbody></table>
          <p className="text-ink-soft mt-2 font-sans">With the sticky source the von Neumann output has a fair fraction of ones but fails the runs test once r is above about 0.6, because the pairs it uses are not independent.</p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ tests

function Tests() {
  const [kind, setKind] = useState<SourceKind>("ideal");
  const [param, setParam] = useState(0.52);
  const [n, setN] = useState(10000);
  const [seed, setSeed] = useState(5);
  const [pr, setPr] = useState<ReturnType<typeof passRate> | null>(null);
  const par = kind === "sticky" && param < 0.5 ? 0.5 : param;
  const res = useMemo(() => runAllTests(genSource(kind, n, par, seed)), [kind, n, par, seed]);
  const hasParam = kind === "biased" || kind === "sticky";
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Three tests in the style of NIST SP 800-22: the share of ones, the number of runs, and the share of ones within blocks. Each gives a p-value, and a value below 0.01 counts as a fail. A perfect source fails each test about 1% of the time by chance, so one fail is a hint. A pass says the bits look random for that test, and says nothing about where they came from.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Source<select className={sel} value={kind} onChange={(e) => { const k = e.target.value as SourceKind; setKind(k); setParam(k === "sticky" ? 0.55 : 0.52); setPr(null); }}>{(Object.keys(SOURCE_LABEL) as SourceKind[]).map((k) => <option key={k} value={k}>{SOURCE_LABEL[k]}</option>)}</select></label>
        {hasParam && <label className="flex flex-col gap-1">{kind === "biased" ? "Chance of a 1, p" : "Repeat chance r"} = {par.toFixed(3)}<input type="range" min={0.5} max={kind === "biased" ? 0.6 : 0.7} step={0.005} value={par} onChange={(e) => { setParam(Number(e.target.value)); setPr(null); }} /></label>}
        <label className="flex flex-col gap-1">Bits n<select className={sel} value={n} onChange={(e) => { setN(Number(e.target.value)); setPr(null); }}>{[1000, 10000, 100000].map((x) => <option key={x} value={x}>{x.toLocaleString("en-US")}</option>)}</select></label>
        <button className={btn} onClick={() => setSeed(seed + 1)}>New sample</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
          <table className="w-full font-mono"><thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">Test</th><th className="font-normal">p-value</th><th className="font-normal font-sans">Result</th></tr></thead>
            <tbody>{res.map((t) => <tr key={t.name} className="border-t border-line"><td className="font-sans">{t.name}</td><td>{pf(t.p)}</td><td className="font-sans">{t.pass ? "pass" : "fail"}</td></tr>)}</tbody></table>
          {res.some((t) => t.note) && <p className="text-ink-soft mt-2">{res.find((t) => t.note)?.note}</p>}
          <p className="text-ink-soft mt-2">The seeded software generator passes because it is a good pseudo-random generator. It is not quantum, and no statistical test can tell the difference.</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs">
          <button className={btn} onClick={() => setPr(passRate(kind, n, par, 300, seed * 1000 + 7))}>Repeat on 300 samples</button>
          {pr && <table className="w-full font-mono mt-3"><thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">Test</th><th className="font-normal">Pass rate</th></tr></thead><tbody>{pr.names.map((nm, i) => <tr key={nm} className="border-t border-line"><td className="font-sans">{nm}</td><td>{(pr.rates[i] * 100).toFixed(1)}%</td></tr>)}</tbody></table>}
          <p className="text-ink-soft mt-2">For a fair source each rate should be near 99%. The sticky source fails runs but passes the share of ones, and the low bit of the linear congruential generator passes both frequency tests perfectly and fails runs every time, since it alternates 0 1 0 1.</p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ bell

function Bell() {
  const [S, setS] = useState(2.6);
  const [want, setWant] = useState(1000);
  const h = certifiedMinEntropy(S);
  const ss = Array.from({ length: 41 }, (_, i) => 2 + (i * (2 * Math.SQRT2 - 2)) / 40);
  const series: Series[] = [{ name: "Certified min-entropy per run", xs: ss, ys: ss.map(certifiedMinEntropy), cls: "text-quantum" }];
  const rows = [0.75, 0.8, 0.85, 0.9, 0.95, 1];
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">A Bell test can certify that outputs are unpredictable without trusting the devices. The measured CHSH value S bounds the min-entropy of an output, using the formula 1 − log2(1 + √(2 − S²/4)), as I recall it from the literature. At S = 2 nothing is certified, and at 2√2 a full bit per run. The bound is for the ideal case and is not a full security analysis, which also needs a short random seed to choose the settings.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Measured CHSH value S = {S.toFixed(3)} (source visibility {(S / (2 * Math.SQRT2)).toFixed(3)})<input type="range" min={2} max={2 * Math.SQRT2} step={0.002} value={S} onChange={(e) => setS(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Bits wanted<select className={sel} value={want} onChange={(e) => setWant(Number(e.target.value))}>{[100, 1000, 100000].map((x) => <option key={x} value={x}>{x.toLocaleString("en-US")}</option>)}</select></label>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <div className="rounded-xl border border-line p-3 text-xs mb-3">
            <p>Certified min-entropy per run: <span className="font-mono text-ink">{h.toFixed(4)}</span> bits</p>
            <p>Runs needed for {want.toLocaleString("en-US")} bits: <span className="font-mono text-ink">{h > 0 ? Math.ceil(want / h).toLocaleString("en-US") : "none, S is not above 2"}</span></p>
            <p className="text-ink-soft mt-1">Runs here means Bell-test rounds, and the count ignores the seed, finite-size corrections and extraction losses.</p>
          </div>
          <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
            <table className="w-full font-mono"><thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">Visibility v</th><th className="font-normal">S = 2√2 v</th><th className="font-normal">Bits per run</th></tr></thead>
              <tbody>{rows.map((v) => <tr key={v} className="border-t border-line"><td>{v}</td><td>{wernerS(v).toFixed(3)}</td><td>{certifiedMinEntropy(wernerS(v)).toFixed(4)}</td></tr>)}</tbody></table>
          </div>
        </div>
        <LineChart series={series} label="Certified min-entropy against CHSH value" xTitle="CHSH value S" yTitle="bits per run" yTicks={[0, 0.25, 0.5, 0.75, 1]} />
      </div>
    </div>
  );
}

export default function QrngLab({ initial = "source" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "source" && <Source />}
      {tab === "extract" && <Extract />}
      {tab === "tests" && <Tests />}
      {tab === "bell" && <Bell />}
    </div>
  );
}
