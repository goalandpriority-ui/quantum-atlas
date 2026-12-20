import type { Reference } from "@/lib/content/gatesGuide";

export const STAB_REVIEWED = "20 December 2026";

export type StSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "statemap" | "count" | "entropy" | "cost";
};

export type StabGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: StSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "D. Gottesman, “Stabilizer codes and quantum error correction,” PhD thesis, Caltech (1997), arXiv:quant-ph/9705052", url: "https://arxiv.org/abs/quant-ph/9705052", note: "Read the abstract and this site’s research page. Stabilizer codes as a group-theoretic class of quantum codes, with bounds, channel capacity and fault-tolerant computation." },
  { label: "D. Gottesman, “The Heisenberg representation of quantum computers” (1998), arXiv:quant-ph/9807006", url: "https://arxiv.org/abs/quant-ph/9807006", note: "Read the paper. States described by their stabilizer, and Knill’s theorem: Clifford gates, Pauli measurements and classically controlled Cliffords can be simulated in polynomial time, following at most 2n Paulis of 2n + 1 bits each." },
  { label: "S. Aaronson and D. Gottesman, “Improved simulation of stabilizer circuits,” Physical Review A 70, 052328 (2004), arXiv:quant-ph/0406196", url: "https://arxiv.org/abs/quant-ph/0406196", note: "Read the paper. Destabilizers remove Gaussian elimination, measurements take order n² steps, the CHP program handles thousands of qubits, and Proposition 2 counts the n-qubit stabilizer states." },
  { label: "R. Koenig and J. A. Smolin, “How to efficiently select an arbitrary Clifford group element,” Journal of Mathematical Physics (2014), arXiv:1406.2170", url: "https://arxiv.org/abs/1406.2170", note: "Read the opening sections. The order of the n-qubit Clifford group modulo a global phase is 2^(n² + 2n) ∏ⱼ (4^j − 1)." },
  { label: "A. D. Córcoles et al., “Process verification of two-qubit quantum gates by randomized benchmarking,” Physical Review A 87, 030301 (2013), arXiv:1210.7011", url: "https://arxiv.org/abs/1210.7011", note: "Read the relevant passage. The two-qubit Clifford group has 11,520 elements, with 1.5 CNOT gates on average in their decomposition." },
  { label: "D. Fattal, T. S. Cubitt, Y. Yamamoto, S. Bravyi and I. L. Chuang, “Entanglement in the stabilizer formalism” (2004), arXiv:quant-ph/0406168", url: "https://arxiv.org/abs/quant-ph/0406168", note: "Read the abstract and the bipartite section. An entanglement measure computed from the generators, and the conversion of a bipartite stabilizer state into that many EPR pairs by local unitaries." },
  { label: "M. Hein, J. Eisert and H. J. Briegel, “Multi-party entanglement in graph states,” Physical Review A 69, 062311 (2004), arXiv:quant-ph/0307130", url: "https://arxiv.org/abs/quant-ph/0307130", note: "Read the abstract. Graph states, bounds on the Schmidt measure that coincide for trees and cluster states, and stabilizer criteria for local unitary equivalence of graphs." },
  { label: "S. Bravyi and A. Kitaev, “Universal quantum computation with ideal Clifford gates and noisy ancillas,” Physical Review A 71, 022316 (2005), arXiv:quant-ph/0403025", url: "https://arxiv.org/abs/quant-ph/0403025", note: "Read the abstract and this site’s research page. Magic-state distillation above about 65 percent polarisation, and universality of Clifford operations with magic states." },
];

const DEMO = `# Minimal Aaronson-Gottesman tableau simulator: H, S, CNOT, Z measurement, entropy, and a search that counts stabilizer states.
import random

class Tab:
    def __init__(self, n):
        self.n = n
        self.x = [[0] * n for _ in range(2 * n + 1)]
        self.z = [[0] * n for _ in range(2 * n + 1)]
        self.r = [0] * (2 * n + 1)
        for i in range(n):
            self.x[i][i] = 1            # destabilizer i is X_i
            self.z[n + i][i] = 1        # stabilizer i is Z_i
    def copy(self):
        t = Tab(self.n)
        t.x = [row[:] for row in self.x]; t.z = [row[:] for row in self.z]; t.r = self.r[:]
        return t
    def h(self, a):
        for i in range(2 * self.n):
            self.r[i] ^= self.x[i][a] & self.z[i][a]
            self.x[i][a], self.z[i][a] = self.z[i][a], self.x[i][a]
    def s(self, a):
        for i in range(2 * self.n):
            self.r[i] ^= self.x[i][a] & self.z[i][a]
            self.z[i][a] ^= self.x[i][a]
    def cx(self, a, b):
        for i in range(2 * self.n):
            self.r[i] ^= self.x[i][a] & self.z[i][b] & (self.x[i][b] ^ self.z[i][a] ^ 1)
            self.x[i][b] ^= self.x[i][a]
            self.z[i][a] ^= self.z[i][b]
    def rowsum(self, h, i):             # row h <- row i * row h
        def g(x1, z1, x2, z2):
            if not x1 and not z1: return 0
            if x1 and z1: return z2 - x2
            if x1: return z2 * (2 * x2 - 1)
            return x2 * (1 - 2 * z2)
        e = 2 * self.r[h] + 2 * self.r[i]
        for j in range(self.n):
            e += g(self.x[i][j], self.z[i][j], self.x[h][j], self.z[h][j])
            self.x[h][j] ^= self.x[i][j]; self.z[h][j] ^= self.z[i][j]
        self.r[h] = 0 if e % 4 == 0 else 1
    def measure_z(self, a, rng):
        n = self.n
        p = next((i for i in range(n, 2 * n) if self.x[i][a]), None)
        if p is not None:                                   # outcome is a fair coin
            for i in range(2 * n):
                if i != p and self.x[i][a]: self.rowsum(i, p)
            self.x[p - n], self.z[p - n], self.r[p - n] = self.x[p][:], self.z[p][:], self.r[p]
            self.x[p] = [0] * n; self.z[p] = [0] * n; self.z[p][a] = 1
            self.r[p] = rng.randint(0, 1)
            return self.r[p], True
        sc = 2 * n                                          # outcome is fixed by the state
        self.x[sc] = [0] * n; self.z[sc] = [0] * n; self.r[sc] = 0
        for i in range(n):
            if self.x[i][a]: self.rowsum(sc, i + n)
        return self.r[sc], False
    def row(self, i):
        return ("-" if self.r[i] else "+") + "".join("IXZY"[self.x[i][j] + 2 * self.z[i][j]] for j in range(self.n))
    def stabilizers(self):
        return [self.row(self.n + i) for i in range(self.n)]
    def entropy(self, A):               # rank of the generators restricted to A, minus |A|
        rows = [sum((self.x[self.n + i][q] << (2 * c)) | (self.z[self.n + i][q] << (2 * c + 1)) for c, q in enumerate(A)) for i in range(self.n)]
        rank = 0
        for b in range(2 * len(A)):
            piv = next((k for k in range(rank, len(rows)) if rows[k] >> b & 1), None)
            if piv is None: continue
            rows[rank], rows[piv] = rows[piv], rows[rank]
            for k in range(len(rows)):
                if k != rank and rows[k] >> b & 1: rows[k] ^= rows[rank]
            rank += 1
        return rank - len(A)
    def canonical(self):                # reduced row echelon form of the stabilizer rows
        t = self.copy(); n = t.n; k = n
        for arr in (t.x, t.z):
            for col in range(n):
                piv = next((i for i in range(k, 2 * n) if arr[i][col]), None)
                if piv is None: continue
                for M in (t.x, t.z): M[piv], M[k] = M[k], M[piv]
                t.r[piv], t.r[k] = t.r[k], t.r[piv]
                for m in range(n, 2 * n):
                    if m != k and arr[m][col]: t.rowsum(m, k)
                k += 1
        return tuple(t.stabilizers())

def ghz(n):
    t = Tab(n); t.h(0)
    for i in range(n - 1): t.cx(i, i + 1)
    return t

t = ghz(4)
print("GHZ(4) stabilizers:", " ".join(t.stabilizers()))
print("entropy of qubit 0 | rest:", t.entropy([0]), "   of qubits 0,1 | rest:", t.entropy([0, 1]))
rng = random.Random(3)
print("measure all four:", [t.measure_z(q, rng) for q in range(4)])

def count_states(n):
    gates = [("h", a) for a in range(n)] + [("s", a) for a in range(n)] + [("cx", a, b) for a in range(n) for b in range(n) if a != b]
    start = Tab(n); seen = {start.canonical()}; frontier = [start]
    while frontier:
        nxt = []
        for tb in frontier:
            for g in gates:
                u = tb.copy(); getattr(u, g[0])(*g[1:])
                key = u.canonical()
                if key not in seen: seen.add(key); nxt.append(u)
        frontier = nxt
    return len(seen)

print("stabilizer states found by search:", {n: count_states(n) for n in (1, 2, 3)})
print("formula 2^n * prod(2^k + 1):", {n: 2 ** n * eval("*".join(str(2 ** k + 1) for k in range(1, n + 1))) for n in (1, 2, 3)})
`;

