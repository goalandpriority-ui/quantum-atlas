"use client";

import { useMemo, useState } from "react";
import {
  werner, pairTable, chshS, qber, eveState, EVE_LABEL, rateBB84, rateDI, wernerThreshold, sigmaS, roundsToCertify, runProtocol, repeatRuns,
  type EveMode,
} from "../lib/quantum/e91";

type Tab = "pairs" | "eve" | "run" | "rates";
const TABS: { id: Tab; label: string }[] = [
  { id: "pairs", label: "Pairs and CHSH test" },
  { id: "eve", label: "Eavesdropper" },
  { id: "run", label: "Protocol run" },
  { id: "rates", label: "Key rate and statistics" },
];

const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const roleLabel: Record<string, string> = { key: "Key", chsh: "CHSH test", discard: "Discarded" };
const MODES: EveMode[] = ["z", "x", "diag", "random"];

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


function Verdict({ S }: { S: number }) {
  const t = S > 2 ? "Violates the classical bound 2: the correlations cannot come from pre-agreed local answers." : "At or below the classical bound 2: this data does not show entanglement.";
  return <p className="text-xs mt-2">{t}</p>;
}

// ------------------------------------------------------------------ pairs

function Pairs() {
  const [v, setV] = useState(1);
  const rho = useMemo(() => werner(v), [v]);
  const t = useMemo(() => pairTable(rho), [rho]);
  const S = chshS(rho), Q = qber(rho);
  const vs = Array.from({ length: 51 }, (_, i) => 0.5 + i * 0.01);
  const series: Series[] = [
    { name: "CHSH value S", xs: vs, ys: vs.map((x) => chshS(werner(x))), cls: "text-quantum" },
    { name: "Classical bound 2", xs: vs, ys: vs.map(() => 2), cls: "text-ink-soft", dash: "5 4" },
    { name: "Quantum bound 2.828", xs: vs, ys: vs.map(() => 2 * Math.SQRT2), cls: "text-ink-soft", dash: "2 3" },
  ];
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">A source sends one half of an entangled pair to Alice and the other half to Bob. Each picks one of three measurement angles at random. Rounds where both used the same angle give equal bits and become the key. Four other angle combinations are used to compute the CHSH value S. The source here is a Werner state: a fraction v of a perfect pair and white noise otherwise.</p>
      <label className="flex flex-col gap-1 text-xs mb-4 max-w-sm">Source visibility v = {v.toFixed(2)}<input type="range" min={0.5} max={1} step={0.01} value={v} onChange={(e) => setV(Number(e.target.value))} /></label>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">Alice</th><th className="font-normal">Bob</th><th className="font-normal">E</th><th className="font-normal">P(equal)</th><th className="font-normal font-sans">Use</th></tr></thead>
            <tbody>{t.map((p) => <tr key={`${p.i}${p.j}`} className="border-t border-line"><td>{p.aDeg}°</td><td>{p.bDeg}°</td><td>{p.E.toFixed(3)}</td><td>{p.pMatch.toFixed(3)}</td><td className="font-sans">{roleLabel[p.role]}</td></tr>)}</tbody>
          </table>
          <p className="mt-2 text-ink-soft">E is the correlation, +1 when the two bits always agree. Exact for the state, not sampled.</p>
        </div>
        <div>
          <div className="rounded-xl border border-line p-3 text-xs mb-3">
            <p>CHSH value S = <span className="font-mono text-ink">{S.toFixed(4)}</span> (maximum 2.8284 = 2√2)</p>
            <p>Error rate on the key pairs Q = <span className="font-mono text-ink">{(Q * 100).toFixed(2)}%</span></p>
            <p className="text-ink-soft mt-1">S = E(0°,45°) − E(0°,135°) + E(90°,45°) + E(90°,135°). For this source S = 2√2 v and Q = (1 − v)/2, so S exceeds 2 once v is above 0.7071.</p>
            <Verdict S={S} />
          </div>
          <LineChart series={series} label="CHSH value against source visibility" xTitle="visibility v" yTitle="S" yTicks={[1, 1.5, 2, 2.5, 3]} />
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ eve

function Eve() {
  const [v, setV] = useState(1);
  const [f, setF] = useState(0.5);
  const [mode, setMode] = useState<EveMode>("z");
  const base = useMemo(() => werner(v), [v]);
  const rho = useMemo(() => eveState(base, f, mode), [base, f, mode]);
  const S = chshS(rho), Q = qber(rho);
  const fs = Array.from({ length: 21 }, (_, i) => i / 20);
  const sS: Series[] = [
    { name: "S under attack", xs: fs, ys: fs.map((x) => chshS(eveState(base, x, mode))), cls: "text-quantum" },
    { name: "Classical bound 2", xs: fs, ys: fs.map(() => 2), cls: "text-ink-soft", dash: "5 4" },
  ];
  const sQ: Series[] = [{ name: "Error rate Q", xs: fs, ys: fs.map((x) => qber(eveState(base, x, mode))), cls: "text-quantum" }];
  const s0 = chshS(base), s1 = chshS(eveState(base, 1, mode));
  const cross = s0 > 2 && s1 < 2 ? (s0 - 2) / (s0 - s1) : null;
  const sameNoise = S / (2 * Math.SQRT2);
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Eve intercepts the qubit on its way to Bob, measures it and sends on the collapsed qubit. After this the pair is no longer entangled, so S cannot exceed 2. Choose how often she does it and in which basis. This is one attack, an intercept and resend, and it is not a proof of security against every attack.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Fraction intercepted f = {f.toFixed(2)}<input type="range" min={0} max={1} step={0.05} value={f} onChange={(e) => setF(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Source visibility v = {v.toFixed(2)}<input type="range" min={0.8} max={1} step={0.01} value={v} onChange={(e) => setV(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Eve&apos;s basis<select className={sel} value={mode} onChange={(e) => setMode(e.target.value as EveMode)}>{MODES.map((m) => <option key={m} value={m}>{EVE_LABEL[m]}</option>)}</select></label>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <div className="rounded-xl border border-line p-3 text-xs mb-3">
            <p>S = <span className="font-mono text-ink">{S.toFixed(4)}</span>, error rate Q = <span className="font-mono text-ink">{(Q * 100).toFixed(2)}%</span></p>
            {cross !== null ? <p className="text-ink-soft mt-1">S falls below 2 when she intercepts more than {(cross * 100).toFixed(1)}% of the pairs in this basis.</p> : <p className="text-ink-soft mt-1">With these settings S does not cross 2 as f goes from 0 to 1.</p>}
            <p className="text-ink-soft mt-1">The same S would come from pure noise with v = {sameNoise.toFixed(3)}, which gives Q = {(((1 - sameNoise) / 2) * 100).toFixed(2)}%. Here Q is {(Q * 100).toFixed(2)}%. Where the two differ, the key-pair error rate helps tell attack from noise. Where they agree, the test alone cannot.</p>
            <Verdict S={S} />
          </div>
          <LineChart series={sQ} label="Error rate against interception fraction" xTitle="fraction intercepted f" yTitle="Q" />
        </div>
        <LineChart series={sS} label="CHSH value against interception fraction" xTitle="fraction intercepted f" yTitle="S" yTicks={[1, 1.5, 2, 2.5, 3]} />
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ run

function Run() {
  const [v, setV] = useState(0.95);
  const [f, setF] = useState(0);
  const [mode, setMode] = useState<EveMode>("z");
  const [N, setN] = useState(5000);
  const [seed, setSeed] = useState(7);
  const [reps, setReps] = useState<ReturnType<typeof repeatRuns> | null>(null);
  const rho = useMemo(() => eveState(werner(v), f, mode), [v, f, mode]);
  const run = useMemo(() => runProtocol(rho, N, seed), [rho, N, seed]);
  const exactS = chshS(rho), exactQ = qber(rho), sp = sigmaS(rho, N);
  const bb = rateBB84(run.qberHat), di = rateDI(run.Shat, run.qberHat);
  const abort = run.Shat - 3 * run.sigmaHat <= 2;
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Simulate N rounds. Each round Alice and Bob pick one of three angles at random and get outcomes sampled from the exact probabilities. Rounds are sorted into key, test and discarded. S is estimated from the test rounds with its standard error. The seed makes a run repeatable.</p>
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Visibility v = {v.toFixed(2)}<input type="range" min={0.7} max={1} step={0.01} value={v} onChange={(e) => setV(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Interception f = {f.toFixed(2)}<input type="range" min={0} max={1} step={0.05} value={f} onChange={(e) => setF(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">Eve&apos;s basis<select className={sel} value={mode} onChange={(e) => setMode(e.target.value as EveMode)}>{MODES.map((m) => <option key={m} value={m}>{EVE_LABEL[m]}</option>)}</select></label>
        <label className="flex flex-col gap-1">Rounds N<select className={sel} value={N} onChange={(e) => setN(Number(e.target.value))}>{[500, 1000, 2000, 5000, 20000, 100000].map((n) => <option key={n} value={n}>{n.toLocaleString("en-US")}</option>)}</select></label>
        <label className="flex flex-col gap-1">Seed<input className={sel + " w-20"} type="number" value={seed} onChange={(e) => setSeed(Number(e.target.value) || 0)} /></label>
        <button className={btn} onClick={() => setSeed(seed + 1)}>New run</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs">
          <p className="text-ink mb-1">Sorting of the {N.toLocaleString("en-US")} rounds</p>
          <p>Key rounds: <span className="font-mono text-ink">{run.keyBits}</span> ({((run.keyBits / N) * 100).toFixed(1)}%, expected 22.2%)</p>
          <p>CHSH test rounds: <span className="font-mono text-ink">{run.chshRounds}</span> ({((run.chshRounds / N) * 100).toFixed(1)}%, expected 44.4%)</p>
          <p>Discarded: <span className="font-mono text-ink">{run.discarded}</span> ({((run.discarded / N) * 100).toFixed(1)}%, expected 33.3%)</p>
          <p className="mt-2">Key errors: <span className="font-mono text-ink">{run.keyErrors}</span> of {run.keyBits}, Q̂ = <span className="font-mono text-ink">{(run.qberHat * 100).toFixed(2)}%</span> (exact {(exactQ * 100).toFixed(2)}%)</p>
          <p>Ŝ = <span className="font-mono text-ink">{run.Shat.toFixed(3)} ± {run.sigmaHat.toFixed(3)}</span> (exact {exactS.toFixed(3)}, predicted standard error {sp.toFixed(3)})</p>
          <p className="mt-2">Test of Ŝ − 3σ above 2: <span className="text-ink">{abort ? "not passed, the run would be aborted" : "passed"}</span></p>
          <p className="font-mono mt-2 break-all text-ink-soft">Alice {run.keyAlice.slice(0, 32)}<br />Bob&nbsp;&nbsp;&nbsp; {run.keyBob.slice(0, 32)}</p>
          <p className="text-ink-soft mt-1">First 32 sifted bits. Differences are the key errors that error correction must remove.</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs">
          <p className="text-ink mb-1">Asymptotic key fraction per sifted bit</p>
          <p>BB84-style 1 − 2h(Q̂): <span className="font-mono text-ink">{bb.toFixed(3)}</span></p>
          <p>Device-independent bound from Q̂ and Ŝ: <span className="font-mono text-ink">{di.toFixed(3)}</span></p>
          <p className="text-ink-soft mt-2">Both are infinite-key formulas as I recall them, not a security proof for this setup. A real run with N rounds also needs finite-size corrections, which this lab does not compute.</p>
          <div className="mt-3 flex flex-wrap gap-2 items-center">
            <button className={btn} onClick={() => setReps(repeatRuns(rho, N, 500, seed * 1000 + 1))}>Repeat 500 runs</button>
            {reps && <span className="text-ink-soft">mean Ŝ {reps.meanS.toFixed(3)}, spread {reps.sdS.toFixed(3)}; mean Q̂ {(reps.meanQ * 100).toFixed(2)}%, spread {(reps.sdQ * 100).toFixed(2)}%; Ŝ ≤ 2 in {(reps.failRate * 100).toFixed(1)}% of runs</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ rates

function Rates() {
  const [z, setZ] = useState(3);
  const vs = Array.from({ length: 41 }, (_, i) => 0.8 + i * 0.005);
  const series: Series[] = [
    { name: "BB84-style 1 − 2h(Q)", xs: vs, ys: vs.map((x) => { const r = werner(x); return rateBB84(qber(r)); }), cls: "text-quantum" },
    { name: "Device-independent bound", xs: vs, ys: vs.map((x) => { const r = werner(x); return rateDI(chshS(r), qber(r)); }), cls: "text-ink", dash: "5 4" },
  ];
  const thBB = useMemo(() => wernerThreshold((S, Q) => rateBB84(Q)), []);
  const thDI = useMemo(() => wernerThreshold((S, Q) => rateDI(S, Q)), []);
  const rows = [1, 0.98, 0.95, 0.92, 0.9, 0.88];
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Two questions: how much secret key can a given noise level support, and how many rounds does it take to show a violation with confidence? The first uses infinite-key formulas as I recall them from the literature. The second is exact binomial statistics.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <LineChart series={series} label="Key fraction against source visibility" xTitle="visibility v" yTitle="key fraction per sifted bit" yTicks={[0, 0.25, 0.5, 0.75, 1]} />
          <p className="text-xs text-ink-soft mt-2">The BB84-style rate reaches zero at v = {thBB.toFixed(3)} (Q = {(((1 - thBB) / 2) * 100).toFixed(1)}%). The device-independent bound reaches zero at v = {thDI.toFixed(3)} (Q = {(((1 - thDI) / 2) * 100).toFixed(2)}%). The second asks for much cleaner pairs because it trusts neither device.</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
          <label className="flex items-center gap-2 mb-2">Confidence z =<select className={sel} value={z} onChange={(e) => setZ(Number(e.target.value))}>{[2, 3, 5].map((n) => <option key={n} value={n}>{n}σ</option>)}</select></label>
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">v</th><th className="font-normal">S</th><th className="font-normal">Q</th><th className="font-normal">Rounds to show S &gt; 2</th></tr></thead>
            <tbody>{rows.map((x) => { const r = werner(x), n = roundsToCertify(r, z); return <tr key={x} className="border-t border-line"><td>{x}</td><td>{chshS(r).toFixed(3)}</td><td>{(qber(r) * 100).toFixed(1)}%</td><td>{Number.isFinite(n) ? Math.ceil(n).toLocaleString("en-US") : "never"}</td></tr>; })}</tbody>
          </table>
          <p className="text-ink-soft mt-2 font-sans">Rounds N such that S − 2 equals z times the standard error, with N/9 rounds for each setting pair. The count is for the violation test alone. Key length needs more.</p>
        </div>
      </div>
    </div>
  );
}

export default function E91Lab({ initial = "pairs" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-full px-3 py-1 text-sm border ${tab === t.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{t.label}</button>
        ))}
      </div>
      {tab === "pairs" && <Pairs />}
      {tab === "eve" && <Eve />}
      {tab === "run" && <Run />}
      {tab === "rates" && <Rates />}
    </div>
  );
}
