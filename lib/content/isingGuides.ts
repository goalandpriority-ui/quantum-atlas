import type { Reference } from "@/lib/content/gatesGuide";

export const ISING_REVIEWED = "15 December 2026";

export type IsSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "convert" | "partition" | "penalty" | "heuristic";
};

export type IsGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: IsSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "A. Lucas, “Ising formulations of many NP problems”, arXiv:1302.5843 (v3, 24 January 2014), Frontiers in Physics (2014)", url: "https://arxiv.org/abs/1302.5843", note: "Read in full (v3). Used for the convention H = −Σ J_ij s_i s_j − Σ h_i s_i with x = (s + 1)/2, the remark that Ising glasses often go by the name QUBO, the number partitioning energy H = A(Σ n_i s_i)² with a perfect split at H = 0 and the twofold degeneracy that fixing one spin removes, the statement that Ising spin glasses are NP-hard (citing Barahona), the penalty conditions of the form 0 < B·max(c) < A for knapsack and similar problems, the remark that embedding complete graphs onto the Chimera graph is inefficient, and the search speedup from O(N) to O(√N). The arXiv page gives the journal DOI 10.3389/fphy.2014.00005. It also states that every formulation needs at most a cubic number of spins in the size of the problem." },
  { label: "F. Glover, G. Kochenberger and Y. Du, “A tutorial on formulating and using QUBO models”, arXiv:1811.11538 (v6, 4 November 2019)", url: "https://arxiv.org/abs/1811.11538", note: "Read in full. Used for the form y = xᵀQx, the quadratic penalty P(Ax − b)ᵀ(Ax − b) for equality constraints, the penalty P·x_i·x_j for x_i + x_j ≤ 1, the advice to start with P at 75 to 150 percent of an estimate of the objective, the warnings that too large a penalty impedes the search and too small a one loses feasibility, and the number partitioning example with {25, 7, 13, 31, 42, 17, 21, 10} split into two halves of 83." },
  { label: "S. Mertens, “The easiest hard problem: number partitioning”, arXiv:cond-mat/0310317 (October 2003)", url: "https://arxiv.org/abs/cond-mat/0310317", note: "Read in full. Used for the statement that number partitioning is one of Garey and Johnson's six basic NP-hard problems, the random model with κN-bit numbers, the critical value κ_c = 1 − log₂(N)/(2N) − log₂(π/6)/(2N) that separates an easy phase with exponentially many perfect partitions from a hard phase with none, and the behaviour of the Karmarkar–Karp differencing method. The arXiv page lists no journal or book reference." },
  { label: "F. Barahona, “On the computational complexity of Ising spin glass models”, Journal of Physics A 15, 3241 (1982)", url: "https://doi.org/10.1088/0305-4470/15/10/028", note: "Abstract read on the publisher's page. Used for the results that ground states of a finite two-dimensional lattice without a field can be found in polynomial time, and that the problem is NP-hard for a two-dimensional lattice in a magnetic field and for three dimensions. The full paper was not opened." },
  { label: "S. Kirkpatrick, C. D. Gelatt Jr. and M. P. Vecchi, “Optimization by simulated annealing”, Science 220, 671 (13 May 1983)", url: "https://doi.org/10.1126/science.220.4598.671", note: "Read as a copy posted on a University of Glasgow course page; the publisher's page did not load. Used for the analogy with annealing in solids, the Metropolis simulation at temperature T, the remark that iterative improvement usually gets stuck in a local optimum while transitions out of it are always possible at nonzero temperature, and the applications to chip placement, wiring and travelling salesman problems with several thousand cities." },
  { label: "T. Kadowaki and H. Nishimori, “Quantum annealing in the transverse Ising model”, arXiv:cond-mat/9804280, Phys. Rev. E 58, 5355 (1998)", url: "https://arxiv.org/abs/cond-mat/9804280", note: "Abstract read. Used for the idea of replacing thermal fluctuations by quantum fluctuations from a transverse field that changes in time, and for the report that on small systems solved numerically, quantum annealing reached the ground state with much larger probability than the thermal method in almost all cases with the same schedule. The journal reference is taken from the DOI." },
  { label: "V. Choi, “Minor-embedding in adiabatic quantum computation: I. The parameter setting problem”, arXiv:0804.4884 (2008)", url: "https://arxiv.org/abs/0804.4884", note: "Abstract read. Used for the definition of a minor embedding of a problem graph in the hardware graph and for the separate parameter setting problem of choosing qubit biases and coupler strengths. It gives no qubit count for a complete graph, and this page gives none." },
  { label: "E. Farhi, J. Goldstone and S. Gutmann, “A quantum approximate optimization algorithm”, arXiv:1411.4028 (2014)", url: "https://arxiv.org/abs/1411.4028", note: "Abstract read. Used for QAOA as an algorithm for combinatorial optimisation with an integer depth p, with circuit depth growing linearly in p times at most the number of constraints." },
  { label: "C. Dürr and P. Høyer, “A quantum algorithm for finding the minimum”, arXiv:quant-ph/9607014", url: "https://arxiv.org/abs/quant-ph/9607014", note: "Abstract read. Used for finding the minimum of a table of N entries in time O(c√N) with probability at least 1 − 1/2^c." },
];
const DEMO = `import itertools
import numpy as np

# 1. QUBO to Ising, checked on every assignment
Q = np.array([[-2.0, 3.0, 0.0], [0.0, -3.0, 1.0], [0.0, 0.0, -1.0]])
n = len(Q)
h = np.diag(Q) / 2.0
J = np.triu(Q, 1) / 4.0
h = h + J.sum(axis=1) + J.sum(axis=0)
c = np.diag(Q).sum() / 2.0 + np.triu(Q, 1).sum() / 4.0
worst = 0.0
for bits in itertools.product([0, 1], repeat=n):
    x = np.array(bits, float)
    s = 2 * x - 1
    e_qubo = x @ np.triu(Q) @ x
    e_ising = c + h @ s + s @ J @ s
    worst = max(worst, abs(e_qubo - e_ising))
print("fields", h, "offset", c)
print("largest energy mismatch", worst)

# 2. number partitioning
a = np.array([4, 5, 6, 7, 8], float)
best = min(abs(a @ np.array(s)) for s in itertools.product([-1, 1], repeat=len(a)))
print("smallest difference", best, "lowest energy", best ** 2)

# 3. choose exactly 3 of 6 items, smallest working penalty
v = np.array([5, 3, 8, 6, 2, 7], float)
K = 3
def lowest(lam):
    bestE, bestX = 1e9, None
    for bits in itertools.product([0, 1], repeat=len(v)):
        x = np.array(bits, float)
        e = -v @ x + lam * (x.sum() - K) ** 2
        if e < bestE - 1e-9:
            bestE, bestX = e, bits
    return bestX
for lam in (0.5, 2.0, 4.95, 5.05, 10.0):
    x = lowest(lam)
    print("lambda", lam, "chosen", sum(x), "value", int(v @ np.array(x)))

# 4. random Ising model: exact minimum, local minima, annealing
rng = np.random.default_rng(1)
m = 10
Jr = np.triu(rng.normal(size=(m, m)), 1)
Jf = Jr + Jr.T
states = np.array(list(itertools.product([-1, 1], repeat=m)), float)
E = 0.5 * np.einsum("ki,ij,kj->k", states, Jf, states)
print("exact minimum", round(E.min(), 4), "reached by", int((E < E.min() + 1e-9).sum()))
flips = -2 * states * (states @ Jf)
print("single-flip local minima", int((flips >= -1e-12).all(axis=1).sum()))

def anneal(sweeps, t0=3.0, t1=0.05):
    s = rng.choice([-1.0, 1.0], m)
    e = 0.5 * s @ Jf @ s
    best = e
    for k in range(sweeps):
        T = t0 * (t1 / t0) ** (k / (sweeps - 1))
        for i in range(m):
            dE = -2 * s[i] * (Jf[i] @ s)
            if dE <= 0 or rng.random() < np.exp(-dE / T):
                s[i] = -s[i]
                e += dE
                best = min(best, e)
    return best
for sweeps in (10, 100):
    hits = sum(anneal(sweeps) <= E.min() + 1e-9 for _ in range(200))
    print("annealing", sweeps, "sweeps found the minimum in", hits, "of 200 runs")`;

const OUT = `fields [-0.25 -0.5  -0.25] offset -2.0
largest energy mismatch 0.0
smallest difference 0.0 lowest energy 0.0
lambda 0.5 chosen 5 value 29
lambda 2.0 chosen 4 value 26
lambda 4.95 chosen 4 value 26
lambda 5.05 chosen 3 value 21
lambda 10.0 chosen 3 value 21
exact minimum -14.7023 reached by 2
single-flip local minima 6
annealing 10 sweeps found the minimum in 168 of 200 runs
annealing 100 sweeps found the minimum in 200 of 200 runs`;

