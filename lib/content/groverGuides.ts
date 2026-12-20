import type { Reference } from "@/lib/content/gatesGuide";

export const GROVER_REVIEWED = "20 December 2026";

export type GSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  table?: string; // "scale", or "s<n>-<M>-<maxK>" for a success table
  code?: { title: string; code: string; note?: string }[];
  callout?: string;
};

export type GroverGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: GSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "L. K. Grover, “A fast quantum mechanical algorithm for database search,” Proceedings of STOC 1996, arXiv:quant-ph/9605043", url: "https://arxiv.org/abs/quant-ph/9605043", note: "Read the abstract. O(√N) steps against a minimum of N/2 for a classical method, framed as a phone-directory search." },
  { label: "C. H. Bennett, E. Bernstein, G. Brassard and U. Vazirani, “Strengths and weaknesses of quantum computing,” arXiv:quant-ph/9701001 (1997)", url: "https://arxiv.org/abs/quant-ph/9701001", note: "Read the abstract. Relative to a random oracle, NP cannot be solved by a quantum computer in time o(2^(n/2)), so Grover’s bound is tight." },
  { label: "C. Zalka, “Grover’s quantum searching algorithm is optimal,” Physical Review A 60, 2746 (1999), arXiv:quant-ph/9711070", url: "https://arxiv.org/abs/quant-ph/9711070", note: "Read the full text. Exact optimality for up to about (π/4)√N queries, and parallel machines gain only a square root." },
  { label: "M. Boyer, G. Brassard, P. Høyer and A. Tapp, “Tight bounds on quantum searching,” arXiv:quant-ph/9605034 (1996)", url: "https://arxiv.org/abs/quant-ph/9605034", note: "Read the full text. The exact success formula, the randomised schedule for an unknown number of answers with expected time O(√(N/t)), and approximate counting." },
  { label: "G. Brassard, P. Høyer, M. Mosca and A. Tapp, “Quantum amplitude amplification and estimation,” Contemporary Mathematics 305, 53 (2002), arXiv:quant-ph/0005055", url: "https://arxiv.org/abs/quant-ph/0005055", note: "Read the abstract. About 1/√a runs amplify a success probability a, known or not, and amplitude estimation gives quantum counting." },
  { label: "R. Babbush et al., “Focus beyond quadratic speedups for error-corrected quantum advantage,” PRX Quantum 2, 010103 (2021), arXiv:2011.04149", url: "https://arxiv.org/abs/2011.04149", note: "Read the abstract. Quadratic speedups will not give advantage on early fault-tolerant devices without major improvements; quartic speedups look more practical." },
  { label: "M. Grassl, B. Langenberg, M. Roetteler and R. Steinwandt, “Applying Grover’s algorithm to AES: quantum resource estimates,” arXiv:1512.04965 (2015)", url: "https://arxiv.org/abs/1512.04965", note: "Read the introduction. Between about 3,000 and 7,000 logical qubits for a Grover attack on AES, with a very large circuit depth." },
  { label: "NIST, “Post-quantum cryptography: security (evaluation criteria)”", url: "https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization/evaluation-criteria/security-(evaluation-criteria)", note: "Read the page. Five security categories from AES-128 to AES-256 key search, Grover’s long serial computation, and depth limits between 2⁴⁰ and 2⁹⁶ logical gates." },
];

const CHECK_LAB = `// Runs the Grover lab's own engine outside the browser and prints every number the guides quote.
import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const f of ["grover", "sim"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${f}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "(\\.\\/|@\\/lib\\/quantum\\/)([a-zA-Z]+)"/g, 'from "./$2.mjs"');
  fs.writeFileSync(\`_chk/\${f}.mjs\`, src);
}
const G = await import(process.cwd() + "/_chk/grover.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {}, f = (x, k = 4) => x.toFixed(k);

console.log("== Success tables: sin^2((2k + 1) theta)");
lab.tables = [[2, 1, 4], [3, 1, 5], [4, 1, 6], [2, 2, 3], [3, 4, 3], [4, 4, 3]].map(([n, M, maxK]) => ({ n, M, best: G.optimalK(1 << n, M), p: Array.from({ length: maxK + 1 }, (_, k) => G.pSuccess(1 << n, M, k)) }));
for (const t of lab.tables) console.log(\`N = \${1 << t.n}, M = \${t.M}: best k = \${t.best}; \` + t.p.map((p, k) => \`k=\${k} \${(100 * p).toFixed(1)}%\`).join(", "));
console.log("== Eight items, one marked: the amplitudes step by step");
lab.hist = G.history(8, 1, 3).slice(1).map((s) => [s.k, s.stage, s.aM, s.aU, s.mean, s.p]);
for (const [k, st, aM, aU, mean, p] of lab.hist) console.log(\`k \${k} \${st.padEnd(9)} marked \${f(aM)}, each other \${f(aU)}, mean \${f(mean)}, P(marked) \${f(p)}\`);
console.log("theta for N = 8:", f(G.theta(8, 1)), "rad");
console.log("== Scale table (one answer)");
lab.scale = [10, 20, 30, 40, 64, 128].map((e) => { const N = Math.pow(2, e); return [e, G.classicalExpected(N, 1), G.classicalGuaranteed(N, 1), G.optimalK(N, 1), G.pSuccess(N, 1, G.optimalK(N, 1))]; });
for (const [e, ce, cg, k, p] of lab.scale) console.log(\`2^\${e}: classical average \${ce.toPrecision(6)}, guaranteed \${cg.toPrecision(6)}, Grover \${k} iterations, success \${p.toFixed(12)}, ratio average/Grover \${(ce / k).toPrecision(4)} (sqrt(N)/1.6 = \${(Math.sqrt(Math.pow(2, e)) / 1.6).toPrecision(4)})\`);
lab.million = [1e6, G.optimalK(1e6, 1), (Math.PI / 4) * 1000];
console.log(\`one in a million: \${lab.million[1]} iterations ((pi/4) sqrt(N) = \${f(lab.million[2], 1)}), classical average \${f(G.classicalExpected(1e6, 1), 1)}\`);
console.log("== Noise model: P = f p + (1 - f) M/N with f = (1 - e)^k, N = 1024, M = 1");
const k1024 = G.optimalK(1024, 1);
lab.noise = [0, 0.001, 0.01, 0.05].map((e) => [e, G.noisyP(1024, 1, k1024, e)]);
console.log(\`k = \${k1024}: \` + lab.noise.map(([e, p]) => \`e \${e}: \${f(p)}\`).join(", "));
console.log("== Seeded sampling, N = 8, marked 5, two iterations, 1000 shots");
lab.samples = [1, 2, 3].map((s) => { const r = G.sample(8, [5], G.pSuccess(8, 1, 2), 1000, s); return [r.hits, Object.fromEntries(r.counts)]; });
for (const [h, c] of lab.samples) console.log(\`hits \${h}, counts \${JSON.stringify(c)}\`);
console.log("== Exported Qiskit code and gate-level circuit for n = 3, marked 101, two iterations");
lab.code = G.toQiskitGrover(3, [5], 2);
lab.code2 = G.toQiskitGrover(4, [3, 12], 1);
const c = G.groverCircuit(3, [5], 2);
lab.circuit = c.cols.map((col) => col.map((o) => [o.id, o.qubits]));
console.log(lab.code);
console.log("gate columns:", lab.circuit.length, "first three:", JSON.stringify(lab.circuit.slice(0, 3)));
fs.writeFileSync("lab.json", JSON.stringify(lab));
console.log("wrote lab.json");`;

