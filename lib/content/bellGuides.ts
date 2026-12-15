import type { Reference } from "@/lib/content/gatesGuide";

export const BELL_REVIEWED = "14 December 2026";

export type BSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "worlds" | "visibility" | "efficiency";
};

export type BellGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: BSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "J. S. Bell, “On the Einstein Podolsky Rosen paradox”, Physics Physique Fizika 1, 195–200 (1964), transcript", url: "https://sengerm.github.io/html-academic-publishing/examples/1964_Bell/Bell_1964_On%20the%20Einstein%20Podolsky%20Rosen%20paradox.html", note: "Used for the locality condition in Bell’s words and for his inequality 1 + P(b,c) ≥ |P(a,b) − P(a,c)|." },
  { label: "J. F. Clauser and A. Shimony, “Bell’s theorem: experimental tests and implications”, Reports on Progress in Physics 41, 1881 (1978)", url: "https://sites.science.oregonstate.edu/~ostroveo/COURSES/ph651/Supplements_Phys651/RPP1978_Bell.pdf", note: "Used for the history of the CHSH inequality (Clauser, Horne, Shimony and Holt, 1969), for the remark that every real detector has an efficiency below 100 percent, and for the extra assumption early experiments made about which pairs are detected." },
  { label: "J.-Å. Larsson, “Loopholes in Bell inequality tests of local realism”, arXiv:1407.0363", url: "https://arxiv.org/pdf/1407.0363", note: "Used for the CHSH inequality as stated in its Theorem 2, the quantum value 2√2 with four directions π/4 apart in a plane, the list of loopholes, the efficiency threshold 2√2 − 2 ≈ 82.84 percent and Eberhard’s 2/3 for non-maximal entanglement." },
  { label: "B. S. Cirel’son, “Quantum generalizations of Bell’s inequality”, Letters in Mathematical Physics 4:2, 93–100 (1980), author’s page", url: "https://tau.ac.il/~tsirel/Research/mybound/main.html", note: "Used for the citation of the paper that asked whether quantum theory limits correlations between distant events. The page does not state the value; this page supports 2√2 with Larsson’s review and with its own numerical checks." },
  { label: "D. Rohrlich and S. Popescu, “Nonlocality as an axiom for quantum theory”, arXiv:quant-ph/9508009", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9508009", note: "Used for the superquantum correlation E(θ), the no-signalling condition on outcome probabilities, the CHSH value 4 and the closing question about which principles lead to quantum mechanics." },
  { label: "B. Hensen et al., “Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km”, arXiv:1508.05949", url: "https://ar5iv.arxiv.org/html/1508.05949", note: "Used for the 245 trials, S = 2.42 ± 0.20, p = 0.039, the 1.3 km separation and the statement that the test addresses both the detection and locality loopholes." },
];

const DEMO = `import numpy as np

X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]], dtype=complex)

def direction(deg):
    t = np.radians(deg)
    return np.array([np.sin(t), 0.0, np.cos(t)])

def obs(v):
    return v[0] * X + v[1] * Y + v[2] * Z

bell = np.outer([1, 0, 0, 1], [1, 0, 0, 1]) / 2.0

def corr(rho, a, b):
    return float(np.real(np.trace(rho @ np.kron(obs(a), obs(b)))))

a0, a1, b0, b1 = direction(0), direction(90), direction(45), direction(-45)

def chsh(rho):
    return corr(rho, a0, b0) + corr(rho, a0, b1) + corr(rho, a1, b0) - corr(rho, a1, b1)

# local bound: all 16 deterministic strategies
best = max(x0 * y0 + x0 * y1 + x1 * y0 - x1 * y1
           for x0 in (1, -1) for x1 in (1, -1) for y0 in (1, -1) for y1 in (1, -1))
print("local maximum", best)
print("quantum, Bell state", round(chsh(bell), 4), "2*sqrt(2) =", round(2 * np.sqrt(2), 4))
for v in (0.9, 0.7071, 0.7):
    rho = v * bell + (1 - v) * np.eye(4) / 4
    print("noise weight", v, "S =", round(chsh(rho), 4))

# detection efficiency, a missing click is recorded as +1
eta = 0.9
def e(a, b):
    return eta ** 2 * corr(bell, a, b) + (1 - eta) ** 2
s_eta = e(a0, b0) + e(a0, b1) + e(a1, b0) - e(a1, b1)
print("efficiency 0.9: S =", round(s_eta, 4), " threshold =", round(2 / (1 + np.sqrt(2)), 4))

# finite experiment: 500 rounds per setting pair
rng = np.random.default_rng(7)
def estimate(a, b, n):
    p = np.array([np.real(np.trace(bell @ np.kron((np.eye(2) + s * obs(a)) / 2, (np.eye(2) + t * obs(b)) / 2)))
                  for s in (1, -1) for t in (1, -1)])
    k = rng.choice(4, size=n, p=p / p.sum())
    outcome = np.where(k == 0, 1, np.where(k == 3, 1, -1))
    return outcome.mean()
n = 500
E = [estimate(a0, b0, n), estimate(a0, b1, n), estimate(a1, b0, n), estimate(a1, b1, n)]
S = E[0] + E[1] + E[2] - E[3]
sigma = np.sqrt(sum((1 - x * x) / n for x in E))
print("500 rounds: S =", round(S, 3), "+/-", round(sigma, 3))
`;

const CHECK1 = `import itertools

values = []
for a0, a1, b0, b1 in itertools.product((1, -1), repeat=4):
    values.append(a0 * b0 + a0 * b1 + a1 * b0 - a1 * b1)
print("strategies:", len(values))
print("values that occur:", sorted(set(values)))
print("count of +2:", values.count(2), " count of -2:", values.count(-2))
print("largest CHSH value of a deterministic strategy:", max(values))
`;