const CHECK_LAB = "// Run the lab's own TypeScript functions (transpiled) and print the values the guides quote.\nimport ts from \"typescript\";\nimport fs from \"fs\";\nconst src = fs.readFileSync(\"lib/quantum/ising.ts\", \"utf8\");\nconst js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;\nfs.writeFileSync(\"./ising.mjs\", js);\nconst L = await import(\"./ising.mjs\");\nconst f = (x) => (Math.abs(x) < 5e-13 ? 0 : x).toFixed(3);\nconst EX = { n: 3, Q: [[-2, 3, 0], [0, -3, 1], [0, 0, -1]] };\nconst m = L.quboToIsing(EX);\nconsole.log(\"QUBO -> Ising: h =\", m.h.map(f).join(\" \"), \" J12 =\", f(m.J[0][1]), \" J23 =\", f(m.J[1][2]), \" offset =\", f(m.c));\nfor (let k = 0; k < 8; k++) console.log(\" bits\", L.bitsOf(k, 3).join(\"\"), \"QUBO\", f(L.quboEnergy(EX, L.bitsOf(k, 3))), \"Ising\", f(L.isingEnergy(m, L.spinsOf(k, 3))));\nconst back = L.isingToQubo(m);\nconsole.log(\"round trip Q =\", JSON.stringify(back.Q.map((r) => r.map((x) => +f(x)))));\nconsole.log(\"Partitioning: numbers | total | smallest difference | lowest energy | assignments at minimum | coupling range\");\nfor (const a of [[4, 5, 6, 7, 8], [3, 1, 1, 2, 2, 1], [7, 9, 13, 21, 34, 55], [12, 15, 31, 40, 52, 66, 71]]) {\n  const md = L.minDifference(a), g = L.groundIsing(L.partitionIsing(a), 1), dr = L.dynamicRange(L.partitionIsing(a));\n  console.log(\" \", a.join(\",\"), \"|\", a.reduce((x, y) => x + y, 0), \"|\", md.diff, \"|\", g.e, \"|\", g.count, \"|\", dr.ratio.toFixed(1));\n}\nconst V = [5, 3, 8, 6, 2, 7];\nconst need = L.minPenalty(V, 3);\nconsole.log(\"Selection, values\", V.join(\",\"), \"K = 3: smallest working penalty =\", f(need));\nfor (const l of [0.5, 2, 4, need - 0.05, need + 0.05, 10, 30]) {\n  const s = L.selectGround(V, 3, l), dr = L.dynamicRange(L.quboToIsing(L.selectQubo(V, 3, l)));\n  console.log(\"  lambda\", f(l), \"chosen\", s.count, \"value\", s.chosen.reduce((t, b, i) => t + b * V[i], 0), \"coefficient range\", dr.ratio.toFixed(1));\n}\nconsole.log(\"Heuristic trial: n | local minima | greedy | SA 10 | SA 100 (20 instances x 20 starts)\");\nfor (const n of [6, 8, 10, 12, 14, 16]) {\n  const r = L.heuristicTrial(n, 20, 20, 100);\n  console.log(\" \", n, \"|\", r.localMin.toFixed(1), \"|\", (100 * r.greedyRate).toFixed(1), \"|\", (100 * r.sa10).toFixed(1), \"|\", (100 * r.sa100).toFixed(1));\n}\nfs.unlinkSync(\"./ising.mjs\");";
const CHECK_LAB_OUT = "QUBO -> Ising: h = -0.250 -0.500 -0.250  J12 = 0.750  J23 = 0.250  offset = -2.000\n bits 000 QUBO 0.000 Ising 0.000\n bits 100 QUBO -2.000 Ising -2.000\n bits 010 QUBO -3.000 Ising -3.000\n bits 110 QUBO -2.000 Ising -2.000\n bits 001 QUBO -1.000 Ising -1.000\n bits 101 QUBO -3.000 Ising -3.000\n bits 011 QUBO -3.000 Ising -3.000\n bits 111 QUBO -2.000 Ising -2.000\nround trip Q = [[-2,3,0],[0,-3,1],[0,0,-1]]\nPartitioning: numbers | total | smallest difference | lowest energy | assignments at minimum | coupling range\n  4,5,6,7,8 | 30 | 0 | 0 | 2 | 2.8\n  3,1,1,2,2,1 | 10 | 0 | 0 | 10 | 6.0\n  7,9,13,21,34,55 | 139 | 3 | 9 | 4 | 29.7\n  12,15,31,40,52,66,71 | 287 | 3 | 9 | 2 | 26.0\nSelection, values 5,3,8,6,2,7 K = 3: smallest working penalty = 5.000\n  lambda 0.500 chosen 5 value 29 coefficient range 16.0\n  lambda 2.000 chosen 4 value 26 coefficient range 4.0\n  lambda 4.000 chosen 4 value 26 coefficient range 4.0\n  lambda 4.950 chosen 4 value 26 coefficient range 4.0\n  lambda 5.050 chosen 3 value 21 coefficient range 4.0\n  lambda 10.000 chosen 3 value 21 coefficient range 5.0\n  lambda 30.000 chosen 3 value 21 coefficient range 15.0\nHeuristic trial: n | local minima | greedy | SA 10 | SA 100 (20 instances x 20 starts)\n  6 | 3.7 | 64.3 | 95.0 | 100.0\n  8 | 5.9 | 56.8 | 84.3 | 100.0\n  10 | 7.8 | 48.0 | 75.3 | 99.0\n  12 | 12.3 | 46.5 | 67.3 | 99.3\n  14 | 18.9 | 42.3 | 59.5 | 92.3\n  16 | 25.4 | 34.5 | 57.8 | 91.3";
const CHECK2 = "# Check 2: build each lab problem as a Qiskit SparsePauliOp and compare its diagonal with the\n# energies computed directly from the QUBO or the partition sum, then repeat the lab's\n# heuristic trial with an independent NumPy implementation.\nimport itertools\nimport numpy as np\nimport qiskit\nfrom qiskit.quantum_info import SparsePauliOp\n\nprint(\"qiskit\", qiskit.__version__, \"numpy\", np.__version__)\n\ndef qubo_to_pauli(Q, const=0.0):\n    # Qiskit's Z has eigenvalue +1 on |0> and -1 on |1>, so x = (1 - z) / 2.\n    n = len(Q)\n    terms = [(\"I\" * n, const)]\n    def z(*idx):\n        lab = [\"I\"] * n\n        for i in idx:\n            lab[n - 1 - i] = \"Z\"  # qubit 0 is the rightmost letter\n        return \"\".join(lab)\n    for i in range(n):\n        terms += [(\"I\" * n, Q[i][i] / 2), (z(i), -Q[i][i] / 2)]\n        for j in range(i + 1, n):\n            q = Q[i][j]\n            if q:\n                terms += [(\"I\" * n, q / 4), (z(i), -q / 4), (z(j), -q / 4), (z(i, j), q / 4)]\n    return SparsePauliOp.from_list(terms).simplify()\n\ndef diag(op):\n    return np.real(np.diag(op.to_matrix()))\n\ndef bits(k, n):\n    return np.array([(k >> i) & 1 for i in range(n)], float)  # Qiskit basis index k, qubit i = bit i\n\n# 1. the three-bit QUBO of the first guide\nQ = np.array([[-2.0, 3.0, 0.0], [0.0, -3.0, 1.0], [0.0, 0.0, -1.0]])\nop = qubo_to_pauli(Q)\nd = diag(op)\ndirect = np.array([bits(k, 3) @ Q @ bits(k, 3) for k in range(8)])\nprint(\"3-bit QUBO: Pauli terms\", len(op), \" largest mismatch\", np.abs(d - direct).max())\nprint(\"  Z coefficients\", {str(p): round(float(np.real(c)), 3) for p, c in zip(op.paulis, op.coeffs)})\n\n# 2. number partitioning, H = (sum a_i z_i)^2, as a Pauli operator\nfor a in ([4, 5, 6, 7, 8], [3, 1, 1, 2, 2, 1], [7, 9, 13, 21, 34, 55], [12, 15, 31, 40, 52, 66, 71]):\n    n = len(a)\n    S = SparsePauliOp.from_list([(\"I\" * n, 0.0)])\n    for i, ai in enumerate(a):\n        lab = [\"I\"] * n\n        lab[n - 1 - i] = \"Z\"\n        S = S + SparsePauliOp(\"\".join(lab), ai)\n    H = (S @ S).simplify()\n    d = diag(H)\n    best = min(abs(sum(s * x for s, x in zip(sg, a))) for sg in itertools.product([-1, 1], repeat=n))\n    print(f\"partition {a}: lowest diagonal {d.min():.0f}, reached by {int((d < d.min() + 1e-9).sum())}, smallest difference squared {best**2}\")\n\n# 3. choose exactly 3 of 6, energy -v.x + lam (sum x - 3)^2\nv = np.array([5, 3, 8, 6, 2, 7], float)\nfor lam in (0.5, 2.0, 4.95, 5.05, 10.0):\n    Qs = np.diag(-v + lam * (1 - 2 * 3)) + np.triu(2 * lam * np.ones((6, 6)), 1)\n    op = qubo_to_pauli(Qs, lam * 9)\n    d = diag(op)\n    k = int(np.argmin(d))\n    x = bits(k, 6)\n    direct = -v @ x + lam * (x.sum() - 3) ** 2\n    print(f\"lambda {lam}: Pauli ground energy {d.min():.2f}, chosen {int(x.sum())}, value {int(v @ x)}, direct energy {direct:.2f}\")\n\n# 4. the lab's heuristic trial, independent implementation and generator\nrng = np.random.default_rng(2026)\ndef trial(n, instances=20, starts=20):\n    states = np.array(list(itertools.product([-1.0, 1.0], repeat=n)))\n    lm = g = a1 = a2 = 0\n    for _ in range(instances):\n        J = np.triu(rng.normal(size=(n, n)), 1)\n        Jf = J + J.T\n        E = 0.5 * np.einsum(\"ki,ij,kj->k\", states, Jf, states)\n        emin = E.min()\n        lm += int(((-2 * states * (states @ Jf)) >= -1e-12).all(axis=1).sum())\n        for _ in range(starts):\n            s = rng.choice([-1.0, 1.0], n)\n            moved = True\n            while moved:\n                moved = False\n                for i in range(n):\n                    if -2 * s[i] * (Jf[i] @ s) < -1e-12:\n                        s[i] = -s[i]\n                        moved = True\n            g += 0.5 * s @ Jf @ s <= emin + 1e-9\n            for sweeps, which in ((10, 1), (100, 2)):\n                s = rng.choice([-1.0, 1.0], n)\n                e = best = 0.5 * s @ Jf @ s\n                for k in range(sweeps):\n                    T = 3.0 * (0.05 / 3.0) ** (k / (sweeps - 1))\n                    for i in range(n):\n                        dE = -2 * s[i] * (Jf[i] @ s)\n                        if dE <= 0 or rng.random() < np.exp(-dE / T):\n                            s[i] = -s[i]\n                            e += dE\n                            best = min(best, e)\n                ok = best <= emin + 1e-9\n                if which == 1:\n                    a1 += ok\n                else:\n                    a2 += ok\n    tot = instances * starts\n    return lm / instances, 100 * g / tot, 100 * a1 / tot, 100 * a2 / tot\n\nprint(\"independent trial: n | local minima | greedy % | SA 10 % | SA 100 %\")\nfor n in (6, 8, 10, 12, 14, 16):\n    r = trial(n)\n    print(f\"  {n:2d} | {r[0]:5.1f} | {r[1]:5.1f} | {r[2]:5.1f} | {r[3]:5.1f}\")";
const CHECK2_OUT = "qiskit 2.6.3 numpy 2.5.3\n3-bit QUBO: Pauli terms 6  largest mismatch 0.0\n  Z coefficients {'III': -2.0, 'IIZ': 0.25, 'IZI': 0.5, 'IZZ': 0.75, 'ZII': 0.25, 'ZZI': 0.25}\npartition [4, 5, 6, 7, 8]: lowest diagonal 0, reached by 2, smallest difference squared 0\npartition [3, 1, 1, 2, 2, 1]: lowest diagonal 0, reached by 10, smallest difference squared 0\npartition [7, 9, 13, 21, 34, 55]: lowest diagonal 9, reached by 4, smallest difference squared 9\npartition [12, 15, 31, 40, 52, 66, 71]: lowest diagonal 9, reached by 2, smallest difference squared 9\nlambda 0.5: Pauli ground energy -27.00, chosen 5, value 29, direct energy -27.00\nlambda 2.0: Pauli ground energy -24.00, chosen 4, value 26, direct energy -24.00\nlambda 4.95: Pauli ground energy -21.05, chosen 4, value 26, direct energy -21.05\nlambda 5.05: Pauli ground energy -21.00, chosen 3, value 21, direct energy -21.00\nlambda 10.0: Pauli ground energy -21.00, chosen 3, value 21, direct energy -21.00\nindependent trial: n | local minima | greedy % | SA 10 % | SA 100 %\n   6 |   3.6 |  67.8 |  95.2 | 100.0\n   8 |   5.4 |  55.0 |  84.8 | 100.0\n  10 |   7.3 |  50.5 |  77.0 |  98.5\n  12 |  10.9 |  50.0 |  72.5 |  99.5\n  14 |  16.3 |  38.8 |  55.5 |  95.2\n  16 |  25.8 |  38.5 |  58.0 |  91.5";
const CHECK3 = "# Check 3: the easy-hard transition of random number partitioning (Mertens), and three ways\n# of choosing the penalty weight for the choose-3-of-6 problem.\nimport itertools\nimport numpy as np\n\nrng = np.random.default_rng(7)\nN = 16\nsigns = np.array(list(itertools.product([-1, 1], repeat=N - 1)))  # first number fixed on one side\nsigns = np.hstack([np.ones((len(signs), 1), int), signs])\nkc = 1 - np.log2(N) / (2 * N) - np.log2(np.pi / 6) / (2 * N)\nprint(f\"N = {N}, Mertens' critical value kappa_c = {kc:.3f}\")\nprint(\"bits per number b, kappa = b/N, fraction of 300 random instances with a perfect partition\")\nfor b in range(6, 23, 2):\n    perfect = 0\n    for _ in range(300):\n        a = rng.integers(1, 2 ** b, size=N, dtype=np.int64)\n        d = np.abs(signs @ a).min()\n        perfect += d <= (a.sum() % 2)\n    print(f\"  b = {b:2d}  kappa = {b / N:.3f}  perfect in {perfect / 300:.2f}\")\n\nv = np.array([5, 3, 8, 6, 2, 7], float)\nK = 3\ndef legal(lam):\n    best, chosen = None, None\n    for bits in itertools.product([0, 1], repeat=6):\n        x = np.array(bits, float)\n        e = -v @ x + lam * (x.sum() - K) ** 2\n        if best is None or e < best - 1e-9:\n            best, chosen = e, x\n    return int(chosen.sum()) == K\ngrid = np.round(np.arange(0.05, 40.0, 0.05), 2)\nok = [l for l in grid if legal(l)]\nprint(f\"smallest working lambda on a 0.05 grid: {ok[0]}, every lambda from it to 40 works: {len(ok) == len(grid) - list(grid).index(ok[0])}\")\nbest_feasible = max(v[list(c)].sum() for c in itertools.combinations(range(6), K))\nprint(\"largest single value (bound of the type B*max(c) < A):\", v.max(), \" works:\", legal(v.max() + 0.01))\nlo, hi = 0.75 * best_feasible, 1.5 * best_feasible\nprint(f\"Glover et al. starting range, 75% to 150% of the best objective {best_feasible:.0f}: {lo:.2f} to {hi:.2f}, works at both ends: {legal(lo)} {legal(hi)}\")\nfor lam in (5.05, 8.01, lo, hi):\n    Q = np.diag(-v + lam * (1 - 2 * K)) + np.triu(2 * lam * np.ones((6, 6)), 1)\n    c = np.abs(np.concatenate([np.diag(Q), Q[np.triu_indices(6, 1)]]))\n    print(f\"  lambda {lam:6.2f}: QUBO coefficients from {c[c > 0].min():.2f} to {c.max():.2f}, ratio {c.max() / c[c > 0].min():.1f}\")";
const CHECK3_OUT = "N = 16, Mertens' critical value kappa_c = 0.904\nbits per number b, kappa = b/N, fraction of 300 random instances with a perfect partition\n  b =  6  kappa = 0.375  perfect in 1.00\n  b =  8  kappa = 0.500  perfect in 1.00\n  b = 10  kappa = 0.625  perfect in 1.00\n  b = 12  kappa = 0.750  perfect in 0.95\n  b = 14  kappa = 0.875  perfect in 0.60\n  b = 16  kappa = 1.000  perfect in 0.22\n  b = 18  kappa = 1.125  perfect in 0.08\n  b = 20  kappa = 1.250  perfect in 0.01\n  b = 22  kappa = 1.375  perfect in 0.01\nsmallest working lambda on a 0.05 grid: 5.0, every lambda from it to 40 works: True\nlargest single value (bound of the type B*max(c) < A): 8.0  works: True\nGlover et al. starting range, 75% to 150% of the best objective 21: 15.75 to 31.50, works at both ends: True True\n  lambda   5.05: QUBO coefficients from 10.10 to 33.25, ratio 3.3\n  lambda   8.01: QUBO coefficients from 16.02 to 48.05, ratio 3.0\n  lambda  15.75: QUBO coefficients from 31.50 to 86.75, ratio 2.8\n  lambda  31.50: QUBO coefficients from 63.00 to 165.50, ratio 2.6";

