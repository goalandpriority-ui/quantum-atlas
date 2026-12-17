import type { Reference } from "@/lib/content/gatesGuide";

export const ORACLE_REVIEWED = "15 December 2026";

export type OSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "dj" | "fooled" | "bv" | "simon" | "scaling";
};

export type OracleGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: OSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "D. Deutsch, “Quantum theory, the Church–Turing principle and the universal quantum computer,” Proceedings of the Royal Society of London A 400, 97 (1985), DOI 10.1098/rspa.1985.0070", url: "https://royalsocietypublishing.org/doi/10.1098/rspa.1985.0070", note: "Read the abstract. Introduces the universal quantum computer and quantum parallelism, by which some probabilistic tasks run faster than on any classical restriction of it. The one-bit problem in this lab comes from this paper, as Cleve and coauthors record." },
  { label: "R. Cleve, A. Ekert, C. Macchiavello and M. Mosca, “Quantum algorithms revisited,” Proceedings of the Royal Society of London A (1998), DOI 10.1098/rspa.1998.0164, arXiv:quant-ph/9708016", url: "https://arxiv.org/abs/quant-ph/9708016", note: "Read the sections used here. Attributes Deutsch's problem to Deutsch (1985), whose original algorithm was inconclusive with probability 1/2, and the n-bit problem to Deutsch and Jozsa (1992), whose original algorithm used two oracle calls. Gives the one-call version that this lab uses and a classical worst case of 2^(n−1) + 1 evaluations." },
  { label: "E. Bernstein and U. Vazirani, “Quantum complexity theory,” SIAM Journal on Computing 26(5), 1411–1473 (1997), DOI 10.1137/S0097539796300921", url: "https://epubs.siam.org/doi/10.1137/S0097539796300921", note: "Read the abstract. Proves that an efficient universal quantum Turing machine exists, and gives an oracle problem that is solvable in quantum polynomial time but not in BPP, as formal evidence that quantum Turing machines violate the complexity-theoretic Church–Turing thesis." },
  { label: "D. R. Simon, “On the power of quantum computation,” SIAM Journal on Computing 26(5), 1474–1483 (1997), DOI 10.1137/S0097539796298637", url: "https://epubs.siam.org/doi/10.1137/S0097539796298637", note: "Read the abstract. A problem that quantum computers solve exponentially faster than classical probabilistic ones when the function is given as an oracle. Notes that Shor drew on this work for his algorithms for discrete logarithms and factoring." },
  { label: "P. W. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer,” SIAM Journal on Computing (1997), DOI 10.1137/S0097539795293172, arXiv:quant-ph/9508027", url: "https://arxiv.org/abs/quant-ph/9508027", note: "Read the abstract. Efficient randomised quantum algorithms for factoring and discrete logarithms, taking a number of steps polynomial in the input size." },
];

const BV_PY = `from qiskit import QuantumCircuit
from qiskit.primitives import StatevectorSampler

s = '10110'                      # the secret, written with qubit 0 on the right
n = len(s)
qc = QuantumCircuit(n + 1, n)
qc.x(n); qc.h(range(n + 1))      # answer qubit in |->, inputs in uniform superposition
for i, bit in enumerate(reversed(s)):
    if bit == '1': qc.cx(i, n)   # the oracle: add s.x into the answer qubit
qc.h(range(n))
qc.measure(range(n), range(n))

counts = StatevectorSampler(seed=11).run([qc], shots=1000).result()[0].data.c.get_counts()
print(counts)                    # every shot should read the secret`;

const BV_OUT = `{'10110': 1000}`;

const DJ_PY = `from qiskit import QuantumCircuit
from qiskit.primitives import StatevectorSampler

n = 5
sampler = StatevectorSampler(seed=11)

def run(oracle):
    qc = QuantumCircuit(n + 1, n)
    qc.x(n); qc.h(range(n + 1))
    oracle(qc)
    qc.h(range(n))
    qc.measure(range(n), range(n))
    return sampler.run([qc], shots=1000).result()[0].data.c.get_counts()

print("balanced, f(x) = bit on qubit 0:", run(lambda qc: qc.cx(0, n)))
print("constant, f = 0:", run(lambda qc: None))
print("constant, f = 1:", run(lambda qc: qc.x(n)))`;

