"use client";

import { useMemo, useState } from "react";
import { run, finalKeyBits, expectedQber, keyFraction, evadeProb, h2, THRESHOLD } from "../lib/quantum/bb84";

type Tab = "protocol" | "eve" | "rate" | "big";
const TABS: { id: Tab; label: string }[] = [
  { id: "protocol", label: "Protocol" },
  { id: "eve", label: "Eavesdropper" },
  { id: "rate", label: "Key rate" },
  { id: "big", label: "Big run" },
];
const sym = (b: number) => (b === 0 ? "+" : "×");
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;

function Curve({ fn, xMax, yMax, marks, pts, xl, yl }: { fn: (x: number) => number; xMax: number; yMax: number; marks?: { x: number; label: string }[]; pts?: { x: number; y: number }[]; xl: string; yl: string }) {
  const W = 420, H = 220, L = 38, B = 32, T = 10, R = 10;
  const X = (x: number) => L + (x / xMax) * (W - L - R);
  const Y = (y: number) => H - B - (y / yMax) * (H - B - T);
  let d = "";
  for (let i = 0; i <= 120; i++) { const x = (i / 120) * xMax; d += `${i ? "L" : "M"}${X(x).toFixed(1)},${Y(fn(x)).toFixed(1)} `; }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto text-quantum" role="img" aria-label={`${yl} against ${xl}`}>
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} stroke="currentColor" className="text-ink-soft" strokeOpacity={0.6} />
      <line x1={L} y1={T} x2={L} y2={H - B} stroke="currentColor" className="text-ink-soft" strokeOpacity={0.6} />
      {marks?.map((m) => <g key={m.label}><line x1={X(m.x)} y1={T} x2={X(m.x)} y2={H - B} stroke="currentColor" className="text-ink-soft" strokeDasharray="3 3" /><text x={X(m.x) + 3} y={T + 10} fontSize={9} className="fill-current text-ink-soft">{m.label}</text></g>)}
      <path d={d} fill="none" stroke="currentColor" strokeWidth={2.5} />
      {pts?.map((p, i) => <circle key={i} cx={X(p.x)} cy={Y(p.y)} r={4} className="fill-current text-ink" />)}
      <text x={W / 2} y={H - 6} fontSize={10} textAnchor="middle" className="fill-current text-ink-soft">{xl}</text>
      <text x={4} y={T + 4} fontSize={10} className="fill-current text-ink-soft">{yl}</text>
      <text x={L - 4} y={H - B + 3} fontSize={9} textAnchor="end" className="fill-current text-ink-soft">0</text>
      <text x={L - 4} y={T + 8} fontSize={9} textAnchor="end" className="fill-current text-ink-soft">{yMax}</text>
      <text x={W - R} y={H - B + 12} fontSize={9} textAnchor="end" className="fill-current text-ink-soft">{xMax}</text>
    </svg>
  );
}

