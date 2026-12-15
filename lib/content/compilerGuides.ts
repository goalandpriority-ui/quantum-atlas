import type { Reference } from "@/lib/content/gatesGuide";

export const QC_REVIEWED = "15 December 2026";

export type QcSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "gates" | "optimize" | "route" | "success";
};

export type QcGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: QcSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "Barenco et al., “Elementary gates for quantum computation”, arXiv:quant-ph/9503016 (submitted 23 March 1995), Physical Review A 52, 3457", url: "https://arxiv.org/abs/quant-ph/9503016", note: "Used for the result that one-bit gates together with the two-bit exclusive-or (the cx) are universal, for Lemma 4.1, which writes any one-qubit unitary as a phase times a z rotation, a y rotation and a z rotation, and for constructions of controlled gates including the Toffoli gate." },
  { label: "Vatan and Williams, “Optimal Quantum Circuits for General Two-Qubit Gates”, arXiv:quant-ph/0308006 (first version 1 August 2003), Physical Review A 69, 032315", url: "https://arxiv.org/abs/quant-ph/0308006", note: "Used for the construction of any two-qubit gate with at most 3 CNOT gates and 15 elementary one-qubit gates, and for the statement that this is optimal for circuits built from CNOT, y and z rotations and phase gates." },
  { label: "Shende, Markov and Bullock, “Minimal Universal Two-qubit Quantum Circuits”, arXiv:quant-ph/0308033 (submitted 6 August 2003), Physical Review A 69, 062321", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0308033", note: "Used for the result that, if the CNOT is the only two-qubit gate available, three CNOT gates are required for a general two-qubit operator, and for Corollary III.2, that almost all two-qubit operators need at least 3 CNOT and 15 one-qubit gates, without ancilla qubits." },
  { label: "Shende and Markov, “On the CNOT-cost of TOFFOLI gates”, arXiv:0803.2316 (submitted 15 March 2008)", url: "https://arxiv.org/abs/0803.2316", note: "Used for the result that the standard six-CNOT circuit for the Toffoli gate uses the least possible number of CNOT gates, and for the lower bound of 2n CNOT gates for the n-qubit analogue." },
  { label: "McKay, Wood, Sheldon, Chow and Gambetta, “Efficient Z-Gates for Quantum Computing”, arXiv:1612.00858 (first version 2 December 2016), Physical Review A 96, 022330", url: "https://arxiv.org/abs/1612.00858", note: "Used for z gates done virtually, with zero duration, by changing the phase of later pulses, for building any one-qubit unitary from these and two X(π/2) pulses, and for their reported X(π/2) gate of 13.3 ns with error 1.95 × 10⁻⁴." },
  { label: "IBM Quantum documentation, “Native gates and operations”", url: "https://docs.quantum.ibm.com/guides/native-gates", note: "Used for the native gates of three IBM processor families as listed when opened: CZ with RZ, SX, X and ID on Heron, ECR with RZ, SX, X and ID on Eagle, and CX on Falcon. This shows that rz, sx and cx is one set among several in use." },
  { label: "Li, Ding and Xie, “Tackling the Qubit Mapping Problem for NISQ-Era Quantum Devices”, arXiv:1809.02573 (first version 7 September 2018)", url: "https://ar5iv.labs.arxiv.org/html/1809.02573", note: "Used for the SABRE algorithm: a SWAP-based search that keeps a front layer of gates, scores candidate SWAPs with a heuristic that looks at upcoming gates, includes a decay term that trades depth against gate count, and finds an initial mapping by routing forward and backward from a random start. Also used for its statement that the qubit mapping problem has been proved NP-complete, citing earlier work." },
  { label: "Cowtan, Dilkes, Duncan, Krajenbrink, Simmons and Sivarajah, “On the qubit routing problem”, arXiv:1902.08091 (submitted 21 February 2019), TQC 2019", url: "https://arxiv.org/abs/1902.08091", note: "Used for a routing method that works for any architecture, implemented in the tket compiler, and the report that it reduces two-qubit gate count and depth compared with other implementations." },
  { label: "Botea, Kishimoto and Marinescu, “On the Complexity of Quantum Circuit Compilation”, Proceedings of SoCS 2018, pages 138 to 142", url: "https://ojs.aaai.org/index.php/SOCS/article/view/18463", note: "Used for the result that the version of quantum circuit compilation that minimises the makespan is NP-complete, presented as the first study of the complexity of the problem." },
];

const CHECK1 = `# How many cx does a two-qubit gate need? Qiskit's two-qubit decomposer with cx
# as the only entangling gate, on random two-qubit unitaries and on named gates.
# Also: the cx count Qiskit reaches for a Toffoli, and a check that the lab's
# 6-cx Toffoli sequence is exact.
import numpy as np
from collections import Counter
from qiskit import QuantumCircuit, transpile
from qiskit.circuit.library import CXGate, CZGate, SwapGate, CPhaseGate, iSwapGate
from qiskit.quantum_info import random_unitary, Operator
from qiskit.synthesis import TwoQubitBasisDecomposer

dec = TwoQubitBasisDecomposer(CXGate())
counts = Counter()
worst = 0.0
for s in range(500):
    U = random_unitary(4, seed=s)
    c = dec(U.data)
    counts[c.count_ops().get("cx", 0)] += 1
    worst = max(worst, np.max(np.abs(Operator(c).data - U.data)))
print("random two-qubit unitaries, cx needed:", dict(counts), " largest difference", f"{worst:.1e}")
for name, g in [("CZ", CZGate()), ("controlled phase 0.8", CPhaseGate(0.8)), ("SWAP", SwapGate()), ("iSWAP", iSwapGate())]:
    print(f"{name}: {dec(Operator(g).data).count_ops().get('cx', 0)} cx")

qc = QuantumCircuit(3); qc.ccx(0, 1, 2)
for lvl in (1, 3):
    t = transpile(qc, basis_gates=["rz", "sx", "cx"], optimization_level=lvl, seed_transpiler=11)
    print(f"Toffoli, Qiskit level {lvl}: {t.count_ops().get('cx', 0)} cx")

lab = QuantumCircuit(3)  # the lab's sequence, a, b, t = 0, 1, 2
lab.h(2); lab.cx(1, 2); lab.tdg(2); lab.cx(0, 2); lab.t(2); lab.cx(1, 2); lab.tdg(2); lab.cx(0, 2)
lab.t(1); lab.t(2); lab.h(2); lab.cx(0, 1); lab.t(0); lab.tdg(1); lab.cx(0, 1)
print("lab Toffoli equals CCX:", Operator(lab).equiv(Operator(qc)), "| cx:", lab.count_ops()["cx"], "T-type:", lab.count_ops()["t"] + lab.count_ops()["tdg"])`;

const CHECK2 = `# Independent greedy router: for each two-qubit gate, while its qubits are not
# coupled, swap the first one step along a shortest path toward the second.
# The circuits are rebuilt here from their definitions, decomposed to cx.
import networkx as nx

def mulberry32(seed):
    a = seed & 0xFFFFFFFF
    def imul(x, y):
        return (x * y) & 0xFFFFFFFF
    def nxt():
        nonlocal a
        a = (a + 0x6D2B79F5) & 0xFFFFFFFF
        t = a
        t = imul(t ^ (t >> 15), t | 1)
        t ^= (t + imul(t ^ (t >> 7), t | 61)) & 0xFFFFFFFF
        return ((t ^ (t >> 14)) & 0xFFFFFFFF) / 4294967296
    return nxt

def cx_pairs(kind, n, seed=1):
    pairs = []
    if kind == "ghz":
        pairs = [(0, i) for i in range(1, n)]
    elif kind == "qft":
        for j in range(n - 1, -1, -1):
            for k in range(j - 1, -1, -1):
                pairs += [(k, j), (k, j)]          # controlled phase = 2 cx
        for i in range(n // 2):
            a, b = i, n - 1 - i
            pairs += [(a, b), (b, a), (a, b)]      # SWAP = 3 cx
    elif kind == "toffoli":
        for i in range(n - 2):
            a, b, t = i, i + 1, i + 2              # standard 6-cx Toffoli
            pairs += [(b, t), (a, t), (b, t), (a, t), (a, b), (a, b)]
    else:
        r = mulberry32(seed * 7919)
        for _ in range(2 * n):
            for _ in range(n):
                r()                                 # one-qubit gate choice
            a = int(r() * n)
            b = int(r() * (n - 1))
            if b >= a:
                b += 1
            pairs.append((a, b))
    return pairs

def graph(topo, n):
    g = nx.Graph()
    g.add_nodes_from(range(n))
    if topo == "line":
        g.add_edges_from((i, i + 1) for i in range(n - 1))
    elif topo == "ring":
        g.add_edges_from((i, (i + 1) % n) for i in range(n))
    elif topo == "star":
        g.add_edges_from((0, i) for i in range(1, n))
    return g

def route(pairs, topo, n, pick=0):
    g = graph(topo, n)
    pos = list(range(n))                            # logical -> physical
    swaps = 0
    for a, b in pairs:
        while not g.has_edge(pos[a], pos[b]):
            paths = sorted(nx.all_shortest_paths(g, pos[a], pos[b]))
            path = paths[pick % len(paths)] if pick >= 0 else paths[-1]
            p, q = path[0], path[1]
            la, lb = pos.index(p), pos.index(q)
            pos[la], pos[lb] = q, p
            swaps += 1
    return swaps

# SWAP counts read from the lab's own code (compile with one layout).
LAB = {"ghz-4-line": 2, "ghz-4-ring": 2, "ghz-4-star": 0, "qft-4-line": 5, "qft-4-ring": 4, "qft-4-star": 6,
       "toffoli-4-line": 7, "toffoli-4-ring": 4, "toffoli-4-star": 8, "random-4-line": 7, "random-4-ring": 1,
       "random-4-star": 3, "ghz-5-line": 3, "ghz-5-ring": 3, "ghz-5-star": 0, "qft-5-line": 11, "qft-5-ring": 9,
       "qft-5-star": 10, "toffoli-5-line": 11, "toffoli-5-ring": 7, "toffoli-5-star": 12, "random-5-line": 14,
       "random-5-ring": 7, "random-5-star": 6}

agree = 0
for n in (4, 5):
    for kind in ("ghz", "qft", "toffoli", "random"):
        row = []
        for topo in ("line", "ring", "star"):
            s = route(cx_pairs(kind, n), topo, n)
            key = f"{kind}-{n}-{topo}"
            agree += s == LAB[key]
            row.append(f"{topo} {s} (lab {LAB[key]})")
        print(f"{kind:8s} n={n}: " + ", ".join(row))
print(f"agree in {agree} of {len(LAB)} cases")
# On a ring with an even number of qubits, two opposite qubits have two
# shortest paths. Take the other one and count again.
for kind in ("qft", "random"):
    print(f"{kind} n=4 ring, other tie choice: {route(cx_pairs(kind, 4), 'ring', 4, pick=-1)}")`;

const CHECK3 = `// Runs the lab's own compiler (lib/quantum/qc.ts compiled to JavaScript) on every
// one of the 120 starting layouts of five qubits, and reports the cx count after
// level-2 optimisation: identity layout, best, mean and worst.
const q = require("./qc.js");
function perms(a) {
  if (a.length <= 1) return [a];
  const r = [];
  a.forEach((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).forEach((p) => r.push([x].concat(p))));
  return r;
}
const P = perms([0, 1, 2, 3, 4]);
for (const t of ["line", "ring", "star"]) {
  for (const k of ["ghz", "qft", "toffoli", "random"]) {
    const base = q.translate1q(q.decomposeTo2q(q.benchmark(k, 5, 1)), true);
    const v = P.map((p) => q.stats(q.toNative(q.route(base, t, p).circ, 2)).cx);
    const best20 = q.compile(q.benchmark(k, 5, 1), t, 2, 20, 3).stats.cx;
    const mean = v.reduce((a, b) => a + b, 0) / v.length;
    console.log(\`\${t.padEnd(5)} \${k.padEnd(8)} identity \${v[0]}, best of 20 \${best20}, best of 120 \${Math.min(...v)}, mean \${mean.toFixed(1)}, worst \${Math.max(...v)}\`);
  }
}`;

