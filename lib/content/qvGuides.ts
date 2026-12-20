import type { Reference } from "@/lib/content/gatesGuide";

export const QV_REVIEWED = "19 December 2026";

export type QvSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "model" | "noise" | "stats" | "scale";
};

export type QvGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: QvSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "A. W. Cross, L. S. Bishop, S. Sheldon, P. D. Nation and J. M. Gambetta, “Validating quantum computers using randomized model circuits,” Physical Review A 100, 032328 (2019), arXiv:1811.12926", url: "https://arxiv.org/abs/1811.12926", note: "Read the paper and its appendix. Defines the model circuits (random permutations, Haar-random SU(4) blocks), heavy outputs above the median with ideal probability approaching (1 + ln 2)/2 ≈ 0.85, log₂ V_Q as the m maximising min(m, d(m)), and in equation 32 the worst-case pass test with z = 2, a 97.5 per cent one-sided interval, needing at least 100 circuits. Measured volumes up to 16 on transmon devices. This site also has a research page on it." },
  { label: "S. Aaronson and L. Chen, “Complexity-theoretic foundations of quantum supremacy experiments,” arXiv:1612.05903", url: "https://arxiv.org/abs/1612.05903", note: "Read the definition of the heavy output generation problem: produce outputs at least two thirds of which have greater than the median probability. A footnote gives (1 + ln 2)/2 ≈ 0.847 for an ideal device, assuming exponentially distributed probabilities." },
  { label: "C. H. Baldwin, K. Mayer, N. C. Brown, C. Ryan-Anderson and D. Hayes, “Re-examining the quantum volume test: ideal distributions, compiler optimizations, confidence intervals, and scalable resource estimations,” Quantum 6, 707 (2022), arXiv:2110.14808", url: "https://arxiv.org/abs/2110.14808", note: "Read the abstract. The original interval falls short of its coverage for single-shot experiments and exceeds it for typical shot counts. A new construction reaches the intended coverage with fewer circuits. Also studies small-size ideal distributions, compiler optimisations and estimating the expected heavy output probability." },
  { label: "R. Blume-Kohout and K. C. Young, “A volumetric framework for quantum computer benchmarks,” Quantum 4, 362 (2020), arXiv:1904.05546", url: "https://arxiv.org/abs/1904.05546", note: "Read the abstract. Volumetric benchmarks generalise the quantum volume benchmark, which uses square circuits, by uncoupling depth and width to study time and space trade-offs." },
  { label: "F. Vatan and C. Williams, “Optimal quantum circuits for general two-qubit gates,” Physical Review A 69, 032315 (2004), arXiv:quant-ph/0308006", url: "https://arxiv.org/abs/quant-ph/0308006", note: "Read the abstract. A general two-qubit gate needs at most three CNOT gates and fifteen elementary one-qubit gates. A purely real one needs at most two CNOTs and twelve one-qubit gates." },
];

const DEMO = `import numpy as np
from scipy.stats import unitary_group

n, D = 4, 16
I2 = np.eye(2); X = np.array([[0, 1], [1, 0]], complex)
Y = np.array([[0, -1j], [1j, 0]]); Z = np.diag([1.0, -1.0]).astype(complex)
PAULI2 = [np.kron(a, b) for a in (I2, X, Y, Z) for b in (I2, X, Y, Z)]  # 16 two-qubit Paulis

def apply_pair(t, M, a, b, shift):
    # t has 2n axes (row bits then column bits); M acts on axes a, b (+shift for columns)
    M4 = M.reshape(2, 2, 2, 2)
    t = np.tensordot(M4, t, axes=([2, 3], [a + shift, b + shift]))
    return np.moveaxis(t, [0, 1], [a + shift, b + shift])

def evolve(circ, q):
    rho = np.zeros((2,) * (2 * n), complex); rho[(0,) * (2 * n)] = 1
    for layer in circ:
        for (a, b, U) in layer:
            rho = apply_pair(rho, U, a, b, 0)
            rho = apply_pair(rho, U.conj(), a, b, n)
            if q > 0:
                new = (1 - q) * rho
                for P in PAULI2:
                    t = apply_pair(rho, P, a, b, 0)
                    t = apply_pair(t, P.conj(), a, b, n)
                    new = new + (q / 16) * t
                rho = new
    m = rho.reshape(D, D)
    return np.real(np.diag(m))

def model_circuit(rng):
    circ = []
    for _ in range(n):
        perm = rng.permutation(n)
        circ.append([(int(perm[2 * k]), int(perm[2 * k + 1]), unitary_group.rvs(4, random_state=rng)) for k in range(n // 2)])
    return circ

def heavy_weight(pn, pi):
    return pn[pi > np.median(pi)].sum()

rng = np.random.default_rng(2)
ideal = []
circs = [model_circuit(rng) for _ in range(300)]
for c in circs:
    p = evolve(c, 0.0)
    ideal.append(heavy_weight(p, p))
print("n = 4, 300 circuits, ideal heavy output probability %.4f" % np.mean(ideal))

r = 0.05
q = 4 * r / 3
Fe = (1 - q) + q / 16                      # weight of the identity Pauli in the channel
print("average infidelity of the pair channel %.4f (input r = %.2f)" % (1 - (4 * Fe + 1) / 5, r))
noisy = []
for c in circs[:40]:
    pi = evolve(c, 0.0); pn = evolve(c, q)
    noisy.append(heavy_weight(pn, pi))
print("n = 4, r = %.2f, 40 circuits, noisy heavy output probability %.4f" % (r, np.mean(noisy)))

rng2 = np.random.default_rng(5)
N, S = 50, 100
hs = []
for c in circs[:N]:
    pi = evolve(c, 0.0); pn = evolve(c, 4 * 0.075 / 3)
    hs.append(rng2.binomial(S, heavy_weight(pn, pi)))
h = sum(hs) / (N * S); sig = np.sqrt(h * (1 - h) / (N * S))
print("r = 0.075, N = %d, S = %d: h = %.4f, sigma = %.4f, lower bound = %.4f, pass = %s" % (N, S, h, sig, h - 2 * sig, h - 2 * sig > 2 / 3))
`;