export default function BB84Lab() {
  const [tab, setTab] = useState<Tab>("protocol");
  const [n, setN] = useState(24);
  const [eve, setEve] = useState(0);
  const [noise, setNoise] = useState(0);
  const [seed, setSeed] = useState(1);
  const [bigN, setBigN] = useState(2000);
  const [sampleFrac, setSampleFrac] = useState(0.25);

  const small = useMemo(() => run({ n, eve, noise, seed, sample: Math.max(1, Math.round(n * 0.5 * sampleFrac)) }), [n, eve, noise, seed, sampleFrac]);
  const big = useMemo(() => (tab === "big" ? run({ n: bigN, eve, noise, seed, sample: Math.round(bigN * 0.5 * sampleFrac) }) : null), [tab, bigN, eve, noise, seed, sampleFrac]);
  const exp = expectedQber(eve, noise);
  const sel = "w-full";
  const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
  const r = tab === "big" && big ? big : small;
  const key = finalKeyBits(r);

  const controls = (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 text-xs text-ink-muted">
      {tab !== "big" ? (
        <label className="flex flex-col gap-1">Photons sent: {n}<input className={sel} type="range" min={8} max={64} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
      ) : (
        <label className="flex flex-col gap-1">Photons sent: {bigN}<input className={sel} type="range" min={200} max={5000} step={100} value={bigN} onChange={(e) => setBigN(Number(e.target.value))} /></label>
      )}
      <label className="flex flex-col gap-1">Eve intercepts: {pct(eve, 0)} of photons<input className={sel} type="range" min={0} max={1} step={0.05} value={eve} onChange={(e) => setEve(Number(e.target.value))} /></label>
      <label className="flex flex-col gap-1">Channel noise (bit flips): {pct(noise, 1)}<input className={sel} type="range" min={0} max={0.2} step={0.005} value={noise} onChange={(e) => setNoise(Number(e.target.value))} /></label>
      <label className="flex flex-col gap-1">Share of sifted bits compared: {pct(sampleFrac, 0)}<input className={sel} type="range" min={0.1} max={0.5} step={0.05} value={sampleFrac} onChange={(e) => setSampleFrac(Number(e.target.value))} /></label>
    </div>
  );

  const summary = (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs mt-4">
      <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">Sifted key</p><p className="font-mono text-ink">{r.siftedLen} bits ({pct(r.siftedLen / (tab === "big" ? bigN : n), 0)})</p></div>
      <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">Compared in public</p><p className="font-mono text-ink">{r.sampleLen} bits, {r.sampleErrors} wrong</p></div>
      <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">Estimated error rate</p><p className="font-mono text-ink">{pct(r.qberEst)} (expected {pct(exp)})</p></div>
      <div className={`rounded-lg border p-2 ${r.verdict === "abort" ? "border-line" : "border-quantum bg-quantum-50"}`}><p className="text-ink-soft">Verdict</p><p className="font-mono text-ink">{r.verdict === "abort" ? "ABORT: error above 11%" : `keep: ${key} secret bits`}</p></div>
    </div>
  );

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>

      {tab !== "rate" && controls}

      {tab === "protocol" && (
        <div>
          <div className="flex gap-2 mb-3"><button className={btn} onClick={() => setSeed(seed + 1)}>New random run</button><button className={btn} onClick={() => { setEve(1); setNoise(0); }}>Add Eve (100%)</button><button className={btn} onClick={() => { setEve(0); setNoise(0); }}>Clean channel</button></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono min-w-[640px]">
              <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="py-1 pr-2 font-normal">#</th><th className="pr-2 font-normal">Alice bit</th><th className="pr-2 font-normal">Alice basis</th><th className="pr-2 font-normal">Eve basis</th><th className="pr-2 font-normal">Bob basis</th><th className="pr-2 font-normal">Bob bit</th><th className="pr-2 font-normal">Kept?</th><th className="font-normal">Check</th></tr></thead>
              <tbody>
                {small.rows.map((x) => (
                  <tr key={x.i} className={`border-t border-line ${x.kept ? "text-ink" : "text-ink-soft"}`}>
                    <td className="py-0.5 pr-2">{x.i + 1}</td><td className="pr-2">{x.aBit}</td><td className="pr-2">{sym(x.aBasis)}</td>
                    <td className="pr-2">{x.eveBasis === null ? "–" : sym(x.eveBasis)}</td><td className="pr-2">{sym(x.bBasis)}</td><td className="pr-2">{x.bBit}</td>
                    <td className="pr-2">{x.kept ? "yes" : "no"}</td>
                    <td>{x.kept ? (x.sampled ? (x.error ? "compared: MISMATCH" : "compared: match") : x.error ? "kept, wrong" : "kept") : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-ink-soft mt-2">+ is the rectilinear basis, × the diagonal basis. Bob keeps a bit only when his basis equals Alice’s; the other half are discarded after the bases are announced. Rows marked “compared” are revealed in public and thrown away. “Kept, wrong” shows an error the comparison sample did not happen to catch.</p>
          {summary}
        </div>
      )}

      {tab === "eve" && (
        <div className="grid lg:grid-cols-2 gap-6 text-sm text-ink-muted">
          <div>
            <p className="mb-2">Error rate in the sifted key against the share of photons Eve intercepts (with the current channel noise of {pct(noise, 1)}). The line is the exact formula; the dot is this run.</p>
            <Curve fn={(x) => expectedQber(x, noise) * 100} xMax={1} yMax={30} pts={[{ x: eve, y: small.qberEst * 100 }]} xl="share of photons intercepted" yl="error rate (%)" marks={[{ x: 0.44, label: "Q = 11%" }]} />
            <p className="text-xs text-ink-soft mt-1">With full interception and no noise the error rate is 25%: Eve picks the wrong basis half the time, and a wrong basis corrupts the bit in half of those cases.</p>
          </div>
          <div>
            <p className="font-semibold text-ink mb-2">Chance a full eavesdropper escapes detection</p>
            <table className="w-full text-xs font-mono">
              <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="py-1 font-normal">Bits compared m</th><th className="font-normal">(3/4)^m</th></tr></thead>
              <tbody>{[5, 10, 20, 40, 80].map((m) => <tr key={m} className="border-t border-line"><td className="py-1">{m}</td><td>{evadeProb(m).toExponential(2)}</td></tr>)}</tbody>
            </table>
            <p className="text-xs text-ink-soft mt-2">Each compared bit is wrong with probability 1/4 when Eve intercepts everything, so she survives m of them with probability (3/4)^m. This is why Alice and Bob compare a sample and not nothing.</p>
          </div>
        </div>
      )}

      {tab === "rate" && (
        <div className="grid lg:grid-cols-2 gap-6 text-sm text-ink-muted">
          <div>
            <p className="mb-2">Secret key fraction after error correction and privacy amplification, from the asymptotic formula 1 − 2h(Q), where h is the binary entropy. It reaches zero near {pct(THRESHOLD, 0)}.</p>
            <Curve fn={(q) => keyFraction(q)} xMax={0.15} yMax={1} marks={[{ x: THRESHOLD, label: "≈11%" }]} xl="error rate Q" yl="secret fraction" />
          </div>
          <div>
            <p className="font-semibold text-ink mb-2">Read it off</p>
            <table className="w-full text-xs font-mono">
              <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="py-1 font-normal">Q</th><th className="font-normal">h(Q)</th><th className="font-normal">1 − 2h(Q)</th></tr></thead>
              <tbody>{[0, 0.01, 0.02, 0.05, 0.08, 0.1, 0.11, 0.12].map((q) => <tr key={q} className="border-t border-line"><td className="py-1">{pct(q, 0)}</td><td>{h2(q).toFixed(4)}</td><td>{keyFraction(q).toFixed(4)}</td></tr>)}</tbody>
            </table>
            <p className="text-xs text-ink-soft mt-2">The formula applies in the limit of very long keys. Short keys lose more to finite-size effects, so real systems do worse than this curve. Check the original security proofs for the exact conditions.</p>
          </div>
        </div>
      )}

      {tab === "big" && (
        <div>
          <p className="text-sm text-ink-muted mb-3">The same simulation with up to 5000 photons, without the per-photon table. Change the sliders and watch the measured error rate settle on its expected value.</p>
          <div className="flex gap-2 mb-2"><button className={btn} onClick={() => setSeed(seed + 1)}>New random run</button></div>
          {summary}
          {big && (
            <div className="grid sm:grid-cols-2 gap-2 text-xs mt-2">
              <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">Key bits left after the comparison sample</p><p className="font-mono text-ink">{big.keyLenBeforePA}, of which {big.trueErrors} wrong ({pct(big.trueQber)})</p></div>
              <div className="rounded-lg border border-line p-2"><p className="text-ink-soft">Bits of the kept key that Eve knows exactly</p><p className="font-mono text-ink">{big.eveKnown} ({pct(big.keyLenBeforePA ? big.eveKnown / big.keyLenBeforePA : 0)}), before privacy amplification</p></div>
            </div>
          )}
          <p className="text-[11px] text-ink-soft mt-2">The “Eve knows” figure counts only bits where she guessed the right basis, which is about half of the photons she intercepted. Privacy amplification is what removes this knowledge, at the cost of key length.</p>
        </div>
      )}
    </div>
  );
}
