import type { Reference } from "@/lib/content/gatesGuide";

export const CONVERTER_REVIEWED = "20 December 2026";

export type CSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "cheat" | "order" | "examples" | "angles" | "bellqiskit" | "bellcirq" | "bellpennylane" | "bellqasm3";
  code?: { title: string; code: string; note?: string }[];
};

export type ConverterGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: CSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "A. W. Cross, L. S. Bishop, J. A. Smolin and J. M. Gambetta, “Open quantum assembly language,” arXiv:1707.03429 (2017)", url: "https://arxiv.org/abs/1707.03429", note: "Read the abstract. OpenQASM 2: a text language for low-depth circuits with measurement, reset, feedback and gate subroutines." },
  { label: "A. W. Cross et al., “OpenQASM 3: A broader and deeper quantum assembly language,” ACM Transactions on Quantum Computing 3, 12 (2022), arXiv:2104.14722", url: "https://arxiv.org/abs/2104.14722", note: "Read the abstract. Classical control flow, external functions, timing and pulse control, and gate modifiers." },
  { label: "Qiskit documentation, “OpenQASM 2 (qiskit.qasm2)”", url: "https://quantum.cloud.ibm.com/docs/api/qiskit/qasm2", note: "Read the page. The reader’s qelib1.inc is exactly the language paper’s, and a strict mode follows the specification literally." },
  { label: "Qiskit documentation, “Bit-ordering in the Qiskit SDK”", url: "https://quantum.cloud.ibm.com/docs/guides/bit-ordering", note: "Read the guide. Little-endian: bit 0 is the rightmost and least significant bit." },
  { label: "Cirq reference, “cirq.CZPowGate”", url: "https://quantumai.google/reference/python/cirq/CZPowGate", note: "Read the reference. A gate that applies a phase to the |11⟩ state of two qubits, used here for the controlled phase." },
  { label: "PennyLane documentation, “Quantum operators”", url: "https://docs.pennylane.ai/en/stable/introduction/operations.html", note: "Read the list. The gate names the converter uses, including ControlledPhaseShift and adjoint." },
];

const X0_QISKIT = `from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator
from math import pi

qc = QuantumCircuit(3, 3)
qc.x(0)
qc.h(2)
qc.measure(0, 0)
qc.measure(1, 1)
qc.measure(2, 2)

sim = AerSimulator()
counts = sim.run(transpile(qc, sim), shots=1000).result().get_counts()
print(counts)

# No measurement in the circuit, so every qubit is measured at the end.
# Qiskit writes bit strings with qubit 0 on the RIGHT. This site writes qubit 0 on the LEFT.`;

const X0_CIRQ = `import cirq
from math import pi

q = cirq.LineQubit.range(3)
circuit = cirq.Circuit()
circuit.append(cirq.X(q[0]))
circuit.append(cirq.H(q[2]))
circuit.append(cirq.measure(q[0], q[1], q[2], key="m"))

print(circuit)
result = cirq.Simulator().run(circuit, repetitions=1000)
print(result.histogram(key="m"))

# No measurement in the circuit, so every qubit is measured at the end.
# Cirq lists the first qubit first, like this site. The histogram keys are integers read with the first measured qubit as the most significant bit.`;

const X0_PL = `import pennylane as qml
from math import pi

dev = qml.device("default.qubit", wires=3)

@qml.qnode(dev)
def circuit():
    qml.PauliX(wires=0)
    qml.Hadamard(wires=2)
    return qml.probs(wires=[0, 1, 2])

print(circuit())

# No measurement in the circuit, so every qubit is measured at the end.
# PennyLane returns exact probabilities in order of the integer value, first wire as the most significant bit, like this site.`;

const X0_QISKIT_OUT = `{'101': 504, '001': 496}`;

const X0_CIRQ_OUT = `0: ───X───M('m')───
          │
1: ───────M────────
          │
2: ───H───M────────
Counter({5: 504, 4: 496})`;

const X0_PL_OUT = `[0.  0.  0.  0.  0.5 0.5 0.  0. ]`;

const CHECK_LAB = `// Runs the converter's own exporters and importer outside the browser, for the 13 library circuits
// and 20 random circuits that use every gate, and records the exact outcome chances and final state to compare against.
import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
const files = [["lib/quantum", "sim"], ["lib/quantum", "convert"], ["lib/content", "circuitLibrary"]];
for (const [dir, f] of files) {
  let src = ts.transpileModule(fs.readFileSync(\`\${dir}/\${f}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "(\\.\\/|\\.\\.\\/quantum\\/|@\\/lib\\/quantum\\/)([a-zA-Z]+)"/g, 'from "./$2.mjs"');
  fs.writeFileSync(\`_chk/\${f}.mjs\`, src);
}
const S = await import(process.cwd() + "/_chk/sim.mjs");
const C = await import(process.cwd() + "/_chk/convert.mjs");
const L = await import(process.cwd() + "/_chk/circuitLibrary.mjs");
fs.rmSync("_chk", { recursive: true });

// exact chances of the measured qubits, this site's order (first measured qubit on the left)
function chances(circ) {
  const p = S.probabilities(S.simulate(circ)), n = circ.n, meas = S.measuredQubits(circ), out = {};
  p.forEach((v, i) => { const key = meas.map((q) => (i >> (n - 1 - q)) & 1).join(""); out[key] = (out[key] ?? 0) + v; });
  return out;
}
const rnd = S.mulberry32(2026);
const one = ["H", "X", "Y", "Z", "S", "SDG", "T", "TDG", "RX", "RY", "RZ"], two = ["CX", "CZ", "CP", "SWAP"];
const angles = [Math.PI / 3, -Math.PI / 2, 3 * Math.PI / 4, Math.PI / 8, 0.7123, 2.25];
function randomCircuit(i) {
  const n = 2 + (i % 4), cols = [];
  for (let c = 0; c < 10; c++) {
    const r = rnd(), qs = [...Array(n).keys()].sort(() => rnd() - 0.5);
    let op;
    if (n >= 3 && r < 0.12) op = { id: "CCX", qubits: qs.slice(0, 3) };
    else if (r < 0.45) { const id = two[Math.floor(rnd() * two.length)]; op = { id, qubits: qs.slice(0, 2) }; if (id === "CP") op.angle = angles[Math.floor(rnd() * angles.length)]; }
    else { const id = one[Math.floor(rnd() * one.length)]; op = { id, qubits: [qs[0]] }; if (["RX", "RY", "RZ"].includes(id)) op.angle = angles[Math.floor(rnd() * angles.length)]; }
    cols.push([op]);
  }
  if (i % 3 === 0) cols.push([{ id: "M", qubits: [n - 1] }], [{ id: "M", qubits: [0] }]);
  return S.circuit(n, cols, Array.from({ length: n }, (_, q) => (i % 2 === 1 && q === 0 ? 1 : 0)));
}
const cases = [...L.examples.map((e) => [e.slug, e.circuit]), ...Array.from({ length: 20 }, (_, i) => [\`random-\${i + 1}\`, randomCircuit(i)])];
const lab = [];
const used = new Set();
for (const [name, circ] of cases) {
  const ex = Object.fromEntries(C.FRAMEWORKS.map((fw) => [fw.id, C.exportCircuit(circ, fw.id)]));
  const back = ["qasm2", "qiskit"].map((fw) => { const r = C.parseCircuit(ex[fw]); return r.ok ? chances(r.circuit) : null; });
  const ch = chances(circ);
  const diff = back.map((b) => b ? Math.max(...Object.keys({ ...ch, ...b }).map((k) => Math.abs((ch[k] ?? 0) - (b[k] ?? 0)))) : null);
  circ.cols.forEach((col) => col.forEach((o) => used.add(o.id)));
  const st = S.simulate(circ);
  lab.push({ name, n: circ.n, measured: S.measuredQubits(circ), chances: ch, state: { re: [...st.re], im: [...st.im] }, exports: ex, builderQasm: S.toQasm(circ), roundtrip: diff });
  console.log(\`\${name.padEnd(28)} \${circ.n} qubits, \${circ.cols.length} columns, measured [\${S.measuredQubits(circ)}]; read back from OpenQASM 2.0 \${diff[0] === null ? "FAILED" : diff[0].toExponential(1)}, from Qiskit \${diff[1] === null ? "FAILED" : diff[1].toExponential(1)}\`);
}
console.log("gates used:", [...used].sort().join(" "));
console.log("== The Bell circuit, as exported");
const bell = lab.find((c) => c.name === "bell-state");
for (const fw of C.FRAMEWORKS) console.log(\`--- \${fw.name}\\n\${bell.exports[fw.id]}\`);
console.log("== Bit-order helper for 100:", JSON.stringify(C.bitOrder("100")));
fs.writeFileSync("lab.json", JSON.stringify(lab));
console.log("wrote lab.json");
`;

