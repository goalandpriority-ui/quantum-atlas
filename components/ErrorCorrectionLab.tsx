"use client";

import { useMemo, useState } from "react";
import {
  CODES, codeById, analyze, parse, show, syndrome, logicalError, pseudoThreshold, leadingCoeff, sampleError,
  repLogical, repSyndrome, repDecode, type P,
} from "../lib/quantum/ecc";
import { mulberry32 } from "../lib/quantum/sim";

type Tab = "rep" | "code" | "compare" | "scale";
const TABS: { id: Tab; label: string }[] = [
  { id: "rep", label: "Repetition code" },
  { id: "code", label: "Quantum codes" },
  { id: "compare", label: "Compare codes" },
  { id: "scale", label: "Bigger is better?" },
];
const sci = (x: number) => (x === 0 ? "0" : x < 0.001 ? x.toExponential(2) : (x * 100).toFixed(x < 0.01 ? 3 : 2) + "%");

type Series = { name: string; f: (p: number) => number; dash?: string; op?: number };
function LogChart({ series, marker }: { series: Series[]; marker: number }) {
  const W = 460, H = 260, L = 44, B = 34, T = 10, R = 10;
  const x0 = Math.log10(0.001), x1 = Math.log10(0.3), y0 = -9, y1 = 0;
  const X = (p: number) => L + ((Math.log10(p) - x0) / (x1 - x0)) * (W - L - R);
  const Y = (v: number) => H - B - ((Math.log10(Math.max(v, 1e-9)) - y0) / (y1 - y0)) * (H - B - T);
  const path = (f: (p: number) => number) => { let d = ""; for (let i = 0; i <= 80; i++) { const p = Math.pow(10, x0 + (i / 80) * (x1 - x0)); d += `${i ? "L" : "M"}${X(p).toFixed(1)},${Y(f(p)).toFixed(1)} `; } return d; };
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto text-quantum" role="img" aria-label="Logical error rate against physical error rate, both on log scales">
        {[-8, -6, -4, -2, 0].map((e) => <g key={e}><line x1={L} y1={Y(Math.pow(10, e))} x2={W - R} y2={Y(Math.pow(10, e))} stroke="currentColor" className="text-ink-soft" strokeOpacity={0.2} /><text x={L - 4} y={Y(Math.pow(10, e)) + 3} fontSize={9} textAnchor="end" className="fill-current text-ink-soft">1e{e}</text></g>)}
        {[0.001, 0.01, 0.1].map((p) => <g key={p}><line x1={X(p)} y1={T} x2={X(p)} y2={H - B} stroke="currentColor" className="text-ink-soft" strokeOpacity={0.2} /><text x={X(p)} y={H - B + 12} fontSize={9} textAnchor="middle" className="fill-current text-ink-soft">{p * 100}%</text></g>)}
        {series.map((s, i) => <path key={s.name} d={path(s.f)} fill="none" stroke="currentColor" strokeWidth={s.dash ? 1.5 : 2.5} strokeDasharray={s.dash} strokeOpacity={s.op ?? 1} className={i % 2 === 0 ? "text-quantum" : "text-ink"} />)}
        <line x1={X(marker)} y1={T} x2={X(marker)} y2={H - B} stroke="currentColor" className="text-ink" strokeDasharray="2 3" />
        <text x={(L + W) / 2} y={H - 4} fontSize={10} textAnchor="middle" className="fill-current text-ink-soft">physical error rate p (log scale)</text>
      </svg>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-ink-muted mt-1">
        {series.map((s, i) => <span key={s.name} className="flex items-center gap-1"><svg width="22" height="6"><line x1="0" y1="3" x2="22" y2="3" stroke="currentColor" strokeWidth={2} strokeDasharray={s.dash} className={i % 2 === 0 ? "text-quantum" : "text-ink"} /></svg>{s.name}</span>)}
      </div>
    </div>
  );
}

