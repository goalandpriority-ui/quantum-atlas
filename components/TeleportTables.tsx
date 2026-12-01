import type { ReactNode } from "react";
import { message, teleport, bell, superdense, stateLabel, BELL_NAMES, teleportAvgFormula, superdenseSuccess, CLASSICAL_FIDELITY } from "@/lib/quantum/teleport";

const th = "py-1 pr-3 text-left text-xs text-ink-soft font-normal";
const td = "py-1.5 pr-3 font-mono text-ink-muted";
const f3 = (x: number) => (Math.abs(x) < 5e-4 ? "0.000" : x.toFixed(3));
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
const corr = (m0: number, m1: number) => (!m0 && !m1 ? "none" : `${m1 ? "X" : ""}${m0 ? "Z" : ""}`);

function Wrap({ cap, children }: { cap: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm min-w-[480px]">
        <caption className="text-left text-xs text-ink-soft pb-2">{cap}</caption>
        {children}
      </table>
    </div>
  );
}

export function BellTable() {
  return (
    <Wrap cap="The four Bell states, as the lab’s simulator builds them (Hadamard then CNOT on |ab⟩).">
      <thead><tr><th className={th}>Name</th><th className={th}>Built from</th><th className={th}>Amplitudes</th></tr></thead>
      <tbody>{[0, 1, 2, 3].map((k) => <tr key={k} className="border-t border-line"><td className={td}>{BELL_NAMES[k]}</td><td className={td}>|{(k >> 1) & 1}{k & 1}⟩</td><td className={td}>{stateLabel(bell(k), 2).map((r) => `${f3(r.re)}|${r.ket}⟩`).join("  ")}</td></tr>)}</tbody>
    </Wrap>
  );
}

export function OutcomesTable() {
  const m = message((60 * Math.PI) / 180, (30 * Math.PI) / 180);
  const run = teleport(m);
  return (
    <Wrap cap="One teleportation of a message with θ = 60°, φ = 30°. Bob’s qubit before and after the correction, for each of Alice’s four possible results.">
      <thead><tr><th className={th}>Alice’s bits</th><th className={th}>Chance</th><th className={th}>Overlap before</th><th className={th}>Correction</th><th className={th}>Overlap after</th></tr></thead>
      <tbody>{run.outcomes.map((o) => <tr key={`${o.m0}${o.m1}`} className="border-t border-line"><td className={td}>{o.m0}{o.m1}</td><td className={td}>{pct(o.prob)}</td><td className={td}>{pct(o.fidBefore)}</td><td className={td}>{corr(o.m0, o.m1)}</td><td className={td}>{pct(o.fidAfter)}</td></tr>)}</tbody>
    </Wrap>
  );
}

export function SuperdenseTable() {
  return (
    <Wrap cap="Superdense coding: what Alice applies, which Bell state results, and what Bob measures.">
      <thead><tr><th className={th}>Bits</th><th className={th}>Alice applies</th><th className={th}>Pair after her gate</th><th className={th}>Bob reads</th><th className={th}>Chance</th></tr></thead>
      <tbody>{[0, 1, 2, 3].map((m) => { const b: [number, number] = [(m >> 1) & 1, m & 1]; const r = superdense(b); const rows = stateLabel(r.sent, 2); return <tr key={m} className="border-t border-line"><td className={td}>{b.join("")}</td><td className={td}>{r.gates}</td><td className={td}>{rows.map((x) => `${x.re > 0 ? "+" : "−"}|${x.ket}⟩`).join(" ")} (÷√2)</td><td className={td}>{r.decoded.join("")}</td><td className={td}>{pct(r.pDecode, 0)}</td></tr>; })}</tbody>
    </Wrap>
  );
}

export function FidelityTable() {
  const vs = [0, 1 / 3, 0.5, 0.8, 0.9, 1];
  return (
    <Wrap cap="A shared pair of quality v (Werner state): teleportation fidelity and superdense-coding success. The classical benchmark for sending a qubit is 2/3.">
      <thead><tr><th className={th}>v</th><th className={th}>Teleport fidelity (1+v)/2</th><th className={th}>Beats classical 2/3?</th><th className={th}>Superdense success (1+3v)/4</th></tr></thead>
      <tbody>{vs.map((v) => <tr key={v} className="border-t border-line"><td className={td}>{v.toFixed(3)}</td><td className={td}>{pct(teleportAvgFormula(v))}</td><td className={td}>{teleportAvgFormula(v) > CLASSICAL_FIDELITY + 1e-9 ? "yes" : "no"}</td><td className={td}>{pct(superdenseSuccess(v))}</td></tr>)}</tbody>
    </Wrap>
  );
}

export function ResourceTable() {
  return (
    <Wrap cap="What each protocol consumes and delivers.">
      <thead><tr><th className={th}>Protocol</th><th className={th}>Consumes</th><th className={th}>Delivers</th></tr></thead>
      <tbody>
        <tr className="border-t border-line"><td className={td}>Teleportation</td><td className="py-1.5 pr-3 text-xs text-ink-muted">1 shared Bell pair + 2 classical bits sent</td><td className="py-1.5 text-xs text-ink-muted">1 qubit moved</td></tr>
        <tr className="border-t border-line"><td className={td}>Superdense coding</td><td className="py-1.5 pr-3 text-xs text-ink-muted">1 shared Bell pair + 1 qubit sent</td><td className="py-1.5 text-xs text-ink-muted">2 classical bits</td></tr>
      </tbody>
    </Wrap>
  );
}
