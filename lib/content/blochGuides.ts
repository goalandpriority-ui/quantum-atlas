import type { Reference } from "@/lib/content/gatesGuide";

export const BLOCH_REVIEWED = "20 December 2026";

export type BSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "named" | "gates" | "ry" | "basis" | "order" | "puzzles";
  code?: { title: string; code: string; note?: string }[];
};

export type BlochGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: BSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "F. Bloch, “Nuclear induction,” Physical Review 70, 460 (1946), as recounted in “Focus: Landmarks: The Nuclear Induction Experiment,” Physics (APS)", url: "https://physics.aps.org/story/v18/st18", note: "Read the APS article. Bloch’s October 1946 papers set out the theory and experiment of nuclear induction, spins precessing in a magnetic field. Used for the name only." },
  { label: "S. Aaronson and D. Gottesman, “Improved simulation of stabilizer circuits,” Physical Review A 70, 052328 (2004), arXiv:quant-ph/0406196", url: "https://arxiv.org/abs/quant-ph/0406196", note: "Read the abstract. The Gottesman-Knill theorem: circuits of CNOT, Hadamard and phase gates can be simulated efficiently on a classical computer." },
  { label: "P. O. Boykin, T. Mor, M. Pulver, V. Roychowdhury and F. Vatan, “On universal and fault-tolerant quantum computing,” arXiv:quant-ph/9906054 (1999)", url: "https://arxiv.org/abs/quant-ph/9906054", note: "Read the abstract. Hadamard, σz^(1/4) (T up to a global phase) and CNOT form a universal, fault-tolerant basis; CNOT and Hadamard alone do not." },
  { label: "C. M. Dawson and M. A. Nielsen, “The Solovay-Kitaev algorithm,” Quantum Information and Computation 6, 81 (2006), arXiv:quant-ph/0505030", url: "https://arxiv.org/abs/quant-ph/0505030", note: "Read the abstract. Sequences of length O(log^c(1/ε)) with c = 3.97, found in time O(log^2.71(1/ε))." },
  { label: "N. J. Ross and P. Selinger, “Optimal ancilla-free Clifford+T approximation of z-rotations,” Quantum Information and Computation 16, 901 (2016), arXiv:1403.2975", url: "https://arxiv.org/abs/1403.2975", note: "Read the abstract. A typical T count of 3 log₂(1/ε) plus a much smaller term for approximating a z-rotation to accuracy ε." },
  { label: "D. C. McKay et al., “Efficient Z gates for quantum computing,” Physical Review A 96, 022330 (2017), arXiv:1612.00858", url: "https://arxiv.org/abs/1612.00858", note: "Read the abstract. Zero-duration virtual Z gates done through the phase of later drive pulses, with physical 90-degree X pulses (13.3 ns, error about 2 × 10⁻⁴)." },
  { label: "W. K. Wootters, “Entanglement of formation of an arbitrary state of two qubits,” Physical Review Letters 80, 2245 (1998), arXiv:quant-ph/9709029", url: "https://arxiv.org/abs/quant-ph/9709029", note: "Read the definitions. Concurrence, and the entanglement of a pure state as a function of it through (1 + √(1 − C²))/2." },
];

const CHECK_LAB = `// Runs the Bloch Sphere Lab's own engine outside the browser and prints every number the guides quote.
import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const f of ["bloch", "sim"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${f}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "(\\.\\/|@\\/lib\\/quantum\\/)([a-zA-Z]+)"/g, 'from "./$2.mjs"');
  fs.writeFileSync(\`_chk/\${f}.mjs\`, src);
}
const B = await import(process.cwd() + "/_chk/bloch.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {}, f = (x, k = 4) => (Math.abs(x) < 5e-13 ? 0 : x).toFixed(k), v3 = (v) => \`(\${v.map((x) => f(x)).join(", ")})\`;
const N0 = [0, 0, 1];
const rnd = B.norm([0.3, 0.5, Math.sqrt(1 - 0.34)]);

console.log("== The six named states: angles and amplitudes");
lab.named = B.NAMED.map((s) => ({ id: s.id, v: s.v, ang: B.toAngles(s.v), amp: B.amplitudes(s.v) }));
for (const s of lab.named) console.log(\`\${s.id}: theta \${f(s.ang.theta * 180 / Math.PI, 1)} deg, phi \${f(s.ang.phi * 180 / Math.PI, 1)} deg, amplitudes \${f(s.amp.a)} and \${f(s.amp.bRe)} + \${f(s.amp.bIm)}i, P(0) \${f(s.amp.p0)}\`);
console.log("== Every fixed gate applied to the six named states and one other state");
const starts = [...B.NAMED.map((s) => s.v), rnd];
lab.gates = B.GATE_LIST.filter((g) => !g.param).map((g) => ({ id: g.id, axis: g.axis, angle: g.angle, out: starts.map((v) => B.applyGate(v, g.id)) }));
for (const g of lab.gates) console.log(\`\${g.id.padEnd(3)} axis \${v3(g.axis)} angle \${f(g.angle * 180 / Math.PI, 0)} deg: |0> -> \${v3(g.out[0])}, |+> -> \${v3(g.out[2])}, other -> \${v3(g.out[6])}\`);
console.log("== Rotation gates at several angles, applied to the other state");
lab.rot = [];
for (const id of ["RX", "RY", "RZ"]) for (const a of [0.3, Math.PI / 3, Math.PI / 2, 2.5]) lab.rot.push({ id, a, out: B.applyGate(rnd, id, a) });
for (const r of lab.rot) console.log(\`\${r.id}(\${f(r.a, 4)}): \${v3(r.out)}\`);
console.log("== Ry(theta)|0>: P(1) = sin^2(theta/2)");
lab.ry = [0, 30, 45, 60, 90, 120, 150, 180].map((d) => [d, B.applyGate(N0, "RY", d * Math.PI / 180)]);
for (const [d, v] of lab.ry) console.log(\`\${d} deg: \${v3(v)}, P(1) \${(100 * (1 - v[2]) / 2).toFixed(1)}%\`);
console.log("== Recipe: Ry(theta) then Rz(phi) reaches the state with those angles");
lab.recipe = [[1.0, 2.0], [2.5, 5.5], [Math.PI / 3, Math.PI / 4]].map(([t, p]) => [t, p, B.applyGate(B.applyGate(N0, "RY", t), "RZ", p), B.fromAngles(t, p)]);
for (const [t, p, a, b] of lab.recipe) console.log(\`theta \${f(t, 3)}, phi \${f(p, 3)}: sequence \${v3(a)}, angles \${v3(b)}\`);
console.log("== Measurement odds of the first outcome in Z, X, Y");
const TP = B.applyGate(B.applyGate(N0, "H"), "T");
lab.basis = [["|0>", N0], ["|+>", [1, 0, 0]], ["|+i>", [0, 1, 0]], ["T|+>", TP], ["Ry(60)|0>", B.applyGate(N0, "RY", Math.PI / 3)]].map(([n, v]) => [n, v, ["Z", "X", "Y"].map((b) => B.probPlus(v, b))]);
for (const [n, , p] of lab.basis) console.log(\`\${n}: \${p.map((x) => (100 * x).toFixed(1) + "%").join(" ")}\`);
console.log("== Gate order from |0>");
lab.order = [["H", "T"], ["H", "S"], ["S", "T"], ["X", "Z"], ["RX", "RZ", Math.PI / 2], ["H", "X"]].map(([a, b, ang = 0]) => [a, b, ang, B.applyGate(B.applyGate(N0, a, ang), b, ang), B.applyGate(B.applyGate(N0, b, ang), a, ang)]);
for (const [a, b, , ab, ba] of lab.order) console.log(\`\${a} then \${b}: \${v3(ab)}; \${b} then \${a}: \${v3(ba)}\`);
console.log("== Identities on the other state");
const seq = (ids) => ids.reduce((v, g) => B.applyGate(v, g), rnd);
lab.ident = { HZH: seq(["H", "Z", "H"]), X: seq(["X"]), HXH: seq(["H", "X", "H"]), Z: seq(["Z"]), HSH: seq(["H", "S", "H"]), SX: seq(["SX"]), SS: seq(["S", "S"]), TT: seq(["T", "T"]), S: seq(["S"]), TTTT: seq(["T", "T", "T", "T"]) };
for (const [k, v] of Object.entries(lab.ident)) console.log(\`\${k}: \${v3(v)}\`);
console.log("== Shortest sequences for the challenges (breadth-first search, depth 8)");
lab.puzzles = B.CHALLENGES.map((c) => ({ id: c.id, target: c.target, path: B.shortest(N0, c.target, 8) }));
for (const p of lab.puzzles) console.log(\`\${p.id}: \${p.path.join(" ")} (\${p.path.length} gates, \${p.path.filter((g) => g === "T" || g === "TDG").length} T)\`);
console.log("== Seeded shots, 1000 copies of T|+> in the X basis, seeds 1 to 5");
lab.shots = [1, 2, 3, 4, 5].map((s) => B.shots(TP, "X", 1000, s));
for (const s of lab.shots) console.log(\`plus \${s.plus}, minus \${s.minus}, exact p \${f(s.p)}\`);
fs.writeFileSync("lab.json", JSON.stringify(lab));
console.log("wrote lab.json");`;

