import type { Reference } from "@/lib/content/gatesGuide";

export const QFT_REVIEWED = "14 December 2026";

export type QSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "rotations" | "basis" | "qpegrid" | "qpequbits" | "cost" | "aqft" | "period";
};

export type QftGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: QSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "P. W. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer”, arXiv:quant-ph/9508027 (submitted 31 August 1995)", url: "https://arxiv.org/abs/quant-ph/9508027", note: "Used for the choice of the register size q as the power of 2 with n² ≤ q < 2n², the statement that at most one fraction with denominator below n lies within 1/2q of the measured c/q, and the use of the continued fraction expansion, which finds all the best approximations, to recover it." },
  { label: "A. Yu. Kitaev, “Quantum measurements and the Abelian Stabilizer Problem”, arXiv:quant-ph/9511026 (submitted 20 November 1995)", url: "https://arxiv.org/abs/quant-ph/9511026", note: "Used for the polynomial-time quantum algorithm for the Abelian stabilizer problem, which includes factoring and the discrete logarithm, built on a procedure for measuring an eigenvalue of a unitary operator, and for the remark that the method also gives a polynomial-time Fourier transform for any finite Abelian group." },
  { label: "R. Cleve, A. Ekert, C. Macchiavello and M. Mosca, “Quantum algorithms revisited”, arXiv:quant-ph/9708016", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9708016", note: "Used for the phase estimation network with controlled powers U^(2^k) followed by an inverse Fourier transform, the bound that the best m-bit estimate is obtained with probability at least 4/π² ≈ 0.405, the statement that the success probability can be raised to 1 − ε with m + O(log(1/ε)) qubits, and their note that the approach was motivated by Kitaev's 1995 method." },
  { label: "D. Coppersmith, “An approximate Fourier transform useful in quantum factoring”, IBM Research Report RC 19642 (1994), arXiv:quant-ph/0201067", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0201067", note: "Used for the approximate transform that deletes the rotations between qubits m or more places apart, its count of about Lm two-bit operations against L(L − 1)/2, the phase error bound 2πL·2^(−m), and the example L = 500, m = 20, where the bound is about 3/1000 and each desirable final state loses less than one percent in the magnitude of its amplitude." },
  { label: "A. Barenco, A. Ekert, K.-A. Suominen and P. Törmä, “Approximate Quantum Fourier Transform and Decoherence”, arXiv:quant-ph/9601018", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9601018", note: "Used for the operation counts L(L + 1)/2 for the full transform and L + (2L − m)(m − 1)/2 for the approximate one, the phase error bound 2πL/2^m, and the findings that extensive approximations can be made before accuracy suffers and that with decoherence the approximate transform can perform better than the full one." },
  { label: "J. W. Cooley and J. W. Tukey, “An algorithm for the machine calculation of complex Fourier series”, Mathematics of Computation 19, 297–301 (1965)", url: "https://dx.doi.org/10.1090/s0025-5718-1965-0178586-1", note: "Used for the method whose number of operations is proportional to N log N rather than N², the count of fewer than 2N log₂N operations in the case they work out, and their credit to Good (1958)." },
  { label: "R. B. Griffiths and C.-S. Niu, “Semiclassical Fourier transform for quantum computation”, arXiv:quant-ph/9511007 (submitted 7 November 1995), Physical Review Letters 76, 3228", url: "https://arxiv.org/abs/quant-ph/9511007", note: "Used for the result that the Fourier transform before a measurement can be done one qubit at a time, with each measurement result setting, through a classical signal, how the next qubit is measured." },
  { label: "M. Dobšíček, G. Johansson, V. S. Shumeiko and G. Wendin, “Arbitrary accuracy iterative phase estimation algorithm as a two qubit benchmark”, arXiv:quant-ph/0610214, Physical Review A 76, 030306", url: "https://arxiv.org/abs/quant-ph/0610214", note: "Used for the iterative phase estimation with one ancillary qubit and classical feedback, proposed as a benchmark, whose smallest version needs two qubits, and for the report that about 7 bits of precision can be reached with fairly limited gate accuracy." },
  { label: "Y. S. Weinstein, S. Lloyd and D. G. Cory, “Implementation of the Quantum Fourier Transform”, arXiv:quant-ph/9906059 (submitted 16 June 1999), Physical Review Letters 86, 1889", url: "https://arxiv.org/abs/quant-ph/9906059", note: "Used for the implementation of the transform on a three-qubit nuclear magnetic resonance quantum computer, evaluated with a fidelity measure and state tomography." },
  { label: "K. Dorai and D. Suter, “Efficient implementations of the Quantum Fourier Transform: an experimental perspective”, arXiv:quant-ph/0211030 (submitted 6 November 2002)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0211030", note: "Used for the serial decomposition into n Hadamard gates, n(n − 1)/2 controlled phase gates and n/2 swaps, and for the implementation on a two-qubit nuclear magnetic resonance processor." },
];

const CHECK1 = `# Check 1: the QFT circuit built from H, controlled phase and swap gates equals the Fourier matrix
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Operator

def qft_circuit(n):
    # qubit n-1 is the most significant bit in Qiskit's little-endian order
    qc = QuantumCircuit(n)
    for i in range(n):
        q = n - 1 - i
        qc.h(q)
        for k in range(2, n - i + 1):
            qc.cp(2 * np.pi / 2 ** k, q - (k - 1), q)
    for i in range(n // 2):
        qc.swap(i, n - 1 - i)
    return qc

for n in range(1, 7):
    N = 2 ** n
    j, k = np.meshgrid(np.arange(N), np.arange(N))
    F = np.exp(2j * np.pi * j * k / N) / np.sqrt(N)
    qc = qft_circuit(n)
    U = Operator(qc).data
    ops = qc.count_ops()
    print(f"n = {n}: largest gap {np.abs(U - F).max():.1e}, "
          f"H {ops.get('h', 0)}, controlled phases {ops.get('cp', 0)} (n(n-1)/2 = {n*(n-1)//2}), swaps {ops.get('swap', 0)}")
inv = qft_circuit(4).inverse()
print("inverse circuit times circuit equals identity for n = 4:",
      np.allclose(Operator(inv).data @ Operator(qft_circuit(4)).data, np.eye(16)))`;

const CHECK2 = `# Check 2: the guarantees for phase estimation, over a fine grid of phases
import numpy as np

def probs(t, phi):
    N = 2 ** t
    m = np.arange(N)
    d = phi - m / N
    s = np.sin(np.pi * d)
    with np.errstate(invalid="ignore", divide="ignore"):
        p = (np.sin(np.pi * N * d) / (N * s)) ** 2
    p[np.abs(s) < 1e-12] = 1.0
    return p

def circ(phi, m, N):
    d = abs(phi * N - m) % N
    return min(d, N - d)

print("4/pi^2 =", round(4 / np.pi ** 2, 4), " 8/pi^2 =", round(8 / np.pi ** 2, 4))
print("Phases tried: every multiple of 1/8192, which includes every midpoint between grid points.")
for t in range(1, 11):
    N = 2 ** t
    worst_best, worst_within = 1.0, 1.0
    for phi in np.arange(2 ** 13) / 2 ** 13:
        p = probs(t, phi)
        near = [m for m in range(N) if circ(phi, m, N) <= 1 + 1e-9]
        worst_best = min(worst_best, p.max())
        worst_within = min(worst_within, p[near].sum())
    print(f"t = {t:2d}: lowest chance of the best outcome {worst_best:.4f}, lowest chance within one step {worst_within:.4f}")`;

const CHECK3 = `# Check 3: two counting rules for phase estimation, tested on the worst phase
# The failure chance repeats when phi moves by one grid step 1/2^t, so one step is scanned.
import math
import numpy as np

def fail(t, target):
    N = 2 ** t
    m = np.arange(N)
    worst = 0.0
    for f in np.arange(200) / 200:
        phi = (f + 0.37) / N          # any starting point works because of the repetition
        d = phi - m / N
        s = np.sin(np.pi * d)
        exact = np.abs(s) < 1e-12
        s[exact] = 1.0
        p = (np.sin(np.pi * N * d) / (N * s)) ** 2
        p[exact] = 1.0
        err = np.abs(d - np.round(d))   # circular distance in turns
        worst = max(worst, p[err > target + 1e-12].sum())
    return worst

def t_lab(n, eps):    # the rule the lab uses
    return n + math.ceil(math.log2(2 + 1 / (2 * eps)))

def t_cleve(n, eps):  # Cleve, Ekert, Macchiavello and Mosca, appendix C
    return n + math.ceil(math.log2(1 / (2 * eps) + 0.5))

print("Lab rule, target: estimate within 1/2^n of phi")
for n in (2, 4, 8):
    for eps in (0.25, 0.1, 0.01):
        t = t_lab(n, eps)
        print(f"  n = {n}, eps = {eps}: t = {t}, worst failure chance {fail(t, 2.0 ** -n):.4f}")
print("Cleve et al. rule, target: estimate within 1/2^(n+1) of phi")
for n in (2, 4, 8):
    for eps in (0.25, 0.1, 0.01):
        t = t_cleve(n, eps)
        print(f"  n = {n}, eps = {eps}: t = {t}, worst failure chance {fail(t, 2.0 ** -(n + 1)):.4f}")
print("Smallest t that meets eps = 0.1 for n = 4 with the lab's target:",
      next(t for t in range(4, 20) if fail(t, 2.0 ** -4) <= 0.1))`;

const CHECK4 = `# Check 4: the approximate QFT, keeping only rotations R_k with k <= m
import math
import numpy as np

def aqft_matrix(n, m):
    # Exact product form: output qubit for bit j collects phases from bits up to m-1 places below it
    N = 2 ** n
    U = np.zeros((N, N), complex)
    for x in range(N):
        bits = [(x >> (n - 1 - i)) & 1 for i in range(n)]   # bits[0] is the most significant
        amp = np.ones(1, complex)
        for i in range(n - 1, -1, -1):        # output factors in the order the swaps leave them
            ph = sum(bits[i + d] / 2 ** (d + 1) for d in range(0, min(m, n - i)))
            amp = np.kron(amp, np.array([1, np.exp(2j * np.pi * ph)]) / np.sqrt(2))
        U[:, x] = amp
    return U

def kept(n, m):
    return (m - 1) * (2 * n - m) // 2

n = 8
F = aqft_matrix(n, n)
N = 2 ** n
j, k = np.meshgrid(np.arange(N), np.arange(N))
print("full matrix equals the Fourier matrix:", np.allclose(F, np.exp(2j * np.pi * j * k / N) / np.sqrt(N)))
rng = np.random.default_rng(2026)
states = rng.normal(size=(200, N)) + 1j * rng.normal(size=(200, N))
states /= np.linalg.norm(states, axis=1, keepdims=True)
print("n = 8, 200 random states (the lab averages 6):")
for m in (2, 3, 4, 5, 6, 8):
    A = aqft_matrix(n, m)
    fid = np.mean([abs(np.vdot(F @ s, A @ s)) ** 2 for s in states])
    print(f"  m = {m}: rotations kept {kept(n, m)} of {kept(n, n)}, "
          f"Barenco et al. count L + (2L - m)(m - 1)/2 = {n + (2 * n - m) * (m - 1) // 2}, average fidelity {fid:.4f}")

print("Coppersmith's phase error bound 2*pi*L/2^m:")
for L, m in ((500, 20), (8, 3), (8, 5), (2048, 22)):
    print(f"  L = {L}, m = {m}: {2 * math.pi * L / 2 ** m:.4f} rad")

def qpe_best(t, phi, m):
    Nt = 2 ** t
    reg = np.exp(2j * np.pi * phi * np.arange(Nt)) / np.sqrt(Nt)
    out = aqft_matrix(t, m).conj().T @ reg
    return np.abs(out) ** 2

print("Phase estimation, t = 8, chance of the nearest outcome (exact inverse vs approximate inverse):")
for phi in (0.3, 0.34, 0.123456):
    exact = qpe_best(8, phi, 8)
    b = int(exact.argmax())
    row = ", ".join(f"m = {m}: {qpe_best(8, phi, m)[b]:.4f}" for m in (2, 3, 4, 5))
    print(f"  phi = {phi}: exact {exact[b]:.4f}; {row}")`;

const CHECK5 = `# Check 5: period finding and continued fractions, with Python's own Fraction class
from fractions import Fraction
from math import gcd
import numpy as np

def convergents(x):
    out, a, b = [], x.numerator, x.denominator
    h0, h1, k0, k1 = 0, 1, 1, 0
    while b:
        q = a // b
        a, b = b, a - q * b
        h0, h1 = h1, q * h1 + h0
        k0, k1 = k1, q * k1 + k0
        out.append(Fraction(h1, k1))
    return out

print("Convergents of 171/256:", [str(c) for c in convergents(Fraction(171, 256))])

def dist(N, r):
    x = np.arange(0, N, r)
    k = np.arange(N)
    amp = np.exp(2j * np.pi * np.outer(k, x) / N).sum(axis=1)
    return np.abs(amp) ** 2 / (N * len(x))

def decode(m, N, bound):
    cs = [c for c in convergents(Fraction(m, N)) if c.denominator <= bound]
    return cs[-1].denominator if cs else None

N, B = 64, 30
print(f"N = {N}, denominator bound {B}: chance that one reading gives r exactly")
for r in (2, 4, 8, 3, 5, 6, 10):
    p = dist(N, r)
    s = sum(p[m] for m in range(N) if decode(m, N, B) == r)
    phi = sum(1 for i in range(1, r + 1) if gcd(i, r) == 1)
    print(f"  r = {r}: {s:.4f}" + (f"  (phi(r)/r = {phi / r:.4f})" if N % r == 0 else ""))

# Shor's choice: N a power of two with M^2 <= N < 2 M^2.
# Test: every reading m with |m/N - k/r| <= 1/(2N), k coprime to r, r < M, decodes to r.
bad = tested = 0
for M in range(5, 65):
    t = (M * M - 1).bit_length()
    N = 2 ** t
    assert M * M <= N < 2 * M * M
    for r in range(2, M):
        for k in range(1, r):
            if gcd(k, r) != 1:
                continue
            c = k * N // r
            for m in (c - 1, c, c + 1, c + 2):
                if 0 <= m < N and abs(Fraction(m, N) - Fraction(k, r)) <= Fraction(1, 2 * N):
                    tested += 1
                    if Fraction(k, r) not in convergents(Fraction(m, N)):
                        bad += 1
print(f"M from 5 to 64: {tested} readings within 1/(2N) of a reduced k/r, convergent missing in {bad}")

# The same test with a register that is too small, N about M, shows why the size matters
bad = tested = 0
for M in range(5, 65):
    N = 2 ** (M - 1).bit_length()
    for r in range(2, M):
        for k in range(1, r):
            if gcd(k, r) != 1:
                continue
            c = k * N // r
            for m in (c - 1, c, c + 1, c + 2):
                if 0 <= m < N and abs(Fraction(m, N) - Fraction(k, r)) <= Fraction(1, 2 * N):
                    tested += 1
                    if decode(m, N, M - 1) != r:
                        bad += 1
print(f"Register with N just above M instead: {tested} such readings, wrong period in {bad}")

print("Why r = 6 and r = 10 give zero above: the bound of 30 is too loose for N = 64.")
print("  Reading 11 for r = 6 decodes to", decode(11, 64, 30), "with bound 30, and to", decode(11, 64, 6), "with bound 6")
for r in (6, 10):
    p = dist(64, r)
    s = sum(p[m] for m in range(64) if decode(m, 64, r) == r)
    print(f"  r = {r} with the bound set to r: {s:.4f}")`;

const DEMO = `import numpy as np

def qft_matrix(n):
    N = 2 ** n
    j, k = np.meshgrid(np.arange(N), np.arange(N))
    return np.exp(2j * np.pi * j * k / N) / np.sqrt(N)

def qpe_probs(t, phi):
    N = 2 ** t
    m = np.arange(N)
    k = np.arange(N)
    amps = np.exp(2j * np.pi * np.outer(m / N - phi, k)).sum(axis=1) / N
    return np.abs(amps) ** 2

F = qft_matrix(3)
print("unitary:", np.allclose(F.conj().T @ F, np.eye(8)))
print("F|0> is uniform:", np.allclose(F[:, 0], 1 / np.sqrt(8)))

p = qpe_probs(5, 0.34)
best = int(p.argmax())
print("best outcome:", format(best, "05b"), best / 32, "chance", round(float(p[best]), 4))
print("sum of chances:", round(float(p.sum()), 6))
print("chance within one step:", round(float(p[10] + p[11]), 4))`;

const QISKIT = `import warnings
from math import pi
import numpy as np
from qiskit import QuantumCircuit
from qiskit.circuit.library import QFTGate
from qiskit.quantum_info import Statevector
t, phi = 5, 0.34
qc = QuantumCircuit(t + 1)
qc.x(t)
for q in range(t):
    qc.h(q)
for q in range(t):
    qc.cp(2 * pi * phi * (2 ** q), q, t)
qc.append(QFTGate(t).inverse(), range(t))
p = Statevector(qc).probabilities_dict(qargs=list(range(t)))
best = max(p, key=p.get)
print("best bit string:", best, int(best, 2) / 2 ** t, "chance", round(p[best], 4))
N = 2 ** t
m = np.arange(N); k = np.arange(N)
cf = np.abs(np.exp(2j*np.pi*np.outer(m/N-phi,k)).sum(axis=1)/N)**2
gap = max(abs(p.get(format(i, f"0{t}b"), 0) - cf[i]) for i in range(N))
print("largest gap to closed form:", f"{gap:.1e}")
print("within one step:", round(p[format(10,'05b')]+p[format(11,'05b')], 4))`;

export const guides: QftGuide[] = [
  {
    slug: "what-is-the-quantum-fourier-transform",
    title: "What is the quantum Fourier transform?",
    summary: "The QFT is the discrete Fourier transform written as a gate sequence on n qubits. It turns a hidden period into a sharp peak, and that is its whole job inside Shor’s algorithm and phase estimation.",
    minutes: 9,
    sections: [
      {
        h: "The ordinary Fourier transform in one paragraph",
        p: [
          "A discrete Fourier transform takes a list of N numbers and returns another list of N numbers. The output says how much of each frequency is present in the input. If the input repeats every r steps, the output has large values at frequencies that are multiples of N/r and small values elsewhere. That one fact, a period in the input becomes a peak in the output, is the reason Fourier transforms appear in signal processing, in image compression and, in quantum computing, in the algorithms that find hidden periods.",
          "The quantum Fourier transform is the same linear map, applied to the amplitudes of a quantum state instead of to a list of stored numbers. A register of n qubits has N = 2^n amplitudes, one for each basis state, so the register can hold exactly the kind of list a Fourier transform acts on. The input list is the list of amplitudes. The output list is the list of amplitudes after the transform.",
        ],
      },
      {
        h: "The definition",
        p: ["On the basis state |j⟩, with j an integer from 0 to N − 1, the transform gives an equal-size mixture of every basis state, each carrying a phase that depends on the product j·k:"],
        formula: ["F |j⟩  =  N^(−1/2)  Σ over k = 0 … N−1  of  e^(2πi·j·k / N) |k⟩"],
        list: [
          "Every output state |k⟩ has the same size of amplitude, 1/√N, so a basis state goes to a flat spread. Measuring it would tell you almost nothing.",
          "The information is in the phases. For output |k⟩ the phase is j·k/N of a full turn, taken modulo 1. A larger j makes the phase wind faster as k increases.",
          "A general state is a sum of basis states, and F acts on each piece and adds the results. This is what linearity means.",
        ],
      },
      {
        h: "What it does to a basis state",
        p: [
          "The table below lists the phase of each output state for the first four inputs on three qubits (N = 8). Read each row from left to right: the row for j = 0 is all zeros, which is the equal superposition with no phase twist. The row for j = 1 climbs by 1/8 of a turn at each step. The row for j = 2 climbs by 2/8, and so on. The input j is stored as the speed at which the phase winds.",
          "This is the picture to keep in mind. The QFT does not move amplitude around much; it converts the label of a basis state into a rotation pattern across the register. The inverse transform does the opposite, and it can read a rotation pattern back into a label.",
        ],
        table: "basis",
      },
      {
        h: "What it does to a periodic state",
        p: [
          "Now suppose the input is an equal superposition of the basis states x = a, a + r, a + 2r, and so on up to N. This is a quantum list that repeats every r steps. After the transform, the amplitude is concentrated on outputs that are close to multiples of N/r.",
          "When r divides N exactly, the peaks are exact: there are r equally likely outputs, each at chance 1/r, and every other output has chance zero. The offset a changes the phases of the peaks but does not move them. This offset-blindness matters: the algorithm learns the period without learning where in the list the pattern starts. When r does not divide N, N/r is not a whole number, so the peaks smear over two neighbouring outputs, and most of the probability stays within one step of a multiple of N/r. You can see both cases in the Period finding tab of the lab.",
        ],
      },
      {
        h: "Why it is a legal quantum operation",
        p: [
          "Quantum gates must be unitary: they preserve the total chance of 100 percent and can be undone. The Fourier matrix with the 1/√N factor is unitary. Its inverse is the same matrix with the sign of the exponent flipped, and the inverse is also a valid quantum operation. Phase estimation uses the inverse QFT, so both directions matter.",
          "The lab checks this numerically on every state you build: the circuit result is compared with the formula above, and the largest difference is displayed, reading below 1e-12 when the two agree. The first Python check on this page builds the same circuit in Qiskit and finds a largest gap to the matrix of 8 × 10⁻¹⁵ or less for 1 to 6 qubits.",
        ],
      },
      {
        h: "What it is not",
        p: [
          "It is easy to read the QFT as a faster Fourier transform for data. It is not, and the guide on the classical FFT explains why. To use it you must first load your data into the amplitudes of a register, and at the end a measurement gives one sample, not the full list of N numbers. The QFT is useful when the input state is easy to prepare, for example because an oracle or a modular exponentiation produced it, and when one sample of the output is enough, for example because a peak position gives you the period.",
        ],
        callout: "The QFT turns a period into a peak. It does not give you a list of Fourier coefficients you can read out.",
      },
    ],
    tryIt: [
      { label: "Lab, Fourier transform tab: pick one basis state and step through the circuit", href: "/qft-phase-estimation-lab" },
      { label: "Algorithm page: Quantum Fourier Transform", href: "/algorithms/quantum-fourier-transform" },
      { label: "Dictionary: quantum Fourier transform", href: "/dictionary/quantum-fourier-transform" },
    ],
    faq: [
      { q: "Is the quantum Fourier transform the same as the discrete Fourier transform?", a: "It applies the same matrix, but to the amplitudes of a quantum state. The difference is in how you get data in and out, not in the mathematics of the map." },
      { q: "Why does a basis state give equal chances for every output?", a: "Because the transform spreads each input over all outputs with the same size and different phases. The phase pattern carries the input value." },
      { q: "What is N here?", a: "N = 2 to the power n, the number of basis states of an n-qubit register." },
    ],
    related: ["building-the-qft-circuit-step-by-step", "qft-versus-the-classical-fft", "period-finding-and-continued-fractions"],
  },
  {
    slug: "building-the-qft-circuit-step-by-step",
    title: "Building the QFT circuit, gate by gate",
    summary: "A Hadamard and a ladder of controlled phase rotations per qubit, then a row of swaps. This guide derives why that circuit equals the Fourier matrix, with a worked three-qubit example.",
    minutes: 10,
    sections: [
      {
        h: "The target: a product of single-qubit states",
        p: [
          "The definition of the QFT sums over N terms, which looks too heavy for a short circuit. The key fact is that the output factorises into a product of n single-qubit states. Write the input integer j in binary as j₁j₂…jₙ, with j₁ the most significant bit. Then the output is a product state in which each qubit carries a different pattern of phases.",
        ],
        formula: [
          "F |j₁ j₂ … jₙ⟩  =  2^(−n/2)  (|0⟩ + e^(2πi·0.jₙ)|1⟩)  (|0⟩ + e^(2πi·0.jₙ₋₁jₙ)|1⟩)  …  (|0⟩ + e^(2πi·0.j₁j₂…jₙ)|1⟩)",
        ],
        list: [
          "The notation 0.j₁j₂…jₙ means the binary fraction j₁/2 + j₂/4 + … + jₙ/2^n. It is j divided by N.",
          "The first factor depends only on the least significant bit. The last factor depends on all the bits. The factors are in reverse order compared with the input, and this is the source of the final swaps.",
          "There is no entanglement in the output of a basis-state input. Every qubit is its own little state, and each is prepared by a short sequence of gates.",
        ],
      },
      {
        h: "One qubit at a time",
        p: [
          "Take the first qubit, holding j₁. A Hadamard gate turns |0⟩ into an equal superposition with a plus sign and |1⟩ into an equal superposition with a minus sign. That minus sign is a phase of e^(2πi·0.j₁), because 0.j₁ is 1/2 when j₁ is 1, and e^(πi) is −1. So a single Hadamard produces the factor (|0⟩ + e^(2πi·0.j₁)|1⟩)/√2.",
          "To bring in the next bit, j₂, we need an extra phase of e^(2πi·j₂/4), which is a quarter turn when j₂ is 1 and nothing when j₂ is 0. A controlled phase gate does that: it multiplies the state by the phase only when its control qubit (holding j₂) is 1. This gate is called R₂. The next bit, j₃, needs an eighth of a turn, which is R₃, and so on. The gate R_k adds a phase of 2π/2^k on the state where both qubits are 1.",
        ],
        table: "rotations",
      },
      {
        h: "Worked example on three qubits",
        p: ["Label the qubits 1, 2 and 3 from the most significant. The circuit is, in order:"],
        list: [
          "Hadamard on qubit 1. Controlled R₂ with control qubit 2 and target qubit 1. Controlled R₃ with control qubit 3 and target qubit 1. Qubit 1 now holds the factor with the phase 0.j₁j₂j₃.",
          "Hadamard on qubit 2. Controlled R₂ with control qubit 3 and target qubit 2. Qubit 2 now holds the factor with phase 0.j₂j₃.",
          "Hadamard on qubit 3. Qubit 3 now holds the factor with phase 0.j₃.",
          "Swap qubit 1 with qubit 3. Qubit 2 stays where it is. The factors are now in the order the definition requires.",
        ],
      },
      {
        h: "Why the swaps are needed",
        p: [
          "After the Hadamards and rotations, the qubit that holds j₁ has become the qubit that carries the longest binary fraction, which is the last factor of the product above. The output is therefore a reversed copy of what the definition asks for. A row of ⌊n/2⌋ swaps puts it right. Some algorithms leave the swaps out and read the register in reverse order, which is fine when the next step is a measurement and the bit order can be fixed in classical processing. Phase estimation is one case where the order matters, so the lab keeps the swaps.",
          "When you press Next in the lab, the last step is named Reverse qubit order. Look at the table before and after: the sizes do not change, only the order of the qubit labels does.",
        ],
      },
      {
        h: "The inverse circuit",
        p: [
          "To undo the transform, run the same gates in the opposite order with every rotation angle negated. The swaps come first, then for each qubit from the last to the first, the controlled rotations with negative angles, and then the Hadamard. The lab’s phase-estimation tab uses this inverse circuit. The first Python check on this page builds the forward circuit in Qiskit, appends its inverse and confirms that the product is the identity for four qubits.",
        ],
      },
      {
        h: "Counting the gates",
        p: [
          "Qubit 1 needs one Hadamard and n − 1 rotations, qubit 2 needs one Hadamard and n − 2, and so on. In total there are n Hadamards and n(n − 1)/2 controlled phases, plus ⌊n/2⌋ swaps. Dorai and Suter give the same count for this serial decomposition, and the first Python check counts the gates in its Qiskit circuit and finds exactly these numbers for 1 to 6 qubits. That is a number of gates that grows like n², where n is the number of qubits, which is the logarithm of the vector length N. The cost guide compares this with the classical fast Fourier transform.",
        ],
        callout: "The circuit is short because the Fourier output factorises into n single-qubit states. That structure, not any trick of simulation, is what makes the QFT cheap.",
      },
    ],
    tryIt: [
      { label: "Lab: step through the circuit for n = 3, one qubit per step", href: "/qft-phase-estimation-lab" },
      { label: "Circuit Builder example: Quantum Fourier Transform", href: "/circuit-builder/examples#quantum-fourier-transform" },
      { label: "Lesson: Qiskit quantum Fourier transform", href: "/learn/qiskit-quantum-fourier-transform" },
    ],
    faq: [
      { q: "Why does the circuit need controlled phase gates?", a: "Each output qubit must carry a phase that depends on several input bits at once. A controlled phase gate lets one qubit’s value change the phase of another." },
      { q: "Can the swaps be skipped?", a: "Yes, if you read the output register in reverse order afterwards. Algorithms that feed the result into another quantum step usually need them." },
      { q: "Is the order of the rotations important?", a: "The controlled phase gates all commute with one another, so the order within one qubit’s ladder does not matter. The Hadamards must come in the order shown." },
    ],
    related: ["what-is-the-quantum-fourier-transform", "approximate-qft-and-gate-counts", "run-qft-and-phase-estimation-in-code"],
  },
  {
    slug: "qft-versus-the-classical-fft",
    title: "The QFT versus the classical FFT: what the speed-up really is",
    summary: "n squared gates on n qubits sounds exponentially cheaper than the n times 2^n steps of the fast Fourier transform. The gap is real, but only if you can load the input and live with reading a single sample.",
    minutes: 8,
    sections: [
      {
        h: "The classical side",
        p: [
          "A direct Fourier transform of N numbers takes about N² operations, since each of the N outputs is a sum of N terms. Cooley and Tukey, in their 1965 paper, give a method whose number of operations is proportional to N log N rather than N², fewer than 2N log₂N in the case they work out, by splitting the sum into smaller sums. They credit an earlier idea of Good, from 1958.",
          "With N = 2^n, the classical cost is about n·2^n arithmetic operations. For n = 30, which means about a billion numbers, that is around thirty billion operations. The count grows a little faster than the vector length itself.",
        ],
      },
      {
        h: "The quantum side",
        p: [
          "The QFT circuit on n qubits uses n(n − 1)/2 controlled phases, n Hadamards and ⌊n/2⌋ swaps, as the previous guide counted. For n = 30 that is 435 + 30 + 15 = 480 gates. The table below puts the exact gate counts next to the classical count. The gap grows without limit, since n² against n·2^n is polynomial against exponential in n.",
        ],
        table: "cost",
      },
      {
        h: "The catch, part one: getting data in",
        p: [
          "The classical FFT starts from a list of N numbers that already sits in memory. The QFT starts from a quantum state whose amplitudes are those numbers. A general state with N arbitrary amplitudes is described by N numbers, so preparing any such state means feeding in all N of them, which is work that grows with N and cancels the advantage before the transform even starts. The QFT only pays off when the input state can be prepared cheaply, for example because it comes out of an earlier quantum step. In Shor’s algorithm, the input is a periodic state produced by modular exponentiation on a superposition, which is cheap relative to N.",
        ],
      },
      {
        h: "The catch, part two: getting data out",
        p: [
          "At the end of the classical FFT, you hold all N output numbers. At the end of the QFT, you hold a quantum state with N amplitudes, and a measurement gives you one n-bit outcome drawn with probability equal to the squared size of the amplitude. You cannot copy the state to read the amplitudes one by one. To estimate all N amplitudes to a fixed accuracy you would need a number of runs that grows with N.",
          "So the QFT is not a drop-in replacement for the FFT. It is a way to make a peak appear at a location that you then read with one or a few measurements. The algorithms that use it are designed so that this is enough: the position of the peak is the answer.",
        ],
      },
      {
        h: "When is it useful?",
        list: [
          "When the input state has hidden structure, such as a period, that the transform will concentrate into a few outputs.",
          "When the input is prepared by a quantum process rather than stored as data.",
          "When the answer you want is a property, such as the period or a phase, that a peak reveals in one measurement.",
        ],
        p: [
          "The two main users are period finding, covered in a separate guide, and phase estimation. Both take advantage of the same fact: a state with a hidden regularity is cheap to make, and the QFT turns the regularity into a readable number.",
        ],
        callout: "Compare like with like. The QFT’s gate count is for a transform you cannot read out in full. The FFT’s operation count is for a transform you can.",
      },
      {
        h: "A fair way to say it",
        p: [
          "It is accurate to say that the QFT circuit has about n² gates, while the method of Cooley and Tukey needs about n·2^n operations for the same linear map on N = 2^n numbers. It is not accurate to say that quantum computers compute Fourier transforms exponentially faster, without adding that the input and output conditions above are part of the claim. The honest summary is that the QFT is a subroutine whose advantage is real inside algorithms that are built to use it.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Gate counts tab: move the qubit slider to 40 and compare", href: "/qft-phase-estimation-lab" },
      { label: "Algorithm page: Shor’s algorithm", href: "/algorithms/shors-algorithm" },
    ],
    faq: [
      { q: "Does the QFT make Fourier analysis of my data faster?", a: "Not for ordinary data. Loading N numbers into amplitudes costs about N operations and reading them back needs many repeated runs." },
      { q: "Where does the exponential gap come from?", a: "From the circuit: n² gates acting on 2^n amplitudes at once. The register is exponentially large in the number of qubits, while the gate count is not." },
      { q: "Is the classical FFT optimal?", a: "This page makes no claim about that. Cooley and Tukey's paper shows a count proportional to N log N, against N² for the direct sum, and that is the comparison used here." },
    ],
    related: ["what-is-the-quantum-fourier-transform", "approximate-qft-and-gate-counts", "period-finding-and-continued-fractions"],
  },
  {
    slug: "quantum-phase-estimation-explained",
    title: "Quantum phase estimation explained",
    summary: "Given a unitary U and one of its eigenvectors, phase estimation reads out the eigenvalue as a binary number. This guide builds the circuit, shows why it works and what happens when the phase does not fit the grid.",
    minutes: 10,
    sections: [
      {
        h: "The problem",
        p: [
          "A unitary operation U multiplies certain special states, its eigenvectors, by a pure phase. If |ψ⟩ is an eigenvector, then U|ψ⟩ = e^(2πiφ)|ψ⟩ for some φ between 0 and 1, which we measure in full turns. The task is to find φ. Kitaev’s 1995 paper built a polynomial-time algorithm for the Abelian stabilizer problem, which includes factoring and the discrete logarithm, on exactly this kind of eigenvalue measurement.",
          "You are allowed to apply U, and controlled versions of U, to the eigenvector as many times as you like. You are not allowed to read the phase directly, because a global phase on a state cannot be measured. The trick is to use the control qubit’s phase, which can be measured by interference.",
        ],
      },
      {
        h: "The circuit",
        list: [
          "Prepare t counting qubits in |0…0⟩ and the target register in the eigenvector |ψ⟩.",
          "Apply a Hadamard to every counting qubit. The counting register is now an equal superposition of all N = 2^t numbers k.",
          "For the counting qubit j, apply a controlled U raised to the power 2^j. The first counting qubit, the most significant one, controls U^(2^(t−1)); the last controls U^1.",
          "Apply the inverse quantum Fourier transform to the counting register.",
          "Measure the counting register. The result m, divided by N, is the estimate of φ.",
        ],
        p: [
          "In the lab the target qubit is the state |1⟩ of U = diag(1, e^(2πiφ)). Because it is an exact eigenvector, it is never changed by the controlled gates, so the simulator leaves it out and applies the kicked-back phase directly to the counting qubit. This is exact, not an approximation, and the tests compare it with the closed-form probabilities.",
        ],
      },
      {
        h: "Why it works: phase kickback",
        p: [
          "A controlled-U with the target in an eigenvector does not change the target. It multiplies the control qubit’s |1⟩ branch by e^(2πiφ). The effect lands on the control, which is why the effect is called phase kickback. With U^(2^j), the phase on that qubit is 2^j·φ turns.",
          "After the Hadamards and all the controlled powers, the counting register holds a state in which every k from 0 to N − 1 has the same size of amplitude and a phase of k·φ turns:",
        ],
        formula: ["(1/√N)  Σ over k  of  e^(2πi·φ·k) |k⟩"],
      },
      {
        h: "Reading the phase with the inverse QFT",
        p: [
          "Compare that state with the output of the QFT on a basis state |m⟩, which is (1/√N) Σ e^(2πi·m·k/N)|k⟩. If φ equals m/N exactly, the two states are identical. So the inverse QFT sends the counting register to |m⟩, and the measurement returns m with certainty. The inverse QFT is therefore a decoder for a phase pattern. The earlier guide on the transform showed that a basis state is encoded as a winding speed, and here we are decoding the winding speed.",
          "Try it in the lab with Snap φ to a t-bit fraction. The chance of the best outcome becomes 100 percent, and the lab prints the largest difference between its simulated and closed-form probabilities. The code guide below runs the same circuit in Qiskit and matches the closed form to 1.1 × 10⁻¹⁵.",
        ],
      },
      {
        h: "When the phase does not fit the grid",
        p: [
          "If φ is not a multiple of 1/N, the register state is not any single basis state’s Fourier image. It is a mix, and measurement returns one of several outcomes. The probability of outcome m depends on the gap δ = φ − m/N between the true phase and the grid point:",
        ],
        formula: ["P(m)  =  ( sin(π·N·δ) / ( N · sin(π·δ) ) )²"],
        table: "qpegrid",
      },
      {
        h: "What you are guaranteed",
        list: [
          "The most likely outcome is always one of the two grid points next to φ, and its chance is at least 4/π², about 40.5 percent.",
          "The chance that the outcome is within one grid step of φ is at least 8/π², about 81.1 percent.",
          "Adding counting qubits shrinks the grid and, together with a few extra qubits, pushes the success chance as close to 1 as you like. The next guide gives the rule.",
        ],
        p: [
          "Cleve, Ekert, Macchiavello and Mosca prove the first bound, 4/π². The second is checked numerically on this page: the second Python check tries every phase that is a multiple of 1/8192, including every midpoint between grid points, for 1 to 10 counting qubits. The lowest chance of the best outcome is 0.4053 and the lowest chance within one step is 0.8106, never below either bound. In the lab you can slide φ over its whole range and watch the readings stay above them.",
        ],
      },
      {
        h: "What if the input is not an eigenvector?",
        p: [
          "Any state can be written as a sum of eigenvectors of U. Run the circuit on such a sum, and the register returns one eigenphase, picked with probability equal to the squared weight of that eigenvector in the input. That is the Two eigenvectors option in the lab: the bar chart is a weighted mix of two single-phase patterns. The practical consequence is that to find a particular eigenvalue you need an input with a good overlap with its eigenvector, and finding such an input is a separate problem that phase estimation itself does not solve.",
        ],
        callout: "Phase estimation reads one eigenvalue of U per run. Which one you get is random, with chances set by the overlap of your input with each eigenvector.",
      },
    ],
    tryIt: [
      { label: "Lab, Phase estimation tab: change φ and watch the peak", href: "/qft-phase-estimation-lab" },
      { label: "Algorithm page: Quantum Phase Estimation", href: "/algorithms/quantum-phase-estimation" },
      { label: "Lesson: Quantum phase estimation", href: "/learn/quantum-phase-estimation" },
    ],
    faq: [
      { q: "Who invented phase estimation?", a: "Alexei Kitaev described the eigenvalue measurement in 1995. Cleve, Ekert, Macchiavello and Mosca present the version with a counting register and an inverse QFT, and write that their approach was motivated by Kitaev's method." },
      { q: "Why is the target register unchanged?", a: "Because it is an eigenvector. The gate multiplies it by a phase, and that phase is moved to the control by the way a controlled operation is defined." },
      { q: "Does the algorithm need to know φ?", a: "No. It outputs an estimate of φ. It needs only the ability to apply controlled powers of U to an input with overlap on the eigenvector." },
    ],
    related: ["how-many-counting-qubits-for-phase-estimation", "period-finding-and-continued-fractions", "what-is-the-quantum-fourier-transform"],
  },
  {
    slug: "how-many-counting-qubits-for-phase-estimation",
    title: "How many counting qubits does phase estimation need?",
    summary: "Accuracy of n bits with failure chance ε costs about n plus a few extra qubits, but the real price is the number of times U must be applied: it doubles with every extra counting qubit.",
    minutes: 8,
    sections: [
      {
        h: "Two knobs: accuracy and confidence",
        p: [
          "With t counting qubits, the grid of possible answers has spacing 1/2^t turns. Doubling the grid resolution costs one qubit. But because the true phase generally falls between grid points, the reading is random, and a tighter promise about how often the reading is good costs more qubits again.",
          "The lab uses a counting rule with two inputs. You choose n, the number of bits of φ you want correct, and ε, the largest chance of failing that you accept. Then the number of counting qubits it treats as enough is:",
        ],
        formula: ["t  =  n + ⌈ log₂( 2 + 1/(2ε) ) ⌉"],
      },
      {
        h: "Reading the rule",
        p: [
          "The first term is the obvious one: n bits of answer need n counting qubits. The second term is the safety margin and depends only on ε, not on n. A failure chance of 25 percent needs 2 extra qubits, 10 percent needs 3, and 1 percent needs 6. The table below lists the values. Cleve, Ekert, Macchiavello and Mosca show that the success chance can be raised to 1 − ε with m + O(log(1/ε)) counting qubits, and give an explicit rule of this kind in an appendix. The lab’s formula is its own version of the idea, so the third Python check tests it: for 2, 4 and 8 bits and ε of 0.25, 0.1 and 0.01, the worst failure chance over all phases, counting an estimate as good when it is within 1/2^n of φ, is at most 0.0504, 0.0253 and 0.0032. The rule is sufficient, not exact. For 4 bits and ε = 0.1 the check finds that 5 counting qubits already suffice, against 7 from the rule, and the lab’s Within one step number lets you test your own φ.",
        ],
        table: "qpequbits",
      },
      {
        h: "The real cost: applications of U",
        p: [
          "Counting qubit j controls U^(2^j). If you build U^(2^j) by applying U that many times, the total number of applications of U across the whole circuit is 1 + 2 + 4 + … + 2^(t−1) = 2^t − 1. So each extra counting qubit doubles the cost, and this exponential factor is the price of a precision that improves like 1/2^t.",
          "This is a feature, not a flaw, because the precision gain is also exponential in t. Estimating a phase to precision 1/N takes about N applications of U. An approach that averages repeated independent readings reduces its error like one over the square root of the number of readings, so reaching precision 1/N that way takes about N² readings. That difference, a cost of about N against about N², is what the deep circuits buy.",
          "In some problems U^(2^j) can be built directly with fewer gates than 2^j repetitions of U. Modular exponentiation in Shor’s algorithm is such a case: U^(2^j) is a multiplication by the number a^(2^j) mod M, which can be worked out in advance by repeated squaring, so each counting qubit needs one modular multiplication rather than 2^j of them. The Shor Resource Lab’s first Python check builds order finding this way. The lab counts nothing here; it simulates exact, ideal gates.",
        ],
      },
      {
        h: "A worked choice",
        p: [
          "Suppose you want 8 bits of φ and can accept a 10 percent chance of a bad reading. The rule gives t = 8 + ⌈log₂(2 + 5)⌉ = 8 + 3 = 11 counting qubits. The deepest controlled gate is U raised to 2^10 = 1,024, and the total number of U applications, if built by repetition, is 2,047.",
          "Now suppose you accept a 1 percent failure chance instead: t = 8 + ⌈log₂(2 + 50)⌉ = 8 + 6 = 14. Three more qubits mean a factor of eight in the cost, for a modest gain in confidence. Slide the two controls in the lab to see this trade-off. The lab does not simulate more than 8 counting qubits, because the full state has to fit in the browser; the rule itself is plain arithmetic and works for any size.",
        ],
      },
      {
        h: "Variants that save qubits",
        p: [
          "Griffiths and Niu showed in 1995 that the Fourier transform before the final measurement can be done semiclassically: each qubit is measured in turn, and its result sets, through a classical signal, how the next one is measured. Dobšíček, Johansson, Shumeiko and Wendin proposed an iterative phase estimation with one ancillary qubit and classical feedback as a benchmark. Its smallest version needs two qubits, and they report that about 7 bits of precision can be reached with fairly limited gate accuracy. These versions read the phase one bit at a time and trade qubits for sequential steps. The accuracy–cost relationship above still applies: more bits need deeper powers of U.",
        ],
        callout: "The qubit count is small. The depth is what grows: each extra bit of precision doubles the length of the longest controlled power of U.",
      },
      {
        h: "On real devices",
        p: [
          "Long controlled powers of U mean deep circuits. Without error correction, noise accumulates over the circuit and wipes out the phase information. The early hardware runs of the transform itself were small: Weinstein, Lloyd and Cory implemented it on a three-qubit nuclear magnetic resonance computer and checked the result with state tomography, and Dorai and Suter implemented it on a two-qubit nuclear magnetic resonance processor. The Noise Lab on this site shows how errors flatten the kind of interference patterns that phase estimation relies on.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Phase estimation tab: How many counting qubits? calculator", href: "/qft-phase-estimation-lab" },
      { label: "Quantum Noise Lab: see how errors flatten interference", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Why does failure chance cost qubits?", a: "Because φ rarely sits exactly on the grid. Extra qubits make the grid finer than the accuracy you want, so the correct n bits are read with high probability even when the last bits are noisy." },
      { q: "Is t = n + something always enough?", a: "The lab's rule passed the third Python check in every case it tried, for 2, 4 and 8 bits. It can be more than a phase needs: for 4 bits and a 10 percent failure chance, 5 counting qubits were already enough." },
      { q: "Can I get the precision without the deep circuits?", a: "Not by this method. The 1/N precision is paid for by running a power of U that is about N long, whether in one deep circuit or across several steps." },
    ],
    related: ["quantum-phase-estimation-explained", "period-finding-and-continued-fractions", "approximate-qft-and-gate-counts"],
  },
  {
    slug: "period-finding-and-continued-fractions",
    title: "Period finding: from a QFT peak to the period",
    summary: "After the QFT, a measurement lands close to a multiple of N/r. Continued fractions turn that reading into the period r. This is the classical post-processing in Shor’s algorithm, shown with exact numbers.",
    minutes: 10,
    sections: [
      {
        h: "The setting",
        p: [
          "Shor’s algorithm for factoring reduces the problem to finding the period r of the function f(x) = a^x mod M, for some number a with no factor in common with M. A register of qubits holds a superposition of the inputs x, and a second register holds f(x). Measuring the second register leaves the first in an equal superposition of the x values that give the same f(x). Since f repeats every r steps, those x values are a, a + r, a + 2r, and so on, a periodic state with an unknown offset.",
          "The lab’s Period finding tab starts at exactly this state. You choose the register size, the period r and the offset, and the page computes the exact output distribution of the QFT.",
        ],
      },
      {
        h: "When r divides N",
        p: [
          "Take N = 2^t. If r divides N, as it does for r = 2, 4 or 8, the output has exactly r peaks at the multiples k·N/r, each with chance 1/r. All other outputs have chance exactly zero. A measurement gives m = k·N/r for a random k from 0 to r − 1, so m/N = k/r. Reduce the fraction k/r to lowest terms. If k and r share no factor, the reduced denominator is r, and the period is found.",
          "The probability that k is coprime to r is φ(r)/r, where φ is Euler’s totient, the count of numbers below r that share no factor with it. For r = 8 that is 4/8 = 50 percent. The table lists the exact chances the lab computes for several values of r on a 6-qubit register, next to φ(r)/r for the cases where r divides 64.",
          "Two rows read zero, r = 6 and r = 10. That is not a failure of the transform. The table uses a denominator bound of 30 on a register of only 64 points, far from Shor’s condition, which for a bound of 30 would need a register of at least 900. A reading of 11 for r = 6, the integer nearest 64/6 ≈ 10.67, has the convergents 0, 1/5, 1/6, 5/29 and 11/64, so with a bound of 30 it decodes to 29, and with a bound of 6 to the correct 6. With the bound set to r, the fifth Python check gives 28.2 percent for r = 6 and 30.0 percent for r = 10. The table keeps the bound of 30 to show what a loose bound does on a small register.",
        ],
        table: "period",
      },
      {
        h: "When r does not divide N",
        p: [
          "In real factoring runs r is not a power of two, so N/r is not a whole number and the peaks are blurred. The QFT output puts most of its probability on the integers closest to k·N/r, but spread across two neighbours. The reading m satisfies |m/N − k/r| ≤ 1/(2N) with a good probability, which the lab reports as the mass on the nearest integer to each multiple.",
          "Shor’s paper chooses the register size, q in his notation and N here, as the power of 2 with M² ≤ N < 2M², where M is the number being factored. Then at most one fraction with a denominator below M lies within 1/(2N) of m/N, and the continued fraction expansion of m/N finds it, since the expansion finds all the best approximations. The fifth Python check tests this for every M from 5 to 64: of 26,506 readings that land within 1/(2N) of a reduced fraction k/r, none has k/r missing from its convergents. With a register only just larger than M, the same readings give the wrong period 23,966 times.",
        ],
      },
      {
        h: "Continued fractions in practice",
        p: [
          "A continued fraction writes a number as an integer plus 1 over an integer plus 1 over …, and the successive truncations, called convergents, are the best rational approximations with growing denominators. The lab computes them with the Euclidean algorithm. Take N = 256 and the reading m = 171. The ratio 171/256 is about 0.668, and its convergents are 0/1, 1/1, 2/3 and 171/256. With a denominator bound of 15, the last convergent allowed is 2/3, so the algorithm proposes r = 3. That is what a period-3 state on 8 qubits produces: the peak for k = 2 sits at 2·256/3 = 170.67, and 171 is the nearest integer.",
          "The bound matters. Without a limit on the denominator you would always accept m/N itself, whose denominator is a power of two. The bound, chosen from what you know about r, picks the convergent that is plausible. In the lab, use the Largest allowed denominator slider to see that a bound lower than r makes recovery fail.",
        ],
      },
      {
        h: "When a run gives only part of the answer",
        list: [
          "If k and r share a factor, the reduced fraction has a smaller denominator that divides r. The lab labels these readings a divisor. They are not wrong, only incomplete.",
          "If m = 0, nothing is learned. The lab labels it nothing.",
          "A reading can also land on a neighbour that gives the wrong fraction. The lab labels it wrong, and in Shor’s algorithm the candidate period is checked by computing a^r mod M.",
        ],
        p: [
          "In practice, one run is often not enough. Collecting denominators from several runs and taking their least common multiple recovers r from partial readings, because each denominator divides r and different runs tend to miss different factors. The probability of a full-period reading per run is the number the lab prints, which is exactly the sum of the outputs that decode to r.",
        ],
        callout: "The quantum step finds a number close to k/r times N. The rest is ordinary arithmetic on a classical computer.",
      },
      {
        h: "Where this sits in Shor’s algorithm",
        p: [
          "After the period r is found, factors of M come from greatest common divisors of a^(r/2) ± 1 with M, provided r is even and a^(r/2) is not −1 mod M. The Shor’s Algorithm Lab on this site walks through that chain on small numbers. This guide has covered only the Fourier part.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Period finding tab: measure and decode, then raise the denominator bound", href: "/qft-phase-estimation-lab" },
      { label: "Shor’s Algorithm Lab: the full factoring chain", href: "/shors-algorithm-lab" },
      { label: "Algorithm page: Shor’s algorithm", href: "/algorithms/shors-algorithm" },
      { label: "People: Peter Shor", href: "/people/peter-shor" },
    ],
    faq: [
      { q: "Why continued fractions and not just rounding?", a: "Rounding m/N gives a fraction with denominator N. Continued fractions find the simplest nearby fraction, which has the small denominator r we want." },
      { q: "What is the chance of success per run?", a: "When r divides N it is φ(r)/r. In other cases the lab sums the exact probabilities of every outcome that decodes to r." },
      { q: "Does the offset affect the answer?", a: "It changes the phases of the peaks but not their positions, so the period can be read without knowing the offset." },
    ],
    related: ["quantum-phase-estimation-explained", "what-is-the-quantum-fourier-transform", "how-many-counting-qubits-for-phase-estimation"],
  },
  {
    slug: "approximate-qft-and-gate-counts",
    title: "The approximate QFT: how many rotations can you drop?",
    summary: "The smallest controlled rotations in the QFT turn the phase by tiny angles. Dropping them cuts the gate count a lot and costs little accuracy. This guide shows the counts and a measured fidelity table.",
    minutes: 8,
    sections: [
      {
        h: "Where the gates are",
        p: [
          "The exact QFT on n qubits uses n(n − 1)/2 controlled phase rotations. Most of them are the long-range ones: qubit 1 is rotated by controls from every other qubit, so it receives the rotations R₂ up to R_n. The rotation R_k turns the phase by 2π/2^k, so the last rotation on a large register turns it by a very small angle.",
          "That matters in practice. The long-range gates link qubits that may be far apart on a chip, and every gate is one more chance for an error. Coppersmith counts about Lm two-bit operations for the approximation on L qubits, against L(L − 1)/2 for the full transform, so dropping the tiniest rotations is attractive when L is large.",
        ],
      },
      {
        h: "The approximation",
        p: [
          "The approximate QFT keeps the Hadamards and the swaps but only the controlled rotations R_k with k at most some cutoff m. Coppersmith introduced it in an IBM research report, RC 19642, from 1994, later posted to arXiv. His version deletes every rotation between qubits m or more places apart, so m = 1 leaves only the Hadamards and m = n gives the full transform, the same convention as the lab’s cutoff. The number of controlled phases kept, for 2 ≤ m ≤ n, is m(m − 1)/2 + (n − m)(m − 1). For n = 8 and m = 3 that is 3 + 10 = 13, against 28 for the full circuit.",
          "The cutoff trades gates against accuracy. The accuracy is measured by fidelity: the squared overlap between the state the approximate circuit produces and the state the exact circuit produces, which is 100 percent when they are identical.",
        ],
        table: "aqft",
      },
      {
        h: "Reading the fidelity table",
        p: [
          "The table is a measurement from this page’s own simulation. For each cutoff it averages the fidelity over six random input states on eight qubits. Random states are a hard, generic test: they have no structure for the transform to concentrate, so every rotation matters somewhere.",
          "Three things stand out. First, a cutoff of R₂ alone, which keeps only the nearest-neighbour rotations, gives a low fidelity: the approximate circuit is far from the true transform on generic states. Second, the fidelity rises quickly as m grows, and by the middle values it is already close to 100 percent. Third, the full cutoff R₈ gives exactly 100 percent, as it must, because nothing has been dropped. The fourth Python check repeats the measurement with 200 random states instead of six and gets 21.2, 72.8, 94.2, 99.0 and 99.9 percent for cutoffs 2 to 6, close to the lab’s six-state averages and rising in the same way.",
          "This is a sample, not a bound. A different set of input states gives different numbers, and structured inputs such as periodic states may behave better or worse. Coppersmith bounds the phase error of the approximation by 2πL·2^(−m) and gives the example L = 500 and m = 20, where the bound is about 3/1000 and each desirable final state loses less than one percent in the magnitude of its amplitude. The bound is useful only when 2^m is far larger than L: for the lab’s 8 qubits and a cutoff of 3 it is 6.28 radians, a full turn, and says nothing. Barenco, Ekert, Suominen and Törmä find that extensive approximations can be made before accuracy suffers, and that with decoherence the approximate transform can perform better than the full one. In the fourth Python check, phase estimation with 8 counting qubits and φ = 0.34 reads the nearest outcome 99.5 percent of the time with the full inverse transform, 92.7 percent with a cutoff of 4 and 97.9 percent with a cutoff of 5.",
        ],
      },
      {
        h: "The full count against the cost of the classical FFT",
        p: [
          "Even the exact circuit is small. For 64 qubits it has 2,016 controlled phases. The approximation matters for hardware, where each long-range two-qubit gate is expensive and error-prone, rather than for asymptotics. The table below repeats the exact counts for comparison.",
        ],
        table: "cost",
      },
      {
        h: "Using the slider",
        p: [
          "In the Gate counts tab, choose a number of qubits and a cutoff. The page shows the gates kept and the average fidelity, with the smallest rotation angle in degrees. For n = 10 you will see the fidelity climb more slowly than for n = 6 at the same cutoff, as longer registers have more rotations that matter. A cutoff that grows with n tracks the accuracy better than a fixed one.",
        ],
        callout: "Dropping rotations is a trade you can measure. Here the numbers come from a simulation of random states, so use them as an illustration and not as a guarantee for your circuit.",
      },
    ],
    tryIt: [
      { label: "Lab, Gate counts tab: Approximate QFT sliders", href: "/qft-phase-estimation-lab" },
      { label: "Circuit Builder example: Quantum Fourier Transform", href: "/circuit-builder/examples#quantum-fourier-transform" },
    ],
    faq: [
      { q: "Who proposed the approximate QFT?", a: "Don Coppersmith, in IBM Research Report RC 19642 from 1994, posted to arXiv in 2002. Barenco, Ekert, Suominen and Törmä studied it further with decoherence." },
      { q: "Does dropping rotations change the algorithm’s answer?", a: "It changes the output state slightly. Whether the final answer is still found with high probability depends on the application." },
      { q: "Is the fidelity in the table a guarantee?", a: "No. It is an average over six random states from this page’s simulation." },
    ],
    related: ["building-the-qft-circuit-step-by-step", "qft-versus-the-classical-fft", "how-many-counting-qubits-for-phase-estimation"],
  },
  {
    slug: "run-qft-and-phase-estimation-in-code",
    title: "Run the QFT and phase estimation in code",
    summary: "A short NumPy script that reproduces the lab’s numbers, a Qiskit outline for a real circuit, and the bit-order mistakes that make results look wrong.",
    minutes: 8,
    sections: [
      {
        h: "Start with NumPy: the matrix and the formula",
        p: [
          "The cleanest check of the lab is a few lines of NumPy. The first function builds the QFT matrix straight from the definition. The second computes the phase-estimation outcome probabilities from the sum of phases that the controlled powers produce, and applies the inverse transform’s decoding by direct summation.",
        ],
        code: [{ title: "The QFT matrix and phase estimation in NumPy", code: DEMO, note: "Output when run for this page on 14 December 2026:\nunitary: True\nF|0> is uniform: True\nbest outcome: 01011 0.34375 chance 0.9536\nsum of chances: 1.0\nchance within one step: 0.9713" }],
      },
      {
        h: "What the script shows",
        list: [
          "The matrix is unitary, so it is a legal quantum operation, and its first column is the equal superposition, which is the QFT of |0⟩.",
          "For a phase of 0.34 turns with five counting qubits, the grid has spacing 1/32 = 0.03125. The nearest grid point is 11/32 = 0.34375, and the best reading lands there about 95 percent of the time. Neighbours 10/32 and 11/32 together carry about 97 percent.",
          "The probabilities add to 1, a cheap sanity check that catches many indexing mistakes.",
        ],
        p: [
          "Matching the lab to a script written separately is a useful habit. The lab prints the largest difference between its gate-level circuit and the closed form for the settings you choose, and the numbers above match the lab’s 95.4 and 97.1 percent for t = 5 and φ = 0.34.",
        ],
      },
      {
        h: "Phase estimation in Qiskit",
        p: [
          "The script below builds the phase estimation circuit for a phase gate with eigenphase 0.34 and five counting qubits, uses Qiskit’s QFTGate for the inverse transform, and compares the state-vector probabilities with the closed form. It was run for this page with Qiskit 2.6.3. Class names change between Qiskit releases, so an older or newer version may need small changes.",
        ],
        code: [{ title: "Phase estimation in Qiskit, compared with the closed form", code: QISKIT, note: "Output when run for this page on 14 December 2026:\nbest bit string: 01011 0.34375 chance 0.9536\nlargest gap to closed form: 1.1e-15\nwithin one step: 0.9713" }],
      },
      {
        h: "Bit order: the usual source of wrong answers",
        p: [
          "This lab puts the most significant bit first. Qiskit does the opposite: qubit 0 is the least significant bit, and printed bit strings are read with qubit 0 on the right. That is why the script above lets counting qubit q control U^(2^q), where the lab’s first qubit controls the largest power. If you build a circuit with the wrong convention, the controlled powers are attached to the wrong qubits, and the result is a distribution that looks scrambled rather than peaked.",
        ],
        list: [
          "If the peak is in the wrong place, suspect the bit order first, then the swaps.",
          "If the register reads as the bit-reversed number, you left the swaps out or used a QFT with swaps turned off.",
          "If the result is flat when you expected a peak, the eigenstate is wrong: check that the target qubit really is in an eigenstate of your gate.",
          "Compare the simulated counts with the closed-form probabilities from the NumPy script before trusting a new circuit.",
        ],
      },
      {
        h: "Reading the counts",
        p: [
          "The output of a run is a set of bit strings with counts. Convert the most common string to an integer m (checking the bit order) and divide by 2^t to get the estimate of φ. With few shots the counts of rarer outcomes are noisy, so compare the shape with the closed form rather than every number. On a noisy device the peak is lower and the neighbouring outcomes are higher, which the Noise Lab shows for simpler circuits.",
        ],
        callout: "A phase estimation circuit is easy to get almost right. Check it against a closed form before reading anything into the result.",
      },
    ],
    tryIt: [
      { label: "Lab: compare your counts with the Phase estimation tab", href: "/qft-phase-estimation-lab" },
      { label: "Lesson: Qiskit quantum Fourier transform", href: "/learn/qiskit-quantum-fourier-transform" },
      { label: "Lesson: Quantum phase estimation", href: "/learn/quantum-phase-estimation" },
    ],
    faq: [
      { q: "Why compare with NumPy?", a: "Because NumPy gives the exact distribution in a few lines, so any difference with your circuit’s counts points to a mistake, not to randomness." },
      { q: "Does the Qiskit code run as shown?", a: "Yes. It was run for this page with Python 3.13 and Qiskit 2.6.3, and its output is printed under it: the best reading 01011 with chance 0.9536 and a largest gap to the closed form of 1.1 × 10⁻¹⁵." },
      { q: "Why does Qiskit print bit strings backwards?", a: "Qiskit labels qubit 0 as the least significant bit and writes it on the right of the string." },
    ],
    related: ["quantum-phase-estimation-explained", "building-the-qft-circuit-step-by-step", "how-many-counting-qubits-for-phase-estimation"],
  },
  {
    slug: "check-qft-in-python",
    title: "Check the lab in Python",
    summary: "Five scripts that test the lab from other directions: the QFT circuit built in Qiskit against the Fourier matrix, the two phase estimation bounds tried on thousands of phases, the lab's counting-qubit rule, the approximate QFT with 200 random states, and continued fractions under Shor's condition.",
    minutes: 12,
    sections: [
      {
        h: "What these checks are for",
        p: [
          "The lab computes its tables with its own TypeScript code. The scripts below test the same statements with code that shares nothing with the lab, and each tests a claim from a source as well. The output under each is what it printed when it was run for this page on 14 December 2026.",
          "A check on examples shows that the code and the statement agree on those examples. Where a statement is a theorem, the proof is in the paper cited for it.",
        ],
      },
      {
        h: "Check 1: the circuit equals the Fourier matrix",
        p: [
          "The first script builds the QFT in Qiskit from Hadamards, controlled phase gates and swaps, in Qiskit's bit order, and compares the resulting unitary with the Fourier matrix written from its definition.",
          "For 1 to 6 qubits the largest gap is between 8.7 × 10⁻¹⁷ and 8.0 × 10⁻¹⁵, which is rounding error. The gate counts are exactly n Hadamards, n(n − 1)/2 controlled phases and ⌊n/2⌋ swaps, the count Dorai and Suter give. The inverse circuit followed by the circuit is the identity for four qubits.",
        ],
        code: [{ title: "Check 1: the QFT circuit in Qiskit against the Fourier matrix", code: CHECK1, note: "Output when run for this page on 14 December 2026:\nn = 1: largest gap 8.7e-17, H 1, controlled phases 0 (n(n-1)/2 = 0), swaps 0\nn = 2: largest gap 2.7e-16, H 2, controlled phases 1 (n(n-1)/2 = 1), swaps 1\nn = 3: largest gap 1.4e-15, H 3, controlled phases 3 (n(n-1)/2 = 3), swaps 1\nn = 4: largest gap 3.8e-15, H 4, controlled phases 6 (n(n-1)/2 = 6), swaps 2\nn = 5: largest gap 5.6e-15, H 5, controlled phases 10 (n(n-1)/2 = 10), swaps 2\nn = 6: largest gap 8.0e-15, H 6, controlled phases 15 (n(n-1)/2 = 15), swaps 3\ninverse circuit times circuit equals identity for n = 4: True" }],
      },
      {
        h: "Check 2: the two bounds for phase estimation",
        p: [
          "The second script computes the closed-form phase estimation probabilities for every phase that is a multiple of 1/8192, which includes every midpoint between grid points, and records the lowest chance of the best outcome and the lowest chance within one grid step.",
          "For every size from 1 to 10 counting qubits, the lowest chance of the best outcome stays at or above 4/π² = 0.4053, the bound Cleve, Ekert, Macchiavello and Mosca prove, and the lowest chance within one step stays at or above 8/π² = 0.8106. Both approach their bounds from above as the register grows, reaching them to four decimals at 7 qubits.",
        ],
        code: [{ title: "Check 2: the 4/π² and 8/π² bounds over thousands of phases", code: CHECK2, note: "Output when run for this page on 14 December 2026:\n4/pi^2 = 0.4053  8/pi^2 = 0.8106\nPhases tried: every multiple of 1/8192, which includes every midpoint between grid points.\nt =  1: lowest chance of the best outcome 0.5000, lowest chance within one step 1.0000\nt =  2: lowest chance of the best outcome 0.4268, lowest chance within one step 0.8536\nt =  3: lowest chance of the best outcome 0.4105, lowest chance within one step 0.8211\nt =  4: lowest chance of the best outcome 0.4066, lowest chance within one step 0.8132\nt =  5: lowest chance of the best outcome 0.4056, lowest chance within one step 0.8112\nt =  6: lowest chance of the best outcome 0.4054, lowest chance within one step 0.8107\nt =  7: lowest chance of the best outcome 0.4053, lowest chance within one step 0.8106\nt =  8: lowest chance of the best outcome 0.4053, lowest chance within one step 0.8106\nt =  9: lowest chance of the best outcome 0.4053, lowest chance within one step 0.8106\nt = 10: lowest chance of the best outcome 0.4053, lowest chance within one step 0.8106" }],
      },
      {
        h: "Check 3: the counting-qubit rule",
        p: [
          "The third script takes the lab's rule t = n + ⌈log₂(2 + 1/(2ε))⌉ and, for each choice of n and ε, finds the worst failure chance over a fine grid of phases. Because the failure chance repeats every grid step, one step of phases covers all of them.",
          "Counted the lab's way, as an estimate more than 1/2^n from φ, the worst failure is 0.0504, 0.0253 and 0.0032 for ε of 0.25, 0.1 and 0.01, always well inside ε. With the stricter target of 1/2^(n+1) used in Cleve and co-workers' appendix, the same t values give at most 0.0994, 0.0504 and 0.0063, still inside ε. The rule is generous: for 4 bits and ε = 0.1, 5 qubits are already enough.",
        ],
        code: [{ title: "Check 3: the counting-qubit rule against the worst phase", code: CHECK3, note: "Output when run for this page on 14 December 2026:\nLab rule, target: estimate within 1/2^n of phi\n  n = 2, eps = 0.25: t = 4, worst failure chance 0.0395\n  n = 2, eps = 0.1: t = 5, worst failure chance 0.0199\n  n = 2, eps = 0.01: t = 8, worst failure chance 0.0025\n  n = 4, eps = 0.25: t = 6, worst failure chance 0.0497\n  n = 4, eps = 0.1: t = 7, worst failure chance 0.0250\n  n = 4, eps = 0.01: t = 10, worst failure chance 0.0031\n  n = 8, eps = 0.25: t = 10, worst failure chance 0.0504\n  n = 8, eps = 0.1: t = 11, worst failure chance 0.0253\n  n = 8, eps = 0.01: t = 14, worst failure chance 0.0032\nCleve et al. rule, target: estimate within 1/2^(n+1) of phi\n  n = 2, eps = 0.25: t = 4, worst failure chance 0.0941\n  n = 2, eps = 0.1: t = 5, worst failure chance 0.0478\n  n = 2, eps = 0.01: t = 8, worst failure chance 0.0060\n  n = 4, eps = 0.25: t = 6, worst failure chance 0.0990\n  n = 4, eps = 0.1: t = 7, worst failure chance 0.0502\n  n = 4, eps = 0.01: t = 10, worst failure chance 0.0063\n  n = 8, eps = 0.25: t = 10, worst failure chance 0.0994\n  n = 8, eps = 0.1: t = 11, worst failure chance 0.0504\n  n = 8, eps = 0.01: t = 14, worst failure chance 0.0063\nSmallest t that meets eps = 0.1 for n = 4 with the lab's target: 5" }],
      },
      {
        h: "Check 4: the approximate QFT",
        p: [
          "The fourth script builds the approximate QFT as a matrix in product form, confirms that the full cutoff gives the Fourier matrix, and averages the fidelity over 200 random states on 8 qubits. It also evaluates Coppersmith's error bound and runs phase estimation with an approximate inverse transform.",
          "The rotation counts kept, 7, 13, 18, 22, 25 and 28 of 28, match the lab, and adding the 8 Hadamards gives the operation counts in Barenco and co-workers' formula. The fidelities are within about one percentage point of the lab's six-state averages. Coppersmith's bound reproduces his example, 0.0030 radians for L = 500 and m = 20. For phase estimation the effect of the cutoff depends on the phase: at φ = 0.123456 cutoffs of 3 to 5 give the same 58.1 percent chance of the nearest reading as the full transform, while at φ = 0.34 a cutoff of 3 lowers it from 99.5 to 69.0 percent.",
        ],
        code: [{ title: "Check 4: the approximate QFT, its bound and its effect on phase estimation", code: CHECK4, note: "Output when run for this page on 14 December 2026:\nfull matrix equals the Fourier matrix: True\nn = 8, 200 random states (the lab averages 6):\n  m = 2: rotations kept 7 of 28, Barenco et al. count L + (2L - m)(m - 1)/2 = 15, average fidelity 0.2124\n  m = 3: rotations kept 13 of 28, Barenco et al. count L + (2L - m)(m - 1)/2 = 21, average fidelity 0.7276\n  m = 4: rotations kept 18 of 28, Barenco et al. count L + (2L - m)(m - 1)/2 = 26, average fidelity 0.9424\n  m = 5: rotations kept 22 of 28, Barenco et al. count L + (2L - m)(m - 1)/2 = 30, average fidelity 0.9902\n  m = 6: rotations kept 25 of 28, Barenco et al. count L + (2L - m)(m - 1)/2 = 33, average fidelity 0.9987\n  m = 8: rotations kept 28 of 28, Barenco et al. count L + (2L - m)(m - 1)/2 = 36, average fidelity 1.0000\nCoppersmith's phase error bound 2*pi*L/2^m:\n  L = 500, m = 20: 0.0030 rad\n  L = 8, m = 3: 6.2832 rad\n  L = 8, m = 5: 1.5708 rad\n  L = 2048, m = 22: 0.0031 rad\nPhase estimation, t = 8, chance of the nearest outcome (exact inverse vs approximate inverse):\n  phi = 0.3: exact 0.8751; m = 2: 0.3570, m = 3: 0.7093, m = 4: 0.8359, m = 5: 0.8705\n  phi = 0.34: exact 0.9947; m = 2: 0.1981, m = 3: 0.6904, m = 4: 0.9273, m = 5: 0.9793\n  phi = 0.123456: exact 0.5808; m = 2: 0.4977, m = 3: 0.5808, m = 4: 0.5808, m = 5: 0.5808" }],
      },
      {
        h: "Check 5: continued fractions and the register size",
        p: [
          "The fifth script works through the continued fractions of 171/256, recomputes the lab's period table, and then tests Shor's condition on the register size for every M from 5 to 64.",
          "The convergents are 0, 1, 2/3 and 171/256, as the period-finding guide says. The period table matches the lab exactly, including the zeros for r = 6 and r = 10, which come from the loose bound of 30 on a 64-point register. With the register size chosen as Shor does, every one of 26,506 readings that land within 1/(2N) of a reduced k/r finds k/r among its convergents. With a register just larger than M, 23,966 of the same readings give the wrong period.",
        ],
        code: [{ title: "Check 5: continued fractions and Shor's condition", code: CHECK5, note: "Output when run for this page on 14 December 2026:\nConvergents of 171/256: ['0', '1', '2/3', '171/256']\nN = 64, denominator bound 30: chance that one reading gives r exactly\n  r = 2: 0.5000  (phi(r)/r = 0.5000)\n  r = 4: 0.5000  (phi(r)/r = 0.5000)\n  r = 8: 0.5000  (phi(r)/r = 0.5000)\n  r = 3: 0.5611\n  r = 5: 0.5834\n  r = 6: 0.0000\n  r = 10: 0.0000\nM from 5 to 64: 26506 readings within 1/(2N) of a reduced k/r, convergent missing in 0\nRegister with N just above M instead: 26506 such readings, wrong period in 23966\nWhy r = 6 and r = 10 give zero above: the bound of 30 is too loose for N = 64.\n  Reading 11 for r = 6 decodes to 29 with bound 30, and to 6 with bound 6\n  r = 6 with the bound set to r: 0.2816\n  r = 10 with the bound set to r: 0.2998" }],
      },
      {
        h: "What the checks do not show",
        list: [
          "They use small registers, where the exact probabilities can be computed directly.",
          "None of them models noise or a real device.",
          "Check 3 tests the lab's rule on a grid of phases and nine cases. It is not a proof for every n and ε.",
          "Check 4's fidelities depend on the random states chosen. They illustrate the trend and are not a bound.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Fourier transform tab, compare the printed difference with check 1", href: "/qft-phase-estimation-lab" },
      { label: "Lab: Period finding tab, r = 6 with the denominator bound at 6", href: "/qft-phase-estimation-lab" },
      { label: "Guide: What the papers report", href: "#what-the-papers-report-on-qft" },
    ],
    faq: [
      { q: "What do I need to run the scripts?", a: "Python 3 with NumPy for checks 2 to 5, and Qiskit for check 1. They were run with Python 3.13, NumPy 2.5 and Qiskit 2.6.3." },
      { q: "Why try phases at multiples of 1/8192?", a: "Because the worst case for phase estimation is a phase exactly halfway between two grid points, and a grid of 1/8192 contains every such midpoint for up to 12 counting qubits." },
      { q: "Does check 3 prove the lab's rule?", a: "No. It checks the worst case over a fine grid of phases for nine combinations of bits and failure chance. Cleve, Ekert, Macchiavello and Mosca give the proof for their own rule." },
      { q: "Why do the fidelities in check 4 differ from the lab's table?", a: "The lab averages six random states and the check averages 200, so the numbers differ by up to about one percentage point. Both rise with the cutoff in the same way." },
    ],
    related: ["run-qft-and-phase-estimation-in-code", "how-many-counting-qubits-for-phase-estimation", "approximate-qft-and-gate-counts"],
  },
  {
    slug: "what-the-papers-report-on-qft",
    title: "What the papers report",
    summary: "What each source on this page says, in a few lines: the classical FFT, Shor's use of the transform, Kitaev's eigenvalue measurement and Cleve and co-workers' phase estimation, the semiclassical and iterative versions, the approximate QFT, and the first hardware runs.",
    minutes: 8,
    sections: [
      {
        h: "The classical transform",
        p: [
          "Cooley and Tukey's 1965 paper gives a method for the discrete Fourier transform whose number of operations is proportional to N log N rather than the N² of the direct sum, with fewer than 2N log₂N operations in the case they work out. They credit an earlier idea of Good, from 1958. This is the classical method that the gate count of the QFT is compared with on this page.",
        ],
      },
      {
        h: "Period finding",
        p: [
          "Shor posted his factoring paper to arXiv in August 1995. It chooses a register size q, a power of 2 with n² ≤ q < 2n² for the number n being factored, and recovers the period from the measured c/q with a continued fraction expansion. Because q > n², at most one fraction with a denominator below n lies within 1/2q of c/q, and the expansion, which finds all the best approximations, finds it. The fifth Python check confirms this on every number from 5 to 64.",
        ],
      },
      {
        h: "Phase estimation",
        p: [
          "Kitaev's paper, submitted in November 1995, gives a polynomial-time quantum algorithm for the Abelian stabilizer problem, which includes factoring and the discrete logarithm. It is built on a procedure that measures an eigenvalue of a unitary operator, and Kitaev notes that it also gives a polynomial-time Fourier transform for any finite Abelian group.",
          "Cleve, Ekert, Macchiavello and Mosca present phase estimation as a network of controlled powers U^(2^k) followed by an inverse Fourier transform. They prove that the best m-bit estimate is obtained with probability at least 4/π², about 0.405, and that the success probability can be raised to 1 − ε with m + O(log(1/ε)) qubits. They write that their approach was motivated by Kitaev's method.",
        ],
      },
      {
        h: "Fewer qubits: semiclassical and iterative versions",
        p: [
          "Griffiths and Niu showed in 1995 that the Fourier transform before a measurement can be done one qubit at a time: each qubit is measured, and the result sets, through a classical signal, how the next one is measured. The two-qubit gates of the transform become one-qubit gates under classical control.",
          "Dobšíček, Johansson, Shumeiko and Wendin, in a paper submitted in 2006, proposed iterative phase estimation with one ancillary qubit and classical feedback as a benchmark for small processors. Its smallest version needs two qubits, which they discuss for a superconducting circuit, and they report that about 7 bits of precision can be reached with fairly limited gate accuracy.",
        ],
      },
      {
        h: "The approximate QFT",
        p: [
          "Coppersmith's 1994 IBM report deletes the rotations between qubits m or more places apart. On L qubits that leaves about Lm two-bit operations instead of L(L − 1)/2, and the phase error is at most 2πL·2^(−m). For L = 500 and m = 20 the bound is about 3/1000, and each desirable final state loses less than one percent in the magnitude of its amplitude.",
          "Barenco, Ekert, Suominen and Törmä count L(L + 1)/2 operations for the full transform and L + (2L − m)(m − 1)/2 for the approximate one. They find that extensive approximations can be made before the accuracy of the approximate transform suffers, and that with decoherence it can perform better than the full transform.",
        ],
      },
      {
        h: "On hardware",
        p: [
          "Weinstein, Lloyd and Cory implemented the QFT on a three-qubit nuclear magnetic resonance quantum computer, submitted in 1999, and evaluated it with a fidelity measure and state tomography. Dorai and Suter, in 2002, implemented it on a two-qubit nuclear magnetic resonance processor and described the serial decomposition into n Hadamards, n(n − 1)/2 controlled phase gates and n/2 swaps, the same count as the lab and the first Python check.",
        ],
      },
      {
        h: "How to read these sources",
        list: [
          "Separate what is proved, such as the 4/π² bound, from what is a construction, such as the counting rules, and from what is measured, such as the hardware runs.",
          "Check the convention for the cutoff of an approximate QFT. Coppersmith's and the lab's count the cutoff the same way, but other papers may not.",
          "Check whether a qubit count includes the qubits that hold U's eigenvector. The counting rules on this page count only the counting register.",
          "Check the bit order before comparing a circuit with a formula, since Qiskit puts the least significant qubit first.",
        ],
        callout: "The papers give the bounds and the constructions. This page adds exact simulations that show those bounds and constructions holding on small registers.",
      },
    ],
    tryIt: [
      { label: "Research: Kitaev, the Abelian stabilizer problem (1995)", href: "/research/kitaev-abelian-stabilizer-phase-estimation-1995" },
      { label: "Research: Shor, prime factorization", href: "/research/shor-prime-factorization-1997" },
      { label: "Guide: Check the lab in Python", href: "#check-qft-in-python" },
    ],
    faq: [
      { q: "Did Shor use phase estimation?", a: "Shor's paper finds a period with a Fourier transform and continued fractions. Kitaev's 1995 paper reached factoring through an eigenvalue measurement, and Cleve, Ekert, Macchiavello and Mosca put both in the form of phase estimation." },
      { q: "Is the 4/π² bound proved or measured?", a: "Proved, by Cleve, Ekert, Macchiavello and Mosca. The second Python check on this page also measures it on thousands of phases." },
      { q: "Has the QFT been run on hardware?", a: "Yes, on small nuclear magnetic resonance machines: three qubits by Weinstein, Lloyd and Cory, and two qubits by Dorai and Suter." },
      { q: "Is the approximate QFT always worse than the full one?", a: "Not with noise. Barenco and co-workers find that with decoherence the approximate transform can perform better than the full one." },
    ],
    related: ["what-is-the-quantum-fourier-transform", "quantum-phase-estimation-explained", "check-qft-in-python"],
  },
];