const CHECK4 = `# Density-matrix check of the lab's success estimate. Each compiled circuit is run
# on a random product input state. After every cx, a two-qubit Pauli error hits
# the pair with probability p (one of the 15 non-identity Paulis, uniformly);
# after every sx, a one-qubit Pauli error with probability p1. The fidelity with
# the noiseless output is compared with (1 - p1)^sx * (1 - p)^cx.
import json, itertools
import numpy as np

N = 4
I2 = np.eye(2); X = np.array([[0, 1], [1, 0]]); Y = np.array([[0, -1j], [1j, 0]]); Z = np.diag([1, -1])
SX = 0.5 * np.array([[1 + 1j, 1 - 1j], [1 - 1j, 1 + 1j]])
def rz(a): return np.diag([np.exp(-0.5j * a), np.exp(0.5j * a)])
CX = np.array([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]])  # basis |control, target>

def full(gate, qubits):
    # Matrix of \`gate\` on \`qubits\` of N; qubit 0 is the least significant bit.
    d = 2 ** N; U = np.zeros((d, d), complex); k = len(qubits)
    for col in range(d):
        sub = 0
        for j, q in enumerate(qubits): sub |= ((col >> q) & 1) << (k - 1 - j)
        for r in range(2 ** k):
            row = col
            for j, q in enumerate(qubits):
                bit = (r >> (k - 1 - j)) & 1
                row = (row & ~(1 << q)) | (bit << q)
            U[row, col] += gate[r, sub]
    return U

P1 = [X, Y, Z]
P2 = [np.kron(a, b) for a, b in itertools.product([I2, X, Y, Z], repeat=2)][1:]

def run(ops, p, p1, rho):
    for op in ops:
        if op["g"] == "cx":
            U = full(CX, op["q"]); rho = U @ rho @ U.conj().T
            if p:
                Ps = [full(P, op["q"]) for P in P2]
                rho = (1 - p) * rho + (p / 15) * sum(P @ rho @ P.conj().T for P in Ps)
        else:
            g = SX if op["g"] == "sx" else rz(op["a"])
            U = full(g, op["q"]); rho = U @ rho @ U.conj().T
            if op["g"] == "sx" and p1:
                Ps = [full(P, op["q"]) for P in P1]
                rho = (1 - p1) * rho + (p1 / 3) * sum(P @ rho @ P.conj().T for P in Ps)
    return rho

rng = np.random.default_rng(7)
psi = np.array([1.0 + 0j])
for _ in range(N):
    v = rng.normal(size=2) + 1j * rng.normal(size=2); psi = np.kron(v / np.linalg.norm(v), psi)
rho0 = np.outer(psi, psi.conj())

circs = json.load(open("compiled4.json"))
p1 = 0.0003
for p in (0.005, 0.02):
    print(f"two-qubit error p = {p}, one-qubit error p1 = {p1}")
    for name, c in circs.items():
        ideal = run(c["ops"], 0, 0, rho0)
        noisy = run(c["ops"], p, p1, rho0)
        F = float(np.real(np.trace(ideal @ noisy)))
        est = (1 - p1) ** c["sx"] * (1 - p) ** c["cx"]
        print(f"  {name:16s} {c['cx']:2d} cx  simulated {F:.4f}  formula {est:.4f}  gap {F - est:+.4f}")`;

const CHECK5 = `# The lab's five-qubit benchmarks compiled by Qiskit's transpiler for comparison:
# native gates rz, sx, cx, the same coupling maps, optimisation levels 1 and 3.
import math
from qiskit import QuantumCircuit, transpile, __version__
from qiskit.transpiler import CouplingMap

def mulberry32(seed):
    a = seed & 0xFFFFFFFF
    def imul(x, y): return (x * y) & 0xFFFFFFFF
    def nxt():
        nonlocal a
        a = (a + 0x6D2B79F5) & 0xFFFFFFFF
        t = a
        t = imul(t ^ (t >> 15), t | 1)
        t ^= (t + imul(t ^ (t >> 7), t | 61)) & 0xFFFFFFFF
        return ((t ^ (t >> 14)) & 0xFFFFFFFF) / 4294967296
    return nxt

def bench(kind, n=5, seed=1):
    qc = QuantumCircuit(n)
    if kind == "ghz":
        qc.h(0)
        for i in range(1, n): qc.cx(0, i)
    elif kind == "qft":
        for j in range(n - 1, -1, -1):
            qc.h(j)
            for k in range(j - 1, -1, -1): qc.cp(math.pi / 2 ** (j - k), k, j)
        for i in range(n // 2): qc.swap(i, n - 1 - i)
    elif kind == "toffoli":
        for i in range(n - 2): qc.ccx(i, i + 1, i + 2)
    else:
        r = mulberry32(seed * 7919)
        for _ in range(2 * n):
            for k in range(n): getattr(qc, ["h", "t", "s", "x"][int(r() * 4)])(k)
            a = int(r() * n); b = int(r() * (n - 1))
            if b >= a: b += 1
            qc.cx(a, b)
    return qc

def cmap(topo, n=5):
    if topo == "line": return CouplingMap.from_line(n)
    if topo == "ring": return CouplingMap.from_ring(n)
    return CouplingMap([[0, i] for i in range(1, n)] + [[i, 0] for i in range(1, n)])

LAB = {"ghz": (4, 7, 7, 6, 4), "qft": (26, 59, 53, 44, 44), "toffoli": (18, 51, 49, 27, 43), "random": (10, 52, 22, 22, 28)}
print("Qiskit", __version__)
print("cx counts. lab: all-to-all, line (identity layout), line (best of 20), ring (best of 20), star (best of 20)")
for kind in ("ghz", "qft", "toffoli", "random"):
    qc = bench(kind)
    row = []
    for lvl in (1, 3):
        a = transpile(qc, basis_gates=["rz", "sx", "cx"], optimization_level=lvl, seed_transpiler=11)
        cells = [a.count_ops().get("cx", 0)]
        for topo in ("line", "ring", "star"):
            t = transpile(qc, basis_gates=["rz", "sx", "cx"], coupling_map=cmap(topo), optimization_level=lvl, seed_transpiler=11)
            cells.append(t.count_ops().get("cx", 0))
        row.append(f"level {lvl}: all {cells[0]}, line {cells[1]}, ring {cells[2]}, star {cells[3]}")
    L = LAB[kind]
    print(f"{kind:8s} lab: all {L[0]}, line {L[1]} / {L[2]}, ring {L[3]}, star {L[4]}")
    for s in row: print("         Qiskit " + s)`;

const EXPORT = `// Export five four-qubit circuits compiled by the lab (level 2, identity layout)
// as JSON, for the density-matrix check in c4.py.
const q = require("./qc.js");
const out = {};
for (const [k, t] of [["qft", "all"], ["qft", "line"], ["ghz", "line"], ["toffoli", "line"], ["random", "line"]]) {
  const r = q.compile(q.benchmark(k, 4, 1), t, 2, 1, 3);
  out[\`\${k} on \${t}\`] = { ops: r.circ.ops, cx: r.stats.cx, sx: r.stats.sx };
}
require("fs").writeFileSync("compiled4.json", JSON.stringify(out));
console.log(Object.entries(out).map(([k, v]) => \`\${k}: \${v.cx} cx, \${v.sx} sx\`).join("\\n"));`;

const DEMO = `import numpy as np
from collections import deque

I2 = np.eye(2); X = np.array([[0, 1], [1, 0]], complex); H = np.array([[1, 1], [1, -1]], complex) / np.sqrt(2)
T = np.diag([1, np.exp(1j * np.pi / 4)]); Tdg = T.conj().T
def rz(a): return np.diag([np.exp(-1j * a / 2), np.exp(1j * a / 2)])
SX = 0.5 * np.array([[1 + 1j, 1 - 1j], [1 - 1j, 1 + 1j]])

def same(a, b):                                   # equal up to a global phase
    k = np.vdot(a.ravel(), b.ravel()); k /= abs(k)
    return np.abs(a * k - b).max()

def embed(n, gate, qs):                           # gate on qubits qs (first qubit is the most significant bit of the gate)
    D = 2 ** n; U = np.zeros((D, D), complex)
    for col in range(D):
        bits = [(col >> q) & 1 for q in range(n)]
        sub = 0
        for q in qs: sub = 2 * sub + bits[q]
        for out in range(2 ** len(qs)):
            amp = gate[out, sub]
            if amp == 0: continue
            nb = bits[:]
            for k, q in enumerate(qs): nb[q] = (out >> (len(qs) - 1 - k)) & 1
            U[sum(b << q for q, b in enumerate(nb)), col] += amp
    return U

CX = np.array([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]], complex)
SWAP = np.eye(4)[[0, 2, 1, 3]].astype(complex)
CZ = np.diag([1, 1, 1, -1]).astype(complex)
def CP(l): return np.diag([1, 1, 1, np.exp(1j * l)])
CCX = np.eye(8, dtype=complex); CCX[[6, 7]] = CCX[[7, 6]]

def run(n, ops):                                  # ops: (gate matrix, qubits)
    U = np.eye(2 ** n, dtype=complex)
    for g, qs in ops: U = embed(n, g, qs) @ U
    return U

# 1. gate identities used by the decomposition
l = 0.7
print("h    : %.1e" % same(run(1, [(H, [0])]), run(1, [(rz(np.pi / 2), [0]), (SX, [0]), (rz(np.pi / 2), [0])])))
print("cz   : %.1e" % same(run(2, [(CZ, [0, 1])]), run(2, [(H, [1]), (CX, [0, 1]), (H, [1])])))
print("swap : %.1e" % same(run(2, [(SWAP, [0, 1])]), run(2, [(CX, [0, 1]), (CX, [1, 0]), (CX, [0, 1])])))
print("cp   : %.1e" % same(run(2, [(CP(l), [0, 1])]), run(2, [(rz(l / 2), [0]), (CX, [0, 1]), (rz(-l / 2), [1]), (CX, [0, 1]), (rz(l / 2), [1])])))
a, b, t = 0, 1, 2
toffoli = [(H, [t]), (CX, [b, t]), (Tdg, [t]), (CX, [a, t]), (T, [t]), (CX, [b, t]), (Tdg, [t]), (CX, [a, t]), (T, [b]), (T, [t]), (H, [t]), (CX, [a, b]), (T, [a]), (Tdg, [b]), (CX, [a, b])]
print("ccx  : %.1e" % same(run(3, [(CCX, [0, 1, 2])]), run(3, toffoli)))

# 2. any one-qubit unitary as rz sx rz sx rz
rng = np.random.default_rng(3)
worst = 0
for _ in range(200):
    th, ph, la = rng.uniform(0, np.pi), rng.uniform(-np.pi, np.pi), rng.uniform(-np.pi, np.pi)
    U = np.array([[np.cos(th / 2), -np.exp(1j * la) * np.sin(th / 2)], [np.exp(1j * ph) * np.sin(th / 2), np.exp(1j * (ph + la)) * np.cos(th / 2)]])
    V = rz(ph + np.pi) @ SX @ rz(th + np.pi) @ SX @ rz(la)
    worst = max(worst, same(U, V))
print("rz sx rz sx rz, 200 random unitaries: %.1e" % worst)

# 3. route a circuit on a line with SWAPs and check it against the original, up to the final qubit order
def route_line(n, cxs):
    lay = list(range(n)); out = []; swaps = 0                 # lay[logical] = physical
    for (c, t) in cxs:
        while abs(lay[c] - lay[t]) > 1:
            step = 1 if lay[t] > lay[c] else -1
            p, q = lay[c], lay[c] + step
            out.append((SWAP, [p, q])); swaps += 1
            for k in range(n):
                if lay[k] == q: lay[k] = p
            lay[c] = q
        out.append((CX, [lay[c], lay[t]]))
    return out, lay, swaps

n = 4
cxs = [(0, 1), (0, 2), (0, 3)]                                  # GHZ fan-out after a Hadamard
orig = run(n, [(H, [0])] + [(CX, list(p)) for p in cxs])
ops, lay, swaps = route_line(n, cxs)
comp = run(n, [(H, [0])] + ops)
perm = np.zeros((2 ** n, 2 ** n))                               # moves logical qubit k to physical position lay[k]
for x in range(2 ** n):
    y = sum(((x >> k) & 1) << lay[k] for k in range(n)); perm[y, x] = 1
print("GHZ-4 on a line: %d SWAPs, difference from the original %.1e" % (swaps, same(perm @ orig, comp)))`;

