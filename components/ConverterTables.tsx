import type { ReactNode } from "react";
import { examples } from "@/lib/content/circuitLibrary";
import { stats, circuit, H, CX, M, fmtAngle } from "@/lib/quantum/sim";
import { FRAMEWORKS, GATE_NAMES, exportCircuit, gateLine, bitOrder, type Framework } from "@/lib/quantum/convert";
import type { GateId } from "@/lib/quantum/sim";

const th = "py-1 pr-3 text-left text-xs text-ink-soft font-normal";
const td = "py-1.5 pr-3 font-mono text-xs text-ink-muted whitespace-nowrap";

function Wrap({ cap, children, min = 480 }: { cap: string; children: ReactNode; min?: number }) {
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm" style={{ minWidth: min }}>
        <caption className="text-left text-xs text-ink-soft pb-2">{cap}</caption>
        {children}
      </table>
    </div>
  );
}

const FW: Framework[] = ["qiskit", "cirq", "pennylane", "qasm2", "qasm3"];
const GATES: { id: GateId; q: number[] }[] = [
  { id: "H", q: [0] }, { id: "X", q: [0] }, { id: "Y", q: [0] }, { id: "Z", q: [0] }, { id: "S", q: [0] }, { id: "SDG", q: [0] }, { id: "T", q: [0] }, { id: "TDG", q: [0] },
  { id: "RX", q: [0] }, { id: "RY", q: [0] }, { id: "RZ", q: [0] }, { id: "CX", q: [0, 1] }, { id: "CZ", q: [0, 1] }, { id: "CP", q: [0, 1] }, { id: "SWAP", q: [0, 1] }, { id: "CCX", q: [0, 1, 2] },
];

export function CheatTable() {
  return (
    <Wrap cap="Every gate of the Circuit Builder in every target, with θ standing for an angle in radians." min={820}>
      <thead><tr><th className={th}>Gate</th>{FW.map((f) => <th key={f} className={th}>{FRAMEWORKS.find((x) => x.id === f)?.name}</th>)}</tr></thead>
      <tbody>{GATES.map((g) => <tr key={g.id} className="border-t border-line align-top"><td className="py-1.5 pr-3 text-xs text-ink">{GATE_NAMES[g.id]}</td>{FW.map((f) => <td key={f} className={td}>{gateLine(f, { id: g.id, qubits: g.q }, "θ")}</td>)}</tr>)}</tbody>
    </Wrap>
  );
}

export function BellCode({ fw }: { fw: Framework }) {
  const c = circuit(2, [[H(0)], [CX(0, 1)], [M(0), M(1)]]);
  return <pre className="rounded-xl border border-line bg-line/30 p-3 text-xs font-mono text-ink overflow-x-auto my-3">{exportCircuit(c, fw)}</pre>;
}
export function BellQiskit() { return <BellCode fw="qiskit" />; }
export function BellCirq() { return <BellCode fw="cirq" />; }
export function BellPennylane() { return <BellCode fw="pennylane" />; }
export function BellQasm3() { return <BellCode fw="qasm3" />; }

export function OrderTable() {
  const rows = ["100", "011", "110", "001"].map((b) => ({ b, o: bitOrder(b) }));
  return (
    <Wrap cap="The same outcome in each tool. This site lists qubit 0 first.">
      <thead><tr><th className={th}>Outcome here (q0 q1 q2)</th><th className={th}>Qiskit counts key</th><th className={th}>Cirq integer</th><th className={th}>PennyLane index</th></tr></thead>
      <tbody>{rows.map(({ b, o }) => <tr key={b} className="border-t border-line"><td className={td}>{b}</td><td className={td}>{o.qiskit}</td><td className={td}>{o.cirqInt}</td><td className={td}>{o.pennylaneIndex}</td></tr>)}</tbody>
    </Wrap>
  );
}

export function ExamplesTable() {
  return (
    <Wrap cap="The 13 example circuits in the Circuit Builder, with their size. Any of them can be loaded in the Convert tab." min={560}>
      <thead><tr><th className={th}>Circuit</th><th className={th}>Qubits</th><th className={th}>Gates</th><th className={th}>Two-qubit or larger</th><th className={th}>Depth</th></tr></thead>
      <tbody>{examples.map((e) => { const s = stats(e.circuit); return <tr key={e.slug} className="border-t border-line"><td className="py-1.5 pr-3 text-xs text-ink-muted">{e.title}</td><td className={td}>{e.qubits}</td><td className={td}>{s.gates}</td><td className={td}>{s.twoQ}</td><td className={td}>{s.depth}</td></tr>; })}</tbody>
    </Wrap>
  );
}

export function AnglesTable() {
  const angles = [Math.PI, Math.PI / 2, Math.PI / 3, Math.PI / 4, (3 * Math.PI) / 4, -Math.PI / 2, 0.5];
  return (
    <Wrap cap="How the converter writes angles, and the Cirq exponent used for the controlled-phase gate.">
      <thead><tr><th className={th}>Radians</th><th className={th}>Written as</th><th className={th}>Cirq CP</th></tr></thead>
      <tbody>{angles.map((a) => <tr key={a} className="border-t border-line"><td className={td}>{a.toFixed(6)}</td><td className={td}>{fmtAngle(a)}</td><td className={td}>{gateLine("cirq", { id: "CP", qubits: [0, 1], angle: a })}</td></tr>)}</tbody>
    </Wrap>
  );
}
