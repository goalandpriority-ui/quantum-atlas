"use client";

import { useMemo, useState } from "react";
import {
  inputState, qftStages, qftApply, qftDirect, qftGateCount, aqftFidelity, clone, periodicDist, recoverDenominator, totient, gcd,
  qpeRun, qpeClosed, qpeMixed, qpeWithin, qpeRequiredT, binaryFraction, sampleFrom, bits, TAU, type InputKind,
} from "../lib/quantum/qft";

type Tab = "qft" | "qpe" | "period" | "cost";
const TABS: { id: Tab; label: string }[] = [
  { id: "qft", label: "Fourier transform" },
  { id: "qpe", label: "Phase estimation" },
  { id: "period", label: "Period finding" },
  { id: "cost", label: "Gate counts" },
];

const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const turns = (re: number, im: number) => { const t = Math.atan2(im, re) / TAU; return t < 0 ? t + 1 : t; };

function AmpTable({ n, re, im }: { n: number; re: number[]; im: number[] }) {
  return (
    <div className="rounded-xl border border-line p-3">
      <div className="max-h-72 overflow-y-auto">
        <table className="w-full text-xs font-mono">
          <thead className="text-ink-soft font-sans sticky top-0 bg-surface"><tr className="text-left"><th className="font-normal">Basis state</th><th className="font-normal">Size</th><th className="font-normal">Chance</th><th className="font-normal">Phase (turns)</th></tr></thead>
          <tbody>
            {re.map((r, x) => {
              const m = Math.hypot(r, im[x]);
              return (
                <tr key={x} className="border-t border-line">
                  <td className="py-0.5">|{bits(x, n)}⟩</td>
                  <td>{m < 5e-4 ? "0.000" : m.toFixed(3)}</td>
                  <td>{pct(m * m)}</td>
                  <td>{m < 1e-6 ? "–" : turns(r, im[x]).toFixed(3)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ink-soft mt-2 font-sans">Phase is shown in turns: 0.25 is a quarter turn (90°), 0.5 a half turn. Size is the absolute value of the amplitude.</p>
    </div>
  );
}

function Bars({ probs, n, label, mark }: { probs: number[]; n: number; label: string; mark?: number[] }) {
  const max = Math.max(...probs, 1e-12);
  return (
    <div>
      <div className="flex items-end gap-px h-24 rounded-lg border border-line p-1" role="img" aria-label={label}>
        {probs.map((p, i) => (
          <div key={i} title={`${bits(i, n)}: ${pct(p, 2)}`} className={`flex-1 min-w-px rounded-sm ${mark?.includes(i) ? "bg-quantum" : "bg-quantum/50"}`} style={{ height: `${Math.max(p > 1e-9 ? 3 : 0, (p / max) * 100)}%` }} />
        ))}
      </div>
      <div className="flex justify-between text-[10px] text-ink-soft mt-1 font-mono"><span>{bits(0, n)}</span><span>{bits(probs.length - 1, n)}</span></div>
    </div>
  );
}

// ------------------------------------------------------------------ QFT

function Qft() {
  const [n, setN] = useState(3);
  const [kind, setKind] = useState<InputKind>("basis");
  const [j, setJ] = useState(3);
  const [r, setR] = useState(2);
  const [a, setA] = useState(0);
  const [seed, setSeed] = useState(1);
  const [stage, setStage] = useState(0);
  const N = 1 << n;
  const jj = j % N;
  const input = useMemo(() => inputState(n, kind, { j: jj, r: Math.min(r, N), a, seed }), [n, kind, jj, r, a, seed, N]);
  const stages = useMemo(() => qftStages(input, n), [input, n]);
  const idx = Math.min(stage, stages.length - 1);
  const st = stages[idx];
  const check = useMemo(() => {
    const c = clone(input); qftApply(c, n);
    const d = qftDirect(input);
    let m = 0; for (let i = 0; i < N; i++) m = Math.max(m, Math.abs(c.re[i] - d.re[i]), Math.abs(c.im[i] - d.im[i]));
    return m;
  }, [input, n, N]);
  const counts = qftGateCount(n);

  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Qubits n = {n} (N = {N})<input type="range" min={2} max={5} value={n} onChange={(e) => { setN(Number(e.target.value)); setStage(99); }} /></label>
        <label className="flex flex-col gap-1">Input state
          <select className={sel} value={kind} onChange={(e) => { setKind(e.target.value as InputKind); setStage(99); }}>
            <option value="basis">One basis state |j⟩</option>
            <option value="periodic">Evenly spaced states (period r)</option>
            <option value="uniform">Equal superposition</option>
            <option value="random">Random state</option>
          </select>
        </label>
        {kind === "basis" && <label className="flex flex-col gap-1">j = {jj}<input type="range" min={0} max={N - 1} value={jj} onChange={(e) => { setJ(Number(e.target.value)); setStage(99); }} /></label>}
        {kind === "periodic" && (
          <>
            <label className="flex flex-col gap-1">Period r = {Math.min(r, N)}<input type="range" min={1} max={N} value={Math.min(r, N)} onChange={(e) => { setR(Number(e.target.value)); setStage(99); }} /></label>
            <label className="flex flex-col gap-1">Offset = {a % Math.min(r, N)}<input type="range" min={0} max={Math.max(0, Math.min(r, N) - 1)} value={a % Math.min(r, N)} onChange={(e) => { setA(Number(e.target.value)); setStage(99); }} /></label>
          </>
        )}
        {kind === "random" && <button className={btn} onClick={() => { setSeed(seed + 1); setStage(99); }}>New random state</button>}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <button className={btn} disabled={idx === 0} onClick={() => setStage(idx - 1)}>Back</button>
        <button className={btn} disabled={idx === stages.length - 1} onClick={() => setStage(idx + 1)}>Next</button>
        <span className="text-xs">Step {idx + 1} of {stages.length}: <strong className="text-ink">{st.name}</strong></span>
      </div>
      <p className="text-xs mb-3">{st.note}</p>

      <div className="grid md:grid-cols-2 gap-4">
        <AmpTable n={n} re={st.re} im={st.im} />
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">What to look for</p>
          {kind === "basis" && <p>A basis state goes to a flat spread: every output has chance 1/{N}. The information moved into the phases. Output |k⟩ carries phase j·k/{N} of a turn (mod 1) with j = {jj}, so the phases wind round {jj} times across the table.</p>}
          {kind === "periodic" && <p>Evenly spaced inputs with period {Math.min(r, N)} go to sharp peaks at multiples of N/r = {(N / Math.min(r, N)).toFixed(2)}{N % Math.min(r, N) === 0 ? "." : ". That is not a whole number, so the peaks smear over neighbouring outputs."} Change the offset: the peak positions stay, only the phases move.</p>}
          {kind === "uniform" && <p>The equal superposition is the Fourier image of |0⟩, so it goes back to |0…0⟩ with chance 100%.</p>}
          {kind === "random" && <p>A generic state has no structure to concentrate, so the output is also spread out. The transform is unitary: the total chance stays 100%.</p>}
          <p>Largest difference between this circuit and the textbook formula F|j⟩ = N<sup>−1/2</sup> Σ e<sup>2πijk/N</sup>|k⟩: <span className="font-mono text-ink">{check < 1e-12 ? "below 1e-12" : check.toExponential(1)}</span>.</p>
          <p>Gates for n = {n}: {counts.h} Hadamards, {counts.cp} controlled phases, {counts.sw} {counts.sw === 1 ? "swap" : "swaps"} ({counts.total} in all).</p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ QPE

function Qpe() {
  const [t, setT] = useState(5);
  const [phi, setPhi] = useState(0.34);
  const [mix, setMix] = useState(false);
  const [phi2, setPhi2] = useState(0.8);
  const [w, setW] = useState(0.3);
  const [stage, setStage] = useState(3);
  const [accBits, setAccBits] = useState(4);
  const [eps, setEps] = useState(0.1);
  const N = 1 << t;
  const run = useMemo(() => qpeRun(t, phi), [t, phi]);
  const probs = useMemo(() => (mix ? qpeMixed(t, phi, phi2, w) : run.probs), [mix, t, phi, phi2, w, run]);
  const order = useMemo(() => probs.map((p, i) => ({ p, i })).sort((x, y) => y.p - x.p).slice(0, 6), [probs]);
  const best = order[0];
  const stageOk = t <= 6;
  const idx = Math.min(stage, run.stages.length - 1);
  const st = run.stages[idx];
  const exact = Math.abs(phi * N - Math.round(phi * N)) < 1e-9;
  const err = Math.abs(best.i / N - phi);
  const tNeeded = qpeRequiredT(accBits, eps);

  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Counting qubits t = {t}<input type="range" min={2} max={8} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
        <label className="flex flex-col gap-1">True phase φ = {phi.toFixed(4)} turns<input type="range" min={0} max={0.9999} step={0.0001} value={phi} onChange={(e) => setPhi(Number(e.target.value))} /></label>
        <button className={btn} onClick={() => setPhi(Math.round(phi * N) / N % 1)}>Snap φ to a t-bit fraction</button>
        <button className={btn} aria-pressed={mix} onClick={() => setMix(!mix)}>{mix ? "Two eigenvectors: on" : "Two eigenvectors: off"}</button>
      </div>
      {mix && (
        <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
          <label className="flex flex-col gap-1">Second phase = {phi2.toFixed(3)}<input type="range" min={0} max={0.999} step={0.001} value={phi2} onChange={(e) => setPhi2(Number(e.target.value))} /></label>
          <label className="flex flex-col gap-1">Weight on second = {pct(w, 0)}<input type="range" min={0} max={1} step={0.05} value={w} onChange={(e) => setW(Number(e.target.value))} /></label>
        </div>
      )}
      <p className="text-xs mb-3">The unitary U multiplies its eigenvector by e<sup>2πiφ</sup>. The circuit reads φ into {t} bits. The target qubit is the eigenvector |1⟩ of U = diag(1, e<sup>2πiφ</sup>).</p>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Counting register outcomes</p>
          <Bars probs={probs} n={t} label={`Outcome probabilities over ${N} counting values`} mark={order.slice(0, 2).map((o) => o.i)} />
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">Outcome m</th><th className="font-normal">m / {N}</th><th className="font-normal">Chance</th></tr></thead>
            <tbody>{order.map((o) => <tr key={o.i} className="border-t border-line"><td>{bits(o.i, t)}</td><td>{(o.i / N).toFixed(4)}</td><td>{pct(o.p, 2)}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Reading the result</p>
          {!mix ? (
            <>
              <p>Most likely outcome: <span className="font-mono text-ink">{bits(best.i, t)}</span> = {best.i}/{N} = {(best.i / N).toFixed(4)}, off by {err.toFixed(4)} turns (spacing 1/{N} = {(1 / N).toFixed(4)}).</p>
              <p>True φ in binary: <span className="font-mono">0.{binaryFraction(phi, t + 4)}…</span> The first {t} digits are what the register tries to read.</p>
              <p>{exact ? <>φ is exactly a {t}-bit fraction, so the answer is certain: chance of the right outcome is <strong className="text-ink font-mono">{pct(best.p, 2)}</strong>.</> : <>φ falls between two grid points, so the result is random. Best single outcome: <strong className="text-ink font-mono">{pct(best.p, 1)}</strong> (never below 4/π² ≈ 40.5%). Within one grid step of the truth: <strong className="text-ink font-mono">{pct(qpeWithin(t, phi, 1), 1)}</strong> (never below 8/π² ≈ 81.1%).</>}</p>
              <p>Largest difference between the circuit and the closed form sin²(πNδ) / (N sin πδ)²: <span className="font-mono">{Math.max(...run.probs.map((p, i) => Math.abs(p - qpeClosed(t, phi)[i]))).toExponential(1)}</span>.</p>
            </>
          ) : (
            <p>With two eigenvectors in the input, the register ends up showing one of the two phases, each with a chance equal to its weight in the input. One run gives one phase; repeated runs show both peaks.</p>
          )}
        </div>
      </div>

      {!mix && stageOk && (
        <div className="mt-4">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <button className={btn} disabled={idx === 0} onClick={() => setStage(idx - 1)}>Back</button>
            <button className={btn} disabled={idx === run.stages.length - 1} onClick={() => setStage(idx + 1)}>Next</button>
            <span className="text-xs">Step {idx + 1} of {run.stages.length}: <strong className="text-ink">{st.name}</strong></span>
          </div>
          <p className="text-xs mb-2">{st.note}</p>
          <AmpTable n={t} re={st.re} im={st.im} />
        </div>
      )}
      {!mix && !stageOk && <p className="text-xs mt-3">The step-by-step amplitude table is shown for t up to 6.</p>}

      <div className="rounded-xl border border-line p-3 mt-4 text-xs">
        <p className="text-ink mb-2">How many counting qubits?</p>
        <div className="flex flex-wrap gap-4 mb-2">
          <label className="flex flex-col gap-1">Bits of accuracy = {accBits}<input type="range" min={1} max={20} value={accBits} onChange={(e) => setAccBits(Number(e.target.value))} /></label>
          <label className="flex flex-col gap-1">Allowed failure chance = {pct(eps, 1)}<input type="range" min={0.01} max={0.5} step={0.01} value={eps} onChange={(e) => setEps(Number(e.target.value))} /></label>
        </div>
        <p>Textbook rule t = n + ⌈log₂(2 + 1/(2ε))⌉ gives <strong className="text-ink font-mono">t = {tNeeded}</strong>: {tNeeded - accBits} extra qubits beyond the {accBits} you want. Those extra qubits cost one more controlled power of U each, and the last power is U<sup>{(2 ** (tNeeded - 1)).toLocaleString()}</sup>.</p>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ period finding

function Period() {
  const [tq, setTq] = useState(7);
  const [r, setR] = useState(6);
  const [off, setOff] = useState(1);
  const [bound, setBound] = useState(25);
  const [seed, setSeed] = useState(3);
  const [draws, setDraws] = useState(0);
  const N = 1 << tq;
  const rr = Math.min(r, N);
  const dist = useMemo(() => periodicDist(N, rr, off % rr), [N, rr, off]);
  const peaks = useMemo(() => dist.map((p, k) => ({ p, k })).sort((a, b) => b.p - a.p).slice(0, 8).sort((a, b) => a.k - b.k), [dist]);
  const exact = N % rr === 0;
  const hit = useMemo(() => {
    let s = 0;
    dist.forEach((p, m) => { const c = recoverDenominator(m, N, bound); if (c && c.q === rr) s += p; });
    return s;
  }, [dist, N, bound, rr]);
  const pool = useMemo(() => sampleFrom(dist, 30, seed * 19 + tq), [dist, seed, tq]);
  const shown = pool.slice(0, draws);

  return (
    <div className="text-sm text-ink-muted">
      <div className="flex flex-wrap gap-4 items-end mb-4 text-xs">
        <label className="flex flex-col gap-1">Register qubits = {tq} (N = {N})<input type="range" min={4} max={8} value={tq} onChange={(e) => { setTq(Number(e.target.value)); setDraws(0); }} /></label>
        <label className="flex flex-col gap-1">Hidden period r = {rr}<input type="range" min={2} max={Math.min(24, N)} value={rr} onChange={(e) => { setR(Number(e.target.value)); setDraws(0); }} /></label>
        <label className="flex flex-col gap-1">Offset = {off % rr}<input type="range" min={0} max={rr - 1} value={off % rr} onChange={(e) => { setOff(Number(e.target.value)); setDraws(0); }} /></label>
        <label className="flex flex-col gap-1">Largest allowed denominator = {bound}<input type="range" min={2} max={60} value={bound} onChange={(e) => { setBound(Number(e.target.value)); setDraws(0); }} /></label>
      </div>
      <p className="text-xs mb-3">The register holds an equal superposition of x = {off % rr}, {(off % rr) + rr}, {(off % rr) + 2 * rr}, … below {N}. This is the kind of state the first half of Shor’s algorithm prepares. Apply the QFT and measure.</p>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Output distribution after the QFT</p>
          <Bars probs={dist} n={tq} label={`QFT output probabilities, period ${rr}`} mark={peaks.map((p) => p.k)} />
          <p>{exact ? <>r divides N, so the peaks are exact: r = {rr} spikes at multiples of N/r = {N / rr}, each with chance 1/{rr} = {pct(1 / rr, 1)}.</> : <>r = {rr} does not divide N = {N}, so N/r = {(N / rr).toFixed(3)} is not a whole number. The peaks are blurred over about two neighbouring outputs. Mass on the nearest integer to each multiple of N/r: {pct(Array.from({ length: rr }, (_, k) => dist[Math.round((k * N) / rr) % N]).reduce((a, b) => a + b, 0), 1)}.</>}</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs">
          <p className="text-ink mb-2">Recover r from a measurement m by continued fractions</p>
          <div className="flex gap-2 mb-2">
            <button className={btn} onClick={() => setDraws(Math.min(30, draws + 1))}>Measure once</button>
            <button className={btn} onClick={() => setDraws(Math.min(30, draws + 5))}>Measure 5 times</button>
            <button className={btn} onClick={() => { setDraws(0); setSeed(seed + 1); }}>Clear</button>
          </div>
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">m</th><th className="font-normal">m / N</th><th className="font-normal">Closest fraction</th><th className="font-normal">Gives</th></tr></thead>
            <tbody>
              {shown.slice(-8).map((m, i) => {
                const c = recoverDenominator(m, N, bound);
                return (
                  <tr key={i} className="border-t border-line">
                    <td>{m}</td><td>{(m / N).toFixed(4)}</td><td>{c ? `${c.p}/${c.q}` : "–"}</td>
                    <td className="font-sans">{!c || m === 0 ? "nothing" : c.q === rr ? "full period" : rr % c.q === 0 ? `a divisor (${c.q})` : "wrong"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-2 font-sans">Chance that one measurement hands you the full period: <strong className="text-ink font-mono">{pct(hit, 1)}</strong> (exact, summed over the output distribution){exact ? <>; for r | N it equals φ(r)/r = {totient(rr)}/{rr} = {pct(totient(rr) / rr, 1)}, this page’s own arithmetic</> : null}.</p>
          <p className="font-sans">When a run gives only a divisor of r, take the least common multiple of the denominators from several runs.</p>
        </div>
      </div>
      <p className="text-xs mt-3">Peaks listed: {peaks.map((p) => `${p.k} (${pct(p.p, 1)})`).join(", ")}. gcd(r, N) = {gcd(rr, N)}.</p>
    </div>
  );
}

// ------------------------------------------------------------------ cost

function Cost() {
  const [n, setN] = useState(16);
  const [an, setAn] = useState(8);
  const [m, setM] = useState(4);
  const full = qftGateCount(n);
  const fft = n * 2 ** n;
  const mm = Math.min(m, an);
  const gc = qftGateCount(an, mm), gf = qftGateCount(an);
  const fid = useMemo(() => aqftFidelity(an, mm), [an, mm]);
  return (
    <div className="text-sm text-ink-muted">
      <div className="rounded-xl border border-line p-3 text-xs">
        <p className="text-ink mb-2">Exact QFT against the classical fast Fourier transform</p>
        <label className="flex flex-col gap-1 max-w-xs mb-3">Qubits n = {n} (vector length N = 2<sup>{n}</sup> = {(2 ** n).toLocaleString()})<input type="range" min={1} max={40} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
        <table className="w-full font-mono">
          <tbody>
            <tr className="border-t border-line"><td className="py-1 font-sans">Quantum gates: n Hadamards + n(n−1)/2 controlled phases + ⌊n/2⌋ swaps</td><td className="text-right text-ink">{full.total.toLocaleString()}</td></tr>
            <tr className="border-t border-line"><td className="py-1 font-sans">Classical FFT: about N·log₂N = n·2ⁿ complex operations</td><td className="text-right text-ink">{fft.toLocaleString()}</td></tr>
          </tbody>
        </table>
        <p className="mt-2 leading-relaxed">The quantum count is of gates on n qubits and the classical count is of arithmetic steps on N numbers. The quantum circuit does not hand you the N output numbers: a measurement returns one outcome. That is why the QFT is only useful inside an algorithm that needs just a sample of the result.</p>
      </div>

      <div className="rounded-xl border border-line p-3 mt-4 text-xs">
        <p className="text-ink mb-2">Approximate QFT: drop the smallest rotations</p>
        <div className="flex flex-wrap gap-4 mb-3">
          <label className="flex flex-col gap-1">Qubits n = {an}<input type="range" min={4} max={10} value={an} onChange={(e) => setAn(Number(e.target.value))} /></label>
          <label className="flex flex-col gap-1">Keep rotations up to R{mm}<input type="range" min={2} max={an} value={mm} onChange={(e) => setM(Number(e.target.value))} /></label>
        </div>
        <p>Controlled phases kept: <strong className="text-ink font-mono">{gc.cp}</strong> of {gf.cp}. Average fidelity with the exact QFT over 6 random input states: <strong className="text-ink font-mono">{pct(fid, 2)}</strong> (this page’s own simulation; it is a sample, not a bound).</p>
        <p className="mt-1">The smallest rotation kept turns by 2π/2<sup>{mm}</sup> = {(360 / 2 ** mm).toFixed(mm > 6 ? 3 : 2)}°.</p>
      </div>
    </div>
  );
}

export default function QftLab({ initial = "qft" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>
      {tab === "qft" && <Qft />}
      {tab === "qpe" && <Qpe />}
      {tab === "period" && <Period />}
      {tab === "cost" && <Cost />}
    </div>
  );
}