const CHECK_LAB_OUT = `== Success tables: sin^2((2k + 1) theta)
N = 4, M = 1: best k = 1; k=0 25.0%, k=1 100.0%, k=2 25.0%, k=3 25.0%, k=4 100.0%
N = 8, M = 1: best k = 2; k=0 12.5%, k=1 78.1%, k=2 94.5%, k=3 33.0%, k=4 1.2%, k=5 54.8%
N = 16, M = 1: best k = 3; k=0 6.3%, k=1 47.3%, k=2 90.8%, k=3 96.1%, k=4 58.2%, k=5 12.5%, k=6 2.0%
N = 4, M = 2: best k = 0; k=0 50.0%, k=1 50.0%, k=2 50.0%, k=3 50.0%
N = 8, M = 4: best k = 0; k=0 50.0%, k=1 50.0%, k=2 50.0%, k=3 50.0%
N = 16, M = 4: best k = 1; k=0 25.0%, k=1 100.0%, k=2 25.0%, k=3 25.0%
== Eight items, one marked: the amplitudes step by step
k 0 hadamard  marked 0.3536, each other 0.3536, mean 0.3536, P(marked) 0.1250
k 1 oracle    marked -0.3536, each other 0.3536, mean 0.2652, P(marked) 0.1250
k 1 diffusion marked 0.8839, each other 0.1768, mean 0.2652, P(marked) 0.7812
k 2 oracle    marked -0.8839, each other 0.1768, mean 0.0442, P(marked) 0.7812
k 2 diffusion marked 0.9723, each other -0.0884, mean 0.0442, P(marked) 0.9453
k 3 oracle    marked -0.9723, each other -0.0884, mean -0.1989, P(marked) 0.9453
k 3 diffusion marked 0.5745, each other -0.3094, mean -0.1989, P(marked) 0.3301
theta for N = 8: 0.3614 rad
== Scale table (one answer)
2^10: classical average 512.500, guaranteed 1023.00, Grover 25 iterations, success 0.999461244744, ratio average/Grover 20.50 (sqrt(N)/1.6 = 20.00)
2^20: classical average 524289, guaranteed 1.04858e+6, Grover 804 iterations, success 0.999999756965, ratio average/Grover 652.1 (sqrt(N)/1.6 = 640.0)
2^30: classical average 5.36871e+8, guaranteed 1.07374e+9, Grover 25735 iterations, success 0.999999999321, ratio average/Grover 2.086e+4 (sqrt(N)/1.6 = 2.048e+4)
2^40: classical average 5.49756e+11, guaranteed 1.09951e+12, Grover 823549 iterations, success 1.000000000000, ratio average/Grover 6.675e+5 (sqrt(N)/1.6 = 6.554e+5)
2^64: classical average 9.22337e+18, guaranteed 1.84467e+19, Grover 3373259426 iterations, success 1.000000000000, ratio average/Grover 2.734e+9 (sqrt(N)/1.6 = 2.684e+9)
2^128: classical average 1.70141e+38, guaranteed 3.40282e+38, Grover 14488038916154245000 iterations, success 1.000000000000, ratio average/Grover 1.174e+19 (sqrt(N)/1.6 = 1.153e+19)
one in a million: 785 iterations ((pi/4) sqrt(N) = 785.4), classical average 500000.5
== Noise model: P = f p + (1 - f) M/N with f = (1 - e)^k, N = 1024, M = 1
k = 25: e 0: 0.9995, e 0.001: 0.9748, e 0.01: 0.7776, e 0.05: 0.2779
== Seeded sampling, N = 8, marked 5, two iterations, 1000 shots
hits 958, counts {"0":6,"1":8,"2":3,"3":5,"4":5,"5":958,"6":12,"7":3}
hits 944, counts {"0":10,"1":6,"2":8,"3":7,"4":7,"5":944,"6":6,"7":12}
hits 952, counts {"0":8,"1":7,"2":9,"3":6,"4":2,"5":952,"6":8,"7":8}
== Exported Qiskit code and gate-level circuit for n = 3, marked 101, two iterations
from qiskit import QuantumCircuit

n = 3
marked = ["101"]  # q0 is the LEFT character here
iterations = 2
qc = QuantumCircuit(n, n)
qc.h(range(n))

def mcz(qc):
    # multi-controlled Z on all qubits
    qc.h(n - 1)
    qc.mcx(list(range(n - 1)), n - 1)
    qc.h(n - 1)

for _ in range(iterations):
    # oracle: flip the sign of every marked item
    for m in marked:
        zeros = [i for i, b in enumerate(m) if b == "0"]
        if zeros: qc.x(zeros)
        mcz(qc)
        if zeros: qc.x(zeros)
    # diffusion: reflect about the average
    qc.h(range(n))
    qc.x(range(n))
    mcz(qc)
    qc.x(range(n))
    qc.h(range(n))

qc.measure(range(n), range(n))
# Qiskit prints qubit 0 on the RIGHT of a result string, so reverse the strings to compare with this page.
gate columns: 25 first three: [[["H",[0]],["H",[1]],["H",[2]]],[["X",[1]]],[["H",[2]]]]
wrote lab.json`;

