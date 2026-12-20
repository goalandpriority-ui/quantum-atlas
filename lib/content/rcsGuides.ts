import type { Reference } from "@/lib/content/gatesGuide";

export const RCS_REVIEWED = "19 December 2026";

export type RSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "depth" | "noise" | "shortcut" | "memory";
};

export type RcsGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: RSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "F. Arute et al., “Quantum supremacy using a programmable superconducting processor,” Nature (2019), doi:10.1038/s41586-019-1666-5; supplementary information arXiv:1910.11333", url: "https://arxiv.org/abs/1910.11333", note: "Read the main paper and parts of the supplement. 53 qubits; one instance sampled a million times in about 200 seconds against an estimated 10,000 years on a supercomputer; F_XEB = 2ⁿ⟨P(xᵢ)⟩ − 1; gates √X, √Y, √W and an iSWAP-like two-qubit gate; errors 0.16%, 0.62% and 3.8% readout; fidelity predicted by the product of error-free probabilities; F_XEB = (2.24 ± 0.21) × 10⁻³ for 53-qubit, 20-cycle elided circuits from 30 million samples. This site also has a research page on it." },
  { label: "S. Boixo et al., “Characterizing quantum supremacy in near-term devices,” Nature Physics (2018), doi:10.1038/s41567-018-0124-x, arXiv:1608.00263", url: "https://arxiv.org/abs/1608.00263", note: "Read the abstract and opening sections. Introduces cross entropy as a benchmark that approximates circuit fidelity, about fifty qubits for supremacy, simulations up to 42 qubits, and output probabilities approaching the exponential Porter-Thomas form N e^(−Np)." },
  { label: "A. Bouland, B. Fefferman, C. Nirkhe and U. Vazirani, “Quantum supremacy and the complexity of random circuit sampling,” arXiv:1803.04402, published in Nature Physics, doi:10.1038/s41567-018-0318-2", url: "https://arxiv.org/abs/1803.04402", note: "Read the abstract. Average-case #P-hardness of computing output probabilities, combined with anti-concentration." },
  { label: "E. Pednault, J. A. Gunnels, G. Nannicini, L. Horesh and R. Wisnieff, “Leveraging secondary storage to simulate deep 54-qubit Sycamore circuits,” arXiv:1910.09534", url: "https://arxiv.org/abs/1910.09534", note: "Read the abstract. Secondary storage on the Summit supercomputer to simulate 53- and 54-qubit Sycamore circuits to arbitrary depth in a matter of days." },
  { label: "D. Aharonov, X. Gao, Z. Landau, Y. Liu and U. Vazirani, “A polynomial-time classical algorithm for noisy random circuit sampling,” STOC 2023, arXiv:2211.03999", url: "https://arxiv.org/abs/2211.03999", note: "Read the abstract. Polynomial-time classical sampling of noisy random circuits at constant noise per gate in the anti-concentration regime; not practical as formulated and not addressing finite-size experiments. This site also has a research page on it." },
  { label: "J. Tindall, M. Fishman, M. Stoudenmire and D. Sels, “Efficient tensor network simulation of IBM’s Eagle kicked Ising experiment,” PRX Quantum 5, 010308 (2024), arXiv:2306.14887", url: "https://arxiv.org/abs/2306.14887", note: "Read the abstract. A belief-propagation tensor network simulates a 127-qubit kicked Ising experiment more accurately than the hardware. A different experiment, relevant to how such claims are tested." },
  { label: "A. Morvan et al., “Phase transition in random circuit sampling,” Nature (2024), doi:10.1038/s41586-024-07998-6, arXiv:2304.11119", url: "https://arxiv.org/abs/2304.11119", note: "Read the abstract. Random circuit sampling on 67 qubits with 32 cycles, two phase transitions, and a classical cost stated to be beyond existing supercomputers." },
];

const DEMO = `import numpy as np

I2 = np.eye(2)
X = np.array([[0, 1], [1, 0]], complex)
Y = np.array([[0, -1j], [1j, 0]])
W = (X + Y) / np.sqrt(2)
root = lambda P: ((1 + 1j) * I2 + (1 - 1j) * P) / 2
GATES = [root(X), root(Y), root(W)]

def kron_all(ms):
    out = np.array([[1.0 + 0j]])
    for m in ms:
        out = np.kron(out, m)
    return out

def random_circuit(n, depth, rng):
    layers, prev = [], [-1] * n
    for l in range(depth):
        g = []
        for q in range(n):
            x = int(rng.integers(3))
            if x == prev[q]:
                x = (x + 1 + int(rng.integers(2))) % 3
            prev[q] = x
            g.append(x)
        layers.append((g, list(range(l % 2, n - 1, 2))))
    return layers

def probabilities(n, layers):
    psi = np.zeros(2 ** n, complex)
    psi[0] = 1
    for g, czs in layers:
        psi = kron_all([GATES[x] for x in g]) @ psi
        for a in czs:
            sign = np.array([-1 if (z >> (n - 1 - a)) & 1 and (z >> (n - 2 - a)) & 1 else 1
                             for z in range(2 ** n)])
            psi = sign * psi
    return np.abs(psi) ** 2

rng = np.random.default_rng(1)
n, N = 8, 2 ** 8
for depth in (1, 4, 12, 20):
    vals = []
    for _ in range(12):
        p = probabilities(n, random_circuit(n, depth, rng))
        vals.append(N * np.sum(p ** 2))
    print(depth, round(float(np.mean(vals)), 3))
print("Porter-Thomas value", round(2 * N / (N + 1), 3))`;

