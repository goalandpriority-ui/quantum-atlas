"use client";

import { useMemo, useState } from "react";
import {
  message, bell, teleport, pickOutcome, stateLabel, teleportFidelity, teleportAvgFormula, superdense, superdenseFormula,
  superdenseSuccess, bellWeights, CLASSICAL_FIDELITY, BELL_NAMES, bloch1, type V3, type State,
} from "../lib/quantum/teleport";

type Tab = "teleport" | "outcomes" | "noise" | "superdense";
const TABS: { id: Tab; label: string }[] = [
  { id: "teleport", label: "Teleport a qubit" },
  { id: "outcomes", label: "Why no faster-than-light" },
  { id: "noise", label: "Noisy entanglement" },
  { id: "superdense", label: "Superdense coding" },
];
const deg = (x: number) => (x * Math.PI) / 180;
const f3 = (x: number) => (Math.abs(x) < 5e-4 ? "0.000" : x.toFixed(3));
const amp = (re: number, im: number) => (Math.abs(im) < 5e-4 ? f3(re) : Math.abs(re) < 5e-4 ? `${f3(im)}i` : `${f3(re)}${im < 0 ? "−" : "+"}${f3(Math.abs(im))}i`);
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;

function BlochDot({ v, label }: { v: V3; label: string }) {
  const S = 120, C = 60, R = 46;
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="w-28 h-28 text-quantum" role="img" aria-label={`${label}: x ${f3(v[0])}, y ${f3(v[1])}, z ${f3(v[2])}`}>
      <circle cx={C} cy={C} r={R} fill="none" stroke="currentColor" className="text-ink-soft" strokeOpacity={0.6} />
      <line x1={C - R} y1={C} x2={C + R} y2={C} stroke="currentColor" className="text-ink-soft" strokeOpacity={0.3} />
      <line x1={C} y1={C - R} x2={C} y2={C + R} stroke="currentColor" className="text-ink-soft" strokeOpacity={0.3} />
      <text x={C} y={10} fontSize={9} textAnchor="middle" className="fill-current text-ink-soft">|0⟩</text>
      <text x={C} y={S - 2} fontSize={9} textAnchor="middle" className="fill-current text-ink-soft">|1⟩</text>
      <text x={S - 2} y={C - 3} fontSize={9} textAnchor="end" className="fill-current text-ink-soft">+x</text>
      <line x1={C} y1={C} x2={C + v[0] * R} y2={C - v[2] * R} stroke="currentColor" strokeWidth={2.5} />
      <circle cx={C + v[0] * R} cy={C - v[2] * R} r={5} className="fill-current" opacity={0.5 + 0.5 * ((v[1] + 1) / 2)} />
    </svg>
  );
}

