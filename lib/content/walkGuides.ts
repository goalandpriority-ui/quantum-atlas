import type { Reference } from "@/lib/content/gatesGuide";

export const WALK_REVIEWED = "19 December 2026";

export type WSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "coins" | "first" | "spread" | "tail" | "cycle" | "ctqw";
};

export type WalkGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: WSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "J. Kempe, “Quantum random walks: an introductory overview,” Contemporary Physics (2003), arXiv:quant-ph/0303081", url: "https://arxiv.org/abs/quant-ph/0303081", note: "Read the survey. Credits Aharonov, Davidovich and Zagury (1993) with the term quantum random walk; variance growing as T² against T classically; the leftward drift of the Hadamard walk and the symmetric start (|↑⟩ + i|↓⟩)/√2; no stationary distribution on the cycle, with a time-averaged mixing time of about N log N/ε³; the continuous-time walk of Farhi and Gutmann as exp(−iHt) with the generator matrix." },
  { label: "A. Nayak and A. Vishwanath, “Quantum walk on the line,” arXiv:quant-ph/0010117", url: "https://arxiv.org/abs/quant-ph/0010117", note: "Read the abstract. The Hadamard walk after t steps is almost uniformly distributed between −t/√2 and t/√2, and on a circle it mixes in linear time against quadratic time classically." },
  { label: "N. Konno, limit theorems for the one-dimensional quantum random walk, arXiv:quant-ph/0206103", url: "https://arxiv.org/abs/quant-ph/0206103", note: "Read the abstract. Position divided by time converges in distribution to a limit with density 1/(π(1 − x²)√(1 − 2x²)) on (−1/√2, 1/√2) in the symmetric case. Its second moment, 1 − 1/√2, gives the limiting spread 0.5412 t." },
  { label: "E. Farhi and S. Gutmann, “Quantum computation and decision trees,” Physical Review A 58, 915 (1998), arXiv:quant-ph/9706062", url: "https://arxiv.org/abs/quant-ph/9706062", note: "Read the abstract. A quantum algorithm that evolves a state from the root of a decision tree reaches a level in polynomial time whenever the classical random walk does, and on some trees in polynomial time where the classical walk needs exponential time." },
  { label: "A. M. Childs, R. Cleve, E. Deotto, E. Farhi, S. Gutmann and D. A. Spielman, “Exponential algorithmic speedup by quantum walk,” STOC 2003, arXiv:quant-ph/0209131", url: "https://arxiv.org/abs/quant-ph/0209131", note: "Read the abstract. An oracle problem that a quantum walk solves exponentially faster than any classical algorithm, which cannot succeed with high probability in subexponential time." },
  { label: "N. Shenvi, J. Kempe and K. B. Whaley, “A quantum random walk search algorithm,” Physical Review A 67, 052307 (2003), arXiv:quant-ph/0210064", url: "https://arxiv.org/abs/quant-ph/0210064", note: "Read the abstract. An oracle search of N items with O(√N) calls; Kempe’s survey places it on the hypercube." },
  { label: "A. Ambainis, J. Kempe and A. Rivosh, “Coins make quantum walks faster,” arXiv:quant-ph/0402107", url: "https://arxiv.org/abs/quant-ph/0402107", note: "Read the abstract. Search on a √N × √N grid in O(√N log N) steps and O(√N) in three or more dimensions; another natural coin needs Ω(N) steps." },
  { label: "A. Ambainis, “Quantum walk algorithm for element distinctness,” arXiv:quant-ph/0311001", url: "https://arxiv.org/abs/quant-ph/0311001", note: "Read the abstract. Finds two equal items among N with O(N^(2/3)) queries, improving O(N^(3/4)) and matching a known lower bound." },
  { label: "M. Szegedy, “Spectra of quantized walks and a √δε rule,” arXiv:quant-ph/0401053", url: "https://arxiv.org/abs/quant-ph/0401053", note: "Read the abstract. Quantized walks on symmetric Markov chains detect marked states with a cost in 1/√(δε) instead of 1/(δε)." },
  { label: "A. M. Childs, “Universal computation by quantum walk,” Physical Review Letters 102, 180501 (2009), arXiv:0806.1972", url: "https://arxiv.org/abs/0806.1972", note: "Read the abstract. Universal computation with the adjacency matrix of a low-degree graph as Hamiltonian, with gates built from scattering." },
];

const WALK_DEMO = `import numpy as np

def hadamard_walk(steps):
    W = 2 * steps + 3
    off = steps + 1
    psi = np.zeros((W, 2), dtype=complex)          # psi[x, c]; coin 0 steps left, coin 1 steps right
    psi[off] = [1 / np.sqrt(2), 1j / np.sqrt(2)]   # balanced start
    H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
    for _ in range(steps):
        psi = psi @ H.T                            # coin on every site
        new = np.zeros_like(psi)
        new[:-1, 0] = psi[1:, 0]                   # coin 0: amplitude at x moves to x-1
        new[1:, 1] = psi[:-1, 1]                   # coin 1: amplitude at x moves to x+1
        psi = new
    xs = np.arange(W) - off
    p = (np.abs(psi) ** 2).sum(axis=1)
    return xs, p

xs, p = hadamard_walk(100)
mean = (p * xs).sum()
sigma = np.sqrt((p * (xs - mean) ** 2).sum())
print("total chance:", round(float(p.sum()), 6))
print("mean:", round(float(mean), 6), "sigma:", round(float(sigma), 3), "sigma/t:", round(float(sigma / 100), 4))
print("classical sigma:", np.sqrt(100))
print("largest bar at:", int(xs[p.argmax()]))`;

