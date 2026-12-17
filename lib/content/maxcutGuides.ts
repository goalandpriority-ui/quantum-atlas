import type { Reference } from "@/lib/content/gatesGuide";

export const MAXCUT_REVIEWED = "15 December 2026";

export type McSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "graph" | "classical" | "qaoa" | "samples";
};

export type McGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: McSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "M. X. Goemans and D. P. Williamson, “Improved approximation algorithms for maximum cut and satisfiability problems using semidefinite programming”, Journal of the ACM 42(6), 1115–1145 (November 1995)", url: "https://math.mit.edu/~goemans/PAPERS/maxcut-jacm.pdf", note: "Read (author's copy). Used for the guarantee that the expected cut is at least 0.87856 times the best, the constant defined as the minimum of 2θ/(π(1 − cos θ)) and reached near θ = 2.331122, the random hyperplane rounding, the remark that Max-Cut is one of Karp's original NP-complete problems, the remark that it is solvable in polynomial time on planar graphs (citing Orlova and Dorfman, 1972, and Hadlock, 1975, which I did not open), and the note that flipping a fair coin for each node is the older one-half method." },
  { label: "R. M. Karp, “Reducibility among combinatorial problems”, in Complexity of Computer Computations, eds. R. E. Miller, J. W. Thatcher and J. D. Bohlinger, Plenum Press (1972)", url: "https://link.springer.com/doi/10.1007/978-1-4684-2001-2_9", note: "Only the publisher's page and abstract were opened; the abstract does not list the problems. The statement that Max-Cut is on Karp's list is taken from the Goemans–Williamson paper above." },
  { label: "J. Håstad, “Some optimal inapproximability results”, Journal of the ACM 48(4), 798–859 (July 2001)", url: "https://www.csc.kth.se/~johanh/optimalinap.pdf", note: "Read the first 100,000 characters of the author's copy; the journal details are from the copy at cs.umd.edu. Used for the Max-Cut row of the summary table, a hardness factor of 17/16 − ε (the previous bound was 72/71), which in the ratio form used on this page means no polynomial-time method can guarantee more than about 16/17 ≈ 0.941 of the best cut unless P equals NP. The section on Max-Cut itself lies beyond the part I read." },
  { label: "S. Khot, G. Kindler, E. Mossel and R. O'Donnell, “Optimal inapproximability results for MAX-CUT and other 2-variable CSPs?”, ECCC report TR05-101 (2005)", url: "https://eccc.weizmann.ac.il/report/2005/101", note: "Abstract read. Used for the reduction from the Unique Games problem to approximating Max-Cut, which implies that if the Unique Games Conjecture holds, the Goemans–Williamson ratio of about 0.878567 is the best a polynomial-time method can guarantee. The page notes that the Majority Is Stablest theorem the reduction relies on was later proved." },
  { label: "E. Farhi, J. Goldstone and S. Gutmann, “A quantum approximate optimization algorithm”, arXiv:1411.4028 (2014)", url: "https://arxiv.org/abs/1411.4028", note: "Read (ar5iv rendering). Used for the definition of QAOA, the statement that the best value cannot fall as layers are added and tends to the maximum as the number of layers grows (an adiabatic argument, with the paper's own warning that the number of layers may need to be very large), the ring values n(2p + 1)/(2p + 2) obtained from numerical optimisation for p = 1 to 6, the guarantee that one layer on three-regular graphs gives at least 0.6924 of the best cut, and the sampling estimates for finding a good string." },
  { label: "Z. Wang, S. Hadfield, Z. Jiang and E. G. Rieffel, “Quantum approximate optimization algorithm for MaxCut: a fermionic view”, Physical Review A 97, 022304 (2018), arXiv:1706.02998", url: "https://arxiv.org/abs/1706.02998", note: "Read (abstract page and ar5iv rendering). Used for Theorem 1, the one-layer expectation of an edge on any graph including the term for triangles, its triangle-free and regular forms (Eq. 15 and 16, which give 0.692 for three-regular triangle-free graphs and 0.75 for rings), and the statement that the ring value (2p + 1)/(2p + 2) was conjectured by Farhi et al., holds when the ring has at least 2p + 2 nodes, matches numerics for p up to 10, and was still unproved when the paper was written. Later work on a proof was not checked." },
  { label: "M. B. Hastings, “Classical and quantum bounded depth approximation algorithms”, arXiv:1905.07047 (2019)", url: "https://arxiv.org/abs/1905.07047", note: "Abstract read (ar5iv rendering). Used for the result that a single step of a local classical algorithm beats one-layer QAOA on all triangle-free Max-Cut instances, with existing threshold algorithms already doing so for all but a few degrees (the text names 3, 4, 6 and 11) and modified classical algorithms covering those." },
  { label: "A. Lucas, “Ising formulations of many NP problems”, Frontiers in Physics 2, 5 (2014), arXiv:1302.5843", url: "https://arxiv.org/abs/1302.5843", note: "Read the abstract and the first 100,000 characters of the ar5iv rendering. Used for the edge term (1 − s_u s_v)/2, which the graph partitioning section uses to count edges between the two sides, and the remark that a negative coefficient on it maximises that number. The paper does not name Max-Cut in the part I read." },
  { label: "J. R. McClean, S. Boixo, V. N. Smelyanskiy, R. Babbush and H. Neven, “Barren plateaus in quantum neural network training landscapes”, Nature Communications 9, 4812 (2018)", url: "https://arxiv.org/abs/1803.11173", note: "Abstract read. Used for the result that for a broad class of randomly initialised parameterised circuits, the chance of a non-negligible gradient is exponentially small in the number of qubits. The abstract does not mention QAOA, so I do not claim the result applies to it." },
  { label: "F. G. S. L. Brandão, M. Broughton, E. Farhi, S. Gutmann and H. Neven, “For fixed control parameters the quantum approximate optimization algorithm's objective function value concentrates for typical instances”, arXiv:1812.04170 (2018)", url: "https://arxiv.org/abs/1812.04170", note: "Abstract read. Used for the proof, for low depth and Max-Cut on large three-regular graphs, that the expected cut at fixed angles is nearly the same for typical instances, so angles found on one instance can be reused on another, and for the numerical observation that good angles at about 10 bits also work at about 24." },
  { label: "L. Trevisan, “Max cut and the smallest eigenvalue”, arXiv:0806.1978 (2008)", url: "https://arxiv.org/abs/0806.1978", note: "Abstract read. Used for a spectral method, built on the smallest eigenvalue of the adjacency matrix and applied repeatedly, with a guaranteed ratio of 0.531 in about n² time." },
]
const DEMO = `import itertools
import numpy as np
from scipy.optimize import minimize

def cube_edges():
    return [(i, i ^ (1 << b)) for i in range(8) for b in range(3) if i < i ^ (1 << b)]

def cut_table(n, edges):
    t = np.zeros(1 << n)
    for k in range(1 << n):
        t[k] = sum(((k >> i) ^ (k >> j)) & 1 for i, j in edges)
    return t

def qaoa_probs(n, t, gammas, betas):
    N = 1 << n
    psi = np.ones(N, complex) / np.sqrt(N)
    for g, b in zip(gammas, betas):
        psi = np.exp(-1j * g * t) * psi
        c, s = np.cos(b), np.sin(b)
        U = np.array([[c, -1j * s], [-1j * s, c]])
        psi = psi.reshape([2] * n)
        for ax in range(n):
            psi = np.moveaxis(np.tensordot(U, psi, axes=([1], [ax])), 0, ax)
        psi = psi.reshape(N)
    return np.abs(psi) ** 2

def best_expected(n, t, layers, tries=30, seed=0):
    rng = np.random.default_rng(seed)
    best = -1.0
    for _ in range(tries):
        x0 = np.concatenate([rng.uniform(0, np.pi, layers), rng.uniform(0, np.pi / 2, layers)])
        f = lambda x: -(qaoa_probs(n, t, x[:layers], x[layers:]) * t).sum()
        r = minimize(f, x0, method="Nelder-Mead", options={"xatol": 1e-6, "fatol": 1e-10, "maxiter": 2000})
        best = max(best, -r.fun)
    return best

graphs = {
    "ring of 6": (6, [(i, (i + 1) % 6) for i in range(6)]),
    "cube": (8, cube_edges()),
}
for name, (n, edges) in graphs.items():
    t = cut_table(n, edges)
    m = len(edges)
    best = t.max()
    # Max-Cut as an Ising energy: E(s) = sum over edges of s_i s_j = m - 2 * cut
    worst = 0.0
    for k in range(1 << n):
        s = np.array([1 - 2 * ((k >> i) & 1) for i in range(n)])
        e = sum(s[i] * s[j] for i, j in edges)
        worst = max(worst, abs(e - (m - 2 * t[k])))
    print(name, "edges", m, "best cut", int(best), "random split", m / 2, "Ising check", worst)
    for layers in (1, 2):
        e = best_expected(n, t, layers)
        print("  QAOA layers", layers, "best expected cut", round(e, 4), "ratio", round(e / best, 4))`;

const OUT = `ring of 6 edges 6 best cut 6 random split 3.0 Ising check 0.0
  QAOA layers 1 best expected cut 4.5 ratio 0.75
  QAOA layers 2 best expected cut 5.0 ratio 0.8333
cube edges 12 best cut 12 random split 6.0 Ising check 0.0
  QAOA layers 1 best expected cut 8.3094 ratio 0.6925
  QAOA layers 2 best expected cut 9.6953 ratio 0.8079`;

const CHECK_LAB = `// Run the lab's own TypeScript (transpiled) and print every value the max-cut guides quote.
import ts from "typescript";
import fs from "fs";
const src = fs.readFileSync("lib/quantum/maxcut.ts", "utf8");
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
fs.writeFileSync("./maxcut.mjs", js);
const M = await import("./maxcut.mjs");
const out = [];
for (const g of M.PRESET_GRAPHS()) {
  const s = M.summarize(g);
  const bk = [1, 3, 10].map((k) => [M.expectedBestOfK(s.q.du, k), M.expectedBestOfK(s.q.dq, k)]);
  console.log(\`\${g.name}: n \${g.n} m \${s.m} best \${s.best} count \${s.count} bip \${s.bip} random share \${(100 * s.m / 2 / s.best).toFixed(1)}%\`);
  console.log(\`   greedy avg \${s.heur.greedy.toFixed(3)} (\${(100 * s.heur.greedy / s.best).toFixed(1)}%) worst \${s.heur.greedyMin} | local avg \${s.heur.local.toFixed(3)} (\${(100 * s.heur.local / s.best).toFixed(1)}%) worst \${s.heur.localMin}\`);
  console.log(\`   qaoa gamma \${s.q.gamma.toFixed(4)} beta \${s.q.beta.toFixed(4)} expected \${s.q.expected.toFixed(4)} ratio \${s.q.ratio.toFixed(4)} pOpt \${(100 * s.q.probOpt).toFixed(2)}%\`);
  console.log(\`   best-of-k random/qaoa: \` + bk.map(([a, b], i) => \`k=\${[1, 3, 10][i]} \${a.toFixed(3)}/\${b.toFixed(3)}\`).join("  "));
  out.push({ name: g.name, n: g.n, edges: g.edges, best: s.best, count: s.count, gamma: s.q.gamma, beta: s.q.beta, expected: s.q.expected, probOpt: s.q.probOpt, bk });
}
fs.writeFileSync("lab.json", JSON.stringify(out));`;

const CHECK_LAB_OUT = `Ring of 5: n 5 m 5 best 4 count 10 bip false random share 62.5%
   greedy avg 4.000 (100.0%) worst 4 | local avg 4.000 (100.0%) worst 4
   qaoa gamma 0.7540 beta 0.3770 expected 3.7451 ratio 0.9363 pOpt 87.63%
   best-of-k random/qaoa: k=1 2.500/3.745  k=3 3.350/3.996  k=10 3.953/4.000
Ring of 6: n 6 m 6 best 6 count 2 bip true random share 50.0%
   greedy avg 5.255 (87.6%) worst 4 | local avg 5.045 (84.1%) worst 4
   qaoa gamma 0.7540 beta 0.3770 expected 4.4941 ratio 0.7490 pOpt 27.53%
   best-of-k random/qaoa: k=1 3.000/4.494  k=3 3.932/5.239  k=10 4.542/5.920
Two triangles joined by an edge: n 6 m 7 best 5 count 18 bip false random share 70.0%
   greedy avg 5.000 (100.0%) worst 5 | local avg 4.935 (98.7%) worst 4
   qaoa gamma 0.6283 beta 0.3142 expected 4.6408 ratio 0.9282 pOpt 67.57%
   best-of-k random/qaoa: k=1 3.500/4.641  k=3 4.529/4.966  k=10 4.963/5.000
Complete graph on 5: n 5 m 10 best 6 count 20 bip false random share 83.3%
   greedy avg 6.000 (100.0%) worst 6 | local avg 6.000 (100.0%) worst 6
   qaoa gamma 2.7646 beta 1.3195 expected 5.8937 ratio 0.9823 pOpt 96.15%
   best-of-k random/qaoa: k=1 5.000/5.894  k=3 5.894/6.000  k=10 6.000/6.000
Cube: n 8 m 12 best 12 count 2 bip true random share 50.0%
   greedy avg 11.193 (93.3%) worst 8 | local avg 11.120 (92.7%) worst 8
   qaoa gamma 2.5133 beta 0.3770 expected 8.3037 ratio 0.6920 pOpt 18.12%
   best-of-k random/qaoa: k=1 6.000/8.304  k=3 7.426/9.920  k=10 8.609/11.547
Petersen graph: n 10 m 15 best 12 count 10 bip false random share 62.5%
   greedy avg 11.582 (96.5%) worst 10 | local avg 12.000 (100.0%) worst 12
   qaoa gamma 2.5133 beta 0.3770 expected 10.3796 ratio 0.8650 pOpt 16.57%
   best-of-k random/qaoa: k=1 7.500/10.380  k=3 9.140/11.332  k=10 10.443/11.836
Random graph, 8 nodes: n 8 m 14 best 10 count 18 bip false random share 70.0%
   greedy avg 9.807 (98.1%) worst 8 | local avg 9.895 (99.0%) worst 8
   qaoa gamma 0.5027 beta 0.3142 expected 8.7037 ratio 0.8704 pOpt 31.00%
   best-of-k random/qaoa: k=1 7.000/8.704  k=3 8.468/9.620  k=10 9.428/9.976`;