export const guides: IsGuide[] = [
  {
    slug: "what-qubo-and-ising-models-are",
    title: "What QUBO and Ising models are",
    summary: "The two standard ways to write an optimisation problem as an energy over bits or spins, what the lowest energy means, how many numbers describe a problem, and why the form matters for quantum hardware.",
    minutes: 7,
    sections: [
      {
        h: "An energy over a string of choices",
        p: [
          "Many problems ask for the best of a huge number of discrete choices: which items to pick, which side of a cut each node falls on, which of two groups each number joins. Each choice is a yes or no. Write the whole set of choices as a string of n bits, and the problem becomes: among the 2^n strings, find one with the lowest cost. That is what a QUBO, short for quadratic unconstrained binary optimisation, describes. The cost of a string x is a sum of terms that each involve one bit or a pair of bits: a number Q_ii for every bit that is 1, and a number Q_ij for every pair of bits that are both 1.",
          "An Ising model is the same idea written with spins instead of bits. A spin s is plus one or minus one. The energy is a constant, plus a field h_i times each spin, plus a coupling J_ij times each pair of spins. The name comes from physics, where the spins are tiny magnets pointing up or down and the couplings say whether neighbours prefer to line up or to oppose one another. In both forms the task is the same: find the assignment with the lowest energy, called the ground state. The word unconstrained in QUBO means that nothing outside the energy forbids any string. Every one of the 2^n strings is allowed, and any rule must be written into the energy itself, which the fourth guide covers.",
          "Only terms with at most two variables appear. That restriction is what makes the form simple to store and simple to hand to hardware. Terms with three or more variables are possible in general, and there are standard tricks for reducing them to pairs at the cost of extra variables, but they are not part of a QUBO.",
        ],
      },
      {
        h: "What the numbers mean",
        p: [
          "In the bit form, a negative Q_ii rewards setting bit i to 1 and a positive one punishes it. A negative Q_ij rewards setting both bits of the pair to 1 together, and a positive Q_ij punishes it. A large positive Q_ij between two bits says that they conflict: choosing both is expensive. A large negative one says that they cooperate.",
          "In the spin form, a field h_i pushes spin i toward minus one when h_i is positive and toward plus one when it is negative. A positive coupling J_ij makes the pair prefer opposite signs, which physicists call antiferromagnetic. A negative coupling makes them prefer to agree, called ferromagnetic. The lab uses the plain sum, so the sign convention is that the energy is the sum of h_i s_i and J_ij s_i s_j with no extra minus signs. Papers differ here: some write minus signs in front of the sums. The two conventions describe the same problems with every h and J flipped in sign, so always check which one a source uses before comparing numbers.",
        ],
      },
      {
        h: "Worked example: three bits",
        p: [
          "Take three bits with costs of minus 2, minus 3 and minus 1 for being 1, a cost of plus 3 when bits 1 and 2 are both 1, and a cost of plus 1 when bits 2 and 3 are both 1. Bit 1 and bit 3 do not interact. Try all eight strings. The string 000 costs 0. The string 100 costs minus 2, 010 costs minus 3 and 001 costs minus 1. The string 110 costs −2 − 3 + 3 = −2, the string 011 costs −3 − 1 + 1 = −3, the string 101 costs −2 − 1 = −3, and the string 111 costs −2 − 3 − 1 + 3 + 1 = −2. The lowest cost is minus 3, reached by three different strings: 010, 011 and 101.",
          "That three strings tie is worth noticing. A problem can have several equally good answers, and any method that returns one of them has succeeded. The table below lists all eight strings together with their spin form and both energies. Read the first two columns as the same assignment written two ways, and the last two as the same energy written two ways. They agree on every row, and the next guide shows why.",
        ],
        table: "convert",
      },
      {
        h: "How big the description is",
        p: [
          "A QUBO on n bits is described by n numbers on the diagonal and n(n − 1)/2 numbers above it, so n(n + 1)/2 numbers in all. For 10 bits that is 55 numbers, for 100 bits it is 5,050, and for 1,000 bits it is 500,500. That is small and easy to store. The difficulty is not the description but the search: the number of assignments is 2^n, which is 1,024 for 10 bits and more than 10^30 for 100.",
          "That contrast is the heart of the subject. The problem is written compactly and checked quickly, since computing the energy of one assignment takes a number of steps proportional to the number of nonzero terms. Finding the best assignment is the hard part. In general it is NP-hard: Barahona proved in 1982 that finding a ground state is NP-hard for a two-dimensional lattice in a magnetic field and for a three-dimensional lattice, and Lucas notes that the decision version is NP-complete, so any NP-complete problem can be mapped to it in polynomial time. Structure can make particular instances easy, and the guides on heuristics return to this.",
        ],
      },
      {
        h: "Why quantum computing cares about this form",
        p: [
          "Quantum annealers accept a problem in exactly this form. The hardware has a field on each qubit and a coupling between connected pairs, which is an Ising energy, and it is run in the hope that the final state is a low-energy assignment. The variational gate-model algorithm QAOA also takes an Ising energy and builds its circuit from it, and the minimum-finding algorithm of Dürr and Høyer, built on Grover search, finds the lowest of N entries in time of order √N, so for 2^n assignments about 2^(n/2) energy evaluations instead of 2^n. That is still exponential in n. In every case the first job is the same: write the problem as a QUBO or an Ising model.",
          "That is why the encoding deserves its own study. A poor encoding can make a good algorithm look bad, and a good one can make a classical method competitive. Nothing in the form itself gives a quantum advantage. It is only the common language.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Mixing sign conventions between sources. Check whether the energy has plus or minus signs in front of the field and coupling sums.",
          "Writing both Q_ij and Q_ji. In the lab only the upper triangle is used, and a symmetric matrix must be folded by adding the two halves.",
          "Forgetting the constant. It does not change which assignment is best, but it changes the energy values that you compare with a reference.",
          "Reading a tie as a failure. Several assignments often share the lowest energy.",
          "Assuming a compact description means an easy problem.",
        ],
      },
      {
        h: "Limits of the lab",
        p: [
          "The lab enumerates every assignment, so it works up to 14 spins on the search tab and a few more in the other tabs. That is enough to see every effect described here, and not enough to say anything about problems of practical size.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: QUBO and Ising tab, try the three presets and the random integers button", href: "/ising-qubo-lab" },
      { label: "Guide: Converting between QUBO and Ising", href: "/ising-qubo-lab#converting-between-qubo-and-ising" },
      { label: "Quantum Annealing Lab: run an Ising problem through an anneal", href: "/quantum-annealing-lab" },
    ],
    faq: [
      { q: "Is QUBO the same as Ising?", a: "They are equivalent. Any QUBO converts to an Ising model with a constant offset, and the reverse also holds. Only the variables differ: bits that are 0 or 1 against spins that are minus one or plus one." },
      { q: "Why do papers use both?", a: "Physics and annealing hardware use spins. Operations research and machine learning usually use bits. Each community kept its own notation." },
      { q: "Does the lowest energy always have one answer?", a: "No. In the three-bit example three assignments tie. An Ising model without fields always has at least a pair, because reversing every spin leaves the energy unchanged." },
      { q: "Can any problem be written as a QUBO?", a: "Any problem in the class NP can be, in principle, with extra variables and penalties. The size of the resulting model and the range of its numbers can make it impractical." },
      { q: "What does unconstrained mean?", a: "No assignment is forbidden outside the energy. A rule such as choose exactly three items must be added to the energy as a penalty." },
    ],
    related: ["converting-between-qubo-and-ising", "constraints-and-penalty-weights", "the-energy-landscape-and-local-minima"],
  },
  {
    slug: "converting-between-qubo-and-ising",
    title: "Converting between QUBO and Ising",
    summary: "Derive the substitution that turns bits into spins, carry it out term by term on the lab's three-bit example, check it on all eight assignments, and see what the offset and the fields really mean.",
    minutes: 7,
    sections: [
      {
        h: "The substitution",
        p: [
          "A bit x is 0 or 1 and a spin s is minus one or plus one. The map between them is linear: x = (1 + s)/2, or equivalently s = 2x − 1. Setting the spin to plus one gives x = 1, and minus one gives x = 0. The lab uses this convention, so a plus sign in the spin column always means the bit is 1. Another source may use the opposite map, with s = 1 − 2x. Everything below flips sign for those fields, but the method is the same.",
          "Because the map is linear and the QUBO energy has only terms of degree one and two, the substitution gives an energy of the same kind. A squared bit is the bit itself, since 0 and 1 are their own squares. A product of two bits becomes a product of two spins plus single spins plus a constant. No term of higher degree appears.",
        ],
      },
      {
        h: "Term by term",
        p: [
          "A diagonal term Q_ii x_i becomes Q_ii (1 + s_i)/2, which is Q_ii/2 plus a field Q_ii/2 on spin i. A pair term Q_ij x_i x_j becomes Q_ij (1 + s_i)(1 + s_j)/4. Multiplying out gives Q_ij/4 times the sum of 1, s_i, s_j and s_i s_j. So each pair term contributes a coupling Q_ij/4, a field Q_ij/4 on each of the two spins, and a constant Q_ij/4.",
          "Collect the results. The coupling is J_ij = Q_ij/4. The field on spin i is h_i = Q_ii/2 plus the sum over all partners j of Q_ij/4. The constant is the sum of Q_ii/2 over all bits plus the sum of Q_ij/4 over all pairs. The reverse map follows from s = 2x − 1 in the same way: a field h_i becomes a diagonal term 2 h_i, a coupling J_ij becomes a pair term 4 J_ij together with minus 2 J_ij added to each of the two diagonal terms, and the constant shifts by minus the sum of the fields plus the sum of the couplings. The lab's engine implements both directions and checks them against each other.",
        ],
        formula: [
          "J_ij = Q_ij / 4",
          "h_i  = Q_ii / 2 + (1/4) * sum over j of Q_ij",
          "c    = (1/2) * sum_i Q_ii + (1/4) * sum_{i<j} Q_ij",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Use the three-bit problem from the first guide: Q_11 = −2, Q_22 = −3, Q_33 = −1, Q_12 = 3, Q_23 = 1, Q_13 = 0. The couplings are J_12 = 3/4 = 0.75, J_23 = 1/4 = 0.25 and J_13 = 0. The fields are h_1 = −2/2 + 3/4 = −0.25, h_2 = −3/2 + 3/4 + 1/4 = −0.5, and h_3 = −1/2 + 1/4 = −0.25. The constant is (−2 − 3 − 1)/2 + (3 + 1)/4 = −3 + 1 = −2. These are the values printed in the table of the first guide and in the lab.",
          "Check one assignment by hand. Take x = 010, which is s = (−, +, −). The Ising energy is the constant, minus 2, plus the fields, which give (−0.25)(−1) + (−0.5)(+1) + (−0.25)(−1) = 0.25 − 0.5 + 0.25 = 0, plus the couplings, which give 0.75(−1)(+1) + 0.25(+1)(−1) = −0.75 − 0.25 = −1. The total is −2 + 0 − 1 = −3. The QUBO energy of 010 is the single diagonal term −3. They agree. Repeat for 101: spins (+, −, +), fields give (−0.25)(1) + (−0.5)(−1) + (−0.25)(1) = 0, couplings give 0.75(1)(−1) + 0.25(−1)(1) = −1, total −3, and the QUBO energy is −2 − 1 = −3. Good.",
          "The lab does this check for every assignment. The largest difference it finds between the two energies is at the level of floating-point rounding, about 10^−15 for the random integer problems. I also checked the same map in an independent NumPy script, with the same result, and the Python script in the last guide prints a mismatch of exactly 0 for this example.",
        ],
      },
      {
        h: "What the offset does and does not do",
        p: [
          "The constant c shifts every energy by the same amount, so it cannot change which assignment is lowest. A solver that only compares energies can ignore it. It matters in three places: when a published value of the ground energy is quoted, when two formulations are compared, and when a measured energy is converted back to the original cost. Dropping it is a common reason for a result that is off by a fixed amount.",
          "Fields also deserve a note. An Ising model with fields has no symmetry that pairs up solutions, while one with no fields is unchanged when every spin is reversed. A QUBO with no diagonal terms still gets fields after conversion, because each pair term feeds a field into both of its spins, and the fields vanish only if those contributions cancel. This surprises people who expect the physics picture to carry over unchanged. The fields h_i above are not the physical magnetic fields of any device. They are bookkeeping from the substitution.",
        ],
      },
      {
        h: "Scale changes",
        p: [
          "The substitution changes the size of the numbers. Couplings shrink by a factor of 4, and fields collect contributions from every partner. For a dense problem with n bits and pair costs near some value q, each field is of order n q/4, which grows with n while the couplings stay at q/4. A hardware device has a limited range for fields and couplings, and the usual practice is to scale the whole energy so that the largest coefficient fits. After that rescaling, the smallest differences between energies may fall below what the device can resolve. The seventh guide returns to this with the ratio of largest to smallest coefficients, which the lab reports.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Using x = (1 − s)/2 in one place and x = (1 + s)/2 in another. Pick one map and keep it.",
          "Forgetting that pair terms also feed the fields. The most common error is to set h_i = Q_ii/2 and omit the contribution of the partners.",
          "Dividing the pair terms by 2 instead of 4. The factor of 4 comes from the two halves in each factor of (1 + s)/2.",
          "Dropping the constant and then comparing with a reference energy.",
          "Converting a symmetric matrix without folding it into the upper triangle first. Counting each pair twice doubles its cost.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: QUBO and Ising tab, compare the two printed tables with the hand calculation", href: "/ising-qubo-lab" },
      { label: "Guide: What QUBO and Ising models are", href: "/ising-qubo-lab#what-qubo-and-ising-models-are" },
      { label: "Guide: Hardware limits, precision and embedding", href: "/ising-qubo-lab#hardware-limits-precision-connectivity-and-embedding" },
    ],
    faq: [
      { q: "Is the conversion exact?", a: "Yes. It is an algebraic identity, so the energies agree on every assignment. Any difference you see in your own code is a bug or rounding." },
      { q: "Does the conversion change the hardness?", a: "No. It is a relabelling of the same problem, and the set of lowest-energy assignments is the same." },
      { q: "Why are fields created from pair terms?", a: "Because x_i x_j expands into s_i s_j plus s_i plus s_j plus one, and the single-spin terms are fields." },
      { q: "Which convention does QuantumAtlas use?", a: "x = (1 + s)/2, with the energy written as plain sums and no leading minus signs." },
      { q: "Can I convert a problem with three-variable terms?", a: "Not directly. Terms of degree three or more must first be reduced to pairs by adding auxiliary variables." },
    ],
    related: ["what-qubo-and-ising-models-are", "number-partitioning-as-an-ising-model", "hardware-limits-precision-connectivity-and-embedding"],
  },
  {
    slug: "number-partitioning-as-an-ising-model",
    title: "Number partitioning as an Ising model",
    summary: "Split a list of numbers into two groups with nearly equal sums, write it as an Ising energy by squaring, and see the mirror symmetry, the gap, and the huge range of coupling sizes that result.",
    minutes: 8,
    sections: [
      {
        h: "The problem",
        p: [
          "Number partitioning asks for a way to split a list of positive numbers into two groups whose sums are as close as possible. It is a classic problem, and it appears in practice as dividing work between two machines, balancing two shifts, or splitting an inheritance. The best possible outcome is a difference of zero, which needs an even total. When the total is odd, the best difference is at least 1.",
          "The problem is a good first example of the Ising form because the mapping is short and it needs no constraints. Give every number a spin. Plus one puts it in the first group and minus one puts it in the second. Then the sum of a_i s_i is the first group's total minus the second group's total, which is the difference. The goal is to make that difference as close to zero as possible.",
        ],
      },
      {
        h: "Squaring gives the energy",
        p: [
          "A difference can be positive or negative, and the aim is closeness to zero, so square it. The energy is H(s) = (sum of a_i s_i) squared. The lowest possible value is the square of the smallest achievable absolute difference. Expand the square: it is the sum of a_i squared, since each s_i squared is 1, plus twice the sum over pairs of a_i a_j s_i s_j. So the model has no fields, a constant equal to the sum of the squares of the numbers, and a coupling J_ij = 2 a_i a_j between every pair. All the couplings are positive, which means every pair prefers opposite spins, and the bigger the product, the stronger the preference.",
          "Two features follow at once. With no fields, reversing every spin does not change the energy, so assignments come in mirror pairs: a split and the same split with the two groups swapped. The lowest energy is therefore reached by at least two assignments, and the lab reports counts that are even. And the couplings connect every pair of numbers, so the model is dense. A hardware device with limited connectivity would need extra qubits to represent it, as the seventh guide explains.",
        ],
        formula: [
          "H(s) = ( sum_i a_i s_i )^2",
          "     = sum_i a_i^2 + 2 * sum_{i<j} a_i a_j s_i s_j",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Take the numbers 4, 5, 6, 7 and 8. The total is 30, which is even, so a difference of zero might be possible. The constant is 16 + 25 + 36 + 49 + 64 = 190. The couplings run from 2 times 4 times 5 = 40 up to 2 times 7 times 8 = 112, so the largest is 2.8 times the smallest. A split into 4, 5 and 6 against 7 and 8 gives 15 against 15, a difference of zero and an energy of zero. The lab confirms that it is the only split with zero difference, so two assignments reach the minimum, the split and its mirror image. The next energy level is 4, which is a difference of 2, so the gap is 4.",
          "For a harder case take 7, 9, 13, 21, 34 and 55. The total is 139, an odd number, so zero is impossible. The best split is 55 and 13 against 7, 9, 21 and 34, which gives 68 against 71, a difference of 3 and an energy of 9. The lab finds four assignments at that level, which is two distinct splits and their mirrors. The next level is a difference of 11, an energy of 121, so the gap is 112, more than ten times the lowest energy. The couplings span from 2 times 7 times 9 = 126 to 2 times 34 times 55 = 3,740, a ratio of 29.7. The table below lists these and two more sets.",
        ],
        table: "partition",
      },
      {
        h: "What the table shows",
        p: [
          "Three patterns appear. First, the number of splits that reach the minimum varies a great deal. The set 3, 1, 1, 2, 2, 1 has 10 minimum assignments, which is 5 distinct splits, because the numbers are small and repeated. Large, distinct numbers give few solutions. Second, the energy gap is large compared with the lowest energy once the numbers are big, which says that near-perfect splits are rare and a good heuristic must be precise. Third, the ratio of largest to smallest coupling grows with the spread of the numbers. For these sets it ranges from 2.8 to 29.7. Numbers with many digits give ratios in the thousands or millions.",
          "That last point matters for hardware. A device stores couplings with limited precision, so two numbers that differ only in their last digits are indistinguishable, and the model is no longer the one you intended. Number partitioning with many-digit numbers is notoriously hard to put on hardware for exactly this reason. The best known classical methods exploit the arithmetic structure of the numbers, which the Ising form throws away.",
        ],
      },
      {
        h: "Is the Ising form a good way to solve it?",
        p: [
          "Not obviously. Number partitioning is NP-hard in general, but it has an unusual feature: it can be solved exactly by dynamic programming in time proportional to the number of items times the total, which is fast when the numbers are small. For the set 12, 15, 31, 40, 52, 66 and 71 the total is 287, and a table of 287 entries per item settles the question instantly. The Ising form does not use that structure. It is a useful teaching example and a benchmark for annealers and heuristics, and a poor way to solve the problem when the numbers are modest.",
          "Mertens' review describes a sharp transition in random instances. Take N numbers with b random bits each and write κ = b/N. Below a critical value κ_c ≈ 1 − log₂(N)/(2N) there are exponentially many perfect splits, and above it there are typically none, and that side is the hard one. The lab's sets are too small to show it, but the check guide runs it with 16 numbers, where κ_c = 0.904: with 12 bits per number 95 percent of random instances have a perfect split, with 14 bits 60 percent and with 16 bits 22 percent.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Forgetting that the energy is the square of the difference. A solver reporting an energy of 9 found a difference of 3, not 9.",
          "Counting a split and its mirror as different solutions when asking how many answers exist.",
          "Treating the model as sparse. All pairs are coupled.",
          "Using numbers with many digits and assuming hardware can resolve them.",
          "Using this model to claim that annealing beats dynamic programming. The comparison is not meaningful.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Number partitioning tab, pick each of the four sets", href: "/ising-qubo-lab" },
      { label: "Guide: The energy landscape and local minima", href: "/ising-qubo-lab#the-energy-landscape-and-local-minima" },
      { label: "Quantum Annealing Lab: compare with Ising problems on a graph", href: "/quantum-annealing-lab" },
    ],
    faq: [
      { q: "Why square the difference?", a: "Because the Ising energy must be a polynomial of degree two in the spins, and the square of a linear sum is exactly that. The absolute value is not." },
      { q: "Why is the minimum count always even?", a: "There are no fields, so reversing all the spins gives another assignment of the same energy. Each solution has a mirror image." },
      { q: "Can the minimum be zero for an odd total?", a: "No. The difference has the same parity as the total, so an odd total gives a difference of at least 1 and an energy of at least 1." },
      { q: "Is this the same as the knapsack problem?", a: "No, but they are related. Partitioning is a special case of a subset-sum question, and the knapsack problem adds values and a capacity." },
      { q: "Does the lab handle more than seven numbers?", a: "The partition tab offers four fixed sets of five to seven numbers. The engine accepts longer lists, with a cost that doubles with each added number." },
    ],
    related: ["converting-between-qubo-and-ising", "hardware-limits-precision-connectivity-and-embedding", "heuristics-greedy-descent-and-annealing"],
  },
  {
    slug: "constraints-and-penalty-weights",
    title: "Constraints and penalty weights",
    summary: "How to write a rule such as choose exactly K items into an unconstrained energy, why the penalty weight has a smallest working value, and what happens to the numbers when the weight is too large.",
    minutes: 8,
    sections: [
      {
        h: "Rules do not fit inside a QUBO",
        p: [
          "A QUBO has no constraints. Every string of bits is a legal input. Real problems have rules: pick exactly K items, assign each task to exactly one machine, use no more than a certain weight. The standard way to include a rule is to add a penalty to the energy. The penalty is zero for assignments that obey the rule and positive for those that break it, and a weight, usually called lambda, sets how large it is. Then a minimiser looking for low energy is pushed away from rule-breaking assignments, as long as lambda is big enough.",
          "For the rule that exactly K of the n bits are 1, the natural penalty is lambda times (x_1 + ... + x_n − K) squared. The bracket is the number of bits set minus the target. It is zero exactly when the rule holds, and squaring makes both too few and too many cost something. This is a polynomial of degree two in the bits, so it fits the QUBO form. Expanding it, each diagonal entry gains lambda times (1 − 2K), each pair gains 2 lambda, and the constant is lambda K squared. The constant plays no part in the search.",
        ],
        formula: [
          "E(x) = - sum_i v_i x_i + lambda * ( sum_i x_i - K )^2",
          "Q_ii = - v_i + lambda * (1 - 2K),   Q_ij = 2 * lambda,   constant = lambda * K^2",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Six items have values 5, 3, 8, 6, 2 and 7, and the rule is to choose exactly 3, with the goal of the largest total value. The legal answer is the three largest values, 8, 7 and 6, which total 21. An exact search over all 64 assignments with no penalty at all, lambda = 0, would choose all six items and ignore the rule, because every item has positive value.",
          "Now find the smallest working penalty by hand. Start from the best legal set, 8, 7 and 6. Adding the best leftover item, the 5, raises the number chosen to four. The objective improves by 5 and the penalty grows by lambda times 1 squared, which is lambda. Breaking the rule this way is attractive whenever lambda is below 5. Adding two items, 5 and 3, gains 8 and costs 4 lambda, which is attractive below 2, so the single addition is the binding one. Removing an item only lowers the total value and adds a penalty, so it never helps. The smallest working penalty is therefore 5, and the lab confirms it by checking all 64 assignments.",
          "The table shows what the lowest-energy assignment looks like as lambda changes. At lambda = 0.5 it picks five items with value 29. At 2 and at 4.95 it picks four items with value 26. At 5.05 and above it picks three items with value 21, the correct answer. The Python script in the last guide prints the same pattern.",
        ],
        table: "penalty",
      },
      {
        h: "Too small, too large",
        p: [
          "If lambda is too small, the minimum breaks the rule, as in the first rows of the table. The answer looks reasonable, a high-value set, but it is not allowed. This is the dangerous failure, because the energy is low and nothing in the output marks the rule as broken. Always count the chosen items after solving and check the constraint on the result.",
          "If lambda is far too large, the minimum obeys the rule but the energy landscape is dominated by the penalty. All the structure of the real objective, here the item values, becomes a small ripple on top of a deep penalty valley. A search method that has to climb out of valleys, such as a heuristic or a hardware annealer, then sees the values as tiny differences, and the coefficients span a wide range. The last column of the table shows the ratio of the largest to the smallest nonzero coefficient in the Ising form. It is 4.0 at lambda = 2 and 15.0 at lambda = 30. A ratio of 15 is harmless here. For problems with large penalty weights and many constraints, ratios in the thousands are common, and the precision limits of the seventh guide start to bite.",
          "The ratio is not monotonic in lambda. At lambda = 0.5 the table shows 16.0, because with a tiny penalty the pair couplings are the smallest numbers in the model and the item values are large. In the table the ratio is smallest, at 4.0, for lambda between 2 and 4. This is a reminder that the right weight is not simply the smallest or the largest one.",
        ],
      },
      {
        h: "Choosing lambda in practice",
        p: [
          "For small problems the lab's method of trying every assignment finds the smallest working weight, but that is circular for a problem that needs a solver in the first place. The usual advice is to find an upper bound on how much the objective can gain by breaking the rule, and set lambda a little above it. Here the bound is the largest single item value, 8, and anything above 5 works. Lucas gives bounds of exactly this kind for many problems, for example 0 < B·max(c) < A for knapsack, where A weights the rule and B the objective. Glover, Kochenberger and Du suggest starting at 75 to 150 percent of an estimate of the objective, here 15.75 to 31.5, and warn that too large a weight hampers the search while too small a weight loses feasibility. Both rules work for this problem, as the check guide shows. Neither is a general formula for the smallest weight.",
          "A second approach is to avoid penalties where possible. Some rules can be built into the encoding: choosing exactly one option out of m can use a one-hot block, and a rule that two groups have equal size is automatic in the partition problem. For inequality rules, a slack variable is added to turn the inequality into an equality, at the cost of more bits. Each of these choices changes the size and the numerical range of the model.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Checking only the energy and not the rule. A low energy with a broken rule is a wrong answer.",
          "Using a single lambda for several rules of different scale. Each rule needs its own weight.",
          "Setting lambda as large as possible to be safe. The cost is a wide coefficient range, which hurts both heuristics and hardware.",
          "Forgetting the constant lambda K squared when comparing an energy with a reference.",
          "Assuming a weight that works on a small instance works on a large one. The needed weight grows with the objective's scale.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Constraints as penalties tab, move lambda across the value 5", href: "/ising-qubo-lab" },
      { label: "Guide: Hardware limits, precision and embedding", href: "/ising-qubo-lab#hardware-limits-precision-connectivity-and-embedding" },
      { label: "Guide: Reproduce the Ising and QUBO lab in Python", href: "/ising-qubo-lab#reproduce-the-ising-and-qubo-lab-in-python" },
    ],
    faq: [
      { q: "Why squared and not absolute value?", a: "A QUBO allows terms of degree at most two. The square of a sum of bits is degree two, and the absolute value is not a polynomial." },
      { q: "Is there a formula for the best lambda?", a: "Not a general one that I can give. For simple cases such as this one you can reason it out, and in general it is tuned. Check the tutorial literature for bounds." },
      { q: "What if two lambdas both work?", a: "Any value above the smallest working weight gives the same lowest-energy assignment for this problem. The choice then affects only the coefficient range and how easy the problem is for a heuristic." },
      { q: "What if the rule is at most K?", a: "Use slack variables to make it an equality, or choose a penalty that is zero for every legal count. Each costs extra variables or a more complex penalty." },
      { q: "Can penalties be exact for any rule?", a: "For rules that are polynomial in the bits, yes in principle. The number of auxiliary variables and the size of the numbers can grow quickly." },
    ],
    related: ["what-qubo-and-ising-models-are", "hardware-limits-precision-connectivity-and-embedding", "reproduce-the-ising-and-qubo-lab-in-python"],
  },
  {
    slug: "the-energy-landscape-and-local-minima",
    title: "The energy landscape and local minima",
    summary: "Think of the 2^n assignments as points in a landscape, count the places where a single flip cannot improve, and see how their number grows on random problems with n.",
    minutes: 8,
    sections: [
      {
        h: "A landscape on a hypercube",
        p: [
          "Arrange the 2^n assignments so that two are neighbours if they differ in one spin. For three spins this is the corners of a cube, and for n spins it is a hypercube in n dimensions. Each corner has n neighbours. The energy is a height above each corner, and the problem is to find the lowest one. Searching this landscape one step at a time, flipping a single spin when it helps, is the simplest strategy, and its behaviour depends on the shape of the terrain.",
          "A local minimum is a corner with no lower neighbour: every single flip raises the energy or leaves it unchanged. The global minimum is always a local minimum, but a landscape may have many others. A search that only goes downhill stops at the first one it reaches, which may be much higher than the global minimum. The number and depth of local minima is therefore the main reason a problem is hard for simple methods.",
        ],
      },
      {
        h: "The cost of one flip",
        p: [
          "Flipping spin i changes the energy by a simple amount. The spin has a local field, the sum of its own field and the couplings times its neighbours' spins: f_i = h_i + sum over j of J_ij s_j. Flipping it changes the energy by minus 2 s_i f_i. If s_i and f_i have the same sign, the flip lowers the energy by twice the size of the field. If they have opposite signs, it raises it. A spin is at rest when it points against its field in the sense that s_i f_i is negative. A state is a single-flip local minimum when every spin satisfies this.",
          "This formula is why Ising models are cheap to search locally. Evaluating one flip takes a number of steps proportional to the number of couplings of that spin, not to the total number of terms. The lab uses it for both the local-minimum count and the heuristics, and I checked the count against an independent NumPy computation that flips every spin of every assignment at once. The counts matched exactly on all 80 instances I compared, for 6, 8, 10 and 12 spins.",
        ],
        formula: [
          "f_i = h_i + sum_j J_ij s_j",
          "energy change when spin i flips = - 2 * s_i * f_i",
          "local minimum: s_i * f_i <= 0 for every i",
        ],
      },
      {
        h: "Counting minima on random problems",
        p: [
          "The lab draws couplings between every pair of spins from a Gaussian distribution with no fields and counts the single-flip local minima by enumeration. The table below gives the average count over 20 random instances for each size. With 6 spins there are on average 3.7 local minima out of 64 assignments. With 10 spins it is 7.8 of 1,024, with 12 spins 12.3 of 4,096, and with 16 spins 25.4 of 65,536. The count grows steadily, roughly doubling for every four extra spins in this range, while the fraction of assignments that are local minima falls sharply, from about 6 percent at 6 spins to about 0.04 percent at 16.",
          "Two things should be kept in mind. First, these numbers are averages over a small sample of random instances, and individual instances vary: in a sample of 20 instances at 12 spins, which is not the same sample as the table's, the counts ranged from 6 to 20. Second, the minima come in mirror pairs, because with no fields reversing all the spins preserves the energy, so the minimum counts are even for every instance. At 6 spins, 17 of the 20 instances in that sample had two or four local minima, and the rest had six or eight.",
        ],
        table: "heuristic",
      },
      {
        h: "Worked example: reading a local minimum",
        p: [
          "Use the three-bit problem from the first guide, in its Ising form with fields of −0.25, −0.5 and −0.25 and couplings 0.75 between spins 1 and 2 and 0.25 between spins 2 and 3. Start at all spins minus one, which is the bit string 000 and has energy 0. The local field on spin 1 is −0.25 + 0.75(−1) = −1, on spin 2 it is −0.5 + 0.75(−1) + 0.25(−1) = −1.5, and on spin 3 it is −0.25 + 0.25(−1) = −0.5. All three spins have the same sign as their fields, which is negative, so each flip lowers the energy: by 2 for spin 1, by 3 for spin 2 and by 1 for spin 3. This matches the QUBO costs of −2, −3 and −1 for turning on one bit. A greedy search that always takes the biggest gain flips spin 2 and reaches 010 with energy −3, which is a global minimum.",
          "From 100, which has energy −2, the field on spin 1 is −0.25 + 0.75(−1) = −1 with s_1 = +1, so s_1 f_1 = −1 is negative and spin 1 is at rest. The field on spin 2 is −0.5 + 0.75(+1) + 0.25(−1) = 0, so flipping it changes nothing, and the field on spin 3 is −0.25 + 0.25(−1) = −0.5 with s_3 = −1, so flipping lowers the energy by 1. The result is 101 with energy −3. The state 100 is therefore not a local minimum, because flipping spin 3 helps. This tiny example has no trapping minimum, which is the point of the lab's random instances: traps need frustration.",
        ],
      },
      {
        h: "Frustration",
        p: [
          "Why do random problems have local minima at all? Because their couplings conflict. Three spins with all couplings positive cannot all disagree with one another: if spin 1 opposes spin 2 and spin 2 opposes spin 3, then spin 1 agrees with spin 3, and that pair pays the cost. Such a conflict is called frustration. Every ring of odd length with antiferromagnetic couplings is frustrated, and in random couplings frustration is the rule. Frustration creates many arrangements that are almost as good as the best, separated by barriers, and that is what makes the landscape rugged.",
          "Problems without frustration, such as a chain or tree of couplings, have a landscape in which greedy descent usually finds the answer. This is part of why the ground state of an Ising model is easy on some graphs and hard on others. Barahona's 1982 paper shows that on a finite two-dimensional lattice without a field the ground state can be found in polynomial time, while adding a field, or going to three dimensions, makes the problem NP-hard.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming that a local minimum is a good answer. It can be far above the best.",
          "Forgetting mirror pairs when counting minima. Without fields every minimum has a partner.",
          "Extrapolating the average counts to large n. The lab covers 6 to 16 spins, and larger systems can behave differently.",
          "Treating the number of local minima as the only measure of difficulty. Their depths and the barriers between them matter as much.",
          "Believing that flipping several spins at once is never needed. A move that flips two at once can escape a state that no single flip can.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Finding the minimum tab, change n and read the local-minima count", href: "/ising-qubo-lab" },
      { label: "Guide: Heuristics, greedy descent and annealing", href: "/ising-qubo-lab#heuristics-greedy-descent-and-annealing" },
      { label: "Quantum Annealing Lab: energy levels and the gap", href: "/quantum-annealing-lab" },
    ],
    faq: [
      { q: "Is a local minimum the same as a metastable state?", a: "In the physics language, roughly yes: a state that is stable against single flips but not the lowest. The term is used loosely, so check the definition in each source." },
      { q: "Why are minima counted for single flips only?", a: "It is the simplest definition and the cheapest to test. A state can be stable against one flip yet unstable against two." },
      { q: "Do all instances have the same number of minima?", a: "No. They vary a lot between random draws, so an average hides the spread." },
      { q: "Do the lab's counts include the global minimum?", a: "Yes, and its mirror image." },
      { q: "Does more local minima mean a harder problem?", a: "Usually it makes simple methods fail more often, but depth and barriers also matter. It is a rough guide, not a rule." },
    ],
    related: ["heuristics-greedy-descent-and-annealing", "number-partitioning-as-an-ising-model", "hardware-limits-precision-connectivity-and-embedding"],
  },
  {
    slug: "heuristics-greedy-descent-and-annealing",
    title: "Heuristics: greedy descent and simulated annealing",
    summary: "Two classical ways to search an Ising landscape, how often each finds the true minimum on random problems of 6 to 16 spins, and why such a table says little about large instances or about quantum hardware.",
    minutes: 8,
    sections: [
      {
        h: "Greedy descent",
        p: [
          "The simplest search starts from a random assignment and flips any spin whose flip lowers the energy, repeating until no flip helps. It ends at a local minimum, as the previous guide defined. It is fast, since each flip is cheap, and it needs no settings. Its weakness is that it can never go uphill, so the minimum it reaches depends entirely on the start. The standard remedy is restarts: run it many times from different random states and keep the best result.",
          "The lab measures how often a single greedy run ends at the true lowest energy. On random problems with Gaussian couplings between all pairs, the success rate of a single run falls as n grows: 64 percent at 6 spins, 48 percent at 10, 46.5 percent at 12 and 34.5 percent at 16 in the table below. The fall is gradual, which is why restarts work well at this scale. If a single run succeeds with probability p, then k independent runs succeed at least once with probability 1 − (1 − p)^k. For p = 0.345, ten restarts give 1 − 0.655^10, about 98.5 percent.",
        ],
      },
      {
        h: "Simulated annealing",
        p: [
          "Simulated annealing adds the ability to go uphill. At each step it picks a spin and computes the energy change dE of flipping it. If dE is zero or negative it flips. If dE is positive it flips anyway with probability exp(−dE/T), where T is a temperature. At high T almost every flip is accepted and the state wanders. At low T almost no uphill flip is accepted and the search behaves like greedy descent. The method starts hot and cools slowly, so that the state can escape shallow traps early and settle into a deep one late. The lab uses a geometric ladder from T = 3 down to T = 0.05, one sweep of every spin per temperature step, and records the lowest energy seen.",
          "The number of sweeps is the only setting that matters here. With 10 sweeps the method finds the minimum in 95 percent of runs at 6 spins and in 58 percent at 16 spins. With 100 sweeps it finds it in every run at 6 and 8 spins and in about 91 percent of runs at 16 spins. The method works because accepting a few uphill moves lets it cross barriers that greedy descent cannot. The cost is time: 100 sweeps of 16 spins is 1,600 flip attempts, against a handful for a greedy descent, and the lab's exhaustive check of all 65,536 assignments is still cheaper in absolute terms at this size.",
          "Kirkpatrick, Gelatt and Vecchi introduced the method in Science in 1983 by analogy with annealing in solids. They point out that iterative improvement usually gets stuck in a local optimum, while at a nonzero temperature a move out of it is always possible, and they applied the method to placing 98 chips on an IBM processor module, to wiring and to travelling salesman problems with several thousand cities.",
        ],
        table: "heuristic",
      },
      {
        h: "Worked example",
        p: [
          "In the Python script of the last guide I generated a random ten-spin model with NumPy's generator seeded at 1. Exhaustive search found a lowest energy of −14.7023, reached by 2 assignments, a state and its mirror. There were 6 single-flip local minima, which is 3 mirror pairs. Simulated annealing with 10 sweeps found the minimum in 168 of 200 runs, which is 84 percent, and with 100 sweeps it found it in all 200. These are the numbers the script printed when I ran it. The rate for this single instance sits close to the table's 75 percent at 10 sweeps, but it is only one instance and instances vary.",
          "Check the arithmetic of a restart strategy against it. If 10 sweeps succeed 84 percent of the time, three independent runs of 10 sweeps, a total of 30 sweeps, succeed with probability 1 − 0.16^3 = 99.6 percent. That beats one run of 100 sweeps in cost, 30 against 100, at almost the same reliability. The arithmetic assumes the runs are independent and that the 84 percent holds for every start. On this instance that is a fair assumption, but on a harder one short runs can all fail the same way.",
        ],
      },
      {
        h: "How to read the table",
        p: [
          "The rows are averages over 20 random instances with 20 random starts each, so each entry rests on 400 runs, and the scatter of a rate is about 2 to 3 percentage points. The check guide repeats the whole table with an independent Python implementation, new random instances and a different generator, run on 15 December 2026. The rates agree within the scatter you would expect from 400 runs and 20 instances: for 12 spins, greedy 50.0 percent against 46.5 in the lab, annealing at 10 sweeps 72.5 against 67.3, and at 100 sweeps 99.5 against 99.3; for 16 spins, 38.5 against 34.5, 58.0 against 57.8 and 91.5 against 91.3.",
          "Three cautions apply. The sizes are tiny. Random Gaussian couplings are one family of problems, and structured instances behave differently, as the partitioning guide showed with its few distinct solutions. And the table counts only whether the exact minimum was reached. A heuristic that returns a value within 1 percent of the minimum is often good enough in practice, and the table does not credit that.",
        ],
      },
      {
        h: "What this says about quantum methods",
        p: [
          "Nothing directly. The table shows that a simple classical method solves every instance of up to 16 spins with high reliability, so any claim that a quantum method helps must be about much larger problems or about particular hard families. Quantum annealing and QAOA are heuristics of the same kind: they return low-energy assignments with some probability. A fair comparison needs equal effort, tuned classical baselines and problems large enough that the baseline struggles. The Quantum Annealing Lab and its guide on fair comparison discuss this in more detail.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing one long annealing run against a single greedy run. Give the baseline restarts and equal time.",
          "Reporting a success rate from one instance. Average over several.",
          "Using the same temperature ladder for every problem. The scale of the couplings sets the useful range.",
          "Forgetting that the lab's rates are for exact minimum only.",
          "Reading small-n success as evidence about scaling.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Finding the minimum tab, slide the annealing sweeps from 2 to 200", href: "/ising-qubo-lab" },
      { label: "Quantum Annealing Lab: the quantum version on small problems", href: "/quantum-annealing-lab" },
      { label: "Guide: Hardware limits, precision and embedding", href: "/ising-qubo-lab#hardware-limits-precision-connectivity-and-embedding" },
    ],
    faq: [
      { q: "Why does annealing beat greedy descent?", a: "It can accept uphill moves early, so it is not trapped by the first local minimum. It pays for that with more steps." },
      { q: "How should I choose the temperatures?", a: "Start near the typical size of an energy change and end well below the smallest one that matters. The lab's values suit couplings of size about 1." },
      { q: "Is simulated annealing guaranteed to find the minimum?", a: "No. With a fixed number of sweeps it is a heuristic, and the lab's table shows it missing the minimum in some runs at every size from 10 spins up. The lab can say when it failed only because it also tries every assignment." },
      { q: "Do restarts or longer runs work better?", a: "It depends on the instance. For the ten-spin example, three short runs were cheaper than one long run for similar reliability." },
      { q: "Are the lab's rates reproducible?", a: "The seeds are fixed, so the page shows the same numbers each time. A different generator gives slightly different values within the scatter." },
    ],
    related: ["the-energy-landscape-and-local-minima", "hardware-limits-precision-connectivity-and-embedding", "reproduce-the-ising-and-qubo-lab-in-python"],
  },
  {
    slug: "hardware-limits-precision-connectivity-and-embedding",
    title: "Hardware limits: precision, connectivity and embedding",
    summary: "What happens between a clean Ising model and a physical device: coefficient range and precision, limited connections, chains of qubits, and what the lab's ratios say about each.",
    minutes: 8,
    sections: [
      {
        h: "Three gaps between the model and the machine",
        p: [
          "An Ising model on paper has any real numbers for its fields and couplings and a coupling between any pair of spins. A device has limits on all three. The numbers can be set only to a finite precision and within a limited range. Only certain pairs of qubits are physically connected. And the device has a fixed number of qubits. Each gap forces a change to the problem, and each change can alter the answer. This guide treats the first two and the overhead they create. It does not give figures for any particular device, because they change with each generation. Lucas, writing in 2014, notes that the devices of that time could set couplings only to the values 1 to 16.",
        ],
      },
      {
        h: "Precision and range",
        p: [
          "A device scales the whole problem so that the largest coefficient fits inside its allowed range. After that, the smallest coefficient is set by the ratio of the largest to the smallest in the original problem. If the device can distinguish only a limited number of levels, coefficients below the smallest level are rounded to zero or to a neighbouring level. That changes the energy function, and the lowest-energy assignment of the rounded problem may be different from that of the original.",
          "The lab reports this ratio. For the three-bit example the Ising coefficients range from 0.25 to 0.75, a ratio of 3. For the partitioning sets the ratio of largest to smallest coupling is 2.8 for 4, 5, 6, 7, 8; 6.0 for 3, 1, 1, 2, 2, 1; 29.7 for 7, 9, 13, 21, 34, 55; and 26.0 for 12, 15, 31, 40, 52, 66, 71. For the item-selection problem with penalty weights it is 4.0 at lambda = 2 and 15.0 at lambda = 30. The ratio is only a proxy: what matters is whether the gaps between the best and next-best energies survive the rounding.",
          "Check that on the partitioning example. For 7, 9, 13, 21, 34 and 55 the lowest energy is 9, the next level is 121, and the couplings span 126 to 3,740. The largest coupling is 3,740, so scaling it to 1 makes the smallest 0.034 and the gap of 112 becomes about 0.030. There are 21 couplings among seven spins, so if each is off by an absolute amount e, an energy can shift by at most 21 e. That worst case reaches the gap when e is about 0.0014, which is one part in 700 of the largest coupling. A device that cannot resolve better than that could, in the worst case, confuse the best split with the next one. This is my own calculation from the lab's numbers. It is a worst-case bound, and real errors rarely all line up.",
        ],
        table: "partition",
      },
      {
        h: "Connectivity and embedding",
        p: [
          "A model with a coupling between every pair of spins, such as number partitioning, is called fully connected. Devices usually connect each qubit to a few others. To run a fully connected model, a logical spin is represented by a chain of several physical qubits that are strongly coupled to agree with one another. Each logical coupling is placed on some link between two chains. Choi calls this a minor embedding of the problem graph in the hardware graph, and treats choosing the chain couplings and fields as a separate parameter setting problem. A chain costs several qubits, so the largest fully connected problem a device can hold is much smaller than its qubit count, and Lucas notes that embedding complete graphs on the Chimera hardware graph is inefficient. This page does not quantify the overhead.",
          "Chains add their own problems. The coupling holding a chain together must be strong enough that the qubits agree, but a strong coupling is a large coefficient, which uses up the available range and shrinks everything else after scaling. This is exactly the same trade-off as the penalty weight in the fourth guide, and it has the same cause: a rule, here that the chain agrees, is enforced by an energy cost. A chain that breaks, with its qubits disagreeing, produces a result that does not correspond to any assignment of the original problem, and software has to repair it by majority vote or discard it.",
        ],
      },
      {
        h: "Worked example: the cost of density",
        p: [
          "Count the couplings. A fully connected model on n spins has n(n − 1)/2 of them. For the seven-number partition set, that is 21. Seven physical qubits with four neighbours each provide at most 7 × 4 / 2 = 14 links, fewer than the 21 the model needs, so at least some spins must be represented by chains of two or more qubits. The exact number depends on the layout and is found by an embedding program, which the lab does not include. The general point is the counting: dense models need more hardware links than a sparse device provides per qubit, so chains are unavoidable.",
          "Compare the sparse alternative. A chain of n spins with each coupled to its neighbour has n − 1 couplings, which needs no embedding on a device with a chain layout. This is why the structure of the problem matters more than its size, and why a benchmark that picks problems matching the hardware graph can look much better than one built from a realistic fully connected problem.",
        ],
      },
      {
        h: "What the lab does not model",
        p: [
          "The lab treats the Ising model as exact. It does not round coefficients, embed, simulate noise or model any device. The Quantum Annealing Lab has a guide on real hardware, noise and embedding. The numbers here are only the ratios and the counts that those effects depend on.",
          "Reading about devices, look for three things: how many distinct coefficient levels the hardware can set, how the reported problem size counts chains, and whether the benchmark used problems that match the hardware graph or problems with a natural structure.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Counting the qubits of a device as the problem size. The usable size is smaller after chains.",
          "Choosing a very large penalty or chain strength to be safe, which uses up the coefficient range.",
          "Treating the coefficient ratio as a precise threshold. It is a rough indicator.",
          "Comparing a hardware-graph problem with a dense one and drawing a general conclusion.",
          "Ignoring chain breaks when counting successes.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Number partitioning tab, read the range of coupling sizes for each set", href: "/ising-qubo-lab" },
      { label: "Quantum Annealing Lab: guide on hardware, noise and embedding", href: "/quantum-annealing-lab#real-hardware-noise-and-embedding" },
      { label: "Guide: Constraints and penalty weights", href: "/ising-qubo-lab#constraints-and-penalty-weights" },
    ],
    faq: [
      { q: "What is a minor embedding?", a: "A mapping from a logical problem graph to a hardware graph in which each logical node becomes a connected chain of physical qubits. Choi's 2008 paper gives the definition and treats setting the chain strengths as a separate problem." },
      { q: "Why not set every chain very strong?", a: "A strong chain coupling is a large coefficient, so after scaling the other coefficients shrink and may fall below the device's precision." },
      { q: "Is the ratio of coefficients a hard limit?", a: "No. It is a proxy. What matters is whether the energy gaps that separate the answer from the alternatives survive rounding." },
      { q: "Does a gate-model device have the same limits?", a: "Different ones. Coupling between distant qubits costs extra gates, and precision limits show up as gate errors. The idea that structure matters carries over." },
      { q: "Where can I find device numbers?", a: "In the manufacturers' current documentation. They change, and I do not give them here." },
    ],
    related: ["number-partitioning-as-an-ising-model", "constraints-and-penalty-weights", "heuristics-greedy-descent-and-annealing"],
  },
  {
    slug: "reproduce-the-ising-and-qubo-lab-in-python",
    title: "Reproduce the Ising and QUBO lab in Python",
    summary: "A short NumPy script that converts a QUBO to an Ising model, partitions numbers, finds the smallest penalty weight and runs simulated annealing, with the real output of one run printed and explained.",
    minutes: 9,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script below uses only NumPy and the standard library. It does four things in order. It converts the three-bit QUBO from the first guide to an Ising model and checks the two energies on all eight assignments. It finds the smallest difference for the numbers 4, 5, 6, 7 and 8. It looks for the lowest-energy choice of three items out of six at several penalty weights. And it builds a random ten-spin Ising model, finds the exact minimum, counts the local minima and measures how often simulated annealing finds the minimum.",
          "I ran the script exactly as printed here and copied its output without editing. The sections below compare each printed line with the lab and with the hand calculations in the earlier guides. The random part uses NumPy's default generator with a fixed seed, so you should see the same numbers with the same NumPy version, and a slightly different count for the annealing lines with another version, since generator streams can change between releases. The annealing code was written separately from the TypeScript in the lab, with its own random generator, which is why the rates differ a little from the lab's table.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "ising_demo.py", code: DEMO }],
      },
      {
        h: "What I got",
        code: [{ title: "Output, NumPy 2.5.3, run again on 15 December 2026", code: OUT }],
        p: [
          "The first two lines show the fields −0.25, −0.5 and −0.25 and an offset of −2, the same numbers as the hand calculation in the second guide, and a largest energy mismatch of exactly 0 over all eight assignments. The partition line shows a smallest difference of 0 and an energy of 0 for 4, 5, 6, 7 and 8, as the lab reports. The penalty lines show five items at lambda = 0.5 with value 29, four items at 2 and 4.95 with value 26, and three items at 5.05 and 10 with value 21. This is the pattern of the penalty table, with the switch between 4.95 and 5.05 that the hand argument predicted.",
          "The last four lines are the random ten-spin model. The exact minimum is −14.7023 and 2 assignments reach it, a state and its mirror. There are 6 single-flip local minima. Annealing with 10 sweeps found the minimum in 168 of 200 runs, and with 100 sweeps in 200 of 200. For comparison, the lab's average over 20 random ten-spin instances is 75 percent at 10 sweeps and 99 percent at 100, so this one instance is a little easier than average at 10 sweeps. That is ordinary variation between instances, not a discrepancy.",
        ],
      },
      {
        h: "How each part of the script works",
        p: [
          "The conversion uses the three formulas from the second guide directly. The array J holds the upper triangle of Q divided by 4. The fields start as half the diagonal, and adding the row sums and the column sums of J gives every spin the contribution of each partner, once from each side of the triangle. The offset is half the sum of the diagonal plus a quarter of the sum above it. The loop then compares the two energies on every assignment, using s = 2x − 1, so that a bit of 1 is a spin of plus one.",
          "The partitioning part tries every sign vector and keeps the smallest absolute difference. It does not use the Ising form at all, and that is deliberate: it gives an answer that does not depend on the expansion of the square, so the lab's Ising energy can be checked against it. The penalty part computes the energy as minus the value of the chosen items plus lambda times the squared miscount, which is the formula in the fourth guide before it is expanded into a matrix, so it avoids repeating any error in the expansion. The loop keeps a candidate only when its energy is lower by more than a small tolerance, so ties do not flip the answer back and forth.",
          "The random part builds the energy of all 1,024 states at once with an einsum, and finds the local minima by computing the energy change of every possible single flip for every state, then keeping the states where none is negative. The annealing function is the same algorithm as the lab's: sweeps of every spin, the Metropolis rule, and a geometric ladder from 3 to 0.05. It records the lowest energy it ever sees rather than the final state, which is a small difference from reporting the end state.",
        ],
      },
      {
        h: "Checks you can run",
        p: [
          "Change the seed to 2, 3 and 4 and rerun the last part. The exact minimum changes, the count of local minima changes, and the annealing success at 10 sweeps moves around the lab's average. Those variants are left for you; only seed 1 is quoted on this page. If your minimum count is always 2, check that you are using a model with no fields. With fields added the mirror symmetry is broken and the count can be 1.",
          "Replace the numbers 4, 5, 6, 7, 8 by 7, 9, 13, 21, 34, 55 in the partition part. You should find a smallest difference of 3 and a lowest energy of 9, matching the table in the third guide. The check guide's second script runs all four sets through a Qiskit operator and confirms those values.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Fold a symmetric QUBO matrix into the upper triangle before converting, with Q = np.triu(Q) + np.tril(Q, -1).T, to avoid counting each pair twice.",
          "Add a second constraint with its own weight and check which pair of weights gives a legal minimum.",
          "Time the exhaustive search for n = 14, 16, 18 and 20 and note where it stops being practical on your machine.",
          "Write a restart loop around the annealing and compare three short runs with one long run, as in the sixth guide.",
          "Replace the Gaussian couplings with a chain or a tree and see how the local-minimum count changes.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing annealing results from different random generators and treating small differences as errors.",
          "Forgetting that the exhaustive minimum is only available for small n. The script cannot tell you whether annealing found the minimum for n = 40.",
          "Reading the annealing success rate for one instance as a general property of the method.",
          "Using the Gaussian model and concluding that all Ising problems are this easy.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare the first lines of output with the QUBO and Ising tab", href: "/ising-qubo-lab" },
      { label: "Lab: compare the penalty lines with the Constraints tab", href: "/ising-qubo-lab" },
      { label: "Guide: Heuristics, greedy descent and annealing", href: "/ising-qubo-lab#heuristics-greedy-descent-and-annealing" },
    ],
    faq: [
      { q: "Do I need anything besides NumPy?", a: "No. The script uses itertools from the standard library and NumPy." },
      { q: "How long does it take?", a: "A few seconds on an ordinary computer. The annealing part takes most of the time." },
      { q: "Will I get the same numbers?", a: "The first lines, yes, since they are exact. The annealing counts depend on the NumPy version and its generator." },
      { q: "Why does it differ from the lab's table?", a: "The script uses one instance and 200 runs, the table averages over 20 instances and 20 starts each, and the two use different random generators." },
      { q: "Can I use the code for larger problems?", a: "The exhaustive parts double in cost with each added spin, so they stop being practical around 22 to 25 spins. The annealing part scales much better but cannot verify its own answer." },
    ],
    related: ["heuristics-greedy-descent-and-annealing", "constraints-and-penalty-weights", "converting-between-qubo-and-ising"],
  },
  {
    slug: "check-the-ising-and-qubo-lab",
    title: "Check the Ising and QUBO lab in Python and Qiskit",
    summary: "Three more checks with their real output: the lab's own functions run outside the browser, every lab problem rebuilt as a Qiskit Pauli operator, an independent repeat of the heuristic table, the easy-hard transition of random number partitioning and three rules for the penalty weight.",
    minutes: 11,
    sections: [
      {
        h: "What is checked",
        p: [
          "The previous guide gives a short NumPy script and its output. This guide adds three more runs, made on 15 December 2026 with Node 22, Qiskit 2.6.3 and NumPy 2.5.3. The first runs the lab's own TypeScript functions and prints every number the tables and guides quote, so you can see that the text matches the code. The second rebuilds each problem as a Qiskit operator, a route that shares no code with the lab, and repeats the heuristic table with new instances and a different random generator. The third tests two claims from the literature on this page's own small problems: the transition in random number partitioning, and the rules for the penalty weight.",
          "The NumPy script of the previous guide was also run again on the same day. Its output was identical, line for line, to the output printed there.",
        ],
      },
      {
        h: "Check 0: the lab's own functions",
        p: [
          "This script compiles lib/quantum/ising.ts with the TypeScript compiler and calls the same functions that draw the lab's tables. It prints the Ising form of the three-bit QUBO and both energies on all eight assignments, converts the Ising form back to the original matrix, prints the partition table, the smallest working penalty of 5 and the penalty table, and runs the heuristic trial for 6 to 16 spins. It is a check that the guides quote what the lab computes, not an independent test of the lab.",
          "Two numbers in it are worth reading closely. The coefficient range of the penalty problem is 16.0 at lambda = 0.5, falls to 4.0 between 2 and 5.05, and then grows again, to 15.0 at lambda = 30. So a weight just above the smallest working value is also the one that asks least of the hardware. And the local-minimum counts roughly double for every four extra spins, from 3.7 at 6 spins to 25.4 at 16.",
        ],
        code: [{ title: "lab.mjs (Node, run from the repository root)", code: CHECK_LAB }, { title: "Output", code: CHECK_LAB_OUT }],
      },
      {
        h: "Check 1: every problem as a Qiskit operator",
        p: [
          "Quantum software takes an Ising problem as a sum of Pauli Z operators. The script writes each QUBO term with x = (1 − z)/2, because Qiskit's Z has the value +1 on the state 0 and −1 on the state 1, builds a SparsePauliOp, and compares its diagonal with the energy computed directly from the QUBO matrix on every basis state. For the three-bit example the largest mismatch is exactly 0. The fields come out as +0.25, +0.5 and +0.25, the opposite sign of the lab's −0.25, −0.5 and −0.25, because Qiskit's z is −s in the lab's convention. The couplings 0.75 and 0.25 and the offset −2 are the same. This sign flip is the most common source of a wrong answer when a QUBO is moved between tools.",
          "Number partitioning is built the way Lucas writes it, as the square of the sum Σ aᵢzᵢ, and Qiskit expands the square itself. For all four sets of the lab, the lowest diagonal entry equals the square of the smallest difference found by trying every split, and the number of states that reach it, 2, 10, 4 and 2, equals the lab's count. The choose-3-of-6 problem gives the same chosen count, total value and energy as the direct formula at every penalty weight tested.",
          "The last part repeats the lab's heuristic table with its own code and NumPy's generator. The rates agree within the scatter of 400 runs from 20 instances: at 10 spins greedy descent finds the minimum in 50.5 percent of runs against the lab's 48.0, annealing with 10 sweeps in 77.0 against 75.3, and with 100 sweeps in 98.5 against 99.0. The local-minimum counts agree less closely, 10.9 against 12.3 at 12 spins, because they depend on which 20 instances were drawn.",
        ],
        code: [{ title: "c2.py", code: CHECK2 }, { title: "Output", code: CHECK2_OUT }],
      },
      {
        h: "Check 2: the transition and the penalty rules",
        p: [
          "Mertens gives the critical value of random number partitioning as κ_c = 1 − log₂(N)/(2N) − log₂(π/6)/(2N), where κ is the number of bits per number divided by N. For N = 16 that is 0.904. The script draws 300 random instances at each bit length and asks whether the best split has a difference of 0, or 1 when the total is odd. With 10 bits or fewer every instance has a perfect split. With 12 bits 95 percent do, with 14 bits 60 percent, with 16 bits 22 percent and with 20 bits 1 percent. The fall happens around κ = 0.9, as the formula says. At this size the transition is smeared over a few bits; it sharpens as N grows.",
          "For the penalty weight the script scans lambda in steps of 0.05. The lowest legal minimum appears at 5.0, where a legal and an illegal choice have the same energy and the result depends on which one the search meets first, and every weight above it up to 40 works. A bound of the kind Lucas uses, the largest single value, 8, works. So does the starting range of Glover, Kochenberger and Du, 75 to 150 percent of the best objective of 21, which is 15.75 to 31.5. The QUBO coefficients grow with lambda, from about 10 to 33 just above the threshold to 63 to 166 at lambda = 31.5. Their ratio happens to stay near 3 here, but the absolute size matters on a device that rescales every coefficient into a fixed range.",
        ],
        code: [{ title: "c3.py", code: CHECK3 }, { title: "Output", code: CHECK3_OUT }],
      },
      {
        h: "What these checks do not cover",
        list: [
          "No quantum annealer or QAOA circuit was run. The Qiskit check builds operators and reads their diagonal; it does not simulate any dynamics.",
          "No embedding on a hardware graph. The page states only what Choi and Lucas say about it.",
          "No problem larger than 16 spins, so nothing here says how the heuristics scale beyond that.",
          "The transition test uses one size, N = 16, and 300 instances per point.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: QUBO and Ising tab, compare the fields with the Qiskit signs", href: "/ising-qubo-lab" },
      { label: "Lab: Constraints as penalties tab, set lambda to 8 and to 16", href: "/ising-qubo-lab" },
      { label: "Quantum Annealing Lab", href: "/quantum-annealing-lab" },
    ],
    faq: [
      { q: "Does Qiskit agree with the lab?", a: "Yes. Every problem built as a Qiskit operator has exactly the energies the lab computes, once the sign convention is taken into account." },
      { q: "Why are the Qiskit fields the opposite sign?", a: "Qiskit's Z is +1 on the state 0, so z = 1 − 2x, while the lab uses s = 2x − 1. The two differ by a sign, which flips the fields and leaves the couplings unchanged." },
      { q: "Was the transition in number partitioning observed?", a: "Yes, at N = 16 the share of instances with a perfect split falls from 95 percent at 12 bits to 22 percent at 16 bits, around Mertens' critical value of 0.904." },
      { q: "Does the Glover rule for the penalty work here?", a: "Yes. 75 to 150 percent of the objective, 15.75 to 31.5, is well above the smallest working weight of 5." },
      { q: "Did the independent heuristic run match the table?", a: "Within a few percentage points at every size from 6 to 16, which is the scatter expected from 400 runs on 20 random instances." },
    ],
    related: ["reproduce-the-ising-and-qubo-lab-in-python", "constraints-and-penalty-weights", "what-the-papers-say-about-qubo-and-ising"],
  },
  {
    slug: "what-the-papers-say-about-qubo-and-ising",
    title: "What the papers say about QUBO and Ising models",
    summary: "The sources behind this lab, in the order the ideas appeared: Barahona on hardness, Kirkpatrick on simulated annealing, Dürr and Høyer on quantum minimum finding, Kadowaki and Nishimori on quantum annealing, Mertens on number partitioning, Choi on embedding, Lucas on Ising formulations, QAOA and the Glover tutorial.",
    minutes: 9,
    sections: [
      {
        h: "How this list was made",
        p: [
          "Each source below was opened for this page on 15 December 2026, through arXiv, the publisher's abstract page or a posted copy. Each entry says how much was read, what the source states and what the lab uses from it.",
        ],
      },
      {
        h: "1982: Barahona on the complexity of spin glasses",
        p: [
          "Barahona's paper in the Journal of Physics A studies finding a ground state and computing the partition function of an Ising spin glass. Its abstract states that on a finite two-dimensional lattice both can be done in a number of steps bounded by a polynomial in the size of the lattice, and that both become NP-hard for a two-dimensional lattice in a magnetic field and for three dimensions. Only the abstract was read. The lab uses it for the statement that structure decides whether a ground state is easy or hard.",
        ],
      },
      {
        h: "1983: Kirkpatrick, Gelatt and Vecchi on simulated annealing",
        p: [
          "The Science paper builds an optimisation method from the Metropolis simulation of atoms in contact with a heat bath at temperature T. It observes that iterative improvement, accepting only downhill moves, usually gets stuck in a local optimum, while at a nonzero temperature a move out of it is always possible. The examples are the placement of 98 chips on a ceramic module of the IBM 3081, the wiring of that module and travelling salesman problems with several thousand cities. The lab's annealing tab is a direct small-scale version of the method.",
        ],
      },
      {
        h: "1996: Dürr and Høyer on quantum minimum finding",
        p: [
          "Dürr and Høyer give a quantum algorithm that finds the index of the smallest entry of a table of size N in time O(c√N) with probability at least 1 − 1/2^c. Applied to the 2^n assignments of an Ising model, that is about 2^(n/2) energy evaluations: a quadratic saving, and still exponential in n. Lucas states the same speedup for unstructured search, citing Nielsen and Chuang.",
        ],
      },
      {
        h: "1998: Kadowaki and Nishimori on quantum annealing",
        p: [
          "Kadowaki and Nishimori replace the thermal fluctuations of simulated annealing with quantum fluctuations from a transverse field that is reduced over time, and aim to end in the ground state of the Ising part of the Hamiltonian. They solved the time-dependent Schrödinger equation numerically for small systems and report that, with the same schedule, quantum annealing reached the ground state with much larger probability than the thermal method in almost all cases. Only the abstract was read. The lab itself is classical; the Quantum Annealing Lab simulates this idea.",
        ],
      },
      {
        h: "2003: Mertens on number partitioning",
        p: [
          "Mertens calls number partitioning the easiest hard problem. It is one of Garey and Johnson's six basic NP-hard problems, yet simple enough for rigorous results on random instances. With N numbers of κN random bits each, there is a transition at κ_c = 1 − log₂(N)/(2N) − log₂(π/6)/(2N): below it, exponentially many perfect partitions; above it, typically none, and the problem is hard. The review also treats the Karmarkar–Karp differencing method, and estimates that it finds a perfect partition only below a much smaller threshold, about α·log²N/(N·ln 2) with α ≈ 0.72, so even much of the easy phase is out of its reach. The check guide reproduces the transition at N = 16.",
        ],
      },
      {
        h: "2008: Choi on minor embedding",
        p: [
          "Choi splits the task of running a QUBO on an annealer into two problems. The embedding problem is to find a minor embedding of the problem graph in the hardware graph, where each logical variable becomes a connected group of qubits. The parameter setting problem is to choose the qubit biases and coupler strengths so that the embedded problem has the right ground state. Only the abstract was read. The hardware guide uses the definition and gives no overhead figures.",
        ],
      },
      {
        h: "2014: Lucas on Ising formulations",
        p: [
          "Lucas writes Ising energies for Karp's 21 NP-complete problems and many NP-hard ones, from number partitioning and graph colouring to the travelling salesman. Number partitioning is H = A(Σ nᵢsᵢ)², which is zero exactly when a perfect split exists and has a twofold degeneracy that fixing one spin removes. For constrained problems he gives explicit conditions on the weights, such as 0 < B·max(c) < A for knapsack. He notes that the hardware of the time could set couplings only to the values 1 to 16 and that embedding complete graphs on its Chimera graph is inefficient. The lab's partitioning and penalty tabs follow his formulations.",
        ],
      },
      {
        h: "2014: QAOA",
        p: [
          "Farhi, Goldstone and Gutmann introduce the quantum approximate optimisation algorithm for combinatorial problems. It depends on an integer p, the approximation improves as p grows, and the circuit depth grows linearly with p times at most the number of constraints. The objective it takes is an Ising energy, which is why the encoding in this lab comes first.",
        ],
      },
      {
        h: "2018 to 2019: the Glover tutorial",
        p: [
          "Glover, Kochenberger and Du wrote a tutorial on modelling with QUBO, y = xᵀQx. Equality constraints become a quadratic penalty P(Ax − b)ᵀ(Ax − b), and a constraint such as xᵢ + xⱼ ≤ 1 becomes P·xᵢxⱼ. For the weight they suggest starting at 75 to 150 percent of an estimate of the objective, and they warn that a weight that is too large hampers the search while one that is too small loses feasible solutions. Their number partitioning example splits 25, 7, 13, 31, 42, 17, 21 and 10 into two halves of 83.",
        ],
      },
      {
        h: "What the sources agree on",
        list: [
          "A QUBO and an Ising model are the same problem in two notations, and many NP-hard problems can be written in either.",
          "Finding the minimum is hard in general and easy for some structures, such as a planar lattice without a field.",
          "Rules become penalties, and the penalty weight must be large enough to make breaking the rule costly but no larger than needed.",
          "No method here, classical or quantum, removes the exponential cost of the hardest instances.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Number partitioning tab", href: "/ising-qubo-lab" },
      { label: "Lab: Finding the minimum tab, annealing sweeps", href: "/ising-qubo-lab" },
      { label: "VQE and QAOA Playground", href: "/vqe-qaoa-playground" },
    ],
    faq: [
      { q: "Who showed that Ising ground states are hard to find?", a: "Barahona, in 1982, for a two-dimensional lattice in a field and for three dimensions. Without a field, a planar lattice is solvable in polynomial time." },
      { q: "Where do the Ising forms of NP problems come from?", a: "Lucas's 2014 survey collects them for many problems, with conditions on the penalty weights." },
      { q: "How big should a penalty be?", a: "Large enough that breaking the rule never pays. Lucas gives bounds problem by problem, and the Glover tutorial suggests starting at 75 to 150 percent of an estimate of the objective." },
      { q: "Does quantum annealing beat simulated annealing?", a: "Kadowaki and Nishimori found higher success on small simulated systems with the same schedule. That is a 1998 result on small systems, not a general speedup." },
      { q: "Why is number partitioning called the easiest hard problem?", a: "Because it is NP-hard yet simple enough that its random version can be analysed rigorously, including the easy-hard transition." },
    ],
    related: ["what-qubo-and-ising-models-are", "constraints-and-penalty-weights", "check-the-ising-and-qubo-lab"],
  },
];