const CHECK_LAB_OUT = `superposition                1 qubits, 2 columns, measured [0]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
interference-hzh             1 qubits, 4 columns, measured [0]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
bell-state                   2 qubits, 3 columns, measured [0,1]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
ghz-state                    3 qubits, 4 columns, measured [0,1,2]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
swap-with-cnots              2 qubits, 4 columns, measured [0,1]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
toffoli-and-gate             3 qubits, 2 columns, measured [0,1,2]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
superdense-coding            2 qubits, 7 columns, measured [0,1]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
quantum-teleportation        3 qubits, 6 columns, measured [0,1,2]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
deutsch-jozsa                3 qubits, 5 columns, measured [0,1]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
bernstein-vazirani           4 qubits, 6 columns, measured [0,1,2]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
grover-two-qubits            2 qubits, 8 columns, measured [0,1]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
quantum-fourier-transform    3 qubits, 7 columns, measured [0,1,2]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-number-generator      3 qubits, 2 columns, measured [0,1,2]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-1                     2 qubits, 12 columns, measured [0,1]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-2                     3 qubits, 10 columns, measured [0,1,2]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-3                     4 qubits, 10 columns, measured [0,1,2,3]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-4                     5 qubits, 12 columns, measured [0,4]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-5                     2 qubits, 10 columns, measured [0,1]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-6                     3 qubits, 10 columns, measured [0,1,2]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-7                     4 qubits, 12 columns, measured [0,3]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-8                     5 qubits, 10 columns, measured [0,1,2,3,4]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-9                     2 qubits, 10 columns, measured [0,1]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-10                    3 qubits, 12 columns, measured [0,2]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-11                    4 qubits, 10 columns, measured [0,1,2,3]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-12                    5 qubits, 10 columns, measured [0,1,2,3,4]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-13                    2 qubits, 12 columns, measured [0,1]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-14                    3 qubits, 10 columns, measured [0,1,2]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-15                    4 qubits, 10 columns, measured [0,1,2,3]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-16                    5 qubits, 12 columns, measured [0,4]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-17                    2 qubits, 10 columns, measured [0,1]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-18                    3 qubits, 10 columns, measured [0,1,2]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-19                    4 qubits, 12 columns, measured [0,3]; read back from OpenQASM 2.0 0.0e+0, from Qiskit 0.0e+0
random-20                    5 qubits, 10 columns, measured [0,1,2,3,4]; read back from OpenQASM 2.0 3.3e-16, from Qiskit 3.3e-16
gates used: CCX CP CX CZ H M RX RY RZ S SDG SWAP T TDG X Y Z
== The Bell circuit, as exported
--- Qiskit
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator
from math import pi

qc = QuantumCircuit(2, 2)
qc.h(0)
qc.cx(0, 1)
qc.measure(0, 0)
qc.measure(1, 1)

sim = AerSimulator()
counts = sim.run(transpile(qc, sim), shots=1000).result().get_counts()
print(counts)

# Measurements are moved to the end of the circuit.
# Qiskit writes bit strings with qubit 0 on the RIGHT. This site writes qubit 0 on the LEFT.
--- Cirq
import cirq
from math import pi

q = cirq.LineQubit.range(2)
circuit = cirq.Circuit()
circuit.append(cirq.H(q[0]))
circuit.append(cirq.CNOT(q[0], q[1]))
circuit.append(cirq.measure(q[0], q[1], key="m"))

print(circuit)
result = cirq.Simulator().run(circuit, repetitions=1000)
print(result.histogram(key="m"))

# Measurements are moved to the end of the circuit.
# Cirq lists the first qubit first, like this site. The histogram keys are integers read with the first measured qubit as the most significant bit.
--- PennyLane
import pennylane as qml
from math import pi

dev = qml.device("default.qubit", wires=2)

@qml.qnode(dev)
def circuit():
    qml.Hadamard(wires=0)
    qml.CNOT(wires=[0, 1])
    return qml.probs(wires=[0, 1])

print(circuit())

# Measurements are moved to the end of the circuit.
# PennyLane returns exact probabilities in order of the integer value, first wire as the most significant bit, like this site.
--- OpenQASM 2.0
OPENQASM 2.0;
include "qelib1.inc";
qreg q[2];
creg c[2];
h q[0];
cx q[0], q[1];
measure q[0] -> c[0];
measure q[1] -> c[1];
--- OpenQASM 3.0
OPENQASM 3.0;
include "stdgates.inc";
qubit[2] q;
bit[2] c;
h q[0];
cx q[0], q[1];
c[0] = measure q[0];
c[1] = measure q[1];
== Bit-order helper for 100: {"site":"100","qiskit":"001","cirqArray":"[1, 0, 0]","cirqInt":4,"pennylaneIndex":4,"qasmCreg":"c[2]…c[0] = 001"}
wrote lab.json
`;

