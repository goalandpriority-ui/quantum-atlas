import type { Reference } from "@/lib/content/gatesGuide";

export const PORTFOLIO_REVIEWED = "15 December 2026";

export type PfSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "assets" | "subsets" | "grid" | "size" | "encoded" | "frontier";
};

export type PfGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: PfSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "“Harry Markowitz,” The Concise Encyclopedia of Economics (Econlib), with his “Portfolio selection,” Journal of Finance 7, no. 1, 77–91 (1952) in its list of works", url: "https://www.econlib.org/library/Enc1/bios/Markowitz.html", note: "Read the entry. It says Markowitz showed how to measure the risk of securities and combine them in a portfolio to get the maximum return for a given risk, and that he shared the 1990 Nobel Prize with William Sharpe and Merton Miller. I did not open the 1952 paper itself." },
  { label: "S. Boyd, L. Vandenberghe and P. Nobel, Convex Optimization, lecture slides for chapter 1, Stanford EE364a", url: "https://web.stanford.edu/class/ee364a/lectures/intro.pdf", note: "Read the introduction. Linear and quadratic programs are among the convex problems that the slides say can be solved reliably and efficiently, and the solvers are reliable enough to be embedded in other software." },
  { label: "R. O. Michaud, “The Markowitz optimization enigma: is ‘optimized’ optimal?” Financial Analysts Journal 45, no. 1, 31–42 (1989), DOI 10.2469/faj.v45.n1.31", url: "https://rpc.cfainstitute.org/research/financial-analysts-journal/1989/the-markowitz-optimization-enigma-is-optimized-optimal", note: "Read the publisher's summary; the full article is for CFA members. Its main point is that mean-variance optimisation tends to maximise the effects of errors in the inputs, and that unconstrained optimisation can do worse than simple equal weighting." },
  { label: "D. Bienstock, “Computational study of a family of mixed-integer quadratic programming problems,” Mathematical Programming 74, 121–140 (1996), DOI 10.1007/BF02592208", url: "https://link.springer.com/doi/10.1007/BF02592208", note: "Read the abstract. A branch-and-cut method for quadratic programs with an upper bound on the number of positive variables, a kind that arises in finance, solves the largest real-life problems the author had in a few minutes." },
  { label: "A. Lucas, “Ising formulations of many NP problems,” Frontiers in Physics 2, 5 (2014), DOI 10.3389/fphy.2014.00005; preprint arXiv:1302.5843", url: "https://www.frontiersin.org/journals/physics/articles/10.3389/fphy.2014.00005/full", note: "Read the sections on constraints. Rules are enforced by penalty terms that raise the energy of states that break them, with the penalty weight A chosen large enough against the objective weight B that breaking a rule never pays. The paper also warns that hardware with limited precision struggles with very different energy scales." },
  { label: "G. Rosenberg, P. Haghnegahdar, P. Goddard, P. Carr, K. Wu and M. López de Prado, “Solving the optimal trading trajectory problem using a quantum annealer,” DOI 10.1109/JSTSP.2016.2574703; preprint arXiv:1508.06182 (2015)", url: "https://arxiv.org/abs/1508.06182v2", note: "Read the abstract. A multi-period portfolio problem with transaction costs, written in integer form for a D-Wave annealer, comparing several ways to encode integers in bits. The authors note that the discrete problem is much harder than the continuous one and that the hardware limited the size." },
  { label: "D. Venturelli and A. Kondratyev, “Reverse quantum annealing approach to portfolio optimization problems,” Quantum Machine Intelligence 1, 17–30 (2019), DOI 10.1007/s42484-019-00001-w; preprint arXiv:1810.08584", url: "https://ar5iv.labs.arxiv.org/html/1810.08584", note: "Read the abstract, method and hardware sections. A binary select-or-not portfolio problem on a D-Wave 2000Q, with each logical variable embedded as a chain of about N/4 + 1 physical qubits. Reverse annealing was more than 100 times faster than forward annealing on average, and the authors report a limited speed-up over a genetic algorithm." },
  { label: "S. Brandhofer et al., “Benchmarking the performance of portfolio optimization with QAOA,” Quantum Information Processing 22, 25 (2023), DOI 10.1007/s11128-022-03766-5; preprint arXiv:2207.10555", url: "https://link.springer.com/content/pdf/10.1007/s11128-022-03766-5.pdf", note: "Read the paper. A cardinality-constrained binary portfolio problem with 5 and 10 assets, so 5 and 10 qubits, studied in simulation with and without noise. It does not compare with classical solvers, and notes that a quantum advantage of QAOA has not been proven." },
  { label: "D. A. Herman et al., “A survey of quantum computing for finance,” arXiv:2201.02773 (2022)", url: "https://arxiv.org/abs/2201.02773v4", note: "Read the introduction and the start of the optimisation chapter; I could not reach the portfolio subsection. Its table of classical methods lists interior-point methods for convex cases and branch-and-bound for non-convex ones, and it calls many quantum algorithms for combinatorial optimisation heuristic, with no proven asymptotic benefit." },
];
const DEMO = `import itertools
import numpy as np
from scipy.optimize import minimize

mu = np.array([0.06, 0.08, 0.10, 0.12, 0.07, 0.15])
sigma = np.array([0.10, 0.14, 0.18, 0.22, 0.12, 0.30])
load = np.array([0.6, 0.5, 0.7, 0.65, 0.4, 0.55])
rho = np.outer(load, load)
np.fill_diagonal(rho, 1.0)
S = np.outer(sigma, sigma) * rho
n = 6
q = 3.0

def cost(w):
    return q * w @ S @ w - mu @ w

# 1. the best possible long-only, fully invested portfolio (a convex problem)
res = minimize(cost, np.ones(n) / n, method="SLSQP", bounds=[(0, 1)] * n,
               constraints=[{"type": "eq", "fun": lambda w: w.sum() - 1}],
               options={"ftol": 1e-14, "maxiter": 1000})
print("best long-only cost", round(res.fun, 5), "weights", np.round(res.x, 3))

# 2. best equal-weight subset of each size, and the smallest penalty for exactly K assets
def held(mask):
    return np.array([(mask >> i) & 1 for i in range(n)], float)

def eq(mask):
    w = held(mask)
    return w / w.sum() if w.sum() else w

best = {}
for K in range(1, n + 1):
    cands = [(cost(eq(m)), m) for m in range(1, 1 << n) if bin(m).count("1") == K]
    best[K] = min(cands)
for K in range(1, n + 1):
    need = 0.0
    for m in range(1 << n):
        d = bin(m).count("1") - K
        if d == 0:
            continue
        o = cost(held(m) / K)  # the QUBO gives every held asset weight 1/K, legal or not
        need = max(need, (best[K][0] - o) / d ** 2)
    letters = "".join("ABCDEF"[i] for i in range(n) if (best[K][1] >> i) & 1)
    print("K", K, "best", letters, "cost", round(best[K][0], 5), "smallest penalty", round(need, 5))

# 3. best allocation of T units of 1/T, trying every allocation
def grid(T):
    top, arg = 1e9, None
    for c in itertools.product(range(T + 1), repeat=n - 1):
        if sum(c) <= T:
            w = np.array(list(c) + [T - sum(c)]) / T
            v = cost(w)
            if v < top:
                top, arg = v, w
    return top, arg
for T in (4, 6, 8, 10, 12):
    v, w = grid(T)
    print("T", T, "best grid cost", round(v, 5), "units", np.round(w * T).astype(int))

# 4. the same problem on 12 qubits, two bits per asset, six units, budget penalty
U = 6
def ground(lam):
    top, arg = 1e9, None
    for m in range(1 << (2 * n)):
        u = np.array([((m >> (2 * i)) & 1) + 2 * ((m >> (2 * i + 1)) & 1) for i in range(n)], float)
        e = cost(u / U) + lam * (u.sum() - U) ** 2
        if e < top - 1e-12:
            top, arg = e, u
    return arg
for lam in (0.0015, 0.0045):
    u = ground(lam)
    print("penalty", lam, "units", u.astype(int), "spent", int(u.sum()))`;