const CHECK2 = `import numpy as np

X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]], dtype=complex)
P = [X, Y, Z]

def obs(v):
    return v[0] * X + v[1] * Y + v[2] * Z

def planar(deg):
    t = np.radians(deg)
    return np.array([np.sin(t), 0.0, np.cos(t)])

phi = np.array([1, 0, 0, 1]) / np.sqrt(2)
bell = np.outer(phi, phi.conj())

def corr(rho, a, b):
    return float(np.real(np.trace(rho @ np.kron(obs(a), obs(b)))))

def chsh(rho, a0, a1, b0, b1):
    return corr(rho, a0, b0) + corr(rho, a0, b1) + corr(rho, a1, b0) - corr(rho, a1, b1)

# 1. correlator against cos(alpha - beta) on a grid of planar angles
worst = 0.0
for al in range(-180, 181, 5):
    for be in range(-180, 181, 5):
        worst = max(worst, abs(corr(bell, planar(al), planar(be)) - np.cos(np.radians(al - be))))
print("largest gap between Tr(rho A x B) and cos(alpha - beta):", f"{worst:.1e}")

# 2. ideal angles
S = chsh(bell, planar(0), planar(90), planar(45), planar(-45))
print("S at 0, 90, 45, -45 degrees:", round(S, 6), " 2*sqrt(2):", round(2 * np.sqrt(2), 6))

# 3. Horodecki formula: largest S = 2 sqrt(m1 + m2), m1, m2 the two largest eigenvalues of T^T T
def horodecki(rho):
    T = np.array([[np.real(np.trace(rho @ np.kron(P[i], P[j]))) for j in range(3)] for i in range(3)])
    m = np.sort(np.linalg.eigvalsh(T.T @ T))[::-1]
    return 2 * np.sqrt(m[0] + m[1])

for v in (1.0, 0.9, 0.8, 0.75, 1 / np.sqrt(2), 0.7):
    rho = v * bell + (1 - v) * np.eye(4) / 4
    print(f"weight {v:.4f}: S at ideal angles {chsh(rho, planar(0), planar(90), planar(45), planar(-45)):.4f}, best over all settings {horodecki(rho):.4f}, 2*sqrt(2)*v {2*np.sqrt(2)*v:.4f}")

# 4. other maximally entangled states: (U x I) applied to the Bell state
rng = np.random.default_rng(3)
best_gap = 0.0
for _ in range(200):
    M = rng.normal(size=(2, 2)) + 1j * rng.normal(size=(2, 2))
    U, _r = np.linalg.qr(M)
    psi = np.kron(U, np.eye(2)) @ phi
    best_gap = max(best_gap, abs(horodecki(np.outer(psi, psi.conj())) - 2 * np.sqrt(2)))
print("200 random maximally entangled states, largest |best S - 2*sqrt(2)|:", f"{best_gap:.1e}")

# 5. random search with hill climbing over four directions in 3D, on the Bell state
def unit(v):
    return v / np.linalg.norm(v)
top = -9.0
for r in range(20):
    s = [unit(rng.normal(size=3)) for _ in range(4)]
    val, h = chsh(bell, *s), 0.6
    for k in range(600):
        i = rng.integers(4)
        t = list(s)
        t[i] = unit(s[i] + (rng.random(3) - 0.5) * h)
        tv = chsh(bell, *t)
        if tv > val:
            s, val = t, tv
        if k % 150 == 149:
            h *= 0.5
    top = max(top, val)
print("random search on the Bell state, best S found:", round(top, 6))

# 6. partially entangled cos(t)|00> + sin(t)|11>
for deg in (45, 30, 20, 10):
    t = np.radians(deg)
    psi = np.array([np.cos(t), 0, 0, np.sin(t)])
    rho = np.outer(psi, psi)
    print(f"theta {deg} degrees: S at the Bell-state angles {chsh(rho, planar(0), planar(90), planar(45), planar(-45)):.4f}, best {horodecki(rho):.4f}, 2*sqrt(1+sin^2(2 theta)) {2*np.sqrt(1+np.sin(2*t)**2):.4f}")
`;

const CHECK3 = `import itertools
import numpy as np

# local deterministic strategies for the CHSH game: a = f(x), b = g(y)
best = 0.0
for f0, f1, g0, g1 in itertools.product((0, 1), repeat=4):
    f, g = (f0, f1), (g0, g1)
    wins = sum(((f[x] ^ g[y]) == (x & y)) for x in (0, 1) for y in (0, 1))
    best = max(best, wins / 4)
print("best local win chance:", best)

# quantum strategy: Bell state, Alice at 0 / 90 degrees, Bob at 45 / -45, outcome +1 -> bit 0
X = np.array([[0, 1], [1, 0]]); Z = np.array([[1, 0], [0, -1]])
def obs(deg):
    t = np.radians(deg); return np.sin(t) * X + np.cos(t) * Z
def proj(deg, bit):
    return (np.eye(2) + (1 - 2 * bit) * obs(deg)) / 2
phi = np.array([1, 0, 0, 1]) / np.sqrt(2)
rho = np.outer(phi, phi)
A, B = (0, 90), (45, -45)
win = 0.0
for x in (0, 1):
    for y in (0, 1):
        for a in (0, 1):
            for b in (0, 1):
                if (a ^ b) == (x & y):
                    win += 0.25 * np.trace(rho @ np.kron(proj(A[x], a), proj(B[y], b)))
S = 2 * np.sqrt(2)
print("quantum win chance:", round(float(win), 6), " 1/2 + S/8:", round(0.5 + S / 8, 6), " cos^2(pi/8):", round(np.cos(np.pi / 8) ** 2, 6))

# the box: P(a, b | x, y) = 1/2 when a XOR b = x AND y, otherwise 0
def pr(a, b, x, y):
    return 0.5 if (a ^ b) == (x & y) else 0.0
for x in (0, 1):
    for y in (0, 1):
        pa = [sum(pr(a, b, x, y) for b in (0, 1)) for a in (0, 1)]
        pb = [sum(pr(a, b, x, y) for a in (0, 1)) for b in (0, 1)]
        print(f"x={x} y={y}: Alice's marginal {pa}, Bob's marginal {pb}")
E = {(x, y): sum(pr(a, b, x, y) * (1 - 2 * a) * (1 - 2 * b) for a in (0, 1) for b in (0, 1)) for x in (0, 1) for y in (0, 1)}
print("box correlators", E, " S =", E[0, 0] + E[0, 1] + E[1, 0] - E[1, 1])
print("box win chance:", sum(0.25 * pr(a, b, x, y) for x in (0, 1) for y in (0, 1) for a in (0, 1) for b in (0, 1) if (a ^ b) == (x & y)))
`;

const CHECK4 = `import numpy as np
from scipy.optimize import brentq

X = np.array([[0, 1], [1, 0]]); Z = np.array([[1, 0], [0, -1]])
def obs(deg):
    t = np.radians(deg); return np.sin(t) * X + np.cos(t) * Z
def proj(deg, s):
    return (np.eye(2) + s * obs(deg)) / 2
phi = np.array([1, 0, 0, 1]) / np.sqrt(2)
rho = np.outer(phi, phi)

def E_eta(a, b, eta):
    # each side clicks with probability eta; no click is recorded as +1
    tot = 0.0
    for s in (1, -1):
        for t in (1, -1):
            p = float(np.trace(rho @ np.kron(proj(a, s), proj(b, t))))
            for ca in (True, False):
                for cb in (True, False):
                    w = (eta if ca else 1 - eta) * (eta if cb else 1 - eta)
                    oa = s if ca else 1
                    ob = t if cb else 1
                    tot += p * w * oa * ob
    return tot

def S_eta(eta):
    return E_eta(0, 45, eta) + E_eta(0, -45, eta) + E_eta(90, 45, eta) - E_eta(90, -45, eta)

for eta in (1.0, 0.95, 0.9, 0.85, 0.8, 0.7):
    print(f"eta {eta:.2f}: S from outcome sums {S_eta(eta):.4f}, formula 2*sqrt(2)*eta^2 + 2*(1-eta)^2 {2*np.sqrt(2)*eta**2 + 2*(1-eta)**2:.4f}")
root = brentq(lambda e: S_eta(e) - 2, 0.5, 0.99)
print("efficiency where S = 2:", round(root, 6), " 2*sqrt(2) - 2:", round(2 * np.sqrt(2) - 2, 6), " 2/(1+sqrt(2)):", round(2 / (1 + np.sqrt(2)), 6))
`;