const CHECK_NUMPY = `# Independent NumPy check of the Max-Cut lab: exact best cuts, QAOA one layer at the lab's
# grid angles, best of k, the Wang-Hadfield-Jiang-Rieffel one-layer formula, local optima of the cube.
import json, math, itertools
import numpy as np
lab = json.load(open("lab.json"))   # values exported from the lab by lab.mjs

def table(n, edges):
    k = np.arange(1 << n)
    t = np.zeros(1 << n, dtype=int)
    for i, j in edges:
        t += ((k >> i) ^ (k >> j)) & 1
    return t

def state(n, t, gammas, betas):
    psi = np.full(1 << n, 1 / math.sqrt(1 << n), dtype=complex)
    for g, b in zip(gammas, betas):
        psi = psi * np.exp(-1j * g * t)
        U = np.array([[math.cos(b), -1j * math.sin(b)], [-1j * math.sin(b), math.cos(b)]])
        psi = psi.reshape([2] * n)
        for q in range(n):
            ax = n - 1 - q          # bit q of the index is axis n-1-q in C order
            psi = np.moveaxis(np.tensordot(U, psi, axes=([1], [ax])), 0, ax)
        psi = psi.reshape(-1)
    return psi

def best_of_k(dist, k):
    F = np.cumsum(dist); F = np.minimum(F, 1)
    Fk = F ** k
    return float(np.sum(np.arange(len(dist)) * np.diff(np.concatenate([[0.0], Fk]))))

def wang_edge(edges, n, u, v, g, b):
    adj = [set() for _ in range(n)]
    for i, j in edges: adj[i].add(j); adj[j].add(i)
    d, e = len(adj[u]) - 1, len(adj[v]) - 1
    f = len(adj[u] & adj[v])
    return (0.5 + 0.25 * math.sin(4 * b) * math.sin(g) * (math.cos(g) ** d + math.cos(g) ** e)
            - 0.25 * math.sin(2 * b) ** 2 * math.cos(g) ** (d + e - 2 * f) * (1 - math.cos(2 * g) ** f))

worst = 0.0; wworst = 0.0
rng = np.random.default_rng(7)
for G in lab:
    n, edges = G["n"], [tuple(e) for e in G["edges"]]
    t = table(n, edges); m = len(edges)
    best = t.max(); count = int((t == best).sum())
    p = np.abs(state(n, t, [G["gamma"]], [G["beta"]])) ** 2
    exp = float(p @ t); popt = float(p[t == best].sum())
    dq = np.bincount(t, weights=p, minlength=m + 1); du = np.bincount(t, minlength=m + 1) / len(t)
    bk = [[best_of_k(du, k), best_of_k(dq, k)] for k in (1, 3, 10)]
    diffs = [abs(exp - G["expected"]), abs(popt - G["probOpt"])] + [abs(a - b) for x, y in zip(bk, G["bk"]) for a, b in zip(x, y)]
    worst = max(worst, max(diffs))
    # Wang et al. Theorem 1 against the exact state, at 20 random angle pairs
    for _ in range(20):
        g, b = rng.uniform(0, math.pi), rng.uniform(0, math.pi / 2)
        pp = np.abs(state(n, t, [g], [b])) ** 2
        formula = sum(wang_edge(edges, n, u, v, g, b) for u, v in edges)
        wworst = max(wworst, abs(formula - float(pp @ t)))
    tri = sum(1 for a, b2, c in itertools.combinations(range(n), 3) if {(a, b2), (a, c), (b2, c)} <= set(map(tuple, map(sorted, edges))))
    k95 = lambda q: math.ceil(math.log(0.05) / math.log(1 - q))
    print(f"{G['name']}: best {best} count {count} triangles {tri} | QAOA exp {exp:.4f} pOpt {100*popt:.2f}% | samples for 95%: random {k95(count/len(t))} QAOA {k95(popt)}")
print("max difference from the lab over all values:", f"{worst:.1e}")
print("max difference, Wang et al. one-layer formula vs exact state (140 angle pairs, triangles included):", f"{wworst:.1e}")

# Continuous one-layer optimum on each graph (fine grid then local refine)
from scipy.optimize import minimize
for G in lab:
    n, edges = G["n"], [tuple(e) for e in G["edges"]]
    t = table(n, edges)
    f = lambda x: -float((np.abs(state(n, t, [x[0]], [x[1]])) ** 2) @ t)
    gs = [(f([a, b]), a, b) for a in np.linspace(0.01, math.pi - 0.01, 60) for b in np.linspace(0.01, math.pi / 2 - 0.01, 30)]
    v, a, b = min(gs)
    r = minimize(f, [a, b], method="Nelder-Mead", options={"xatol": 1e-9, "fatol": 1e-12})
    print(f"{G['name']}: one-layer optimum {-r.fun:.4f} (ratio {-r.fun/t.max():.4f}) at gamma {r.x[0]:.4f} beta {r.x[1]:.4f}; lab grid {G['expected']:.4f}")

# Cube: every split that local search cannot improve
cube = [tuple(e) for e in lab[4]["edges"]]
adj = [[] for _ in range(8)]
for i, j in cube: adj[i].append(j); adj[j].append(i)
t = table(8, cube); loc = {}
for k in range(256):
    ok = all(sum(((k >> v) ^ (k >> u)) & 1 for u in adj[v]) >= sum(1 - (((k >> v) ^ (k >> u)) & 1) for u in adj[v]) for v in range(8))
    if ok: loc[int(t[k])] = loc.get(int(t[k]), 0) + 1
print("cube local optima by cut value:", loc)
k = sum(1 << v for v in (2, 3, 4, 5)); print("split {2,3,4,5} cut:", t[k])
a = 2 / (3 * math.sqrt(3)); print("cube closed form per edge:", 0.5 + a / 2, "times 12:", 12 * (0.5 + a / 2))`;

const CHECK_NUMPY_OUT = `Ring of 5: best 4 count 10 triangles 0 | QAOA exp 3.7451 pOpt 87.63% | samples for 95%: random 8 QAOA 2
Ring of 6: best 6 count 2 triangles 0 | QAOA exp 4.4941 pOpt 27.53% | samples for 95%: random 95 QAOA 10
Two triangles joined by an edge: best 5 count 18 triangles 2 | QAOA exp 4.6408 pOpt 67.57% | samples for 95%: random 10 QAOA 3
Complete graph on 5: best 6 count 20 triangles 10 | QAOA exp 5.8937 pOpt 96.15% | samples for 95%: random 4 QAOA 1
Cube: best 12 count 2 triangles 0 | QAOA exp 8.3037 pOpt 18.12% | samples for 95%: random 382 QAOA 15
Petersen graph: best 12 count 10 triangles 0 | QAOA exp 10.3796 pOpt 16.57% | samples for 95%: random 306 QAOA 17
Random graph, 8 nodes: best 10 count 18 triangles 7 | QAOA exp 8.7037 pOpt 31.00% | samples for 95%: random 42 QAOA 9
max difference from the lab over all values: 3.3e-14
max difference, Wang et al. one-layer formula vs exact state (140 angle pairs, triangles included): 8.9e-15
Ring of 5: one-layer optimum 3.7500 (ratio 0.9375) at gamma 0.7854 beta 0.3927; lab grid 3.7451
Ring of 6: one-layer optimum 4.5000 (ratio 0.7500) at gamma 2.3562 beta 1.1781; lab grid 4.4941
Two triangles joined by an edge: one-layer optimum 4.6445 (ratio 0.9289) at gamma 0.5967 beta 0.3249; lab grid 4.6408
Complete graph on 5: one-layer optimum 5.9052 (ratio 0.9842) at gamma 2.7281 beta 1.3055; lab grid 5.8937
Cube: one-layer optimum 8.3094 (ratio 0.6925) at gamma 2.5261 beta 0.3927; lab grid 8.3037
Petersen graph: one-layer optimum 10.3868 (ratio 0.8656) at gamma 0.6155 beta 0.3927; lab grid 10.3796
Random graph, 8 nodes: one-layer optimum 8.7045 (ratio 0.8705) at gamma 0.4952 beta 0.3203; lab grid 8.7037
cube local optima by cut value: {8: 6, 12: 2}
split {2,3,4,5} cut: 8
cube closed form per edge: 0.6924500897298753 times 12: 8.309401076758505`;

const CHECK_LAYERS = `# More layers on rings and the cube, the Goemans-Williamson constant, and an independent
# re-implementation of greedy and local search (own random numbers, so only close agreement is expected).
import math, json
import numpy as np
from scipy.optimize import minimize, minimize_scalar
def table(n, edges):
    k = np.arange(1 << n)
    t = np.zeros(1 << n, dtype=int)
    for i, j in edges:
        t += ((k >> i) ^ (k >> j)) & 1
    return t

def state(n, t, gammas, betas):
    psi = np.full(1 << n, 1 / math.sqrt(1 << n), dtype=complex)
    for g, b in zip(gammas, betas):
        psi = psi * np.exp(-1j * g * t)
        U = np.array([[math.cos(b), -1j * math.sin(b)], [-1j * math.sin(b), math.cos(b)]])
        psi = psi.reshape([2] * n)
        for q in range(n):
            ax = n - 1 - q          # bit q of the index is axis n-1-q in C order
            psi = np.moveaxis(np.tensordot(U, psi, axes=([1], [ax])), 0, ax)
        psi = psi.reshape(-1)
    return psi


def best_expected(n, t, layers, tries, seed=0):
    rng = np.random.default_rng(seed); best = -1.0
    for _ in range(tries):
        x0 = np.concatenate([rng.uniform(0, math.pi, layers), rng.uniform(0, math.pi / 2, layers)])
        f = lambda x: -float((np.abs(state(n, t, x[:layers], x[layers:])) ** 2) @ t)
        r = minimize(f, x0, method="Nelder-Mead", options={"xatol": 1e-7, "fatol": 1e-11, "maxiter": 6000, "maxfev": 6000})
        best = max(best, -r.fun)
    return best

ring = lambda n: [(i, (i + 1) % n) for i in range(n)]
for n, ps in ((8, (1, 2, 3)), (6, (3,))):
    t = table(n, ring(n))
    for p in ps:
        e = best_expected(n, t, p, 40)
        print(f"ring of {n}, p={p}: best expected cut {e:.4f}, ratio {e/n:.4f}, (2p+1)/(2p+2) = {(2*p+1)/(2*p+2):.4f}")
cube = [(i, i ^ (1 << b)) for i in range(8) for b in range(3) if i < i ^ (1 << b)]
t = table(8, cube)
for tries in (30, 300):
    e = best_expected(8, t, 2, tries, seed=1)
    print(f"cube, p=2, {tries} starts: best expected cut {e:.4f}, ratio {e/12:.4f}")

r = minimize_scalar(lambda th: 2 * th / (math.pi * (1 - math.cos(th))), bounds=(0.5, math.pi), method="bounded", options={"xatol": 1e-12})
print(f"Goemans-Williamson constant: min of 2 theta/(pi(1-cos theta)) = {r.fun:.6f} at theta = {r.x:.6f}")

lab = json.load(open("lab.json"))   # graphs exported from the lab by lab.mjs
rng = np.random.default_rng(2026)
for G in lab:
    n, edges = G["n"], [tuple(e) for e in G["edges"]]
    adj = [[] for _ in range(n)]
    for i, j in edges: adj[i].append(j); adj[j].append(i)
    cut = lambda s: sum(s[i] != s[j] for i, j in edges)
    gr, ls = [], []
    for _ in range(4000):
        s = [-1] * n
        for v in rng.permutation(n):
            a = sum(s[u] == 0 for u in adj[v]); b = sum(s[u] == 1 for u in adj[v])
            s[v] = 1 if a >= b else 0
        gr.append(cut(s))
        s = list(rng.integers(0, 2, n)); moved = True
        while moved:
            moved = False
            for v in range(n):
                same = sum(s[u] == s[v] for u in adj[v])
                if same > len(adj[v]) - same: s[v] = 1 - s[v]; moved = True
        ls.append(cut(s))
    print(f"{G['name']}: greedy mean {np.mean(gr):.3f} worst {min(gr)} | local mean {np.mean(ls):.3f} worst {min(ls)}  (4000 runs)")`;