const CHECK_PY = `# Runs every exported program from the converter in the real libraries: Qiskit (with Aer), Cirq,
# PennyLane, and OpenQASM 2.0 and 3.0 read by Qiskit. Compares the exact outcome chances with the
# converter's own simulation, in this site's bit order (first measured qubit on the left).
import json, sys, io, contextlib, math
import numpy as np
import qiskit, cirq, pennylane as qml, qiskit_aer
from qiskit import qasm2, qasm3
from qiskit.quantum_info import Statevector

lab = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "lab.json"))
print(f"Qiskit {qiskit.__version__}, Qiskit Aer {qiskit_aer.__version__}, Cirq {cirq.__version__}, PennyLane {qml.__version__}")
def ok(name, cond):
    print(f"{name}: {'OK' if cond else 'FAIL'}"); assert cond, name

def run(code):
    env = {}
    with contextlib.redirect_stdout(io.StringIO()) as out:
        exec(code, env)
    return env, out.getvalue()
def from_qiskit_circuit(qc, meas):
    # exact chances of the measured qubits from a Qiskit circuit, reordered to this site's convention
    sv = Statevector(qc.remove_final_measurements(inplace=False))
    p = sv.probabilities_dict()
    out = {}
    for key, v in p.items():                      # Qiskit key: qubit 0 on the right
        k = "".join(key[::-1][q] for q in meas)
        out[k] = out.get(k, 0) + v
    return out
def tv(a, b): return max(abs(a.get(k, 0) - b.get(k, 0)) for k in set(a) | set(b))

worst = {"qiskit": 0, "cirq": 0, "pennylane": 0, "qasm2": 0, "qasm3": 0, "builder": 0}
state_worst = {"qiskit": 0, "cirq": 0, "pennylane": 0, "qasm2": 0, "qasm3": 0}
for c in lab:
    meas, n, ref = c["measured"], c["n"], c["chances"]
    got = {}
    env, out = run(c["exports"]["qiskit"])
    got["qiskit"] = from_qiskit_circuit(env["qc"], meas)
    shots = env["counts"]; assert sum(shots.values()) == 1000
    env, out = run(c["exports"]["cirq"])
    circ = env["circuit"]
    psi = cirq.Simulator().simulate(cirq.drop_terminal_measurements(circ), qubit_order=env["q"]).final_state_vector
    pr = np.abs(psi) ** 2; got["cirq"] = {}
    for i, v in enumerate(pr):
        k = "".join(str((i >> (n - 1 - qq)) & 1) for qq in meas); got["cirq"][k] = got["cirq"].get(k, 0) + float(v)
    assert sum(env["result"].histogram(key="m").values()) == 1000
    env, out = run(c["exports"]["pennylane"])
    probs = np.array(env["circuit"]())
    got["pennylane"] = {format(i, f"0{len(meas)}b"): float(v) for i, v in enumerate(probs)}
    got["qasm2"] = from_qiskit_circuit(qasm2.loads(c["exports"]["qasm2"]), meas)
    got["qasm3"] = from_qiskit_circuit(qasm3.loads(c["exports"]["qasm3"]), meas)
    got["builder"] = from_qiskit_circuit(qasm2.loads(c["builderQasm"]), meas)  # the Circuit Builder's own OpenQASM export
    # full final states, up to a global phase: catches phase errors that outcome chances cannot show
    ref_state = np.array(c["state"]["re"]) + 1j * np.array(c["state"]["im"])
    def overlap(v): return abs(np.vdot(ref_state, v))
    rev = [int(format(i, f"0{n}b")[::-1], 2) for i in range(2 ** n)]
    states = {
        "qiskit": Statevector(run(c["exports"]["qiskit"])[0]["qc"].remove_final_measurements(inplace=False)).data[rev],
        "cirq": psi.astype(complex),
        "pennylane": qml.matrix(run(c["exports"]["pennylane"])[0]["circuit"], wire_order=list(range(n)))()[:, 0],
        "qasm2": Statevector(qasm2.loads(c["exports"]["qasm2"]).remove_final_measurements(inplace=False)).data[rev],
        "qasm3": Statevector(qasm3.loads(c["exports"]["qasm3"]).remove_final_measurements(inplace=False)).data[rev],
    }
    for fw, v in states.items(): state_worst[fw] = max(state_worst[fw], 1 - overlap(v))
    assert all(1 - overlap(v) < 1e-6 for v in states.values()), (c["name"], {fw: 1 - overlap(v) for fw, v in states.items()})
    d = {fw: tv(ref, got[fw]) for fw in got}
    for fw in d: worst[fw] = max(worst[fw], d[fw])
    ok(f"{c['name']:<28} " + "  ".join(f"{fw} {d[fw]:.0e}" for fw in d), all(v < 1e-5 for v in d.values()))
print("largest difference from the converter's own chances: " + ", ".join(f"{fw} {v:.1e}" for fw, v in worst.items()))
print("final states, 1 minus the overlap with the converter's state (global phase ignored): " + ", ".join(f"{fw} {v:.0e}" for fw, v in state_worst.items()))
ok("every exported program builds the same final state, not only the same outcome chances", max(state_worst.values()) < 1e-6)
ok("every exported program runs and gives the converter's chances (Cirq simulates in single precision, hence its differences of about 10^-7)", max(worst.values()) < 1e-5)
ok("the converter's importer read back its own OpenQASM 2.0 and Qiskit output for every circuit", all(r is not None and r < 1e-12 for c in lab for r in c["roundtrip"]))

print("== What the Bell programs print when run as they are (Qiskit and Cirq sample 1000 shots, so their counts vary)")
bell = next(c for c in lab if c["name"] == "bell-state")
for fw in ("qiskit", "cirq", "pennylane"):
    env, out = run(bell["exports"][fw])
    print(f"--- {fw}\\n{out.rstrip()}")
print("== Bit order, checked in each library with an X on qubit 0 of three")
qc = qiskit.QuantumCircuit(3); qc.x(0)
qk = list(Statevector(qc).probabilities_dict())[0]
q3 = cirq.LineQubit.range(3); cr = cirq.Simulator().simulate(cirq.Circuit(cirq.X(q3[0])), qubit_order=q3).final_state_vector
ci = format(int(np.argmax(np.abs(cr))), "03b")
dev = qml.device("default.qubit", wires=3)
@qml.qnode(dev)
def f():
    qml.PauliX(wires=0); return qml.probs(wires=[0, 1, 2])
pl = format(int(np.argmax(f())), "03b")
ok(f"Qiskit prints {qk}, Cirq's state index reads {ci}, PennyLane's probability index reads {pl}", qk == "001" and ci == "100" and pl == "100")
print("ALL CHECKS PASSED")
`;

const CHECK_PY_OUT = `Qiskit 2.6.3, Qiskit Aer 0.18.4, Cirq 1.8.0, PennyLane 0.45.1
superposition                qiskit 2e-16  cirq 3e-08  pennylane 2e-16  qasm2 2e-16  qasm3 2e-16  builder 2e-16: OK
interference-hzh             qiskit 9e-16  cirq 4e-16  pennylane 9e-16  qasm2 9e-16  qasm3 9e-16  builder 9e-16: OK
bell-state                   qiskit 2e-16  cirq 3e-08  pennylane 2e-16  qasm2 2e-16  qasm3 2e-16  builder 2e-16: OK
ghz-state                    qiskit 2e-16  cirq 3e-08  pennylane 2e-16  qasm2 2e-16  qasm3 2e-16  builder 2e-16: OK
swap-with-cnots              qiskit 0e+00  cirq 0e+00  pennylane 0e+00  qasm2 0e+00  qasm3 0e+00  builder 0e+00: OK
toffoli-and-gate             qiskit 0e+00  cirq 0e+00  pennylane 0e+00  qasm2 0e+00  qasm3 0e+00  builder 0e+00: OK
superdense-coding            qiskit 9e-16  cirq 4e-16  pennylane 9e-16  qasm2 9e-16  qasm3 9e-16  builder 9e-16: OK
quantum-teleportation        qiskit 2e-16  cirq 3e-08  pennylane 2e-16  qasm2 2e-16  qasm3 2e-16  builder 2e-16: OK
deutsch-jozsa                qiskit 1e-15  cirq 2e-07  pennylane 1e-15  qasm2 1e-15  qasm3 1e-15  builder 1e-15: OK
bernstein-vazirani           qiskit 2e-15  cirq 2e-07  pennylane 2e-15  qasm2 2e-15  qasm3 2e-15  builder 2e-15: OK
grover-two-qubits            qiskit 1e-15  cirq 2e-07  pennylane 1e-15  qasm2 1e-15  qasm3 1e-15  builder 1e-15: OK
quantum-fourier-transform    qiskit 1e-16  cirq 2e-08  pennylane 1e-16  qasm2 1e-16  qasm3 1e-16  builder 1e-16: OK
random-number-generator      qiskit 1e-16  cirq 2e-08  pennylane 1e-16  qasm2 1e-16  qasm3 1e-16  builder 1e-16: OK
random-1                     qiskit 0e+00  cirq 3e-08  pennylane 0e+00  qasm2 0e+00  qasm3 0e+00  builder 0e+00: OK
random-2                     qiskit 5e-16  cirq 2e-07  pennylane 2e-16  qasm2 5e-16  qasm3 5e-16  builder 5e-16: OK
random-3                     qiskit 0e+00  cirq 1e-16  pennylane 0e+00  qasm2 0e+00  qasm3 0e+00  builder 0e+00: OK
random-4                     qiskit 2e-16  cirq 4e-08  pennylane 2e-16  qasm2 2e-16  qasm3 2e-16  builder 2e-16: OK
random-5                     qiskit 0e+00  cirq 9e-08  pennylane 0e+00  qasm2 0e+00  qasm3 0e+00  builder 0e+00: OK
random-6                     qiskit 2e-16  cirq 2e-07  pennylane 0e+00  qasm2 2e-16  qasm3 2e-16  builder 2e-16: OK
random-7                     qiskit 0e+00  cirq 2e-08  pennylane 0e+00  qasm2 0e+00  qasm3 0e+00  builder 0e+00: OK
random-8                     qiskit 0e+00  cirq 2e-07  pennylane 0e+00  qasm2 0e+00  qasm3 0e+00  builder 0e+00: OK
random-9                     qiskit 0e+00  cirq 0e+00  pennylane 0e+00  qasm2 0e+00  qasm3 0e+00  builder 0e+00: OK
random-10                    qiskit 2e-16  cirq 3e-08  pennylane 1e-16  qasm2 2e-16  qasm3 2e-16  builder 2e-16: OK
random-11                    qiskit 2e-16  cirq 3e-08  pennylane 2e-16  qasm2 2e-16  qasm3 2e-16  builder 2e-16: OK
random-12                    qiskit 0e+00  cirq 1e-07  pennylane 0e+00  qasm2 0e+00  qasm3 0e+00  builder 0e+00: OK
random-13                    qiskit 1e-16  cirq 6e-08  pennylane 1e-16  qasm2 1e-16  qasm3 1e-16  builder 1e-16: OK
random-14                    qiskit 6e-17  cirq 5e-08  pennylane 1e-16  qasm2 6e-17  qasm3 6e-17  builder 6e-17: OK
random-15                    qiskit 2e-16  cirq 4e-08  pennylane 2e-16  qasm2 2e-16  qasm3 2e-16  builder 2e-16: OK
random-16                    qiskit 0e+00  cirq 3e-08  pennylane 0e+00  qasm2 0e+00  qasm3 0e+00  builder 0e+00: OK
random-17                    qiskit 1e-16  cirq 8e-08  pennylane 4e-17  qasm2 1e-16  qasm3 1e-16  builder 1e-16: OK
random-18                    qiskit 0e+00  cirq 7e-08  pennylane 0e+00  qasm2 0e+00  qasm3 0e+00  builder 0e+00: OK
random-19                    qiskit 1e-16  cirq 1e-07  pennylane 0e+00  qasm2 1e-16  qasm3 1e-16  builder 1e-16: OK
random-20                    qiskit 1e-16  cirq 2e-07  pennylane 0e+00  qasm2 1e-16  qasm3 1e-16  builder 1e-16: OK
largest difference from the converter's own chances: qiskit 1.6e-15, cirq 2.4e-07, pennylane 1.6e-15, qasm2 1.6e-15, qasm3 1.6e-15, builder 1.6e-15
final states, 1 minus the overlap with the converter's state (global phase ignored): qiskit 3e-16, cirq 2e-07, pennylane 3e-16, qasm2 3e-16, qasm3 3e-16
every exported program builds the same final state, not only the same outcome chances: OK
every exported program runs and gives the converter's chances (Cirq simulates in single precision, hence its differences of about 10^-7): OK
the converter's importer read back its own OpenQASM 2.0 and Qiskit output for every circuit: OK
== What the Bell programs print when run as they are (Qiskit and Cirq sample 1000 shots, so their counts vary)
--- qiskit
{'00': 471, '11': 529}
--- cirq
0: ───H───@───M('m')───
          │   │
1: ───────X───M────────
Counter({3: 503, 0: 497})
--- pennylane
[0.5 0.  0.  0.5]
== Bit order, checked in each library with an X on qubit 0 of three
Qiskit prints 001, Cirq's state index reads 100, PennyLane's probability index reads 100: OK
ALL CHECKS PASSED
`;