export default function ErrorCorrectionLab() {
  const [tab, setTab] = useState<Tab>("rep");
  const [d, setD] = useState(5);
  const [bits, setBits] = useState<number[]>([0, 0, 0, 0, 0]);
  const [p, setP] = useState(0.1);
  const [seed, setSeed] = useState(1);
  const [codeId, setCodeId] = useState("steane");
  const code = codeById(codeId);
  const an = useMemo(() => (tab === "code" || tab === "compare" ? analyze(code) : null), [tab, code]);
  const [err, setErr] = useState<P>({ x: 0, z: 0 });
  const [cp, setCp] = useState(0.02);

  const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
  const pickD = (v: number) => { setD(v); setBits(new Array(v).fill(0)); };
  const randRep = () => { const s = seed + 1; setSeed(s); const r = mulberry32(s * 7919); setBits(bits.map(() => (r() < p ? 1 : 0))); };
  const dec = repDecode(bits), syn = repSyndrome(bits), nflip = bits.reduce((a, b) => a + b, 0);
  const pickCode = (id: string) => { setCodeId(id); setErr({ x: 0, z: 0 }); };
  const cycle = (i: number) => {
    const b = 1 << i, cur = (err.x & b ? 1 : 0) + (err.z & b ? 2 : 0); // 0 I,1 X,3 Y,2 Z
    const next = cur === 0 ? 1 : cur === 1 ? 3 : cur === 3 ? 2 : 0;
    setErr({ x: next & 1 ? err.x | b : err.x & ~b, z: next & 2 ? err.z | b : err.z & ~b });
  };
  const randErr = (k: number) => {
    const s = seed + 1; setSeed(s); const r = mulberry32(s * 104729); let x = 0, z = 0; const used = new Set<number>();
    while (used.size < k) { const q = Math.floor(r() * code.n); if (used.has(q)) continue; used.add(q); const t = Math.floor(r() * 3); if (t !== 1) x |= 1 << q; if (t !== 0) z |= 1 << q; }
    setErr({ x, z });
  };
  const res = an ? an.decode(err) : null;
  const errStr = show(err, code.n);
  const dispatch = useMemo(() => (an ? { pt: pseudoThreshold(an), lead: leadingCoeff(an) } : null), [an]);

  const allAn = useMemo(() => (tab === "compare" ? CODES.map((c) => analyze(c)) : []), [tab]);

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>

      {tab === "rep" && (
        <div className="text-sm text-ink-muted">
          <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
            <label className="flex flex-col gap-1">Qubits in the code (distance)
              <select className="rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink" value={d} onChange={(e) => pickD(Number(e.target.value))}>{[3, 5, 7, 9].map((v) => <option key={v}>{v}</option>)}</select>
            </label>
            <label className="flex flex-col gap-1">Flip chance per qubit: {(p * 100).toFixed(0)}%<input type="range" min={0.01} max={0.5} step={0.01} value={p} onChange={(e) => setP(Number(e.target.value))} /></label>
            <button className={btn} onClick={randRep}>Random noise</button>
            <button className={btn} onClick={() => setBits(new Array(d).fill(0))}>Clear</button>
          </div>
          <p className="mb-2">Encoded 0 is {"0".repeat(d)}. Click a qubit to flip it by hand.</p>
          <div className="flex gap-2 mb-1">
            {bits.map((b, i) => <button key={i} onClick={() => setBits(bits.map((v, j) => (j === i ? 1 - v : v)))} className={`h-12 w-12 rounded-xl border font-mono text-lg ${b ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`} aria-label={`qubit ${i + 1} is ${b}`}>{b}</button>)}
          </div>
          <div className="flex gap-2 mb-3 text-[11px] font-mono text-ink-soft">
            {syn.map((s, i) => <span key={i} className="w-12 text-center" style={{ marginLeft: i === 0 ? 24 : 0 }}>{s ? "alarm" : "ok"}</span>)}
          </div>
          <p className="text-xs mb-3">Syndrome bits compare neighbouring qubits: {syn.join("") || "–"}. They show where the pattern changes without revealing the encoded value.</p>
          <div className={`rounded-xl border p-3 ${dec.vote === 0 ? "border-quantum bg-quantum-50" : "border-line"}`}>
            <p className="text-ink">{nflip} qubit{nflip === 1 ? "" : "s"} flipped. The decoder takes a majority vote and restores {dec.word.join("")}.</p>
            <p className="mt-1">{dec.vote === 0 ? "Logical bit survives: 0." : `Logical error: the majority is wrong, so the encoded bit is now ${dec.vote}.`} The code corrects up to {(d - 1) / 2} flip{d === 3 ? "" : "s"}.</p>
          </div>
          <p className="text-xs mt-3">Exact chance of a logical error at p = {(p * 100).toFixed(0)}% with {d} qubits: <span className="font-mono text-ink">{sci(repLogical(d, p))}</span>, against {(p * 100).toFixed(0)}% for one unprotected qubit.</p>
        </div>
      )}

      {tab === "code" && an && res && (
        <div className="text-sm text-ink-muted">
          <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
            <label className="flex flex-col gap-1">Code
              <select className="rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink" value={codeId} onChange={(e) => pickCode(e.target.value)}>{CODES.map((c) => <option key={c.id} value={c.id}>{c.name} [[{c.n},{c.k}]]</option>)}</select>
            </label>
            <button className={btn} onClick={() => randErr(1)}>Random 1-qubit error</button>
            <button className={btn} onClick={() => randErr(2)}>Random 2-qubit error</button>
            <button className={btn} onClick={() => setErr({ x: 0, z: 0 })}>Clear</button>
          </div>
          <p className="text-xs mb-2">{code.note}</p>
          <p className="mb-2">Click a qubit to cycle through I (none), X (bit flip), Y, Z (phase flip).</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {Array.from({ length: code.n }, (_, i) => { const c = errStr[i]; return <button key={i} onClick={() => cycle(i)} className={`h-12 w-12 rounded-xl border font-mono text-lg ${c !== "I" ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted"}`} aria-label={`qubit ${i + 1}: ${c}`}>{c}</button>; })}
          </div>
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-line p-3">
              <p className="text-ink font-semibold mb-2">Stabilizer checks (the syndrome)</p>
              <table className="w-full text-xs font-mono">
                <tbody>{code.gens.map((g, i) => { const bit = syndrome(code, err) >> i & 1; return <tr key={i} className="border-t border-line first:border-0"><td className="py-0.5">{g}</td><td className={bit ? "text-ink font-semibold" : "text-ink-soft"}>{bit ? "ALARM" : "ok"}</td></tr>; })}</tbody>
              </table>
            </div>
            <div className={`rounded-xl border p-3 ${res.ok ? "border-quantum bg-quantum-50" : "border-line"}`}>
              <p className="text-ink font-semibold mb-1">Decoder</p>
              <p className="font-mono text-xs">error {errStr}<br />syndrome {code.gens.map((_, i) => (res.syn >> i) & 1).join("")}<br />correction {show(res.corr, code.n)}<br />left over {show(res.residual, code.n)}</p>
              <p className="mt-2 text-ink">{res.ok ? "Fixed: what is left is a stabilizer, which does nothing to the encoded state." : "Logical error: what is left changes the encoded qubit and no check can see it."}</p>
            </div>
          </div>
          <p className="text-xs mt-3">The decoder is a lookup table that picks the lowest-weight error for each syndrome. {dispatch && `Failing two-qubit errors for this code: ${an.A[2]} of ${Math.round(code.n * (code.n - 1) / 2) * 9}.`}</p>
        </div>
      )}

      {tab === "compare" && (
        <div className="text-sm text-ink-muted">
          <label className="flex flex-col gap-1 text-xs max-w-xs mb-3">Physical error rate per qubit: {(cp * 100).toFixed(2)}%<input type="range" min={0.001} max={0.3} step={0.001} value={cp} onChange={(e) => setCp(Number(e.target.value))} /></label>
          <div className="grid lg:grid-cols-2 gap-6">
            <LogChart marker={cp} series={[
              { name: "no code", f: (q) => q, dash: "4 3", op: 0.8 },
              ...CODES.map((c, i) => ({ name: c.name, f: (q: number) => logicalError(allAn[i], q) })),
            ]} />
            <div className="overflow-x-auto">
              <table className="w-full text-xs min-w-[420px]">
                <thead className="text-ink-soft"><tr className="text-left"><th className="py-1 font-normal">Code</th><th className="font-normal">Logical error at p</th><th className="font-normal">Better than no code up to</th></tr></thead>
                <tbody>
                  <tr className="border-t border-line"><td className="py-1">No code</td><td className="font-mono">{sci(cp)}</td><td>–</td></tr>
                  {CODES.map((c, i) => <tr key={c.id} className="border-t border-line"><td className="py-1">{c.name}</td><td className="font-mono">{sci(logicalError(allAn[i], cp))}</td><td className="font-mono">{pseudoThreshold(allAn[i]) ? sci(pseudoThreshold(allAn[i])) : "never"}</td></tr>)}
                </tbody>
              </table>
              <p className="text-[11px] text-ink-soft mt-2">Noise: each qubit independently gets X, Y or Z with probability p/3. Perfect gates and perfect syndrome measurement are assumed, which real devices do not give.</p>
            </div>
          </div>
        </div>
      )}

      {tab === "scale" && (
        <div className="text-sm text-ink-muted">
          <label className="flex flex-col gap-1 text-xs max-w-xs mb-3">Bit-flip chance per qubit: {(cp * 100).toFixed(2)}%<input type="range" min={0.001} max={0.3} step={0.001} value={cp} onChange={(e) => setCp(Number(e.target.value))} /></label>
          <div className="grid lg:grid-cols-2 gap-6">
            <LogChart marker={cp} series={[{ name: "no code", f: (q) => q, dash: "4 3", op: 0.8 }, ...[3, 5, 7, 9].map((v) => ({ name: `${v} qubits`, f: (q: number) => repLogical(v, q) }))]} />
            <div>
              <table className="w-full text-xs">
                <thead className="text-ink-soft"><tr className="text-left"><th className="py-1 font-normal">Qubits</th><th className="font-normal">Logical error</th><th className="font-normal">Corrects</th></tr></thead>
                <tbody>{[3, 5, 7, 9].map((v) => <tr key={v} className="border-t border-line"><td className="py-1">{v}</td><td className="font-mono">{sci(repLogical(v, cp))}</td><td>{(v - 1) / 2} flips</td></tr>)}</tbody>
              </table>
              <p className="mt-3 text-xs">For independent bit flips, a bigger code beats a smaller one whenever p is below 50%, and the gain compounds: each extra pair of qubits adds another factor of about p to the leading term of the logical error. Real quantum codes face phase errors and faulty checks too, which is why they have a threshold far below 50%. This simple model has none worth the name.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