const CHECK5 = `import math
import numpy as np

def need(v, z=5):
    E = v / math.sqrt(2)
    S = 4 * E
    var_sum = 4 * (1 - E * E)
    return S, math.ceil(var_sum * (z / (S - 2)) ** 2) if S > 2 else None

print("standard error at n = 500, ideal state:", round(math.sqrt(2 / 500), 4))
for v in (1, 0.95, 0.9, 0.85, 0.8, 0.75):
    S, n = need(v)
    print(f"weight {v}: S {S:.4f}, rounds per setting pair for 5 standard errors {n}")

rng = np.random.default_rng(11)
n, reps = 500, 1500
signs = (1, 1, 1, -1)
vals = []
for _ in range(reps):
    S = 0.0
    for k in range(4):
        e = 1 / math.sqrt(2) if k < 3 else -1 / math.sqrt(2)
        plus = rng.binomial(n, (1 + e) / 2)
        S += signs[k] * (2 * plus - n) / n
    vals.append(S)
vals = np.array(vals)
print(f"{reps} simulated runs of {n} rounds: mean S {vals.mean():.4f}, spread {vals.std(ddof=1):.4f}, predicted {math.sqrt(2/n):.4f}")
print("share of runs below 2:", float((vals < 2).mean()))
`;

const CHECK6 = `import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector
from qiskit_aer import AerSimulator

shots = 100000

def circuit(alpha, beta):
    qc = QuantumCircuit(2, 2)
    qc.h(0)
    qc.cx(0, 1)
    # measuring along angle t in the x-z plane = rotate by -t about y, then measure Z
    qc.ry(-np.radians(alpha), 0)
    qc.ry(-np.radians(beta), 1)
    return qc

def exact(alpha, beta):
    p = Statevector(circuit(alpha, beta)).probabilities_dict()
    return p.get("00", 0) + p.get("11", 0) - p.get("01", 0) - p.get("10", 0)

def run(alpha, beta, seed):
    sim = AerSimulator(seed_simulator=seed)
    qc = circuit(alpha, beta)
    qc.measure([0, 1], [0, 1])
    counts = sim.run(qc, shots=shots).result().get_counts()
    same = counts.get("00", 0) + counts.get("11", 0)
    return (2 * same - shots) / shots

X = [exact(0, 45), exact(0, -45), exact(90, 45), exact(90, -45)]
print("exact correlators:", [round(float(e), 4) for e in X], " exact S:", round(float(X[0] + X[1] + X[2] - X[3]), 4))
E = [run(0, 45, 1), run(0, -45, 2), run(90, 45, 3), run(90, -45, 4)]
S = E[0] + E[1] + E[2] - E[3]
sigma = np.sqrt(sum((1 - e * e) / shots for e in E))
print("sampled correlators:", [round(e, 4) for e in E])
print(f"S = {S:.4f} +/- {sigma:.4f}  (exact 2.8284)")

# is the sampler biased? repeat one setting pair with 40 seeds
vals = np.array([run(0, 45, s) for s in range(101, 141)])
print(f"40 runs of E(0, 45): mean {vals.mean():.4f}, spread {vals.std(ddof=1):.4f}, predicted spread {np.sqrt(0.5 / shots):.4f}")
`;

