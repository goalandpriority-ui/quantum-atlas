// Circuit exporters (Qiskit, Cirq, PennyLane, OpenQASM 2 and 3) and an importer for OpenQASM 2 and simple Qiskit code.
// Pure text in, text out: nothing here talks to any quantum library.
import { Circuit, Op, GateId, GATE_ARITY, MAX_QUBITS, MAX_COLS, hasAngle, measuredQubits, fmtAngle } from "./sim";

export type Framework = "qiskit" | "cirq" | "pennylane" | "qasm2" | "qasm3";
export const FRAMEWORKS: { id: Framework; name: string; lang: string }[] = [
  { id: "qiskit", name: "Qiskit", lang: "Python" },
  { id: "cirq", name: "Cirq", lang: "Python" },
  { id: "pennylane", name: "PennyLane", lang: "Python" },
  { id: "qasm2", name: "OpenQASM 2.0", lang: "text" },
  { id: "qasm3", name: "OpenQASM 3.0", lang: "text" },
];

const PI = Math.PI;
// angle as a fraction of pi, for Cirq's gate exponents
function ratio(a: number): string {
  const r = a / PI;
  for (const d of [1, 2, 3, 4, 6, 8]) { const k = Math.round(r * d); if (Math.abs(r * d - k) < 1e-9) return d === 1 ? `${k}` : `${k}/${d}`; }
  return r.toFixed(6);
}

export const GATE_NAMES: Record<GateId, string> = {
  H: "Hadamard", X: "Pauli X", Y: "Pauli Y", Z: "Pauli Z", S: "S (quarter turn)", SDG: "S dagger", T: "T (eighth turn)", TDG: "T dagger",
  RX: "Rotation about X", RY: "Rotation about Y", RZ: "Rotation about Z", CX: "CNOT", CZ: "Controlled Z", CP: "Controlled phase", SWAP: "SWAP", CCX: "Toffoli", M: "Measurement",
};

const QISKIT: Record<GateId, string> = { H: "h", X: "x", Y: "y", Z: "z", S: "s", SDG: "sdg", T: "t", TDG: "tdg", RX: "rx", RY: "ry", RZ: "rz", CX: "cx", CZ: "cz", CP: "cp", SWAP: "swap", CCX: "ccx", M: "measure" };
const QASM2: Record<GateId, string> = { ...QISKIT, CP: "cu1" };
const QASM3: Record<GateId, string> = { ...QISKIT };
// OpenQASM 2.0's standard library (qelib1.inc) defines no swap gate.
export const QASM2_SWAP_DEF = "gate swap a, b { cx a, b; cx b, a; cx a, b; }";
const PL: Record<string, string> = { H: "Hadamard", X: "PauliX", Y: "PauliY", Z: "PauliZ", S: "S", T: "T", RX: "RX", RY: "RY", RZ: "RZ", CX: "CNOT", CZ: "CZ", CP: "ControlledPhaseShift", SWAP: "SWAP", CCX: "Toffoli" };
const CIRQ: Record<string, string> = { H: "H", X: "X", Y: "Y", Z: "Z", S: "S", T: "T", CX: "CNOT", CZ: "CZ", SWAP: "SWAP", CCX: "CCX" };

// One line of code for one gate. `theta` overrides the angle text (used by the cheat sheet).
export function gateLine(fw: Framework, op: Op, theta?: string): string {
  const q = op.qubits;
  const ang = theta ?? fmtAngle(op.angle ?? 0);
  switch (fw) {
    case "qiskit": return hasAngle(op.id) ? `qc.${QISKIT[op.id]}(${ang}, ${q.join(", ")})` : `qc.${QISKIT[op.id]}(${q.join(", ")})`;
    case "qasm2": case "qasm3": {
      const nm = (fw === "qasm2" ? QASM2 : QASM3)[op.id];
      const args = q.map((x) => `q[${x}]`).join(", ");
      return hasAngle(op.id) ? `${nm}(${ang}) ${args};` : `${nm} ${args};`;
    }
    case "pennylane": {
      if (op.id === "SDG") return `qml.adjoint(qml.S)(wires=${q[0]})`;
      if (op.id === "TDG") return `qml.adjoint(qml.T)(wires=${q[0]})`;
      const nm = PL[op.id];
      const w = q.length === 1 ? `wires=${q[0]}` : `wires=[${q.join(", ")}]`;
      return hasAngle(op.id) ? `qml.${nm}(${ang}, ${w})` : `qml.${nm}(${w})`;
    }
    case "cirq": {
      const a = q.map((x) => `q[${x}]`).join(", ");
      if (op.id === "SDG") return `cirq.S(${a}) ** -1`;
      if (op.id === "TDG") return `cirq.T(${a}) ** -1`;
      if (op.id === "RX" || op.id === "RY" || op.id === "RZ") return `cirq.${op.id.toLowerCase()}(${ang})(${a})`;
      if (op.id === "CP") { const e = theta !== undefined ? `${theta} / pi` : ratio(op.angle ?? 0); return e === "1" ? `cirq.CZ(${a})` : `cirq.CZ(${a}) ** (${e})`; }
      return `cirq.${CIRQ[op.id]}(${a})`;
    }
  }
}

