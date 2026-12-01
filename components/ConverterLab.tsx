"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { examples } from "../lib/content/circuitLibrary";
import { simulate, probabilities, label, decodeCircuit, encodeCircuit, type Circuit } from "../lib/quantum/sim";
import { FRAMEWORKS, GATE_NAMES, exportCircuit, diagram, gateLine, bitOrder, parseCircuit, type Framework } from "../lib/quantum/convert";
import type { GateId } from "../lib/quantum/sim";

type Tab = "convert" | "import" | "cheat" | "order";
const TABS: { id: Tab; label: string }[] = [
  { id: "convert", label: "Convert a circuit" },
  { id: "import", label: "Paste code" },
  { id: "cheat", label: "Gate cheat sheet" },
  { id: "order", label: "Bit order" },
];
const SAMPLE = `OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
creg c[3];
h q[0];
cx q[0], q[1];
cx q[1], q[2];
measure q[0] -> c[0];
measure q[1] -> c[1];
measure q[2] -> c[2];`;

function codeFromInput(s: string): Circuit | null {
  const m = /[?&]c=([A-Za-z0-9_-]+)/.exec(s);
  return decodeCircuit((m ? m[1] : s).trim());
}

function Probs({ circ }: { circ: Circuit }) {
  const p = useMemo(() => probabilities(simulate(circ)), [circ]);
  const rows = p.map((x, i) => ({ k: label(i, circ.n), x })).filter((r) => r.x > 1e-9);
  return (
    <div className="rounded-xl border border-line p-3">
      <p className="text-xs text-ink-soft mb-2">Exact outcome chances, in this site’s order (qubit 0 on the left)</p>
      <div className="space-y-1">{rows.map((r) => <div key={r.k} className="flex items-center gap-2 text-xs font-mono"><span className="w-12">|{r.k}⟩</span><span className="h-2 rounded bg-quantum" style={{ width: `${Math.max(2, r.x * 140)}px` }} /><span className="text-ink-muted">{(r.x * 100).toFixed(1)}%</span></div>)}</div>
    </div>
  );
}

