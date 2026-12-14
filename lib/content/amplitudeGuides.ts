import type { Reference } from "@/lib/content/gatesGuide";

export const AMP_REVIEWED = "14 December 2026";

export type ASection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "grover" | "grid" | "estimate" | "compare" | "count";
};

export type AmpGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ASection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "G. Brassard, P. Høyer, M. Mosca and A. Tapp, “Quantum amplitude amplification and estimation”, arXiv:quant-ph/0005055 (submitted 15 May 2000)", url: "https://arxiv.org/abs/quant-ph/0005055", note: "Used for the authors, the date, the journal DOI the arXiv page lists, and, from the full text, the amplitude estimation bound 2π√(a(1−a))/M + π²/M² with chance at least 8/π² (Theorem 12) and the exact and approximate counting results stated in the introduction." },
  { label: "L. K. Grover, “A fast quantum mechanical algorithm for database search”, arXiv:quant-ph/9605043 (1996)", url: "https://arxiv.org/abs/quant-ph/9605043", note: "Used for the O(√N) steps of quantum search against the N/2 names a classical search must look at." },
  { label: "A. Montanaro, “Quantum speedup of Monte Carlo methods”, arXiv:1504.06987", url: "https://ar5iv.arxiv.org/html/1504.06987", note: "Used for the Õ(σ/ε) uses of a subroutine to estimate its mean to error ε with bounded variance σ², the classical O(σ²/ε²), and the statement that the classical scaling is asymptotically optimal." },
  { label: "P. Rebentrost, B. Gupt and T. R. Bromley, “Quantum computational finance: Monte Carlo pricing of financial derivatives”, arXiv:1805.00109", url: "https://ar5iv.labs.arxiv.org/html/1805.00109", note: "Used for the proposed quadratic speedup in option pricing, from ε² to ε, and for the paper’s evidence being classical numerical calculation." },
  { label: "S. Chakrabarti, R. Krishnakumar, G. Mazzola, N. Stamatopoulos, S. Woerner and W. J. Zeng, “A threshold for quantum advantage in derivative pricing”, arXiv:2012.03819", url: "https://arxiv.org/abs/2012.03819", note: "Used for the resource estimate of 8k logical qubits and a T-depth of 54 million, run in the order of a second, for benchmark derivatives." },
  { label: "Y. Suzuki, S. Uno, R. Raymond, T. Tanaka, T. Onodera and N. Yamamoto, “Amplitude estimation without phase estimation”, arXiv:1904.10246", url: "https://ar5iv.arxiv.org/html/1904.10246", note: "Used for maximum-likelihood amplitude estimation with linearly and exponentially incremental schedules of Grover iterations, and no controlled operations or Fourier transform." },
  { label: "D. Grinko, J. Gacon, C. Zoufal and S. Woerner, “Iterative quantum amplitude estimation”, arXiv:1912.05559", url: "https://ar5iv.arxiv.org/html/1912.05559", note: "Used for iterative amplitude estimation, its query bound with constants 50 and 14, the measured averages of about 2/ε and 0.8/ε, and its comparison with maximum-likelihood and other variants." },
];

const DEMO = `import numpy as np

def grover_rotation(theta):
    c, s = np.cos(2 * theta), np.sin(2 * theta)
    return np.array([[c, -s], [s, c]])          # acts on (unmarked, marked)

def amplitude_estimation(t, a):
    theta = np.arcsin(np.sqrt(a))
    N = 2 ** t
    G = grover_rotation(theta)
    psi = np.array([np.cos(theta), np.sin(theta)])
    # after the Hadamards and controlled powers: (1/sqrt N) sum_k |k> (x) G^k |psi>
    state = np.array([np.linalg.matrix_power(G, k) @ psi for k in range(N)]) / np.sqrt(N)
    # inverse QFT on the counting index k
    k = np.arange(N)
    Finv = np.exp(-2j * np.pi * np.outer(k, k) / N) / np.sqrt(N)
    out = Finv @ state                            # shape (N, 2)
    return (np.abs(out) ** 2).sum(axis=1)

a, t = 0.3, 6
p = amplitude_estimation(t, a)
m = int(p.argmax())
print("total chance:", round(float(p.sum()), 6))
print("best outcomes:", m, 2 ** t - m, "chance each:", round(float(p[m]), 4))
print("estimate sin^2(pi m / N):", round(float(np.sin(np.pi * m / 2 ** t) ** 2), 5))
print("true a:", a, " grover calls:", 2 ** t - 1)
bound = 2 * np.pi * np.sqrt(a * (1 - a)) / 2 ** t + np.pi ** 2 / 4 ** t
est = np.sin(np.pi * np.arange(2 ** t) / 2 ** t) ** 2
print("chance within textbook bound:", round(float(p[np.abs(est - a) <= bound].sum()), 4))`;

const CHECK1 = `import numpy as np

# Grover geometry on N = 1024 items, checked against a full statevector simulation
N = 1024
print("M   theta(deg)  best k  P(best k)  P(best k + 3)")
for M in (1, 4, 16, 64):
    th = np.arcsin(np.sqrt(M / N))
    k = max(0, round(np.pi / (4 * th) - 0.5))
    p = lambda k: np.sin((2 * k + 1) * th) ** 2
    print(f"{M:<4}{np.degrees(th):10.3f}  {k:6d}  {100 * p(k):8.2f}%  {100 * p(k + 3):8.2f}%")

# full simulation: oracle flips the sign of marked items, diffusion reflects about the uniform state
rng = np.random.default_rng(3)
worst = 0.0
for M in (1, 4, 16, 64):
    marked = rng.choice(N, M, replace=False)
    s = np.full(N, 1 / np.sqrt(N))
    v = s.copy()
    th = np.arcsin(np.sqrt(M / N))
    for k in range(0, 40):
        pk = float(np.sum(v[marked] ** 2))
        worst = max(worst, abs(pk - np.sin((2 * k + 1) * th) ** 2))
        v[marked] *= -1
        v = 2 * s * (s @ v) - v
print("largest gap between statevector and sin^2((2k+1)theta), k = 0..39:", f"{worst:.1e}")

# the Grover operator restricted to the good/bad plane is a rotation by 2 theta
th = np.arcsin(np.sqrt(0.3))
O = np.diag([1.0, -1.0])
psi = np.array([np.cos(th), np.sin(th)])
D = 2 * np.outer(psi, psi) - np.eye(2)
G = D @ O
print("G in the (bad, good) plane:", np.round(G, 6).tolist())
print("rotation angle / theta:", round(float(np.arctan2(G[1, 0], G[0, 0]) / th), 6))
ev = np.linalg.eigvals(G)
print("eigenvalue phases / pi:", sorted(np.round(np.angle(ev) / np.pi, 6).tolist()), " 2 theta / pi:", round(2 * th / np.pi, 6))
`;