export const guides: ConverterGuide[] = [
  {
    slug: "why-convert-between-quantum-frameworks",
    title: "Why convert circuits between Qiskit, Cirq and PennyLane?",
    summary: "The same circuit can be written in several software kits. Why you might want to move between them, and what stays the same.",
    minutes: 6,
    sections: [
      {
        h: "Three kits, one idea",
        p: ["A quantum circuit is a list of gates on numbered qubits. Several open-source libraries let you write and run such circuits in Python. Qiskit comes from IBM, Cirq from Google and PennyLane from Xanadu. Each has its own style and its own strengths, and each can target simulators and some real devices. The gates themselves are the same mathematical objects in all of them."],
      },
      {
        h: "Reasons to switch",
        list: [
          "A tutorial or paper uses one kit and you use another.",
          "You want to run on a device that one kit supports and another does not.",
          "You want a feature that is stronger in one kit, such as automatic differentiation of circuit parameters in PennyLane.",
          "You are comparing how different simulators handle the same circuit.",
        ],
      },
      {
        h: "What the converter does",
        p: ["It takes a circuit from the Circuit Builder, an example, a share link, or pasted OpenQASM 2.0 or simple Qiskit code, and writes the same circuit as code for Qiskit, Cirq, PennyLane, OpenQASM 2.0 and OpenQASM 3.0. It also shows the exact outcome chances, so you know what the circuit should do before you run it elsewhere."],
        callout: "The converter produces text. It does not import or run Qiskit, Cirq or PennyLane. The guide on checking a conversion lists what has been verified.",
      },
    ],
    tryIt: [{ label: "Convert a circuit tab", href: "/quantum-circuit-converter" }, { label: "Frameworks overview", href: "/frameworks" }],
    faq: [
      { q: "Which framework should a beginner use?", a: "Any of them will teach the same ideas. Pick the one used by the course or documentation you follow. The Frameworks page compares them." },
      { q: "Will the circuit behave the same everywhere?", a: "In an ideal simulator, yes, apart from the bit-order convention. On real hardware, compilation and noise change the result." },
      { q: "Is OpenQASM a framework?", a: "No, it is a text format for circuits that many tools can read and write." },
    ],
    related: ["qubit-order-and-bit-strings", "openqasm-2-and-3-explained"],
  },
  {
    slug: "qubit-order-and-bit-strings",
    title: "Qubit order and bit strings: the mistake that mirrors your results",
    summary: "Qiskit writes qubit 0 on the right, this site and Cirq write it on the left. How to read results correctly in each.",
    minutes: 7,
    sections: [
      {
        h: "Two conventions",
        p: ["A result such as “100” can mean “qubit 0 is 1” or “qubit 2 is 1”, depending on the tool. This site, Cirq and PennyLane list qubit 0 first, so the first character is qubit 0, a convention called big-endian. Qiskit lists qubit 0 last, called little-endian, so the same physical outcome appears reversed."],
        table: "order",
      },
      {
        h: "Where it bites",
        list: [
          "Counts dictionaries in Qiskit have keys with qubit 0 on the right.",
          "A circuit with an X on qubit 0 only gives “001” in Qiskit and “100” here and in Cirq.",
          "Matrices for multi-qubit gates are written with the other ordering in Qiskit, which matters if you compare unitaries.",
        ],
      },
      {
        h: "A simple check",
        p: ["Build a circuit with a single X gate on qubit 0. Run it. If the printed result has the 1 on the left, the tool is big-endian. If it has the 1 on the right, it is little-endian. The Bit order tab of the lab lets you convert any outcome by hand."],
      },
      {
        h: "What the converter does about it",
        p: ["It does not change the circuit. Gate-for-gate the circuit is identical, and the code comment in the Qiskit output reminds you to reverse the strings. Every probability table in the lab uses this site’s order."],
      },
    ],
    tryIt: [{ label: "Bit order tab", href: "/quantum-circuit-converter" }],
    faq: [
      { q: "Is one convention correct?", a: "Neither is. They are conventions. Each is consistent within its own tool." },
      { q: "Why did Qiskit choose little-endian?", a: "Qiskit’s guide to bit ordering, in the sources, explains that bit 0 is the least significant bit, as in an ordinary binary number, so each bit’s value is 2 to the power of its qubit index." },
      { q: "Does it affect the physics?", a: "No. Only the labels on the outcomes change." },
    ],
    related: ["gates-and-angles-across-frameworks", "checking-that-a-conversion-is-correct"],
  },
  {
    slug: "gates-and-angles-across-frameworks",
    title: "Gates and angles across frameworks",
    summary: "Names, argument order and angle conventions for the 16 gates of the Circuit Builder, in five targets.",
    minutes: 8,
    sections: [
      {
        h: "The full table",
        p: ["Each row is one gate. The code in each cell is generated by the converter, so it is exactly what the Convert tab writes."],
        table: "cheat",
      },
      {
        h: "Rotation conventions",
        p: ["The rotation gates RX, RY and RZ of θ are defined the same way in all five targets: RX(θ) = exp(−iθX/2), and likewise for Y and Z. The angle is in radians. The converter writes common angles as fractions of pi, such as pi/3."],
        table: "angles",
      },
      {
        h: "The controlled-phase gate",
        p: ["Controlled phase applies a phase e^(iθ) to the state where both qubits are 1. In Qiskit it is cp, in OpenQASM 3.0 cp, in OpenQASM 2.0 cu1 and in PennyLane ControlledPhaseShift. Cirq expresses it as a CZ raised to the power θ/π, because CZ is the case θ = π."],
      },
      {
        h: "Daggers",
        p: ["S† and T† are single gates in Qiskit and OpenQASM (sdg, tdg). In PennyLane they are written with qml.adjoint, and in Cirq as the gate raised to the power −1."],
      },
      {
        h: "Global phase",
        callout: "RZ(θ) and a phase gate differ by a global phase. Global phase cannot be observed in measurements, so the outcome chances are identical, but a tool that prints the state vector may show a different overall phase.",
      },
    ],
    tryIt: [{ label: "Gate cheat sheet tab", href: "/quantum-circuit-converter" }, { label: "Circuit Builder gate reference", href: "/circuit-builder/gates" }],
    faq: [
      { q: "Why is there no Toffoli in some tutorials?", a: "It decomposes into smaller gates, and some tools do so automatically. The converter keeps it as one gate." },
      { q: "Do all tools support CCX?", a: "All five targets have a three-qubit Toffoli gate. Real hardware usually compiles it into one- and two-qubit gates." },
      { q: "Are the angle names always the same?", a: "The names differ (cp, cu1, ControlledPhaseShift) but the meaning is the same. Check the documentation of the version you use." },
    ],
    related: ["qubit-order-and-bit-strings", "converting-a-bell-circuit-line-by-line"],
  },
  {
    slug: "openqasm-2-and-3-explained",
    title: "OpenQASM 2.0 and 3.0: the common text format",
    summary: "What OpenQASM is, how version 3 differs from version 2, and what the converter writes in each.",
    minutes: 7,
    sections: [
      {
        h: "What it is",
        p: ["OpenQASM is a plain-text language for describing circuits. A file declares qubits and classical bits, lists gates one per line, and ends with measurements. Because it is only text, many tools can read and write it, which makes it a common meeting point between frameworks."],
      },
      {
        h: "Version 2.0",
        list: [
          "Header OPENQASM 2.0; and an include of qelib1.inc, which defines the standard gates. It has no swap gate, so the converter defines one in a single line, from three CNOTs, whenever the circuit uses it.",
          "qreg q[3]; and creg c[3]; declare registers.",
          "Gates look like h q[0]; and cx q[0], q[1];",
          "Measurement is written measure q[0] -> c[0];",
          "The controlled-phase gate is called cu1.",
        ],
      },
      {
        h: "Version 3.0",
        list: [
          "Header OPENQASM 3.0; and include stdgates.inc.",
          "Declarations are qubit[3] q; and bit[3] c;",
          "Measurement is written c[0] = measure q[0];",
          "The controlled-phase gate is called cp.",
          "The language adds classical control flow and timing, which the converter does not use.",
        ],
      },
      {
        h: "What the importer reads",
        p: ["The Paste code tab reads OpenQASM 2.0 with these gates: h, x, y, z, s, sdg, t, tdg, rx, ry, rz, cx, cz, cu1 or cp, swap, ccx, plus measure and barrier. It reads a definition of swap as the standard SWAP, and ignores any other gate definition with a warning. It does not read loops, conditionals or version 3. It tells you which line it cannot read."],
        callout: "Angles may be written as numbers, pi, and the operations + − × ÷ with brackets, for example 3*pi/4.",
      },
    ],
    tryIt: [{ label: "Paste code tab", href: "/quantum-circuit-converter" }],
    faq: [
      { q: "Which version should I use?", a: "Use the one your target tool reads. Version 2.0 is read by the widest range of older tools, and version 3.0 is the current language." },
      { q: "Can I paste QASM from IBM Quantum or another site?", a: "If it uses only the gates above and at most 5 qubits, yes. Larger circuits are outside the lab’s limits." },
      { q: "Are barriers kept?", a: "They are ignored on import. The Qiskit export of the Circuit Builder inserts its own." },
    ],
    related: ["gates-and-angles-across-frameworks", "checking-that-a-conversion-is-correct"],
  },
  {
    slug: "converting-a-bell-circuit-line-by-line",
    title: "Converting a Bell circuit, line by line",
    summary: "The two-qubit circuit that creates entanglement, written in all five targets and compared.",
    minutes: 7,
    sections: [
      {
        h: "The circuit",
        p: ["A Hadamard on qubit 0, a CNOT from qubit 0 to qubit 1, then measurement of both. It produces 00 and 11 with probability 50 percent each."],
      },
      { h: "Qiskit", table: "bellqiskit" },
      { h: "Cirq", table: "bellcirq" },
      { h: "PennyLane", table: "bellpennylane" },
      { h: "OpenQASM 3.0", table: "bellqasm3" },
      {
        h: "What to notice",
        list: [
          "Qiskit builds a circuit object with methods and creates classical bits to receive measurements.",
          "Cirq builds a list of operations on named qubits and measures into a keyed result.",
          "PennyLane writes the circuit as a Python function, and returns exact probabilities and not shots.",
          "OpenQASM is the same list of gates as plain text.",
        ],
      },
    ],
    tryIt: [{ label: "Convert a circuit tab: choose “Bell state: your first entangled pair”", href: "/quantum-circuit-converter" }, { label: "Circuit Builder examples", href: "/circuit-builder/examples" }],
    faq: [
      { q: "Why does PennyLane have no measurement lines?", a: "It returns the probability vector of the chosen wires directly, so no sampling is involved unless you request shots." },
      { q: "Will Qiskit give exactly 50-50?", a: "With 1000 shots the counts vary around 500 each. The exact chances are 50 percent." },
      { q: "Is the order 00 and 11 the same in every tool?", a: "Yes for this circuit, because both bits are equal. Try an asymmetric circuit to see the order difference." },
    ],
    related: ["gates-and-angles-across-frameworks", "measurement-and-simulation-differences"],
  },
  {
    slug: "measurement-and-simulation-differences",
    title: "Measurement and simulation: shots, probabilities and mid-circuit readouts",
    summary: "The converter moves measurements to the end and treats unmeasured circuits in a specific way. Here is what that means for results.",
    minutes: 7,
    sections: [
      {
        h: "Shots versus exact chances",
        p: ["Real devices and shot-based simulators give a finite sample, so counts wobble. A state-vector simulator can return exact probabilities. The lab shows exact chances. The Qiskit and Cirq code samples 1000 shots, so expect small differences. PennyLane’s default returns exact probabilities."],
      },
      {
        h: "Where measurements go",
        p: ["The Circuit Builder lets you place a measurement in the middle of a circuit, but its simulator measures all marked qubits at the end. The converter does the same and puts all measurements after the last gate, with a comment saying so. For circuits that do not reuse a qubit after measuring it, this changes nothing."],
      },
      {
        h: "Circuits with no measurement",
        p: ["If a circuit has no measurement gate, the converter measures every qubit, so the code produces output when run. The lab’s probability panel shows the same thing."],
      },
      {
        h: "Initial states",
        p: ["The Circuit Builder lets you start a qubit in |1⟩. The converter writes that as an X gate at the start, which is equivalent and works in every target."],
        callout: "Circuits that measure a qubit and then keep using it, or classical control driven by results, are outside what the converter and the importer handle.",
      },
    ],
    tryIt: [{ label: "Convert a circuit tab", href: "/quantum-circuit-converter" }],
    faq: [
      { q: "Why do my Qiskit counts not match the lab exactly?", a: "Shot noise. Increase the number of shots, or compare to the exact probabilities." },
      { q: "Can I run a circuit with a mid-circuit measurement?", a: "Not through this converter. Real frameworks support it, but the lab’s simulator does not." },
      { q: "Does the converter add noise?", a: "No. All code describes an ideal circuit." },
    ],
    related: ["checking-that-a-conversion-is-correct", "from-circuit-builder-to-real-hardware"],
  },
  {
    slug: "checking-that-a-conversion-is-correct",
    title: "Checking that a conversion is correct",
    summary: "How to verify that the same circuit gives the same answer in two tools, and what the lab has and has not tested.",
    minutes: 8,
    sections: [
      {
        h: "What was tested here",
        list: [
          "All 13 example circuits and 20 random circuits using every gate were exported to all five targets. Every program was run in its real library, Qiskit 2.6 with Aer 0.18, Cirq 1.8 and PennyLane 0.45, and both OpenQASM texts were read by Qiskit’s readers. The outcome chances matched the converter’s to about 10⁻¹⁵, or 10⁻⁷ in Cirq’s single-precision simulator.",
          "The angle reader was tested on expressions like 3*pi/4, −pi/2, (pi+pi)/4 and plain decimals.",
          "The run found one bug: OpenQASM 2.0 output with a SWAP was rejected by a standard reader, because qelib1.inc has no swap. The exporters now define it, and the checking guide prints both scripts and their output.",
        ],
        callout: "The run used the library versions above, in December 2026. Gate names and signatures change across releases, so if a newer version complains, check its documentation for the new name.",
      },
      {
        h: "A method for you",
        list: [
          "Compute the exact outcome chances in the lab.",
          "Run the converted code in your tool with a state-vector or exact-probability option if it has one.",
          "Convert the tool’s bit strings to this site’s order using the Bit order tab.",
          "Compare. Differences below shot noise are expected, and larger ones point to a conversion problem.",
        ],
      },
      {
        h: "The sizes of the examples",
        p: ["These are the circuits the conversion was tested on."],
        table: "examples",
      },
      {
        h: "Common causes of a mismatch",
        list: ["Reversed bit order.", "A rotation angle in degrees where radians are expected.", "A CZ-power exponent entered as θ instead of θ/π in Cirq.", "Measuring into classical bits in a different order."],
      },
    ],
    tryIt: [{ label: "Paste code tab: read your own circuit back", href: "/quantum-circuit-converter" }],
    faq: [
      { q: "Is a matching probability table proof of equal circuits?", a: "No. Different circuits can have the same output chances. It is a good sanity check, not a proof." },
      { q: "Should I compare state vectors?", a: "If your tool offers them, yes, but remember global phase and bit order may differ." },
      { q: "What if the code fails to run?", a: "Check the installed version and the documentation. Names such as the Aer import have changed between releases." },
    ],
    related: ["qubit-order-and-bit-strings", "measurement-and-simulation-differences"],
  },
  {
    slug: "from-circuit-builder-to-real-hardware",
    title: "From the Circuit Builder to real hardware",
    summary: "What changes when a circuit leaves the ideal simulator: compilation, native gates, noise and queues.",
    minutes: 8,
    sections: [
      {
        h: "Ideal versus real",
        p: ["The Circuit Builder and the converter describe an ideal circuit. A real quantum computer has limited connections between qubits, a fixed set of native gates and errors on every operation. Before running, software compiles the circuit into native operations. The result is usually longer than what you wrote."],
      },
      {
        h: "Compilation",
        list: [
          "Gates such as the Toffoli or controlled phase are broken into native one- and two-qubit gates.",
          "If two qubits that must interact are not connected, extra SWAP gates are inserted.",
          "The compiler may merge or cancel gates to shorten the circuit.",
        ],
      },
      {
        h: "What this does to results",
        p: ["Every added gate adds error, so deeper compiled circuits give noisier output. The ideal probabilities from the lab are the target to compare against, and the gap grows with circuit size. Error correction, covered in a separate lab, is the long-term remedy."],
      },
      {
        h: "Practical path",
        list: [
          "Build and understand the circuit in the Circuit Builder.",
          "Convert it to your framework and run it on a simulator.",
          "Only then try cloud hardware, with a small number of shots and the smallest version of your circuit.",
          "Expect results to differ from the ideal, and read the provider’s documentation for available devices, which change often.",
        ],
        callout: "This guide gives no figures for device error rates or availability, because they change quickly. See the Companies page and the providers’ own documentation.",
      },
    ],
    tryIt: [{ label: "Circuit Builder", href: "/circuit-builder" }, { label: "Frameworks overview", href: "/frameworks" }, { label: "Companies", href: "/companies" }],
    faq: [
      { q: "Do I need an account to run on hardware?", a: "Usually yes, with the provider whose device you want. Terms and free tiers change, so check their sites." },
      { q: "Will my Bell circuit give exactly 50-50 on hardware?", a: "No. You will also see 01 and 10 occasionally, because of errors." },
      { q: "Why keep the circuit small?", a: "Error grows with every gate, and small circuits keep results readable." },
    ],
    related: ["measurement-and-simulation-differences", "why-convert-between-quantum-frameworks"],
  },
  {
    slug: "running-the-converted-code",
    title: "Running the converted code: what each library prints",
    summary: "One three-qubit circuit run in Qiskit, Cirq and PennyLane exactly as the converter writes it, with the printed output and how to read each one in this site’s order.",
    minutes: 7,
    sections: [
      {
        h: "A circuit that shows the order",
        p: [
          "The Bell circuit gives 00 and 11, which read the same in either direction, so it hides the bit-order question. This circuit does not. It puts an X on qubit 0, which makes that qubit certainly 1, and an H on qubit 2, which makes that qubit a fair coin. Qubit 1 is left alone. In this site’s order, with qubit 0 on the left, the only possible results are 100 and 101, each half the time.",
          "Each program below is the converter’s output, unchanged, and each was run as it is with Qiskit 2.6, Qiskit Aer 0.18, Cirq 1.8 and PennyLane 0.45. The printed output is shown under each program. Qiskit and Cirq sample 1,000 shots, so their counts will differ a little each time you run them. PennyLane returns exact probabilities.",
        ],
      },
      {
        h: "Qiskit",
        p: [
          "Qiskit prints 101 and 001. Reverse each string to get this site’s order: 101 stays 101, and 001 becomes 100. The certain 1 of qubit 0 is the rightmost character, because Qiskit writes qubit 0 on the right. Qiskit’s documentation calls this little-endian: bit 0 is the least significant bit, as in an ordinary binary number.",
        ],
        code: [{ title: "Qiskit program", code: X0_QISKIT }, { title: "What it printed", code: X0_QISKIT_OUT }],
      },
      {
        h: "Cirq",
        p: [
          "Cirq prints the circuit as a diagram and then a histogram with integer keys 5 and 4. Write each key in binary with three digits: 5 is 101 and 4 is 100. The first measured qubit is the most significant bit, so these are already in this site’s order.",
        ],
        code: [{ title: "Cirq program", code: X0_CIRQ }, { title: "What it printed", code: X0_CIRQ_OUT }],
      },
      {
        h: "PennyLane",
        p: [
          "PennyLane prints eight probabilities, one for each result from 000 to 111 in order of their value with the first wire as the most significant bit. The two halves sit at positions 4 and 5, which are 100 and 101, again in this site’s order.",
        ],
        code: [{ title: "PennyLane program", code: X0_PL }, { title: "What it printed", code: X0_PL_OUT }],
      },
      {
        h: "The rule to remember",
        list: [
          "Qiskit: reverse the string.",
          "Cirq: write the integer key in binary, padded to the number of measured qubits.",
          "PennyLane: the position in the list, written in binary.",
          "OpenQASM: the classical register is printed by most tools with c[0] on the right, as Qiskit does.",
        ],
      },
    ],
    tryIt: [
      { label: "Bit order tab", href: "/quantum-circuit-converter" },
      { label: "Circuit Builder: build the same circuit", href: "/circuit-builder" },
    ],
    faq: [
      { q: "Why do my counts differ from the ones above?", a: "Qiskit and Cirq sample 1,000 random shots, so each run gives counts near 500 and 500 but not the same ones." },
      { q: "Do I need Qiskit Aer?", a: "The converter’s Qiskit code imports it to sample shots. Install it with pip install qiskit-aer, or replace the last lines with Statevector(qc.remove_final_measurements(inplace=False)).probabilities_dict() for exact probabilities." },
      { q: "Will newer versions run this code?", a: "It ran on the versions above in December 2026. Libraries rename things between releases, so the checking guide is the place to see exactly what was tested." },
    ],
    related: ["qubit-order-and-bit-strings", "checking-that-a-conversion-is-correct", "check-the-circuit-converter"],
  },
  {
    slug: "converting-the-quantum-fourier-transform",
    title: "Converting the quantum Fourier transform: phases, SWAP and a hidden trap",
    summary: "The library’s three-qubit Fourier transform in all five targets: how each writes the controlled phases and the final SWAP, what the output state is, and why its outcome chances cannot tell a right conversion from a wrong one.",
    minutes: 8,
    sections: [
      {
        h: "Why this circuit is worth a guide of its own",
        p: [
          "The quantum Fourier transform in the circuit library is short: one X, three Hadamards, three controlled phases and a SWAP. Yet it touches the three places where conversions most often go wrong. The controlled phase has a different name and a different way of giving the angle in every target. The SWAP is missing from the OpenQASM 2.0 standard library, which is the bug the checking guide describes. And the result, measured, is a flat spread over all eight outcomes, so a mistake in an angle does not show in the counts at all.",
          "This guide walks through the converter’s output for that one circuit, target by target, and then shows how to check a conversion like it properly. Every program quoted here is the converter’s output, unchanged, and each was run as part of the check described in the checking guide.",
        ],
      },
      {
        h: "What the circuit does",
        p: [
          "The X on qubit 2 prepares the input. In this site’s order, with qubit 0 on the left and counted as the most significant bit, the input is 001, which is the number 1. The Fourier transform turns a basis state with the number j into an equal superposition of all eight basis states, where the state with the number k carries the phase 2πjk/8. With j = 1, the phases climb by a quarter of π from each state to the next.",
          "The Hadamard on qubit 0 and the two controlled phases onto it build the most significant part of that pattern. The Hadamard on qubit 1 and one more controlled phase build the next part, and the last Hadamard builds the rest. The circuit produces the bits in reverse order, so the final SWAP of qubits 0 and 2 puts them back. Without it, the output would be the right state with its qubits listed backwards.",
        ],
        list: [
          "Each of the eight outcomes has chance exactly 1/8.",
          "The phases of 000, 001, 010 and 011 are 0, π/4, π/2 and 3π/4.",
          "The phases of 100, 101, 110 and 111 are π, 5π/4, 3π/2 and 7π/4, which the check prints as −3π/4, −π/2 and −π/4 for the last three.",
        ],
      },
      {
        h: "The controlled phases in each target",
        p: [
          "A controlled phase of angle θ leaves every basis state alone except the one where both qubits are 1, which it multiplies by e^{iθ}. Because only the state 11 changes, it does not matter which qubit is called the control. The converter still keeps the order you drew, so the code matches the diagram.",
        ],
        list: [
          "Qiskit writes qc.cp(pi/2, 1, 0): the angle first, then the control and the target.",
          "OpenQASM 2.0 writes cu1(pi/2) q[1], q[0]. The cu1 gate is defined in qelib1.inc, so it needs no definition of its own.",
          "OpenQASM 3.0 writes cp(pi/2) q[1], q[0], using the cp gate from stdgates.inc.",
          "Cirq writes cirq.CZ(q[1], q[0]) ** (1/2). Cirq’s CZPowGate puts the phase e^{iπt} on the state 11 for an exponent t, so an angle θ becomes the exponent θ/π. The angle π/2 is the exponent 1/2, and π/4 is 1/4.",
          "PennyLane writes qml.ControlledPhaseShift(pi/2, wires=[1, 0]), with the control wire first.",
        ],
      },
      {
        h: "The SWAP in each target",
        p: [
          "Qiskit, Cirq, PennyLane and OpenQASM 3.0 all have a SWAP gate of their own, written swap, cirq.SWAP, qml.SWAP and swap. OpenQASM 2.0 does not. Its standard library has no swap, so the converter now writes a definition on the third line, built from three CNOTs, and then uses swap as an ordinary gate. A reader that follows the OpenQASM 2.0 standard, such as Qiskit’s, accepts the file only because of that line.",
        ],
        code: [
          { title: "OpenQASM 2.0, as the converter writes it", code: `OPENQASM 2.0;\ninclude "qelib1.inc";\ngate swap a, b { cx a, b; cx b, a; cx a, b; }\nqreg q[3];\ncreg c[3];\nx q[2];\nh q[0];\ncu1(pi/2) q[1], q[0];\ncu1(pi/4) q[2], q[0];\nh q[1];\ncu1(pi/2) q[2], q[1];\nh q[2];\nswap q[0], q[2];\nmeasure q[0] -> c[0];\nmeasure q[1] -> c[1];\nmeasure q[2] -> c[2];` },
          { title: "Cirq, the gate lines", code: `circuit.append(cirq.X(q[2]))\ncircuit.append(cirq.H(q[0]))\ncircuit.append(cirq.CZ(q[1], q[0]) ** (1/2))\ncircuit.append(cirq.CZ(q[2], q[0]) ** (1/4))\ncircuit.append(cirq.H(q[1]))\ncircuit.append(cirq.CZ(q[2], q[1]) ** (1/2))\ncircuit.append(cirq.H(q[2]))\ncircuit.append(cirq.SWAP(q[0], q[2]))` },
        ],
      },
      {
        h: "The trap: the counts look the same when the angle is wrong",
        p: [
          "Run any of the five programs and you get roughly 125 of each of the eight results in 1,000 shots. That looks like a correct Fourier transform, but it is also exactly what a wrong one gives. To see this, the sign of the π/4 phase in the OpenQASM 2.0 text was flipped by hand, so that the line read cu1(-pi/4) q[2], q[0], and the file was read with Qiskit. Every one of the eight chances was still exactly 1/8. The state, though, was a different state: its overlap with the correct one was about 0.71 instead of 1.",
          "The reason is that the input is a basis state, so each controlling qubit is simply 0 or 1 when its gate acts. Each controlled phase then works as a plain phase on its target, a qubit that has already been through its Hadamard and gets no further gate before it is measured. A phase on such a qubit changes nothing you can count in the computational basis. A mistake there only shows up later, when the output feeds another part of a larger circuit, as it does in phase estimation and in Shor’s algorithm. By then it is hard to trace back.",
          "This is why the check for this page compares the whole final state, with its phases, and not only the outcome chances. Comparing states ignores one thing on purpose: a phase that multiplies every amplitude alike, called a global phase, which no measurement can ever detect.",
        ],
      },
      {
        h: "How to check a converted Fourier transform yourself",
        p: [
          "In Qiskit, take the converted circuit, remove the final measurements with remove_final_measurements(inplace=False), and pass it to Statevector. The result lists eight amplitudes in Qiskit’s order, with qubit 0 as the rightmost bit. Reverse each index to get this site’s order, then check two things: every amplitude has size 1/√8, about 0.354, and the phase of the amplitude with the number k is kπ/4.",
          "In PennyLane, return qml.state() from the circuit instead of qml.probs. Its order is already this site’s order. In Cirq, cirq.Simulator().simulate(circuit) on the circuit without its measurement gives final_state_vector, also in this site’s order, in single precision.",
          "If every size is right but the phases climb by −π/4 instead of π/4, the conversion has the sign of the angles reversed, which is the inverse transform. If the phases are right but appear at the wrong positions, the SWAP is missing or the bit order is being read backwards, and the bit-order guide shows how to tell the two apart.",
        ],
      },
    ],
    tryIt: [
      { label: "Convert a circuit tab: load the quantum Fourier transform", href: "/quantum-circuit-converter" },
      { label: "Circuit Builder: build and change the same circuit", href: "/circuit-builder" },
    ],
    faq: [
      { q: "Why does the converter put an X on qubit 2?", a: "The library circuit transforms the input 001, the number 1, so that the output has a visible pattern of phases. With no X, the input is 000 and every output phase is 0." },
      { q: "Does it matter which qubit is the control of a controlled phase?", a: "Not for the result. The gate changes only the state where both qubits are 1. The converter keeps your order so the code reads like your diagram." },
      { q: "Can I leave out the SWAP?", a: "Yes, if you remember that the output qubits are then in reverse order. Many larger circuits do this and reverse the order in the classical processing afterwards." },
    ],
    related: ["gates-and-angles-across-frameworks", "openqasm-2-and-3-explained", "check-the-circuit-converter"],
  },
  {
    slug: "check-the-circuit-converter",
    title: "Running every conversion in the real libraries",
    summary: "Thirty-three circuits, five targets each, run in Qiskit, Cirq, PennyLane and Qiskit’s two OpenQASM readers, and the OpenQASM 2.0 bug the run found.",
    minutes: 9,
    sections: [
      {
        h: "Why run them",
        p: [
          "An earlier version of this page said plainly that the Cirq, PennyLane and OpenQASM 3.0 code had never been run, because those libraries were not installed when the converter was built, and that their gate names were written from the documentation. That is a weak guarantee for a tool whose whole purpose is code you can paste. So every program the converter writes was run for this version, in the real libraries, and the outcome chances were compared with the converter’s own simulation.",
          "The first script, check_lab.mjs, compiles the converter, the simulator and the circuit library with the TypeScript compiler. It takes the 13 circuits of the library and 20 random circuits of 2 to 5 qubits that between them use every one of the 16 gates, starting qubits in |1⟩, measuring only some qubits, and angles both at simple fractions of π and at arbitrary values. For each it writes the exact outcome chances, the final state, the five exports, the Circuit Builder’s own OpenQASM export, and the result of reading the OpenQASM 2.0 and Qiskit output back with the converter’s importer, and saves them to lab.json.",
          "The second script, check_python.py, runs each Qiskit, Cirq and PennyLane program with Python’s exec, exactly as a reader would paste it, and reads the two OpenQASM texts with Qiskit’s own OpenQASM 2.0 and 3.0 readers. It takes the circuit each program builds, computes its exact outcome chances in that library, puts them in this site’s order, and compares them with the converter’s. Then it compares the whole final state, with phases, against the converter’s own state, ignoring only a global phase. That second test matters, because two circuits can give the same chances and still be different circuits: the quantum Fourier transform guide shows one where a wrong angle leaves every chance at exactly 1/8.",
        ],
      },
      {
        h: "The converter, run outside the browser",
        p: ["The script runs in a few seconds."],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "Every program, run in its library",
        p: ["The script runs in about five seconds once the libraries are installed."],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script. It needs pip install qiskit qiskit-aer qiskit-qasm3-import cirq-core pennylane." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What the run found",
        p: [
          "The first run stopped at the quantum Fourier transform. Qiskit’s OpenQASM 2.0 reader refused the converter’s output with the message that swap is not defined. OpenQASM 2.0’s standard library, the file qelib1.inc, has no swap gate. Qiskit’s documentation says its reader uses exactly the qelib1.inc of the language paper, so any OpenQASM 2.0 output with a SWAP in it would fail in a tool that follows the standard. The Circuit Builder’s own OpenQASM export had the same problem.",
          "Both exporters now add a one-line definition, gate swap a, b { cx a, b; cx b, a; cx a, b; }, after the include line whenever the circuit uses a SWAP. Three CNOTs make a SWAP, so the definition is exact. The converter’s importer now reads such a definition as the standard SWAP, and ignores any other gate definition with a warning, so its own output still reads back. Qiskit’s OpenQASM 3.0 reader, which uses the standard stdgates.inc, accepted the swap line, so that output needed no change.",
        ],
      },
      {
        h: "What agreed",
        list: [
          "After that fix, every one of the 33 circuits gives the converter’s outcome chances in all five targets and in the Circuit Builder’s export, to about 10⁻¹⁵ in Qiskit, PennyLane and both OpenQASM readers.",
          "The final states agree too, phases included: one minus the overlap with the converter’s state is about 3 × 10⁻¹⁶ in Qiskit, PennyLane and both OpenQASM readers, and 2 × 10⁻⁷ in Cirq.",
          "Cirq agrees to about 2 × 10⁻⁷, because its simulator works in single precision by default. That is far below anything a reader would see.",
          "The angle conventions are right: RX, RY and RZ of θ mean the same in all five targets, and the controlled phase works as cp in Qiskit and OpenQASM 3.0, cu1 in OpenQASM 2.0, ControlledPhaseShift in PennyLane and CZ to the power θ/π in Cirq. So do S† and T†, written as adjoints in PennyLane and as powers of −1 in Cirq.",
          "The converter’s importer reads its own OpenQASM 2.0 and Qiskit output back for every circuit, with identical chances.",
          "A single X on qubit 0 of three reads 001 in Qiskit and 100 in Cirq and PennyLane, which is the bit-order guide’s statement.",
        ],
      },
      {
        h: "What the check does not cover",
        list: [
          "Older or newer releases than Qiskit 2.6, Qiskit Aer 0.18, Cirq 1.8 and PennyLane 0.45. Names change between releases, as the import of Aer already has once.",
          "Real hardware, where compilation and noise change the output, as the hardware guide explains.",
          "OpenQASM 3.0 tools other than Qiskit’s reader.",
        ],
      },
    ],
    tryIt: [
      { label: "Convert a circuit tab: try the quantum Fourier transform in OpenQASM 2.0", href: "/quantum-circuit-converter" },
      { label: "Guide: OpenQASM 2.0 and 3.0", href: "/quantum-circuit-converter#openqasm-2-and-3-explained" },
    ],
    faq: [
      { q: "Was the converter wrong before?", a: "For OpenQASM 2.0 with a SWAP gate, yes: a standard reader rejects the line. Every other output was right." },
      { q: "Why does Cirq disagree in the seventh decimal?", a: "Its simulator uses 32-bit floating point by default. The difference is rounding, not a different circuit." },
      { q: "Can I run the check myself?", a: "Yes. Both scripts and their outputs are above, unedited." },
    ],
    related: ["checking-that-a-conversion-is-correct", "openqasm-2-and-3-explained", "what-the-converter-sources-say"],
  },
  {
    slug: "what-the-converter-sources-say",
    title: "What the sources say",
    summary: "The language papers and library documentation behind the converter, and which statement each one supports.",
    minutes: 5,
    sections: [
      {
        h: "How this list was made",
        p: [
          "An earlier version of this page cited the two OpenQASM papers by title and pointed to ‘Qiskit, Cirq and PennyLane documentation’ in general. Each source below was opened for this version. The gate names themselves rest less on documentation than on the run described in the previous guide, which is a stronger test.",
        ],
      },
      {
        h: "The languages",
        list: [
          "Cross, Bishop, Smolin and Gambetta, 2017. OpenQASM, a text-based assembly language for low-depth circuits, built from CNOT and single-qubit gates, with measurement, reset, feedback and gate subroutines, simple enough to write by hand or generate from higher-level tools.",
          "Cross and colleagues, 2022. OpenQASM 3 adds arbitrary classical control flow, calls to external classical functions, timing and pulse-level control, and gate modifiers, aimed at classical computation that must finish within the qubits’ coherence time.",
          "Qiskit’s OpenQASM 2 reference. Its reader’s qelib1.inc contains exactly the content of the language paper, the default parser is a little more lenient than the specification, and a strict mode follows it literally. Its reader refused the converter’s swap line, which is how the bug was found.",
        ],
      },
      {
        h: "The libraries",
        list: [
          "Qiskit’s guide to bit ordering. Qiskit follows the little-endian convention: bit 0 is the rightmost bit and the least significant, so each bit’s value is 2 to the power of its qubit index. The guide also notes that some of IBM’s own services return big-endian results.",
          "Cirq’s reference for CZPowGate: a gate that applies a phase to the |11⟩ state of two qubits, which the converter uses for the controlled phase by raising CZ to the power θ/π.",
          "PennyLane’s list of operations: Hadamard, PauliX, CNOT, Toffoli, SWAP, RX, RY, RZ, S, T and ControlledPhaseShift, and adjoint, which creates the adjoint of an operation.",
        ],
      },
      {
        h: "What no source here gives",
        list: [
          "A promise that the names will stay the same. The checking guide records which versions were run.",
          "The behaviour of hardware providers’ compilers, which change often.",
        ],
      },
    ],
    tryIt: [
      { label: "Frameworks overview", href: "/frameworks" },
      { label: "Circuit Builder gate reference", href: "/circuit-builder/gates" },
    ],
    faq: [
      { q: "Is OpenQASM 2.0 still worth exporting?", a: "Yes. Many tools read it, and with the swap definition the converter’s output follows the standard library." },
      { q: "Why does Qiskit use little-endian order?", a: "Its documentation explains that bit 0 is the least significant bit, as in an ordinary binary number." },
    ],
    related: ["openqasm-2-and-3-explained", "qubit-order-and-bit-strings", "check-the-circuit-converter"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