const DEMO_OUT = `GHZ(4) stabilizers: +XXXX +ZZII +IZZI +IIZZ
entropy of qubit 0 | rest: 1    of qubits 0,1 | rest: 1
measure all four: [(0, True), (0, False), (0, False), (0, False)]
stabilizer states found by search: {1: 6, 2: 60, 3: 1080}
formula 2^n * prod(2^k + 1): {1: 6, 2: 60, 3: 1080}`;

const CHECK_LAB = `// Runs the stabilizer lab's own engine outside the browser and prints every number the guides quote.
import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const f of ["stabilizer", "sim"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${f}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "(\\.\\/|@\\/lib\\/quantum\\/)([a-zA-Z]+)"/g, 'from "./$2.mjs"');
  fs.writeFileSync(\`_chk/\${f}.mjs\`, src);
}
const Q = await import(process.cwd() + "/_chk/stabilizer.mjs");
const { mulberry32 } = await import(process.cwd() + "/_chk/sim.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
const stab = (gs, n = 1) => Q.stabStrings(Q.runCircuit(n, gs, () => 0).tab);

console.log("== The six single-qubit states and the four gates");
const one = [["|0>", []], ["|1>", [{ g: "X", a: 0 }]], ["|+>", [{ g: "H", a: 0 }]], ["|->", [{ g: "H", a: 0 }, { g: "Z", a: 0 }]], ["|+i>", [{ g: "H", a: 0 }, { g: "S", a: 0 }]], ["|-i>", [{ g: "H", a: 0 }, { g: "Sdg", a: 0 }]]];
lab.statemap = one.map(([nm, g]) => [nm, g, stab(g)[0], ["H", "S", "X", "Z"].map((x) => stab([...g, { g: x, a: 0 }])[0])]);
for (const [nm, , s0, after] of lab.statemap) console.log(nm.padEnd(5), s0, "after H S X Z:", after.join(" "));
console.log("Bell:", stab(Q.presets.bell(2), 2).join(" "), "| GHZ3:", stab(Q.presets.ghz(3), 3).join(" "), "| cluster5:", stab(Q.presets.cluster(5), 5).join(" "));

console.log("== Measuring a four-qubit GHZ state");
{ const r = Q.runCircuit(4, Q.presets.ghz(4), mulberry32(3)); console.log("generators", Q.stabStrings(r.tab).join(" "));
  const ms = [0, 1, 2, 3].map((q) => { const m = Q.measureZ(r.tab, q, mulberry32(3 + q)); return [q, m.outcome, m.random, Q.stabStrings(r.tab).join(" ")]; });
  for (const m of ms) console.log("measure qubit", m[0], "outcome", m[1], m[2] ? "random" : "certain", "->", m[3]); }

console.log("== Counting");
lab.counts = {};
for (const n of [1, 2, 3, 4]) { const t0 = Date.now(); lab.counts[n] = Q.enumerateStabilizerStates(n); console.log("stabilizer states n =", n, "search", lab.counts[n], "formula", Q.stabilizerStateCount(n), \`(\${((Date.now() - t0) / 1000).toFixed(1)} s)\`); }
lab.cliffords = { 1: Q.enumerateCliffords(1), 2: Q.enumerateCliffords(2) };
for (const n of [1, 2]) console.log("Clifford operations n =", n, "search", lab.cliffords[n], "formula", Q.cliffordGroupSize(n));
console.log("formula n = 3:", Q.cliffordGroupSize(3).toLocaleString("en-US"), "| stabilizer states n = 10:", Q.stabilizerStateCount(10).toExponential(3));

console.log("== Entanglement");
const n8 = 8, prefix = (t, n) => Array.from({ length: n - 1 }, (_, k) => Q.entropy(t, Array.from({ length: k + 1 }, (_, i) => i)));
const bell = (n) => Array.from({ length: n / 2 }, (_, i) => [{ g: "H", a: 2 * i }, { g: "CX", a: 2 * i, b: 2 * i + 1 }]).flat();
for (const [nm, gs] of [["product", Q.presets.plus(8)], ["GHZ", Q.presets.ghz(8)], ["cluster", Q.presets.cluster(8)], ["Bell pairs", bell(8)]]) console.log(nm.padEnd(10), prefix(Q.runCircuit(8, gs, () => 0).tab, 8).join(" "));
{ const rng = mulberry32(7), sums = Array(7).fill(0);
  for (let s = 0; s < 400; s++) prefix(Q.runCircuit(8, Q.randomClifford(8, 48, rng), rng).tab, 8).forEach((v, i) => (sums[i] += v));
  lab.randomMean = sums.map((v) => v / 400); console.log("random mean of 400 (table)", lab.randomMean.map((v) => v.toFixed(2)).join(" ")); }
const tabAvg = (n, depth, seed, S) => { const rng = mulberry32(seed * 31 + 5), sums = Array(n - 1).fill(0);
  for (let s = 0; s < S; s++) { const t = Q.runCircuit(n, Q.randomClifford(n, depth * n, rng), rng).tab; for (let k = 1; k < n; k++) sums[k - 1] += Q.entropy(t, Array.from({ length: k }, (_, i) => i)); }
  return sums.map((v) => v / S); };
lab.depth = [0, 1, 2, 3, 4, 6, 8, 12].map((d) => [d, tabAvg(8, d, 1, 200)[3]]);
console.log("8 qubits, middle cut, mean of 200 (Entanglement tab, seed 1) by layers per qubit:", lab.depth.map(([d, v]) => d + ": " + v.toFixed(2)).join(", "));
lab.twelve = tabAvg(12, 6, 1, 400)[5]; console.log("12 qubits, middle cut, 6 layers per qubit, mean of 400:", lab.twelve.toFixed(2), "| 12 layers:", tabAvg(12, 12, 1, 400)[5].toFixed(2));

console.log("== Cost and the GHZ demonstration");
for (const n of [50, 100]) console.log("n", n, "tableau bits", Q.tableauBits(n), "state vector bytes", Q.stateVectorBytes(n).toExponential(3), "gate bit ops", Q.gateBitOps(n));
console.log("gate bit ops at 1000:", Q.gateBitOps(1000));
for (const size of [200, 400]) { const t0 = performance.now(); const rng = mulberry32(size); const r = Q.runCircuit(size, Q.presets.ghz(size), rng);
  const out = []; let fixed = 0; for (let q = 0; q < size; q++) { const m = Q.measureZ(r.tab, q, rng); out.push(m.outcome); if (!m.random) fixed++; }
  console.log(\`GHZ \${size}: all equal \${new Set(out).size === 1}, certain \${fixed} of \${size}, first outcome \${out[0]}, time \${((performance.now() - t0) / 1000).toFixed(2)} s\`); }

// Random circuits with their stabilizers, a final measurement verdict and entropies, for the Python check.
const rng = mulberry32(2026);
lab.circuits = [];
for (let c = 0; c < 300; c++) {
  const n = 2 + (c % 5), gates = Q.randomClifford(n, 3 * n, rng);
  if (c % 3 === 0) gates.push({ g: "CZ", a: 0, b: n - 1 }, { g: "Y", a: 1 }, { g: "SWAP", a: 0, b: 1 }, { g: "Sdg", a: n - 1 });
  const t = Q.runCircuit(n, gates, rng).tab, q = c % n;
  const cuts = Array.from({ length: n - 1 }, (_, k) => { const A = Array.from({ length: n }, (_, i) => i).filter((i) => (rng() < 0.5) || i === k); return [A, Q.entropy(t, A)]; });
  const before = Q.stabStrings(t), m = Q.measureZ(t, q, rng);
  lab.circuits.push({ n, gates, stab: before, destab: [], q, random: m.random, outcome: m.outcome, after: Q.stabStrings(t), cuts });
}
fs.writeFileSync("lab.json", JSON.stringify(lab));
console.log("wrote lab.json with", lab.circuits.length, "random circuits,", lab.circuits.reduce((a, c) => a + c.n, 0), "generators and", lab.circuits.reduce((a, c) => a + c.cuts.length, 0), "cuts");`;