export const guides: BellGuide[] = [
  {
    slug: "what-is-a-bell-test",
    title: "What is a Bell test?",
    summary: "A Bell test asks whether the correlations between two distant measurements can be explained by pre-agreed instructions. This guide sets up the question, the two parties and the three possible answers.",
    minutes: 7,
    sections: [
      {
        h: "The setup",
        p: [
          "Two parties, Alice and Bob, are far apart. Each has a device with two settings and each run gives one result, plus or minus 1. In each round Alice picks a setting, Bob picks a setting, and both record a result. After many rounds they compare and compute how often their results agree or disagree for each of the four setting pairs.",
          "The question is whether the pattern could have been produced by instructions fixed in advance and shared by the two devices, which is the idea of a local hidden variable. Bell’s 1964 paper, “On the Einstein Podolsky Rosen paradox”, put the locality condition as the requirement that “the result of a measurement on one system be unaffected by operations on a distant system”, and derived an inequality, 1 + P(b,c) ≥ |P(a,b) − P(a,c)|, for the correlations of such schemes. Experiments that compare measured correlations with a bound of this kind are called Bell tests, and the checks on this page show a Bell state breaking the four-term form, CHSH.",
        ],
      },
      {
        h: "What counts as local",
        list: [
          "Each result depends only on the setting at that side and on a shared variable fixed at the source.",
          "No influence travels between the sides during a round.",
          "The settings are chosen freely, independent of the shared variable.",
        ],
        p: ["A scheme that satisfies these conditions is called a local hidden-variable model. Such models obey the CHSH inequality, which the next guide derives, and the quantum calculation in the Python checks guide gives a Bell state the value 2√2, above that bound."],
      },
      {
        h: "Three possible answers",
        p: [
          "The lab compares three ceilings for the CHSH value, a particular combination of the four correlations. Local models reach at most 2. Quantum mechanics reaches 2√2, which is about 2.8284. A hypothetical box that allows any correlation without letting Alice signal to Bob reaches 4. The 2015 experiment by Hensen and colleagues, described in the papers guide, measured S = 2.42 ± 0.20, above the local ceiling.",
        ],
        table: "worlds",
      },
      {
        h: "What the lab does",
        list: [
          "Computes the exact CHSH value for a two-qubit state and any measurement angles in a plane.",
          "Finds the best value over all settings and checks it against a numerical search.",
          "Shows how detector efficiency and finite statistics affect a test.",
        ],
        p: ["It does not model the physics of any real source or detector. The efficiency model is a simple rule that I describe in its own guide."],
        callout: "A Bell test compares measured correlations with a bound set by local hidden variables. Quantum states can exceed that bound.",
      },
    ],
    tryIt: [
      { label: "Lab, Three worlds tab", href: "/bell-inequality-lab" },
      { label: "Entanglement Visualizer: Bell inequality and CHSH", href: "/entanglement-visualizer/bell-inequality-and-chsh" },
      { label: "John Bell", href: "/people/john-bell" },
    ],
    faq: [
      { q: "Does a violation prove faster-than-light influence?", a: "No. It rules out local hidden-variable models. It does not allow signalling, which the no-signalling guide explains." },
      { q: "Why plus or minus 1 results?", a: "Because a spin or polarisation measurement has two outcomes. The inequality works for any two-valued results." },
      { q: "Is a Bell test the same as testing for entanglement?", a: "A violation implies entanglement, but entangled states can fail to violate, as the Entanglement Measures Lab shows." },
    ],
    related: ["the-chsh-inequality-and-the-local-bound", "the-tsirelson-bound-and-the-ideal-angles", "no-signalling-and-the-pr-box"],
  },
  {
    slug: "the-chsh-inequality-and-the-local-bound",
    title: "The CHSH inequality and the local bound",
    summary: "The CHSH value of any local model is at most 2. A short argument and a check of all 16 deterministic strategies show why.",
    minutes: 8,
    sections: [
      {
        h: "The expression",
        p: [
          "Alice has settings a0 and a1, Bob has b0 and b1. Let E(x, y) be the average of the product of their results for settings x and y. The CHSH value is S = E(a0,b0) + E(a0,b1) + E(a1,b0) − E(a1,b1). The minus sign on the last term is what matters.",
        ],
        formula: ["S = E(a0,b0) + E(a0,b1) + E(a1,b0) − E(a1,b1)"],
      },
      {
        h: "Why local models give at most 2",
        p: [
          "Suppose the hidden variable fixes, for one round, the four results A0, A1, B0, B1, each plus or minus 1. Then A0B0 + A0B1 + A1B0 − A1B1 = A0(B0 + B1) + A1(B0 − B1). The two brackets are either 0 and ±2 or ±2 and 0, because B0 and B1 are each plus or minus 1. So one term vanishes and the other is plus or minus 2. The value in every round is therefore between −2 and 2.",
          "A hidden variable that varies from round to round gives an average of such values, which cannot leave the range. So |S| is at most 2 for every local model. Larsson’s review of loopholes states the result as |E(A1B1) + E(A1B2)| + |E(A2B1) − E(A2B2)| ≤ 2 and attributes it to Clauser, Horne, Shimony and Holt (1969) and to Bell (1971).",
        ],
        formula: ["A0B0 + A0B1 + A1B0 − A1B1 = A0(B0 + B1) + A1(B0 − B1) ∈ {−2, +2}"],
      },
      {
        h: "Checking all strategies",
        p: [
          "There are only 2⁴ = 16 ways to assign the four results. The lab runs through all 16 and finds that the largest value of the combination is 2. The Python check does the same with its own loop: 8 strategies give +2, 8 give −2 and no other value occurs. Mixing strategies cannot exceed the best of them, since an average never exceeds its largest term. The table shows the local ceiling beside the other two.",
        ],
        table: "worlds",
      },
      {
        h: "Cautions",
        list: [
          "The bound applies to the average over many rounds. A finite experiment can fluctuate above 2 by chance, which the statistics guide covers.",
          "The argument assumes the four results exist in each round even though only two are measured. That is the realism part of local realism.",
          "Other Bell inequalities exist, Bell’s own 1964 form among them. This page uses CHSH because the experiment it cites, by Hensen and colleagues, tests the CHSH form.",
        ],
        callout: "Per round the CHSH combination is exactly +2 or −2 for any assignment of the four results, so every local model has |S| at most 2.",
      },
    ],
    tryIt: [
      { label: "Lab, Three worlds tab: compare the three bars", href: "/bell-inequality-lab" },
      { label: "CHSH and Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
    ],
    faq: [
      { q: "Why four terms and not three?", a: "Bell’s 1964 inequality, 1 + P(b,c) ≥ |P(a,b) − P(a,c)|, has three correlation terms. CHSH, with four, is the form used in the experiment this page cites." },
      { q: "Can S be negative?", a: "Yes, down to −2 locally. Flipping one party’s labels changes the sign, so the absolute value is what counts." },
      { q: "Does 2 hold if the source changes between rounds?", a: "Yes, provided the choice of settings is independent of it." },
    ],
    related: ["what-is-a-bell-test", "the-tsirelson-bound-and-the-ideal-angles", "the-chsh-game"],
  },
  {
    slug: "the-tsirelson-bound-and-the-ideal-angles",
    title: "The Tsirelson bound and the ideal angles",
    summary: "For a Bell state the correlator is cos of the angle difference. The best planar angles give 2√2. Mixing in noise scales S by the mixing weight, so the violation ends at v = 1/√2.",
    minutes: 9,
    sections: [
      {
        h: "Correlations of a Bell state",
        p: [
          "For the Bell state (|00⟩ + |11⟩)/√2 and measurements along directions in the x–z plane at angles α for Alice and β for Bob, the correlator is cos(α − β). The lab computes this from the density matrix, not from the formula. The Python check compares the two on a 5-degree grid of both angles and finds a largest difference of 7.8 × 10⁻¹⁶, which is rounding error.",
        ],
      },
      {
        h: "The ideal angles",
        p: [
          "Take a0 = 0, a1 = 90 degrees, b0 = 45 degrees and b1 = −45 degrees. The correlators are cos 45° = 0.7071 for three pairs, and cos(135°) = −0.7071 for a1 with b1. So S = 0.7071 × 4 = 2.8284 = 2√2. The lab reproduces 2.8284 for this choice.",
          "The ceiling of 2√2 for quantum mechanics is named after Tsirelson (spelled Cirel’son on the 1980 paper, “Quantum generalizations of Bell’s inequality”, Letters in Mathematical Physics 4, 93–100). Larsson’s review gives 2√2 as the quantum value reached with four directions π/4 apart in a plane, which is the choice above. The lab does not prove the ceiling. It supports it numerically: its random search over four directions in three dimensions found 2.828423 on the Bell state, and on a noisy state of weight 0.9 it found 2.545581 against 2.545584 from the closed formula the lab uses for the best value over all settings, 2√(u1 + u2), with u1 and u2 the two largest eigenvalues of TᵀT for the state’s correlation matrix T. The Python check repeats both with independent code.",
        ],
        formula: ["S = cos 45° + cos 45° + cos 45° − cos 135° = 2√2 ≈ 2.8284"],
      },
      {
        h: "Adding noise",
        p: [
          "Mix the Bell state with white noise: v times the Bell state plus 1 − v times the maximally mixed state. The correlators scale by v, so S = 2√2 v. For v = 0.9 that is 2.5456, and for v = 0.7 it is 1.9799. The violation ends at v = 1/√2 = 0.7071, which is this page’s arithmetic, and the NumPy check gives 2.0 at that weight. The table gives more values and the number of rounds needed to see each.",
        ],
        table: "visibility",
      },
      {
        h: "Why the angles are what they are",
        list: [
          "Alice’s two directions are perpendicular, which makes the two terms A0(B0 + B1) and A1(B0 − B1) as large as possible together.",
          "Bob’s directions sit symmetrically between hers, so B0 + B1 points along a0 and B0 − B1 along a1.",
          "Other choices give less. The State tab lets you check that moving any angle lowers S.",
        ],
        callout: "On the Bell state the best planar settings give 2√2. With white noise of weight v the best value is 2√2 v, which exceeds 2 only above v = 1/√2.",
      },
    ],
    tryIt: [
      { label: "Lab, State and settings tab: press Ideal angles, then lower the weight to 0.7", href: "/bell-inequality-lab" },
      { label: "Entanglement Measures Lab: entanglement and Bell inequality violation", href: "/entanglement-measures-lab#entanglement-and-bell-inequality-violation" },
    ],
    faq: [
      { q: "Is 2√2 reached only by the Bell state?", a: "No. In the Python check, 200 random maximally entangled states, made by applying a random unitary to one qubit of the Bell state, all reach 2√2 with suitable settings, to within 3 × 10⁻¹⁵. A partially entangled state reaches less: cos θ|00⟩ + sin θ|11⟩ at θ = 30 degrees gives 2.6458." },
      { q: "Do the angles have to be in a plane?", a: "No. The search uses all of three-dimensional space. A plane suffices for this state." },
      { q: "What if the source is not perfectly pure?", a: "Then S falls as the table shows. Real sources lose visibility to noise and imperfect alignment." },
    ],
    related: ["the-chsh-inequality-and-the-local-bound", "the-chsh-game", "statistics-of-a-bell-test"],
  },
  {
    slug: "the-chsh-game",
    title: "The CHSH game",
    summary: "The same inequality becomes a game with a winning chance. Local players win at most 75 percent. Quantum players win about 85.36 percent, which is cos²(π/8).",
    minutes: 7,
    sections: [
      {
        h: "The rules",
        p: [
          "A referee gives Alice a random bit x and Bob a random bit y. They cannot communicate. They answer with bits a and b. They win if a XOR b equals x AND y. In words: they should answer differently when both bits are 1, and the same otherwise.",
        ],
      },
      {
        h: "Winning chance and S",
        p: [
          "The winning chance equals 1/2 + S/8, with S the CHSH value of their strategy, up to relabelling. The Python check confirms this for the quantum strategy by computing the win chance directly from the joint outcome probabilities, which gives 0.853553, and it finds the best of the 16 deterministic answer rules wins exactly 0.75 of the time. Local strategies reach S = 2 and so win with chance 1/2 + 2/8 = 75 percent. Quantum strategies with S = 2√2 win with 1/2 + 2√2/8 = 0.8536, which equals cos²(π/8). The lab checks this equality numerically. A box with S = 4 would win every time.",
        ],
        table: "worlds",
      },
      {
        h: "Why the game is useful",
        list: [
          "It turns the inequality into a number that anyone can understand, the success rate of a team.",
          "It can be played with real devices, so a winning rate above 75 percent demonstrates the effect.",
          "It links Bell tests to key distribution, which the E91 QKD Lab covers.",
        ],
      },
      {
        h: "Caution",
        p: [
          "The 85.36 percent figure is for ideal states and detectors. With noise weight v the quantum chance is 1/2 + 2√2 v/8, so at v = 0.9 it is 0.8182. This is this page’s arithmetic. Below v = 1/√2 the quantum players do no better than local ones.",
        ],
        callout: "Best local win chance 75 percent, best quantum 85.36 percent (cos²(π/8)), no-signalling box 100 percent.",
      },
    ],
    tryIt: [
      { label: "Lab, Three worlds tab: read the game win chances", href: "/bell-inequality-lab" },
      { label: "Entanglement Visualizer: the CHSH game", href: "/entanglement-visualizer/chsh-game" },
      { label: "E91 QKD Lab", href: "/e91-qkd-lab" },
    ],
    faq: [
      { q: "Can Alice and Bob agree a strategy in advance?", a: "Yes. Shared randomness is allowed and does not beat 75 percent." },
      { q: "Why XOR and AND?", a: "That choice makes the winning condition match the CHSH combination exactly." },
      { q: "Do they communicate in the quantum strategy?", a: "No. They share an entangled pair and measure it." },
    ],
    related: ["the-chsh-inequality-and-the-local-bound", "no-signalling-and-the-pr-box", "the-tsirelson-bound-and-the-ideal-angles"],
  },
  {
    slug: "no-signalling-and-the-pr-box",
    title: "No-signalling and the PR box",
    summary: "Quantum mechanics stops at 2√2, but the no-signalling rule alone allows 4. This guide separates what the rule forbids from what it allows.",
    minutes: 7,
    sections: [
      {
        h: "What no-signalling means",
        p: [
          "No-signalling says that Bob’s result statistics do not depend on which setting Alice chose. If they did, Alice could send a message by choosing her setting. Quantum mechanics satisfies the rule: the reduced state of Bob’s qubit is the same whatever Alice measures.",
        ],
      },
      {
        h: "The PR box",
        p: [
          "Rohrlich and Popescu, in “Nonlocality as an axiom for quantum theory”, wrote down a correlation that depends only on the angle θ between the two measurement axes: E(θ) is 1 up to θ = π/4 and falls to −1 by θ = 3π/4. They required that the probabilities of each observer’s outcomes not depend on which measurement the other observer chooses, so no signalling is possible, and found that the correlation violates the CHSH inequality with the maximal value 4. In the game form the same idea is a box whose two output bits differ exactly when both inputs are 1 and agree otherwise. The Python check builds that table and finds that each party’s output is a fair coin for every input pair, the correlators are 1, 1, 1 and −1, S = 4 and the win chance is 1.",
          "So the no-signalling rule alone does not explain why the quantum limit is 2√2. The paper closes by asking “from what minimal set of physical principles can we derive quantum mechanics?” The lab shows the box only as the third ceiling in the table.",
        ],
        table: "worlds",
      },
      {
        h: "Why the gap matters",
        list: [
          "It means 2√2 comes from the structure of quantum theory and not only from the impossibility of signalling.",
          "It raises the question the paper ends with: which physical principles lead to quantum theory.",
          "In practice it means a Bell violation cannot be used to send messages, however strong it is.",
        ],
        callout: "Local models stop at 2, quantum mechanics at 2√2 and a no-signalling box at 4. All three forbid signalling.",
      },
    ],
    tryIt: [
      { label: "Lab, Three worlds tab", href: "/bell-inequality-lab" },
    ],
    faq: [
      { q: "Is the PR box a real device?", a: "No. It is a mathematical object used to explore what the rules allow." },
      { q: "Why can Bob’s results not carry a message?", a: "Because on his side alone they look like fair coin flips whatever Alice does." },
      { q: "Does entanglement allow faster-than-light messages?", a: "No. The correlations only show up when the two sides compare results over an ordinary channel." },
    ],
    related: ["the-chsh-game", "what-is-a-bell-test", "loopholes-and-detection-efficiency"],
  },
  {
    slug: "loopholes-and-detection-efficiency",
    title: "Loopholes and detection efficiency",
    summary: "Real detectors miss particles. With a simple rule for the missing clicks the violation disappears below an efficiency of 82.84 percent. This guide shows the calculation and what it leaves out.",
    minutes: 9,
    sections: [
      {
        h: "Three loopholes",
        list: [
          "Detection loophole: if many particles go undetected, a local model can fake the correlations by choosing which ones to show.",
          "Locality loophole: if the two sides are close enough for a signal to travel between them in a round, the results could influence each other.",
          "Freedom-of-choice loophole: if the settings are not independent of the hidden variable, the bound fails.",
        ],
        p: ["Larsson’s review describes each of these loopholes. Hensen and colleagues used electron spins in diamond in two labs 1.3 kilometres apart, reported 245 trials with S = 2.42 ± 0.20 and a null-hypothesis test probability of p = 0.039, and state that the experiment addresses both the detection loophole and the locality loophole."],
      },
      {
        h: "A model of missing clicks",
        p: [
          "In the lab each party’s detector fires with probability η, independently. When it does not fire, the party records +1. For the Bell state with the ideal angles every correlator becomes η² E + (1 − η)², because the marginal averages are zero. So S = 2√2 η² + 2(1 − η)². The lab’s exact matrix calculation agrees with this at η = 0.9, giving 2.3110, and a NumPy run gives the same.",
          "S equals 2 when η = 2/(1 + √2) = 2√2 − 2 = 0.8284. Below that the model shows no violation. Larsson’s review gives the same threshold for the CHSH inequality, η ≥ 2√2 − 2 ≈ 82.84 percent, and the Python check finds the root at 0.828427 directly from the outcome sums.",
        ],
        table: "efficiency",
      },
      {
        h: "What the model leaves out",
        list: [
          "Other ways to treat a missing click, such as discarding the round. That reopens the loophole, since the discarded rounds can hide the cheating.",
          "Other states and angles. Larsson’s review reports that with non-maximal entanglement a violation is possible as soon as the efficiency is above 2/3 ≈ 66.67 percent, citing Eberhard (1993) and Larsson and Semitecolos (2001). I do not simulate that here.",
          "Background counts, unequal efficiencies on the two sides and timing issues.",
        ],
        callout: "With this binning rule, S = 2√2 η² + 2(1 − η)² and the violation needs η above 2/(1 + √2) ≈ 0.8284.",
      },
    ],
    tryIt: [
      { label: "Lab, Detection efficiency tab: slide η through 0.8284", href: "/bell-inequality-lab" },
      { label: "Hensen loophole-free Bell test, 2015", href: "/research/hensen-loophole-free-bell-test-2015" },
    ],
    faq: [
      { q: "Why record +1 for a missing click?", a: "It is one fixed rule that does not let the party choose outcomes after the fact. Other rules give other thresholds." },
      { q: "Is 82.84 percent a physical law?", a: "No. It is the threshold for this model with this state and these angles." },
      { q: "Do photon experiments reach this efficiency?", a: "Clauser and Shimony’s 1978 review notes that “any real detector will have an efficiency less than 100%”, and the cascade experiments it describes relied on an extra assumption about which pairs get detected. This page gives no detector figures." },
    ],
    related: ["statistics-of-a-bell-test", "no-signalling-and-the-pr-box", "the-tsirelson-bound-and-the-ideal-angles"],
  },
  {
    slug: "statistics-of-a-bell-test",
    title: "Statistics of a Bell test",
    summary: "A finite experiment gives S with an error bar. This guide computes it, checks the formula by repeating a simulated test 1,500 times, and gives the rounds needed to see a violation.",
    minutes: 8,
    sections: [
      {
        h: "Error bar on S",
        p: [
          "Each correlator is the mean of n results of plus or minus 1, so its variance is (1 − E²)/n. The four estimates are independent, so the variance of S is the sum of the four, and the standard error is the square root of that. For the ideal state E² = 1/2 for all four, so the standard error is √(2/n). At n = 500 per setting pair it is 0.0632.",
        ],
        formula: ["σ_S = √( Σ (1 − E²) / n ),        ideal state: σ_S = √(2/n)"],
      },
      {
        h: "Checking the formula",
        p: [
          "The lab’s own sampler, run 1,500 times with n = 500 per pair and seeds 1 to 1,500, gave a mean of 2.8292 and a spread of 0.0624. An independent NumPy sampler in the Python checks gave a mean of 2.8298 and a spread of 0.0641. The prediction is 0.0632, and both runs sit within about 1.5 percent of it, which is the size of difference expected from 1,500 repeats (roughly 1 divided by √3000, about 1.8 percent).",
        ],
      },
      {
        h: "How many rounds",
        p: [
          "To see a violation at z standard errors, solve (S − 2)/σ_S = z for n. The table gives the rounds per setting pair for z = 5. A perfect state needs 73. At weight 0.95 it needs 117, at 0.9 it needs 200, at 0.85 it needs 392, at 0.8 it needs 986 and at 0.75 it needs 4,884. The Python check reproduces every row. These are this page’s arithmetic. The cost grows quickly as S approaches 2, because the margin shrinks while the error bar does not.",
        ],
        table: "visibility",
      },
      {
        h: "Practical cautions",
        list: [
          "Quoting a number of standard errors assumes independent rounds and fixed settings. Drift in the source can break this.",
          "A single run above 2 by one error bar is not a violation. The lab’s Distance above 2 line says so.",
          "The simulation draws from the exact quantum probabilities. It does not model dead time, dark counts or source fluctuations.",
        ],
        callout: "σ_S is the square root of the sum of (1 − E²)/n. Seeing S above 2 at five standard errors takes about 73 rounds per pair for a perfect state and thousands near the threshold.",
      },
    ],
    tryIt: [
      { label: "Lab, A finite experiment tab: repeat 200 times at 500 rounds", href: "/bell-inequality-lab" },
    ],
    faq: [
      { q: "Why does the spread not depend on the number of repeats?", a: "The spread of a single experiment is a property of n. More repeats only pin down the estimate of that spread." },
      { q: "Is five standard errors required?", a: "It is a convention. Hensen and colleagues, for example, report a probability from a null-hypothesis test, p = 0.039, rather than a number of standard errors." },
      { q: "Does the lab’s seed matter?", a: "It makes a run repeatable. New run changes it." },
    ],
    related: ["loopholes-and-detection-efficiency", "the-tsirelson-bound-and-the-ideal-angles", "run-a-bell-test-in-code"],
  },
  {
    slug: "run-a-bell-test-in-code",
    title: "Run a Bell test in code",
    summary: "A NumPy program computes the CHSH value for a Bell state, checks the local bound by enumeration, adds noise and detector loss, and runs a finite simulated experiment. Numbers match the lab.",
    minutes: 7,
    sections: [
      {
        h: "The program",
        p: [
          "The program defines measurement directions in a plane, computes correlators from the density matrix, enumerates the 16 local strategies, applies white noise and the missing-click rule and samples 500 rounds per setting pair. It needs NumPy.",
        ],
        code: [{ title: "bell_demo.py", code: DEMO, note: "Output when run for this page on 14 December 2026 (Python 3.13, NumPy):\nlocal maximum 2\nquantum, Bell state 2.8284 2*sqrt(2) = 2.8284\nnoise weight 0.9 S = 2.5456\nnoise weight 0.7071 S = 2.0\nnoise weight 0.7 S = 1.9799\nefficiency 0.9: S = 2.311  threshold = 0.8284\n500 rounds: S = 2.84 +/- 0.063" }],
        callout: "The output agrees with the lab: local maximum 2, Bell state 2.8284, noise weights 0.9, 0.7071 and 0.7 giving 2.5456, 2.0 and 1.9799, efficiency 0.9 giving 2.311 with threshold 0.8284, and a 500-round run at S = 2.84 ± 0.063. The last line depends on the random seed.",
      },
      {
        h: "Reading the output",
        list: [
          "The local maximum of 2 comes from the enumeration, not from the quantum code.",
          "The noisy values are 2√2 v, so v = 1/√2 sits exactly at the bound.",
          "The efficiency value 2.311 equals 2√2 × 0.81 + 2 × 0.01.",
          "The sampled S differs from 2.8284 by less than one standard error, which is typical.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change the angles and watch S fall. Try all four equal.",
          "Replace the Bell state by cos θ |00⟩ + sin θ |11⟩ and find S for the same angles.",
          "Change the missing-click rule to a random outcome, and see how the threshold moves. I did not compute that case.",
          "Repeat the sampler many times and compare the spread to the formula.",
        ],
        callout: "A short NumPy program reproduces the lab’s local bound, quantum value, noise scaling, efficiency model and finite-run error bar.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the State and settings tab", href: "/bell-inequality-lab" },
      { label: "Guide: Statistics of a Bell test", href: "#statistics-of-a-bell-test" },
    ],
    faq: [
      { q: "Why compute from the density matrix?", a: "It works for any two-qubit state, not just the Bell state, and avoids relying on the cosine formula." },
      { q: "Does the sampler use the right probabilities?", a: "It uses the four joint probabilities from the projectors, and its spread matches the formula." },
      { q: "Is this a loophole-free simulation?", a: "No. It assumes ideal behaviour apart from the missing-click rule." },
    ],
    related: ["statistics-of-a-bell-test", "loopholes-and-detection-efficiency", "the-tsirelson-bound-and-the-ideal-angles"],
  },
  {
    slug: "check-bell-in-python",
    title: "Check the Bell test numbers in Python",
    summary: "Six short programs check every number on this page with code that does not share anything with the lab: the 16 local strategies, the quantum value and its noise scaling, the CHSH game and the box at 4, the efficiency threshold, the error bar and rounds table, and a Qiskit circuit.",
    minutes: 12,
    sections: [
      {
        h: "Why a separate check",
        p: [
          "The lab is written in TypeScript and runs in the browser. These programs are written in Python with NumPy, SciPy and Qiskit, and each one computes its numbers from scratch. Where a program and the lab give the same figure, a mistake would have to appear twice in two languages to slip through. Every program was run for this page and its output is printed under it.",
          "The programs ran with Python 3.13, NumPy, SciPy, Qiskit 2.6.3 and Qiskit Aer 0.18.4. Each one stands alone, so you can paste it into a file and run it.",
        ],
      },
      {
        h: "The local bound by enumeration",
        p: ["The first program lists all 16 ways to fix the four results A0, A1, B0 and B1 and evaluates A0B0 + A0B1 + A1B0 − A1B1 for each. Only the values +2 and −2 appear, eight times each. That is the algebra of the second guide, checked case by case."],
        code: [{ title: "Check 1: the 16 deterministic strategies", code: CHECK1, note: "Output when run for this page on 14 December 2026:\nstrategies: 16\nvalues that occur: [-2, 2]\ncount of +2: 8  count of -2: 8\nlargest CHSH value of a deterministic strategy: 2" }],
      },
      {
        h: "The quantum value, the closed formula and noise",
        p: [
          "The second program builds the Bell state as a density matrix, compares Tr(ρ A ⊗ B) with cos(α − β) on a grid, evaluates S at the ideal angles, and computes the best value over all settings with the formula 2√(u1 + u2) from the correlation matrix. It mixes in white noise, tries 200 random maximally entangled states, runs its own random search, and finishes with partially entangled states.",
          "The noisy rows show that for this family the ideal angles already give the best value, and that the best value is 2√2 v. The partially entangled rows show the opposite: at θ = 10 degrees the Bell-state angles give 1.8979, below the local bound, while better angles still reach 2.1137.",
        ],
        code: [{ title: "Check 2: Bell state, closed formula, noise and search", code: CHECK2, note: "Output when run for this page on 14 December 2026:\nlargest gap between Tr(rho A x B) and cos(alpha - beta): 7.8e-16\nS at 0, 90, 45, -45 degrees: 2.828427  2*sqrt(2): 2.828427\nweight 1.0000: S at ideal angles 2.8284, best over all settings 2.8284, 2*sqrt(2)*v 2.8284\nweight 0.9000: S at ideal angles 2.5456, best over all settings 2.5456, 2*sqrt(2)*v 2.5456\nweight 0.8000: S at ideal angles 2.2627, best over all settings 2.2627, 2*sqrt(2)*v 2.2627\nweight 0.7500: S at ideal angles 2.1213, best over all settings 2.1213, 2*sqrt(2)*v 2.1213\nweight 0.7071: S at ideal angles 2.0000, best over all settings 2.0000, 2*sqrt(2)*v 2.0000\nweight 0.7000: S at ideal angles 1.9799, best over all settings 1.9799, 2*sqrt(2)*v 1.9799\n200 random maximally entangled states, largest |best S - 2*sqrt(2)|: 2.2e-15\nrandom search on the Bell state, best S found: 2.828424\ntheta 45 degrees: S at the Bell-state angles 2.8284, best 2.8284, 2*sqrt(1+sin^2(2 theta)) 2.8284\ntheta 30 degrees: S at the Bell-state angles 2.6390, best 2.6458, 2*sqrt(1+sin^2(2 theta)) 2.6458\ntheta 20 degrees: S at the Bell-state angles 2.3233, best 2.3775, 2*sqrt(1+sin^2(2 theta)) 2.3775\ntheta 10 degrees: S at the Bell-state angles 1.8979, best 2.1137, 2*sqrt(1+sin^2(2 theta)) 2.1137" }],
      },
      {
        h: "The CHSH game and the box",
        p: ["The third program plays the game three ways: every deterministic local rule, the quantum strategy computed from the joint probabilities, and the box that answers with differing bits exactly when both inputs are 1. The box’s marginals are printed for each input pair to show that neither party can learn the other’s input."],
        code: [{ title: "Check 3: game win chances and the no-signalling box", code: CHECK3, note: "Output when run for this page on 14 December 2026:\nbest local win chance: 0.75\nquantum win chance: 0.853553  1/2 + S/8: 0.853553  cos^2(pi/8): 0.853553\nx=0 y=0: Alice's marginal [0.5, 0.5], Bob's marginal [0.5, 0.5]\nx=0 y=1: Alice's marginal [0.5, 0.5], Bob's marginal [0.5, 0.5]\nx=1 y=0: Alice's marginal [0.5, 0.5], Bob's marginal [0.5, 0.5]\nx=1 y=1: Alice's marginal [0.5, 0.5], Bob's marginal [0.5, 0.5]\nbox correlators {(0, 0): 1.0, (0, 1): 1.0, (1, 0): 1.0, (1, 1): -1.0}  S = 4.0\nbox win chance: 1.0" }],
      },
      {
        h: "The efficiency threshold",
        p: ["The fourth program does not use the formula for S(η). It sums over every combination of outcomes and clicks, recording +1 when a detector does not fire, and then solves S(η) = 2 with a root finder. The formula column is printed beside it for comparison, and the root is the 82.84 percent that Larsson’s review gives."],
        code: [{ title: "Check 4: missing clicks recorded as +1", code: CHECK4, note: "Output when run for this page on 14 December 2026:\neta 1.00: S from outcome sums 2.8284, formula 2*sqrt(2)*eta^2 + 2*(1-eta)^2 2.8284\neta 0.95: S from outcome sums 2.5577, formula 2*sqrt(2)*eta^2 + 2*(1-eta)^2 2.5577\neta 0.90: S from outcome sums 2.3110, formula 2*sqrt(2)*eta^2 + 2*(1-eta)^2 2.3110\neta 0.85: S from outcome sums 2.0885, formula 2*sqrt(2)*eta^2 + 2*(1-eta)^2 2.0885\neta 0.80: S from outcome sums 1.8902, formula 2*sqrt(2)*eta^2 + 2*(1-eta)^2 1.8902\neta 0.70: S from outcome sums 1.5659, formula 2*sqrt(2)*eta^2 + 2*(1-eta)^2 1.5659\nefficiency where S = 2: 0.828427  2*sqrt(2) - 2: 0.828427  2/(1+sqrt(2)): 0.828427" }],
      },
      {
        h: "Error bar and rounds",
        p: ["The fifth program reproduces the visibility table’s rounds column and then simulates 1,500 experiments of 500 rounds per setting pair with binomial draws, which is a different method from the lab’s sampler."],
        code: [{ title: "Check 5: standard error and rounds for five standard errors", code: CHECK5, note: "Output when run for this page on 14 December 2026:\nstandard error at n = 500, ideal state: 0.0632\nweight 1: S 2.8284, rounds per setting pair for 5 standard errors 73\nweight 0.95: S 2.6870, rounds per setting pair for 5 standard errors 117\nweight 0.9: S 2.5456, rounds per setting pair for 5 standard errors 200\nweight 0.85: S 2.4042, rounds per setting pair for 5 standard errors 392\nweight 0.8: S 2.2627, rounds per setting pair for 5 standard errors 986\nweight 0.75: S 2.1213, rounds per setting pair for 5 standard errors 4884\n1500 simulated runs of 500 rounds: mean S 2.8298, spread 0.0641, predicted 0.0632\nshare of runs below 2: 0.0" }],
      },
      {
        h: "A Qiskit circuit",
        p: [
          "The last program prepares the Bell state with a Hadamard and a CNOT, rotates each qubit so that a Z measurement measures along the chosen direction, and samples 100,000 shots per setting pair. The exact statevector correlators come first. The sampled S of 2.8182 ± 0.0045 is 2.3 standard errors below 2.8284, which is unusual but possible. To check whether the simulator is biased, the program repeats one setting pair with 40 seeds: the mean is 0.7068 against 0.7071 and the spread matches the prediction, so the low value is chance.",
        ],
        code: [{ title: "Check 6: CHSH with a Qiskit circuit", code: CHECK6, note: "Output when run for this page on 14 December 2026:\nexact correlators: [0.7071, 0.7071, 0.7071, -0.7071]  exact S: 2.8284\nsampled correlators: [0.7032, 0.7039, 0.7061, -0.7051]\nS = 2.8182 +/- 0.0045  (exact 2.8284)\n40 runs of E(0, 45): mean 0.7068, spread 0.0023, predicted spread 0.0022" }],
        callout: "Every number in the lab’s tables and guides is reproduced by at least one of these programs. The two places where a run came out a little off, the 1,500-run spreads and the Qiskit sample, are explained by sampling noise.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the State and settings tab", href: "/bell-inequality-lab" },
      { label: "Guide: Run a Bell test in code", href: "#run-a-bell-test-in-code" },
    ],
    faq: [
      { q: "Do I need Qiskit for the first five checks?", a: "No. Checks 1 to 5 need only NumPy, and check 4 also needs SciPy for the root finder." },
      { q: "Why does the Qiskit sample differ from 2.8284?", a: "Each correlator from 100,000 shots has a standard error of about 0.0022. The run shown is 2.3 standard errors low, and the 40-seed repeat shows the simulator itself is not biased." },
      { q: "Does the search prove the 2√2 ceiling?", a: "No. A search can only fail to find something higher. The ceiling is the result named after Tsirelson, and the search is a consistency check." },
    ],
    related: ["run-a-bell-test-in-code", "the-tsirelson-bound-and-the-ideal-angles", "what-the-papers-report-on-bell-tests"],
  },
  {
    slug: "what-the-papers-report-on-bell-tests",
    title: "What the papers report on Bell tests",
    summary: "What six opened sources actually say: Bell’s 1964 paper, the 1978 review by Clauser and Shimony, Cirel’son’s 1980 paper, the Popescu and Rohrlich box, Larsson’s review of loopholes, and the 2015 experiment by Hensen and colleagues.",
    minutes: 10,
    sections: [
      {
        h: "Bell, 1964",
        p: [
          "Bell’s paper “On the Einstein Podolsky Rosen paradox” appeared in Physics Physique Fizika 1, 195–200. It states the locality condition in one sentence: “the result of a measurement on one system be unaffected by operations on a distant system”. Its inequality is 1 + P(b,c) ≥ |P(a,b) − P(a,c)|, where P(a,b) is the average product of the results for settings a and b.",
          "This page does not use the 1964 inequality directly. It uses the four-term CHSH form, which experiments adopted later.",
        ],
      },
      {
        h: "Clauser and Shimony, 1978",
        p: [
          "The review “Bell’s theorem: experimental tests and implications”, in Reports on Progress in Physics 41, 1881, traces the CHSH inequality to Clauser, Horne, Shimony and Holt in 1969 and notes that Bell re-derived it in 1971. It is frank about the experiments of its time. It points out that “any real detector will have an efficiency less than 100%”, and that the experiments it describes needed an extra assumption: that the probability of detecting both photons of a pair does not depend on the orientation of the polarisers.",
          "The cascade experiments it reviews used polariser angles of π/8 and 3π/8.",
        ],
      },
      {
        h: "Cirel’son, 1980",
        p: [
          "Tsirelson’s own page lists the paper as B. S. Cirel’son, “Quantum generalizations of Bell’s inequality”, Letters in Mathematical Physics 4:2, 93–100 (1980), and says that Cirel’son asked whether quantum theory imposes an upper limit on correlations between distant events. The page does not state the value of that limit. Larsson’s review gives 2√2 as the quantum CHSH value, and this page’s searches find nothing higher.",
        ],
      },
      {
        h: "Popescu and Rohrlich",
        p: [
          "“Nonlocality as an axiom for quantum theory” defines a correlation E(θ) that depends only on the angle between the two axes, equal to 1 up to π/4 and falling to −1 by 3π/4. The authors require that each observer’s outcome probabilities be independent of the other observer’s choice of measurement and find that the correlation reaches the CHSH value 4. They end with the question “from what minimal set of physical principles can we derive quantum mechanics?”",
        ],
      },
      {
        h: "Larsson’s review of loopholes",
        list: [
          "Theorem 2 states the CHSH inequality, |E(A1B1) + E(A1B2)| + |E(A2B1) − E(A2B2)| ≤ 2, credited to Clauser, Horne, Shimony and Holt (1969) and Bell (1971).",
          "The quantum value is 2√2, reached by choosing four directions π/4 apart in a plane.",
          "With maximal entanglement and the CHSH inequality, a violation needs a detection efficiency of at least 2√2 − 2 ≈ 82.84 percent.",
          "With non-maximal entanglement the requirement drops: a violation can be obtained as soon as the efficiency is above 2/3 ≈ 66.67 percent (Eberhard 1993; Larsson and Semitecolos 2001).",
          "Its sections cover locality and fast switching, memory, freedom of choice and superdeterminism, the efficiency loophole and fair sampling, the coincidence loophole and the postselection loophole.",
        ],
      },
      {
        h: "Hensen and colleagues, 2015",
        p: [
          "“Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km” reports 245 trials testing the CHSH-Bell inequality, with S = 2.42 ± 0.20. A null-hypothesis test gives p = 0.039. The paper says the 1.3 km separation ensures the locality conditions and that the experiment addresses both the detection loophole and the locality loophole.",
          "Compare that with this page’s statistics guide. If the 245 trials were split evenly over the four setting pairs, that would be about 61 per pair, fewer than the 73 per pair a perfect state would need for five standard errors. The measured S of 2.42 is also well below 2.83, and the margin above 2 is about two of the reported error bars.",
        ],
        callout: "Opened sources give the locality condition, the CHSH inequality and its history, the quantum value 2√2, the box at 4, the 82.84 and 66.67 percent efficiency thresholds and the 2015 result of S = 2.42 ± 0.20. The lab’s numbers agree with each of them.",
      },
    ],
    tryIt: [
      { label: "Research page: Hensen loophole-free Bell test, 2015", href: "/research/hensen-loophole-free-bell-test-2015" },
      { label: "Guide: Loopholes and detection efficiency", href: "#loopholes-and-detection-efficiency" },
    ],
    faq: [
      { q: "Why is the 2015 p-value only 0.039?", a: "Because the experiment had 245 trials, so the error bar on S is large. The paper reports S = 2.42 ± 0.20." },
      { q: "Did Bell’s 1964 paper use CHSH?", a: "No. Its inequality has three terms. The four-term CHSH form came from Clauser, Horne, Shimony and Holt in 1969, according to the 1978 review." },
      { q: "Where does the 82.84 percent figure come from?", a: "Larsson’s review gives η ≥ 2√2 − 2 for the CHSH inequality with maximal entanglement. The lab’s model and the Python check give the same number." },
    ],
    related: ["loopholes-and-detection-efficiency", "statistics-of-a-bell-test", "no-signalling-and-the-pr-box"],
  },
];