const OUT = `n = 4, 300 circuits, ideal heavy output probability 0.8432
average infidelity of the pair channel 0.0500 (input r = 0.05)
n = 4, r = 0.05, 40 circuits, noisy heavy output probability 0.7242
r = 0.075, N = 50, S = 100: h = 0.6930, sigma = 0.0065, lower bound = 0.6800, pass = True`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const m of ["qv"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${m}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "\\.\\/(\\w+)"/g, 'from "./$1.mjs"');
  fs.writeFileSync(\`_chk/\${m}.mjs\`, src);
}
const Q = await import(process.cwd() + "/_chk/qv.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
const f = (x, d = 3) => x.toFixed(d);
const sd = (a) => { const m = a.reduce((s, x) => s + x, 0) / a.length; return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)); };
console.log("blocks n=2..7:", [2, 3, 4, 5, 6, 7].map((n) => Q.blocksFor(n)).join(" "), "| PT", f(Q.PT_HEAVY, 4));
console.log("== Model table (seed 9)");
lab.model = [[2, 1000], [3, 600], [4, 300], [5, 200]].map(([n, N]) => { const m = Q.meanHop(n, N, 9, 0, 0); return [n, N, m.ideal, sd(m.per), sd(m.per.slice(0, 200))]; });
for (const r of lab.model) console.log("n", r[0], "N", r[1], "ideal", f(r[2]), "sd all", f(r[3]), "sd first 200", f(r[4]));
console.log("== Noise table (seed 11, 40 circuits)");
const NR = [0.005, 0.02, 0.05, 0.1];
lab.noise = [2, 3, 4, 5].map((n) => { const s = Q.sweepHop(n, 40, 11, NR.map(Q.qFromInfidelity), 0); return [n, s.ideal, s.noisy, s.per.map(sd)]; });
for (const r of lab.noise) console.log("n", r[0], "ideal", f(r[1]), "noisy", r[2].map((x) => f(x)).join(" "), "sd", r[3].map((x) => f(x)).join(" "));
console.log("== Scale table (seed 11): exact and estimate");
lab.scale = [3, 4, 5].map((n) => { const s = Q.sweepHop(n, 40, 11, [0.02, 0.05].map(Q.qFromInfidelity), 0); return [n, Q.blocksFor(n), s.noisy, [0.02, 0.05].map((r) => Q.hopEstimate(s.ideal, Q.qFromInfidelity(r), Q.blocksFor(n)))]; });
for (const r of lab.scale) console.log("n", r[0], "G", r[1], "exact", r[2].map((x) => f(x)).join(" "), "est", r[3].map((x) => f(x)).join(" "));
console.log("== Stats table (seed 13)");
const pl100 = Q.publishedLevel(100), pl200 = Q.publishedLevel(200);
console.log("published level 100:", f(pl100, 4), "200:", f(pl200, 4), "| lab level 10k shots:", f(2 / 3 + 2 * Math.sqrt((2 / 9) / 10000), 4));
lab.levels = { pl100, pl200 };
lab.stats = [2, 3, 4, 5].map((n) => [n, Q.crossingR(n, 40, 13, 2 / 3, 0), Q.crossingR(n, 40, 13, 2 / 3 + 2 * Math.sqrt((2 / 9) / 10000), 0), Q.crossingR(n, 40, 13, pl200, 0), Q.crossingR(n, 40, 13, pl100, 0)]);
for (const r of lab.stats) console.log("n", r[0], "2/3 at", f(r[1], 4), "lab", f(r[2], 4), "pub200", f(r[3], 4), "pub100", f(r[4], 4));
for (const sd6 of [7, 13]) console.log("n=6 2/3 crossing, 12 circuits, seed", sd6, f(Q.crossingR(6, 12, sd6, 2 / 3, 0), 4));
console.log("== Spread at r = 0.05 over 200 circuits (seed 9)");
lab.spread05 = [3, 4, 5].map((n) => { const s = Q.sweepHop(n, 200, 9, [Q.qFromInfidelity(0.05)], 0); return [n, sd(s.per[0]), s.noisy[0]]; });
for (const r of lab.spread05) console.log("n", r[0], "sd", f(r[1]), "mean", f(r[2]));
console.log("== Readout, n = 4, 200 circuits (seed 9)");
lab.readout = [];
for (const r of [0, 0.02]) { const row = [r]; for (const e of [0, 0.02, 0.05]) row.push(Q.sweepHop(4, 200, 9, [Q.qFromInfidelity(r)], e).noisy[0]); lab.readout.push(row); console.log("r", r, row.slice(1).map((x) => f(x)).join(" ")); }
const id = lab.readout[0][1]; console.log("kept excess e=.02", f((lab.readout[0][2] - 0.5) / (id - 0.5)), "e=.05", f((lab.readout[0][3] - 0.5) / (id - 0.5)), "(1-e)^4", f(0.98 ** 4), f(0.95 ** 4));
console.log("== Repeated experiments: n=4, 50 fresh circuits x 100 shots, 60 reps");
lab.reps = [];
for (const r of [0.06, 0.075, 0.09]) {
  const q = Q.qFromInfidelity(r), fr = [];
  let passLab = 0, passPub = 0;
  for (let rep = 0; rep < 60; rep++) {
    const rand = Q.mulberry32(5000 + rep);
    let k = 0;
    for (let c = 0; c < 50; c++) { const h = Q.circuitHop(4, 700000 + rep * 50 + c, q, 0).noisy; k += Q.sampleHeavy(h, 100, rand); }
    const h = k / 5000; fr.push(h);
    if (Q.passTest(h, 5000).pass) passLab++;
    if (Q.passTestPublished(h, 50).pass) passPub++;
  }
  const m = fr.reduce((s, x) => s + x, 0) / 60;
  lab.reps.push([r, m, sd(fr), Math.sqrt(m * (1 - m) / 5000), passLab / 60, passPub / 60]);
  console.log("r", r, "mean", f(m, 4), "sd", f(sd(fr), 4), "binomial", f(Math.sqrt(m * (1 - m) / 5000), 4), "pass lab", f(100 * passLab / 60, 0) + "%", "pass published(50)", f(100 * passPub / 60, 0) + "%");
}
console.log("== Ladder (Scale tab: 30 circuits, 12 for n=6, seed 7; N=40, S=200)");
lab.ladder = [];
for (const r of [0.02, 0.05, 0.08]) {
  const q = Q.qFromInfidelity(r), rows = [2, 3, 4, 5, 6].map((n) => { const h = Q.sweepHop(n, n === 6 ? 12 : 30, 7, [q], 0).noisy[0]; return [n, h, Q.passTest(h, 40 * 200).pass, Q.passTestPublished(h, 40).pass, Q.passTestPublished(h, 200).pass]; });
  let b = 0; for (const x of rows) { if (x[2]) b = x[0]; else break; }
  let bp = 0; for (const x of rows) { if (x[4]) bp = x[0]; else break; }
  lab.ladder.push([r, rows, b, bp]);
  console.log("r", r, rows.map((x) => \`n\${x[0]} \${f(x[1])} \${x[2] ? "P" : "F"}/\${x[4] ? "P" : "F"}\`).join(" | "), "best lab", b, "best published(200)", bp);
}
console.log("== Worked examples of the pass test");
for (const [h, NS] of [[0.75, 10000], [0.7, 10000], [0.675, 10000], [0.675, 1e6]]) { const t = Q.passTest(h, NS); console.log("lab h", h, "shots", NS, "sigma", f(t.sigma, 5), "lower", f(t.lower, 4), t.pass); }
for (const [h, N] of [[0.7, 100], [0.7, 200], [0.75, 200], [0.693, 50]]) { const t = Q.passTestPublished(h, N); console.log("published h", h, "circuits", N, "sigma", f(t.sigma, 4), "lower", f(t.lower, 4), t.pass); }
console.log("margin at 2/3, 10k shots:", f(2 * Math.sqrt((2 / 9) / 10000), 4), "1e6:", f(2 * Math.sqrt((2 / 9) / 1e6), 5));
console.log("== Fixed circuits for the Qiskit check");
lab.fixed = [];
for (const [n, seed, q, e] of [[3, 31, 0.3, 0.02], [4, 4242, 0.3, 0.02], [5, 77, 0.1, 0.01]]) {
  const c = Q.modelCircuit(n, seed);
  lab.fixed.push({ n, seed, q, e, layers: c.layers, ideal: Q.idealProbs(c), noisy: Q.noisyProbs(c, q, e) });
}
console.log("written", lab.fixed.length, "fixed circuits");
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `blocks n=2..7: 2 3 8 10 18 21 | PT 0.8466
== Model table (seed 9)
n 2 N 1000 ideal 0.788 sd all 0.098 sd first 200 0.099
n 3 N 600 ideal 0.846 sd all 0.087 sd first 200 0.086
n 4 N 300 ideal 0.844 sd all 0.049 sd first 200 0.050
n 5 N 200 ideal 0.860 sd all 0.040 sd first 200 0.040
== Noise table (seed 11, 40 circuits)
n 2 ideal 0.804 noisy 0.800 0.788 0.765 0.729 sd 0.107 0.102 0.094 0.081
n 3 ideal 0.836 noisy 0.831 0.816 0.788 0.745 sd 0.071 0.069 0.067 0.065
n 4 ideal 0.848 noisy 0.834 0.796 0.732 0.652 sd 0.050 0.047 0.042 0.035
n 5 ideal 0.846 noisy 0.830 0.785 0.713 0.630 sd 0.035 0.033 0.030 0.026
== Scale table (seed 11): exact and estimate
n 3 G 3 exact 0.816 0.788 est 0.810 0.773
n 4 G 8 exact 0.796 0.732 est 0.780 0.700
n 5 G 10 exact 0.785 0.713 est 0.764 0.674
== Stats table (seed 13)
published level 100: 0.7529 200: 0.7295 | lab level 10k shots: 0.6761
n 2 2/3 at 0.1684 lab 0.1522 pub200 0.0676 pub100 0.0335
n 3 2/3 at 0.2609 lab 0.2414 pub200 0.1475 pub100 0.1127
n 4 2/3 at 0.0850 lab 0.0789 pub200 0.0486 pub100 0.0374
n 5 2/3 at 0.0795 lab 0.0738 pub200 0.0461 pub100 0.0359
n=6 2/3 crossing, 12 circuits, seed 7 0.0375
n=6 2/3 crossing, 12 circuits, seed 13 0.0449
== Spread at r = 0.05 over 200 circuits (seed 9)
n 3 sd 0.089 mean 0.800
n 4 sd 0.042 mean 0.725
n 5 sd 0.041 mean 0.729
== Readout, n = 4, 200 circuits (seed 9)
r 0 0.843 0.816 0.778
r 0.02 0.791 0.768 0.736
kept excess e=.02 0.921 e=.05 0.810 (1-e)^4 0.922 0.815
== Repeated experiments: n=4, 50 fresh circuits x 100 shots, 60 reps
r 0.06 mean 0.7048 sd 0.0076 binomial 0.0065 pass lab 100% pass published(50) 0%
r 0.075 mean 0.6798 sd 0.0075 binomial 0.0066 pass lab 52% pass published(50) 0%
r 0.09 mean 0.6576 sd 0.0077 binomial 0.0067 pass lab 0% pass published(50) 0%
== Ladder (Scale tab: 30 circuits, 12 for n=6, seed 7; N=40, S=200)
r 0.02 n2 0.758 P/P | n3 0.811 P/P | n4 0.783 P/P | n5 0.799 P/P | n6 0.732 P/P best lab 6 best published(200) 6
r 0.05 n2 0.737 P/P | n3 0.785 P/P | n4 0.723 P/F | n5 0.726 P/F | n6 0.632 F/F best lab 5 best published(200) 3
r 0.08 n2 0.717 P/F | n3 0.760 P/P | n4 0.674 F/F | n5 0.670 F/F | n6 0.575 F/F best lab 3 best published(200) 0
== Worked examples of the pass test
lab h 0.75 shots 10000 sigma 0.00433 lower 0.7413 true
lab h 0.7 shots 10000 sigma 0.00458 lower 0.6908 true
lab h 0.675 shots 10000 sigma 0.00468 lower 0.6656 false
lab h 0.675 shots 1000000 sigma 0.00047 lower 0.6741 true
published h 0.7 circuits 100 sigma 0.0458 lower 0.6083 false
published h 0.7 circuits 200 sigma 0.0324 lower 0.6352 false
published h 0.75 circuits 200 sigma 0.0306 lower 0.6888 true
published h 0.693 circuits 50 sigma 0.0652 lower 0.5625 false
margin at 2/3, 10k shots: 0.0094 1e6: 0.00094
== Fixed circuits for the Qiskit check
written 3 fixed circuits`;

const CHECK_PY = `# Independent check of the quantum volume lab with Qiskit, NumPy and SciPy.
import json, math, sys
import numpy as np
from scipy.stats import unitary_group
from qiskit import QuantumCircuit
from qiskit.circuit.library import UnitaryGate
from qiskit.quantum_info import DensityMatrix, Statevector, Operator, SuperOp, Kraus, average_gate_fidelity
lab = json.load(open(sys.argv[1]))
worst = 0.0
def cmp(name, a, b, tol):
    global worst
    d = abs(a - b); worst = max(worst, d) if tol <= 1e-9 else worst
    print(f"{name}: {a:.10g} vs {b:.10g} diff {d:.2e} {'OK' if d <= tol else 'FAIL'}"); assert d <= tol, name

PAULI = [np.eye(2), np.array([[0, 1], [1, 0]]), np.array([[0, -1j], [1j, 0]]), np.diag([1, -1])]
def pair_depol(q):
    """Two-qubit depolarizing channel built from the 16 Pauli products, as Kraus operators."""
    ks = [math.sqrt(1 - q + q / 16) * np.eye(4)]
    for i in range(4):
        for j in range(4):
            if i or j: ks.append(math.sqrt(q / 16) * np.kron(PAULI[i], PAULI[j]))
    return Kraus(ks)

print("== r = 3q/4 from Qiskit's average gate fidelity")
for r in (0.005, 0.02, 0.05, 0.1):
    q = 4 * r / 3
    cmp(f"r = {r}", 1 - average_gate_fidelity(pair_depol(q)), r, 1e-12)

def lab_unitary(b):
    """The lab stores U row-major in the pair basis 2*bit(b) + bit(a). Qiskit's little-endian order on [a, b] uses the same index."""
    return np.array(b["re"]).reshape(4, 4) + 1j * np.array(b["im"]).reshape(4, 4)

print("== Fixed circuits: full output distributions from Qiskit density matrices")
for fc in lab["fixed"]:
    n, q, e = fc["n"], fc["q"], fc["e"]
    for blk in (b for L in fc["layers"] for b in L):
        U = lab_unitary(blk); assert np.allclose(U.conj().T @ U, np.eye(4), atol=1e-12)
    qc = QuantumCircuit(n)
    for L in fc["layers"]:
        for b in L: qc.append(UnitaryGate(lab_unitary(b), check_input=False), [b["a"], b["b"]])
    ideal = Statevector(qc).probabilities()
    dev = max(abs(ideal - np.array(fc["ideal"])))
    cmp(f"n={n} seed {fc['seed']} ideal distribution, max abs diff", dev, 0, 1e-12)
    rho = DensityMatrix.from_label("0" * n)
    ch = pair_depol(q)
    for L in fc["layers"]:
        for b in L:
            rho = rho.evolve(Operator(lab_unitary(b)), [b["a"], b["b"]])
            rho = rho.evolve(ch, [b["a"], b["b"]])
    p = np.real(np.diag(rho.data))
    for k in range(n):  # independent readout flips on each qubit
        flipped = np.empty_like(p)
        for i in range(2 ** n): flipped[i ^ (1 << k)] = p[i]
        p = (1 - e) * p + e * flipped
    dev = max(abs(p - np.array(fc["noisy"])))
    cmp(f"n={n} seed {fc['seed']} noisy distribution (q={q}, e={e}), max abs diff", dev, 0, 1e-12)
    md = np.median(ideal); hs = ideal > md
    print(f"   heavy weight ideal {ideal[hs].sum():.6f}, noisy {p[hs].sum():.6f}, heavy outputs {hs.sum()} of {2 ** n}")

print("== Heavy output probability of random states (NumPy), against (1 + ln 2)/2")
rng = np.random.default_rng(12)
for dim in (4, 8, 16, 32, 64):
    v = rng.normal(size=(20000, dim)) + 1j * rng.normal(size=(20000, dim))
    pr = np.abs(v) ** 2; pr /= pr.sum(axis=1, keepdims=True)
    hw = np.array([row[row > np.median(row)].sum() for row in pr])
    print(f"dim {dim}: mean {hw.mean():.4f} +- {hw.std(ddof=1) / math.sqrt(len(hw)):.4f}")
print("(1 + ln 2)/2 =", round((1 + math.log(2)) / 2, 4))

print("== Independent model circuits with SciPy's Haar unitaries (means agree within sampling error)")
def model(n, rng):
    qc = QuantumCircuit(n)
    for _ in range(n):
        perm = rng.permutation(n)
        for k in range(n // 2): qc.append(UnitaryGate(unitary_group.rvs(4, random_state=rng)), [int(perm[2 * k]), int(perm[2 * k + 1])])
    return qc
rng = np.random.default_rng(3)
for n, N, row in [(2, 1000, lab["model"][0]), (3, 600, lab["model"][1]), (4, 300, lab["model"][2]), (5, 200, lab["model"][3])]:
    hw = []
    for _ in range(N):
        p = Statevector(model(n, rng)).probabilities(); hw.append(p[p > np.median(p)].sum())
    hw = np.array(hw); se = math.hypot(hw.std(ddof=1) / math.sqrt(N), row[3] / math.sqrt(row[1]))
    z = (hw.mean() - row[2]) / se
    print(f"n={n}: Qiskit/SciPy {hw.mean():.4f}, lab {row[2]:.4f}, sd {hw.std(ddof=1):.3f} vs lab {row[3]:.3f}, z {z:.2f}"); assert abs(z) < 3.5

print("== Noisy means at r = 0.05, 40 independent circuits per size, Qiskit density matrices")
rng = np.random.default_rng(4)
ch = pair_depol(4 * 0.05 / 3)
for n, row in zip((3, 4, 5), lab["noise"][1:]):
    hw = []
    for _ in range(40):
        qc = model(n, rng); ideal = Statevector(qc).probabilities(); hs = ideal > np.median(ideal)
        rho = DensityMatrix.from_label("0" * n)
        for inst in qc.data:
            idx = [qc.find_bit(x).index for x in inst.qubits]
            rho = rho.evolve(Operator(inst.operation), idx); rho = rho.evolve(ch, idx)
        hw.append(np.real(np.diag(rho.data))[hs].sum())
    hw = np.array(hw); se = math.hypot(hw.std(ddof=1), row[3][2]) / math.sqrt(40)
    z = (hw.mean() - row[2][2]) / se
    print(f"n={n}: Qiskit {hw.mean():.4f}, lab {row[2][2]:.4f}, z {z:.2f}"); assert abs(z) < 3.5

print("== The published pass test, eq. 32 of Cross et al., in counts and divided through")
for h, nc, ns in [(0.7, 100, 100), (0.7, 200, 500), (0.75, 200, 100), (0.693, 50, 100)]:
    nh = h * nc * ns
    eq32 = (nh - 2 * math.sqrt(nh * (ns - nh / nc))) / (nc * ns)
    cmp(f"h={h}, n_c={nc}, n_s={ns}: eq. 32 vs h - 2 sqrt(h(1-h)/n_c)", eq32, h - 2 * math.sqrt(h * (1 - h) / nc), 1e-12)
for nc, lv in [(100, lab["levels"]["pl100"]), (200, lab["levels"]["pl200"])]:
    # solve h - 2 sqrt(h(1-h)/nc) = 2/3 as a quadratic: (h - 2/3)^2 = 4 h (1 - h)/nc
    a = 1 + 4 / nc; b = -(4 / 3 + 4 / nc); c = 4 / 9
    root = (-b + math.sqrt(b * b - 4 * a * c)) / (2 * a)
    cmp(f"level needed with {nc} circuits", lv, root, 1e-9)
print("max abs difference on exact comparisons:", f"{worst:.2e}")
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `== r = 3q/4 from Qiskit's average gate fidelity
r = 0.005: 0.005 vs 0.005 diff 1.15e-16 OK
r = 0.02: 0.02 vs 0.02 diff 9.37e-17 OK
r = 0.05: 0.05 vs 0.05 diff 4.16e-17 OK
r = 0.1: 0.1 vs 0.1 diff 2.78e-17 OK
== Fixed circuits: full output distributions from Qiskit density matrices
n=3 seed 31 ideal distribution, max abs diff: 5.551115123e-17 vs 0 diff 5.55e-17 OK
n=3 seed 31 noisy distribution (q=0.3, e=0.02), max abs diff: 8.326672685e-17 vs 0 diff 8.33e-17 OK
   heavy weight ideal 0.818061, noisy 0.646283, heavy outputs 4 of 8
n=4 seed 4242 ideal distribution, max abs diff: 8.326672685e-17 vs 0 diff 8.33e-17 OK
n=4 seed 4242 noisy distribution (q=0.3, e=0.02), max abs diff: 9.714451465e-17 vs 0 diff 9.71e-17 OK
   heavy weight ideal 0.904857, noisy 0.574017, heavy outputs 8 of 16
n=5 seed 77 ideal distribution, max abs diff: 6.938893904e-17 vs 0 diff 6.94e-17 OK
n=5 seed 77 noisy distribution (q=0.1, e=0.01), max abs diff: 2.775557562e-17 vs 0 diff 2.78e-17 OK
   heavy weight ideal 0.843936, noisy 0.648787, heavy outputs 16 of 32
== Heavy output probability of random states (NumPy), against (1 + ln 2)/2
dim 4: mean 0.7911 +- 0.0007
dim 8: mean 0.8178 +- 0.0005
dim 16: mean 0.8316 +- 0.0003
dim 32: mean 0.8389 +- 0.0002
dim 64: mean 0.8428 +- 0.0002
(1 + ln 2)/2 = 0.8466
== Independent model circuits with SciPy's Haar unitaries (means agree within sampling error)
n=2: Qiskit/SciPy 0.7974, lab 0.7885, sd 0.096 vs lab 0.098, z 2.07
n=3: Qiskit/SciPy 0.8509, lab 0.8463, sd 0.086 vs lab 0.087, z 0.93
n=4: Qiskit/SciPy 0.8410, lab 0.8438, sd 0.051 vs lab 0.049, z -0.69
n=5: Qiskit/SciPy 0.8566, lab 0.8604, sd 0.041 vs lab 0.040, z -0.93
== Noisy means at r = 0.05, 40 independent circuits per size, Qiskit density matrices
n=3: Qiskit 0.8134, lab 0.7877, z 1.43
n=4: Qiskit 0.7208, lab 0.7315, z -1.16
n=5: Qiskit 0.7264, lab 0.7134, z 1.91
== The published pass test, eq. 32 of Cross et al., in counts and divided through
h=0.7, n_c=100, n_s=100: eq. 32 vs h - 2 sqrt(h(1-h)/n_c): 0.6083484861 vs 0.6083484861 diff 1.11e-16 OK
h=0.7, n_c=200, n_s=500: eq. 32 vs h - 2 sqrt(h(1-h)/n_c): 0.635192593 vs 0.635192593 diff 0.00e+00 OK
h=0.75, n_c=200, n_s=100: eq. 32 vs h - 2 sqrt(h(1-h)/n_c): 0.6887627564 vs 0.6887627564 diff 0.00e+00 OK
h=0.693, n_c=50, n_s=100: eq. 32 vs h - 2 sqrt(h(1-h)/n_c): 0.5625389713 vs 0.5625389713 diff 0.00e+00 OK
level needed with 100 circuits: 0.7529284121 vs 0.7529284121 diff 0.00e+00 OK
level needed with 200 circuits: 0.7294893739 vs 0.7294893739 diff 3.33e-16 OK
max abs difference on exact comparisons: 3.33e-16
ALL CHECKS PASSED`;

export const guides: QvGuide[] = [
  {
    slug: "what-quantum-volume-is",
    title: "What quantum volume is: one number from random circuits of equal width and depth",
    summary: "The definition in plain words: random model circuits, heavy outputs, the two-thirds threshold, and why the result is reported as 2 to the power n.",
    minutes: 6,
    sections: [
      {
        h: "The question it tries to answer",
        p: [
          "Counting qubits says little about a quantum computer. A device with many qubits and noisy gates can do less than a device with fewer qubits and better gates. Quantum volume is an attempt to give one number that combines the size of the device, the quality of its gates, its connectivity and its compiler, by asking a single practical question: what is the largest random circuit, with as many layers as qubits, that the device runs well enough to be told apart from random guessing?",
          "The test comes from a paper by Cross, Bishop, Sheldon, Nation and Gambetta in Physical Review A in 2019, which this site has a research page on. They measured volumes of up to 16 on transmon devices. This lab follows the idea of that paper and does not copy its full protocol. Where the lab simplifies, the guides say so.",
        ],
      },
      {
        h: "The model circuit",
        p: [
          "A model circuit on n qubits has n layers. In each layer the qubits are put in a random order and paired off, and each pair receives a random two-qubit operation, drawn so that it is equally likely to be any two-qubit unitary. If n is odd, one qubit sits out each layer. The circuit is therefore as wide as it is deep, which is why it is called square, and it spreads information over all the qubits because the pairing changes in every layer.",
          "For n = 4 there are 2 pairs in each of 4 layers, 8 blocks in all. The lab counts 2 blocks for n = 2, 3 for n = 3, 8 for n = 4, 10 for n = 5 and 18 for n = 6.",
        ],
      },
      {
        h: "Heavy outputs",
        p: [
          "An ideal model circuit gives a probability to each of the 2^n bit strings. A classical computer can calculate these probabilities for small n. Sort them, take the median, and call the strings with a probability above the median the heavy outputs. By construction, half of the strings are heavy. If you drew a string uniformly at random, you would land on a heavy output half of the time. The ideal circuit lands on one more often, because heavy strings have the larger probability. Averaged over the lab's circuits the ideal heavy output probability is 0.788 for n = 2, 0.846 for n = 3, 0.844 for n = 4 and 0.860 for n = 5.",
          "A noisy device gives a different distribution. As noise grows, the distribution flattens towards uniform and the heavy output probability falls towards one half. The test asks whether it stays above two thirds, which sits about halfway between the uniform value and the ideal one.",
        ],
        table: "model",
      },
      {
        h: "From the heavy output probability to the volume",
        p: [
          "The protocol runs many random circuits of a given size, measures the fraction of shots that land on heavy outputs, and compares it with two thirds, with a margin for statistics. If it passes for size n, the device is said to have run the n-qubit circuits successfully. The quantum volume is defined as 2 to the power of the largest n that passes. A device that passes at n = 5 and fails at n = 6 has quantum volume 32.",
          "The exponential form is a choice of the definition. It reflects that the size of the state space doubles with each qubit, and it makes the number grow quickly, so that a progress of one qubit of size shows as a doubling.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Take n = 4 and no noise at all. The circuit has 16 possible outputs and 8 of them are heavy. The ideal heavy output probability averages 0.844 over the lab's circuits, with a spread between single circuits of about 0.05 (my own measurement from 200 circuits). Now give each block an average infidelity of 0.05. The mean heavy output probability falls to 0.732 in the lab's 40-circuit table, still above two thirds, and so a 4-qubit test would pass if the shots were plentiful. At an infidelity of 0.1 per block the value is 0.652, below two thirds, and the test fails.",
          "These are numbers for the lab's model, which is one kind of noise on an idealised device, and they are not predictions for a real machine.",
        ],
        callout: "Pass or fail is decided by the heavy output probability of a whole set of circuits, with a statistical margin. It is not a statement about any single gate.",
      },
      {
        h: "A first look at the noise side",
        p: [
          "Noise enters the test in a simple way. If every output string were equally likely, the device would land on a heavy output exactly half of the time. If the device were perfect, it would land on one about 85 percent of the time. Real devices lie between, and the question is how far from the top they have fallen. In the lab's four-qubit circuits the ideal value is 0.844, a quantum device that keeps two thirds of the excess over one half would score 0.5 + 0.67 × 0.344 = 0.73, and the pass line of two thirds corresponds to keeping about half of the excess, (2/3 − 1/2)/(0.844 − 1/2) = 0.48. This is my own arithmetic from the lab's numbers. It shows that the test asks for a device that keeps about half of the ideal signal for a circuit of n layers, which is a demanding but not extreme requirement.",
        ],
      },
      {
        h: "Limits of this introduction",
        list: [
          "The lab uses one kind of noise after each block. Real devices have many kinds.",
          "The lab lets any two qubits interact. Real devices often cannot, and the cost of that is in the compilation guide.",
          "The lab's pass criterion uses a binomial standard error over all shots. The published one, equation 32 of Cross and colleagues, assumes the worst case that each circuit's heavy probability is 0 or 1, so its margin depends only on the number of circuits and is much wider. The pass criterion guide compares the two.",
          "A single number cannot say why a device failed.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: One circuit tab, change n and watch the heavy outputs", href: "/quantum-volume-lab" },
      { label: "Dictionary: quantum volume", href: "/dictionary/quantum-volume" },
      { label: "Research: Cross et al., quantum volume", href: "/research/cross-quantum-volume-2019" },
    ],
    faq: [
      { q: "Is quantum volume the number of qubits?", a: "No. It is 2 to the power of the largest size of random circuit that passes the test, and it depends on gate quality and connectivity as much as on the number of qubits." },
      { q: "Why two thirds?", a: "It is the threshold of the heavy output generation problem of Aaronson and Chen, who ask for outputs at least two thirds of which are above the median. It lies between the one-half value of pure noise and the ideal value of about 0.85." },
      { q: "Why must the circuit be square?", a: "Because a circuit that is much deeper than it is wide, or the reverse, tests only one of the two abilities. A square circuit needs both many qubits and many layers." },
      { q: "Can a device have a high quantum volume and fail at a useful task?", a: "Yes. The test uses random circuits, and a useful circuit can have a structure that the random ones do not probe." },
      { q: "Is the volume a good number to compare devices?", a: "It is a fair way to compare them on this one test, if the compiler and the number of shots are reported. It does not rank them for every use." },
    ],
    related: ["model-circuits-and-heavy-outputs", "the-pass-criterion-and-statistics", "from-error-rates-to-quantum-volume"],
  },
  {
    slug: "model-circuits-and-heavy-outputs",
    title: "Model circuits and heavy outputs: why the median, and why 0.85",
    summary: "How the random circuits are built, why heavy outputs are those above the median, where the ideal value (1 + ln 2)/2 comes from, and how far the lab's small circuits are from it.",
    minutes: 7,
    sections: [
      {
        h: "Building the circuit",
        p: [
          "Each layer of the lab's model circuit does two things. It shuffles the qubits with a random permutation, and it pairs them in the shuffled order, qubits 1 and 2, 3 and 4, and so on. Each pair then gets an independent random two-qubit unitary. The lab draws these from the uniform measure on four-by-four unitary matrices, using the standard recipe of orthogonalising a matrix of complex Gaussian numbers column by column. The same recipe is used in the Python guide, where SciPy supplies the matrices.",
          "The shuffling matters. Without it, the same pairs would interact in every layer and the information would stay in two small groups. With it, after a few layers every qubit has interacted, directly or through others, with every other.",
        ],
      },
      {
        h: "Why the median",
        p: [
          "The ideal distribution is very uneven. For n = 4 there are 16 probabilities that add to one, and the largest can be several times the average of 1/16. The test needs a yes or no question for each output string that a noiseless computer would answer with high probability and a random guesser with a fixed probability. The question is: is this string among the more likely half? The median splits the set exactly in half, so a guesser who picks strings uniformly answers yes with probability one half, whatever the circuit.",
          "A noiseless device picks a string with the ideal probabilities, and therefore says yes more often than one half. That excess is the signal. The test measures how much of it survives the noise.",
        ],
        formula: ["Heavy set: all strings x with p(x) larger than the median of the 2^n ideal probabilities.", "Heavy output probability: h = sum of the device's probabilities over the heavy set."],
      },
      {
        h: "Where 0.85 comes from",
        p: [
          "For a large random circuit the 2^n ideal probabilities look like independent draws from the exponential distribution with mean 2^(−n), the Porter-Thomas shape that the Random Circuit Sampling Lab shows. In units of the mean, the probability density is e^(−x). The median is where the cumulative probability is one half, which is x = ln 2. The weight of the strings above it is the integral of x e^(−x) from ln 2 to infinity, which equals (1 + ln 2) e^(−ln 2), that is (1 + ln 2)/2. This is a short derivation that I did for this page, and it gives 0.8466. Aaronson and Chen give the same value, 0.847, in a footnote, under the same assumption that the probabilities are exponentially distributed, and Cross and colleagues quote it as about 0.85.",
          "The number is the value to which the ideal heavy output probability tends for large circuits. For the small circuits of this lab it differs, and the lab shows by how much.",
        ],
      },
      {
        h: "What the lab's small circuits give",
        p: [
          "The table lists the mean ideal heavy output probability of the lab's circuits. It is 0.788 for two qubits, 0.846 for three, 0.844 for four and 0.860 for five. As a check I drew random state vectors directly, using NumPy, for the same dimensions. A random vector of dimension 4 gives 0.791, of dimension 8 gives 0.818, of dimension 16 gives 0.832, of dimension 32 gives 0.839 and of dimension 64 gives 0.843. These approach 0.847 from below, as the large-circuit theory says.",
          "The two-qubit case matches, 0.788 against 0.791, because a single random two-qubit block on two qubits is itself a random state. For three, four and five qubits, the model circuits give higher values than random vectors do. At n = 3 it is 0.846 against 0.818. I did not investigate why. An independent implementation with Qiskit and SciPy’s random unitaries gives 0.851 for three-qubit model circuits, so the excess belongs to circuits with so few blocks and is not a fault in the lab. A plausible reason is that such circuits are not yet random states, but I have not tested that. The consequence is plain, though: the ideal value of the test depends on the size, and the 0.847 limit is not reached at small n.",
        ],
        table: "model",
      },
      {
        h: "Spread between circuits",
        p: [
          "A single circuit can have an ideal heavy output probability well away from the mean. In the first 200 circuits of the table’s set, the standard deviation was 0.086 for three qubits, 0.050 for four and 0.040 for five. This is a measurement from the lab's engine. It is why the test averages over many circuits, and why a single circuit cannot decide pass or fail.",
        ],
      },
      {
        h: "Worked example: a four-qubit circuit",
        p: [
          "Open the first tab with n = 4. The sixteen outputs are sorted by ideal probability. The dashed line shows the median, and the eight outputs to its left are heavy. With no noise, the noisy curve lies on the ideal one and the noisy heavy output probability equals the ideal one. Raise r and the noisy curve flattens. For one circuit the numbers vary, but the mean over many circuits at r = 0.05 is 0.732 in the lab's 40-circuit table, against 0.844 without noise. That is a kept excess of (0.732 − 0.5)/(0.844 − 0.5) = 0.67 of the ideal signal.",
        ],
      },
      {
        h: "Why a circuit of n layers",
        p: [
          "With n layers and a new random pairing in each, a fixed qubit has interacted with others in each of n rounds. For a few qubits this is enough that the final state is spread over most of the 2^n outputs, which is the property the test relies on. A circuit with only one or two layers would leave many outputs with probability close to zero and a distribution very unlike the exponential shape, and the heavy outputs would then carry a different share of the weight. The lab does not vary the depth in its interface, and the engine allows a different depth as an option, which I did not use in any table here. Checking how the ideal heavy output probability depends on the number of layers is a good exercise for the Python guide, and I have not done it for this page.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Taking the heavy set from the noisy distribution. It has to come from the ideal one, which needs a classical calculation.",
          "Taking 0.85 as the ideal value for any n. It is an asymptote, and the lab's values range from 0.79 to 0.86.",
          "Using the mean in place of the median. The two differ, and only the median gives exactly half of the strings.",
          "Forgetting that ties are possible. For random circuits they have probability zero, but with a structured circuit they can occur.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: One circuit tab with n = 2 and n = 5", href: "/quantum-volume-lab" },
      { label: "Lab: Random Circuit Sampling and the Porter-Thomas shape", href: "/random-circuit-sampling-lab" },
      { label: "Dictionary: random circuit sampling", href: "/dictionary/random-circuit-sampling" },
    ],
    faq: [
      { q: "Why does the ideal probability depend on n?", a: "Because small circuits are not yet random enough for the exponential shape to hold. The lab shows 0.788 at two qubits and values near 0.85 at four and five." },
      { q: "How is a circuit drawn at random?", a: "Each block is a random unitary drawn uniformly, from a Gaussian matrix that is orthogonalised. The qubit pairing is a random shuffle in each layer." },
      { q: "Is the heavy set the same for every device?", a: "Yes. It comes from the ideal circuit alone, and the device's output is scored against it." },
      { q: "Can the heavy set be found for 50 qubits?", a: "Not by writing out the state on an ordinary computer, since that needs memory that doubles with each qubit. This limits how far the test can be pushed." },
      { q: "What if the circuit has repeated probabilities?", a: "Then the median may split a group of equal values. For circuits with random blocks this has probability zero." },
    ],
    related: ["what-quantum-volume-is", "noise-and-the-heavy-output-probability", "reproduce-the-qv-lab-in-python"],
  },
  {
    slug: "noise-and-the-heavy-output-probability",
    title: "Noise and the heavy output probability: how the signal is lost",
    summary: "The lab's noise model, how it maps to the average infidelity of a block, how the heavy output probability falls with error and with size, and what readout errors add.",
    minutes: 7,
    sections: [
      {
        h: "The noise model",
        p: [
          "The lab applies one kind of noise. After each two-qubit block, the pair of qubits is replaced by the maximally mixed state with probability q, and left alone with probability 1 − q. This is the depolarizing channel on two qubits. The lab simulates the full density matrix, which has 4^n entries, and that is why the size of the lab stops at six qubits.",
          "The user sets the average gate infidelity r of a block, and the lab converts it to q. For a channel that keeps the state with probability 1 − q and otherwise depolarizes a pair, the entanglement infidelity is q (1 − 1/16), and the average infidelity is 4/5 of that, which is 3q/4. So q = 4r/3. I checked this relation numerically, by building the channel from the sixteen two-qubit Pauli operators in Python and computing the average fidelity, and it gave 0.0500 for an input of 0.05.",
        ],
        formula: ["r = 3q/4, so q = 4r/3.", "Average gate infidelity of the block r; probability of replacing the pair by the mixed state q."],
      },
      {
        h: "What the heavy output probability does",
        p: [
          "At r = 0 the heavy output probability is the ideal value, about 0.84 for four qubits. As r grows the output distribution flattens and h falls towards one half, which it reaches only when the state is fully mixed. The table shows the lab's means over 40 circuits per entry. For four qubits the values are 0.834 at r = 0.005, 0.796 at 0.02, 0.732 at 0.05 and 0.652 at 0.1. For five qubits they are 0.830, 0.785, 0.713 and 0.630. The five-qubit values are lower at each r, because the circuit has 10 blocks against 8 for four qubits.",
          "Three qubits have only 3 blocks, so their values stay higher: 0.831, 0.816, 0.788 and 0.745. Two qubits have 2 blocks and a lower ideal value, and give 0.800, 0.788, 0.765 and 0.729. The step from three to four qubits in the number of blocks, from 3 to 8, is large. It is the reason that the sizes do not degrade evenly.",
        ],
        table: "noise",
      },
      {
        h: "A rough estimate and how wrong it is",
        p: [
          "A simple argument says that if each block fails with probability q, the chance that none fails in G blocks is (1 − q)^G, and only that part keeps the full signal, so h should be about one half plus the ideal excess times (1 − q)^G. The lab's scaling tab shows this estimate beside the exact calculation. For five qubits at r = 0.02 the estimate is 0.764 against an exact 0.785, and at r = 0.05 it is 0.674 against 0.713. For four qubits at r = 0.05 it is 0.700 against 0.732.",
          "The estimate is always below the exact value in these cases. My interpretation, which I have not proved, is that a depolarizing event on one pair erases the information held by that pair at that moment but leaves the rest of the state, and later blocks can spread the remaining information, so some signal survives a hit. The estimate treats a hit as a total loss. The estimate is therefore a pessimistic rule of thumb for this noise model, and it should not be taken as a law.",
        ],
      },
      {
        h: "Readout errors",
        p: [
          "Measuring a qubit gives the wrong bit with some probability. The lab can flip each qubit independently with a chosen probability at the end. This acts on the output distribution and does not depend on the circuit. For four qubits with no gate error, a flip probability of 2 percent per qubit lowers the heavy output probability from 0.843 to 0.816, and a probability of 5 percent lowers it to 0.778 (200 circuits with seed 9, my measurement). With a gate infidelity of 0.02 as well, the numbers are 0.791 without readout error, 0.768 with 2 percent and 0.736 with 5 percent.",
          "The drop with readout error grows with n, because there are more qubits to flip. A rough way to see it is that the chance that none of the n qubits flips is (1 − e)^n, and for e = 0.02 and n = 4 that is 0.92. The lab's numbers agree with that figure. With 2 percent flips the kept excess is (0.816 − 0.5)/(0.843 − 0.5) = 0.92, and with 5 percent it is 0.81, against 0.92 and 0.81 from (1 − e)^4. This agreement is my own observation from the lab's runs, for four qubits, and I do not claim it holds in general.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Take four qubits, r = 0.05 per block and no readout error. Mean h = 0.732, and the ideal is 0.844, so the signal kept is 0.67. If a 5 percent readout flip is added, multiplying the kept excess by 0.81 gives about 0.5 + 0.54 × 0.344 = 0.69, a rough estimate by this multiplication and not a lab run. This is the same kind of calculation that a real analysis does, and it shows that an error of 5 percent per block, which is large for a single native gate, still leaves four qubits passing. The reason it is not a contradiction with real devices is in the compilation guide: a random block is not a native gate.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading r as the error of a native gate. It is the infidelity of a random two-qubit block in this lab.",
          "Expecting the estimate (1 − q)^G to be accurate. It is a rough guide that errs on the low side here.",
          "Comparing sizes at a single r with few circuits. The curves for n = 4 and n = 5 are close, and with a small sample they can cross.",
          "Forgetting that other noise, such as coherent errors or crosstalk, is not in this model.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Noise and heavy outputs tab, compare n = 3, 4, 5", href: "/quantum-volume-lab" },
      { label: "Lab: Largest passing size tab, compare estimate and exact", href: "/quantum-volume-lab" },
      { label: "Lab: Randomized Benchmarking, measuring r for gates", href: "/randomized-benchmarking-lab" },
    ],
    faq: [
      { q: "Why depolarizing noise?", a: "It is simple, it has one parameter, and it can be simulated exactly in a density matrix. Real noise is more varied, and the lab does not claim to model it." },
      { q: "What does h = 0.5 mean?", a: "That the device's output is uniform over the strings, or at least that it is uncorrelated with the ideal heavy set." },
      { q: "Does more depth always lower h?", a: "In this noise model yes, since each block adds noise. The lab keeps the depth equal to the width." },
      { q: "Why does the table have no n = 6?", a: "It would take longer to compute in the page. The lab's tabs can include six qubits, with fewer circuits." },
      { q: "How is r related to the Randomized Benchmarking Lab's r?", a: "Both are average gate infidelities, here of a two-qubit block, there of a single-qubit Clifford. They are defined in the same way and apply to different gates." },
    ],
    related: ["model-circuits-and-heavy-outputs", "the-pass-criterion-and-statistics", "from-error-rates-to-quantum-volume"],
  },
  {
    slug: "the-pass-criterion-and-statistics",
    title: "The pass criterion: two thirds, two standard errors, and how many runs it needs",
    summary: "How a device is judged to pass: the mean heavy output probability less a margin, why finite shots and circuits move the failing point, and what the lab's repeated experiments show near the threshold.",
    minutes: 7,
    sections: [
      {
        h: "A statistical test",
        p: [
          "A measured heavy output probability is an estimate. It is a fraction of shots, and the circuits are random, so two runs of the same device on different circuits give different numbers. The test therefore compares a lower end of an interval with two thirds, and not the estimate itself. The device passes if the estimate less two standard errors is above two thirds.",
          "The lab uses the simplest standard error, the binomial one for the total number of shots: the square root of h(1 − h) divided by N S, where N is the number of circuits and S the number of shots per circuit. At h = 0.75 with N S = 10,000 it is 0.0043. The published test, equation 32 of Cross and colleagues, is different. It assumes the worst case, in which the heavy probability of each circuit is either zero or one, so that the count of heavy outputs is binomial in the number of circuits, and it asks for at least 100 circuits so that a normal approximation holds. Divided through, its lower bound is h − 2 √(h(1 − h)/N), whatever the number of shots. At h = 0.75 with 200 circuits its standard error is 0.031, seven times the lab’s.",
        ],
        formula: ["Lab: pass if h − 2 sqrt(h(1 − h)/(N S)) is larger than 2/3.", "Published, equation 32 of Cross et al.: pass if h − 2 sqrt(h(1 − h)/N) is larger than 2/3, with N at least 100.", "N circuits, S shots per circuit, h the observed heavy fraction."],
      },
      {
        h: "How much the margin costs",
        p: [
          "With 10,000 shots in total, the margin near h = 2/3 is 2 sqrt((2/9)/10,000) = 0.0094. So a device passes only if its mean is above about 0.676. The lab's table converts this to an error. For four qubits, the mean heavy output probability falls to two thirds at a block infidelity of 0.0850, and to the 0.676 level at 0.0789. For five qubits the two values are 0.0795 and 0.0738. For three qubits they are 0.261 and 0.241, and for two qubits 0.168 and 0.152. The margin therefore costs about 7 to 10 percent of the tolerable error with this number of shots. The published test is far more demanding. With 200 circuits a mean of 0.729 is needed, and with 100 circuits 0.753, whatever the shots. For four qubits the tolerable error then falls to 0.049 with 200 circuits and 0.037 with 100, and for five qubits to 0.046 and 0.036, from the same 40 circuits. The third column of the table gives the 200-circuit values.",
          "More shots shrink the margin. With a million shots it would be 0.00094, ten times smaller. The number of circuits matters in a different way, which the next section explains.",
        ],
        table: "stats",
      },
      {
        h: "Circuits against shots",
        p: [
          "Each circuit has its own heavy output probability, and these differ. In the lab, the standard deviation of the noisy value between circuits at r = 0.05 is 0.089 for three qubits, 0.042 for four and 0.041 for five, over 200 circuits with seed 9. If all the shots come from a few circuits, the result depends on how typical those circuits are, and shot noise does not average that away. The simple standard error above ignores this, because it treats all shots as independent draws from one probability.",
          "To see how much it matters, I ran repeated experiments in the lab's engine: four qubits, 50 fresh circuits and 100 shots each, 60 repetitions per setting. The spread of the observed fraction was 0.0076 at r = 0.06, 0.0075 at 0.075 and 0.0077 at 0.09, in a run whose seeds are recorded in the checking guide. The simple formula gives 0.0065, 0.0066 and 0.0067. So the observed spread is somewhat larger than the formula, by 14 to 17 percent. With only 60 repetitions each number is uncertain by about 9 percent, so this is a hint that the simple formula is a little optimistic, and I do not claim more than that.",
        ],
      },
      {
        h: "What the repeated experiments show near the threshold",
        p: [
          "In the same repeated experiments the share that passed the lab’s test was 100 percent at r = 0.06, 52 percent at r = 0.075 and 0 percent at r = 0.09. The mean fraction was 0.705, 0.680 and 0.658. By the published test, with only 50 circuits, none of the 180 runs passed, since 50 circuits at a mean near 0.70 give a lower bound near 0.57. The device whose true mean is just above the pass line therefore passes only some of the time, and the pass rate changes quickly over a small range of error. The test is close to a coin flip for a device near its limit, which is a natural consequence of a statistical criterion and means that a quoted volume can depend on the luck of the run if the device is near an edge.",
          "The lab's Pass or fail tab shows one simulated experiment per button press for a chosen number of circuits and shots, so you can see the scatter. It reuses 30 circuits cyclically when you ask for more, and so it shows shot noise and not circuit variation. This is stated under the plot.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "A lab runs N = 100 circuits of four qubits with S = 100 shots each, and finds a heavy fraction of 0.700. The standard error is the square root of 0.7 × 0.3/10,000, which is 0.0046. The lower end is 0.700 − 0.0092 = 0.691, above 0.667, so the device passes. If it finds 0.675, the lower end is 0.6656 and it fails, though the estimate itself is above two thirds. The same estimate with a million shots would have a lower end of 0.6741 and pass. By the published test the first result, 0.700 over 100 circuits, has a lower end of 0.700 − 2 √(0.21/100) = 0.608 and fails, however many shots were taken.",
        ],
        callout: "A pass is a statement about a lower bound. Two devices with the same measured mean can differ in outcome only because one ran more shots.",
      },
      {
        h: "Planning an experiment",
        p: [
          "The numbers above suggest a way to plan. Decide how close to the edge you expect to be, and choose the shots so that the margin is small compared with that distance. If the expected mean is 0.70, three percentage points above the line, a margin of 0.009 from 10,000 shots is comfortable, and the main risk is that the circuits drawn are unrepresentative. If the expected mean is 0.68, the margin takes most of the room, and the test needs several times more shots or it will fail often even though the device is above the line.",
          "The cost scales with the number of circuits times the number of shots, and also with the cost of finding the heavy set for each circuit on a classical computer. For the lab's sizes the second cost is negligible. For a device with dozens of qubits it is not, and I come back to that in the guide on limits.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing the estimate with two thirds and ignoring the margin.",
          "Using only a few circuits. The between-circuit spread can then dominate.",
          "Treating the pass rate as sharp. Near the edge it varies from run to run.",
          "Assuming the lab's simple standard error is the published one. The published test is much stricter, and its margin does not shrink with more shots.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Pass or fail tab, change circuits and shots", href: "/quantum-volume-lab" },
      { label: "Lab: Randomized Benchmarking, how precision depends on shots", href: "/randomized-benchmarking-lab#sequence-lengths-shots-and-precision" },
      { label: "Research: Cross et al., quantum volume", href: "/research/cross-quantum-volume-2019" },
    ],
    faq: [
      { q: "How many circuits are needed?", a: "Cross and colleagues ask for at least 100 circuits per size, so that the normal approximation behind their test holds, and their main experiments used 200. The lab lets you choose from 10 to 400." },
      { q: "Why two standard errors?", a: "It makes a wrong pass unlikely, at the cost of making a pass harder. It is a convention of the test." },
      { q: "Does a larger number of shots always help?", a: "It narrows the margin from shot noise. It does not remove the spread between circuits, which needs more circuits." },
      { q: "Can a device pass at a larger size and fail at a smaller one?", a: "Statistically it can happen for a device near an edge. The lab's scaling tab requires all smaller sizes to pass, as a convention." },
      { q: "Is the pass line the same for every size?", a: "Yes, it is two thirds for every n." },
    ],
    related: ["noise-and-the-heavy-output-probability", "from-error-rates-to-quantum-volume", "what-quantum-volume-is"],
  },
  {
    slug: "from-error-rates-to-quantum-volume",
    title: "From error rates to quantum volume: the largest size that passes",
    summary: "How the lab turns one number, the infidelity of a block, into a largest passing size and a volume, why the thresholds are not smooth, and how a block's error relates to a native gate's.",
    minutes: 7,
    sections: [
      {
        h: "The ladder of sizes",
        p: [
          "Quantum volume is read off a ladder. The test is run for n = 2, 3, 4 and so on. The volume is 2 to the power of the largest n that passes. In this lab I add a convention that every smaller size must also have passed, so that one lucky pass at a large size, after a fail at a smaller one, is not counted. The published definition, equation 7 of Cross and colleagues, takes log₂ of the volume as the width m that maximises min(m, d(m)), where d(m) is the largest depth that passes at width m with every smaller depth also passing. It does not say that every smaller width must pass, so the lab’s convention is an addition.",
          "The lab's last tab runs this ladder for a chosen infidelity per block, with a chosen number of circuits and shots. At r = 0.02, with 40 circuits of 200 shots, sizes two to six all pass in the lab (6 uses only 12 circuits), and the volume would be at least 64. At r = 0.05, five qubits pass and six fail, giving a volume of 32. At r = 0.08, three qubits pass and four fail, giving 8. These are my runs of the lab, with the lab's circuit seeds, and they will change a little with other circuits. With the published test and 200 circuits the ladder is shorter: all six sizes still pass at r = 0.02, but at r = 0.05 four qubits fail and the volume is 8, and at r = 0.08 even two qubits fail.",
        ],
        table: "scale",
      },
      {
        h: "The thresholds are not smooth",
        p: [
          "Plot the largest passing size against the error and you expect a smooth staircase, with each qubit added costing a fixed factor in tolerable error. The lab's numbers show otherwise. The block infidelity at which the mean heavy output probability falls to two thirds is 0.168 for two qubits, 0.261 for three, 0.085 for four and 0.080 for five, from 40 circuits each. For six qubits, using only 12 circuits, I found 0.045.",
          "Two features stand out. First, three qubits tolerate more error than two. The ideal signal at two qubits is smaller, 0.788 against 0.846, so there is less to lose. Second, there is a large drop from three to four qubits and a small one from four to five. The number of blocks goes 2, 3, 8, 10 and 18 for n = 2 to 6, since it is the integer part of n/2 times n, so it grows unevenly. Odd sizes have one qubit idle in each layer, and the step from three qubits with 3 blocks to four with 8 is a factor of nearly three. This is a property of how the model circuit is built and not a physical effect.",
        ],
      },
      {
        h: "A block is not a native gate",
        p: [
          "The error in the lab is per block, and a block is an arbitrary two-qubit unitary. Hardware does not provide such a gate. It provides a native two-qubit gate and single-qubit gates, and a compiler builds each block from them. Vatan and Williams, in the sources, show that any two-qubit gate can be built from at most three CNOT gates and fifteen elementary one-qubit gates, and Cross and colleagues use the same fact. If the native gate has an infidelity of e and the single-qubit gates are ignored, then to first order a block costs about 3e. This is my own rough arithmetic. It adds the infidelities and ignores that some blocks need fewer than three CNOTs.",
          "With that rule, the lab's four-qubit threshold of about 0.08 per block corresponds to a native gate error of about 2.7 percent, and the five-qubit one to about 2.6 percent. The lab is lenient in this sense: its noise is only depolarizing, every pair can interact directly, and the single-qubit gates are perfect. A device with a native gate error well below 2.6 percent can still fail at five qubits, for reasons the lab does not contain, and the next guide lists some of them. The lab does not say what any actual machine would score.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Suppose a device has a native two-qubit gate with infidelity 0.4 percent and a block costs about three of them, so r = 0.012. The lab's four-qubit and five-qubit tests are then far from their thresholds of 0.08. Even six qubits, with a threshold of about 0.045 from 12 circuits, would pass in the lab. The lab's model predicts a volume of at least 64 for this device, and a real device with this gate error could fall short of that. The gap is a measure of what the lab leaves out.",
          "The lab stops at six qubits. The density matrix for seven qubits has 128 by 128, which is 16,384 entries, and each block costs more to apply, so the page would be slow. A state-vector simulation with random noise insertions could go further, and the lab does not do that.",
        ],
        callout: "The lab connects an error rate to a largest passing size for one idealised model. It is a way to see how the test responds, not a way to predict a machine's volume.",
      },
      {
        h: "What a doubling means",
        p: [
          "Because the volume is 2 to the power n, each extra qubit of passing size doubles the number. In the lab, going from five passing qubits to six needs the block infidelity to fall from about 0.08 to about 0.045, a factor of 1.8, by the thresholds above, and the six-qubit value rests on only 12 circuits. A factor of 1.8 in error for a doubling of volume is a rough figure from the lab's model. Between three and four qubits the factor is 3, and between two and three the threshold goes the other way. So a statement like 'the volume doubles when the error halves' has no support in the lab, and the relation between error and volume is irregular at small sizes.",
          "At large sizes the picture may be smoother, since the number of blocks then grows regularly, roughly as n squared over two. I have not tested that, and the lab cannot reach it.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the infidelity per block as the infidelity of the native two-qubit gate.",
          "Expecting the threshold to fall by a fixed factor with each qubit.",
          "Reading a volume off a single run, without circuits and shots that make the margin small.",
          "Quoting a lab result at six qubits without noting that it uses 12 circuits.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Largest passing size tab, set r = 0.05 and then 0.08", href: "/quantum-volume-lab" },
      { label: "Lab: Randomized Benchmarking, how r of a gate is measured", href: "/randomized-benchmarking-lab" },
      { label: "Lab: Pulse Calibration, where native gate errors come from", href: "/pulse-calibration-lab" },
    ],
    faq: [
      { q: "What is the quantum volume of a device that passes at n = 5?", a: "2 to the power 5, which is 32, if it fails at 6." },
      { q: "Why must all smaller sizes pass in the lab?", a: "It is the lab's convention, to avoid counting an accidental pass at a large size after a fail at a smaller one." },
      { q: "Why is the threshold for three qubits higher than for two?", a: "The two-qubit ideal signal is smaller, so less is lost before the line is reached. This is in the lab's table." },
      { q: "Can I get a volume from a native gate error?", a: "Only roughly and only in this model, using that a block costs about three native gates. A real device's result also depends on connectivity and other noise." },
      { q: "Is a volume of 64 a lot?", a: "It means passing at six qubits. Whether that is a lot depends on the date and the technology, and I do not quote device records here." },
    ],
    related: ["noise-and-the-heavy-output-probability", "connectivity-compilation-and-what-is-hidden", "what-quantum-volume-does-not-tell-you"],
  },
  {
    slug: "connectivity-compilation-and-what-is-hidden",
    title: "Connectivity, compilation and everything the lab leaves out",
    summary: "Why a real device scores below what its gate errors suggest: limited connectivity, SWAP gates, native gate sets, crosstalk, and the freedom the test gives the compiler.",
    minutes: 7,
    sections: [
      {
        h: "The lab's device is an ideal one",
        p: [
          "In the lab, any two qubits can be paired in any layer, every pair has the same error, the error is depolarizing, and the single-qubit gates are free. Real devices differ on each count. The quantum volume test was designed so that these differences show up in the score, which is one of the reasons it is a system-level number. This guide goes through the main ones and what they cost, and where I give a number it is my own arithmetic for a simple case and not a measurement.",
        ],
      },
      {
        h: "Limited connectivity",
        p: [
          "Many devices allow two-qubit gates only between neighbours on a line, a ring or a grid. A model circuit pairs qubits at random, so most pairs are not neighbours. To act on two distant qubits, the compiler moves one of them next to the other with SWAP gates, and a SWAP is itself three CNOTs.",
          "Take four qubits on a line, numbered 0 to 3. The pair (0, 3) is three steps apart. Bringing them together takes two SWAPs, 6 CNOTs, and then the block, up to 3 more. That is 9 CNOTs where an all-to-all device needs 3, three times the error to first order. A pair of neighbours, such as (1, 2), costs the usual 3. If the compiler can move the qubits back cheaply, or keep track of the new order and use it in the next layer, some of the SWAPs are saved. I do not know how much, and a good compiler is an important part of the score.",
        ],
        formula: ["Cost of a block on a line, in CNOT gates: 3 for neighbours, 3 + 6 = 9 for a pair with two qubits between them, which needs two SWAPs.", "To first order the error of a block is the number of CNOT gates times the native error."],
      },
      {
        h: "Native gates and single-qubit errors",
        p: [
          "A block is built from a native two-qubit gate and single-qubit rotations. Vatan and Williams show that three CNOT gates, with fifteen one-qubit gates, always suffice, and that a purely real two-qubit gate needs at most two CNOTs and twelve one-qubit gates. The single-qubit gates carry errors too, and a block uses several. In the lab they are free. Including them would add to r and lower every threshold in the lab by the same kind of factor.",
          "A different native gate changes the count. A device whose native gate is the CNOT or the CZ needs three of them. A device with a different entangling gate may need a different number, and I do not list them. The compiler also does not need to produce the exact block. It may approximate it to a certain accuracy if that reduces the error. Cross and colleagues name good circuit rewriting tools among the things that raise a device’s volume, and Baldwin and colleagues study how well common compiler optimisations work.",
        ],
      },
      {
        h: "Crosstalk, leakage and coherent errors",
        p: [
          "The lab's noise is depolarizing and local to a pair. In a real device, running a gate on one pair can disturb its neighbours, and the error is not the same when other gates run at the same time. Gates can leave the computational space. Coherent errors, as the Randomized Benchmarking Lab shows, add up differently from random ones: a systematic rotation of angle θ per gate gives an error that grows as the square of the number of repetitions in a chain, and one of the lab's guides shows that for a single qubit. I have not tested how the heavy output test responds to coherent errors in this lab, which has only the depolarizing kind.",
          "None of these is in the lab. Their combined effect on a device's heavy output probability can be measured and not predicted from one gate error, which is a reason to treat a volume as a statement about a whole machine and not about its gates.",
        ],
      },
      {
        h: "What the test lets the compiler do",
        p: [
          "The test is a system benchmark, so the rules allow the compiler to optimise. It can choose which physical qubits to use, merge adjacent single-qubit gates, cancel operations and approximate blocks. These freedoms reduce the error and are part of the achievement. They also make results hard to compare when the compiler is not described. A result obtained with a custom compiler on a chosen set of the best qubits is a different thing from one on a random set with a default compiler. The better reports state the choices, and a reader should look for them.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "A device has a line of five qubits and a native CNOT with infidelity 0.5 percent. For a block on neighbouring qubits the lab's rule gives 3 × 0.5 = 1.5 percent. With a random pairing of five qubits on a line, I did not compute the average number of SWAPs, since it depends on the compiler. If the average block needed 6 CNOTs, the infidelity per block would be 3 percent and the lab's five-qubit curve would sit near r = 0.03. In the lab's model, 0.03 is well below the threshold of about 0.08 for five qubits, and still the volume of a real device with these numbers would be set by effects outside the model.",
        ],
        callout: "A volume is a statement about the machine, the compiler and the choices of the experimenters together. The lab shows only the part that comes from an idealised error per block.",
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming all-to-all connectivity when comparing with a device that does not have it.",
          "Ignoring the cost of SWAP gates, which can dominate.",
          "Comparing volumes without checking the compiler and the choice of qubits.",
          "Treating a single-gate error as the error of a block.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: One circuit tab, count the blocks for each n", href: "/quantum-volume-lab" },
      { label: "Lab: Randomized Benchmarking, coherent and incoherent errors", href: "/randomized-benchmarking-lab#coherent-and-incoherent-noise-in-rb" },
      { label: "Lab: Transmon Qubit Lab, a platform with fixed connectivity", href: "/transmon-lab" },
    ],
    faq: [
      { q: "Does a larger device always have a larger volume?", a: "No. More qubits with the same gate error and fixed connectivity make a block more expensive to compile, and the volume can stay the same or fall." },
      { q: "What is a SWAP gate?", a: "A gate that exchanges the states of two qubits. It is built from three CNOT gates." },
      { q: "Why does the test allow compiler optimisation?", a: "Because the aim is to measure what the whole system can do, and a good compiler is part of the system." },
      { q: "Can trapped ions and neutral atoms do better on connectivity?", a: "Some platforms can couple many pairs directly. The Trapped-Ion Lab and the Neutral Atom Lab discuss how, and I do not quote results here." },
      { q: "Does the lab include crosstalk?", a: "No. Its noise is local to the pair that a block acts on." },
    ],
    related: ["from-error-rates-to-quantum-volume", "what-quantum-volume-does-not-tell-you", "noise-and-the-heavy-output-probability"],
  },
  {
    slug: "what-quantum-volume-does-not-tell-you",
    title: "What quantum volume does not tell you",
    summary: "The limits of the number: random circuits are not applications, the test needs a classical simulation, it hides which errors matter, and it says nothing about scaling to useful sizes.",
    minutes: 7,
    sections: [
      {
        h: "Random circuits are not applications",
        p: [
          "The circuits of the test are random on purpose, so that no device can do well by being tuned to a known pattern. The price is that they are unlike the circuits of any algorithm. A chemistry circuit has structure: many small rotations, repeated blocks, and a measurement that asks about a particular quantity. A device may do well on random circuits and badly on such a circuit, or the reverse, because errors affect structured circuits in different ways. The Randomized Benchmarking Lab shows a smaller version of the same point: a coherent error and a depolarizing error with the same average infidelity behave very differently when a circuit repeats a gate.",
          "A high volume is therefore a good sign about the overall health of a machine, and it is not a promise that a given algorithm will work.",
        ],
      },
      {
        h: "It needs a classical computer to score",
        p: [
          "To find the heavy outputs, someone has to calculate the ideal probabilities of each circuit. For n qubits that means storing 2^n complex amplitudes. At 16 bytes each, 30 qubits take 16 GiB (my arithmetic, 16 times 2^30 bytes), and each added qubit doubles it. Clever methods reach somewhat further, but the cost of the check grows exponentially. The test is therefore usable only up to the sizes a classical computer can handle, and a device that could run 100-qubit square circuits could not have them scored this way. The test can be said to certify a device only in the regime where a classical computer can still keep up, and I think that is its most basic limit. That reading is mine.",
          "The lab is a small version of this: it simulates the noisy circuit with a density matrix, which has 4^n entries, and stops at six qubits.",
        ],
      },
      {
        h: "One number hides the cause",
        p: [
          "A device that fails at a size can fail for many reasons: gate error, readout error, connectivity, crosstalk, a poor compiler. The score does not say which. A device with a lower volume than expected needs further tests, such as the Randomized Benchmarking Lab's method for the gates and the calibration experiments of the Pulse Calibration Lab. The volume tells you that something is limiting, and the other tests tell you what.",
          "The reverse is also true. A device can have a good volume and a weak spot, a single bad qubit that the compiler routed around. A reader who wants to use that qubit would not learn of the problem from the score.",
        ],
      },
      {
        h: "Width and depth tied together",
        p: [
          "The test asks for circuits as deep as they are wide. A device that is excellent at deep circuits on a few qubits, such as an ion trap running long sequences on a small register, and one that is excellent at wide, shallow circuits, can both have modest volumes, because the test rewards neither. Blume-Kohout and Young, in the sources, generalise the test to volumetric benchmarks, in which depth and width are uncoupled so that trade-offs between time and space can be studied. An application needs a particular width and depth, and the volume is only the diagonal.",
        ],
      },
      {
        h: "Statistics and luck",
        p: [
          "As the pass criterion guide shows, a device near its limit passes only part of the time. In the lab's repeated experiments, at four qubits the pass rate of the lab’s test was 100 percent at r = 0.06, 52 percent at 0.075 and 0 percent at 0.09, with 50 circuits of 100 shots. A single published pass is a point on that curve, and the number of repeated attempts that stood behind it is rarely visible.",
        ],
      },
      {
        h: "The ceiling and the gaps",
        p: [
          "The volume cannot exceed 2 to the power of the number of qubits, since a size larger than the device cannot be run. A device that has reached its ceiling shows nothing further about its quality: a machine with 5 qubits and very good gates scores 32 and so does one that is only just good enough at 5. The score also moves in jumps, a doubling at a time, so two devices with volumes 32 and 64 can be close in gate error and differ by a single pass. In the lab the thresholds in error at three to six qubits are 0.26, 0.085, 0.080 and 0.045 per block, and a step between neighbouring volumes corresponds to anything from a few percent to a factor of three in error.",
        ],
      },
      {
        h: "Worked example: what a reader should ask",
        list: [
          "What sizes were tried and what was the result at each? A pass at 5 and a fail at 6 says more than the volume alone.",
          "How many circuits and how many shots? The lab shows that the margin depends on both.",
          "How were the heavy outputs scored and how was the confidence interval found?",
          "How were the qubits chosen and was the compiler specialised for the test?",
          "How many times was the experiment repeated, and was the pass reproduced?",
          "Is the error in the model a gate error or a system error, and have the individual errors been measured separately?",
        ],
      },
      {
        h: "Other tests that answer other questions",
        p: [
          "Randomized benchmarking measures the average error of gates and says little about a circuit as a whole. Cross-entropy benchmarking, used in random circuit sampling experiments, compares the measured distribution with the ideal one over many outputs, and the dictionary entry on this site describes it. Application-level tests run the circuits of a real algorithm and measure how often the right answer appears. None of them replaces the others. I do not rank them, since which is best depends on what you need to know.",
        ],
        callout: "Quantum volume answers the question 'can this machine run this family of random square circuits'. It does not answer 'will this machine solve my problem', and it does not say how far the machine is from a fault-tolerant computer.",
      },
    ],
    tryIt: [
      { label: "Lab: Pass or fail tab, see the scatter of a single experiment", href: "/quantum-volume-lab" },
      { label: "Dictionary: cross-entropy benchmarking", href: "/dictionary/cross-entropy-benchmarking" },
      { label: "Future: benchmarking and verification", href: "/future/benchmarking-verification-future" },
    ],
    faq: [
      { q: "Is a higher quantum volume always better?", a: "It means the machine passes a harder test of this kind. It does not guarantee better results on a particular task." },
      { q: "Can the test be gamed?", a: "Compiler optimisation is allowed by design, and some choices, such as picking the best qubits, are legitimate. Reports should state them. I do not claim any particular result was misleading." },
      { q: "Why not run the test for 50 qubits?", a: "Because the ideal heavy outputs need a classical calculation that grows as 2 to the power n." },
      { q: "Does the lab say how a real device would score?", a: "No. It uses an idealised noise model, and the guides explain what it leaves out." },
      { q: "Is quantum volume related to error correction?", a: "Not directly. It does not measure the logical error rate, and a high volume does not say how many physical qubits per logical qubit are needed." },
    ],
    related: ["connectivity-compilation-and-what-is-hidden", "the-pass-criterion-and-statistics", "what-quantum-volume-is"],
  },
  {
    slug: "reproduce-the-qv-lab-in-python",
    title: "Reproduce the quantum volume lab in Python with NumPy and SciPy",
    summary: "A short script that draws random model circuits with SciPy, simulates the noisy circuit as a density matrix with Pauli operators, computes heavy output probabilities and runs the pass test, with its output.",
    minutes: 7,
    sections: [
      {
        h: "Why check the lab against a second implementation",
        p: [
          "The lab draws its random unitaries with its own Gaussian and Gram-Schmidt code, and it applies the noise as a partial trace followed by a mixing step on the density matrix. These are the places where a mistake would be easy to make and hard to see. The script below uses different tools for each. SciPy supplies the random unitaries, and the noise is built from the sixteen two-qubit Pauli operators, as a weighted sum of conjugations. If both agree, the lab's engine is doing what its description says.",
          "The checking guide that follows does the stronger test: for three fixed circuits, Qiskit’s density matrices give the lab’s output distributions to about 10⁻¹⁶. The script here compares averages over many random circuits, which is a weaker test, and it also checks the relation between q and the infidelity.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "quantum_volume.py", code: DEMO, note: "Needs NumPy and SciPy. Run as python3 quantum_volume.py. It takes about two seconds." }],
      },
      {
        h: "Output from one run",
        p: [
          "This is the output of the script, run again on 19 December 2026, identical to the earlier run. Both random generators have fixed seeds, so a rerun with the same library versions gives the same numbers.",
        ],
        code: [{ title: "Output", code: OUT }],
      },
      {
        h: "What each part does",
        p: [
          "The function apply_pair multiplies a four-by-four matrix into two chosen axes of the density matrix, stored as a tensor with one axis for each row bit and one for each column bit. It is applied once to the row axes with the matrix and once to the column axes with its complex conjugate, which is the same as multiplying by the matrix on one side and by its conjugate transpose on the other. The function evolve runs the circuit. After each block it adds the depolarizing step as (1 − q) times the state plus q/16 times the sum over the sixteen Pauli operators of the pair acting on the state.",
          "That sum is the same channel as replacing the pair by the maximally mixed state, a standard identity for the Pauli twirl that I use here without proof. The function model_circuit builds four layers with a random permutation each and two Haar-random blocks per layer. The function heavy_weight sums the noisy probabilities over the outputs whose ideal probability is above the median.",
        ],
      },
      {
        h: "How to read the output",
        list: [
          "The first line is the ideal heavy output probability averaged over 300 circuits, 0.8432. The lab's table gives 0.844 for four qubits, also with 300 circuits. The two differ by 0.001, which is smaller than the sampling error of about 0.003 (0.050 divided by the square root of 300).",
          "The second line checks the relation r = 3q/4. The channel built from the Paulis has an average infidelity of 0.0500 for the q that the lab uses for r = 0.05.",
          "The third line gives the noisy heavy output probability of 0.7242 for 40 circuits. The lab's table has 0.732 for 40 other circuits. The difference of 0.007 is less than one standard error of the difference, which is about 0.009, since the spread between circuits is about 0.042 and each mean over 40 circuits is uncertain by about 0.007. This is consistent with agreement and is not a precise match.",
          "The last line runs the pass test with 50 circuits and 100 shots at r = 0.075. The fraction is 0.6930, the standard error 0.0065, the lower end 0.6800, and the device passes. The true mean at this r is about 0.68, and the repeated experiments in the lab show that such a run passes the lab’s test only about half the time, so this pass is partly luck. The published test would not pass it at all: it asks for at least 100 circuits, and with 50 the lower end is 0.693 − 2 √(0.693 × 0.307/50) = 0.563.",
        ],
      },
      {
        h: "How big the sampling errors are",
        p: [
          "A check of this kind is only meaningful if you know how much the numbers are expected to differ. The standard error of a mean over N circuits is the spread between circuits divided by the square root of N. For the ideal heavy output probability at four qubits the spread is about 0.050 (my measurement with the lab's engine on 200 circuits), so 300 circuits give 0.003 and the two means agree to within a third of that. For the noisy value at r = 0.05 the spread is about 0.042, so 40 circuits give 0.007. Two independent sets of 40 circuits then differ by 0.009 or so, which is the scale of the observed gap.",
          "If the two implementations disagreed by several standard errors, the first things to check would be the order of the matrix indices and the placement of the conjugate. The lab's engine uses the index of a pair as two times the bit of the second qubit plus the bit of the first, and a different convention changes which circuit is meant and not the statistics. For the averages in this script, the convention does not matter, which is part of why the check is a weak one and why the fixed-circuit comparison in the checking guide was also done.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change n to 3 or 5 and compare the ideal heavy output probability with the lab's table.",
          "Change the number of layers and see how the ideal value depends on depth.",
          "Replace the depolarizing step with a small coherent rotation after each block and see how h responds. The lab has no such noise.",
          "Repeat the last experiment 50 times with different seeds and count the passes.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Comparing numbers from different circuits and expecting an exact match. Only averages over many circuits are comparable.",
          "Taking the heavy set from the noisy distribution.",
          "Using a random-matrix routine that is not Haar. Matrices with independent random entries are not unitary.",
          "Treating the check as validation of the physics. It confirms that the lab simulates its model correctly, and it does not show that the model describes a device.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the One circuit tab", href: "/quantum-volume-lab" },
      { label: "Lab: compare with the Pass or fail tab", href: "/quantum-volume-lab" },
      { label: "Guide: The pass criterion and statistics", href: "/quantum-volume-lab#the-pass-criterion-and-statistics" },
    ],
    faq: [
      { q: "Do I need SciPy?", a: "For the random unitaries, yes, through scipy.stats.unitary_group. The rest needs only NumPy." },
      { q: "How long does the script take?", a: "About two seconds on an ordinary computer." },
      { q: "Why is the density matrix stored as a tensor?", a: "So that a four-by-four matrix can be applied to two chosen qubits without building a 16 by 16 matrix for each block." },
      { q: "Will I get the same numbers as the lab?", a: "Only on average. The circuits are different, and the averages agree within their sampling errors." },
      { q: "Can I go to more qubits?", a: "A few more, since the density matrix grows as 4 to the power n. The lab stops at six." },
    ],
    related: ["noise-and-the-heavy-output-probability", "the-pass-criterion-and-statistics", "model-circuits-and-heavy-outputs"],
  },
  {
    slug: "check-the-quantum-volume-lab",
    title: "Checking every number against Qiskit, NumPy and SciPy",
    summary: "Two scripts, one that runs the lab’s own engine and one that rebuilds the circuits and the noise in Qiskit, what agreed to the last digit, what agreed within sampling noise, and the pass test that turned out to be far stricter in the published version.",
    minutes: 11,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from a short TypeScript engine that runs in your browser. It draws random two-qubit unitaries from Gaussian numbers, applies them to a state vector and to a density matrix with its own index arithmetic, adds pair depolarizing noise through a partial trace, flips readout bits, and finds the heavy outputs from a median. None of that would crash if it were wrong. A conjugate in the wrong place, a qubit order swapped or a partial trace over the wrong pair would still give smooth, plausible probabilities, and every table on the page would inherit the mistake. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab’s own engine with the TypeScript compiler and runs it outside the browser. It prints the block counts, the four tables of the page with the spread between circuits, the readout figures, sixty repeated experiments near the threshold, the ladder of sizes at three error rates, worked examples of both pass tests, and three fixed circuits with their full output distributions. It writes all of this to a file called lab.json.",
          "The second script, check_python.py, reads that file and recomputes what it can another way. The three fixed circuits are rebuilt in Qiskit from the lab’s own unitaries, and their ideal and noisy output distributions are computed with Qiskit’s Statevector and DensityMatrix classes, with the noise built as a Kraus channel from the sixteen two-qubit Pauli products. The relation between the depolarizing probability and the average infidelity is checked with Qiskit’s average_gate_fidelity. New model circuits are drawn with SciPy’s Haar-random unitaries, and their means are compared with the lab’s. The published pass test is evaluated in its original form, with counts of heavy outputs, and compared with the form the lab uses.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: [
          "The script compiles the engine file and imports it as ordinary JavaScript. It calls the same functions that the tabs and tables call, with the same seeds, and records the seeds of every new run, so that each number on the page can be reproduced. It runs in about seven seconds.",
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
          "The simulator. For three fixed circuits, of three, four and five qubits, with pair depolarizing probabilities of 0.3 and 0.1 and readout flips of 2 and 1 per cent, Qiskit’s density matrices give the same output distribution as the lab’s engine to about 10⁻¹⁶ in every entry. The ideal distributions from Qiskit’s Statevector agree to the same precision. This is the strongest check on the page, because it tests the matrix arithmetic, the qubit order and the noise directly, circuit by circuit.",
          "The noise parameter. Qiskit’s average gate fidelity of the pair depolarizing channel confirms that an infidelity r corresponds to a depolarizing probability q = 4r/3, at four values of r, to 10⁻¹².",
          "The published pass test. Equation 32 of Cross and colleagues, written with counts of heavy outputs, circuits and shots, equals h − 2 √(h(1 − h)/n_c) to 10⁻¹⁶ for four cases, and the level a mean must reach to pass with 100 or 200 circuits, found by the lab with bisection, matches the root of the quadratic to 10⁻⁹.",
          "The tables. The model, noise, scaling and threshold tables, rerun from the engine, reproduce every value printed in the guides, including the six-qubit threshold of 0.045, which comes from 12 circuits with seed 13.",
        ],
      },
      {
        h: "What agreed within noise",
        p: [
          "The model circuits are random, so a second implementation with its own random numbers can only agree on averages. Drawing new circuits with SciPy’s Haar unitaries and simulating them in Qiskit gives mean ideal heavy output probabilities of 0.797, 0.851, 0.841 and 0.857 for two to five qubits, against the lab’s 0.788, 0.846, 0.844 and 0.860. The differences are 0.7 to 2.1 combined standard errors. The spreads between circuits agree to within 0.002. With noise at r = 0.05, forty independent circuits per size give 0.813, 0.721 and 0.726 for three, four and five qubits, against the lab’s 0.788, 0.732 and 0.713, again within two standard errors.",
          "This settles a question that one of the guides had left open. The lab’s three-qubit circuits give a higher ideal value, 0.846, than random states of dimension 8, which give 0.818. If that excess came from a fault in the lab’s random unitaries, an independent implementation would not show it. Qiskit with SciPy’s unitaries gives 0.851, so the excess is a property of the three-block circuits themselves.",
          "Random states, drawn directly with NumPy, give 0.791, 0.818, 0.832, 0.839 and 0.843 for dimensions 4 to 64, each with a standard error below 0.001. They rise towards (1 + ln 2)/2 = 0.8466, as the exponential shape predicts.",
        ],
      },
      {
        h: "What changed as a result",
        list: [
          "The pass test. Cross and colleagues assume the worst case, in which each circuit’s heavy probability is either 0 or 1, so their margin depends only on the number of circuits: a mean of 0.753 is needed with 100 circuits and 0.729 with 200, whatever the shots. The lab’s binomial margin over all shots needs only about 0.676 with 10,000 shots. The lab now shows the published test beside its own, in the Pass or fail and Largest passing size tabs and in the threshold table. With 200 circuits the four-qubit threshold falls from 0.085 to 0.049, and at r = 0.05 the ladder stops at three qubits instead of five.",
          "Repeated experiments. The spread and pass rates near the threshold could not be reproduced exactly, because their seeds were not recorded. A recorded rerun gives spreads of 0.0076, 0.0075 and 0.0077 and pass rates of 100, 52 and 0 per cent at r = 0.06, 0.075 and 0.09, against 0.0078, 0.0073, 0.0070 and 100, 42 and 2 per cent before. The guides now give the recorded figures.",
          "Spreads and readout. The spreads between circuits for four and five qubits and the readout figures moved by up to 0.005 in a recorded rerun, and the guides now give those values and name the circuits used.",
          "A rounded value. In one worked example the lower bound is 0.6656, not 0.6657.",
          "Sources. Every statement that cited a paper without opening it now names what the paper says, from the opened text.",
        ],
        callout: "Qiskit reproduces the lab’s output distributions exactly. The one real change is the pass test: the published version of Cross and colleagues is much stricter than the lab’s, and the lab now shows both.",
      },
    ],
    tryIt: [
      { label: "Lab, Pass or fail tab: compare the lab’s lower bound with the published one", href: "/quantum-volume-lab" },
      { label: "Guide: The pass criterion and statistics", href: "/quantum-volume-lab#the-pass-criterion-and-statistics" },
    ],
    faq: [
      { q: "Why compare fixed circuits and not only averages?", a: "Averages over random circuits can agree even when the simulator has a bug that changes which circuit is meant, such as a swapped qubit order. A fixed circuit compared entry by entry cannot hide that." },
      { q: "Why does the published test not depend on shots?", a: "It assumes that each circuit gives heavy outputs either always or never, so all the shots of one circuit count as a single trial. That is the worst case for the spread between circuits." },
      { q: "Is the lab’s own test wrong?", a: "It is a different, simpler test that ignores the spread between circuits. The repeated experiments show it is a little optimistic, and the published one is much more cautious." },
    ],
    related: ["the-pass-criterion-and-statistics", "reproduce-the-qv-lab-in-python", "what-the-sources-say-about-quantum-volume"],
  },
  {
    slug: "what-the-sources-say-about-quantum-volume",
    title: "What the sources say about quantum volume",
    summary: "The five papers behind this page, which were opened and read: what each one reports, which formula or number on the page it supports, and where the lab departs from them.",
    minutes: 8,
    sections: [
      {
        h: "How the sources were used",
        p: [
          "An earlier version of this page cited its sources without opening them, and said so. For this version each source was opened, and the list at the foot of the page says how much of each was read: the full text, the main sections, or the abstract. A number or formula is attributed to a paper only where it appears there. The tables apply those formulas to the lab’s idealised model, and their numbers are the lab’s own.",
        ],
      },
      {
        h: "The definition",
        p: [
          "Cross, Bishop, Sheldon, Nation and Gambetta defined quantum volume in Physical Review A in 2019 and measured it on transmon devices, with values up to 16. A model circuit of width m and depth d applies, in each layer, a uniformly random permutation of the qubits followed by two-qubit blocks drawn from the Haar measure on SU(4), which is what the lab does. Heavy outputs are the bit strings whose ideal probability exceeds the median, and an ideal device lands on one with probability approaching (1 + ln 2)/2, about 0.85, while a fully depolarized one gives one half.",
          "The volume is defined through the largest depth d(m) that passes at width m, with every smaller depth also passing, and log₂ of the volume is the m that maximises min(m, d(m)). In words, it is the largest square circuit the device runs successfully. The paper does not say that every smaller width must also pass, so the lab’s rule that all smaller sizes must pass is an addition, and the guides call it a convention.",
          "The paper also estimates how the achievable depth relates to error. For independent stochastic errors, m times the achievable depth is about one over an effective error rate, which grows with the square root of m on a square grid. The lab does not use this estimate, since its tables come from exact simulation.",
        ],
      },
      {
        h: "The pass test",
        p: [
          "A depth counts as achieved if the heavy output probability is above two thirds with confidence. The paper’s appendix takes the worst case, in which the heavy probability of each circuit is either zero or one, so that the count of heavy outputs divided by the shots per circuit is binomial in the number of circuits. With a normal approximation, which needs at least 100 circuits, the test in its equation 32 is that n_h less two times the square root of n_h(n_s − n_h/n_c), divided by n_c n_s, exceeds two thirds. The paper calls z = 2 a 97.5 per cent one-sided interval. Dividing through gives h − 2 √(h(1 − h)/n_c), which does not depend on the number of shots.",
          "Baldwin, Mayer, Brown, Ryan-Anderson and Hayes re-examined the test in Quantum in 2022. They report that the original interval falls short of its intended coverage for single-shot experiments and exceeds it for typical shot counts, and they propose a construction that reaches the intended coverage with fewer circuits. They also study the ideal distributions at small sizes, the effect of common compiler optimisations, and an efficient way to estimate the expected heavy output probability under different error models. The lab does not implement their interval.",
        ],
      },
      {
        h: "Where two thirds and 0.85 come from",
        p: [
          "Aaronson and Chen define the heavy output generation problem: given a random circuit, produce outputs at least two thirds of which have greater than the median probability in the circuit’s output distribution. A footnote gives (1 + ln 2)/2 ≈ 0.847 as the fraction an ideal device achieves, as a heuristic that assumes the output probabilities are exponentially distributed. This is the same derivation that the model circuits guide works through.",
        ],
      },
      {
        h: "Compiling a block",
        p: [
          "Vatan and Williams, in Physical Review A in 2004, show that a general two-qubit gate can be built from at most three CNOT gates and fifteen elementary one-qubit gates, and that a purely real two-qubit gate needs at most two CNOTs and twelve one-qubit gates. Cross and colleagues use the same fact, that three CNOTs cover all of SU(4). The guides use it for the rule of thumb that a block costs about three native two-qubit gates.",
        ],
      },
      {
        h: "Beyond the square",
        p: [
          "Blume-Kohout and Young, in Quantum in 2020, propose volumetric benchmarks, which generalise the quantum volume benchmark. Quantum volume uses a family of square circuits, and their framework uncouples depth and width so that time and space trade-offs can be studied. The guide on what the volume does not tell you uses this to explain why a device good at deep, narrow circuits or wide, shallow ones can still score modestly.",
        ],
      },
      {
        h: "Where the lab departs from the sources",
        list: [
          "Noise. The lab has only pair depolarizing noise and readout flips. Cross and colleagues simulated depolarizing noise with average error rates from their devices, and measured real devices, whose noise is richer.",
          "Connectivity. The lab lets any two qubits interact. The paper’s devices had fixed couplings, and its effective error grows with the square root of m on a grid.",
          "Statistics. The lab’s own margin uses all shots. It now also shows the paper’s worst-case test, and Baldwin and colleagues give a third, better-calibrated interval that the lab does not have.",
          "The ladder. The lab requires every smaller width to pass, which the paper does not state.",
        ],
        callout: "Five opened sources: Cross and colleagues for the definition and the pass test, Aaronson and Chen for heavy outputs and two thirds, Baldwin and colleagues for a closer look at the statistics, Vatan and Williams for compiling a block, and Blume-Kohout and Young for benchmarks beyond the square.",
      },
    ],
    tryIt: [
      { label: "Lab, Largest passing size tab: compare the lab’s ladder with the published test", href: "/quantum-volume-lab" },
      { label: "Research: Cross et al., quantum volume", href: "/research/cross-quantum-volume-2019" },
    ],
    faq: [
      { q: "What volumes did the original paper measure?", a: "Values up to 16 on transmon devices, according to its abstract." },
      { q: "Does the published test need many shots?", a: "No. Its margin depends only on the number of circuits, at least 100. Baldwin and colleagues show that this is more cautious than necessary for typical shot counts." },
      { q: "Why does the lab keep its own simpler test?", a: "To show how shot noise alone moves the failing point. The published test is shown beside it so that the difference is visible." },
    ],
    related: ["check-the-quantum-volume-lab", "the-pass-criterion-and-statistics", "what-quantum-volume-is"],
  },
];

export function getGuide(slug: string): QvGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