const CHECK_LAB_OUT = `== The six single-qubit states and the four gates
|0>   +Z after H S X Z: +X +Z -Z +Z
|1>   -Z after H S X Z: -X -Z +Z -Z
|+>   +X after H S X Z: +Z +Y +X -X
|->   -X after H S X Z: -Z -Y -X +X
|+i>  +Y after H S X Z: -Y -X -Y -Y
|-i>  -Y after H S X Z: +Y +X +Y +Y
Bell: +XX +ZZ | GHZ3: +XXX +ZZI +IZZ | cluster5: +XZIII +ZXZII +IZXZI +IIZXZ +IIIZX
== Measuring a four-qubit GHZ state
generators +XXXX +ZZII +IZZI +IIZZ
measure qubit 0 outcome 1 random -> -ZIII +ZZII +IZZI +IIZZ
measure qubit 1 outcome 1 certain -> -ZIII +ZZII +IZZI +IIZZ
measure qubit 2 outcome 1 certain -> -ZIII +ZZII +IZZI +IIZZ
measure qubit 3 outcome 1 certain -> -ZIII +ZZII +IZZI +IIZZ
== Counting
stabilizer states n = 1 search 6 formula 6 (0.0 s)
stabilizer states n = 2 search 60 formula 60 (0.0 s)
stabilizer states n = 3 search 1080 formula 1080 (0.0 s)
stabilizer states n = 4 search 36720 formula 36720 (1.5 s)
Clifford operations n = 1 search 24 formula 24
Clifford operations n = 2 search 11520 formula 11520
formula n = 3: 92,897,280 | stabilizer states n = 10: 8.788e+19
== Entanglement
product    0 0 0 0 0 0 0
GHZ        1 1 1 1 1 1 1
cluster    1 1 1 1 1 1 1
Bell pairs 1 0 1 0 1 0 1
random mean of 400 (table) 0.98 1.94 2.76 3.12 2.75 1.91 0.99
8 qubits, middle cut, mean of 200 (Entanglement tab, seed 1) by layers per qubit: 0: 0.00, 1: 1.33, 2: 2.35, 3: 2.87, 4: 2.94, 6: 3.16, 8: 3.16, 12: 3.17
12 qubits, middle cut, 6 layers per qubit, mean of 400: 5.18 | 12 layers: 5.12
== Cost and the GHZ demonstration
n 50 tableau bits 10201 state vector bytes 1.801e+16 gate bit ops 300
n 100 tableau bits 40401 state vector bytes 2.028e+31 gate bit ops 600
gate bit ops at 1000: 6000
GHZ 200: all equal true, certain 199 of 200, first outcome 0, time 0.01 s
GHZ 400: all equal true, certain 399 of 400, first outcome 1, time 0.09 s
wrote lab.json with 300 random circuits, 1200 generators and 900 cuts`;