const CHECK_PY = `# Independent check of the Grover lab with Qiskit and NumPy.
# It builds Grover circuits gate by gate in Qiskit, simulates them exactly, runs the lab's own
# exported Qiskit code, and compares with the lab's closed-form numbers.
import json, sys, math, random
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, Operator
from qiskit.circuit.library import grover_operator, ZGate

lab = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "lab.json"))
def ok(name, cond):
    print(f"{name}: {'OK' if cond else 'FAIL'}"); assert cond, name
worst = 0.0
def close(a, b, tol=1e-12):
    global worst
    d = float(np.max(np.abs(np.array(a, dtype=float) - np.array(b, dtype=float)))); worst = max(worst, d); return d < tol

def mcz(qc, n):
    if n == 1: qc.z(0)
    else: qc.append(ZGate().control(n - 1), list(range(n)))
def grover(n, marked, k):
    # marked items as integers whose bit string is read with qubit 0 on the left, as on the page
    qc = QuantumCircuit(n); qc.h(range(n))
    for _ in range(k):
        for m in marked:
            zeros = [q for q in range(n) if not (m >> (n - 1 - q)) & 1]
            if zeros: qc.x(zeros)
            mcz(qc, n)
            if zeros: qc.x(zeros)
        qc.h(range(n)); qc.x(range(n)); mcz(qc, n); qc.x(range(n)); qc.h(range(n))
    return qc
def page_index(qiskit_index, n):  # Qiskit puts qubit 0 on the right of the bit string
    return int(format(qiskit_index, f"0{n}b")[::-1], 2)
def p_marked(n, marked, k):
    pr = Statevector(grover(n, marked, k)).probabilities()
    return sum(pr[i] for i in range(2 ** n) if page_index(i, n) in marked)

print("== Success tables from full state-vector simulation of the circuits")
rng = random.Random(1)
for t in lab["tables"]:
    n, M = t["n"], t["M"]
    marked = rng.sample(range(2 ** n), M)
    sim = [p_marked(n, marked, k) for k in range(len(t["p"]))]
    ok(f"N = {2 ** n}, M = {M}, marked {sorted(marked)}: " + " ".join(f"{100 * p:.1f}%" for p in sim), close(sim, t["p"], 1e-10))
for n in range(2, 8):
    N = 2 ** n
    for M in (1, 2, 3):
        marked = rng.sample(range(N), M); th = math.asin(math.sqrt(M / N))
        for k in range(0, 7):
            assert abs(p_marked(n, marked, k) - math.sin((2 * k + 1) * th) ** 2) < 1e-10
ok("n = 2 to 7 qubits, 1 to 3 random marked items, 0 to 6 iterations: every circuit gives sin^2((2k+1) theta)", True)

print("== The amplitudes of the worked example (N = 8, item 101 marked)")
amps = []
qc = QuantumCircuit(3); qc.h(range(3))
sv = Statevector(qc)
amps.append(sv.data.real)
for k in range(1, 4):
    # the circuit H X (multi-controlled Z) X H is minus the reflection about the mean, a global sign per iteration
    sv = Statevector(grover(3, [5], k)); amps.append((-1) ** k * sv.data.real)
m_idx = int("101"[::-1], 2)
for (k, st, aM, aU, mean, p), a in zip([h for h in lab["hist"] if h[1] in ("hadamard", "diffusion")], amps):
    others = [a[i] for i in range(8) if i != m_idx]
    ok(f"after {k} iteration(s), with the global sign (-1)^k removed: marked {a[m_idx]:.4f}, each other {others[0]:.4f}", close([a[m_idx], *others], [aM] + [aU] * 7, 1e-12))
oracle = QuantumCircuit(3); oracle.x([1]); mcz(oracle, 3); oracle.x([1])
qg = QuantumCircuit(3); qg.h(range(3)); qg.compose(grover_operator(oracle).power(2), inplace=True)
ok("Qiskit's own grover_operator, applied twice, gives the same probabilities as the hand-built circuit", close(Statevector(qg).probabilities(), Statevector(grover(3, [5], 2)).probabilities(), 1e-10))

print("== The lab's exported Qiskit code, run as it is")
for code, n, marked, k in ((lab["code"], 3, [5], 2), (lab["code2"], 4, [3, 12], 1)):
    env = {}
    exec(code, env)
    qc = env["qc"].remove_final_measurements(inplace=False)
    pr = Statevector(qc).probabilities()
    best = max(range(2 ** n), key=lambda i: pr[i])
    bits = format(best, f"0{n}b")
    ok(f"n = {n}, marked {[format(m, f'0{n}b') for m in marked]}, {k} iteration(s): most likely result string {bits}, reversed {bits[::-1]}, marked probability {sum(pr[i] for i in range(2 ** n) if page_index(i, n) in marked):.4f}",
       page_index(best, n) in marked and abs(sum(pr[i] for i in range(2 ** n) if page_index(i, n) in marked) - math.sin((2 * k + 1) * math.asin(math.sqrt(len(marked) / 2 ** n))) ** 2) < 1e-10)
names = {"H": "h", "X": "x", "CCX": "ccx", "CZ": "cz", "Z": "z", "CX": "cx"}
qc = QuantumCircuit(3)
for col in lab["circuit"]:
    for gid, qs in col: getattr(qc, names[gid])(*qs)
ok("the lab's gate-level circuit for the Circuit Builder is the same unitary as the hand-built one", Operator(qc).equiv(Operator(grover(3, [5], 2))))

print("== Large N, iteration counts and the scale table")
for e, ce, cg, k, p in lab["scale"]:
    N = 2.0 ** e; th = math.asin(math.sqrt(1 / N)); kk = max(0, round(math.pi / (4 * th) - 0.5))
    assert kk == k or abs(kk - k) / k < 1e-12, (e, kk, k)
    assert abs(ce - (N + 1) / 2) / ce < 1e-12 and abs(cg - (N - 1)) / cg < 1e-12
    assert abs(math.sin((2 * k + 1) * th) ** 2 - p) < 1e-9
ok("2^10 to 2^128: optimal iterations, classical averages and best success probabilities", True)
N = 2 ** 20; k = lab["scale"][1][3]
phi = math.acos(1 - 2 / N); th = math.asin(math.sqrt(1 / N))
ok(f"Zalka's form sin^2(k phi + phi/2), cos phi = 1 - 2/N, equals sin^2((2k+1) theta) (2^20, k = {k})", abs(math.sin(k * phi + phi / 2) ** 2 - math.sin((2 * k + 1) * th) ** 2) < 1e-12)
ok(f"2^128 items need about 2^{math.log2(lab['scale'][5][3]):.2f} iterations", abs(math.log2(lab["scale"][5][3]) - 63.65) < 0.01)
for P in (4, 100, 10 ** 4):
    serial, split = math.pi / 4 * math.sqrt(N), math.pi / 4 * math.sqrt(N / P)
    assert abs(serial / split - math.sqrt(P)) < 1e-9
ok("splitting a search over P machines shortens each Grover run by sqrt(P), not P", True)

print("== Unknown number of answers: the randomised schedule of Boyer, Brassard, Hoyer and Tapp")
def bbht(N, M, rng, lam=6 / 5):
    th = math.asin(math.sqrt(M / N)); m, calls = 1.0, 0
    while True:
        j = rng.randrange(int(m)) if m >= 1 else 0
        calls += j + 1                      # j iterations plus one classical check of the result
        if rng.random() < math.sin((2 * j + 1) * th) ** 2: return calls
        m = min(lam * m, math.sqrt(N))
rng2 = random.Random(2)
for N, M in ((2 ** 16, 1), (2 ** 16, 16), (2 ** 20, 1)):
    mean = sum(bbht(N, M, rng2) for _ in range(4000)) / 4000
    ratio = mean / math.sqrt(N / M)
    ok(f"N = 2^{int(math.log2(N))}, M = {M}: mean cost {mean:.0f} calls, {ratio:.2f} times sqrt(N/M), without knowing M", ratio < 4.5)

print("== The noise model")
for e, pv in lab["noise"]:
    k = 25; f = (1 - e) ** k
    assert abs(f * math.sin(51 * math.asin(math.sqrt(1 / 1024))) ** 2 + (1 - f) / 1024 - pv) < 1e-12
ok("P = (1 - e)^k p + (1 - (1 - e)^k) / N for e = 0, 0.001, 0.01, 0.05", True)
for hits, counts in lab["samples"]:
    sd = math.sqrt(0.9453 * 0.0547 / 1000)
    ok(f"seeded shots: {hits} hits of 1000 ({(hits / 1000 - math.sin(5 * math.asin(math.sqrt(1 / 8))) ** 2) / sd:+.2f} standard deviations)", abs(hits / 1000 - math.sin(5 * math.asin(math.sqrt(1 / 8))) ** 2) < 3 * sd and sum(counts.values()) == 1000)
print(f"largest difference from the lab: {worst:.1e}")
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `== Success tables from full state-vector simulation of the circuits
N = 4, M = 1, marked [1]: 25.0% 100.0% 25.0% 25.0% 100.0%: OK
N = 8, M = 1, marked [1]: 12.5% 78.1% 94.5% 33.0% 1.2% 54.8%: OK
N = 16, M = 1, marked [8]: 6.2% 47.3% 90.8% 96.1% 58.2% 12.5% 2.0%: OK
N = 4, M = 2, marked [0, 1]: 50.0% 50.0% 50.0% 50.0%: OK
N = 8, M = 4, marked [3, 5, 6, 7]: 50.0% 50.0% 50.0% 50.0%: OK
N = 16, M = 4, marked [0, 1, 6, 7]: 25.0% 100.0% 25.0% 25.0%: OK
n = 2 to 7 qubits, 1 to 3 random marked items, 0 to 6 iterations: every circuit gives sin^2((2k+1) theta): OK
== The amplitudes of the worked example (N = 8, item 101 marked)
after 0 iteration(s), with the global sign (-1)^k removed: marked 0.3536, each other 0.3536: OK
after 1 iteration(s), with the global sign (-1)^k removed: marked 0.8839, each other 0.1768: OK
after 2 iteration(s), with the global sign (-1)^k removed: marked 0.9723, each other -0.0884: OK
after 3 iteration(s), with the global sign (-1)^k removed: marked 0.5745, each other -0.3094: OK
Qiskit's own grover_operator, applied twice, gives the same probabilities as the hand-built circuit: OK
== The lab's exported Qiskit code, run as it is
n = 3, marked ['101'], 2 iteration(s): most likely result string 101, reversed 101, marked probability 0.9453: OK
n = 4, marked ['0011', '1100'], 1 iteration(s): most likely result string 1100, reversed 0011, marked probability 0.7812: OK
the lab's gate-level circuit for the Circuit Builder is the same unitary as the hand-built one: OK
== Large N, iteration counts and the scale table
2^10 to 2^128: optimal iterations, classical averages and best success probabilities: OK
Zalka's form sin^2(k phi + phi/2), cos phi = 1 - 2/N, equals sin^2((2k+1) theta) (2^20, k = 804): OK
2^128 items need about 2^63.65 iterations: OK
splitting a search over P machines shortens each Grover run by sqrt(P), not P: OK
== Unknown number of answers: the randomised schedule of Boyer, Brassard, Hoyer and Tapp
N = 2^16, M = 1: mean cost 378 calls, 1.48 times sqrt(N/M), without knowing M: OK
N = 2^16, M = 16: mean cost 98 calls, 1.53 times sqrt(N/M), without knowing M: OK
N = 2^20, M = 1: mean cost 1477 calls, 1.44 times sqrt(N/M), without knowing M: OK
== The noise model
P = (1 - e)^k p + (1 - (1 - e)^k) / N for e = 0, 0.001, 0.01, 0.05: OK
seeded shots: 958 hits of 1000 (+1.76 standard deviations): OK
seeded shots: 944 hits of 1000 (-0.18 standard deviations): OK
seeded shots: 952 hits of 1000 (+0.93 standard deviations): OK
largest difference from the lab: 8.9e-15
ALL CHECKS PASSED`;

export const guides: GroverGuide[] = [
  {
    slug: "how-grovers-algorithm-works",
    title: "How Grover’s algorithm works, step by step",
    summary: "The whole algorithm in plain words: superposition, an oracle that marks the answer, a reflection that boosts it, and a measurement.",
    minutes: 9,
    sections: [
      {
        h: "The problem Grover solves",
        p: [
          "Suppose you have N possible answers and a checker that can say yes or no to any one of them. You have no clue which answer is correct and no structure to exploit, such as a sorted list. A classical computer has to try candidates one by one. On average it needs about N/2 checks to find a single correct answer, and in the worst case it needs close to N.",
          "Grover’s algorithm, published by Lov Grover in 1996, finds a correct answer with about (π/4)·√N checks. Grover’s own abstract, in the sources, puts it as O(√N) steps against at least N/2 for any classical method. For a million candidates that is roughly 800 checks instead of 500,000. It is a quadratic speedup: the number of steps is the square root of the classical number.",
        ],
        callout: "The algorithm never looks inside a list. It only needs a checker that it can run on a superposition of candidates. That checker is called the oracle.",
      },
      {
        h: "The ingredients",
        list: [
          "n qubits, which give N = 2ⁿ basis states. Each basis state is one candidate answer.",
          "An oracle that flips the sign of the amplitude of every correct answer and leaves the others alone.",
          "A diffusion step, also called inversion about the mean, that reflects every amplitude about the average amplitude.",
          "A measurement at the end that reads the n qubits and returns one candidate.",
        ],
      },
      {
        h: "Step 1: start with every candidate equally likely",
        p: [
          "All qubits start in |0…0⟩. A Hadamard gate on every qubit turns that into an equal superposition. Every one of the N basis states now has amplitude 1/√N, so each would be measured with probability 1/N.",
          "Nothing has been learned yet. If you measured now you would get a random candidate, exactly like guessing.",
        ],
      },
      {
        h: "Step 2: the oracle marks the answer with a minus sign",
        p: [
          "The oracle multiplies the amplitude of each correct answer by −1. Look at the Amplitudes view in the lab above after the oracle step: the marked bar drops below zero while all the others stay put.",
          "This is important to understand. A minus sign does not change a probability, because probabilities are squares of amplitudes. If you measured right after the oracle, you would still get every candidate with probability 1/N. The information is stored in the phase, and the next step turns it into a probability.",
        ],
      },
      {
        h: "Step 3: diffusion turns the minus sign into extra probability",
        p: [
          "Diffusion replaces every amplitude a by 2·mean − a, where mean is the average of all the amplitudes. The marked item’s amplitude is negative, so it sits far below the mean. Reflecting it about the mean sends it far above the mean. Every other amplitude was just a little above the mean, so reflection sends each of them slightly below the mean.",
          "The result is that one amplitude grows and the others shrink. The lab’s mean line shows the reflection directly. In terms of gates, diffusion is H on all qubits, X on all qubits, a multi-controlled Z, X on all qubits, and H on all qubits.",
        ],
        formula: ["a → 2·mean − a", "mean = (sum of all amplitudes) / N"],
      },
      {
        h: "Step 4: repeat the pair about √N times",
        p: [
          "One oracle plus one diffusion is called a Grover iteration. Each iteration raises the marked amplitude by a roughly fixed amount, so after about (π/4)·√N iterations the marked state holds almost all the probability.",
          "When N is 4 and one item is marked, a single iteration gives exactly probability 1. For larger N the success probability climbs close to 1 but is rarely exactly 1. The lab shows the exact number.",
        ],
      },
      {
        h: "Step 5: measure",
        p: [
          "Measure all n qubits. With high probability you read the marked item. Because the check is cheap, you can run the checker once classically on the result. If it fails, run the algorithm again.",
          "Do not iterate longer than the recommended number. Grover’s algorithm overshoots: past the best point the success probability falls again. The guide on iteration counts shows this with real numbers.",
        ],
      },
      {
        h: "A worked example with 8 items",
        p: [
          "Take n = 3, so N = 8, and mark the item 101. The starting amplitude of every item is 1/√8, about 0.354. The oracle makes the marked one −0.354. The mean of all eight amplitudes is (7 × 0.354 − 0.354)/8, about 0.265.",
          "Diffusion sends each amplitude a to 2 × 0.265 − a. The marked item goes to about 0.884 and each of the seven others to about 0.177. The marked probability is 0.884², about 78 percent, after one iteration. A second iteration lifts it to about 94.5 percent, which is the best possible for N = 8. Check both numbers in the success table and in the lab.",
        ],
      },
    ],
    tryIt: [{ label: "Open the interactive lab", href: "/grovers-builder" }, { label: "Open the same circuit in the Circuit Builder", href: "/circuit-builder/examples#grover-two-qubits" }],
    faq: [
      { q: "Does Grover’s algorithm check all items at once?", a: "No. It prepares a superposition of all candidates, but a measurement returns only one. The speedup comes from interference that makes the right answer more likely, not from reading all the results." },
      { q: "Why is the oracle phase flip enough?", a: "Because diffusion compares every amplitude with the average. A negative amplitude lies far from the average, so reflecting it moves it far in the positive direction." },
    ],
    related: ["the-geometry-of-grover", "how-many-iterations"],
  },
  {
    slug: "the-geometry-of-grover",
    title: "The geometry of Grover: why each iteration is a rotation",
    summary: "Grover’s algorithm moves a state vector around a plane by a fixed angle each time. Seeing that picture explains the √N count and the overshoot.",
    minutes: 8,
    sections: [
      {
        h: "Two directions are enough",
        p: [
          "Group the candidates into two sets: the M correct answers and the N − M wrong ones. Let |good⟩ be the equal superposition of all correct answers and |bad⟩ the equal superposition of all wrong ones. These two directions are perpendicular, and the whole algorithm happens in the plane they span.",
          "The starting state, an equal superposition of everything, is a mix of the two: cos θ·|bad⟩ + sin θ·|good⟩, where sin θ = √(M/N). For one correct answer among a million, θ is tiny, about 0.001 radians. The state starts almost perfectly along |bad⟩.",
        ],
        formula: ["sin θ = √(M / N)", "start state = cos θ·|bad⟩ + sin θ·|good⟩"],
      },
      {
        h: "The oracle is a reflection",
        p: [
          "Flipping the sign of the good part, and leaving the bad part alone, is a reflection of the plane across the |bad⟩ axis. The state moves from angle θ above the bad axis to angle θ below it.",
        ],
      },
      {
        h: "Diffusion is a second reflection",
        p: [
          "Reflecting every amplitude about the mean is a reflection across the starting state itself. Two reflections in a row make a rotation. The rotation angle is twice the angle between the two mirror lines, which is 2θ.",
          "So each Grover iteration rotates the state by 2θ towards |good⟩. After k iterations the state sits at angle (2k + 1)θ from the bad axis.",
        ],
        formula: ["after k iterations: angle = (2k + 1)·θ", "P(success) = sin²((2k + 1)·θ)"],
      },
      {
        h: "Where √N comes from",
        p: [
          "We want the state to reach angle π/2, which is purely |good⟩. Each step covers 2θ and θ ≈ √(M/N) for small θ, so the number of steps is about (π/2)/(2θ) = π/(4θ) ≈ (π/4)·√(N/M).",
          "That is the whole story of the quadratic speedup. Each step moves a fixed distance, and the distance to travel is a quarter turn. A classical search can only add a little probability per query, so it needs about N/M queries.",
        ],
      },
      {
        h: "Why overshoot happens",
        p: [
          "A rotation does not stop at the target. If you keep applying iterations, the state passes π/2 and swings back towards |bad⟩. The success probability follows a sine wave in the iteration count. This is why Grover’s algorithm needs a good estimate of how many solutions exist.",
          "The Success curve in the lab draws this wave. Slide the iteration count past the marked optimum and watch the probability drop.",
        ],
      },
      {
        h: "Checking the formula",
        table: "s3-1-5",
        p: ["The table above is generated by the same code that runs the lab. For N = 8 and one marked item, θ = arcsin(1/√8) ≈ 0.3614 radians. The best iteration count is 2, with success about 94.5 percent. A third iteration rotates the state past the target and the probability falls to about 33 percent."],
      },
    ],
    tryIt: [{ label: "See the Success curve in the lab", href: "/grovers-builder" }, { label: "Learn: interference, visually", href: "/learn/interference-visual" }],
    faq: [
      { q: "Is the state ever outside the two-dimensional plane?", a: "No. Because the oracle and diffusion treat all good items alike and all bad items alike, the state stays in the plane spanned by |good⟩ and |bad⟩ at every step. That is why the lab can compute huge cases exactly." },
      { q: "Why twice the angle?", a: "Two reflections compose into a rotation by twice the angle between their mirror lines." },
    ],
    related: ["how-many-iterations", "multiple-solutions"],
  },
  {
    slug: "how-many-iterations",
    title: "How many Grover iterations should you run?",
    summary: "The best count, why more is not better, and what to do when you do not know how many answers exist.",
    minutes: 8,
    sections: [
      {
        h: "The formula",
        p: ["With N items and M correct answers, the best number of iterations is the whole number nearest to π/(4θ) − 1/2, where θ = arcsin(√(M/N)). For M much smaller than N this is close to (π/4)·√(N/M)."],
        formula: ["k ≈ π / (4θ) − 1/2", "k ≈ (π/4)·√(N/M) when M ≪ N"],
      },
      {
        h: "Success probability for small searches",
        p: ["The success table is computed from the exact formula. Notice that N = 4 reaches 100 percent after one iteration, N = 8 never reaches 100 percent, and the probability always falls after the optimum."],
        table: "s2-1-4",
      },
      { h: "Eight items", table: "s3-1-5" },
      { h: "Sixteen items", table: "s4-1-6" },
      {
        h: "What happens at larger sizes",
        p: [
          "As N grows, the best success probability gets closer to 1, because each rotation step is smaller and the state can land closer to the target. For one correct answer among about a million items (2²⁰ = 1,048,576), the best iteration count is 804 and the success probability is within a fraction of a percent of 100. You can check this in the scale table in the lab.",
        ],
      },
      {
        h: "When you do not know how many answers there are",
        p: [
          "In real problems you often do not know M. If you guess too many iterations you overshoot. Boyer, Brassard, Høyer and Tapp showed a simple fix in 1996: choose the number of iterations at random below a limit m, run, check the result, and if it fails multiply m by a factor such as 6/5 and try again. The expected number of oracle calls stays on the order of √(N/M) even though M is unknown. In the checking guide’s simulation it averaged 1.4 to 1.5 times √(N/M).",
          "There is also a quantum counting method that estimates M first. Brassard, Høyer, Mosca and Tapp built it from amplitude estimation, which combines Grover’s idea with phase estimation from Shor’s algorithm. It costs extra iterations of its own, so the randomised method is often simpler.",
        ],
        callout: "The constant depends on the growth factor. With the factor 6/5 that Boyer and colleagues suggest, 4,000 simulated runs each for 2¹⁶ and 2²⁰ items cost 1.4 to 1.5 times √(N/M) checker calls on average. The checking guide prints the simulation.",
      },
      {
        h: "A practical recipe",
        list: [
          "If you know M, use the formula and run the optimal count once.",
          "If you know a rough range for M, run a few rounds with different counts and check each result with the classical checker.",
          "If you know nothing, use the randomised schedule from Boyer et al.",
          "Always verify the output with the checker, because a measurement is a sample and not a proof.",
        ],
      },
    ],
    tryIt: [{ label: "Slide the iteration count in the lab", href: "/grovers-builder" }, { label: "Grover search calculator", href: "/calculators/grover-search-calculator" }],
    faq: [
      { q: "Can I run just one extra iteration to be safe?", a: "No. Past the optimum the probability falls. For N = 8 the third iteration drops success from about 94.5 percent to about 33 percent." },
      { q: "Does Grover ever give exactly 100 percent?", a: "Only in special cases, such as N = 4 with one answer, or a quarter of the items marked, where one iteration lands exactly on the target. Otherwise the best count falls a little short, by less as N grows: 99.95 percent for 2¹⁰ items with one answer, and 99.99998 percent for 2²⁰." },
    ],
    related: ["multiple-solutions", "grover-vs-classical-search"],
  },
  {
    slug: "multiple-solutions",
    title: "Grover with more than one correct answer",
    summary: "What changes when several items are marked: a bigger starting angle, fewer iterations, and a trap when half the items are correct.",
    minutes: 6,
    sections: [
      {
        h: "More answers mean a bigger angle",
        p: [
          "With M marked items the starting angle is θ = arcsin(√(M/N)), which is larger than for a single item. A larger angle means each iteration covers more ground, but the quarter turn is the same, so fewer iterations are needed. The optimal count falls from about (π/4)√N to about (π/4)√(N/M).",
          "The measurement returns one of the marked items, and each marked item is equally likely. If you need all of them, you must repeat the run and collect different answers.",
        ],
      },
      {
        h: "Four items, two of them marked",
        table: "s2-2-3",
        p: ["Here θ = 45° (π/4). Zero iterations already give 50 percent, because half the items are correct. One iteration gives 50 percent again. The state rotates by 90 degrees and lands on the mirror image. Grover’s algorithm cannot help when exactly half the items are correct, because the rotation lands the state where it began."],
      },
      {
        h: "Eight items, four marked",
        table: "s3-4-3",
        p: ["This is the same trap as above on a larger search space. The lab will tell you when you are in this situation."],
      },
      {
        h: "The fix",
        p: [
          "If M is N/2 or more, a classical guess already succeeds half the time or more, so no quantum help is needed. If you want to use the algorithm anyway, a common trick is to add one extra qubit that doubles the search space while keeping M fixed. The solution fraction becomes M/(2N), the angle is smaller, and the algorithm works normally. When M is exactly N/2, the new fraction is a quarter, and one iteration gives 100 percent, as in the next example.",
        ],
      },
      {
        h: "Example: M = N/4",
        table: "s4-4-3",
        p: ["When exactly a quarter of the items are marked, θ = 30° and one iteration gives exactly 100 percent. This is the same arithmetic as the N = 4 case with one answer."],
      },
    ],
    tryIt: [{ label: "Mark several items in the lab", href: "/grovers-builder" }],
    faq: [
      { q: "Does the algorithm return all the marked items?", a: "No. Each run returns one marked item, chosen at random. You need several runs to collect several." },
      { q: "What if I mark every item?", a: "The oracle then flips the sign of everything, which is a global phase with no effect. Every measurement result is correct, so no algorithm is needed." },
    ],
    related: ["how-many-iterations", "building-the-oracle"],
  },
  {
    slug: "building-the-oracle",
    title: "Building the oracle: the part that decides the real cost",
    summary: "How a yes/no checker becomes a phase flip, how the circuit marks a bitstring, and why oracle cost matters more than the iteration count.",
    minutes: 9,
    sections: [
      {
        h: "From a checker to a phase oracle",
        p: [
          "You start with a classical function f(x) that returns 1 for a correct answer and 0 otherwise, such as “does this assignment satisfy the formula” or “does this key decrypt the message to readable text”. Turning f into a reversible quantum circuit is mechanical: every classical circuit can be rewritten with reversible gates such as the Toffoli gate.",
          "The reversible circuit computes f(x) into a spare helper qubit. If the helper is prepared in the minus state, the computation produces a phase of (−1)^f(x) on the input instead of changing the helper. This is called phase kickback, and it is the same trick used in Deutsch–Jozsa and Bernstein–Vazirani. The helper is then uncomputed so that it does not stay entangled with the rest.",
        ],
      },
      {
        h: "Marking a known bitstring",
        p: [
          "In this site’s lab the marked items are fixed in advance, so the oracle is simple. A multi-controlled Z gate flips the sign of the single state |11…1⟩. To mark another bitstring, sandwich the gate between X gates on every qubit where the target has a 0. Those X gates temporarily turn the target into |11…1⟩.",
          "For n = 3 and target 101, the oracle is: X on qubit 1, then a controlled-controlled-Z across all three qubits, then X on qubit 1 again. The controlled-controlled-Z is built from H on the last qubit, a Toffoli gate and H again.",
        ],
        list: ["Target 111: no X gates are needed.", "Target 000: X on every qubit before and after.", "Several targets: apply this sandwich once for each marked item."],
        callout: "A fixed oracle like this “knows” the answer, so it is only a teaching device. In a real search the oracle is a checker circuit that does not know the answer.",
      },
      {
        h: "The diffusion operator as a circuit",
        p: [
          "Diffusion is a reflection about the uniform state. In circuit form: H on every qubit, X on every qubit, a multi-controlled Z, X on every qubit, H on every qubit. The middle part reflects about |0…0⟩ and the surrounding H gates move that reflection onto the uniform state.",
        ],
      },
      {
        h: "What the circuit costs",
        p: [
          "A multi-controlled Z on n qubits can be built from O(n) Toffoli-type gates if extra helper qubits are available, and from more gates if none are. In the Circuit Builder you can build the three-qubit version yourself and read off its depth. The number of two-qubit gates is the number that tends to set the error on real hardware.",
          "For a real problem, the oracle is the expensive part. It might evaluate a hash function, a cipher or a satisfiability formula, and it must run once per iteration, forward and then backward to clean up. The total cost is roughly (number of iterations) × (cost of the oracle). This is why a √N speedup in query count does not automatically translate into a √N speedup in time.",
        ],
      },
      {
        h: "Checking an oracle before trusting it",
        list: [
          "Run it on a single basis state and confirm it flips the sign only for marked items.",
          "In the Circuit Builder, use the State vector tab to read off the sign of each amplitude after the oracle.",
          "Check that the helper qubits return to |0⟩, otherwise they stay entangled and spoil the interference.",
        ],
      },
    ],
    tryIt: [{ label: "Open the Grover circuit in the Circuit Builder", href: "/circuit-builder/examples#grover-two-qubits" }, { label: "Dictionary: quantum oracle", href: "/dictionary/quantum-oracle" }, { label: "Dictionary: ancilla qubit", href: "/dictionary/ancilla-qubit" }],
    faq: [
      { q: "Does the oracle know the answer?", a: "In a real application it does not. It only checks a candidate. In demonstrations like the lab, the oracle is built from the known answer for teaching." },
      { q: "Why must helper qubits be returned to |0⟩?", a: "If they hold information about the candidate, they become entangled with it and the interference that boosts the answer no longer works." },
    ],
    related: ["the-geometry-of-grover", "real-world-limits-of-grover"],
  },
  {
    slug: "grover-vs-classical-search",
    title: "Grover versus classical search: the numbers",
    summary: "Query counts side by side from a thousand items to a trillion, why the speedup is only quadratic, and why that is provably the best possible.",
    minutes: 7,
    sections: [
      {
        h: "Counting queries",
        p: [
          "A query is one call to the checker. A classical search that tries candidates without repeating needs, on average, (N + 1)/(M + 1) queries to find one of M correct answers among N, and N − M queries to be certain. Grover needs about (π/4)·√(N/M).",
          "The table below is calculated on the page from these formulas. The quantum column assumes one correct answer and one oracle call per iteration, and it ignores the cost of building the oracle.",
        ],
        table: "scale",
      },
      {
        h: "The gap grows with size",
        p: [
          "At a thousand items the saving is modest: a classical search needs about 500 checks on average and Grover needs about 25. At a trillion items classical search needs about 500 billion checks and Grover about 800 thousand. The ratio is roughly √N/1.6.",
        ],
      },
      {
        h: "Why it is only quadratic",
        p: [
          "In 1997 Bennett, Bernstein, Brassard and Vazirani proved that, relative to a random oracle, no quantum algorithm solves NP problems in time o(2^(n/2)), which is a √N limit for search over N = 2ⁿ items. Zalka then showed in 1999 that Grover’s algorithm gives exactly the best possible success probability for any number of queries up to about (π/4)√N. So Grover’s algorithm is optimal, not just a first attempt. This also shows that quantum computers cannot solve NP-complete problems by brute force in polynomial time using this method, which is a common misreading.",
          "An exponential speedup, like the one in Shor’s algorithm, comes from exploiting structure in the problem. Search without structure has none to exploit.",
        ],
      },
      {
        h: "Quadratic is still useful, in theory",
        p: [
          "Many hard problems can be phrased as a search over candidate solutions, including satisfiability, scheduling and key recovery. A square-root saving on exponential work is meaningful in principle: a problem needing 2¹²⁸ checks classically would need about 2⁶⁴ Grover iterations. Whether that is practical depends on the machine, as the next guide explains.",
        ],
      },
    ],
    tryIt: [{ label: "Scale table in the lab", href: "/grovers-builder" }, { label: "Grover search calculator", href: "/calculators/grover-search-calculator" }, { label: "Algorithm: Grover’s algorithm", href: "/algorithms/grovers-algorithm" }],
    faq: [
      { q: "Is the quantum speedup exponential?", a: "No. It is quadratic, and it is provably the best possible for unstructured search." },
      { q: "Could a smarter quantum algorithm beat √N?", a: "Not for completely unstructured search. If the problem has structure, other algorithms may do better, and that is where most research effort goes." },
    ],
    related: ["real-world-limits-of-grover", "common-grover-mistakes"],
  },
  {
    slug: "real-world-limits-of-grover",
    title: "Real-world limits: when Grover’s speedup does not pay off",
    summary: "Oracle cost, error correction, parallel classical hardware and the memory problem, in plain language.",
    minutes: 8,
    sections: [
      {
        h: "The speedup is in queries, not seconds",
        p: [
          "Counting queries is clean mathematics, but a user cares about time and cost. A quantum computer’s operations are much slower and more error-prone than a classical processor’s, and the oracle can be a large circuit. A speedup of √N in queries can disappear if each quantum query costs far more than each classical one.",
        ],
      },
      {
        h: "Grover iterations cannot be parallelised well",
        p: [
          "The iterations are strictly sequential, because each one needs the state produced by the last. A classical search, by contrast, splits across thousands of processors almost perfectly. Dividing the search among P classical machines cuts the time by P, while splitting Grover across P quantum machines only cuts the time by about √P. Zalka, in the sources, showed that no cleverer way of parallelising does better. Separately, Babbush and colleagues concluded that quadratic speedups will not give quantum advantage on early fault-tolerant machines unless error correction improves significantly, even if the surface code’s logical gates become more than ten times faster, while quartic speedups look significantly more practical.",
        ],
        callout: "NIST’s post-quantum evaluation criteria make the same point about parallelism: Grover’s algorithm needs a long-running serial computation, and a realistic attack would run many smaller instances in parallel, which makes the speedup less dramatic.",
      },
      {
        h: "Error correction overhead",
        p: [
          "A long Grover run needs many sequential gates, and noise accumulates. At useful sizes the circuit would need fault-tolerant, error-corrected qubits, where each logical qubit is built from many physical qubits and each logical gate takes many physical operations. The overhead multiplies the cost of every iteration.",
          "The noise slider in the lab shows the simplest version of this problem: with even a small error per iteration, the success probability slides towards plain guessing as the iteration count grows.",
        ],
      },
      {
        h: "The “quantum database search” myth",
        p: [
          "The original paper called the problem database search, and the name stuck. In practice a database already has indexes, and a classical lookup takes logarithmic time or less. Loading a large classical dataset into a quantum state would need a quantum random-access memory, or QRAM, and building one at scale is an open engineering problem. For most databases, Grover’s algorithm is not the right tool.",
        ],
      },
      {
        h: "Cryptography",
        p: [
          "Key search is the best-known target. A 128-bit key has 2¹²⁸ possibilities. Grover’s algorithm would need about 2⁶⁴ iterations, each running a full cipher circuit, strictly one after another. Grassl and colleagues estimated that such an attack on AES needs between about 3,000 and 7,000 logical qubits and a very large circuit depth. NIST’s post-quantum security categories use exactly these key searches as yardsticks, from AES-128 for the lowest category to AES-256 for the highest, and NIST proposes limiting attacks by circuit depth, with plausible limits between 2⁴⁰ and 2⁹⁶ logical gates in a row. For which key length to use, NIST’s current guidance is the place to look.",
          "This is a very different threat from Shor’s algorithm, which breaks widely used public-key schemes outright. See the site’s guide on the quantum threat for the comparison.",
        ],
      },
      {
        h: "Where Grover’s idea is most useful",
        list: [
          "As a component: amplitude amplification, which Brassard, Høyer, Mosca and Tapp describe in the sources, generalises the idea to any algorithm that succeeds with probability a, needing about 1/√a runs, and amplitude estimation built on it appears inside quantum counting and Monte Carlo estimation.",
          "As a teaching tool: it is the clearest example of how interference can be engineered.",
          "As a benchmark: small Grover circuits are used to test devices, because the correct answer is known.",
        ],
      },
    ],
    tryIt: [{ label: "Try the noise slider in the lab", href: "/grovers-builder" }, { label: "Dictionary: fault tolerance", href: "/dictionary/fault-tolerance" }, { label: "Quantum vs blockchain: threat checker", href: "/quantum-vs-blockchain" }],
    faq: [
      { q: "Does Grover’s algorithm break encryption?", a: "It weakens symmetric ciphers by roughly halving the key length in bits, which longer keys can offset. It does not break them the way Shor’s algorithm breaks RSA." },
      { q: "Will Grover’s algorithm speed up my database?", a: "Almost certainly not. Real databases use indexes, and loading data into a quantum computer is itself a hard unsolved problem." },
    ],
    related: ["grover-vs-classical-search", "common-grover-mistakes"],
  },
  {
    slug: "common-grover-mistakes",
    title: "Seven common mistakes about Grover’s algorithm",
    summary: "The misunderstandings that show up again and again, and the correct picture for each.",
    minutes: 5,
    sections: [
      {
        h: "1. “It tries every answer at the same time and picks the right one”",
        p: ["It prepares a superposition of every answer, but a measurement returns one. The algorithm works by interference, which raises the probability of correct answers before you measure."],
      },
      {
        h: "2. “More iterations means a better answer”",
        p: ["The success probability rises and then falls like a sine wave. Past the optimum, each iteration pushes the state past the target."],
      },
      {
        h: "3. “It gives an exponential speedup”",
        p: ["The speedup is quadratic and is provably the best possible for unstructured search."],
      },
      {
        h: "4. “It can search my database”",
        p: ["It needs a checker it can run on a superposition, and a way to load data into quantum memory. Neither is available for ordinary databases at useful scale."],
      },
      {
        h: "5. “The oracle tells the algorithm the answer”",
        p: ["In real use the oracle only checks candidates. In demos, the oracle is built from a known answer so that you can see the mechanism."],
      },
      {
        h: "6. “If I run it once and get the wrong answer, the algorithm is broken”",
        p: ["It is probabilistic. Verify the result with the checker and repeat if needed. Even with ideal gates, success is often below 100 percent."],
      },
      {
        h: "7. “It breaks all encryption”",
        p: ["It reduces the effective strength of symmetric keys and hash preimage resistance by roughly a square root. Doubling key length restores the margin. Public-key schemes face a different and more serious threat from Shor’s algorithm."],
      },
    ],
    tryIt: [{ label: "See mistake 2 in the lab", href: "/grovers-builder" }, { label: "Common beginner mistakes", href: "/learn/common-beginner-mistakes" }],
    faq: [
      { q: "Where can I read the original paper’s abstract?", a: "See the site’s research page for Grover’s 1996 paper." },
    ],
    related: ["how-grovers-algorithm-works", "real-world-limits-of-grover"],
  },
  {
    slug: "check-the-grover-lab",
    title: "Checking every number against Qiskit",
    summary: "Two scripts, one that runs the lab’s closed-form engine and one that builds and simulates the actual Grover circuits in Qiskit, runs the lab’s exported code as it is, and tests the randomised schedule for an unknown number of answers.",
    minutes: 8,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "The lab never simulates a circuit. It uses the fact that the state stays in the plane of |good⟩ and |bad⟩, and computes every amplitude and probability from θ = arcsin √(M/N) with a few lines of arithmetic. That is exact if the geometry guide is right, and it is what lets the lab handle 2¹²⁸ items. It also means the lab would never notice if the circuits it shows and exports did something else: an oracle built with the wrong bit order, a diffusion step with a missing gate, or exported code that marks the mirror image of the intended item.",
          "So the check builds the circuits themselves. The first script, check_lab.mjs, compiles the lab’s engine and prints the success tables, the step-by-step amplitudes of the worked example, the scale table, the noise model, seeded samples, the exported Qiskit code and the gate-level circuit that the lab sends to the Circuit Builder, and writes them all to lab.json.",
          "The second script, check_python.py, builds Grover circuits gate by gate in Qiskit, from H, X and multi-controlled Z gates, and simulates them as full state vectors. It runs the lab’s exported code with Python’s exec, exactly as a reader would paste it, and compares the circuit the lab sends to the Circuit Builder with its own, as unitary matrices. It also simulates the randomised schedule of Boyer, Brassard, Høyer and Tapp for searches where the number of answers is unknown.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: ["The script compiles the engine and the simulator file it imports, and calls the same functions that the tabs and tables call. It runs in under a second."],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: ["The Python script reads lab.json only to compare, and stops at the first disagreement. It runs in a few seconds."],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script. It needs Qiskit and NumPy (pip install qiskit numpy)." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed",
        list: [
          "Every success table on this page agrees with a full simulation of the circuit, with randomly chosen marked items, to 10⁻¹⁰. Beyond the tables, every combination of 2 to 7 qubits, 1 to 3 marked items and 0 to 6 iterations gives sin²((2k + 1)θ). The state really does stay in the two-dimensional plane.",
          "The worked example’s amplitudes, 0.354 for every item, then 0.884 for item 101 and 0.177 for each other item after one iteration, and 0.972 and −0.088 after two, are what the simulated state vector contains. The circuit form of the diffusion step, H, X, multi-controlled Z, X, H, is minus the reflection about the mean, so the simulated state carries an extra sign of (−1)^k. A global sign changes no probability, which is why the guides can ignore it.",
          "Qiskit’s own grover_operator, built from the same oracle, gives the same probabilities as the hand-built circuit.",
          "The lab’s exported Qiskit code runs unchanged and finds the marked item: for item 101 and two iterations its most likely result is 101 with probability 0.9453. The comment in the code about Qiskit printing qubit 0 on the right is right, and matters: for the pair 0011 and 1100 the most likely string printed is the reverse of the page’s labelling.",
          "The gate-level circuit the lab sends to the Circuit Builder is the same unitary as the hand-built one.",
          "The scale table’s iteration counts, classical averages and best success probabilities are right from 2¹⁰ to 2¹²⁸ items. One correct answer among 2²⁰ items needs 804 iterations for a success probability of 0.99999976, and 2¹²⁸ items need about 2^63.65 iterations, the ‘about 2⁶⁴’ of the comparison guide.",
          "Zalka’s form of the success probability, sin²(kφ + φ/2) with cos φ = 1 − 2/N, is the same as the page’s sin²((2k + 1)θ).",
          "Without knowing the number of answers, the randomised schedule of Boyer and colleagues, with the factor 6/5 they suggest, found an answer after 1.4 to 1.5 times √(N/M) checker calls on average, over 4,000 simulated runs each for 2¹⁶ and 2²⁰ items with 1 or 16 answers. That is the ‘on the order of √(N/M)’ of the iterations guide, with the constant measured.",
          "The noise model and the seeded samples of the lab match their formulas: the samples land within two standard deviations of 94.5 percent.",
        ],
      },
      {
        h: "What the check does not cover",
        list: [
          "Noise in real hardware. The lab’s noise slider is a simple model in which each iteration either works or leaves the result no better than a guess, and the check only confirms that the lab computes that model correctly.",
          "The cost of a real oracle. Every circuit here marks a known item, which is the teaching device the oracle guide describes.",
          "Gate counts for multi-controlled Z gates on hardware, which depend on the compiler and the available helper qubits.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: copy the Qiskit code and run it", href: "/grovers-builder" },
      { label: "Open the circuit in the Circuit Builder", href: "/circuit-builder/examples#grover-two-qubits" },
      { label: "Guide: How many iterations", href: "/grovers-builder#how-many-iterations" },
    ],
    faq: [
      { q: "Why simulate circuits when the formula is exact?", a: "Because the formula says nothing about whether the circuits the lab shows and exports implement it. Simulating them checks the gates, the bit order and the exported code." },
      { q: "Did the check find a mistake?", a: "No. Every number, the exported code and the Circuit Builder circuit agreed. It did measure the constant in the randomised schedule, about 1.5 times √(N/M), which the iterations guide now quotes." },
      { q: "What is the extra minus sign?", a: "The textbook diffusion circuit implements minus the reflection about the mean. Each iteration multiplies the whole state by −1, a global phase that no measurement can see." },
      { q: "Can I run the check myself?", a: "Yes. Both scripts and their outputs are above, unedited." },
    ],
    related: ["how-grovers-algorithm-works", "how-many-iterations", "what-the-grover-sources-say"],
  },
  {
    slug: "what-the-grover-sources-say",
    title: "What the sources say",
    summary: "The eight papers and one standards page behind this page’s statements on speed, optimality, unknown answer counts, practical advantage and key search, and what each one reports.",
    minutes: 6,
    sections: [
      {
        h: "How this list was made",
        p: [
          "An earlier version of this page cited a textbook and five papers, and left two notes asking readers to check the originals for constants and for current guidance. Every source below was opened for this version, at the abstract or the full text, and the guides now give what the sources say, or a number measured in the checking guide where no source gives one.",
        ],
      },
      {
        h: "The algorithm and its limits",
        list: [
          "Grover, 1996. A quantum method that finds the target in O(√N) steps, against a classical method that must look at a minimum of N/2 names for an even chance. The abstract frames the problem as finding a name in a phone directory; only the title says database.",
          "Bennett, Bernstein, Brassard and Vazirani, 1997. Relative to a random oracle, the class NP cannot be solved on a quantum computer in time o(2^(n/2)), and Grover’s algorithm shows that this is tight. For search over N = 2ⁿ items this is the √N limit.",
          "Zalka, 1999. Grover’s algorithm gives the largest possible chance of finding the item for any number of queries up to about (π/4)√N, exactly and not only asymptotically, with success probability sin²(Tφ + φ/2). The paper also shows that the search cannot be parallelised better than by giving separate machines separate parts of the space, so S machines gain only about √S in time.",
        ],
      },
      {
        h: "Variations",
        list: [
          "Boyer, Brassard, Høyer and Tapp, 1996. The exact success probability sin²((2j + 1)θ) with sin²θ = t/N, and an algorithm for an unknown number of answers t: choose j at random below m, run j iterations, check, and if it fails multiply m by a factor such as 6/5. It finds an answer in expected time O(√(N/t)). The paper also introduces approximate quantum counting.",
          "Brassard, Høyer, Mosca and Tapp, 2002. Amplitude amplification: if an algorithm finds a good element with probability a, about 1/√a runs of it and its inverse suffice, whether a is known or not. Amplitude estimation, built from Grover’s and Shor’s ideas, estimates a itself and gives optimal quantum counting in several settings.",
        ],
      },
      {
        h: "Practice",
        list: [
          "Babbush and colleagues, 2021. Quadratic speedups will not enable quantum advantage on early generations of fault-tolerant devices unless error correction improves significantly, even if the logical gate rate of the surface code rises by more than an order of magnitude. Quartic speedups look significantly more practical.",
          "Grassl, Langenberg, Roetteler and Steinwandt, 2015. Resource estimates for a Grover attack on AES: between about 3,000 and 7,000 logical qubits, with a very large overall circuit depth. Each check of a key candidate is a full AES circuit.",
          "NIST, post-quantum evaluation criteria. Five security categories, the lowest tied to key search on a block cipher with a 128-bit key and the highest to AES-256 key search. NIST notes that Grover’s algorithm requires a long-running serial computation, that a realistic attack would run many smaller instances in parallel, and proposes limiting attacks by circuit depth, with plausible limits between 2⁴⁰ and 2⁹⁶ logical gates.",
        ],
      },
      {
        h: "What no source here gives",
        list: [
          "The constant in the randomised schedule. The checking guide measures about 1.5 times √(N/M) for the factor 6/5.",
          "A date for a quantum computer that can run Grover at useful sizes. The sources say why it is hard, not when.",
          "Advice on which key length to use. NIST’s categories describe how candidates are compared, and its own current guidance is the place for recommendations.",
        ],
      },
    ],
    tryIt: [
      { label: "Research: Grover, 1996", href: "/research/grover-database-search-1996" },
      { label: "Research: amplitude amplification and estimation", href: "/research/brassard-amplitude-amplification-estimation-2002" },
      { label: "Research: Babbush et al., 2021", href: "/research/babbush-beyond-quadratic-speedups-2021" },
    ],
    faq: [
      { q: "Is Grover’s algorithm proven optimal?", a: "Yes, for unstructured search. Bennett and colleagues gave the √N limit, and Zalka showed that Grover’s algorithm reaches the best possible success probability exactly." },
      { q: "Why does NIST care about circuit depth?", a: "Because Grover’s iterations run one after another. Limiting how long a serial computation can run limits what Grover can achieve, and splitting the search across machines gains only a square root." },
      { q: "Does Babbush’s paper say Grover is useless?", a: "No. It says a quadratic speedup alone is unlikely to beat classical computers on early fault-tolerant machines, and that larger speedups are more promising." },
      { q: "Why is the textbook no longer listed?", a: "It could not be opened for this version. The formulas it was cited for are checked directly in the checking guide." },
    ],
    related: ["grover-vs-classical-search", "real-world-limits-of-grover", "check-the-grover-lab"],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
