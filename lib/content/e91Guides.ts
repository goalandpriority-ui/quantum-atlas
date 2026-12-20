import type { Reference } from "@/lib/content/gatesGuide";

export const E91_REVIEWED = "14 December 2026";

export type ESection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "pairs" | "eve" | "rates" | "stats";
};

export type E91Guide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ESection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "A. K. Ekert, “Quantum cryptography based on Bell’s theorem”, Physical Review Letters 67, 661 (5 August 1991), abstract page", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.67.661", note: "Used for the title, date and citation of the proposal and for its abstract: key distribution built on Bohm’s version of the Einstein–Podolsky–Rosen experiment, with Bell’s theorem used to test for eavesdropping. The full paper is behind a paywall and was not opened." },
  { label: "N. Ilic, “The Ekert Protocol” (2007), student review", url: "https://www.ux1.eiu.edu/~nilic/Nina's-article.pdf", note: "Used for the three angles on each side (Alice 0°, 45°, 90°; Bob 45°, 90°, 135°), the form of S and its quantum value 2√2, as a secondary description of Ekert’s scheme." },
  { label: "C. H. Bennett, G. Brassard and N. D. Mermin, “Quantum cryptography without Bell’s theorem”, Physical Review Letters 68, 557 (1992), abstract page", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.68.557", note: "Used for the simpler entanglement-based scheme without a Bell test, its security against a fake source of pairs, and its equivalence to BB84." },
  { label: "P. W. Shor and J. Preskill, “Simple proof of security of the BB84 quantum key distribution protocol”, arXiv:quant-ph/0003004", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0003004", note: "Used for the code rate 1 − 2H(δ) and for the proof route: security of an entanglement-based protocol implies the security of BB84." },
  { label: "A. Acín, N. Brunner, N. Gisin, S. Massar, S. Pironio and V. Scarani, “Device-independent security of quantum cryptography against collective attacks”, arXiv:quant-ph/0702152", url: "https://ar5iv.arxiv.org/html/quant-ph/0702152", note: "Used for the definition of a collective attack, the relation S = 2√2(1 − 2Q) for a depolarised Φ+ pair, and the critical error rates of 11% (standard) and 7.1% (device-independent)." },
  { label: "S. Pironio, A. Acín, N. Brunner, N. Gisin, S. Massar and V. Scarani, “Device-independent quantum key distribution secure against collective attacks”, arXiv:0903.4460", url: "https://arxiv.org/pdf/0903.4460", note: "Used for the key-rate bound r ≥ 1 − h(Q) − h((1 + √((S/2)² − 1))/2) (Eq. 12), the 7.1% threshold, the open question about general attacks, and the detection efficiencies of 82.8% and 0.924." },
  { label: "N. Brunner, D. Cavalcanti, S. Pironio, V. Scarani and S. Wehner, “Bell nonlocality”, arXiv:1303.2849", url: "https://arxiv.org/pdf/1303.2849", note: "Used for Tsirelson’s bound S ≤ 2√2 as the maximum CHSH value of a quantum behaviour." },
  { label: "B. Hensen et al., “Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km”, arXiv:1508.05949", url: "https://ar5iv.arxiv.org/html/1508.05949", note: "Used for the 245 trials, S = 2.42 ± 0.20, p = 0.039 and the statement that the test addresses the detection and locality loopholes." },
  { label: "J. Yin et al., “Entanglement-based secure quantum cryptography over 1,120 kilometres”, Nature 582, 501–505 (2020)", url: "https://www.nature.com/articles/s41586-020-2401-y", note: "Used for the 1,120 km ground-station separation, the two Micius downlinks, the 4.5% error rate and the 0.12 bits per second finite secret-key rate." },
];

const DEMO = `import numpy as np
from math import pi, log2, sqrt

Z = np.array([[1, 0], [0, -1]]); X = np.array([[0, 1], [1, 0]]); I2 = np.eye(2)
def obs(t): return np.cos(t) * Z + np.sin(t) * X
def E(rho, a, b): return float(np.trace(rho @ np.kron(obs(a), obs(b))).real)

phi = np.array([1, 0, 0, 1]) / sqrt(2)
def werner(v): return v * np.outer(phi, phi) + (1 - v) * np.eye(4) / 4

A = [0, pi / 4, pi / 2]; B = [pi / 4, pi / 2, 3 * pi / 4]
def S(rho):
    return E(rho, A[0], B[0]) - E(rho, A[0], B[2]) + E(rho, A[2], B[0]) + E(rho, A[2], B[2])
def Q(rho):
    return ((1 - E(rho, A[1], B[0])) / 2 + (1 - E(rho, A[2], B[1])) / 2) / 2
def h(p): return 0.0 if p <= 0 or p >= 1 else -p * log2(p) - (1 - p) * log2(1 - p)

for v in (1.0, 0.9):
    r = werner(v)
    print("v", v, "S", round(S(r), 6), "2*sqrt2*v", round(2 * sqrt(2) * v, 6), "QBER", round(Q(r), 6))

# Eve measures Bob's qubit in the Z basis and resends
def collapse_bob(rho, t):
    out = np.zeros((4, 4))
    for s in (1, -1):
        P = np.kron(I2, (I2 + s * obs(t)) / 2)
        out = out + P @ rho @ P
    return out
e = collapse_bob(werner(1.0), 0.0)
print("full intercept in Z: S", round(S(e), 6), "QBER", round(Q(e), 6))

# key rates: 1 - 2h(Q), and the device-independent bound of Pironio et al. (2009), Eq. (12)
r = werner(0.95)
q, s = Q(r), S(r)
bb84 = max(0, 1 - 2 * h(q))
di = max(0, 1 - h(q) - h((1 + sqrt((s / 2) ** 2 - 1)) / 2))
print("v 0.95: QBER", round(q, 4), "S", round(s, 4), "1-2h(Q)", round(bb84, 4), "DI-style bound", round(di, 4))
`;

const CHECK1 = `import itertools
import numpy as np

Z = np.array([[1.0, 0.0], [0.0, -1.0]]); X = np.array([[0.0, 1.0], [1.0, 0.0]])
def obs(t):
    return np.cos(t) * Z + np.sin(t) * X
phi = np.array([1.0, 0.0, 0.0, 1.0]) / np.sqrt(2)
def werner(v):
    return v * np.outer(phi, phi) + (1 - v) * np.eye(4) / 4
def E(rho, a, b):
    return float(np.trace(rho @ np.kron(obs(a), obs(b))))

A = [0, 45, 90]; B = [45, 90, 135]
role = {(45, 45): "key", (90, 90): "key", (0, 45): "test", (0, 135): "test", (90, 45): "test", (90, 135): "test"}
print("Alice Bob  E(v=1)   E(v=0.9)  use")
for a in A:
    for b in B:
        print(f"{a:>5} {b:>3}  {E(werner(1), np.radians(a), np.radians(b)):7.4f}  {E(werner(0.9), np.radians(a), np.radians(b)):7.4f}   {role.get((a, b), 'discard')}")
print("key pairs 2/9 =", round(2 / 9, 4), " test pairs 4/9 =", round(4 / 9, 4), " discarded 3/9 =", round(3 / 9, 4))

def S(rho):
    r = np.radians
    return E(rho, r(0), r(45)) - E(rho, r(0), r(135)) + E(rho, r(90), r(45)) + E(rho, r(90), r(135))
def Q(rho):
    r = np.radians
    return ((1 - E(rho, r(45), r(45))) / 2 + (1 - E(rho, r(90), r(90))) / 2) / 2

for v in (0, 0.3, 1 / np.sqrt(2), 0.9, 1):
    print(f"v {v:.4f}: S {S(werner(v)):.4f} (2*sqrt(2)*v {2*np.sqrt(2)*v:.4f}), Q {Q(werner(v)):.4f} ((1-v)/2 {(1-v)/2:.4f})")

rng = np.random.default_rng(1)
gap = 0.0
for _ in range(20):
    a, b, v = rng.uniform(0, 2 * np.pi), rng.uniform(0, 2 * np.pi), rng.uniform(0, 1)
    gap = max(gap, abs(E(werner(v), a, b) - v * np.cos(a - b)))
print("20 random angle pairs and visibilities, largest |E - v cos(a - b)|:", f"{gap:.1e}")

vals = [a0 * b0 - a0 * b1 + a1 * b0 + a1 * b1 for a0, a1, b0, b1 in itertools.product((1, -1), repeat=4)]
print("16 stored-answer strategies give", sorted(set(vals)), "largest", max(vals))
`;

const CHECK2 = `import numpy as np

Z = np.array([[1.0, 0.0], [0.0, -1.0]]); X = np.array([[0.0, 1.0], [1.0, 0.0]]); I2 = np.eye(2)
def obs(t):
    return np.cos(t) * Z + np.sin(t) * X
phi = np.array([1.0, 0.0, 0.0, 1.0]) / np.sqrt(2)
bell = np.outer(phi, phi)
def E(rho, a, b):
    return float(np.trace(rho @ np.kron(obs(a), obs(b))))
r = np.radians
def S(rho):
    return E(rho, r(0), r(45)) - E(rho, r(0), r(135)) + E(rho, r(90), r(45)) + E(rho, r(90), r(135))
def Q(rho):
    return ((1 - E(rho, r(45), r(45))) / 2 + (1 - E(rho, r(90), r(90))) / 2) / 2

def intercept(rho, t):
    # Eve measures Bob's qubit along angle t and resends the state she found
    out = np.zeros((4, 4))
    for s in (1, -1):
        P = np.kron(I2, (I2 + s * obs(t)) / 2)
        out += P @ rho @ P
    return out

top = max(S(intercept(bell, k * np.pi / 1800)) for k in range(3600))
print("full intercept, 3,600 basis angles: largest S", round(top, 6), " sqrt(2) =", round(np.sqrt(2), 6))

s0 = S(bell)
for name, t in (("Z basis", 0.0), ("X basis", np.pi / 2), ("45 degree basis", np.pi / 4)):
    hit = intercept(bell, t)
    s1, q1 = S(hit), Q(hit)
    fc = (s0 - 2) / (s0 - s1)
    mix = lambda f: (1 - f) * bell + f * hit
    print(f"{name}: S(f=1) {s1:.4f}, Q(f=1) {100*q1:.2f}%, S = 2 at f = {fc:.4f}, Q there {100*Q(mix(fc)):.2f}%, at f = 0.5: S {S(mix(0.5)):.4f}, Q {100*Q(mix(0.5)):.2f}%")
mixz = 0.5 * (intercept(bell, 0) + intercept(bell, np.pi / 2))
print(f"Z or X at random: S(f=1) {S(mixz):.4f}, Q(f=1) {100*Q(mixz):.2f}%")
print("2 - sqrt(2) =", round(2 - np.sqrt(2), 4))

f = 0.37
hit = intercept(bell, 0)
lin = abs(S((1 - f) * bell + f * hit) - ((1 - f) * S(bell) + f * S(hit)))
print("linearity at f = 0.37, |S(mix) - mix of S|:", f"{lin:.1e}")

# a separable state cannot reach S > 2: check the attacked state has a positive partial transpose
pt = intercept(bell, 0).reshape(2, 2, 2, 2).transpose(0, 3, 2, 1).reshape(4, 4)
print("smallest eigenvalue of the partial transpose after a full Z intercept:", round(float(np.linalg.eigvalsh(pt).min()), 6))
print("same for the untouched pair:", round(float(np.linalg.eigvalsh(np.outer(phi, phi).reshape(2,2,2,2).transpose(0,3,2,1).reshape(4,4)).min()), 6))

# noise-only comparison: S = 2*sqrt(2)*(1 - 2Q)
for q in (0.1875, 0.0625):
    print(f"a white-noise source with Q {100*q:.2f}% would have S {2*np.sqrt(2)*(1-2*q):.4f}")
`;

const CHECK3 = `import math
from scipy.optimize import brentq

def h(p):
    return 0.0 if p <= 0 or p >= 1 else -p * math.log2(p) - (1 - p) * math.log2(1 - p)
def bb84(Q):
    return 1 - 2 * h(Q)
def di(S, Q):
    x = min(S, 2 * math.sqrt(2)) / 2
    return 1 - h(Q) - h((1 + math.sqrt(max(0.0, x * x - 1))) / 2)
def SQ(v):
    return 2 * math.sqrt(2) * v, (1 - v) / 2

print("  v      S      Q     1-2h(Q)  DI bound   per round (x 2/9)")
for v in (1, 0.98, 0.95, 0.92, 0.9, 0.88, 0.86):
    S, Q = SQ(v)
    print(f"{v:5.2f} {S:6.3f} {100*Q:5.1f}%  {max(0,bb84(Q)):7.4f}  {max(0,di(S,Q)):7.4f}   {2/9*max(0,bb84(Q)):.4f} / {2/9*max(0,di(S,Q)):.4f}")

v1 = brentq(lambda v: bb84(SQ(v)[1]), 0.71, 0.999)
v2 = brentq(lambda v: di(*SQ(v)), 0.71, 0.999)
print(f"1-2h(Q) reaches zero at v = {v1:.5f}, Q = {100*SQ(v1)[1]:.2f}%")
print(f"DI bound reaches zero at v = {v2:.5f}, Q = {100*SQ(v2)[1]:.2f}%")
print("DI bound at S = 2 and Q = 0:", round(di(2.0, 0.0), 6), "  at S = 2*sqrt(2), Q = 0:", round(di(2 * math.sqrt(2), 0.0), 6))
print("v where S = 2:", round(1 / math.sqrt(2), 4), " Q there:", f"{100*(1-1/math.sqrt(2))/2:.2f}%")
`;

const CHECK4 = `import math
import numpy as np

def corr_table(v):
    # E for the nine setting pairs of a Werner source, E = v cos(a - b)
    A = [0, 45, 90]; B = [45, 90, 135]
    return {(a, b): v * math.cos(math.radians(a - b)) for a in A for b in B}
TEST = [((0, 45), 1), ((0, 135), -1), ((90, 45), 1), ((90, 135), 1)]

def sigma(v, N):
    E = corr_table(v)
    return math.sqrt(sum((1 - E[p] ** 2) / (N / 9) for p, _ in TEST))
def rounds(v, z=3):
    S = 2 * math.sqrt(2) * v
    E = corr_table(v)
    return 9 * sum(1 - E[p] ** 2 for p, _ in TEST) * (z / (S - 2)) ** 2

for v in (1, 0.95, 0.9, 0.86):
    print(f"v {v}: rounds for 3 standard errors {math.ceil(rounds(v))}")

rng = np.random.default_rng(2026)
def run(v, N):
    E = corr_table(v)
    pairs = list(E.keys())
    counts = rng.multinomial(N, [1 / 9] * 9)
    S = 0.0
    for (p, sign) in TEST:
        n = counts[pairs.index(p)]
        plus = rng.binomial(n, (1 + E[p]) / 2)
        S += sign * (2 * plus - n) / n
    return S

for v, N in ((1, 1000), (0.95, 1000), (0.9, 5000), (0.85, 20000)):
    xs = np.array([run(v, N) for _ in range(2000)])
    print(f"v {v}, N {N}: exact S {2*math.sqrt(2)*v:.4f}, mean {xs.mean():.4f}, spread {xs.std(ddof=1):.4f}, predicted {sigma(v, N):.4f}, ratio {xs.std(ddof=1)/sigma(v, N):.3f}, at or below 2: {100*(xs<=2).mean():.2f}%")
for v in (0.95, 0.9):
    N = math.ceil(rounds(v))
    xs = np.array([run(v, N) for _ in range(20000)])
    print(f"v {v}, N {N}: share of 20,000 runs at or below 2: {100*(xs<=2).mean():.2f}%  (normal one-sided 3 sigma: 0.13%)")
`;

const CHECK5 = `import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector
from qiskit_aer import AerSimulator

def pair(alpha, beta, eve=None):
    qc = QuantumCircuit(2, 3)
    qc.h(0)
    qc.cx(0, 1)
    if eve is not None:
        # Eve measures Bob's qubit along her angle and lets the collapsed qubit go on
        qc.ry(-np.radians(eve), 1)
        qc.measure(1, 2)
        qc.ry(np.radians(eve), 1)
    qc.ry(-np.radians(alpha), 0)
    qc.ry(-np.radians(beta), 1)
    qc.measure([0, 1], [0, 1])
    return qc

def exact(alpha, beta):
    qc = QuantumCircuit(2)
    qc.h(0); qc.cx(0, 1)
    qc.ry(-np.radians(alpha), 0); qc.ry(-np.radians(beta), 1)
    p = Statevector(qc).probabilities_dict()
    return float(p.get("00", 0) + p.get("11", 0) - p.get("01", 0) - p.get("10", 0))

print("exact correlators from the statevector:")
for a in (0, 45, 90):
    print("  Alice", a, [round(exact(a, b), 4) for b in (45, 90, 135)])

shots = 50000
def sampled(alpha, beta, eve, seed):
    c = AerSimulator(seed_simulator=seed).run(pair(alpha, beta, eve), shots=shots).result().get_counts()
    same = sum(n for k, n in c.items() if k[-1] == k[-2])
    return (2 * same - shots) / shots

for eve in (None, 0, 90):
    E = {p: sampled(*p, eve, 10 + i) for i, p in enumerate([(0, 45), (0, 135), (90, 45), (90, 135), (45, 45), (90, 90)])}
    S = E[(0, 45)] - E[(0, 135)] + E[(90, 45)] + E[(90, 135)]
    Q = ((1 - E[(45, 45)]) / 2 + (1 - E[(90, 90)]) / 2) / 2
    label = "no eavesdropper" if eve is None else f"Eve measures every qubit at {eve} degrees"
    print(f"{label}: S = {S:.4f}, Q = {100*Q:.2f}%")
`;

export const guides: E91Guide[] = [
  {
    slug: "what-is-e91-quantum-key-distribution",
    title: "What is E91 quantum key distribution?",
    summary: "E91 builds a secret key from entangled pairs and uses a Bell test to check them. This guide explains the setup, the three measurement angles and how rounds are sorted into key, test and discarded.",
    minutes: 9,
    sections: [
      {
        h: "The idea",
        p: [
          "In BB84, Alice prepares single qubits and sends them to Bob. In E91, proposed by Artur Ekert in “Quantum cryptography based on Bell’s theorem” (Physical Review Letters 67, 661, published on 5 August 1991), nobody prepares anything. The paper’s abstract describes key distribution built on Bohm’s version of the Einstein–Podolsky–Rosen experiment, with Bell’s theorem used to test for eavesdropping. A source emits entangled pairs and sends one qubit of each pair to Alice and the other to Bob. Each measures their own qubit. If they pick the same measurement direction, entanglement makes their results agree, and those agreeing bits become the secret key.",
          "The difference is in how the channel is checked. In E91 the pairs themselves carry the proof that nobody has tampered with them. Alice and Bob use some of their rounds to run a Bell test, and a violation of the Bell inequality is evidence that the correlations are quantum and so not known in advance to anyone else.",
        ],
      },
      {
        h: "Three angles each",
        p: [
          "The angles here follow the description of Ekert’s scheme in a 2007 review by Nikolina Ilic: Alice measures at one of 0°, 45° or 90°, Bob at one of 45°, 90° or 135°, and S = E(a1,b1) − E(a1,b3) + E(a3,b1) + E(a3,b3) with a quantum value of 2√2. Ekert’s own paper is behind a paywall and was not opened for this page, so its sign conventions may differ. All angles lie in the X-Z plane of the qubit, and the measurement at angle θ asks the question cos θ Z + sin θ X. Each side picks its angle at random for every pair.",
          "The lab computes the correlation E for each of the nine combinations exactly, as the average of the product of the two outcomes, each being +1 or −1. For the perfect pair |00⟩ + |11⟩ (normalised) the correlation is cos(a − b), where a and b are the two angles. The table shows the nine values.",
        ],
        table: "pairs",
      },
      {
        h: "Sorting the rounds",
        list: [
          "Key rounds. Alice 45° with Bob 45°, and Alice 90° with Bob 90°. The angles match, E = 1, and the bits agree. These two combinations are 2 of 9, or 22.2% of the rounds.",
          "Test rounds. Alice 0° or 90° with Bob 45° or 135°. These four combinations enter the CHSH value, covered in the next guide. They are 4 of 9, or 44.4%.",
          "Discarded. The remaining three combinations are not used. That is 3 of 9, or 33.3%.",
        ],
        p: [
          "Three simulated runs of 90,000 rounds with the lab’s code, seeds 1 to 3, sorted them as 22.2 to 22.3%, 44.3 to 44.5% and 33.3 to 33.5%, as expected, and the key bits had no errors for a perfect source.",
          "After the quantum phase, Alice and Bob announce their angles for every round over an ordinary public channel, without revealing outcomes. That tells them which rounds are which. They then publish the outcomes of the test rounds and compute S. If S is high enough, they keep the key rounds, correct the errors that remain and shrink the key to remove what an eavesdropper might know.",
        ],
        callout: "E91: an entangled source, three random angles on each side, 2/9 of the rounds make key, 4/9 test the pairs with a Bell inequality, 3/9 are thrown away.",
      },
      {
        h: "What stays the same as BB84",
        list: [
          "An authenticated classical channel is still needed for the angle announcements and for error correction.",
          "Error correction and privacy amplification are still needed. The lab computes the asymptotic key fraction but does not implement them.",
          "Practical difficulties, such as loss and detector flaws, remain. The last practical guide discusses them briefly.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Pairs tab: read the nine correlations and their roles", href: "/e91-qkd-lab" },
      { label: "Algorithm: E91 protocol", href: "/algorithms/e91-protocol" },
      { label: "BB84 Quantum Key Lab", href: "/bb84-quantum-key-lab" },
    ],
    faq: [
      { q: "Why do matching angles give equal bits?", a: "For the state used here the two outcomes agree with certainty whenever both sides measure along the same direction in the X-Z plane." },
      { q: "Why throw away a third of the rounds?", a: "Those combinations are neither equal-angle key pairs nor part of the CHSH sum. A protocol with biased angle choices can waste less." },
      { q: "Is E91 equivalent to BB84?", a: "Bennett, Brassard and Mermin (1992) proposed a simpler entanglement-based scheme without a Bell test and showed that it is equivalent to BB84. Shor and Preskill’s proof also goes through an entanglement-based protocol whose security implies that of BB84. Neither source says the same of Ekert’s Bell-test version." },
    ],
    related: ["bell-inequalities-and-the-chsh-value", "noisy-pairs-werner-states-and-error-rates", "eavesdropping-intercept-and-resend"],
  },
  {
    slug: "bell-inequalities-and-the-chsh-value",
    title: "Bell inequalities and the CHSH value",
    summary: "The CHSH value S is at most 2 for any local classical model and reaches 2√2 for entangled pairs. This guide checks both bounds numerically and shows which four setting pairs enter S.",
    minutes: 9,
    sections: [
      {
        h: "The classical bound",
        p: [
          "Suppose each pair carries pre-agreed answers. Alice has an answer for each of her two test angles, a0 and a1, each +1 or −1. Bob has b0 and b1. Whatever the angle choice, their results are those stored values. Combine four correlations into one quantity, a0 b0 + a0 b1 + a1 b0 − a1 b1. Factor it as a0 (b0 + b1) + a1 (b0 − b1). Since b0 and b1 are ±1, either their sum is zero or their difference is, and the other term is ±2. So the whole quantity is always +2 or −2.",
          "The lab confirms this by running through all 16 combinations of stored answers, and so does the Python check. Every one gives ±2, and the largest is 2. Averages over many pairs, with the stored answers varying from pair to pair, cannot exceed 2 either, because an average cannot exceed its largest term. This is the CHSH inequality, S ≤ 2, for any local model.",
        ],
        formula: ["S = a0 b0 + a0 b1 + a1 b0 − a1 b1 = a0 (b0 + b1) + a1 (b0 − b1)  =  ±2"],
      },
      {
        h: "The quantum value",
        p: [
          "For the entangled pair, the correlation between measurements at angles a and b is E = cos(a − b). In this lab’s settings, Alice’s two test angles are 0° and 90° and Bob’s are 45° and 135°. The four correlations are cos 45° = 0.7071, cos 135° = −0.7071, cos 45° = 0.7071 and cos 45° = 0.7071. With the sign of the second term flipped, as in the definition of S, all four contribute +0.7071, and S = 4 × 0.7071 = 2.8284 = 2√2.",
          "That is more than 2, and it is as high as quantum mechanics allows. The review “Bell nonlocality” by Brunner, Cavalcanti, Pironio, Scarani and Wehner calls S ≤ 2√2 Tsirelson’s bound, the maximum CHSH value a quantum behaviour can achieve. A search over 200,000 random choices of four angles on the perfect pair, run with the lab’s code, found at most 2.8278, below 2.8284, with none above.",
        ],
        formula: ["E(a, b) = cos(a − b)", "S = E(0°,45°) − E(0°,135°) + E(90°,45°) + E(90°,135°) = 2√2 ≈ 2.8284"],
      },
      {
        h: "What a violation tells you",
        p: [
          "If the measured S is above 2, the data cannot come from stored answers. That rules out a local hidden-variable explanation, which includes the picture in which an eavesdropper, or the source, already knows what each outcome will be. This is why the Bell test is useful for key distribution. The key bits are produced by measurements that, according to the data, were not predetermined.",
          "The test is statistical. S is estimated from a finite number of rounds, so it carries an error bar, and the fourth guide shows how many rounds are needed. It is also only as good as its assumptions: that Alice and Bob’s choices of angle are really random and that the two sides cannot signal each other. Real Bell tests close further loopholes, a topic in the practical guide.",
        ],
      },
      {
        h: "What S does not tell you",
        list: [
          "S above 2 shows non-local correlations. It does not by itself give a secure key. Key rates need the error rate on the key pairs too.",
          "S below 2 does not prove an attack. Plain noise lowers S as well.",
          "The value 2√2 needs perfect pairs and perfect detectors. The lab’s Werner source lowers it in proportion, as the next guide shows.",
        ],
        callout: "Stored answers give S = ±2 for all 16 combinations. Entangled pairs give 2√2 = 2.8284. Random angle searches never exceeded it.",
      },
    ],
    tryIt: [
      { label: "Lab, Pairs tab: set v = 1 and read S", href: "/e91-qkd-lab" },
      { label: "Entanglement Visualizer: Bell inequality and CHSH", href: "/entanglement-visualizer#bell-inequality-and-chsh" },
      { label: "Calculator: CHSH Bell test", href: "/calculators/chsh-bell-test-calculator" },
    ],
    faq: [
      { q: "Why the minus sign in S?", a: "One of the four correlations is negative for these angles. The sign in the definition makes all four contribute positively, which gives the largest value." },
      { q: "Is 2√2 reached in real experiments?", a: "Not exactly. Real pairs and detectors are imperfect. Hensen and colleagues’ 2015 loophole-free test, for example, measured S = 2.42 ± 0.20." },
      { q: "Does a violation prove quantum mechanics?", a: "It rules out local hidden-variable models under the test’s assumptions. It is consistent with quantum predictions." },
    ],
    related: ["what-is-e91-quantum-key-distribution", "noisy-pairs-werner-states-and-error-rates", "sampling-statistics-how-many-rounds"],
  },
  {
    slug: "noisy-pairs-werner-states-and-error-rates",
    title: "Noisy pairs: Werner states and error rates",
    summary: "A source that emits a perfect pair with chance v and white noise otherwise has S = 2√2 v and an error rate (1 − v)/2. This guide derives both and shows where key becomes impossible.",
    minutes: 9,
    sections: [
      {
        h: "The noise model",
        p: [
          "A Werner state mixes the perfect pair with white noise, the completely random state of two qubits. With a fraction v of perfect pair and 1 − v of noise, every correlation is multiplied by v, because the white noise has no correlation in any direction. The perfect pair gives E = cos(a − b), so the Werner state gives v cos(a − b). The lab checks this against its exact density-matrix calculation for 20 random angle pairs, and the Python check repeats it with 20 random angle pairs and visibilities, finding a largest difference of 2.8 × 10⁻¹⁶.",
          "Two things follow. The CHSH value scales, S = 2√2 v. And on the key pairs, where the angles match, E = v, so the chance that the two bits differ is (1 − v)/2. That is the error rate Q. The lab’s exact results confirm both for v = 0, 0.3, 0.7071, 0.9 and 1.",
        ],
        formula: ["E(a, b) = v cos(a − b)", "S = 2√2 v,       Q = (1 − v)/2"],
      },
      {
        h: "When is there a violation?",
        p: [
          "S exceeds 2 when v is above 1/√2 = 0.7071. At that point the error rate is Q = 14.6%, which is far too high to give any key. So a Bell violation can exist long before key distribution is possible. The question for the key is the rate formula.",
          "The simplest asymptotic rate is 1 − 2h(Q), where h is the binary entropy. Shor and Preskill’s proof for BB84 uses codes that encode [1 − 2H(δ)]n qubits at error rate δ, and Acín and colleagues call 11% the well-known critical error rate of standard QKD. I use it here as a stand-in for the key pairs, which is an assumption: the proof is for BB84, not for this exact protocol. It reaches zero at Q = 11.0%, which on this source is v = 0.780. In the lab, the threshold comes from bisection on the exact S and Q, and gives v = 0.77994.",
        ],
        table: "rates",
      },
      {
        h: "Reading the table",
        list: [
          "At v = 0.95, S = 2.687 and Q = 2.5%. The BB84-style fraction is 0.663 per sifted bit. Only 2/9 of the rounds are key rounds, so per round that is about 0.147, this page’s own arithmetic.",
          "At v = 0.90, S = 2.546 and Q = 5%. The fraction falls to 0.427.",
          "At v = 0.86, Q = 7%. The BB84-style fraction is 0.268 but the device-independent bound, discussed in the sixth guide, is near zero.",
        ],
        p: [
          "None of this includes error-correction inefficiency, finite-size effects or detector flaws. They would lower every number.",
        ],
        callout: "Werner source: S = 2√2 v and Q = (1 − v)/2. S passes 2 at v = 0.707 (Q = 14.6%), but BB84-style key vanishes at v = 0.780 (Q = 11.0%).",
      },
    ],
    tryIt: [
      { label: "Lab, Pairs tab: slide v and watch S and Q", href: "/e91-qkd-lab" },
      { label: "Calculator: QKD key rate and distance", href: "/calculators/qkd-key-rate-distance-calculator" },
    ],
    faq: [
      { q: "Is white noise realistic?", a: "It is a simple model for a source that sometimes fails to produce entanglement. Real sources also have loss, multi-pair emission and detector noise." },
      { q: "Why does the key-pair error rate use E = v?", a: "On the key pairs the angles agree, so cos(a − b) = 1 and the correlation is v. The probability of disagreement is (1 − v)/2." },
      { q: "Can Alice and Bob raise v?", a: "Only by improving the source and detectors, or by filtering. The protocol cannot create correlations that are not there." },
    ],
    related: ["bell-inequalities-and-the-chsh-value", "key-rate-and-device-independence", "eavesdropping-intercept-and-resend"],
  },
  {
    slug: "eavesdropping-intercept-and-resend",
    title: "Eavesdropping: intercept and resend",
    summary: "If Eve measures Bob’s qubits and resends them, S falls to √2 and cannot exceed 2. This guide computes the attack exactly, and shows why S and the key error rate have to be read together.",
    minutes: 9,
    sections: [
      {
        h: "The attack",
        p: [
          "Eve sits between the source and Bob. For a fraction f of the pairs she measures Bob’s qubit in a basis of her choice and sends on a fresh qubit prepared in the state she found. The pair is then no longer entangled. Alice’s qubit is correlated with a definite state of Bob’s, and the joint state is a classical mixture.",
          "The lab computes this exactly as a map on the density matrix. For a full intercept, f = 1, the CHSH value is 1.4142 = √2 in every basis tried. The lab scanned 3,600 basis angles and none gave more than 2, and the Python check’s own scan found a largest value of 1.414214. The same check computes the partial transpose of the state: for the untouched pair it has a negative eigenvalue, −0.5, a sign of entanglement, and after a full intercept it has none.",
        ],
      },
      {
        h: "Linear in the fraction",
        p: [
          "Intercepting a fraction f of the pairs gives a mixture of the untouched and attacked states, and both S and Q are linear in f. For the perfect source S falls from 2.8284 to 1.4142, and reaches 2 when f = 2 − √2 = 0.5858. The lab confirms the linearity for f = 0.37 to rounding error. So Eve can intercept up to 58% of the pairs in any basis before S falls to 2.",
          "The error rate depends on her basis. The table gives the values at f = 1 and at the point where S reaches 2.",
        ],
        table: "eve",
      },
      {
        h: "Read S and Q together",
        p: [
          "The test that matters compares S with what the observed Q would imply for pure noise, since Q = (1 − v)/2 and S = 2√2 v give S = 2√2 (1 − 2Q). Take Eve intercepting half the pairs in the Z basis. The lab gives S = 2.1213 and Q = 18.75%. Pure noise with the same S would have v = 0.75 and Q = 12.5%. The observed Q is higher, which flags something other than white noise.",
          "Now let Eve use the X basis for half the pairs. S is the same, 2.1213, but Q is 6.25%, lower than the 12.5% that noise would give. This attack hits the Bell test harder than it hits the key. A protocol that checked only Q would see 6.25% and might accept it. A protocol that checks S sees a value near the classical bound. This is why both are measured.",
        ],
        callout: "Any full intercept gives S = √2. S falls to 2 at f = 0.586. The error rate at that point is 22.0% for a Z attack and 7.3% for an X attack, so S and Q must both be checked.",
      },
      {
        h: "What this does not cover",
        list: [
          "This is one family of attacks. Eve can use other strategies, such as keeping her own entangled probe, and the key-rate formulas in the next guides are needed for those.",
          "The Eavesdropper tab can combine an attack with source noise, through its visibility slider, which applies the attack to a Werner state.",
          "Intercept and resend is the standard teaching attack. It is a baseline, not the strongest attack.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Eavesdropper tab: Z, then X basis, f = 0.5", href: "/e91-qkd-lab" },
      { label: "Myth: Quantum cryptography is unhackable", href: "/myths/quantum-cryptography-is-unhackable" },
    ],
    faq: [
      { q: "Why is S exactly √2 for every basis?", a: "The lab computes it and finds it numerically for all 3,600 angles scanned. I have not derived a closed form here." },
      { q: "Can Eve avoid disturbing S?", a: "Not with this attack: every full intercept in the 3,600 bases scanned gave √2. Intercepting fewer pairs disturbs S less and tells Eve less. Other attacks need the key-rate bounds of the later guide." },
      { q: "Is S = 2 a safe place to stop?", a: "No. A key rate bound needs the full S and Q together. The next guides show how the two enter." },
    ],
    related: ["noisy-pairs-werner-states-and-error-rates", "key-rate-and-device-independence", "bell-inequalities-and-the-chsh-value"],
  },
  {
    slug: "sampling-statistics-how-many-rounds",
    title: "Sampling statistics: how many rounds?",
    summary: "S is estimated from finite rounds. This guide gives the standard error, checks it against 2,000-run simulations, and computes how many rounds are needed to show a violation.",
    minutes: 8,
    sections: [
      {
        h: "An estimate with an error bar",
        p: [
          "Each correlation is estimated as the average of ±1 results from the rounds that used that angle pair. With n rounds and a true correlation E, the average has variance (1 − E²)/n, since each result is +1 with chance (1 + E)/2. The four terms of S come from different rounds, so their variances add. With N rounds in total, each of the nine angle pairs is used about N/9 times.",
        ],
        formula: ["σ(Ŝ) = √( Σ over the four test pairs of (1 − E²) / (N/9) )"],
      },
      {
        h: "Checked by simulation",
        p: [
          "The lab simulated the whole protocol 2,000 times for four cases, with fixed seeds. The table compares the observed spread of the estimate with the formula. The ratios of simulated to predicted spread are 0.995, 0.999, 0.986 and 1.030. An independent Python simulation of the same four cases gave 1.023, 0.980, 1.007 and 1.030. A spread estimated from 2,000 trials is itself uncertain by about 1.6%, and the number of rounds per setting pair also varies from run to run, so these agree as well as can be expected. The mean of the estimates matches the exact S in every row, and none of the 8,000 runs gave an estimate of 2 or less.",
        ],
        table: "stats",
      },
      {
        h: "How many rounds to show a violation",
        p: [
          "To be z standard errors above 2, solve S − 2 = z σ. With the perfect pair, where each (1 − E²) is 0.5, the rounds needed are N = 9 × 2 × (z / 0.8284)². For z = 3 that is 237. The lab’s table above gives 237 for v = 1, 377 for v = 0.95, 648 for v = 0.90 and 1,092 for v = 0.86. It grows quickly as S approaches 2.",
          "With the lab’s code and three seeds, 2,000 runs each, the share of runs at or below 2 was 0.15% to 0.35% at v = 0.95 with 377 rounds and 0.30% to 0.45% at v = 0.90 with 648 rounds. The independent Python check, with 20,000 runs each, gave 0.24% and 0.14%. A normal distribution predicts 0.13%, so the real tail is somewhat heavier at these sizes, as the next section warns.",
        ],
        table: "rates",
      },
      {
        h: "What the count leaves out",
        list: [
          "It is the count for the violation test only. Key needs error correction and privacy amplification, and with finite data they remove more. The lab does not compute finite-key rates.",
          "It treats the rounds as independent and identically distributed. A real security proof has to handle an adversary who can make rounds depend on each other.",
          "It uses the normal approximation. At a few hundred rounds the tails are not exactly normal, and exact binomial bounds are more careful.",
        ],
        callout: "Standard error of S: √(Σ(1 − E²)/(N/9)) over the test pairs. About 237 rounds show a three-sigma violation for a perfect source, 648 at v = 0.90.",
      },
    ],
    tryIt: [
      { label: "Lab, Protocol run tab: run N = 500, then N = 20,000, compare Ŝ ± σ", href: "/e91-qkd-lab" },
      { label: "Lab, Key rate tab: change the confidence level", href: "/e91-qkd-lab" },
    ],
    faq: [
      { q: "Why does the spread not depend on the key rounds?", a: "Only the four test pairs enter S, so only those rounds matter for this estimate." },
      { q: "Can I use fewer rounds?", a: "Yes, with less confidence. Two standard errors need fewer rounds and give about a 2.3% chance of a false pass in the normal approximation." },
      { q: "Is the 3σ count a guarantee?", a: "No. It is the round count at which the expected estimate sits three standard errors above 2. About one run in 740 would still fall at or below 2 under a normal approximation, and the simulations here show a little more than that." },
    ],
    related: ["bell-inequalities-and-the-chsh-value", "key-rate-and-device-independence", "run-an-e91-simulation-in-code"],
  },
  {
    slug: "key-rate-and-device-independence",
    title: "Key rate and device independence",
    summary: "Two asymptotic key-rate formulas, a BB84-style one that trusts the devices and a device-independent bound that uses S, evaluated on a Werner source with their thresholds. Formulas are taken from the papers, not proved here.",
    minutes: 9,
    sections: [
      {
        h: "Two questions",
        p: [
          "After the quantum phase, Alice and Bob must shrink their raw key to what is secret. How much they can keep depends on what they trust. If they trust that their devices behave as modelled, the error rate on the key pairs is enough, and the BB84 rate 1 − 2h(Q), from Shor and Preskill’s code rate, is the usual figure. If they trust nothing about the devices except that the two sides cannot signal each other, the Bell value S is the evidence of secrecy.",
          "For the second case, Pironio and colleagues (2009, Eq. 12) give the bound r ≥ 1 − h(Q) − h((1 + √((S/2)² − 1))/2) for collective attacks, building on Acín and colleagues (2007), who define a collective attack as one where Eve applies the same attack to each particle. The last term bounds what Eve can know, using only S. At S = 2 it equals 1 and the rate is 0 or lower. At S = 2√2 it is zero, leaving 1 − h(Q). The Python check confirms both end points. I have not re-derived the bound.",
        ],
        formula: ["trusted devices:    r = 1 − 2h(Q)", "device-independent:   r = 1 − h(Q) − h( (1 + √((S/2)² − 1)) / 2 )"],
      },
      {
        h: "Evaluated on a Werner source",
        p: [
          "Insert S = 2√2 v and Q = (1 − v)/2. The first formula reaches zero at v = 0.780, where Q = 11.0%. The second reaches zero at v = 0.857, where Q = 7.15%. Both papers report a critical error rate of 7.1% in the device-independent scenario, against the well-known 11% for standard QKD, for correlations that Acín and colleagues describe as Φ+ after a depolarising channel, with S = 2√2(1 − 2Q). That is the Werner source here, and the lab’s 7.15% and 11.0% match.",
          "The table shows both values for several visibilities. At v = 0.95 they are 0.663 and 0.539 per sifted bit. The gap is the price of not trusting the devices, and it widens as the noise grows.",
        ],
        table: "rates",
      },
      {
        h: "Per round, not per sifted bit",
        p: [
          "In this protocol only 2/9 of the rounds are key rounds, so the rate per round is 2/9 of the figure per sifted bit. At v = 0.95 that is 0.1473 for the first formula and 0.1198 for the second, from the Python check. In the protocol of Pironio and colleagues, Alice has three measurements and Bob two, the raw key comes from one pair of settings, and S is estimated on a subset of the particles. This lab keeps the E91 layout with equal probabilities.",
        ],
      },
      {
        h: "What these numbers do and do not mean",
        list: [
          "Both are asymptotic rates, for infinitely many rounds. A finite run needs smaller keys. The previous guide shows the sample sizes already needed for the test alone.",
          "The device-independent bound is for collective attacks. Pironio and colleagues note that whether security against collective attacks implies general security in the device-independent setting was an open question when they wrote.",
          "Pironio and colleagues report that with maximal-violation correlations a positive key needs a detection efficiency above 0.924, compared with 82.8% for a CHSH violation alone. Treat the 7.15% threshold as an ideal-case figure.",
          "None of this includes error correction overhead beyond the entropy term.",
        ],
        callout: "Trusted devices: key until Q = 11.0% (v = 0.780). Device-independent bound: key until Q = 7.15% (v = 0.857), with the bound of Pironio and colleagues. Per round, multiply by 2/9 in this protocol.",
      },
    ],
    tryIt: [
      { label: "Lab, Key rate tab: compare the two curves", href: "/e91-qkd-lab" },
      { label: "Algorithm: Device-independent QKD", href: "/algorithms/device-independent-qkd" },
      { label: "Future: QKD", href: "/future/qkd-future" },
    ],
    faq: [
      { q: "Is E91 device-independent?", a: "The protocol as described can be analysed in a device-independent way. A security proof needs specific conditions, and the lab’s numbers are not a proof." },
      { q: "Why is the device-independent threshold lower?", a: "It must bound Eve’s knowledge using only S, so the whole error budget is tighter." },
      { q: "Can I trust the formulas on this page?", a: "They are quoted from Shor and Preskill and from Pironio and colleagues, and checked here only for consistency, such as the 7.1% and 11% thresholds the papers report. They are asymptotic and, for the second, limited to collective attacks." },
    ],
    related: ["noisy-pairs-werner-states-and-error-rates", "sampling-statistics-how-many-rounds", "practical-e91-systems-and-loopholes"],
  },
  {
    slug: "practical-e91-systems-and-loopholes",
    title: "Practical E91 systems and loopholes",
    summary: "What stands between the lab’s ideal model and real entanglement-based key distribution: loss, detection loopholes, source flaws and the demands of loophole-free Bell tests, with figures from the papers that were opened.",
    minutes: 8,
    sections: [
      {
        h: "What the lab assumes",
        list: [
          "Every pair arrives and every qubit is detected. Real links lose photons, and detectors miss some of what arrives.",
          "The source emits exactly one pair at a time. Real sources sometimes emit several.",
          "Alice and Bob’s angle choices are truly random and the devices cannot influence each other.",
          "The only noise is white noise of visibility v.",
        ],
      },
      {
        h: "Loss and the detection loophole",
        p: [
          "If a detector only fires for some of the pairs, a local model can in principle exploit which pairs it chooses to count, and fake a violation. This is the detection loophole. In key distribution it also means that a protocol which simply discards undetected rounds is not safe in a device-independent sense, unless detection efficiency is high enough. For a plain CHSH violation Pironio and colleagues quote 82.8%, and for a positive device-independent key with maximal-violation correlations, 0.924. Photon links lose a large share of photons over long distances, which is why the efficiency requirement is a main practical obstacle for device-independent schemes.",
        ],
      },
      {
        h: "Loophole-free tests",
        p: [
          "A Bell test that closes the main loopholes at once needs high detection efficiency and also a separation between the two sides large enough that no signal could travel between them in the time of a measurement, with random angle choices made in that time. Hensen and colleagues (2015) used electron spins in two labs 1.3 km apart, ran 245 trials, measured S = 2.42 ± 0.20 with p = 0.039, and report that the test addresses the detection and locality loopholes together. 245 trials is far too few for a key, so such experiments are tests, not key distribution systems.",
        ],
      },
      {
        h: "Entanglement over distance",
        p: [
          "Yin and colleagues (Nature, 2020) report entanglement-based QKD between two ground stations 1,120 km apart, using two downlinks from the Micius satellite, with an error rate of 4.5% and a finite secret-key rate of 0.12 bits per second. The abstract does not say which protocol was used, and the article page opened for this guide gives no CHSH value.",
          "Bennett, Brassard and Mermin argued in 1992 that their entanglement-based scheme stays secure even if Eve supplies a fake source of pairs. A device-independent analysis goes further and trusts nothing about the devices except that the two sides cannot signal each other.",
        ],
      },
      {
        h: "How to read a claim",
        list: [
          "Is the security argument for trusted devices, or device-independent? The assumptions differ greatly.",
          "Does the quoted rate include finite-size effects and error correction?",
          "Were the angle choices random, and was the separation enough for the claimed loophole?",
          "Is the rate measured over a real link, or computed from a model like this lab’s?",
        ],
        callout: "The lab is an ideal model. Loss, multi-pair emission, detector flaws and finite data each lower the numbers, and a device-independent claim needs much higher detection efficiency than the other kinds.",
      },
    ],
    tryIt: [
      { label: "Research: Loophole-free Bell test (2015)", href: "/research/hensen-loophole-free-bell-test-2015" },
      { label: "Research: Satellite-to-ground QKD (2017)", href: "/research/liao-satellite-to-ground-qkd-2017" },
      { label: "Learn: Quantum cryptography lesson", href: "/learn/quantum-cryptography-lesson" },
    ],
    faq: [
      { q: "Why not just use E91 everywhere?", a: "It costs rounds and hardware. In this layout only 2/9 of the rounds make key, and a device-independent key needs detection efficiency above 0.924 by Pironio and colleagues’ estimate. Prepare-and-measure schemes such as BB84 need no entangled source." },
      { q: "Is satellite entanglement E91?", a: "Yin and colleagues describe their 2020 experiment as entanglement-based QKD. Their abstract does not say which protocol it follows, so check the paper before calling it E91." },
      { q: "What is a loophole?", a: "A gap in the assumptions of a test through which a local model could still explain the data." },
    ],
    related: ["key-rate-and-device-independence", "eavesdropping-intercept-and-resend", "what-is-e91-quantum-key-distribution"],
  },
  {
    slug: "run-an-e91-simulation-in-code",
    title: "Run an E91 simulation in code",
    summary: "A short NumPy program builds the entangled pair and a Werner state, computes the CHSH value and error rate, applies an intercept attack and evaluates the two rate formulas. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds the observable at each angle as a 2×2 matrix, takes the Kronecker product for the two sides, and gets each correlation as a trace against the density matrix. It needs NumPy.",
        ],
        code: [{ title: "e91_demo.py", code: DEMO, note: "Output when run for this page on 14 December 2026 (Python 3.13, NumPy):\nv 1.0 S 2.828427 2*sqrt2*v 2.828427 QBER 0.0\nv 0.9 S 2.545584 2*sqrt2*v 2.545584 QBER 0.05\nfull intercept in Z: S 1.414214 QBER 0.375\nv 0.95: QBER 0.025 S 2.687 1-2h(Q) 0.6627 DI-style bound 0.5391" }],
        callout: "The output agrees with the lab: v = 1 gives S = 2.828427 and QBER 0; v = 0.9 gives S = 2.545584 (2√2 × 0.9) and QBER 0.05; a full Z-basis intercept gives S = 1.414214 and QBER 0.375; at v = 0.95 the QBER is 0.025, S = 2.687, 1 − 2h(Q) = 0.6627 and the device-independent bound 0.5391.",
      },
      {
        h: "Reading the output",
        list: [
          "S = 2√2 v and QBER = (1 − v)/2 hold exactly for the Werner source.",
          "A full intercept gives S = √2, below the classical bound 2, and a key error rate of 37.5% for a Z-basis attacker.",
          "The two key-rate formulas at v = 0.95 give 0.6627 and 0.5391, the same as the lab’s table.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Replace the Z-basis collapse by X (angle π/2) and confirm the error rate 12.5%.",
          "Mix the attacked and untouched states with a fraction f and confirm that S is linear in f, reaching 2 at f = 0.5858.",
          "Search random angles for four settings and confirm that S never exceeds 2.828.",
          "Sample outcomes from the joint probabilities and estimate S from a few hundred rounds. Repeat and compare the spread with the formula in the fifth guide.",
        ],
        p: [
          "The program works with exact probabilities, not samples. The lab’s Protocol run tab does the sampling, with a seeded random generator, and the fifth guide explains how its estimates scatter.",
        ],
        callout: "A short NumPy program reproduces the lab’s S, Q, attack and rate numbers.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Protocol run tab at v = 0.95", href: "/e91-qkd-lab" },
      { label: "Guide: Sampling statistics", href: "#sampling-statistics-how-many-rounds" },
    ],
    faq: [
      { q: "Why use real matrices?", a: "All measurement directions lie in the X-Z plane and the state has real entries, so no complex numbers are needed. The lab does the same." },
      { q: "Does this simulate photons?", a: "No. It is an exact two-qubit calculation with no loss, timing or detector model." },
      { q: "Is this a secure implementation?", a: "No. It computes statistics. A real system needs authentication, error correction, privacy amplification and a security proof." },
    ],
    related: ["sampling-statistics-how-many-rounds", "key-rate-and-device-independence", "bell-inequalities-and-the-chsh-value"],
  },
  {
    slug: "check-e91-in-python",
    title: "Check the E91 numbers in Python",
    summary: "Five standalone programs recompute the lab’s tables with NumPy, SciPy and Qiskit: the nine correlations and the Werner formulas, the intercept attack in every basis, the two key-rate curves and their thresholds, the sampling statistics, and a circuit with a simulated eavesdropper.",
    minutes: 12,
    sections: [
      {
        h: "Why a separate check",
        p: [
          "The lab runs TypeScript in the browser. These programs are written in Python, share no code with it and were each run for this page, with the output printed under each one. They ran with Python 3.13, NumPy, SciPy, Qiskit 2.6.3 and Qiskit Aer 0.18.4.",
          "Where the Python and the lab agree, a mistake would have to appear in both to slip through. Where they differ slightly, as in the simulated tail rates, the guide says so and explains why.",
        ],
      },
      {
        h: "Correlations, S and Q",
        p: ["The first program prints the nine correlations for a perfect pair and for visibility 0.9, with the role of each setting pair, then checks S = 2√2 v and Q = (1 − v)/2 at five visibilities, compares the density-matrix correlation with v cos(a − b) at 20 random points, and enumerates the 16 stored-answer strategies for the S used in this protocol."],
        code: [{ title: "Check 1: the nine setting pairs and the Werner source", code: CHECK1, note: "Output when run for this page on 14 December 2026:\nAlice Bob  E(v=1)   E(v=0.9)  use\n    0  45   0.7071   0.6364   test\n    0  90   0.0000   0.0000   discard\n    0 135  -0.7071  -0.6364   test\n   45  45   1.0000   0.9000   key\n   45  90   0.7071   0.6364   discard\n   45 135   0.0000   0.0000   discard\n   90  45   0.7071   0.6364   test\n   90  90   1.0000   0.9000   key\n   90 135   0.7071   0.6364   test\nkey pairs 2/9 = 0.2222  test pairs 4/9 = 0.4444  discarded 3/9 = 0.3333\nv 0.0000: S 0.0000 (2*sqrt(2)*v 0.0000), Q 0.5000 ((1-v)/2 0.5000)\nv 0.3000: S 0.8485 (2*sqrt(2)*v 0.8485), Q 0.3500 ((1-v)/2 0.3500)\nv 0.7071: S 2.0000 (2*sqrt(2)*v 2.0000), Q 0.1464 ((1-v)/2 0.1464)\nv 0.9000: S 2.5456 (2*sqrt(2)*v 2.5456), Q 0.0500 ((1-v)/2 0.0500)\nv 1.0000: S 2.8284 (2*sqrt(2)*v 2.8284), Q 0.0000 ((1-v)/2 0.0000)\n20 random angle pairs and visibilities, largest |E - v cos(a - b)|: 2.8e-16\n16 stored-answer strategies give [-2, 2] largest 2" }],
      },
      {
        h: "The intercept attack",
        p: [
          "The second program applies the intercept on Bob’s side as a map on the density matrix. It scans 3,600 bases, finds where S reaches 2 for three bases, checks linearity at f = 0.37, and tests the attacked state’s partial transpose.",
          "Its last two lines are the comparison the eavesdropping guide makes: a white-noise source with the same Q as the half-intercept would have S = 1.77 for the Z attack and 2.47 for the X attack, while the attack gives 2.12 in both cases. Neither matches, which is why both numbers are read together.",
        ],
        code: [{ title: "Check 2: intercept and resend", code: CHECK2, note: "Output when run for this page on 14 December 2026:\nfull intercept, 3,600 basis angles: largest S 1.414214  sqrt(2) = 1.414214\nZ basis: S(f=1) 1.4142, Q(f=1) 37.50%, S = 2 at f = 0.5858, Q there 21.97%, at f = 0.5: S 2.1213, Q 18.75%\nX basis: S(f=1) 1.4142, Q(f=1) 12.50%, S = 2 at f = 0.5858, Q there 7.32%, at f = 0.5: S 2.1213, Q 6.25%\n45 degree basis: S(f=1) 1.4142, Q(f=1) 12.50%, S = 2 at f = 0.5858, Q there 7.32%, at f = 0.5: S 2.1213, Q 6.25%\nZ or X at random: S(f=1) 1.4142, Q(f=1) 25.00%\n2 - sqrt(2) = 0.5858\nlinearity at f = 0.37, |S(mix) - mix of S|: 0.0e+00\nsmallest eigenvalue of the partial transpose after a full Z intercept: 0.0\nsame for the untouched pair: -0.5\na white-noise source with Q 18.75% would have S 1.7678\na white-noise source with Q 6.25% would have S 2.4749" }],
      },
      {
        h: "Key-rate curves and thresholds",
        p: ["The third program evaluates 1 − 2h(Q) and the bound of Pironio and colleagues on a Werner source, then finds where each reaches zero with a root finder. The thresholds, 11.00% and 7.15%, are the figures of 11% and 7.1% that Acín and colleagues and Pironio and colleagues report."],
        code: [{ title: "Check 3: the two rate formulas", code: CHECK3, note: "Output when run for this page on 14 December 2026:\nv      S      Q     1-2h(Q)  DI bound   per round (x 2/9)\n 1.00  2.828   0.0%   1.0000   1.0000   0.2222 / 0.2222\n 0.98  2.772   1.0%   0.8384   0.7766   0.1863 / 0.1726\n 0.95  2.687   2.5%   0.6627   0.5391   0.1473 / 0.1198\n 0.92  2.602   4.0%   0.5154   0.3422   0.1145 / 0.0760\n 0.90  2.546   5.0%   0.4272   0.2250   0.0949 / 0.0500\n 0.88  2.489   6.0%   0.3451   0.1162   0.0767 / 0.0258\n 0.86  2.432   7.0%   0.2682   0.0146   0.0596 / 0.0032\n1-2h(Q) reaches zero at v = 0.77994, Q = 11.00%\nDI bound reaches zero at v = 0.85702, Q = 7.15%\nDI bound at S = 2 and Q = 0: 0.0   at S = 2*sqrt(2), Q = 0: 1.0\nv where S = 2: 0.7071  Q there: 14.64%" }],
      },
      {
        h: "Sampling statistics",
        p: ["The fourth program simulates the protocol with a multinomial draw of setting pairs and binomial outcomes, a different method from the lab’s round-by-round sampler. It reproduces the rounds column of the rates table and the spread column of the statistics table, and it measures how often a three-sigma design still fails."],
        code: [{ title: "Check 4: error bars and rounds", code: CHECK4, note: "Output when run for this page on 14 December 2026:\nv 1: rounds for 3 standard errors 237\nv 0.95: rounds for 3 standard errors 377\nv 0.9: rounds for 3 standard errors 648\nv 0.86: rounds for 3 standard errors 1092\nv 1, N 1000: exact S 2.8284, mean 2.8309, spread 0.1373, predicted 0.1342, ratio 1.023, at or below 2: 0.00%\nv 0.95, N 1000: exact S 2.6870, mean 2.6898, spread 0.1378, predicted 0.1406, ratio 0.980, at or below 2: 0.00%\nv 0.9, N 5000: exact S 2.5456, mean 2.5452, spread 0.0659, predicted 0.0655, ratio 1.007, at or below 2: 0.00%\nv 0.85, N 20000: exact S 2.4042, mean 2.4044, spread 0.0349, predicted 0.0339, ratio 1.030, at or below 2: 0.00%\nv 0.95, N 377: share of 20,000 runs at or below 2: 0.24%  (normal one-sided 3 sigma: 0.13%)\nv 0.9, N 648: share of 20,000 runs at or below 2: 0.14%  (normal one-sided 3 sigma: 0.13%)" }],
      },
      {
        h: "A Qiskit circuit with an eavesdropper",
        p: [
          "The fifth program builds the pair with a Hadamard and a CNOT, rotates each qubit so that a Z measurement measures along the chosen angle, and lets Eve measure Bob’s qubit mid-circuit before it reaches him. With 50,000 shots per setting pair the sampled values sit close to the exact ones: S near 2.83 and Q = 0 without Eve, S near 1.41 with Q near 37.5% when Eve measures every qubit at 0 degrees, and S near 1.41 with Q near 12.5% when she measures at 90 degrees.",
        ],
        code: [{ title: "Check 5: E91 with Qiskit", code: CHECK5, note: "Output when run for this page on 14 December 2026:\nexact correlators from the statevector:\n  Alice 0 [0.7071, 0.0, -0.7071]\n  Alice 45 [1.0, 0.7071, 0.0]\n  Alice 90 [0.7071, 1.0, 0.7071]\nno eavesdropper: S = 2.8330, Q = 0.00%\nEve measures every qubit at 0 degrees: S = 1.4122, Q = 37.43%\nEve measures every qubit at 90 degrees: S = 1.4065, Q = 12.49%" }],
        callout: "Every table on this page is reproduced by these programs. The one place where simulation and a simple formula differ, the share of three-sigma runs that still fail, is reported as measured.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Pairs and Eavesdropper tabs", href: "/e91-qkd-lab" },
      { label: "Guide: Run an E91 simulation in code", href: "#run-an-e91-simulation-in-code" },
    ],
    faq: [
      { q: "Do I need Qiskit?", a: "Only for the fifth program. The first four need NumPy, and the third also needs SciPy." },
      { q: "Why does the Qiskit S differ slightly from 2.8284?", a: "It is estimated from 50,000 shots per setting pair, so each correlator has a standard error of about 0.003." },
      { q: "Do these checks prove the key-rate bounds?", a: "No. They evaluate the formulas from the papers correctly. The proofs are in the papers." },
    ],
    related: ["run-an-e91-simulation-in-code", "key-rate-and-device-independence", "what-the-papers-report-on-e91"],
  },
  {
    slug: "what-the-papers-report-on-e91",
    title: "What the papers report on E91 and entanglement-based keys",
    summary: "What the opened sources say: Ekert’s 1991 abstract, a review of his scheme, the Bennett, Brassard and Mermin reply, Shor and Preskill, the device-independent papers of Acín and Pironio and colleagues, the Bell nonlocality review, the 2015 loophole-free test and the 2020 satellite experiment.",
    minutes: 10,
    sections: [
      {
        h: "Ekert, 1991",
        p: [
          "“Quantum cryptography based on Bell’s theorem” by Artur K. Ekert appeared in Physical Review Letters 67, 661, on 5 August 1991. Its abstract describes a practical use of a generalised form of Bell’s theorem in key distribution, built on Bohm’s version of the Einstein–Podolsky–Rosen experiment, with Bell’s theorem used to detect eavesdropping. The full text is behind a paywall and was not opened for this page.",
          "A 2007 review of the protocol by Nikolina Ilic gives the angles used in this lab, the form S = E(a1,b1) − E(a1,b3) + E(a3,b1) + E(a3,b3), and the statement that if the particles were not disturbed by an eavesdropper, S should equal 2√2.",
        ],
      },
      {
        h: "Bennett, Brassard and Mermin, 1992",
        p: [
          "“Quantum cryptography without Bell’s theorem”, received in September 1991 and published in February 1992, presents a simpler scheme that uses entangled pairs without a Bell test. The abstract argues that it is secure against stronger attacks, including a fake source of entanglement, and shows that it is equivalent to the 1984 BB84 protocol, which uses single particles. It does not claim that Ekert’s own scheme is equivalent to BB84.",
        ],
      },
      {
        h: "Shor and Preskill, 2000",
        p: [
          "Their proof works with codes that correct a fraction δ of bit and phase errors and encode [1 − 2H(δ)]n qubits. They first prove an entanglement-based protocol secure and then show that its security implies the security of BB84. The 1 − 2h(Q) curve in this lab is that rate with δ = Q.",
        ],
      },
      {
        h: "Acín and colleagues, 2007, and Pironio and colleagues, 2009",
        list: [
          "A collective attack is one in which Eve applies the same attack to each particle of Alice and Bob, with no other limitation.",
          "For Φ+ sent through a depolarising channel, the correlations satisfy S = 2√2(1 − 2Q).",
          "The key-rate bound is r ≥ 1 − h(Q) − h((1 + √((S/2)² − 1))/2) (Pironio and colleagues, Eq. 12).",
          "The critical error rate is the well-known 11% for standard QKD and 7.1% in the device-independent scenario.",
          "Whether collective-attack security implies general security in the device-independent setting was an open question in 2009.",
          "Closing the detection loophole is crucial. A CHSH violation needs efficiency above 82.8%, and a positive key with maximal-violation correlations needs 0.924.",
        ],
      },
      {
        h: "The Bell nonlocality review",
        p: ["Brunner, Cavalcanti, Pironio, Scarani and Wehner state that the maximal quantum violation of the CHSH inequality is 2√2 and call it Tsirelson’s bound, the point where a quantum behaviour reaches its maximum CHSH value."],
      },
      {
        h: "Experiments",
        p: [
          "Hensen and colleagues (2015) report a loophole-free Bell test with electron spins 1.3 km apart: 245 trials, S = 2.42 ± 0.20 and p = 0.039, addressing both the detection and locality loopholes.",
          "Yin and colleagues (Nature 582, 501–505, 2020) report entanglement-based QKD between two ground stations 1,120 km apart using two downlinks from the Micius satellite, with an error rate of 4.5% and a finite secret-key rate of 0.12 bits per second.",
          "Set against this lab: the Werner model with v = 0.91 gives Q = 4.5%, where both formulas are positive, 0.47 and 0.28 per key pair. That comparison is this page’s own arithmetic and says nothing about how the experiment handled its security analysis.",
        ],
        callout: "The opened sources fix the dates and claims of E91 and its BB84-equivalent cousin, the 1 − 2H(δ) rate, the device-independent bound with its 7.1% threshold and 0.924 efficiency, Tsirelson’s bound, a 245-trial loophole-free test and a 1,120 km entanglement-based key at 0.12 bits per second.",
      },
    ],
    tryIt: [
      { label: "Research: Ekert 1991", href: "/research/ekert-quantum-cryptography-bell-1991" },
      { label: "Guide: Key rate and device independence", href: "#key-rate-and-device-independence" },
    ],
    faq: [
      { q: "Is the 7.1% figure the same as the lab’s 7.15%?", a: "Yes, to the precision the papers give. The lab finds the root of the same formula at 7.15%." },
      { q: "Did Ekert’s paper give a key-rate formula?", a: "The abstract does not mention one. The rate bounds on this page come from later papers." },
      { q: "Was the 2020 satellite experiment device-independent?", a: "Its abstract does not say so, and the rate it reports is a finite secret-key rate, not a device-independent one." },
    ],
    related: ["key-rate-and-device-independence", "practical-e91-systems-and-loopholes", "what-is-e91-quantum-key-distribution"],
  },
];