function body(circ: Circuit): Op[] {
  const out: Op[] = [];
  circ.init.forEach((v, q) => { if (v && q < circ.n) out.push({ id: "X", qubits: [q] }); });
  for (const col of circ.cols) for (const op of col) if (op.id !== "M") out.push(op);
  return out;
}

export function exportCircuit(circ: Circuit, fw: Framework): string {
  const meas = measuredQubits(circ), ops = body(circ), n = circ.n;
  const hasM = circ.cols.some((c) => c.some((o) => o.id === "M"));
  const note = hasM ? "Measurements are moved to the end of the circuit." : "No measurement in the circuit, so every qubit is measured at the end.";
  const L: string[] = [];
  if (fw === "qiskit") {
    L.push("from qiskit import QuantumCircuit, transpile", "from qiskit_aer import AerSimulator", "from math import pi", "", `qc = QuantumCircuit(${n}, ${meas.length})`);
    ops.forEach((o) => L.push(gateLine(fw, o)));
    meas.forEach((q, k) => L.push(`qc.measure(${q}, ${k})`));
    L.push("", "sim = AerSimulator()", "counts = sim.run(transpile(qc, sim), shots=1000).result().get_counts()", "print(counts)", "", `# ${note}`, "# Qiskit writes bit strings with qubit 0 on the RIGHT. This site writes qubit 0 on the LEFT.");
  } else if (fw === "cirq") {
    L.push("import cirq", "from math import pi", "", `q = cirq.LineQubit.range(${n})`, "circuit = cirq.Circuit()");
    ops.forEach((o) => L.push(`circuit.append(${gateLine(fw, o)})`));
    L.push(`circuit.append(cirq.measure(${meas.map((x) => `q[${x}]`).join(", ")}, key="m"))`, "", "print(circuit)", "result = cirq.Simulator().run(circuit, repetitions=1000)", 'print(result.histogram(key="m"))', "", `# ${note}`, "# Cirq lists the first qubit first, like this site. The histogram keys are integers read with the first measured qubit as the most significant bit.");
  } else if (fw === "pennylane") {
    L.push("import pennylane as qml", "from math import pi", "", `dev = qml.device("default.qubit", wires=${n})`, "", "@qml.qnode(dev)", "def circuit():");
    ops.forEach((o) => L.push(`    ${gateLine(fw, o)}`));
    if (!ops.length) L.push("    pass");
    L.push(`    return qml.probs(wires=[${meas.join(", ")}])`, "", "print(circuit())", "", `# ${note}`, "# PennyLane returns exact probabilities in order of the integer value, first wire as the most significant bit, like this site.");
  } else if (fw === "qasm2") {
    L.push("OPENQASM 2.0;", 'include "qelib1.inc";');
    // qelib1.inc has no swap gate, so define it when the circuit uses one
    if (ops.some((o) => o.id === "SWAP")) L.push(QASM2_SWAP_DEF);
    L.push(`qreg q[${n}];`, `creg c[${meas.length}];`);
    ops.forEach((o) => L.push(gateLine(fw, o)));
    meas.forEach((q, k) => L.push(`measure q[${q}] -> c[${k}];`));
  } else {
    L.push("OPENQASM 3.0;", 'include "stdgates.inc";', `qubit[${n}] q;`, `bit[${meas.length}] c;`);
    ops.forEach((o) => L.push(gateLine(fw, o)));
    meas.forEach((q, k) => L.push(`c[${k}] = measure q[${q}];`));
  }
  return L.join("\n");
}

