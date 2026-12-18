import type { Reference } from "@/lib/content/gatesGuide";

export const GAME_REVIEWED = "18 December 2026";

export type GmSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "classical" | "payoff" | "equilibria" | "noise";
};

export type GmGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: GmSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "J. Eisert, M. Wilkens and M. Lewenstein, “Quantum games and quantum strategies,” Physical Review Letters 83, 3077 (1999), arXiv:quant-ph/9806088", url: "https://arxiv.org/abs/quant-ph/9806088", note: "Read the paper. The entangling gate J with parameter γ from 0 to π/2, the two-angle family of moves with Cooperate, Defect and Q, and the payoffs 3, 0, 5 and 1, all as in the lab. At maximal entanglement Defect against Defect “even ceases to be a Nash equilibrium,” and Q against Q pays 3 each, is Pareto optimal and is the unique equilibrium in the family. Gives the threshold arcsin(1/√5) and the miracle move. Writes J with a minus sign; the lab uses a plus sign." },
  { label: "D. A. Meyer, “Quantum strategies,” Physical Review Letters 82, 1052 (1999), arXiv:quant-ph/9804010", url: "https://arxiv.org/abs/quant-ph/9804010", note: "Read the paper. A coin-flipping game in which a player using quantum operations wins with probability 1 against a player using a classical mixed strategy, and a proof that a quantum strategy is always at least as good as a classical one." },
  { label: "S. C. Benjamin and P. M. Hayden, “Comment on ‘Quantum games and quantum strategies’,” arXiv:quant-ph/0003036", url: "https://arxiv.org/abs/quant-ph/0003036", note: "Read the comment. With every one-qubit operation allowed, “there is no equilibrium in the space of deterministic quantum strategies”; the counter to Q is i times Pauli X, outside the two-angle family, which is “not closed under composition.” The check guide confirms the counter-move." },
  { label: "S. J. van Enk and R. Pike, “Classical rules in quantum games,” arXiv:quant-ph/0203133", url: "https://arxiv.org/abs/quant-ph/0203133", note: "Read the paper. Adding Q makes a three-by-three game that can be stated classically: “the essence of the quantized Prisoner's Dilemma is captured completely by a classical game.” Suggests games that use Bell-type correlations as a better place to look for quantum effects." },
  { label: "J. Du, H. Li, X. Xu, M. Shi, J. Wu, X. Zhou and R. Han, “Experimental realization of quantum games on a quantum computer,” Physical Review Letters 88, 137902 (2002), arXiv:quant-ph/0104087", url: "https://arxiv.org/abs/quant-ph/0104087", note: "Read the paper. Two thresholds, arcsin√(1/5) and arcsin√(2/5), separate a classical, an intermediate and a fully quantum region; in the intermediate region Q against Defect and Defect against Q are equilibria. Run on a two-qubit NMR computer (partially deuterated cytosine) at 19 values of γ, with a relative error below 8 percent." },
  { label: "J. F. Nash, “Equilibrium points in n-person games,” Proceedings of the National Academy of Sciences 36, 48 (1950)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1063129/", note: "Read the paper, in a copy of the original pages; the PubMed Central page gives the citation. Defines an equilibrium point and proves, with Kakutani's fixed-point theorem and mixed strategies, that every game with finitely many pure strategies has one." },
  { label: "Wikipedia, “Folk theorem (game theory)”", url: "https://en.wikipedia.org/wiki/Folk_theorem_(game_theory)", note: "Read the article. In infinitely repeated games, any feasible and individually rational payoff can be sustained as an equilibrium when players are patient enough, for example by punishing a deviator. I did not open the primary papers it cites." },
  { label: "Wikipedia, “Correlated equilibrium”", url: "https://en.wikipedia.org/wiki/Correlated_equilibrium", note: "Read the article. Introduced by Robert Aumann in 1974. Its Chicken example gives each player 5 from a correlating device, more than the game's mixed equilibrium. I did not open Aumann's paper." },
];
const DEMO = `import numpy as np
from scipy.linalg import expm

D = np.array([[0, 1], [-1, 0]], complex)
J = lambda g: expm(1j * g / 2 * np.kron(D, D))

def U(theta, phi):
    return np.array([[np.exp(1j * phi) * np.cos(theta / 2), np.sin(theta / 2)],
                     [-np.sin(theta / 2), np.exp(-1j * phi) * np.cos(theta / 2)]])

C, Dm, Q = (0, 0), (np.pi, 0), (0, np.pi / 2)
PA = np.array([3, 0, 5, 1.0])   # Alice's payoff for outcomes CC, CD, DC, DD
PB = np.array([3, 5, 0, 1.0])

def play(g, a, b, noise=0.0):
    psi = J(g).conj().T @ np.kron(U(*a), U(*b)) @ J(g) @ np.array([1, 0, 0, 0], complex)
    p = (1 - noise) * np.abs(psi) ** 2 + noise * 0.25
    return p @ PA, p @ PB, p

moves = {"C": C, "D": Dm, "Q": Q}
for g in (0.0, np.pi / 2):
    print("gamma", round(g, 4))
    for x in "CDQ":
        print("  Alice", x, [tuple(round(float(v), 2) for v in play(g, moves[x], moves[y])[:2]) for y in "CDQ"])

grid = [C, Dm, Q] + [(np.pi * i / 24, (np.pi / 2) * j / 24) for i in range(25) for j in range(25)]
def gain(g, s, noise=0.0):
    base = play(g, s, s, noise)[0]
    return max(play(g, t, s, noise)[0] - base for t in grid)

def bisect(is_eq, lo, hi, want_eq_at_hi):
    for _ in range(40):
        mid = (lo + hi) / 2
        if is_eq(mid) == want_eq_at_hi:
            hi = mid
        else:
            lo = mid
    return hi if want_eq_at_hi else lo

dd = bisect(lambda g: gain(g, Dm) <= 1e-9, 0, np.pi / 2, False)
qq = bisect(lambda g: gain(g, Q) <= 1e-9, 0, np.pi / 2, True)
print("Defect,Defect stops being an equilibrium at", round(dd, 6), "arcsin sqrt(1/5) =", round(np.arcsin(np.sqrt(0.2)), 6))
print("Q,Q becomes an equilibrium at", round(qq, 6), "arcsin sqrt(2/5) =", round(np.arcsin(np.sqrt(0.4)), 6))
for p in (0.0, 0.3, 1.0):
    print("noise", p, "Q,Q payoff", round(play(np.pi / 2, Q, Q, p)[0], 3), "best gain", round(gain(np.pi / 2, Q, p), 6))`;