export const guides: QcGuide[] = [
  {
    slug: "what-a-quantum-compiler-does",
    title: "What a quantum compiler does: from an algorithm to the gates a device can run",
    summary: "The stages of compiling a circuit: decomposition into native gates, optimisation, routing onto a coupling map, and why every stage must keep the same operation.",
    minutes: 6,
    sections: [
      {
        h: "The gap between an algorithm and a device",
        p: [
          "An algorithm is written with convenient gates: a Hadamard, a controlled phase, a Toffoli, a SWAP between any two qubits. A device offers a short list of operations it can run well, called its native gates, and it often lets only some pairs of qubits interact. A quantum compiler, also called a transpiler, translates the first into the second. It must not change what the circuit computes, and it should keep the number of noisy operations as small as possible, because every extra gate costs fidelity.",
          "This lab compiles circuits of up to five qubits to the native set rz, sx and cx, where rz is a rotation about z, sx is the square root of X, and cx is the controlled-NOT. It is one native set among several in use. IBM's documentation lists CX as the two-qubit gate of its Falcon processors, ECR on Eagle and CZ on Heron, each with RZ and SX among the one-qubit gates, so the lab's set should be read as one example. The lab checks every compiled circuit against the original by building both unitary matrices and comparing them.",
        ],
      },
      {
        h: "The stages",
        list: [
          "Decomposition. Gates with three or two qubits are rewritten with cx and one-qubit gates. A Toffoli becomes 6 cx and some one-qubit gates, a SWAP becomes 3 cx, a controlled phase becomes 2 cx.",
          "Translation. Every one-qubit gate becomes rz and sx gates. Any one-qubit unitary can be written as five gates, rz sx rz sx rz, and often fewer.",
          "Optimisation. Neighbouring one-qubit gates are merged into one, and pairs of identical cx gates that meet are cancelled.",
          "Routing. If a cx acts on two qubits that are not coupled, SWAP gates move them next to each other along a shortest path. The SWAPs are themselves decomposed into cx.",
          "Layout. The choice of which physical qubit holds each logical qubit at the start. A good choice reduces the SWAPs needed.",
        ],
      },
      {
        h: "What stays the same",
        p: [
          "The compiled circuit must act on every input state exactly as the original does, up to two things that have no physical effect. The first is a global phase, which multiplies the whole state by a number of modulus one and cannot be observed. The second, after routing, is the order of the qubits: SWAPs leave the logical qubits in different physical places, and the compiler records where. The lab's check removes the global phase and applies the recorded permutation, and then compares all entries of the two unitary matrices. For the circuits in the lab, the largest difference is about 10⁻¹⁵, which is rounding error of the computer.",
          "This check has a clear limit. It compares unitaries, which needs a matrix of size 2^n by 2^n, so it is possible for five qubits and not for fifty. A compiler for large circuits cannot check the whole matrix and has to rely on rewriting rules that are each correct. That is a limit of the lab's method of checking, and the Python guide on this page shows the same kind of check done independently.",
        ],
      },
      {
        h: "Worked example: a Hadamard",
        p: [
          "A Hadamard gate is not in the native set. The lab writes it as rz(π/2), sx, rz(π/2), three gates, in time order. In matrix terms these three multiply to the Hadamard times a global phase, which the check removes. McKay and coauthors at IBM describe z rotations done virtually, with no pulse and zero duration, by shifting the phase of later pulses; on such a device the Hadamard costs one sx. If you put an H on a qubit and then another H straight after it, the lab's optimisation level 1 merges the six gates into the identity and removes them all: the lab reports 0 gates. The three-gate form is checked independently in NumPy in the Python guide on this page.",
          "The point of the example is the shape of the work. Each stage takes a circuit and returns another one with the same operation. The stages differ in what they aim to improve: the first makes the circuit runnable, the next ones make it cheaper.",
        ],
      },
      {
        h: "Why the order of the stages matters",
        p: [
          "The stages are run in a fixed order because each one makes the next easier or harder. Decomposition comes first, since the router and the optimiser work on a circuit of one- and two-qubit gates only. Routing comes before the final optimisation, because the SWAPs it adds are made of cx gates, and some of those cancel against neighbours. Running the optimiser only before routing would miss that saving, which is why the lab runs it again after.",
          "A different order can give a different count. A circuit with a controlled phase between distant qubits, for example, can be routed as a controlled phase and then decomposed, or decomposed and then routed. In the lab the order is decompose, translate, route, then optimise. Other orders were not compared here, so this page does not say which is best in general.",
        ],
      },
      {
        h: "Worked example: a three-qubit GHZ circuit end to end",
        p: [
          "Take the GHZ circuit on three qubits: a Hadamard on qubit 0, then cx(0,1) and cx(0,2). Decomposition has nothing to do, since the gates are already one- and two-qubit gates. Translation turns the Hadamard into rz, sx, rz, so the circuit now has 2 cx, 2 rz and 1 sx. On an all-to-all device that is the end. On a line, cx(0,2) is not on a coupled pair, so one SWAP is inserted, three cx, which makes 5 cx before optimisation. Part of the SWAP cancels against a neighbouring cx, and the lab reports 3 cx at level 2. In each case the compiled circuit prepares the same three-qubit GHZ state, which the equivalence check confirms.",
        ],
      },
      {
        h: "What the compiler does not decide",
        list: [
          "Which algorithm to run. A compiler does not replace a poor algorithm by a good one.",
          "How the device is calibrated. The compiler uses the native gates as given.",
          "Whether the result is worth running. That depends on the noise, as the success-estimate guide discusses.",
        ],
        callout: "A compiler changes how a circuit is written, never what it computes, and the interesting question is how many noisy gates the new form contains.",
      },
    ],
    tryIt: [
      { label: "Lab: Gate decomposition tab, pick the Hadamard", href: "/compiler-lab" },
      { label: "Dictionary: transpilation", href: "/dictionary/transpilation" },
      { label: "Dictionary: universal gate set", href: "/dictionary/universal-gate-set" },
    ],
    faq: [
      { q: "Is a compiler the same as a transpiler?", a: "In this page the two words mean the same thing: rewriting a circuit into the native gates and connectivity of a device." },
      { q: "Why rz, sx and cx?", a: "It is a small set that can express any circuit: Barenco and coauthors showed that one-qubit gates with the cx are universal. It is close to what IBM lists for its Falcon processors, and other processors use ECR or CZ as the two-qubit gate. The lab uses it as an example." },
      { q: "Does the compiled circuit give exactly the same results?", a: "Yes on an ideal device, up to a global phase and the qubit order after routing. On a real device it gives different results because of noise, which is why the number of gates matters." },
      { q: "Can a compiler make a circuit faster?", a: "It can lower the depth by merging and cancelling gates, as the optimisation tab shows. It cannot go below what the connectivity requires." },
      { q: "Why is there a global phase?", a: "A global phase multiplies the whole state and cannot be measured. The compiler is free to change it." },
    ],
    related: ["decomposing-gates-to-native-gates", "peephole-optimization-and-merging", "routing-and-swap-insertion"],
  },
  {
    slug: "decomposing-gates-to-native-gates",
    title: "Decomposing gates into native gates: rz, sx and cx",
    summary: "How multi-qubit gates become cx and one-qubit gates, how any one-qubit gate becomes rz and sx, and what each costs, with a numerical check of every identity.",
    minutes: 7,
    sections: [
      {
        h: "Multi-qubit gates",
        p: [
          "The lab's native two-qubit gate is the cx. Every other gate with two or three qubits is rewritten with it. That this is always possible is the result of Barenco and coauthors in 1995: one-qubit gates together with the two-bit exclusive-or, which is the cx, are universal. The decompositions used are standard ones, and some are the cheapest possible in cx, as the sections below say, and some are not.",
        ],
        list: [
          "Controlled-Z is a cx with a Hadamard on the target before and after. Cost: 1 cx.",
          "SWAP is three cx: cx from a to b, cx from b to a, cx from a to b. Cost: 3 cx.",
          "A controlled phase by angle λ is an rz of λ/2 on the control, a cx, an rz of −λ/2 on the target, a cx, and an rz of λ/2 on the target. Cost: 2 cx.",
          "The Toffoli gate uses 6 cx with seven T-type gates and two Hadamards. Cost: 6 cx.",
        ],
      },
      {
        h: "Any one-qubit gate as rz and sx",
        p: [
          "A one-qubit unitary has, up to a global phase, three angles. Lemma 4.1 of Barenco and coauthors writes any such gate as a z rotation, a y rotation and another z rotation, times a phase. On a device with only rz and sx, the middle rotation is made from two sx gates, the construction McKay and coauthors describe with two X(π/2) pulses and virtual z gates. The formula, as a matrix product, is rz(φ + π) · sx · rz(θ + π) · sx · rz(λ), so rz(λ) acts first in time, for a unitary with angles θ, φ and λ. The formula was checked numerically for 200 random unitaries in the Python guide, with a largest difference of 4.7 × 10⁻¹⁶.",
          "Two cases are cheaper. If θ is zero, the gate is a single rz, with angle φ + λ, and it can be dropped if that angle is zero. If θ is a quarter turn, π/2, the gate needs only one sx: rz(λ − π/2), sx, rz(φ + π/2). The Hadamard is of this kind, and costs two rz and one sx. The lab uses these cases.",
          "The angles themselves are found from the matrix. The phase of the top-left entry gives the global phase, and the phases of the lower-left and minus the upper-right entries, less that phase, give φ and λ. A shortcut that takes half-sums and half-differences of two phase differences has a sign ambiguity of π, which turns some gates into the wrong ones, and measuring both angles against the global phase avoids it. The lab's equivalence check would catch the wrong gates, which is the reason to run it on every compiled circuit.",
        ],
        table: "gates",
      },
      {
        h: "Reading the table",
        p: [
          "The table gives the native gate counts at optimisation level 0, with no merging. A Hadamard is 2 rz and 1 sx, an X gate is 2 sx, and the S and T gates are single rz rotations by π/2 and π/4. The controlled-Z has 1 cx and, since it contains two Hadamards, 4 rz and 2 sx. The controlled phase has 2 cx and 3 rz, and no sx. The SWAP is 3 cx and nothing else. The Toffoli has 6 cx, 11 rz and 2 sx.",
          "Because rz can be made virtual, as McKay and coauthors describe, a common way to read the table is to look at the cx and sx columns, since those cost time and error. The Toffoli then costs 6 cx and 2 sx. That reading is the one the lab's success estimate uses, and it is an assumption about the device and not a law.",
        ],
      },
      {
        h: "Worked example: the controlled phase",
        p: [
          "Take a controlled phase of 0.8 rad on qubits 0 and 1. Its matrix is the identity except for the entry e^{0.8i} on the state where both qubits are 1. The decomposition rz(0.4) on qubit 0, cx(0,1), rz(−0.4) on qubit 1, cx(0,1), rz(0.4) on qubit 1 gives the same matrix up to a global phase. The lab's engine checks it and finds a largest difference of 2 × 10⁻¹⁶, and the Python guide checks the same identity independently with the angle 0.7 and finds 2 × 10⁻¹⁶.",
          "Why does it work? The two cx gates make the phase on the target depend on the parity of the two qubits, and the three rz rotations put the right phase on each of the four basis states. The check does not need the explanation, which is why it is useful.",
        ],
        callout: "A decomposition is correct only if its matrix equals the original up to a global phase. The lab verifies that for every gate it uses, and so should any code that does the same.",
      },
      {
        h: "Cheaper is possible",
        p: [
          "The Toffoli decomposition with 6 cx is a standard one, and it cannot be beaten in cx. Shende and Markov showed in 2008 that the standard six-CNOT Toffoli circuit is CNOT-optimal, and that the n-qubit analogue needs at least 2n CNOTs. For a general two-qubit gate the minimum is 3 cx: Vatan and Williams give a circuit with at most 3 CNOT and 15 one-qubit gates, and Shende, Markov and Bullock show that three CNOTs are required when the CNOT is the only two-qubit gate, for almost all two-qubit operators. Check 1 in the Python guide shows Qiskit's two-qubit decomposer using exactly 3 cx for all of 500 random two-qubit unitaries, and 6 cx for the Toffoli. Some devices have other native two-qubit gates, and then the counts differ.",
        ],
      },
      {
        h: "Worked example: the SWAP",
        p: [
          "To see why three cx exchange two qubits, follow a state where qubit a holds x and qubit b holds y, both bits. The first cx replaces y by x XOR y. The second, with the roles reversed, replaces x by x XOR (x XOR y), which is y. The third replaces the second qubit by (x XOR y) XOR y, which is x. The two values have been exchanged, using three steps and no extra storage. The same argument works for superposition states because every step is a linear map, and the lab confirms the matrix equals the SWAP exactly, with a difference of zero in the script.",
          "This is also why a SWAP is expensive: it costs as much as three of the gates the algorithm asked for, and a routing step that needs several of them can dominate the circuit.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming a decomposition is correct because it looks right. Always check the matrix.",
          "Forgetting that the order of the gates in the formulas is time order from left to right, the reverse of the order in a matrix product.",
          "Taking the angle of the controlled phase with the wrong sign.",
          "Counting rz gates as costly on a device where they are virtual, or as free on a device where they are not.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Gate decomposition tab, pick the Toffoli", href: "/compiler-lab" },
      { label: "Lab: QFT and Phase Estimation Lab, a circuit full of controlled phases", href: "/qft-phase-estimation-lab" },
      { label: "Dictionary: universal gate set", href: "/dictionary/universal-gate-set" },
    ],
    faq: [
      { q: "Why does the lab not use the minimum number of gates?", a: "For the cx count of single gates it matches Qiskit's two-qubit decomposer in check 1: 1 for a controlled-Z, 2 for a controlled phase, 3 for a SWAP, and 6 for a Toffoli, which Shende and Markov proved is the minimum. It does not search for the fewest one-qubit gates, and it does not combine a run of two-qubit gates into one block, which a real compiler can do." },
      { q: "Is a Hadamard really three gates?", a: "In rz and sx, yes: two rz and one sx. Where rz is done virtually, as in the method of McKay and coauthors, the real cost is one sx." },
      { q: "What does 'up to a global phase' mean?", a: "That the matrices differ by a factor of modulus one, which has no physical effect." },
      { q: "Why does a SWAP take three cx?", a: "Three alternating cx gates exchange the two qubit values, the same as the three XOR steps that swap two bits." },
      { q: "Are the decompositions unique?", a: "No. Many circuits give the same operation, and the compiler picks one." },
    ],
    related: ["what-a-quantum-compiler-does", "peephole-optimization-and-merging", "reproduce-the-compiler-lab-in-python"],
  },
  {
    slug: "peephole-optimization-and-merging",
    title: "Peephole optimization: merging one-qubit gates and cancelling cx pairs",
    summary: "How runs of one-qubit gates are merged into a single rotation, how matching cx pairs cancel, how much this saves on the lab's circuits, and what such a simple optimiser cannot see.",
    minutes: 7,
    sections: [
      {
        h: "Optimising by looking at a few gates at a time",
        p: [
          "A peephole optimiser looks at a small window of the circuit, finds a pattern that has a cheaper equivalent, and replaces it. It does not need to understand the whole algorithm. The lab's optimiser has two such patterns, and they are applied one after the other. Level 1 merges one-qubit gates. Level 2 adds the cancellation of identical cx pairs and repeats both until nothing changes.",
        ],
      },
      {
        h: "Merging runs of one-qubit gates",
        p: [
          "Between two two-qubit gates, a qubit may receive many one-qubit gates in a row. Their product is one two-by-two unitary, and any such unitary can be written with at most five native gates, rz sx rz sx rz, with two sx among them. So a run of any length costs at most two sx. The lab multiplies the matrices of the run, extracts the three angles, and writes the product with the shortest form it knows: nothing if the product is the identity, one rz if it is a z rotation, one sx and two rz for a quarter-turn rotation, and two sx otherwise.",
          "The saving is largest where the circuit has many one-qubit gates and few two-qubit gates, as in a random circuit. In the table, a random four-qubit circuit with 8 cx has 51 one-qubit gates after level 0 translation, and 32 after merging, a drop of 37 percent. A Toffoli chain has 26 and then 24. A GHZ circuit and a QFT have none to save, since in the GHZ circuit the one-qubit gate is a single Hadamard, and in the QFT the one-qubit gates are separated by cx gates.",
        ],
        table: "optimize",
      },
      {
        h: "Cancelling cx pairs",
        p: [
          "A cx is its own inverse. Two identical cx gates in a row, with no gate between them on either qubit, do nothing, so the compiler removes both. The lab keeps a stack of recent gates for each qubit, and when a cx finds the same cx on top of the stack of both of its qubits, it cancels the pair.",
          "On the circuits as they come, cancellation finds nothing: the table shows the same cx count at levels 1 and 2. It matters after routing. A SWAP is three cx, cx(a,b), cx(b,a), cx(a,b), and if a cx(a,b) of the circuit sits just before it, the first two cancel and the pair costs two cx in place of four. In the GHZ fan-out on a line of four qubits, the plain count is 3 cx for the circuit plus 6 for two SWAPs, 9 in all, and the optimiser reduces this to 5. On five qubits, the plain count on a line is 4 + 9 = 13, and the optimised one is 7.",
          "The orientation of the SWAP matters. If the preceding cx has the opposite direction to the first cx of the lab's fixed SWAP decomposition, nothing cancels, even though a SWAP is symmetric and could be written with either orientation. The lab's router does not choose the orientation. How much a stronger compiler saves is measured in check 5 of the Python guide: Qiskit at its highest level compiles the five-qubit QFT on a line with 28 cx, against 53 for the lab's best of 20 layouts.",
        ],
      },
      {
        h: "Worked example: a Toffoli chain",
        p: [
          "Four qubits, two Toffoli gates: Toffoli(0,1,2) then Toffoli(1,2,3). After decomposition each has 6 cx and the circuit has 12. At level 0 the one-qubit gates number 26 and the depth is 25. The second Toffoli begins with a Hadamard on qubit 3 and the first ends with one on qubit 2, and the two gates share qubits 1 and 2, so several one-qubit gates meet at the boundary and merge. At level 1 the count is 24 and the depth 23. The cx count remains 12, because no two identical cx gates meet.",
          "Could a smarter optimiser save cx here? Not in the Toffoli gates themselves, since 6 cx each is the minimum shown by Shende and Markov. Qiskit at level 3, in check 5, also keeps the three-qubit Toffoli at 6 cx and compiles the five-qubit chain of three Toffolis with 18 cx on an all-to-all device, the same as the lab.",
        ],
        callout: "Peephole optimisation is safe and cheap, and it is local. It removes waste that is visible in a few neighbouring gates, and it does not find a better way to build the whole circuit.",
      },
      {
        h: "Worked example: three gates on one qubit",
        p: [
          "Suppose a qubit receives T, then S, then T, with no two-qubit gate between them. In rz terms these are rotations by π/4, π/2 and π/4, all about the z axis, and rotations about one axis add: the total is π, a single rz. Without merging, the translated circuit has three rz gates, and with merging one. Since the product is a pure z rotation, no sx is needed. A run such as H, T, H is different: the product is not a z rotation, the lab extracts its three angles, and it is written with at most two sx.",
          "On a device where rz is virtual this saving is small, because rz costs nothing. The saving that matters is the sx count, and it appears when a run contains several gates that each need an sx, for example a run of Hadamards and X gates, whose product needs at most two.",
        ],
      },
      {
        h: "What it cannot see",
        list: [
          "Gates that commute. Two cx gates with the same control commute, so a pair separated by another cx on the same control could cancel after reordering. The lab does not reorder.",
          "Identities over larger groups of gates, such as those that replace a whole block by a cheaper block.",
          "Gates that do nothing because of the state. If a qubit is known to be in a basis state, a controlled gate on it can be simplified. The lab does not track states.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Applying an optimisation that is correct only up to a phase in a controlled setting. A global phase is harmless on its own, and a phase inside a controlled gate is not.",
          "Believing that fewer gates always means a better circuit. The depth, the kind of gate and the noise of each also matter.",
          "Merging across a gate that acts on the same qubit. The lab flushes the run at every two-qubit gate.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Optimization tab, compare levels 0, 1 and 2 on the random circuit", href: "/compiler-lab" },
      { label: "Lab: Routing tab, watch cancellation after SWAPs on the GHZ circuit", href: "/compiler-lab" },
      { label: "Dictionary: transpilation", href: "/dictionary/transpilation" },
    ],
    faq: [
      { q: "Is the optimised circuit exactly the same operation?", a: "Yes, up to a global phase. The lab checks this by comparing unitary matrices." },
      { q: "Why does level 2 not reduce cx for the QFT?", a: "Because no identical cx gates meet in the circuit as written, and the SWAPs inserted by routing do not meet matching cx either, with the lab's fixed orientation." },
      { q: "How many gates can one run of one-qubit gates cost at most?", a: "Five native gates, with two sx. In many cases fewer." },
      { q: "What is a peephole?", a: "A small window of neighbouring gates that the optimiser examines at one time." },
      { q: "Could optimisation make a circuit worse?", a: "Not in gate count, with the lab's rules. A merged rotation is never longer than the run it replaces, and cancellation only removes gates." },
    ],
    related: ["decomposing-gates-to-native-gates", "routing-and-swap-insertion", "estimating-success-after-compilation"],
  },
  {
    slug: "routing-and-swap-insertion",
    title: "Routing and SWAP insertion: working within a coupling map",
    summary: "Why limited connectivity costs gates, how a greedy router moves qubits along shortest paths, and what it does on a line, a ring and a star, with the numbers from the lab and from an independent check.",
    minutes: 7,
    sections: [
      {
        h: "The coupling map",
        p: [
          "On many devices a two-qubit gate can act only on pairs of qubits that are physically coupled, which is the starting point of the qubit mapping problem that Li, Ding and Xie study. The list of allowed pairs is the coupling map, a graph with the qubits as nodes. The lab offers four. On a line, qubit i is coupled to i + 1. A ring adds a coupling between the last qubit and the first. A star has one hub, qubit 0, coupled to all others, and none of the others coupled to each other. The all-to-all map has every pair, and is what an idealised circuit assumes.",
          "If a circuit asks for a cx on a pair that is not coupled, the compiler has to bring the two qubits together. The only tool is the SWAP, which exchanges the states of two coupled qubits, and costs three cx.",
        ],
      },
      {
        h: "The router",
        p: [
          "The lab's router goes through the circuit in order. One-qubit gates are placed on wherever the logical qubit currently sits. For a cx between logical qubits a and b, it finds the physical positions, and if they are not coupled, it finds a shortest path between them in the coupling graph and swaps the first qubit along the path until it is next to the second. Each SWAP changes the layout, which is the map from logical to physical qubits, and later gates see the new layout. When the circuit ends, the logical qubits are in a different arrangement from the one at the start, and the lab records both so that the equivalence check can account for it.",
          "This is a greedy method. It makes the best move for the next gate and does not look ahead, so it can undo later in the circuit what it did earlier. Published routers do more. The SABRE algorithm of Li, Ding and Xie keeps a front layer of gates that are ready to run, scores each candidate SWAP with a heuristic that also counts upcoming gates, and adds a decay term that trades depth against the number of gates. Their paper states that the qubit mapping problem has been proved NP-complete, and Botea, Kishimoto and Marinescu proved NP-completeness for a version of quantum circuit compilation that minimises the makespan. The lab's router is much simpler than any of these.",
        ],
      },
      {
        h: "What it costs",
        p: [
          "The table lists, for each of four five-qubit circuits and each coupling map, the number of SWAPs with the identity layout, then the cx count after optimisation with that layout, and then the cx count with the best of 20 random layouts. All-to-all needs no SWAPs, so its cx count is the baseline: 4 for the GHZ fan-out, 26 for the QFT, 18 for the Toffoli chain and 10 for the random circuit.",
          "On a line, the QFT needs 11 SWAPs and 59 cx, 2.3 times the baseline. The Toffoli chain needs 11 SWAPs and 51 cx, 2.8 times. The random circuit needs 14 SWAPs and 52 cx, 5.2 times. The GHZ fan-out on a line needs 3 SWAPs, and the optimiser cancels some of the cx, so the 4 + 9 = 13 becomes 7. On a ring, the SWAP counts are lower: 9 for the QFT, 7 for the Toffoli chain, 7 for the random circuit.",
        ],
        table: "route",
      },
      {
        h: "The star, and matching the circuit to the map",
        p: [
          "The GHZ fan-out is cx(0, i) for every i. On a star with qubit 0 as the hub, every one of these gates is already on a coupled pair, so the router inserts nothing: 0 SWAPs, 4 cx. The same circuit on a line needs 3. The QFT on a star needs 10 SWAPs, because it asks for gates between many pairs of non-hub qubits, and each must be routed through the hub. The difference shows that no coupling map is better in general: it depends on the circuit.",
          "Check 2 in the Python guide routes the same circuits with a separate Python router that follows the same rule, built on the networkx library, on four and five qubits, on the line, the ring and the star. It agrees with the lab in 23 of 24 cases. The one difference is on a ring of four qubits, where two opposite qubits have two shortest paths of equal length: the random circuit needs 3 SWAPs with one choice and 1 with the other, and the lab's breadth-first search happens to take the second. With five qubits on a ring every shortest path is unique and all counts agree. That checks that the lab's code does what the rule says, and shows how much a tie can matter, not that the rule is good.",
        ],
      },
      {
        h: "Worked example: GHZ on four qubits on a line",
        p: [
          "The circuit is H on qubit 0, then cx(0,1), cx(0,2), cx(0,3). The first cx is on a coupled pair. For cx(0,2), qubit 0 is at position 0 and qubit 2 at position 2, so the router swaps positions 0 and 1, which puts logical qubit 0 at position 1, next to position 2, and applies the cx. For cx(0,3), qubit 0 is now at 1 and qubit 3 at 3, so one more SWAP moves it to 2, and then the cx. That is 2 SWAPs, 6 cx, in addition to the 3 of the circuit, 9 in all, and the optimiser brings it to 5. The routed circuit equals the original up to the qubit order, with a largest difference of 0 in the Python check.",
        ],
        callout: "Routing adds gates that the algorithm did not ask for. Each SWAP is three cx, and the number of SWAPs depends on both the circuit and the coupling map.",
      },
      {
        h: "Why a shortest path is not always the best path",
        p: [
          "The router moves the first qubit along a shortest path toward the second, one SWAP per edge. On a line that is the only sensible choice. On a ring there are two paths around, and the router takes the shorter. On a star the path between two non-hub qubits always passes through the hub, so every such gate costs one SWAP, and the SWAP puts one of the two logical qubits on the hub.",
          "That last effect has a price. After the SWAP the hub holds a different logical qubit, so a later gate that expected the original one at the hub now finds it elsewhere and needs its own SWAP. A router with look-ahead could choose which of the two qubits to move, and the lab's rule always moves the first. The alternative was not tested here, so the star's numbers for the QFT and the Toffoli chain should be read as results of this particular rule. Check 5 shows what a router with look-ahead does on the same circuits: Qiskit compiles the five-qubit QFT on a star with 23 cx at its highest level, against 44 for the lab's best of 20 layouts.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing routed circuits without allowing for the final permutation of the qubits.",
          "Counting SWAPs and forgetting that each is three cx before optimisation.",
          "Judging a coupling map without a circuit to run on it.",
          "Assuming that the router gives the minimum number of SWAPs. It does not.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Routing tab, GHZ on a star and on a line", href: "/compiler-lab" },
      { label: "Lab: Quantum Volume Lab, connectivity and compilation", href: "/quantum-volume-lab/connectivity-compilation-and-what-is-hidden" },
      { label: "Lab: Trapped-Ion Lab, a platform with all-to-all coupling", href: "/trapped-ion-lab" },
    ],
    faq: [
      { q: "What is a layout?", a: "The assignment of logical qubits to physical ones. It changes every time a SWAP is applied." },
      { q: "Why does the lab's check allow a permutation?", a: "Because routing leaves the logical qubits on different physical qubits at the end, and that is a relabelling, not an error." },
      { q: "Why is the star good for GHZ and bad for the QFT?", a: "The GHZ circuit only couples the hub to others. The QFT couples many pairs of non-hub qubits." },
      { q: "Could a better router lower the counts?", a: "Yes. Check 5 in the Python guide compiles the same circuits with Qiskit: on a line the five-qubit QFT needs 28 cx at its highest level and the random circuit 13, against 53 and 22 for the lab with a search of 20 layouts." },
      { q: "Are SWAPs always needed?", a: "Not on a device that couples every pair, or if the circuit only uses coupled pairs." },
    ],
    related: ["layout-and-the-cost-of-connectivity", "peephole-optimization-and-merging", "estimating-success-after-compilation"],
  },
  {
    slug: "layout-and-the-cost-of-connectivity",
    title: "Layout: where you start decides how many SWAPs you need",
    summary: "How the initial placement of qubits changes the routed cost, what a search over layouts finds for the lab's circuits, and how far a small search is from the best possible layout for this router.",
    minutes: 7,
    sections: [
      {
        h: "The first choice matters",
        p: [
          "Before routing starts, each logical qubit has to be assigned a physical qubit. The lab's default is the identity: logical qubit i on physical qubit i. There is no reason for that to be a good choice. If two logical qubits interact many times, they should start next to each other, and if a qubit interacts with everything, it should sit at a well-connected place, such as the hub of a star.",
          "The lab's routing tab has a slider for the number of layout tries. With one try it uses the identity. With more it adds random permutations, routes each, and keeps the one with the fewest cx after optimisation, breaking ties by depth. The diagram in the tab shows which logical qubit starts on each physical qubit.",
        ],
      },
      {
        h: "What a search of 20 layouts finds",
        p: [
          "The routing table gives the cx count with the identity layout and with the best of 20 layouts, five qubits. On a line, the random circuit falls from 52 to 22, a reduction of 58 percent. The Toffoli chain falls from 51 to 49 and the QFT from 59 to 53. On a ring the QFT goes from 53 to 44, the Toffoli chain from 35 to 27, the random circuit from 31 to 22 and the GHZ fan-out from 7 to 6. On a star, the QFT goes from 56 to 44 and the Toffoli chain from 54 to 43. For the GHZ fan-out on a star, and for every circuit on the all-to-all map, nothing improves, since there is nothing to improve.",
          "The gain depends strongly on the circuit. The random circuit contains cx gates on a handful of pairs, and a good layout puts those pairs on edges. The QFT contains gates on every pair of qubits, so no layout is good for all of them, and the gain is modest.",
        ],
        table: "route",
      },
      {
        h: "How far from the best",
        p: [
          "With five qubits there are only 120 layouts, so check 3 in the Python guide tries all of them with the lab's own router and optimiser. For the random circuit on a line, the best of 120 gives 19 cx, against 22 for the best of 20, 52 for the identity, and a mean of 40.0 over all layouts. For the Toffoli chain on a line the best of 120 is 43 against 49, with a mean of 61.3. For the QFT on a line it is 53, equal to the best of 20, with a mean of 65.0. On the ring the best of 120 equals the best of 20 for every circuit: 6 for the GHZ fan-out, 44 for the QFT, 27 for the Toffoli chain and 22 for the random circuit.",
          "So a search of 20 layouts reaches the best layout for this router in some cases and misses by 3 to 6 cx in others. The identity layout is far from the best for the random circuit on a line, 52 against 19. In the other direction, it is near the best for the GHZ fan-out on a line, 7 against 6, even though the mean over layouts is 14. Which means that the identity is by chance a good layout for that circuit, and a bad one for many others.",
        ],
      },
      {
        h: "Why a random search is only a start",
        p: [
          "For five qubits one can try every layout. For a device with fifty qubits the number of layouts is astronomical, and a compiler uses smarter methods. Li, Ding and Xie find an initial mapping by routing the circuit forward and then backward from a random start, so that the final layout of one pass becomes the starting layout of the next. Their paper states that the mapping problem has been proved NP-complete, which is why heuristics are used. The lab's search is the simplest method that works for a few qubits.",
          "The layout also interacts with the router: a layout is good only for a particular router, since the router decides which SWAPs are made. The numbers above are for the lab's greedy rule.",
        ],
      },
      {
        h: "Worked example: the random circuit on a line",
        p: [
          "The random five-qubit circuit has 10 cx on a few pairs. With the identity layout on a line, the router inserts 14 SWAPs, and the total after optimisation is 52 cx, 5.2 times the all-to-all count of 10. The best of 120 layouts puts the busiest pairs next to each other and ends at 19 cx, 1.9 times the baseline. Using the success estimate of the next guide with a 1 percent two-qubit error, the identity gives 0.589 and the best of 20 gives 0.797. That is the effect of a layout choice alone, with no change to the circuit or the device.",
        ],
        callout: "Where the qubits start is a free choice, and it can be worth more than any other optimisation in this lab for a circuit with few interacting pairs.",
      },
      {
        h: "How to choose a layout by hand",
        p: [
          "For a small circuit one can often choose a good layout by looking at which pairs of logical qubits share the most two-qubit gates. Count the cx gates on each pair, and place the pair with the highest count on a coupled edge, then the next pair, and so on, keeping connected pairs adjacent where the map allows. On a star, put the qubit that interacts with the most others on the hub. For the GHZ fan-out this is qubit 0, which is the identity layout, and it explains why the identity layout needs no SWAPs on the star.",
          "This rule is a simple heuristic and not the lab's method, and it was not tested against the 120-layout search. It is offered because it explains the pattern in the table: the circuits whose gates concentrate on a few pairs gain the most from a search, and the circuits whose gates spread over all pairs gain the least.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming that the identity layout is neutral. It is a particular layout, and it can be good or bad.",
          "Judging a router on one circuit with one layout.",
          "Searching layouts without checking that the routed circuit is still equivalent, which the lab does.",
          "Treating the best layout as independent of the router.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Routing tab, slide the layout tries from 1 to 40", href: "/compiler-lab" },
      { label: "Lab: Success estimate tab, see the same gain in probability", href: "/compiler-lab" },
      { label: "Dictionary: NISQ", href: "/dictionary/nisq" },
    ],
    faq: [
      { q: "Does a good layout change the circuit?", a: "No. It changes which physical qubit each logical qubit starts on, and the compiled circuit has the same operation up to the qubit order." },
      { q: "Why is the gain small for the QFT?", a: "Because the QFT has gates on every pair of qubits, so no placement keeps all of them next to each other." },
      { q: "How many layouts does the lab try?", a: "One, the identity, by default, and up to 40 with the slider. The first is always the identity." },
      { q: "Is the best layout the same on every device?", a: "No. It depends on the coupling map, the circuit and the router." },
      { q: "Could errors differ between qubits?", a: "On a real device they do, and a good layout would also prefer the better qubits. The lab treats all qubits alike." },
    ],
    related: ["routing-and-swap-insertion", "estimating-success-after-compilation", "what-compilers-do-not-tell-you"],
  },
  {
    slug: "estimating-success-after-compilation",
    title: "Estimating success after compilation: why every extra cx counts",
    summary: "How the lab turns gate counts into a success estimate, how well that estimate matches a noisy simulation, and what the numbers say about connectivity, layout and error rates.",
    minutes: 7,
    sections: [
      {
        h: "From gate counts to a probability",
        p: [
          "A compiled circuit is a list of noisy operations. If each two-qubit gate succeeds with probability 1 − e2 and each sx gate with 1 − e1, and the errors are independent, the chance that nothing goes wrong is (1 − e1) to the power of the number of sx gates, times (1 − e2) to the power of the number of cx gates. The rz gates are treated as free, since they can be done virtually by shifting the phase of later pulses, as McKay and coauthors describe. This product is the lab's success estimate. It is a rough guide and not a prediction, because real errors are not all independent, not all harmful to the answer, and not the same on every qubit.",
          "The estimate shows why the compiler matters. With e2 = 1 percent, the 4 cx of a five-qubit GHZ circuit on an all-to-all device give 0.99⁴ = 0.960. The same circuit on a line has 7 cx and gives 0.932. The circuit did not change, and the device connectivity cost almost three points.",
        ],
        table: "success",
      },
      {
        h: "What the numbers say",
        p: [
          "The success table uses e2 = 1 percent and e1 = 0.03 percent, with five qubits, and shows the identity layout and the best of 20 layouts. For the QFT the estimate is 0.769 on all-to-all, 0.552 on a line with the identity layout, and 0.586 with a layout search. For the Toffoli chain it is 0.833, 0.598 and 0.610 on a line, and 0.702 and 0.761 on a ring. For the random circuit the line goes from 0.589 to 0.797 when the layout is searched, close to the all-to-all value of 0.899.",
          "A useful way to read the result is the error rate at which the estimate falls to one half. For the QFT with the best of 20 layouts, the lab's formula gives 50 percent success at e2 of 2.63 percent on all-to-all, with 26 cx, and 1.30 percent on a line, with 53 cx. For the Toffoli chain, 3.77 percent with 18 cx and 1.40 percent with 49 cx. In other words, on a line the device needs error rates less than half as large as on an all-to-all device to give the same success on these circuits. These values are solved from the lab's formula with e1 = 0.03 percent, and they inherit all of its assumptions.",
        ],
      },
      {
        h: "How good is the product formula?",
        p: [
          "Check 4 in the Python guide tests it with a density-matrix simulation of five compiled four-qubit circuits. After every cx, the pair receives one of the 15 non-identity two-qubit Pauli errors with total probability p, and after every sx, one of the three one-qubit Pauli errors with probability 0.03 percent. The input is a random product state and the measure is the fidelity with the noiseless output. At p = 0.5 percent, the simulation is higher than the formula by 0.004 to 0.024: for the QFT on an all-to-all device, 0.9247 against 0.9126, and for the Toffoli chain on a line with 33 cx, 0.8701 against 0.8465. At p = 2 percent the gap grows to between 0.014 and 0.069: for the Toffoli chain on a line, 0.5815 against 0.5128.",
          "The simulation is always higher than the product, so the formula is pessimistic for this noise model, and more so for long circuits and large errors. One reason is visible in the model: a Pauli error on a state does not always remove all of its overlap with the ideal state, so a run with an error still counts partly toward the fidelity. The check has limits: only four qubits, only Pauli noise, one input state and five circuits. It supports the formula as a lower estimate for this model and nothing more.",
        ],
      },
      {
        h: "Worked example: a 20-layout search for the random circuit",
        p: [
          "On a line with five qubits and e2 = 1 percent, the random circuit with the identity layout has 52 cx and 0.589 success. A layout search finds 22 cx and 0.797. Going from 0.589 to 0.797 is a factor of 1.35 in the chance of a clean run, which means that on a device that is run many times to estimate the answer, the number of repetitions needed for the same accuracy falls by a similar factor. No hardware changed, and the compiler did it alone.",
        ],
        callout: "On a noisy device the number of two-qubit gates after compilation is the number that matters most, and connectivity and layout can change it by a factor of two or more.",
      },
      {
        h: "Reading the estimate against a threshold",
        p: [
          "A way to use the estimate is to ask what error rate a circuit can tolerate. Set the target success at one half and solve the formula for e2, with the cx and sx counts of the compiled circuit. Because the counts enter as powers, the result scales roughly as one over the number of cx: doubling the cx count roughly halves the tolerable error. For the QFT the lab's numbers fit this closely, 2.6 percent at 26 cx and 1.3 percent at 53 cx.",
          "This is a useful rule of thumb for comparing compilers. A compiler that lowers the cx count by 20 percent raises the tolerable error by about 25 percent, since the formula depends on the count through (1 − e2) to that power. It is also a reminder of what the estimate leaves out: on a real device the gates that matter are the ones on the worst qubits, and an average count hides them.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the estimate as the probability of getting the right answer. It is the probability that no error occurs in the model, and some errors do not change the answer.",
          "Using one error rate for every qubit and gate on a real device.",
          "Ignoring single-qubit errors where there are many of them. With a few hundred sx gates, e1 stops being negligible.",
          "Extrapolating to many qubits from five. The estimate falls fast as gates are added.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Success estimate tab, move the two-qubit error", href: "/compiler-lab" },
      { label: "Lab: Randomized Benchmarking Lab, where gate error rates come from", href: "/randomized-benchmarking-lab" },
      { label: "Lab: Quantum Volume Lab, a benchmark that includes compilation", href: "/quantum-volume-lab" },
    ],
    faq: [
      { q: "Why are rz gates free in the estimate?", a: "McKay and coauthors describe z gates done by changing the phase of later pulses, with zero duration and no pulse of their own. On a device where rz is not virtual, the estimate would be too optimistic." },
      { q: "Is the estimate a fidelity?", a: "Not exactly. It is the probability of no error in an independent-error model. Check 4 compares it with the fidelity of a simulated noisy state, which is higher, because some errors leave part of the state intact." },
      { q: "How accurate is it?", a: "In check 4, with Pauli noise on five compiled four-qubit circuits, the formula was below the simulated fidelity by at most 0.024 at a 0.5 percent two-qubit error and at most 0.069 at 2 percent. It has not been tested beyond that." },
      { q: "Where do e1 and e2 come from?", a: "From calibration and benchmarking on the device, for example randomized benchmarking." },
      { q: "Does a better compiler beat a better device?", a: "Sometimes on a given circuit, as the layout example shows. It cannot make up for large errors on every gate." },
    ],
    related: ["layout-and-the-cost-of-connectivity", "routing-and-swap-insertion", "what-compilers-do-not-tell-you"],
  },
  {
    slug: "what-compilers-do-not-tell-you",
    title: "What a compiler does not tell you: limits of the lab and of the method",
    summary: "What the lab's compiler leaves out, where real compilers go further, and which of the lab's conclusions would change on a real device or a bigger circuit.",
    minutes: 6,
    sections: [
      {
        h: "A small, honest compiler",
        p: [
          "The lab's compiler is small on purpose. It decomposes, merges, cancels, routes greedily and searches layouts at random, on at most five qubits. That makes every number reproducible and checkable, and it also means that the lab does not show what a production compiler can do. A reader should take the lab's counts as examples of the kinds of cost, not as the best achievable.",
        ],
      },
      {
        h: "What the lab does not model",
        list: [
          "Qubit-specific errors. On a real device every qubit and every coupled pair has its own error rate, and a good compiler places the circuit on the best ones. The lab uses one e1 and one e2.",
          "Gate times and decoherence. A longer circuit also loses coherence while it waits. The success estimate counts gates only, so depth matters in the lab only through the gate count.",
          "Crosstalk, leakage, readout error and the other errors that are not a failed gate.",
          "Direction of the two-qubit gate. Some devices run a cx in only one direction between a pair, and need extra one-qubit gates to reverse it. The lab treats couplings as bidirectional.",
          "Other native gates. Some platforms have a native controlled-Z, or an interaction gate with an adjustable angle, and a compiler would use them. The lab has only cx.",
          "Gates that depend on measurement results, and mid-circuit operations.",
        ],
      },
      {
        h: "Limits of the optimisation",
        p: [
          "The optimiser is local. It cannot find that a whole block of gates is equal to a cheaper block, and it does not use the way gates commute, so on the QFT and the Toffoli chain it removed no cx. Check 5 measures what a stronger compiler gets on the same circuits: Qiskit at its highest level needs 20 cx for the five-qubit QFT on an all-to-all device, against 26 for the lab, and the same 18 for the Toffoli chain, where 6 per Toffoli is the proven minimum.",
          "The router is greedy, and the layout search is random. The 120-layout check in the layout guide shows that the 20-layout search is near the best for this router in some cases and a few cx away in others. Against a production router the gap is larger: on a line, Qiskit at level 3 compiles the five-qubit QFT with 28 cx, the Toffoli chain with 29 and the random circuit with 13, against 53, 49 and 22 for the lab with 20 layouts. Li, Ding and Xie describe the look-ahead and the forward and backward passes that SABRE uses, and the lab does neither.",
        ],
      },
      {
        h: "Limits of the checking",
        p: [
          "The lab proves equivalence by comparing unitary matrices, which needs memory that doubles with every qubit. At five qubits that is a 32 by 32 matrix, trivial. At thirty qubits it would be a matrix with about 10¹⁸ entries, which no computer holds. Real compilers rely on rules that are correct by construction and on tests of small cases, and some tools check equivalence by other methods. The lab's check is a good test of its own code at small size and says nothing about how to check a large circuit.",
          "A related point: the check can only catch a wrong compilation, not a wrong circuit. If the benchmark itself does not do what you wanted, the compiled version will faithfully do the same wrong thing.",
        ],
      },
      {
        h: "Worked example: the same circuit on a better and a worse qubit",
        p: [
          "Suppose two physical qubits on a device have two-qubit error rates of 0.5 and 2 percent. In the lab's formula, the 26 cx of the all-to-all QFT give (1 − 0.005)^26 = 0.878 on the good pair and (1 − 0.02)^26 = 0.591 on the bad one. A lab that uses one average error cannot show this difference, and a compiler that knows the error of each pair could prefer the good pair, even at the cost of a few extra SWAPs. The calculation comes from the formula alone, and it suggests that layout matters more on a device with uneven errors, not less.",
        ],
        callout: "The lab shows how connectivity, layout and gate counts interact. It does not give a forecast for any real machine.",
      },
      {
        h: "Limits of the benchmark circuits",
        p: [
          "The four benchmark circuits are small and of different character. The GHZ fan-out has one qubit interacting with all others. The QFT has gates on every pair. The Toffoli chain is a staircase of three-qubit gates. The random circuit has a handful of cx on random pairs, and its result depends on the seed, which the lab sets to 1 for the tables. A different seed gives a different circuit and different counts, and the checks on this page use seed 1 only, so the random circuit's results should be read as one example.",
          "None of the four is a circuit from a real application. Real circuits can be much deeper, can have structure that a compiler exploits, and can have gates that the lab does not support at all. The lab is a way to see mechanisms, and not a benchmark suite.",
        ],
      },
      {
        h: "Which conclusions should carry over",
        list: [
          "More cx means less success, roughly exponentially in the count. This follows from the formula and is supported by the simulation check.",
          "Limited connectivity adds SWAPs, and the amount depends on the circuit and the map. This is a structural fact, and the numbers are specific to the lab's router.",
          "Layout is a free choice that can matter a lot. The size of the gain is specific to the lab's circuits.",
          "Merging one-qubit gates is cheap and helps most where the one-qubit gates are many.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Success estimate tab, compare circuits at one error rate", href: "/compiler-lab" },
      { label: "Lab: Pulse Calibration Lab, where native gates come from", href: "/pulse-calibration-lab" },
      { label: "Lab: Tomography Lab, measuring what a compiled circuit actually did", href: "/tomography-lab" },
    ],
    faq: [
      { q: "Would a real compiler give lower counts?", a: "Yes, in check 5. Qiskit 2.6.3 at optimisation level 3 compiles the five-qubit QFT on a line with 28 cx against the lab's 53 with 20 layouts, the Toffoli chain with 29 against 49, and the random circuit with 13 against 22. The GHZ fan-out is close: 8 against 7 on a line, where the lab's identity layout happens to be good." },
      { q: "Why only five qubits?", a: "So that the equivalence check by matrices stays cheap and every claim can be checked." },
      { q: "Can the lab predict my device?", a: "No. It uses one error for all gates and no decoherence, and real devices have neither." },
      { q: "Is routing known to be hard?", a: "Li, Ding and Xie state that the qubit mapping problem has been proved NP-complete, and Botea, Kishimoto and Marinescu prove NP-completeness for a version of circuit compilation that minimises the makespan. That is why compilers use heuristics such as SABRE." },
      { q: "What would you add first?", a: "Per-qubit error rates, since in the formula they change the success of the same circuit by a large factor, as the worked example shows." },
    ],
    related: ["estimating-success-after-compilation", "layout-and-the-cost-of-connectivity", "reproduce-the-compiler-lab-in-python"],
  },
  {
    slug: "reproduce-the-compiler-lab-in-python",
    title: "Reproduce the compiler lab's checks in Python with NumPy",
    summary: "A script that verifies the gate identities used by the lab, the rz sx rz sx rz form of a one-qubit gate on 200 random unitaries, and a routed GHZ circuit on a line, with its real output.",
    minutes: 7,
    sections: [
      {
        h: "Why a second implementation",
        p: [
          "The lab's equivalence check compares unitary matrices built by its own code. If that code had a mistake in how it builds a matrix, a wrong decomposition could pass. The script below builds the matrices in a different way, from a single embedding function, and checks the same identities. It needs NumPy only and runs in well under a second. The checks guide on this page adds Qiskit, a separate router and a noisy simulation.",
          "The script has three parts. The first checks the decompositions of the Hadamard, controlled-Z, SWAP, controlled phase and Toffoli gates. The second checks the five-gate form of a one-qubit gate on 200 random unitaries. The third routes a four-qubit GHZ circuit on a line with a swap-along-the-line router and compares it with the original up to the final qubit order.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "Gate identities and a routed GHZ circuit in NumPy", code: DEMO, note: "Output when run for this page on 15 December 2026:\nh    : 1.2e-16\ncz   : 2.2e-16\nswap : 0.0e+00\ncp   : 2.2e-16\nccx  : 2.8e-16\nrz sx rz sx rz, 200 random unitaries: 4.7e-16\nGHZ-4 on a line: 2 SWAPs, difference from the original 0.0e+00" }],
      },
      {
        h: "How to read it",
        list: [
          "Every identity agrees to between 0 and 3 × 10⁻¹⁶. The SWAP agrees exactly, since its matrix has only zeros and ones.",
          "The random check gave 4.7 × 10⁻¹⁶ over 200 unitaries. It tests the formula rz(φ + π), sx, rz(θ + π), sx, rz(λ) as a matrix product, written with the rightmost gate first in time.",
          "The router inserted 2 SWAPs for GHZ on four qubits on a line, the same as the lab, and the difference from the original is 0 after the permutation is applied.",
          "The Toffoli decomposition in the script uses 6 cx, 7 T-type gates and 2 Hadamards, the same one the lab uses.",
        ],
      },
      {
        h: "What each part does",
        p: [
          "The function same removes the global phase before comparing. It takes the inner product of the two flattened matrices, which is a complex number whose phase is the phase between them, divides it by its own modulus, and multiplies the first matrix by it. The largest absolute entry of the difference is then the number printed. If the two matrices differ by a phase only, the number is rounding-sized, and if they differ in any other way, it is of order one.",
          "The function embed places a gate on chosen qubits of an n-qubit register. For each basis state it reads the bits of the chosen qubits, looks up the column of the gate matrix, and writes the amplitudes to the new basis states. It is slow, but it is short and does not depend on any ordering convention other than the one in its comment, that qubit 0 is the least significant bit. The function run multiplies the embedded gates in time order, each new gate on the left.",
          "The router is the simplest one possible: for each cx, while the two qubits are not adjacent, swap the first qubit one step toward the second, and update the table that says where each logical qubit is. The permutation matrix at the end moves each logical qubit to its final position, and applying it to the original matrix gives the matrix the routed circuit should have.",
        ],
      },
      {
        h: "Worked example: reading one line of output",
        p: [
          "Take the controlled-phase line, which prints 2.2 × 10⁻¹⁶ for the angle 0.7. The script builds the matrix of a controlled phase directly, a diagonal with one entry e^{0.7i}. It then builds the product of five embedded gates: an rz of 0.35 on qubit 0, a cx, an rz of −0.35 on qubit 1, a second cx, and an rz of 0.35 on qubit 1. The two matrices are multiplied by a phase to line them up and compared entry by entry, and the largest difference is 2.2 × 10⁻¹⁶, the size of one rounding step for numbers near one.",
          "If one of the angles had the wrong sign, the difference would be about the size of the phase, around 0.3 to 0.7, not 10⁻¹⁶. That is what makes the check sharp: a correct identity gives a tiny number and a wrong one gives a large number, with nothing in between.",
        ],
      },
      {
        h: "Extending the script",
        list: [
          "Add a check that mimics the lab's Euler angles: build the angles from a random unitary, rebuild the gate, and compare. This tests the angle-extraction code, which the script as written does not, since it generates the unitary from the angles.",
          "Route on a ring or a star by changing the distance test and the step rule, and compare the SWAP count with the lab for the QFT on four qubits. Check 2 does this for all four circuits with a graph library.",
          "Replace the matrix comparison by a check on a few random input states, which needs only vectors of size 2 to the n and so reaches more qubits. This is a weaker test, since a few states can miss a difference, and it was not run for this page.",
        ],
      },
      {
        h: "What the script does not do",
        p: [
          "It does not run the lab's optimiser, its layout search or its success estimate. Those are tested in the checks guide: a separate router in check 2, every layout in check 3, and a density-matrix simulation of the success estimate in check 4.",
          "A check against an independent script finds mistakes in the code. It does not show that the lab's model of a device is realistic, and the model-limits guide says where it is not.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing matrices without removing the global phase. Two correct decompositions then look different.",
          "Mixing up the order of the qubits when building a matrix. In this script qubit 0 is the least significant bit.",
          "Multiplying gates in time order instead of from the right. The script applies each gate as embed(gate) @ U.",
          "Comparing a routed circuit with the original without the permutation of the qubits.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Gate decomposition tab, compare the equivalence figure", href: "/compiler-lab" },
      { label: "Lab: Routing tab, GHZ on a line with four qubits", href: "/compiler-lab" },
      { label: "Guide: Decomposing gates into native gates", href: "#decomposing-gates-to-native-gates" },
    ],
    faq: [
      { q: "Do I need SciPy or Qiskit?", a: "Not for this script, which uses NumPy only. Checks 1 and 5 in the checks guide use Qiskit, and check 2 uses networkx." },
      { q: "Why is the difference not exactly zero?", a: "Because computers round numbers. A value near 10⁻¹⁶ is the size of that rounding." },
      { q: "Will I get the same numbers?", a: "The identities, yes, to rounding. The random check uses a fixed seed, so the same library gives the same value, and another version may differ slightly." },
      { q: "Can I check bigger circuits this way?", a: "Up to about a dozen qubits, since the matrix has 4 to the power n entries." },
      { q: "Does this prove the compiler is correct?", a: "It tests the identities and one routing case. It is evidence for those, and not a proof for every circuit." },
    ],
    related: ["decomposing-gates-to-native-gates", "routing-and-swap-insertion", "what-compilers-do-not-tell-you"],
  },
  {
    slug: "check-compiler-in-python",
    title: "Check the compiler lab in Python and Qiskit",
    summary: "Five checks of the lab from other directions: Qiskit's two-qubit decomposer, a separate router, all 120 layouts, a noisy density-matrix simulation of the success estimate, and the same circuits compiled by Qiskit.",
    minutes: 14,
    sections: [
      {
        h: "What these checks are for",
        p: [
          "The lab's tables come from its own TypeScript code. The checks below test them in five ways. Some use code that shares nothing with the lab, some compare with a production compiler, and one runs the lab's own code more exhaustively than the tables do. Each script was run for this page on 15 December 2026, and its output is printed under it. Where a check disagrees with the text elsewhere on the page, the text was changed to match the check.",
          "Checks 1 and 5 use Qiskit, version 2.6.3, whose transpiler is used here as an example of a production compiler. Comparing with it shows how far the lab's small compiler is from one.",
        ],
      },
      {
        h: "Check 1: how many cx a gate needs",
        p: [
          "The first check asks how many cx gates a gate really needs. It runs Qiskit's two-qubit decomposer, with the cx as the only two-qubit gate, on 500 random two-qubit unitaries and on four named gates, and transpiles a Toffoli to rz, sx and cx. It also builds the lab's own six-cx Toffoli sequence in Qiskit and checks that it equals the Toffoli.",
          "Every one of the 500 random unitaries needed exactly 3 cx, which matches the result of Vatan and Williams that 3 always suffice and of Shende, Markov and Bullock that 3 are needed for almost all two-qubit operators. The controlled-Z needed 1, the controlled phase 2, the SWAP 3 and the iSWAP 2, the same as the lab for the three it supports. The Toffoli needed 6 cx at both Qiskit levels, the minimum that Shende and Markov proved, and the lab's sequence equals the Toffoli with 6 cx and 7 T-type gates.",
        ],
        code: [{ title: "Check 1: cx counts from Qiskit's two-qubit decomposer", code: CHECK1, note: "Output when run for this page on 15 December 2026:\nrandom two-qubit unitaries, cx needed: {3: 500}  largest difference 8.1e-14\nCZ: 1 cx\ncontrolled phase 0.8: 2 cx\nSWAP: 3 cx\niSWAP: 2 cx\nToffoli, Qiskit level 1: 6 cx\nToffoli, Qiskit level 3: 6 cx\nlab Toffoli equals CCX: True | cx: 6 T-type: 7" }],
      },
      {
        h: "Check 2: a separate router",
        p: [
          "The second check rebuilds the four benchmark circuits in Python from their definitions, including the random circuit, whose generator is ported from the lab, and routes them with a separate implementation of the same greedy rule: for each cx, while its qubits are not coupled, move the first one step along a shortest path. Shortest paths come from the networkx library. The lab's SWAP counts, read from the lab's code, are written into the script for comparison.",
          "The two routers agree in 23 of 24 cases. The one difference is the random circuit on a ring of four qubits, where the separate router needs 3 SWAPs and the lab 1. On a ring with an even number of qubits, two opposite qubits are joined by two shortest paths of the same length. The last lines of the script take the other path in each such tie: the random circuit then needs 1 SWAP, like the lab, and the QFT needs 2 instead of 4. So both routers follow the rule, and the rule leaves a choice that can change the count by a factor of three.",
        ],
        code: [{ title: "Check 2: a separate greedy router in Python", code: CHECK2, note: "Output when run for this page on 15 December 2026:\nghz      n=4: line 2 (lab 2), ring 2 (lab 2), star 0 (lab 0)\nqft      n=4: line 5 (lab 5), ring 4 (lab 4), star 6 (lab 6)\ntoffoli  n=4: line 7 (lab 7), ring 4 (lab 4), star 8 (lab 8)\nrandom   n=4: line 7 (lab 7), ring 3 (lab 1), star 3 (lab 3)\nghz      n=5: line 3 (lab 3), ring 3 (lab 3), star 0 (lab 0)\nqft      n=5: line 11 (lab 11), ring 9 (lab 9), star 10 (lab 10)\ntoffoli  n=5: line 11 (lab 11), ring 7 (lab 7), star 12 (lab 12)\nrandom   n=5: line 14 (lab 14), ring 7 (lab 7), star 6 (lab 6)\nagree in 23 of 24 cases\nqft n=4 ring, other tie choice: 2\nrandom n=4 ring, other tie choice: 1" }],
      },
      {
        h: "Check 3: every starting layout",
        p: [
          "The third check runs the lab's compiler, compiled from TypeScript to JavaScript, on all 120 starting layouts of the five-qubit circuits and reports the cx count after level-2 optimisation. It uses the lab's own code on purpose: the question is how close a random search of 20 layouts gets to the best layout for this router.",
          "On the ring and the star, the best of 20 found the best of 120 for every circuit. On the line it missed by 1 for the GHZ fan-out, 6 for the Toffoli chain and 3 for the random circuit, and matched for the QFT. The spread between layouts is large: the random circuit on a line ranges from 19 to 61 cx, with a mean of 40.0 and 52 for the identity layout.",
        ],
        code: [{ title: "Check 3: all 120 layouts with the lab's compiler", code: CHECK3, note: "Output when run for this page on 15 December 2026:\nline  ghz      identity 7, best of 20 7, best of 120 6, mean 14.0, worst 22\nline  qft      identity 59, best of 20 53, best of 120 53, mean 65.0, worst 77\nline  toffoli  identity 51, best of 20 49, best of 120 43, mean 61.3, worst 78\nline  random   identity 52, best of 20 22, best of 120 19, mean 40.0, worst 61\nring  ghz      identity 7, best of 20 6, best of 120 6, mean 10.0, worst 14\nring  qft      identity 53, best of 20 44, best of 120 44, mean 50.0, worst 56\nring  toffoli  identity 35, best of 20 27, best of 120 27, mean 32.2, worst 38\nring  random   identity 31, best of 20 22, best of 120 22, mean 27.0, worst 31\nstar  ghz      identity 4, best of 20 4, best of 120 4, mean 6.0, worst 7\nstar  qft      identity 56, best of 20 44, best of 120 44, mean 53.0, worst 56\nstar  toffoli  identity 54, best of 20 43, best of 120 43, mean 51.2, worst 54\nstar  random   identity 28, best of 20 28, best of 120 28, mean 29.8, worst 31" }],
      },
      {
        h: "Check 4: the success estimate against a noisy simulation",
        p: [
          "The fourth check tests the success estimate (1 − e1)^sx × (1 − e2)^cx. A short Node.js script exports five four-qubit circuits compiled by the lab, and a Python script runs each on a random product input state with a density matrix. After every cx a two-qubit Pauli error hits the pair with probability p, one of the 15 non-identity Paulis chosen uniformly; after every sx a one-qubit Pauli error hits with probability 0.03 percent. The fidelity with the noiseless output is compared with the formula with the same error rates.",
          "The simulated fidelity is higher than the formula in every case. The gap grows with the number of cx and with p: from 0.004 for the GHZ circuit with 5 cx to 0.024 for the Toffoli chain with 33 cx at p = 0.5 percent, and from 0.014 to 0.069 at p = 2 percent. So for this noise model the formula is a lower estimate, close for short circuits and small errors, and increasingly pessimistic beyond that.",
        ],
        code: [{ title: "Export the compiled circuits from the lab", code: EXPORT, note: "Output when run for this page on 15 December 2026:\nqft on all: 18 cx, 4 sx\nqft on line: 33 cx, 4 sx\nghz on line: 5 cx, 1 sx\ntoffoli on line: 33 cx, 4 sx\nrandom on line: 29 cx, 13 sx" }, { title: "Check 4: density-matrix simulation against the formula", code: CHECK4, note: "Output when run for this page on 15 December 2026:\ntwo-qubit error p = 0.005, one-qubit error p1 = 0.0003\n  qft on all       18 cx  simulated 0.9247  formula 0.9126  gap +0.0121\n  qft on line      33 cx  simulated 0.8689  formula 0.8465  gap +0.0224\n  ghz on line       5 cx  simulated 0.9787  formula 0.9750  gap +0.0038\n  toffoli on line  33 cx  simulated 0.8701  formula 0.8465  gap +0.0236\n  random on line   29 cx  simulated 0.8797  formula 0.8613  gap +0.0184\ntwo-qubit error p = 0.02, one-qubit error p1 = 0.0003\n  qft on all       18 cx  simulated 0.7345  formula 0.6943  gap +0.0402\n  qft on line      33 cx  simulated 0.5778  formula 0.5128  gap +0.0650\n  ghz on line       5 cx  simulated 0.9179  formula 0.9036  gap +0.0142\n  toffoli on line  33 cx  simulated 0.5815  formula 0.5128  gap +0.0687\n  random on line   29 cx  simulated 0.6086  formula 0.5544  gap +0.0542" }],
      },
      {
        h: "Check 5: the same circuits through Qiskit",
        p: [
          "The fifth check compiles the same five-qubit benchmarks with Qiskit's transpiler, to the gates rz, sx and cx, on the same four coupling maps, at optimisation levels 1 and 3 with a fixed seed. Qiskit chooses its own layout and routing. The lab's counts are printed above Qiskit's for comparison: all-to-all, the line with the identity layout and with the best of 20, and the ring and the star with the best of 20.",
          "At level 3, Qiskit's counts are lower than the lab's in almost every case, often by a large factor. On a line it compiles the QFT with 28 cx against 53, the Toffoli chain with 29 against 49 and the random circuit with 13 against 22. The GHZ fan-out is the exception: on a line Qiskit used 8 cx against the lab's 7, and on a star both used the 4 cx the circuit has. At level 1 Qiskit is closer to the lab and sometimes above it, for example 10 cx for the GHZ fan-out on a line. Even on an all-to-all device, with no routing, level 3 reduced the QFT from 26 cx to 20, while the lab's optimiser removes none.",
        ],
        code: [{ title: "Check 5: the lab's benchmarks compiled by Qiskit", code: CHECK5, note: "Output when run for this page on 15 December 2026:\nQiskit 2.6.3\ncx counts. lab: all-to-all, line (identity layout), line (best of 20), ring (best of 20), star (best of 20)\nghz      lab: all 4, line 7 / 7, ring 6, star 4\n         Qiskit level 1: all 4, line 10, ring 10, star 4\n         Qiskit level 3: all 4, line 8, ring 6, star 4\nqft      lab: all 26, line 59 / 53, ring 44, star 44\n         Qiskit level 1: all 26, line 50, ring 41, star 38\n         Qiskit level 3: all 20, line 28, ring 33, star 23\ntoffoli  lab: all 18, line 51 / 49, ring 27, star 43\n         Qiskit level 1: all 18, line 33, ring 33, star 33\n         Qiskit level 3: all 18, line 29, ring 29, star 29\nrandom   lab: all 10, line 52 / 22, ring 22, star 28\n         Qiskit level 1: all 10, line 13, ring 13, star 19\n         Qiskit level 3: all 10, line 13, ring 13, star 17" }],
      },
      {
        h: "What the checks do not show",
        list: [
          "They test five qubits at most, one random seed for the random circuit, and one seed for Qiskit's transpiler. Other seeds give other counts.",
          "Check 4 uses Pauli noise only and one input state. Real devices have other errors, which the formula and the simulation both leave out.",
          "Check 5 records Qiskit's counts and not the steps that produced them, so this page does not say which of Qiskit's methods gives the lower counts.",
          "No check shows that any count is the minimum possible, except where a paper proves it: 3 cx for a general two-qubit gate and 6 for a Toffoli.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Routing tab, the random circuit on a line with 20 layout tries", href: "/compiler-lab" },
      { label: "Lab: Success estimate tab, two-qubit error at 2 percent", href: "/compiler-lab" },
      { label: "Guide: What the papers report", href: "#what-the-papers-report-on-compilers" },
    ],
    faq: [
      { q: "What do I need to run the checks?", a: "Python 3 with NumPy, networkx and Qiskit for checks 1, 2, 4 and 5, and Node.js for check 3 and the export, with the lab's TypeScript file compiled to JavaScript by the TypeScript compiler. They were run with Python 3.13, Qiskit 2.6.3 and Node.js 22." },
      { q: "Why does check 3 use the lab's own code?", a: "Because it measures how good the lab's random layout search is for the lab's router, so it has to use that router. Check 2 is the one that tests the router against separate code." },
      { q: "Why do the router counts differ on a ring of four qubits?", a: "Two opposite qubits on a ring of four have two shortest paths, and the two routers can take different ones. On the random circuit that changes 1 SWAP into 3." },
      { q: "Why is Qiskit's QFT on all-to-all lower than 26 cx?", a: "At level 3 Qiskit reached 20 cx. The script records the count and not the steps that produced it, so this page does not say which of Qiskit's methods made the saving. The lab's optimiser removes no cx from the QFT." },
      { q: "Is Qiskit's count the best possible?", a: "No claim is made. It is one production compiler at one seed. It is a lower count than the lab's, which is what the check needed to show." },
    ],
    related: ["reproduce-the-compiler-lab-in-python", "what-the-papers-report-on-compilers", "what-compilers-do-not-tell-you"],
  },
  {
    slug: "what-the-papers-report-on-compilers",
    title: "What the papers report on gate counts, virtual gates and qubit routing",
    summary: "What the cited papers establish about universal gates, the minimum cx count for two-qubit gates and the Toffoli, virtual z gates, the hardness of qubit mapping, and the routers SABRE and tket, and how each result connects to the lab.",
    minutes: 12,
    sections: [
      {
        h: "Universal gates and the z-y-z form",
        p: [
          "Barenco and coauthors, in a paper submitted in March 1995 and published in Physical Review A, showed that a set of gates consisting of all one-bit quantum gates, U(2), and the two-bit exclusive-or gate is universal: any unitary operation on any number of qubits can be built from them. The two-bit exclusive-or is the cx of the lab. This is the reason the lab can decompose every gate it supports into cx and one-qubit gates.",
          "The same paper gives, as Lemma 4.1, the form of any one-qubit unitary as a phase times a z rotation, a y rotation and a z rotation. The lab's translation to rz and sx starts from this form and replaces the y rotation by two sx gates and z rotations. The paper also gives constructions for controlled gates, including the Toffoli, which it builds from a small number of two-bit gates, crediting Sleator and Weinfurter for a five-gate construction.",
        ],
      },
      {
        h: "Three cx for any two-qubit gate",
        p: [
          "Vatan and Williams, in a paper first posted in August 2003 and published in Physical Review A, construct a circuit for any two-qubit gate with at most 3 CNOT gates and 15 elementary one-qubit gates, and show that the bound is optimal for circuits built from CNOT, y and z rotations and phase gates. For two-qubit gates with a real matrix, they need at most 2 CNOT and 12 one-qubit gates.",
          "Shende, Markov and Bullock, in a paper posted the same month, prove the matching lower bound: if the CNOT is the only two-qubit gate available, three CNOT gates are required in general. Their Corollary III.2 states that almost all two-qubit operators need at least 3 CNOT and 15 one-qubit gates, without ancilla qubits.",
          "In the lab, the SWAP uses 3 cx, and check 1 shows Qiskit's two-qubit decomposer using 3 cx for every one of 500 random two-qubit unitaries. A SWAP is therefore as expensive as a general two-qubit gate, which is why routing costs so much.",
        ],
      },
      {
        h: "Six cx for a Toffoli",
        p: [
          "Shende and Markov, in a paper posted in March 2008, give what they describe as the first demonstration that the standard six-CNOT circuit for the Toffoli gate is CNOT-optimal, so no circuit with cx as the only two-qubit gate and no extra qubits uses fewer. They also show that the n-qubit analogue of the Toffoli needs at least 2n CNOTs.",
          "This settles a question the lab cannot answer by itself. The lab's Toffoli has 6 cx, the chain of two Toffolis on four qubits 12, and the chain of three on five qubits 18. Qiskit in check 5 compiles the five-qubit chain on an all-to-all device with the same 18. On a coupling map the count rises only because of routing.",
        ],
      },
      {
        h: "Virtual z gates and native gate sets",
        p: [
          "McKay, Wood, Sheldon, Chow and Gambetta, in a paper first posted in December 2016 and published in Physical Review A, describe z gates done virtually, by adjusting the phase of the pulses that follow, so that the gate has zero duration and adds no error of its own. Combined with two X(π/2) pulses, these give any one-qubit unitary. They report a 13.3 ns X(π/2) gate with an error of 1.95 × 10⁻⁴ in their experiment.",
          "This is the basis of the lab's choice to treat rz as free in the success estimate and to count only sx and cx. IBM's documentation page on native gates, as opened for this page, lists RZ and SX among the one-qubit gates of its processor families, with CX on Falcon, ECR on Eagle and CZ on Heron as the two-qubit gate. The lab's rz, sx, cx is therefore close to one of these sets, and a compiler for Eagle or Heron would decompose into ECR or CZ instead, with different counts.",
        ],
      },
      {
        h: "Why routing is hard",
        p: [
          "Li, Ding and Xie state that the qubit mapping problem, finding an initial placement and the SWAPs that make every two-qubit gate act on coupled qubits, has been proved NP-complete, citing earlier work. Botea, Kishimoto and Marinescu, at SoCS 2018, present what they call the first study of the complexity of quantum circuit compilation and prove that the version that minimises the makespan is NP-complete.",
          "NP-completeness means that no efficient method is known that always finds the best answer, and practical compilers use heuristics. The lab's greedy router and random layout search are the simplest such heuristics. Check 3 on this page shows that for five qubits an exhaustive search over the 120 layouts is still easy, which is why the lab can report the best layout for its own router.",
        ],
      },
      {
        h: "SABRE: look-ahead and a better starting layout",
        p: [
          "Li, Ding and Xie, in a paper first posted in September 2018, present SABRE, a SWAP-based bidirectional heuristic search. It keeps a front layer of gates whose predecessors have run, scores each candidate SWAP with a heuristic cost that includes gates beyond the front layer, and picks the SWAP with the lowest cost. A decay term discourages SWAPs on the same qubits in a row, which trades circuit depth against the number of gates.",
          "For the starting layout, SABRE routes the circuit forward from a random mapping, then routes the reversed circuit from the final mapping, and uses the result as the starting mapping for the real pass. The paper reports an exponential speedup over the best known algorithm at the time, with results comparable to or better than it. The lab does none of this: its router looks at one gate at a time and its layouts are random. Check 5 shows the effect on the lab's circuits, with Qiskit's counts often half of the lab's on a line.",
        ],
      },
      {
        h: "Routing in tket",
        p: [
          "Cowtan, Dilkes, Duncan, Krajenbrink, Simmons and Sivarajah, in a paper posted in February 2019 and presented at TQC 2019, describe a routing method that works for any architecture and is implemented in the tket compiler. They report that it reduces the two-qubit gate count and the depth of the routed circuits compared with other implementations.",
          "Like SABRE, it is a heuristic. The two papers together show that routing was an active field with several competing methods, and that the size of the overhead depends on the method as much as on the circuit and the device. The lab shows the same point on a small scale: the random circuit on a line needs 52 cx with the identity layout, 22 with 20 layouts and 13 with Qiskit.",
        ],
      },
      {
        h: "What the papers support and what they do not",
        list: [
          "Supported: one-qubit gates with the cx are universal (Barenco and coauthors).",
          "Supported: 3 cx are enough and in general needed for a two-qubit gate (Vatan and Williams; Shende, Markov and Bullock).",
          "Supported: 6 cx is the minimum for a Toffoli with no extra qubits (Shende and Markov).",
          "Supported: z gates can be virtual, with zero duration (McKay and coauthors).",
          "Supported: qubit mapping and a makespan version of compilation are NP-complete (as stated by Li, Ding and Xie; proved by Botea, Kishimoto and Marinescu for their version).",
          "Not supported by these papers: any statement about the counts of a particular production compiler today. Check 5 gives Qiskit 2.6.3's counts on the lab's circuits, and those are measurements, not results from the papers.",
        ],
        callout: "The papers fix the cost of single gates and explain why routing needs heuristics. The lab's numbers show those costs and heuristics on circuits small enough to check by hand.",
      },
    ],
    tryIt: [
      { label: "Lab: Gate decomposition tab, the Toffoli and the SWAP", href: "/compiler-lab" },
      { label: "Lab: Routing tab, compare one layout try with 20", href: "/compiler-lab" },
      { label: "Lab: Pulse Calibration Lab, where native gates come from", href: "/pulse-calibration-lab" },
    ],
    faq: [
      { q: "Is three cx always enough for a two-qubit gate?", a: "Yes. Vatan and Williams give a circuit with at most 3 CNOT and 15 elementary one-qubit gates for any two-qubit gate." },
      { q: "Can a Toffoli be built with fewer than 6 cx?", a: "Not with cx as the only two-qubit gate and no extra qubits, according to Shende and Markov, who showed the standard six-CNOT circuit is CNOT-optimal." },
      { q: "Why are z rotations free?", a: "McKay and coauthors show that a z rotation can be done by shifting the phase of later pulses, with zero duration. A device that does this has no error from the rz itself." },
      { q: "Is finding the best routing NP-complete?", a: "Li, Ding and Xie state that the qubit mapping problem has been proved NP-complete, citing earlier work, and Botea, Kishimoto and Marinescu prove it for a makespan version of circuit compilation." },
      { q: "Does the lab use SABRE?", a: "No. The lab's router is greedy and has no look-ahead. Qiskit's transpiler, used in check 5, compiles the same circuits with lower counts." },
    ],
    related: ["routing-and-swap-insertion", "decomposing-gates-to-native-gates", "check-compiler-in-python"],
  },
];

export function getGuide(slug: string): QcGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