const CHECK_PY = `# Independent check of the stabilizer formalism lab with Qiskit and NumPy.
import json, sys, time
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, Pauli, Clifford, partial_trace, entropy, StabilizerState

lab = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "lab.json"))
def ok(name, cond):
    print(f"{name}: {'OK' if cond else 'FAIL'}"); assert cond, name

def circuit(n, gates):
    qc = QuantumCircuit(n)
    for g in gates:
        k = g["g"]
        if k in ("H", "S", "X", "Y", "Z"): getattr(qc, k.lower())(g["a"])
        elif k == "Sdg": qc.sdg(g["a"])
        elif k == "CX": qc.cx(g["a"], g["b"])
        elif k == "CZ": qc.cz(g["a"], g["b"])
        elif k == "SWAP": qc.swap(g["a"], g["b"])
    return qc
def pauli(s):  # the lab writes qubit 0 first; Qiskit labels put qubit 0 last
    sign, body = s[0], s[1:]
    return (-1 if sign == "-" else 1), Pauli(body[::-1])
def expval(sv, s):
    sg, P = pauli(s); return sg * sv.expectation_value(P).real

print("== The six single-qubit states")
for name, gates, s0, after in lab["statemap"]:
    sv = Statevector(circuit(1, gates))
    good = abs(expval(sv, s0) - 1) < 1e-12
    for g, s in zip(["H", "S", "X", "Z"], after):
        good &= abs(expval(Statevector(circuit(1, gates + [{"g": g, "a": 0}])), s) - 1) < 1e-12
    ok(f"{name}: stabilizer {s0} and the four results are +1 eigenvalues in Qiskit", good)

print("== 300 random circuits: generators, measurement verdicts and entropies")
gens = cuts = rand = 0; worst = 0.0
for c in lab["circuits"]:
    n, qc = c["n"], circuit(c["n"], c["gates"])
    sv = Statevector(qc)
    for s in c["stab"]:
        worst = max(worst, abs(expval(sv, s) - 1)); gens += 1
    # independence and commutation of the lab's generators
    Ps = [pauli(s)[1] for s in c["stab"]]
    assert all(P.commutes(Q) for P in Ps for Q in Ps)
    M = np.array([np.concatenate([P.x, P.z]) for P in Ps], dtype=np.uint8)
    r = 0; M = M.copy()
    for col in range(2 * n):
        piv = next((i for i in range(r, n) if M[i, col]), None)
        if piv is None: continue
        M[[r, piv]] = M[[piv, r]]
        for i in range(n):
            if i != r and M[i, col]: M[i] ^= M[r]
        r += 1
    assert r == n
    # the same generators hold in Qiskit's own tableau simulator, StabilizerState
    st = StabilizerState(qc)
    assert all(pauli(x)[0] * st.expectation_value(pauli(x)[1]) == 1 for x in c["stab"])
    p0 = sv.probabilities([c["q"]])[0]
    assert (abs(p0 - 0.5) < 1e-12) == c["random"] and (c["random"] or abs(p0 - (1 - c["outcome"])) < 1e-12)
    rand += c["random"]
    data = sv.data.copy()
    for idx in range(2 ** n):
        if ((idx >> c["q"]) & 1) != c["outcome"]: data[idx] = 0
    data /= np.linalg.norm(data); post = Statevector(data)
    for s in c["after"]: worst = max(worst, abs(expval(post, s) - 1))
    for A, e in c["cuts"]:
        B = [i for i in range(n) if i not in A]
        S = 0.0 if not B else entropy(partial_trace(sv, B), base=2)
        worst = max(worst, abs(S - e)); cuts += 1
print(f"{gens} generators checked as +1 eigenvectors, {len(lab['circuits'])} measurement verdicts ({rand} random) and {cuts} cuts against Qiskit entropies; largest difference {worst:.2e}")
ok("all agree to 1e-9", worst < 1e-9)

print("== Counting states and Cliffords with state vectors and unitaries, no tableau")
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2); S = np.diag([1, 1j])
def apply1(v, n, U, a):
    v = v.reshape([2] * n); v = np.moveaxis(np.tensordot(U, v, axes=([1], [n - 1 - a])), 0, n - 1 - a); return v.reshape(-1)
def applycx(v, n, a, b):
    v = v.reshape([2] * n).copy(); ia, ib = n - 1 - a, n - 1 - b
    sl = [slice(None)] * n; sl[ia] = 1; sub = v[tuple(sl)]
    axis = ib if ib < ia else ib - 1
    v[tuple(sl)] = np.flip(sub, axis=axis); return v.reshape(-1)
def key(v):
    k = np.argmax(np.abs(v) > 1e-9); v = v * abs(v[k]) / v[k]
    return tuple(np.round(v, 6).view(float))
def count_states(n):
    start = np.zeros(2 ** n, complex); start[0] = 1
    seen = {key(start)}; frontier = [start]
    moves = [(lambda v, a=a: apply1(v, n, H, a)) for a in range(n)] + [(lambda v, a=a: apply1(v, n, S, a)) for a in range(n)] + \\
            [(lambda v, a=a, b=b: applycx(v, n, a, b)) for a in range(n) for b in range(n) if a != b]
    while frontier:
        nxt = []
        for v in frontier:
            for m in moves:
                w = m(v); k = key(w)
                if k not in seen: seen.add(k); nxt.append(w)
        frontier = nxt
    return len(seen)
def count_cliffords(n):
    I = np.eye(2 ** n, dtype=complex)
    def ukey(U):
        k = np.argmax(np.abs(U.reshape(-1)) > 1e-9); U = U * abs(U.reshape(-1)[k]) / U.reshape(-1)[k]
        return tuple(np.round(U, 6).reshape(-1).view(float))
    mats = []
    from qiskit.quantum_info import Operator
    for a in range(n):
        for g in ("h", "s"):
            qc = QuantumCircuit(n); getattr(qc, g)(a); mats.append(Operator(qc).data)
    for a in range(n):
        for b in range(n):
            if a != b: qc = QuantumCircuit(n); qc.cx(a, b); mats.append(Operator(qc).data)
    seen = {ukey(I)}; frontier = [I]
    while frontier:
        nxt = []
        for U in frontier:
            for G in mats:
                W = G @ U; k = ukey(W)
                if k not in seen: seen.add(k); nxt.append(W)
        frontier = nxt
    return len(seen)
form_s = lambda n: 2 ** n * int(np.prod([2 ** k + 1 for k in range(1, n + 1)]))
form_c = lambda n: 2 ** (n * n + 2 * n) * int(np.prod([4 ** j - 1 for j in range(1, n + 1)]))
for n in (1, 2, 3, 4):
    t0 = time.time(); c = count_states(n)
    print(f"n = {n}: {c} distinct state vectors up to phase ({time.time() - t0:.1f} s), formula {form_s(n)}, lab {lab['counts'][str(n)]}")
    assert c == form_s(n) == lab["counts"][str(n)]
for n in (1, 2):
    c = count_cliffords(n)
    print(f"n = {n}: {c} distinct unitaries up to phase, formula {form_c(n)}, lab {lab['cliffords'][str(n)]}")
    assert c == form_c(n) == lab["cliffords"][str(n)]
print(f"formula for 3-qubit Cliffords: {form_c(3):,}; stabilizer states on 10 qubits: {form_s(10):.3e}")
print("== Cost arithmetic")
for n, bits in ((50, 10201), (100, 40401)):
    ok(f"n = {n}: (2n + 1)^2 = {bits}, state vector {2 ** n * 16:.3e} bytes", (2 * n + 1) ** 2 == bits)
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `== The six single-qubit states
|0>: stabilizer +Z and the four results are +1 eigenvalues in Qiskit: OK
|1>: stabilizer -Z and the four results are +1 eigenvalues in Qiskit: OK
|+>: stabilizer +X and the four results are +1 eigenvalues in Qiskit: OK
|->: stabilizer -X and the four results are +1 eigenvalues in Qiskit: OK
|+i>: stabilizer +Y and the four results are +1 eigenvalues in Qiskit: OK
|-i>: stabilizer -Y and the four results are +1 eigenvalues in Qiskit: OK
== 300 random circuits: generators, measurement verdicts and entropies
1200 generators checked as +1 eigenvectors, 300 measurement verdicts (263 random) and 900 cuts against Qiskit entropies; largest difference 1.24e-14
all agree to 1e-9: OK
== Counting states and Cliffords with state vectors and unitaries, no tableau
n = 1: 6 distinct state vectors up to phase (0.0 s), formula 6, lab 6
n = 2: 60 distinct state vectors up to phase (0.0 s), formula 60, lab 60
n = 3: 1080 distinct state vectors up to phase (0.3 s), formula 1080, lab 1080
n = 4: 36720 distinct state vectors up to phase (16.7 s), formula 36720, lab 36720
n = 1: 24 distinct unitaries up to phase, formula 24, lab 24
n = 2: 11520 distinct unitaries up to phase, formula 11520, lab 11520
formula for 3-qubit Cliffords: 92,897,280; stabilizer states on 10 qubits: 8.788e+19
== Cost arithmetic
n = 50: (2n + 1)^2 = 10201, state vector 1.801e+16 bytes: OK
n = 100: (2n + 1)^2 = 40401, state vector 2.028e+31 bytes: OK
ALL CHECKS PASSED`;

export const guides: StabGuide[] = [
  {
    slug: "what-is-the-stabilizer-formalism",
    title: "What is the stabilizer formalism?",
    summary: "Instead of listing 2^n amplitudes, describe a state by n Pauli operators that leave it unchanged. For a large and important family of states this is exact, tiny, and fast to update.",
    minutes: 9,
    sections: [
      {
        h: "A different way to name a state",
        p: [
          "The usual description of an n-qubit state is a list of 2^n complex amplitudes. For 50 qubits that is more than a quadrillion numbers. The stabilizer formalism describes certain states in a completely different way: by listing operations that leave the state unchanged.",
          "Take two qubits in the Bell state (|00⟩ + |11⟩)/√2. Apply X to both qubits and you get the same state back. Apply Z to both and you get the same state back. We say that X⊗X and Z⊗Z stabilize it. Two short strings, XX and ZZ, are enough to pin down the whole state. Every other fact about it, including its entanglement, can be read from those strings.",
        ],
      },
      {
        h: "The precise definition",
        p: [
          "The Pauli operators on n qubits are the tensor products of I, X, Y and Z, with a sign. They square to the identity and any two either commute or anticommute. A set of n independent Pauli operators that all commute with each other, and whose product group does not contain minus the identity, has exactly one common +1 eigenvector. That vector is a stabilizer state, and the n operators are its generators.",
          "In the lab the generators are written as strings such as +XX and +ZZ for the Bell state, +XXX, +ZZI and +IZZ for the three-qubit GHZ state, and +XZIII, +ZXZII, +IZXZI, +IIZXZ and +IIIZX for a five-qubit linear cluster state. The lab’s Circuit tab builds each of these by adding gates, and the checking guide confirms with Qiskit state vectors that the states really are +1 eigenvectors of their generators, for 300 random circuits and 1,200 generators.",
        ],
        formula: ["Bell state:  +XX, +ZZ", "GHZ on 3 qubits:  +XXX, +ZZI, +IZZ", "|0⟩ on one qubit:  +Z        |+⟩:  +X        |+i⟩:  +Y"],
      },
      {
        h: "The six single-qubit states",
        p: [
          "On one qubit there are exactly six stabilizer states: the +1 and −1 eigenstates of X, Y and Z. They are the six points where the Bloch sphere meets its axes. The table lists each with its stabilizer, and shows what the four basic gates H, S, X and Z do to it. Every entry is again one of the six. A state outside the set, such as the point halfway between |+⟩ and |+i⟩ on the equator, is not a stabilizer state. That kind of state, reached by a T gate, is what the formalism cannot describe.",
        ],
        table: "statemap",
      },
      {
        h: "Why this is worth knowing",
        list: [
          "It is a compact language. Entangled states that look complicated in amplitudes, such as GHZ states, cluster states and the code states of every stabilizer error-correcting code, have short descriptions.",
          "It is fast to simulate. A tableau of about 4n² bits follows Clifford circuits exactly, so a laptop can follow thousands of qubits where a state vector would need more memory than exists.",
          "It underlies error correction. Stabilizer codes, including the surface code, are defined by commuting Pauli generators, and measuring those generators is how errors are found.",
          "It marks a boundary. Clifford circuits are easy for classical computers, so any quantum advantage must come from gates outside the set.",
        ],
        callout: "A stabilizer state is named by n commuting Pauli strings. Short, exact, and updated cheaply by Clifford gates.",
      },
    ],
    tryIt: [
      { label: "Lab, Circuit and tableau tab: press the GHZ preset and read the three generators", href: "/stabilizer-formalism-lab" },
      { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" },
      { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
    ],
    faq: [
      { q: "Is a stabilizer state a special kind of state?", a: "Yes. There are finitely many of them for each n, while the set of all states is a continuum. They include Bell, GHZ and cluster states and all the code states of stabilizer codes." },
      { q: "Why n generators?", a: "Each independent generator halves the dimension of the common eigenspace. Starting from 2^n dimensions, n of them leave exactly one." },
      { q: "What is the sign for?", a: "It distinguishes states such as |+⟩ (+X) and |−⟩ (−X), which share the same Pauli string but differ in eigenvalue." },
    ],
    related: ["clifford-gates-and-the-tableau", "measuring-in-the-stabilizer-picture", "stabilizer-codes-and-error-correction"],
  },
  {
    slug: "clifford-gates-and-the-tableau",
    title: "Clifford gates and the tableau",
    summary: "A Clifford gate sends Pauli operators to Pauli operators, so updating a state means rewriting n short strings. The tableau stores them with their partners, and this guide shows the rules and what they cost.",
    minutes: 10,
    sections: [
      {
        h: "Clifford gates",
        p: [
          "A gate U is a Clifford gate if conjugating any Pauli operator by it gives another Pauli operator. The Hadamard H, the phase gate S and the CNOT are Clifford gates, and together they generate all of them. X, Y and Z are Clifford gates too, being products of these.",
          "That property is exactly what the formalism needs. If a state is stabilized by P, then after applying U it is stabilized by U P U†, which is again a Pauli string. So a Clifford gate acts on a stabilizer state by rewriting its generators, one at a time.",
        ],
        formula: ["H:   X → Z,   Z → X,   Y → −Y", "S:   X → Y,   Y → −X,   Z → Z", "CNOT (control 0, target 1):   XI → XX,   IX → IX,   ZI → ZI,   IZ → ZZ"],
      },
      {
        h: "Seeing the rules act",
        p: [
          "The table of single-qubit states applies these rules. Start from |+⟩, which has stabilizer +X. After S it has stabilizer +Y, which is the state |+i⟩. After H it has +Z, which is |0⟩. Start from |+i⟩, stabilizer +Y: after S the stabilizer is −X, which is |−⟩, and after H it is −Y, which is |−i⟩. Each result in the table is read from the lab’s simulator, and each agrees with these rules.",
          "For two qubits, a Bell pair is built by H on qubit 0 and then a CNOT. Start with +ZI and +IZ. H turns the first into +XI. The CNOT turns XI into XX and IZ into ZZ. The result, +XX and +ZZ, is the Bell state, found without writing a single amplitude.",
        ],
        table: "statemap",
      },
      {
        h: "The tableau",
        p: [
          "The lab stores a state as a tableau, the method of Aaronson and Gottesman. It is a table with 2n rows. Each row is a Pauli string, kept as two bit-rows (which positions have X and which have Z) and a sign bit. The last n rows are the stabilizer generators. The first n rows are the destabilizers, one partner for each generator: a Pauli that anticommutes with its own generator and commutes with all the others. Starting from |0…0⟩ the generators are Z₀, …, Zₙ₋₁ and the destabilizers are X₀, …, Xₙ₋₁.",
          "The destabilizers are extra bookkeeping, but they pay for themselves. They make it cheap to decide whether a measurement is certain or random, as the next guide shows, and the whole 2n rows together record what the circuit does to every Pauli, so they describe the Clifford operation itself, not just one state. The lab counts Clifford operations by counting distinct tableaus: 24 for one qubit and 11,520 for two, which agree with the closed form.",
        ],
      },
      {
        h: "What an update costs",
        p: [
          "To apply a gate, each of the 2n rows is updated in a few bit operations that touch only the columns of the qubits involved. A Hadamard swaps the X and Z bits in one column and flips the sign where both were set. An S gate adds the X bit into the Z bit. A CNOT adds one X column into another and one Z column back, with a sign rule. The cost is a few operations per row, so of order n for any gate. The lab counts it as 6n bit operations, which is 600 at n = 100 and 6,000 at n = 1,000.",
          "The rules are simple enough to fit in a short program, and the Python script in the last guide implements all of them in under a hundred lines.",
        ],
        callout: "A Clifford gate rewrites Pauli strings. The tableau holds 2n of them as bits, and each gate touches only a few columns.",
      },
    ],
    tryIt: [
      { label: "Lab, Circuit and tableau tab: add H on qubit 0 then CNOT 0,1 and compare with the rules", href: "/stabilizer-formalism-lab" },
      { label: "Lab: tick Show destabilizers to see the partner rows", href: "/stabilizer-formalism-lab" },
      { label: "Circuit builder: Bell state example", href: "/circuit-builder/examples#bell-state" },
    ],
    faq: [
      { q: "Is T a Clifford gate?", a: "No. T maps X to a combination of X and Y, which is not a single Pauli. That is why T is the gate that lets quantum circuits do more than stabilizer ones." },
      { q: "Why are Y gates and signs needed?", a: "Y = iXZ, so the tableau tracks both X and Z bits and the sign. A position with both bits set is a Y." },
      { q: "Do global phases matter?", a: "No. The stabilizer description fixes the state up to a global phase, and the lab counts Cliffords modulo global phase." },
    ],
    related: ["what-is-the-stabilizer-formalism", "measuring-in-the-stabilizer-picture", "counting-stabilizer-states-and-cliffords"],
  },
  {
    slug: "measuring-in-the-stabilizer-picture",
    title: "Measuring in the stabilizer picture",
    summary: "A Pauli measurement of a stabilizer state is either certain or a fair coin, and the tableau tells which at once. This guide shows the rule, how the state changes, and the checks that confirm it.",
    minutes: 9,
    sections: [
      {
        h: "Two cases",
        p: [
          "Measure qubit a in the Z basis. Look at the stabilizer generators. If every generator commutes with Z on qubit a, then Z on qubit a, or its negative, is already in the stabilizer group, and the outcome is certain. If some generator anticommutes with it, the outcome is 0 or 1 with chance one half each.",
          "In the tableau this is a check of one column: does any stabilizer row have an X bit on qubit a? If none does, the outcome is certain. If at least one does, the outcome is random. No probabilities are computed, because for stabilizer states they can only be 0, 1/2 or 1.",
        ],
      },
      {
        h: "What the state becomes",
        p: [
          "When the outcome is random, the generator that anticommuted is replaced by plus or minus Z on qubit a, according to the result. Any other generators that also anticommuted are multiplied by the first so they commute again. The old generator becomes the destabilizer partner. The new state is again a stabilizer state, and the cost is of order n² bit operations in the worst case, since up to 2n rows may need to be combined, each of length n.",
          "When the outcome is certain, nothing changes in the state. To find the answer, the tableau multiplies together the generators whose destabilizer partners have an X bit on qubit a. The product is plus or minus Z on that qubit, and its sign is the outcome. This is why the destabilizers are kept.",
        ],
      },
      {
        h: "Example: collapsing a GHZ state",
        p: [
          "Take the four-qubit GHZ state with generators +XXXX, +ZZII, +IZZI and +IIZZ. Measure qubit 0 in the Z basis. One generator, +XXXX, has an X on qubit 0, so the outcome is a fair coin. After it the generators become ±ZIII, +ZZII, +IZZI and +IIZZ, which together force every qubit to the measured value. Measure qubit 1: no generator has an X on it, so the outcome is certain and equal to the first. The same holds for qubits 2 and 3.",
          "The Python script in the last guide does exactly this, and prints the four outcomes as 0 and then three certain zeros. The lab’s GHZ demo does it for hundreds of qubits: for a 200-qubit GHZ state, all 200 outcomes are equal and 199 of them were certain.",
        ],
      },
      {
        h: "How it was checked",
        list: [
          "In the checking guide, for 300 random Clifford states on 2 to 6 qubits, the tableau’s verdict, random or certain, was compared with the exact chance of outcome 0 from a Qiskit state vector. Every case agreed: a chance of exactly one half exactly when the tableau said random, and 0 or 1 when it said certain.",
          "After each measurement the new stabilizer generators were checked against the collapsed state vector. All were +1 eigenvectors.",
          "Measuring the same qubit a second time was always certain and always gave the same result.",
          "A measurement in the X basis is done as H, then Z measurement, then H. The lab offers both.",
        ],
        callout: "A Pauli measurement of a stabilizer state is a fair coin or a certainty, never anything in between. The tableau knows which by looking at one column.",
      },
    ],
    tryIt: [
      { label: "Lab, Circuit and tableau tab: GHZ preset, then Measure Z on 0, then Measure Z on 1", href: "/stabilizer-formalism-lab" },
      { label: "Lab, Cost tab: build a 200-qubit GHZ state and measure every qubit", href: "/stabilizer-formalism-lab" },
      { label: "Teleportation Lab: Bell states and the Bell measurement", href: "/quantum-teleportation-lab#bell-states-and-the-bell-measurement" },
    ],
    faq: [
      { q: "Can I measure in any basis?", a: "Any Pauli basis. Measuring X, Y or Z on a qubit, or a product of Paulis, works the same way. Measurements in other bases fall outside the formalism." },
      { q: "Where does the randomness come from?", a: "The lab draws a pseudo-random bit from a seeded generator, so results are repeatable. A real device would produce a true random outcome." },
      { q: "Why is the partial collapse still a stabilizer state?", a: "Because measuring a Pauli and keeping the generators that commute with it, plus the measured operator, always gives n commuting independent Paulis." },
    ],
    related: ["clifford-gates-and-the-tableau", "entanglement-from-the-generators", "the-cost-of-simulation-and-gottesman-knill"],
  },
  {
    slug: "entanglement-from-the-generators",
    title: "Entanglement from the generators",
    summary: "The entanglement entropy of a stabilizer state across any cut is a whole number, found as the rank of a small bit matrix. This guide gives the rule and measures GHZ, cluster, Bell-pair and random states.",
    minutes: 10,
    sections: [
      {
        h: "The rank rule",
        p: [
          "For a stabilizer state on n qubits, take the n generators and keep only the columns that belong to a chosen set A of qubits. That gives a table of bits with n rows and 2|A| columns, one X column and one Z column per qubit. The entanglement entropy between A and the rest is the rank of that table, over arithmetic modulo 2, minus |A|, in bits.",
          "For the Bell pair with generators XX and ZZ, take A as the first qubit. The restricted rows are X and Z, which are independent, so the rank is 2 and the entropy is 2 − 1 = 1 bit. For the product state |00⟩ with generators ZI and IZ, the restricted rows are Z and nothing, rank 1, entropy 0.",
          "The result is always a whole number, and never more than the smaller of |A| and n − |A|. The checking guide compares the rule with the von Neumann entropy of the reduced density matrix from Qiskit, on 900 random cuts of random states of 2 to 6 qubits. Every one agreed to 10⁻¹⁴. Fattal and colleagues, in the sources, write the same quantity as the number of qubits outside A minus the number of independent stabilizers acting only outside A, and show that a bipartite stabilizer state is equivalent under local unitaries to that many EPR pairs.",
        ],
        formula: ["S(A) = rank( generators restricted to A ) − |A|    (bits, rank over GF(2))"],
      },
      {
        h: "Measured on eight qubits",
        p: [
          "The table lists the entropy across each prefix cut for several states on eight qubits. A product state has none. A GHZ state has exactly one bit across every cut, which is why GHZ states are fragile but not deeply entangled. A linear cluster state also has one bit across every cut, since each neighbouring pair is linked once. Four Bell pairs give one bit across a cut that splits a pair and none across a cut between pairs, so the entropy alternates.",
          "Random Clifford states are different. They are produced by circuits of 48 layers, six per qubit, with a fixed seed, and the table gives the mean over 400 of them. Near the middle cut the mean is about 3.1 bits where the largest possible is 4, and the cuts near the ends are within a fraction of a bit of their limits. Random stabilizer states are close to maximally entangled across large cuts, but not quite.",
        ],
        table: "entropy",
      },
      {
        h: "How depth builds entanglement",
        p: [
          "In the lab’s Entanglement tab, set the state to a random Clifford circuit and move the depth slider. With zero layers there is no entanglement. With one layer per qubit the average entropy across the middle cut of eight qubits is only about 1.3 bits. By three layers per qubit it is about 2.9, by six it is 3.16, and at eight, the end of the slider, it is still 3.16, with seed 1 and 200 circuits per depth. In a separate run on twelve qubits, with 400 samples, the middle cut gives 5.18 bits with six layers per qubit and 5.12 with twelve, out of a possible 6. The pattern is the usual one: entanglement spreads at a rate set by the circuit, then saturates just below the maximum.",
        ],
      },
      {
        h: "Why bits are always whole numbers",
        p: [
          "Entropy of a general mixed state can be any real number. For a stabilizer state, the reduced state on A is a uniform mixture over the subgroup of stabilizers supported on A, so all its nonzero eigenvalues are equal, each 2^−s for some whole s. That makes every Rényi entropy equal and a whole number of bits. A quantity that normally needs a full density matrix is read from a matrix of bits.",
        ],
        callout: "Entropy across a cut of a stabilizer state is the rank of the restricted generators minus the size of the cut. GHZ and cluster states have one bit across every cut. Random Clifford states come close to the limit.",
      },
    ],
    tryIt: [
      { label: "Lab, Entanglement tab: compare GHZ, cluster and Bell pairs on 8 qubits", href: "/stabilizer-formalism-lab" },
      { label: "Lab: random Clifford at depth 0, 1, 3 and 6", href: "/stabilizer-formalism-lab" },
      { label: "Entanglement visualizer: measuring entanglement", href: "/entanglement-visualizer#measuring-entanglement" },
    ],
    faq: [
      { q: "Why is a GHZ state only one bit across every cut?", a: "Its generators beyond the all-X one are neighbouring ZZ pairs, which only link a qubit to its neighbour. Cutting anywhere severs one such link and one global X string." },
      { q: "Do all entanglement measures reduce to this?", a: "This is the entropy of the reduced state. Other measures, such as distillable entanglement or negativity, can differ for mixed states and are not computed here." },
      { q: "Does the rule work for mixed states?", a: "No. It is for pure stabilizer states. Mixed stabilizer states need a different treatment." },
    ],
    related: ["measuring-in-the-stabilizer-picture", "counting-stabilizer-states-and-cliffords", "stabilizer-codes-and-error-correction"],
  },
  {
    slug: "counting-stabilizer-states-and-cliffords",
    title: "Counting stabilizer states and Clifford operations",
    summary: "There are exactly 6 stabilizer states on one qubit, 60 on two and 1,080 on three. This guide gives the formulas, shows the exhaustive searches that confirm them, and explains why the count matters.",
    minutes: 8,
    sections: [
      {
        h: "The formulas",
        p: [
          "The number of stabilizer states on n qubits is 2^n multiplied by the product of (2^k + 1) for k from 1 to n. The number of Clifford operations on n qubits, ignoring a global phase, is 2^(n² + 2n) times the product of (4^j − 1) for j from 1 to n. The first is Proposition 2 of Aaronson and Gottesman, written with the factors in the other order, and the second is given by Koenig and Smolin for the group modulo a global phase. The lab also checks both against searches.",
        ],
        formula: ["stabilizer states:   2^n × ∏ₖ (2^k + 1)   →  6, 60, 1,080, 36,720, …", "Clifford operations:   2^(n²+2n) × ∏ⱼ (4^j − 1)   →  24, 11,520, 92,897,280, …"],
      },
      {
        h: "Checked by exhaustive search",
        p: [
          "The lab starts from |0…0⟩ and applies H, S and CNOT in every possible way, naming each state by the reduced echelon form of its generators so that two circuits reaching the same state are recognised. The search stops when no new state appears.",
          "For one qubit it finds 6 states. For two qubits it finds 60. For three qubits it finds 1,080. For four qubits, in this page’s own test run, it finds 36,720. All four match the formula. For Clifford operations, naming each by its full tableau, destabilizers included, the search finds 24 for one qubit and 11,520 for two, matching the formula. Three qubits would need about 93 million tableaus, so only the formula is given.",
        ],
        table: "count",
      },
      {
        h: "What the numbers say",
        list: [
          "The set of stabilizer states is tiny. On three qubits there are 1,080 out of a continuum, and on ten qubits the formula gives about 9 × 10^19, still a countable set sitting inside a continuum of states in a 1,024-dimensional Hilbert space.",
          "Clifford operations are more numerous than states because many operations give the same state from |0…0⟩, and because a state fixes only the stabilizer half of a tableau.",
          "Even so, the Clifford group is finite and can be sampled efficiently, and the tableau makes it cheap to compute the inverse of a random Clifford circuit. Those are among the reasons randomized benchmarking uses Clifford circuits.",
        ],
        p: [
          "The two-qubit number, 11,520, is the one used for the two-qubit Clifford gates in benchmarking. Córcoles and colleagues, in the sources, give it for the group modulo phase, and in their decomposition a two-qubit Clifford needs 1.5 CNOT gates on average.",
        ],
        callout: "6, 60, 1,080 and 36,720 stabilizer states for one to four qubits, found by search and equal to 2^n ∏(2^k + 1). Clifford operations: 24 and 11,520 for one and two qubits.",
      },
    ],
    tryIt: [
      { label: "Lab, How many states tab: compare the formula with the search for n up to 3", href: "/stabilizer-formalism-lab" },
      { label: "Dictionary: Randomized benchmarking", href: "/dictionary/randomized-benchmarking" },
      { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" },
    ],
    faq: [
      { q: "Why does the search use canonical form?", a: "Different generator lists can describe the same state. Reducing to echelon form gives one name per state, so the count is of states and not of lists." },
      { q: "Are there more stabilizer states than just products of single-qubit ones?", a: "Yes, by a wide margin. Three qubits have 1,080 stabilizer states, of which only 6 × 6 × 6 = 216 are products of single-qubit stabilizer states." },
      { q: "Is the Clifford group a continuous group?", a: "No. It is finite for every n, unlike the full unitary group." },
    ],
    related: ["clifford-gates-and-the-tableau", "entanglement-from-the-generators", "the-cost-of-simulation-and-gottesman-knill"],
  },
  {
    slug: "the-cost-of-simulation-and-gottesman-knill",
    title: "The cost of simulation and the Gottesman–Knill theorem",
    summary: "Clifford circuits on stabilizer states can be simulated classically in polynomial time. This guide gives the numbers, a 400-qubit demonstration, and what the theorem does and does not say about quantum advantage.",
    minutes: 10,
    sections: [
      {
        h: "The theorem",
        p: [
          "The Gottesman–Knill theorem says that a quantum circuit built from stabilizer-state preparation, Clifford gates and Pauli measurements can be simulated efficiently on a classical computer. The tableau of the previous guides is the proof in the form of a program: its memory grows as n² and each gate or measurement takes polynomial time.",
          "The table puts numbers on it. A tableau for 50 qubits has about 10,000 bits. A state vector for the same 50 qubits has 2^50 amplitudes, 18 petabytes at 16 bytes each. At 100 qubits the tableau is about 40,000 bits and the state vector is 2 × 10^31 bytes. A gate on the tableau takes about 6n bit operations. A gate on the state vector touches all 2^n amplitudes.",
        ],
        table: "cost",
      },
      {
        h: "A demonstration",
        p: [
          "The lab’s Cost tab builds a GHZ state on 50, 100, 200 or 400 qubits and measures every qubit. The 200-qubit run gives 200 equal outcomes, with the first one a fair coin and the remaining 199 certain, because the first measurement fixed them. In the checking run, a 400-qubit GHZ state was built and all 400 qubits measured in 0.09 seconds in a Node.js process on the machine that checked the page, so the timing on your device will differ. No state-vector simulator could hold even a 60-qubit version of the same state.",
        ],
      },
      {
        h: "What the theorem does not say",
        list: [
          "It does not say quantum computers have no advantage. It says Clifford circuits alone are not enough. Add a single non-Clifford gate such as T and the circuits become universal.",
          "It does not say that circuits with a few T gates are hard. Methods exist that extend stabilizer simulation, at a cost that grows exponentially with the number of non-Clifford gates, so circuits with a handful are still easy and circuits with hundreds are not. I do not give the best known constants here because I have not verified them.",
          "It does not cover most noise. Pauli noise keeps a stabilizer state a stabilizer state, up to randomised Pauli corrections, so the simulator can include it. Amplitude damping and other non-Pauli channels cannot be tracked directly.",
        ],
      },
      {
        h: "Why this shapes the whole field",
        p: [
          "Stabilizer simulation is how error-correcting codes are studied at scale. A simulation of a surface code with hundreds of qubits and many rounds of checks is a Clifford circuit with Pauli noise, and the tableau handles it. The fault-tolerant machines that people hope to build handle Clifford operations cheaply, on the code, and pay heavily for the non-Clifford gates, using magic states made in separate factories. In designs for large algorithms those factories often take a large share of the machine. The lab’s own boundary is the same as the field’s: everything it can do cheaply is Clifford, and what it cannot do cheaply is where the interesting quantum computing begins.",
        ],
        callout: "Clifford circuits on stabilizer states cost about n² bits and n operations per gate. A state vector costs 2^n. The advantage of quantum computing has to come from outside the Clifford set.",
      },
    ],
    tryIt: [
      { label: "Lab, Cost of simulation tab: 400-qubit GHZ, measure every qubit", href: "/stabilizer-formalism-lab" },
      { label: "Future: magic states and non-Clifford gates", href: "/future/magic-states-non-clifford-future" },
      { label: "Dictionary: Magic state distillation", href: "/dictionary/magic-state-distillation" },
    ],
    faq: [
      { q: "Is Gottesman–Knill a proof that quantum computers are not faster?", a: "No. It proves that a restricted family of circuits is easy to simulate. Universal quantum computation needs gates outside that family." },
      { q: "Can classical computers simulate circuits with a few T gates?", a: "Yes, at a cost that grows exponentially with the number of T gates, so a handful is easy. The exact growth rate depends on the method." },
      { q: "Why do error-correcting codes use this?", a: "Their circuits are Clifford with Pauli errors, so the tableau simulates them at large scale, which is how thresholds are studied." },
    ],
    related: ["measuring-in-the-stabilizer-picture", "stabilizer-codes-and-error-correction", "run-a-stabilizer-simulation-in-code"],
  },
  {
    slug: "stabilizer-codes-and-error-correction",
    title: "Stabilizer codes and error correction",
    summary: "A stabilizer code is a set of commuting Pauli checks. Measuring them reveals errors without disturbing the stored qubit. This guide connects the formalism to the repetition code, the Steane code and the surface code.",
    minutes: 9,
    sections: [
      {
        h: "A code from commuting checks",
        p: [
          "A stabilizer code on n qubits is defined by m independent commuting Pauli operators, its generators. The code space is the set of states stabilized by all of them. It has dimension 2^(n − m), so it stores k = n − m logical qubits. The three-qubit repetition code has generators ZZI and IZZ, so n = 3, m = 2 and k = 1.",
          "Nothing new is needed for the mathematics. A code state is a stabilizer state when k = 0, and in general it is a stabilizer state once the logical qubits are fixed, so every tool of the previous guides applies.",
        ],
      },
      {
        h: "Errors and syndromes",
        p: [
          "A Pauli error E either commutes or anticommutes with each generator. The list of anticommuting generators is the syndrome. For the repetition code, an X error on qubit 0 anticommutes with ZZI only, so the syndrome is (1, 0). An X error on qubit 1 anticommutes with both, so (1, 1). An X error on qubit 2 anticommutes with IZZ only, (0, 1). Each single bit flip has its own syndrome, so each can be undone. A Z error commutes with both generators and goes unseen, which is why this code protects only against bit flips.",
          "Measuring a generator is a Pauli measurement of a stabilizer state, exactly the operation that the tableau handles. When no error has happened the outcome is certain and +1, so the check does not disturb the encoded information.",
        ],
      },
      {
        h: "Larger codes",
        list: [
          "The Steane code uses seven qubits and six generators, three of X type and three of Z type, to correct any single-qubit error. It stores one logical qubit.",
          "The five-qubit code uses four generators, each a mix of X and Z, and is the smallest code that corrects any single-qubit error.",
          "The surface code uses d² data qubits and d² − 1 generators, each acting on four or two neighbouring qubits. This site’s Surface Code Lab simulates it, with the decoder and the threshold.",
        ],
        p: [
          "In every case the machinery is the same: commuting Pauli generators, a syndrome from commutation, and a decoder that guesses the error from the syndrome. What differs is how many qubits are used and how errors of a given weight are handled.",
        ],
      },
      {
        h: "Logical operators",
        p: [
          "Paulis that commute with all the generators but are not products of them act on the logical qubits. They are invisible to the checks. For the repetition code, XXX is one, and it flips the logical qubit. The code’s distance is the weight of the lightest such operator. The repetition code has a lighter one than XXX, a single Z, which is why it fails against phase flips. The idea is the same as the edge-to-edge chain in the surface code, and the same reason a good code needs many qubits.",
        ],
        callout: "A stabilizer code is a stabilizer state with some logical freedom. Syndromes come from commutation, and the tableau can simulate every step.",
      },
    ],
    tryIt: [
      { label: "Surface Code Lab: checks, syndromes and the decoder", href: "/surface-code-lab" },
      { label: "Error Correction Lab: stabilizer codes and syndromes", href: "/quantum-error-correction-lab#stabilizer-codes-and-syndromes" },
      { label: "Dictionary: Stabilizer code", href: "/dictionary/stabilizer-code" },
    ],
    faq: [
      { q: "Why can’t one code fix both X and Z errors with three qubits?", a: "The repetition code’s generators are all Z type, so Z errors commute with them and leave no syndrome. Codes that fix both need generators of both types." },
      { q: "Do codes always correct every error of weight up to (d − 1)/2?", a: "A code of distance d does. Whether a decoder finds the right correction is a separate question, as the Surface Code Lab shows." },
      { q: "Is every error-correcting code a stabilizer code?", a: "No. Others exist, such as bosonic codes. Stabilizer codes are the most widely used family." },
    ],
    related: ["what-is-the-stabilizer-formalism", "the-cost-of-simulation-and-gottesman-knill", "run-a-stabilizer-simulation-in-code"],
  },
  {
    slug: "run-a-stabilizer-simulation-in-code",
    title: "Run a stabilizer simulation in code",
    summary: "A short Python tableau simulator, under a hundred lines, builds a GHZ state, measures it, computes entanglement and counts the stabilizer states by search. The output matches the lab.",
    minutes: 9,
    sections: [
      {
        h: "The program",
        p: [
          "The program is a minimal version of the Aaronson–Gottesman tableau, with H, S and CNOT, measurement in the Z basis, the entropy rule, and a search that counts stabilizer states by reducing each to echelon form. It uses only the Python standard library.",
        ],
        code: [{ title: "stabilizer.py", code: DEMO, note: "Needs only the Python standard library. Run as python3 stabilizer.py." }, { title: "Output", code: DEMO_OUT }],
        callout: "This script was run before publishing, and again on 20 December 2026 with the same output: GHZ(4) stabilizers +XXXX +ZZII +IZZI +IIZZ; entropy of qubit 0 against the rest 1, and of qubits 0 and 1 against the rest 1; measuring all four gave [(0, True), (0, False), (0, False), (0, False)], that is a random 0 followed by three certain zeros; stabilizer states found by search {1: 6, 2: 60, 3: 1080}, equal to the formula {1: 6, 2: 60, 3: 1080}.",
      },
      {
        h: "Reading the output",
        list: [
          "The four generators are the same as the lab’s GHZ preset on four qubits.",
          "The entropy is one bit across every cut, as in the lab’s table for eight qubits.",
          "The measurement log shows the pattern from the measurement guide: the first outcome is random, flagged True, and the others are fixed by it, flagged False.",
          "The counts 6, 60 and 1,080 equal the lab’s counts and the closed form.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Add a CZ gate by H on the target, CNOT, H on the target, and build a five-qubit cluster state. Its generators should match the lab’s +XZIII, +ZXZII, +IZXZI, +IIZXZ and +IIIZX.",
          "Run count_states(4). It takes longer in plain Python, since every state is reduced to echelon form: about 16 seconds on the machine that checked this page, and it finds 36,720, as the lab’s TypeScript search does.",
          "Apply a Z measurement to a Bell pair and confirm that the second qubit is then certain.",
          "Add measure_x as H, measure_z, H and check on |+⟩ that the outcome is certain.",
        ],
        p: [
          "A common mistake is to forget the sign update in H and S, which uses the product of the X and Z bits. Without it the states look right but their eigenvalues are wrong, and a minus sign turns |+⟩ into |−⟩. Checking against a small state-vector simulation, as the checking guide does with Qiskit, finds this quickly.",
        ],
        callout: "A short Python program is enough to follow stabilizer circuits exactly. The lab’s engine is the same algorithm in TypeScript, tested against a state-vector simulation.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Circuit and tableau tab, GHZ preset on 4 qubits", href: "/stabilizer-formalism-lab" },
      { label: "Guide: Counting stabilizer states and Clifford operations", href: "/stabilizer-formalism-lab#counting-stabilizer-states-and-cliffords" },
    ],
    faq: [
      { q: "Why does the Python output have tuples?", a: "measure_z returns the outcome and a flag that says whether it was random. True means a fair coin, False means certain." },
      { q: "Does this scale?", a: "The tableau is built from Python lists and every row operation is a Python loop, so it slows down quickly as n grows. Production simulators use packed bits and are much faster." },
      { q: "Is this a quantum program?", a: "No. It is an exact classical simulation of stabilizer circuits, which is possible because of the Gottesman–Knill theorem." },
    ],
    related: ["measuring-in-the-stabilizer-picture", "counting-stabilizer-states-and-cliffords", "stabilizer-codes-and-error-correction"],
  },
  {
    slug: "check-the-stabilizer-lab",
    title: "Checking every number against Qiskit and NumPy",
    summary: "Two scripts, one that runs the lab’s own tableau engine and one that checks it against Qiskit state vectors, Qiskit’s own stabilizer simulator and a count of states and gates that uses no tableau at all.",
    minutes: 10,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from the lab’s tableau engine, a few hundred lines of TypeScript that run in your browser. A tableau is easy to get subtly wrong. A missing sign update in the Hadamard rule turns |+⟩ into |−⟩ without any visible failure, a wrong pivot in the measurement makes a random outcome look certain, and a wrong rank in the entropy rule gives whole numbers that are simply the wrong whole numbers. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab’s own engine with the TypeScript compiler and runs it outside the browser. It prints the table of single-qubit states, the stabilizers of the Bell, GHZ and cluster presets, the measurement of a four-qubit GHZ state, the searches that count stabilizer states and Clifford operations, the entanglement table, the effect of circuit depth, the cost arithmetic and the GHZ demonstration on 200 and 400 qubits. It also runs 300 random circuits on two to six qubits, records their generators, a measurement and three entropy cuts each, and writes everything to lab.json.",
          "The second script, check_python.py, reads that file and checks each result without using the lab’s code. It rebuilds every circuit in Qiskit, computes the state vector, and confirms that each generator has expectation value +1. It confirms the same with Qiskit’s own stabilizer simulator. It compares each measurement verdict with the exact probability from the state vector, checks the generators after the collapse, and compares each entropy with the von Neumann entropy of the reduced density matrix. Finally it counts stabilizer states and Clifford operations again by a search over state vectors and unitary matrices, with no tableau anywhere.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: [
          "The script compiles the engine file and imports it as ordinary JavaScript. It calls the same functions that the tabs and tables call, with the same seeds. It runs in a few seconds, most of it on the search that finds the 36,720 four-qubit states.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The Python script imports nothing from the lab. It reads the lab’s results from lab.json only to compare them, and stops at the first disagreement. It needs Qiskit and NumPy, and takes about twenty seconds, most of it on the four-qubit state count.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed",
        list: [
          "The single-qubit table. All six states and all 24 entries after H, S, X and Z are +1 eigenvectors of the generator the lab prints.",
          "Random circuits. All 1,200 generators of the 300 random states have expectation value +1 in a Qiskit state vector, to 10⁻¹⁴, and +1 in Qiskit’s StabilizerState. They are independent and commute.",
          "Measurement. In all 300 cases the lab’s verdict, random or certain, matches the exact probability: one half when the lab said random, and the recorded outcome with certainty otherwise. The generators after each collapse are again +1 eigenvectors of the collapsed state.",
          "Entanglement. All 900 entropy cuts equal the von Neumann entropy of the reduced density matrix from Qiskit to 10⁻¹⁴.",
          "Counting. A search over state vectors up to a global phase, built from H, S and CNOT matrices, finds 6, 60, 1,080 and 36,720 states for one to four qubits. A search over unitary matrices finds 24 and 11,520 Clifford operations for one and two qubits. Both equal the lab’s tableau searches and the closed forms.",
        ],
      },
      {
        h: "What changed as a result",
        list: [
          "No result of the engine was wrong. Its states, measurements, entropies and counts are all reproduced.",
          "Three statements about tests that had no recorded script now give the numbers of the checking script: 300 circuits and 1,200 generators, 300 measurement verdicts, and 900 entropy cuts.",
          "The depth sweep in the entanglement guide now gives the recorded values. With six layers per qubit the mean middle-cut entropy on eight qubits is 3.16 bits, and the lab’s slider stops at eight layers, where it is still 3.16. On twelve qubits the middle cut gives 5.18 bits with six layers and 5.12 with twelve.",
          "The timing of the 400-qubit GHZ run is given from the recorded run, 0.09 seconds, with the same warning that it depends on the machine.",
          "The two counting formulas are now cited from the papers that give them, instead of being given without a source.",
        ],
        callout: "Qiskit state vectors, Qiskit’s own stabilizer simulator and a tableau-free count all agree with the lab’s engine.",
      },
    ],
    tryIt: [
      { label: "Lab: Circuit and tableau tab, measure the GHZ preset", href: "/stabilizer-formalism-lab" },
      { label: "Guide: Counting stabilizer states and Clifford operations", href: "/stabilizer-formalism-lab#counting-stabilizer-states-and-cliffords" },
    ],
    faq: [
      { q: "Why count states with state vectors?", a: "Because that count does not use the tableau, its canonical form or its echelon reduction. If the lab’s naming of states were wrong, the two counts would differ." },
      { q: "Why were most measurements random?", a: "Because the measured qubit of a random Clifford state is usually entangled with the others. Thirty-seven of the 300 were certain, enough to test that branch too." },
      { q: "Does Qiskit use the same algorithm?", a: "Qiskit’s StabilizerState is also a tableau simulator, which is why the state-vector check is included as well. The state vector shares no code or method with the lab." },
    ],
    related: ["clifford-gates-and-the-tableau", "measuring-in-the-stabilizer-picture", "what-the-sources-say-about-the-stabilizer-formalism"],
  },
  {
    slug: "what-the-sources-say-about-the-stabilizer-formalism",
    title: "What the sources say about the stabilizer formalism",
    summary: "The eight papers behind this page, which were opened and read: what each one reports, which formula on the page it supports, and how the lab relates to it.",
    minutes: 8,
    sections: [
      {
        h: "How the sources were used",
        p: [
          "An earlier version of this page cited four of its papers without opening them and gave two counting formulas without a source. For this version each source was opened, and the list at the foot of the page says how much of each was read. A formula is attributed to a paper only where it appears there. The textbook that the earlier list named was not opened and has been dropped.",
        ],
      },
      {
        h: "The formalism and the theorem",
        p: [
          "Gottesman’s 1997 thesis presents the stabilizer codes as a group-theoretic class of quantum codes that is especially productive for building codes and understanding their structure, and it covers known codes, bounds, channel capacity and fault-tolerant computation. This site has a research page on it.",
          "Gottesman’s 1998 paper describes states by their stabilizer, a group of tensor products of Pauli matrices, and follows operators instead of states. It states as Knill’s theorem that a quantum computer performing only Clifford group gates, measurements of Pauli operators and Clifford operations conditioned on earlier results can be perfectly simulated in polynomial time on a probabilistic classical computer. The simulation follows at most 2n Pauli operators, each described by 2n + 1 bits. This is the result now called the Gottesman–Knill theorem.",
        ],
      },
      {
        h: "The tableau and the count of states",
        p: [
          "Aaronson and Gottesman removed the need for Gaussian elimination by storing destabilizers next to the stabilizers, which costs a factor of two in bits. Measurements, deterministic or random, then take of order n² steps instead of n³, and their program, CHP, handles thousands of qubits easily. The tableau has 2n rows of 2n + 1 bits, about 4n², and the lab uses the same layout with one scratch row. Their Proposition 2 gives the number of pure n-qubit stabilizer states as 2ⁿ times the product of (2^(n−k) + 1) for k from 0 to n − 1, the same product as the one on this page written in the other order.",
          "Koenig and Smolin give the order of the n-qubit Clifford group, taken as the normaliser of the Pauli group modulo a global phase, as 2^(n² + 2n) times the product of (4^j − 1) for j from 1 to n. That is the formula behind the 24, 11,520 and 92,897,280 on this page. Córcoles and colleagues, in work on two-qubit benchmarking, also give 11,520 for two qubits and note that a two-qubit Clifford needs 1.5 CNOT gates on average in their decomposition.",
        ],
      },
      {
        h: "Entanglement and graph states",
        p: [
          "Fattal, Cubitt, Yamamoto, Bravyi and Chuang define an entanglement measure for stabilizer states that is computed efficiently from the generators. For two parties they write it as the number of qubits on one side minus the number of independent stabilizers supported on that side alone, which equals the rank rule on this page, and they show that any bipartite stabilizer state can be turned by local unitaries into that many independent EPR pairs.",
          "Hein, Eisert and Briegel study graph states, multi-particle entangled states that correspond to mathematical graphs, with qubits at the vertices and Ising interactions on the edges. They bound the Schmidt measure of genuine multi-particle entanglement in graph-theoretic terms, find that the bounds coincide for classes including trees and cluster states, and give criteria from the stabilizer formalism for when two graphs give states equivalent under local unitaries.",
        ],
      },
      {
        h: "Beyond Clifford circuits",
        p: [
          "Bravyi and Kitaev consider computation limited to Clifford unitaries and preparation of |0⟩, together with noisy copies of a one-qubit ancilla. Their protocols purify the ancilla only along certain magic directions, and if the polarisation along such a direction exceeds about 65 percent, the purification converges to a pure magic state. Clifford operations with magic states are universal, and the paper discusses the link to the Gottesman–Knill theorem. This site has a research page on it.",
        ],
        list: [
          "The lab reproduces the tableau, the rank rule and the counts, and checks them as the previous part describes.",
          "The lab does not simulate magic states, codes beyond the examples, or graph-state entanglement measures other than the bipartite entropy.",
        ],
        callout: "Eight sources, all opened: Gottesman twice for the formalism and the theorem, Aaronson and Gottesman for the tableau and the count of states, Koenig and Smolin for the count of Cliffords, Córcoles for two qubits, Fattal and Hein for entanglement, and Bravyi and Kitaev for magic states.",
      },
    ],
    tryIt: [
      { label: "Lab: Cost tab, run the GHZ demonstration on 400 qubits", href: "/stabilizer-formalism-lab" },
      { label: "Research: Bravyi and Kitaev on magic states", href: "/research/bravyi-kitaev-magic-states-2005" },
    ],
    faq: [
      { q: "Why is it called the Gottesman–Knill theorem?", a: "Gottesman’s 1998 paper states it as Knill’s theorem and builds the formalism around it. The two names together are the usual way to refer to it now." },
      { q: "Are the two state-count formulas the same?", a: "Yes. Aaronson and Gottesman multiply (2^(n−k) + 1) for k from 0 to n − 1, which runs over the same factors as (2^k + 1) for k from 1 to n." },
      { q: "Does the lab’s Clifford count include the Paulis?", a: "Yes. Like Koenig and Smolin, it counts operations modulo a global phase only, so the 24 one-qubit Cliffords include the four Paulis." },
    ],
    related: ["check-the-stabilizer-lab", "counting-stabilizer-states-and-cliffords", "the-cost-of-simulation-and-gottesman-knill"],
  },
];