const CHECK2 = `import numpy as np

def dist_sum(t, a):
    # explicit circuit state: (1/sqrt Nc) sum_k |k> (x) G^k psi, then inverse Fourier transform on k
    Nc = 2 ** t
    th = np.arcsin(np.sqrt(a))
    k = np.arange(Nc)
    cols = np.stack([np.cos((2 * k + 1) * th), np.sin((2 * k + 1) * th)], axis=1) / np.sqrt(Nc)
    F = np.exp(-2j * np.pi * np.outer(k, k) / Nc) / np.sqrt(Nc)
    return (np.abs(F @ cols) ** 2).sum(axis=1)

def dist_closed(t, a):
    # half the Fejer kernel at phase theta/pi plus half at 1 - theta/pi
    Nc = 2 ** t
    phi = np.arcsin(np.sqrt(a)) / np.pi
    m = np.arange(Nc)
    out = np.zeros(Nc)
    for f in (phi, 1 - phi):
        d = f - m / Nc
        with np.errstate(invalid="ignore", divide="ignore"):
            p = (np.sin(np.pi * Nc * d) / (Nc * np.sin(np.pi * d))) ** 2
        p[np.isclose(np.sin(np.pi * d), 0)] = 1.0
        out += 0.5 * p
    return out

def merged(t, a):
    Nc, p = 2 ** t, dist_closed(t, a)
    est = np.sin(np.pi * np.arange(Nc) / Nc) ** 2
    return est, p

def bound(t, a):
    Nc = 2 ** t
    return 2 * np.pi * np.sqrt(a * (1 - a)) / Nc + np.pi ** 2 / Nc ** 2

gap = max(np.abs(dist_sum(t, a) - dist_closed(t, a)).max() for t in range(2, 9) for a in (0.01, 0.13, 0.3, 0.5, 0.77, 0.99))
print("largest gap, explicit sum vs closed form (t 2..8, six a):", f"{gap:.1e}")

t, a = 6, 0.3
p = dist_closed(t, a)
m = int(p.argmax())
print(f"t = 6, a = 0.3: best outcomes {m} and {64 - m}, chance {p[m]:.4f} each, merged {p[m] + p[64 - m]:.4f}, estimate {np.sin(np.pi * m / 64) ** 2:.5f}")
est, pp = merged(t, a)
print(f"bound {bound(t, a):.4f}, chance within bound {pp[np.abs(est - a) <= bound(t, a) + 1e-12].sum():.4f}, Grover calls {2 ** t - 1}")

print("grid values, t = 5:")
for mm in (1, 3, 7, 11):
    ag = np.sin(np.pi * mm / 32) ** 2
    e, q = merged(5, ag)
    print(f"  m {mm:2d}  a {ag:.6f}  chance of exact estimate {q[np.abs(e - ag) < 1e-12].sum():.6f}")

print("a = 0.3 by t: calls, bound, chance within bound, expected error")
for t in range(3, 11):
    e, q = merged(t, 0.3)
    print(f"  t {t:2d} {2 ** t - 1:5d}  {bound(t, 0.3):.2e}  {100 * q[np.abs(e - 0.3) <= bound(t, 0.3) + 1e-12].sum():5.1f}%  {np.sum(q * np.abs(e - 0.3)):.2e}")

worst = (1.0, None)
for t in range(3, 11):
    for i in range(1, 200):
        a = i / 200
        e, q = merged(t, a)
        c = q[np.abs(e - a) <= bound(t, a) + 1e-12].sum()
        if c < worst[0]:
            worst = (c, (t, a))
print(f"smallest chance within bound over t 3..10 and a = 0.005..0.995: {worst[0]:.4f} at t, a = {worst[1]}; 8/pi^2 = {8 / np.pi ** 2:.4f}")
`;

const CHECK3 = `import numpy as np
from scipy.stats import binom

def qae_err(t, a):
    Nc = 2 ** t
    phi = np.arcsin(np.sqrt(a)) / np.pi
    m = np.arange(Nc)
    p = np.zeros(Nc)
    for f in (phi, 1 - phi):
        d = f - m / Nc
        s = np.sin(np.pi * d)
        with np.errstate(invalid="ignore", divide="ignore"):
            q = (np.sin(np.pi * Nc * d) / (Nc * s)) ** 2
        q[np.isclose(s, 0)] = 1.0
        p += 0.5 * q
    est = np.sin(np.pi * m / Nc) ** 2
    return float(np.sum(p * np.abs(est - a)))

def mc_err(S, a):
    k = np.arange(S + 1)
    return float(np.sum(binom.pmf(k, S, a) * np.abs(k / S - a)))

A = 0.02 + 0.96 * (np.arange(40) + 0.5) / 40
rows = []
print(" t  calls   quantum   classical  ratio")
for t in range(2, 11):
    S = 2 ** t - 1
    q = np.mean([qae_err(t, a) for a in A])
    c = np.mean([mc_err(S, a) for a in A])
    rows.append((S, q, c))
    print(f"{t:2d} {S:6d}  {q:.2e}  {c:.2e}  {c / q:5.1f}")
S, q, c = map(np.array, zip(*rows))
print("log-log slope, quantum:", round(float(np.polyfit(np.log(S), np.log(q), 1)[0]), 2))
print("log-log slope, classical:", round(float(np.polyfit(np.log(S), np.log(c), 1)[0]), 2))
print("slope over the last four points, quantum:", round(float(np.polyfit(np.log(S[-4:]), np.log(q[-4:]), 1)[0]), 2))
print("a = 0.3 alone, quantum error at 31 and 127 calls:", f"{qae_err(5, 0.3):.2e}", f"{qae_err(7, 0.3):.2e}")
`;

const CHECK4 = `import numpy as np

def merged(t, a):
    Nc = 2 ** t
    phi = np.arcsin(np.sqrt(a)) / np.pi
    m = np.arange(Nc)
    p = np.zeros(Nc)
    for f in (phi, 1 - phi):
        d = f - m / Nc
        s = np.sin(np.pi * d)
        with np.errstate(invalid="ignore", divide="ignore"):
            q = (np.sin(np.pi * Nc * d) / (Nc * s)) ** 2
        q[np.isclose(s, 0)] = 1.0
        p += 0.5 * q
    return np.sin(np.pi * m / Nc) ** 2, p

def p_exact(t, M, N):
    est, p = merged(t, M / N)
    return float(p[np.round(est * N) == M].sum())

N = 1024
print("M   t(50%) calls  t(90%) calls  chance at the 90% t")
for M in (1, 5, 20, 100):
    t50 = next(t for t in range(1, 15) if p_exact(t, M, N) >= 0.5)
    t90 = next(t for t in range(1, 15) if p_exact(t, M, N) >= 0.9)
    print(f"{M:<4}{t50:5d} {2 ** t50 - 1:6d}  {t90:5d} {2 ** t90 - 1:6d}  {100 * p_exact(t90, M, N):6.1f}%")
print("M = 5, t = 9: chance of the exact count", f"{p_exact(9, 5, N):.3f}")
print("4 pi sqrt(M N) for M = 5, N = 1024:", round(4 * np.pi * np.sqrt(5 * 1024), 1))
print("4 pi sqrt(N) for N = 2^30:", f"{4 * np.pi * 2 ** 15:,.0f}", " ratio to N:", round(2 ** 30 / (4 * np.pi * 2 ** 15)))

# relative error: Brassard et al. state that about (1/eps) sqrt(N/M) evaluations give M to within eps M
print("approximate counting, N = 2^20, eps = 0.1: t needed for 90% within 10%")
N2 = 2 ** 20
for M in (100, 1000, 10000):
    for t in range(1, 20):
        est, p = merged(t, M / N2)
        if p[np.abs(est * N2 - M) <= 0.1 * M].sum() >= 0.9:
            break
    print(f"  M {M:6d}: t {t}, calls {2 ** t - 1:6d}, (1/eps) sqrt(N/M) = {10 * np.sqrt(N2 / M):7.0f}")
`;

const CHECK5 = `import numpy as np
from qiskit import QuantumCircuit, transpile
from qiskit.circuit.library import QFTGate
from qiskit_aer import AerSimulator

# Quantum counting with a real Grover operator: N = 16 items (4 qubits), marked items 3, 6 and 12, t = 6 counting qubits
n, t, marked = 4, 6, [3, 6, 12]

def grover_op():
    g = QuantumCircuit(n)
    for x in marked:                       # oracle: flip the sign of each marked basis state
        for q in range(n):
            if not (x >> q) & 1:
                g.x(q)
        g.h(n - 1); g.mcx(list(range(n - 1)), n - 1); g.h(n - 1)
        for q in range(n):
            if not (x >> q) & 1:
                g.x(q)
    g.h(range(n)); g.x(range(n))           # diffusion: reflect about the uniform state
    g.h(n - 1); g.mcx(list(range(n - 1)), n - 1); g.h(n - 1)
    g.x(range(n)); g.h(range(n))
    g.global_phase = np.pi                 # the gates above give -G; the sign matters once G is controlled
    return g.to_gate(label="G")

G = grover_op()
qc = QuantumCircuit(t + n, t)
sys = list(range(t, t + n))
qc.h(sys)
qc.h(range(t))
for j in range(t):                          # counting qubit j controls G^(2^j)
    for _ in range(2 ** j):
        qc.append(G.control(1), [j] + sys)
qc.append(QFTGate(t).inverse(), range(t))
qc.measure(range(t), range(t))

shots = 20000
sim = AerSimulator(seed_simulator=11)
counts = sim.run(transpile(qc, sim, optimization_level=0), shots=shots).result().get_counts()
Nc, N, M = 2 ** t, 2 ** n, len(marked)
freq = np.zeros(Nc)
for key, c in counts.items():
    freq[int(key, 2)] += c / shots
phi = np.arcsin(np.sqrt(M / N)) / np.pi
m = np.arange(Nc)
exact = np.zeros(Nc)
for f in (phi, 1 - phi):
    d = f - m / Nc
    exact += 0.5 * (np.sin(np.pi * Nc * d) / (Nc * np.sin(np.pi * d))) ** 2
top = np.argsort(freq)[::-1][:4]
for mm in top:
    print(f"outcome {mm:2d}: sampled {freq[mm]:.4f}  exact {exact[mm]:.4f}  count estimate {N * np.sin(np.pi * mm / Nc) ** 2:.3f}")
est = np.round(N * np.sin(np.pi * m / Nc) ** 2)
print("chance the rounded count is 3, sampled:", round(float(freq[est == M].sum()), 4), " exact:", round(float(exact[est == M].sum()), 4))
print("largest |sampled - exact| over all outcomes:", round(float(np.abs(freq - exact).max()), 4))
`;