// ---------- text diagram ----------
export function diagram(circ: Circuit): string[] {
  const rows = Array.from({ length: circ.n }, (_, q) => `q${q}: ${circ.init[q] ? "|1⟩" : "|0⟩"}─`);
  const short: Record<string, string> = { H: "H", X: "X", Y: "Y", Z: "Z", S: "S", SDG: "S†", T: "T", TDG: "T†", RX: "Rx", RY: "Ry", RZ: "Rz", M: "M" };
  for (const col of circ.cols) {
    const cell = Array.from({ length: circ.n }, () => "──");
    for (const op of col) {
      const q = op.qubits, lo = Math.min(...q), hi = Math.max(...q);
      for (let i = lo + 1; i < hi; i++) cell[i] = "─┼";
      if (op.id === "CX") { cell[q[0]] = "─●"; cell[q[1]] = "─⊕"; }
      else if (op.id === "CZ") { cell[q[0]] = "─●"; cell[q[1]] = "─●"; }
      else if (op.id === "CP") { cell[q[0]] = "─●"; cell[q[1]] = "─P"; }
      else if (op.id === "SWAP") { cell[q[0]] = "─×"; cell[q[1]] = "─×"; }
      else if (op.id === "CCX") { cell[q[0]] = "─●"; cell[q[1]] = "─●"; cell[q[2]] = "─⊕"; }
      else cell[q[0]] = `─${short[op.id]}`.padEnd(2, "─").slice(0, 3);
    }
    cell.forEach((c, i) => (rows[i] += c.padEnd(3, "─")));
  }
  return rows.map((r) => r + "─");
}

// ---------- bit order demo ----------
export function bitOrder(bits: string) {
  const n = bits.length;
  const asInt = parseInt(bits, 2);
  return {
    site: bits,
    qiskit: bits.split("").reverse().join(""),
    cirqArray: `[${bits.split("").join(", ")}]`,
    cirqInt: asInt,
    pennylaneIndex: asInt,
    qasmCreg: `c[${n - 1}]…c[0] = ${bits.split("").reverse().join("")}`,
  };
}

// ---------- importer ----------
export type ParseResult = { ok: true; circuit: Circuit; source: "qasm2" | "qiskit"; warnings: string[] } | { ok: false; error: string };

function evalExpr(src: string): number {
  let i = 0; const s = src.replace(/\s+/g, "").replace(/np\.pi|math\.pi/g, "pi");
  const peek = () => s[i];
  function atom(): number {
    if (peek() === "(") { i++; const v = sum(); if (peek() !== ")") throw new Error("missing )"); i++; return v; }
    if (peek() === "-") { i++; return -atom(); }
    if (peek() === "+") { i++; return atom(); }
    if (s.startsWith("pi", i)) { i += 2; return PI; }
    const m = /^\d*\.?\d+(e[+-]?\d+)?/i.exec(s.slice(i));
    if (!m) throw new Error(`cannot read "${s.slice(i, i + 6)}"`);
    i += m[0].length; return parseFloat(m[0]);
  }
  function prod(): number { let v = atom(); while (peek() === "*" || peek() === "/") { const o = s[i++]; const r = atom(); v = o === "*" ? v * r : v / r; } return v; }
  function sum(): number { let v = prod(); while (peek() === "+" || peek() === "-") { const o = s[i++]; const r = prod(); v = o === "+" ? v + r : v - r; } return v; }
  const v = sum(); if (i !== s.length) throw new Error(`unexpected "${s.slice(i, i + 6)}"`); return v;
}

const BY_NAME: Record<string, GateId> = { h: "H", x: "X", y: "Y", z: "Z", s: "S", sdg: "SDG", t: "T", tdg: "TDG", rx: "RX", ry: "RY", rz: "RZ", cx: "CX", cnot: "CX", cz: "CZ", cp: "CP", cu1: "CP", swap: "SWAP", ccx: "CCX", toffoli: "CCX" };

function splitArgs(s: string): string[] {
  const out: string[] = []; let depth = 0, cur = "";
  for (const ch of s) { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "," && depth === 0) { out.push(cur.trim()); cur = ""; } else cur += ch; }
  if (cur.trim()) out.push(cur.trim()); return out;
}