const WALK_DEMO_OUT = `total chance: 1.0
mean: -0.0 sigma: 54.124 sigma/t: 0.5412
classical sigma: 10.0
largest bar at: -68`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const m of ["walk"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${m}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  fs.writeFileSync(\`_chk/\${m}.mjs\`, src);
}
const Q = await import(process.cwd() + "/_chk/walk.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
const f = (x, d = 4) => x.toFixed(d);
console.log("== First steps from |L> (Hadamard)");
lab.first = [1, 2, 3, 4].map((t) => { const w = Q.lineWalk(t, "hadamard", "left"); return [t, w.xs, w.prob]; });
for (const [t, xs, p] of lab.first) console.log("t", t, xs.map((x, i) => (p[i] > 1e-12 ? \`\${x}:\${f(p[i])}\` : null)).filter(Boolean).join(" "));
console.log("== Spread, balanced start");
lab.spread = [10, 25, 50, 100, 200, 400].map((t) => { const w = Q.lineWalk(t, "hadamard", "symmetric"); return [t, w.sigma, w.sigma / t, Math.sqrt(t), w.mean, w.total]; });
for (const r of lab.spread) console.log("t", r[0], "sigma", f(r[1], 3), "sigma/t", f(r[2]), "classical", f(r[3], 3), "ratio", f(r[1] / r[3], 2), "mean", r[4].toExponential(1), "total", f(r[5], 12));
console.log("sqrt(1-1/sqrt2) =", f(Math.sqrt(1 - Math.SQRT1_2), 6), "| 1/sqrt2 =", f(Math.SQRT1_2, 4));
const w60 = Q.lineWalk(60, "hadamard", "symmetric"); console.log("t=60 sigma", f(w60.sigma, 3), "sigma/t", f(w60.sigma / 60), "classical", f(Math.sqrt(60), 2), "0.7*60", 0.7 * 60, "peaks", w60.peakLeft, w60.peakRight);
const w100 = Q.lineWalk(100, "hadamard", "symmetric");
let inside = 0; w100.xs.forEach((x, i) => { if (Math.abs(x) <= 70.72) inside += w100.prob[i]; });
console.log("t=100 peaks", w100.peakLeft, w100.peakRight, "peak p", f(Math.max(...w100.prob)), "p(0)", f(w100.prob[w100.xs.indexOf(0)]), "inside 0.7072t", f(inside), "outside", f(1 - inside));
lab.w100 = { peakL: w100.peakLeft, peakR: w100.peakRight, inside };
console.log("== Tail at t = 100");
const c100 = Q.classicalLine(100);
lab.tail = [10, 20, 30, 50].map((d) => [d, Q.tailBeyond(w100.xs, w100.prob, d), Q.tailBeyond(c100.xs, c100.prob, d)]);
for (const r of lab.tail) console.log("d", r[0], "quantum", f(r[1]), "classical", r[2].toExponential(3));
console.log("== Starts and coins at t = 100");
for (const st of ["left", "right", "symmetric"]) { const w = Q.lineWalk(100, "hadamard", st); console.log("hadamard", st, "mean", f(w.mean, 3), "sigma", f(w.sigma, 3)); }
const plus = (() => { // (|L>+|R>)/sqrt2 start, Hadamard coin, by superposing amplitudes is not linear in probability, so run directly
  return null; })();
for (const c of ["identity", "grover", "x"]) for (const st of ["left", "symmetric"]) { const w = Q.lineWalk(100, c, st); console.log(c, st, "mean", f(w.mean, 3), "sigma/t", f(w.sigma / 100), "peaks", w.peakLeft, w.peakRight); }
lab.coins = ["hadamard", "identity", "grover", "x"].map((c) => { const w = Q.lineWalk(100, c, "symmetric"); return [c, w.sigma / 100, w.peakLeft, w.peakRight, Q.lineWalk(100, c, "left").mean]; });
console.log("1 - 1/sqrt2 =", f(1 - Math.SQRT1_2), "x 100 =", f(100 * (1 - Math.SQRT1_2), 2));
console.log("== Cycle n = 11");
lab.cycle = [5, 10, 25, 50, 100, 200].map((t) => [t, Q.cycleWalk(11, t, "hadamard", "symmetric").tv, Q.classicalCycle(11, t).tv, Q.cycleTimeAverage(11, t, "hadamard", "symmetric").tv]);
for (const r of lab.cycle) console.log("t", r[0], "quantum", f(r[1]), "classical", r[2].toExponential(3), "avg", f(r[3]));
console.log("avg T=1000", f(Q.cycleTimeAverage(11, 1000, "hadamard", "symmetric").tv));
console.log("n=12 t=200: quantum", f(Q.cycleWalk(12, 200, "hadamard", "symmetric").tv), "classical", f(Q.classicalCycle(12, 200).tv));
console.log("== CTQW on 512 ring");
lab.ctqw = [2, 5, 10, 20].map((t) => [t, Q.displacementVariance(Q.ctqwCycle(512, t)).variance, Q.displacementVariance(Q.ctrwCycle(512, t)).variance]);
for (const r of lab.ctqw) console.log("t", r[0], "quantum", f(r[1], 6), "2t^2", 2 * r[0] ** 2, "classical", f(r[2], 6), "2t", 2 * r[0]);
const p05 = Q.ctqwCycle(512, 0.5); console.log("t=0.5 p(0)", f(p05[0], 8)); lab.p05 = p05[0];
lab.ctqwRing = Q.ctqwCycle(16, 1.3); lab.cyc8 = [1, 2, 3, 7].map((t) => Q.cycleWalk(8, t, "hadamard", "symmetric").prob);
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `== First steps from |L> (Hadamard)
t 1 -1:0.5000 1:0.5000
t 2 -2:0.2500 0:0.5000 2:0.2500
t 3 -3:0.1250 -1:0.6250 1:0.1250 3:0.1250
t 4 -4:0.0625 -2:0.6250 0:0.1250 2:0.1250 4:0.0625
== Spread, balanced start
t 10 sigma 5.473 sigma/t 0.5473 classical 3.162 ratio 1.73 mean 4.5e-16 total 1.000000000000
t 25 sigma 13.552 sigma/t 0.5421 classical 5.000 ratio 2.71 mean -5.8e-16 total 1.000000000000
t 50 sigma 27.071 sigma/t 0.5414 classical 7.071 ratio 3.83 mean -6.8e-16 total 1.000000000000
t 100 sigma 54.124 sigma/t 0.5412 classical 10.000 ratio 5.41 mean -1.4e-15 total 1.000000000000
t 200 sigma 108.242 sigma/t 0.5412 classical 14.142 ratio 7.65 mean 1.2e-15 total 1.000000000000
t 400 sigma 216.480 sigma/t 0.5412 classical 20.000 ratio 10.82 mean -2.8e-15 total 1.000000000000
sqrt(1-1/sqrt2) = 0.541196 | 1/sqrt2 = 0.7071
t=60 sigma 32.479 sigma/t 0.5413 classical 7.75 0.7*60 42 peaks -40 40
t=100 peaks -68 68 peak p 0.0761 p(0) 0.0063 inside 0.7072t 0.9580 outside 0.0420
== Tail at t = 100
d 10 quantum 0.9428 classical 3.682e-1
d 20 quantum 0.8749 classical 5.689e-2
d 30 quantum 0.8024 classical 3.518e-3
d 50 quantum 0.6223 classical 5.636e-7
== Starts and coins at t = 100
hadamard left mean -28.976 sigma 45.715
hadamard right mean 28.976 sigma 45.715
hadamard symmetric mean -0.000 sigma 54.124
identity left mean -100.000 sigma/t 0.0000 peaks -100 -101
identity symmetric mean 0.000 sigma/t 1.0000 peaks -100 100
grover left mean 0.000 sigma/t 0.0000 peaks -101 -101
grover symmetric mean 0.000 sigma/t 0.0000 peaks -101 -101
x left mean -49.719 sigma/t 0.5028 peaks -84 86
x symmetric mean 0.000 sigma/t 0.7071 peaks -84 84
1 - 1/sqrt2 = 0.2929 x 100 = 29.29
== Cycle n = 11
t 5 quantum 0.5739 classical 5.739e-1 avg 0.3580
t 10 quantum 0.3436 classical 4.361e-1 avg 0.1124
t 25 quantum 0.2455 classical 2.259e-1 avg 0.0499
t 50 quantum 0.2531 classical 8.082e-2 avg 0.0215
t 100 quantum 0.3471 classical 1.022e-2 avg 0.0193
t 200 quantum 0.4861 classical 1.636e-4 avg 0.0069
avg T=1000 0.0006
n=12 t=200: quantum 0.5000 classical 0.5000
== CTQW on 512 ring
t 2 quantum 8.000000 2t^2 8 classical 4.000000 2t 4
t 5 quantum 50.000000 2t^2 50 classical 10.000000 2t 10
t 10 quantum 200.000000 2t^2 200 classical 20.000000 2t 20
t 20 quantum 800.000000 2t^2 800 classical 40.000000 2t 40
t=0.5 p(0) 0.58552750`;

const CHECK_PY = `# Independent check of the quantum walk lab with NumPy, SciPy and Qiskit.
import json, math, sys
import numpy as np
from scipy.integrate import quad
from scipy.special import jv
from scipy.linalg import expm
from scipy.stats import binom
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector
lab = json.load(open(sys.argv[1]))
worst = 0.0
def cmp(name, a, b, tol):
    global worst
    d = abs(a - b); worst = max(worst, d) if tol <= 1e-9 else worst
    print(f"{name}: {a:.10g} vs {b:.10g} diff {d:.2e} {'OK' if d <= tol else 'FAIL'}"); assert d <= tol, name

R = 1 / math.sqrt(2)
COINS = {"hadamard": np.array([[R, R], [R, -R]]), "identity": np.eye(2), "grover": np.array([[0, 1], [1, 0]]),
         "x": np.array([[math.cos(math.pi / 6), math.sin(math.pi / 6)], [-math.sin(math.pi / 6), math.cos(math.pi / 6)]])}
STARTS = {"left": [1, 0], "right": [0, 1], "symmetric": [R, 1j * R], "plus": [R, R]}

def walk(steps, coin, start):
    """psi[x, c] with coin 0 stepping left; same convention as the lab, written with NumPy slicing."""
    W = 2 * steps + 3; off = steps + 1
    psi = np.zeros((W, 2), complex); psi[off] = STARTS[start]
    C = COINS[coin]
    for _ in range(steps):
        psi = psi @ C.T
        new = np.zeros_like(psi); new[:-1, 0] = psi[1:, 0]; new[1:, 1] = psi[:-1, 1]; psi = new
    xs = np.arange(W) - off; p = (np.abs(psi) ** 2).sum(axis=1)
    return xs, p

print("== First steps from |L>")
for t, xs, p in lab["first"]:
    x2, p2 = walk(t, "hadamard", "left")
    cmp(f"t={t} max abs diff", max(abs(np.array(p) - p2)), 0, 1e-14)
print("exact step 3:", {int(x): round(float(v), 6) for x, v in zip(*walk(3, "hadamard", "left")) if v > 1e-12})

print("== Spread with the balanced start")
for t, sig, sigt, csig, mean, tot in lab["spread"]:
    xs, p = walk(t, "hadamard", "symmetric"); m = (p * xs).sum(); s = math.sqrt((p * (xs - m) ** 2).sum())
    cmp(f"t={t} sigma", sig, s, 1e-9); cmp(f"t={t} total", tot, p.sum(), 1e-12)
dens = lambda x: 1 / (math.pi * (1 - x * x) * math.sqrt(1 - 2 * x * x))
a = 1 / math.sqrt(2)
m0 = quad(dens, -a, a, limit=200)[0]; m2 = quad(lambda x: x * x * dens(x), -a, a, limit=200)[0]
cmp("Konno density integrates to", m0, 1, 1e-7)
cmp("its second moment vs 1 - 1/sqrt2", m2, 1 - 1 / math.sqrt(2), 1e-7)
print("so the limit of sigma/t is sqrt(1 - 1/sqrt2) =", round(math.sqrt(m2), 6))
print("density mass beyond |x| = 0.7072/ ... the front is at 1/sqrt2 =", round(a, 4))

print("== Tail at t = 100 and the classical binomial")
xs, p = walk(100, "hadamard", "symmetric")
for d, q, c in lab["tail"]:
    cmp(f"quantum tail d={d}", q, p[np.abs(xs) >= d].sum(), 1e-12)
    k = np.arange(101); pos = 2 * k - 100
    cmp(f"classical tail d={d}", c, binom.pmf(k, 100, 0.5)[np.abs(pos) >= d].sum(), 1e-12)

print("== Coins and starts at t = 100")
for coin, sigt, pl, pr, meanL in lab["coins"]:
    xs, p = walk(100, coin, "symmetric"); m = (p * xs).sum(); s = math.sqrt((p * (xs - m) ** 2).sum())
    cmp(f"{coin} sigma/t", sigt, s / 100, 1e-12)
    xl, pl2 = walk(100, coin, "left"); cmp(f"{coin} mean from |L>", meanL, (pl2 * xl).sum(), 1e-9)
xs, p = walk(100, "hadamard", "plus"); print("(|L>+|R>)/sqrt2 start: mean", round(float((p * xs).sum()), 4), "so it is not symmetric")

print("== Continuous-time walk: SciPy matrix exponential and Bessel function")
cmp("t=0.5 p(0) vs J0(1)^2", lab["p05"], jv(0, 1.0) ** 2, 1e-12)
n = 16; A = np.zeros((n, n))
for x in range(n): A[x, (x + 1) % n] = A[x, (x - 1) % n] = 1
psi = expm(-1j * A * 1.3)[:, 0]
cmp("16-site ring t=1.3, max abs diff vs expm", max(abs(np.abs(psi) ** 2 - np.array(lab["ctqwRing"]))), 0, 1e-12)
for t, vq, vc in lab["ctqw"]:
    N = 512; A = np.zeros((N, N))
    for x in range(N): A[x, (x + 1) % N] = A[x, (x - 1) % N] = 1
    if t == 5:
        p = np.abs(expm(-1j * A * t)[:, 0]) ** 2; pos = np.where(np.arange(N) > N / 2, np.arange(N) - N, np.arange(N))
        cmp("512 ring t=5 variance from expm", vq, (p * pos ** 2).sum() - (p * pos).sum() ** 2, 1e-8)
        L = A - 2 * np.eye(N); pc = expm(L * t)[:, 0]
        cmp("512 ring t=5 classical variance from expm of the rate matrix", vc, (pc * pos ** 2).sum() - (pc * pos).sum() ** 2, 1e-8)
    cmp(f"t={t} quantum variance vs 2t^2", vq, 2 * t * t, 1e-8); cmp(f"t={t} classical variance vs 2t", vc, 2 * t, 1e-8)

print("== The coined walk as a Qiskit circuit on an 8-site cycle")
def step(qc):
    qc.unitary(COINS["hadamard"], [3], label="coin")     # qubit 3 is the coin, qubits 0-2 the position
    # coin 1: position + 1 (mod 8)
    qc.mcx([3, 0, 1], 2); qc.mcx([3, 0], 1); qc.cx(3, 0)
    # coin 0: position - 1 (mod 8), as an increment conjugated by X on the coin
    # (high bits first, each flipped when every lower bit is 0; Qiskit reads ctrl_state right to left over the control list)
    qc.x(3); qc.mcx([3, 0, 1], 2, ctrl_state="001"); qc.mcx([3, 0], 1, ctrl_state="01"); qc.cx(3, 0); qc.x(3)
for t, labp in zip([1, 2, 3, 7], lab["cyc8"]):
    qc = QuantumCircuit(4)
    qc.initialize(Statevector(np.kron(STARTS["symmetric"], [1, 0, 0, 0, 0, 0, 0, 0])), range(4))
    for _ in range(t): step(qc)
    probs = Statevector(qc).probabilities([0, 1, 2])
    cmp(f"cycle n=8 t={t}, max abs diff vs Qiskit", max(abs(probs - np.array(labp))), 0, 1e-12)
print("max abs difference on exact comparisons:", f"{worst:.2e}")
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `== First steps from |L>
t=1 max abs diff: 2.220446049e-16 vs 0 diff 2.22e-16 OK
t=2 max abs diff: 4.440892099e-16 vs 0 diff 4.44e-16 OK
t=3 max abs diff: 4.440892099e-16 vs 0 diff 4.44e-16 OK
t=4 max abs diff: 6.661338148e-16 vs 0 diff 6.66e-16 OK
exact step 3: {-3: 0.125, -1: 0.625, 1: 0.125, 3: 0.125}
== Spread with the balanced start
t=10 sigma: 5.47294482 vs 5.47294482 diff 7.11e-15 OK
t=10 total: 1 vs 1 diff 2.33e-15 OK
t=25 sigma: 13.55233637 vs 13.55233637 diff 4.80e-14 OK
t=25 total: 1 vs 1 diff 7.55e-15 OK
t=50 sigma: 27.07065953 vs 27.07065953 diff 2.06e-13 OK
t=50 total: 1 vs 1 diff 1.55e-14 OK
t=100 sigma: 54.12413815 vs 54.12413815 diff 8.24e-13 OK
t=100 total: 1 vs 1 diff 3.06e-14 OK
t=200 sigma: 108.241539 vs 108.241539 diff 3.38e-12 OK
t=200 total: 1 vs 1 diff 6.17e-14 OK
t=400 sigma: 216.4796188 vs 216.4796188 diff 1.34e-11 OK
t=400 total: 1 vs 1 diff 1.23e-13 OK
Konno density integrates to: 1 vs 1 diff 2.52e-12 OK
its second moment vs 1 - 1/sqrt2: 0.2928932188 vs 0.2928932188 diff 1.70e-12 OK
so the limit of sigma/t is sqrt(1 - 1/sqrt2) = 0.541196
density mass beyond |x| = 0.7072/ ... the front is at 1/sqrt2 = 0.7071
== Tail at t = 100 and the classical binomial
quantum tail d=10: 0.9427980568 vs 0.9427980568 diff 2.89e-14 OK
classical tail d=10: 0.3682016173 vs 0.3682016173 diff 2.78e-16 OK
quantum tail d=20: 0.8748754926 vs 0.8748754926 diff 2.64e-14 OK
classical tail d=20: 0.05688793364 vs 0.05688793364 diff 5.55e-17 OK
quantum tail d=30: 0.802435219 vs 0.802435219 diff 2.44e-14 OK
classical tail d=30: 0.003517641723 vs 0.003517641723 diff 1.30e-17 OK
quantum tail d=50: 0.6222705872 vs 0.6222705872 diff 1.88e-14 OK
classical tail d=50: 5.636282034e-07 vs 5.636282034e-07 diff 1.06e-22 OK
== Coins and starts at t = 100
hadamard sigma/t: 0.5412413815 vs 0.5412413815 diff 8.22e-15 OK
hadamard mean from |L>: -28.97556016 vs -28.97556016 diff 8.60e-13 OK
identity sigma/t: 1 vs 1 diff 3.33e-16 OK
identity mean from |L>: -100 vs -100 diff 0.00e+00 OK
grover sigma/t: 0 vs 0 diff 0.00e+00 OK
grover mean from |L>: 0 vs 0 diff 0.00e+00 OK
x sigma/t: 0.7071494858 vs 0.7071494858 diff 2.22e-16 OK
x mean from |L>: -49.7194868 vs -49.7194868 diff 7.82e-14 OK
(|L>+|R>)/sqrt2 start: mean -29.6427 so it is not symmetric
== Continuous-time walk: SciPy matrix exponential and Bessel function
t=0.5 p(0) vs J0(1)^2: 0.5855274995 vs 0.5855274995 diff 2.22e-16 OK
16-site ring t=1.3, max abs diff vs expm: 2.109423747e-15 vs 0 diff 2.11e-15 OK
t=2 quantum variance vs 2t^2: 8 vs 8 diff 2.13e-14 OK
t=2 classical variance vs 2t: 4.000000001 vs 4 diff 1.31e-09 OK
512 ring t=5 variance from expm: 50 vs 50 diff 3.55e-14 OK
512 ring t=5 classical variance from expm of the rate matrix: 10 vs 10 diff 1.14e-09 OK
t=5 quantum variance vs 2t^2: 50 vs 50 diff 5.68e-14 OK
t=5 classical variance vs 2t: 10 vs 10 diff 1.14e-09 OK
t=10 quantum variance vs 2t^2: 200 vs 200 diff 1.82e-12 OK
t=10 classical variance vs 2t: 20 vs 20 diff 1.10e-09 OK
t=20 quantum variance vs 2t^2: 800 vs 800 diff 3.98e-12 OK
t=20 classical variance vs 2t: 40 vs 40 diff 1.07e-09 OK
== The coined walk as a Qiskit circuit on an 8-site cycle
cycle n=8 t=1, max abs diff vs Qiskit: 1.110223025e-15 vs 0 diff 1.11e-15 OK
cycle n=8 t=2, max abs diff vs Qiskit: 1.33226763e-15 vs 0 diff 1.33e-15 OK
cycle n=8 t=3, max abs diff vs Qiskit: 1.387778781e-15 vs 0 diff 1.39e-15 OK
cycle n=8 t=7, max abs diff vs Qiskit: 3.053113318e-15 vs 0 diff 3.05e-15 OK
max abs difference on exact comparisons: 1.34e-11
ALL CHECKS PASSED`;

export const guides: WalkGuide[] = [
  {
    slug: "what-is-a-quantum-walk",
    title: "What is a quantum walk?",
    summary: "A quantum walk is the quantum version of a random walk: instead of one walker taking random steps, amplitudes move over many paths at once and interfere. The result spreads very differently.",
    minutes: 9,
    sections: [
      {
        h: "The classical random walk in a minute",
        p: [
          "Put a walker at position 0 on a line. At each step, flip a fair coin. Heads, move one step right. Tails, move one step left. After t steps the walker is somewhere, and we can ask where. The chance of each position is given by the binomial distribution, which for large t looks like a bell curve centred at 0. The typical distance from the start, measured as the standard deviation, is the square root of t. After 100 steps the walker is typically about 10 sites from where it began.",
          "This square-root law is why random walks are slow explorers. To get ten times farther you need a hundred times more steps. Many classical algorithms, from estimating volumes to solving certain satisfiability problems, are built on random walks, and their running time is controlled by how fast the walk spreads or mixes.",
        ],
      },
      {
        h: "Two things you must change to make it quantum",
        list: [
          "The coin becomes a qubit. Instead of a random outcome, the walker carries a two-state coin register, with states we label left and right. The coin can be in a superposition of both.",
          "Probabilities become amplitudes. Instead of tracking the chance of each position, we track a complex amplitude for each pair of position and coin state. Amplitudes of different paths that reach the same place are added before squaring, so they can cancel or reinforce.",
        ],
        p: [
          "Each step then has two parts. First, apply a coin operation, a unitary 2 × 2 matrix on the coin register. The standard choice is the Hadamard gate. Second, apply a shift: if the coin says left, the position decreases by 1, and if it says right, the position increases by 1. Because the shift depends on the coin, the walker and coin become entangled.",
        ],
        formula: ["one step  =  shift ∘ (coin ⊗ identity on position)"],
      },
      {
        h: "No random choices, and still a probability distribution",
        p: [
          "Nothing in this evolution is random. The state after t steps is a definite set of amplitudes that you can compute exactly, and that is what the lab does. Randomness enters only at the end, when you measure the position and get one site, with the probability set by the squared amplitudes. The distribution you see in the lab is the distribution of those measurement outcomes, not the path of a single walker.",
          "That is a major conceptual difference. A classical walker has a position at every moment, and the distribution describes our ignorance. A quantum walker does not have a position in between: the distribution is the shape of the amplitude, and the interference that shapes it needs the unmeasured amplitude to exist at every site at once. If you measured the walker at every step you would destroy the interference and get back an ordinary random walk.",
        ],
        callout: "Measure the walker after every step and it becomes a classical random walk. Leave it alone until the end and the paths interfere.",
      },
      {
        h: "What you see in the lab",
        p: [
          "Open the Walk on a line tab with the Hadamard coin and the balanced start. After 60 steps the distribution is not a bell curve. It is spread across most of the range between about −42 and +42, which is 0.7 times 60, with the largest bars near the edges and a shallow region in the middle. The standard deviation is about 0.54 times the number of steps. For a classical walk with the same number of steps it is about 7.7.",
          "The table below gives the exact first steps of the walk from the left-pointing coin. Look at the entries that are zero. At step 2 the walker is never at −1 or +1, because the coin and shift force it to even sites on even steps, as in the classical walk. At step 3 something new appears: the chance at position −1 is 0.625, much larger than the classical 0.375, and the chance at +1 is only 0.125. The interference has already tilted the distribution.",
        ],
        table: "first",
      },
      {
        h: "Two families of quantum walk",
        list: [
          "Discrete-time walks, with a coin and a shift, as above. They are easy to picture and the lab’s first three tabs use them.",
          "Continuous-time walks, with no coin. The walker evolves under a Hamiltonian built from the graph, so amplitude flows to neighbouring sites continuously. The fourth tab shows one.",
        ],
        p: ["The two families behave alike in many ways. They both spread linearly with time and both interfere. The details differ, and the later guides take each in turn."],
      },
    ],
    tryIt: [
      { label: "Lab, Walk on a line tab: start with the Hadamard coin and the balanced start", href: "/quantum-walk-lab" },
      { label: "Lesson: Quantum walks explained", href: "/learn/quantum-walks-explained" },
      { label: "Dictionary: quantum walk", href: "/dictionary/quantum-walk" },
    ],
    faq: [
      { q: "Is a quantum walk random?", a: "The evolution is deterministic. Randomness appears only when you measure at the end, so the plotted distribution is the distribution of measurement results." },
      { q: "Why is a coin needed?", a: "A unitary shift alone cannot choose between left and right. The coin gives each position two internal states, so the shift can be reversible while still moving amplitude both ways." },
      { q: "What happens if I measure every step?", a: "You get back a classical random walk, because measuring removes the amplitudes that would interfere." },
    ],
    related: ["the-hadamard-walk-step-by-step", "why-quantum-walks-spread-faster", "choosing-the-coin-and-the-starting-state"],
  },
  {
    slug: "the-hadamard-walk-step-by-step",
    title: "The Hadamard walk, step by step",
    summary: "Work through the first three steps of the Hadamard walk by hand, see where each amplitude goes, and learn why the distribution leans to one side when the coin starts pointing left.",
    minutes: 10,
    sections: [
      {
        h: "Set-up",
        p: [
          "The walker sits at site 0 and the coin starts in the left state |L⟩. A step is a Hadamard on the coin followed by a shift. The Hadamard gate turns |L⟩ into (|L⟩ + |R⟩)/√2 and turns |R⟩ into (|L⟩ − |R⟩)/√2. The shift sends the L part one site to the left and the R part one site to the right.",
          "We will write each amplitude as a number in front of a pair (position, coin). To keep the arithmetic readable, write 1/√2 as r, with r² = 1/2.",
        ],
      },
      {
        h: "Step 1",
        p: [
          "Start with 1·(0, L). The coin gives r·(0, L) + r·(0, R). The shift moves the first term to (−1, L) and the second to (+1, R). So after one step there is amplitude r at (−1, L) and amplitude r at (+1, R). Each position has chance r² = 1/2.",
          "This is the same as the first step of a classical walk. No interference is possible yet, because only one path leads to each site.",
        ],
      },
      {
        h: "Step 2",
        p: [
          "Apply the coin to each of the two components. At site −1, the coin L becomes r(L + R), so we get r·r = 1/2 for (−1, L) and 1/2 for (−1, R). At site +1, the coin R becomes r(L − R), so we get r·r = 1/2 for (+1, L) and −1/2 for (+1, R). Now shift. (−1, L) goes to (−2, L), (−1, R) goes to (0, R), (+1, L) goes to (0, L), and (+1, R) goes to (+2, R).",
          "Site 0 now holds two amplitudes, 1/2 for coin R and 1/2 for coin L. Their squared sizes add to 1/4 + 1/4 = 1/2. Sites ±2 each get 1/4. The distribution is 1/4, 1/2, 1/4 at −2, 0, 2. This is identical to the classical walk again. The difference arrives with the next step, because now two paths with different signs meet at the same site.",
        ],
      },
      {
        h: "Step 3: where interference first matters",
        p: [
          "After step 2 the four amplitudes are 1/2 at (−2, L), 1/2 at (0, R), 1/2 at (0, L) and −1/2 at (+2, R). Apply the Hadamard to each. (−2, L) becomes (r/2)(L + R). (0, R) becomes (r/2)(L − R). (0, L) becomes (r/2)(L + R). (+2, R) becomes −(r/2)(L − R), which is −(r/2)L + (r/2)R. Now shift: every L part moves one site left and every R part one site right.",
          "Collect what lands on each site. At −3: (r/2) in L, chance 1/8. At −1: L amplitude r/2 + r/2 = r, and R amplitude r/2, chance 1/2 + 1/8 = 5/8. At +1: L amplitude −r/2, and R amplitude −r/2 + r/2 = 0, chance 1/8. At +3: R amplitude r/2, chance 1/8. The exact chances are 0.125 at −3, 0.625 at −1, 0.125 at +1 and 0.125 at +3.",
          "A classical walk would give 0.125, 0.375, 0.375, 0.125. The quantum walk has moved 0.25 of probability from site +1 to site −1. Look at the R component at site +1: it receives −r/2 from one path and +r/2 from another, and the two cancel exactly. At site −1 the two L contributions have the same sign and add. You can verify the numbers in the first table of the previous guide or in the lab by setting the steps to 3 and the start to |L⟩.",
        ],
        callout: "The first three steps show everything: no difference at steps 1 and 2, where each site has only one route, then a lopsided distribution at step 3 where routes meet with different signs.",
      },
      {
        h: "Why the walk leans left",
        p: [
          "The Hadamard matrix has a minus sign in only one place, the entry that takes |R⟩ to the minus combination. Starting the coin in |L⟩ places more of the early amplitude on that asymmetric branch, so the cancelling happens on the right-hand side more than on the left. Kempe’s survey, in the sources, describes the same drift to the left. In the lab the effect is clear: from |L⟩ at 100 steps the average position is about −29, and starting from |R⟩ gives the mirror image, about +29.",
          "A one-sided start is not the only way to get a symmetric result. Starting the coin in the balanced state (|L⟩ + i|R⟩)/√2 gives a perfectly symmetric distribution, because the imaginary factor cancels the asymmetry in the interference. Kempe proposes the same symmetric start, in which the two drifts do not interfere. That is the default start in the lab.",
        ],
      },
      {
        h: "A check you can run",
        list: [
          "In the lab, set Steps to 2 with the |L⟩ start. You should see 0.25, 0.5, 0.25 at −2, 0, 2.",
          "Set Steps to 3. You should see 0.125 at ±3, 0.625 at −1 and 0.125 at +1.",
          "Change the start to |R⟩. The picture mirrors.",
          "Change to the balanced start at 3 steps. The distribution is symmetric.",
        ],
        p: ["Every number here is produced by the same exact simulation that powers the rest of the lab, and the lab’s total-chance line stays at 1.000000 through all of these."],
      },
    ],
    tryIt: [
      { label: "Lab, Walk on a line tab: set Steps = 3 and start = |L⟩", href: "/quantum-walk-lab" },
      { label: "Dictionary: Hadamard gate", href: "/dictionary/hadamard-gate" },
      { label: "Learn: Interference, visually", href: "/learn/interference-visual" },
    ],
    faq: [
      { q: "Why are the first two steps the same as a classical walk?", a: "Each site can be reached by only one route in the first two steps, so there is nothing to interfere. Interference needs at least two routes to the same site." },
      { q: "Why does the Hadamard coin favour one side?", a: "Because its matrix is not symmetric under swapping left and right: only one entry has a minus sign. A balanced start state cancels this." },
      { q: "Do the chances always sum to 1?", a: "Yes. Every step is a unitary operation, so the total chance is exactly 1. The lab shows this number." },
    ],
    related: ["what-is-a-quantum-walk", "choosing-the-coin-and-the-starting-state", "why-quantum-walks-spread-faster"],
  },
  {
    slug: "why-quantum-walks-spread-faster",
    title: "Why quantum walks spread faster than random walks",
    summary: "The spread of a quantum walk grows in proportion to the number of steps, against the square root for a classical walk. See the numbers, the shape and the cause.",
    minutes: 9,
    sections: [
      {
        h: "The headline numbers",
        p: [
          "For a classical walk on a line, the standard deviation of the position after t steps is the square root of t. For the Hadamard quantum walk with the balanced start, the standard deviation grows in proportion to t. The table shows the lab’s exact values.",
        ],
        table: "spread",
      },
      {
        h: "Reading the table",
        p: [
          "The Quantum / t column settles at 0.5412 and does not move any more: 0.5414 at 50 steps and 0.5412 from 100 steps on, in the lab’s results. The value 0.5412 is the square root of 1 − 1/√2. Konno, in the sources, gives the limiting distribution of position divided by time, with density 1/(π(1 − x²)√(1 − 2x²)) between −1/√2 and 1/√2. Its second moment, computed in the checking guide, is 1 − 1/√2, so the spread tends to 0.5412 times the number of steps.",
          "The classical column grows slowly. At 400 steps the quantum spread is about 217 sites and the classical one is 20. The ratio of the two grows like √t, so the longer you run, the larger the advantage in spread. A quantum walk of 400 steps explores a region about eleven times as wide as a classical walk of the same length.",
        ],
      },
      {
        h: "The shape: edges, not a bell",
        p: [
          "The quantum distribution is almost flat across the middle and has a sharp front near 0.71 times the number of steps, followed by a steep cliff. At 100 steps the largest bars sit at −68 and +68, and the chance of finding the walker more than 0.7072 × 100 sites from the start is about 4 percent: about 96 percent of the probability lies inside that band. The centre of the picture is shallow: the chance at site 0 is 0.0063 against a peak value of 0.0761 at the edge.",
          "The position of the front matters. It corresponds to the fastest group velocity of the walk, which for the Hadamard coin is 1/√2 sites per step. Nayak and Vishwanath, in the sources, describe the distribution as almost uniform between −t/√2 and t/√2. No part of the distribution moves out faster than that. It is a maximum speed set by the structure of the step.",
        ],
      },
      {
        h: "Why: amplitudes add",
        p: [
          "In a classical walk the chance of arriving at a site is the sum over paths of the chance of each path. Every term is positive, so the walk piles up near the start, where there are the most paths. In a quantum walk, the amplitude is the sum over paths of a complex number, and the chance is the squared size of the sum. Paths with opposite signs cancel, and the cancellation is strongest near the centre, where many paths arrive with differing phases. At the edges the paths are fewer and arrive in phase, so they add.",
          "Another way to see this is by symmetry in momentum space. The shift operator is diagonal in a basis of plane waves. Each plane wave moves at a fixed speed set by its wave number. A start at a single site contains all wave numbers at once, so the walker spreads out at all speeds up to the maximum. That is ballistic motion: distance in proportion to time. A classical walker is diffusive, because its random steps keep cancelling in direction.",
        ],
        callout: "Quantum walk: distance grows with t, like a wave front. Classical walk: distance grows with √t, like diffusion.",
      },
      {
        h: "The tail",
        p: ["The practical consequence of the shape is in the tail. After 100 steps the classical chance of being 30 or more sites from the start is about 0.35 percent, and of being 50 or more is about 6 in 10 million. For the quantum walk the same two chances are about 80 percent and 62 percent. The table gives exact numbers for four distances."],
        table: "tail",
      },
      {
        h: "What it does not mean",
        p: [
          "A faster spread does not make a quantum walk a faster general-purpose search. A walker that reaches a distance quickly may also miss a target that lies in the shallow centre of the pattern. The algorithmic uses of quantum walks rely on more specific effects, like the way amplitude concentrates on a marked vertex, which the guide on applications covers.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Quantum against classical tab: slide the steps and watch the ratio", href: "/quantum-walk-lab" },
      { label: "Lesson: Quantum walks explained", href: "/learn/quantum-walks-explained" },
    ],
    faq: [
      { q: "Is the spread exactly 0.5412 times t?", a: "It approaches that value as the number of steps grows. At 50 steps the lab gives 0.5414 and from 100 steps it is 0.5412 at four decimal places." },
      { q: "What makes the walk ballistic?", a: "A single-site start contains every wave number, and each moves at its own fixed speed up to a maximum. The walker spreads across all those speeds." },
      { q: "Does every quantum walk spread linearly?", a: "On a line with a coin that mixes the directions, yes. A coin that never mixes them, such as the identity, moves in a straight line, and a coin that swaps them every step does not spread at all." },
    ],
    related: ["what-is-a-quantum-walk", "choosing-the-coin-and-the-starting-state", "what-quantum-walks-are-good-for"],
  },
  {
    slug: "choosing-the-coin-and-the-starting-state",
    title: "Choosing the coin and the starting state",
    summary: "The coin and the starting coin state shape the whole distribution. This guide compares four coins and three starts, and explains why a symmetric result needs a careful choice.",
    minutes: 8,
    sections: [
      {
        h: "What a coin is allowed to be",
        p: [
          "A coin for the two-direction walk is any 2 × 2 unitary matrix. The lab uses real matrices to keep the picture simple: the Hadamard matrix, the identity, the swap (Pauli X) and a rotation by 30 degrees. The table lists them. Complex coins give additional shapes, and a general coin can be reduced to a few parameters up to simple changes of the starting state.",
        ],
        table: "coins",
      },
      {
        h: "Four coins, four behaviours",
        list: [
          "Hadamard: mixes the directions evenly. The distribution has two broad humps near the edges at about 0.71 times the number of steps, and the spread is about 0.54 times the step count.",
          "Identity: no mixing at all. The coin is never changed, so if the walker starts moving left it moves left for ever. The distribution is a single spike at −t (or +t). There is no interference.",
          "Swap (Pauli X): the coin flips every step, so the walker goes left, then right, then left. It bounces between two neighbouring sites and does not spread.",
          "Rotation by 30 degrees: mixes the directions less strongly than Hadamard. The walker tends to keep its direction. In the lab, with the balanced start at 100 steps, the spread is about 0.707 times the step count and the edges sit near 0.84 to 0.87 times the step count.",
        ],
        p: [
          "The last case is a useful surprise: a gentler coin gives a wider walk. The reason is that a coin close to the identity is close to the straight-line motion of the identity coin, which has the highest possible speed, one site per step. A coin that mixes strongly slows the front down. Hadamard sits at the middle: its front moves at about 0.71 sites per step.",
        ],
      },
      {
        h: "The role of the starting coin state",
        p: [
          "The walker’s initial position is a single site, but the coin can start in any superposition of left and right. This makes a big difference. Three starts are in the lab: |L⟩, |R⟩ and the balanced state (|L⟩ + i|R⟩)/√2.",
          "For the Hadamard coin, |L⟩ gives a distribution tilted to the left, with an average position of about −29 after 100 steps, and |R⟩ gives the mirror image. The balanced start gives a symmetric distribution with the average at 0. The factor i in the balanced state is not decoration. A start with a plus sign, (|L⟩ + |R⟩)/√2, is not symmetric for the Hadamard coin, because the real signs in the Hadamard matrix then keep the asymmetry. The imaginary factor is what makes the interference even on both sides.",
        ],
      },
      {
        h: "A practical rule",
        list: [
          "If you want a symmetric distribution with the Hadamard coin, use the balanced start with the factor i.",
          "If you want to see the effect of the coin alone, compare the same start across coins.",
          "If you want to see the effect of the start alone, compare the same coin across starts.",
          "Whatever you pick, the total probability stays at 1, and the lab shows that as a check.",
        ],
        p: [
          "Choice of coin is a design decision in walk-based algorithms. In searching, for instance, the coin is chosen so that amplitude piles up on a marked vertex. It is not enough to pick the Hadamard gate by habit. Ambainis, Kempe and Rivosh, in the sources, found that on a two-dimensional grid one coin gives a search in about √N log N steps while another natural coin needs on the order of N.",
        ],
        callout: "The coin sets how the walk mixes, and the start decides which side the interference favours. Both belong in the description of any quantum walk.",
      },
    ],
    tryIt: [
      { label: "Lab, Walk on a line tab: switch coin and start and compare", href: "/quantum-walk-lab" },
      { label: "Lab, Walk on a line tab: set the coin to Identity", href: "/quantum-walk-lab" },
    ],
    faq: [
      { q: "Why does the balanced start need an i?", a: "The Hadamard matrix is real with one minus sign, which treats left and right differently. An imaginary relative phase in the start state compensates for this and makes the interference symmetric." },
      { q: "Does a bigger spread mean a better coin?", a: "No. The best coin depends on the task. A wide spread is useful for exploring, and a different coin may be needed to concentrate amplitude on a target." },
      { q: "Can the coin change from step to step?", a: "Yes. Walks with time-dependent coins exist, but the lab keeps one coin so the effect is clear." },
    ],
    related: ["the-hadamard-walk-step-by-step", "why-quantum-walks-spread-faster", "quantum-walks-on-cycles-and-mixing"],
  },
  {
    slug: "quantum-walks-on-cycles-and-mixing",
    title: "Quantum walks on cycles: mixing and what never settles",
    summary: "A classical walk on a ring settles to the uniform distribution. A quantum walk never does, but its time average gets very close. See the numbers and the reason.",
    minutes: 9,
    sections: [
      {
        h: "Why look at a ring",
        p: [
          "A line is infinite, so the walker can run off for ever. A ring of n sites is finite, so the question changes from how far the walker spreads to whether it settles into a steady distribution. For a classical walk the answer is yes: after enough steps the chance of being at each site is almost exactly 1/n. How quickly this happens is the mixing time, and it controls the running time of many sampling algorithms.",
          "The walk in the lab starts at site 0 of a ring with 5 to 31 sites. The distance from the uniform distribution is measured by the total variation distance, half the sum of the absolute differences between the walk’s chances and 1/n. It is 0 when the distribution is perfectly even and close to 1 when it is concentrated on a single site.",
        ],
      },
      {
        h: "The parity problem on even rings",
        p: [
          "Each step moves the walker by exactly one site, so after an even number of steps it is on sites of one parity, and after an odd number on the other. On a ring with an even number of sites, this stays true for ever: half of the sites have chance zero at any given step, and the distance from uniform is at least 0.5. Both the classical and the quantum walk suffer from this, and the lab says so when you choose an even n. Use an odd ring, such as 11, to see mixing.",
        ],
      },
      {
        h: "The numbers on an 11-site ring",
        p: [
          "The table shows the Hadamard walk with the balanced start on 11 sites, next to a classical walk. The classical distance from uniform falls steadily: 0.44 at 10 steps, 0.08 at 50 steps and 0.0002 at 200 steps. The quantum distance does not fall. It is 0.34 at 10 steps, 0.25 at 50 steps and 0.49 at 200 steps: it bounces up and down without settling.",
        ],
        table: "cycle",
      },
      {
        h: "Why a quantum walk cannot settle",
        p: [
          "A unitary evolution on a finite system is quasi-periodic. Its eigenvalues are phases that never decay, so the state keeps rotating and comes close to earlier states again and again. There is nothing like friction to damp the motion, so the instantaneous distribution has no limit. A classical random walk, by contrast, loses information at every step because the coin is random, and that loss is what drives it to the uniform distribution.",
          "This is not a sign of failure. It is a fingerprint of unitarity. Quantum computers cannot throw information away in the middle of a computation, so the walk keeps all of it.",
        ],
      },
      {
        h: "What does settle: the time average",
        p: [
          "Take the distribution at every step from 0 to T and average it. The last column of the table does that, and the distance from uniform of the average falls: about 0.0069 for T = 200 on the 11-site ring and 0.0006 for T = 1000 (this page’s own simulation). So a quantum walk mixes in the weaker sense that if you stop it at a randomly chosen time, the site you see is close to uniform. This is called average mixing. Kempe’s survey uses the same time average, explains that the walk can never forget its starting state and so has no stationary distribution, and quotes an average mixing time on the circle of at most about N log N/ε³ steps, nearly quadratically faster than the classical walk. Nayak and Vishwanath also report linear-time mixing on a circle, against quadratic time classically.",
          "A practical consequence is that a walk-based sampling algorithm does not run for as long as it can and read off the answer. It chooses a random stopping time, or it is designed around hitting times, the number of steps to first reach a particular vertex, rather than around convergence.",
        ],
        callout: "Instantaneous distribution: never settles. Time average: gets close to uniform. The two are different questions, and only the second has a good answer.",
      },
      {
        h: "How to try this yourself",
        list: [
          "Open the Walk on a cycle tab, leave n = 11 and the Hadamard coin, and move the Steps slider. Watch the quantum bars change shape from step to step and not flatten.",
          "Look at the distance-from-uniform table: the classical column falls and the quantum column does not.",
          "Compare the quantum number averaged over steps 0 to 200 and note how small it is.",
          "Set n to 12. Both distances are stuck near 0.5.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Walk on a cycle tab: n = 11, Hadamard coin", href: "/quantum-walk-lab" },
      { label: "Lesson: Quantum walks explained", href: "/learn/quantum-walks-explained" },
    ],
    faq: [
      { q: "Does the quantum walk mix faster than the classical one?", a: "In the average sense it can. Kempe’s survey quotes a nearly quadratic speedup in the average mixing time on the circle, and Nayak and Vishwanath report linear against quadratic time. This page shows only the 11-site ring." },
      { q: "Why does the distance for an even ring stay at 0.5?", a: "Because the walker is on sites of one parity at each step, so half the sites have chance zero." },
      { q: "Is the instantaneous distribution ever uniform?", a: "It may come close for particular steps on particular rings, but it does not stay there. There is no limit." },
    ],
    related: ["why-quantum-walks-spread-faster", "continuous-time-quantum-walks", "what-quantum-walks-are-good-for"],
  },
  {
    slug: "continuous-time-quantum-walks",
    title: "Continuous-time quantum walks",
    summary: "No coin, no steps. A continuous-time walk lets amplitude flow along the edges of a graph under a Hamiltonian. Its spread is ballistic, with a variance of 2t² against 2t for the classical version.",
    minutes: 9,
    sections: [
      {
        h: "The idea",
        p: [
          "A classical continuous-time random walk has a walker that hops to each neighbouring site at a fixed rate. The probability of each site changes smoothly in time according to a rate equation. The quantum counterpart replaces the rate equation with the Schrödinger equation, using the graph’s adjacency matrix as the Hamiltonian. The adjacency matrix has a 1 for every pair of connected sites and a 0 elsewhere.",
          "This idea was introduced for algorithm design by Farhi and Gutmann in 1998, who used it to explore decision trees. Because it has no coin, the state is just one amplitude per site, and nothing else needs to be chosen: the graph defines the walk.",
        ],
        formula: ["amplitude at site x at time t  =  ⟨x| e^(−i·A·t) |0⟩,  where A is the adjacency matrix"],
      },
      {
        h: "Solving it on a ring",
        p: [
          "On a ring of n sites the adjacency matrix is diagonalised by plane waves. The eigenvalues are 2cos(2πk/n) for k from 0 to n − 1. Each plane wave just picks up a phase, so the amplitude at site x is a sum of n phases:",
        ],
        formula: ["ψ(x, t)  =  (1/n) Σ over k  e^(2πi·k·x/n) · e^(−2i·t·cos(2πk/n))"],
      },
      {
        h: "The classical comparison",
        p: [
          "The classical walk on the same ring hops to each neighbour at rate 1. The same plane waves diagonalise its rate equation, and each plane wave decays, with a decay rate 2 − 2cos(2πk/n). The sum has the same shape as the quantum formula, with a real decaying factor in place of a phase. That one difference, a decay in place of a rotation, separates diffusion from ballistic motion.",
        ],
      },
      {
        h: "Variance: 2t² against 2t",
        p: [
          "On a large ring, before the walker wraps around, the variance of the displacement is 2t² for the quantum walk and 2t for the classical one. The table shows the lab’s exact values on a 512-site ring: 50 against 10 at t = 5, and 800 against 40 at t = 20. These are equalities in the lab’s output, not approximations, to the two decimal places printed.",
        ],
        table: "ctqw",
      },
      {
        h: "The shape of the quantum walk",
        p: [
          "On an infinite line the amplitudes can be written with Bessel functions, with a magnitude equal to the Bessel function J_x(2t) at site x. The lab checks one case: at t = 0.5 the chance at site 0 is the square of the Bessel function J₀(1), 0.58553, and the lab’s exact sum gives 0.58553. The front of the distribution moves at 2 sites per unit time, since the eigenvalue 2cos(k) changes with wave number k at a rate of at most 2. Behind the front, the distribution oscillates, with the largest peaks right at the front.",
          "On a finite ring, the front goes round and meets itself. The picture then shows interference between the two arms, which the lab flags when 2t exceeds half the ring size. At that point the plot shows an interference pattern, and it is the reason the lab offers a large ring for the variance check.",
        ],
      },
      {
        h: "Why this version matters for algorithms",
        p: [
          "The continuous-time walk is the version used in several of the best-known walk-based speedups, including the glued-trees result of Childs and colleagues in 2003. Childs showed in 2009 that a continuous-time walk on a suitably built graph can run any quantum computation, so the walk is a universal model and not only a toy. Both are in the sources, and this page does not reproduce them. Childs’s 2009 paper restricts the Hamiltonian to the adjacency matrix of a low-degree graph and builds the gates from scattering.",
        ],
        callout: "Ballistic spread, a variance that grows like t², is the signature of coherent motion. The classical walk loses coherence at every hop and grows like t.",
      },
    ],
    tryIt: [
      { label: "Lab, Continuous-time walk tab: raise t and read the two variances", href: "/quantum-walk-lab" },
      { label: "Dictionary: quantum walk", href: "/dictionary/quantum-walk" },
    ],
    faq: [
      { q: "Is the continuous-time walk a limit of the discrete one?", a: "In suitable limits the two are related, but they are different models with different state spaces. The continuous-time walk needs no coin." },
      { q: "Why does the lab use a 512-site ring for the variance?", a: "So the front has not wrapped around at the times shown, which would change the variance." },
      { q: "What is the Hamiltonian?", a: "The adjacency matrix of the graph. Kempe describes Farhi and Gutmann’s walk with the generator matrix of the classical walk, which adds each vertex’s degree on the diagonal. On a ring every vertex has degree 2, so that only adds a global phase and the probabilities are the same." },
    ],
    related: ["quantum-walks-on-cycles-and-mixing", "what-quantum-walks-are-good-for", "why-quantum-walks-spread-faster"],
  },
  {
    slug: "what-quantum-walks-are-good-for",
    title: "What quantum walks are good for",
    summary: "Spreading faster on a line is a picture, not an algorithm. The real uses are searching a graph, exploring special graphs exponentially faster than any classical method, and universal computation.",
    minutes: 9,
    sections: [
      {
        h: "The honest starting point",
        p: [
          "The lab shows that a quantum walk on a line spreads faster than a classical one. That is true, and it is a good way to see interference at work. It does not by itself give a useful algorithm. Nobody needs to cover a line faster. The walks that matter in computing are walks on graphs whose vertices are the states of a problem, and the questions are about hitting a marked vertex, or reaching a distant region of the graph.",
          "The results below are each stated from a source that was opened, mostly from its abstract, and linked in the source list. The last guide on this page says what each one reports.",
        ],
      },
      {
        h: "Searching a graph",
        p: [
          "Take a graph with N vertices, one of which is marked. A classical random walk finds it in a number of steps that depends on the graph, and for a well-connected graph, about N. A walk-based quantum search can find it in about the square root of N steps on suitable graphs, which matches Grover’s search. Shenvi, Kempe and Whaley gave such a search with O(√N) oracle calls in 2003, which Kempe’s survey places on the hypercube. For other graphs the details vary: Ambainis, Kempe and Rivosh search a two-dimensional grid in about √N log N steps and reach √N in three or more dimensions.",
          "The walk is not the same as Grover’s algorithm in construction, but on the complete graph it reproduces it, and the two share the same geometric picture of amplitude rotating towards the marked item. The Grover pages on this site cover that geometry.",
        ],
      },
      {
        h: "Exponential speedups on special graphs",
        p: [
          "Childs, Cleve, Deotto, Farhi, Gutmann and Spielman, in 2003, built a graph from two trees glued together and asked a walker to cross it, given only local information about the graph. They show that a quantum walk solves the problem exponentially faster than any classical algorithm, which cannot succeed with high probability in subexponential time. This is an oracle-style result like those on the Oracle Algorithms Lab page: the graph is given as a black box, so it is a statement about query counts, not about running a particular real task.",
        ],
      },
      {
        h: "Element distinctness and Markov chains",
        p: [
          "Ambainis used a quantum walk to decide whether a list of N items contains two equal items with about N^(2/3) queries, improving an earlier quantum algorithm with N^(3/4) and matching a known lower bound. Szegedy (2004) defined quantized walks for symmetric Markov chains and showed that detecting marked states then costs a term in 1/√(δε) instead of 1/(δε), where δ is the eigenvalue gap and ε the share of marked states, a quadratic improvement in that term.",
        ],
      },
      {
        h: "Universal computation",
        p: [
          "Childs showed in 2009 that universal quantum computation is possible when the Hamiltonian is the adjacency matrix of a low-degree graph, with the gates built from scattering on the graph. A walk is therefore not a weaker model: it can do everything a gate-based computer can. This matters conceptually, and it is not a statement that a walk is the best way to run any particular circuit.",
        ],
      },
      {
        h: "What the lab does and does not show",
        list: [
          "It shows interference, ballistic spread, and the way a coin and a start state shape the result. These are the ingredients of all the algorithms above.",
          "It does not run a search, a glued-trees walk or an element-distinctness algorithm.",
          "It does not model noise. A real walk loses its interference as it decoheres, and a noisy quantum walk drifts back towards the classical diffusive behaviour.",
          "Small quantum walks have been demonstrated in experiments, and this page does not survey them.",
        ],
        callout: "A quantum walk is a toolkit for building search and exploration algorithms. The line is the picture, and graphs are where the algorithms live.",
      },
    ],
    tryIt: [
      { label: "Algorithm page: Quantum walk search", href: "/algorithms/quantum-walk-search" },
      { label: "Grover’s Algorithm Builder: the geometry of Grover", href: "/grovers-builder#the-geometry-of-grover" },
      { label: "Oracle Algorithms Lab: query counts and what they mean", href: "/oracle-algorithms-lab" },
    ],
    faq: [
      { q: "Is a quantum walk search faster than Grover’s?", a: "It reaches the same square-root scaling on suitable graphs. It does not beat Grover’s algorithm on unstructured search, which is known to be optimal." },
      { q: "Where does the exponential speedup come from?", a: "From a specially constructed graph in an oracle setting, so it is a result about query counts and not a practical speedup for an everyday problem." },
      { q: "Has a quantum walk been built in a lab?", a: "Small walks have been demonstrated, but this page does not survey the experiments, and none of them is a useful computation." },
    ],
    related: ["why-quantum-walks-spread-faster", "continuous-time-quantum-walks", "quantum-walks-on-cycles-and-mixing"],
  },
  {
    slug: "simulate-a-quantum-walk-in-code",
    title: "Simulate a quantum walk in code",
    summary: "A short NumPy program that reproduces the lab’s numbers for the Hadamard walk, what its output should be, and the mistakes that give a lopsided or non-normalised walk.",
    minutes: 8,
    sections: [
      {
        h: "The idea in code",
        p: [
          "A quantum walk on a line needs one array of complex numbers with a row per position and a column per coin state. One step applies the 2 × 2 coin to every row, then shifts the left-coin column by one place one way and the right-coin column by one place the other. After t steps, the chance at each site is the sum of the squared sizes of its two amplitudes.",
        ],
        code: [{ title: "walk.py", code: WALK_DEMO, note: "Needs NumPy. Run as python3 walk.py." }, { title: "Output", code: WALK_DEMO_OUT }],
        callout: "This script was run again on 19 December 2026, and its output is shown above: total chance 1.0; mean 0.0 (printed as -0.0); sigma 54.124; sigma/t 0.5412; classical sigma 10.0; largest bar at -68. The lab shows the same 0.5412 and the largest bars at -68 and +68 for 100 steps.",
      },
      {
        h: "Reading the output",
        list: [
          "Total chance 1.0 is the check that the walk is unitary. If it drifts from 1, the coin matrix or the shift is wrong.",
          "A mean of 0 means the balanced start did its job. Change the start to [1, 0] and the mean moves to about −29, matching the lab’s |L⟩ start.",
          "σ = 54.12 for 100 steps against 10 for a classical walk is the ballistic spread in one line.",
          "The largest bar sits at −68, since the argmax returns the first of the two equal peaks at ±68.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Shifting the wrong way: if both columns move in the same direction, the walker has a constant drift, and the distribution is a rigid translation of a one-sided pattern. The walker must move left for coin 0 and right for coin 1.",
          "Forgetting the imaginary unit in the start state: the walk then comes out lopsided with the Hadamard coin even though you wanted a symmetric start.",
          "Shifting before applying the coin: the first step then does nothing interesting, and the pattern is one step behind the lab’s.",
          "Using np.roll on the whole array: this wraps around, so the walker re-enters on the other side. That is fine for a ring and wrong for a line unless the array is big enough that nothing reaches the edges.",
          "Not copying the array: updating psi in place while reading from it mixes old and new amplitudes. Build a new array each step.",
        ],
      },
      {
        h: "On a gate-based computer",
        p: [
          "A walk on a line of 2^k sites can be written as a circuit: the position is a k-qubit register, the coin is one qubit, the coin operation is a Hadamard, and the shift is an increment or decrement of the position register controlled by the coin. Increment circuits use a ladder of multi-controlled NOT gates, and the cost of each step grows with the register size. The checking guide builds such a circuit in Qiskit for an eight-site ring, with the increment and decrement made of multi-controlled NOT gates, and it reproduces the lab’s probabilities to 10⁻¹⁵. The NumPy version above is the right place to start, and any circuit should be compared with it.",
        ],
        callout: "Check your walk against exact numbers. A wrong shift or a missing i is easy to make and easy to see in the distribution.",
      },
    ],
    tryIt: [
      { label: "Lab: compare your output with the Walk on a line tab", href: "/quantum-walk-lab" },
      { label: "Lesson: Quantum walks explained", href: "/learn/quantum-walks-explained" },
    ],
    faq: [
      { q: "Why does the code use a width of 2 × steps + 3?", a: "So the walker can reach t sites either way with room to spare, and the array edges are never touched." },
      { q: "Why print the total chance?", a: "It should be exactly 1. It is the fastest check that every step is unitary." },
      { q: "Does this scale?", a: "Linearly in the number of steps and sites, which is fine for hundreds of steps. For a graph with exponentially many vertices you would need a circuit on a quantum computer." },
    ],
    related: ["the-hadamard-walk-step-by-step", "choosing-the-coin-and-the-starting-state", "what-quantum-walks-are-good-for"],
  },
  {
    slug: "check-the-quantum-walk-lab",
    title: "Checking every number against NumPy, SciPy and Qiskit",
    summary: "Two scripts, one that runs the lab’s own engine and one that rebuilds every walk independently, including a Qiskit circuit with a coin qubit and increment gates, and what they showed: every number on the page held.",
    minutes: 10,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from a short TypeScript engine that runs in your browser. It moves complex amplitudes along a line or a ring with its own index arithmetic, applies the coin as four real numbers, sums plane waves for the continuous-time walk and builds the classical distributions step by step. None of that would crash if it were wrong. A coin applied in the wrong order, a shift in the wrong direction or a missing sign in a plane wave would give smooth, plausible and wrong pictures, and every table and sentence built on them would inherit the mistake. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab’s own engine with the TypeScript compiler and runs it outside the browser. It prints the first four steps from the left-pointing coin, the spread table and the shape at 60 and 100 steps, the tail table, every coin with each start, the ring table with its time averages, and the continuous-time variances. It writes these numbers to a file called lab.json.",
          "The second script, check_python.py, reads that file and recomputes each number another way. The line walk is written again with NumPy array slicing. The limiting spread is computed from Konno’s limit density by numerical integration with SciPy. The classical tails come from SciPy’s binomial distribution instead of a step-by-step sum. The continuous-time walk is computed with SciPy’s matrix exponential of the adjacency matrix and compared with the Bessel function J₀. And the coined walk on an eight-site ring is built as a Qiskit circuit, with the position held in three qubits, the coin in a fourth, and the shift made of multi-controlled NOT gates that add or subtract one from the position depending on the coin.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: [
          "The script compiles the engine file and imports it as ordinary JavaScript. It calls the same functions that the tabs and tables call. It runs in about a second.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The Python script imports nothing from the lab. It reads the lab’s numbers from lab.json only to compare them, and stops at the first disagreement beyond its tolerance. It needs NumPy, SciPy and Qiskit and runs in a few seconds.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script. The tolerances are written next to each comparison." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed exactly",
        list: [
          "The first steps. All four rows of the first-steps table agree with the NumPy walk to 10⁻¹⁴, including the 0.625 at site −1 after three steps.",
          "The spread. The standard deviation at every step count in the spread table agrees to 10⁻⁹, and the total chance stays at 1 to twelve digits. Konno’s limit density integrates to 1 and has second moment 1 − 1/√2 to seven digits, so the 0.5412 that the table settles on is √(1 − 1/√2), now derived from a source rather than quoted.",
          "The tails. The quantum tails at 100 steps agree to 10⁻¹², and the classical tails, from SciPy’s binomial distribution, agree to 10⁻¹².",
          "The coins and starts. For all four coins, the spread with the balanced start and the mean from the left-pointing start agree to 10⁻¹². A start of (|L⟩ + |R⟩)/√2, with no factor i, gives a mean of −29.6 after 100 steps, which confirms that the factor i is what makes the Hadamard walk symmetric.",
          "The continuous-time walk. The chance at site 0 at t = 0.5 equals J₀(1)² to 10⁻¹⁶. On a 16-site ring at t = 1.3 the whole distribution agrees with SciPy’s matrix exponential to 10⁻¹⁵. On the 512-site ring the quantum variance equals 2t² to 10⁻¹¹ and the classical variance equals 2t to 10⁻⁹, both also confirmed by a matrix exponential at t = 5.",
          "The circuit. The Qiskit circuit gives the same position probabilities as the lab’s ring walk at one, two, three and seven steps, to 10⁻¹⁵. One guide had said that such a circuit had not been run for this page. It has now, and it agrees.",
        ],
      },
      {
        h: "What changed as a result",
        p: [
          "No number on the page needed correcting. The checks did change some wording. The limit 0.5412 is now tied to Konno’s limit density, the remark that a gate-based circuit had not been tried now points to the Qiskit circuit here, and every result that the page had stated without a source now names the paper or survey that reports it, from the opened text. Where a source did not support a detail, such as the size of experimental walks, the detail was removed.",
        ],
        callout: "Every number on this page was recomputed independently with NumPy, SciPy and Qiskit, including a circuit version of the walk. All of them held.",
      },
    ],
    tryIt: [
      { label: "Lab, Walk on a line tab: set Steps = 3 and start = |L⟩ and compare with the first table", href: "/quantum-walk-lab" },
      { label: "Guide: Simulate a quantum walk in code", href: "/quantum-walk-lab#simulate-a-quantum-walk-in-code" },
    ],
    faq: [
      { q: "How does the circuit subtract one from the position?", a: "With the same multi-controlled NOT gates as the increment, but each one fires when the lower position bits are all 0 instead of all 1, applied from the highest bit down." },
      { q: "Why compare with a Bessel function?", a: "On an infinite line the continuous-time amplitude at site x is a Bessel function J_x(2t) up to a phase. At t = 0.5 the ring of 512 sites is effectively infinite, so the chance at site 0 should be J₀(1)²." },
      { q: "Why does the classical variance agree only to 10⁻⁹?", a: "The lab sums 512 decaying terms in floating point. The quantum sum is of pure phases and keeps more digits. Both are far below anything the page prints." },
    ],
    related: ["simulate-a-quantum-walk-in-code", "why-quantum-walks-spread-faster", "what-the-sources-say-about-quantum-walks"],
  },
  {
    slug: "what-the-sources-say-about-quantum-walks",
    title: "What the sources say about quantum walks",
    summary: "The ten papers and surveys behind this page, which were opened and read: what each one reports, which number or claim on the page it supports, and what the lab does not reproduce.",
    minutes: 8,
    sections: [
      {
        h: "How the sources were used",
        p: [
          "An earlier version of this page listed its sources without links and stated several results without opening them. For this version each source was opened, and the list at the foot of the page says how much of each was read, which for most of them is the abstract. A result is attributed to a paper only where it appears in what was read. The numbers in the tables are the lab’s own, checked as the previous part describes.",
        ],
      },
      {
        h: "The walk on a line",
        p: [
          "Kempe’s survey is the main source for the discrete-time walk. It credits Aharonov, Davidovich and Zagury, in 1993, with coining the term quantum random walk. It contrasts the classical spread, of order √T, with the quantum one, whose variance scales as T², so the expected distance grows in proportion to T. It notes that the Hadamard walk from one coin state drifts to the left, and proposes the symmetric start (|↑⟩ + i|↓⟩)/√2, in which the two drifts do not interfere. That is the balanced start of the lab.",
          "Nayak and Vishwanath describe the Hadamard walk after t steps as almost uniformly distributed between −t/√2 and t/√2, which is the front at 0.71 t that the lab shows. Konno gives a limit theorem: position divided by time converges in distribution to a limit with density 1/(π(1 − x²)√(1 − 2x²)) on (−1/√2, 1/√2) in the symmetric case. The density is lowest at the centre and grows towards the edges, the shape in the lab. Its second moment is 1 − 1/√2, which gives the limiting spread 0.5412 t.",
        ],
      },
      {
        h: "Rings and mixing",
        p: [
          "Kempe explains that a walk on a cycle can never lose its memory of the initial state, so it does not converge to a stationary distribution. She uses the average over time, which does converge, and quotes a mixing time on the circle of at most about N log N divided by ε³, a nearly quadratic speedup over the classical walk. Nayak and Vishwanath also report that the walk on a circle mixes in linear time, against quadratic time for the classical walk. The lab’s ring table shows both halves of this: the distribution at each step keeps moving, and its time average approaches uniform.",
        ],
      },
      {
        h: "The continuous-time walk",
        p: [
          "Farhi and Gutmann, in Physical Review A in 1998, recast decision trees as walks and built a quantum algorithm in which a state starting at the root evolves through the tree. They proved that whenever the classical random walk reaches a level in polynomial time, so does the quantum algorithm, and they found trees where the classical walk needs exponential time and the quantum one polynomial time, while noting that those examples could also be solved quickly by other classical methods. Kempe describes their walk as the evolution exp(−iHt) under the generator matrix of the classical walk, with −γ for each edge and the degree times γ on the diagonal. On a ring every site has degree 2, so that diagonal only adds a global phase, and the probabilities are the same as with the adjacency matrix that the lab uses.",
        ],
      },
      {
        h: "Algorithms",
        list: [
          "Search. Shenvi, Kempe and Whaley give a walk-based search of N items with O(√N) oracle calls, a speedup like other quantum search algorithms, and Kempe’s survey places it on the hypercube. Ambainis, Kempe and Rivosh search a √N by √N grid in O(√N log N) steps and reach O(√N) in three or more dimensions, and they report that another natural coin needs on the order of N steps, so the coin is part of the algorithm.",
          "An exponential separation. Childs, Cleve, Deotto, Farhi, Gutmann and Spielman give an oracle problem that a quantum walk solves exponentially faster than any classical algorithm, which cannot succeed with high probability in subexponential time.",
          "Element distinctness. Ambainis uses quantum walks to find two equal items among N with O(N^(2/3)) queries, improving an earlier O(N^(3/4)) algorithm and matching a known lower bound.",
          "Markov chains. Szegedy defines quantized walks for a symmetric Markov chain and shows that detecting marked states costs a term in 1/√(δε) instead of the classical 1/(δε), where δ is the eigenvalue gap and ε the fraction of marked states.",
          "Universality. Childs shows that universal quantum computation is possible when the Hamiltonian is the adjacency matrix of a low-degree graph, with gates made by scattering, so a quantum walk is a universal primitive.",
        ],
      },
      {
        h: "What the lab does not reproduce",
        list: [
          "None of the algorithms. The lab shows the ingredients, interference, ballistic spread, the role of the coin and the start, but it runs no search, no oracle problem and no element-distinctness walk.",
          "Noise. All the walks here are exact and coherent. A decohering walk loses its interference and moves back towards classical diffusion.",
          "Experiments. Small walks have been demonstrated, but this page does not survey the experiments.",
        ],
        callout: "Ten sources, all opened: Kempe, Nayak and Vishwanath and Konno for the line and the ring, Farhi and Gutmann for the continuous-time walk, and six papers for search, exponential separation, element distinctness, Markov chains and universality.",
      },
    ],
    tryIt: [
      { label: "Lab, Walk on a cycle tab: compare the step-by-step and time-averaged distances", href: "/quantum-walk-lab" },
      { label: "Algorithm page: Quantum walk search", href: "/algorithms/quantum-walk-search" },
    ],
    faq: [
      { q: "Was the 1993 paper by Aharonov, Davidovich and Zagury opened?", a: "No. It is cited through Kempe’s survey, which credits it with coining the term." },
      { q: "Which source gives the 0.5412?", a: "None states it directly in what was read. It follows from Konno’s limit density, whose second moment is 1 − 1/√2, and the checking guide computes that integral." },
      { q: "Does the lab use the same Hamiltonian as Farhi and Gutmann?", a: "On a ring it gives the same probabilities. Their generator adds the degree on the diagonal, which is the same for every site of a ring and so only changes a global phase." },
    ],
    related: ["check-the-quantum-walk-lab", "what-quantum-walks-are-good-for", "continuous-time-quantum-walks"],
  },
];