const CHECK_LAB_OUT = `== The six named states: angles and amplitudes
0: theta 0.0 deg, phi 0.0 deg, amplitudes 1.0000 and 0.0000 + 0.0000i, P(0) 1.0000
1: theta 180.0 deg, phi 0.0 deg, amplitudes 0.0000 and 1.0000 + 0.0000i, P(0) 0.0000
+: theta 90.0 deg, phi 0.0 deg, amplitudes 0.7071 and 0.7071 + 0.0000i, P(0) 0.5000
-: theta 90.0 deg, phi 180.0 deg, amplitudes 0.7071 and -0.7071 + 0.0000i, P(0) 0.5000
+i: theta 90.0 deg, phi 90.0 deg, amplitudes 0.7071 and 0.0000 + 0.7071i, P(0) 0.5000
-i: theta 90.0 deg, phi 270.0 deg, amplitudes 0.7071 and 0.0000 + -0.7071i, P(0) 0.5000
== Every fixed gate applied to the six named states and one other state
X   axis (1.0000, 0.0000, 0.0000) angle 180 deg: |0> -> (0.0000, 0.0000, -1.0000), |+> -> (1.0000, 0.0000, 0.0000), other -> (0.3000, -0.5000, -0.8124)
Y   axis (0.0000, 1.0000, 0.0000) angle 180 deg: |0> -> (0.0000, 0.0000, -1.0000), |+> -> (-1.0000, 0.0000, 0.0000), other -> (-0.3000, 0.5000, -0.8124)
Z   axis (0.0000, 0.0000, 1.0000) angle 180 deg: |0> -> (0.0000, 0.0000, 1.0000), |+> -> (-1.0000, 0.0000, 0.0000), other -> (-0.3000, -0.5000, 0.8124)
H   axis (0.7071, 0.0000, 0.7071) angle 180 deg: |0> -> (1.0000, 0.0000, 0.0000), |+> -> (0.0000, 0.0000, 1.0000), other -> (0.8124, -0.5000, 0.3000)
S   axis (0.0000, 0.0000, 1.0000) angle 90 deg: |0> -> (0.0000, 0.0000, 1.0000), |+> -> (0.0000, 1.0000, 0.0000), other -> (-0.5000, 0.3000, 0.8124)
SDG axis (0.0000, 0.0000, 1.0000) angle -90 deg: |0> -> (0.0000, 0.0000, 1.0000), |+> -> (0.0000, -1.0000, 0.0000), other -> (0.5000, -0.3000, 0.8124)
T   axis (0.0000, 0.0000, 1.0000) angle 45 deg: |0> -> (0.0000, 0.0000, 1.0000), |+> -> (0.7071, 0.7071, 0.0000), other -> (-0.1414, 0.5657, 0.8124)
TDG axis (0.0000, 0.0000, 1.0000) angle -45 deg: |0> -> (0.0000, 0.0000, 1.0000), |+> -> (0.7071, -0.7071, 0.0000), other -> (0.5657, 0.1414, 0.8124)
SX  axis (1.0000, 0.0000, 0.0000) angle 90 deg: |0> -> (0.0000, -1.0000, 0.0000), |+> -> (1.0000, 0.0000, 0.0000), other -> (0.3000, -0.8124, 0.5000)
== Rotation gates at several angles, applied to the other state
RX(0.3000): (0.3000, 0.2376, 0.9239)
RX(1.0472): (0.3000, -0.4536, 0.8392)
RX(1.5708): (0.3000, -0.8124, 0.5000)
RX(2.5000): (0.3000, -0.8868, -0.3516)
RY(0.3000): (0.5267, 0.5000, 0.6875)
RY(1.0472): (0.8536, 0.5000, 0.1464)
RY(1.5708): (0.8124, 0.5000, -0.3000)
RY(2.5000): (0.2459, 0.5000, -0.8304)
RZ(0.3000): (0.1388, 0.5663, 0.8124)
RZ(1.0472): (-0.2830, 0.5098, 0.8124)
RZ(1.5708): (-0.5000, 0.3000, 0.8124)
RZ(2.5000): (-0.5396, -0.2210, 0.8124)
== Ry(theta)|0>: P(1) = sin^2(theta/2)
0 deg: (0.0000, 0.0000, 1.0000), P(1) 0.0%
30 deg: (0.5000, 0.0000, 0.8660), P(1) 6.7%
45 deg: (0.7071, 0.0000, 0.7071), P(1) 14.6%
60 deg: (0.8660, 0.0000, 0.5000), P(1) 25.0%
90 deg: (1.0000, 0.0000, 0.0000), P(1) 50.0%
120 deg: (0.8660, 0.0000, -0.5000), P(1) 75.0%
150 deg: (0.5000, 0.0000, -0.8660), P(1) 93.3%
180 deg: (0.0000, 0.0000, -1.0000), P(1) 100.0%
== Recipe: Ry(theta) then Rz(phi) reaches the state with those angles
theta 1.000, phi 2.000: sequence (-0.3502, 0.7651, 0.5403), angles (-0.3502, 0.7651, 0.5403)
theta 2.500, phi 5.500: sequence (0.4241, -0.4222, -0.8011), angles (0.4241, -0.4222, -0.8011)
theta 1.047, phi 0.785: sequence (0.6124, 0.6124, 0.5000), angles (0.6124, 0.6124, 0.5000)
== Measurement odds of the first outcome in Z, X, Y
|0>: 100.0% 50.0% 50.0%
|+>: 50.0% 100.0% 50.0%
|+i>: 50.0% 50.0% 100.0%
T|+>: 50.0% 85.4% 85.4%
Ry(60)|0>: 75.0% 93.3% 50.0%
== Gate order from |0>
H then T: (0.7071, 0.7071, 0.0000); T then H: (1.0000, 0.0000, 0.0000)
H then S: (0.0000, 1.0000, 0.0000); S then H: (1.0000, 0.0000, 0.0000)
S then T: (0.0000, 0.0000, 1.0000); T then S: (0.0000, 0.0000, 1.0000)
X then Z: (0.0000, 0.0000, -1.0000); Z then X: (0.0000, 0.0000, -1.0000)
RX then RZ: (1.0000, 0.0000, 0.0000); RZ then RX: (0.0000, -1.0000, 0.0000)
H then X: (1.0000, 0.0000, 0.0000); X then H: (-1.0000, 0.0000, 0.0000)
== Identities on the other state
HZH: (0.3000, -0.5000, -0.8124)
X: (0.3000, -0.5000, -0.8124)
HXH: (-0.3000, -0.5000, 0.8124)
Z: (-0.3000, -0.5000, 0.8124)
HSH: (0.3000, -0.8124, 0.5000)
SX: (0.3000, -0.8124, 0.5000)
SS: (-0.3000, -0.5000, 0.8124)
TT: (-0.5000, 0.3000, 0.8124)
S: (-0.5000, 0.3000, 0.8124)
TTTT: (-0.3000, -0.5000, 0.8124)
== Shortest sequences for the challenges (breadth-first search, depth 8)
flip: X (1 gates, 0 T)
plus: H (1 gates, 0 T)
minus: H Y (2 gates, 0 T)
plusi: H S (2 gates, 0 T)
minusi: H SDG (2 gates, 0 T)
eighth: H T (2 gates, 1 T)
tilt: H T H (3 gates, 1 T)
far: H T H T (4 gates, 2 T)
== Seeded shots, 1000 copies of T|+> in the X basis, seeds 1 to 5
plus 858, minus 142, exact p 0.8536
plus 852, minus 148, exact p 0.8536
plus 870, minus 130, exact p 0.8536
plus 846, minus 154, exact p 0.8536
plus 878, minus 122, exact p 0.8536
wrote lab.json`;

