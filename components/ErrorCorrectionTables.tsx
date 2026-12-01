import type { ReactNode } from "react";
import { CODES, analyze, logicalError, pseudoThreshold, leadingCoeff, repLogical, repSyndrome, repDecode, parse, syndrome, codeById } from "@/lib/quantum/ecc";

const th = "py-1 pr-3 text-left text-xs text-ink-soft font-normal";
const td = "py-1.5 pr-3 font-mono text-ink-muted";
const sci = (x: number) => (x === 0 ? "0" : x < 0.001 ? x.toExponential(2) : (x * 100).toFixed(x < 0.01 ? 3 : 2) + "%");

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

export function Rep3SyndromeTable() {
  const cases: number[][] = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]];
  return (
    <Wrap cap="The 3-qubit repetition code with encoded 0 = 000. Every bit-flip pattern, its syndrome, and what majority voting does.">
      <thead><tr><th className={th}>Flipped pattern</th><th className={th}>Syndrome (q1⊕q2, q2⊕q3)</th><th className={th}>Decoder output</th><th className={th}>Result</th></tr></thead>
      <tbody>{cases.map((c) => { const s = repSyndrome(c), d = repDecode(c); return <tr key={c.join("")} className="border-t border-line"><td className={td}>{c.join("")}</td><td className={td}>{s.join("")}</td><td className={td}>{d.word.join("")}</td><td className="py-1.5 text-xs text-ink-muted">{d.vote === 0 ? "recovered" : "logical error"}</td></tr>; })}</tbody>
    </Wrap>
  );
}

export function RepRatesTable() {
  const ps = [0.01, 0.05, 0.1, 0.2];
  return (
    <Wrap cap="Repetition code with independent bit flips: exact logical error rate for each number of qubits.">
      <thead><tr><th className={th}>Qubits</th>{ps.map((p) => <th key={p} className={th}>p = {p * 100}%</th>)}</tr></thead>
      <tbody>
        <tr className="border-t border-line"><td className={td}>1 (no code)</td>{ps.map((p) => <td key={p} className={td}>{sci(p)}</td>)}</tr>
        {[3, 5, 7, 9].map((d) => <tr key={d} className="border-t border-line"><td className={td}>{d}</td>{ps.map((p) => <td key={p} className={td}>{sci(repLogical(d, p))}</td>)}</tr>)}
      </tbody>
    </Wrap>
  );
}

export function CodesTable() {
  return (
    <Wrap cap="The four codes in the lab, analysed over all 4^n Pauli errors with a lowest-weight lookup decoder.">
      <thead><tr><th className={th}>Code</th><th className={th}>[[n,k]]</th><th className={th}>Checks</th><th className={th}>Single-qubit errors fixed</th><th className={th}>Two-qubit errors that fail</th><th className={th}>Beats no code up to</th></tr></thead>
      <tbody>{CODES.map((c) => { const a = analyze(c); const pt = pseudoThreshold(a); const single = a.A[1] === 0 ? "all" : "not all"; return <tr key={c.id} className="border-t border-line"><td className="py-1.5 pr-3 text-ink-muted">{c.name}</td><td className={td}>[[{c.n},{c.k}]]</td><td className={td}>{c.gens.length}</td><td className={td}>{single}</td><td className={td}>{a.A[2]} of {(c.n * (c.n - 1) / 2) * 9}</td><td className={td}>{pt ? sci(pt) : "never"}</td></tr>; })}</tbody>
    </Wrap>
  );
}

export function WeightTable() {
  const as = CODES.map((c) => analyze(c));
  return (
    <Wrap cap="Number of failing Pauli errors of each weight. Weight is the number of qubits hit.">
      <thead><tr><th className={th}>Code</th>{[1, 2, 3, 4].map((w) => <th key={w} className={th}>Weight {w}</th>)}</tr></thead>
      <tbody>{CODES.map((c, i) => <tr key={c.id} className="border-t border-line"><td className="py-1.5 pr-3 text-ink-muted">{c.name}</td>{[1, 2, 3, 4].map((w) => <td key={w} className={td}>{as[i].A[w]} of {Math.round(binom(c.n, w) * Math.pow(3, w))}</td>)}</tr>)}</tbody>
    </Wrap>
  );
}
function binom(n: number, k: number) { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; }

export function CompareRatesTable() {
  const ps = [0.001, 0.01, 0.05];
  const as = CODES.map((c) => analyze(c));
  return (
    <Wrap cap="Logical error rate under depolarizing noise at three physical error rates, with perfect checks.">
      <thead><tr><th className={th}>Code</th>{ps.map((p) => <th key={p} className={th}>p = {p * 100}%</th>)}<th className={th}>Leading term</th></tr></thead>
      <tbody>
        <tr className="border-t border-line"><td className="py-1.5 pr-3 text-ink-muted">No code</td>{ps.map((p) => <td key={p} className={td}>{sci(p)}</td>)}<td className={td}>p</td></tr>
        {CODES.map((c, i) => { const l = leadingCoeff(as[i]); return <tr key={c.id} className="border-t border-line"><td className="py-1.5 pr-3 text-ink-muted">{c.name}</td>{ps.map((p) => <td key={p} className={td}>{sci(logicalError(as[i], p))}</td>)}<td className={td}>{l.count / Math.pow(3, l.w)}·p^{l.w}</td></tr>; })}
      </tbody>
    </Wrap>
  );
}

export function SteaneSyndromeTable() {
  const c = codeById("steane");
  const rows: { q: number; t: string }[] = [];
  for (let q = 0; q < 7; q++) for (const t of ["X", "Z"]) { const s = Array.from({ length: 7 }, (_, i) => (i === q ? t : "I")).join(""); rows.push({ q, t: s }); }
  const xs = rows.filter((r) => r.t.includes("X"));
  return (
    <Wrap cap="Steane code: the syndrome of a single X error on each qubit, read from the three Z-type checks (last three generators). Reading the bits as a binary number gives the position.">
      <thead><tr><th className={th}>Error</th><th className={th}>Z-checks</th><th className={th}>As binary</th><th className={th}>Qubit position</th></tr></thead>
      <tbody>{xs.map((r) => { const s = syndrome(c, parse(r.t)); const bits = [3, 4, 5].map((i) => (s >> i) & 1); const val = bits[2] * 1 + bits[1] * 2 + bits[0] * 4; return <tr key={r.t} className="border-t border-line"><td className={td}>{r.t}</td><td className={td}>{bits.join("")}</td><td className={td}>{val}</td><td className={td}>{r.q + 1}</td></tr>; })}</tbody>
    </Wrap>
  );
}

export function StabilizerListTable() {
  return (
    <Wrap cap="The stabilizer generators of each code. Each check is a product of Pauli operators; an error that anticommutes with it sets an alarm.">
      <thead><tr><th className={th}>Code</th><th className={th}>Generators</th></tr></thead>
      <tbody>{CODES.map((c) => <tr key={c.id} className="border-t border-line"><td className="py-1.5 pr-3 text-ink-muted align-top">{c.name}</td><td className={td}>{c.gens.join("  ")}</td></tr>)}</tbody>
    </Wrap>
  );
}