const DEMO_OUT = `1 1.0
4 3.304
12 2.054
20 1.973
Porter-Thomas value 1.992`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const m of ["rcs", "sim"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${m}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "\\.\\/(\\w+)"/g, 'from "./$1.mjs"');
  fs.writeFileSync(\`_chk/\${m}.mjs\`, src);
}
const Q = await import(process.cwd() + "/_chk/rcs.mjs");
const S = await import(process.cwd() + "/_chk/sim.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
const f = (x, d = 3) => x.toFixed(d);
const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const sd = (a) => { const m = avg(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)); };
console.log("gate counts n=8 d=12:", JSON.stringify(Q.gateCounts(Q.randomCircuit(8, 12, 1))));
console.log("== Depth table (8 qubits, 12 circuits, seeds 200-211)");
lab.depth = [1, 2, 4, 8, 12, 20].map((d) => { const cs = Array.from({ length: 12 }, (_, s) => { const p = Q.probs(Q.run(Q.randomCircuit(8, d, 200 + s))), pt = Q.porterThomas(p, 10, 5); return [256 * pt.collision, pt.maxEntropy - pt.entropy, Q.xebExact(p, p)]; }); return [d, avg(cs.map((x) => x[0])), avg(cs.map((x) => x[1])), avg(cs.map((x) => x[2])), sd(cs.map((x) => x[0]))]; });
for (const r of lab.depth) console.log("d", r[0], "N sum p^2", f(r[1]), "deficit", f(r[2]), "XEB", f(r[3]), "sd", f(r[4]));
console.log("Porter-Thomas: 2N/(N+1) =", f(512 / 257), "1 - gamma =", f(1 - 0.5772156649));
console.log("== Histogram n=10 d=20 seed 1 (24 bins to 6)");
{ const p = Q.probs(Q.run(Q.randomCircuit(10, 20, 1))), pt = Q.porterThomas(p, 24, 6); lab.hist = pt.density; console.log("first bar", f(pt.density[0]), "bin at x=2", f(pt.density[8]), "e^-x at bin centres", f(Math.exp(-0.125)), f(Math.exp(-2.125))); }
console.log("== Noise table (8 qubits, 12 layers, circuits 300-302, 150 runs)");
lab.noise = [0.002, 0.006, 0.012, 0.03, 0.06].map((e2) => { const r = [0, 1, 2].map((s) => { const c = Q.randomCircuit(8, 12, 300 + s), p = Q.probs(Q.run(c)), self = Q.xebExact(p, p); return [Q.predictedFidelity(c, e2 / 5, e2), Q.predictedFidelity(c, e2 / 5, e2) * self, Q.xebExact(p, Q.noisyDistribution(c, e2 / 5, e2, 150, 21 + s))]; }); return [e2, avg(r.map((x) => x[0])), avg(r.map((x) => x[1])), avg(r.map((x) => x[2]))]; });
for (const r of lab.noise) console.log("eps", r[0], "product", f(r[1]), "x noise-free", f(r[2]), "measured", f(r[3]));
console.log("0.692^2 =", f(0.692 ** 2), "| illustration exp(400 ln(1-.006) + 1000 ln(1-.0012)) =", f(Math.exp(400 * Math.log(1 - 0.006) + 1000 * Math.log(1 - 0.0012)), 4));
console.log("== Shortcut table (circuits 400-409)");
const cs = Array.from({ length: 10 }, (_, s) => { const c = Q.randomCircuit(8, 12, 400 + s); return { c, p: Q.probs(Q.run(c)) }; });
lab.shortcut = [0, 0.05, 0.1, 0.25, 0.5, 1].map((fr) => [fr, avg(cs.map(({ c, p }, i) => (fr === 0 ? Q.xebExact(p, p) : avg([0, 1, 2].map((k) => Q.xebExact(p, Q.droppedDistribution(c, fr, 50 + 3 * i + k)))))))]);
lab.cut = avg(cs.map(({ c, p }) => Q.xebExact(p, Q.cutDistribution(c, 4))));
for (const r of lab.shortcut) console.log("delete", r[0], "XEB", f(r[1])); console.log("cut", f(lab.cut));
console.log("== Sampling spread (circuit 400, mulberry32(9), 20 repeats)");
{ const p = cs[0].p, rnd = S.mulberry32(9); lab.samp = { exact: Q.xebExact(p, p), rows: [100, 1000, 10000].map((M) => { const xs = Array.from({ length: 20 }, () => Q.xebSampled(p, p, M, rnd)); return [M, avg(xs), sd(xs)]; }) };
  const u = new Array(256).fill(1 / 256), r2 = S.mulberry32(19); lab.unif = [100, 1000, 10000].map((M) => { const xs = Array.from({ length: 20 }, () => Q.xebSampled(p, u, M, r2)); return [M, avg(xs), sd(xs)]; });
  console.log("exact", f(lab.samp.exact)); for (const r of lab.samp.rows) console.log("ideal M", r[0], "mean", f(r[1]), "sd", f(r[2])); for (const r of lab.unif) console.log("uniform M", r[0], "mean", f(r[1]), "sd", f(r[2])); console.log("uniform exact XEB", Q.xebExact(p, u)); }
console.log("== Memory");
for (const n of [30, 50, 53]) console.log(n, "qubits", (Q.memoryBytes(n) / 1e9).toPrecision(4), "GB");
console.log("== Fixed circuits for the Qiskit check");
lab.fixed = [[6, 8, 7], [8, 12, 300], [5, 6, 3]].map(([n, d, s]) => { const c = Q.randomCircuit(n, d, s); return { n, d, s, layers: c.layers, p: Q.probs(Q.run(c)) }; });

for (const base of [1, 200]) { const cs10 = Array.from({ length: 30 }, (_, s) => { const p = Q.probs(Q.run(Q.randomCircuit(10, 20, base + s))), pt = Q.porterThomas(p, 10, 5); return [1024 * pt.collision, pt.maxEntropy - pt.entropy]; }); console.log("n=10 d=20, 30 circuits from seed", base, "N sum p^2", f(avg(cs10.map((x) => x[0]))), "deficit", f(avg(cs10.map((x) => x[1])), 4), "| 2N/(N+1) =", f(2048 / 1025)); }
lab.noisePer = [0.006, 0.03].map((e2) => [e2, [0, 1, 2].map((s) => { const c = Q.randomCircuit(8, 12, 300 + s), p = Q.probs(Q.run(c)); const rnd = S.mulberry32(21 + s), per = Array.from({ length: 150 }, () => Q.xebExact(p, Q.probs(Q.run(c, { e1: e2 / 5, e2, rnd })))); return { s: 300 + s, layers: c.layers, p, self: Q.xebExact(p, p), meas: Q.xebExact(p, Q.noisyDistribution(c, e2 / 5, e2, 150, 21 + s)), perMean: avg(per), perSd: sd(per) }; })]);
for (const [e2, rows] of lab.noisePer) console.log("eps", e2, "per circuit: noise-free", rows.map((r) => f(r.self)).join(" "), "measured (150 runs)", rows.map((r) => f(r.meas)).join(" "), "spread of single runs", rows.map((r) => f(r.perSd)).join(" "));
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `gate counts n=8 d=12: {"one":96,"two":42}
== Depth table (8 qubits, 12 circuits, seeds 200-211)
d 1 N sum p^2 1.000 deficit -0.000 XEB 0.000 sd 0.000
d 2 N sum p^2 4.238 deficit 1.023 XEB 3.238 sd 1.345
d 4 N sum p^2 3.868 deficit 0.893 XEB 2.868 sd 1.268
d 8 N sum p^2 2.489 deficit 0.542 XEB 1.489 sd 0.380
d 12 N sum p^2 2.111 deficit 0.452 XEB 1.111 sd 0.214
d 20 N sum p^2 2.016 deficit 0.426 XEB 1.016 sd 0.093
Porter-Thomas: 2N/(N+1) = 1.992 1 - gamma = 0.423
== Histogram n=10 d=20 seed 1 (24 bins to 6)
first bar 0.969 bin at x=2 0.113 e^-x at bin centres 0.882 0.119
== Noise table (8 qubits, 12 layers, circuits 300-302, 150 runs)
eps 0.002 product 0.885 x noise-free 1.006 measured 1.023
eps 0.006 product 0.692 x noise-free 0.787 measured 0.853
eps 0.012 product 0.478 x noise-free 0.544 measured 0.631
eps 0.03 product 0.156 x noise-free 0.178 measured 0.263
eps 0.06 product 0.023 x noise-free 0.027 measured 0.060
0.692^2 = 0.479 | illustration exp(400 ln(1-.006) + 1000 ln(1-.0012)) = 0.0271
== Shortcut table (circuits 400-409)
delete 0 XEB 1.102
delete 0.05 XEB 0.417
delete 0.1 XEB 0.075
delete 0.25 XEB -0.013
delete 0.5 XEB 0.008
delete 1 XEB -0.056
cut 0.031
== Sampling spread (circuit 400, mulberry32(9), 20 repeats)
exact 1.086
ideal M 100 mean 1.093 sd 0.116
ideal M 1000 mean 1.112 sd 0.048
ideal M 10000 mean 1.084 sd 0.010
uniform M 100 mean 0.020 sd 0.135
uniform M 1000 mean -0.010 sd 0.030
uniform M 10000 mean 0.004 sd 0.009
uniform exact XEB 1.9984014443252818e-15
== Memory
30 qubits 17.18 GB
50 qubits 1.801e+7 GB
53 qubits 1.441e+8 GB
== Fixed circuits for the Qiskit check
n=10 d=20, 30 circuits from seed 1 N sum p^2 2.021 deficit 0.4287 | 2N/(N+1) = 1.998
n=10 d=20, 30 circuits from seed 200 N sum p^2 2.027 deficit 0.4314 | 2N/(N+1) = 1.998
eps 0.006 per circuit: noise-free 0.910 1.442 1.059 measured (150 runs) 0.690 1.117 0.753 spread of single runs 0.390 0.553 0.460
eps 0.03 per circuit: noise-free 0.910 1.442 1.059 measured (150 runs) 0.213 0.368 0.207 spread of single runs 0.365 0.552 0.371`;

const CHECK_PY = `# Independent check of the random circuit sampling lab with Qiskit, NumPy and SciPy.
import json, math, sys
import numpy as np
from scipy.linalg import sqrtm
from qiskit import QuantumCircuit
from qiskit.circuit.library import UnitaryGate
from qiskit.quantum_info import Statevector, DensityMatrix, Kraus, Pauli
lab = json.load(open(sys.argv[1]))
worst = 0.0
def cmp(name, a, b, tol):
    global worst
    d = abs(a - b); worst = max(worst, d) if tol <= 1e-9 else worst
    print(f"{name}: {a:.10g} vs {b:.10g} diff {d:.2e} {'OK' if d <= tol else 'FAIL'}"); assert d <= tol, name

X = np.array([[0, 1], [1, 0]], complex); Y = np.array([[0, -1j], [1j, 0]]); W = (X + Y) / math.sqrt(2)
G = [sqrtm(X), sqrtm(Y), sqrtm(W)]   # principal square roots from SciPy, independent of the lab's hand-written entries
for g in G: assert np.allclose(g @ g.conj().T, np.eye(2)) and np.allclose(np.linalg.eigvals(g) ** 2, np.linalg.eigvals(g @ g))
print("√X, √Y, √W from scipy.linalg.sqrtm are unitary; |<1|g|0>|^2 =", [round(abs(g[1, 0]) ** 2, 12) for g in G])

def circuit(n, layers):
    """Lab qubit q is the leftmost bit of a label, which is Qiskit qubit n-1-q (Qiskit counts from the right)."""
    qc = QuantumCircuit(n)
    for L in layers:
        for q, g in enumerate(L["g"]): qc.append(UnitaryGate(G[g]), [n - 1 - q])
        for a in L["cz"]: qc.cz(n - 1 - a, n - 2 - a)
    return qc

print("== Fixed circuits: all output probabilities from Qiskit's Statevector")
for fc in lab["fixed"]:
    p = Statevector(circuit(fc["n"], fc["layers"])).probabilities()
    cmp(f"n={fc['n']} depth {fc['d']} seed {fc['s']}, max abs diff over {len(p)} outcomes", max(abs(p - np.array(fc["p"]))), 0, 1e-13)

print("== Noise: exact density-matrix XEB in Qiskit against the lab's 150-run averages")
def pauli_channel_1(e):
    ks = [math.sqrt(1 - e) * np.eye(2)] + [math.sqrt(e / 3) * P for P in (X, Y, np.diag([1, -1]))]
    return Kraus(ks)
def pauli_channel_2(e):
    P1 = [np.eye(2), X, Y, np.diag([1, -1])]
    ks = [math.sqrt(1 - e) * np.eye(4)] + [math.sqrt(e / 15) * np.kron(P1[i], P1[j]) for i in range(4) for j in range(4) if i or j]
    return Kraus(ks)
def noisy_exact(layers, eps, n=8):
    ch1 = pauli_channel_1(eps / 5); ch2 = pauli_channel_2(eps)
    cz = QuantumCircuit(2); cz.cz(0, 1)
    rho = DensityMatrix.from_label("0" * n)
    for L in layers:
        for q, g in enumerate(L["g"]):
            rho = rho.evolve(UnitaryGate(G[g]), [n - 1 - q]); rho = rho.evolve(ch1, [n - 1 - q])
        for a in L["cz"]:
            rho = rho.evolve(cz, [n - 1 - a, n - 2 - a]); rho = rho.evolve(ch2, [n - 1 - a, n - 2 - a])
    return np.real(np.diag(rho.data))
for (eps, rows), avg_row in zip(lab["noisePer"], [lab["noise"][1], lab["noise"][3]]):
    ex = []
    for r in rows:
        p = np.array(r["p"]); q = noisy_exact(r["layers"], eps)
        x = 256 * (p * q).sum() - 1; ex.append(x)
        pred = (1 - eps / 5) ** 96 * (1 - eps) ** 42
        print(f"eps={eps}, circuit {r['s']}: Qiskit exact XEB {x:.4f}, lab 150-run estimate {r['meas']:.4f}, product x noise-free {pred * r['self']:.4f}")
        se = r["perSd"] / math.sqrt(150); z = (r["meas"] - x) / se
        cmp(f"   the lab's average of its 150 single runs equals its averaged-distribution XEB", r["perMean"], r["meas"], 1e-9)
        print(f"   standard error of 150 runs {se:.4f}, z = {z:.2f}")
        assert abs(z) < 3, "the lab's trajectory average should match the exact channel within its sampling error"
        assert x > pred * r["self"], "the exact XEB sits above the product formula at this size"
    print(f"eps={eps}: mean over the three circuits, exact {np.mean(ex):.4f}, lab {avg_row[3]:.4f}")

print("== Porter-Thomas moments for Haar-random states (NumPy)")
rng = np.random.default_rng(7)
for n in (8, 10):
    N = 2 ** n; v = rng.normal(size=(4000, N)) + 1j * rng.normal(size=(4000, N)); p = np.abs(v) ** 2; p /= p.sum(axis=1, keepdims=True)
    coll = (N * (p ** 2).sum(axis=1)).mean(); defi = (math.log(N) + (p * np.log(p)).sum(axis=1)).mean()
    print(f"n={n}: N sum p^2 {coll:.4f} vs 2N/(N+1) {2 * N / (N + 1):.4f}; ln N - entropy {defi:.4f} vs 1 - gamma = {1 - 0.5772156649:.4f}")
    assert abs(coll - 2 * N / (N + 1)) < 0.01 and abs(defi - (1 - 0.5772156649)) < 0.01

print("== Sampling statistics from the exponential distribution")
# For uniform sampling of a Porter-Thomas circuit each term N p is Exp(1): mean 1, sd 1. For ideal sampling it is size-biased, Gamma(2,1): mean 2, sd sqrt 2.
for M in (100, 1000, 10000):
    print(f"M={M}: expected sd of the score, uniform sampler {1 / math.sqrt(M):.3f}, perfect sampler {math.sqrt(2) / math.sqrt(M):.3f}")
for (M, mean, sdv), (Mu, mu, sdu) in zip(lab["samp"]["rows"], lab["unif"]):
    print(f"lab M={M}: perfect sampler sd {sdv:.3f}, uniform sampler sd {sdu:.3f}")

print("== The illustration and the memory table")
cmp("exp(400 ln(1-0.006) + 1000 ln(1-0.0012))", math.exp(400 * math.log(1 - 0.006) + 1000 * math.log(1 - 0.0012)), 0.0271, 1e-4)
cmp("16 x 2^53 bytes in PB", 16 * 2 ** 53 / 1e15, 144.115, 1e-3)
cmp("samples for a 5-sigma score of 0.002 (1/sqrt M = 0.0004)", 1 / 0.0004 ** 2, 6.25e6, 1)
print("max abs difference on exact comparisons:", f"{worst:.2e}")
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `√X, √Y, √W from scipy.linalg.sqrtm are unitary; |<1|g|0>|^2 = [np.float64(0.5), np.float64(0.5), np.float64(0.5)]
== Fixed circuits: all output probabilities from Qiskit's Statevector
n=6 depth 8 seed 7, max abs diff over 64 outcomes: 2.02615702e-15 vs 0 diff 2.03e-15 OK
n=8 depth 12 seed 300, max abs diff over 256 outcomes: 1.221245327e-15 vs 0 diff 1.22e-15 OK
n=5 depth 6 seed 3, max abs diff over 32 outcomes: 2.02615702e-15 vs 0 diff 2.03e-15 OK
== Noise: exact density-matrix XEB in Qiskit against the lab's 150-run averages
eps=0.006, circuit 300: Qiskit exact XEB 0.6525, lab 150-run estimate 0.6896, product x noise-free 0.6296
   the lab's average of its 150 single runs equals its averaged-distribution XEB: 0.6896064944 vs 0.6896064944 diff 7.77e-16 OK
   standard error of 150 runs 0.0318, z = 1.17
eps=0.006, circuit 301: Qiskit exact XEB 1.0641, lab 150-run estimate 1.1168, product x noise-free 0.9978
   the lab's average of its 150 single runs equals its averaged-distribution XEB: 1.116789495 vs 1.116789495 diff 2.44e-15 OK
   standard error of 150 runs 0.0451, z = 1.17
eps=0.006, circuit 302: Qiskit exact XEB 0.7671, lab 150-run estimate 0.7527, product x noise-free 0.7330
   the lab's average of its 150 single runs equals its averaged-distribution XEB: 0.7527325331 vs 0.7527325331 diff 2.33e-15 OK
   standard error of 150 runs 0.0376, z = -0.38
eps=0.006: mean over the three circuits, exact 0.8279, lab 0.8530
eps=0.03, circuit 300: Qiskit exact XEB 0.1757, lab 150-run estimate 0.2135, product x noise-free 0.1420
   the lab's average of its 150 single runs equals its averaged-distribution XEB: 0.2134963926 vs 0.2134963926 diff 5.00e-16 OK
   standard error of 150 runs 0.0298, z = 1.27
eps=0.03, circuit 301: Qiskit exact XEB 0.3411, lab 150-run estimate 0.3684, product x noise-free 0.2251
   the lab's average of its 150 single runs equals its averaged-distribution XEB: 0.3684315971 vs 0.3684315971 diff 7.77e-16 OK
   standard error of 150 runs 0.0451, z = 0.61
eps=0.03, circuit 302: Qiskit exact XEB 0.2209, lab 150-run estimate 0.2071, product x noise-free 0.1654
   the lab's average of its 150 single runs equals its averaged-distribution XEB: 0.2071220804 vs 0.2071220804 diff 7.77e-16 OK
   standard error of 150 runs 0.0303, z = -0.45
eps=0.03: mean over the three circuits, exact 0.2459, lab 0.2630
== Porter-Thomas moments for Haar-random states (NumPy)
n=8: N sum p^2 1.9926 vs 2N/(N+1) 1.9922; ln N - entropy 0.4212 vs 1 - gamma = 0.4228
n=10: N sum p^2 1.9972 vs 2N/(N+1) 1.9980; ln N - entropy 0.4221 vs 1 - gamma = 0.4228
== Sampling statistics from the exponential distribution
M=100: expected sd of the score, uniform sampler 0.100, perfect sampler 0.141
M=1000: expected sd of the score, uniform sampler 0.032, perfect sampler 0.045
M=10000: expected sd of the score, uniform sampler 0.010, perfect sampler 0.014
lab M=100: perfect sampler sd 0.116, uniform sampler sd 0.135
lab M=1000: perfect sampler sd 0.048, uniform sampler sd 0.030
lab M=10000: perfect sampler sd 0.010, uniform sampler sd 0.009
== The illustration and the memory table
exp(400 ln(1-0.006) + 1000 ln(1-0.0012)): 0.0271073734 vs 0.0271 diff 7.37e-06 OK
16 x 2^53 bytes in PB: 144.1151881 vs 144.115 diff 1.88e-04 OK
samples for a 5-sigma score of 0.002 (1/sqrt M = 0.0004): 6250000 vs 6250000 diff 0.00e+00 OK
max abs difference on exact comparisons: 2.44e-15
ALL CHECKS PASSED`;

export const guides: RcsGuide[] = [
  {
    slug: "what-random-circuit-sampling-is",
    title: "What random circuit sampling is",
    summary: "A task in which a quantum computer runs a random circuit and returns samples from its output distribution, designed to be easy to run and hard to simulate.",
    minutes: 8,
    sections: [
      {
        h: "The task",
        p: [
          "Random circuit sampling is a benchmark task, not an application. You pick a circuit by a random rule: layers of randomly chosen single-qubit gates alternating with layers of entangling two-qubit gates, on a fixed pattern of qubits. You run it on the device many times and record the bit strings that come out. The task is to produce samples that follow the ideal output distribution of that circuit, the distribution a perfect machine would give.",
          "Nothing in the answer is useful to anyone. The reason the task exists is that the output of a deep random circuit is believed to be very hard for a classical computer to reproduce, while a quantum device can run the circuit directly. It is a clean way to ask whether a device can do something that is out of reach for classical simulation, and that is the sense of the words supremacy and advantage in this context.",
        ],
      },
      {
        h: "The circuit used in the lab",
        p: [
          "The lab uses a chain of n qubits. In each layer every qubit gets one of three single-qubit gates, the square roots of the Pauli X operator, the Pauli Y operator and the operator W = (X + Y)/√2. A gate is never repeated on the same qubit in consecutive layers. Then CZ gates act on neighbouring pairs, alternating between the pairs (0,1), (2,3) and so on in even layers and (1,2), (3,4) and so on in odd layers. This is a simplified cousin of the circuits in the 2019 experiment of Arute and colleagues, which used 53 qubits on a two-dimensional array, chose single-qubit gates at random from √X, √Y and √W, and used a two-qubit gate that the paper describes as typically a full iSWAP with one sixth of a full CZ. The lab's version is chosen so that it can be simulated exactly in a browser and checked against NumPy.",
          "The engine applies each gate to the state vector of 2ⁿ amplitudes, and the probability of each bit string is the squared magnitude of its amplitude. The checking guide rebuilds three fixed circuits, of five, six and eight qubits, in Qiskit with gates from SciPy’s matrix square roots, and all their probabilities agree with the lab to about 2 × 10⁻¹⁵.",
        ],
        formula: [
          "one layer = random single-qubit gates on all qubits, then CZ on alternating neighbour pairs",
          "p(x) = |⟨x| U_d ... U_2 U_1 |00...0⟩|²",
        ],
      },
      {
        h: "Why random",
        p: [
          "A structured circuit, such as one that prepares a simple entangled state, can often be simulated by exploiting its structure. A random circuit has no structure to exploit. The same randomness makes the output statistics universal: after enough layers the probabilities look like samples from a known distribution that does not depend on the details, which is the subject of the next guide. That universality is what lets the experiment be checked with a single number, the cross-entropy fidelity, without knowing anything specific about the circuit.",
        ],
      },
      {
        h: "What counts as success",
        p: [
          "Success means producing samples that are close to the ideal distribution, measured by cross-entropy benchmarking. A perfect device scores one, a device that outputs uniformly random bits scores zero, and a noisy device scores something in between. Real devices score small values on large circuits: the 2019 paper reports (2.24 ± 0.21) × 10⁻³ for its largest verified circuits, about a fifth of a percent. A small positive score is still meaningful if it is statistically significant, because pure noise would give zero, but it also means that the output is mostly noise with a faint signal. I discuss this in the guides on benchmarking and noise.",
        ],
        callout: "A score near one is only possible for circuits small enough to simulate, which is the circularity at the heart of the method. The guides explain how it is handled.",
      },
      {
        h: "Terminology",
        list: [
          "Supremacy: the original word for a task that a quantum device does and no classical computer can, in practice. Many authors now prefer advantage, because supremacy suggests more than has been shown.",
          "Sampling: the output is random bit strings, not a single answer.",
          "Cycle or layer: one round of single-qubit gates followed by a layer of two-qubit gates.",
          "Depth: the number of layers.",
          "Fidelity: here, the cross-entropy fidelity, a proxy for how close the device is to the ideal circuit.",
        ],
      },
      {
        h: "Limits of the lab",
        p: [
          "The lab simulates up to twelve qubits and twenty-four layers, which any laptop can do. It illustrates the statistics, the benchmark and the effect of noise. It does not show a quantum advantage and cannot, because the whole point of the task is that it becomes hard only at sizes far beyond exact simulation.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Circuit and Porter-Thomas", href: "/random-circuit-sampling-lab" },
      { label: "Algorithm page: quantum supremacy sampling", href: "/algorithms/quantum-supremacy-sampling" },
      { label: "Dictionary: random circuit sampling", href: "/dictionary/random-circuit-sampling" },
    ],
    faq: [
      { q: "Does random circuit sampling solve a useful problem?", a: "No. It is a benchmark designed so that classical simulation is hard, and a use for its output is not known." },
      { q: "Why is it called sampling?", a: "Because the output is a random bit string drawn from a distribution, and the task is to reproduce the distribution, not a single answer." },
      { q: "Is the lab's circuit the Google circuit?", a: "No. It is a simplified one-dimensional circuit using different gates, chosen so that it can be simulated and checked exactly." },
      { q: "Why do the circuits need to be random?", a: "Random circuits have no structure that a classical algorithm can exploit, and their outputs have universal statistics that make benchmarking possible." },
      { q: "Is supremacy the same as advantage?", a: "In this context the words are used for the same kind of claim. Advantage is the more cautious term and is now more common." },
    ],
    related: ["porter-thomas-and-anti-concentration", "cross-entropy-benchmarking", "what-supremacy-claims-do-and-do-not-show"],
  },
  {
    slug: "porter-thomas-and-anti-concentration",
    title: "Porter-Thomas statistics and anti-concentration",
    summary: "What the output probabilities of a deep random circuit look like, how fast the lab's circuits get there, and why the shape matters for benchmarking.",
    minutes: 9,
    sections: [
      {
        h: "An exponential shape",
        p: [
          "Take a random circuit on n qubits and compute the probability p(x) of every one of the N = 2ⁿ bit strings. Multiply each by N so that the average is one. For a deep enough random circuit, the fraction of outcomes with N·p between x and x + dx is close to e⁻ˣ dx. Boixo and colleagues, in the sources, call this exponential form Porter-Thomas, a name from work in nuclear physics. Most outcomes have probability below the average, a few have several times the average, and the tail falls off exponentially.",
          "The reason is that the amplitudes of a random state behave like independent complex Gaussian numbers, and the squared magnitude of such a number is exponentially distributed. This is the same shape as the intensity of speckle in laser light, which is a good picture to keep in mind: a random interference pattern with bright and dark spots.",
        ],
        formula: [
          "density of N·p at x  ≈  e^(−x)",
          "N · Σ p²  →  2N / (N + 1)  ≈  2",
          "ln N − entropy  →  1 − γ ≈ 0.423,  where γ ≈ 0.5772 is Euler's constant",
        ],
      },
      {
        h: "How quickly the lab's circuits get there",
        table: "depth",
        p: [
          "The table averages 12 random eight-qubit circuits at each depth. At one layer each gate in the lab's set turns the zero state into one with equal probabilities for 0 and 1, and CZ changes only phases, so the output is exactly uniform: N·Σp² is exactly 1 and the entropy equals its maximum. At two layers the distribution is far from Porter-Thomas, with N·Σp² above 4. The overshoot is real: shallow circuits have more concentrated outputs than random states. By depth 12 the value is 2.11 and by depth 20 it is 2.016, close to the Porter-Thomas value 1.992. The entropy deficit, the gap between ln N and the entropy, reaches 0.426 by depth 20, against the predicted 0.423.",
          "So for eight qubits, twenty layers is enough in this circuit family and twelve layers is close. A larger circuit needs more depth to scramble, and the lab shows this in the Circuit tab: raise n and see how the statistics change at a fixed depth.",
        ],
      },
      {
        h: "What anti-concentration means",
        p: [
          "A distribution is anti-concentrated if no small set of outcomes holds most of the probability, and in particular if the collision probability Σp² is not much larger than the uniform value 1/N. For Porter-Thomas it is about twice the uniform value, so the distribution is spread over essentially all outcomes. This matters for the theory of why sampling is hard. Bouland, Fefferman, Nirkhe and Vazirani, in the sources, describe random circuit sampling as the first supremacy proposal to combine average-case hardness of computing output probabilities with anti-concentration, which known results imply for these circuits. Without anti-concentration, if a few outcomes dominated, a classical sampler could find and report them.",
          "It also matters for noise. When noise is added, the output moves towards the uniform distribution. Anti-concentration means the ideal distribution is already spread out, which is what makes the benchmark's linear scale meaningful: the score runs from zero at uniform to about one at the ideal.",
        ],
      },
      {
        h: "A cross-check you can run",
        p: [
          "The Python script in the last guide builds random circuits with NumPy, using its own random generator, and prints N·Σp² for several depths. With 12 circuits per depth and eight qubits it gave 1.0 at depth 1, 3.30 at depth 4, 2.05 at depth 12 and 1.97 at depth 20. Those values differ from the lab's table at depths 4 and 12 because the circuits are different draws and eight-qubit circuits scatter noticeably. The agreement to within that scatter at depth 20, near 2, is what to look for.",
        ],
        callout: "A single eight-qubit circuit is not a good sample of the Porter-Thomas distribution. Averages over many circuits, or larger qubit numbers, are cleaner.",
      },
      {
        h: "Worked example: reading the histogram",
        p: [
          "In the lab's first tab, set n = 10 and depth 20. The bars should follow the curve e⁻ˣ, which averages 0.88 over the first bar and is 0.12 at the bar that starts at x = 2. With the tab’s first circuit the bars there are 0.97 and 0.11, which is as close as a single circuit gets. Now set depth 2 and look again. The histogram has a spike near zero, because many outcomes have almost zero probability, and a long tail, because a few outcomes have many times the average. That is a concentrated distribution, and it is a poor benchmark because it is too easy to approximate.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Treating Porter-Thomas as exact at small sizes. At eight qubits the sums scatter by several percent between circuits.",
          "Assuming any circuit reaches it. Circuits with structure, such as only Clifford gates, do not.",
          "Thinking that hitting Porter-Thomas proves a circuit is hard to simulate. It shows scrambling, which is necessary for hardness and not sufficient.",
          "Confusing the distribution of probabilities with the distribution of samples. Samples are drawn in proportion to p, so they land more often on high-probability outcomes.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Circuit and Porter-Thomas, change depth", href: "/random-circuit-sampling-lab" },
      { label: "Guide: Cross-entropy benchmarking", href: "/random-circuit-sampling-lab#cross-entropy-benchmarking" },
      { label: "Guide: Reproduce the lab in Python", href: "/random-circuit-sampling-lab#reproduce-the-rcs-lab-in-python" },
    ],
    faq: [
      { q: "What is the Porter-Thomas distribution?", a: "The exponential distribution of scaled probabilities, e to the minus x, which random circuits approach at large depth." },
      { q: "Why is it exponential?", a: "Output amplitudes of a random state behave like independent Gaussian numbers, and the squared magnitude of a Gaussian amplitude is exponentially distributed." },
      { q: "What is anti-concentration?", a: "The property that the probability is spread over most outcomes, with the collision probability a small multiple of the uniform value." },
      { q: "How deep must a circuit be?", a: "Deeper for more qubits. In the lab, eight qubits need roughly twenty layers to be within a percent or so." },
      { q: "Is N times the sum of p squared always 2?", a: "Only in the large-depth limit and on average. Single circuits scatter around it." },
    ],
    related: ["what-random-circuit-sampling-is", "cross-entropy-benchmarking", "reproduce-the-rcs-lab-in-python"],
  },
  {
    slug: "cross-entropy-benchmarking",
    title: "Cross-entropy benchmarking",
    summary: "How the linear XEB score is defined, why it estimates fidelity for Porter-Thomas circuits, and how it is measured from samples.",
    minutes: 9,
    sections: [
      {
        h: "The idea",
        p: [
          "You cannot compare a device's samples with the ideal distribution directly for a large circuit, because you cannot compute the ideal distribution. Cross-entropy benchmarking solves this by using the ideal probabilities only for the specific bit strings the device produced. If the device is good, its samples tend to land on bit strings with high ideal probability. If it is pure noise, they land uniformly, and the average ideal probability of a random bit string is just 1/N. The score measures how far above 1/N the average ideal probability of the device's samples is.",
          "Computing the ideal probability of a few bit strings is much cheaper than computing the whole distribution, although for large circuits it still needs heavy classical computation. That is why the largest experiments verify only on smaller or simplified versions of the circuit and extrapolate, a point I return to in the guide on what the claims show.",
        ],
        formula: [
          "F_XEB = N · ⟨ p_ideal(x_i) ⟩  −  1,   average over the device's samples x_i",
          "expectation form: F = N · Σ q(x) p(x)  −  1,   with q the device distribution",
        ],
      },
      {
        h: "Three reference values",
        p: [
          "If the device is perfect, q = p and F = N Σp² − 1. For Porter-Thomas this is close to one, and the lab's table of noise-free XEB shows it: 1.016 at depth 20 for eight qubits, against 1.111 at depth 12 and 1.489 at depth 8, because circuits that are not yet scrambled have higher collision probability. If the device outputs uniformly random bits, q = 1/N and F = 0 for any circuit, exactly. The lab verifies this, and it comes out as zero in every run. A device that outputs a mixture of ideal and uniform with weight f on the ideal gives F = f times the perfect value, which is the linearity that makes the score a fidelity estimate.",
          "So the score has a clean meaning only when the circuit is deep enough that N Σp² − 1 is near one. For shallow circuits it overestimates how well a device can do, and a perfect device scores well above one. That is not a bug, it is the cost of using one formula for all circuits.",
        ],
      },
      {
        h: "Measuring it from samples",
        p: [
          "On a real device you have M samples and compute the average of N·p_ideal over them. The estimate has statistical error. In the lab's Shortcuts tab I sampled a perfect eight-qubit circuit with fixed seeds, 20 repeats at each sample size. The exact score was 1.086. With 100 samples the estimates spread with a standard deviation of about 0.12, with 1,000 samples about 0.05, and with 10,000 samples about 0.01. A uniform sampler, in a recorded run with seed 19, scored 0.020 with a spread of 0.135 at 100 samples and −0.010 with 0.030 at 1,000. The spread falls roughly as one over the square root of M, and the constant depends on the circuit.",
          "This sets the sample budget. A device whose true score is 0.002, close to the 2.24 × 10⁻³ that the 2019 paper reports for its largest verified circuits, needs enough samples that the statistical error is well below 0.002. With a spread near one over the square root of M, that means millions of samples, and the paper used 30 million samples over ten circuit instances for that figure.",
        ],
        callout: "A positive score is evidence that the samples carry some signal about the ideal distribution. It needs enough samples to be separated from zero by many standard errors.",
      },
      {
        h: "What XEB is not",
        list: [
          "It is not the fidelity of the state in the sense of overlap with the ideal state. It is a proxy that equals the fidelity under assumptions about the noise.",
          "It is not a proof that the samples come from a quantum process. A classical algorithm can sometimes produce a positive XEB, which the guide on classical simulation discusses.",
          "It is not computable for large circuits without heavy classical computation.",
          "It is linear in the device distribution, so it rewards putting probability on high-p outcomes and says little about the rest.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Interpreting a score of 0.002 as 0.2 percent fidelity of the state. It is a cross-entropy score under a noise model.",
          "Comparing scores between circuit families without checking that N Σp² − 1 is near one for both.",
          "Quoting a score without the number of samples or the statistical error.",
          "Forgetting that a score can exceed one for shallow circuits.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: XEB and noise", href: "/random-circuit-sampling-lab" },
      { label: "Lab: Shortcuts and sampling", href: "/random-circuit-sampling-lab" },
      { label: "Guide: Noise and the product of fidelities", href: "/random-circuit-sampling-lab#noise-and-the-product-of-fidelities" },
    ],
    faq: [
      { q: "What does XEB stand for?", a: "Cross-entropy benchmarking. The linear version used here is the simplest of several scores." },
      { q: "Why is the uniform score exactly zero?", a: "The average of N times the ideal probability over a uniform bit string is N times the average of p, which is one." },
      { q: "Can the score be negative?", a: "In a finite sample it can, by statistical fluctuation. In expectation it is non-negative for most simple noise models." },
      { q: "Does a higher XEB mean a better algorithm?", a: "It means a better match with the ideal distribution on that circuit. Different circuits are not directly comparable unless they are deep enough." },
      { q: "How many samples are needed?", a: "Enough that the statistical error, roughly constant over root M, is well below the score. For small scores that is millions." },
    ],
    related: ["porter-thomas-and-anti-concentration", "noise-and-the-product-of-fidelities", "finite-samples-and-statistics"],
  },
  {
    slug: "noise-and-the-product-of-fidelities",
    title: "Noise and the product of fidelities",
    summary: "How errors in individual gates combine into a circuit-level score, tested with random Pauli errors on the lab's circuits.",
    minutes: 9,
    sections: [
      {
        h: "A simple model of errors",
        p: [
          "Real gates are imperfect. In the lab each one-qubit gate is followed, with probability ε/5, by a random Pauli error on that qubit, and each CZ gate with probability ε by a random Pauli error on its pair of qubits, chosen from the 15 non-identity two-qubit Pauli operators. This is a standard simplified error model, and it is much cleaner than real noise, which includes leakage, crosstalk, correlated errors and errors that depend on timing. The lab averages the output distribution over 120 or 150 random error patterns per circuit to get the noisy distribution.",
          "A natural prediction is that if the circuit has G₁ one-qubit gates and G₂ two-qubit gates, the probability that no error occurs anywhere is (1 − ε/5)^G₁ times (1 − ε)^G₂. If any error scrambles the output completely, the device distribution is a mixture of the ideal one, with weight equal to that probability, and something close to uniform. The XEB then equals that probability times the noise-free XEB. Arute and colleagues state that their system fidelity is well predicted by a model of this kind, the product of the error-free probabilities of all gates and measurements, and that it agrees with their measured scores.",
        ],
        formula: [
          "F_pred = (1 − ε/5)^G₁ · (1 − ε)^G₂",
          "XEB ≈ F_pred × (noise-free XEB)",
        ],
      },
      {
        h: "Testing it",
        table: "noise",
        p: [
          "The table is for eight qubits, twelve layers, so G₁ = 96 and G₂ = 42, averaged over three circuits. At ε = 0.6 percent the product of fidelities is 0.692. Multiplied by the noise-free XEB it is 0.787, and the measured XEB is 0.853. At ε = 3 percent the prediction is 0.178 against a measurement of 0.263, and at ε = 6 percent it is 0.027 against 0.060. At the smallest error rate they agree within about two points. The measured column is an estimate from 150 random error patterns per circuit. The checking guide computes the exact average with Qiskit density matrices and gets 0.828 at 0.6 percent and 0.246 at 3 percent, a little below the estimates and still above the product.",
          "So the simple product is a reasonable guide at low noise and is too pessimistic at high noise, in this small circuit. The reason is that a single error does not scramble an eight-qubit circuit completely: a circuit with one or two errors still produces a distribution partly correlated with the ideal one, so the measured XEB stays above the product. For large circuits with hundreds of gates and many errors per run, the digital model should be better, and the 2019 paper reports that it predicts the measured scores. I have not tested it at that scale.",
        ],
      },
      {
        h: "What this does to the benchmark",
        p: [
          "The product decays exponentially with the number of gates. At 0.6 percent per CZ gate, doubling the circuit from 42 to 84 CZ gates and from 96 to 192 one-qubit gates would square the fidelity: from 0.692 to about 0.48. As an illustration, take 400 CZ gates and 1,000 one-qubit gates with a CZ error of 0.6 percent and a one-qubit error of 0.12 percent. The product is e to the power of −2.41 − 1.20, about 0.027, so roughly 3 percent. This is this page's own arithmetic for an invented circuit, not a published figure. Readout error on dozens of qubits, which the lab does not model, multiplies the total down further. The 2019 paper reports, for all qubits operating together, an average two-qubit error of 0.62 percent, a single-qubit error of 0.16 percent and a readout error of 3.8 percent, and a largest verified score of about 0.2 percent.",
          "Two consequences follow. A better gate error rate pays off exponentially, so small improvements matter a great deal. And the output of a large noisy circuit is overwhelmingly noise, with a faint signal that the benchmark can detect only with many samples.",
        ],
        callout: "A fidelity of a fraction of a percent is a real signal, and it also means that over 99 percent of the output is noise.",
      },
      {
        h: "Noise as a route to easy simulation",
        p: [
          "Noise helps classical simulation. Roughly, if each gate has a constant error, errors destroy long-range correlations after some depth, and the output becomes close to a product of small pieces that a classical algorithm can handle. Aharonov, Gao, Landau, Liu and Vazirani made this precise in a 2023 paper: for random circuits with a constant noise rate per gate, in the anti-concentration regime, there is a classical algorithm that samples from the noisy output to within inverse-polynomial total variation distance in polynomial time. They argue that this is strong evidence against a scalable advantage from noisy random circuit sampling, and they say that the algorithm is not practical as formulated and does not address finite-size experiments. This site has a page on the paper.",
        ],
      },
      {
        h: "Using the lab",
        list: [
          "In the XEB tab set n = 8, layers = 12 and ε = 0.6 percent. Run and compare the measured value with the product-times-noise-free line.",
          "Raise ε to 3 percent and check that the gap between measured and predicted grows in relative terms.",
          "Increase the layers to 20 at the same ε and see how the product falls.",
          "Reduce n to 4 and see how small circuits behave.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the Pauli error model as a description of a real device.",
          "Assuming the product formula is exact. It is an approximation that improves as circuits grow.",
          "Reading a low XEB as a failure. For large circuits it is the expected outcome.",
          "Ignoring readout error, which the lab does not model and which the 2019 paper reports at 3.8 percent per qubit.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: XEB and noise", href: "/random-circuit-sampling-lab" },
      { label: "Research: noisy random circuit sampling, 2023", href: "/research/aharonov-noisy-random-circuit-sampling-2023" },
      { label: "Guide: Classical simulation and spoofing", href: "/random-circuit-sampling-lab#classical-simulation-and-spoofing" },
    ],
    faq: [
      { q: "What is a Pauli error?", a: "An error that applies X, Y or Z to a qubit. Random Pauli errors are a simple, standard model of gate noise." },
      { q: "Why does fidelity decay exponentially?", a: "Each gate adds an independent chance of error, and the chances of no error multiply." },
      { q: "Is the product formula accurate?", a: "In the lab's small circuits it underestimates XEB at high noise. For large circuits the 2019 paper reports that it predicts the measured scores." },
      { q: "Does noise make the task harder or easier classically?", a: "Easier, in general. Theory suggests that constant noise per gate makes large circuits classically simulable." },
      { q: "What does the lab leave out?", a: "Readout error, leakage, crosstalk, correlated noise and the layout of a real chip." },
    ],
    related: ["cross-entropy-benchmarking", "classical-simulation-and-spoofing", "what-supremacy-claims-do-and-do-not-show"],
  },
  {
    slug: "classical-simulation-and-spoofing",
    title: "Classical simulation and spoofing",
    summary: "What it costs to simulate a random circuit exactly, the cheaper classical methods, and why shortcuts that work on small circuits do not carry over.",
    minutes: 10,
    sections: [
      {
        h: "The state-vector method and its wall",
        p: [
          "The most direct way to simulate a circuit is to store all 2ⁿ amplitudes and update them gate by gate. Memory doubles with each qubit. The table shows 16 bytes per amplitude: about 17 gigabytes at 30 qubits, 18 petabytes at 50 and 144 petabytes at 53. These are this page's arithmetic, in decimal units. The timing tab shows the work doubling too, so on your own machine twenty qubits is easy and thirty would need a large server.",
          "That wall is what the early supremacy arguments referred to. But it is a wall for one method. The memory cost can be traded for time by splitting the circuit into pieces that are simulated separately and recombined, and the cost then depends on how much entanglement the circuit generates rather than on the number of qubits alone.",
        ],
        table: "memory",
      },
      {
        h: "Methods that trade memory for time",
        p: [
          "There are several families of exact or nearly exact classical methods. Path-sum or Schrödinger-Feynman methods split the qubits into two groups, simulate each group separately and sum over the gates that connect them. Tensor-network methods represent the circuit as a network of small tensors and contract them in a clever order, and their cost grows with the width of the best contraction order. Secondary-storage methods use disks to hold a state vector that does not fit in memory. Pednault and colleagues, in the sources, used this on the Summit supercomputer and argued that the 53- and 54-qubit circuits could be simulated with high fidelity to arbitrary depth in a matter of days, outputting all amplitudes, rather than the 10,000 years the experiment had estimated.",
          "The common point is that the cost depends on the circuit's geometry and depth. A circuit on a chain or a narrow strip has limited entanglement across any cut, and tensor networks handle it well. A circuit on a two-dimensional grid with enough depth generates much more entanglement, and the cost rises steeply. That is why the experiments use a two-dimensional layout and why depth matters.",
        ],
      },
      {
        h: "Spoofing at small size",
        table: "shortcut",
        p: [
          "A spoofing algorithm is a classical method that produces samples scoring well on the benchmark without simulating the circuit exactly. The lab tests the crudest possibility: delete some of the entangling gates and sample from the simpler circuit. The table shows the XEB of that shortcut against the ideal circuit, averaged over ten eight-qubit, twelve-layer circuits. The full circuit scores 1.10. Deleting 5 percent of the CZ gates leaves 0.42. Deleting 10 percent leaves 0.075, and deleting 25 percent or more leaves values close to zero, including the case where all CZ gates are deleted and the circuit is a product state. Cutting the circuit into two halves that never interact scores 0.031.",
          "So at this size, crude deletion fails quickly. A single deleted gate in a scrambling circuit changes the output distribution a lot, because later layers amplify it. That is the intuition behind the claim that a circuit cannot be approximated by dropping parts, and it is the reason a more refined method is needed to spoof the benchmark.",
        ],
        callout: "This result is for a one-dimensional, eight-qubit circuit and one crude shortcut. It does not show that no classical shortcut exists at large sizes.",
      },
      {
        h: "The two-sided history",
        p: [
          "The 2019 paper estimated that a supercomputer would need about 10,000 years for what its processor did in about 200 seconds. Within weeks Pednault and colleagues argued for days. A 2023 theoretical paper argued that noisy random circuit sampling with constant per-gate noise is classically easy at large sizes, and in 2024 Tindall and colleagues simulated a different 127-qubit experiment with a tensor network more accurately than the hardware. This site's research pages list the original experiment, a paper characterising the proposal, the 2023 noisy-circuit algorithm and the 2024 simulation. I do not give a verdict. The pattern, a claim followed by cleverer classical methods, is the main fact to learn.",
          "On the other side, newer experiments shift the target again. Morvan and colleagues reported random circuit sampling on 67 qubits with 32 cycles, which they state is beyond existing classical supercomputers even with noise taken into account. A claim of advantage is a claim relative to the best known classical method at a given date, and that date matters.",
        ],
      },
      {
        h: "What would make a convincing case",
        list: [
          "A task with a known classical cost scaling and a device that clearly beats the best classical method on the same task, with the classical side given a fair effort.",
          "A verification method that does not itself rely on exhaustive classical simulation.",
          "Error rates low enough that the noise-based classical algorithms do not apply at the claimed size.",
          "Results that stay beyond classical reach after the community has had time to attack them.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Using the state-vector memory table as the cost of simulating the experiment. It is an upper bound for one method.",
          "Treating a failed crude shortcut as proof of hardness.",
          "Assuming a quantum claim stays valid after better classical algorithms appear. It does not, and neither does a classical rebuttal stay valid after new experiments.",
          "Quoting a classical cost in years without saying which algorithm, which machine and what score was targeted.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Memory and time", href: "/random-circuit-sampling-lab" },
      { label: "Research: Tindall et al., tensor-network simulation, 2024", href: "/research/tindall-tensor-network-eagle-kicked-ising-2024" },
      { label: "Hype cycle: random circuit sampling advantage", href: "/hype-cycle#random-circuit-sampling-advantage" },
    ],
    faq: [
      { q: "How many qubits can a laptop simulate exactly?", a: "Around the mid-twenties with a state vector, depending on memory. The lab handles up to twelve in the browser." },
      { q: "Can a supercomputer simulate 53 qubits?", a: "Not with a plain state vector, as the memory table shows. Other methods change the answer, and the research pages discuss the cost estimates." },
      { q: "What is a tensor network?", a: "A way of representing a quantum state or circuit as a network of small tensors, which is efficient when entanglement is limited." },
      { q: "Does noise make classical simulation easier?", a: "In general yes. Theory suggests that constant noise per gate allows efficient classical algorithms for large circuits." },
      { q: "Has random circuit sampling been simulated classically?", a: "Parts of it have, at various scores and with various costs. See the research pages and the papers for what each reports." },
    ],
    related: ["noise-and-the-product-of-fidelities", "what-supremacy-claims-do-and-do-not-show", "finite-samples-and-statistics"],
  },
  {
    slug: "what-supremacy-claims-do-and-do-not-show",
    title: "What supremacy claims do and do not show",
    summary: "A reading guide to advantage claims based on random circuit sampling: what is established, what is inferred and what questions to put to a result.",
    minutes: 9,
    sections: [
      {
        h: "The structure of a claim",
        p: [
          "A random circuit sampling advantage claim has four parts. First, a device runs a family of circuits and returns samples. Second, a score, usually linear XEB, shows the samples carry a signal about the ideal distribution. Third, an argument says the ideal distribution is hard to sample classically at that size. Fourth, a cost estimate says what the best classical method would need to reach the same score. Each part can be strong or weak, and the claim is only as strong as the weakest one.",
          "The first two parts are experimental and can be checked by others, with enough access to the data. The third is a mixture of complexity theory and numerical evidence. The fourth is an estimate that depends on algorithms, and it is the part that changes with time.",
        ],
      },
      {
        h: "What the experiments establish",
        p: [
          "They establish that a programmable device can run circuits of tens of qubits and hundreds of gates, with gate errors small enough that a signal survives to the end. That is a real engineering achievement, and it is not diminished by later classical simulations. They establish that the benchmark score is positive and statistically significant, which rules out pure noise. And they establish agreement between the predicted fidelity from the gate errors and the measured score on circuits small enough to check, which the 2019 paper presents as a main piece of evidence: its fidelity is well predicted by the product of the error-free probabilities of gates and measurements.",
          "They do not establish that the task is useful. They do not establish that the output cannot be reproduced classically at the claimed score by any method. And they do not establish anything about quantum computing for useful problems such as chemistry or cryptography, because the task was chosen for its hardness, not its use.",
        ],
        callout: "A supremacy experiment shows that the hardware works. It is not evidence that the hardware will be useful, and it does not need to be.",
      },
      {
        h: "What is inferred",
        p: [
          "For the largest circuits, the score cannot be computed directly, because computing ideal probabilities is the hard problem. The experiment measures the score on circuits that are easier to simulate, such as simplified versions with some gates removed, and extrapolates to the full circuits using the product-of-fidelities model. The lab's noise table shows why that model is plausible and why it is not exact: in an eight-qubit circuit it underestimates the measured score by up to a factor of two at high noise. The 2019 paper checked it at the largest sizes with patch circuits, split into two halves that do not interact, and elided circuits, with only some of the gates on a slice removed. But the score on the full circuits is still an inference, and a skeptical reader should see it that way.",
        ],
      },
      {
        h: "Words that carry baggage",
        list: [
          "Supremacy: suggests that classical computers are beaten for good. The evidence supports only a statement about the best known classical method at the time.",
          "Advantage: more cautious, but it still needs a baseline and a date.",
          "Impossible: no claim about classical computers can be a proof, since classical algorithms keep improving.",
          "Useful: a sampling task has no known use. A claim that mentions utility must show it separately.",
        ],
      },
      {
        h: "Questions to put to any result",
        list: [
          "How many qubits and layers, and in what layout? A one-dimensional chain and a two-dimensional grid are very different classically.",
          "What score was reached, with how many samples, and what is the statistical error?",
          "How was the score verified, and on what circuits?",
          "What error rates were reported, and does the score agree with the product of fidelities?",
          "What was the classical comparison, how much effort did the classical side get, and what has been published since?",
          "Is there evidence about hardness at the claimed noise level, given the theory on noisy circuits?",
        ],
      },
      {
        h: "How to hold both sides",
        p: [
          "It is easy to take a side: either the experiments proved supremacy or they proved nothing. The more accurate picture is a moving frontier. Hardware improves, so the circuits get larger and the errors smaller. Classical methods improve, so the cost estimates fall. A result is a snapshot, and the useful skill is to read it as one, with its date and its assumptions. The site's hype-cycle and myth pages track how claims of this kind have been received.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading a classical rebuttal as proof that the quantum hardware was not impressive.",
          "Reading the hardware result as proof that all quantum claims are valid.",
          "Mixing up the score on the verified circuits with the score on the full circuits.",
          "Forgetting that the largest benchmark circuits are not what quantum computers will run in practice.",
        ],
      },
    ],
    tryIt: [
      { label: "Myth: supremacy means better than classical", href: "/myths/quantum-supremacy-means-better-than-classical" },
      { label: "Dictionary: quantum supremacy", href: "/dictionary/quantum-supremacy" },
      { label: "Future: quantum advantage in 2030", href: "/future/quantum-advantage-2030-future" },
    ],
    faq: [
      { q: "Did the 2019 experiment prove supremacy?", a: "It showed a working 53-qubit device and a score of (2.24 ± 0.21) × 10⁻³ on its largest verified circuits, above 0.1 percent with five-standard-deviation confidence. Whether it counts as supremacy depends on the classical comparison, which has been disputed. See the research and myth pages." },
      { q: "Does a classical simulation invalidate the experiment?", a: "It changes the classical baseline. The experiment's hardware achievement stands." },
      { q: "Is random circuit sampling useful?", a: "No known use. It is a benchmark designed for hardness." },
      { q: "What is the product-of-fidelities inference?", a: "Predicting the large-circuit score from per-gate error rates. It is checked on small circuits and extrapolated." },
      { q: "What should I conclude from one claim?", a: "That a specific device reached a specific score on specific circuits, and that the comparison with classical methods is a dated estimate." },
    ],
    related: ["classical-simulation-and-spoofing", "noise-and-the-product-of-fidelities", "finite-samples-and-statistics"],
  },
  {
    slug: "finite-samples-and-statistics",
    title: "Finite samples and statistics",
    summary: "How many samples an XEB measurement needs, how the spread shrinks, and what the numbers look like in the lab.",
    minutes: 8,
    sections: [
      {
        h: "Why statistics matter here",
        p: [
          "A benchmark score is a number estimated from random samples, and random samples scatter. For the small circuits in the lab the signal is large, near one, and a few hundred samples are enough. For the large experiments the signal is a fraction of a percent, and the scatter in a few thousand samples would swamp it. Understanding how the scatter scales is the difference between reading the claim and being impressed by it.",
        ],
      },
      {
        h: "A simple scaling argument",
        p: [
          "The score is N times the average of the ideal probability over the samples, minus one. Each term N·p of one sample is a random number. For a sampler that outputs uniformly random bits, the terms are N·p at random outcomes, which for Porter-Thomas statistics is an exponential random number with mean one and variance one. The mean of M such terms has a standard error of one over the square root of M. For a perfect sampler the outcomes are drawn in proportion to p, so large values of N·p are favoured and the spread of each term is larger, but it is still a fixed number of order one, so the standard error again falls as one over the square root of M. The measured values in the lab show both cases directly.",
        ],
      },
      {
        h: "Measured in the lab",
        p: [
          "The Shortcuts tab samples a perfect eight-qubit, twelve-layer circuit, whose exact score is 1.086, repeating the estimate 20 times at each sample size. With 100 samples the estimate had a standard deviation of about 0.12. With 1,000 samples it was about 0.05, and with 10,000 samples about 0.01. The ratios 0.12 to 0.05 to 0.01 are about what one over the square root of M predicts, with scatter from using only 20 repeats. For a sampler that outputs uniformly random bits, a recorded run with seed 19 gave a mean of 0.020 with a standard deviation of 0.135 at 100 samples, and −0.010 with 0.030 at 1,000. These numbers belong to this circuit and these seeds. Another circuit changes the constants somewhat.",
          "Note what the uniform case says. With 100 samples a pure-noise device has a score within about 0.1 of zero, so a measured score of 0.1 at that sample size would be only one standard deviation from nothing. A claim of signal needs the score to be many standard errors above zero.",
        ],
        callout: "Rule of thumb from these runs: the standard error is about 1 over the square root of the number of samples, up to a factor that depends on the circuit and the sampler.",
      },
      {
        h: "What this means for a small score",
        p: [
          "Suppose a device has a true score of 0.002. To measure it with a standard error of 0.0004, so that the score is five standard errors from zero, you need M such that 1/√M ≈ 0.0004, which is M of about six million. The number of samples is an experimental cost, and the sampling rate of the hardware limits it. That is part of why the largest experiments report millions of samples: the 2019 paper used 30 million over ten circuit instances for its score of 2.24 × 10⁻³, with a quoted error of 0.21 × 10⁻³. The six million is my arithmetic, not a number from a paper.",
          "There is a further subtlety. The ideal probability of each sample must be computed classically, so verification of millions of samples on a full-size circuit is out of reach. This is the reason verification is done on simplified circuits, as the guide on supremacy claims explains, and the reason that a score on the full circuit is inferred rather than measured.",
        ],
      },
      {
        h: "Using the lab",
        list: [
          "Run the sampling button several times. The numbers do not change, since the seed is fixed, so change the circuit in the code to see variation.",
          "Compare the spread at 100 and 10,000 samples and check the ratio against 10.",
          "Run the lab's XEB tab with and without noise and note the score at which you would need many samples to see the signal.",
          "Try the Python script in the next guide with different seeds and see how the collision probability scatters.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting a score without its standard error.",
          "Using a fixed sample count for scores that differ by orders of magnitude.",
          "Averaging a small number of repeats and treating the result as exact.",
          "Assuming the statistical error is the only uncertainty. Calibration drift and model error also contribute.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Shortcuts and sampling", href: "/random-circuit-sampling-lab" },
      { label: "Guide: Cross-entropy benchmarking", href: "/random-circuit-sampling-lab#cross-entropy-benchmarking" },
      { label: "Guide: Reproduce the lab in Python", href: "/random-circuit-sampling-lab#reproduce-the-rcs-lab-in-python" },
    ],
    faq: [
      { q: "Why does the error fall as one over root M?", a: "The score is an average of M roughly independent terms, and the standard error of an average falls as one over the square root of the count." },
      { q: "How many samples for a score of 0.002?", a: "Millions, if you want it several standard errors from zero." },
      { q: "Is the lab's spread typical?", a: "It is for these circuits and seeds. Constants vary with the circuit and the sampler." },
      { q: "Can a score be negative?", a: "In a finite sample, yes, from scatter. The lab's uniform sampler gives small negative values sometimes." },
      { q: "Does more depth change the statistics?", a: "It changes the noise-free score and the constants, since scrambling changes the distribution of N·p." },
    ],
    related: ["cross-entropy-benchmarking", "what-supremacy-claims-do-and-do-not-show", "reproduce-the-rcs-lab-in-python"],
  },
  {
    slug: "reproduce-the-rcs-lab-in-python",
    title: "Reproduce the lab in Python",
    summary: "A NumPy script that builds random circuits as in the lab and prints the collision probability against depth, with the output I got.",
    minutes: 8,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script defines the three single-qubit gates as square roots of X, Y and W, builds random circuits with the same rules as the lab (no repeated gate on a qubit in consecutive layers, CZ on alternating neighbour pairs), applies them to the all-zeros state and prints the average of N·Σp² over 12 circuits at each of four depths. It uses full 2ⁿ by 2ⁿ matrices from Kronecker products for the single-qubit layers, which is slow but short and easy to check.",
        ],
        code: [{ title: "rcs.py", code: DEMO, note: "Needs NumPy. Run as python3 rcs.py. It takes under a second." }, { title: "Output", code: DEMO_OUT }],
      },
      {
        h: "The output I got",
        p: [
          "With the random generator seeded at 1, the output, run again on 19 December 2026, was 1.0 at depth 1, 3.304 at depth 4, 2.054 at depth 12 and 1.973 at depth 20, followed by the Porter-Thomas value 1.992. Depth 1 gives exactly 1 because each gate in the set sends the zero state to a state with equal probabilities for 0 and 1, and CZ changes only phases, so the output is exactly uniform. The values fall toward 2 as depth grows. The lab's table gives different values at depths 4 and 12, for example 3.868 and 2.111, because those are different random circuits, and at eight qubits a dozen circuits scatter by that much. Only the trend and the limit are meant to agree.",
          "The checking guide compares the lab’s engine with Qiskit directly, for three fixed circuits, and all their probabilities agree to about 2 × 10⁻¹⁵.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Add a noise model by inserting random Pauli matrices with a small probability after each gate, and average the output probabilities over many runs.",
          "Compute the linear XEB between the noisy and the ideal distribution and compare it with the product of the gate fidelities.",
          "Draw samples with numpy's random choice and estimate the XEB from samples, to see the one-over-root-M scatter.",
          "Delete a fraction of the CZ gates and compute the XEB of the shortcut.",
          "Replace the one-dimensional layout by a two-dimensional one and see how the depth needed for Porter-Thomas changes.",
          "Replace the dense Kronecker products with reshaping of the state vector so that larger qubit numbers become practical.",
        ],
      },
      {
        h: "Checking the limit by hand",
        p: [
          "For eight qubits N = 256, so the Porter-Thomas value 2N/(N + 1) is 512/257 = 1.992, which is what the script prints on its last line. For ten qubits it is 2048/1025 = 1.998. In the lab I averaged 30 ten-qubit circuits at depth 20, seeded 1 to 30, and got 2.021 for N·Σp² and an entropy deficit of 0.4287, against 1.998 and 0.4228. Those two checks, the collision probability near 2 and the entropy deficit near 1 minus Euler's constant, are the quickest way to confirm that your own circuits are scrambling.",
        ],
      },
      {
        h: "Pitfalls",
        p: [
          "The Kronecker-product layer is a 2ⁿ by 2ⁿ matrix, so memory grows as 4ⁿ and the script is not suited to more than about ten qubits. The CZ sign is applied by a Python loop over all basis states, which is also slow. A second pitfall is the bit order: the script treats qubit 0 as the leftmost bit, as the lab does, and a different convention changes which basis state each probability belongs to without changing statistics like N·Σp². A third is forgetting that the CZ gate is its own inverse and does not need a conjugate.",
        ],
        callout: "To compare with the lab number for number, use the same list of gates. To compare statistics, any random circuits of the same family will do.",
      },
      {
        h: "Where to go next",
        p: [
          "The Hamiltonian simulation lab and the density matrix lab on this site cover related simulation techniques. For classical methods that go beyond the state vector, the tensor-network literature is the natural next step, and the research pages list a recent example.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Circuit and Porter-Thomas tab", href: "/random-circuit-sampling-lab" },
      { label: "Guide: Porter-Thomas statistics and anti-concentration", href: "/random-circuit-sampling-lab#porter-thomas-and-anti-concentration" },
      { label: "Guide: Finite samples and statistics", href: "/random-circuit-sampling-lab#finite-samples-and-statistics" },
    ],
    faq: [
      { q: "Why does the script use full matrices?", a: "For clarity. It is short and easy to verify, though slow for more than about ten qubits." },
      { q: "Will my output match the lab's?", a: "Not number for number, because the random circuits differ. The trend toward 2 should match." },
      { q: "Why does depth 1 give exactly 1?", a: "Each of the three gates takes the zero state to a state with equal probabilities for 0 and 1, and a CZ gate changes only phases, so after one layer the output is exactly uniform and N times the sum of squares is exactly one." },
      { q: "Do I need a quantum library?", a: "No, only NumPy." },
      { q: "How can I make it faster?", a: "Apply each single-qubit gate by reshaping the state vector, which avoids building a 2ⁿ by 2ⁿ matrix." },
    ],
    related: ["porter-thomas-and-anti-concentration", "finite-samples-and-statistics", "what-random-circuit-sampling-is"],
  },
  {
    slug: "check-the-rcs-lab",
    title: "Checking every number against Qiskit, NumPy and SciPy",
    summary: "Two scripts, one that runs the lab’s own engine and one that rebuilds the circuits and the noise in Qiskit, what agreed to the last digit, what agreed within sampling noise, and the few figures that changed.",
    minutes: 10,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from a short TypeScript engine that runs in your browser. It writes out the three square-root gates by hand, applies them and the CZ gates to a state vector with its own bit arithmetic, inserts random Pauli errors from its own seeded generator, and estimates the noisy distribution by averaging 150 random error patterns. None of that would crash if it were wrong. A sign slip in √W, a qubit order reversed or a CZ on the wrong pair would still give smooth, plausible statistics, and every table on the page would inherit the mistake. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab’s own engine with the TypeScript compiler and runs it outside the browser. It prints the gate counts, the depth table with the spread between circuits, the histogram of one ten-qubit circuit, the noise table and the same numbers circuit by circuit with the spread of single noisy runs, the shortcut table, the sampling statistics with their seeds, the memory figures, and three fixed circuits with all their output probabilities. It writes these to a file called lab.json.",
          "The second script, check_python.py, reads that file and recomputes what it can another way. The three gates are computed as principal matrix square roots with SciPy’s sqrtm, not copied from the lab. The fixed circuits are rebuilt in Qiskit and simulated with its Statevector. The noise is built as Kraus channels, one Pauli channel for each one-qubit gate and a fifteen-Pauli channel for each CZ, and applied to Qiskit density matrices, which gives the exact average over all error patterns instead of an estimate from 150 of them. Haar-random states drawn with NumPy test the Porter-Thomas moments, and the sampling spreads are compared with what the exponential distribution predicts.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: [
          "The script compiles two engine files, the circuit code and the helper file with the seeded generator, and imports them as ordinary JavaScript. It calls the same functions that the tabs and tables call, with the same seeds. It runs in about a second.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The Python script imports nothing from the lab. It reads the lab’s numbers from lab.json only to compare them, and stops at the first disagreement beyond its tolerance. It needs Qiskit, NumPy and SciPy and runs in a few seconds.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script. The tolerances are written next to each comparison." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed exactly",
        list: [
          "The gates and the circuits. With gates from SciPy’s matrix square roots, Qiskit gives the same 32, 64 and 256 output probabilities as the lab for three fixed circuits of five, six and eight qubits, to about 2 × 10⁻¹⁵. That tests the gates, the qubit order, which pairs get a CZ, and the alternation between layers.",
          "The tables. The depth, noise and shortcut tables, rerun from the engine, reproduce every value printed in the guides: N·Σp² of exactly 1 at one layer, 2.111 at twelve and 2.016 at twenty, the products 0.692 and 0.178, the shortcut scores 1.10, 0.42 and 0.075, and the cut at 0.031.",
          "The arithmetic. The invented 400-gate example gives 0.0271, 53 qubits need 144 petabytes for a state vector, and a five-standard-error measurement of a score of 0.002 needs about 6.25 million samples.",
        ],
      },
      {
        h: "What agreed within noise",
        p: [
          "The noise column of the table is an estimate. For each circuit the lab averages 150 random error patterns, and a single pattern’s score varies by about 0.4 to 0.55, so each circuit’s estimate has a standard error of 0.03 to 0.045. Qiskit’s density matrices give the exact average. For the six comparisons, three circuits at a CZ error of 0.6 per cent and three at 3 per cent, the lab’s estimate is within 1.3 standard errors of the exact value every time. Averaged over the three circuits the exact scores are 0.828 and 0.246, against the table’s 0.853 and 0.263. In every case the exact score is above the product-of-fidelities prediction, so the guide’s conclusion, that the product is too pessimistic at this size, holds with the exact numbers too.",
          "Haar-random states give N·Σp² of 1.993 for eight qubits and 1.997 for ten, against 2N/(N + 1), and an entropy deficit of 0.421 and 0.422 against 1 − γ = 0.423. The lab’s circuits at depth 20 come within the scatter of these.",
          "The sampling spreads follow the exponential argument of the statistics guide. For a uniform sampler each term N·p is exponential with standard deviation one, so the score should scatter by 1/√M: 0.10, 0.032 and 0.010 for 100, 1,000 and 10,000 samples. The lab gives 0.135, 0.030 and 0.009 from 20 repeats each. For a perfect sampler on a fully scrambled circuit the terms follow a size-biased exponential with standard deviation √2, giving 0.141, 0.045 and 0.014. The lab’s twelve-layer circuit gives 0.116, 0.048 and 0.010.",
        ],
      },
      {
        h: "What changed as a result",
        list: [
          "The uniform sampler. The guides gave a mean of −0.02 with a spread of 0.10 at 100 samples, from a seed that was not recorded. A recorded run gives 0.020 with 0.135 at 100 samples and −0.010 with 0.030 at 1,000, and the guides now give these.",
          "The ten-qubit averages. A recorded run of 30 circuits gives 2.021 and an entropy deficit of 0.4287, against 2.023 and 0.4267 before. The guides now give the recorded values.",
          "The histogram. The guide described the bars as near 0.9 and 0.135, which are values of the curve. The tab’s first ten-qubit circuit gives 0.97 and 0.11, and the guide now says so.",
          "The noise table. The guides now say that its measured column is an estimate from 150 runs, and give the exact values beside it.",
          "Sources. Every statement that cited the 2019 experiment or later work without opening it now gives what the paper says, such as the measured score of 2.24 × 10⁻³ and the error rates.",
        ],
        callout: "Qiskit reproduces the lab’s circuits exactly, and its exact noise channel confirms the lab’s 150-run estimates within their statistical error.",
      },
    ],
    tryIt: [
      { label: "Lab, XEB tab: compare one run with the noise table", href: "/random-circuit-sampling-lab" },
      { label: "Guide: Noise and the product of fidelities", href: "/random-circuit-sampling-lab#noise-and-the-product-of-fidelities" },
    ],
    faq: [
      { q: "Why compute the gates with sqrtm?", a: "So that the gates in the check do not come from the lab. SciPy’s principal square root of X, Y and W is computed numerically and gives the same circuits only if the lab’s hand-written entries are right." },
      { q: "Why not run the noisy circuits with 150 random errors in Qiskit too?", a: "Because the exact density matrix gives the limit those runs estimate, with no sampling error, which is a stronger comparison." },
      { q: "Does the lab’s qubit order match Qiskit’s?", a: "No. The lab puts qubit 0 on the left of a bit string and Qiskit on the right, so the check maps lab qubit q to Qiskit qubit n − 1 − q." },
    ],
    related: ["noise-and-the-product-of-fidelities", "finite-samples-and-statistics", "what-the-sources-say-about-random-circuit-sampling"],
  },
  {
    slug: "what-the-sources-say-about-random-circuit-sampling",
    title: "What the sources say about random circuit sampling",
    summary: "The seven papers behind this page, which were opened and read: what each one reports, which number or claim on the page it supports, and what the lab does not reproduce.",
    minutes: 8,
    sections: [
      {
        h: "How the sources were used",
        p: [
          "An earlier version of this page cited several papers without opening them and said so in many places. For this version each source was opened, and the list at the foot of the page says how much of each was read: the full text of the 2019 experiment, and the abstracts or opening sections of the others. A number or claim is attributed to a paper only where it appears in what was read. The tables are the lab’s own, checked as the previous part describes.",
        ],
      },
      {
        h: "The proposal",
        p: [
          "Boixo and colleagues introduced cross entropy as a benchmark of quantum circuits that approximates the circuit fidelity, proposed extrapolating it beyond classically simulable sizes and comparing it with theoretical fidelity estimates as a practical supremacy test, and argued that supremacy could be reached with about fifty superconducting qubits. They simulated circuits of up to 42 qubits. They describe the output probabilities of chaotic random circuits as approaching the exponential form N e^(−Np), known as Porter-Thomas, which is where the name used on this page comes from.",
          "Bouland, Fefferman, Nirkhe and Vazirani showed that computing output probabilities of typical random circuits is as hard as in the worst case, which is #P-hard, using the polynomial structure of the amplitudes. They note that known results imply anti-concentration for random circuit sampling, and describe it as the first supremacy proposal to combine average-case hardness with anti-concentration.",
        ],
      },
      {
        h: "The 2019 experiment",
        p: [
          "Arute and colleagues used a processor with programmable superconducting qubits to create states on 53 qubits. They report that the processor sampled one circuit instance a million times in about 200 seconds, and estimated that a state-of-the-art supercomputer would need about 10,000 years for the same task. Their score is the linear cross-entropy fidelity, F_XEB = 2ⁿ⟨P(xᵢ)⟩ − 1, the formula this page uses.",
          "The single-qubit gates were chosen at random from √X, √Y and √W, as in the lab, and the typical two-qubit gate was a full iSWAP with one sixth of a full CZ, where the lab uses a plain CZ. With all qubits operating together they report an average two-qubit Pauli error of 0.62 per cent, a single-qubit error of 0.16 per cent and a readout error of 3.8 per cent. They state that the system fidelity is well predicted by a simple model, the product of the error-free probabilities of all gates and measurements.",
          "To check the largest circuits they used patch circuits, split into two halves that do not interact, and elided circuits, with only a fraction of the two-qubit gates on a slice removed, so that some entanglement remains. For 53 qubits and 20 cycles of elided circuits they report F_XEB = (2.24 ± 0.21) × 10⁻³, from 30 million samples over ten circuit instances, and conclude that the fidelity is above 0.1 per cent with five-standard-deviation confidence.",
        ],
      },
      {
        h: "The classical response",
        p: [
          "Pednault, Gunnels, Nannicini, Horesh and Wisnieff argued that 53- and 54-qubit Sycamore circuits could be simulated with high fidelity to arbitrary depth in a matter of days on the Summit supercomputer, outputting all amplitudes, by using secondary storage.",
          "Aharonov, Gao, Landau, Liu and Vazirani gave a classical algorithm that runs in polynomial time and samples from the output of a noisy random circuit to within inverse-polynomial total variation distance, in the anti-concentration regime with a constant noise rate per gate. They argue that this is strong evidence that noisy random circuit sampling cannot support a scalable experimental violation of the extended Church-Turing thesis, and they note that the algorithm is not practical as formulated and does not address finite-size experiments.",
          "Tindall, Fishman, Stoudenmire and Sels simulated IBM’s 127-qubit kicked Ising experiment, a different experiment from random circuit sampling, with a tensor network contracted by belief propagation, and report results more accurate than the hardware. It shows how quickly a hard-looking quantum result can meet a good classical method.",
        ],
      },
      {
        h: "Newer experiments",
        p: [
          "Morvan and colleagues reported random circuit sampling on 67 qubits with 32 cycles, which they state is beyond existing classical supercomputers even with noise taken into account. They describe two phase transitions, one in the number of cycles, linked to anti-concentration, and one controlled by the error per cycle. Only the abstract was read, so the page quotes no score from it.",
        ],
      },
      {
        h: "What the lab does not reproduce",
        list: [
          "The layout. The lab is a chain of up to twelve qubits. The experiments use a two-dimensional array, which generates much more entanglement and is much harder to simulate.",
          "The gate. The lab uses CZ. The 2019 experiment’s gate was close to an iSWAP with a partial CZ.",
          "Readout error, crosstalk and leakage. The lab has only Pauli errors after gates.",
          "The scale. Nothing at twelve qubits says anything about classical hardness at 53 or 67.",
        ],
        callout: "Seven sources, all opened: Boixo and Bouland for the proposal, Arute for the 2019 experiment and its numbers, Pednault, Aharonov and Tindall for the classical side, and Morvan for a newer experiment.",
      },
    ],
    tryIt: [
      { label: "Research page: the 2019 experiment", href: "/research/arute-quantum-supremacy-2019" },
      { label: "Research page: the noisy-circuit algorithm", href: "/research/aharonov-noisy-random-circuit-sampling-2023" },
    ],
    faq: [
      { q: "What score did the 2019 experiment report?", a: "(2.24 ± 0.21) × 10⁻³ for its largest verified circuits, 53 qubits and 20 cycles with some gates elided, from 30 million samples." },
      { q: "Was the original Porter and Thomas paper opened?", a: "No. The name comes through Boixo and colleagues, who use it for the exponential form of the output probabilities." },
      { q: "Does the 2023 algorithm break the 2019 experiment?", a: "Its authors say it does not address finite-size experiments and is not practical as formulated. It is an argument about scaling at constant noise." },
    ],
    related: ["check-the-rcs-lab", "what-supremacy-claims-do-and-do-not-show", "classical-simulation-and-spoofing"],
  },
];