const CHECK_PY = `# Independent check of the Bloch Sphere Lab with Qiskit and NumPy.
# The lab rotates a 3D vector. This script instead applies Qiskit's gate matrices to
# state vectors and reads the Bloch vector back from Pauli expectation values.
import json, sys, math, itertools
import numpy as np
from qiskit.quantum_info import Statevector, Operator, Pauli, partial_trace, random_statevector, DensityMatrix
from qiskit.synthesis import SolovayKitaevDecomposition
from qiskit.circuit.library import XGate, YGate, ZGate, HGate, SGate, SdgGate, TGate, TdgGate, SXGate, RXGate, RYGate, RZGate

lab = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "lab.json"))
def ok(name, cond):
    print(f"{name}: {'OK' if cond else 'FAIL'}"); assert cond, name
GATES = {"X": XGate(), "Y": YGate(), "Z": ZGate(), "H": HGate(), "S": SGate(), "SDG": SdgGate(), "T": TGate(), "TDG": TdgGate(), "SX": SXGate()}
ROT = {"RX": RXGate, "RY": RYGate, "RZ": RZGate}
P = [Pauli("X"), Pauli("Y"), Pauli("Z")]
def bloch(sv): return np.array([sv.expectation_value(p).real for p in P])
def state(v):
    x, y, z = v; th = math.acos(max(-1, min(1, z))); ph = math.atan2(y, x)
    return Statevector([math.cos(th / 2), np.exp(1j * ph) * math.sin(th / 2)])
worst = 0.0
def close(a, b, tol=1e-12):
    global worst
    d = float(np.max(np.abs(np.array(a) - np.array(b)))); worst = max(worst, d); return d < tol

print("== Named states: amplitudes from Qiskit state vectors")
kets = {"0": Statevector.from_label("0"), "1": Statevector.from_label("1"), "+": Statevector.from_label("+"), "-": Statevector.from_label("-"), "+i": Statevector.from_label("r"), "-i": Statevector.from_label("l")}
for s in lab["named"]:
    sv = kets[s["id"]].data; sv = sv * np.exp(-1j * np.angle(sv[0])) if abs(sv[0]) > 1e-12 else sv * np.exp(-1j * np.angle(sv[1]))
    a = s["amp"]
    ok(f"|{s['id']}>: Bloch vector {np.round(bloch(kets[s['id']]), 6)} and amplitudes match", close(bloch(kets[s["id"]]), s["v"]) and close([sv[0].real, sv[1].real, sv[1].imag], [a["a"], a["bRe"], a["bIm"]]))

print("== Every fixed gate: Qiskit matrix on a state vector against the lab's rotation")
other = np.array([0.3, 0.5, math.sqrt(1 - 0.34)])
starts = [s["v"] for s in lab["named"]] + [list(other)]
for g in lab["gates"]:
    outs = [bloch(state(v).evolve(GATES[g["id"]])) for v in starts]
    ok(f"{g['id']}: all seven images agree", all(close(o, l) for o, l in zip(outs, g["out"])))
    U = Operator(GATES[g["id"]]).data; U = U / np.sqrt(np.linalg.det(U))
    c = np.trace(U).real / 2; ang = 2 * math.acos(max(-1, min(1, c)))
    n = np.array([(1j * np.trace(U @ p.to_matrix())).real / (2 * math.sin(ang / 2)) for p in P])
    if np.dot(n, g["axis"]) < 0: n, ang = -n, 2 * math.pi - ang  # same rotation, other description
    a_lab = g["angle"] % (2 * math.pi)
    ok(f"   axis {np.round(n, 4)} and angle {math.degrees(ang):.1f} deg from the SU(2) matrix", close(n, g["axis"], 1e-9) and abs(ang - a_lab) < 1e-9)
for r in lab["rot"]:
    ok(f"{r['id']}({r['a']:.4f})", close(bloch(state(other).evolve(ROT[r["id"]](r["a"]))), r["out"]))

print("== Ry table, recipe, measurement odds and gate order")
for d, v in lab["ry"]:
    sv = Statevector.from_label("0").evolve(RYGate(math.radians(d)))
    assert close(bloch(sv), v) and abs(sv.probabilities()[1] - math.sin(math.radians(d) / 2) ** 2) < 1e-12
ok("Ry(theta)|0>: Bloch vectors and P(1) = sin^2(theta/2) at eight angles", True)
for t, p, a, b in lab["recipe"]:
    sv = Statevector.from_label("0").evolve(RYGate(t)).evolve(RZGate(p))
    target = Statevector([math.cos(t / 2), np.exp(1j * p) * math.sin(t / 2)])
    assert close(bloch(sv), a) and abs(abs(np.vdot(target.data, sv.data)) - 1) < 1e-12
ok("Ry then Rz reaches cos(theta/2)|0> + e^(i phi) sin(theta/2)|1> up to a global phase", True)
for n, v, ps in lab["basis"]:
    sv = state(v)
    q = [sv.probabilities()[0], sv.evolve(HGate()).probabilities()[0], sv.evolve(SdgGate()).evolve(HGate()).probabilities()[0]]
    assert close(q, ps), (n, q, ps)
ok("odds in Z, X, Y by rotating the axis onto z (nothing; H; S-dagger then H) and measuring", True)
def gate(id, ang): return ROT[id](ang) if id in ROT else GATES[id]
for a, b, ang, ab, ba in lab["order"]:
    s0 = Statevector.from_label("0")
    assert close(bloch(s0.evolve(gate(a, ang)).evolve(gate(b, ang))), ab) and close(bloch(s0.evolve(gate(b, ang)).evolve(gate(a, ang))), ba)
ok("all six order pairs", True)
XZ, ZX = Operator(ZGate()) @ Operator(XGate()), Operator(XGate()) @ Operator(ZGate())
ok("X then Z equals minus (Z then X) as matrices: same point, different matrices", np.allclose(XZ.data, -ZX.data))
I = lab["ident"]
ok("H Z H = X, H X H = Z, H S H = sqrt(X), S S = Z, T T = S on the sphere", close(I["HZH"], I["X"]) and close(I["HXH"], I["Z"]) and close(I["HSH"], I["SX"]) and close(I["SS"], I["Z"]) and close(I["TT"], I["S"]))
HSH = Operator(HGate()) .compose(SGate()).compose(HGate())
ok("H S H equals sqrt(X) up to a global phase as a matrix", Operator(SXGate()).equiv(HSH))
ok("Rz(pi/2) = S and Rz(pi/4) = T up to a global phase; Rx(pi) = X, Ry(pi) = Y, Rz(pi) = Z", Operator(RZGate(math.pi / 2)).equiv(Operator(SGate())) and Operator(RZGate(math.pi / 4)).equiv(Operator(TGate())) and Operator(RXGate(math.pi)).equiv(Operator(XGate())) and Operator(RYGate(math.pi)).equiv(Operator(YGate())) and Operator(RZGate(math.pi)).equiv(Operator(ZGate())))
ok("Rz(2 pi) = minus the identity, Rz(4 pi) = the identity", np.allclose(Operator(RZGate(2 * math.pi)).data, -np.eye(2)) and np.allclose(Operator(RZGate(4 * math.pi)).data, np.eye(2)))
ok("Ry(pi/2) and H agree on |0> but not on |+>", np.isclose(abs(np.vdot(Statevector.from_label("0").evolve(RYGate(math.pi / 2)).data, Statevector.from_label("+").data)), 1) and not np.isclose(abs(np.vdot(Statevector.from_label("+").evolve(RYGate(math.pi / 2)).data, Statevector.from_label("+").evolve(HGate()).data)), 1))

print("== Shortest sequences: independent breadth-first search over Qiskit state vectors")
names = ["H", "S", "SDG", "T", "TDG", "X", "Y", "Z"]
def key(sv):
    d = sv.data; d = d * np.exp(-1j * np.angle(d[0])) if abs(d[0]) > 1e-9 else d * np.exp(-1j * np.angle(d[1]))
    return tuple(np.round(np.concatenate([d.real, d.imag]), 9))
for p in lab["puzzles"]:
    target = key(state(p["target"]))
    frontier, seen, found = [(Statevector.from_label("0"), [])], {key(Statevector.from_label("0"))}, None
    for depth in range(1, 6):
        nxt = []
        for sv, path in frontier:
            for g in names:
                s2 = sv.evolve(GATES[g]); k = key(s2)
                if k in seen: continue
                seen.add(k); nxt.append((s2, path + [g]))
                if k == target and found is None: found = path + [g]
        frontier = nxt
        if found: break
    sv = Statevector.from_label("0")
    for g in p["path"]: sv = sv.evolve(GATES[g])
    ok(f"{p['id']}: shortest length {len(found)}, the same as the lab's {' '.join(p['path'])}, which reaches the target", len(found) == len(p["path"]) and close(bloch(sv), p["target"], 1e-9))
ok("the first five targets need no T gate", all(not ({"T", "TDG"} & set(p["path"])) for p in lab["puzzles"][:5]))

print("== Seeded shots against the binomial spread sqrt(p(1-p)/N)")
for s in lab["shots"]:
    sd = math.sqrt(s["p"] * (1 - s["p"]) / 1000)
    ok(f"{s['plus']} of 1000: {(s['plus'] / 1000 - s['p']) / sd:+.2f} standard deviations (spread {100 * sd:.2f} points)", abs(s["plus"] / 1000 - s["p"]) < 3 * sd)

print("== One qubit of a pure two-qubit state: Bloch length r and Wootters' concurrence C")
rng_worst = 0.0
YY = np.kron(Pauli("Y").to_matrix(), Pauli("Y").to_matrix())
for seed in range(200):
    psi = random_statevector(4, seed=seed)
    rho = partial_trace(psi, [1])
    r = np.linalg.norm([np.trace(rho.data @ p.to_matrix()).real for p in P])
    C = abs(np.vdot(psi.data, YY @ psi.data.conj()))
    rng_worst = max(rng_worst, abs(r * r + C * C - 1))
bell = (Statevector.from_label("00") + Statevector.from_label("11")) / math.sqrt(2)
rb = np.linalg.norm([np.trace(partial_trace(bell, [1]).data @ p.to_matrix()).real for p in P])
ok(f"r^2 + C^2 = 1 for 200 random pure states (largest error {rng_worst:.1e}); one qubit of a Bell pair has r = {rb:.3f}", rng_worst < 1e-12 and rb < 1e-12)
ok("parameter counts: one qubit 2, two-qubit pure state 2*4 - 2 = 6, two-qubit mixed state 16 - 1 = 15", (2 * 2 - 2, 2 * 4 - 2, 4 * 4 - 1) == (2, 6, 15))
print("== Approximating Rz(1) with H, T and T-dagger: Qiskit's Solovay-Kitaev implementation")
skd = SolovayKitaevDecomposition(basis_gates=["h", "t", "tdg"], depth=10)
U = Operator(RZGate(1.0)).data
rows = []
for n in range(4):
    qc = skd.run(U, n); V = Operator(qc).data
    ph = np.trace(V.conj().T @ U); ph /= abs(ph)
    err = np.linalg.norm(U - ph * V, 2); ops = qc.count_ops()
    rows.append((len(qc), err))
    print(f"recursion {n}: {len(qc)} gates, {ops.get('t', 0) + ops.get('tdg', 0)} of them T or T-dagger, error {err:.2e}; Ross-Selinger leading term 3 log2(1/error) = {3 * math.log2(1 / err):.0f}")
ok("longer sequences, and a smaller error at the deepest level than at the first", all(a[0] < b[0] for a, b in zip(rows, rows[1:])) and rows[-1][1] < rows[1][1])
print(f"largest difference from the lab: {worst:.1e}")
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `== Named states: amplitudes from Qiskit state vectors
|0>: Bloch vector [0. 0. 1.] and amplitudes match: OK
|1>: Bloch vector [ 0.  0. -1.] and amplitudes match: OK
|+>: Bloch vector [1. 0. 0.] and amplitudes match: OK
|->: Bloch vector [-1.  0.  0.] and amplitudes match: OK
|+i>: Bloch vector [0. 1. 0.] and amplitudes match: OK
|-i>: Bloch vector [ 0. -1.  0.] and amplitudes match: OK
== Every fixed gate: Qiskit matrix on a state vector against the lab's rotation
X: all seven images agree: OK
   axis [1. 0. 0.] and angle 180.0 deg from the SU(2) matrix: OK