const CHECK_LAYERS_OUT = `ring of 8, p=1: best expected cut 6.0000, ratio 0.7500, (2p+1)/(2p+2) = 0.7500
ring of 8, p=2: best expected cut 6.6667, ratio 0.8333, (2p+1)/(2p+2) = 0.8333
ring of 8, p=3: best expected cut 7.0000, ratio 0.8750, (2p+1)/(2p+2) = 0.8750
ring of 6, p=3: best expected cut 6.0000, ratio 1.0000, (2p+1)/(2p+2) = 0.8750
cube, p=2, 30 starts: best expected cut 9.6953, ratio 0.8079
cube, p=2, 300 starts: best expected cut 9.6953, ratio 0.8079
Goemans-Williamson constant: min of 2 theta/(pi(1-cos theta)) = 0.878567 at theta = 2.331122
Ring of 5: greedy mean 4.000 worst 4 | local mean 4.000 worst 4  (4000 runs)
Ring of 6: greedy mean 5.324 worst 4 | local mean 4.997 worst 4  (4000 runs)
Two triangles joined by an edge: greedy mean 5.000 worst 5 | local mean 4.935 worst 4  (4000 runs)
Complete graph on 5: greedy mean 6.000 worst 6 | local mean 6.000 worst 6  (4000 runs)
Cube: greedy mean 11.209 worst 8 | local mean 11.260 worst 8  (4000 runs)
Petersen graph: greedy mean 11.607 worst 10 | local mean 12.000 worst 12  (4000 runs)
Random graph, 8 nodes: greedy mean 9.822 worst 8 | local mean 9.892 worst 8  (4000 runs)`;

const CHECK_QISKIT = `# Qiskit check: build the one-layer QAOA circuit gate by gate and compare its output
# probabilities with the lab's numbers; count gates before and after compiling.
import json, math
import numpy as np
import qiskit
from qiskit import QuantumCircuit, transpile
from qiskit.quantum_info import Statevector
from qiskit.transpiler import CouplingMap
print("qiskit", qiskit.__version__)
lab = json.load(open("lab.json"))   # values exported from the lab by lab.mjs

def qaoa(n, edges, gammas, betas):
    qc = QuantumCircuit(n)
    qc.h(range(n))
    for g, b in zip(gammas, betas):
        for i, j in edges:
            qc.rzz(-g, i, j)          # exp(-i g C) up to a global phase, C = sum (1 - Z_i Z_j)/2
        for q in range(n):
            qc.rx(2 * b, q)           # exp(-i b X) on every qubit
    return qc

worst = 0.0
for G in lab:
    n, edges = G["n"], [tuple(e) for e in G["edges"]]
    p = Statevector(qaoa(n, edges, [G["gamma"]], [G["beta"]])).probabilities()
    k = np.arange(1 << n); t = np.zeros(1 << n, int)
    for i, j in edges: t += ((k >> i) ^ (k >> j)) & 1
    e = float(p @ t); po = float(p[t == t.max()].sum())
    d = max(abs(e - G["expected"]), abs(po - G["probOpt"])); worst = max(worst, d)
    print(f"{G['name']}: Qiskit expected cut {e:.4f}, chance of a best cut {100*po:.2f}%  (lab {G['expected']:.4f}, {100*G['probOpt']:.2f}%)")
print(f"largest difference from the lab: {worst:.1e}")

cube = lab[4]; n, edges = cube["n"], [tuple(e) for e in cube["edges"]]
for layers in (1, 2):
    qc = qaoa(n, edges, [0.6] * layers, [0.4] * layers)
    print(f"cube, {layers} layer(s), as written: {dict(qc.count_ops())}")
    full = transpile(qc, basis_gates=["cx", "rz", "sx", "x"], optimization_level=1, seed_transpiler=1)
    print(f"   all-to-all, compiled to cx/rz/sx: two-qubit gates {full.count_ops().get('cx', 0)}, depth {full.depth()}")
    line = transpile(qc, basis_gates=["cx", "rz", "sx", "x"], coupling_map=CouplingMap.from_line(n), optimization_level=1, seed_transpiler=1)
    print(f"   qubits on a line, compiled: two-qubit gates {line.count_ops().get('cx', 0)}, depth {line.depth()}")`;

const CHECK_QISKIT_OUT = `qiskit 2.6.3
Ring of 5: Qiskit expected cut 3.7451, chance of a best cut 87.63%  (lab 3.7451, 87.63%)
Ring of 6: Qiskit expected cut 4.4941, chance of a best cut 27.53%  (lab 4.4941, 27.53%)
Two triangles joined by an edge: Qiskit expected cut 4.6408, chance of a best cut 67.57%  (lab 4.6408, 67.57%)
Complete graph on 5: Qiskit expected cut 5.8937, chance of a best cut 96.15%  (lab 5.8937, 96.15%)
Cube: Qiskit expected cut 8.3037, chance of a best cut 18.12%  (lab 8.3037, 18.12%)
Petersen graph: Qiskit expected cut 10.3796, chance of a best cut 16.57%  (lab 10.3796, 16.57%)
Random graph, 8 nodes: Qiskit expected cut 8.7037, chance of a best cut 31.00%  (lab 8.7037, 31.00%)
largest difference from the lab: 4.6e-14
cube, 1 layer(s), as written: {'rzz': 12, 'h': 8, 'rx': 8}
   all-to-all, compiled to cx/rz/sx: two-qubit gates 24, depth 26
   qubits on a line, compiled: two-qubit gates 64, depth 62
cube, 2 layer(s), as written: {'rzz': 24, 'rx': 16, 'h': 8}
   all-to-all, compiled to cx/rz/sx: two-qubit gates 48, depth 40
   qubits on a line, compiled: two-qubit gates 114, depth 113`;