const OUT = `best long-only cost -0.05615 weights [0.136 0.226 0.106 0.129 0.297 0.106]
K 1 best A cost -0.03 smallest penalty 0.00952
K 2 best BE cost -0.04446 smallest penalty 0.01188
K 3 best BCE cost -0.04905 smallest penalty 0.00691
K 4 best ABDE cost -0.05171 smallest penalty 0.00376
K 5 best ABDEF cost -0.05279 smallest penalty 0.00142
K 6 best ABCDEF cost -0.05375 smallest penalty 0.0
T 4 best grid cost -0.05171 units [1 1 0 1 1 0]
T 6 best grid cost -0.05455 units [1 1 0 1 2 1]
T 8 best grid cost -0.05592 units [1 2 1 1 2 1]
T 10 best grid cost -0.05592 units [2 2 1 1 3 1]
T 12 best grid cost -0.05578 units [2 3 1 2 3 1]
penalty 0.0015 units [1 2 0 1 2 1] spent 7
penalty 0.0045 units [1 1 0 1 2 1] spent 6`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
// Transpile the lab's engine (lib/quantum/portfolio.ts) and load it.
const src = ts.transpileModule(fs.readFileSync("lib/quantum/portfolio.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
fs.mkdirSync("_chk", { recursive: true });
fs.writeFileSync("_chk/portfolio.mjs", src);
const P = await import(process.cwd() + "/_chk/portfolio.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
const pc = (x, d = 2) => (100 * x).toFixed(d);
const L = "ABCDEF";
const nm = (m) => [...L].filter((_, i) => (m >> i) & 1).join("");

const eq = P.equalWeights(63);
console.log("1. equal weights: return", pc(P.expReturn(eq)), "vol", pc(Math.sqrt(P.variance(eq))), "cost q=3", P.cost(eq, 3).toFixed(5));
const ab = [0.5, 0.5, 0, 0, 0, 0];
console.log("   AB 50/50: var", P.variance(ab).toFixed(5), "vol", pc(Math.sqrt(P.variance(ab))), "corr AB", P.corr(0, 1).toFixed(3), "cov AB", P.cov(0, 1).toFixed(5));
let lo = 9, hi = 0, lop, hip;
for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { const c = P.corr(i, j); if (c < lo) { lo = c; lop = L[i] + L[j]; } if (c > hi) { hi = c; hip = L[i] + L[j]; } }
console.log("   corr range", lo.toFixed(3), lop, hi.toFixed(3), hip);
lab.cont = {};
for (const q of [1, 3, 8]) {
  const c = P.continuousBest(q);
  lab.cont[q] = c;
  console.log(\`2. q=\${q} continuous cost \${c.cost.toFixed(5)} weights \${c.weights.map((w) => (100 * w).toFixed(1)).join(" ")} ret \${pc(P.expReturn(c.weights))} vol \${pc(Math.sqrt(P.variance(c.weights)))}\`);
}
lab.sub = {};
for (let K = 1; K <= 6; K++) {
  const b = P.bestSubset(K, 3), mp = P.minPenaltySubset(K, 3);
  lab.sub[K] = { mask: b.mask, cost: b.cost, mp, feasible: b.feasible };
  // check the QUBO ground state at 0.99 and 1.01 of the penalty
  const below = P.quboGround(P.subsetQubo(K, 3, mp * 0.99)), above = P.quboGround(P.subsetQubo(K, 3, mp * 1.01 + 1e-9));
  console.log(\`3. K=\${K} subsets \${b.feasible} best \${nm(b.mask)} ret \${pc(b.ret)} vol \${pc(b.vol)} cost \${b.cost.toFixed(5)} smallest penalty \${mp.toFixed(5)}  ground at 0.99x holds \${P.popcount(below.k)}, at 1.01x holds \${P.popcount(above.k)} (\${nm(above.k)}), E-cost \${(above.e - b.cost).toExponential(1)}\`);
}
lab.grid = {};
for (const T of [2, 3, 4, 6, 8, 10, 12]) {
  const g = P.gridBest(T, 3);
  lab.grid[T] = g;
  console.log(\`4. T=\${T} count \${g.count} cost \${g.cost.toFixed(5)} gap \${(g.cost - lab.cont[3].cost).toFixed(5)} units \${g.weights.map((w) => Math.round(w * T)).join(" ")}\`);
}
lab.enc = {};
for (const q of [1, 3, 8]) {
  const mp = P.encodedMinPenalty(6, q, 2);
  const a = P.encodedGround(6, q, mp * 0.8, 2), b = P.encodedGround(6, q, mp * 1.2, 2);
  lab.enc[q] = { mp, a: a.units, b: b.units };
  console.log(\`5. q=\${q} encoded smallest penalty \${mp.toFixed(5)}  at 80%: \${a.units.join(" ")} spent \${a.total}  at 120%: \${b.units.join(" ")} spent \${b.total}\`);
}
for (const lam of [0.0015, 0.0045]) { const g = P.encodedGround(6, 3, lam, 2); console.log(\`   q=3 penalty \${lam}: \${g.units.join(" ")} spent \${g.total}\`); }
for (const [n, b] of [[6, 2], [6, 4], [20, 2], [20, 4], [50, 3], [100, 4], [500, 4]]) console.log(\`6. n=\${n} b=\${b} units 0..\${P.unitsFor(b)} qubits \${P.qubitCount(n, b)} pairs \${P.pairTerms(n, b)}\`);
const par = P.paretoSubsets();
lab.pareto = par.map((s) => ({ mask: s.mask, vol: s.vol, ret: s.ret }));
console.log(\`7. pareto count \${par.length}:\`, par.map((s) => \`\${nm(s.mask)} \${pc(s.vol)}/\${pc(s.ret)}\`).join("; "));
const sA = P.equalWeights(1), sABE = P.equalWeights(0b10011);
console.log("   A cost q=3", P.cost(sA, 3).toFixed(5), "ABE vol", pc(Math.sqrt(P.variance(sABE))), "ret", pc(P.expReturn(sABE)));
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `1. equal weights: return 9.67 vol 11.96 cost q=3 -0.05375
   AB 50/50: var 0.00950 vol 9.75 corr AB 0.300 cov AB 0.00420
   corr range 0.200 BE 0.455 CD
2. q=1 continuous cost -0.09103 weights 0.0 7.2 18.7 38.2 0.0 35.9 ret 12.41 vol 18.19
2. q=3 continuous cost -0.05615 weights 13.6 22.6 10.6 12.9 29.7 10.6 ret 8.90 vol 10.47
2. q=8 continuous cost -0.01519 weights 38.5 20.8 4.0 2.8 32.0 2.0 ret 7.24 vol 8.46
3. K=1 subsets 6 best A ret 6.00 vol 10.00 cost -0.03000 smallest penalty 0.00952  ground at 0.99x holds 2, at 1.01x holds 1 (A), E-cost -3.5e-18
3. K=2 subsets 15 best BE ret 7.50 vol 10.09 cost -0.04446 smallest penalty 0.01188  ground at 0.99x holds 3, at 1.01x holds 2 (BE), E-cost 6.9e-18
3. K=3 subsets 20 best BCE ret 8.33 vol 10.69 cost -0.04905 smallest penalty 0.00691  ground at 0.99x holds 4, at 1.01x holds 3 (BCE), E-cost 0.0e+0
3. K=4 subsets 15 best ABDE ret 8.25 vol 10.13 cost -0.05171 smallest penalty 0.00376  ground at 0.99x holds 5, at 1.01x holds 4 (ABDE), E-cost 6.9e-18
3. K=5 subsets 6 best ABDEF ret 9.60 vol 12.00 cost -0.05279 smallest penalty 0.00142  ground at 0.99x holds 6, at 1.01x holds 5 (ABDEF), E-cost -1.4e-17
3. K=6 subsets 1 best ABCDEF ret 9.67 vol 11.96 cost -0.05375 smallest penalty 0.00000  ground at 0.99x holds 6, at 1.01x holds 6 (ABCDEF), E-cost -1.4e-17
4. T=2 count 21 cost -0.04446 gap 0.01169 units 0 1 0 0 1 0
4. T=3 count 56 cost -0.04905 gap 0.00710 units 0 1 1 0 1 0
4. T=4 count 126 cost -0.05171 gap 0.00443 units 1 1 0 1 1 0
4. T=6 count 462 cost -0.05455 gap 0.00160 units 1 1 0 1 2 1
4. T=8 count 1287 cost -0.05592 gap 0.00023 units 1 2 1 1 2 1
4. T=10 count 3003 cost -0.05592 gap 0.00023 units 2 2 1 1 3 1
4. T=12 count 6188 cost -0.05578 gap 0.00037 units 2 3 1 2 3 1
5. q=1 encoded smallest penalty 0.00916  at 80%: 0 1 2 2 0 2 spent 7  at 120%: 0 1 1 2 0 2 spent 6
5. q=3 encoded smallest penalty 0.00302  at 80%: 1 2 0 1 2 1 spent 7  at 120%: 1 1 0 1 2 1 spent 6
5. q=8 encoded smallest penalty 0.00554  at 80%: 2 1 0 0 2 0 spent 5  at 120%: 3 1 0 0 2 0 spent 6
   q=3 penalty 0.0015: 1 2 0 1 2 1 spent 7
   q=3 penalty 0.0045: 1 1 0 1 2 1 spent 6
6. n=6 b=2 units 0..3 qubits 12 pairs 66
6. n=6 b=4 units 0..15 qubits 24 pairs 276
6. n=20 b=2 units 0..3 qubits 40 pairs 780
6. n=20 b=4 units 0..15 qubits 80 pairs 3160
6. n=50 b=3 units 0..7 qubits 150 pairs 11175
6. n=100 b=4 units 0..15 qubits 400 pairs 79800
6. n=500 b=4 units 0..15 qubits 2000 pairs 1999000
7. pareto count 19: ABE 8.49/7.00; ABCE 9.43/7.75; ABDE 10.13/8.25; ABCDE 10.54/8.60; ACDE 11.32/8.75; ABCEF 11.53/9.20; BCDE 11.75/9.25; ABCDEF 11.96/9.67; ACDEF 12.95/10.00; BCDEF 13.25/10.40; BDEF 13.67/10.50; CDEF 14.83/11.00; BCDF 15.33/11.25; DEF 15.97/11.33; BDF 16.61/11.67; CDF 18.12/12.33; CF 20.25/12.50; DF 21.54/13.50; F 30.00/15.00
   A cost q=3 -0.03000 ABE vol 8.49 ret 7.00`;

const CHECK_PY = `# Independent check of the portfolio lab, written without the lab's code. Reads lab.json from check_lab.mjs.
import itertools, json, math
import numpy as np
from scipy.optimize import minimize, brentq
lab = json.load(open("lab.json"))
mu = np.array([.06, .08, .10, .12, .07, .15]); sg = np.array([.10, .14, .18, .22, .12, .30]); ld = np.array([.6, .5, .7, .65, .4, .55])
R = np.outer(ld, ld); np.fill_diagonal(R, 1); S = np.outer(sg, sg) * R; n = 6
L = "ABCDEF"; nm = lambda m: "".join(L[i] for i in range(n) if (m >> i) & 1)
bits = lambda m: np.array([(m >> i) & 1 for i in range(n)], float)
cost = lambda w, q: q * w @ S @ w - mu @ w
worst = 0.0
def cmp(a, b):
    global worst; worst = max(worst, abs(a - b))

print("1. smallest eigenvalue of the covariance matrix (positive means convex):", f"{np.linalg.eigvalsh(S).min():.3e}")
cont = {}
for q in (1, 3, 8):
    best = None
    for start in np.eye(n) * 0.9 + 0.1 / n:  # six different starting points
        r = minimize(lambda w: cost(w, q), start, method="SLSQP", bounds=[(0, 1)] * n,
                     constraints=[{"type": "eq", "fun": lambda w: w.sum() - 1}], options={"ftol": 1e-15, "maxiter": 2000})
        if best is None or r.fun < best.fun: best = r
    cont[q] = best
    cmp(best.fun, lab["cont"][str(q)]["cost"])
    print(f"   q={q}: cost {best.fun:.6f}, lab {lab['cont'][str(q)]['cost']:.6f}; weights {np.round(100*best.x,2)}; return {100*mu@best.x:.2f}% vol {100*math.sqrt(best.x@S@best.x):.2f}%; max weight diff to lab {np.abs(best.x-np.array(lab['cont'][str(q)]['weights'])).max():.1e}")

print("2. minimum-variance portfolio with shorting allowed (closed form):")
one = np.ones(n); Si = np.linalg.inv(S); w = Si @ one / (one @ Si @ one)
print("   weights %", np.round(100 * w, 2), "vol %.2f%%" % (100 * math.sqrt(w @ S @ w)))

print("3. best equal-weight subsets at q=3 and the smallest penalty for the K-asset QUBO (weight 1/K on every held asset):")
for K in range(1, n + 1):
    legal = [(cost(bits(m) / K, 3), m) for m in range(1, 64) if bin(m).count("1") == K]
    bc, bm = min(legal)
    need = max([(bc - cost(bits(m) / K, 3)) / (bin(m).count("1") - K) ** 2 for m in range(64) if bin(m).count("1") != K] + [0.0])
    def held(lam):
        E = [cost(bits(m) / K, 3) + lam * (bin(m).count("1") - K) ** 2 for m in range(64)]
        return bin(int(np.argmin(E))).count("1")
    cmp(bc, lab["sub"][str(K)]["cost"]); cmp(need, lab["sub"][str(K)]["mp"])
    print(f"   K={K}: {nm(bm)} cost {bc:.5f}, smallest penalty {need:.5f} (lab {lab['sub'][str(K)]['mp']:.5f}); held at 0.99x {held(need*0.99)}, at 1.01x {held(need*1.01+1e-12)}")

print("4. grids at q=3, every allocation by itertools:")
for T in (2, 3, 4, 6, 8, 10, 12):
    top, arg, cnt = 9, None, 0
    for c in itertools.product(range(T + 1), repeat=n - 1):
        if sum(c) <= T:
            cnt += 1; u = np.array(list(c) + [T - sum(c)]); v = cost(u / T, 3)
            if v < top - 1e-13: top, arg = v, u
    cmp(top, lab["grid"][str(T)]["cost"])
    print(f"   T={T}: {cnt} allocations (C(T+5,5) = {math.comb(T+5,5)}), best {top:.5f}, units {arg}, gap {top-cont[3].fun:.5f}")

print("5. twelve-qubit encoding, every bit string, penalty threshold by bisection:")
U2 = np.array([[((m >> (2 * i)) & 1) + 2 * ((m >> (2 * i + 1)) & 1) for i in range(n)] for m in range(4096)], float)
for q in (1, 3, 8):
    obj = np.array([cost(u / 6, q) for u in U2]); viol = (U2.sum(1) - 6) ** 2
    spent = lambda lam: int(U2[int(np.argmin(obj + lam * viol))].sum())
    lo, hi = 0.0, 1.0
    for _ in range(60):
        mid = (lo + hi) / 2
        if spent(mid) == 6: hi = mid
        else: lo = mid
    bis = max(globals().get("bis", 0.0), abs(hi - lab["enc"][str(q)]["mp"])); globals()["bis"] = bis
    a, b = U2[int(np.argmin(obj + 0.8 * hi * viol))], U2[int(np.argmin(obj + 1.2 * hi * viol))]
    print(f"   q={q}: smallest penalty {hi:.5f} (lab {lab['enc'][str(q)]['mp']:.5f}); 80%: {a.astype(int)} spent {int(a.sum())}; 120%: {b.astype(int)} spent {int(b.sum())}")

print("6. frontier of equal-weight subsets:")
pts = [(math.sqrt(bits(m) @ S @ bits(m)) / bin(m).count("1"), mu @ bits(m) / bin(m).count("1"), m) for m in range(1, 64)]
eff = sorted([p for p in pts if not any(o[0] <= p[0] and o[1] >= p[1] and (o[0] < p[0] or o[1] > p[1]) for o in pts)])
print(f"   {len(eff)} efficient of 63; lab {len(lab['pareto'])}; same sets: {[p[2] for p in eff] == [s['mask'] for s in lab['pareto']]}")
print("   ", "; ".join(f"{nm(m)} {100*v:.3f}/{100*r:.2f}" for v, r, m in eff[:3]), "...")

print("7. the q that gives a 12% volatility limit, and the portfolio there:")
def solve(q):
    r = minimize(lambda w: cost(w, q), cont[3].x, method="SLSQP", bounds=[(0, 1)] * n,
                 constraints=[{"type": "eq", "fun": lambda w: w.sum() - 1}], options={"ftol": 1e-15, "maxiter": 2000})
    return r.x
qs = brentq(lambda q: math.sqrt(solve(q) @ S @ solve(q)) - 0.12, 1, 3, xtol=1e-10)
w12 = solve(qs)
print(f"   q = {qs:.4f}; weights % {np.round(100*w12,1)}; return {100*mu@w12:.2f}%, vol {100*math.sqrt(w12@S@w12):.3f}%")
# same answer posed directly: maximise return subject to volatility <= 12%
r = minimize(lambda w: -mu @ w, cont[3].x, method="SLSQP", bounds=[(0, 1)] * n,
             constraints=[{"type": "eq", "fun": lambda w: w.sum() - 1}, {"type": "ineq", "fun": lambda w: 0.0144 - w @ S @ w}], options={"ftol": 1e-15, "maxiter": 2000})
print(f"   max return with vol <= 12%: {100*mu@r.x:.3f}%, weights % {np.round(100*r.x,1)}, largest weight difference {np.abs(r.x-w12).max():.1e}")

print("8. counts:")
print(f"   C(149,49) = {math.comb(149,49):.3e}; C(50,10) = {math.comb(50,10):,}; C(100,10) = {math.comb(100,10):,}; 2^20-1 = {2**20-1:,}; 2^50 = {2**50:.2e}; 2^100 = {2**100:.2e}; 2^80 = {2**80:.2e}")
print(f"largest difference from the lab in costs and subset penalties: {worst:.1e}; in the encoded penalties, found by bisection on both sides: {bis:.1e}")`;

const CHECK_PY_OUT = `1. smallest eigenvalue of the covariance matrix (positive means convex): 7.085e-03
   q=1: cost -0.091031, lab -0.091031; weights [ 0.    7.24 18.69 38.17  0.   35.9 ]; return 12.41% vol 18.19%; max weight diff to lab 2.0e-08
   q=3: cost -0.056149, lab -0.056149; weights [13.58 22.63 10.63 12.88 29.65 10.63]; return 8.90% vol 10.47%; max weight diff to lab 8.4e-09
   q=8: cost -0.015189, lab -0.015189; weights [38.45 20.8   3.95  2.84 31.99  1.96]; return 7.24% vol 8.46%; max weight diff to lab 9.9e-09
2. minimum-variance portfolio with shorting allowed (closed form):
   weights % [ 5.338e+01  1.971e+01 -5.000e-02 -3.190e+00  3.339e+01 -3.240e+00] vol 8.08%
3. best equal-weight subsets at q=3 and the smallest penalty for the K-asset QUBO (weight 1/K on every held asset):
   K=1: A cost -0.03000, smallest penalty 0.00952 (lab 0.00952); held at 0.99x 2, at 1.01x 1
   K=2: BE cost -0.04446, smallest penalty 0.01188 (lab 0.01188); held at 0.99x 3, at 1.01x 2
   K=3: BCE cost -0.04905, smallest penalty 0.00691 (lab 0.00691); held at 0.99x 4, at 1.01x 3
   K=4: ABDE cost -0.05171, smallest penalty 0.00376 (lab 0.00376); held at 0.99x 5, at 1.01x 4
   K=5: ABDEF cost -0.05279, smallest penalty 0.00142 (lab 0.00142); held at 0.99x 6, at 1.01x 5
   K=6: ABCDEF cost -0.05375, smallest penalty 0.00000 (lab 0.00000); held at 0.99x 6, at 1.01x 6
4. grids at q=3, every allocation by itertools:
   T=2: 21 allocations (C(T+5,5) = 21), best -0.04446, units [0 1 0 0 1 0], gap 0.01169
   T=3: 56 allocations (C(T+5,5) = 56), best -0.04905, units [0 1 1 0 1 0], gap 0.00710
   T=4: 126 allocations (C(T+5,5) = 126), best -0.05171, units [1 1 0 1 1 0], gap 0.00443
   T=6: 462 allocations (C(T+5,5) = 462), best -0.05455, units [1 1 0 1 2 1], gap 0.00160
   T=8: 1287 allocations (C(T+5,5) = 1287), best -0.05592, units [1 2 1 1 2 1], gap 0.00023
   T=10: 3003 allocations (C(T+5,5) = 3003), best -0.05592, units [2 2 1 1 3 1], gap 0.00023
   T=12: 6188 allocations (C(T+5,5) = 6188), best -0.05578, units [2 3 1 2 3 1], gap 0.00037
5. twelve-qubit encoding, every bit string, penalty threshold by bisection:
   q=1: smallest penalty 0.00916 (lab 0.00916); 80%: [0 1 2 2 0 2] spent 7; 120%: [0 1 1 2 0 2] spent 6
   q=3: smallest penalty 0.00302 (lab 0.00302); 80%: [1 2 0 1 2 1] spent 7; 120%: [1 1 0 1 2 1] spent 6
   q=8: smallest penalty 0.00554 (lab 0.00554); 80%: [2 1 0 0 2 0] spent 5; 120%: [3 1 0 0 2 0] spent 6
6. frontier of equal-weight subsets:
   19 efficient of 63; lab 19; same sets: True
    ABE 8.491/7.00; ABCE 9.425/7.75; ABDE 10.130/8.25 ...
7. the q that gives a 12% volatility limit, and the portfolio there:
   q = 2.2517; weights % [ 0.4 23.6 14.2 18.2 28.4 15.2]; return 9.79%, vol 12.000%
   max return with vol <= 12%: 9.788%, weights % [ 0.4 23.6 14.2 18.2 28.4 15.2], largest weight difference 8.6e-08
8. counts:
   C(149,49) = 6.710e+39; C(50,10) = 10,272,278,170; C(100,10) = 17,310,309,456,440; 2^20-1 = 1,048,575; 2^50 = 1.13e+15; 2^100 = 1.27e+30; 2^80 = 1.21e+24
largest difference from the lab in costs and subset penalties: 3.5e-17; in the encoded penalties, found by bisection on both sides: 4.4e-09`;

export const guides: PfGuide[] = [
  {
    slug: "mean-variance-portfolios-in-plain-words",
    title: "Mean-variance portfolios in plain words",
    summary: "Expected return, risk as variance, why mixing assets removes some risk, a two-asset hand calculation and a six-asset case, and the single cost function the lab minimises.",
    minutes: 7,
    sections: [
      {
        h: "Two numbers per portfolio",
        p: [
          "A portfolio is a way of splitting a fixed amount of money across several assets. The weights are the shares, and they add up to one. In the mean-variance view, which goes back to Harry Markowitz's paper “Portfolio selection” in the Journal of Finance in 1952, a portfolio is described by only two numbers. The Concise Encyclopedia of Economics, listed in the sources, sums up his contribution as showing how to measure the risk of securities and combine them to get the maximum return for a given risk. The first is its expected return, the weighted average of the assets' expected returns. The second is its risk, measured as the variance of its return, or equivalently the volatility, which is the square root of the variance. A good portfolio has a high expected return and a low volatility, and the two usually pull against each other.",
          "The lab uses six made-up assets. They are labelled A to F, with expected returns from 6 to 15 percent and volatilities from 10 to 30 percent, higher returns going with higher risk. They are not real securities and the numbers are not forecasts. All six are positively correlated through a single common factor, which stands in for the market as a whole. The correlation between two assets is the product of their loadings on that factor, so for A and B, with loadings of 0.6 and 0.5, it is 0.30.",
        ],
        table: "assets",
      },
      {
        h: "Why mixing helps",
        p: [
          "The variance of a mix is not the average of the variances. For two assets with weights w_1 and w_2, it is w_1² σ_1² + w_2² σ_2² + 2 w_1 w_2 ρ σ_1 σ_2, where ρ is the correlation. The last term is where the benefit lives: when ρ is below 1, it is smaller than it would be if the assets moved in lockstep, and the mix is less risky than the average of its parts.",
          "Work it through for assets A and B held in equal parts. Their volatilities are 10 and 14 percent and their correlation is 0.30. The variance is 0.25 × 0.01 + 0.25 × 0.0196 + 2 × 0.25 × 0.30 × 0.10 × 0.14 = 0.0025 + 0.0049 + 0.0021 = 0.0095. The volatility is the square root, 9.75 percent. The average of the two volatilities is 12 percent, so mixing has removed 2.25 percentage points of risk. The expected return is the average, 7 percent. The mix is less volatile than either asset alone, and has a return between the two.",
          "Now take all six assets in equal parts. The lab gives an expected return of 9.67 percent and a volatility of 11.96 percent. The average volatility of the six is 17.67 percent, so mixing removes about 5.7 points. It does not remove more because the common factor affects every asset: that part of the risk cannot be diversified away by holding more of them. This is the reason the lab's first tab reports the average volatility of the parts beside the volatility of the mix.",
        ],
      },
      {
        h: "One cost function",
        p: [
          "To compare portfolios with one number, the lab combines the two. The cost is q times the variance minus the expected return, where q is a risk-aversion parameter. A larger q punishes risk more heavily and favours cautious portfolios. A smaller q favours return. The best portfolio for a given q is the one with the lowest cost, and as q varies from small to large, the best portfolio traces out a curve of the best available trade-offs, which the sixth guide discusses.",
          "For the six assets in equal parts and q = 3, the variance is 0.1196 squared, 0.0143, so the cost is 3 × 0.0143 − 0.0967 = −0.0537. The lab gives −0.05375. The negative sign only reflects that the return term exceeds the risk term, and the cost is meaningful only in comparison with other portfolios, not on its own. The units of q are a matter of convention, and a value of 3 has no special significance.",
        ],
        formula: [
          "variance = sum_ij  w_i w_j sigma_i sigma_j rho_ij",
          "cost(w) = q * variance(w) - expected_return(w)",
        ],
      },
      {
        h: "Reading the lab's correlations",
        p: [
          "Because every correlation in the lab is the product of two loadings, the pairs run from 0.20, between B and E whose loadings are 0.5 and 0.4, to 0.455, between C and D whose loadings are 0.7 and 0.65. No pair is close to zero. That is a deliberate feature of the example and a common one in real markets, where many assets respond to the same broad influences. It means that no combination of these six can remove the common part of the risk, only the part that is specific to each asset. The covariance entries make this concrete: the covariance of A and B is 0.30 × 0.10 × 0.14 = 0.0042, which is their correlation of 0.30 times the product of their volatilities, 0.014.",
          "A real covariance matrix is estimated from past returns and has its own uncertainty. The lab skips that step. Its matrix is exact by construction, which is convenient for checking code and misleading as a picture of practice.",
        ],
      },
      {
        h: "What this model leaves out",
        list: [
          "Expected returns and covariances are estimates. In practice they are noisy, and small errors in them can change the best portfolio a great deal. The seventh guide returns to this.",
          "Risk is measured by variance, which treats a surprise gain like a surprise loss. Other measures exist.",
          "There are no trading costs, taxes, minimum lot sizes or limits on any one holding, except where the lab adds them as an example.",
          "The model looks at one period. Real investing continues over time.",
          "The data are synthetic. The lab teaches the structure of the problem and says nothing about any market.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the cost as a return or a profit. It is a score for comparison.",
          "Assuming that more assets always means much less risk. A common factor limits the benefit.",
          "Treating the six assets as a recommendation. They are an invented example.",
          "Using volatility and variance interchangeably when comparing numbers. One is the square root of the other.",
          "Forgetting that the correlation of 0.30 for A and B is built from loadings and is not an independent input.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Assets and risk tab, tick A and B only and read the volatility of the mix", href: "/portfolio-optimization-lab" },
      { label: "Guide: The convex problem is already easy", href: "/portfolio-optimization-lab#the-convex-problem-is-already-easy" },
      { label: "Ising and QUBO Lab: how a cost over bits is written", href: "/ising-qubo-lab" },
    ],
    faq: [
      { q: "Why variance and not another measure of risk?", a: "It is the classical choice, it leads to a quadratic cost that is easy to analyse, and it is what a QUBO can express directly. Other measures need different models." },
      { q: "Where do the lab's numbers come from?", a: "I chose them. They are plausible in scale but are not estimates from any data." },
      { q: "What is a risk-aversion parameter?", a: "A weight that sets how much one unit of variance is worth against one unit of expected return." },
      { q: "Can the volatility of a mix be below every asset's volatility?", a: "Yes, when correlations are low enough. With the lab's correlations, subset ABE reaches 8.5 percent, below any single asset's 10 percent." },
      { q: "Is the equal-weight portfolio optimal?", a: "No. At q = 3 the best long-only portfolio has a cost of −0.05615 against −0.05375 for equal weights." },
    ],
    related: ["the-convex-problem-is-already-easy", "choosing-k-assets-as-a-qubo", "the-frontier-and-what-an-answer-means"],
  },
  {
    slug: "the-convex-problem-is-already-easy",
    title: "The convex problem is already easy",
    summary: "Why choosing continuous weights for a mean-variance portfolio is a convex problem that a classical computer solves quickly, what the lab's best weights look like at three risk levels, and where a QUBO form first becomes necessary.",
    minutes: 8,
    sections: [
      {
        h: "A problem without traps",
        p: [
          "If the weights can be any non-negative numbers that sum to one, the cost q × variance − return is a smooth bowl. Variance is a quadratic function of the weights with a positive semi-definite matrix, which means that its graph curves upward in every direction, and subtracting a linear return term does not change that. A function of this kind is called convex, and a convex function has no local minimum that is not also the global one. Any method that keeps moving downhill ends at the best answer.",
          "This is the main reason the unconstrained version of the problem is not a good showcase for quantum computing. A problem with a convex quadratic cost and linear rules is called a quadratic program. The Stanford lecture slides of Boyd, Vandenberghe and Nobel, listed in the sources, put quadratic programs among the convex problems that can be solved reliably and efficiently, with solvers dependable enough to be built into other software. The finance survey of Herman and coauthors lists interior-point methods as the classical tool for such convex cases. The lab has only six variables and finds the best weights with a short projected-gradient loop, which the check guide compares with SciPy's SLSQP optimiser: the two agree to better than 10^−16 in the cost at all three risk levels.",
        ],
      },
      {
        h: "Worked example: three levels of caution",
        p: [
          "At q = 1, which favours return, the best long-only portfolio puts nothing in A or E and holds 7 percent in B, 19 percent in C, 38 percent in D and 36 percent in F. Its expected return is 12.4 percent and its volatility 18.2 percent. At q = 3 it spreads out: 14 percent in A, 23 in B, 11 in C, 13 in D, 30 in E and 11 in F, with a return of 8.9 percent and a volatility of 10.5 percent, and a cost of −0.05615. At q = 8, which favours safety, it holds 38 percent in A, 21 in B, 4 in C, 3 in D, 32 in E and 2 in F, with a return of 7.2 percent and a volatility of 8.5 percent. Percentages are rounded.",
          "Compare the q = 3 optimum with the equal-weight portfolio. Equal weights have a cost of −0.05375 and a volatility of 11.96 percent, against −0.05615 and 10.47 percent for the optimum. The optimum has lower risk and a slightly lower return, 8.9 against 9.67 percent, and a better overall cost. That is what optimising buys here: a small improvement in the score, mostly by shifting weight from A, C, D and F toward B and E.",
          "The pattern across q is the expected one. As q rises, the weight on the high-volatility assets C, D and F falls, from 19, 38 and 36 percent at q = 1 to 4, 3 and 2 percent at q = 8, while the weight on A and E rises. B holds 7, 23 and 21 percent at the three levels, so it does not move in one direction. At q = 1, two assets get no weight at all. This is a feature of the long-only constraint: when the best unconstrained weight would be negative, the constrained answer is zero.",
        ],
      },
      {
        h: "What a quantum computer would be for",
        p: [
          "None of the above needs a quantum computer, and the lab's grid and QUBO tabs are not trying to beat it. They show what happens when the problem is changed so that the smooth bowl disappears. The usual changes are integer constraints: hold exactly K assets, trade only in whole lots, pay a fixed fee for each asset held, or hold at least a minimum amount or none. Each makes the set of allowed portfolios a scattered set of points instead of a smooth region, and the problem is no longer convex.",
          "A limit on the number of assets held turns the problem into a mixed-integer quadratic program, and the number of possible sets of assets grows exponentially with the number of assets. Classical solvers do not search them all. Bienstock's 1996 study, listed in the sources, used branch and cut on quadratic programs with an upper bound on the number of positive weights, and solved the largest real-life problems he had in a few minutes. I have not opened a proof of the general complexity of this exact problem, so I do not quote one. This is the setting in which the Ising and QUBO form, and with it quantum annealing and QAOA, enters the discussion. Whether those methods help is a separate question that the seventh guide takes up, and the lab does not answer it.",
        ],
      },
      {
        h: "A note on shorting",
        p: [
          "If weights may be negative, which means selling an asset short, and the only rule is that they sum to one, the minimum-variance portfolio has a closed form using the inverse of the covariance matrix. I computed it for the six assets: the weights are about 53 percent in A, 20 in B, 33 in E, and small negative holdings of about −3 percent in D and F and −0.05 percent in C, with a volatility of 8.08 percent. The check guide's script prints these weights. This is below the 8.46 percent of the q = 8 long-only portfolio, because the short positions give extra freedom. The lab does not implement shorting and I mention the number only to show that the constraint matters.",
        ],
      },
      {
        h: "How the lab finds the optimum",
        p: [
          "The lab uses projected gradient descent. At each step it moves the weights against the gradient of the cost, which is 2 q Σ w − μ, and then projects the result back onto the set of non-negative weights that sum to one, by sorting the values and subtracting the right threshold. The step size is one over 2 q L, where L is the largest absolute row sum of the covariance matrix, a safe bound on how sharply the cost curves. It runs 20,000 steps, far more than six assets need. Because the cost is convex, the result does not depend on the starting point.",
          "The independent check used SciPy's SLSQP routine with the same constraints, started from six different points. The two optimisers differ in method, and agree in the cost to better than 10^−16 and in the weights to about 2 × 10^−8 at three risk levels, which makes a coding error unlikely. They cannot detect a mistake in the model itself, since both use the same covariance and returns.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming that every portfolio problem is hard because it involves many assets. The basic problem is convex and fast to solve.",
          "Comparing a quantum method with a grid search when a convex solver is the real baseline.",
          "Forgetting that the long-only constraint is what pushes some weights to zero.",
          "Reading the weights as advice. The inputs are invented.",
          "Treating a smooth problem and an integer problem as the same difficulty.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Weights on a grid tab, read the best possible weights below the table", href: "/portfolio-optimization-lab" },
      { label: "Guide: Choosing K assets as a QUBO", href: "/portfolio-optimization-lab#choosing-k-assets-as-a-qubo" },
      { label: "Guide: Classical baselines and where a quantum method could matter", href: "/portfolio-optimization-lab#classical-baselines-and-where-a-quantum-method-could-matter" },
    ],
    faq: [
      { q: "What does convex mean here?", a: "A bowl-shaped cost with one lowest region and no other dips, so a downhill search cannot get stuck." },
      { q: "Why did the optimiser put zero in some assets at q = 1?", a: "The best unconstrained weights for those assets would be negative, and long-only portfolios cannot go below zero." },
      { q: "How was the lab's optimum checked?", a: "Against SciPy's SLSQP routine, with agreement to better than 1e-16 in cost at q of 1, 3 and 8, and to about 2e-8 in the weights." },
      { q: "Is the lab's optimiser fast?", a: "For six assets, yes. It uses 20,000 simple steps, which is more than enough." },
      { q: "Does the size of the problem make it hard?", a: "Not in the convex case. The Stanford slides listed in the sources put quadratic programs among the problems solved reliably and efficiently." },
    ],
    related: ["mean-variance-portfolios-in-plain-words", "weights-on-a-grid-and-integer-units", "classical-baselines-and-where-a-quantum-method-could-matter"],
  },
  {
    slug: "choosing-k-assets-as-a-qubo",
    title: "Choosing K assets as a QUBO",
    summary: "Write the problem of holding exactly K assets in equal parts as a QUBO with a penalty, derive the smallest penalty that works from a hand argument, and check it on every subset size.",
    minutes: 8,
    sections: [
      {
        h: "The problem",
        p: [
          "Suppose an investor wants to hold exactly K of the six assets, in equal parts, and to minimise the cost q times variance minus return. With bits x_i that are 1 when asset i is held, each held asset has weight 1/K. The variance is (1/K²) times the sum over pairs of x_i x_j times the covariance of the two assets, and the expected return is (1/K) times the sum of x_i times the asset's return. Both are quadratic in the bits, so the cost is already a QUBO, except for the requirement that exactly K bits be 1.",
          "That requirement is added with a penalty, as in the Ising and QUBO Lab: lambda times the square of (the number of ones minus K). The full energy is q/K² times x^T Σ x, minus (1/K) times μ·x, plus lambda (Σ x − K)². Expanding the square, the diagonal entry for asset i is q Σ_ii/K² − μ_i/K + lambda (1 − 2K), the entry for each pair is 2 q Σ_ij/K² + 2 lambda, and the constant is lambda K². The lab builds exactly this matrix and finds its lowest-energy bit string by trying all 64 strings.",
        ],
        formula: [
          "E(x) = (q / K^2) x^T S x - (1 / K) mu . x + lambda (sum x - K)^2",
          "Q_ii = q S_ii / K^2 - mu_i / K + lambda (1 - 2K),   Q_ij = 2 q S_ij / K^2 + 2 lambda",
        ],
      },
      {
        h: "Worked example: K = 3",
        p: [
          "At q = 3 the best three-asset portfolio is B, C and E in equal parts. Its expected return is 8.33 percent, its volatility 10.69 percent, and its cost −0.04905. Now look at what the QUBO does with a string that holds four assets. The matrix was built for K = 3, so every held asset gets weight one third, whether or not the string is legal. Add A to B, C and E and the weights become one third each on four assets, which add up to four thirds. The return term grows to 10.33 percent, because a third of A's 6 percent arrives without anything being taken away from the others. The variance term grows too, from 0.03429 to 0.04738 after multiplying by q, but less. The objective of that string is −0.05595, which is 0.00691 below the best legal one. The count is off by one, which costs lambda times 1 squared, so the penalty must be at least 0.00691.",
          "The lab finds the smallest working penalty to be 0.00691, by checking every bit string, and the string that sets it is A, B, C and E. Below that value, the lowest-energy string holds four assets. Above it, the lowest-energy string is BCE. The check guide confirms both sides: at 99 percent of the value the minimum holds four assets, and at 101 percent it holds three.",
          "The table gives all six sizes: 0.00952 for K = 1, 0.01188 for K = 2, 0.00691 for K = 3, 0.00376 for K = 4, 0.00142 for K = 5, and 0 for K = 6, where there is no larger size and dropping assets only hurts. In each row from 2 to 5, the string that sets the value is the best legal one with one more asset added. For K = 1 it is A together with E, each at full weight. These values are not the gaps between the best portfolios of neighbouring sizes, which are smaller for K from 2 to 5, because a properly reweighted portfolio of four assets is not what the QUBO sees. That one extra asset is the binding move is a property of this data and not a theorem. A general rule must check moves of two or more assets as well, and the lab's method does, by taking the largest over every bit string of the objective advantage divided by the square of the count error.",
        ],
        table: "subsets",
      },
      {
        h: "What the penalty does to the numbers",
        p: [
          "The penalty is small compared with the costs here, a few thousandths against a cost of about −0.05, so the QUBO's coefficients stay modest. That would change if the data were scaled differently: if variances were quoted in percent squared instead of decimals, every number in the objective would be 10,000 times larger, and so would the smallest penalty. The ratio between the penalty and the objective is what matters. The Ising and QUBO Lab shows how a penalty that is far too large widens the range of coefficients.",
          "A second effect concerns the energy gaps. With a penalty barely above the smallest working value, the best legal portfolio is only just below the best illegal one, and any noise in a solver can flip the choice. With a larger penalty the gap grows but the objective's differences shrink in comparison. The usual practice is to pick a value comfortably above the smallest and check the result.",
        ],
      },
      {
        h: "How the answer is read",
        p: [
          "The answer is a set of assets and not a set of weights: the lab fixes equal weights. That is a restriction, and it costs something. At q = 3 the best equal-weight portfolio of four assets has a cost of −0.05171, while the best possible long-only portfolio has −0.05615. The difference, 0.00443, is the price of equal weights. The fourth guide lets the weights vary on a grid.",
          "The bit string must also be decoded and checked. Counting the ones and confirming that it equals K is the minimum. The lab shows the count and marks the string as illegal when the penalty is too small.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Setting the penalty by guess and not checking the count of assets in the result.",
          "Forgetting the division by K squared and K when building the matrix.",
          "Estimating the penalty from the cost gap between properly weighted portfolios of neighbouring sizes. The QUBO gives an extra asset weight 1/K without reweighting the others, so the gap it must cover is larger.",
          "Using a different scale of q or of returns and keeping the old penalty.",
          "Comparing a QUBO's lowest energy with the portfolio's cost without adding the constant lambda K squared. At a legal bit string the penalty is zero, so the two agree only when the constant is included.",
          "Treating the best equal-weight subset as the best portfolio of that size. Unequal weights can do better.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Choose K assets tab, set K to 3 and move the penalty across 0.00267", href: "/portfolio-optimization-lab" },
      { label: "Ising and QUBO Lab: constraints as penalties on a simpler problem", href: "/ising-qubo-lab" },
      { label: "Guide: Weights on a grid and integer units", href: "/portfolio-optimization-lab#weights-on-a-grid-and-integer-units" },
    ],
    faq: [
      { q: "Why equal weights?", a: "It keeps the problem purely about which assets to hold. Letting the weights vary needs more bits, as the later guides show." },
      { q: "Why does K = 6 need no penalty?", a: "Holding all six is the only way to have six assets, and holding fewer is worse on the objective, so the minimum is legal for any non-negative penalty." },
      { q: "Is the smallest penalty unique?", a: "It is the smallest value at which the lowest-energy string is legal. Any larger value also works for this data." },
      { q: "Can the penalty be derived without trying every string?", a: "A safe bound is easy. The objective of any string is at least the sum of the negative entries of its matrix, and an illegal string pays at least one times the penalty, so a penalty equal to the best legal objective minus that sum always works. The exact smallest value needs the search, or a hand argument like the one above for this data." },
      { q: "Does this scale to hundreds of assets?", a: "The QUBO form does, with a matrix of n squared entries. Finding its minimum is the hard part." },
    ],
    related: ["the-convex-problem-is-already-easy", "weights-on-a-grid-and-integer-units", "reproduce-the-portfolio-lab-in-python"],
  },
  {
    slug: "weights-on-a-grid-and-integer-units",
    title: "Weights on a grid and integer units",
    summary: "Let each asset take a whole number of units of 1/T, count the allocations, find the exact best for several T, and see why the best grid cost approaches the continuous optimum without improving at every step.",
    minutes: 8,
    sections: [
      {
        h: "From weights to units",
        p: [
          "Real portfolios are not continuous. Shares are bought in whole units, funds have minimum sizes, and an investor may prefer round fractions. A simple way to model this is to divide the budget into T equal units and let each asset hold a whole number of them, from zero up. Every unit must go somewhere and none can be borrowed. The weight of asset i is its unit count divided by T.",
          "The number of ways to split T units among six assets, allowing zero for any asset, is a standard count: it is the number of ways to choose 5 dividers among T + 5 places, written C(T + 5, 5). For T = 2 it is 21, for T = 4 it is 126, for T = 6 it is 462, for T = 8 it is 1,287, for T = 10 it is 3,003 and for T = 12 it is 6,188. The lab tries every allocation, so these are also the numbers of portfolios it checks. For six assets the counts are small. For 50 assets and T = 100 the count is C(149, 49), which I computed as about 7 times 10^39, and exhaustive search is not possible.",
        ],
      },
      {
        h: "Worked example: from T = 4 to T = 12",
        p: [
          "At q = 3 the best allocation with four units puts one unit each in A, B, D and E, which is equal weights on those four assets, with a cost of −0.05171. This is the same as the best equal-weight four-asset portfolio of the third guide, which it must be, since one unit each on four assets is that portfolio. With six units the best is 1, 1, 0, 1, 2, 1 for A to F, which is 17 percent each in A, B, D and F and 33 percent in E, with a cost of −0.05455. With eight units it is 1, 2, 1, 1, 2, 1 with a cost of −0.05592. With ten it is 2, 2, 1, 1, 3, 1, also −0.05592 to five decimals, and with twelve units it is 2, 3, 1, 2, 3, 1 with a cost of −0.05578.",
          "The best possible long-only cost is −0.05615. The gap from the best grid shrinks from 0.00443 at T = 4 to 0.00160 at T = 6 and 0.00023 at T = 8, then is about 0.00023 at T = 10 and 0.00037 at T = 12. The last step goes the wrong way. A grid of twelfths is finer than a grid of eighths, but it is not a refinement of it: the allocations of the grid of eighths, such as one eighth in A, are not multiples of one twelfth. The best point on the eighths grid has no counterpart on the twelfths grid, so the twelfths grid can be worse. Only grids where one T divides the other are nested: the grid of twelfths contains the grids of sixths, fourths, thirds and halves. This is why the lab says the cost does not fall at every step.",
        ],
        table: "grid",
      },
      {
        h: "Encoding units as bits",
        p: [
          "A quantum annealer or a QAOA circuit works on bits, so the unit counts must be written in binary. With two bits per asset, a unit count is x_0 + 2 x_1, which takes the values 0, 1, 2 or 3. Six assets then need twelve bits. The unit count of asset i appears in the cost through products of bits, and the cost is still quadratic, so it is still a QUBO. The rule that all units are spent adds a penalty on the square of the difference between the total and T, in the same way as the count of assets was constrained in the previous guide.",
          "Two limits come from the encoding. The cap: two bits allow at most three units per asset, which is half of six units. In the lab's best portfolios no asset needs more, so the cap does not bind, but it would for a portfolio that concentrates in a single asset. And the resolution: with T units the smallest change in a weight is 1/T, and more bits per asset or more units mean more qubits. The next guide counts them.",
        ],
      },
      {
        h: "What the grid teaches",
        p: [
          "Two things. First, discretising is cheap in accuracy: with eight units on six assets, the best allocation is within 0.00023 of the best possible in cost. That figure is small against typical errors in the inputs, as the seventh guide shows. Second, discretising is expensive in structure. The smooth bowl of the previous guide becomes a scattered set of points, the cost can have local minima on the grid, and the number of allocations grows with the number of assets as a power of T. A problem that was easy to solve exactly becomes one that is solved by search.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming a finer grid always gives a lower cost. Only nested grids do.",
          "Counting allocations as if every asset could take any number of units. The total is fixed, which is why the count is a binomial coefficient.",
          "Forgetting the cap from the number of bits per asset.",
          "Treating the grid optimum as the best possible portfolio. It is the best on the grid.",
          "Using units without checking that the sum equals T.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Weights on a grid tab, slide T from 2 to 12 and watch the gap column", href: "/portfolio-optimization-lab" },
      { label: "Guide: Encoding the budget and counting qubits", href: "/portfolio-optimization-lab#encoding-the-budget-and-counting-qubits" },
      { label: "Guide: The convex problem is already easy", href: "/portfolio-optimization-lab#the-convex-problem-is-already-easy" },
    ],
    faq: [
      { q: "Why is the count a binomial coefficient?", a: "Splitting T units among six assets is the same as placing five dividers among T units, which is C(T + 5, 5) ways." },
      { q: "Is T = 8 special?", a: "No. It happens to give a cost within 0.00023 of the best. The result depends on the data and on q." },
      { q: "Does the lab allow short positions?", a: "No. Unit counts cannot be negative." },
      { q: "How are ties handled?", a: "The lab keeps the first allocation it finds at the lowest cost, with a small tolerance, and the table lists that one." },
      { q: "Why twelve bits for six assets?", a: "Two bits per asset, so each asset can hold zero to three units." },
    ],
    related: ["choosing-k-assets-as-a-qubo", "encoding-the-budget-and-counting-qubits", "the-frontier-and-what-an-answer-means"],
  },
  {
    slug: "encoding-the-budget-and-counting-qubits",
    title: "Encoding the budget and counting qubits",
    summary: "Put the six-unit allocation on twelve qubits, find the smallest budget penalty at three risk levels, see what the minimum looks like when the penalty is too small, and count qubits and pair terms for larger portfolios.",
    minutes: 8,
    sections: [
      {
        h: "The encoded problem",
        p: [
          "Each of the six assets gets two bits. Writing the unit count of asset i as u_i = x_i0 + 2 x_i1, the weight is u_i/6, and the six units must all be spent: the sum of the u_i equals 6. The cost is the usual q times variance minus return, with the weights replaced by u_i/6, plus a budget penalty lambda times the square of (the sum of the u_i minus 6). Everything is quadratic in the twelve bits, so the problem is a QUBO on twelve qubits with 66 pair terms, and 4,096 bit strings. The lab finds the lowest by trying all of them.",
          "Expanding the cost in bits requires a little care. Each product u_i u_j becomes a sum of products of bits with powers of two as coefficients. A term with a bit and itself collapses to the bit, since a bit is its own square. The lab's engine builds the full matrix from these rules. The check guide's Python script does not build a matrix at all: it computes each string's energy straight from its unit counts and tries all 4,096. Both find the same smallest penalties at q of 1, 3 and 8, within the precision of the bisection both use to locate them, about 5 × 10^−9, and the same strings at 80 and 120 percent of those values.",
        ],
        table: "encoded",
      },
      {
        h: "Worked example: when the penalty is too small",
        p: [
          "At q = 3 the table gives a smallest penalty of 0.00302. Take 80 percent of that. The lowest-energy string then has unit counts 1, 2, 0, 1, 2, 1 for A to F, which add up to 7. One unit too many has been spent. The reason is the same as in the asset-count problem: the objective rewards spending the extra unit, and at this penalty the reward exceeds the cost of breaking the budget. The answer is not a portfolio. Its weights add up to 7/6.",
          "At 120 percent of the smallest penalty the lowest-energy string is 1, 1, 0, 1, 2, 1, which adds up to 6. This is the best six-unit allocation of the previous guide, with a cost of −0.05455. So the encoded problem recovers the grid optimum when the penalty is adequate, as it should, because the cap of three units per asset does not bind for this portfolio. At q = 1 the smallest penalty is 0.00916 and at q = 8 it is 0.00554. It is not monotonic in q, which shows that the right penalty depends on the data and on the risk level together.",
          "The python script in the last guide tries penalties of 0.0015 and 0.0045 at q = 3. It prints seven units spent at the first and six at the second, which brackets the smallest value of 0.00302.",
        ],
      },
      {
        h: "Counting qubits",
        p: [
          "With n assets and b bits each, the problem needs n b qubits and has n b (n b − 1)/2 pair terms. The table lists several sizes. Six assets with two bits is 12 qubits and 66 pair terms. Twenty assets with four bits, so that each can hold 0 to 15 units, is 80 qubits and 3,160 pair terms, with about 10^24 bit strings. A hundred assets with four bits is 400 qubits and 79,800 pair terms. Five hundred assets with four bits is 2,000 qubits and 1,999,000 pair terms.",
          "These are the counts for the plain encoding in the lab. A real model needs more. Inequality rules, such as a maximum share for one asset or a limit on turnover, need extra bits to turn them into equalities. Fixed trading costs need one bit per asset to say whether it is held at all. Finer weights need more bits per asset and more total units. And every pair term is a coupling that must be placed on hardware, so the dense covariance matrix, with a coupling between every pair of assets, needs a fully connected device or the chains described in the Ising and QUBO Lab. All the qubits in these counts are logical, and a device with limited connections would need more physical qubits.",
        ],
        table: "size",
      },
      {
        h: "What the counts say",
        p: [
          "They say that the problem is large before it is useful. A portfolio of 100 assets with a resolution of about one part in fifteen needs 400 logical qubits for the plain encoding, which is far beyond what the lab can simulate. On an annealer, each logical qubit of a fully connected problem becomes a chain of physical qubits. Venturelli and Kondratyev, in the study listed in the sources, embedded an N-variable portfolio problem on a D-Wave 2000Q chip of 2,048 nominal qubits with chains of about N/4 + 1 physical qubits each. I give that as one published example of the overhead and not as a statement about current devices, which change.",
          "They also say that the dense couplings dominate the cost. The number of pair terms grows with the square of the number of qubits, and a dense covariance matrix fills all of them. A sparse problem, with few correlations, would be much cheaper to run. Real covariance matrices are rarely sparse, though factor models, as in the lab, can sometimes be rewritten with fewer terms by introducing extra variables for the factor, a standard trick that I mention without developing.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Counting qubits as the number of assets. Each asset needs several bits.",
          "Choosing one penalty for every risk level. The smallest working value changes with q.",
          "Ignoring the cap on units per asset that the number of bits imposes.",
          "Quoting logical qubit counts as if they were physical qubit counts.",
          "Leaving out the bits needed for other rules when estimating the size of a real model.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Encoded on qubits tab, move the penalty across 0.003 at q = 3", href: "/portfolio-optimization-lab" },
      { label: "Ising and QUBO Lab: precision and embedding", href: "/ising-qubo-lab#hardware-limits-precision-connectivity-and-embedding" },
      { label: "Guide: Weights on a grid and integer units", href: "/portfolio-optimization-lab#weights-on-a-grid-and-integer-units" },
    ],
    faq: [
      { q: "Why two bits per asset in the lab?", a: "It keeps the problem at twelve qubits, which can be searched exhaustively, and allows up to three units per asset." },
      { q: "Is the penalty too small if the units are over or under?", a: "Either can happen. Below the smallest working value, the minimum may spend too many or too few units." },
      { q: "How do I get finer weights?", a: "Use more units in total and more bits per asset. Both raise the qubit count." },
      { q: "Does the lab show a quantum speed-up?", a: "No. It tries all 4,096 strings. The point is to show the structure of the encoded problem." },
      { q: "Can the covariance matrix be sparse?", a: "Sometimes. Dense matrices need a coupling for every pair." },
    ],
    related: ["weights-on-a-grid-and-integer-units", "the-frontier-and-what-an-answer-means", "classical-baselines-and-where-a-quantum-method-could-matter"],
  },
  {
    slug: "the-frontier-and-what-an-answer-means",
    title: "The frontier and what an answer means",
    summary: "Which equal-weight portfolios are not beaten on both risk and return, why a constrained optimum can sit off the frontier, and why errors in the inputs matter more than the last digits of the optimiser.",
    minutes: 7,
    sections: [
      {
        h: "Efficient portfolios",
        p: [
          "A portfolio is called efficient when no other portfolio has both a higher expected return and a lower volatility. Plotted with volatility across and return up, the efficient portfolios form the upper-left edge of the set of all portfolios, a curve called the efficient frontier. Each value of the risk-aversion parameter q picks out one point on it, the one with the lowest cost. A very cautious investor sits at the left end and an aggressive one at the right.",
          "For the lab's six assets, there are 63 non-empty subsets, and holding the chosen assets in equal parts gives 63 points. The table lists the ones that no other equal-weight subset beats on both measures. There are 19. The lowest volatility among them is 8.49 percent, reached by A, B and E, with a return of 7.0 percent. The highest return is 15.0 percent, from F alone, with a volatility of 30 percent. In between, the frontier steps through subsets such as ABDE at 10.1 percent and 8.3 percent, all six assets at 11.96 percent and 9.67 percent, and CDF at 18.1 percent and 12.3 percent.",
        ],
        table: "frontier",
      },
      {
        h: "Worked example: a constrained optimum off the frontier",
        p: [
          "The best single asset at q = 3 is A, with a volatility of 10 percent, a return of 6 percent and a cost of −0.03. It is not on the frontier: the subset A, B and E has a lower volatility, 8.5 percent, and a higher return, 7.0 percent. Anyone able to hold three assets would prefer it. A is the best portfolio with exactly one asset, because the constraint leaves nothing else, but the constraint has put the answer off the frontier.",
          "This is a general point about constrained problems. The constraint K = 1 defines a smaller set of allowed portfolios, and the best of that set can be dominated by portfolios outside it. An answer from a QUBO with a cardinality constraint is the best among the allowed portfolios only. The same applies to the grid: the best six-unit allocation is the best on that grid, and a finer grid or a continuous weight can do better. The cost gap quantifies how much, and in the lab it is small.",
          "Check the claim with the table of costs. At q = 3 the best portfolios of sizes 1 to 6 have costs of −0.03000, −0.04446, −0.04905, −0.05171, −0.05279 and −0.05375, so the cost falls with each added asset. The best possible long-only cost, −0.05615, is lower still. Each added asset buys a smaller improvement, 0.01446, 0.00459, 0.00266, 0.00108, 0.00096 and then 0.00240 from the best equal-weight six-asset portfolio to the continuous optimum, which is larger than each of the last two steps.",
        ],
      },
      {
        h: "How precise should the answer be?",
        p: [
          "The lab's cost differences are in the third to fifth decimal. Ask what an error in the inputs does to them. Suppose the expected return of asset E, which holds 30 percent of the q = 3 portfolio, is off by one percentage point, which is small against the 7 percent figure. The portfolio's return changes by 0.30 × 0.01 = 0.003, and the cost by the same amount. That is about 13 times the gap of 0.00023 between the best T = 8 grid allocation and the best possible, and larger than the gap between the best five-asset and six-asset equal-weight portfolios, 0.00096. This is my own arithmetic from the lab's figures.",
          "Michaud made this point in the Financial Analysts Journal in 1989. The publisher's summary of his paper, listed in the sources, says that the major problem with mean-variance optimisation is its tendency to maximise the effects of errors in the input assumptions, and that unconstrained optimisation can give results inferior to simple equal weighting. If so, the last few digits of the optimum matter little, and a method that finds a portfolio within 0.0005 of the best is as good for practical purposes as one that finds the best, so long as the inputs are no more accurate than that.",
        ],
      },
      {
        h: "Choosing q from a target volatility",
        p: [
          "In practice an investor rarely knows q. A more natural statement is a limit on volatility, such as no more than 12 percent. The lab's three optima give a rough guide: q = 1 has a volatility of 18.2 percent, q = 3 has 10.5 percent and q = 8 has 8.5 percent. A limit of 12 percent therefore lies between q = 1 and q = 3. The check guide's script searches that range and finds q = 2.25, where the best long-only portfolio has a volatility of exactly 12 percent and a return of 9.79 percent, with weights of 0.4 percent in A, 23.6 in B, 14.2 in C, 18.2 in D, 28.4 in E and 15.2 in F. It also solves the problem in the direct form, the highest return with a volatility of at most 12 percent, and gets the same weights to within 10^−7. That agreement is expected: for a convex problem the two statements pick out the same point on the frontier.",
          "The point is that q is a dial and not a fact. Two investors with the same beliefs about the assets will choose different q, and the model's job is to deliver the best portfolio for each.",
        ],
      },
      {
        h: "What a solver should report",
        list: [
          "The portfolio, as a set of weights that sum to one, not just a bit string.",
          "Its expected return, its volatility and its cost, and the value of q used.",
          "Whether every rule holds, and by how much any is violated.",
          "How far it is from the best known answer for the same problem, such as the convex optimum or the grid optimum.",
          "How sensitive it is to a small change in the inputs, which the lab does not compute but which any real use should.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the best answer under a constraint as the best portfolio overall.",
          "Quoting costs to six decimals when the inputs are known to one or two.",
          "Reading the frontier of equal-weight subsets as the true efficient frontier. Unequal weights give a better one.",
          "Forgetting that the data are synthetic, so no real-world conclusion follows.",
          "Choosing q by the look of the result and then claiming the portfolio is optimal for the investor.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Assets and risk tab, tick A, B and E and compare with A alone", href: "/portfolio-optimization-lab" },
      { label: "Lab: Choose K assets tab, step K from 1 to 6 and watch the cost fall", href: "/portfolio-optimization-lab" },
      { label: "Guide: Classical baselines and where a quantum method could matter", href: "/portfolio-optimization-lab#classical-baselines-and-where-a-quantum-method-could-matter" },
    ],
    faq: [
      { q: "What is the efficient frontier?", a: "The set of portfolios that no other portfolio beats on both return and risk." },
      { q: "Why are only 19 of 63 subsets efficient?", a: "The rest are beaten by some other subset with lower volatility and higher return. For example, A alone is beaten by A, B and E." },
      { q: "Does the lab compute the continuous frontier?", a: "Only at three values of q, in the convex guide. The frontier table covers equal-weight subsets." },
      { q: "Is a lower cost always better?", a: "Within one value of q, yes. Costs at different q are not comparable." },
      { q: "How do I choose q?", a: "It expresses a preference, and is not computed. An investor picks it, or picks a target volatility, and the model finds the matching portfolio." },
    ],
    related: ["mean-variance-portfolios-in-plain-words", "choosing-k-assets-as-a-qubo", "classical-baselines-and-where-a-quantum-method-could-matter"],
  },
  {
    slug: "classical-baselines-and-where-a-quantum-method-could-matter",
    title: "Classical baselines and where a quantum method could matter",
    summary: "What the classical competition looks like for each version of the portfolio problem, which versions are hard in principle, what a fair claim about a quantum method must show, and what the lab does not show.",
    minutes: 8,
    sections: [
      {
        h: "Four versions, four baselines",
        p: [
          "The portfolio problem comes in versions of very different difficulty, and a claim about any method must say which version it addresses. Version one is continuous weights with a budget and a no-shorting rule. It is convex, and the classical baseline is a convex solver, which is fast and exact. Version two adds a limit on the number of assets held, and version three adds whole units of trading. These are integer problems, no longer convex, and the baseline is a mixed-integer solver using branch and bound or branch and cut. Bienstock's 1996 study, listed in the sources, solved the largest real-life cardinality-limited problems he had in a few minutes, though how fast any solver runs depends heavily on the data. Version four adds fixed costs, minimum holdings and other rules, and the baseline is whatever commercial solver or heuristic a practitioner would use.",
          "The lab covers versions one to three on six assets, where every method is instant. Exhaustive search over the 63 subsets, or the 4,096 bit strings of the encoded problem, takes a fraction of a second. For six assets the lab shows no difference between a quantum method and a classical one because there is no difference to show.",
        ],
      },
      {
        h: "Worked example: how fast the search space grows",
        p: [
          "Count the subsets. With six assets, there are 2^6 − 1 = 63 non-empty subsets. With 20 assets, there are about a million, 1,048,575. With 50 assets, there are about 10^15, 1.1 quadrillion. With 100 assets, about 10^30. For the version that fixes the number held at K, there are C(n, K) subsets: C(50, 10) is about 1.0 × 10^10, and C(100, 10) about 1.7 × 10^13. I computed these in Python. Exhaustive search is possible at 20 assets and infeasible at 50 and above.",
          "Exhaustive search is not what practical solvers do. They exploit structure: bounds that discard whole branches, as in branch and bound, and relaxations that solve the continuous version first and round. The fact that the number of subsets is astronomical says nothing about how hard typical instances are for such a solver. It says only that blind search fails. The comparison that matters is with the best solver, not the blindest.",
        ],
      },
      {
        h: "What a quantum method would have to show",
        list: [
          "The version of the problem and its size. A claim at six assets is not a claim at six hundred.",
          "The classical baseline, tuned, given equal time and compared on the same instances. A grid search or a random search is not a baseline.",
          "Solution quality, measured as a gap to the best known answer, and not only whether a legal portfolio was found.",
          "The total cost, including encoding, embedding on hardware, repeated runs, and the classical optimisation of any parameters.",
          "Whether the quantum method's advantage grows with size, or only appears on a few instances.",
          "Whether the inputs are accurate enough that the extra precision matters, as the previous guide discussed.",
        ],
      },
      {
        h: "Search sizes for fixed K",
        p: [
          "For the version that holds exactly K of n assets, the number of subsets is C(n, K). I computed a few values: C(6, 3) = 20, C(20, 5) = 15,504, C(50, 10) = 10,272,278,170 and C(100, 10) = 17,310,309,456,440. The first two are trivial and the third is within reach of a fast program, which can check ten billion subsets in a matter of hours if each takes a few microseconds. The fourth is not within reach of blind search. These counts mark the sizes at which a lab-style exhaustive method stops working, and the sizes at which structure-exploiting methods, classical or quantum, become the point of the discussion.",
        ],
      },
      {
        h: "What the literature offers",
        p: [
          "The published studies are small. Rosenberg and coauthors put a multi-period trading problem with transaction costs on a D-Wave annealer and say in their abstract that the hardware limited the size. Venturelli and Kondratyev selected assets on a D-Wave 2000Q and compared annealing schedules with each other and with a genetic algorithm, reporting a limited speed-up over the latter. Brandhofer and coauthors studied QAOA for 5 and 10 assets, so 5 and 10 qubits, in simulation, without a classical solver as the comparison, and noted that an advantage for QAOA has not been proven. The survey of Herman and coauthors calls many quantum algorithms for combinatorial optimisation heuristic, with no proven asymptotic benefit. The papers in the last guide give more detail. None of them establishes a practical advantage for portfolio optimisation, and the field moves, so a newer result should be read with the questions above.",
          "There are also proposals that apply other quantum ideas to finance, such as amplitude estimation for pricing, which the Amplitude Estimation Lab discusses. Those address different problems and carry their own caveats.",
        ],
      },
      {
        h: "What the lab does not show",
        p: [
          "It does not show any speed-up, since nothing in it is run on a quantum computer or simulated as one. The encoded problem is solved by trying every bit string, which is the classical brute-force baseline. What the lab shows is the translation: how a financial question becomes a cost over bits, what the penalty must be, how many qubits result, and why the encoded problem is larger and rougher than the convex one it came from. That translation is the first thing a reader needs in order to judge a claim, and it is the part that can be checked on the page.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing a quantum method to brute force on a problem where a convex or mixed-integer solver is the real baseline.",
          "Reporting that a method found a legal portfolio without reporting its cost gap.",
          "Using an astronomical count of subsets as evidence that the problem is hard in practice.",
          "Mixing versions of the problem in one comparison.",
          "Assuming finance is a likely first application because the problem is easy to state.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Encoded on qubits tab, note that the whole search is 4,096 strings", href: "/portfolio-optimization-lab" },
      { label: "Amplitude Estimation Lab: a different finance-related quantum idea", href: "/amplitude-estimation-lab" },
      { label: "Quantum Annealing Lab: the fair-comparison guide", href: "/quantum-annealing-lab#simulated-annealing-and-fair-comparison" },
    ],
    faq: [
      { q: "Is portfolio optimisation a good quantum application?", a: "It is a commonly proposed one, but the convex version is easy classically and the integer versions face strong classical solvers. None of the studies in the sources establishes an advantage." },
      { q: "Why does the lab use exhaustive search?", a: "At six assets it is instant and gives exact answers to check the encodings against." },
      { q: "What is a mixed-integer solver?", a: "A classical program that solves optimisation problems with some integer variables, using bounds and relaxations to avoid blind search." },
      { q: "How many assets does a real portfolio have?", a: "It varies from a handful to thousands. The lab's six are for teaching." },
      { q: "Does a larger covariance matrix make quantum methods more useful?", a: "Not by itself. It makes classical methods slower too." },
    ],
    related: ["the-convex-problem-is-already-easy", "encoding-the-budget-and-counting-qubits", "reproduce-the-portfolio-lab-in-python"],
  },
  {
    slug: "reproduce-the-portfolio-lab-in-python",
    title: "Reproduce the portfolio lab in Python",
    summary: "A NumPy and SciPy script that builds the six-asset covariance, solves the convex problem, finds the best subset of each size and its smallest penalty, searches the unit grid and tests the twelve-qubit encoding, with the real output explained.",
    minutes: 9,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script uses NumPy, SciPy and the standard library. It builds the covariance matrix of the six made-up assets from their volatilities and their factor loadings. It solves the convex long-only problem with SciPy's SLSQP routine. It tries every subset of each size at q = 3 and prints the best, together with the smallest penalty that makes the QUBO's minimum legal. It searches every allocation of 4, 6 and 8 units. And it builds the twelve-qubit encoding with two bits per asset, tries all 4,096 bit strings at two penalty values and prints the unit counts.",
          "I ran it exactly as printed, with NumPy 2.5.3 and SciPy 1.18.1, and copied its output without editing. It took about one second. It is written independently of the lab's TypeScript, and uses a different optimiser for the convex step and a different way of enumerating allocations. The check guide compares a longer script of the same kind with the lab's engine on every table.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "portfolio_lab.py", code: DEMO }],
      },
      {
        h: "What I got",
        code: [{ title: "Output", code: OUT }],
        p: [
          "The first line gives the best long-only cost, −0.05615, and weights of 0.136, 0.226, 0.106, 0.129, 0.297 and 0.106, which are the numbers in the second guide. The next six lines give the best equal-weight subset of each size and the smallest penalty, and they match the third guide: A alone at −0.03, then BE, BCE, ABDE, ABDEF and all six, with smallest penalties of 0.00952, 0.01188, 0.00691, 0.00376, 0.00142 and 0.",
          "The grid lines give −0.05171 with units 1, 1, 0, 1, 1, 0 at T = 4, −0.05455 with 1, 1, 0, 1, 2, 1 at T = 6, −0.05592 with 1, 2, 1, 1, 2, 1 at T = 8, the same cost with 2, 2, 1, 1, 3, 1 at T = 10, and −0.05578 with 2, 3, 1, 2, 3, 1 at T = 12, which are the values in the fourth guide. The step from 10 to 12 goes the wrong way, as that guide explains. The last two lines test the encoding. At a penalty of 0.0015, below the smallest value of 0.00302, the lowest-energy string spends seven units. At 0.0045, above it, it spends six, with the allocation 1, 1, 0, 1, 2, 1. These are the lines to compare with the lab's last tab.",
        ],
      },
      {
        h: "How each part works",
        p: [
          "The covariance is the outer product of the volatilities times the correlation matrix, which is the outer product of the loadings with ones on its diagonal. The cost function is a single line. SLSQP is given the budget as an equality constraint and zero to one bounds on each weight. Because the problem is convex, any starting point reaches the same optimum.",
          "The subset search builds equal weights from each bit mask. The smallest penalty is found by taking, over every bit string that does not hold exactly K assets, the objective advantage over the best legal subset divided by the square of the count error, and keeping the largest, including the empty string whose objective is zero. The objective of an illegal string is computed as the QUBO computes it, with weight 1/K on each held asset, which is why the script divides held(m) by K and not by the number of assets held. The grid search loops over the first five unit counts and gives the last asset the remainder, skipping any that would exceed the total. The encoded search turns each of the 4,096 integers into two bits per asset and adds the budget penalty to the cost.",
        ],
      },
      {
        h: "Checks you can run",
        p: [
          "Change q to 1 and 8 and compare the convex weights with the second guide. At q = 1 the weights on A and E should be zero. The check guide runs the convex part at all three values.",
          "Replace the division by K in the penalty loop with eq(m), which reweights an illegal string to sum to one. The printed penalties for K from 2 to 5 fall to the smaller gaps between the best portfolios of neighbouring sizes, and the QUBO built with them has an illegal minimum. This is the error the check guide describes.",
          "Add a seventh asset of your own, with its own volatility and loading, and look at how the penalties change. Nothing on this page reports that case.",
        ],
      },
      {
        h: "What the agreement does and does not prove",
        p: [
          "The script and the lab share the same data, the same cost function and the same encoding formulas, written by the same author. Their agreement shows that each is free of coding slips that the other does not have: a wrong index, a wrong sign in an expansion, a loop that skips a case. It does not show that the model is a good description of anything. If I had defined the covariance wrongly in both, both would agree and both would be wrong. That is why the first guide states every definition, so that you can check them.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Add a maximum weight per asset as a bound in the convex step and see how the optimum changes.",
          "Replace the single-factor correlation with a random positive semi-definite matrix.",
          "Write the bits-to-QUBO matrix explicitly and check its lowest energy against the loop.",
          "Time the encoded search for three bits per asset, which is 18 qubits and 262,144 strings.",
          "Perturb the expected returns by one percentage point and count how often the best subset changes.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Using different units of risk aversion in the script and the lab.",
          "Forgetting to include the empty bit string in the penalty search.",
          "Reweighting illegal strings to sum to one in the penalty search, which the QUBO does not do.",
          "Comparing costs with different constants, by leaving out the penalty constant.",
          "Reading the SLSQP result without checking that it reports success.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare the first line with the weights below the Weights on a grid table", href: "/portfolio-optimization-lab" },
      { label: "Lab: compare the last two lines with the Encoded on qubits tab", href: "/portfolio-optimization-lab" },
      { label: "Guide: Encoding the budget and counting qubits", href: "/portfolio-optimization-lab#encoding-the-budget-and-counting-qubits" },
    ],
    faq: [
      { q: "Do I need a finance library?", a: "No. NumPy and SciPy are enough." },
      { q: "How long does it take?", a: "About one second on the machine I used. The grid at T = 12 and the encoded search over 4,096 strings are the slowest parts, and both use plain Python loops." },
      { q: "Will I get the same numbers?", a: "Yes, everything is deterministic. The printed costs are rounded to five decimals." },
      { q: "Why are the data made up?", a: "So that nothing in the lab can be mistaken for a forecast or advice." },
      { q: "Can I use real returns?", a: "You can, but then the numbers are yours and the result is only as good as your estimates." },
    ],
    related: ["choosing-k-assets-as-a-qubo", "weights-on-a-grid-and-integer-units", "encoding-the-budget-and-counting-qubits"],
  },
  {
    slug: "check-the-portfolio-optimization-lab",
    title: "Check the portfolio optimization lab yourself",
    summary: "Two scripts with their full output: one prints every table from the lab's engine, the other recomputes them with NumPy and SciPy without the lab's code. They found one error in the K-asset penalty, now fixed, and otherwise agree to 3.5 × 10⁻¹⁷.",
    minutes: 10,
    sections: [
      {
        h: "What is being checked",
        p: [
          "The guides on this page rest on five calculations: the convex optimum at three risk levels, the best equal-weight subset of each size with the smallest penalty for its QUBO, the best allocation on grids of 2 to 12 units, the twelve-qubit encoding with its budget penalty, and the frontier of equal-weight subsets. Each has a table and claims in the text. This guide gives two scripts, both run on 15 December 2026, that test them in different ways.",
          "The first script runs the lab's own engine, the file lib/quantum/portfolio.ts, which draws the tabs and the tables. It prints every table, the extra numbers the guides quote, and a direct test of each smallest penalty: it builds the QUBO at 99 and at 101 percent of the value and reports how many assets the lowest-energy string holds. The second script does not use the lab's code. It builds the covariance again, solves the convex problem with SciPy from six starting points, finds the subset penalties and the budget penalties from energies it computes itself, searches the grids with itertools, and compares every number with the first script's saved output.",
        ],
      },
      {
        h: "What the check found",
        p: [
          "The first run found an error. Before this revision, the lab computed the smallest penalty for the K-asset QUBO from properly reweighted portfolios: it treated a string holding four assets as an equal-weight portfolio of four. The QUBO does not do that. It gives every held asset weight 1/K, so for K = 3 a four-asset string has weights adding up to four thirds, a larger return term, and a lower objective than the reweighted portfolio. The old values, 0.00459, 0.00267, 0.00107 and 0.00096 for K from 2 to 5, were too small: at those penalties the QUBO's minimum held one asset too many, and the lab's own tab would have marked the answer as illegal at the penalty it called the smallest that works.",
          "The engine now computes each string's objective from the QUBO matrix itself. The new values are 0.00952, 0.01188, 0.00691, 0.00376, 0.00142 and 0 for K from 1 to 6. The first script's direct test shows that each is exactly the boundary: at 99 percent the minimum holds the wrong number of assets, and at 101 percent it holds K. The same test passes at all 120 combinations of K from 1 to 6 and q from 0.5 to 10 in steps of 0.5, which is the range of the lab's sliders. The third guide, the Python guide and the reference table were rewritten to match. Apart from rounding in the last digit of three figures, no other number on the page changed.",
        ],
      },
      {
        h: "Check one: the lab's engine",
        p: [
          "The script turns the TypeScript engine into plain JavaScript with the TypeScript compiler and imports it. Run it from the repository root with node check_lab.mjs. It writes the numbers it printed to lab.json for the second script.",
        ],
        code: [{ title: "check_lab.mjs: the lab's tables and the guides' numbers", code: CHECK_LAB, note: "Output, Node 22:\n" + CHECK_LAB_OUT }],
      },
      {
        h: "Check two: an independent NumPy and SciPy script",
        p: [
          "The second script is written without reference to the lab's code. It checks that the covariance matrix is positive definite, so the convex problem has one optimum, and solves it with SLSQP from six starting points. It computes the closed-form minimum-variance portfolio with shorting. For each K it computes the smallest penalty from the objective as the QUBO defines it, and then tests it by finding the lowest-energy string at 99 and 101 percent. It enumerates every grid allocation with itertools.product and checks the count against the formula C(T + 5, 5). For the encoded problem it computes the energy of each of the 4,096 strings straight from its unit counts, with no matrix, and finds the smallest budget penalty by bisection.",
          "It also does two things the lab does not. It finds the risk aversion at which the best portfolio has a volatility of exactly 12 percent, using a root finder, and it solves the same question directly as the highest return with a volatility of at most 12 percent. And it prints the counts of subsets and allocations quoted in the guides.",
        ],
        code: [{ title: "check_python.py: independent check with NumPy and SciPy", code: CHECK_PY, note: "Output, NumPy 2.5.3 and SciPy 1.18.1, about 1.6 s:\n" + CHECK_PY_OUT }],
      },
      {
        h: "What the output shows",
        list: [
          "Convexity: the smallest eigenvalue of the covariance matrix is 0.0071, which is positive, so the cost is a strict bowl and has one minimum.",
          "Convex optimum: the costs agree with the lab's projected-gradient loop to better than 10⁻¹⁶ at q of 1, 3 and 8, and the weights to about 2 × 10⁻⁸. At q = 1 the weights on A and E are zero.",
          "Shorting: the closed-form minimum-variance portfolio holds 53.4 percent in A, 19.7 in B, 33.4 in E and small short positions in C, D and F, with a volatility of 8.08 percent.",
          "Subsets: the best subset of each size and its cost match, and the corrected smallest penalties match to rounding error. Every penalty is the exact boundary between an illegal and a legal minimum.",
          "Grids: the counts are 21, 56, 126, 462, 1,287, 3,003 and 6,188, each equal to C(T + 5, 5), and the best costs and unit counts match, including the step from T = 10 to T = 12 that goes the wrong way.",
          "Encoding: the smallest budget penalties are 0.00916, 0.00302 and 0.00554 at q of 1, 3 and 8, in agreement to the bisection's precision of about 5 × 10⁻⁹. At 80 percent of them the minimum spends 7, 7 and 5 units, and at 120 percent it spends 6.",
          "Frontier: 19 of the 63 equal-weight subsets are efficient, the same 19 in the same order. The least volatile is A, B and E at 8.491 percent.",
          "Volatility limit: q = 2.2517 gives a volatility of exactly 12 percent and a return of 9.79 percent, and the direct formulation gives the same weights to within 10⁻⁷.",
        ],
      },
      {
        h: "What the checks do not cover",
        p: [
          "Both scripts use the same invented data and the same definition of cost, so they test arithmetic and not the model. If the covariance were defined wrongly in both, both would agree. The error in the penalty was caught because the first script did not trust the engine's own value: it built the QUBO and looked at what its minimum actually was. That kind of test, which checks a claim by its consequence rather than by recomputing it the same way, is the one to copy.",
          "Neither script runs a quantum algorithm or a simulation of one. The encoded problem is solved by trying every string, which is the classical baseline. Nor do they test anything about real markets, estimation error or trading costs, which the guides discuss from the sources and not from code.",
        ],
      },
      {
        h: "Common mistakes when checking",
        list: [
          "Recomputing a derived quantity by the same method as the code under test. The penalty error survived an earlier check for this reason.",
          "Comparing a bisection result to more digits than the bisection was run to.",
          "Starting SLSQP from one point only. For a convex problem it should not matter, and trying several shows that it does not.",
          "Forgetting that grid counts must include allocations with zero units in some assets.",
          "Reading agreement between two scripts as evidence that the portfolio is good. It is evidence that the arithmetic is right.",
        ],
      },
    ],
    tryIt: [
      { label: "Guide: Choosing K assets as a QUBO", href: "/portfolio-optimization-lab#choosing-k-assets-as-a-qubo" },
      { label: "Guide: Reproduce the portfolio lab in Python", href: "/portfolio-optimization-lab#reproduce-the-portfolio-lab-in-python" },
      { label: "Open the Choose K assets tab", href: "/portfolio-optimization-lab" },
    ],
    faq: [
      { q: "What do I need to run the checks?", a: "Node with the typescript package for the first script, and Python with NumPy and SciPy for the second. Each runs in about two seconds." },
      { q: "Was anything on the page wrong?", a: "Yes. The smallest penalty for the K-asset QUBO was computed for reweighted portfolios instead of the QUBO's own strings, and was too small for K from 2 to 5. It is fixed, and the check shows each new value is exact." },
      { q: "How closely do the lab and the check agree now?", a: "To 3.5 × 10⁻¹⁷ in costs and subset penalties, and to about 5 × 10⁻⁹ in the budget penalties, which both find by bisection." },
      { q: "Why did the error matter?", a: "At the penalty the lab called the smallest that works, the QUBO's lowest-energy string held one asset too many, so a reader following the lab would have seen an illegal answer." },
      { q: "Can I try other settings?", a: "Yes. Add values to the lists in check_lab.mjs, run it, and run check_python.py on the new lab.json." },
    ],
    related: ["choosing-k-assets-as-a-qubo", "reproduce-the-portfolio-lab-in-python", "what-the-papers-say-about-portfolio-optimization"],
  },
  {
    slug: "what-the-papers-say-about-portfolio-optimization",
    title: "What the papers say about portfolio optimization and quantum methods",
    summary: "Nine sources from 1989 to 2023, each with what its own text or summary says, and how the lab's tabs sit beside them.",
    minutes: 9,
    sections: [
      {
        h: "How this guide was written",
        p: [
          "Every statement here comes from a source I opened while revising this page in December 2026. For some I read the whole paper or the sections that matter, and for others only the abstract or a publisher's summary. The sources list at the foot of the page says which for each, and where I could not reach a part of a source, it says that too. Where this page draws a conclusion of its own, it says so.",
        ],
      },
      {
        h: "Where the problem comes from: Markowitz, 1952",
        p: [
          "Harry Markowitz's paper “Portfolio selection” appeared in the Journal of Finance in 1952, volume 7, pages 77 to 91. I did not open the paper itself. The Concise Encyclopedia of Economics summarises his contribution as showing how to measure the risk of securities and how to combine them in a portfolio to get the maximum return for a given risk. It also notes that economists had long understood the common sense of diversifying, and that Markowitz shared the 1990 Nobel Prize with William Sharpe and Merton Miller. The lab's first tab is a small version of that measurement: it shows how much of the average risk of six assets disappears when they are held together.",
        ],
      },
      {
        h: "Why the basic problem is easy: Boyd, Vandenberghe and Nobel",
        p: [
          "The opening lecture of the Stanford course on convex optimisation lists linear and quadratic programs among the convex problems that can be solved reliably and efficiently, and says that the solvers are reliable enough to be embedded in other software. It also gives trades in a portfolio as an example of what the variables of an optimisation problem can stand for. The mean-variance problem with long-only weights is a quadratic program of exactly this kind, which is why the second guide says it needs no quantum computer.",
        ],
      },
      {
        h: "Why the answer is fragile: Michaud, 1989",
        p: [
          "Richard Michaud's article in the Financial Analysts Journal asks whether an optimised portfolio is really optimal. The full text is for CFA members, and I read only the publisher's summary. It says the major problem with mean-variance optimisation is its tendency to maximise the effects of errors in the input assumptions, that unconstrained optimisation can give results inferior to simple equal weighting, and that the method is still superior to many ad hoc techniques when reliable information is built in. The sixth guide's arithmetic makes the same point in miniature: a one-point error in one expected return moves the cost by more than the gap between the grid answer and the best possible one.",
        ],
      },
      {
        h: "What classical solvers do with a cardinality limit: Bienstock, 1996",
        p: [
          "Bienstock's paper in Mathematical Programming reports computational experience with a branch-and-cut algorithm for quadratic programs with an upper bound on the number of positive variables, a limit on how many assets are held, and says such problems arise in financial applications. The abstract says the algorithm solved the largest real-life problems in a few minutes. That is the classical baseline the seventh guide asks any quantum claim to beat: not exhaustive search, which is what the lab uses because six assets allow it, but a solver that cuts away most of the search with bounds.",
        ],
      },
      {
        h: "How rules become penalties: Lucas, 2014",
        p: [
          "Lucas's review in Frontiers in Physics gives Ising formulations for many NP-complete and NP-hard problems, including all of Karp's 21 NP-complete problems, with a number of spins at most cubic in the size of the problem. Its method for rules is the one the lab uses: constraints are encoded by penalty terms that raise the energy of states that break them. In each problem the penalty weight A is set against the objective weight B, and the paper states conditions such as B < A that ensure it is never favourable to break a rule. It also warns that hardware which can only represent a few distinct coupling values struggles when the energy scales differ a lot. The lab's third and fifth tabs find the exact boundary for their own problems instead of using such a bound, and the check guide shows how easy it is to get that boundary wrong.",
        ],
      },
      {
        h: "An early annealer study: Rosenberg and coauthors, 2015",
        p: [
          "Rosenberg, Haghnegahdar, Goddard, Carr, Wu and López de Prado solved a multi-period portfolio problem, with permanent and temporary market impact as transaction costs, on a D-Wave annealer. They compared several ways of encoding integer holdings in bits, which is the choice the lab makes with two bits per asset, and reported high success rates in their examples. Their abstract notes that the discrete problem is much harder than the continuous one, that current hardware limited the size, and that the formulation was designed to scale as annealing technology improves.",
        ],
      },
      {
        h: "Reverse annealing: Venturelli and Kondratyev, 2019",
        p: [
          "Venturelli and Kondratyev studied a select-or-not version of the mean-variance problem on a D-Wave 2000Q, with Sharpe ratios and correlations turned into the QUBO's coefficients. A fully connected problem of N assets was embedded with chains of about N/4 + 1 physical qubits per variable. Their headline result compares two annealing schedules: the optimised reverse-annealing protocol was more than 100 times faster than ordinary forward annealing on average. Against a genetic algorithm, the classical benchmark they used, they report a limited speed-up. They also explain that the large penalty needed for a cardinality constraint causes precision problems on analog hardware, so their benchmark runs left the constraint out, and that their instances were simulated, not taken from fund data.",
        ],
      },
      {
        h: "QAOA in simulation: Brandhofer and coauthors, 2023",
        p: [
          "Brandhofer and coauthors studied QAOA for a binary portfolio problem constrained to hold a set number of assets, with 5 assets choosing 2 and 10 assets choosing 5, so 5 and 10 qubits. All runs were simulated: ideal, with 1,000 measurement shots, and with depolarising noise. They found that mixers which keep the number of assets fixed beat the standard mixer, that shot noise did not much reduce performance, and that those mixers were more sensitive to gate noise. The paper does not compare QAOA with a classical solver, and its introduction notes that a quantum advantage of QAOA has not been proven.",
        ],
      },
      {
        h: "The survey view: Herman and coauthors, 2022",
        p: [
          "The survey of quantum computing for finance by Herman and coauthors names portfolio optimisation among the optimisation problems that might benefit from quantum methods. Its table of classical methods lists interior-point methods for convex cases and branch-and-bound, with cutting planes and heuristics, for non-convex ones, which are the baselines this page uses. It describes many quantum algorithms for combinatorial optimisation as heuristic, with no proven asymptotic benefit. I could not reach the survey's portfolio subsection, so I do not report what it says there.",
        ],
      },
      {
        h: "What this page concludes",
        list: [
          "The continuous problem is a quadratic program, which classical solvers handle reliably. The lab's second tab agrees with SciPy to better than 10⁻¹⁶.",
          "Rules such as a fixed number of assets or whole units make the problem integer. The classical answer is branch and cut, which Bienstock reports handled real problems in minutes.",
          "Penalties work, but their size matters and is easy to get wrong. Lucas gives the principle, Venturelli and Kondratyev report the hardware cost of large ones, and this page's own check found an error in its first value.",
          "The quantum studies opened here use up to tens of assets, compare with each other or with a heuristic, or do not compare with a classical solver at all. None establishes a practical advantage.",
          "Input errors can matter more than optimiser precision, as Michaud argued.",
        ],
      },
    ],
    tryIt: [
      { label: "Guide: Classical baselines and where a quantum method could matter", href: "/portfolio-optimization-lab#classical-baselines-and-where-a-quantum-method-could-matter" },
      { label: "Guide: The convex problem is already easy", href: "/portfolio-optimization-lab#the-convex-problem-is-already-easy" },
      { label: "Ising and QUBO Lab", href: "/ising-qubo-lab" },
    ],
    faq: [
      { q: "Did you read every paper in full?", a: "No. The sources list says for each what was read. Michaud's article and the survey's portfolio section were out of reach, and for Markowitz I used an encyclopedia entry." },
      { q: "Has a quantum computer beaten classical portfolio optimisation?", a: "None of the sources opened here shows that. The studies are small, and most compare with another quantum method, a heuristic, or nothing." },
      { q: "What is reverse annealing?", a: "A schedule that starts the annealer from a given classical answer and searches near it, instead of starting from a uniform superposition. Venturelli and Kondratyev seeded it with a greedy solution." },
      { q: "Why do penalties cause trouble on hardware?", a: "A large penalty stretches the range of coefficients, and devices with limited precision then cannot resolve the small differences in the objective." },
      { q: "Where should I start reading?", a: "Lucas for how problems become Ising energies, Bienstock for the classical baseline, and Brandhofer and coauthors for a careful small QAOA study." },
    ],
    related: ["classical-baselines-and-where-a-quantum-method-could-matter", "the-frontier-and-what-an-answer-means", "check-the-portfolio-optimization-lab"],
  },
];