const OUT = `gamma 0.0
  Alice C [(3.0, 3.0), (0.0, 5.0), (3.0, 3.0)]
  Alice D [(5.0, 0.0), (1.0, 1.0), (5.0, 0.0)]
  Alice Q [(3.0, 3.0), (0.0, 5.0), (3.0, 3.0)]
gamma 1.5708
  Alice C [(3.0, 3.0), (0.0, 5.0), (1.0, 1.0)]
  Alice D [(5.0, 0.0), (1.0, 1.0), (0.0, 5.0)]
  Alice Q [(1.0, 1.0), (5.0, 0.0), (3.0, 3.0)]
Defect,Defect stops being an equilibrium at 0.463648 arcsin sqrt(1/5) = 0.463648
Q,Q becomes an equilibrium at 0.684719 arcsin sqrt(2/5) = 0.684719
noise 0.0 Q,Q payoff 3.0 best gain 0.0
noise 0.3 Q,Q payoff 2.775 best gain 0.0
noise 1.0 Q,Q payoff 2.25 best gain 0.0`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
const src = ts.transpileModule(fs.readFileSync("lib/quantum/gametheory.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
fs.writeFileSync("_chk/gametheory.mjs", src);
const G = await import(process.cwd() + "/_chk/gametheory.mjs");
fs.rmSync("_chk", { recursive: true });
const f = (x, d = 4) => (Math.abs(x) < 5e-10 ? 0 : x).toFixed(d);
const lab = { classical: [], payoff: {}, gains: [], thresholds: {}, noise: [], pairs: [] };
for (const g of G.GAMES) {
  const p = G.pureNash(g), m = G.mixedNash(g);
  lab.classical.push({ name: g.name, pay: g.pay, pure: p, mixed: m });
  console.log(\`\${g.name}: pure \${p.map(([r, c]) => g.rows[r] + "/" + g.cols[c]).join("; ")}; mixed \${m ? \`p \${f(m.p)} q \${f(m.q)} pay \${f(m.payA)} \${f(m.payB)}\` : "none"}\`);
}
const S = G.STRAT, names = ["C", "D", "Q"];
for (const g of [0, Math.PI / 2]) {
  lab.payoff[g] = {};
  for (const x of names) {
    const row = names.map((y) => { const r = G.quantumPay(g, S[x], S[y]); lab.payoff[g][x + y] = [r.a, r.b]; return \`(\${f(r.a, 3)}, \${f(r.b, 3)})\`; });
    console.log(\`gamma \${f(g)} Alice \${x}: \${row.join(" ")}\`);
  }
}
const grid = G.strategyGrid(24);
for (const g of [0, 0.2, 0.4, 0.4636, 0.5, 0.6, 0.6847, 0.7, 0.9, Math.PI / 2]) {
  const dd = G.bestGain(g, S.D, S.D, "A", grid), ddB = G.bestGain(g, S.D, S.D, "B", grid);
  const qq = G.bestGain(g, S.Q, S.Q, "A", grid), qqB = G.bestGain(g, S.Q, S.Q, "B", grid);
  lab.gains.push({ g, dd, ddB, qq, qqB });
  console.log(\`gamma \${f(g)} DD gain \${f(dd, 6)} (Bob \${f(ddB, 6)}) eq \${G.isEquilibrium(g, S.D, grid)}  QQ gain \${f(qq, 6)} (Bob \${f(qqB, 6)}) eq \${G.isEquilibrium(g, S.Q, grid)}\`);
}
for (const n of [10, 24, 60, 120]) {
  const gr = G.strategyGrid(n), dd = G.thresholdDD(gr), qq = G.thresholdGamma(gr);
  lab.thresholds[n] = { dd, qq };
  console.log(\`grid \${n}: DD lost at \${dd.toFixed(10)}, QQ from \${qq.toFixed(10)}\`);
}
console.log(\`arcsin sqrt(1/5) \${Math.asin(Math.sqrt(0.2)).toFixed(10)}, arcsin sqrt(2/5) \${Math.asin(Math.sqrt(0.4)).toFixed(10)}\`);
for (const p of [0, 0.1, 0.3, 0.5, 0.8, 1]) {
  const qq = G.quantumPay(Math.PI / 2, S.Q, S.Q, p), dd = G.quantumPay(Math.PI / 2, S.D, S.D, p), gain = G.bestGain(Math.PI / 2, S.Q, S.Q, "A", grid, p);
  lab.noise.push({ p, qq: qq.a, dd: dd.a, gain });
  console.log(\`noise \${p}: QQ \${f(qq.a, 4)} DD \${f(dd.a, 4)} best gain \${f(gain, 6)} eq \${G.isEquilibrium(Math.PI / 2, S.Q, grid, p)}\`);
}
// fixed test pairs for the independent check
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (const g of [0, 0.3, 0.4636, 0.8, 1.2, Math.PI / 2]) for (let k = 0; k < 6; k++) {
  const a = { theta: Math.PI * rnd(), phi: (Math.PI / 2) * rnd() }, b = { theta: Math.PI * rnd(), phi: (Math.PI / 2) * rnd() };
  const r = G.quantumPay(g, a, b);
  lab.pairs.push({ g, a, b, probs: r.probs, pa: r.a, pb: r.b });
}
console.log(\`\${lab.pairs.length} random pairs written to lab.json\`);
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `Prisoner's Dilemma: pure Defect/Defect; mixed none
Chicken: pure Swerve/Dare; Dare/Swerve; mixed p 0.5000 q 0.5000 pay 2.0000 2.0000
Battle of the Sexes: pure Opera/Opera; Football/Football; mixed p 0.6000 q 0.4000 pay 1.2000 1.2000
Stag Hunt: pure Stag/Stag; Hare/Hare; mixed p 0.7500 q 0.7500 pay 3.0000 3.0000
gamma 0.0000 Alice C: (3.000, 3.000) (0.000, 5.000) (3.000, 3.000)
gamma 0.0000 Alice D: (5.000, 0.000) (1.000, 1.000) (5.000, 0.000)
gamma 0.0000 Alice Q: (3.000, 3.000) (0.000, 5.000) (3.000, 3.000)
gamma 1.5708 Alice C: (3.000, 3.000) (0.000, 5.000) (1.000, 1.000)
gamma 1.5708 Alice D: (5.000, 0.000) (1.000, 1.000) (0.000, 5.000)
gamma 1.5708 Alice Q: (1.000, 1.000) (5.000, 0.000) (3.000, 3.000)
gamma 0.0000 DD gain 0.000000 (Bob 0.000000) eq true  QQ gain 2.000000 (Bob 2.000000) eq false
gamma 0.2000 DD gain 0.000000 (Bob 0.000000) eq true  QQ gain 1.802652 (Bob 1.802652) eq false
gamma 0.4000 DD gain 0.000000 (Bob 0.000000) eq true  QQ gain 1.241767 (Bob 1.241767) eq false
gamma 0.4636 DD gain 0.000000 (Bob 0.000000) eq true  QQ gain 1.000190 (Bob 1.000190) eq false
gamma 0.5000 DD gain 0.149244 (Bob 0.149244) eq false  QQ gain 0.850756 (Bob 0.850756) eq false
gamma 0.6000 DD gain 0.594106 (Bob 0.594106) eq false  QQ gain 0.405894 (Bob 0.405894) eq false
gamma 0.6847 DD gain 0.999906 (Bob 0.999906) eq false  QQ gain 0.000094 (Bob 0.000094) eq false
gamma 0.7000 DD gain 1.075082 (Bob 1.075082) eq false  QQ gain 0.000000 (Bob 0.000000) eq true
gamma 0.9000 DD gain 2.068005 (Bob 2.068005) eq false  QQ gain 0.000000 (Bob 0.000000) eq true
gamma 1.5708 DD gain 4.000000 (Bob 4.000000) eq false  QQ gain 0.000000 (Bob 0.000000) eq true
grid 10: DD lost at 0.4636476092, QQ from 0.6847192028
grid 24: DD lost at 0.4636476092, QQ from 0.6847192028
grid 60: DD lost at 0.4636476092, QQ from 0.6847192028
grid 120: DD lost at 0.4636476092, QQ from 0.6847192028
arcsin sqrt(1/5) 0.4636476090, arcsin sqrt(2/5) 0.6847192030
noise 0: QQ 3.0000 DD 1.0000 best gain 0.000000 eq true
noise 0.1: QQ 2.9250 DD 1.1250 best gain 0.000000 eq true
noise 0.3: QQ 2.7750 DD 1.3750 best gain 0.000000 eq true
noise 0.5: QQ 2.6250 DD 1.6250 best gain 0.000000 eq true
noise 0.8: QQ 2.4000 DD 2.0000 best gain 0.000000 eq true
noise 1: QQ 2.2500 DD 2.2500 best gain 0.000000 eq true
36 random pairs written to lab.json`;

const CHECK_PY = `"""Independent check of the quantum game theory lab with NumPy, SciPy and Qiskit."""
import json, sys
from fractions import Fraction as Fr
from itertools import product
import numpy as np
from scipy.linalg import expm
from scipy.optimize import minimize, brentq
from qiskit import QuantumCircuit
from qiskit.circuit.library import UnitaryGate
from qiskit.quantum_info import Statevector

lab = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "lab.json"))

print("1. Classical games, solved with exact fractions")
for g in lab["classical"]:
    A = [[Fr(c[0]) for c in r] for r in g["pay"]]; B = [[Fr(c[1]) for c in r] for r in g["pay"]]
    pure = [[r, c] for r, c in product(range(2), range(2)) if A[r][c] >= A[1 - r][c] and B[r][c] >= B[r][1 - c]]
    mixed = None
    dq = A[0][0] - A[0][1] - A[1][0] + A[1][1]; dp = B[0][0] - B[1][0] - B[0][1] + B[1][1]
    if dq and dp:
        q = (A[1][1] - A[0][1]) / dq; p = (B[1][1] - B[1][0]) / dp
        if 0 < p < 1 and 0 < q < 1:
            pa = sum(x * y * A[r][c] for r, x in enumerate((p, 1 - p)) for c, y in enumerate((q, 1 - q)))
            mixed = (p, q, pa)
    lm = g["mixed"]
    same = pure == g["pure"] and ((mixed is None and lm is None) or (lm and abs(float(mixed[0]) - lm["p"]) < 1e-12 and abs(float(mixed[2]) - lm["payA"]) < 1e-12))
    print(f"  {g['name']}: pure {pure}, mixed {'none' if mixed is None else f'p={mixed[0]} q={mixed[1]} payoff {mixed[2]}'}; same as lab: {same}")

print("2. The quantum game from a matrix exponential")
D = np.array([[0, 1], [-1, 0]], complex)
def J(g, sign=1): return expm(sign * 1j * g / 2 * np.kron(D, D))
def U(t, f): return np.array([[np.exp(1j * f) * np.cos(t / 2), np.sin(t / 2)], [-np.sin(t / 2), np.exp(-1j * f) * np.cos(t / 2)]])
PA, PB = np.array([3, 0, 5, 1.0]), np.array([3, 5, 0, 1.0])
def probs(g, ua, ub, sign=1):
    psi = J(g, sign).conj().T @ np.kron(ua, ub) @ J(g, sign) @ np.array([1, 0, 0, 0], complex)
    return np.abs(psi) ** 2
def pay(g, ua, ub, noise=0.0, sign=1):
    p = (1 - noise) * probs(g, ua, ub, sign) + noise / 4
    return p @ PA, p @ PB
M = {"C": U(0, 0), "D": U(np.pi, 0), "Q": U(0, np.pi / 2)}
dp = max(np.abs(probs(r["g"], U(r["a"]["theta"], r["a"]["phi"]), U(r["b"]["theta"], r["b"]["phi"])) - r["probs"]).max() for r in lab["pairs"])
dpay = max(max(abs(a - b) for a, b in zip(pay(r["g"], U(r["a"]["theta"], r["a"]["phi"]), U(r["b"]["theta"], r["b"]["phi"])), (r["pa"], r["pb"]))) for r in lab["pairs"])
dtab = max(abs(pay(float(g), M[k[0]], M[k[1]])[i] - v[i]) for g, t in lab["payoff"].items() for k, v in t.items() for i in (0, 1))
print(f"  36 random pairs: largest difference in probabilities {dp:.1e}, in payoffs {dpay:.1e}")
print(f"  C, D, Q tables at gamma 0 and pi/2: largest difference {dtab:.1e}")
print("  closed form of J: largest difference from cos(g/2) I + i sin(g/2) DxD", f"{max(np.abs(J(g) - (np.cos(g/2)*np.eye(4) + 1j*np.sin(g/2)*np.kron(D, D))).max() for g in np.linspace(0, np.pi/2, 7)):.1e}")

print("3. The same game as a Qiskit circuit (RYY gate for J, since DxD = -YxY)")
def qiskit_probs(g, ua, ub):
    qc = QuantumCircuit(2)
    qc.ryy(g, 0, 1)           # J = exp(i g/2 DxD) = exp(-i g/2 YxY) = RYY(g)
    qc.append(UnitaryGate(ub), [0]); qc.append(UnitaryGate(ua), [1])   # Qiskit puts qubit 1 on the left: Alice = qubit 1
    qc.ryy(-g, 0, 1)          # J dagger
    pr = Statevector(qc).probabilities_dict()
    return np.array([pr.get(k, 0) for k in ("00", "01", "10", "11")])
dq = max(np.abs(qiskit_probs(r["g"], U(r["a"]["theta"], r["a"]["phi"]), U(r["b"]["theta"], r["b"]["phi"])) - r["probs"]).max() for r in lab["pairs"])
print(f"  36 random pairs: largest difference from the lab {dq:.1e}")
for x in "CDQ":
    print(f"  gamma pi/2, Alice {x}:", [tuple(round(float(v), 3) for v in (qiskit_probs(np.pi/2, M[x], M[y]) @ PA, qiskit_probs(np.pi/2, M[x], M[y]) @ PB)) for y in "CDQ"])

print("4. Deviation gains on the lab's grid and over the whole two-angle family")
grid = [(0, 0), (np.pi, 0), (0, np.pi / 2)] + [(np.pi * i / 24, np.pi / 2 * j / 24) for i in range(25) for j in range(25)]
def grid_gain(g, s, noise=0.0, who=0, other=None):
    other = s if other is None else other
    base = pay(g, U(*s), U(*other), noise)[0] if who == 0 else pay(g, U(*other), U(*s), noise)[1]
    if who == 0: return max(pay(g, U(*t), U(*other), noise)[0] - base for t in grid)
    return max(pay(g, U(*other), U(*t), noise)[1] - base for t in grid)
def cont_gain(g, s, who=0, other=None):
    other = s if other is None else other
    base = pay(g, U(*s), U(*other))[0] if who == 0 else pay(g, U(*other), U(*s))[1]
    f = (lambda x: -pay(g, U(*x), U(*other))[0]) if who == 0 else (lambda x: -pay(g, U(*other), U(*x))[1])
    best = max(-minimize(f, x0, bounds=[(0, np.pi), (0, np.pi / 2)]).fun for x0 in product(np.linspace(0, np.pi, 5), np.linspace(0, np.pi / 2, 4)))
    return max(best - base, 0.0)
Cs, Ds, Qs = (0, 0), (np.pi, 0), (0, np.pi / 2)
worst = 0
for r in lab["gains"]:
    g = r["g"]; gd, gq = grid_gain(g, Ds), grid_gain(g, Qs); cd, cq = cont_gain(g, Ds), cont_gain(g, Qs)
    worst = max(worst, abs(gd - r["dd"]), abs(gq - r["qq"]))
    print(f"  gamma {g:.4f}: DD grid {gd:.6f} continuous {cd:.6f}   QQ grid {gq:.6f} continuous {cq:.6f}")
print(f"  largest difference from the lab's grid gains {worst:.1e}")

print("5. Where the thresholds come from")
gs = np.linspace(0, np.pi / 2, 41)
e1 = max(abs(pay(g, M["Q"], M["D"])[0] - 5 * np.sin(g) ** 2) for g in gs)
e2 = max(abs(pay(g, M["D"], M["Q"])[0] - 5 * np.cos(g) ** 2) for g in gs)
print(f"  Alice's payoff for Q against Defect minus 5 sin^2(gamma): largest {e1:.1e}")
print(f"  Alice's payoff for Defect against Q minus 5 cos^2(gamma): largest {e2:.1e}")
t1 = brentq(lambda g: cont_gain(g, Ds) - 1e-7, 0.3, 0.6); t2 = brentq(lambda g: cont_gain(g, Qs) - 1e-7, 0.6, 0.8)
print(f"  continuous search: DD lost near {t1:.7f}, QQ stable from near {t2:.7f}")
print(f"  5 sin^2 = 1 gives arcsin sqrt(1/5) = {np.arcsin(np.sqrt(0.2)):.10f}; lab {lab['thresholds']['24']['dd']:.10f}")
print(f"  5 cos^2 = 3 gives arcsin sqrt(2/5) = {np.arcsin(np.sqrt(0.4)):.10f}; lab {lab['thresholds']['24']['qq']:.10f}")

print("6. The middle range: Q against Defect, as Du and coauthors report")
for g in (0.4, 0.5, 0.6, 0.65, 0.7):
    ga, gb = cont_gain(g, Qs, 0, Ds), cont_gain(g, Ds, 1, Qs)
    a, b = pay(g, M["Q"], M["D"])
    print(f"  gamma {g}: Alice Q, Bob Defect pays {a:.3f}, {b:.3f}; Alice's best gain {ga:.6f}, Bob's best gain {gb:.6f}; equilibrium {ga < 1e-6 and gb < 1e-6}")

print("7. Q against Q with every one-qubit move allowed (three angles), gamma pi/2")
def SU2(a, b, t): return np.array([[np.exp(1j * a) * np.cos(t / 2), np.exp(1j * b) * np.sin(t / 2)], [-np.exp(-1j * b) * np.sin(t / 2), np.exp(-1j * a) * np.cos(t / 2)]])
best = max((pay(np.pi / 2, SU2(*x), M["Q"])[0], x) for x in product(np.linspace(-np.pi, np.pi, 25), np.linspace(-np.pi, np.pi, 25), np.linspace(0, np.pi, 13)))
ix = np.array([[0, 1j], [1j, 0]])
print(f"  best payoff against Q over the full family: {best[0]:.6f}; with i times sigma_x: {pay(np.pi / 2, ix, M['Q'])[0]:.6f}")

print("8. The miracle move M = U(pi/2, pi/2) against classical moves U(theta, 0), gamma pi/2")
Mm = U(np.pi / 2, np.pi / 2); th = np.linspace(0, np.pi, 181)
for sgn in (1, -1):
    ab = np.array([pay(np.pi / 2, Mm, U(t, 0), sign=sgn) for t in th])
    print(f"  J = exp({'+' if sgn > 0 else '-'}i gamma DxD/2): Alice's payoff smallest {ab[:, 0].min():.6f}, Bob's payoff largest {ab[:, 1].max():.6f}")

print("9. Sign of the entangling gate for the lab's results (the 1999 paper writes exp(-i gamma DxD/2), the lab and Du et al. +i)")
for sgn in (1, -1):
    qd = max(abs(pay(g, M["Q"], M["D"], sign=sgn)[0] - 5 * np.sin(g) ** 2) for g in gs)
    qq = max(abs(pay(g, M["Q"], M["Q"], sign=sgn)[0] - 3) for g in gs)
    print(f"  sign {sgn:+d}: Q vs Defect minus 5 sin^2 largest {qd:.1e}; Q vs Q minus 3 largest {qq:.1e}")
    gg = lambda g, s: max(pay(g, U(*t), U(*s), sign=sgn)[0] for t in grid) - pay(g, U(*s), U(*s), sign=sgn)[0]
    print(f"    grid gains, DD at 0.46 and 0.47: {gg(0.46, Ds):.4f} {gg(0.47, Ds):.4f}; QQ at 0.68 and 0.69: {gg(0.68, Qs):.4f} {gg(0.69, Qs):.4f}")

print("10. Noise")
for r in lab["noise"]:
    p = r["p"]; a = pay(np.pi / 2, M["Q"], M["Q"], p)[0]; d = pay(np.pi / 2, M["D"], M["D"], p)[0]
    print(f"  p {p}: QQ {a:.4f} (formula {(1 - p) * 3 + p * 2.25:.4f}) DD {d:.4f} (formula {(1 - p) + p * 2.25:.4f}) grid gain {grid_gain(np.pi / 2, Qs, p):.2e}; lab {r['qq']:.4f} {r['dd']:.4f}")
sc = max(abs(grid_gain(0.5, Ds, p) - (1 - p) * grid_gain(0.5, Ds)) for p in (0.1, 0.3, 0.7))
print(f"  gain scaling at gamma 0.5 for Defect, Defect: largest |gain(p) - (1-p) gain(0)| {sc:.1e}")
pr = np.array([0.775, 0.075, 0.075, 0.075]); mu = pr @ PA; sd = np.sqrt(pr @ (PA - mu) ** 2)
rng = np.random.default_rng(2026); runs = rng.choice(PA, size=(2000, 490), p=pr).mean(axis=1)
print(f"  one run at p 0.3: mean {mu:.4f}, standard deviation {sd:.4f}; runs for a standard error of 0.05: {(sd / 0.05) ** 2:.0f}")
print(f"  2000 simulated experiments of 490 runs: mean {runs.mean():.4f}, spread {runs.std():.4f}")

print("11. Classical tables from the guides")
T = {("C","C"):(3,3),("C","D"):(0,5),("C","Q"):(1,1),("D","C"):(5,0),("D","D"):(1,1),("D","Q"):(0,5),("Q","C"):(1,1),("Q","D"):(5,0),("Q","Q"):(3,3)}
lab_t = lab["payoff"][str(np.pi / 2)] if str(np.pi / 2) in lab["payoff"] else list(lab["payoff"].values())[1]
print("  three-move table equals the lab's table at pi/2:", all(abs(lab_t[x + y][i] - T[(x, y)][i]) < 1e-12 for x in "CDQ" for y in "CDQ" for i in (0, 1)))
eq3 = [(x, y) for x in "CDQ" for y in "CDQ" if all(T[(x, y)][0] >= T[(z, y)][0] for z in "CDQ") and all(T[(x, y)][1] >= T[(x, z)][1] for z in "CDQ")]
print("  pure equilibria of the three-move game:", eq3)
P = {("C","C"):(3,3),("C","D"):(0,2),("D","C"):(2,0),("D","D"):(1,1)}
eqc = [(x, y) for x in "CD" for y in "CD" if all(P[(x, y)][0] >= P[(z, y)][0] for z in "CD") and all(P[(x, y)][1] >= P[(x, z)][1] for z in "CD")]
print("  pure equilibria with a penalty of 3 for a lone defector:", eqc)`;

const CHECK_PY_OUT = `1. Classical games, solved with exact fractions
  Prisoner's Dilemma: pure [[1, 1]], mixed none; same as lab: True
  Chicken: pure [[0, 1], [1, 0]], mixed p=1/2 q=1/2 payoff 2; same as lab: True
  Battle of the Sexes: pure [[0, 0], [1, 1]], mixed p=3/5 q=2/5 payoff 6/5; same as lab: True
  Stag Hunt: pure [[0, 0], [1, 1]], mixed p=3/4 q=3/4 payoff 3; same as lab: True
2. The quantum game from a matrix exponential
  36 random pairs: largest difference in probabilities 3.3e-16, in payoffs 2.7e-15
  C, D, Q tables at gamma 0 and pi/2: largest difference 1.3e-46
  closed form of J: largest difference from cos(g/2) I + i sin(g/2) DxD 1.1e-16
3. The same game as a Qiskit circuit (RYY gate for J, since DxD = -YxY)
  36 random pairs: largest difference from the lab 4.4e-16
  gamma pi/2, Alice C: [(3.0, 3.0), (0.0, 5.0), (1.0, 1.0)]
  gamma pi/2, Alice D: [(5.0, 0.0), (1.0, 1.0), (0.0, 5.0)]
  gamma pi/2, Alice Q: [(1.0, 1.0), (5.0, 0.0), (3.0, 3.0)]
4. Deviation gains on the lab's grid and over the whole two-angle family
  gamma 0.0000: DD grid 0.000000 continuous 0.000000   QQ grid 2.000000 continuous 2.000000
  gamma 0.2000: DD grid 0.000000 continuous 0.000000   QQ grid 1.802652 continuous 1.802652
  gamma 0.4000: DD grid 0.000000 continuous 0.000000   QQ grid 1.241767 continuous 1.241767
  gamma 0.4636: DD grid 0.000000 continuous 0.000000   QQ grid 1.000190 continuous 1.000190
  gamma 0.5000: DD grid 0.149244 continuous 0.149244   QQ grid 0.850756 continuous 0.850756
  gamma 0.6000: DD grid 0.594106 continuous 0.594106   QQ grid 0.405894 continuous 0.405894
  gamma 0.6847: DD grid 0.999906 continuous 0.999906   QQ grid 0.000094 continuous 0.000094
  gamma 0.7000: DD grid 1.075082 continuous 1.075082   QQ grid 0.000000 continuous 0.000000
  gamma 0.9000: DD grid 2.068005 continuous 2.068005   QQ grid 0.000000 continuous 0.000000
  gamma 1.5708: DD grid 4.000000 continuous 4.000000   QQ grid 0.000000 continuous 0.000000
  largest difference from the lab's grid gains 1.3e-15
5. Where the thresholds come from
  Alice's payoff for Q against Defect minus 5 sin^2(gamma): largest 1.8e-15
  Alice's payoff for Defect against Q minus 5 cos^2(gamma): largest 1.8e-15
  continuous search: DD lost near 0.4636476, QQ stable from near 0.6847192
  5 sin^2 = 1 gives arcsin sqrt(1/5) = 0.4636476090; lab 0.4636476092
  5 cos^2 = 3 gives arcsin sqrt(2/5) = 0.6847192030; lab 0.6847192028
6. The middle range: Q against Defect, as Du and coauthors report
  gamma 0.4: Alice Q, Bob Defect pays 0.758, 4.242; Alice's best gain 0.241767, Bob's best gain 0.000000; equilibrium False
  gamma 0.5: Alice Q, Bob Defect pays 1.149, 3.851; Alice's best gain 0.000000, Bob's best gain 0.000000; equilibrium True
  gamma 0.6: Alice Q, Bob Defect pays 1.594, 3.406; Alice's best gain 0.000000, Bob's best gain 0.000000; equilibrium True
  gamma 0.65: Alice Q, Bob Defect pays 1.831, 3.169; Alice's best gain 0.000000, Bob's best gain 0.000000; equilibrium True
  gamma 0.7: Alice Q, Bob Defect pays 2.075, 2.925; Alice's best gain 0.000000, Bob's best gain 0.075082; equilibrium False
7. Q against Q with every one-qubit move allowed (three angles), gamma pi/2
  best payoff against Q over the full family: 5.000000; with i times sigma_x: 5.000000
8. The miracle move M = U(pi/2, pi/2) against classical moves U(theta, 0), gamma pi/2
  J = exp(+i gamma DxD/2): Alice's payoff smallest 1.000000, Bob's payoff largest 1.000000
  J = exp(-i gamma DxD/2): Alice's payoff smallest 3.000000, Bob's payoff largest 0.500000
9. Sign of the entangling gate for the lab's results (the 1999 paper writes exp(-i gamma DxD/2), the lab and Du et al. +i)
  sign +1: Q vs Defect minus 5 sin^2 largest 1.8e-15; Q vs Q minus 3 largest 1.3e-15
    grid gains, DD at 0.46 and 0.47: 0.0000 0.0255; QQ at 0.68 and 0.69: 0.0231 0.0000
  sign -1: Q vs Defect minus 5 sin^2 largest 1.8e-15; Q vs Q minus 3 largest 1.3e-15
    grid gains, DD at 0.46 and 0.47: 0.0000 0.0255; QQ at 0.68 and 0.69: 0.0231 0.0000
10. Noise
  p 0: QQ 3.0000 (formula 3.0000) DD 1.0000 (formula 1.0000) grid gain 0.00e+00; lab 3.0000 1.0000
  p 0.1: QQ 2.9250 (formula 2.9250) DD 1.1250 (formula 1.1250) grid gain 0.00e+00; lab 2.9250 1.1250
  p 0.3: QQ 2.7750 (formula 2.7750) DD 1.3750 (formula 1.3750) grid gain 0.00e+00; lab 2.7750 1.3750
  p 0.5: QQ 2.6250 (formula 2.6250) DD 1.6250 (formula 1.6250) grid gain 0.00e+00; lab 2.6250 1.6250
  p 0.8: QQ 2.4000 (formula 2.4000) DD 2.0000 (formula 2.0000) grid gain 0.00e+00; lab 2.4000 2.0000
  p 1: QQ 2.2500 (formula 2.2500) DD 2.2500 (formula 2.2500) grid gain 0.00e+00; lab 2.2500 2.2500
  gain scaling at gamma 0.5 for Defect, Defect: largest |gain(p) - (1-p) gain(0)| 2.8e-16
  one run at p 0.3: mean 2.7750, standard deviation 1.1065; runs for a standard error of 0.05: 490
  2000 simulated experiments of 490 runs: mean 2.7733, spread 0.0503
11. Classical tables from the guides
  three-move table equals the lab's table at pi/2: True
  pure equilibria of the three-move game: [('Q', 'Q')]
  pure equilibria with a penalty of 3 for a lone defector: [('C', 'C'), ('D', 'D')]`;

export const guides: GmGuide[] = [
  {
    slug: "game-theory-in-plain-words",
    title: "Game theory in plain words",
    summary: "Payoff tables, dominant strategies, the Nash equilibrium and why the Prisoner's Dilemma is a dilemma, with the lab's payoff numbers worked by hand.",
    minutes: 7,
    sections: [
      {
        h: "A game is a table",
        p: [
          "Game theory studies situations in which several people each choose an action and the outcome for each depends on all the choices. The simplest case has two players with two actions each. It is written as a table with one row for each action of the first player and one column for each action of the second. Each cell holds two numbers: what the first player gets and what the second gets. The numbers are payoffs, in whatever unit of value the players care about. Each player wants a high payoff for themselves and is not concerned with the other's, unless the game makes it so.",
          "The lab's first game is the Prisoner's Dilemma, with payoffs 3 and 3 if both cooperate, 1 and 1 if both defect, and 5 for a lone defector with 0 for the player who cooperated and was betrayed. The story is of two suspects questioned separately, where staying silent is cooperation with each other and talking is defection, but the structure applies to any pair of parties who gain from working together and can each gain more by cheating.",
        ],
        table: "classical",
      },
      {
        h: "Dominant strategies",
        p: [
          "A strategy is a rule for choosing an action. A strategy is dominant if it gives a player at least as much as any other whatever the opponent does. Look at the first player in the Prisoner's Dilemma. If the second player cooperates, defecting pays 5 and cooperating pays 3, so defecting is better. If the second player defects, defecting pays 1 and cooperating pays 0, so defecting is better again. Defecting wins in both cases, so it is dominant. The game is symmetric, so the same holds for the second player.",
          "Two players who each follow their dominant strategy both defect, and each gets 1. Both would be better off with the 3 that mutual cooperation pays, and yet neither can reach it alone, because from the cooperating state each has an incentive to defect for 5. That is the dilemma. Individual rationality leads to an outcome that both players prefer to avoid.",
        ],
      },
      {
        h: "Nash equilibrium",
        p: [
          "An outcome is a Nash equilibrium if no player can do better by changing their own action while the others keep theirs. John Nash proved in 1950, in a two-page paper listed in the sources, that every game with a finite number of actions has at least one such outcome if players are allowed to randomise. In the Prisoner's Dilemma the only one is the pair of defections. The lab's table of classical games lists the pure equilibria of each of four games, which the next guide extends to randomised play.",
          "An equilibrium is not necessarily good for the players, and it need not be the only one. It is a stable point: a pair of choices that each player is content with, given what the other does. Whether the players would actually reach it is another matter, and depends on what they know and how they communicate.",
        ],
      },
      {
        h: "Worked example: checking an equilibrium by hand",
        p: [
          "Check that mutual cooperation is not an equilibrium. At that outcome each player gets 3. Suppose the first player switches to defect while the second keeps cooperating: the first player's payoff rises from 3 to 5, so the switch pays and the outcome is not stable. Now check mutual defection. Each gets 1. If the first player switches to cooperate while the second keeps defecting, the first player's payoff falls from 1 to 0, so the switch does not pay. The same holds for the second player. Neither can gain, so mutual defection is an equilibrium.",
          "The lab's classical tab runs this check on every cell of each game and reports the cells that pass. For the Prisoner's Dilemma it reports only the defect and defect cell. The calculation uses nothing beyond comparing numbers, which is why the lab can do it exactly.",
        ],
      },
      {
        h: "Symmetric and lopsided games",
        p: [
          "The Prisoner's Dilemma is symmetric: swap the two players and the table looks the same. Many games are not. In the lab's Battle of the Sexes, the two matching cells pay 3 and 2 at the opera and 2 and 3 at football, so each player has a favourite place. That asymmetry is why two different pure equilibria exist and why neither player can claim the other should give way. A symmetric game can have asymmetric equilibria too, as in Chicken, where the two pure equilibria have one player daring and the other swerving.",
          "The lab's quantum game is symmetric, and the equilibria it tests are symmetric: both players use the same move. It does not look for asymmetric pairs. That is a limit worth remembering when reading the results, and the seventh guide returns to it.",
        ],
      },
      {
        h: "Why this matters for the quantum version",
        p: [
          "The quantum versions of games that the lab studies keep the same payoff table and change how the players choose and how the outcome is produced. The question is whether the new way of playing changes which outcomes are equilibria, and what that would mean. To judge that, one needs to be clear about the classical baseline: in the classical Prisoner's Dilemma the equilibrium is mutual defection with payoffs of 1 each, and the 3 each of mutual cooperation is out of reach. Any claim that a quantum version reaches the 3 must say what has changed in the rules of the game.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the dilemma as irrationality. Each player's choice is rational given the other's.",
          "Assuming an equilibrium is the best outcome. It is only stable.",
          "Confusing a dominant strategy with a good one. It is the best response to every choice of the opponent, whatever the total result.",
          "Treating the payoff numbers as money. They are utilities, and the game depends only on their order and size.",
          "Forgetting that payoffs are symmetric here. In other games the two players want different things.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Classical 2 by 2 games tab, select the Prisoner's Dilemma and read its equilibrium", href: "/quantum-game-theory-lab" },
      { label: "Guide: Mixed strategies and the classical games", href: "/quantum-game-theory-lab#mixed-strategies-and-the-classical-games" },
      { label: "Max-Cut Lab: another problem in which the best result is easy to state and hard to reach", href: "/max-cut-lab" },
    ],
    faq: [
      { q: "What is a payoff?", a: "A number measuring how much a player values an outcome. Only the order and the relative sizes matter in the lab." },
      { q: "Is the Prisoner's Dilemma realistic?", a: "It captures a pattern found in many settings, but real players can talk, repeat the game, and build trust. The classical game strips that away." },
      { q: "Can there be more than one equilibrium?", a: "Yes. Chicken has two pure equilibria and a mixed one, as the lab shows." },
      { q: "Why does the lab use these payoffs?", a: "They are the numbers used in the quantum version: the 1999 paper by Eisert, Wilkens and Lewenstein lists 3 for mutual cooperation, 0 for the player defected against, 5 for a lone defector and 1 for mutual defection." },
      { q: "What is a mixed strategy?", a: "A random choice between actions with fixed probabilities. The next guide covers it." },
    ],
    related: ["mixed-strategies-and-the-classical-games", "the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma", "what-the-quantum-advantage-really-is"],
  },
  {
    slug: "mixed-strategies-and-the-classical-games",
    title: "Mixed strategies and the classical games",
    summary: "How a player randomises to make the opponent indifferent, the exact mixed equilibria of Chicken, the Battle of the Sexes and the Stag Hunt, and what they say about games with no stable pure choice.",
    minutes: 8,
    sections: [
      {
        h: "Randomising on purpose",
        p: [
          "In some games no pure choice is stable. In the Battle of the Sexes, two people each prefer to be together rather than apart, but one prefers the opera and the other football. Both pairs of matching choices are equilibria, and neither player can safely insist. A player can instead randomise: choose opera with some probability p and football otherwise. A mixed strategy is such a rule. An equilibrium in mixed strategies is a pair of rules from which neither player gains by switching.",
          "The key fact is that a player who mixes between two actions must be indifferent between them. If one gave a higher expected payoff, the player would use it always. So the equilibrium mixing probability of one player is set by the requirement that the other is indifferent. The result is a pair of equations that the lab solves exactly for any two-by-two game.",
        ],
        formula: [
          "Row player's payoffs a_rc, column player's payoffs b_rc.",
          "Column player plays the first column with probability q = (a_11 - a_01) / (a_00 - a_01 - a_10 + a_11),",
          "which makes the row player indifferent between rows. The row player's probability p follows from b in the same way.",
        ],
      },
      {
        h: "Worked example: Chicken",
        p: [
          "In Chicken, two drivers head toward each other. Each can swerve or dare. If both swerve each gets 3. If one dares and the other swerves, the one who dares gets 4 and the one who swerved gets 1. If both dare, each gets 0. Writing the first action as swerve, the row player's payoffs are a_00 = 3, a_01 = 1, a_10 = 4 and a_11 = 0.",
          "The pure equilibria are the two cells where one swerves and the other dares. Check one: if the row player swerves and the column player dares, the row player gets 1. Switching to dare would give 0, so the row player stays. The column player gets 4 and has no better option. The same holds for the mirror cell. Now the mixed one. The column player's probability of swerving is q = (a_11 − a_01)/(a_00 − a_01 − a_10 + a_11) = (0 − 1)/(3 − 1 − 4 + 0) = −1/−2 = 0.5. By symmetry p = 0.5 too. Each player's expected payoff is 0.5 × 3 + 0.5 × 1 = 2 from swerving, and 0.5 × 4 + 0.5 × 0 = 2 from daring. Equal, as required. The mixed equilibrium pays 2 each, which is between the 1 of the loser and the 4 of the winner in the pure equilibria.",
        ],
        table: "classical",
      },
      {
        h: "The other two games",
        p: [
          "In the Battle of the Sexes the lab uses payoffs 3 and 2 when both choose opera, 2 and 3 when both choose football, and 0 and 0 when they differ. The mixed equilibrium has the row player choosing opera with probability 0.6 and the column player choosing it with probability 0.4. Check the row player's side: the column player goes to the opera with probability 0.4, so the row player's expected payoff from opera is 3 × 0.4 = 1.2, and from football it is 2 × 0.6 = 1.2. Equal. Each gets 1.2, which is lower than the 2 or 3 available at the matching outcomes. Randomising costs both players, because they sometimes miss each other.",
          "The Stag Hunt has payoffs of 4 each for hunting stag together, 3 each for both hunting hare, and for a lone stag hunter 0 while the hare hunter gets 3. The pure equilibria are both on stag and both on hare. The mixed one has each player choosing stag with probability 0.75, and the expected payoff is 3 for each. Check: hare pays 3 regardless, and stag pays 4 × 0.75 = 3 when the other plays stag with probability 0.75. Equal. The mixed equilibrium is not an attractive outcome: both players could be at 4 in the stag equilibrium, but the 3 from hare is safe.",
        ],
      },
      {
        h: "What the lab shows and does not show",
        p: [
          "The lab shows exact pure and mixed equilibria for these four games, including the fact that the Prisoner's Dilemma has no mixed equilibrium. Defect is dominant, so no player has a reason to randomise, and the lab reports none. It does not simulate play: it says nothing about which equilibrium real players choose, or whether they would find a mixed one. The lab has no data on how people play and I give none here.",
          "It also sets up the contrast needed for the quantum version. In the classical Prisoner's Dilemma, randomising over cooperate and defect gives no way to reach 3 each. A mixed strategy is a probability distribution over the two actions, and a classical player's expected payoff against a defector is lower if they cooperate more. The quantum version enlarges what a player can do, as the third guide shows, and it matters that the classical baseline is fully understood first.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Confusing a player's own mixing probabilities with the opponent's. A player's mix makes the opponent indifferent, not themselves.",
          "Assuming mixed equilibria exist in every game. The Prisoner's Dilemma has none that is fully mixed.",
          "Treating the mixed equilibrium as the likely outcome. It is one of several.",
          "Forgetting the check that the probabilities lie strictly between 0 and 1.",
          "Reading the payoffs 1.2, 2 and 3 as dollars.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Classical 2 by 2 games tab, select Chicken and then the Battle of the Sexes", href: "/quantum-game-theory-lab" },
      { label: "Guide: Game theory in plain words", href: "/quantum-game-theory-lab#game-theory-in-plain-words" },
      { label: "Guide: The Eisert, Wilkens and Lewenstein quantum Prisoner's Dilemma", href: "/quantum-game-theory-lab#the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma" },
    ],
    faq: [
      { q: "Why must a mixing player be indifferent?", a: "If one action paid more than the other against the opponent's strategy, the player would always take it and would not mix." },
      { q: "How are the probabilities found?", a: "By solving two linear equations, one for each player's indifference. The lab uses the closed form for two by two games." },
      { q: "Does every game have a mixed equilibrium?", a: "Nash's 1950 theorem guarantees at least one equilibrium, which may be pure. A game may have no fully mixed one, as in the Prisoner's Dilemma." },
      { q: "Do players really randomise?", a: "Sometimes, for example in sports. In many settings a mixed equilibrium is better read as the population's mix of choices." },
      { q: "Which equilibrium will be played?", a: "Equilibrium theory alone does not say. The lab does not model how players choose." },
    ],
    related: ["game-theory-in-plain-words", "the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma", "what-the-quantum-advantage-really-is"],
  },
  {
    slug: "the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma",
    title: "The Eisert, Wilkens and Lewenstein quantum Prisoner's Dilemma",
    summary: "The circuit step by step, the one-qubit moves, three outcomes worked out by hand at maximal entanglement, and the full payoff tables that the lab computes.",
    minutes: 9,
    sections: [
      {
        h: "The construction",
        p: [
          "In the quantum version proposed by Eisert, Wilkens and Lewenstein in Physical Review Letters in 1999, each player controls one qubit. The two qubits start in the state |00>, where 0 stands for cooperate. A referee applies an entangling gate J that depends on one number, gamma, between 0 and π/2. The paper calls J a gate known to both players and requires it to treat them symmetrically. Each player then applies a one-qubit operation of their choice to their own qubit. The referee undoes the entangling gate. Finally both qubits are measured and the result is read as a pair of choices: 0 means cooperate and 1 means defect. The payoffs are those of the classical table, 3, 0, 5 and 1.",
          "The lab writes the entangling gate as J = cos(γ/2) I + i sin(γ/2) D⊗D, where D is the matrix with rows (0, 1) and (−1, 0), which turns |0> into minus |1> and |1> into |0>. This sign follows the 2002 paper by Du and coauthors; the 1999 paper uses the opposite sign of i, which changes none of the lab's results, as the check guide shows. Acting on |00>, it gives cos(γ/2)|00> + i sin(γ/2)|11>. At γ = 0 this is |00> and nothing is entangled. At γ = π/2 it is (|00> + i|11>)/√2, a maximally entangled state of the two qubits. Because J is built from D⊗D, it commutes with any operation of the form D⊗D, which the examples below use.",
          "Each player's move is a one-qubit matrix with two angles, θ between 0 and π and φ between 0 and π/2: the first row is (e^{iφ} cos(θ/2), sin(θ/2)) and the second row is (−sin(θ/2), e^{−iφ} cos(θ/2)). Three moves are special. Cooperate is θ = 0 and φ = 0, the identity. Defect is θ = π and φ = 0, which is the matrix D itself and flips the qubit. And Q is θ = 0 and φ = π/2, the matrix with i and −i on the diagonal, which has no classical counterpart: it leaves the outcome probabilities of an unentangled game unchanged but changes the phases.",
        ],
      },
      {
        h: "Worked example 1: both defect",
        p: [
          "Take D for both players. The operation D⊗D acts on the state J|00>. Because J is a function of D⊗D, the two commute, so the sequence J† (D⊗D) J applied to |00> is just D⊗D applied to |00>, since J† J is the identity. That gives |11>. The measured result is 11 with probability 1, so both defect and each gets 1. This holds for every γ, which matches the table of the lab, where the defect against defect payoff is 1.000 at all entanglement values.",
        ],
      },
      {
        h: "Worked example 2: both play Q",
        p: [
          "Take Q for both players, where Q = diag(i, −i). Applied to the two qubits, Q⊗Q multiplies |00> by i × i = −1 and |11> by (−i) × (−i) = −1. The state J|00> is a combination of |00> and |11> only, so Q⊗Q multiplies the whole state by −1. Then J† acts on −J|00>, giving −|00>. The measured result is 00 with probability 1: both cooperate, and each gets 3. This holds at every γ, again matching the lab's table, where Q against Q gives 3.000 throughout.",
          "At γ = 0, though, Q is not a new move. The state is |00> before any move, Q multiplies it by −1, and the outcome is cooperate. Q and Cooperate give the same results at γ = 0, as the lab's first payoff table shows: the row for Q is identical to the row for Cooperate. Only entanglement makes Q different.",
        ],
      },
      {
        h: "Worked example 3: Q against Defect at maximal entanglement",
        p: [
          "Let Alice play Q and Bob play D, with γ = π/2. The state J|00> is (|00> + i|11>)/√2. Apply Q⊗D. Q takes |0> to i|0> and |1> to −i|1>. D takes |0> to −|1> and |1> to |0>. So |00> becomes i|0> ⊗ (−|1>) = −i|01>, and |11> becomes (−i|1>) ⊗ |0> = −i|10>. The state is (−i|01> + i·(−i)|10>)/√2 = (−i|01> + |10>)/√2.",
          "Now apply J†, which at γ = π/2 is (I − i D⊗D)/√2. The operation D⊗D takes |01> to −|10> and |10> to −|01>, so on the state it gives (i|10> − |01>)/√2. Then J† of the state is (1/2)[(−i|01> + |10>) − i(i|10> − |01>)] = (1/2)[−i|01> + |10> + |10> + i|01>] = |10>. The result is 10 with probability 1: Alice defects and Bob cooperates, Alice gets 5 and Bob 0. The lab agrees: its table at maximal entanglement lists 5, 0 for Alice playing Q against Bob playing Defect. At γ = π/2, a player who plays Q beats a player who defects.",
        ],
        table: "payoff",
      },
      {
        h: "Reading the two payoff tables",
        p: [
          "At γ = 0 the table is the classical game with a redundant third row and column: Q duplicates Cooperate. At γ = π/2 it is a different game. Cooperating against Q now gives each player 1, defecting against Q gives the defector 0 and the Q player 5, and Q against Q gives 3 each. In this three-move table, mutual defection pays 1 each as before, but a player at that outcome can switch to Q and get 5, so defect and defect is no longer an equilibrium. Q against Q pays 3 each, and a player there who switches to Cooperate gets 1 and to Defect gets 0, so Q against Q is an equilibrium in this table. The next guide examines the intermediate values of γ and the full family of moves.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating Q as a mixed strategy. It is a quantum operation, and the outcome is a definite one for this pair of moves.",
          "Assuming entanglement alone gives cooperation. The result depends on the moves as well: at γ = π/2, Q against Q gives 3 each, but Cooperate against Q gives only 1 each.",
          "Forgetting that the referee applies the entangling gate and its inverse. That is part of the game's rules.",
          "Confusing the label 0 for cooperate with the qubit value. The mapping is a convention.",
          "Reading the table at γ = π/2 as a statement about real prisoners.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Quantum Prisoner's Dilemma tab, set gamma to 1.57 and try Q against Q, then Q against Defect", href: "/quantum-game-theory-lab" },
      { label: "Guide: Entanglement and the equilibrium shift", href: "/quantum-game-theory-lab#entanglement-and-the-equilibrium-shift" },
      { label: "Density Matrix Lab: states of two qubits", href: "/density-matrix-lab" },
    ],
    faq: [
      { q: "Why is Defect the matrix D?", a: "It flips the qubit from 0 to 1, up to a sign, so it turns a cooperate into a defect. The family of moves includes it at theta equal to pi." },
      { q: "Why does the referee undo the entangling gate?", a: "So that without entanglement the game reduces to the classical one. It is part of the construction." },
      { q: "Can a player do anything more than the two-angle moves?", a: "In principle yes. The lab uses the original two-angle family, and the answer to which pairs are equilibria depends on that choice." },
      { q: "Is Q a real action a player could take?", a: "In the model it is a gate. Whether it corresponds to anything in a real strategic situation is a question for the interpretation, covered in a later guide." },
      { q: "How was the lab checked?", a: "Against an independent NumPy calculation using a matrix exponential for the entangling gate, and a Qiskit circuit. For 36 random pairs of moves the payoffs agree to 2.7e-15." },
    ],
    related: ["mixed-strategies-and-the-classical-games", "entanglement-and-the-equilibrium-shift", "reproduce-the-quantum-game-lab-in-python"],
  },
  {
    slug: "entanglement-and-the-equilibrium-shift",
    title: "Entanglement and the equilibrium shift",
    summary: "How the stable outcomes change as the entanglement parameter grows: where Defect against Defect stops being an equilibrium, where Q against Q starts, and what happens in between, with the lab's numbers.",
    minutes: 8,
    sections: [
      {
        h: "What the lab tests",
        p: [
          "For each value of the entanglement gamma, the lab asks of a pair of moves whether either player could do better by changing alone. It tries every move on a grid of 25 values of θ and 25 of φ, together with the three named moves Cooperate, Defect and Q, and keeps the largest improvement. A gain of zero means that no move on the grid does better, so the pair is an equilibrium of the game restricted to those moves. The grid is fine, but it is still a grid, so the result is an equilibrium test on that move set and not a proof over all possible moves.",
          "Two things are checked. The first is the pair Defect and Defect, the classical equilibrium. The second is Q and Q, the pair that gives 3 each. At every gamma the pair Defect and Defect gives 1 each, and Q and Q gives 3 each, as the hand calculations of the previous guide showed. What changes with gamma is whether a player could do better by deviating.",
        ],
        table: "equilibria",
      },
      {
        h: "Reading the table",
        p: [
          "At γ = 0 Defect against Defect is an equilibrium with a deviation gain of 0, as in the classical game. Q against Q is not: it is the same as both cooperating, and a player who defects gets 5 instead of 3, a gain of 2. As gamma rises, the gain from deviating at Q and Q falls: 1.803 at 0.2, 1.242 at 0.4, 1.000 at 0.4636, 0.851 at 0.5, 0.406 at 0.6 and 0.0001 at 0.6847, which is just below the threshold of 0.6847192. It is zero from the threshold on, as the rows at 0.7 and above show.",
          "The gain at Defect against Defect behaves the other way. It is zero up to γ = 0.4636, where Defect against Defect remains an equilibrium. Beyond that value, a player can profit by deviating, by 0.149 at 0.5, 0.594 at 0.6, 1.0 at 0.6847, 2.068 at 0.9 and 4.0 at π/2. Defect against Defect stops being an equilibrium at 0.4636 and does not return.",
          "So there are three regimes. Below 0.4636 the only one of the two tested pairs that is an equilibrium is Defect against Defect, with payoffs of 1 each. Above 0.6847 it is Q against Q, with payoffs of 3 each. Between the two values neither symmetric pair is stable. The paper by Du and coauthors in the sources calls these the classical, intermediate and fully quantum regions, and reports that in the intermediate one the asymmetric pairs Q against Defect and Defect against Q are equilibria. The check guide confirms this at three values of gamma in the range.",
        ],
      },
      {
        h: "Worked example: where the numbers come from",
        p: [
          "The thresholds were found by bisection on the grid: repeatedly halve an interval of gamma, test whether the pair is an equilibrium at the midpoint, and keep the half that contains the change. For Defect against Defect the result is 0.4636476, and for Q against Q it is 0.6847192, identical to ten digits on grids of 10, 24, 60 and 120 steps.",
          "Both numbers have closed forms, and both come from a single payoff. A player who plays Q against a defector gets 5 sin²γ, so Defect against Defect stops being stable when 5 sin²γ exceeds the 1 it pays, at sin²γ = 1/5, or γ = arcsin√(1/5) = 0.4636476. A player who defects against Q gets 5 cos²γ, so Q against Q, which pays 3, becomes stable when 5 cos²γ falls to 3, at sin²γ = 2/5, or γ = arcsin√(2/5) = 0.6847192. The 1999 paper gives the first value and Du and coauthors give both. The lab's thresholds agree with them to about 10⁻¹⁰, and the check guide shows that Q and Defect are the best deviations at those points, so no other move changes the answer.",
        ],
      },
      {
        h: "What the middle regime looks like",
        p: [
          "Take γ = 0.5, which is between the two thresholds. Defect against Defect pays 1 each and a player who deviates to a suitable move gains up to 0.149. Q against Q pays 3 each and a player who deviates gains up to 0.851. Both pairs are unstable, but the second is far more unstable than the first. At γ = 0.6 the gains are 0.594 and 0.406, and the order has reversed. In this range the stable outcomes are asymmetric. If Alice plays Q and Bob defects at γ = 0.6, Alice gets 5 sin²(0.6) = 1.594 and Bob 3.406. Alice would get only 1 by defecting too, and Bob only 3 by switching to Q, so neither gains by moving. The pair is an equilibrium, and so is its mirror image. It is an unfair one: in a game that treats the players identically, the defector gets more than twice what the Q player gets. Du and coauthors make this point, and add that the dilemma is not resolved in this range.",
        ],
      },
      {
        h: "The equilibrium is a property of the whole game",
        p: [
          "Three things shape these results. The payoff table: with different numbers the thresholds would move. The move family: with a smaller or larger family of moves, a deviation that helps could be missing or present. The lab's grid includes moves between the named ones, so it is a test against many possible deviations, but all of them belong to the two-angle family. And the referee's gate: the whole construction depends on the entangling gate being applied and undone, and on the players having no access to the entangled state beyond their own move.",
          "That last point is the one most often overlooked. The new equilibrium is an equilibrium of a different game, one with a different set of moves and a referee that entangles the qubits. It does not mean that two prisoners in the original dilemma would escape it by sharing entanglement. The fifth guide discusses what the result does and does not show.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading a zero gain as a proof that no deviation exists. It means none on the grid.",
          "Assuming that Q against Q is stable at every gamma. It is stable only above 0.6847.",
          "Assuming that Defect against Defect is lost the moment entanglement is added. It survives up to 0.4636.",
          "Missing the middle regime, where the only stable pairs are unfair ones.",
          "Quoting a threshold without stating the move family.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Entanglement and equilibria tab, sweep gamma from 0 to 1.57 and watch both gains", href: "/quantum-game-theory-lab" },
      { label: "Guide: What the quantum advantage really is", href: "/quantum-game-theory-lab#what-the-quantum-advantage-really-is" },
      { label: "Guide: Reproduce the quantum game lab in Python", href: "/quantum-game-theory-lab#reproduce-the-quantum-game-lab-in-python" },
    ],
    faq: [
      { q: "What is the entanglement gamma?", a: "A number from 0 to pi over 2 that sets how strongly the referee's gate entangles the qubits. Zero is none and pi over 2 is maximal." },
      { q: "Is the threshold exact?", a: "It is found numerically to about ten digits and does not change when the grid is refined. Both thresholds have closed forms, arcsin of the square root of 1/5 and of 2/5, which follow from two payoffs and are stated by Du and coauthors." },
      { q: "What happens in the middle range?", a: "Neither symmetric pair is an equilibrium, but the asymmetric pairs Q against Defect and Defect against Q are, and the defector gets more." },
      { q: "Does a different payoff table change this?", a: "Yes. The thresholds depend on the numbers in the table." },
      { q: "Could the players choose other moves?", a: "In principle. A larger set of moves could change which pairs are equilibria." },
    ],
    related: ["the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma", "what-the-quantum-advantage-really-is", "reproduce-the-quantum-game-lab-in-python"],
  },
  {
    slug: "what-the-quantum-advantage-really-is",
    title: "What the quantum advantage really is",
    summary: "What the new equilibrium shows and does not show, how it depends on the moves allowed, a classical three-move table with the same equilibrium, and the objections raised in the literature.",
    minutes: 9,
    sections: [
      {
        h: "The headline result",
        p: [
          "The headline is that in the quantum Prisoner's Dilemma, with maximal entanglement, both players can reach the cooperative payoff of 3 each as an equilibrium, escaping the dilemma. The lab confirms the calculation: at γ = π/2, Q against Q pays 3 each and no move on the lab's grid gives a player more. But what does it mean? The question has a precise answer and it is narrower than the headline suggests.",
          "The new equilibrium belongs to a different game. The players have a larger set of moves, including Q, which has no classical counterpart in the original game. And a referee entangles their qubits before they move and undoes the entanglement afterwards, which the original game does not have. The result says that in this game the equilibrium is cooperative. It does not say that the original dilemma has been solved.",
        ],
      },
      {
        h: "Worked example: a classical game with the same equilibrium",
        p: [
          "Take the lab's payoff table at maximal entanglement, restricted to the three named moves, and read it as a plain classical game with three actions. Alice's payoffs, with Bob's in brackets, are: Cooperate against Cooperate, Defect and Q gives 3 (3), 0 (5) and 1 (1). Defect gives 5 (0), 1 (1) and 0 (5). Q gives 1 (1), 5 (0) and 3 (3). Check Q against Q. Alice's alternatives, with Bob playing Q, are Cooperate for 1 and Defect for 0, both below 3. By symmetry the same holds for Bob. So Q against Q is a pure equilibrium of this classical three-by-three game, with 3 each.",
          "That observation, made here from the lab's table and limited to three moves, is the argument that van Enk and Pike published in 2002. It shows that the equilibrium can arise in a purely classical game that has a third action with these payoffs. Whether such a game is a reasonable model of anything is another question. The point is that the cooperative outcome comes from the structure of the payoff table, which the entanglement and the extra move produce, and not from any property that classical games lack.",
          "Two objections were published after the original paper, and they are different. van Enk and Pike, in the sources, argue as above that the three-move table is a classical game, so that “the essence of the quantized Prisoner's Dilemma is captured completely by a classical game.” Benjamin and Hayden make a sharper point about the moves. If a player may use any one-qubit operation, which takes three angles rather than two, then Q has a counter: i times the Pauli X matrix, which against Q at maximal entanglement pays 5. So within the full set of moves Q against Q is not an equilibrium at all, and they write that “there is no equilibrium in the space of deterministic quantum strategies.” The check guide confirms the payoff of 5. The lab's equilibrium is an equilibrium of the two-angle game, and the guides say so.",
        ],
      },
      {
        h: "What is genuinely different",
        list: [
          "The extra moves come from a single construction with one parameter, not from an arbitrary list. At γ = 0 the game is exactly the classical one, and at larger γ it moves continuously toward the cooperative structure. That continuity is a feature of the quantum model.",
          "The referee has a role. In the classical game nobody sets up correlations between the two players' choices. Here the referee's entangling gate does. A classical referee could correlate the players' outcomes in other ways, such as a shared random signal. That is the idea of a correlated equilibrium, introduced by Robert Aumann in 1974, as the encyclopedia article in the sources describes. The lab does not cover it.",
          "Players are constrained to local moves. Each acts on only their own qubit, with no communication. That is the same restriction as in the classical game, and it is what keeps the comparison fair.",
        ],
      },
      {
        h: "What it does not show",
        list: [
          "That real prisoners, firms or countries could reach cooperation by sharing entangled qubits. No real situation is described by the construction.",
          "That quantum mechanics is needed to model cooperation. Many classical mechanisms achieve it: repetition, reputation, contracts, and a referee who offers a binding agreement.",
          "That the lab's grid covers every possible move. It covers a two-angle family, and the equilibrium is for that family.",
          "That the result is robust to every kind of noise. The noise tab uses only the simplest model, as the next guide explains.",
          "That the payoffs, which are 3, 0, 5 and 1, are special. Other tables behave differently.",
        ],
      },
      {
        h: "Why it is still worth studying",
        p: [
          "Quantum game theory is a research area in which people ask how strategic situations change when players or referees have access to quantum resources, and which results survive when the move set is held fixed. The lab's models are the simplest introduction to it. They show how a game is defined by its rules, including the referee's, and how small changes to the rules can change which outcomes are stable. That lesson applies in the classical world too, in the design of auctions and markets, which is called mechanism design in economics.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Saying that quantum mechanics solves the Prisoner's Dilemma. It changes the game.",
          "Dismissing the result as a trick. It is a clear demonstration of how the equilibrium depends on the move set.",
          "Forgetting the referee and the undoing of the gate.",
          "Comparing the quantum game with a classical game of only two moves.",
          "Treating the three-by-three table as a proof that no quantum effect exists. It shows the equilibrium alone does not need it.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Quantum Prisoner's Dilemma tab, read the payoff table at gamma 0 and gamma 1.57", href: "/quantum-game-theory-lab" },
      { label: "Guide: The Eisert, Wilkens and Lewenstein quantum Prisoner's Dilemma", href: "/quantum-game-theory-lab#the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma" },
      { label: "Guide: Noise and measurement", href: "/quantum-game-theory-lab#noise-and-measurement" },
    ],
    faq: [
      { q: "Did the quantum version solve the dilemma?", a: "Not the original one. It defines a game with more moves and a referee, and in that game the cooperative outcome is an equilibrium." },
      { q: "Is the result trivial?", a: "No, but it is narrower than the headline. The equilibrium follows from the payoffs of the extended game." },
      { q: "What is a correlated equilibrium?", a: "An outcome that can be reached when a referee sends each player a signal, drawn from a shared distribution, and recommends a move. It is a classical idea, due to Robert Aumann, and it can give players more than any mixed equilibrium of the same game." },
      { q: "Does this have practical use?", a: "I do not know of an established one. It is a conceptual study." },
      { q: "Where are the objections?", a: "In the comment by Benjamin and Hayden and the paper by van Enk and Pike, both listed in the sources and summarised in the last guide." },
    ],
    related: ["entanglement-and-the-equilibrium-shift", "noise-and-measurement", "the-limits-of-quantum-games"],
  },
  {
    slug: "noise-and-measurement",
    title: "Noise and measurement",
    summary: "A simple noise model for the quantum game, how it changes payoffs and leaves the equilibrium in place, what finite measurements add, and what the model cannot say about real devices.",
    minutes: 8,
    sections: [
      {
        h: "The simplest noise",
        p: [
          "Real qubits do not follow the ideal circuit. They lose information to their surroundings, and gates are imperfect. The lab uses the simplest model that captures a loss of order: with probability p, the final state is replaced by a completely random one, in which each of the four outcomes has a chance of one quarter. With probability 1 − p nothing goes wrong. Physicists call this global depolarisation. It is one model among many, and a crude one, but it has the virtue that everything can be worked out by hand.",
          "Under this noise the chance of each outcome is (1 − p) times the noiseless chance plus p/4. A player's payoff is the average over outcomes, so it is (1 − p) times the noiseless payoff plus p times the plain average of the four payoffs. For Alice the plain average is (3 + 0 + 5 + 1)/4 = 2.25. For Bob it is the same, since the table is symmetric.",
        ],
        formula: [
          "payoff(p) = (1 - p) * payoff(0) + p * 2.25",
          "gain from a deviation(p) = (1 - p) * gain from the same deviation(0)",
        ],
      },
      {
        h: "Worked example: Q against Q with noise",
        p: [
          "Without noise, Q against Q at any gamma gives outcome 00 with probability 1, so each player gets 3. With p = 0.3 the chance of outcome 00 is 0.7 + 0.075 = 0.775, and each of the other three outcomes has chance 0.075. Alice's payoff is 0.775 × 3 + 0.075 × 0 + 0.075 × 5 + 0.075 × 1 = 2.325 + 0 + 0.375 + 0.075 = 2.775. The formula gives 0.7 × 3 + 0.3 × 2.25 = 2.1 + 0.675 = 2.775. They agree. The lab reports 2.775 and the independent Python script also prints 2.775.",
          "For Defect against Defect the noiseless payoff is 1, so with p = 0.3 it is 0.7 × 1 + 0.3 × 2.25 = 1.375. The noise raises it because the random outcomes sometimes land on a cooperative cell. At p = 1 both pairs give 2.25. The table gives these values for six noise levels. The payoff for Q against Q falls in a straight line from 3 to 2.25 and the payoff for Defect against Defect rises in a straight line from 1 to 2.25.",
        ],
        table: "noise",
      },
      {
        h: "Does the equilibrium survive?",
        p: [
          "Take any deviation. Its gain at noise p is (1 − p) times its gain at p = 0, since both the old and the new payoff are blends with the same constant 2.25 and the constant cancels in the difference. So a deviation that gives no gain without noise gives none with noise. Under this model, Q against Q stays an equilibrium at maximal entanglement for every p below 1, and at p = 1 every pair is trivially one because all payoffs are equal. The lab's last column shows this and the best gain is zero in every row.",
          "That is a result about this noise model. It does not say that the equilibrium survives real noise. Other models act differently: noise that affects each qubit separately, noise that is stronger for some gates than for others, or noise that favours one outcome, such as energy loss pushing qubits toward 0. For such models the payoffs are not a fixed blend, deviation gains need not scale uniformly, and the equilibrium could be lost or could move. I did not test them. The lab does not include them and I do not claim robustness beyond the model stated.",
        ],
      },
      {
        h: "Finite measurements",
        p: [
          "A real device does not report probabilities. It returns one outcome per run, and payoffs are averages over many runs. Take Q against Q at p = 0.3. The payoff of one run is 3, 0, 5 or 1 with chances 0.775, 0.075, 0.075 and 0.075. The mean is 2.775 and the standard deviation of one run, which I computed, is 1.107. To estimate the mean to within a standard error of 0.05 needs about (1.107/0.05)² = 490 runs. Without noise the outcome is always 3, the standard deviation is 0, and a single run suffices.",
          "This matters for the claim that a pair is an equilibrium. To test it on a device, one would compare the payoff of the pair with the payoff of deviations, and each comparison needs enough runs to see a gain. In the lab's model with p = 0.3, the gain from a deviation is scaled by 0.7, so gains are smaller and need more runs to see. For a deviation that would gain only 0.1 without noise, the noisy gain would be 0.07, and the standard error of 0.05 would not resolve it with 490 runs. This is my own arithmetic from the lab's numbers.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Concluding that the equilibrium survives noise in general because it does in one model.",
          "Reading the payoff of a noisy run as a probability. It is an average.",
          "Forgetting that a payoff measured from a finite number of runs has a standard error.",
          "Assuming noise always lowers the payoff of every pair. Defect against Defect rises here.",
          "Treating p as a physical error rate of a particular device. It is a model parameter.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Noise tab, set gamma to 1.57 and slide the noise from 0 to 1", href: "/quantum-game-theory-lab" },
      { label: "Quantum Noise Lab: other noise models in more detail", href: "/quantum-noise-lab" },
      { label: "Guide: The limits of quantum games", href: "/quantum-game-theory-lab#the-limits-of-quantum-games" },
    ],
    faq: [
      { q: "What is depolarisation?", a: "A noise process that replaces the state with a completely random one with some probability. The lab uses the global version on both qubits together." },
      { q: "Why does Defect against Defect improve under noise?", a: "Its noiseless payoff of 1 is below the average payoff of 2.25, and noise blends the two." },
      { q: "Is the lab's noise realistic?", a: "No. It is a simple model chosen so that results can be worked out exactly." },
      { q: "How many runs would an experiment need?", a: "About 490 for a standard error of 0.05 at p = 0.3 for the Q against Q pair, by my own calculation. Other settings need different numbers." },
      { q: "Does noise break the equilibrium?", a: "Not in the lab's model, except trivially at p = 1. In other models it could." },
    ],
    related: ["what-the-quantum-advantage-really-is", "the-limits-of-quantum-games", "reproduce-the-quantum-game-lab-in-python"],
  },
  {
    slug: "the-limits-of-quantum-games",
    title: "The limits of quantum games",
    summary: "What the lab covers and leaves out, the questions to ask of any quantum game claim, what the classical alternatives for cooperation are, and how to read the small experiments reported in the literature.",
    minutes: 8,
    sections: [
      {
        h: "What the lab covers",
        p: [
          "The lab covers four things. Exact pure and mixed equilibria of four classical two-by-two games. One quantum game, the Prisoner's Dilemma in the Eisert, Wilkens and Lewenstein form, with its payoffs for any pair of moves in a two-angle family and any entanglement from none to maximal. An equilibrium test on a grid of moves, with the two thresholds for the pairs Defect and Defect and Q and Q. And one simple noise model. Each of these is computed exactly and was checked against an independent implementation.",
          "It leaves out a great deal. There are no games with more than two players or more than two actions. There is no repeated play, where the same game is played many times and reputation matters. There are no mixed strategies in the quantum game, and no search for equilibria other than the two tested pairs. There are no hardware effects beyond the single noise model. And there is no data on human behaviour. The list is long on purpose, since the claims in this area are easily overstated.",
        ],
      },
      {
        h: "Questions for any quantum game claim",
        list: [
          "What are the players' moves, and is the family restricted? A bigger family changes which outcomes are equilibria.",
          "What does the referee do? Entangling and disentangling gates are part of the rules.",
          "What is the classical baseline, with the same payoffs and the same freedom to randomise or correlate?",
          "Is the claim about an equilibrium, a payoff, or a speed? These are different things.",
          "How was the equilibrium checked: against all moves, or against a grid or a family?",
          "Is noise included, and by what model?",
          "Has it been run on a device, and how many runs were taken?",
        ],
      },
      {
        h: "Size of the move set",
        p: [
          "A classical player in the Prisoner's Dilemma has two pure moves, and a mixed strategy adds one more number, the probability of cooperating, so the player picks a point on a line. A player in the quantum construction picks two angles, a point on a surface, and in the lab's test the grid has 628 candidate moves, of which only 3 are named. A fair comparison between a classical and a quantum game must say how large each set of moves is, since enlarging it, in either world, can change the equilibria. The lab does not compare classical games with equal sets of moves, apart from the single three-move table of the fifth guide.",
        ],
      },
      {
        h: "Classical routes to cooperation",
        p: [
          "People and organisations escape the Prisoner's Dilemma in many ways that need no quantum mechanics. Repetition is the best known: if the game is played again and again, a player who defects can be punished later, and cooperation can be an equilibrium of the repeated game. This is the folk theorem of game theory. The encyclopedia article in the sources states it as: with patient enough players, any outcome that is feasible and gives each player at least what they could guarantee alone can be sustained in the repeated game. Reputation and communication help. Binding contracts change the payoffs directly by adding a penalty for defecting. A trusted referee who recommends moves can produce correlated equilibria, which can include outcomes with higher payoffs than any of the pure or mixed equilibria of the original game.",
          "These mechanisms are the real competition for any claim that a quantum game improves outcomes. The lab does not implement them, but the classical three-by-three observation of the fifth guide shows the principle in the smallest case: an enlarged set of actions can create a cooperative equilibrium without anything quantum.",
        ],
      },
      {
        h: "Worked example: what a contract does",
        p: [
          "Add a penalty of 3 to the payoff of any player who defects while the other cooperates, as if a binding contract were in force. In the Prisoner's Dilemma, a lone defector's 5 becomes 2. Now check the first player's choice when the second cooperates: cooperate pays 3 and defect pays 2, so cooperating is better. When the second defects, cooperate pays 0 and defect pays 1, so defecting is better. There is no longer a dominant strategy. The pair of cooperations is an equilibrium: each gets 3, and switching to defect would give 2. The pair of defections is also an equilibrium, with 1 each, since switching to cooperate gives 0. So the contract creates a second, cooperative equilibrium, without any quantum mechanics.",
          "This is a plain classical change of the rules, comparable in kind to the quantum construction's change of the rules, and it gives a result with the same flavour. That does not make the quantum construction uninteresting. It shows what kind of thing it is: a change to the game that creates a new stable outcome. The interest lies in which changes quantum mechanics makes natural, and that is a research question the lab cannot settle.",
        ],
      },
      {
        h: "Experiments in the literature",
        p: [
          "Du and coauthors, in the sources, ran the quantum Prisoner's Dilemma in 2002 on a two-qubit nuclear-magnetic-resonance quantum computer, using hydrogen nuclei in partially deuterated cytosine, at 19 values of the entanglement from 0 to π/2. They report that the measured payoffs agree with theory with a relative error below 8 percent. Experiments of this kind are best read as demonstrations that the circuit can be run and that the measured payoffs match the calculated ones. They do not test any claim about behaviour, since nothing in them is a decision-maker. If you read one, check how many runs were taken, what the measured payoffs were, and whether the deviations that would break the equilibrium were tested or only the pair itself.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading a game-theory paper's quantum language as evidence of a real-world mechanism.",
          "Comparing with only the simplest classical baseline.",
          "Believing an experiment on two qubits shows how strategic agents behave.",
          "Assuming that a lab model with one noise type covers real devices.",
          "Forgetting that every game is defined by its rules, and that the rules are the part that changed.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Classical 2 by 2 games tab, compare the Prisoner's Dilemma with the Stag Hunt", href: "/quantum-game-theory-lab" },
      { label: "Guide: What the quantum advantage really is", href: "/quantum-game-theory-lab#what-the-quantum-advantage-really-is" },
      { label: "Future: benchmarking and verification", href: "/future/benchmarking-verification-future" },
    ],
    faq: [
      { q: "Is quantum game theory useful?", a: "As a way of studying how rules and resources shape stable outcomes, yes. As a source of practical applications, I do not know of an established one." },
      { q: "What is the folk theorem?", a: "A family of results saying that in infinitely repeated games with patient players many outcomes, including cooperative ones, can be equilibria. The encyclopedia article in the sources describes it." },
      { q: "What is a correlated equilibrium?", a: "A distribution over move pairs, from which a referee draws and privately recommends each player a move, such that no player gains by ignoring it." },
      { q: "Does the contract example prove the quantum result is trivial?", a: "No. It shows that changing the rules can create cooperative equilibria in classical games too, which puts the quantum result in context." },
      { q: "Where can I read more?", a: "The sources list the original paper, a related paper from the same year, a comment, a classical reading, an experiment and two classical ideas, all opened for this page. The last guide summarises each." },
    ],
    related: ["what-the-quantum-advantage-really-is", "noise-and-measurement", "reproduce-the-quantum-game-lab-in-python"],
  },
  {
    slug: "reproduce-the-quantum-game-lab-in-python",
    title: "Reproduce the quantum game lab in Python",
    summary: "A NumPy and SciPy script that builds the entangling gate from a matrix exponential, prints the payoff tables at two entanglement values, finds both equilibrium thresholds by bisection and tests the noise model, with the real output explained.",
    minutes: 9,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script uses NumPy and SciPy's matrix exponential. It builds the entangling gate J as the exponential of i gamma over two times the matrix D tensor D, builds the one-qubit moves from their two angles, and plays the game by applying J, the two moves, and the inverse of J to |00>. It prints the payoffs of every pair among Cooperate, Defect and Q at gamma = 0 and gamma = π/2. It then tries a grid of 25 by 25 moves plus the three named ones as deviations, finds the two thresholds by bisection, and checks the noise model at three values of p.",
          "I ran it exactly as printed and copied the output without editing. It is written independently of the lab's TypeScript. The lab writes the entangling gate in closed form, cosine and sine, and works with complex numbers by hand. The script uses a general matrix exponential and complex arrays. The check guide compares the lab with the same kind of calculation: for 36 random pairs of moves at six entanglement values they agree to 3.3 times 10^−16 in outcome probabilities and 2.7 times 10^−15 in payoffs.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "quantum_game.py", code: DEMO, note: "Needs NumPy and SciPy. Run as python3 quantum_game.py." }],
      },
      {
        h: "What I got",
        code: [{ title: "Output", code: OUT }],
        p: [
          "The first block is the payoff table at γ = 0. Each row lists, for Alice's move, the pair of payoffs against Bob's Cooperate, Defect and Q. The rows for Cooperate and Q are identical, so Q is not a new move without entanglement, as the third guide showed. The second block, at γ = π/2, matches the lab's second table: Q against Q is 3 and 3, Q against Defect is 5 and 0, and Cooperate against Q is 1 and 1.",
          "The two threshold lines print 0.463648 and 0.684719, next to the arcsine of the square root of 1/5 and of 2/5, which agree to the six digits shown. In the lab these are 0.4636 and 0.6847 on its own grid. Both expressions follow from two payoffs, 5 sin²γ for Q against Defect and 5 cos²γ for Defect against Q, as the check guide explains, and Du and coauthors state both. The last three lines test the noise model at p of 0, 0.3 and 1: the payoff of Q against Q is 3, 2.775 and 2.25 and the best deviation gain is zero each time, the values of the sixth guide.",
        ],
      },
      {
        h: "How each part works",
        p: [
          "The gate. The matrix D has rows (0, 1) and (−1, 0). The Kronecker product of D with itself is a four-by-four matrix, and its exponential with the factor i gamma over two is the entangling gate. Because the square of that matrix is the identity, the exponential has the closed form that the lab uses. The script does not use it, which makes it a real independent check of the algebra in the third guide.",
          "The moves. Each is a two-by-two matrix with entries built from cosines and sines of the angles and complex phases. The state is a vector of four complex numbers, ordered 00, 01, 10 and 11, and the Kronecker product places Alice's qubit first. The payoff vectors list the payoff for each outcome in the same order: 3, 0, 5, 1 for Alice and 3, 5, 0, 1 for Bob.",
          "The deviation test. For a pair in which both players use the same move, the function plays every grid move against it as Alice and takes the largest gain over the pair's own payoff. By symmetry of the game, Bob's gain is the same, which the lab confirms by computing both. The bisection function halves an interval of gamma, tests the equilibrium condition at the midpoint, and keeps the half where it changes. It assumes the pair is an equilibrium at one end and not the other, which the output of the lab confirms. The noise model blends the outcome probabilities with the uniform one, exactly as in the sixth guide.",
        ],
      },
      {
        h: "Checks you can run",
        p: [
          "Change the grid to 12 by 12 or 50 by 50 and rerun the thresholds. The lab's table gave identical thresholds for grids from 10 by 10 to 120 by 120. The printed script uses 24. The lab's own engine, run in the check guide, gives the same thresholds to ten digits on grids of 10, 24, 60 and 120.",
          "Change the payoff vectors, for example to 4, 0, 6, 1 for Alice, with Bob's mirror image, and see where the two thresholds go. I did not run this, and I would not guess the closed forms. If you find a pattern, treat it as an observation.",
          "Add a move of your own, such as θ = π/2 and φ = 0, to the list of named moves and print its payoffs against the others.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Replace the global noise by independent noise on each qubit and see whether the equilibrium survives. I did not do this.",
          "Add a third strategy parameter to the move family and see whether the equilibrium regions change.",
          "Implement a classical correlated equilibrium for the Prisoner's Dilemma, with a referee who recommends moves, and compare its payoffs with the quantum game.",
          "Try another payoff table, such as Chicken, in the quantum construction.",
          "Estimate payoffs from simulated runs instead of exact probabilities and see how many are needed.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Getting the order of the outcomes wrong. The script uses 00, 01, 10, 11 with Alice first.",
          "Forgetting the inverse of J. Without it the game is not the classical one at gamma = 0.",
          "Using strategies outside the angle ranges and mixing them with the grid.",
          "Reading the bisection result as exact. It is accurate to the tolerance and the grid.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare the two payoff tables with the Quantum Prisoner's Dilemma tab", href: "/quantum-game-theory-lab" },
      { label: "Lab: compare the thresholds with the Entanglement and equilibria tab", href: "/quantum-game-theory-lab" },
      { label: "Guide: Entanglement and the equilibrium shift", href: "/quantum-game-theory-lab#entanglement-and-the-equilibrium-shift" },
    ],
    faq: [
      { q: "Do I need a quantum library?", a: "No. NumPy and SciPy's matrix exponential are enough." },
      { q: "How long does it take?", a: "A few seconds. It took about six seconds here, mostly in the bisection loops, which test a grid of 628 moves at each step." },
      { q: "Will I get the same numbers?", a: "Yes. Nothing in the script is random." },
      { q: "Why compare with arcsine formulas?", a: "To show that the numerical thresholds match the closed forms in the paper by Du and coauthors, which follow from two payoffs." },
      { q: "Can I change the number of players?", a: "Not without rewriting the construction. The script is for two players and two qubits." },
    ],
    related: ["entanglement-and-the-equilibrium-shift", "noise-and-measurement", "the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma"],
  },
  {
    slug: "check-the-game-theory-lab",
    title: "Checking every number against NumPy, SciPy and Qiskit",
    summary: "Two scripts, one that runs the lab's own engine and one that recomputes the classical equilibria, the quantum payoffs, the deviation gains, the thresholds and the noise model with other tools, what agreed, where the two closed forms come from, and which sentences changed as a result.",
    minutes: 11,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number in this lab comes from a short TypeScript engine that runs in your browser. It solves the four classical games, builds the entangling gate from its closed form, multiplies complex numbers by hand, and tests deviations on a grid. A wrong sign in one entry of the gate, or Alice and Bob swapped in the ordering of the four outcomes, would not crash anything. It would quietly give wrong payoffs, and every table and sentence built on them would be wrong too. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab's own engine with the TypeScript compiler and runs it outside the browser. It prints the equilibria of the classical games, the payoff tables at no and at maximal entanglement, the deviation gains at each row of the equilibrium table, the two thresholds on four grids from 10 by 10 to 120 by 120, the noise table, and the outcome probabilities for 36 random pairs of moves. It writes all of these to a file called lab.json.",
          "The second script, check_python.py, reads that file and recomputes each number another way. The classical games are solved with exact fractions. The quantum game is built from SciPy's matrix exponential, not from the closed form, and again as a Qiskit circuit, in which the entangling gate is Qiskit's own two-qubit rotation gate. Deviations are searched over the lab's grid and also by a continuous optimiser over the whole two-angle family. The script then goes past the lab, to the claims in the sources: the asymmetric equilibria that Du and coauthors report in the middle range, the counter-move that Benjamin and Hayden describe, and the miracle move of the 1999 paper.",
        ],
      },
      {
        h: "The lab's engine, run outside the browser",
        p: [
          "The script compiles the engine file and imports it as ordinary JavaScript. It does not use the page or its sliders, only the functions they call. Every line of its output appears somewhere in the tables or the text of this page.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the repository with Node 20 and the TypeScript package installed. Writes lab.json for the second script." },
          { title: "Output of check_lab.mjs", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The second script works through the lab in order, then through the sources. It needs NumPy, SciPy and Qiskit, and it took about eleven seconds on the machine I used, most of it in the continuous searches. Nothing in it is random except the simulated experiments in part 10, which use a fixed seed.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json. Tested with NumPy 2.5, SciPy and Qiskit 2.6." },
          { title: "Output of check_python.py", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed",
        list: [
          "Classical games: the exact fractions give the same pure equilibria as the lab for all four games, no mixed equilibrium for the Prisoner's Dilemma, one half each and a payoff of 2 for Chicken, 3/5 and 2/5 with a payoff of 6/5 for the Battle of the Sexes, and 3/4 each with a payoff of 3 for the Stag Hunt.",
          "Quantum payoffs: for 36 random pairs of moves at six entanglement values, the matrix exponential and the lab agree to 3.3 × 10⁻¹⁶ in the outcome probabilities and 2.7 × 10⁻¹⁵ in the payoffs. The Qiskit circuit agrees with the lab to 4.4 × 10⁻¹⁶.",
          "The closed form: the matrix exponential of i gamma over two times D tensor D equals cos(γ/2) times the identity plus i sin(γ/2) times D tensor D to 1.1 × 10⁻¹⁶, which is the formula the lab uses.",
          "Payoff tables: Cooperate, Defect and Q at γ = 0 and γ = π/2 give the same nine pairs of payoffs in all three implementations.",
          "Deviation gains: on the lab's grid, the Python search gives the lab's gains to 1.3 × 10⁻¹⁵ at all ten rows of the equilibrium table. The continuous search over the whole two-angle family gives the same gains to six digits, so the grid does not miss a better deviation at these points.",
          "Thresholds: the lab's bisection gives 0.4636476092 and 0.6847192028 on grids of 10, 24, 60 and 120 steps. The continuous search gives 0.4636476 and 0.6847192.",
          "Noise: at all six noise levels the payoffs of Q against Q and of Defect against Defect follow the straight-line formula exactly, and the best gain from Q against Q is zero. At γ = 0.5 the gain from deviating at Defect against Defect scales by exactly 1 − p, to 2.8 × 10⁻¹⁶.",
          "The three-move table at maximal entanglement read as a classical game has one pure equilibrium, Q against Q. The contract example has two, mutual cooperation and mutual defection.",
        ],
      },
      {
        h: "Where the two closed forms come from",
        p: [
          "An earlier version of this page said the upper threshold matched the arcsine of the square root of two fifths and called that a pattern I had noticed. The check shows where both closed forms come from, and the paper by Du and coauthors in the sources states both. The argument takes three lines once two payoffs are known, and the script confirms each payoff to 1.8 × 10⁻¹⁵ at 41 values of gamma.",
          "First, a player who plays Q against a defector gets 5 sin²γ. At γ = 0 that is 0, because Q acts like Cooperate, and at γ = π/2 it is 5, the result of the third guide's worked example. Defect against Defect pays 1 at every gamma. So Defect against Defect stops being an equilibrium when 5 sin²γ exceeds 1, that is when sin²γ = 1/5, or γ = arcsin√(1/5) = 0.4636476. The continuous search confirms that Q is the best deviation at that point, so no other move breaks the equilibrium earlier.",
          "Second, a player who defects against Q gets 5 cos²γ, which is 5 at γ = 0 and 0 at γ = π/2. Q against Q pays 3 at every gamma. So Q against Q becomes an equilibrium when 5 cos²γ falls to 3, that is when cos²γ = 3/5 and sin²γ = 2/5, or γ = arcsin√(2/5) = 0.6847192. Again the continuous search confirms that Defect is the best deviation there. The lab's numerical thresholds agree with both expressions to about 2 × 10⁻¹⁰, which is the tolerance the lab uses when it decides whether a gain is zero.",
        ],
        formula: [
          "payoff to Q against Defect = 5 sin²γ, so Defect, Defect is lost when 5 sin²γ = 1: γ = arcsin √(1/5) = 0.4636476",
          "payoff to Defect against Q = 5 cos²γ, so Q, Q is stable when 5 cos²γ ≤ 3: γ ≥ arcsin √(2/5) = 0.6847192",
        ],
      },
      {
        h: "Worked example: the middle range",
        p: [
          "Take γ = 0.6, between the two thresholds. Neither symmetric pair is stable, as the equilibrium table shows. Du and coauthors report that the pairs Q against Defect and Defect against Q are equilibria in this range. The check tests the first. Alice plays Q and Bob defects. Alice gets 5 sin²(0.6) = 1.594 and Bob gets 3.406. Could Alice do better? Switching to Defect would give her 1, and the continuous search finds nothing above 1.594, so her best gain is zero. Could Bob? Switching to Q would give him 3, which is the payoff of Q against Q, and the search finds nothing above 3.406, so his best gain is zero too. The pair is an equilibrium.",
          "The check repeats this at five values of gamma. At 0.5, 0.6 and 0.65 the pair is an equilibrium. At 0.4, below the first threshold, Alice gains 0.242 by switching to Defect, since Defect against Defect is still the stable pair there. At 0.7, above the second threshold, Bob gains 0.075 by switching to Q, since Q against Q is now stable. So the middle range has an equilibrium after all, but an unfair one: the defector gets more than twice what the Q player gets, in a game that treats the players identically. That is the result Du and coauthors describe, and the guide on the equilibrium shift now says so.",
        ],
      },
      {
        h: "Two results that depend on the rules",
        p: [
          "The 1999 paper by Eisert, Wilkens and Lewenstein writes the entangling gate with a minus sign, exp(−iγ D⊗D/2). The lab and the paper by Du and coauthors use a plus sign. For everything the lab computes this makes no difference: the check finds the same payoffs for Q against Defect and Q against Q under both signs, and the same deviation gains on the grid either side of both thresholds. But it does matter for one result in the 1999 paper, the miracle move, which is θ = π/2 and φ = π/2. The paper says that this move gives its player at least 3 against any classical move, while holding the opponent to at most 1/2. With the paper's minus sign, the check finds exactly that: a smallest payoff of 3 and a largest opponent payoff of 0.5. With the lab's plus sign the same move gives only 1 to 3. A reader who copies a formula from one paper and a result from another can get a contradiction that is only a sign convention.",
          "The second result concerns the size of the move set. The 1999 paper says that Q against Q is the unique equilibrium at maximal entanglement within its two-angle family, and the lab agrees within that family. Benjamin and Hayden pointed out that if a player may use every one-qubit operation, which takes three angles, a better reply to Q exists. The check searches all three angles and finds a best payoff of 5 against Q, the same as Benjamin and Hayden's counter-move, i times the Pauli X matrix, which also gives 5. So Q against Q is an equilibrium only because the family of moves is restricted. The guide on what the quantum advantage really is explains why that matters.",
        ],
      },
      {
        h: "What changed in the text",
        list: [
          "The six sources that were cited without being opened were replaced by eight that I opened and read, and every statement that leaned on an unopened source was either checked against an opened one or removed.",
          "The upper threshold is no longer called a pattern I noticed. It follows from the payoff of Defect against Q, and Du and coauthors state it.",
          "The middle range now says that Q against Defect and Defect against Q are equilibria there, as Du and coauthors report and the check confirms, instead of saying that nothing was searched.",
          "The equilibrium table's row at γ = 0.6847 is described correctly: that value is just below the threshold of 0.6847192, so the gain at Q against Q is 0.0001 there, not zero. It is zero from the threshold on.",
          "The objections in the literature are described as their authors state them. Benjamin and Hayden's point is about the full set of one-qubit moves, and van Enk and Pike's is about a classical game with three moves.",
          "The Nash reference is now his 1950 paper in the Proceedings of the National Academy of Sciences, which I read. A claim about experiments on human behaviour, and a claim about optical experiments, were removed because I did not open a source for them.",
          "The time to run the Python script in the guide that reproduces the lab was corrected from about a minute to a few seconds. It took about six seconds here.",
          "Agreement figures were updated to the check's own numbers: 2.7 × 10⁻¹⁵ in payoffs for 36 pairs of moves, and the thresholds to about 10⁻¹⁰.",
        ],
      },
      {
        h: "What the check does not cover",
        p: [
          "The check confirms that the lab computes what it says it computes, for the model it describes. It does not test whether the model is a good description of anything outside itself. It does not search for equilibria in mixed quantum strategies, where a player randomises over quantum moves, which Benjamin and Hayden discuss and the lab does not implement. It tests the asymmetric equilibrium of the middle range at five values of gamma, not at every value, and it tests one of the two asymmetric pairs, relying on the symmetry of the game for the other. And it checks only the simple noise model that the lab uses.",
          "A continuous optimiser can also miss a maximum. The script starts it from 20 points spread over the two angles and takes the best result, and its answers agree with the grid of 628 moves to six digits at every point tested, so a missed maximum would have to be narrow enough to slip between both. That is unlikely for payoffs that are sums of squared sines and cosines, but it is not a proof.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Checking a program against itself. The Python and Qiskit versions build the entangling gate in different ways from the lab, which is what makes the agreement mean something.",
          "Testing only the three named moves. They are symmetric under the sign convention and hide errors that random moves expose, as a reversed sign in my first version of the Qiskit circuit showed: the named moves agreed and random moves did not.",
          "Reading a grid search as a search over all moves. The continuous search was added for that reason.",
          "Quoting the miracle move's payoffs without stating the sign of the entangling gate.",
          "Treating agreement to fifteen digits as evidence that the model describes real players. It shows only that the arithmetic is right.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Entanglement and equilibria tab, set gamma to 0.6 and compare the two gains", href: "/quantum-game-theory-lab" },
      { label: "Guide: Entanglement and the equilibrium shift", href: "/quantum-game-theory-lab#entanglement-and-the-equilibrium-shift" },
      { label: "Guide: What the sources say about quantum games", href: "/quantum-game-theory-lab#what-the-sources-say-about-quantum-games" },
    ],
    faq: [
      { q: "Why use Qiskit as well as NumPy?", a: "Qiskit's two-qubit rotation gate is a standard part of a widely used library. Building the entangling gate from it is a check on the lab's algebra that does not share any code with the lab or with the NumPy version." },
      { q: "Do the thresholds have exact values?", a: "Yes. Defect against Defect is lost at arcsin of the square root of 1/5, and Q against Q becomes stable at arcsin of the square root of 2/5. Both follow from two payoffs, 5 sin squared gamma and 5 cos squared gamma." },
      { q: "Is there an equilibrium between the two thresholds?", a: "Yes, an asymmetric one: one player plays Q and the other defects, and the defector gets more. The check confirms it at three values in the range." },
      { q: "Does the sign of the entangling gate matter?", a: "Not for anything the lab shows. It does change the payoffs of other moves, such as the miracle move of the 1999 paper." },
      { q: "Can I run the scripts myself?", a: "Yes. The first needs Node and the TypeScript package and runs in a few seconds. The second needs NumPy, SciPy and Qiskit and took about eleven seconds here." },
    ],
    related: ["entanglement-and-the-equilibrium-shift", "reproduce-the-quantum-game-lab-in-python", "what-the-sources-say-about-quantum-games"],
  },
  {
    slug: "what-the-sources-say-about-quantum-games",
    title: "What the sources say about quantum games",
    summary: "Nash's existence proof, Meyer's coin game, the 1999 quantum Prisoner's Dilemma, the comment by Benjamin and Hayden, the classical reading of van Enk and Pike, the NMR experiment of Du and coauthors, and the classical ideas of repeated games and correlated equilibrium, each as the source itself states it.",
    minutes: 10,
    sections: [
      {
        h: "How these sources were read",
        p: [
          "Each source below was opened and read for this page. For the arXiv papers I read the papers themselves, and for the two encyclopedia entries I read the articles. I report what each one says, in my own words or in short quotations, and I say where the lab agrees, where it goes further and where it does not test the claim. Where a source makes a claim I could not check, I say so.",
          "The sources fall into three groups. The first is the classical background: Nash's proof that equilibria exist, the folk theorem for repeated games, and correlated equilibrium. The second is the quantum game itself, as proposed in 1999 and in a related paper from the same year. The third is the reaction: a comment that questions the result, a paper that reads it classically, and a small experiment.",
        ],
      },
      {
        h: "Nash, 1950: every finite game has an equilibrium",
        p: [
          "John Nash's paper Equilibrium Points in N-Person Games, in the Proceedings of the National Academy of Sciences in January 1950, is two pages long. It defines an equilibrium point as a choice of strategy for each player such that each player's strategy is a best reply to the others'. Strategies may be mixed, that is, probability distributions over a player's actions, so payoffs are expected values. The proof defines, for each set of strategies, the set of replies that counter it, shows that this mapping has the properties Kakutani's fixed-point theorem needs, and concludes that some set of strategies counters itself. In the paper's words, “Hence there is an equilibrium point.” Nash thanks David Gale for suggesting Kakutani's theorem.",
          "This is the result behind the lab's classical tab. Every two-by-two game has an equilibrium, possibly in mixed strategies, and the lab finds all the pure ones and the fully mixed one where it exists. It also explains why the Prisoner's Dilemma is so stark: its only equilibrium, guaranteed to exist, is the one both players would rather avoid.",
        ],
      },
      {
        h: "Meyer, 1999: a quantum player in a coin game",
        p: [
          "David Meyer's paper Quantum Strategies, published in Physical Review Letters, volume 82, page 1052, appeared on arXiv a few months before the paper the lab is built on. It uses a coin-flipping game played by two characters he calls Picard and Q. A penny starts heads up in a closed box. Q may flip it or not, then Picard, then Q again, and nobody looks until the end. Q wins if it lands heads up. Picard plays an ordinary mixed strategy, flipping with some probability. Q instead applies quantum operations to the penny, treated as a qubit. His first move puts it into a state that Picard's flip or no-flip leaves unchanged, and his last move undoes the first, so the penny ends heads up every time. Meyer writes that since Q “can do no better than to win with probability 1,” this is an optimal quantum strategy.",
          "The paper also proves more general results: that a quantum strategy is always at least as good as a classical one, and that games with quantum strategies need not have an equilibrium in pure quantum moves, although mixed quantum strategies always give one. The lab does not implement Meyer's game. It belongs here because it is the other founding paper of the field, and because its point, that a player with a larger set of moves can beat one with a smaller set, is the same question that runs through the objections to the Prisoner's Dilemma result.",
        ],
      },
      {
        h: "Eisert, Wilkens and Lewenstein, 1999: the quantum Prisoner's Dilemma",
        p: [
          "This is the construction the lab uses, published in Physical Review Letters, volume 83, page 3077, as the comment by Benjamin and Hayden cites it. The paper takes the Prisoner's Dilemma with the payoffs 3 for mutual cooperation, 1 for mutual defection, 5 for a lone defector and 0 for the player who is defected against, the same numbers as the lab. Each player has a qubit. A gate J, known to both players and symmetric between them, entangles the qubits, with a parameter γ from 0 to π/2. The players choose moves from a two-angle family, with θ from 0 to π and φ from 0 to π/2, the same family as the lab. Cooperate, Defect and Q are the same named moves.",
          "The paper finds that at no entanglement the game is the classical one, and that at maximal entanglement Defect against Defect “even ceases to be a Nash equilibrium.” Q against Q becomes an equilibrium with payoffs of 3 each, and the paper says it is Pareto optimal: neither player can be made better off without the other being made worse off. It states that within its family Q against Q is the unique equilibrium. For a game with intermediate entanglement, it gives one threshold, arcsin(1/√5), at which a player facing a defector should switch from Defect to Q, and compares the sudden change to a phase transition. The lab's lower threshold is the same number.",
          "The paper also proposes a miracle move, θ = π/2 and φ = π/2, which against any classical move gives its player at least 3 while holding the opponent to at most 1/2. The check reproduces this with the paper's own sign convention for J and notes that the lab's sign gives different numbers for that move, as the previous guide explains.",
        ],
      },
      {
        h: "Benjamin and Hayden: the family of moves is too small",
        p: [
          "Simon Benjamin and Patrick Hayden, at Oxford, wrote a Comment on the 1999 paper. Their main point is that the result depends on restricting the players to the two-angle family. If a player may use any one-qubit operation, they write, the game's properties are “wholly different”: for any move by one player, the other has an ideal counter-move, so “there is no equilibrium in the space of deterministic quantum strategies.” The counter to Q is i times the Pauli X matrix, which lies outside the two-angle family although it can be made from two moves inside it. They also note that the two-angle set is “not closed under composition,” which makes it unlikely to correspond to a natural physical restriction. If the players may randomise over quantum moves, an equilibrium does exist, but its payoffs are an average of the classical ones, not the cooperative 3.",
          "The check confirms the first part. Searching all three angles of a general one-qubit operation, the best payoff against Q at maximal entanglement is 5, and i times Pauli X achieves it. The lab's equilibrium test, which uses the two-angle family, cannot see this deviation, and the guides now say that the equilibrium is an equilibrium of the restricted game. The lab does not implement randomised quantum strategies, so I did not check the second part.",
        ],
      },
      {
        h: "van Enk and Pike: a classical game in disguise",
        p: [
          "Steven van Enk and Rob Pike, at Bell Labs, argue that the solution of the quantum Prisoner's Dilemma is neither genuinely quantum nor a solution of the original game. Adding Q as a third move produces a three-by-three payoff table, and that table, they write, can be stated without any quantum mechanics: “the essence of the quantized Prisoner's Dilemma is captured completely by a classical game.” The new solution exists because the game was changed. They suggest that quantum game theory may matter more for games that use correlations that no classical system can produce, of the kind tested by Bell inequalities, which this construction does not use.",
          "The lab's fifth guide makes the same observation in its worked example: the three-move table at maximal entanglement, read as a classical game, has Q against Q as its only pure equilibrium, and the check confirms it. The earlier version of this page reached that observation from the lab's table, but the argument was published by van Enk and Pike in 2002 and the page now credits it to them.",
        ],
      },
      {
        h: "Du and coauthors, 2002: two thresholds and an experiment",
        p: [
          "Jiangfeng Du and six coauthors, in a paper published in Physical Review Letters, studied the game for entanglement between none and maximal and found two thresholds, arcsin√(1/5) and arcsin√(2/5), which they say separate “a classical region, an intermediate region and a fully quantum region.” Below the first, the only equilibrium is Defect against Defect. Above the second, Q against Q is the unique equilibrium, with 3 each. Between them, Defect against Defect is no longer stable and two new equilibria appear, Q against Defect and Defect against Q, in which the defector earns more. They note that both of these “result in an unfair game,” and that the dilemma is not resolved in that range.",
          "They then ran the game on their nuclear magnetic resonance quantum computer, with two qubits carried by the hydrogen nuclei of partially deuterated cytosine, at 19 values of gamma from 0 to π/2 in steps of π/36. They report good agreement with theory, with a relative error below 8 percent, and attribute the errors to an uneven magnetic field, imperfect pulses and drift between measurements. The lab's two thresholds match theirs, and its check confirms the asymmetric equilibrium in the middle range. Their experiment measured payoffs for chosen pairs of moves. Like any such experiment, it shows that the circuit can be run and gives the calculated payoffs. It involves no decision-makers, so it says nothing about how players behave.",
        ],
      },
      {
        h: "The classical alternatives: repetition and correlation",
        p: [
          "The Wikipedia article on the folk theorem describes a family of results about games played over and over. Roughly, if players are patient enough, almost any outcome that is feasible and gives each player at least what they could guarantee alone can be sustained as an equilibrium of the repeated game. In the article's words, “virtually any” is defined as “feasible” and “individually rational.” A standard way to sustain cooperation is a trigger strategy that punishes a defector. With discounting, the article explains, the discount factor measures how patient players are, and punishment works when the future matters enough. The Prisoner's Dilemma is the usual example, though the article itself illustrates with social norms and international agreements.",
          "The Wikipedia article on correlated equilibrium says that Robert Aumann introduced the idea in 1974. A third party draws a pair of recommended actions from a known distribution and tells each player only their own. If no player gains by ignoring the recommendation, the distribution is a correlated equilibrium. The article's example is a game of Chicken with payoffs of 6 each for both swerving, 7 and 2 when one dares, and 0 each when both dare. A device that recommends each of the three outcomes other than both daring with probability one third gives each player an expected 5, which is more than the mixed equilibrium of that game. The mixed equilibrium, in which each player swerves with probability 2/3, gives about 4.67 by my own arithmetic. This is a classical referee who improves the outcome by correlating the players, which is exactly the comparison any quantum referee should be held to.",
        ],
      },
      {
        h: "Reading the sources together",
        list: [
          "On the arithmetic, the sources and the lab agree: the payoffs, the two thresholds and the equilibria in each range.",
          "On what the result means, they disagree. The 1999 paper presents Q against Q as a resolution of the dilemma. Benjamin and Hayden show that it depends on a restricted family of moves. van Enk and Pike show that its payoff table is a classical game. Du and coauthors add that in the middle range the outcome is unfair.",
          "The classical literature offers other ways to reach cooperation, through repetition, contracts and correlated recommendations, none of which needs qubits.",
          "No source opened for this page reports a practical use of quantum games, and none claims to model real decision-makers.",
          "The lab sides with none of them. It computes the game as defined and shows where each claim does and does not hold within it.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Citing the 1999 result without the comment that followed it. The two belong together.",
          "Treating the experiment as a test of behaviour. It tests a circuit.",
          "Assuming the middle range has no equilibrium. It has two asymmetric ones.",
          "Mixing sign conventions between papers. The miracle move's payoffs depend on it.",
          "Taking an encyclopedia article as the original work. The folk theorem and correlated equilibrium have their own primary literature, which I did not open.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Quantum Prisoner's Dilemma tab, set gamma to 0.6 and play Q against Defect", href: "/quantum-game-theory-lab" },
      { label: "Guide: What the quantum advantage really is", href: "/quantum-game-theory-lab#what-the-quantum-advantage-really-is" },
      { label: "Bell Inequality Lab: correlations that no classical system can produce", href: "/bell-inequality-lab" },
    ],
    faq: [
      { q: "Who proposed the quantum Prisoner's Dilemma?", a: "Jens Eisert, Martin Wilkens and Maciej Lewenstein, in Physical Review Letters in 1999." },
      { q: "Was the result accepted?", a: "The arithmetic was, but its meaning was disputed. Benjamin and Hayden showed it depends on a restricted set of moves, and van Enk and Pike showed its table is a classical game." },
      { q: "Has it been run on a real device?", a: "Yes. Du and coauthors ran it on a two-qubit NMR quantum computer in 2002 and report agreement with theory to within 8 percent." },
      { q: "What is Meyer's game?", a: "A coin-flipping game in which a player with quantum moves always beats a player with classical mixed moves. It was published in the same year." },
      { q: "Where is the classical alternative strongest?", a: "In repeated games and correlated equilibria, where cooperation or better outcomes arise with no quantum resources at all." },
    ],
    related: ["what-the-quantum-advantage-really-is", "the-limits-of-quantum-games", "check-the-game-theory-lab"],
  },
];

export function getGuide(slug: string): GmGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