export default function ConverterLab() {
  const [tab, setTab] = useState<Tab>("convert");
  const [exIdx, setExIdx] = useState(0);
  const [fw, setFw] = useState<Framework>("qiskit");
  const [text, setText] = useState(SAMPLE);
  const [share, setShare] = useState("");
  const [custom, setCustom] = useState<Circuit | null>(null);
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const [bits, setBits] = useState("100");

  const circ: Circuit = custom ?? examples[exIdx].circuit;
  const code = useMemo(() => exportCircuit(circ, fw), [circ, fw]);
  const parsed = useMemo(() => parseCircuit(text), [text]);
  const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
  const copy = async (t: string) => { try { await navigator.clipboard.writeText(t); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { setCopied(false); } };
  const loadShare = () => { const c = codeFromInput(share); if (c) { setCustom(c); setMsg("Loaded your Circuit Builder circuit."); } else setMsg("That is not a valid Circuit Builder share code or link."); };

  const demo = bitOrder(bits.length ? bits : "0");
  const gates: { id: GateId; ops: number[] }[] = [
    { id: "H", ops: [0] }, { id: "X", ops: [0] }, { id: "Y", ops: [0] }, { id: "Z", ops: [0] }, { id: "S", ops: [0] }, { id: "SDG", ops: [0] }, { id: "T", ops: [0] }, { id: "TDG", ops: [0] },
    { id: "RX", ops: [0] }, { id: "RY", ops: [0] }, { id: "RZ", ops: [0] }, { id: "CX", ops: [0, 1] }, { id: "CZ", ops: [0, 1] }, { id: "CP", ops: [0, 1] }, { id: "SWAP", ops: [0, 1] }, { id: "CCX", ops: [0, 1, 2] },
  ];
  const fws: Framework[] = ["qiskit", "cirq", "pennylane", "qasm2", "qasm3"];

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>

      {tab === "convert" && (
        <div className="text-sm text-ink-muted">
          <div className="grid lg:grid-cols-2 gap-4 mb-4">
            <label className="flex flex-col gap-1 text-xs">Start from an example circuit
              <select className="rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink" value={custom ? -1 : exIdx} onChange={(e) => { setCustom(null); setMsg(""); setExIdx(Number(e.target.value)); }}>
                {custom && <option value={-1}>Your Circuit Builder circuit</option>}
                {examples.map((x, i) => <option key={x.slug} value={i}>{x.title}</option>)}
              </select>
            </label>
            <div className="flex flex-col gap-1 text-xs">Or paste a Circuit Builder share link or code
              <div className="flex gap-2"><input value={share} onChange={(e) => setShare(e.target.value)} className="flex-1 rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink" placeholder="…/circuit-builder?c=…" /><button className={btn} onClick={loadShare}>Load</button></div>
              {msg && <span className="text-ink-soft">{msg}</span>}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {FRAMEWORKS.map((f) => <button key={f.id} onClick={() => setFw(f.id)} className={`rounded-full px-3 py-1 text-xs border ${fw === f.id ? "border-quantum bg-quantum-50 text-ink" : "border-line hover:border-quantum"}`}>{f.name}</button>)}
          </div>
          <div className="grid lg:grid-cols-2 gap-4">
            <div>
              <pre className="rounded-xl border border-line bg-line/30 p-3 text-xs text-ink overflow-x-auto whitespace-pre font-mono min-h-[200px]" aria-label={`${fw} code`}>{code}</pre>
              <div className="flex items-center gap-2 mt-2"><button className={btn} onClick={() => copy(code)}>{copied ? "Copied" : "Copy code"}</button><span className="text-[11px] text-ink-soft">Generated text. See the note below the lab on what has been tested.</span></div>
            </div>
            <div className="grid gap-3 content-start">
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-ink-soft mb-2">The circuit</p><pre className="text-xs font-mono text-ink overflow-x-auto">{diagram(circ).join("\n")}</pre></div>
              <Probs circ={circ} />
            </div>
          </div>
        </div>
      )}

      {tab === "import" && (
        <div className="text-sm text-ink-muted">
          <p className="text-xs mb-2">Paste OpenQASM 2.0 or simple Qiskit code (QuantumCircuit(n), then qc.h(0), qc.cx(0, 1), qc.rx(pi/3, 0), qc.measure(0, 0) …). Up to 5 qubits and 16 columns.</p>
          <div className="grid lg:grid-cols-2 gap-4">
            <div>
              <textarea value={text} onChange={(e) => setText(e.target.value)} rows={12} spellCheck={false} className="w-full rounded-xl border border-line bg-surface p-3 text-xs font-mono text-ink" aria-label="Paste QASM or Qiskit code" />
              <div className="flex gap-2 mt-2"><button className={btn} onClick={() => setText(SAMPLE)}>Reset sample</button></div>
            </div>
            <div className="grid gap-3 content-start">
              {parsed.ok ? (
                <>
                  <div className="rounded-xl border border-quantum bg-quantum-50 p-3 text-xs"><p className="text-ink font-semibold">Read as {parsed.source === "qasm2" ? "OpenQASM 2.0" : "Qiskit"}: {parsed.circuit.n} qubits, {parsed.circuit.cols.length} columns.</p>{parsed.warnings.map((w) => <p key={w} className="text-ink-soft">{w}</p>)}</div>
                  <div className="rounded-xl border border-line p-3"><pre className="text-xs font-mono text-ink overflow-x-auto">{diagram(parsed.circuit).join("\n")}</pre></div>
                  <Probs circ={parsed.circuit} />
                  <div className="flex flex-wrap gap-2"><button className={btn} onClick={() => { setCustom(parsed.circuit); setTab("convert"); setMsg("Loaded from pasted code."); }}>Convert it to other frameworks</button><Link className={btn} href={`/circuit-builder?c=${encodeCircuit(parsed.circuit)}`}>Open in Circuit Builder</Link></div>
                </>
              ) : <div className="rounded-xl border border-line p-3 text-xs"><p className="text-ink font-semibold">Could not read it</p><p>{parsed.error}</p></div>}
            </div>
          </div>
        </div>
      )}

      {tab === "cheat" && (
        <div className="text-sm text-ink-muted">
          <p className="text-xs mb-2">Every gate of the Circuit Builder in every target. The code is produced by the same function as the Convert tab, with θ standing for an angle.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs min-w-[760px]">
              <thead className="text-ink-soft"><tr className="text-left"><th className="py-1 pr-3 font-normal">Gate</th>{fws.map((f) => <th key={f} className="pr-3 font-normal">{FRAMEWORKS.find((x) => x.id === f)?.name}</th>)}</tr></thead>
              <tbody>
                {gates.map((g) => (
                  <tr key={g.id} className="border-t border-line align-top">
                    <td className="py-1.5 pr-3 text-ink">{GATE_NAMES[g.id]}</td>
                    {fws.map((f) => <td key={f} className="pr-3 font-mono text-ink-muted whitespace-nowrap">{gateLine(f, { id: g.id, qubits: g.ops }, "θ")}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-ink-soft mt-2">Cirq has no built-in controlled-phase gate with an angle argument, so CP is written as a CZ raised to the power θ/π. The OpenQASM 2.0 name for it is cu1; OpenQASM 3.0 uses cp.</p>
        </div>
      )}

      {tab === "order" && (
        <div className="text-sm text-ink-muted">
          <p className="text-xs mb-3">The most common mistake when moving circuits between tools is the order of the bits. Type a result as this site writes it, qubit 0 first, and see how each tool shows the same outcome.</p>
          <label className="flex flex-col gap-1 text-xs max-w-xs mb-4">Outcome (qubit 0 first)<input value={bits} maxLength={5} onChange={(e) => setBits(e.target.value.replace(/[^01]/g, ""))} className="rounded-lg border border-line bg-surface px-2 py-1 font-mono text-sm text-ink" /></label>
          <table className="w-full text-xs">
            <tbody>
              <tr className="border-t border-line"><td className="py-1.5 pr-3 text-ink">This site</td><td className="font-mono text-ink">{demo.site}</td><td className="text-ink-soft">qubit 0 is the leftmost character</td></tr>
              <tr className="border-t border-line"><td className="py-1.5 pr-3 text-ink">Qiskit counts</td><td className="font-mono text-ink">{demo.qiskit}</td><td className="text-ink-soft">qubit 0 is the rightmost character</td></tr>
              <tr className="border-t border-line"><td className="py-1.5 pr-3 text-ink">OpenQASM classical register</td><td className="font-mono text-ink">{demo.qasmCreg}</td><td className="text-ink-soft">if qubit k is measured into c[k]</td></tr>
              <tr className="border-t border-line"><td className="py-1.5 pr-3 text-ink">Cirq measurement</td><td className="font-mono text-ink">{demo.cirqArray} → {demo.cirqInt}</td><td className="text-ink-soft">listed in the order measured; histogram key is the integer</td></tr>
              <tr className="border-t border-line"><td className="py-1.5 pr-3 text-ink">PennyLane probabilities</td><td className="font-mono text-ink">index {demo.pennylaneIndex}</td><td className="text-ink-soft">position in the probability array</td></tr>
            </tbody>
          </table>
          <p className="text-xs mt-3">If your counts look “mirrored”, reverse the bit string. This is the only difference between the tools that affects results; the circuits themselves are the same.</p>
        </div>
      )}
    </div>
  );
}