export const guides: AmpGuide[] = [
  {
    slug: "what-is-amplitude-estimation",
    title: "What is quantum amplitude estimation?",
    summary: "Amplitude estimation finds the chance that a quantum circuit gives a particular answer, using far fewer runs than repeating the circuit and counting. It is a quadratic speedup over sampling.",
    minutes: 9,
    sections: [
      {
        h: "The problem",
        p: [
          "Many tasks reduce to the same question: a procedure produces a good result with some unknown chance a, and we want to know a. How likely is a random point to land inside a shape? What is the average payoff of a financial instrument? What fraction of items satisfy a test? The usual answer is Monte Carlo: run the procedure many times and count the successes. To get the error down to ε you need about 1/ε² runs, because the error of an average of S samples shrinks only like 1/√S.",
          "Amplitude estimation, from Brassard, Høyer, Mosca and Tapp (arXiv, May 2000), gets the error down to about 1/N using N applications of a quantum operator. Reaching error ε then takes about 1/ε runs instead of 1/ε². That is a quadratic speedup, the same size as the gain of Grover’s 1996 search, which needs O(√N) steps where a classical search must look at N/2 names on average, and for the same underlying reason.",
        ],
      },
      {
        h: "What the quantum circuit provides",
        p: [
          "Suppose a quantum circuit prepares a state in which a chosen marked part has total squared amplitude a. Measuring would give a marked outcome with chance a. We are not allowed to look inside the circuit, but we can run it, and its inverse, and we can mark the good outcomes with an oracle. From these ingredients you can build the Grover operator, a repeatable step that rotates the state through a fixed angle related to a.",
          "The key point is that the rotation angle encodes a. If we could measure that angle precisely we would know a precisely. Phase estimation is exactly the tool for measuring a rotation angle, so the full method is: build the Grover operator, run phase estimation on it, and convert the phase it reports into an estimate of a.",
        ],
        formula: ["a = sin²(θ),    the Grover operator rotates by 2θ,    its eigenvalues are e^(±2iθ)"],
      },
      {
        h: "What you get",
        list: [
          "An estimate ã = sin²(πm/2^t) of a, where m is the outcome of the counting register and t is the number of counting qubits.",
          "A guarantee: with chance at least 8/π² (about 81 percent), the error is at most 2π√(a(1−a))/2^t + π²/2^(2t). This is Theorem 12 of the paper, with M = 2^t.",
          "A cost of 2^t − 1 applications of the Grover operator. Each added counting qubit doubles the cost and roughly halves the error.",
        ],
        p: [
          "The lab checks all three. For a = 0.3 and t = 6, it needs 63 applications, the bound is 0.0474, and the exact chance of landing within the bound is 93.5 percent. The paper’s 81 percent is a floor, and the lab’s tests found it reached, but never undercut, for the values of a tried: the smallest chance it found across 8 sizes (t from 3 to 10) and 199 values of a was 81.06 percent, which equals 8/π² to four digits. The independent Python check finds the same minimum.",
        ],
      },
      {
        h: "What you do not get",
        p: [
          "Amplitude estimation is not free. The circuit that prepares the state, the oracle, and their inverses all have to be run coherently, many times in one deep circuit. The cost counts those applications and does not include the cost of building each. A classical sample, by contrast, is a short circuit run many times, and the shallow circuits suit today’s noisy machines better. The speedup in the number of calls comes with a much greater demand on circuit depth, so the method is aimed at fault-tolerant machines, and the variants that avoid the counting register try to ease that demand.",
          "It also needs a state-preparation circuit that is cheaper than the problem it is meant to speed up. The gain is quadratic in the number of runs, so if each run is very expensive, the saving can still be large, but if building the circuit coherently is hard, it can vanish.",
        ],
        callout: "Amplitude estimation turns a rotation angle into a number. The rotation comes from Grover’s operator, and the reading comes from phase estimation.",
      },
    ],
    tryIt: [
      { label: "Lab, Estimate an amplitude tab: move a and t and watch the two peaks", href: "/amplitude-estimation-lab" },
      { label: "Algorithm page: Quantum amplitude estimation", href: "/algorithms/quantum-amplitude-estimation" },
      { label: "Lesson: Quantum amplitude estimation explained", href: "/learn/quantum-amplitude-estimation-explained" },
    ],
    faq: [
      { q: "What is the speedup?", a: "Error of about 1/N for N applications of the Grover operator, against 1/√N for N classical samples. Reaching a target error ε takes about 1/ε runs against 1/ε²." },
      { q: "Is it faster on today’s hardware?", a: "Not in practice. It needs deep coherent circuits that current noisy devices cannot run reliably. Variants aim to reduce the depth." },
      { q: "Who invented it?", a: "Brassard, Høyer, Mosca and Tapp, in a paper posted to arXiv on 15 May 2000. The arXiv page lists a journal DOI, 10.1090/conm/305/05215." },
    ],
    related: ["the-grover-operator-as-a-rotation", "amplitude-estimation-circuit-and-distribution", "accuracy-and-the-quadratic-speedup"],
  },
  {
    slug: "the-grover-operator-as-a-rotation",
    title: "The Grover operator as a rotation",
    summary: "Each Grover iteration rotates the state by a fixed angle 2θ in a two-dimensional plane. Seeing this one picture explains search, counting and amplitude estimation.",
    minutes: 9,
    sections: [
      {
        h: "Two directions are enough",
        p: [
          "Start with N items, M of them marked. The uniform superposition over all items can be split into two parts: an equal superposition of the marked items, call it the good state, and an equal superposition of the unmarked ones, the bad state. Both are unit vectors, and they are perpendicular. The uniform state is a combination of the two: cos θ of the bad state plus sin θ of the good one, with sin²θ = M/N.",
          "So the whole state of the search lives in a flat plane with two axes, bad and good, and the starting state is a point at angle θ from the bad axis. The chance of finding a marked item is the squared length of the good component, sin²θ, which is M/N as expected.",
        ],
      },
      {
        h: "One iteration is a rotation by 2θ",
        p: [
          "A Grover iteration has two steps. First the oracle flips the sign of the good component, a reflection across the bad axis. Second the diffusion step reflects the state about the starting vector. Two reflections in a plane make a rotation, through twice the angle between the two mirror lines. The mirror lines are the bad axis and the starting state, which are θ apart, so the rotation is by 2θ.",
          "After k iterations the state is at angle (2k + 1)θ from the bad axis, and the chance of a marked result is sin²((2k + 1)θ). The best k is where the angle comes closest to 90 degrees, which is about π/(4θ) − ½ iterations. For one marked item among a million, θ is about 0.001 radians, and the best k is about 785. A full simulation of all 1,024 amplitudes in the Python check agrees with sin²((2k + 1)θ) to 9 × 10⁻¹⁵ for k up to 39.",
        ],
        formula: ["after k iterations:   angle = (2k + 1)θ,    P(marked) = sin²((2k + 1)θ)"],
      },
      {
        h: "The numbers for 1,024 items",
        p: [
          "The table lists four cases. With one marked item the angle θ is 1.79 degrees and the best k is 25, giving 99.95 percent. With 64 marked items θ is about 14.5 degrees and the best k is 3, giving 96.1 percent. The last column shows the cost of not knowing when to stop: three iterations past the best, the 64-item search falls to 2 percent, and the 16-item search to 47.5 percent. The rotation overshoots the good axis and turns away.",
        ],
        table: "grover",
      },
      {
        h: "Eigenvalues: why phase estimation can read the angle",
        p: [
          "A rotation by 2θ in a plane has two eigenvectors, which are complex combinations of the bad and good states, and eigenvalues e^(2iθ) and e^(−2iθ). The starting state is an equal-weight mix of the two eigenvectors. If we run phase estimation on the Grover operator with the starting state as input, we measure one of the two phases, ±θ/π (taking a full turn as 1), each with chance one half.",
          "That is the link to amplitude estimation. The counting register will show θ/π or 1 − θ/π, which are mirror images of one another around 0.5, and either one converts to the same a = sin²θ. This is why the lab’s outcome plots have two symmetric peaks at m and N − m.",
        ],
      },
      {
        h: "Why knowing M matters",
        p: [
          "If M is unknown, the best iteration count is unknown. Too few iterations leave the chance low, and too many overshoot. There are ways to search without knowing M, but a direct count of M is the cleanest. That is quantum counting, which is amplitude estimation applied to the fraction M/N. A later guide covers it.",
        ],
        callout: "Grover search, counting and amplitude estimation are three uses of the same rotation. Search applies it, counting and estimation measure it.",
      },
    ],
    tryIt: [
      { label: "Lab, Grover rotation tab: slide k past the best value and watch the chance fall", href: "/amplitude-estimation-lab" },
      { label: "Grover Builder: the geometry of Grover", href: "/grovers-builder/the-geometry-of-grover" },
      { label: "Grover Builder: how many iterations", href: "/grovers-builder/how-many-iterations" },
    ],
    faq: [
      { q: "Why two reflections make a rotation?", a: "In a plane, reflecting across one line and then another rotates by twice the angle between the lines." },
      { q: "What if half the items are marked?", a: "Then θ is 45 degrees and the chance is 50 percent after zero iterations and 50 percent after one, so iterating cannot improve it. When a large fraction of items is marked, plain random sampling is already as good, which is why Grover search is aimed at small M/N." },
      { q: "Does the picture hold for any starting state?", a: "Yes, for any state preparation circuit. The plane is spanned by the good and bad parts of that state. The lab uses a uniform start for simplicity." },
    ],
    related: ["what-is-amplitude-estimation", "amplitude-estimation-circuit-and-distribution", "quantum-counting-explained"],
  },
  {
    slug: "amplitude-estimation-circuit-and-distribution",
    title: "The amplitude estimation circuit and its outcome distribution",
    summary: "Phase estimation on the Grover operator gives a closed-form distribution over counting outcomes. See the circuit, the two mirror-image peaks, and why a grid-aligned amplitude is read exactly.",
    minutes: 10,
    sections: [
      {
        h: "The circuit",
        list: [
          "Prepare t counting qubits in |0…0⟩ and the system register in the starting state, the state whose marked part has chance a.",
          "Apply a Hadamard to each counting qubit.",
          "For counting qubit j apply a controlled Grover operator raised to the power 2^j. The most significant counting qubit controls the largest power, 2^(t−1).",
          "Apply the inverse quantum Fourier transform to the counting register.",
          "Measure the counting register and get m. The estimate is sin²(πm/2^t).",
        ],
        p: [
          "This is phase estimation with the Grover operator as the unitary. The lab simulates it exactly: the system is the two-dimensional plane of the previous guide, each controlled power is a rotation by 2θ·2^j on that plane, and the inverse QFT is the exact circuit from the QFT lab. The same code gives the plots here, and the lab compares it with the closed form to a difference below 1e-12.",
        ],
      },
      {
        h: "The closed form",
        p: [
          "The starting state is an equal-weight mixture of the two Grover eigenvectors, with phases φ = θ/π and 1 − φ. Phase estimation on one eigenvector with phase φ gives outcome m with chance sin²(πNδ)/(N·sin πδ)², where δ = φ − m/N and N = 2^t. For our start state the two cases add with weight one half each:",
        ],
        formula: ["P(m)  =  ½ · P_φ(m)  +  ½ · P_(1−φ)(m),      φ = θ/π,   N = 2^t"],
      },
      {
        h: "Two peaks, one estimate",
        p: [
          "Because 1 − φ corresponds to N − m on the grid, the distribution is symmetric: P(m) = P(N − m). The estimate sin²(πm/N) is the same for m and N − m, because sin(π − x) = sin x. The lab merges the two outcomes in its estimate table. For a = 0.3 and t = 6, the best outcomes are m = 12 and m = 52, each with chance 44.25 percent, and the merged estimate 0.30866 has chance 88.49 percent.",
          "A separate NumPy program, using a different method (an explicit sum over the counting index and a matrix inverse Fourier transform), gives the same 44.25 percent for each of the two outcomes, and agrees with the closed form to 7 × 10⁻¹⁵ across 42 other cases, so the lab’s circuit and closed form are confirmed independently.",
        ],
      },
      {
        h: "When a sits on the grid",
        p: [
          "If a = sin²(πm/N) for a whole number m, then φ is exactly m/N or its mirror image, and phase estimation returns it with certainty. The estimate is exact with chance 100 percent. The table shows four such values for t = 5. The exactly representable values of a bunch up near a = 0 and a = 1 and are furthest apart near a = 0.5, because sin² is flat near its ends and steepest in the middle.",
        ],
        table: "grid",
      },
      {
        h: "When a is off the grid",
        p: [
          "For a generic a the estimate is random, with the most likely outcomes clustered around the nearest grid points. The lab’s Estimate tab lists the six likeliest. The width of the cluster shrinks as t grows, so more counting qubits narrow the distribution. The expected error is not a smooth function of t: it depends on how close a sits to a grid point at that size. For a = 0.3 it is 1.05e-2 at t = 4, 1.32e-2 at t = 5 and 1.86e-2 at t = 6, rising a little before falling to 7.4e-3 at t = 8 and 3.5e-4 at t = 10. The bound gives the guarantee, and the actual numbers fluctuate within it.",
        ],
        table: "estimate",
      },
      {
        h: "Reading a result in practice",
        list: [
          "Take the most frequent outcome m from repeated runs and compute sin²(πm/2^t).",
          "Repeat the whole estimation a few times and take the median, which pushes the success chance from 81 percent towards 1.",
          "Do not use m/2^t as the estimate. It is an angle fraction, and the amplitude estimate is a sine squared of it.",
        ],
        callout: "The circuit is phase estimation. The distribution has two mirror peaks, and the estimate is a sine squared of the peak position.",
      },
    ],
    tryIt: [
      { label: "Lab, Estimate an amplitude tab: set t = 6 and a = 0.3, then compare with the NumPy guide", href: "/amplitude-estimation-lab" },
      { label: "QFT and Phase Estimation Lab: the phase estimation behind this circuit", href: "/qft-phase-estimation-lab" },
    ],
    faq: [
      { q: "Why does the estimate use a sine squared?", a: "The Grover operator rotates by 2θ with a = sin²θ. Phase estimation gives θ/π, and a is recovered as sin² of π times that fraction." },
      { q: "Why two peaks?", a: "The start state is a mix of two eigenvectors with phases θ/π and 1 − θ/π. Each is read with equal chance, and both give the same a." },
      { q: "Is the 8/π² guarantee tight?", a: "In the lab’s tests the smallest chance within the bound, over 8 register sizes and 199 values of a, equals 8/π² to four digits, so yes for some values of a." },
    ],
    related: ["the-grover-operator-as-a-rotation", "accuracy-and-the-quadratic-speedup", "run-amplitude-estimation-in-code"],
  },
  {
    slug: "accuracy-and-the-quadratic-speedup",
    title: "Accuracy and the quadratic speedup, measured",
    summary: "Error 1/N against error 1/√N sounds clean. Here are the exact numbers, the averaging that makes the comparison fair, and the point where the quantum method starts to win.",
    minutes: 9,
    sections: [
      {
        h: "What a fair comparison needs",
        p: [
          "The quantum error depends on how the true amplitude a falls relative to the grid of possible estimates, so a plot for one value of a jumps up and down. For a = 0.3 the expected error is 1.32e-2 at 31 calls, then 2.34e-2 at 127 calls, which looks like getting worse with more calls. It is not. At a different a the pattern would shift.",
          "To remove this noise the lab averages the exact expected error over 40 values of a spread evenly between 0.02 and 0.98. The classical comparison is a sample mean of S Bernoulli draws, with S equal to the number of Grover calls, and its error is also computed exactly from the binomial distribution, with no normal approximation.",
        ],
      },
      {
        h: "The numbers",
        p: [
          "The table lists the averaged errors. With 3 calls the two methods are the same. At 15 calls the quantum error is 0.069 against 0.084. At 63 calls it is 0.024 against 0.041. At 1,023 calls it is 0.0023 against 0.0101, a factor of 4.4 in favour of the quantum method.",
        ],
        table: "compare",
      },
      {
        h: "The slopes",
        p: [
          "Fit a line to log error against log calls. The classical error falls with a slope of −0.50, which is the 1/√S law. The quantum error falls with a slope of −0.79 over this range. It is steeper than the classical one, but not yet the −1 of the ideal 1/N law. The small sizes pull it down: fitted over the last four points only, t from 7 to 10, the Python check finds a slope of −0.95, close to −1.",
          "The ratio of the two errors therefore grows, from 1 at 3 calls to 4.4 at 1,023, with a dip from 1.7 to 1.5 between 63 and 127 calls, and on the 1/N against 1/√N laws it should keep growing like the square root of the number of calls. Larger sizes were not computed for this page.",
        ],
      },
      {
        h: "The cost side",
        list: [
          "A Grover call is a full coherent block: oracle, state preparation and their inverses, and in amplitude estimation it must be controlled by a counting qubit. The count of calls treats it as one unit, but the circuit is much bigger than a single classical sample.",
          "Depth matters. 1,023 calls in one coherent circuit is a very deep circuit. A classical sampler runs 1,023 independent short circuits, which can run in parallel and tolerate noise easily.",
          "Because of the depth, practical proposals use fault-tolerant machines, or variants that spread the work over shorter circuits at some cost in total calls.",
        ],
        p: ["So the quadratic speedup is real in the sense the table measures, and it is a statement about the number of calls. Whether it gives a practical advantage depends on how expensive a coherent call is, and on how that compares with the best classical alternative, which may not be plain sampling."],
      },
      {
        h: "Variance reduction on the classical side",
        p: [
          "Montanaro writes the classical cost of estimating a mean as O(σ²/ε²) samples for a quantity with variance at most σ², and notes that this scaling is asymptotically optimal in σ and ε. His quantum algorithm uses the subroutine Õ(σ/ε) times. Classical variance reduction methods, such as importance sampling, work by making σ smaller for a particular problem, and a smaller σ helps the quantum method too. An honest comparison has to use the best classical σ for the problem. The lab compares only with plain sampling of a 0 or 1 outcome, because that is the baseline for which the clean theory holds.",
        ],
        callout: "The speedup is quadratic in calls: error 1/N against 1/√N. It begins at about 15 calls and reaches a factor of 4 at 1,000 in this measurement.",
      },
    ],
    tryIt: [
      { label: "Lab, Against sampling tab: slide t and read the ratio", href: "/amplitude-estimation-lab" },
      { label: "Algorithm page: Quantum Monte Carlo integration", href: "/algorithms/quantum-monte-carlo-integration" },
    ],
    faq: [
      { q: "Why does the quantum error not fall smoothly?", a: "It depends on the distance from a to the nearest grid point of the estimator, which changes with every t. Averaging over a smooths it." },
      { q: "Is plain sampling the right classical baseline?", a: "It is the standard theory baseline. Practical classical methods use variance reduction that can beat it, so real comparisons are harder." },
      { q: "Does the slope reach −1?", a: "In theory the bound scales as 1/N. In this measurement over t from 2 to 10 the fitted slope is −0.79 and rising in magnitude." },
    ],
    related: ["amplitude-estimation-circuit-and-distribution", "where-amplitude-estimation-is-used", "amplitude-estimation-without-counting-qubits"],
  },
  {
    slug: "quantum-counting-explained",
    title: "Quantum counting explained",
    summary: "Counting how many items satisfy a test is amplitude estimation applied to M/N. See how many counting qubits give the exact count, and how the cost compares with scanning.",
    minutes: 9,
    sections: [
      {
        h: "Counting as estimation",
        p: [
          "In a search problem with N items and an oracle that marks M of them, the fraction of marked items is a = M/N. Amplitude estimation, run on the uniform superposition with the Grover operator, estimates a. Multiply by N and you have an estimate of M. This is quantum counting, and the amplitude estimation paper of Brassard, Høyer, Mosca and Tapp states counting results in its introduction.",
          "The estimate of M is N·sin²(πm/2^t), where m is the counting outcome. Since M is a whole number, the aim is usually to round the estimate and get M exactly.",
        ],
        formula: ["M̃ = N · sin²(π m / 2^t)"],
      },
      {
        h: "How good can an exact count be?",
        p: [
          "The error bound for a, multiplied by N, gives a bound on M̃: about 2π√(M(N − M))/2^t + π²N/2^(2t). To make the error less than one half, so that rounding returns M, you need 2^t of about 4π√(MN). For N = 1,024 and M = 5, that is about 4π × 71.6 ≈ 900, so t = 10 is needed, matching the lab’s 90 percent column.",
          "The table gives the lab’s own search: the fewest counting qubits for which the chance of an exact count reaches 50 percent and 90 percent, for four values of M on 1,024 items. For M = 1, 7 qubits (127 calls) already gives an exact count half of the time, and 9 qubits (511 calls) gives it 90 percent of the time. For M = 100 you need 13 qubits (8,191 calls) for 90 percent.",
        ],
        table: "count",
      },
      {
        h: "The honest cost comparison",
        p: [
          "A classical scan over 1,024 items makes 1,024 oracle calls and counts exactly. The quantum count above takes 511 calls for M = 1, 1,023 for M = 5, 511 for M = 20 at the 90 percent level, and 8,191 for M = 100. So at N = 1,024 and the 90 percent level, quantum counting beats the scan for M = 1 and M = 20 (511 calls each), ties it at M = 5 (1,023 calls), and loses at M = 100 (8,191 calls).",
          "The scaling is what favours quantum counting: the cost grows like √(NM) against N for a scan. When N is large and M is small, the ratio becomes large. For N = 2^30 and M = 1, the quantum cost is about 4π × 2^15 ≈ 400,000 calls against a billion, a factor of about 2,600. This is this page’s own arithmetic from the formula (4π × 2^15 = 411,775), not a simulation. The constant 4π is why the scan wins at small N. Brassard and co-authors state the exact-count cost without prior knowledge of M as proportional to √(M(N − M)) for 0 < M < N.",
        ],
      },
      {
        h: "Approximate counting is cheaper",
        p: [
          "Often a rough count is enough: is M about 100 or about 10,000? Then 2^t only has to be large enough to resolve the answer to a relative accuracy, and the cost drops. Brassard and co-authors state that about (1/ε)√(N/M) evaluations give a result likely to be within εM of the correct answer, which for large M is much smaller than the exact-count cost. The Python check tries it on 2^20 items with ε = 0.1 and a 90 percent target: 16,383 calls for M = 100, 511 for M = 1,000 and 31 for M = 10,000. The order matches the formula, and the exact number jumps with where M/N falls on the grid. The lab’s Counting tab lets you try small t to see the spread of M̃.",
        ],
      },
      {
        h: "Why counting matters for search",
        p: [
          "Grover search needs the number of iterations to be right, and that depends on M. Counting first gives M, and then search runs for the right number of iterations. Counting to relative accuracy first costs about √(N/M) calls up to a constant, which is the same order as the search itself, so it does not change the order of the total.",
          "Counting also has uses on its own: deciding whether a solution exists at all (M = 0 against M > 0), or measuring how many solutions there are for the purpose of sampling uniformly from them.",
        ],
        callout: "Counting is the same circuit as amplitude estimation with a = M/N. The exact count needs about 4π√(NM) calls, which only beats a scan when N is large and M is small.",
      },
    ],
    tryIt: [
      { label: "Lab, Quantum counting tab: set M = 5 and raise t until the count is exact", href: "/amplitude-estimation-lab" },
      { label: "Algorithm page: Quantum counting", href: "/algorithms/quantum-counting" },
      { label: "Grover Builder: multiple solutions", href: "/grovers-builder/multiple-solutions" },
    ],
    faq: [
      { q: "Why does an exact count cost so much?", a: "The estimate must be accurate to better than one item out of N, which needs a fine grid of 2^t of order √(NM)." },
      { q: "Can counting say whether M = 0?", a: "Yes. With M = 0 the Grover operator does nothing and the estimate is a = 0. The lab’s counting tab starts at M = 1." },
      { q: "Is the count always right after rounding?", a: "No. The lab shows the chance. It is 57.7 percent for M = 5, N = 1,024 and t = 9, and rises with t." },
    ],
    related: ["the-grover-operator-as-a-rotation", "amplitude-estimation-circuit-and-distribution", "where-amplitude-estimation-is-used"],
  },
  {
    slug: "where-amplitude-estimation-is-used",
    title: "Where amplitude estimation is used",
    summary: "Monte Carlo estimates, option pricing, risk measures and counting are the main proposed uses. This guide separates what is established from what is hoped.",
    minutes: 8,
    sections: [
      {
        h: "Monte Carlo and mean estimation",
        p: [
          "Many numbers are averages of a function over random inputs. Write the function as a quantum circuit that loads the value into the amplitude of one qubit. Then the probability of measuring that qubit as 1 is the mean, and amplitude estimation estimates it with 1/N error for N calls instead of 1/√N. Montanaro’s paper (arXiv:1504.06987) generalises this: for any randomised or quantum subroutine whose output has variance at most σ², his algorithm estimates the mean to additive error ε with 99 percent success using the subroutine Õ(σ/ε) times, against O(σ²/ε²) classical samples. The tilde hides logarithmic factors, and the paper calls the result optimal up to those factors.",
        ],
      },
      {
        h: "Finance",
        p: [
          "The best-known application area is pricing derivatives and measuring risk. The payoff of an option is an average over random paths of a price, and a risk measure such as value at risk is a quantile of a distribution. Rebentrost, Gupt and Bromley (2018) set out how to price European and Asian options this way and state the aim of improving the dependence on the error from ε² to ε, a quadratic speedup. Their evidence is classical numerical calculation, and they describe the work as a starting point.",
          "The caveats are substantial. The circuit that loads the model and computes the payoff coherently must be reversible and efficient, which is far more work than evaluating it once classically. Chakrabarti and co-authors (2020) estimated that benchmark derivatives would need about 8,000 logical qubits and a T-depth of 54 million, executed in the order of a second, for a valuable quantum advantage. Logical qubits are error-corrected qubits, which no current device provides at that scale. The hype-cycle page on quantum finance on this site discusses the state of the field. Classical methods, including variance reduction and fast approximations, keep improving, and any real advantage is the difference between the two.",
        ],
      },
      {
        h: "Counting and decision problems",
        list: [
          "Counting the solutions of a constraint problem, or the number of satisfying assignments, up to a relative error, using amplitude estimation on a search space. This gives a quadratic gain over classical enumeration, and is of limited use because the cost stays exponential in the problem size.",
          "Estimating overlaps and expectation values in simulation and machine learning routines, as a subroutine for algorithms with a quadratic gain from the same source.",
          "Quantum counting inside search algorithms, to choose the number of Grover iterations.",
        ],
      },
      {
        h: "What is established and what is not",
        list: [
          "Established: the algorithm, the error bound and the quadratic reduction in the number of calls. The lab verifies the bound and measures the speedup in calls.",
          "Open: for each application, whether the coherent version of the classical routine can be made cheap enough that the quadratic gain survives, and whether practical classical methods already close the gap.",
          "Hardware: no device today runs amplitude estimation at an accuracy where it would beat classical sampling. The demonstrations are small proofs of principle.",
        ],
        p: ["This page does not predict when or whether a practical advantage will arrive, and the hype-cycle pages give a more cautious account."],
        callout: "Amplitude estimation is a clean quadratic speedup in calls. Whether it gives a practical advantage in a given application depends on the cost of the coherent circuit.",
      },
    ],
    tryIt: [
      { label: "Hype cycle: quantum finance and optimisation", href: "/hype-cycle#quantum-finance-optimization" },
      { label: "Industry: finance", href: "/industries/finance" },
      { label: "Algorithm page: Quantum Monte Carlo integration", href: "/algorithms/quantum-monte-carlo-integration" },
    ],
    faq: [
      { q: "Is option pricing on a quantum computer possible today?", a: "Only as small demonstrations. A useful speedup needs fault-tolerant hardware and efficient coherent circuits for the price model." },
      { q: "Does the speedup depend on the problem?", a: "The reduction in calls is quadratic for any mean with bounded variance. The practical gain depends on the cost of each call." },
      { q: "Could classical methods close the gap?", a: "Possibly. Classical variance reduction and fast approximation methods improve all the time, and they should be the baseline for any claim." },
    ],
    related: ["accuracy-and-the-quadratic-speedup", "quantum-counting-explained", "amplitude-estimation-without-counting-qubits"],
  },
  {
    slug: "amplitude-estimation-without-counting-qubits",
    title: "Amplitude estimation without counting qubits",
    summary: "The standard circuit needs many counting qubits and one very deep circuit. Variants measure Grover iterates of increasing length and fit the result, trading depth for extra runs.",
    minutes: 8,
    sections: [
      {
        h: "What is hard about the standard circuit",
        p: [
          "The standard method needs t counting qubits and a controlled version of the Grover operator raised to powers up to 2^(t−1). Controlled operations are costly, and the deepest block, a power of 2^(t−1) iterations, is one very long coherent circuit. On noisy hardware this is the part that fails first.",
          "Several variants avoid the counting register. The statements in this guide come from the two papers in the reference list, by Suzuki and co-authors and by Grinko and co-authors.",
        ],
      },
      {
        h: "The key observation",
        p: [
          "After k Grover iterations the chance of measuring the good state is sin²((2k + 1)θ). This is a function of θ that oscillates faster as k grows. If you run the circuit with k iterations and measure, you get a coin flip with that chance. A small number of runs at several values of k gives information about θ, and the information from large k is finer, in the same way that a longer pendulum swing gives a finer measure of its period.",
          "You can see the shape of this in the lab’s Grover rotation tab: the table of chances by iteration is exactly this oscillation.",
        ],
      },
      {
        h: "Two kinds of variant",
        list: [
          "Maximum-likelihood methods choose a schedule of iteration counts, run each a number of times, and find the θ that makes the observed counts most likely. Suzuki, Uno, Raymond, Tanaka, Onodera and Yamamoto (arXiv:1904.10246) use two schedules: a linear one, 1, 2, 3 and so on, and an exponential one, 0 then powers of two. They avoid controlled operations and the inverse Fourier transform, and report that the method nearly achieves the optimal quantum speedup in numerical simulations.",
          "Iterative methods choose the next number of iterations based on what has been seen so far and narrow a confidence interval for θ step by step. Grinko, Gacon, Zoufal and Woerner (arXiv:1912.05559) give such a method, iterative amplitude estimation, with a proven bound on the number of oracle calls of order (1/ε) log((2/α) log₂(π/(4ε))), where α is the allowed failure chance.",
        ],
        p: [
          "Both use circuits that are no deeper than the largest Grover power, without any counting qubits or inverse Fourier transform, so the circuits are smaller and need fewer qubits. They were designed with noisy hardware in mind.",
        ],
      },
      {
        h: "What they give up",
        list: [
          "The guarantees differ. Grinko and co-authors note that the maximum-likelihood paper gives only a lower bound on the error, not an upper bound. Their own bound has a constant of 50 in its proven version and 14 in a version that rests on numerical calculation, and in their tests the method used about 2/ε and 0.8/ε oracle calls on average for the two versions.",
          "They use many repetitions of each circuit, so the total run time is larger even though each circuit is shorter. The iterative method also has to run its steps one after another, while the maximum-likelihood schedule can run its circuits in parallel, a point Grinko and co-authors make.",
          "On a noisy device, deep circuits also lose the oscillation, so the useful depth is limited by noise, and the achievable accuracy is limited with it.",
        ],
        p: ["The lab does not simulate these variants. It simulates the standard circuit, which has the cleanest theory and an exact closed form to check against."],
        callout: "The counting register is not essential. The information is in how the success chance oscillates with the number of Grover iterations, and it can be read more cheaply at the cost of more runs.",
      },
    ],
    tryIt: [
      { label: "Lab, Grover rotation tab: the oscillation of success chance with k", href: "/amplitude-estimation-lab" },
      { label: "Quantum Noise Lab: why deep circuits lose their oscillations", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Do the variants keep the quadratic speedup?", a: "Iterative amplitude estimation has a proof of 1/ε scaling up to a double-logarithmic factor. The maximum-likelihood method reports near-optimal scaling from numerical simulation." },
      { q: "Why would anyone use the standard circuit?", a: "It has a simple analysis and a clean guarantee. It is the reference against which variants are compared." },
      { q: "Is the oscillation visible in the lab?", a: "Yes. The table of success chance against iteration count in the Grover rotation tab is that oscillation." },
    ],
    related: ["accuracy-and-the-quadratic-speedup", "the-grover-operator-as-a-rotation", "where-amplitude-estimation-is-used"],
  },
  {
    slug: "run-amplitude-estimation-in-code",
    title: "Run amplitude estimation in code",
    summary: "A short NumPy program that reproduces the lab’s outcome distribution for a = 0.3 and t = 6 without any quantum library, and the mistakes that give a wrong peak.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds the Grover rotation as a 2 × 2 matrix, forms the state after the Hadamards and controlled powers as a sum over the counting index k of |k⟩ times G^k applied to the starting vector, then applies the inverse Fourier transform on the counting index and takes the squared sizes. No quantum library is needed.",
        ],
        code: [{ title: "amplitude_estimation.py", code: DEMO, note: "Output when run for this page on 14 December 2026 (Python 3.13, NumPy):\ntotal chance: 1.0\nbest outcomes: 12 52 chance each: 0.4425\nestimate sin^2(pi m / N): 0.30866\ntrue a: 0.3  grover calls: 63\nchance within textbook bound: 0.9348" }],
        callout: "The lab gives the same 88.49 percent for the merged estimate and 93.48 percent within the bound for a = 0.3 and t = 6.",
      },
      {
        h: "Reading the output",
        list: [
          "The total chance is 1, so the evolution is unitary and the indexing is right.",
          "Two outcomes tie for the top: 12 and 52 = 64 − 12. The code prints both. Each has 44.25 percent, and together they give the lab’s 88.49 percent.",
          "The estimate 0.30866 is sin² of π × 12/64. It is not 12/64 = 0.1875, a common slip.",
          "The chance within the bound, 93.48 percent, is above the 81.06 percent guarantee.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Using the angle θ instead of 2θ in the rotation matrix. The Grover operator rotates by 2θ, and using θ shifts the peak to half the right place.",
          "Putting the powers in the wrong order. Counting qubit j controls G^(2^j), and in the code above the whole sum over k handles this at once. If you build the circuit gate by gate, check the bit order.",
          "Taking a forward Fourier transform instead of the inverse. The peak then lands at N − m, which gives the same estimate here, but breaks other uses of the same code.",
          "Reporting m/N as the amplitude. It is an angle fraction. Use sin²(πm/N).",
          "Forgetting that the system start state is not |0⟩. It is the state prepared by the circuit under study, with a marked part of squared size a.",
          "Building the diffusion step from Hadamards, X gates and a multi-controlled Z, which gives the Grover operator times −1. The sign does not matter for search, but once the operator is controlled it shifts every phase by one half, and the peaks land at the wrong outcomes. The Qiskit check in the next guide hit exactly this and fixes it with a global phase of π.",
        ],
        p: [
          "To test a circuit made in a quantum library, compute its outcome distribution on a small number of counting qubits, and compare it with the NumPy result above. Differences larger than sampling noise point to a wrong bit order or a wrong angle. This check is cheap and catches most errors.",
        ],
        callout: "A dense NumPy reference takes a dozen lines. Compare any circuit against it before trusting its output.",
      },
    ],
    tryIt: [
      { label: "Lab: compare your output with the Estimate an amplitude tab", href: "/amplitude-estimation-lab" },
      { label: "Guide: Check amplitude estimation in Python", href: "#check-amplitude-estimation-in-python" },
    ],
    faq: [
      { q: "Why does the code give two best outcomes?", a: "The start state mixes two eigenvectors with phases θ/π and 1 − θ/π, giving mirror-image peaks at m and N − m." },
      { q: "Does this scale to large t?", a: "The loop over k is linear in 2^t and each step is a 2 × 2 matrix product, so it works for t up to about 10 to 12, because the dense Fourier matrix has 4^t entries. The structure is simple enough that a closed form is far faster, which is what the lab uses." },
      { q: "Is this a quantum circuit?", a: "No. It is an exact classical calculation of what the circuit would output, which is what a simulator does and what a real device should match." },
    ],
    related: ["amplitude-estimation-circuit-and-distribution", "the-grover-operator-as-a-rotation", "check-amplitude-estimation-in-python"],
  },
  {
    slug: "check-amplitude-estimation-in-python",
    title: "Check amplitude estimation in Python",
    summary: "Five standalone programs recompute every table on this page with NumPy, SciPy and Qiskit: the Grover rotation, the outcome distribution and its error bound, the comparison with sampling, quantum counting, and a real counting circuit on 16 items.",
    minutes: 12,
    sections: [
      {
        h: "Why a separate check",
        p: [
          "The lab runs TypeScript in the browser. These programs are written in Python, share no code with it and were each run for this page, with the printed output under each one. They ran with Python 3.13, NumPy, SciPy, Qiskit 2.6.3 and Qiskit Aer 0.18.4.",
          "Each one checks a different part of the method by a different route from the lab, so a mistake would have to be made twice, in two languages and two methods, to slip through.",
        ],
      },
      {
        h: "The Grover rotation",
        p: ["The first program prints the Grover table for 1,024 items, then simulates all 1,024 amplitudes through 40 iterations, with a sign-flip oracle and a reflection about the uniform state, and compares the chance of a marked result with sin²((2k + 1)θ). It also writes the operator as a 2 × 2 matrix on the good and bad directions and confirms that it rotates by exactly 2θ, with eigenvalue phases ±2θ."],
        code: [{ title: "Check 1: the Grover operator as a rotation", code: CHECK1, note: "Output when run for this page on 14 December 2026:\nM   theta(deg)  best k  P(best k)  P(best k + 3)\n1        1.791      25     99.95%     95.62%\n4        3.583      12     99.99%     87.06%\n16       7.181       6     99.66%     47.50%\n64      14.478       3     96.13%      2.04%\nlargest gap between statevector and sin^2((2k+1)theta), k = 0..39: 8.8e-15\nG in the (bad, good) plane: [[0.4, -0.916515], [0.916515, 0.4]]\nrotation angle / theta: 2.0\neigenvalue phases / pi: [-0.36901, 0.36901]  2 theta / pi: 0.36901" }],
      },
      {
        h: "The outcome distribution and the bound",
        p: [
          "The second program computes the distribution two ways, an explicit circuit state with a Fourier matrix and a closed form, and compares them. Then it reproduces the grid table, the table for a = 0.3 by number of counting qubits, and the search for the smallest chance within the bound.",
          "The smallest chance it finds is 0.8106, which is 8/π² to four digits, at t = 10 and a = 0.62. The lab finds the same value at a = 0.38, the mirror image, since the distribution for a and 1 − a is the same up to reflection.",
        ],
        code: [{ title: "Check 2: distribution, grid and bound", code: CHECK2, note: "Output when run for this page on 14 December 2026:\nlargest gap, explicit sum vs closed form (t 2..8, six a): 7.3e-15\nt = 6, a = 0.3: best outcomes 12 and 52, chance 0.4425 each, merged 0.8849, estimate 0.30866\nbound 0.0474, chance within bound 0.9348, Grover calls 63\ngrid values, t = 5:\n  m  1  a 0.009607  chance of exact estimate 1.000000\n  m  3  a 0.084265  chance of exact estimate 1.000000\n  m  7  a 0.402455  chance of exact estimate 1.000000\n  m 11  a 0.777785  chance of exact estimate 1.000000\na = 0.3 by t: calls, bound, chance within bound, expected error\n  t  3     7  5.14e-01   91.3%  2.17e-01\n  t  4    15  2.19e-01   99.7%  1.05e-02\n  t  5    31  9.96e-02   98.1%  1.32e-02\n  t  6    63  4.74e-02   93.5%  1.86e-02\n  t  7   127  2.31e-02   83.3%  2.34e-02\n  t  8   255  1.14e-02   91.0%  7.43e-03\n  t  9   511  5.66e-03   81.3%  8.07e-03\n  t 10  1023  2.82e-03   99.0%  3.45e-04\nsmallest chance within bound over t 3..10 and a = 0.005..0.995: 0.8106 at t, a = (10, 0.62); 8/pi^2 = 0.8106" }],
      },
      {
        h: "Against sampling",
        p: ["The third program averages the exact expected error of both methods over the same 40 values of a, using SciPy’s binomial distribution for the classical side, and fits the slopes. It also prints the slope over the last four sizes, −0.95, which shows the quantum curve bending towards −1."],
        code: [{ title: "Check 3: quantum against classical error", code: CHECK3, note: "Output when run for this page on 14 December 2026:\nt  calls   quantum   classical  ratio\n 2      3  1.98e-01  1.92e-01    1.0\n 3      7  1.18e-01  1.24e-01    1.1\n 4     15  6.86e-02  8.41e-02    1.2\n 5     31  4.04e-02  5.82e-02    1.4\n 6     63  2.36e-02  4.08e-02    1.7\n 7    127  1.86e-02  2.87e-02    1.5\n 8    255  5.16e-03  2.03e-02    3.9\n 9    511  3.77e-03  1.43e-02    3.8\n10   1023  2.31e-03  1.01e-02    4.4\nlog-log slope, quantum: -0.79\nlog-log slope, classical: -0.5\nslope over the last four points, quantum: -0.95\na = 0.3 alone, quantum error at 31 and 127 calls: 1.32e-02 2.34e-02" }],
      },
      {
        h: "Counting",
        p: ["The fourth program searches for the fewest counting qubits that give an exact count, reproduces the counting table and the 57.7 percent at t = 9, works out the large-N arithmetic, and tries approximate counting on 2^20 items."],
        code: [{ title: "Check 4: exact and approximate counting", code: CHECK4, note: "Output when run for this page on 14 December 2026:\nM   t(50%) calls  t(90%) calls  chance at the 90% t\n1       7    127      9    511    98.9%\n5       9    511     10   1023    92.7%\n20      9    511      9    511    92.9%\n100    11   2047     13   8191    95.1%\nM = 5, t = 9: chance of the exact count 0.577\n4 pi sqrt(M N) for M = 5, N = 1024: 899.2\n4 pi sqrt(N) for N = 2^30: 411,775  ratio to N: 2608\napproximate counting, N = 2^20, eps = 0.1: t needed for 90% within 10%\n  M    100: t 14, calls  16383, (1/eps) sqrt(N/M) =    1024\n  M   1000: t 9, calls    511, (1/eps) sqrt(N/M) =     324\n  M  10000: t 5, calls     31, (1/eps) sqrt(N/M) =     102" }],
      },
      {
        h: "A counting circuit in Qiskit",
        p: [
          "The fifth program builds the whole circuit from gates: 16 items on 4 qubits, an oracle that marks items 3, 6 and 12, the diffusion step, 6 counting qubits each controlling a power of the Grover operator, and the inverse Fourier transform. With 20,000 shots the two peaks land at outcomes 9 and 55, each with chance near 47.6 percent, and the rounded count is 3 in 95 percent of shots, matching the closed form to within sampling noise.",
          "The first version of this program put the peaks in the wrong place. The diffusion step built from gates gives the Grover operator times −1, a sign that is harmless in plain search but shifts every phase by one half once the operator is controlled. Adding a global phase of π fixed it. This is the kind of mistake a NumPy reference catches at once.",
        ],
        code: [{ title: "Check 5: quantum counting with Qiskit", code: CHECK5, note: "Output when run for this page on 14 December 2026:\noutcome  9: sampled 0.4799  exact 0.4756  count estimate 2.925\noutcome 55: sampled 0.4734  exact 0.4756  count estimate 2.925\noutcome 10: sampled 0.0103  exact 0.0094  count estimate 3.555\noutcome 54: sampled 0.0086  exact 0.0094  count estimate 3.555\nchance the rounded count is 3, sampled: 0.9533  exact: 0.9511\nlargest |sampled - exact| over all outcomes: 0.0043" }],
        callout: "Every number on this page is reproduced by these programs, and the Qiskit circuit shows that the closed form describes a real gate-level counting circuit.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Estimate and Counting tabs", href: "/amplitude-estimation-lab" },
      { label: "Guide: Run amplitude estimation in code", href: "#run-amplitude-estimation-in-code" },
    ],
    faq: [
      { q: "Which programs need Qiskit?", a: "Only the fifth. The others need NumPy, and the third also needs SciPy." },
      { q: "Why does the minimum within the bound sit at a different a in the lab?", a: "The lab scans a from low to high and keeps the first minimum, at 0.38. The Python check finds the same value at 0.62. The two are mirror images." },
      { q: "How long do they take?", a: "Each runs in a few seconds on a laptop. The Qiskit circuit has 10 qubits." },
    ],
    related: ["run-amplitude-estimation-in-code", "quantum-counting-explained", "what-the-papers-report-on-amplitude-estimation"],
  },
  {
    slug: "what-the-papers-report-on-amplitude-estimation",
    title: "What the papers report on amplitude estimation",
    summary: "What the opened sources say: Grover’s search, the amplitude estimation paper and its counting results, Montanaro’s Monte Carlo speedup, option pricing, a resource estimate for finance, and the two best-known variants without a counting register.",
    minutes: 10,
    sections: [
      {
        h: "Grover, 1996",
        p: ["Lov Grover’s paper, posted to arXiv on 31 May 1996, shows that a quantum computer can find a marked item among N in O(√N) steps, while any classical algorithm, deterministic or probabilistic, must look at a minimum of N/2 items. The rotation behind this search is the one amplitude estimation measures."],
      },
      {
        h: "Brassard, Høyer, Mosca and Tapp, 2000",
        list: [
          "Amplitude estimation (Theorem 12): after M iterations the estimate is within 2π√(a(1−a))/M + π²/M² of a with chance at least 8/π².",
          "Exact counting without prior knowledge of the number of solutions t: a number of evaluations proportional to √(t(N − t)) when 0 < t < N.",
          "Approximate counting: about √N evaluations give an estimate within about √t, and about (1/ε)√(N/t) evaluations give a result likely to be within εt.",
        ],
        p: ["The lab and the Python check confirm the first point numerically, including that the 8/π² floor is reached for some values of a."],
      },
      {
        h: "Montanaro, 2015",
        p: ["For a randomised or quantum subroutine whose output has variance at most σ², Montanaro’s algorithm estimates the mean to additive error ε with 99 percent success using the subroutine Õ(σ/ε) times. Classically, O(σ²/ε²) samples suffice, and the paper notes that this classical scaling is asymptotically optimal. The quantum result is optimal up to logarithmic factors."],
      },
      {
        h: "Finance",
        list: [
          "Rebentrost, Gupt and Bromley (2018) apply amplitude estimation to Monte Carlo pricing of European and Asian options, with the aim of improving the error dependence from ε² to ε. Their evidence is classical numerical calculation.",
          "Chakrabarti, Krishnakumar, Mazzola, Stamatopoulos, Woerner and Zeng (2020) give an upper bound on the resources for a valuable advantage: about 8,000 logical qubits and a T-depth of 54 million for their benchmark derivatives, executed in the order of a second.",
        ],
      },
      {
        h: "Variants without a counting register",
        list: [
          "Suzuki and co-authors: maximum-likelihood estimation over circuits with a linear or exponential schedule of Grover iterations, with no controlled operations and no Fourier transform. They report nearly the optimal quantum speedup in numerical simulations.",
          "Grinko and co-authors: iterative amplitude estimation with only Grover iterations, a proven query bound of order (1/ε) log((2/α) log₂(π/(4ε))) with a constant of 50, a numerically supported version with a constant of 14, and measured averages of about 2/ε and 0.8/ε.",
          "Grinko and co-authors also report that a variant by Aaronson and Rall with optimal proven scaling needed roughly 10⁸ times more queries than theirs on average, because of large constants.",
        ],
        callout: "The opened sources fix the bound and its 8/π² floor, the counting costs, the Õ(σ/ε) Monte Carlo speedup, the proposed finance uses with an 8,000-logical-qubit resource estimate, and the guarantees of the two main variants.",
      },
    ],
    tryIt: [
      { label: "Research: Brassard, Høyer, Mosca and Tapp", href: "/research/brassard-amplitude-amplification-estimation-2002" },
      { label: "Guide: Amplitude estimation without counting qubits", href: "#amplitude-estimation-without-counting-qubits" },
    ],
    faq: [
      { q: "Is the 8/π² figure a proof or a measurement?", a: "A proof, from Theorem 12 of the amplitude estimation paper. The lab measures that it is reached for some values of a." },
      { q: "Has any paper shown a practical advantage in finance?", a: "Not among the sources here. The resource estimate of Chakrabarti and co-authors is an upper bound on what an advantage would need, far beyond current hardware." },
      { q: "Which variant should I use?", a: "Grinko and co-authors found iterative and maximum-likelihood methods comparable in their tests, with the iterative one having a proven upper bound and the maximum-likelihood one being easier to run in parallel." },
    ],
    related: ["where-amplitude-estimation-is-used", "amplitude-estimation-without-counting-qubits", "what-is-amplitude-estimation"],
  },
];