const DJ_OUT = `balanced, f(x) = bit on qubit 0: {'00001': 1000}
constant, f = 0: {'00000': 1000}
constant, f = 1: {'00000': 1000}`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
// Transpile the lab's engine (oracle.ts and the sim.ts it imports) and load it.
const tr = (f) => ts.transpileModule(fs.readFileSync(f, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
fs.mkdirSync("_chk", { recursive: true });
fs.writeFileSync("_chk/sim.mjs", tr("lib/quantum/sim.ts"));
fs.writeFileSync("_chk/oracle.mjs", tr("lib/quantum/oracle.ts").replace('from "./sim"', 'from "./sim.mjs"'));
const O = await import(process.cwd() + "/_chk/oracle.mjs");
fs.rmSync("_chk", { recursive: true });
const pct = (x, d = 1) => (x * 100).toFixed(d) + "%";
const lab = {};

console.log("Deutsch-Jozsa table, n = 3:");
lab.dj = [["const0", {}], ["const1", {}], ["msb", {}], ["parity", {}], ["random", { seed: 7 }]].map(([k, o]) => {
  const f = O.buildFunction(3, k, o); const r = O.djRun(3, f);
  console.log(\`  \${k.padEnd(7)} \${f.join(" ")}  \${O.classify(f).padEnd(9)} P(000) \${pct(r.pZero)}\`);
  return { kind: k, f, pZero: r.pZero };
});
const f3 = [1, 1, 1, 0, 0, 0, 0, 0];
console.log("Broken promise, three ones of eight: P(000) =", pct(O.djRun(3, f3).pZero, 2));

console.log("Fooled table (k: n = 3, 4, 5, 6):");
lab.fooled = {};
for (const k of [1, 2, 3, 4, 5, 8, 9, 10, 20]) {
  const row = [3, 4, 5, 6].map((n) => O.classicalFooled(n, k)); lab.fooled[k] = row;
  console.log(\`  k=\${k}: \` + row.map((p, i) => (k > 2 ** (i + 2) ? "0 (certain)" : pct(p, 3))).join("  "));
}
console.log("Worst case over n = 3..20 at k = 10 and k = 20:", Math.max(...Array.from({ length: 18 }, (_, i) => O.classicalFooled(i + 3, 10))).toExponential(3), Math.max(...Array.from({ length: 18 }, (_, i) => O.classicalFooled(i + 3, 20))).toExponential(3));

console.log("Bernstein-Vazirani table, n = 4:");
lab.bv = [0, 1, 10, 15].map((s) => { const r = [O.bvRun(4, s, 0).probs[s], O.bvRun(4, s, 1).probs[s]]; console.log(\`  \${O.bits(s, 4)}  b=0 \${pct(r[0], 2)}  b=1 \${pct(r[1], 2)}\`); return r; });

const sim = O.simonRun(3, 5, 4);
lab.simon = { g: sim.g, dist: sim.dist };
console.log("Simon, n = 3, s = 101, seed 4: f =", sim.g.map((v) => O.bits(v, 3)).join(" "));
console.log("  readings:", sim.dist.map((p, y) => \`\${O.bits(y, 3)}:\${pct(p)}\`).join(" "));

console.log("Scaling table (n, DJ classical, BV, Simon classical, Simon expected runs):");
lab.scaling = [4, 8, 16, 24, 32].map((n) => { const r = [n, O.djClassicalWorst(n), n, Math.round(2 ** (n / 2)), O.expectedSimonSamples(n)]; console.log(\`  \${r[0]}  \${r[1].toLocaleString("en")}  \${r[2]}  \${r[3].toLocaleString("en")}  \${r[4].toFixed(2)}\`); return r; });

// Exhaustive tests of the engine on the cases the guides describe.
let dj = 0, djBad = 0;
for (let n = 2; n <= 6; n++) {
  const fs_ = [O.buildFunction(n, "const0"), O.buildFunction(n, "const1"), O.buildFunction(n, "msb")];
  for (let m = 1; m < 1 << n; m++) fs_.push(O.buildFunction(n, "parity", { mask: m }));
  for (let seed = 1; seed <= 20; seed++) fs_.push(O.buildFunction(n, "random", { seed }));
  for (const f of fs_) { dj++; const r = O.djRun(n, f), want = O.classify(f) === "constant" ? 1 : 0; if (Math.abs(r.pZero - want) > 1e-12 || Math.abs(r.pZero - r.closedForm) > 1e-12) djBad++; }
}
let bv = 0, bvBad = 0;
for (let n = 1; n <= 6; n++) for (let s = 0; s < 1 << n; s++) for (const b of [0, 1]) { bv++; if (Math.abs(O.bvRun(n, s, b).probs[s] - 1) > 1e-12) bvBad++; }
let sm = 0, smBad = 0;
for (let n = 2; n <= 5; n++) for (let s = 1; s < 1 << n; s++) for (let seed = 1; seed <= 3; seed++) {
  sm++; const r = O.simonRun(n, s, seed);
  const ok = r.dist.every((p, y) => (O.parity(y & s) ? p < 1e-12 : Math.abs(p - 2 / (1 << n)) < 1e-12));
  if (!ok) smBad++;
}
console.log(\`Exhaustive: DJ \${dj} functions (\${djBad} wrong), BV \${bv} secret-offset pairs (\${bvBad} wrong), Simon \${sm} secret-seed pairs (\${smBad} wrong)\`);
lab.expected = Object.fromEntries([2, 3, 4, 5, 6, 8].map((n) => [n, O.expectedSimonSamples(n)]));
console.log("Expected Simon runs n = 2..6, 8:", Object.values(lab.expected).map((x) => x.toFixed(3)).join(", "));
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `Deutsch-Jozsa table, n = 3:
  const0  0 0 0 0 0 0 0 0  constant  P(000) 100.0%
  const1  1 1 1 1 1 1 1 1  constant  P(000) 100.0%
  msb     0 0 0 0 1 1 1 1  balanced  P(000) 0.0%
  parity  0 1 1 0 1 0 0 1  balanced  P(000) 0.0%
  random  0 1 1 0 1 0 1 0  balanced  P(000) 0.0%
Broken promise, three ones of eight: P(000) = 6.25%
Fooled table (k: n = 3, 4, 5, 6):
  k=1: 100.000%  100.000%  100.000%  100.000%
  k=2: 42.857%  46.667%  48.387%  49.206%
  k=3: 14.286%  20.000%  22.581%  23.810%
  k=4: 2.857%  7.692%  10.122%  11.319%
  k=5: 0 (certain)  2.564%  4.338%  5.282%
  k=8: 0 (certain)  0.016%  0.245%  0.475%
  k=9: 0 (certain)  0 (certain)  0.082%  0.204%
  k=10: 0 (certain)  0 (certain)  0.025%  0.085%
  k=20: 0 (certain)  0 (certain)  0 (certain)  0.000%
Worst case over n = 3..20 at k = 10 and k = 20: 1.953e-3 1.907e-6
Bernstein-Vazirani table, n = 4:
  0000  b=0 100.00%  b=1 100.00%
  0001  b=0 100.00%  b=1 100.00%
  1010  b=0 100.00%  b=1 100.00%
  1111  b=0 100.00%  b=1 100.00%
Simon, n = 3, s = 101, seed 4: f = 110 011 101 100 011 110 100 101
  readings: 000:25.0% 001:0.0% 010:25.0% 011:0.0% 100:0.0% 101:25.0% 110:0.0% 111:25.0%
Scaling table (n, DJ classical, BV, Simon classical, Simon expected runs):
  4  9  4  4  4.48
  8  129  8  16  8.60
  16  32,769  16  256  16.61
  24  8,388,609  24  4,096  24.61
  32  2,147,483,649  32  65,536  32.61
Exhaustive: DJ 234 functions (0 wrong), BV 252 secret-offset pairs (0 wrong), Simon 168 secret-seed pairs (0 wrong)
Expected Simon runs n = 2..6, 8: 2.000, 3.333, 4.476, 5.543, 6.575, 8.599`;

const CHECK_QISKIT = `import json, math, itertools, random
from fractions import Fraction
import numpy as np
from qiskit import QuantumCircuit, __version__ as qv
from qiskit.circuit.library import UnitaryGate
from qiskit.quantum_info import Statevector
from qiskit.primitives import StatevectorSampler

lab = json.load(open("lab.json"))

def perm_gate(t, image):
    """Unitary that sends basis index i to image[i]. Qiskit counts qubit 0 as the lowest bit,
    so if lab qubit j is placed on Qiskit qubit t-1-j the basis indices are identical."""
    U = np.zeros((2 ** t, 2 ** t))
    for i, j in enumerate(image): U[j, i] = 1
    return UnitaryGate(U)

def q(t, j): return t - 1 - j          # lab qubit j -> Qiskit qubit

def input_probs(qc, n, t):
    p = Statevector(qc).probabilities_dict(qargs=[q(t, j) for j in reversed(range(n))])
    return {int(k, 2): v for k, v in p.items()}

def dj_circuit(n, f):
    t = n + 1; qc = QuantumCircuit(t)
    qc.x(q(t, n)); qc.h(range(t))
    qc.append(perm_gate(t, [(x << 1) | (y ^ f[x]) for x in range(2 ** n) for y in (0, 1)]), range(t))
    for j in range(n): qc.h(q(t, j))
    return qc, t

print("Qiskit", qv)
# 1. Deutsch-Jozsa table
gap = 0
for row in lab["dj"]:
    qc, t = dj_circuit(3, row["f"]); p0 = input_probs(qc, 3, t).get(0, 0.0)
    gap = max(gap, abs(p0 - row["pZero"]))
    print("1. DJ %-7s P(000) Qiskit %.4f  lab %.4f" % (row["kind"], p0, row["pZero"]))
qc, t = dj_circuit(3, [1, 1, 1, 0, 0, 0, 0, 0]); print("   broken promise P(000) = %.4f" % input_probs(qc, 3, t).get(0, 0.0))

# 2. Bernstein-Vazirani, every secret and offset at n = 4
worst = 1.0
for s in range(16):
    for b in (0, 1):
        f = [bin(x & s).count("1") % 2 ^ b for x in range(16)]
        qc, t = dj_circuit(4, f); worst = min(worst, input_probs(qc, 4, t).get(s, 0.0))
print("2. BV n=4: smallest chance of reading s over 32 secret-offset pairs: %.12f" % worst)

# 3. Simon with the lab's own hidden function (n = 3, s = 101)
n, g = 3, lab["simon"]["g"]; t = 2 * n
qc = QuantumCircuit(t)
for j in range(n): qc.h(q(t, j))
qc.append(perm_gate(t, [(x << n) | (y ^ g[x]) for x in range(2 ** n) for y in range(2 ** n)]), range(t))
for j in range(n): qc.h(q(t, j))
pr = input_probs(qc, n, t)
d = max(abs(pr.get(y, 0.0) - lab["simon"]["dist"][y]) for y in range(8))
print("3. Simon readings:", " ".join("%s:%.3f" % (format(y, "03b"), pr.get(y, 0.0)) for y in range(8)), "| largest gap to lab %.1e" % d)
print("   gaps: DJ %.1e" % gap)

# 4. the two sketches from the code guide, run as written with 1,000 shots
sampler = StatevectorSampler(seed=11)
s = "10110"; n = len(s)
bvq = QuantumCircuit(n + 1, n); bvq.x(n); bvq.h(range(n + 1))
for i, bit in enumerate(reversed(s)):
    if bit == "1": bvq.cx(i, n)
bvq.h(range(n)); bvq.measure(range(n), range(n))
djq = QuantumCircuit(n + 1, n); djq.x(n); djq.h(range(n + 1)); djq.cx(0, n); djq.h(range(n)); djq.measure(range(n), range(n))
for name, c in (("BV sketch, s = 10110", bvq), ("DJ sketch, balanced", djq)):
    counts = sampler.run([c], shots=1000).result()[0].data.c.get_counts()
    print("4. %s: %s" % (name, counts))

# 5. exact fooled probability with fractions: 2 * C(N/2, k) / C(N, k)
bad = 0
for n in (3, 4, 5, 6):
    N = 2 ** n
    for k, row in lab["fooled"].items():
        k = int(k)
        if k > N // 2: continue
        exact = Fraction(2 * math.comb(N // 2, k), math.comb(N, k)) if k > 1 else Fraction(1)
        bad += abs(float(exact) - row[n - 3]) > 1e-12
print("5. fooled table against exact fractions: %d mismatches; n=4, k=3 is %s" % (bad, Fraction(2 * math.comb(8, 3), math.comb(16, 3))))

# 6. Simon: expected runs by simulation (200,000 trials each) against the lab's formula
rng = random.Random(5)
for n in (3, 4, 6):
    s = (1 << n) - 1; ortho = [y for y in range(2 ** n) if bin(y & s).count("1") % 2 == 0]
    tot = 0
    for _ in range(200000):
        basis, k = [], 0
        while len(basis) < n - 1:
            y = rng.choice(ortho); k += 1
            for b in basis: y = min(y, y ^ b)
            if y: basis.append(y)
        tot += k
    print("6. Simon n=%d: simulated mean runs %.3f, formula %.3f" % (n, tot / 200000, lab["expected"][str(n)]))`;

const CHECK_QISKIT_OUT = `Qiskit 2.6.3
1. DJ const0  P(000) Qiskit 1.0000  lab 1.0000
1. DJ const1  P(000) Qiskit 1.0000  lab 1.0000
1. DJ msb     P(000) Qiskit 0.0000  lab 0.0000
1. DJ parity  P(000) Qiskit 0.0000  lab 0.0000
1. DJ random  P(000) Qiskit 0.0000  lab 0.0000
   broken promise P(000) = 0.0625
2. BV n=4: smallest chance of reading s over 32 secret-offset pairs: 1.000000000000
3. Simon readings: 000:0.250 001:0.000 010:0.250 011:0.000 100:0.000 101:0.250 110:0.000 111:0.250 | largest gap to lab 3.3e-16
   gaps: DJ 1.6e-15
4. BV sketch, s = 10110: {'10110': 1000}
4. DJ sketch, balanced: {'00001': 1000}
5. fooled table against exact fractions: 0 mismatches; n=4, k=3 is 1/5
6. Simon n=3: simulated mean runs 3.334, formula 3.333
6. Simon n=4: simulated mean runs 4.474, formula 4.476
6. Simon n=6: simulated mean runs 6.577, formula 6.575`;

export const guides: OracleGuide[] = [
  {
    slug: "what-is-a-quantum-oracle",
    title: "What is a quantum oracle, and what does counting queries mean?",
    summary: "An oracle is a black box that computes a function. Query complexity counts how often you must call it. That is the setting for all three algorithms in this lab.",
    minutes: 8,
    sections: [
      {
        h: "A function you can call but not read",
        p: [
          "Every algorithm in this lab starts from the same setup. Someone hides a function f that takes an n-bit string x and returns one bit, or in Simon’s case an n-bit string. You may call it as often as you like, but each call is counted, and you may not look inside. The hidden function is called an oracle, after the old idea of a source that answers questions without explaining how.",
          "The setting is artificial on purpose. It strips away everything about how f is built and leaves one clean question: how many calls does it take to learn a certain fact about f? The answer is the query complexity of the problem. Because only calls are counted, you can prove statements about it that are very hard to prove for real running time.",
        ],
      },
      {
        h: "How a quantum computer calls an oracle",
        p: [
          "A classical call takes an input x and returns f(x). A quantum computer needs a reversible version, because quantum gates are reversible. The standard form uses two registers: an input register holding x and an answer register holding a bit y. The oracle maps |x⟩|y⟩ to |x⟩|y ⊕ f(x)⟩, where ⊕ is addition modulo 2. The input is left alone, and f(x) is added into the answer.",
          "Nothing stops you from feeding the oracle a superposition of inputs. If the input register holds a sum of many x values, the oracle acts on all of them in one call and returns a state in which each x is paired with its own f(x). That is the sense in which a quantum computer evaluates f on many inputs at once. It is not yet a useful answer, because measuring gives only one pair. The three algorithms in this lab show how to arrange interference so that a single call yields a global property of f.",
        ],
        formula: ["|x⟩|y⟩  →  |x⟩|y ⊕ f(x)⟩"],
      },
      {
        h: "Three problems, three promises",
        p: ["Each problem comes with a promise about f. The algorithm may rely on the promise, and nothing is claimed if the promise is broken."],
        list: [
          "Deutsch–Jozsa: f takes n bits to one bit and is either constant (the same answer for every input) or balanced (0 for exactly half the inputs and 1 for the other half). Decide which.",
          "Bernstein–Vazirani: f(x) = s·x ⊕ b for a hidden string s. Find s.",
          "Simon: f takes n bits to n bits and f(x) = f(x ⊕ s) for a hidden non-zero s, with no other collisions. Find s.",
        ],
      },
      {
        h: "What the lab counts",
        p: [
          "The Query counts tab shows how many oracle calls a classical algorithm needs against a quantum one for each problem. Treat those numbers as statements about this model, not about real computers. The guide on what a query advantage does and does not mean explains the limits.",
        ],
        callout: "Query complexity counts calls to the box. It says nothing about how long the box takes to run, or how hard it is to build.",
      },
    ],
    tryIt: [
      { label: "Open the Query counts tab", href: "/oracle-algorithms-lab" },
      { label: "Dictionary: quantum oracle", href: "/dictionary/quantum-oracle" },
      { label: "Build a Grover oracle", href: "/grovers-builder/building-the-oracle" },
    ],
    faq: [
      { q: "Is an oracle a real device?", a: "No. It is a modelling device. In practice the oracle is a circuit you build from the problem’s own data, and building it costs time that the query count ignores." },
      { q: "Why must the oracle be reversible?", a: "Quantum evolution is reversible, so a quantum oracle must be too. Writing f(x) into a separate answer register, instead of overwriting x, keeps the map reversible." },
    ],
    related: ["phase-kickback-explained", "what-a-query-advantage-does-not-mean"],
  },
  {
    slug: "phase-kickback-explained",
    title: "Phase kickback: how an oracle writes its answer into signs",
    summary: "Put the answer qubit in the minus state and the oracle stops changing it. Instead it flips the sign of every input where f is 1. That one trick powers all three algorithms.",
    minutes: 8,
    sections: [
      {
        h: "The two-line calculation",
        p: [
          "Take the answer qubit in the state |−⟩ = (|0⟩ − |1⟩)/√2. Adding a bit c into it with ⊕ gives |c⊕0⟩ − |c⊕1⟩ over √2. If c is 0 nothing changes. If c is 1 the two terms swap and the state becomes (|1⟩ − |0⟩)/√2, which is −|−⟩. So the oracle’s effect on the answer qubit is just a factor of (−1)^c.",
          "Now apply this to the oracle with c = f(x). The input is |x⟩, the answer qubit is |−⟩, and the oracle returns (−1)^f(x) |x⟩|−⟩. The answer qubit is unchanged and the sign has moved, or kicked back, onto the input register. For a superposition of inputs the sign attaches to each term separately.",
        ],
        formula: ["U_f |x⟩|−⟩  =  (−1)^f(x) |x⟩|−⟩", "U_f ( Σ_x a_x |x⟩ ) |−⟩  =  ( Σ_x (−1)^f(x) a_x |x⟩ ) |−⟩"],
      },
      {
        h: "Why this is useful",
        p: [
          "A sign on a basis state cannot be seen by measuring that state: the chances are the same. But a sign changes how the terms interfere when another Hadamard layer mixes them. The algorithms encode the property of f they want in a pattern of signs across all inputs, then use a Hadamard layer to turn the sign pattern into a measurable pattern of chances.",
          "The lab’s Deutsch–Jozsa tab shows this directly. At the Hadamard step every input has the same positive amplitude. At the oracle step the amplitudes of inputs where f is 1 turn negative, and nothing else changes. The last step reveals the pattern.",
        ],
      },
      {
        h: "Getting the minus state",
        p: [
          "The answer qubit starts in |0⟩. An X gate makes it |1⟩, and a Hadamard makes it |−⟩. That is why the lab’s first two steps are Start and Flip answer qubit, and why the Hadamard step touches every qubit including the last.",
        ],
      },
      {
        h: "A picture in three lines",
        list: [
          "Before the oracle: all amplitudes equal, 1/√N each, all positive.",
          "After the oracle: amplitude of x is (−1)^f(x)/√N.",
          "After the final Hadamards: amplitude of z is (1/N) Σ_x (−1)^(f(x) + x·z).",
        ],
        callout: "Phase kickback is also what lets Grover’s algorithm mark a solution and what lets phase estimation read an eigenvalue. It is the most reused trick in the subject.",
      },
    ],
    tryIt: [
      { label: "Step through Deutsch–Jozsa", href: "/oracle-algorithms-lab" },
      { label: "Dictionary: phase kickback", href: "/dictionary/phase-kickback" },
      { label: "Dictionary: Hadamard gate", href: "/dictionary/hadamard-gate" },
    ],
    faq: [
      { q: "Does the answer qubit really not change?", a: "Right: it stays in |−⟩ throughout. That is what lets the sign be attributed entirely to the input register." },
      { q: "Is the sign a global phase?", a: "A single overall sign would be. Here each basis state gets its own sign, so the signs are relative phases, which interference can reveal." },
    ],
    related: ["deutsch-jozsa-step-by-step", "what-is-a-quantum-oracle"],
  },
  {
    slug: "deutsch-jozsa-step-by-step",
    title: "Deutsch–Jozsa step by step: one query to tell constant from balanced",
    summary: "Follow the amplitudes through the five steps, see why the chance of 00…0 is exactly 1 or 0 under the promise, and what happens when the promise is broken.",
    minutes: 10,
    sections: [
      {
        h: "The problem",
        p: [
          "A function f takes n bits to one bit. It is promised to be constant, giving the same output for every input, or balanced, giving 0 for exactly half the inputs and 1 for the other half. A classical algorithm must query inputs one at a time. To be certain, it needs 2^(n−1) + 1 queries in the worst case, because the first 2^(n−1) answers could all agree even for a balanced function. The quantum circuit asks once.",
        ],
      },
      {
        h: "The circuit, five steps",
        list: [
          "Start with n input qubits in |0⟩ and one answer qubit in |0⟩.",
          "Flip the answer qubit with X so that it is |1⟩.",
          "Apply Hadamard to every qubit. The inputs are an equal superposition of all x, and the answer qubit is |−⟩.",
          "Call the oracle once. By phase kickback, each x picks up the sign (−1)^f(x).",
          "Apply Hadamard to the n input qubits and measure them.",
        ],
        callout: "Use Back and Next in the lab’s Deutsch–Jozsa tab to walk through these steps. The table shows the input amplitudes at each stage.",
      },
      {
        h: "Why the answer is clean",
        p: [
          "After the last Hadamards the amplitude of the all-zeros string is the average of the signs: (1/N) Σ_x (−1)^f(x), where N = 2^n. If f is constant, every sign is the same and the average is +1 or −1, so the chance of reading 00…0 is 100 percent. If f is balanced, half the signs are +1 and half are −1, the average is 0, and the chance of 00…0 is exactly 0. Any other reading means balanced.",
          "That is the whole algorithm. The decision rule is: read the input register; if it is all zeros the function is constant, otherwise balanced.",
        ],
        formula: ["amplitude of 00…0  =  (1/N) Σ_x (−1)^f(x)", "chance of 00…0  =  | (N₀ − N₁) / N |²,  where N₀, N₁ count inputs with f = 0, 1"],
      },
      {
        h: "Worked example with three bits",
        table: "dj",
        p: ["The table is computed by the same simulator as the lab. The first two rows are constant and give 100 percent. The other rows are balanced and give 0 percent. A balanced function can be very different from another one, and the circuit does not care."],
      },
      {
        h: "When the promise is broken",
        p: [
          "Click cells in the lab’s truth table so that f has, say, three ones among eight inputs. The chance of 000 is now neither 0 nor 1. It equals ((N₀ − N₁)/N)², here (2/8)² = 6.25 percent. The circuit still runs, but its answer no longer settles anything, because the algorithm was only designed to decide between the two promised cases.",
          "This is a general feature of promise problems. A quantum algorithm can be far better than a classical one on the promised inputs and give no useful guarantee outside them.",
        ],
      },
      {
        h: "History note",
        p: [
          "Cleve, Ekert, Macchiavello and Mosca set out the history in their 1998 paper. They attribute the one-bit problem to Deutsch's 1985 paper, whose original algorithm gave an inconclusive answer half of the time, and the n-bit problem to Deutsch and Jozsa in 1992, whose original algorithm called the oracle twice. Their own version, the one this lab uses, always answers correctly with a single call. They also give the classical worst case as 2^(n−1) + 1 evaluations, the figure used above.",
        ],
      },
    ],
    tryIt: [
      { label: "Open the Deutsch–Jozsa tab", href: "/oracle-algorithms-lab" },
      { label: "Algorithm page: Deutsch–Jozsa", href: "/algorithms/deutsch-jozsa" },
      { label: "Circuit Builder example", href: "/circuit-builder/examples#deutsch-jozsa" },
    ],
    faq: [
      { q: "Why 2^(n−1) + 1 classical queries?", a: "A balanced function has 2^(n−1) zeros and 2^(n−1) ones. You could see 2^(n−1) equal answers and still be unsure. The next query settles it." },
      { q: "Does the circuit work for any balanced function?", a: "Yes. The amplitude of 00…0 depends only on how many inputs map to 0 and how many to 1, and balanced means those counts are equal." },
    ],
    related: ["phase-kickback-explained", "what-a-query-advantage-does-not-mean"],
  },
  {
    slug: "bernstein-vazirani-step-by-step",
    title: "Bernstein–Vazirani step by step: reading a hidden string in one query",
    summary: "The same circuit as Deutsch–Jozsa, applied to a different promise, returns a whole n-bit secret with certainty. See why the Hadamard layer is a decoder.",
    minutes: 9,
    sections: [
      {
        h: "The problem",
        p: [
          "A hidden string s of n bits defines f(x) = s·x ⊕ b, where s·x is the parity of the bits of x at the positions where s has a 1, and b is a constant bit. You may query f. Find s. A classical algorithm can read s one bit at a time by querying the n inputs with a single 1. If b is known to be 0, that costs n queries. If b is unknown, one more query, at x = 0, reveals it. The quantum circuit needs one query for any b.",
        ],
      },
      {
        h: "Why the circuit works",
        p: [
          "The circuit is identical to the Deutsch–Jozsa circuit. After the oracle, the input register holds the signs (−1)^(s·x ⊕ b), which equal (−1)^b times (−1)^(s·x). The factor (−1)^b is one sign for the whole register, so it is a global phase and cannot be detected. What remains is the state in which the amplitude of x has sign (−1)^(s·x).",
          "That state is exactly what a Hadamard layer produces when applied to the basis state |s⟩. Hadamards are their own inverse, so applying them again returns |s⟩. Measuring the input register reads s with 100 percent probability.",
        ],
        formula: ["H^⊗n |s⟩  =  (1/√N) Σ_x (−1)^(s·x) |x⟩", "so  H^⊗n [ (1/√N) Σ_x (−1)^(s·x) |x⟩ ]  =  |s⟩"],
      },
      {
        h: "Why the offset b does not matter",
        p: [
          "Flip the offset button in the lab’s Bernstein–Vazirani tab. The chance of reading s stays at 100 percent. The quantum state changes only by an overall sign, which no measurement can see, so b is invisible to the algorithm. Classically, b matters because it shifts every answer.",
        ],
        table: "bv",
      },
      {
        h: "The classical side, in the lab",
        p: [
          "The table on the right of the tab shows the classical method. It queries f at 00…0 to learn b, then at each one-hot string. The answer at a one-hot string e_i is s_i ⊕ b, so s_i is that answer XOR the answer at zero. The lab counts n + 1 queries when b is unknown.",
        ],
      },
      {
        h: "What to take from it",
        list: [
          "The Hadamard layer acts as a decoder from signs back to a bit string.",
          "One query returns n bits, but you must know in advance that f has the linear form.",
          "The problem is named after Bernstein and Vazirani's 1997 paper, whose abstract reports an oracle problem that a quantum machine solves in polynomial time but that is not in BPP, as formal evidence against the complexity-theoretic Church–Turing thesis.",
        ],
        callout: "The speed-up is n queries to 1. That is a polynomial gap, not an exponential one, and a randomised classical algorithm cannot close it either, because each query returns one bit while the answer has n.",
      },
    ],
    tryIt: [
      { label: "Open the Bernstein–Vazirani tab", href: "/oracle-algorithms-lab" },
      { label: "Algorithm page: Bernstein–Vazirani", href: "/algorithms/bernstein-vazirani" },
      { label: "Circuit Builder example", href: "/circuit-builder/examples#bernstein-vazirani" },
    ],
    faq: [
      { q: "Is Bernstein–Vazirani really faster than classical?", a: "In query count, yes: 1 against n. Each classical query returns a single bit and the secret has n bits, so no classical method, randomised or not, can do it in fewer than about n queries." },
      { q: "What if f is not linear?", a: "Then the promise is broken and the output is not a reliable secret. The lab does not model that case." },
    ],
    related: ["deutsch-jozsa-step-by-step", "simons-algorithm-step-by-step"],
  },
  {
    slug: "simons-algorithm-step-by-step",
    title: "Simon’s algorithm step by step: finding a hidden period",
    summary: "Each run of the circuit yields a random string orthogonal to the secret. Collect about n of them, solve a small linear system, and the secret appears. Classically this takes exponentially many queries.",
    minutes: 11,
    sections: [
      {
        h: "The problem",
        p: [
          "A function f takes n bits to n bits. It is promised that there is a hidden non-zero string s such that f(x) = f(y) exactly when y = x or y = x ⊕ s. So f is two-to-one, and the two inputs that share an output differ by s. Find s.",
          "Classically the only way in is to find a collision: two inputs with the same output. Their XOR is s. With N = 2^n possible inputs, a random search needs on the order of 2^(n/2) queries before a collision appears, the same effect as the birthday problem.",
        ],
        table: "simon",
      },
      {
        h: "The circuit",
        list: [
          "Two registers of n qubits, both starting at 0.",
          "Hadamard on the first register: an equal superposition of all x.",
          "Call the oracle, which writes f(x) into the second register: Σ_x |x⟩|f(x)⟩.",
          "Hadamard on the first register again, then measure it. (The second register can be measured or ignored. The lab ignores it, and the result for the first register is the same.)",
        ],
      },
      {
        h: "Why every reading is orthogonal to s",
        p: [
          "Imagine measuring the second register first and seeing some value v. The first register collapses to the two inputs that give v, which are x and x ⊕ s: the state (|x⟩ + |x ⊕ s⟩)/√2. The Hadamard layer turns this into a sum over y of ((−1)^(x·y) + (−1)^((x⊕s)·y)) |y⟩, up to normalisation. The two terms cancel when s·y is 1, and add when s·y is 0.",
          "So only strings y with s·y = 0 (mod 2) can appear, and each of the N/2 such strings appears with chance 2/N. The right-hand table above shows this for n = 3 and s = 101: four readings are possible, each with 25 percent, and the other four never occur.",
        ],
        formula: ["only y with  y·s ≡ 0 (mod 2)  can be read,  each with chance 2/N"],
      },
      {
        h: "Solving for s",
        p: [
          "Each reading y gives one linear equation over the two-element field: y·s = 0. A reading of all zeros carries no information. You need n − 1 independent equations to pin s down to one non-zero value. Gaussian elimination over bits does it, and the lab shows the shortcut that is feasible at small n: check every non-zero candidate against the equations and list the survivors.",
          "How many runs are needed? The readings are uniform on an (n − 1)-dimensional space, so the expected number of runs until they span it is the sum over i from 0 to n − 2 of 1/(1 − 2^(i − (n − 1))). That sum is about n − 1 plus a small constant, and the Query counts tab prints it. This page’s own arithmetic: for n = 4 it is about 4.48 runs.",
        ],
      },
      {
        h: "Why this matters historically",
        p: [
          "Simon's paper, published in SIAM Journal on Computing in 1997, gives a problem that quantum computers solve exponentially faster than classical probabilistic ones when the function is supplied as an oracle. Its abstract notes that Shor drew on this work for his polynomial-time algorithms for discrete logarithms and factoring. Its structure, a period hidden in a function and found by Fourier-style interference, is the structure Shor's algorithm uses for a different function.",
        ],
        callout: "Try it: set n = 4, press Run once five times, and watch the candidate list shrink. Then press New hidden function and see that the pattern of readings stays orthogonal to the same s.",
      },
    ],
    tryIt: [
      { label: "Open the Simon tab", href: "/oracle-algorithms-lab" },
      { label: "Algorithm page: Simon’s algorithm", href: "/algorithms/simons-algorithm" },
      { label: "Lesson: Simon’s algorithm explained", href: "/learn/simons-algorithm-explained" },
    ],
    faq: [
      { q: "Why is the classical cost about 2^(n/2)?", a: "You need to find two inputs that collide. With k queries you have about k²/2 pairs, and each pair collides with chance about 1/2^n, so you need k near 2^(n/2)." },
      { q: "Does Simon’s algorithm break encryption?", a: "No. It solves an artificial problem with an oracle. It matters because the same idea, period finding, powers Shor’s algorithm for factoring." },
    ],
    related: ["bernstein-vazirani-step-by-step", "classical-vs-quantum-query-counts"],
  },
  {
    slug: "classical-vs-quantum-query-counts",
    title: "Classical against quantum query counts: reading the scaling table",
    summary: "How many oracle calls each problem needs as n grows, with the exact formulas used by the lab and the one place where an estimate replaces an exact count.",
    minutes: 8,
    sections: [
      {
        h: "The three counts",
        table: "scaling",
        p: [
          "Deutsch–Jozsa classical cost is 2^(n−1) + 1 for a guaranteed answer. Bernstein–Vazirani classical cost is n queries when the offset is known and n + 1 when it is not. Simon classical cost grows like 2^(n/2). The quantum costs are 1, 1 and about n − 1 plus a small constant respectively.",
        ],
      },
      {
        h: "Exact versus estimated",
        list: [
          "Deutsch–Jozsa classical: exact worst case. A balanced function can hide behind 2^(n−1) equal answers.",
          "Bernstein–Vazirani classical: exact lower bound of n, since each answer is one bit and the secret has n bits.",
          "Simon classical: an order of growth, not an exact count. The lab shows a union-bound estimate: k queries make k(k−1)/2 pairs, each equal to s with chance 1/(2^n − 1), so the chance of a hit is at most that ratio. This page’s own arithmetic.",
          "Simon quantum: an exact expected value of runs under the uniform model, from the sum in the Simon guide.",
        ],
      },
      {
        h: "Reading growth, not size",
        p: [
          "At n = 32 the Deutsch–Jozsa classical count is over two billion queries and the quantum count is one. That makes a dramatic table, but remember that the model charges nothing for the oracle. A 32-bit oracle that must also be run in superposition is a circuit with its own cost.",
          "The gap that matters most for the history of the subject is Simon’s. It is exponential, it holds against any classical algorithm that errs with small probability, and its mechanism generalised. The Deutsch–Jozsa gap is exponential only against deterministic classical algorithms, as the next guide explains.",
        ],
      },
      {
        h: "Using the slider",
        p: [
          "In the lab’s Query counts tab, drag n from 2 to 40. The Deutsch–Jozsa row doubles with each step. The Bernstein–Vazirani row climbs by one. The Simon row grows by a factor of about 1.41 per step, the square root of two. Those three growth rates, exponential, linear and square-root-of-exponential, are the real content of the table.",
        ],
      },
    ],
    tryIt: [
      { label: "Open the Query counts tab", href: "/oracle-algorithms-lab" },
      { label: "Quantum vs classical race", href: "/race" },
    ],
    faq: [
      { q: "Why is Simon’s classical cost not exact?", a: "It depends on the search strategy and on the function. The 2^(n/2) figure is the standard order of growth for random search, not an exact formula." },
      { q: "Are these counts the speed-up of a real computer?", a: "No. They count oracle calls only. Real speed-ups depend on the cost of building and running the oracle and on the hardware." },
    ],
    related: ["what-a-query-advantage-does-not-mean", "simons-algorithm-step-by-step"],
  },
  {
    slug: "what-a-query-advantage-does-not-mean",
    title: "What a query advantage does and does not mean",
    summary: "Deutsch–Jozsa looks exponential but a randomised classical algorithm solves it in a few queries. Here is the honest reading of all three results.",
    minutes: 9,
    sections: [
      {
        h: "The randomised classical answer to Deutsch–Jozsa",
        p: [
          "The exponential cost of Deutsch–Jozsa applies to a classical algorithm that must be certain. Allow a small chance of error and the picture changes. Query k distinct random inputs. If the answers differ, f is balanced for certain. If they all agree, guess constant. The only way to be wrong is for a balanced function to return the same bit k times in a row.",
          "That chance is at most 2^(1−k), and it falls quickly. The table gives exact values from the product formula. After ten queries the chance of error is below 0.2 percent for every n, and after twenty it is below two in a million.",
        ],
        table: "fooled",
      },
      {
        h: "So what does Deutsch–Jozsa show?",
        p: [
          "It shows a gap between a quantum algorithm and a deterministic classical one with zero error. That is a real mathematical difference, and it was the first of its kind. It does not show a practical speed-up, because a randomised classical algorithm with a tiny error rate nearly matches it. This is why the later problems in the lab matter more.",
        ],
      },
      {
        h: "Bernstein–Vazirani and Simon are stronger",
        list: [
          "Bernstein–Vazirani: any classical algorithm, randomised or not, needs about n queries, because each query reveals one bit and the secret has n bits. The gap is n against 1.",
          "Simon: any classical algorithm that errs with small probability needs exponentially many queries, about 2^(n/2). The quantum algorithm needs about n. This is an exponential separation that survives randomisation.",
        ],
      },
      {
        h: "What no query result says",
        list: [
          "It does not say the oracle is cheap. You must build the oracle as a circuit, and its size counts in real time.",
          "It does not say the same advantage exists for a problem with no oracle. Real problems come with their own structure and their own best classical algorithms.",
          "It does not say today’s hardware can run the circuit at useful sizes. These circuits are small and are easy to run on a simulator. Hardware needs error control to scale them.",
          "It does not say the promise holds in practice. Outside the promise the answer is not guaranteed.",
        ],
        callout: "A query advantage is a clean proof that quantum computation can differ from classical in a model. It is not a forecast about any product.",
      },
      {
        h: "Why teach them anyway",
        p: [
          "These three algorithms are the cleanest places to see the ingredients of larger ones: superposition over inputs, phase kickback, and interference through a Hadamard layer. Simon’s idea of finding a hidden period by sampling and solving linear equations leads straight to Shor’s algorithm. Learning the small cases makes the large ones readable.",
        ],
      },
    ],
    tryIt: [
      { label: "Try the classical slider in the Deutsch–Jozsa tab", href: "/oracle-algorithms-lab" },
      { label: "Algorithm page: Shor’s algorithm", href: "/algorithms/shors-algorithm" },
      { label: "Dictionary: quantum Fourier transform", href: "/dictionary/quantum-fourier-transform" },
    ],
    faq: [
      { q: "Is Deutsch–Jozsa useless, then?", a: "It is not a practical algorithm, but it is a clear teaching case and the historical first example of a quantum advantage in a model." },
      { q: "Which of the three is the strongest result?", a: "Simon’s, because the separation is exponential even against randomised classical algorithms." },
    ],
    related: ["classical-vs-quantum-query-counts", "deutsch-jozsa-step-by-step"],
  },
  {
    slug: "run-oracle-algorithms-in-code",
    title: "Running Deutsch–Jozsa and Bernstein–Vazirani in code",
    summary: "Two short Qiskit programs for the circuits in this lab, run with their real output, and a checklist for verifying them against the lab’s numbers.",
    minutes: 7,
    sections: [
      {
        h: "What the lab guarantees, and what these programs add",
        p: [
          "The simulator in the lab is exact, and the check guide that follows tests it on 234 Deutsch–Jozsa functions for n from 2 to 6, every Bernstein–Vazirani secret and offset for n from 1 to 6, and every Simon secret for n from 2 to 5. The two programs below rebuild the circuits in Qiskit for readers who want to use a framework. I ran both on 15 December 2026 with Qiskit 2.6.3, and the output is printed under each. Qiskit changes its interfaces often, so check them against your installed version.",
        ],
        callout: "The numbers in the tables are computed by the lab’s own simulator. The programs here are a second implementation, and they agree with it.",
      },
      {
        h: "Bernstein–Vazirani in Qiskit",
        code: [{ title: "bv.py: one query returns the secret", code: BV_PY, note: "Output, Qiskit 2.6.3, 1,000 shots on the exact sampler:\n" + BV_OUT }],
        p: ["Qiskit orders bits with qubit 0 on the right of a printed string, which is why the secret is reversed. In the lab, bit 1 is on the left. Mismatched ordering is the most common reason a hand-written circuit appears to return the wrong secret."],
      },
      {
        h: "Deutsch–Jozsa with balanced and constant oracles",
        code: [{ title: "dj.py: one balanced and two constant oracles", code: DJ_PY, note: "Output, Qiskit 2.6.3, 1,000 shots each:\n" + DJ_OUT }],
        p: ["The balanced oracle copies the bit on qubit 0 into the answer, and every shot reads 00001: not all zeros, so balanced, and the 1 sits on qubit 0, which Qiskit prints on the right. For the constant oracles the program applies nothing for f = 0 and X on the answer qubit for f = 1, and every shot reads all zeros. The X changes only an overall sign of the input register, which no measurement can see."],
      },
      {
        h: "A checklist for comparing with the lab",
        list: [
          "Bit order: decide which end is qubit 0 before you compare strings.",
          "Count shots: with a perfect simulator a Bernstein–Vazirani run returns the secret every time. A single wrong reading means a circuit or ordering mistake.",
          "Deutsch–Jozsa: every constant oracle gives all zeros and every balanced oracle gives a non-zero reading.",
          "Simon: every reading y must satisfy y·s = 0 modulo 2.",
          "Noise: a real device will return wrong readings. The Noise Lab shows how errors accumulate.",
        ],
      },
      {
        h: "Where to go next",
        p: [
          "The Circuit Builder has ready-made examples for both algorithms, and the Circuit Converter can translate a circuit between frameworks. For a longer walk-through in code, see the lesson on Qiskit, Deutsch–Jozsa and Bernstein–Vazirani.",
        ],
      },
    ],
    tryIt: [
      { label: "Lesson: Qiskit Deutsch–Jozsa and Bernstein–Vazirani", href: "/learn/qiskit-deutsch-jozsa-bernstein-vazirani" },
      { label: "Circuit Builder: Deutsch–Jozsa example", href: "/circuit-builder/examples#deutsch-jozsa" },
      { label: "Circuit Converter", href: "/quantum-circuit-converter" },
      { label: "Noise and Decoherence Lab", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Why is my circuit returning the reversed secret?", a: "Almost always bit ordering. Qiskit prints qubit 0 on the right, while the lab prints the first bit on the left." },
      { q: "Can I run these on real hardware?", a: "Small versions can be run, but readings will contain errors. The ideal results in this lab show what a noise-free machine returns." },
    ],
    related: ["bernstein-vazirani-step-by-step", "deutsch-jozsa-step-by-step"],
  },
  {
    slug: "check-the-oracle-algorithms-lab",
    title: "Check the oracle algorithms lab yourself",
    summary: "Two scripts with their full output: one runs the lab's own engine on every table and on 654 test cases, the other rebuilds the circuits in Qiskit and checks the probability formulas exactly.",
    minutes: 10,
    sections: [
      {
        h: "What is being checked",
        p: [
          "This lab makes strong claims: a chance of exactly 100 or 0 percent for Deutsch–Jozsa, a secret read with certainty for Bernstein–Vazirani, and readings that are always orthogonal to the secret for Simon. Claims of certainty are easy to state and easy to get subtly wrong in code, for example by mixing up which end of a bit string is qubit 0. So this guide gives two scripts and their output, both run on 15 December 2026.",
          "The first script runs the lab's own simulator, the file lib/quantum/oracle.ts, which draws the tabs and the tables. It prints every table on the page and then tests the engine on many more cases than the tables show. The second script does not use the lab's code at all. It builds each circuit in Qiskit, computes the exact state, and compares the probabilities with the first script's numbers. It also checks two formulas a different way: the chance that a randomised classical method is fooled, against exact fractions, and the expected number of Simon runs, against a simulation.",
        ],
      },
      {
        h: "Check one: the lab's engine",
        p: [
          "The script turns the TypeScript engine into plain JavaScript with the TypeScript compiler and imports it. It then prints the five tables in the order they appear in the guides. After that come the tests. For Deutsch–Jozsa it builds 234 functions for n from 2 to 6: both constant functions, the first-bit function, every non-zero parity mask and twenty random balanced functions at each size. Each must give a chance of 00…0 of exactly 1 if constant and exactly 0 if balanced, and must agree with the closed form ((N₀ − N₁)/N)². For Bernstein–Vazirani it runs every secret with both offsets for n from 1 to 6, 252 cases, and each must read the secret with probability 1. For Simon it runs every non-zero secret for n from 2 to 5 with three hidden functions each, 168 cases, and each must give exactly 2/N on strings orthogonal to the secret and zero elsewhere.",
          "Run it from the repository root with node check_lab.mjs. It writes the numbers it printed to lab.json for the second script.",
        ],
        code: [{ title: "check_lab.mjs: the lab's tables and 654 test cases", code: CHECK_LAB, note: "Output, Node 22:\n" + CHECK_LAB_OUT }],
      },
      {
        h: "Check two: the same circuits in Qiskit",
        p: [
          "The second script places the lab's qubit j on Qiskit's qubit t − 1 − j. With that mapping, the number of a basis state is the same in both programs, so a hidden function written as a table in the lab becomes a permutation matrix in Qiskit with no reordering. Each oracle is built that way, as a unitary gate that sends |x⟩|y⟩ to |x⟩|y ⊕ f(x)⟩, and the Hadamard and X gates are placed exactly as in the lab. Qiskit's Statevector class then gives exact probabilities.",
          "The script also runs the two short programs from the code guide with Qiskit's sampler and 1,000 shots each, checks the fooled table against exact fractions built from binomial coefficients, and simulates Simon's algorithm 200,000 times at three sizes to compare the mean number of runs with the lab's formula.",
        ],
        code: [{ title: "check_qiskit.py: rebuilds the circuits and checks the formulas", code: CHECK_QISKIT, note: "Output, Qiskit 2.6.3, about 3.7 s:\n" + CHECK_QISKIT_OUT }],
      },
      {
        h: "What the output shows",
        list: [
          "Deutsch–Jozsa: Qiskit gives 100 percent for both constant functions and 0 percent for the three balanced ones, the same as the lab to within 1.6 × 10⁻¹⁵, and 6.25 percent for the broken promise with three ones among eight inputs.",
          "Bernstein–Vazirani: over all 32 secret and offset pairs at n = 4, the smallest chance of reading the secret is 1 to twelve decimal places.",
          "Simon: with the lab's own hidden function for s = 101, Qiskit gives 25 percent on 000, 010, 101 and 111 and zero on the other four, the same as the lab to within 3.3 × 10⁻¹⁶.",
          "The engine's tests: 0 wrong out of 234 Deutsch–Jozsa functions, 252 Bernstein–Vazirani cases and 168 Simon cases.",
          "Fooled table: every entry matches the exact value 2·C(N/2, k)/C(N, k). For example, at n = 4 and k = 3 the chance is exactly 1/5, the 20.000 percent in the table. The worst case over n from 3 to 20 is 1.95 × 10⁻³ at ten queries and 1.91 × 10⁻⁶ at twenty, so the claims of below 0.2 percent and below two in a million hold.",
          "Simon runs: the simulated means, 3.334, 4.474 and 6.577 for n = 3, 4 and 6, match the formula's 3.333, 4.476 and 6.575 to within the noise of 200,000 trials.",
          "The code guide's programs: the Bernstein–Vazirani program reads 10110 in all 1,000 shots, and the balanced Deutsch–Jozsa program reads 00001 in all 1,000.",
        ],
      },
      {
        h: "What the checks do not cover",
        p: [
          "Agreement between the lab and Qiskit shows that both compute the same ideal circuits correctly. Neither includes noise. On a real device a Bernstein–Vazirani run would sometimes return a wrong string, and a Deutsch–Jozsa run on a constant function would sometimes return a non-zero reading. The checks also say nothing about the cost of the oracle itself. Both programs build the oracle as a whole matrix, which is fine for a few qubits and impossible for many. A real oracle must be built from gates, and that construction is where the actual work of an algorithm lies.",
          "The classical columns rest on arguments, not on simulation. The Deutsch–Jozsa worst case and the Bernstein–Vazirani count follow from counting answers, and the Simon column is an order of growth, as the scaling guide says. The checks confirm the arithmetic of those columns, not the lower-bound proofs, which are in the papers.",
        ],
      },
      {
        h: "Common mistakes when checking",
        list: [
          "Comparing bit strings without fixing the order. The lab prints qubit 0 on the left and Qiskit prints it on the right.",
          "Reading the answer qubit as part of the result. Only the input register is measured in Deutsch–Jozsa and Bernstein–Vazirani.",
          "Counting an all-zeros Simon reading as progress. It satisfies y·s = 0 for every s and carries no information.",
          "Treating a 1,000-shot count as exact. It is a sample. The exact check is the state vector, which the second script also computes.",
        ],
      },
    ],
    tryIt: [
      { label: "Guide: Running the algorithms in code", href: "/oracle-algorithms-lab#run-oracle-algorithms-in-code" },
      { label: "Guide: Classical against quantum query counts", href: "/oracle-algorithms-lab#classical-vs-quantum-query-counts" },
      { label: "Open the Deutsch–Jozsa tab", href: "/oracle-algorithms-lab" },
    ],
    faq: [
      { q: "Do I need a quantum computer to run the checks?", a: "No. Both scripts run on a laptop: one needs Node with the typescript package, the other needs Qiskit and NumPy." },
      { q: "How close are the lab and Qiskit?", a: "Within 1.6 × 10⁻¹⁵ for Deutsch–Jozsa and 3.3 × 10⁻¹⁶ for Simon, which is rounding error." },
      { q: "Why build the oracle as a matrix?", a: "Because it copies the lab's hidden function exactly, with no chance of a gate-level mistake. It only works for small n." },
      { q: "Was any number on the page wrong?", a: "No table value changed. The code guide's programs were previously labelled not run, and they now carry their real output." },
      { q: "Can I test my own function?", a: "Yes. Add it to the function list in either script, using the lab's convention that index x is the input with qubit 0 as its leftmost bit." },
    ],
    related: ["run-oracle-algorithms-in-code", "classical-vs-quantum-query-counts", "what-the-papers-say-about-oracle-algorithms"],
  },
  {
    slug: "what-the-papers-say-about-oracle-algorithms",
    title: "What the papers say about the oracle algorithms",
    summary: "Five papers from 1985 to 1997, each with what its own text or abstract says, and how they connect the small problems in this lab to Shor's factoring algorithm.",
    minutes: 9,
    sections: [
      {
        h: "How this guide was written",
        p: [
          "Every statement here comes from a paper I opened while revising this page in December 2026. For Cleve, Ekert, Macchiavello and Mosca I read the sections on Deutsch's problem and the Deutsch–Jozsa problem. For the other four I read the abstracts on the publishers' or arXiv's pages. The original 1992 paper of Deutsch and Jozsa could not be opened from here, so what this page says about it comes from the account in the 1998 paper, and it is marked that way.",
        ],
      },
      {
        h: "Deutsch, 1985: the universal quantum computer",
        p: [
          "Deutsch's paper in the Proceedings of the Royal Society argues that the Church–Turing hypothesis rests on a physical principle, that every finitely realisable physical system can be perfectly simulated by a universal model computing machine operating by finite means. It argues that classical physics and the universal Turing machine do not satisfy the principle in its strong form, and it defines a universal quantum computer that does. It describes quantum parallelism, a method by which some probabilistic tasks run faster on a quantum computer than on any classical restriction of it.",
          "The abstract does not state the one-bit problem itself. The 1998 paper of Cleve and coauthors attributes Deutsch's problem to this paper: decide whether f(0) and f(1) are equal, using one evaluation of f. They record that Deutsch's original algorithm gave the correct answer half of the time and the output inconclusive the other half.",
        ],
      },
      {
        h: "Deutsch and Jozsa, 1992, as recorded in 1998",
        p: [
          "According to Cleve and coauthors, Deutsch and Jozsa extended the problem to n bits in 1992, with the constant-or-balanced promise used in this lab, and gave an algorithm that used two f-controlled-NOT operations. Cleve and coauthors note that any classical algorithm needs 2^(n−1) + 1 evaluations in the worst case, and they present their own version as a slight improvement that uses one. That one-call circuit, with the answer qubit prepared in the minus state, is the one in the lab's Deutsch–Jozsa tab.",
        ],
      },
      {
        h: "Cleve, Ekert, Macchiavello and Mosca, 1998: interference as the common thread",
        p: [
          "The 1998 paper describes quantum computation as multi-particle interference, in which an algorithm makes the correct outcomes add up and the wrong ones cancel. It uses that view to review and improve existing algorithms and relates them to quantum phase estimation. That is the view this lab takes in the phase-kickback guide: the oracle writes the answer into signs, and a Hadamard layer turns the signs into a pattern of chances. In their conclusions they list Simon's problem among those whose algorithms can be taken apart in the same way, and they cite Shor's order-finding algorithm as the main example in their section on it.",
        ],
      },
      {
        h: "Bernstein and Vazirani, 1997: quantum complexity theory",
        p: [
          "Bernstein and Vazirani's paper in SIAM Journal on Computing studies quantum computation from the side of complexity theory. Its abstract states that it proves the existence of an efficient universal quantum Turing machine in Deutsch's model, develops ways to build looping, branching and composition, and shows that O(log T) bits of precision suffice for a computation of T steps. It also gives an oracle problem that a quantum Turing machine solves in polynomial time but that is not in BPP, the class of problems a classical randomised machine solves efficiently with bounded error. The authors present that as formal evidence that quantum Turing machines violate the complexity-theoretic Church–Turing thesis. The hidden-string problem in this lab carries their names.",
        ],
      },
      {
        h: "Simon, 1997: an exponential separation",
        p: [
          "Simon's paper, in the same volume of SIAM Journal on Computing, presents a problem that a quantum computer solves exponentially faster than a classical probabilistic one, when the function is supplied as an oracle drawn from one of two classes. The author argues that this suggests the quantum model may be substantially more powerful than the classical one, and the abstract notes that Shor later drew on the work for polynomial-time algorithms for discrete logarithms and factoring. The lab's Simon tab is this problem in its standard form: a two-to-one function with a hidden XOR period.",
        ],
      },
      {
        h: "Shor, 1997: where the line of work led",
        p: [
          "Shor's paper gives efficient randomised algorithms for factoring integers and finding discrete logarithms on a quantum computer, taking a number of steps polynomial in the input size. Its abstract sets this against the belief that a digital computer can simulate any physical computing device with at most a polynomial increase in time, and notes that the two problems are thought to be hard classically and underlie several cryptosystems. The connection to this lab is structural: Shor's algorithm also finds a hidden period by interference and sampling, for a function over the integers rather than over bit strings with XOR.",
        ],
      },
      {
        h: "How the lab sits beside these papers",
        list: [
          "The Deutsch–Jozsa tab is the one-call circuit of Cleve and coauthors, and its classical count is the 2^(n−1) + 1 they state.",
          "The Bernstein–Vazirani tab is the base problem that carries Bernstein and Vazirani's names. The lab does not model the larger oracle problem behind their separation from BPP.",
          "The Simon tab is Simon's problem, and the lab's count of about n runs and the order 2^(n/2) for classical search are the standard reading of his separation, not an exact restatement of his theorem.",
          "None of the papers is about hardware, and the lab adds no claim about any machine.",
        ],
        callout: "The papers prove statements about models of computation. The lab shows the circuits that realise them. Neither is a measurement of a real device.",
      },
    ],
    tryIt: [
      { label: "Guide: Simon's algorithm step by step", href: "/oracle-algorithms-lab#simons-algorithm-step-by-step" },
      { label: "Guide: What a query advantage does not mean", href: "/oracle-algorithms-lab#what-a-query-advantage-does-not-mean" },
      { label: "Algorithm page: Shor’s algorithm", href: "/algorithms/shors-algorithm" },
    ],
    faq: [
      { q: "Who invented the one-call Deutsch–Jozsa circuit?", a: "Cleve, Ekert, Macchiavello and Mosca present it in 1998 as a slight improvement on Deutsch and Jozsa's original, which used two oracle calls." },
      { q: "Did Deutsch's 1985 algorithm always work?", a: "No. Cleve and coauthors record that it was inconclusive with probability one half." },
      { q: "What did Bernstein and Vazirani separate?", a: "Their abstract gives an oracle problem in quantum polynomial time that is not in BPP, as evidence against the complexity-theoretic Church–Turing thesis." },
      { q: "How is Simon's algorithm connected to Shor's?", a: "Simon's abstract notes that Shor drew on it. Both find a hidden period by interference and repeated sampling." },
      { q: "Why is the 1992 paper not in the sources?", a: "It could not be opened from here, so this page reports it only through the 1998 account and does not cite it directly." },
    ],
    related: ["deutsch-jozsa-step-by-step", "simons-algorithm-step-by-step", "check-the-oracle-algorithms-lab"],
  },
];