export const guides: McGuide[] = [
  {
    slug: "what-max-cut-is-and-why-it-is-hard",
    title: "What Max-Cut is and why it is hard",
    summary: "The problem, a worked count on small graphs, why odd cycles cost an edge, what is easy and what is hard about it, and why it is the standard test case for quantum optimisation.",
    minutes: 7,
    sections: [
      {
        h: "The problem",
        p: [
          "A graph is a set of nodes joined by edges. A cut splits the nodes into two groups, and an edge is said to be cut when its two ends lie in different groups. The Max-Cut problem asks for the split that cuts as many edges as possible. For a graph with m edges the answer is a whole number between 0 and m, and the lab computes it for each of its graphs by trying every one of the 2^n ways to assign the n nodes to the two sides.",
          "Many practical questions have this shape. Dividing a network of components across two circuit layers so that few connections stay on one layer, arranging a set of people into two teams so that many pairs who clash are separated, and finding the lowest-energy arrangement of magnets that prefer to oppose their neighbours are all Max-Cut in different clothes. In each case the nodes are the objects and the edges are the pairs that you want to separate.",
        ],
      },
      {
        h: "Worked example: rings",
        p: [
          "Take a ring of six nodes, numbered 0 to 5, with edges between neighbours, six edges in all. Put the even-numbered nodes on one side and the odd-numbered nodes on the other. Every edge joins an even node to an odd one, so all six edges are cut. That is the maximum possible, and only two splits do it: this one and its mirror image with the sides swapped. The lab reports exactly this, a best cut of 6 reached by 2 splits.",
          "Now take a ring of five. Try the same alternating pattern around the ring: node 0 on side A, node 1 on side B, node 2 on A, node 3 on B, and now node 4 must differ from node 3, so it goes on A. But node 4 is also joined to node 0, which is on A. That edge is uncut. Some edge must be left uncut, whichever way you start, so the best cut is 4 of 5. The lab agrees: a best cut of 4, reached by 10 splits, which is five choices of the uncut edge, each with its mirror image. The rule is general. A graph can have every edge cut exactly when it can be split into two sides with no edge inside a side, which is called a bipartite graph, and a graph is bipartite exactly when it has no cycle of odd length. The graph table below marks each lab graph.",
        ],
        table: "graph",
      },
      {
        h: "What is easy and what is not",
        p: [
          "Deciding whether every edge can be cut, that is, whether a graph is bipartite, is easy: a simple traversal that colours the nodes alternately settles it quickly. The difficulty begins when the graph is not bipartite and the question is how many edges must be sacrificed. Goemans and Williamson describe Max-Cut as one of the problems on Karp's original 1972 list of NP-complete problems. So no method is known that finds the best cut in time that grows only polynomially with the graph size, and none exists unless P equals NP. The lab can only check this at tiny sizes, where 2^n splits are few enough to try.",
          "Hardness has caveats. It is a statement about the worst case over all graphs. Particular families are easy: bipartite graphs, and planar graphs, which can be drawn on paper with no edges crossing. The Goemans–Williamson paper notes that Max-Cut is solvable in polynomial time on planar graphs and cites two papers from 1972 and 1975 for it, which I did not open. And even for hard families, good approximate answers are cheap. The third guide shows that a split chosen at random already cuts half of the edges on average, and that there are polynomial-time methods guaranteeing a larger share than that, which the guide describes with the constants taken from the papers.",
        ],
      },
      {
        h: "Why Max-Cut is the standard quantum test case",
        p: [
          "Max-Cut is simple to state, its answer is easy to check for any proposed split, and it maps directly to an Ising energy, as the next guide shows. These features make it the usual first test for both quantum annealing and the variational algorithm QAOA. It also has a fair classical comparison: there are well-studied classical methods with proven guarantees, so a quantum result can be compared with something meaningful.",
          "It is not a reason to expect an advantage. A problem being hard in the worst case says nothing about whether a quantum method does better on the instances anyone cares about. The lab's graphs have 5 to 10 nodes, and every one of them is solved exactly by trying every split in a fraction of a second. They show the mechanics of the methods and not their power.",
        ],
      },
      {
        h: "Reading the graph table",
        list: [
          "The ring of six and the cube are bipartite, so their best cut equals their number of edges, and they have exactly two best splits.",
          "The ring of five, the two triangles and the complete graph on five nodes are not bipartite, so some edges stay uncut.",
          "The complete graph on five nodes has 10 edges and a best cut of 6: with two sides of sizes 2 and 3 there are 6 edges between them, and that is the best that any split can do.",
          "The Petersen graph has 15 edges and a best cut of 12. I did not derive this by hand. The lab found it by trying every split, and the independent NumPy check agreed.",
          "The last column shows what a random split would score as a share of the best. It ranges from 50 percent on the bipartite graphs to over 80 percent on the complete graph, where nearly any split is already close to best.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Counting a split and its mirror image as one. The lab counts them separately, so counts are always even.",
          "Treating hardness as a fact about every graph. It is a worst-case statement.",
          "Assuming the best cut is m minus a small number on any graph. On a complete graph it is far less.",
          "Using unweighted results for a weighted problem. The lab has only unweighted edges.",
          "Believing that an optimal cut is unique. Many graphs have several.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Graph and best cut tab, select the ring of five and then the ring of six", href: "/max-cut-lab" },
      { label: "Guide: Max-Cut as an Ising energy", href: "/max-cut-lab#max-cut-as-an-ising-energy" },
      { label: "Quantum Annealing Lab: the Ising and Max-Cut encoding guide", href: "/quantum-annealing-lab#ising-and-max-cut-encoding" },
    ],
    faq: [
      { q: "Is Max-Cut the same as finding the minimum cut?", a: "No, they are different problems. The minimum cut separates two chosen nodes with as few edges as possible and is easy to solve. Max-Cut asks for as many edges as possible across a split and is hard." },
      { q: "Why is the ring of five only cut to 4?", a: "It has an odd cycle. Alternating sides around an odd cycle must leave one edge with both ends on the same side." },
      { q: "How many splits does a graph with n nodes have?", a: "2^n assignments, counting a split and its mirror image separately. The lab handles up to 10 nodes, which is 1,024." },
      { q: "Can Max-Cut have weights?", a: "Yes, each edge can carry a weight and the goal is the largest total weight of cut edges. The lab uses weights of one." },
      { q: "Does the lab prove that Max-Cut is hard?", a: "No. It shows small cases. The hardness result is a published one, and the sources at the end of the page say where it comes from." },
    ],
    related: ["max-cut-as-an-ising-energy", "random-cuts-and-the-one-half-guarantee", "qaoa-with-one-layer-on-max-cut"],
  },
  {
    slug: "max-cut-as-an-ising-energy",
    title: "Max-Cut as an Ising energy",
    summary: "Derive the Ising and QUBO forms of Max-Cut from the definition of a cut, check them on the ring of five, and see why the model has no fields and why the ground energy is the number of edges minus twice the best cut.",
    minutes: 7,
    sections: [
      {
        h: "From a cut to a spin",
        p: [
          "Label the two sides of a split by a spin that is plus one for the first side and minus one for the second. For an edge between nodes i and j, the product s_i s_j is plus one when both ends are on the same side and minus one when they are on opposite sides. So the quantity (1 − s_i s_j)/2 is 0 when the edge is uncut and 1 when it is cut. Summing over all edges gives the number of cut edges.",
          "The Max-Cut problem is to make that sum as large as possible. Maximising the sum of (1 − s_i s_j)/2 is the same as minimising the sum of s_i s_j, since the m ones and the factor of one half are constants. The energy E(s) = sum over edges of s_i s_j therefore has its lowest value at a best cut. This is an Ising model with a coupling of plus one on every edge, no fields, and a constant of zero. A positive coupling favours opposite spins, which is what a cut needs.",
        ],
        formula: [
          "cut(s) = sum over edges of (1 - s_i s_j) / 2",
          "E(s)   = sum over edges of s_i s_j  =  m - 2 * cut(s)",
          "lowest energy = m - 2 * (best cut)",
        ],
      },
      {
        h: "Worked example: the ring of five",
        p: [
          "The ring of five has m = 5 edges. A split that cuts all but one edge has a cut of 4, so the energy is 5 − 8 = −3. A split that puts all five nodes on the same side has a cut of 0 and an energy of +5. A split that puts one node alone on one side cuts its two edges, so its cut is 2 and its energy is 5 − 4 = 1. The lowest energy is therefore −3, reached by the 10 splits that leave exactly one edge uncut. These are the lab's numbers for this graph.",
          "The same ring of six has m = 6 and a best cut of 6, so its lowest energy is 6 − 12 = −6, reached when the spins alternate around the ring. The Python script in the eighth guide checks the identity E = m − 2 cut on every one of the 64 splits of the ring of six and every one of the 256 splits of the cube, and prints a mismatch of exactly 0 for each.",
        ],
      },
      {
        h: "The QUBO form",
        p: [
          "With bits instead of spins, let x_i be 1 for one side and 0 for the other. An edge is cut when x_i and x_j differ, which happens exactly when x_i + x_j − 2 x_i x_j equals 1. That expression is 0 when the bits agree. So the number of cut edges is the sum over edges of x_i + x_j − 2 x_i x_j. Collecting terms, each node i contributes its degree d_i times x_i, and each edge subtracts twice the product. To turn the maximisation into the minimum that a QUBO expects, negate: the diagonal entry for node i is minus d_i, and the entry for each edge is plus 2.",
          "The conversion rules from the Ising and QUBO Lab take this to the spin form. The coupling is 2/4 = 0.5 per edge. The field on node i is minus d_i/2 plus the sum of 2/4 over its d_i edges, which is zero. The constant is minus m/2. So the QUBO energy is minus m/2 plus one half of the sum of s_i s_j over edges, which is the Ising model above scaled by one half and shifted, and its lowest value is minus the best cut. Check on the ring of five: the Ising energy is −3, half of that is −1.5, and shifting by −2.5 gives −4, the negative of the best cut. The fields vanish because every node's linear terms cancel exactly, which is true for any graph.",
        ],
      },
      {
        h: "Consequences of the form",
        p: [
          "No fields means that reversing every spin leaves the energy unchanged, so every best cut has a mirror image and the count of best splits is always even. The lab's graph table shows this: the counts 2, 10, 18, 20 and 2, and so on, are all even.",
          "The model has a coupling only on the edges of the graph. A sparse graph gives a sparse Ising model, which matters for hardware: a graph that matches the connections of a device needs no chains, while a dense one does. Max-Cut on the complete graph is the densest case, with a coupling between every pair of nodes. The Ising and QUBO Lab and the annealing lab's hardware guide discuss the consequences.",
          "The size of the numbers is also benign. Every coupling is the same size, so the ratio of largest to smallest coefficient is exactly 1, a contrast with number partitioning, where it can be in the thousands. This is one reason Max-Cut is a favourable test for hardware and for algorithms that are sensitive to precision. It also means that benchmark results on unweighted Max-Cut say little about problems with a wide range of coefficients.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Forgetting that the lowest energy is m − 2 times the best cut, and reading an energy of −3 as a cut of 3.",
          "Mixing the sign convention. Some papers define the energy as minus the sum of s_i s_j and maximise it, which gives the same cut.",
          "Writing x_i x_j instead of x_i + x_j − 2 x_i x_j for a cut. The product is 1 only when both bits are 1, which is a different condition.",
          "Adding fields that are not needed. The model has none.",
          "Counting mirror images as distinct when reporting the number of best cuts, or the reverse, without saying which.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Graph and best cut tab, pick the ring of five and compare the best cut with the energy formula", href: "/max-cut-lab" },
      { label: "Ising and QUBO Lab: convert a QUBO to Ising form", href: "/ising-qubo-lab" },
      { label: "Guide: Reproduce the Max-Cut lab in Python", href: "/max-cut-lab#reproduce-the-max-cut-lab-in-python" },
    ],
    faq: [
      { q: "Why are there no fields?", a: "Each node's linear terms cancel exactly when the QUBO is converted, for every graph. The only terms left are the couplings on the edges." },
      { q: "Does the sign of the coupling matter?", a: "Yes. A positive coupling favours opposite spins, which cuts the edge. A negative one would favour agreement and give a different problem." },
      { q: "How does weighted Max-Cut change this?", a: "Each edge gets a coupling equal to its weight. The lowest energy is then the total weight minus twice the best cut weight." },
      { q: "Is the QUBO form unique?", a: "No. Adding a constant, or rescaling every entry, gives an equivalent problem with the same minimum assignments." },
      { q: "Where is this derivation in the literature?", a: "It is standard. Lucas's survey of Ising formulations uses the same edge term, (1 − s_u s_v)/2, in its graph partitioning section to count the edges between the two sides, and notes that a negative coefficient on it turns the problem into maximising that count." },
    ],
    related: ["what-max-cut-is-and-why-it-is-hard", "random-cuts-and-the-one-half-guarantee", "reproduce-the-max-cut-lab-in-python"],
  },
  {
    slug: "random-cuts-and-the-one-half-guarantee",
    title: "Random cuts and the one-half guarantee",
    summary: "Why a random split cuts half the edges on average, how that gives a baseline for every claim, what the best polynomial-time guarantees are, and what the lab's graphs show.",
    minutes: 8,
    sections: [
      {
        h: "The random baseline",
        p: [
          "Flip a fair coin for every node to decide its side. Take any one edge. Its two ends are on different sides in two of the four equally likely outcomes, so the edge is cut with probability one half. The expected number of cut edges is the sum of those probabilities over all edges, which is m/2. This holds for every graph, bipartite or not, and it needs no computation beyond counting edges.",
          "The consequence is a baseline that any method must beat to be of interest. A method that returns a cut of m/2 on average has done nothing that a coin cannot do. The lab prints this value for every graph. It is the share of the best cut that a random split achieves: 50 percent on the bipartite graphs, where the best is m, and larger on graphs whose best cut is well below m, such as 83 percent for the complete graph on five nodes.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Take the ring of six. Its best cut is 6, and the expected random cut is 3, which is half of the best. Of the 64 splits, going around the ring the number of changes of side must be even, so the cut is 0, 2, 4 or 6. A cut of c edges can be made by choosing which c of the 6 edges are cut, then choosing the side of the first node, which gives 2 times the number of ways to choose c edges from 6. That is 2 splits for c = 0, 2 times 15 = 30 for c = 2, 2 times 15 = 30 for c = 4 and 2 for c = 6, and 2 + 30 + 30 + 2 = 64 as it should. The average cut is (0·2 + 2·30 + 4·30 + 6·2)/64 = 192/64 = 3, which confirms m/2 = 3.",
          "The same calculation shows how rarely a random split is best. The chance that a random split of the ring of six is perfect is 2/64, about 3.1 percent. For the cube it is 2/256, about 0.8 percent. These are the figures against which the lab's QAOA probabilities of getting a best cut are compared.",
        ],
      },
      {
        h: "Better than one half, and how much better",
        p: [
          "Several simple methods always cut at least half of the edges, not just on average. A greedy method places the nodes one at a time on the side that cuts more of the edges to nodes already placed. When a node is placed, at least half of its edges to earlier nodes are cut, and every edge is counted once, when its later end is placed, so the total is at least m/2. Local search, which moves any node whose move cuts more edges, ends when every node has at least half of its edges cut, and adding that up over all nodes gives a cut of at least m/2. The fourth guide returns to both.",
          "To guarantee more than half, one needs an idea. Goemans and Williamson showed in 1995 that a method based on semidefinite programming, followed by a random rounding, returns a cut whose expected size is at least 0.87856 times the best, in polynomial time. The rounding picks a random direction and puts each node on the side its vector points to, and the constant is the smallest value of 2θ/(π(1 − cos θ)) over angles θ between 0 and π, reached near θ = 2.3311. The check guide confirms that minimum numerically as 0.878567. On the other side, Håstad proved in 2001 that no polynomial-time method can guarantee more than about 16/17 of the best cut, roughly 0.941, unless P equals NP. His table states it as a hardness factor of 17/16. And Khot, Kindler, Mossel and O'Donnell showed in 2005 that if an unproven statement called the Unique Games Conjecture is true, then 0.878 is the best a polynomial-time method can guarantee. I mention these because they set the bar for any claim about a quantum method: a method that guarantees less than 0.878 on a family of graphs is not competitive in the worst case with a classical method that is known and fast.",
          "The lab does not implement semidefinite programming. The numbers above are literature results, not lab results.",
        ],
        table: "classical",
      },
      {
        h: "What the table shows",
        p: [
          "Look at the average columns of the table. The averages for greedy and local search range from about 84 percent of the best cut on the ring of six to 100 percent on the ring of five and the complete graph, and they are far above the 50 percent baseline. On the ring of six, greedy averages 5.255 and local search 5.045 against a best of 6, with a worst run of 4, which is above the guaranteed 3 but well short of 6.",
          "The worst-run columns matter as much as the averages. On the cube, both methods have a worst run of 8 against a best of 12, which is two thirds of the best, though both average above 11. A single run of a heuristic can fall well short of its average. Quoting only the average hides that. Running the method several times and keeping the best, as the sixth guide discusses, repairs most of it.",
        ],
      },
      {
        h: "Using the baseline when reading a claim",
        list: [
          "Ask for the ratio against the best cut, not the cut itself. A cut of 8.3 sounds large but is 69 percent of 12 on the cube.",
          "Ask what a random split would give on the same graph. If the claimed value is close to m/2, there is little to report.",
          "Ask whether the best cut is known exactly or only estimated. For graphs larger than a few dozen nodes it is usually estimated.",
          "Ask what classical method was used for comparison, and whether it was the polynomial-time method with the 0.878 guarantee or a plain local search.",
          "Check whether the graph family favours a method. A ring is easy for local methods and a dense random graph is not.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Confusing the expected cut m/2 with a guarantee for every split. Individual splits can cut none of the edges.",
          "Citing 0.878 as a result of the lab. It is a literature result, a guarantee proved by Goemans and Williamson.",
          "Comparing an approximation ratio on one graph with a worst-case guarantee over all graphs.",
          "Calling a method good because its average is high, when its worst run is poor.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Classical heuristics tab, compare the guarantee row with the averages on each graph", href: "/max-cut-lab" },
      { label: "Guide: Greedy and local search and where they stall", href: "/max-cut-lab#greedy-and-local-search-and-where-they-stall" },
      { label: "Ising and QUBO Lab: simulated annealing on random Ising problems", href: "/ising-qubo-lab" },
    ],
    faq: [
      { q: "Why is the expected random cut exactly m over 2?", a: "Each edge is cut with probability one half, and the expectation of a sum is the sum of the expectations." },
      { q: "Is 0.878 achievable in practice?", a: "It is a worst-case guarantee for one specific method. Practical heuristics often do better on the graphs people try, and the guarantee says nothing about those." },
      { q: "Does a method that beats the baseline prove anything?", a: "Only that it does something beyond coin flipping. The question is how it compares with the best classical method of similar cost." },
      { q: "What is an approximation ratio?", a: "The cut found divided by the best cut, for a given graph, or the worst or average of that over a family." },
      { q: "Can a method guarantee a ratio of 1?", a: "Not in polynomial time unless P equals NP, since that would solve Max-Cut exactly." },
    ],
    related: ["greedy-and-local-search-and-where-they-stall", "what-max-cut-is-and-why-it-is-hard", "qaoa-with-one-layer-on-max-cut"],
  },
  {
    slug: "greedy-and-local-search-and-where-they-stall",
    title: "Greedy and local search, and where they stall",
    summary: "Two classical heuristics with a built-in guarantee, an explicit local optimum on the cube that cuts only 8 of 12 edges, and why restarts and larger moves matter.",
    minutes: 8,
    sections: [
      {
        h: "Two methods",
        p: [
          "Greedy construction visits the nodes in some order and puts each on the side that cuts more of the edges to nodes already placed. With no placed neighbours the choice is arbitrary. It makes one pass and never changes a decision. Local search starts from a complete split, often random, and repeatedly moves one node to the other side if that cuts more edges. It stops when no single move helps. The lab runs each method 400 times: greedy with random orders and local search from random starts.",
          "Both are cheap. Greedy takes a number of steps proportional to the number of edges, and each local move costs only the degree of the node. Both carry the guarantee of the third guide, a cut of at least m/2. The question the table answers is how much more they deliver in practice, and the answer depends strongly on the graph.",
        ],
        table: "classical",
      },
      {
        h: "Worked example: a trap on the cube",
        p: [
          "The cube has 8 nodes, numbered 0 to 7 so that two nodes are joined when their numbers differ in exactly one binary digit, and 12 edges. It is bipartite: put the nodes with an even number of ones in their binary form on one side and the rest on the other, and all 12 edges are cut. Now consider the split with nodes 2, 3, 4 and 5 on one side and 0, 1, 6 and 7 on the other. In binary, 2 is 010, 3 is 011, 4 is 100 and 5 is 101.",
          "Count the cut edges. Node 2 is joined to 3, 0 and 6. Node 3 is on its own side, and 0 and 6 are on the other, so two of its three edges are cut. Node 3 is joined to 2, 1 and 7: again one neighbour on its side and two on the other. Node 4 is joined to 5, 6 and 0: 5 is on its side, 6 and 0 on the other. Node 5 is joined to 4, 7 and 1: the same pattern. The nodes 0, 1, 6 and 7 follow by symmetry. Every node has exactly two of its three edges cut, so the cut is 8 times 2 divided by 2, which is 8, and every node is content with its side, since moving it would turn its two cut edges into uncut ones and its one uncut edge into a cut one, which loses. Local search stops here, with a cut of 8 of 12, two thirds of the best.",
          "I enumerated all 256 splits of the cube in Python and found 6 local optima with a cut of less than 12, all with a cut of 8, along with the 2 perfect splits. This one is an example. The lab's worst run of 8 for both methods on the cube is such a trap. The chance of landing in a trap is modest, since the averages are about 11.1 to 11.2 of 12, but the traps are there, and a single run cannot know it is stuck.",
        ],
      },
      {
        h: "Reading the table",
        p: [
          "The ring of five and the complete graph on five nodes are solved by both methods in every run, and so is the two-triangle graph by greedy. The Petersen graph shows a contrast: greedy averages 11.58 with a worst of 10, while local search found the best cut of 12 in every one of its 400 runs. So local search was better here, and greedy's average of 96.5 percent of the best hides a worst case of 83 percent. On the cube the two are about equal, and on the ring of six greedy averages slightly higher than local search, 5.255 against 5.045.",
          "No general ranking follows. These are seven graphs of 5 to 10 nodes, and the ordering depends on the graph. What does follow is that single runs vary a lot more than the averages suggest, and that the worst cases are where the guarantee of m/2 is visible: on the ring of six the worst run is 4, which exceeds 3 but is far from 6.",
        ],
      },
      {
        h: "Escaping a trap",
        p: [
          "Three standard remedies exist. Restarts: run the method from many random starts and keep the best result. On the cube, if a single run falls into a trap with probability p, then k independent runs all fail with probability p to the power k. The cube's p can be read off the table, because the check guide's enumeration shows that local search can only stop at a cut of 8 or 12. An average of 11.12 then means that 22 percent of the lab's 400 runs stopped at 8. My own Python version, with its own random numbers and 4,000 runs, stopped at 8 in about 18.5 percent. So p is about one in five, and five restarts all fail with probability about 0.2 to the power 5, roughly 1 in 3,000.",
          "Larger moves: allow a pair of nodes to move together, or accept a worse split for a while. Simulated annealing, which the Ising and QUBO Lab demonstrates on random Ising models, does the second. In the trap above, moving any single node loses one edge, so a method that tolerates one step downhill and then continues could escape.",
          "Better starting points: begin from a split produced by a different method. Spectral methods read a split off an eigenvector of the graph's adjacency matrix. Trevisan's 2008 method of this kind, applied repeatedly, guarantees 0.531 of the best cut in time that grows about as the square of the number of nodes. The lab does not implement it.",
        ],
      },
      {
        h: "What this means for comparisons",
        p: [
          "A fair comparison of any method, quantum or not, with local search must give local search restarts and a time budget equal to the method's total cost, including preparation and repeated sampling. The lab's classical rows use 400 runs only to estimate averages and worst cases, not as a solver budget. In the sixth guide the same point appears from the quantum side: a method's expected best of k samples must be set against a classical method's best of k runs.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Judging a heuristic by its average alone. Look at the worst run too.",
          "Assuming local search finds the best cut on a bipartite graph. The cube shows that it need not.",
          "Giving a quantum method many samples and a classical one a single run.",
          "Treating the order of the nodes in greedy as irrelevant. It changes the result.",
          "Generalising from seven small graphs.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Classical heuristics tab, select the cube and compare the average with the worst run", href: "/max-cut-lab" },
      { label: "Guide: Random cuts and the one-half guarantee", href: "/max-cut-lab#random-cuts-and-the-one-half-guarantee" },
      { label: "Guide: Samples, best of k and fair comparison", href: "/max-cut-lab#samples-best-of-k-and-fair-comparison" },
    ],
    faq: [
      { q: "Why does local search stop at 8 on the cube?", a: "Every node has two of its three edges cut, so no single move helps. The split is a local optimum but not a global one." },
      { q: "Does the order of nodes matter in greedy?", a: "Yes. The lab uses random orders and reports the average and the worst of 400." },
      { q: "Are the guarantees tight?", a: "Not on these graphs. The worst runs are above m/2. Tight examples exist in general, and I do not construct them here." },
      { q: "Is local search used in practice?", a: "Yes, usually with restarts or other moves. The plain version is a baseline." },
      { q: "Could a quantum method escape such traps?", a: "That is the hope for annealing and QAOA, but the lab does not show it. Classical methods with restarts already solve the lab's graphs." },
    ],
    related: ["random-cuts-and-the-one-half-guarantee", "samples-best-of-k-and-fair-comparison", "qaoa-with-one-layer-on-max-cut"],
  },
  {
    slug: "qaoa-with-one-layer-on-max-cut",
    title: "QAOA with one layer on Max-Cut",
    summary: "The circuit in words, the exact result on a ring and on the cube checked against a closed formula, the lab's table of expected cuts and chances of a best cut, and what the numbers do and do not say.",
    minutes: 9,
    sections: [
      {
        h: "The circuit",
        p: [
          "The quantum approximate optimisation algorithm, QAOA, uses one qubit per node. It starts from an equal superposition of all 2^n splits, so every split has the same amplitude. A layer then does two things. First a phase is applied to each split that is proportional to its cut value: the split z gets the phase e^(−i γ C(z)), where C(z) is the number of cut edges and γ is an adjustable angle. In circuit terms this is one two-qubit phase gate per edge. Second, every qubit is rotated about the X axis by an angle β, which mixes amplitude between splits that differ in one node. The state after one layer depends on γ and β. Measuring all qubits returns one split, and the quantity of interest is the expected cut over many measurements.",
          "The classical part is choosing the two angles. The lab searches a grid of 24 values of γ in (0, π) and 24 of β in (0, π/2) and reports the best. The exact state of all n qubits is simulated, which needs 2^n complex numbers and is why the lab stops at 10 nodes. No noise is modelled. Any claim about hardware must add the effect of errors, which the lab does not.",
        ],
      },
      {
        h: "A closed formula, and what it predicts",
        p: [
          "Wang, Hadfield, Jiang and Rieffel derived the one-layer expected value of a single edge on any graph (their Theorem 1). For graphs with no triangles it reduces to one half plus one quarter of sin(4β) sin γ times the sum of cos γ raised to the power d_u − 1 and cos γ raised to the power d_v − 1, where d_u and d_v are the degrees of the two ends. When the edge lies on f triangles there is one more term, minus one quarter of sin²(2β) times cos γ to the power d_u + d_v − 2 − 2f times (1 − cos^f(2γ)), which is zero when f = 0. I did not take the formula on trust. The check guide compares it with the exact state at 20 random angle pairs on each of the lab's seven graphs, triangles included, and the largest difference is 8.9 × 10^−15.",
          "For the ring, every degree is 2, so the bracket is 2 cos γ and the edge value is one half plus one half sin(4β) sin γ cos γ. At β = π/8 and γ = π/4, sin(4β) = 1 and sin γ cos γ = 1/2, so the edge value is 1/2 + 1/4 = 3/4. With six edges the expected cut is 4.5, a ratio of 0.75 against the best of 6. The NumPy script in the eighth guide optimised the two angles without using the formula and printed a best expected cut of 4.5 and a ratio of 0.75. The lab's grid gives 4.4941, a ratio of 0.749, slightly under because 24 grid steps do not land exactly on π/4 and π/8.",
          "For the cube every degree is 3, so the bracket is 2 cos² γ and the edge value is one half plus one half sin(4β) sin γ cos² γ. With sin(4β) = 1, maximise sin γ cos² γ: setting the derivative to zero gives tan² γ = 1/2, so sin γ = 1/√3 and cos² γ = 2/3, and the product is 2/(3√3) = 0.3849. The edge value is 1/2 + 0.1925 = 0.6925. With 12 edges the expected cut is 8.3094, a ratio of 0.6925. The script printed 8.3094 and 0.6925. The lab's grid gives 8.3037 and 0.692. Farhi, Goldstone and Gutmann state in the original QAOA paper that one layer on any three-regular graph gives a cut of at least 0.6924 times the best. The exact value of 1/2 + 1/(3√3) is 0.692450, so the paper's 0.6924 is this figure cut at four decimals, and the cube, being triangle-free, sits exactly at it. Wang and coauthors give the same value, rounded to 0.692.",
        ],
        formula: [
          "<C_edge> = 1/2 + (1/4) sin(4 beta) sin(gamma) ( cos^(d_u - 1)(gamma) + cos^(d_v - 1)(gamma) )",
          "          - (1/4) sin^2(2 beta) cos^(d_u + d_v - 2 - 2f)(gamma) ( 1 - cos^f(2 gamma) )     f = triangles on the edge",
          "ring:  best 3/4 per edge        cube:  best 1/2 + 1/(3 sqrt 3) = 0.6925 per edge",
        ],
      },
      {
        h: "The lab's results",
        p: [
          "The table lists the best grid angles for each graph, the expected cut, the ratio to the best cut and the probability that one measurement returns a best cut. Four things stand out. The ratio is above the random baseline of 0.5 on every graph, and ranges from 0.692 on the cube to 0.982 on the complete graph on five nodes. The ratio is lowest on the sparse bipartite graphs, where the best cut is as large as it can be and a local method has no trouble, and highest on the dense graph, where almost every split is already good. The chance of measuring a best cut is large on small graphs, 87.6 percent on the ring of five and 96.2 percent on the complete graph, and falls to 18.1 percent on the cube and 16.6 percent on the Petersen graph. And that chance is far above uniform guessing: on the cube, a best cut is 2 of 256 splits, 0.8 percent, so 18.1 percent is 23 times higher.",
        ],
        table: "qaoa",
      },
      {
        h: "What the numbers say and do not say",
        p: [
          "They say that one layer of QAOA concentrates probability on good cuts, and by an amount that matches theory on the two graphs where the theory applies. They do not say that QAOA beats classical methods. On the cube a single run of greedy or local search averages above 11 of 12, a ratio above 0.92, while one QAOA measurement averages 8.3, a ratio of 0.69, and the classical run costs a handful of operations. The comparison that favours QAOA is on the probability of a best cut per sample against uniform sampling, which is not the right classical baseline.",
          "Two further cautions. The grid optimum depends on the graph, so on a real device the angles must be found by running the circuit, which costs additional samples. And the lab's graphs are small enough that the whole state is simulated exactly. At sizes where exact simulation is impossible, the angles must be found some other way, and the expected cut must be estimated from measurements.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting the ratio of the expected cut as if a single run returned it. A measurement returns one split, which can be better or worse.",
          "Comparing one-layer QAOA with random sampling and calling it an advantage.",
          "Applying the short triangle-free form to graphs with triangles. The two-triangle graph, the complete graph and the random graph need the extra triangle term.",
          "Forgetting that the angles are tuned per graph. A fixed pair gives a lower ratio.",
          "Reading the lab's noiseless results as hardware results.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: QAOA tab on the ring of six, move gamma to 0.79 and beta to 0.39", href: "/max-cut-lab" },
      { label: "Lab: QAOA tab on the cube, find the angles that give 8.3", href: "/max-cut-lab" },
      { label: "Guide: More layers and what changes at scale", href: "/max-cut-lab#more-layers-and-what-changes-at-scale" },
    ],
    faq: [
      { q: "What do gamma and beta do?", a: "Gamma sets how strongly the cut value shapes the phase of each split. Beta sets how strongly amplitude moves between neighbouring splits." },
      { q: "Why does the grid stop at gamma of pi and beta of pi over 2?", a: "Because that range covers every case. Cut values are whole numbers, so nothing changes when gamma grows by 2 pi. Adding pi/2 to beta applies X to every qubit, which swaps the two sides of every split and leaves every cut the same. And changing the sign of both angles gives the complex conjugate state, with the same probabilities. Together these map any pair of angles into this range." },
      { q: "Is one layer enough?", a: "Not to match the best classical guarantees. More layers raise the ratio, as the seventh guide shows with two runs I did outside the lab." },
      { q: "Does the formula work for graphs with triangles?", a: "The full version does. Wang and coauthors include a term for the triangles on each edge, and with it the formula matched the exact state on all seven lab graphs to about 10^−14. The short version without that term is only for triangle-free graphs." },
      { q: "Does the lab simulate noise?", a: "No. The state is exact and noiseless." },
    ],
    related: ["more-layers-and-what-changes-at-scale", "samples-best-of-k-and-fair-comparison", "greedy-and-local-search-and-where-they-stall"],
  },
  {
    slug: "samples-best-of-k-and-fair-comparison",
    title: "Samples, best of k and fair comparison",
    summary: "Why a solver reports the best of many runs, how to compute the expected best of k samples exactly from a distribution, what the lab's table shows for random and QAOA samples, and what a fair comparison needs.",
    minutes: 8,
    sections: [
      {
        h: "Best of k",
        p: [
          "A randomised method returns a different answer each time. The practical response is to run it several times and keep the best. The quantity that matters is then the expected value of the largest of k independent results, not the average of one. For Max-Cut this is easy to compute exactly when the distribution of cut values is known. Let F(v) be the probability that one sample cuts at most v edges. The probability that the best of k samples cuts at most v is F(v) to the power k, because all k must be at most v. The expected best is the sum over v of v times the difference between F(v)^k and F(v − 1)^k.",
          "The lab uses exactly this. For a graph it computes the probability of each cut value in two ways: for a uniformly random split, by counting how many of the 2^n splits have each value, and for the one-layer QAOA state at its best grid angles, by summing the measured probability over all splits with that value. Then it evaluates the formula for any k. The independent NumPy check agreed with the lab's numbers to better than 10^−12 for k of 1, 3 and 10 on all seven graphs.",
        ],
        formula: [
          "F(v) = probability that one sample has cut at most v",
          "E[best of k] = sum over v of  v * ( F(v)^k - F(v-1)^k )",
        ],
      },
      {
        h: "Worked example: the ring of six",
        p: [
          "For uniform random splits of the ring of six the probabilities of cuts 0, 2, 4 and 6 are 2/64, 30/64, 30/64 and 2/64, from the third guide. The cumulative values are F(0) = 2/64 = 0.03125, F(2) = 32/64 = 0.5, F(4) = 62/64 = 0.96875 and F(6) = 1. For k = 3 the cubes are 0.0000305, 0.125, 0.9092 and 1. The expected best is 0 times 0.0000305 plus 2 times (0.125 − 0.0000305) plus 4 times (0.9092 − 0.125) plus 6 times (1 − 0.9092). That is 0.25 + 3.137 + 0.545 = 3.932. The lab's table says 3.93.",
          "For the QAOA state the table gives 5.239 for k = 3. So three measurements of the QAOA state return, on average, a best cut of 5.24, against 3.93 for three random splits. With ten samples the figures are 5.920 for QAOA and 4.542 for random splits, out of a best of 6.",
        ],
        table: "samples",
      },
      {
        h: "What the table shows",
        p: [
          "In every row QAOA samples beat random samples, and the gap shrinks with k as both approach the best. On the cube, with ten samples, QAOA gives 11.547 of 12 against 8.609 for random splits. On the Petersen graph the figures are 11.836 of 12 against 10.443. The advantage over random is large for small k and for the graphs where the best cut is rare, and vanishes where nearly every split is good, as on the complete graph, where ten samples of either source reach 6.0.",
          "This confirms that the QAOA state is concentrated on good cuts, which the previous guide established. It does not show that QAOA is a good solver, because random sampling is a weak baseline.",
        ],
      },
      {
        h: "How many samples to see a best cut",
        p: [
          "A second view of the same distributions asks how many samples are needed before a best cut has appeared with 95 percent confidence. If one sample is a best cut with probability p, then k samples contain at least one with probability 1 − (1 − p)^k, and this reaches 0.95 when k is at least ln(0.05)/ln(1 − p). For the ring of six, a random split is best with p = 2/64 = 0.031, which needs 95 samples, while the QAOA state has p = 0.275 and needs 10. For the cube a random split is best with p = 2/256 = 0.0078, which needs about 382 samples, and the QAOA state has p = 0.181 and needs 15.",
          "These are counts of samples, and the earlier caution applies: they ignore the cost of making each sample, and a local search on the cube finds a best cut in most of its runs at a cost of a few dozen operations each. The figures still show how strongly the one-layer state is concentrated, and why the lab's best-of-k gap is large for small k.",
        ],
      },
      {
        h: "What a fair comparison needs",
        list: [
          "A strong classical baseline run with the same total cost. For Max-Cut this means local search with restarts, not a single run, and where possible the polynomial-time method with the best known guarantee.",
          "An honest count of cost. One QAOA sample requires preparing the state and measuring it. On hardware that cost includes the gates, the repetitions and the classical optimisation of the angles. The lab's table counts samples, not cost.",
          "Graphs at a size where the classical method struggles. On 5 to 10 nodes every method finds the best cut, as the table shows for k = 10.",
          "More than one graph family, and the worst case as well as the average.",
          "A statement of whether the best cut is known. At larger sizes it is usually not, and results are quoted against the best known cut.",
        ],
      },
      {
        h: "A note on the classical side",
        p: [
          "I did not compute the expected best of k runs of local search in the lab. It could be done by simulation, and the averages in the classical table give a hint: on the cube a single run of local search averages 11.12, which already exceeds the expected best of three QAOA samples, 9.92. Taking the best of 10 local-search runs would be higher still. So on this graph, per sample, the classical method wins by a wide margin. The comparison per unit of computing cost is not available from the lab.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing the best of k quantum samples with a single classical run.",
          "Quoting the average of k samples when the solver reports the best.",
          "Ignoring the cost of finding the angles.",
          "Using random sampling as the only baseline.",
          "Extrapolating from graphs of 10 nodes to graphs of 1,000.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Best of many samples tab, move k from 1 to 10 on the cube", href: "/max-cut-lab" },
      { label: "Guide: Greedy and local search and where they stall", href: "/max-cut-lab#greedy-and-local-search-and-where-they-stall" },
      { label: "Quantum Annealing Lab: guide on simulated annealing and fair comparison", href: "/quantum-annealing-lab#simulated-annealing-and-fair-comparison" },
    ],
    faq: [
      { q: "Why is the expected best of k not k times the average?", a: "The best of several draws is larger than a single draw, and it saturates at the best cut, so it grows much more slowly than k." },
      { q: "Does the formula need independent samples?", a: "Yes. The measured QAOA samples are independent, since each run starts from a fresh state." },
      { q: "Why do both sources reach 6 on the complete graph?", a: "Because 20 of its 32 splits are best cuts, so a few draws almost surely contain one. The lab counts 20 best splits, a split and its mirror image counted separately." },
      { q: "Is best of k the right figure of merit?", a: "For a solver that reports its best result, yes. Other settings, such as sampling many good solutions, need other measures." },
      { q: "Where can I see the classical comparison done properly?", a: "In published benchmarking papers on annealers and QAOA. I do not rely on any specific one here." },
    ],
    related: ["qaoa-with-one-layer-on-max-cut", "greedy-and-local-search-and-where-they-stall", "more-layers-and-what-changes-at-scale"],
  },
  {
    slug: "more-layers-and-what-changes-at-scale",
    title: "More layers and what changes at scale",
    summary: "What a second layer buys on the ring and the cube, in two runs done outside the lab, and the costs that grow with layers and with graph size: parameters, circuit depth, simulation and measurement.",
    minutes: 8,
    sections: [
      {
        h: "Adding layers",
        p: [
          "A QAOA circuit with p layers repeats the phase step and the mixing step p times, each with its own pair of angles. The total number of angles is 2p. More layers give the circuit more freedom, and the best expected cut cannot get worse as layers are added, since the extra layers can be set to do nothing. Farhi, Goldstone and Gutmann show in the original paper that as the number of layers grows the best expected cut tends to the best cut, because a long sequence of small steps can follow a slow adiabatic change. They also warn that this limit may be misleading, since the number of layers needed can be very large.",
          "The price is paid on three fronts. The circuit has more gates, since each layer applies one two-qubit phase gate per edge and one rotation per qubit. The classical search for angles has more dimensions. And on real hardware, every added gate adds error, so beyond some depth the noise erases the gain. The lab simulates one layer only. The numbers in this guide for two layers are from a separate Python run that I describe below, and the lab does not reproduce them.",
        ],
      },
      {
        h: "What two layers do: two runs",
        p: [
          "The script in the eighth guide also optimises two layers, using 30 random starting points for the four angles and a Nelder-Mead search from each, and keeping the best. For the ring of six it printed a best expected cut of 5.0, a ratio of 0.8333, against 4.5 and 0.75 for one layer. For the cube it printed 9.6953 and 0.8079, against 8.3094 and 0.6925 for one layer.",
          "The ring result has a clean form. Farhi, Goldstone and Gutmann optimised rings numerically for p = 1 to 6 and found a ratio of (2p + 1)/(2p + 2): 3/4 at p = 1, 5/6 at p = 2 and 7/8 at p = 3. Wang and coauthors call this a conjecture, note that it applies when the ring has at least 2p + 2 nodes, and report that it was still unproved in 2018. The printed values match it, 0.75 and 0.8333. The check guide adds the ring of eight at p = 1, 2 and 3, which gives 0.75, 0.8333 and 0.875. It also shows the condition on the size at work: the ring of six at p = 3 is below 2p + 2 = 8 nodes, and three layers reach an expected cut of 6, so every measurement returns a best split, a ratio of 1. For the cube there is no such formula in the papers I read, and the figure 0.8079 is the best of the searches. Rerunning the search with 300 starting points instead of 30 gave the same 9.6953, so it is very likely the two-layer optimum, though a search cannot prove that.",
          "They show the direction, that two layers improve on one by about eight percentage points on the ring and about 12 on the cube, but not more.",
        ],
      },
      {
        h: "What grows with graph size",
        list: [
          "Classical simulation. The exact state has 2^n amplitudes. At 10 nodes that is 1,024. At 30 nodes it is over a billion, and at 50 it is far beyond any memory. This is why the lab stops at 10, and why published simulations of larger problems use approximate methods or a restricted structure, which I do not describe.",
          "Gate count. Each layer needs one two-qubit gate per edge. The cube has 12 edges and the Petersen graph 15, so one layer of the second needs 15 phase gates and 10 rotations. A graph with a million edges needs a million two-qubit gates per layer.",
          "Connectivity. The graph's edges must be mapped onto the connections of the device. A graph that does not match needs extra swap gates. The Ising and QUBO Lab and the annealing lab describe the analogous embedding overhead.",
          "Angle search. Each evaluation of the expected cut on hardware needs many measurements, and finding the angles needs many evaluations. The search can also get harder as circuits grow. McClean and coauthors showed in 2018 that for a broad class of randomly started parameterised circuits the gradient is almost always exponentially small in the number of qubits, which they called a barren plateau. Their abstract does not mention QAOA, so I do not claim it applies here. In the other direction, Brandão and coauthors proved for low-depth QAOA on large three-regular graphs that the expected cut at fixed angles is nearly the same for typical instances, so angles found once can be reused.",
          "Measurement. Estimating an expected cut to a given accuracy needs a number of samples that grows as the inverse square of the accuracy.",
        ],
      },
      {
        h: "Worked example: counting gates",
        p: [
          "Count the gates for the two graphs above. One layer on the ring of six uses 6 two-qubit phase gates, one per edge, and 6 single-qubit rotations, 12 gates in all. Two layers use 24. One layer on the cube uses 12 phase gates and 8 rotations, 20 gates, and two layers use 40. Compiled with Qiskit into the CNOT gates that most devices use, each phase gate becomes two CNOTs, so one layer on the cube needs 24 CNOTs if every pair of qubits can interact. If the qubits sit on a line and only neighbours can interact, the compiler adds swaps and the count rises to 64 for one layer and 114 for two, a depth of 62 and 113 steps. These are the check guide's numbers. The angle search grows too: one layer has 2 parameters, two layers have 4, and the Nelder-Mead search for the cube in the script used 30 starting points each needing many evaluations of the 256-amplitude state, which is trivial here and would be a large number of hardware runs on a device.",
          "The line is only one example of limited connections. Real devices have other layouts, and better compilers can do better than the setting I used, so the figures show the size of the effect and not a fixed cost.",
        ],
      },
      {
        h: "What this means for claims",
        p: [
          "A claim that QAOA reaches a given ratio should state the number of layers, the graph family, the size, whether the angles were optimised on the same instance or transferred from another, and whether the expected cut or the best of many samples is quoted. A ratio of 0.8 at two layers on a ten-node cube says little about a thousand-node random graph.",
          "It should also be set against the classical guarantee of 0.878 for the Goemans–Williamson method. A one-layer ratio of 0.69 on three-regular graphs is well below it, and the ring's 5/6 at two layers is also below it. Hastings showed in 2019 that a single step of a simple local classical algorithm already beats one-layer QAOA on every triangle-free graph. Whether more layers close the gap on large graphs, at costs that classical methods cannot match, is an open research question as far as I know, and the lab cannot answer it.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the two-layer numbers as lab results. They come from a separate script and are best of 30 starts.",
          "Assuming that more layers always help on hardware. Noise grows with depth.",
          "Comparing ratios at different layer counts without stating them.",
          "Quoting the ring formula for other graphs.",
          "Forgetting the cost of the classical optimisation loop.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: QAOA tab on the ring of six, find the one-layer optimum near 4.5", href: "/max-cut-lab" },
      { label: "Guide: Reproduce the Max-Cut lab in Python, which also prints the two-layer values", href: "/max-cut-lab#reproduce-the-max-cut-lab-in-python" },
      { label: "Quantum Annealing Lab: a different route to the same Ising problems", href: "/quantum-annealing-lab" },
    ],
    faq: [
      { q: "Can QAOA ever get worse with more layers?", a: "Not in the best expected cut, since extra layers can be set to the identity. A given search may still find a worse local optimum." },
      { q: "Why does the lab stop at one layer?", a: "Because finding the best angles for more layers needs a search in four or more dimensions, which would slow the page. I did it offline for two and three layers." },
      { q: "Is the ring formula exact?", a: "It matches every case checked: p = 1 to 6 in the original paper, up to 10 in Wang and coauthors, and p = 1 to 3 on the ring of eight in the check guide. Wang and coauthors still called it a conjecture in 2018. It needs at least 2p + 2 nodes, and smaller rings can do better." },
      { q: "How many layers does a useful run need?", a: "I do not know and the lab cannot say. It depends on the graph, the size and the target ratio." },
      { q: "Do the angles transfer between graphs?", a: "For low depth on large three-regular graphs, yes: Brandão and coauthors proved that the expected cut at fixed angles is nearly the same for typical instances, and found numerically that angles good at about 10 nodes were good at about 24. The lab does not test transfer." },
    ],
    related: ["qaoa-with-one-layer-on-max-cut", "samples-best-of-k-and-fair-comparison", "reproduce-the-max-cut-lab-in-python"],
  },
  {
    slug: "reproduce-the-max-cut-lab-in-python",
    title: "Reproduce the Max-Cut lab in Python",
    summary: "A NumPy and SciPy script that checks the Ising form of Max-Cut, simulates QAOA exactly on the ring of six and the cube, and optimises one and two layers, with the real output of one run explained line by line.",
    minutes: 9,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script uses NumPy and the optimiser in SciPy, and nothing else. It builds two graphs, the ring of six and the cube, and for each it does three things. It builds the table of cut values for all 2^n splits. It checks, on every split, that the Ising energy, the sum over edges of s_i s_j, equals m minus twice the cut. And it simulates the QAOA state exactly, optimises the angles for one layer and for two layers by starting a Nelder-Mead search from 30 random points and keeping the best, and prints the best expected cut and its ratio to the best cut.",
          "I ran the script exactly as printed and copied its output without editing. The state simulation is written independently of the lab's TypeScript: it applies the phase as a vector multiplication and each single-qubit rotation as a small tensor contraction, while the lab loops over amplitude pairs. The two agreed to 3.3 times 10^−14 on all seven graphs of the lab for the one-layer expected cut, the probability of a best cut and the expected best of 1, 3 and 10 samples. That comparison is the first script of the check guide.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "maxcut_qaoa.py", code: DEMO, note: "NumPy and SciPy. Run again on 15 December 2026, with output identical to the block below." }],
      },
      {
        h: "What I got",
        code: [{ title: "Output", code: OUT }],
        p: [
          "The first line for each graph shows its number of edges, its best cut, the random-split expectation m/2 and the maximum mismatch of the Ising identity over all splits, which is exactly 0. That confirms the identity E = m − 2 cut on 64 splits for the ring and 256 for the cube.",
          "The one-layer lines print 4.5 and 0.75 for the ring and 8.3094 and 0.6925 for the cube. These match the closed formula in the fifth guide: three quarters per edge for the ring, and one half plus 1/(3 times the square root of 3), which is 0.6925, per edge for the cube. The lab's coarse grid gives 4.4941 and 8.3037, slightly lower because it does not land exactly on the optimal angles. The two-layer lines print 5.0 and 0.8333 for the ring and 9.6953 and 0.8079 for the cube. These are the values used in the seventh guide.",
        ],
      },
      {
        h: "How each part works",
        p: [
          "The cut table loops over every integer from 0 to 2^n − 1, reads node i's side as bit i, and counts the edges whose end bits differ with an exclusive-or. The simulation starts every amplitude at 1/sqrt(N). A layer multiplies each amplitude by e^(−iγ C), where C is the cut table, and then applies the rotation exp(−iβX) to each qubit by reshaping the vector into an array with one axis of length 2 per qubit and contracting a two-by-two matrix with one axis at a time. The probability of each split is the squared magnitude of its amplitude, and the expected cut is the dot product of the probabilities with the cut table.",
          "The optimiser minimises the negative of the expected cut. Nelder-Mead needs no gradients and is fine for two to four parameters, though it can stop at a local optimum, which is why the script starts it from 30 random points. The random generator is seeded, so a rerun gives the same starting points. I ran the script again on 15 December 2026 and got the same output digit for digit, and a separate search with 300 starts and another seed gave the same two-layer values.",
        ],
      },
      {
        h: "Checks you can run",
        p: [
          "Add the ring of five to the dictionary of graphs, with edges (i, (i + 1) mod 5), and compare your one-layer expected cut with the lab's 3.7451, which is the grid value. Your optimiser should find 3.75, a ratio of 0.9375. That is three quarters of each of the five edges, the triangle-free formula's value for every ring, and the check guide prints it.",
          "Add a third layer. On the ring of eight the ring formula predicts 0.875, and the check guide found 7.0 of 8. On the ring of six the formula does not apply, because six is less than 2p + 2 = 8, and three layers reach an expected cut of 6.0, a ratio of 1. If your search returns less, the likely cause is a poor local optimum, and more random starts should fix it.",
          "Compute the expected best of k samples by passing the probabilities from qaoa_probs into the formula of the sixth guide. Your values should match the lab's table to within the difference between the optimised and the grid angles.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Add weights to the edges. Multiply each edge's contribution to the cut table and the phase by its weight.",
          "Replace the exact simulation by sampling and see how many shots are needed to estimate the expected cut to 0.01.",
          "Write the local search of the fourth guide and measure its worst run on the cube yourself.",
          "Try a graph with 14 or 16 nodes and time the exact simulation. The memory grows as 2^n.",
          "Use the Ising and QUBO Lab's conversion to write the QUBO matrix of the cube and verify its lowest value is minus 12.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading qubit order incorrectly. The script uses node i as bit i, and the reshape puts the highest bit on axis 0, which only matters if you print states.",
          "Trusting the optimiser's output after a single start.",
          "Comparing numbers from the script with the lab's grid values and calling the difference an error. The grid is coarse.",
          "Treating the two-layer values as lab results.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare the one-layer values with the QAOA tab on the ring of six and the cube", href: "/max-cut-lab" },
      { label: "Guide: QAOA with one layer on Max-Cut", href: "/max-cut-lab#qaoa-with-one-layer-on-max-cut" },
      { label: "Guide: More layers and what changes at scale", href: "/max-cut-lab#more-layers-and-what-changes-at-scale" },
    ],
    faq: [
      { q: "Do I need a quantum library?", a: "No. The state is a vector of complex numbers and the gates are matrix operations written in NumPy." },
      { q: "How long does it take?", a: "About five seconds on the computer I used, mostly the 30 searches for two layers on the cube." },
      { q: "Will I get the same numbers?", a: "The identity check and the one-layer values, yes. The two-layer values depend on the starting points and may differ in the later decimals." },
      { q: "Why SciPy?", a: "For the optimiser. Everything else is NumPy." },
      { q: "Can I use it on bigger graphs?", a: "Up to roughly 20 nodes on a laptop, with time and memory doubling for each added node." },
    ],
    related: ["qaoa-with-one-layer-on-max-cut", "more-layers-and-what-changes-at-scale", "max-cut-as-an-ising-energy"],
  },
  {
    slug: "check-the-max-cut-lab",
    title: "Check the Max-Cut lab: four scripts and their real output",
    summary: "The lab's numbers printed by its own code, then checked from outside: an independent NumPy simulation, a published one-layer formula tested on every graph, more layers on rings and the cube, a fresh greedy and local search, and the same circuit built gate by gate in Qiskit. Code and output as run on 15 December 2026.",
    minutes: 10,
    sections: [
      {
        h: "What is being checked, and how",
        p: [
          "The lab computes everything in TypeScript in the browser: the table of cut values, the best cut, the greedy and local search runs, the one-layer QAOA state on a 24 by 24 grid of angles, and the expected best of k samples. A bug in any of these would print a wrong number with the same confidence as a right one. So this guide checks the engine from outside. A short Node script transpiles the lab's own file, lib/quantum/maxcut.ts, prints every value the guides quote, and writes the graphs and results to a JSON file. Three Python scripts then read only that file, never the lab's code, and recompute everything in their own way.",
          "The first Python script uses NumPy to rebuild the cut tables, the one-layer state at the lab's grid angles and the best-of-k values, and tests the published one-layer formula of Wang, Hadfield, Jiang and Rieffel. The second goes beyond the lab: more layers on rings and the cube, the Goemans–Williamson constant, and a separate greedy and local search. The third builds the QAOA circuit from Qiskit gates and compares its output with the lab. To repeat the checks, run the Node script from the repository's root folder, then run the Python scripts in the same folder, so that they find the JSON file.",
        ],
      },
      {
        h: "Step 0: the lab's own numbers",
        p: [
          "This script runs the lab's engine exactly as the page does, on the seven preset graphs, and prints what the four tables show. Every figure in the other guides that comes from the lab can be found in this output, for example the cube's greedy average of 11.193 with a worst run of 8, its grid angles of 2.5133 and 0.3770, and its expected best of 10 QAOA samples, 11.547.",
        ],
        code: [
          { title: "lab.mjs", code: CHECK_LAB, note: "Node 18 or later with the typescript package, run from the repository root." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "Check 1: an independent simulation and the published formula",
        p: [
          "The NumPy script builds each cut table with array operations, simulates the one-layer state by contracting a two-by-two rotation with one axis of the state at a time, and computes the expected best of k from the cumulative distribution. It compares 8 numbers per graph with the lab: the expected cut, the chance of a best cut, and the random and QAOA best of 1, 3 and 10. It then evaluates the formula from Theorem 1 of Wang and coauthors, edge by edge, including the term for triangles, at 20 random pairs of angles on each graph, and compares the total with the exact state. Finally it searches the angles more finely than the lab's grid, and lists every split of the cube that local search cannot improve.",
        ],
        code: [
          { title: "check_numpy.py", code: CHECK_NUMPY, note: "NumPy and SciPy. Reads lab.json from Step 0." },
          { title: "Output", code: CHECK_NUMPY_OUT },
        ],
      },
      {
        h: "What check 1 shows",
        list: [
          "All 56 compared values agree with the lab to 3.3 × 10^−14, so the TypeScript state, probabilities and best-of-k formula are right.",
          "The published one-layer formula matches the exact state to 8.9 × 10^−15 on all seven graphs, including the three with triangles: the two triangles (2 triangles), the complete graph on five nodes (10) and the random graph (7). So the formula is right, and so is my transcription of it.",
          "The finer search finds the true one-layer optima. The lab's grid is never more than 0.012 short. The ring of six reaches 4.5 exactly, the cube 8.3094, and the ring of five 3.75, three quarters of each edge.",
          "The cube has exactly 8 splits that local search cannot improve: the 2 perfect ones and 6 with a cut of 8. Nothing in between. That is why every stuck local search on the cube reports exactly 8, and why the average tells you the trap rate.",
          "Samples needed for a 95 percent chance of seeing a best cut: 382 random splits or 15 QAOA samples on the cube, and 306 or 17 on the Petersen graph.",
        ],
      },
      {
        h: "Check 2: more layers, the 0.878 constant and the classical heuristics",
        p: [
          "This script optimises two and three layers with Nelder-Mead from 40 random starting points each, on the ring of eight and the ring of six, and two layers on the cube with 30 and then 300 starts. It finds the minimum of 2θ/(π(1 − cos θ)), which is the Goemans–Williamson constant. And it reimplements greedy and local search from the descriptions in the fourth guide, with its own random numbers and 4,000 runs per graph. It takes about a minute.",
        ],
        code: [
          { title: "check_layers.py", code: CHECK_LAYERS, note: "NumPy and SciPy. Reads lab.json from Step 0." },
          { title: "Output", code: CHECK_LAYERS_OUT },
        ],
      },
      {
        h: "What check 2 shows",
        list: [
          "The ring formula (2p + 1)/(2p + 2) holds on the ring of eight for p = 1, 2 and 3: 0.75, 0.8333 and 0.875.",
          "It fails on the ring of six at p = 3, where three layers reach a ratio of 1. That is not a contradiction. Wang and coauthors state that the formula holds when the ring has at least 2p + 2 nodes, and six is below eight. I had written in an earlier version of this page that the ring of six would give 0.875 at three layers, without running it. The check corrected that.",
          "The cube's two-layer value of 9.6953, a ratio of 0.8079, is the same with 300 starts as with 30, so it is very likely the optimum.",
          "The constant is 0.878567 at θ = 2.331122, matching the 0.87856 and 2.331122 in the Goemans–Williamson paper.",
          "The separate greedy and local search give the same worst runs as the lab on all seven graphs, and averages within sampling error of the lab's 400 runs. On the cube, local search stopped at 8 in about 18.5 percent of 4,000 runs, against 22 percent of the lab's 400.",
        ],
      },
      {
        h: "Check 3: the same circuit in Qiskit",
        p: [
          "The last script writes one layer of QAOA as a circuit of standard gates: a Hadamard on every qubit, then an RZZ gate on every edge and an RX rotation on every qubit. The lab's phase step is e^(−iγC) with C the number of cut edges, and since each cut edge contributes (1 − Z_i Z_j)/2, this equals RZZ(−γ) on every edge up to a global phase. The lab's mixing step exp(−iβX) is RX(2β). Qiskit simulates the circuit with its own statevector code, and the script compares the expected cut and the chance of a best cut with the lab at the lab's angles. It then counts gates for the cube after compiling to CNOT and single-qubit gates, first with every pair of qubits connected and then with the qubits on a line.",
        ],
        code: [
          { title: "check_qiskit.py", code: CHECK_QISKIT, note: "Qiskit 2.6.3 and NumPy. Reads lab.json from Step 0." },
          { title: "Output", code: CHECK_QISKIT_OUT },
        ],
      },
      {
        h: "What check 3 shows",
        list: [
          "Qiskit's statevector agrees with the lab on all seven graphs to 4.6 × 10^−14. So the lab's angle conventions are the standard ones, once the factor of 2 in RX and the sign in RZZ are taken into account.",
          "One layer on the cube is 12 RZZ gates, 8 RX rotations and 8 Hadamards as written. Compiled with every pair connected it needs 24 CNOTs, two per edge, with a depth of 26.",
          "On a line of qubits the same layer needs 64 CNOTs and a depth of 62, and two layers need 114 and 113. The extra CNOTs are swaps that bring distant qubits together. The exact count depends on the compiler and its settings, so treat it as the size of the effect.",
        ],
      },
      {
        h: "What the checks do not cover",
        list: [
          "The interactive parts of the page, such as the sliders and the drawing of the graphs. The checks cover the numbers, not the interface.",
          "Noise. Every simulation here is exact. Nothing tells you what a device would return.",
          "Graphs larger than ten nodes. The scripts would run up to about twenty, but the lab does not.",
          "The literature results quoted on the page, such as the 16/17 hardness bound. Those come from the papers, listed in the next guide, not from code.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: QAOA tab on the cube, and compare the expected cut with 8.3037", href: "/max-cut-lab" },
      { label: "Guide: QAOA with one layer on Max-Cut", href: "/max-cut-lab#qaoa-with-one-layer-on-max-cut" },
      { label: "Guide: What the papers say about Max-Cut", href: "/max-cut-lab#what-the-papers-say-about-max-cut" },
    ],
    faq: [
      { q: "Why check a lab against itself?", a: "The checks are not against itself. Only the Node script runs the lab's code. The Python scripts read the graphs and the lab's results from a file and recompute them with separate code, including Qiskit's own simulator." },
      { q: "What was the biggest correction?", a: "The ring of six at three layers. An earlier version of the page predicted 0.875 from the ring formula without running it. The run gave 1.0, because the formula needs at least 2p + 2 nodes." },
      { q: "Does matching Qiskit prove the lab is right?", a: "It shows that the lab's state is the standard QAOA state for these angles. The formula check and the NumPy check test the same thing by two more routes." },
      { q: "How long do the checks take?", a: "The Node script and checks 1 and 3 run in seconds. Check 2 takes about a minute, mostly the 300-start search on the cube." },
      { q: "Why 4,000 runs for the heuristics?", a: "To get averages with less sampling error than the lab's 400, so that the comparison shows whether the lab's averages are plausible." },
    ],
    related: ["reproduce-the-max-cut-lab-in-python", "qaoa-with-one-layer-on-max-cut", "what-the-papers-say-about-max-cut"],
  },
  {
    slug: "what-the-papers-say-about-max-cut",
    title: "What the papers say about Max-Cut and QAOA",
    summary: "The eleven sources behind this page, what each one shows, which parts I read, and how each claim on the page connects to it: hardness, the 0.878 guarantee and its limits, the original QAOA paper, the one-layer formula, the ring results and the classical answer.",
    minutes: 9,
    sections: [
      {
        h: "How this guide is built",
        p: [
          "Every claim on this page that does not come from the lab's own code comes from a source I opened. This guide says, for each source, what it shows and how much of it I read. Some I read in full, some only as far as the abstract or the first part, and one only as a publisher's page. Where a claim depends on a part I did not read, the guide says so. The full list with links is in the sources section at the bottom of the page.",
        ],
      },
      {
        h: "How hard Max-Cut is",
        list: [
          "Karp, 1972. The paper that showed many standard problems to be NP-complete. I opened only the publisher's page, whose abstract does not list the problems. That Max-Cut is on the list comes from the Goemans–Williamson paper, which calls it one of Karp's original NP-complete problems.",
          "Goemans and Williamson, 1995, introduction. Notes that Max-Cut is solvable in polynomial time on some special classes of graphs, including planar ones, and cites the papers that show it.",
          "Håstad, 2001. Proves optimal hardness results for many problems. For Max-Cut the summary table gives a hardness factor of 17/16 − ε, improving the earlier 72/71. In the ratio form used on this page: unless P equals NP, no polynomial-time method can guarantee more than about 16/17, roughly 0.941, of the best cut. I read the first part of the paper. The Max-Cut section itself lies beyond it, so I rely on the table.",
          "Khot, Kindler, Mossel and O'Donnell, 2005. Reduce the Unique Games problem to approximating Max-Cut. If the Unique Games Conjecture is true, the Goemans–Williamson ratio of about 0.878567 is the best any polynomial-time method can guarantee. The conjecture is unproven, so this is conditional.",
        ],
      },
      {
        h: "The best classical guarantee",
        p: [
          "Goemans and Williamson give each node a unit vector instead of a side, choose the vectors to make a relaxed version of the cut as large as possible, which is a semidefinite program solvable in polynomial time, and then cut the vectors with a random hyperplane. An edge whose vectors are at angle θ is cut with probability θ/π, while the relaxation counts it as (1 − cos θ)/2. The worst ratio of the two over all angles is the constant α = min 2θ/(π(1 − cos θ)), which the paper gives as greater than 0.87856, reached near θ = 2.331122. The check guide confirms the minimum numerically. The paper also notes that the older one-half method is essentially a fair coin flip for each node, which is the random baseline of the third guide.",
          "Trevisan's 2008 method shows a different route: a spectral method based on the smallest eigenvalue of the adjacency matrix, applied repeatedly, with a guaranteed ratio of 0.531 and a running time of about n² for n nodes. It is weaker than 0.878 but needs no semidefinite program. I read its abstract.",
        ],
      },
      {
        h: "The original QAOA paper",
        list: [
          "Farhi, Goldstone and Gutmann, 2014, introduce the algorithm: alternate a phase set by the cost with a mixing rotation, p times, and choose the 2p angles to make the expected cost large.",
          "They show that the best expected value cannot fall as p grows, and that it tends to the maximum as p goes to infinity, by comparing the circuit with a slow adiabatic change. They add that this limit may be misleading, since p may need to be very large.",
          "On rings they optimise numerically for p = 1 to 6 and find an expected cut of n(2p + 1)/(2p + 2), a ratio of 3/4, 5/6, 7/8 and so on. They present it as the conclusion of the numerics, not as a theorem.",
          "On three-regular graphs they prove that one layer always gives a cut of at least 0.6924 times the best, and note that this is weaker than known classical algorithms.",
          "They also estimate how many measurements are needed to see a string near the expected value, of order m log m for m edges in one estimate, which is the reason the sixth guide treats samples and best of k with care.",
        ],
      },
      {
        h: "The one-layer formula and the ring",
        p: [
          "Wang, Hadfield, Jiang and Rieffel, 2018, derive the expected value of one edge after one layer on any graph, as a function of the two angles, the degrees of its two ends and the number of triangles it lies on. The fifth guide quotes it, and the check guide tests it against the exact state on all seven lab graphs, with a largest difference of 8.9 × 10^−15. For triangle-free graphs where every node has the same degree, they give the optimum in closed form: 0.692 for degree three and 0.75 for rings. They use a mapping to fermions to treat the ring at any number of layers, show that the ring's ratio does not depend on its size once it has at least 2p + 2 nodes, and list numerical values matching (2p + 1)/(2p + 2) up to p = 10. They describe the formula as a conjecture of Farhi and coauthors that remained open. I did not check whether it was proved later.",
        ],
      },
      {
        h: "The classical answer to low-depth QAOA",
        p: [
          "Hastings, 2019, compares one-layer QAOA with classical algorithms that are also local, in the sense that each node's choice depends only on its neighbourhood. He shows that a single step of such a classical algorithm beats one-layer QAOA on every triangle-free Max-Cut instance. For most degrees an existing threshold algorithm already does so, and for the few exceptions (the text names degrees 3, 4, 6 and 11) he gives modified classical algorithms that do. This is the published version of the point the lab makes on small graphs: one layer of QAOA is not a strong solver.",
        ],
      },
      {
        h: "Angles: hard to find, but reusable",
        list: [
          "McClean and coauthors, 2018, show that for a broad class of parameterised circuits started at random, the gradient is almost always exponentially small in the number of qubits. Their abstract does not mention QAOA, and QAOA's structured circuit is not obviously in that class, so I quote it only as a warning about angle searches in general.",
          "Brandão, Broughton, Farhi, Gutmann and Neven, 2018, prove for low-depth QAOA on Max-Cut on large three-regular graphs that the expected cut at fixed angles concentrates: it is nearly the same for typical instances. So angles found on one instance can be reused on others, and their simulations suggest good angles at about 10 bits stay good at about 24. This would cut the cost of the classical search on a device.",
        ],
      },
      {
        h: "The Ising form",
        p: [
          "Lucas, 2014, collects Ising formulations of many NP-complete problems. In the part I read, the graph partitioning section uses the edge term (1 − s_u s_v)/2 to count edges between the two sides, and notes that with a negative coefficient on it the goal becomes maximising that count. That is the Max-Cut energy of the second guide. Graph partitioning adds a second term to force the two sides to be the same size, which Max-Cut does not have.",
        ],
      },
      {
        h: "Claims the papers do not support",
        list: [
          "That QAOA beats classical methods on Max-Cut. None of the sources shows that, and Hastings shows the opposite for one layer on triangle-free graphs.",
          "That the ring formula is a theorem for every p. In the sources I read it is a numerical result and a conjecture.",
          "That 0.878 is the limit for every algorithm. It is the limit for polynomial-time algorithms only if the Unique Games Conjecture holds. Unconditionally, the known limit is 16/17.",
          "That barren plateaus doom QAOA. The source I read does not discuss QAOA.",
        ],
      },
    ],
    tryIt: [
      { label: "Guide: Random cuts and the one-half guarantee", href: "/max-cut-lab#random-cuts-and-the-one-half-guarantee" },
      { label: "Guide: More layers and what changes at scale", href: "/max-cut-lab#more-layers-and-what-changes-at-scale" },
      { label: "Guide: Check the Max-Cut lab", href: "/max-cut-lab#check-the-max-cut-lab" },
    ],
    faq: [
      { q: "Which source matters most for judging a quantum Max-Cut result?", a: "Goemans and Williamson, because their 0.878 guarantee is the bar a method must clear in the worst case, and Hastings, because he shows that one-layer QAOA loses even to simple local classical algorithms on triangle-free graphs." },
      { q: "Is 0.6924 a lab result or a paper result?", a: "Both. Farhi and coauthors prove it as the one-layer guarantee on three-regular graphs, and the lab's cube, which is three-regular and triangle-free, reaches 0.69245 in the finer search, the same value given to five decimals." },
      { q: "Did you read every paper in full?", a: "No. Each entry in the sources list says how much I read, from the full paper to only the abstract or the publisher's page." },
      { q: "What would change these conclusions?", a: "A proof or a convincing experiment that QAOA at some depth beats the best classical methods on a family of large graphs at equal cost. None of the sources here gives one." },
      { q: "Why is Karp only cited through another paper?", a: "Because the page I could open showed only the abstract, which does not list the problems. I say so in the source note instead of claiming to have read the list." },
    ],
    related: ["random-cuts-and-the-one-half-guarantee", "qaoa-with-one-layer-on-max-cut", "check-the-max-cut-lab"],
  },
];