export function parseCircuit(text: string): ParseResult {
  const warnings: string[] = [];
  // gate definitions: a swap definition is read as the standard SWAP, any other is left out with a warning
  const stripped = text.replace(/\/\/.*$/gm, "").replace(/#.*$/gm, "").replace(/\bgate\s+(\w+)[^{]*\{[^}]*\}/g, (_, nm: string) => {
    if (nm.toLowerCase() !== "swap") warnings.push(`Ignored the definition of gate “${nm}”`);
    return ";";
  });
  const lines = stripped.split(/;|\n/).map((l) => l.trim()).filter(Boolean);
  const isQiskit = !/OPENQASM/i.test(text) && /\.\s*(h|x|cx|measure|rx|ry|rz|cp)\s*\(/i.test(text);
  let n = 0;
  const flat: { id: GateId; qubits: number[]; angle?: number }[] = [];
  const err = (ln: string, m: string): ParseResult => ({ ok: false, error: `${m} in “${ln.slice(0, 60)}”` });
  try {
    for (const ln of lines) {
      if (isQiskit) {
        let m = /^\w+\s*=\s*QuantumCircuit\s*\(\s*(\d+)/.exec(ln);
        if (m) { n = Number(m[1]); continue; }
        m = /^\w+\.(\w+)\s*\((.*)\)$/.exec(ln);
        if (m) {
          const nm = m[1].toLowerCase();
          if (nm === "barrier") continue;
          const args = splitArgs(m[2]);
          if (nm === "measure") { flat.push({ id: "M", qubits: [Number(args[0])] }); continue; }
          const id = BY_NAME[nm];
          if (!id) return err(ln, `Unsupported gate “${nm}”`);
          if (hasAngle(id)) flat.push({ id, qubits: args.slice(1).map(Number), angle: evalExpr(args[0]) });
          else flat.push({ id, qubits: args.map(Number) });
          continue;
        }
        if (/^(from|import)\b/.test(ln) || ln === "") continue;
        warnings.push(`Ignored: ${ln.slice(0, 50)}`);
      } else {
        if (/^OPENQASM/i.test(ln) || /^include/i.test(ln) || /^barrier/i.test(ln)) continue;
        let m = /^qreg\s+\w+\[(\d+)\]$/.exec(ln);
        if (m) { n = Number(m[1]); continue; }
        if (/^creg\b/.test(ln)) continue;
        m = /^measure\s+\w+\[(\d+)\]\s*->\s*\w+\[\d+\]$/.exec(ln);
        if (m) { flat.push({ id: "M", qubits: [Number(m[1])] }); continue; }
        m = /^(\w+)\s*(?:\((.*)\))?\s+(.*)$/.exec(ln);
        if (!m) return err(ln, "Cannot read the line");
        const id = BY_NAME[m[1].toLowerCase()];
        if (!id) return err(ln, `Unsupported gate “${m[1]}”`);
        const qs = m[3].split(",").map((a) => { const r = /\[(\d+)\]/.exec(a); if (!r) throw new Error(`bad qubit “${a.trim()}”`); return Number(r[1]); });
        flat.push(hasAngle(id) ? { id, qubits: qs, angle: evalExpr(m[2] ?? "0") } : { id, qubits: qs });
      }
    }
  } catch (e) { return { ok: false, error: e instanceof Error ? e.message : "Could not parse" }; }
  if (n < 1) return { ok: false, error: "Could not find the number of qubits (a qreg line or QuantumCircuit(n))." };
  if (n > MAX_QUBITS) return { ok: false, error: `The lab supports up to ${MAX_QUBITS} qubits, this has ${n}.` };
  const last = new Array(n).fill(-1); const cols: Op[][] = [];
  for (const g of flat) {
    if (g.qubits.length !== GATE_ARITY[g.id]) return { ok: false, error: `${g.id} needs ${GATE_ARITY[g.id]} qubit(s).` };
    if (g.qubits.some((q) => !Number.isInteger(q) || q < 0 || q >= n)) return { ok: false, error: `Qubit index out of range for ${n} qubits.` };
    if (new Set(g.qubits).size !== g.qubits.length) return { ok: false, error: "A gate uses the same qubit twice." };
    const lo = Math.min(...g.qubits), hi = Math.max(...g.qubits);
    let c = Math.max(...g.qubits.map((q) => last[q])) + 1;
    // keep wires between the outer qubits free so the picture stays readable
    for (let i = lo; i <= hi; i++) c = Math.max(c, last[i] + 1);
    (cols[c] ??= []).push(g.angle !== undefined ? { id: g.id, qubits: g.qubits, angle: g.angle } : { id: g.id, qubits: g.qubits });
    for (let i = lo; i <= hi; i++) last[i] = c;
  }
  const packed = cols.filter(Boolean);
  if (!packed.length) return { ok: false, error: "No gates found." };
  if (packed.length > MAX_COLS) return { ok: false, error: `The lab shows up to ${MAX_COLS} columns, this needs ${packed.length}.` };
  return { ok: true, circuit: { n, init: new Array(n).fill(0), cols: packed }, source: isQiskit ? "qiskit" : "qasm2", warnings };
}