Y: all seven images agree: OK
   axis [0. 1. 0.] and angle 180.0 deg from the SU(2) matrix: OK
Z: all seven images agree: OK
   axis [0. 0. 1.] and angle 180.0 deg from the SU(2) matrix: OK
H: all seven images agree: OK
   axis [0.7071 0.     0.7071] and angle 180.0 deg from the SU(2) matrix: OK
S: all seven images agree: OK
   axis [0. 0. 1.] and angle 90.0 deg from the SU(2) matrix: OK
SDG: all seven images agree: OK
   axis [-0. -0.  1.] and angle 270.0 deg from the SU(2) matrix: OK
T: all seven images agree: OK
   axis [0. 0. 1.] and angle 45.0 deg from the SU(2) matrix: OK
TDG: all seven images agree: OK
   axis [-0. -0.  1.] and angle 315.0 deg from the SU(2) matrix: OK
SX: all seven images agree: OK
   axis [1. 0. 0.] and angle 90.0 deg from the SU(2) matrix: OK
RX(0.3000): OK
RX(1.0472): OK
RX(1.5708): OK
RX(2.5000): OK
RY(0.3000): OK
RY(1.0472): OK
RY(1.5708): OK
RY(2.5000): OK
RZ(0.3000): OK
RZ(1.0472): OK
RZ(1.5708): OK
RZ(2.5000): OK
== Ry table, recipe, measurement odds and gate order
Ry(theta)|0>: Bloch vectors and P(1) = sin^2(theta/2) at eight angles: OK
Ry then Rz reaches cos(theta/2)|0> + e^(i phi) sin(theta/2)|1> up to a global phase: OK
odds in Z, X, Y by rotating the axis onto z (nothing; H; S-dagger then H) and measuring: OK
all six order pairs: OK
X then Z equals minus (Z then X) as matrices: same point, different matrices: OK
H Z H = X, H X H = Z, H S H = sqrt(X), S S = Z, T T = S on the sphere: OK
H S H equals sqrt(X) up to a global phase as a matrix: OK
Rz(pi/2) = S and Rz(pi/4) = T up to a global phase; Rx(pi) = X, Ry(pi) = Y, Rz(pi) = Z: OK
Rz(2 pi) = minus the identity, Rz(4 pi) = the identity: OK
Ry(pi/2) and H agree on |0> but not on |+>: OK
== Shortest sequences: independent breadth-first search over Qiskit state vectors
flip: shortest length 1, the same as the lab's X, which reaches the target: OK
plus: shortest length 1, the same as the lab's H, which reaches the target: OK
minus: shortest length 2, the same as the lab's H Y, which reaches the target: OK
plusi: shortest length 2, the same as the lab's H S, which reaches the target: OK
minusi: shortest length 2, the same as the lab's H SDG, which reaches the target: OK
eighth: shortest length 2, the same as the lab's H T, which reaches the target: OK
tilt: shortest length 3, the same as the lab's H T H, which reaches the target: OK
far: shortest length 4, the same as the lab's H T H T, which reaches the target: OK
the first five targets need no T gate: OK
== Seeded shots against the binomial spread sqrt(p(1-p)/N)
858 of 1000: +0.40 standard deviations (spread 1.12 points): OK
852 of 1000: -0.14 standard deviations (spread 1.12 points): OK
870 of 1000: +1.47 standard deviations (spread 1.12 points): OK
846 of 1000: -0.68 standard deviations (spread 1.12 points): OK
878 of 1000: +2.19 standard deviations (spread 1.12 points): OK
== One qubit of a pure two-qubit state: Bloch length r and Wootters' concurrence C
r^2 + C^2 = 1 for 200 random pure states (largest error 6.7e-16); one qubit of a Bell pair has r = 0.000: OK
parameter counts: one qubit 2, two-qubit pure state 2*4 - 2 = 6, two-qubit mixed state 16 - 1 = 15: OK
== Approximating Rz(1) with H, T and T-dagger: Qiskit's Solovay-Kitaev implementation
recursion 0: 1 gates, 1 of them T or T-dagger, error 1.07e-01; Ross-Selinger leading term 3 log2(1/error) = 10
recursion 1: 35 gates, 19 of them T or T-dagger, error 5.30e-02; Ross-Selinger leading term 3 log2(1/error) = 13
recursion 2: 163 gates, 89 of them T or T-dagger, error 4.90e-02; Ross-Selinger leading term 3 log2(1/error) = 13
recursion 3: 767 gates, 423 of them T or T-dagger, error 8.56e-03; Ross-Selinger leading term 3 log2(1/error) = 21
longer sequences, and a smaller error at the deepest level than at the first: OK
largest difference from the lab: 5.6e-16
ALL CHECKS PASSED`;

export const guides: BlochGuide[] = [
  {
    slug: "what-is-the-bloch-sphere",
    title: "What is the Bloch sphere? A map of every single-qubit state",
    summary: "One qubit state is one point on a sphere. Here is why that works, and what the two angles mean.",
    minutes: 8,
    sections: [
      {
        h: "From two complex numbers to one point",
        p: [
          "A qubit state is a|0⟩ + b|1⟩, where a and b are complex numbers with |a|² + |b|² = 1. That looks like four real numbers, but two things remove most of the freedom. The probabilities must add to 1, which removes one. And a global phase, multiplying both a and b by the same unit complex number, changes nothing you can ever measure, which removes another. Two real numbers remain, and two numbers are exactly what you need to name a point on a sphere.",
          "The standard choice is to write the state with two angles: |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩. The angle θ runs from 0 to 180 degrees and says how far the state is from the north pole. The angle φ runs from 0 to 360 degrees and says how far around the equator it points.",
        ],
        formula: ["|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)·sin(θ/2)|1⟩", "x = sin θ cos φ,  y = sin θ sin φ,  z = cos θ"],
      },
      {
        h: "Why half angles?",
        p: [
          "The states |0⟩ and |1⟩ are completely distinguishable, which in the mathematics means they are at right angles (orthogonal). On the sphere they sit at opposite poles, 180 degrees apart. So angles on the sphere are double the angles between the state vectors. That is where the θ/2 comes from. It is the same reason a full turn on the sphere (360 degrees) brings a state back to itself, while the matrices of the rotation gates need a 720-degree turn to return to exactly the same numbers.",
        ],
      },
      {
        h: "The six named states",
        p: ["Six points sit on the three coordinate axes. They appear in almost every textbook, and they are the ones the lab’s Set state tab offers as buttons."],
        table: "named",
      },
      {
        h: "What the picture leaves out",
        list: [
          "The global phase. Two states that differ only by a global phase are the same point.",
          "Anything about more than one qubit. A pair of qubits needs more than two spheres, as the guide on mixed and entangled states explains.",
          "Noise. A real, noisy qubit does not sit on the surface but inside the ball.",
        ],
      },
      {
        h: "Try it",
        p: ["Open the lab, go to Set state, and drag θ from 0 to 180 while φ is 0. The vector slides from |0⟩ through |+⟩ to |1⟩. Now set θ to 90 and drag φ: the vector circles the equator through |+⟩, |+i⟩, |−⟩ and |−i⟩. Watch the amplitudes under the sphere change as you go."],
      },
    ],
    tryIt: [{ label: "Open the Bloch Sphere Lab", href: "/bloch-sphere" }, { label: "Lesson: what is a qubit", href: "/learn/what-is-a-qubit" }, { label: "Lesson: the math of a qubit", href: "/learn/the-math-of-a-qubit" }],
    faq: [
      { q: "Is the Bloch sphere a real sphere in space?", a: "No. It is a map of state space. Moving a point on it does not mean anything moves in physical space, although for a spin in a magnetic field the picture does match the direction of the spin." },
      { q: "Why does φ not matter at the poles?", a: "At |0⟩ and |1⟩ the amplitude of the other state is zero, so its phase has nothing to attach to." },
    ],
    related: ["reading-the-bloch-sphere", "single-qubit-gates-as-rotations"],
  },
  {
    slug: "reading-the-bloch-sphere",
    title: "Reading a Bloch sphere: probability, phase and the three axes",
    summary: "Height tells you the measurement odds in the standard basis. Longitude tells you the phase. How to read both at a glance.",
    minutes: 7,
    sections: [
      {
        h: "Height is probability",
        p: [
          "In the standard (0/1) basis, the chance of reading 0 is (1 + z)/2, and of reading 1 is (1 − z)/2. So the north pole gives 0 with certainty, the south pole gives 1 with certainty, and anywhere on the equator is a fair coin. Only the height matters. Two states at the same height have the same 0/1 statistics, whatever their longitude.",
        ],
        formula: ["P(0) = (1 + z) / 2", "P(1) = (1 − z) / 2"],
      },
      {
        h: "Longitude is phase",
        p: [
          "Longitude, the angle φ, is the relative phase between the |0⟩ and |1⟩ parts. It does not change the 0/1 odds, but it changes what a later gate does. The states |+⟩, |−⟩, |+i⟩ and |−i⟩ all have a 50/50 outcome in the standard basis. They differ only in longitude, and a Hadamard gate turns those hidden differences into visible ones.",
        ],
      },
      {
        h: "The three axes are three questions",
        list: [
          "z asks: is it more like 0 or like 1?",
          "x asks: is it more like |+⟩ or like |−⟩?",
          "y asks: is it more like |+i⟩ or like |−i⟩?",
        ],
        p: ["A state’s x, y and z components are the answers, from −1 to +1, to those three questions. The state is fully known when you know all three, and measuring one question disturbs the answers to the other two. That is the uncertainty principle drawn as geometry."],
      },
      {
        h: "Measurement odds in all three bases",
        p: ["The table gives the chance of the first outcome in each basis for a few states. Notice that no state is certain in all three bases at once."],
        table: "basis",
      },
      {
        h: "Reading the lab’s display",
        list: [
          "The three numbers x, y, z under the sphere are the coordinates of the tip.",
          "θ and φ are the two angles that name the same point.",
          "P(0) and P(1) are the standard-basis odds from the height.",
          "The amplitude line gives the actual complex numbers, with the global phase fixed so that the |0⟩ amplitude is real and not negative.",
        ],
      },
    ],
    tryIt: [{ label: "Watch the odds change in the lab", href: "/bloch-sphere" }, { label: "Lesson: superposition, visually", href: "/learn/superposition-visual" }],
    faq: [
      { q: "If phase does not change probabilities, why track it?", a: "Because every algorithm that gets a speedup uses interference, and interference depends on phase. Phase is stored on the sphere as longitude." },
      { q: "Can I read the amplitudes directly from the picture?", a: "Yes: the |0⟩ amplitude is cos(θ/2), and the |1⟩ amplitude has size sin(θ/2) and phase φ." },
    ],
    related: ["what-is-the-bloch-sphere", "measurement-and-bases"],
  },
  {
    slug: "single-qubit-gates-as-rotations",
    title: "Single-qubit gates as rotations of the sphere",
    summary: "X, Y, Z, H, S and T are all fixed rotations. Seeing the axis and angle explains what each gate does.",
    minutes: 8,
    sections: [
      {
        h: "Every gate is a rotation",
        p: [
          "A gate on one qubit is a 2 by 2 unitary matrix. On the Bloch sphere every such matrix acts as a rotation about some axis by some angle, up to a global phase that does not matter. That is why the sphere is such a good picture for single qubits: a circuit becomes a path of rotations.",
        ],
      },
      {
        h: "The standard gates",
        p: ["The table lists each gate’s axis and angle, and where it sends |0⟩. It is computed by the same code that powers the lab."],
        table: "gates",
      },
      {
        h: "Reading the table",
        list: [
          "The Pauli gates X, Y and Z are half-turns about the x, y and z axes.",
          "S and T are quarter and eighth turns about z. They add phase and move the state around the equator.",
          "H is a half-turn about the axis between x and z. It swaps the standard basis with the plus/minus basis, which is why it turns phase differences into probability differences.",
          "√X is a quarter-turn about x. On superconducting qubits the physical pulse is often this 90-degree x rotation, with Z rotations done in software, as McKay and colleagues describe in the sources.",
        ],
      },
      {
        h: "Why T is special",
        p: [
          "The gates H, S, X, Y and Z only ever move the six named states among themselves: they are the symmetries of the octahedron whose corners are those six points. This group is the Clifford group, and circuits made only of Clifford gates can be simulated efficiently on an ordinary computer. That is the Gottesman–Knill theorem, which Aaronson and Gottesman state in the sources for circuits of CNOT, Hadamard and phase gates.",
          "T is a rotation by only 45 degrees, so it sends |+⟩ to a point on the equator that is not one of the six. Adding T to the Clifford gates gives a set that can approximate any single-qubit rotation. Boykin and colleagues, in the sources, showed that Hadamard, T and CNOT together are universal and fault-tolerant, while Hadamard and CNOT alone are not, and that is why T gates are counted as the main cost in fault-tolerant computing. Try H then T in the lab and look at where the vector lands.",
        ],
      },
      {
        h: "Gates as moves in a puzzle",
        p: ["Because each gate is a rotation, reaching a target state is a puzzle: find the shortest chain of rotations. The challenges tab turns this into a game, and the last guide lists shortest solutions."],
      },
    ],
    tryIt: [{ label: "Apply each gate in the lab", href: "/bloch-sphere" }, { label: "Gate reference", href: "/circuit-builder/gates" }, { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" }, { label: "Dictionary: T gate", href: "/dictionary/t-gate" }],
    faq: [
      { q: "Why do S and T not change probabilities from |0⟩?", a: "They rotate about z, so |0⟩ stays on the axis. Their effect shows up on states with a component in the x–y plane." },
      { q: "Are there gates that are not rotations?", a: "Every single-qubit unitary is a rotation on the sphere. Measurement is not a unitary gate, and it is not a rotation: it jumps the vector to an axis." },
    ],
    related: ["rotation-gates-rx-ry-rz", "why-gate-order-matters"],
  },
  {
    slug: "rotation-gates-rx-ry-rz",
    title: "Rx, Ry and Rz: rotating by any angle, and preparing any state",
    summary: "The continuous rotation gates, their half-angle matrices, and a two-gate recipe for preparing any point on the sphere.",
    minutes: 7,
    sections: [
      {
        h: "Three rotations, any angle",
        p: [
          "Rx(θ), Ry(θ) and Rz(θ) rotate the Bloch vector by the angle θ about the x, y and z axes. Their matrices use θ/2 inside the cosine and sine, again because sphere angles are double state angles. For example Ry(θ) = [[cos θ/2, −sin θ/2], [sin θ/2, cos θ/2]].",
        ],
        formula: ["Rx(π) = X, Ry(π) = Y, Rz(π) = Z (each up to a global phase)", "Rz(π/2) = S, Rz(π/4) = T (up to a global phase)"],
      },
      {
        h: "Ry sets the probabilities",
        p: ["Starting from |0⟩, Ry(θ) tilts the vector down by θ in the x–z plane. The chance of reading 1 is sin²(θ/2). The table shows common angles."],
        table: "ry",
      },
      {
        h: "A recipe for any state",
        p: [
          "To prepare the state at angles (θ, φ) from |0⟩, apply Ry(θ) and then Rz(φ). The first sets the height, the second turns the vector around to the right longitude. Try it in the lab: choose Ry with an angle, then Rz with another, and compare the result with the same θ and φ set in the Set state tab.",
        ],
      },
      {
        h: "Any single-qubit gate from three rotations",
        p: ["Any single-qubit gate can be written, up to a global phase, as Rz(α) Ry(β) Rz(γ). This is the Z–Y–Z decomposition, and compilers use it to turn arbitrary gates into the rotations that hardware implements."],
      },
      {
        h: "Where rotation gates are used",
        list: [
          "Loading data: encoding a number into the angle of a qubit.",
          "Variational algorithms: circuits whose angles are tuned by an optimiser.",
          "Calibration: experimentalists scan the angle and watch the probability oscillate.",
          "Hardware: on superconducting qubits, Rz takes no time at all, because it is done by shifting the phase of the later drive pulses. McKay and colleagues, in the sources, call these virtual Z gates.",
        ],
      },
    ],
    tryIt: [{ label: "Prepare a state with Ry then Rz", href: "/bloch-sphere" }, { label: "Rotation gates in the gate reference", href: "/circuit-builder/gates#ry" }],
    faq: [
      { q: "Is Ry(π/2) the same as H?", a: "No. Ry(π/2) takes |0⟩ to |+⟩ like H does, but it rotates other states differently. H is a half-turn about a tilted axis." },
      { q: "Why is a 720-degree rotation needed to return the matrix to itself?", a: "The matrix uses half angles, so a 360-degree turn gives −1 times the identity, a global phase. The sphere cannot show it, and it has no effect on measurements." },
    ],
    related: ["single-qubit-gates-as-rotations", "why-gate-order-matters"],
  },
  {
    slug: "measurement-and-bases",
    title: "Measurement on the Bloch sphere: bases, odds and collapse",
    summary: "Measuring along an axis asks one yes/no question. The answer is random with odds from the geometry, and the vector then jumps to the axis.",
    minutes: 8,
    sections: [
      {
        h: "A measurement is a choice of axis",
        p: [
          "Measuring a qubit in the standard basis asks whether the vector is nearer the north or south pole. Measuring in the X basis asks whether it is nearer +x or −x, and in the Y basis nearer +y or −y. In general you can choose any axis, and the question is always whether the vector leans towards one end or the other.",
          "The chance of the first outcome is (1 + n·m)/2, where n is the state’s unit vector and m is the measurement axis and n·m their dot product. A state exactly along the axis gives that outcome with certainty. A state at right angles to the axis gives a fair coin.",
        ],
        formula: ["P(first outcome) = (1 + n · m) / 2"],
      },
      {
        h: "Collapse",
        p: ["After the measurement the vector sits exactly on the axis, at the end matching the result. The earlier position is lost, which is why one qubit cannot be measured twice to learn more about its original state. To find a state’s position you need many identical copies and measurements in several bases."],
      },
      {
        h: "Odds for a few states",
        table: "basis",
      },
      {
        h: "Measuring in the X or Y basis on real hardware",
        p: [
          "Most hardware only measures in the standard basis. To measure along another axis, first rotate that axis onto z, then measure in the standard basis. For the X basis, apply H and then measure. For the Y basis, apply S† and then H and then measure. In the lab, apply those gates to a state and compare the Z-basis odds with the X- or Y-basis odds you had before.",
        ],
        callout: "The Measure tab’s “many copies” counts are drawn at random, so they wobble around the exact odds by about √(p(1−p)/N). With 1,000 copies expect an error of around 1 to 2 percentage points.",
      },
      {
        h: "Learning a state from measurements",
        p: ["If you can prepare the same state again and again, measuring x, y and z on many copies lets you estimate all three coordinates. This is called state tomography. It needs more copies for more qubits, and the number grows very fast, which is one reason tomography is used on small systems only."],
      },
    ],
    tryIt: [{ label: "Measure in three bases in the lab", href: "/bloch-sphere" }, { label: "Dictionary: measurement and collapse", href: "/dictionary/measurement-collapse" }],
    faq: [
      { q: "Why can’t I read x, y and z from one measurement?", a: "One measurement gives one bit, along one axis. And it collapses the state, so the other components are lost." },
      { q: "Does measuring in the X basis change the state differently?", a: "Yes. The state collapses onto the x axis, to |+⟩ or |−⟩, instead of onto the z axis." },
    ],
    related: ["reading-the-bloch-sphere", "bloch-sphere-limits-mixed-and-entangled"],
  },
  {
    slug: "why-gate-order-matters",
    title: "Why the order of gates matters: non-commuting rotations",
    summary: "Rotations about different axes do not commute. A table of examples, the one tricky exception, and what it means for circuits.",
    minutes: 6,
    sections: [
      {
        h: "The effect",
        p: [
          "Hold a book and turn it a quarter-turn about a vertical axis, then a quarter-turn about a horizontal one. Now start again and do the two in the opposite order. The book ends up facing differently. Rotations in three dimensions do not generally commute, and the Bloch sphere makes this visible, since each gate is a rotation.",
        ],
      },
      {
        h: "Examples from |0⟩",
        table: "order",
      },
      {
        h: "Same axis always commutes",
        p: ["Rotations about the same axis commute: Rz(α) then Rz(β) is Rz(α + β) in either order. That is why S and T can be combined freely with Z. The trouble starts when the axes differ."],
      },
      {
        h: "A subtle exception: the same point, different matrices",
        p: [
          "X and Z anticommute as matrices: XZ = −ZX. The two products differ by a factor of −1, which is a global phase. On the Bloch sphere, which ignores global phase, X then Z and Z then X give the same point. So “the vectors agree” does not mean “the matrices agree”. The difference matters when the gate is controlled by another qubit, because a controlled operation turns a global phase into a relative phase.",
        ],
      },
      {
        h: "Useful identities",
        list: [
          "H·Z·H = X and H·X·H = Z: a Hadamard on each side swaps the roles of x and z.",
          "H·S·H is a quarter-turn about x, since the sandwich moves the z axis onto x.",
          "S·S = Z and T·T = S.",
        ],
        p: ["You can test any of these in the lab: apply the sequence, then compare with the single gate."],
      },
      {
        h: "What it means for circuit design",
        p: ["Compilers reorder gates only when they commute, and cancel gates only when they undo each other. When you read a circuit diagram, remember that it runs left to right and that swapping two neighbouring gates is not safe unless their rotations commute."],
      },
    ],
    tryIt: [{ label: "Compare two orders in the lab", href: "/bloch-sphere" }, { label: "Reading a circuit diagram", href: "/learn/reading-a-quantum-circuit-diagram" }],
    faq: [
      { q: "Do all quantum gates fail to commute?", a: "No. Gates on different qubits commute, and gates that rotate about the same axis commute. It is gates sharing a qubit with different axes that do not." },
      { q: "Is the order shown left to right in circuits?", a: "Yes, the first gate in time is on the left, but in the matrix product the first gate appears on the right. Be careful when you convert between the two." },
    ],
    related: ["single-qubit-gates-as-rotations", "bloch-sphere-puzzles-and-shortest-sequences"],
  },
  {
    slug: "bloch-sphere-limits-mixed-and-entangled",
    title: "What the Bloch sphere cannot show: mixed states and entanglement",
    summary: "Noisy qubits live inside the ball. A qubit entangled with another sits at the centre. And two qubits cannot be drawn as two spheres.",
    minutes: 7,
    sections: [
      {
        h: "Inside the ball",
        p: [
          "Every point on the surface is a pure state: one definite quantum state. Points inside the ball, at distance less than 1 from the centre, are mixed states: statistical blends of pure states, or a qubit whose partner we have ignored. The distance from the centre is the length of the Bloch vector, and the centre itself is the completely random state, equally likely to give any outcome in any basis.",
        ],
      },
      {
        h: "Noise shrinks the vector",
        p: [
          "Decoherence moves a qubit from the surface towards the interior. One kind, dephasing, squeezes the vector towards the z axis, so a state on the equator loses its phase information while keeping its 0/1 odds. Another kind, amplitude damping, pulls the vector towards |0⟩, which is energy loss. The simplest kind, depolarising noise, shrinks the whole vector evenly towards the centre.",
          "This lab shows pure states only. The Entanglement Lab applies noise to two-qubit states, and the density matrix lesson covers the one-qubit case.",
        ],
      },
      {
        h: "Entanglement looks like noise",
        p: [
          "Take one qubit of a Bell pair and describe it alone. Its Bloch vector has length 0, the centre of the ball, because on its own it is completely random. Yet the pair as a whole is in a single pure state. Part of a pure entangled state looks mixed. This is the same “whole known, parts unknown” signature described in the Entanglement Lab.",
          "More generally, when the whole system is in a pure state, the length of one qubit’s Bloch vector measures how much entanglement it shares with the rest: length 1 means no entanglement at all with anything else, and length 0 means maximal. For two qubits this is exact: with Wootters’ concurrence C, in the sources, the length is r = √(1 − C²), and the checking guide confirms it on 200 random states.",
        ],
      },
      {
        h: "Why not two spheres for two qubits?",
        p: [
          "Two spheres would hold 2 + 2 = 4 real numbers. Two qubits actually have 6 free real numbers for a pure state (after normalisation and phase), and a general mixed state has 15. Two separate spheres can only show product states. The extra numbers describe correlations between the qubits, which have no place in a single-qubit picture.",
        ],
      },
      {
        h: "Practical advice",
        list: [
          "Use the Bloch sphere for single qubits, gate design and calibration.",
          "For multi-qubit circuits use the state vector or density matrix, as in the Circuit Builder’s Qubits tab, which shows one Bloch vector per qubit and its length.",
          "Treat a short Bloch vector as a warning sign: noise, or entanglement with something you are not looking at.",
        ],
      },
    ],
    tryIt: [{ label: "Entanglement Lab", href: "/entanglement-visualizer" }, { label: "Lesson: density matrices and mixed states", href: "/learn/density-matrices-mixed-states" }, { label: "Dictionary: density matrix", href: "/dictionary/density-matrix" }],
    faq: [
      { q: "Can a gate ever take a qubit from the surface to the inside?", a: "No. Gates are rotations and keep the vector on the surface. Only noise, measurement without looking at the result, or entanglement with another system can shorten it." },
      { q: "What is the Bloch vector length of a measured but unread qubit?", a: "If you measure and then forget the result, the state is a mix of the two outcomes, a point on the measurement axis inside the ball." },
    ],
    related: ["measurement-and-bases", "reading-the-bloch-sphere"],
  },
  {
    slug: "bloch-sphere-puzzles-and-shortest-sequences",
    title: "Bloch sphere puzzles: shortest gate sequences and strategy",
    summary: "The shortest solutions to the lab’s challenges, found by exhaustive search, plus a way of thinking that finds them by hand.",
    minutes: 7,
    sections: [
      {
        h: "The challenge",
        p: ["Starting from |0⟩, reach a target point using the gates H, S, S†, T, T†, X, Y and Z. The shortest sequences below were found by a breadth-first search over all sequences, so no shorter one exists with these gates."],
        table: "puzzles",
      },
      {
        h: "How to think about it",
        list: [
          "Height first: H moves a pole to the equator, X moves a pole to the other pole.",
          "Longitude second: once on the equator, Z, S, S†, T and T† only spin the vector around the z axis, by 180, 90, −90, 45 and −45 degrees.",
          "Tilting off the equator needs another H, because only gates with an axis other than z change the height.",
          "A sandwich H·T·H is a rotation by 45 degrees about x. It tilts a pole by 45 degrees.",
        ],
      },
      {
        h: "Counting cost",
        p: [
          "In fault-tolerant machines the T gate is the expensive one. A sequence with the fewest T gates is usually preferred over one with the fewest total gates. In the table the first five challenges use no T gate at all, because their targets are among the six named points that Clifford gates reach.",
        ],
      },
      {
        h: "What about any target?",
        p: [
          "Sequences of H and T can get arbitrarily close to any point on the sphere, but the sequence length grows as the accuracy improves. The Solovay–Kitaev theorem says the length grows only polynomially in the logarithm of the inverse accuracy, so approximating a rotation to high precision is feasible. Dawson and Nielsen, in the sources, give an algorithm whose sequences have length O(log^c(1/ε)) with c = 3.97. Practical compilers use more specialised methods. Ross and Selinger give one for z-rotations whose typical T count is 3 log₂(1/ε) plus a much smaller term.",
        ],
        callout: "As an illustration, Qiskit’s Solovay-Kitaev implementation approximates Rz(1) with 767 gates, 423 of them T or T†, to an error of 8.6 × 10⁻³, while the leading term of Ross and Selinger gives about 21 T gates at that accuracy. The checking guide prints the run.",
      },
      {
        h: "Make your own",
        p: ["Use the Set state tab to put the vector somewhere, note the coordinates, then see if you can reach the same point from |0⟩ with a short sequence. Points on the six axes and on the equator at multiples of 45 degrees are easy. Points such as 60 degrees north need Ry and are not reachable exactly with a short H, T sequence."],
      },
    ],
    tryIt: [{ label: "Play the challenges", href: "/bloch-sphere" }, { label: "Universal gate sets", href: "/dictionary/universal-gate-set" }],
    faq: [
      { q: "Why does the search stop at 8 gates?", a: "The lab’s search is limited for speed. All the listed challenges are solved well within that limit." },
      { q: "Is the shortest solution unique?", a: "Often not. Different sequences can reach the same point, for example H then Z and H then Y both reach |−⟩ from |0⟩. The lab shows one shortest solution." },
    ],
    related: ["why-gate-order-matters", "single-qubit-gates-as-rotations"],
  },
  {
    slug: "check-the-bloch-sphere-lab",
    title: "Checking every number against Qiskit",
    summary: "Two scripts, one that runs the lab’s own rotation engine and one that applies Qiskit’s gate matrices to state vectors instead, with the shortest puzzle solutions found again by a separate search.",
    minutes: 8,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "The lab never touches a quantum state. It stores a qubit as a three-dimensional unit vector and moves it with Rodrigues’ rotation formula, using an axis and an angle for each gate. That is a correct picture only if every axis, every angle and every sign of rotation is right. A gate turned the wrong way, an S where S† was meant, or a Hadamard about the wrong diagonal would still draw a vector on the sphere, and nothing on the screen would look wrong.",
          "So the numbers were checked in a way that does not use the rotation picture at all. The first script, check_lab.mjs, compiles the lab’s engine with the TypeScript compiler and prints the six named states with their angles and amplitudes, every fixed gate applied to seven states, the rotation gates at four angles, the Ry table, the two-gate recipe, the measurement odds, the gate-order pairs, a list of identities, the shortest puzzle solutions and the seeded measurement counts. It writes them all to lab.json.",
          "The second script, check_python.py, rebuilds each state as a Qiskit state vector, applies Qiskit’s own matrix for each gate, and reads the Bloch vector back as the expectation values of the Pauli X, Y and Z operators. It also extracts the axis and angle of every gate from its 2 × 2 matrix, measures in the X and Y bases by rotating them onto z as hardware does, and searches for the shortest puzzle solutions over state vectors rather than over Bloch vectors.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: ["The script compiles the engine and the seeded random-number generator it uses, and calls the same functions that the tabs and tables call. It runs in under a second."],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: ["The Python script reads lab.json only to compare, and stops at the first disagreement. It runs in a second or two."],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script. It needs Qiskit and NumPy (pip install qiskit numpy)." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed",
        list: [
          "Every image of every fixed gate, on the six named states and on one state off the axes, agrees with Qiskit to about 10⁻¹⁵. So do Rx, Ry and Rz at four angles each.",
          "The axis and angle that the lab assigns to each gate are the ones in the gate’s own matrix. S† and T† come out of the matrix as turns of 270 and 315 degrees, which are the same rotations as the lab’s −90 and −45 degrees.",
          "The amplitudes printed under the sphere, with the |0⟩ amplitude made real and not negative, are Qiskit’s state vectors with the same choice of global phase.",
          "Measuring in the X basis by applying H, and in the Y basis by applying S† then H, gives exactly the lab’s odds (1 + n·m)/2 for every state in the basis table.",
          "The identities in the gate-order guide hold: H Z H is X, H X H is Z, H S H is √X, S S is Z and T T is S. X then Z and Z then X land on the same point, while their matrices differ by a sign. Rz(2π) is minus the identity, and only Rz(4π) is the identity, which is the 720-degree statement of the rotation guide.",
          "A separate breadth-first search over Qiskit state vectors finds the same shortest lengths for all eight challenges, and confirms that the lab’s sequence reaches each target. The lab’s search identifies states by rounding the Bloch vector to 1/2000, so this check matters: a coarse rounding could merge two nearby points and report a solution that misses.",
          "The seeded counts of the Measure tab fall within 2.2 standard deviations of the exact odds in five runs of 1,000 copies, and the spread √(p(1−p)/N) is 1.1 percentage points for p = 0.85, which is the ‘1 to 2 percentage points’ of the measurement guide.",
        ],
      },
      {
        h: "Two statements checked beyond the lab",
        list: [
          "For 200 random pure states of two qubits, the length r of one qubit’s Bloch vector and Wootters’ concurrence C satisfy r² + C² = 1 to 10⁻¹⁵, and one qubit of a Bell pair has r = 0. That is the exact form of the statement in the mixed-states guide that a short vector signals entanglement.",
          "Qiskit’s Solovay-Kitaev implementation, approximating Rz(1) with H, T and T†, gives 35 gates at the first level of recursion and 767 at the third, where the error is 8.6 × 10⁻³. Of those 767, 423 are T or T† gates, against 21 for the leading term 3 log₂(1/ε) that Ross and Selinger give for their method at the same accuracy. That is the gap the puzzles guide describes between the theorem and practical compilers.",
        ],
      },
      {
        h: "What the check does not cover",
        list: [
          "The drawing itself: the 3D projection, the drag to turn the sphere and the animation of each rotation. Only the numbers behind them are checked.",
          "Noise. The lab shows ideal gates on pure states, and so does the check.",
          "Anything about real devices. Qiskit is used here as an exact matrix calculator, not as a simulator of hardware.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: apply S† then H and compare with the Y-basis odds", href: "/bloch-sphere" },
      { label: "Guide: Bloch sphere puzzles", href: "/bloch-sphere#bloch-sphere-puzzles-and-shortest-sequences" },
      { label: "Circuit Builder", href: "/circuit-builder" },
    ],
    faq: [
      { q: "Why compare a rotation with a matrix?", a: "Because they are two different descriptions of the same gate. If the axis, angle or direction of a rotation were wrong, the matrix calculation would disagree." },
      { q: "Did the check find a mistake in the lab?", a: "No. Every number agreed. It did turn up two places where the guides could say more, the concurrence relation and the gate counts of compilers, which are now in the guides." },
      { q: "Why search for the puzzle solutions again?", a: "The lab compares Bloch vectors after rounding them, which could in principle merge two different points. The second search compares state vectors up to a global phase." },
      { q: "Can I run the check myself?", a: "Yes. Both scripts and their outputs are above, unedited." },
    ],
    related: ["single-qubit-gates-as-rotations", "bloch-sphere-puzzles-and-shortest-sequences", "what-the-bloch-sphere-sources-say"],
  },
  {
    slug: "what-the-bloch-sphere-sources-say",
    title: "What the sources say",
    summary: "The seven papers behind this page’s statements about Clifford gates, universality, compiling, hardware Z gates and entanglement, and what each one reports.",
    minutes: 6,
    sections: [
      {
        h: "How this list was made",
        p: [
          "An earlier version of this page listed a textbook, a 1946 paper and a review without saying what in them supported which statement. Every source below was opened for this version, at the abstract or the full text, and the guides now say which statement rests on which source. The geometry itself, the formulas for the angles, the odds and the gates, does not rest on a citation here: it is checked line by line against Qiskit’s matrices in the previous guide.",
        ],
      },
      {
        h: "The name",
        list: [
          "Bloch, 1946. The sphere carries Felix Bloch’s name. His October 1946 papers in Physical Review, Nuclear Induction and, with Hansen and Packard, The Nuclear Induction Experiment, set out the theory and experiment of nuclear induction, the detection of nuclear spins precessing in a magnetic field, as an article in the American Physical Society’s Physics magazine recounts. The page uses the source for the name and the history only.",
        ],
      },
      {
        h: "Clifford gates, T and universality",
        list: [
          "Aaronson and Gottesman, 2004. The abstract states the Gottesman-Knill theorem: circuits of CNOT, Hadamard and phase gates, the stabilizer circuits, can be simulated efficiently on a classical computer. The gates guide uses it for the claim about Clifford gates.",
          "Boykin, Mor, Pulver, Roychowdhury and Vatan, 1999. Hadamard, the gate σz^(1/4), which is T up to a global phase, and CNOT form a universal and fault-tolerant basis, while CNOT and Hadamard alone are not universal. The gates guide uses it for why T is added.",
          "Dawson and Nielsen, 2005. The Solovay-Kitaev algorithm outputs a sequence of length O(log^c(1/ε)) with c = 3.97 that approximates a desired gate to accuracy ε, in time O(log^2.71(1/ε)). The puzzles guide uses it for how sequence length grows with accuracy.",
          "Ross and Selinger, 2014. An algorithm that approximates z-rotations with Clifford and T gates and no extra qubits, optimal given a factoring oracle and near-optimal otherwise, with a typical T count of 3 log₂(1/ε) plus a much smaller term. The puzzles guide uses it for what practical compilers achieve.",
        ],
      },
      {
        h: "Hardware",
        list: [
          "McKay and colleagues, 2017. On superconducting qubits, Z gates are virtual: they take zero time and are done through the phase of the later drive pulses. The physical pulses are X gates of 90 degrees, one of which took 13.3 ns with an error of about 2 × 10⁻⁴ in their experiment. The rotation guide uses it for the statement that Rz is nearly free on such devices, and the gates guide for √X as a native gate.",
        ],
      },
      {
        h: "Entanglement and the length of the vector",
        list: [
          "Wootters, 1998. For a pure state of two qubits, the entanglement is a function of the concurrence C, through the quantity (1 + √(1 − C²))/2, which is the larger eigenvalue of one qubit’s density matrix. Since that eigenvalue is (1 + r)/2 for a Bloch vector of length r, r = √(1 − C²). The mixed-states guide uses it, and the checking guide confirms it on 200 random states.",
        ],
      },
      {
        h: "What no source here gives",
        list: [
          "A textbook derivation of the Bloch sphere. The page derives the formulas itself and checks them against Qiskit rather than citing a book it could not open.",
          "Gate counts for a named compiler at a named accuracy. The numbers in the checking guide come from Qiskit’s Solovay-Kitaev implementation on one rotation, and are an illustration, not a benchmark.",
          "The error rates of any current device.",
        ],
      },
    ],
    tryIt: [
      { label: "Dictionary: Bloch sphere", href: "/dictionary/bloch-sphere" },
      { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" },
      { label: "Dictionary: universal gate set", href: "/dictionary/universal-gate-set" },
    ],
    faq: [
      { q: "Why is the textbook no longer listed?", a: "It could not be opened for this version, and every statement it was cited for is now checked directly against Qiskit." },
      { q: "Is the Solovay-Kitaev theorem used in practice?", a: "It guarantees that short approximations exist. Practical compilers for single-qubit rotations use specialised methods such as that of Ross and Selinger, which need far fewer T gates." },
      { q: "Is Rz free on every device?", a: "No. McKay and colleagues show it for superconducting qubits driven with microwave pulses. Other platforms have their own costs." },
      { q: "What is concurrence?", a: "A measure of entanglement for two qubits defined by Wootters. For a pure state it is 0 for a product state and 1 for a Bell state." },
    ],
    related: ["single-qubit-gates-as-rotations", "bloch-sphere-limits-mixed-and-entangled", "check-the-bloch-sphere-lab"],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