function AmpTable({ s, n, title }: { s: State; n: number; title: string }) {
  const rows = stateLabel(s, n);
  return (
    <div className="rounded-xl border border-line p-3">
      <p className="text-xs text-ink-soft mb-2">{title}</p>
      <table className="w-full text-xs font-mono">
        <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">State</th><th className="font-normal">Amplitude</th><th className="font-normal">Chance</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.ket} className="border-t border-line"><td className="py-0.5">|{r.ket}⟩</td><td>{amp(r.re, r.im)}</td><td>{pct(r.p)}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export default function TeleportLab() {
  const [tab, setTab] = useState<Tab>("teleport");
  const [th, setTh] = useState(70);
  const [ph, setPh] = useState(40);
  const [step, setStep] = useState(0);
  const [oc, setOc] = useState(2);
  const [seed, setSeed] = useState(1);
  const [v, setV] = useState(0.8);
  const [bits, setBits] = useState<[number, number]>([1, 0]);

  const msg = useMemo(() => message(deg(th), deg(ph)), [th, ph]);
  const run = useMemo(() => teleport(msg), [msg]);
  const out = run.outcomes[oc];
  const sd = useMemo(() => superdense(bits, bell(0)), [bits]);
  const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
  const stepNames = ["1. Start", "2. CNOT", "3. Hadamard", "4. Alice measures", "5. Bob corrects"];

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>

      {tab === "teleport" && (
        <div className="text-sm text-ink-muted">
          <div className="grid sm:grid-cols-2 gap-4 mb-4 text-xs">
            <label className="flex flex-col gap-1">Message qubit: polar angle θ = {th}°<input type="range" min={0} max={180} value={th} onChange={(e) => setTh(Number(e.target.value))} /></label>
            <label className="flex flex-col gap-1">Message qubit: phase φ = {ph}°<input type="range" min={0} max={360} value={ph} onChange={(e) => setPh(Number(e.target.value))} /></label>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {stepNames.map((s, i) => <button key={s} onClick={() => setStep(i)} className={`rounded-full px-3 py-1 text-xs border ${step === i ? "border-quantum bg-quantum-50 text-ink" : "border-line hover:border-quantum"}`}>{s}</button>)}
          </div>
          <p className="text-xs mb-3 font-mono text-ink-soft">q0: message ──●──H──[M]═══╗<br />q1: Alice ───⊕─────[M]═╗ ║<br />q2: Bob ────────────────X^m1 Z^m0 ◂═╝</p>
          {step <= 2 && (
            <div className="grid lg:grid-cols-2 gap-4">
              <AmpTable s={run.stages[step].state} n={3} title={run.stages[step].name} />
              <div className="text-xs leading-relaxed">
                {step === 0 && <p>q1 and q2 start as an entangled pair, (|00⟩ + |11⟩)/√2. The message sits on q0 and is not yet connected to them. Eight amplitudes, each the product of the message amplitude and a pair amplitude.</p>}
                {step === 1 && <p>CNOT with q0 as control and q1 as target. The message begins to mix with Alice’s half of the pair.</p>}
                {step === 2 && <p>A Hadamard on q0. Now regroup the table by the values of q0 and q1: each of the four groups contains Bob’s qubit in some rotated version of the message. That is the whole trick, visible in the amplitudes.</p>}
              </div>
            </div>
          )}
          {step >= 3 && (
            <div>
              <div className="flex flex-wrap gap-2 mb-3 items-center">
                <span className="text-xs">Alice’s result (m0 m1):</span>
                {run.outcomes.map((o, i) => <button key={i} onClick={() => setOc(i)} className={`rounded-lg border px-2 py-1 text-xs font-mono ${oc === i ? "border-quantum bg-quantum-50 text-ink" : "border-line hover:border-quantum"}`}>{o.m0}{o.m1}</button>)}
                <button className={btn} onClick={() => { const s = seed + 1; setSeed(s); const o = pickOutcome(run, s * 7919); setOc(o.m0 * 2 + o.m1); }}>Measure at random</button>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-line p-3 flex gap-3 items-center">
                  <BlochDot v={out.blochBefore} label="Bob before correction" />
                  <div className="text-xs"><p className="text-ink font-semibold">Bob’s qubit, before he hears Alice</p><p className="font-mono">x,y,z = {f3(out.blochBefore[0])}, {f3(out.blochBefore[1])}, {f3(out.blochBefore[2])}</p><p>Overlap with the message: {pct(out.fidBefore)}</p></div>
                </div>
                {step === 4 ? (
                  <div className="rounded-xl border border-quantum bg-quantum-50 p-3 flex gap-3 items-center">
                    <BlochDot v={out.blochAfter} label="Bob after correction" />
                    <div className="text-xs"><p className="text-ink font-semibold">After {out.m1 ? "X" : ""}{out.m0 ? "Z" : ""}{!out.m0 && !out.m1 ? "no gate" : ""}</p><p className="font-mono">x,y,z = {f3(out.blochAfter[0])}, {f3(out.blochAfter[1])}, {f3(out.blochAfter[2])}</p><p>Overlap with the message: {pct(out.fidAfter)}</p></div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-line p-3 flex gap-3 items-center">
                    <BlochDot v={bloch1(msg)} label="the original message" />
                    <div className="text-xs"><p className="text-ink font-semibold">The original message (for comparison)</p><p className="font-mono">x,y,z = {bloch1(msg).map(f3).join(", ")}</p><p>Alice’s two classical bits {out.m0}{out.m1} now go to Bob. Chance of this result: {pct(out.prob)}.</p></div>
                  </div>
                )}
              </div>
              <p className="text-xs mt-3">Alice’s measurement destroyed her copy of the message. The qubit was moved, not copied, and nothing travelled faster than the two classical bits.</p>
            </div>
          )}
        </div>
      )}

      {tab === "outcomes" && (
        <div className="text-sm text-ink-muted">
          <div className="grid sm:grid-cols-2 gap-4 mb-4 text-xs">
            <label className="flex flex-col gap-1">θ = {th}°<input type="range" min={0} max={180} value={th} onChange={(e) => setTh(Number(e.target.value))} /></label>
            <label className="flex flex-col gap-1">φ = {ph}°<input type="range" min={0} max={360} value={ph} onChange={(e) => setPh(Number(e.target.value))} /></label>
          </div>
          <table className="w-full text-xs font-mono mb-3">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="py-1 font-normal">Alice’s bits</th><th className="font-normal">Chance</th><th className="font-normal">Bob’s qubit before the call</th><th className="font-normal">Correction</th></tr></thead>
            <tbody>{run.outcomes.map((o) => <tr key={`${o.m0}${o.m1}`} className="border-t border-line"><td className="py-1">{o.m0}{o.m1}</td><td>{pct(o.prob)}</td><td>({o.blochBefore.map(f3).join(", ")})</td><td>{o.m1 ? "X" : ""}{o.m0 ? "Z" : ""}{!o.m0 && !o.m1 ? "none" : ""}</td></tr>)}</tbody>
          </table>
          <div className="rounded-xl border border-quantum bg-quantum-50 p-3 text-xs">
            <p className="text-ink font-semibold mb-1">What Bob sees if he does not know Alice’s result</p>
            <p>He holds each of the four rows with probability 25%. Averaging the four Bloch vectors gives ({run.outcomes.reduce((a, o) => a + o.prob * o.blochBefore[0], 0).toFixed(3)}, {run.outcomes.reduce((a, o) => a + o.prob * o.blochBefore[1], 0).toFixed(3)}, {run.outcomes.reduce((a, o) => a + o.prob * o.blochBefore[2], 0).toFixed(3)}): the centre of the sphere, a completely random qubit. This is true for every message. Until the two bits arrive, Bob has no information about the message, so teleportation cannot signal faster than light.</p>
          </div>
        </div>
      )}

      {tab === "noise" && (
        <div className="text-sm text-ink-muted">
          <label className="flex flex-col gap-1 text-xs max-w-sm mb-4">Quality of the shared pair (visibility v): {v.toFixed(2)}<input type="range" min={0} max={1} step={0.01} value={v} onChange={(e) => setV(Number(e.target.value))} /></label>
          <p className="text-xs mb-3">The pair is a Werner state: with weight v a perfect Bell pair, with weight 1 − v completely random noise. Weights of the four Bell states: {bellWeights(v).map((w, k) => `${BELL_NAMES[k]} ${pct(w)}`).join(", ")}.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-line p-3">
              <p className="text-ink font-semibold mb-1">Teleportation</p>
              <p className="text-xs">Average fidelity over all messages: <span className="font-mono text-ink">{pct(teleportAvgFormula(v))}</span></p>
              <p className="text-xs">Check for the current message ({th}°, {ph}°): <span className="font-mono">{pct(teleportFidelity(deg(th), deg(ph), v))}</span></p>
              <p className="text-xs mt-2">Best a classical measure-and-send strategy can do on average: {pct(CLASSICAL_FIDELITY)}. Teleportation beats it only for v above 1/3: <b className="text-ink">{teleportAvgFormula(v) > CLASSICAL_FIDELITY + 1e-9 ? "yes, beats classical" : "no, not better than classical"}</b>.</p>
            </div>
            <div className="rounded-xl border border-line p-3">
              <p className="text-ink font-semibold mb-1">Superdense coding</p>
              <p className="text-xs">Chance Bob decodes both bits correctly: <span className="font-mono text-ink">{pct(superdenseSuccess(v))}</span></p>
              <p className="text-xs">Closed form (1 + 3v)/4 = {pct(superdenseFormula(v))}. Guessing two bits at random gives 25%.</p>
            </div>
          </div>
          <p className="text-[11px] text-ink-soft mt-3">The 2/3 benchmark is the standard best average fidelity for sending an unknown qubit through a classical channel, as given in the literature. The 1/3 visibility threshold matches the Entanglement Lab’s Werner-state result.</p>
        </div>
      )}

      {tab === "superdense" && (
        <div className="text-sm text-ink-muted">
          <p className="mb-3 text-xs">Alice and Bob share a Bell pair. Alice wants to send two classical bits by sending one qubit. Pick the two bits.</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {[[0, 0], [0, 1], [1, 0], [1, 1]].map((b) => <button key={b.join("")} onClick={() => setBits(b as [number, number])} className={`rounded-lg border px-3 py-1.5 font-mono text-sm ${bits[0] === b[0] && bits[1] === b[1] ? "border-quantum bg-quantum-50 text-ink" : "border-line hover:border-quantum"}`}>{b.join("")}</button>)}
          </div>
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-line p-3 text-xs leading-relaxed">
              <p className="text-ink font-semibold mb-1">Alice</p>
              <p>Bits {bits.join("")} → she applies <b className="text-ink">{sd.gates}</b> to her half of the pair (X first if the second bit is 1, then Z if the first bit is 1), and sends it to Bob.</p>
              <p className="text-ink font-semibold mt-3 mb-1">Bob</p>
              <p>He now holds both qubits. He applies CNOT then H and measures both.</p>
            </div>
            <div className="grid gap-3">
              <AmpTable s={sd.sent} n={2} title="State of the pair after Alice’s gate (one of the four Bell states)" />
              <div className="rounded-xl border border-quantum bg-quantum-50 p-3 text-xs">
                <p className="text-ink font-semibold">Bob reads {sd.decoded.join("")}, with certainty ({pct(sd.pDecode, 0)}).</p>
                <p className="mt-1">Four different Bell states, four different outcomes: a single qubit carried two bits, because it was entangled with Bob’s qubit already. Without the shared pair, one qubit can reliably carry only one bit.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
