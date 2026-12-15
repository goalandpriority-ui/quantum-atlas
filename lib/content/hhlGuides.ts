import type { Reference } from "@/lib/content/gatesGuide";

export const HHL_REVIEWED = "14 December 2026";

export type HSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "clock" | "kappa" | "four" | "scaling";
};

export type HHLGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: HSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "A. W. Harrow, A. Hassidim and S. Lloyd, “Quantum algorithm for linear systems of equations”, arXiv:0811.3171, Physical Review Letters (2009)", url: "https://ar5iv.labs.arxiv.org/html/0811.3171", note: "Used for the problem statement and its assumptions, the running time Õ(log(N) s² κ²/ε), the comparison with conjugate gradient at O(Ns√κ log(1/ε)) for positive definite matrices and O(Nsκ log(1/ε)) otherwise, the clock register with sine-shaped starting weights and evolution time t₀ = O(κ/ε), the rotation by C/λ̃ with C = O(1/κ), the success probability of order 1/κ² and O(κ) amplification rounds, the output |x⟩ and the estimate of ⟨x|M|x⟩, the statement that reading out all components needs at least N repetitions, the embedding of a non-Hermitian matrix, and the argument that a fast classical algorithm for the same task is highly unlikely because it would simulate quantum circuits efficiently." },
  { label: "S. Aaronson, “Read the fine print”, Nature Physics 11, 291–293 (2015)", url: "https://scottaaronson.com/papers/qml.pdf", note: "Used for the four caveats of HHL: loading b quickly, applying e^(−iAt) efficiently, a well-conditioned matrix, and an output that is a quantum state rather than x; the running time growing roughly like log(n) κ s/ε; the remark that a quantum RAM would have to be passive; and the points that Clader and co-workers could not rule out a classical competitor and that a classical sampling method comes within a quadratic factor of one related quantum algorithm. The journal, volume and pages are from the Nature Physics article page." },
  { label: "A. Ambainis, “Variable time amplitude amplification and a faster quantum algorithm for solving systems of linear equations”, arXiv:1010.4458 (submitted 21 October 2010)", url: "https://arxiv.org/abs/1010.4458", note: "Used for the improvement of the HHL running time from O(κ² log N) to O(κ log³ κ log N)." },
  { label: "A. M. Childs, R. Kothari and R. D. Somma, “Quantum algorithm for systems of linear equations with exponentially improved dependence on precision”, arXiv:1511.02306 (submitted 7 November 2015, revised 29 September 2017)", url: "https://arxiv.org/abs/1511.02306v2", note: "Used for the statement that HHL runs in time poly(log N, 1/ε) and that the new algorithm’s running time is polynomial in log(1/ε), an exponential improvement in the dependence on precision." },
  { label: "B. D. Clader, B. C. Jacobs and C. R. Sprouse, “Preconditioned quantum linear system algorithm”, Physical Review Letters 110, 250504 (2013), arXiv:1301.2340", url: "https://arxiv.org/abs/1301.2340.pdf", note: "Used for the preconditioner made compatible with the quantum algorithm, the authors’ claim that it widens the set of problems with an exponential speedup, and their application to the electromagnetic scattering cross section of a target." },
  { label: "E. Tang, “A quantum-inspired classical algorithm for recommendation systems”, arXiv:1807.04271 (submitted 10 July 2018)", url: "https://arxiv.org/abs/1807.04271v3", note: "Used for the classical algorithm that samples from a low-rank approximation in time polynomial in the rank and logarithmic in the dimensions, given ℓ²-norm sampling access, only polynomially slower than the quantum recommendation system of Kerenidis and Prakash, and its conclusion that the quantum algorithm does not give an exponential speedup." },
  { label: "J. R. Shewchuk, “An introduction to the conjugate gradient method without the agonizing pain”, edition 1, 4 August 1994, Carnegie Mellon University", url: "https://pages.stat.wisc.edu/~bwu62/771/shewchuk1994.pdf", note: "Used for the conjugate gradient bound of about ½ √κ ln(2/ε) iterations, the error bound 2((√κ − 1)/(√κ + 1))^i, the cost of each iteration being dominated by a matrix-vector product with one operation per non-zero entry, the requirement of a symmetric positive definite matrix, and the remark that the method usually converges faster than the bound." },
  { label: "X.-D. Cai and co-workers, “Experimental quantum computing to solve systems of linear equations”, arXiv:1302.4310", url: "https://ar5iv.arxiv.org/html/1302.4310", note: "Used for the photonic demonstration on four qubits with the 2 by 2 matrix [[1.5, 0.5], [0.5, 1.5]], eigenvalues 1 and 2, three input vectors, fidelities 0.993, 0.825 and 0.836, and the description of how the circuit was compiled to four qubits and four entangling gates with a semiclassical inverse phase estimation." },
  { label: "S. Barz and co-workers, “Solving systems of linear equations on a quantum computer”, arXiv:1302.1210 (submitted 5 February 2013)", url: "https://arxiv.org/abs/1302.1210", note: "Used for the photonic demonstration with polarisation-encoded qubits and two consecutive entangling gates on one pair of qubits, the first heralded by measuring two ancillary photons." },
  { label: "J. Pan and co-workers, “Experimental realization of quantum algorithm for solving linear systems of equations”, Physical Review A 89, 022313 (2014), arXiv:1302.1946", url: "https://ui.adsabs.harvard.edu/abs/2014PhRvA..89b2313P/abstract", note: "Used for the nuclear magnetic resonance demonstration on a 2 by 2 system with four-qubit final states and fidelities above 96 percent." },
  { label: "D. W. Berry, “High-order quantum algorithm for solving linear differential equations”, arXiv:1010.2745 (submitted 13 October 2010)", url: "https://arxiv.org/abs/1010.2745?context=cs", note: "Used for the extension of quantum simulation methods to general inhomogeneous sparse linear differential equations, with the solution encoded in amplitudes so that global features of it can be extracted." },
];

const DEMO = `import numpy as np

def clock_probs(phi, m):
    # exact quantum phase estimation: probability of each clock outcome k
    n = 2 ** m
    return np.array([abs(sum(np.exp(2j * np.pi * j * (phi - k / n)) for j in range(n))) ** 2 / n ** 2
                     for k in range(n)])

def hhl(lam, U, b, m):
    lam = np.asarray(lam, float)
    n = 2 ** m
    scale = lam.max() * n / (n - 1)       # largest eigenvalue sits on the top grid point
    c = lam.min()                          # rotation constant C
    beta = U.T @ b                         # weights of b on the eigenvectors
    g = []
    for l in lam:
        p = clock_probs(l / scale, m)
        g.append(sum(p[k] * min(1.0, c / (k * scale / n)) for k in range(1, n)))
    out = U @ (beta * np.array(g))         # unnormalised output state (clock 0, ancilla 1)
    return out @ out, out / np.linalg.norm(out)

t = np.radians(30)
U = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]])
p = np.radians(20)
b = np.array([np.cos(p), np.sin(p)])
lam = [1.0, 0.25]
A = U @ np.diag(lam) @ U.T

x = np.linalg.solve(A, b)                  # classical answer
x_hat = x / np.linalg.norm(x)
print("classical solution", np.round(x, 4), "normalised", np.round(x_hat, 4))

for m in (2, 4, 6, 8):
    success, state = hhl(lam, U, b, m)
    fidelity = (state @ x_hat) ** 2
    print(f"clock qubits {m}: success {success:.5f}  fidelity {fidelity:.6f}")

for kappa in (2, 5, 10, 20):
    success, state = hhl([1.0, 1.0 / kappa], U, b, 6)
    print(f"kappa {kappa}: success {success:.4f}  amplification rounds {np.pi / 4 / np.sqrt(success):.1f}")
`;

const CHECK1 = `import numpy as np

# Exact phase estimation: with an m-qubit clock (N = 2^m grid points) and true phase phi,
# outcome k has probability |(1/N) sum_j exp(2 pi i j delta)|^2 = |sin(N pi delta) / (N sin(pi delta))|^2, delta = phi - k/N.
def by_sum(phi, m):
    N = 2 ** m
    j = np.arange(N)
    return np.array([abs(np.exp(2j * np.pi * j * (phi - k / N)).sum()) ** 2 / N ** 2 for k in range(N)])

def closed_form(phi, m):
    N = 2 ** m
    out = []
    for k in range(N):
        delta = phi - k / N
        s = np.sin(np.pi * delta)
        out.append(1.0 if abs(s) < 1e-12 else (np.sin(N * np.pi * delta) / (N * s)) ** 2)
    return np.array(out)

worst = 0
for m in (2, 4, 6):
    for phi in np.linspace(0, 1, 97, endpoint=False):
        a, b = by_sum(phi, m), closed_form(phi, m)
        worst = max(worst, abs(a - b).max(), abs(a.sum() - 1))
print(f"sum and closed form agree, and probabilities add to 1: largest gap {worst:.1e}")

print("phase exactly on grid point 5 of 16: probability of outcome 5 =", round(by_sum(5 / 16, 4)[5], 6))
print("phase halfway between grid points (d = 0.5):")
for m in (2, 4, 6, 8):
    N = 2 ** m
    p = by_sum((5.5) / N if N > 8 else 1.5 / N, m)
    top2 = sorted(p)[-2:]
    print(f"  m = {m}: two nearest outcomes {top2[1]:.4f} each, together {sum(top2):.4f}, all others {1 - sum(top2):.4f}")
print("limit for many clock qubits: each nearest outcome 4/pi^2 =", round(4 / np.pi ** 2, 4), " together 8/pi^2 =", round(8 / np.pi ** 2, 4))`;

const CHECK2 = `import numpy as np
from scipy.linalg import expm
from qiskit import QuantumCircuit
from qiskit.circuit.library import QFTGate, UnitaryGate, RYGate
from qiskit.quantum_info import Statevector

# Build the HHL circuit gate by gate (phase estimation, controlled rotation, inverse phase estimation),
# simulate the state vector, keep the part with clock |0> and ancilla |1>, and compare with the
# eigenbasis formula that the lab uses: g_j = sum_k p(k|j) * min(1, C / lambda_k).

def eigen_formula(lam, U, b, m):
    N = 2 ** m; scale = max(lam) * N / (N - 1); C = min(lam)
    def probs(phi):
        j = np.arange(N)
        return np.array([abs(np.exp(2j * np.pi * j * (phi - k / N)).sum()) ** 2 / N ** 2 for k in range(N)])
    g = [sum(probs(l / scale)[k] * min(1.0, C / (k * scale / N)) for k in range(1, N)) for l in lam]
    out = U @ ((U.T @ b) * np.array(g))
    return out @ out, out / np.linalg.norm(out)

def hhl_circuit(A, b, m, lam_max, C):
    nd = int(np.log2(len(b))); N = 2 ** m; scale = lam_max * N / (N - 1)
    qc = QuantumCircuit(nd + m + 1)
    data, clock, anc = list(range(nd)), list(range(nd, nd + m)), nd + m
    qc.initialize(b / np.linalg.norm(b), data)
    W = expm(2j * np.pi * A / scale)                      # eigenvalue lambda -> phase lambda / scale
    def qpe(circ):
        for q in clock: circ.h(q)
        for i, q in enumerate(clock):
            circ.append(UnitaryGate(np.linalg.matrix_power(W, 2 ** i)).control(1), [q] + data)
        circ.append(QFTGate(m).inverse(), clock)
    est = QuantumCircuit(nd + m + 1); qpe(est)
    qc.compose(est, inplace=True)
    for k in range(1, N):                                  # clock value k stands for eigenvalue k * scale / N
        theta = 2 * np.arcsin(min(1.0, C / (k * scale / N)))
        qc.append(RYGate(theta).control(m, ctrl_state=k), clock + [anc])
    qc.compose(est.inverse(), inplace=True)
    psi = Statevector(qc).data.reshape(2, N, 2 ** nd)     # index order: ancilla, clock, data
    keep = psi[1, 0, :]
    return float(np.vdot(keep, keep).real), keep / np.linalg.norm(keep), qc

def run(name, lam, U, b, ms):
    A = U @ np.diag(lam) @ U.T
    x = np.linalg.solve(A, b); xh = x / np.linalg.norm(x)
    for m in ms:
        ps, st, qc = hhl_circuit(A, b, m, max(lam), min(lam))
        pf, sf = eigen_formula(np.array(lam), U, b, m)
        fid = abs(np.vdot(xh, st)) ** 2
        print(f"{name}, {m} clock qubits: circuit success {ps:.5f} formula {pf:.5f} | circuit fidelity {fid:.6f} "
              f"| overlap of circuit and formula states {abs(np.vdot(st, sf)) ** 2:.12f} | qubits {qc.num_qubits}")

t, p = np.radians(30), np.radians(20)
U2 = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]]); b2 = np.array([np.cos(p), np.sin(p)])
run("2 by 2, eigenvalues 1 and 0.25", [1.0, 0.25], U2, b2, (2, 4, 6))
h = np.array([[1, 1], [1, -1]]); U4 = np.kron(h, h) / 2; b4 = np.array([1.0, 2, 0, -1]); b4 /= np.linalg.norm(b4)
run("4 by 4, eigenvalues 1, 0.7, 0.4, 0.2", [1.0, 0.7, 0.4, 0.2], U4, b4, (4, 6))`;

const CHECK3 = `import numpy as np

# Success probability against the condition number, the ideal value sum beta_j^2 (C/lambda_j)^2,
# its split into the two eigen-directions, and what amplitude amplification does with it.
def probs(phi, m):
    N = 2 ** m; j = np.arange(N)
    return np.array([abs(np.exp(2j * np.pi * j * (phi - k / N)).sum()) ** 2 / N ** 2 for k in range(N)])
def hhl(lam, U, b, m):
    lam = np.asarray(lam, float); N = 2 ** m; scale = lam.max() * N / (N - 1); C = lam.min()
    g = np.array([sum(probs(l / scale, m)[k] * min(1.0, C / (k * scale / N)) for k in range(1, N)) for l in lam])
    out = U @ ((U.T @ b) * g); return float(out @ out)

t, p = np.radians(30), np.radians(20)
U = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]]); b = np.array([np.cos(p), np.sin(p)])
beta = U.T @ b
print("weights of b on the eigenvectors (eigenvalue 1, eigenvalue 1/kappa):", np.round(beta ** 2, 4))
print("kappa  success(6 clock qubits)  ideal  large-eigenvalue part  small-eigenvalue part  1/kappa^2")
for kappa in (2, 5, 10, 20, 100):
    lam = [1.0, 1.0 / kappa]; C = 1.0 / kappa
    parts = beta ** 2 * (C / np.array(lam)) ** 2
    print(f"{kappa:5d}  {hhl(lam, U, b, 6):.4f}                   {parts.sum():.4f} {parts[0]:.5f}               {parts[1]:.4f}                 {1 / kappa ** 2:.5f}")

print("worst case, b along the eigenvector with eigenvalue 1: ideal success = 1/kappa^2")
for kappa in (2, 10, 100):
    print(f"  kappa {kappa}: {(1 / kappa) ** 2:.4g}")

# Amplitude amplification: with success probability P = sin^2(theta), r rounds give sin^2((2r+1) theta).
print("amplitude amplification: rounds r = round(pi/(4 theta) - 1/2), success after r rounds, (pi/4)/sqrt(P)")
for P in (0.2716, 0.0665, 0.0374, 0.0313, 1e-4):
    th = np.arcsin(np.sqrt(P)); r = int(round(np.pi / (4 * th) - 0.5))
    print(f"  P = {P:<7}: r = {r:3d}, success after r rounds {np.sin((2 * r + 1) * th) ** 2:.4f}, (pi/4)/sqrt(P) = {np.pi / 4 / np.sqrt(P):.1f}")
print("rounds for the worst case P = 1/kappa^2 grow like kappa:", [int(round(np.pi / (4 * np.arcsin(1 / k)) - 0.5)) for k in (10, 100, 1000)])`;

const CHECK4 = `import numpy as np

# 1. Gaussian elimination: count the multiplications and additions of a plain implementation.
def elimination_ops(N):
    ops = 0
    for k in range(N - 1):
        rows = N - k - 1; cols = N - k
        ops += rows * (1 + 2 * cols)        # one division for the factor, then a multiply and a subtract per entry
    return ops
for N in (10, 100, 1000):
    print(f"Gaussian elimination, N = {N}: {elimination_ops(N):.4g} operations, (2/3) N^3 = {2 / 3 * N ** 3:.4g}, ratio {elimination_ops(N) / (2 / 3 * N ** 3):.3f}")

# 2. Conjugate gradient on a sparse symmetric positive definite matrix: the 1D Laplacian, 3 non-zeros per row.
def cg_iterations(A, b, eps):
    x = np.zeros_like(b); r = b.copy(); d = r.copy(); xs = np.linalg.solve(A, b)
    e0 = np.sqrt((xs) @ A @ (xs)); i = 0
    while True:
        e = xs - x
        if np.sqrt(e @ A @ e) <= eps * e0: return i
        q = A @ d; a = (r @ r) / (d @ q); x = x + a * d; rn = r - a * q
        d = rn + (rn @ rn) / (r @ r) * d; r = rn; i += 1

rng = np.random.default_rng(7)
print("conjugate gradient, 1D Laplacian, error in the A-norm reduced by eps = 1e-6:")
for N in (50, 100, 200, 400):
    A = 2 * np.eye(N) - np.eye(N, k=1) - np.eye(N, k=-1)
    w = np.linalg.eigvalsh(A); kappa = w.max() / w.min()
    b = rng.normal(size=N)
    it = cg_iterations(A, b, 1e-6)
    rho = (np.sqrt(kappa) - 1) / (np.sqrt(kappa) + 1)
    from_eq52 = int(np.ceil(np.log(1e-6 / 2) / np.log(rho)))
    print(f"  N = {N:3d}: kappa {kappa:9.1f}, iterations used {it:4d}, smallest i with 2 rho^i <= eps {from_eq52:5d}, "
          f"1/2 sqrt(kappa) ln(2/eps) = {0.5 * np.sqrt(kappa) * np.log(2 / 1e-6):7.1f}")

# 3. The lab's cost sketch: expressions, not timings.
print("cost sketch (log2 N, kappa, s, eps): elimination (2/3)N^3 | CG s N (1/2) sqrt(kappa) ln(2/eps) | HHL log2(N) s^2 kappa^2 / eps")
for l, k, s, e in ((20, 100, 10, 3), (30, 100, 10, 3), (30, 10000, 10, 3), (40, 100, 100, 6)):
    N = 2 ** l; eps = 10.0 ** -e
    print(f"  ({l}, {k}, {s}, 1e-{e}): {2 / 3 * N ** 3:.2e} | {s * N * 0.5 * np.sqrt(k) * np.log(2 / eps):.2e} | {l * s * s * k * k / eps:.2e}")`;

const CHECK5 = `import numpy as np

# 1. Reading the 4 by 4 output state by repeated measurement in the computational basis.
h = np.array([[1, 1], [1, -1]]); U = np.kron(h, h) / 2
lam = np.array([1.0, 0.7, 0.4, 0.2]); b = np.array([1.0, 2, 0, -1]); b /= np.linalg.norm(b)
A = U @ np.diag(lam) @ U.T
x = np.linalg.solve(A, b); xh = x / np.linalg.norm(x)
print("normalised solution", np.round(xh, 4), " outcome probabilities", np.round(xh ** 2, 4))
rng = np.random.default_rng(11)
for shots in (100, 1000, 10000, 100000):
    est = np.array([rng.multinomial(shots, xh ** 2) / shots for _ in range(500)])
    err = np.abs(np.sqrt(est) - np.abs(xh)).mean(axis=0)
    print(f"  {shots:6d} shots: mean error in |amplitude| {np.round(err, 4)}, times sqrt(shots) {np.round(err * np.sqrt(shots), 3)}")
print("  the signs of the amplitudes (the -0.6301) never appear in these counts")
p_small = xh[0] ** 2
print(f"  chance of seeing outcome 00 at least once in 100 shots: {1 - (1 - p_small) ** 100:.3f}; expected count in 1000 shots: {1000 * p_small:.1f}")

# 2. A non-Hermitian A: embed it in the Hermitian matrix [[0, A], [A^dagger, 0]] and solve with right side (b, 0).
rng = np.random.default_rng(5)
A = rng.normal(size=(3, 3)) + 1j * rng.normal(size=(3, 3)); b = rng.normal(size=3) + 0j
Cm = np.block([[np.zeros((3, 3)), A], [A.conj().T, np.zeros((3, 3))]])
y = np.linalg.solve(Cm, np.concatenate([b, np.zeros(3)]))
print("non-Hermitian 3 by 3: embedded matrix Hermitian", np.allclose(Cm, Cm.conj().T),
      "| first half of y is zero", np.allclose(y[:3], 0), "| second half equals A^-1 b", np.allclose(y[3:], np.linalg.solve(A, b)))
w = np.linalg.eigvalsh(Cm)
print("  eigenvalues of the embedded matrix come in pairs +-sigma:", np.round(np.sort(np.abs(w)), 4),
      "| singular values of A:", np.round(np.sort(np.linalg.svd(A, compute_uv=False)), 4))`;

export const guides: HHLGuide[] = [
  {
    slug: "what-hhl-solves-and-what-it-returns",
    title: "What HHL solves, and what it returns",
    summary: "HHL takes a matrix A and a vector b and prepares a quantum state proportional to the solution of A x = b. This guide separates that carefully from solving the system, lists every assumption, and works a 2 by 2 example.",
    minutes: 10,
    sections: [
      {
        h: "The problem",
        p: [
          "A system of linear equations asks for the vector x that satisfies A x = b, where A is a known N by N matrix and b a known vector of length N. Classical methods find all N entries of x. The HHL algorithm, named for Harrow, Hassidim and Lloyd, does something narrower. Given a Hermitian matrix A and a quantum state |b⟩ whose amplitudes are the entries of b, it prepares a quantum state |x⟩ whose amplitudes are proportional to the entries of the solution.",
          "The difference between those two sentences is the single most important thing to understand about the algorithm. A quantum state of n qubits holds 2^n amplitudes, but you cannot read the amplitudes out directly. Measuring the state gives one basis outcome at random, with probability equal to the squared amplitude. HHL therefore hands you something you can sample from or compute averages with, not a list of numbers.",
        ],
        formula: ["A x = b    →    |x⟩ = A⁻¹|b⟩ / ‖A⁻¹|b⟩‖"],
      },
      {
        h: "What you can do with |x⟩",
        list: [
          "Estimate an expectation value ⟨x|M|x⟩ for an operator M you can measure. Examples are the weight of x on a chosen subset of entries, or an overlap with another state.",
          "Compare two solutions, for instance to ask whether x for one right-hand side is close to x for another.",
          "Sample entries of x with probability proportional to their squared size.",
        ],
        p: [
          "What you cannot do cheaply is read every entry. Estimating each of N amplitudes to useful accuracy needs many repeated runs, and the original paper itself notes that reading out all the components needs at least N repetitions. That cancels any speedup from the circuit being short. This is the output caveat, and the third guide of this lab returns to it.",
        ],
      },
      {
        h: "The assumptions, listed plainly",
        list: [
          "A is Hermitian. The original paper handles a non-Hermitian A by solving with the Hermitian matrix [[0, A], [A†, 0]] of twice the size and right-hand side (b, 0), whose solution is (0, x). The fifth Python check confirms this for a random 3 by 3 complex matrix.",
          "A is sparse, or otherwise has a structure that lets you simulate evolution under A efficiently. The algorithm runs the evolution e^(iAt) as a subroutine.",
          "The state |b⟩ can be prepared efficiently. Loading an arbitrary list of N numbers into amplitudes is itself a hard problem in general.",
          "The condition number κ, the ratio of the largest to the smallest eigenvalue magnitude, is not large. The running time grows with κ.",
          "You only need a property of the solution, not the whole solution, and a limited accuracy.",
        ],
        p: ["The paper’s abstract states a running time polynomial in log N and κ, and its analysis gives Õ(log(N) s² κ²/ε), where s is the number of non-zero entries per row and ε the error. For comparison the paper takes the conjugate gradient method, which for a positive definite matrix needs O(√κ log(1/ε)) matrix-vector products of cost O(Ns) each, O(Ns√κ log(1/ε)) in total, and O(Nsκ log(1/ε)) when the matrix is not positive definite. The dependence on N is where the ‘exponential speedup’ language comes from. The dependence on κ is worse on the quantum side, and every one of the assumptions above is a place where a real problem may fail to qualify."],
      },
      {
        h: "A 2 by 2 example",
        p: [
          "Take a matrix with eigenvalues 1 and 0.25, eigenvectors rotated by 30 degrees from the coordinate axes, and a vector b pointing 20 degrees from the first axis. A classical solve gives x = (1.2002, −0.1091), which normalised is (0.9959, −0.0906). The NumPy program in the guide on running HHL in code reproduces these numbers.",
          "HHL with six clock qubits, simulated exactly in the lab and built gate by gate in the Qiskit circuit of the second Python check, outputs a state with overlap squared 0.999871 with that normalised vector, and the probability of the successful measurement outcome is 0.08935. The state is almost right, and the small error comes from the finite clock register, which the clock-precision guide explains. The success probability tells you that about one run in eleven is useful, and the condition-number guide explains what controls it.",
        ],
        table: "clock",
      },
      {
        h: "Common mistakes",
        list: [
          "Saying that HHL solves a linear system in logarithmic time. It prepares a state in a time that depends on log N for the circuit, subject to the assumptions above, and the state is not the answer vector.",
          "Forgetting normalisation. The state |x⟩ has unit length, so the size of x is lost unless you compute it separately. In the lab the exact norm of the solution is available from the classical side, but a quantum run does not give it directly.",
          "Treating the success probability as a detail. It is part of the cost, and in the worst cases it is small.",
        ],
        callout: "HHL prepares |x⟩ ∝ A⁻¹|b⟩, a state, under assumptions about A, b and κ. It does not hand you the list of entries of x.",
      },
    ],
    tryIt: [
      { label: "Lab, Solve a system tab: 2 by 2, six clock qubits, read the fidelity and success", href: "/hhl-linear-systems-lab" },
      { label: "Algorithms: HHL algorithm", href: "/algorithms/hhl-algorithm" },
      { label: "Learn: HHL algorithm explained", href: "/learn/hhl-algorithm-explained" },
    ],
    faq: [
      { q: "Is HHL used to solve real linear systems today?", a: "None of the sources on this page reports a practical use where it beats classical methods. The published experiments are proofs of concept on 2 by 2 systems, such as four photonic qubits in the Cai experiment and a four-qubit nuclear magnetic resonance processor in the Pan experiment." },
      { q: "Why does A have to be Hermitian?", a: "Because the algorithm uses phase estimation on the unitary e^(iAt), whose eigenphases are real numbers only when A is Hermitian." },
      { q: "Does HHL need a quantum computer with error correction?", a: "This page gives no qubit or gate count, because that depends on the problem and on how e^(iAt) is simulated. What the original analysis does show is that the evolution time grows like κ/ε, so a large, badly conditioned system means a long circuit." },
      { q: "What is the success probability?", a: "The chance that a final measurement of the ancilla gives 1 and the clock register has returned to zero. Only those runs contain the solution state." },
      { q: "Is the lab a circuit simulation?", a: "No. It simulates the algorithm exactly in the eigenbasis of A, which gives the same output state as the ideal circuit with the stated clock register and rotation." },
    ],
    related: ["the-hhl-algorithm-step-by-step", "clock-precision-and-phase-estimation", "loading-b-and-reading-the-answer"],
  },
  {
    slug: "the-hhl-algorithm-step-by-step",
    title: "The HHL algorithm, step by step",
    summary: "Five steps: load b, estimate eigenvalues, rotate an ancilla by the inverse eigenvalue, undo the estimate and measure. This guide derives the output state from the eigen-decomposition and shows the 4 by 4 case the lab simulates.",
    minutes: 11,
    sections: [
      {
        h: "The idea in one line",
        p: [
          "If A has eigenvectors u_j with eigenvalues λ_j, then any vector b can be written b = Σ β_j u_j. Applying A⁻¹ multiplies each piece by 1/λ_j, so x = Σ (β_j/λ_j) u_j. HHL does this multiplication on a quantum state. The difficulty is that the quantum computer does not know the eigenvectors in advance. Phase estimation reads out each eigenvalue into a register without needing the eigenvectors explicitly, and that is the trick.",
        ],
        formula: ["b = Σ_j β_j u_j    →    x = Σ_j (β_j / λ_j) u_j"],
      },
      {
        h: "Step 1: load the vector",
        p: [
          "Prepare the state |b⟩ = Σ β_j |u_j⟩ on the data register. This is assumed to be possible efficiently. In the lab it is given as a vector in the computational basis, and its weights on the eigenvectors are computed by a classical change of basis.",
        ],
      },
      {
        h: "Step 2: phase estimation",
        p: [
          "Run quantum phase estimation with the unitary e^(iAt) on a clock register of m qubits starting in |0⟩. For an eigenvector with eigenvalue λ, the clock ends up holding an estimate of λ scaled to a number between 0 and 2^m. The lab scales so the largest eigenvalue sits on the top grid point, and it uses the exact output amplitudes of phase estimation, which spread over neighbouring grid values when λ does not fall on a grid point. The state is now Σ β_j |u_j⟩ Σ_k α(k|j) |k⟩. The original paper differs in one detail: it starts the clock in a state with sine-shaped weights, √(2/T) Σ sin(π(τ + ½)/T) |τ⟩, chosen to reduce a loss function, and evolves for a total time t₀ = O(κ/ε). The lab uses the plain textbook start with equal weights, which gives the simple probabilities of the next guide.",
        ],
      },
      {
        h: "Step 3: controlled rotation",
        p: [
          "Add an ancilla qubit and, for each clock value k, rotate it so its |1⟩ amplitude is c_k = C/λ̃_k, where λ̃_k is the eigenvalue that k stands for and C is a constant small enough that c_k never exceeds 1. The lab sets C to the smallest eigenvalue and caps c_k at 1 for clock outcomes smaller than expected, which only arise from the smearing in Step 2. The factor 1/λ̃ is the inverse that we wanted. In the original paper the ancilla ends in √(1 − C²/λ̃²) |0⟩ + (C/λ̃) |1⟩ with C = O(1/κ).",
        ],
      },
      {
        h: "Step 4: uncompute the clock",
        p: [
          "Run phase estimation backwards. For each eigenvector, the clock register returns to |0⟩ with an amplitude that depends on the smearing. Precisely, the amplitude that clock and ancilla end in |0⟩ and |1⟩ is g_j = Σ_k |α(k|j)|² c_k, the average of the rotation amplitude over the clock outcomes weighted by their probabilities. If the clock were exact, g_j would equal C/λ_j. The lab prints g_j for each eigenvalue.",
        ],
        formula: ["g_j = Σ_k |α(k|j)|² · C/λ̃_k  ≈  C/λ_j"],
      },
      {
        h: "Step 5: measure the ancilla",
        p: [
          "If the ancilla reads 1 and the clock reads 0, the data register holds the unnormalised state Σ β_j g_j |u_j⟩, which is proportional to the solution. The probability of this outcome is Σ |β_j g_j|². The lab reports it as the success probability, and reports the squared overlap of the normalised output with the exact solution as the fidelity. Runs where the ancilla reads 0 are discarded. The second Python check builds this whole circuit gate by gate in Qiskit, with controlled powers of e^(2πiA/scale), an inverse quantum Fourier transform and one multi-controlled rotation for each clock value, then reads the state vector. Its success probability and output state agree with the formula to twelve decimal places for both examples on this page.",
        ],
      },
      {
        h: "The 4 by 4 case",
        p: [
          "For two data qubits the lab uses eigenvectors given by the two-qubit Hadamard matrix, entries ±1/2, and eigenvalues 1, 0.7, 0.4 and 0.2 with b proportional to (1, 2, 0, −1). The weights of b on the eigenvectors are 0.167, 0.000, 0.667 and 0.167. The eigenvector with eigenvalue 0.7 carries no weight, so it does not matter whether that eigenvalue falls on the clock grid.",
          "With four or eight clock qubits the other three eigenvalues land exactly on grid points, so the output is exact up to rounding and the fidelity prints as 1.000000, with success probability 0.3400. That matches the ideal value Σ β² (C/λ)² = 0.34 worked out by hand with C = 0.2. With six clock qubits the grid does not fit exactly and the fidelity is 0.999379. This is a useful reminder that the error is about where eigenvalues sit relative to the grid.",
        ],
        table: "four",
      },
      {
        h: "What the lab leaves out",
        list: [
          "Gate-level circuits. The lab does not decompose e^(iAt) or the rotation into gates, so it says nothing about circuit depth.",
          "Errors in Hamiltonian simulation, which add to the clock error.",
          "The cost of loading |b⟩.",
        ],
        callout: "Load b, estimate eigenvalues, rotate by 1/λ, uncompute the estimate, measure the ancilla. The output is Σ β_j g_j u_j with g_j ≈ C/λ_j.",
      },
    ],
    tryIt: [
      { label: "Lab, Solve a system tab: 4 by 4, eigenvalues 1, 0.7, 0.4, 0.2, then change clock qubits from 4 to 6", href: "/hhl-linear-systems-lab" },
      { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    ],
    faq: [
      { q: "Why is there an ancilla qubit?", a: "The rotation by 1/λ is not unitary on the data register, so it is realised as a unitary on data plus an ancilla, and then selected by measuring the ancilla." },
      { q: "Why uncompute the clock?", a: "So the data register is left in the solution state without being entangled with the eigenvalue estimates." },
      { q: "What if an eigenvalue is zero?", a: "Then A is not invertible and 1/λ is infinite. Very small eigenvalues are the reason for the condition number dependence." },
      { q: "Can the eigenvalues be negative?", a: "The lab uses positive eigenvalues. A signed range needs an adjusted clock mapping, which the lab does not simulate." },
    ],
    related: ["what-hhl-solves-and-what-it-returns", "clock-precision-and-phase-estimation", "condition-number-and-success-probability"],
  },
  {
    slug: "clock-precision-and-phase-estimation",
    title: "Clock precision and phase estimation",
    summary: "The clock register places each eigenvalue on a grid of 2^m points. Eigenvalues between grid points are smeared, which adds error. This guide shows how the error falls with m and when it vanishes exactly.",
    minutes: 10,
    sections: [
      {
        h: "A grid of eigenvalues",
        p: [
          "A clock register of m qubits has 2^m basis states. After phase estimation each one stands for an eigenvalue of the form k times a fixed step, with k from 0 to 2^m − 1. If an eigenvalue sits exactly on a grid point the clock reads that point with certainty. If it lies between two grid points the clock is in a superposition, with probabilities that fall off with distance from the true value. The exact probability of outcome k is |sin(Nπδ)/(N sin(πδ))|², where N = 2^m and δ = φ − k/N is the gap between the true phase φ and the grid value k/N. The first Python check confirms that this matches the sum over the clock states to 3 × 10⁻¹⁵ and that the probabilities add to one. Halfway between two grid points, each of the two nearest outcomes has probability 0.4053 for a large clock, which is 4/π², so about 19 percent of the probability lands further away.",
        ],
      },
      {
        h: "What the error looks like",
        p: [
          "The table gives the 2 by 2 example with eigenvalues 1 and 0.25. With 2 clock qubits the fidelity is 0.964424, an infidelity of 3.56 × 10⁻². With 4 qubits it is 1.61 × 10⁻³, with 6 qubits 1.29 × 10⁻⁴ and with 8 qubits 1.09 × 10⁻⁵. Between 4 and 8 qubits the infidelity falls by about a factor of 12 for every 2 extra qubits, which is roughly a factor of 3.5 per qubit. That is this page's arithmetic from the table, for this one example.",
          "The success probability also changes a little, from 0.073 to 0.0904, because the average rotation amplitude approaches its ideal value as the smearing shrinks.",
        ],
        table: "clock",
      },
      {
        h: "When the error vanishes",
        p: [
          "The 4 by 4 example in the previous guide had eigenvalues 1, 0.7, 0.4, 0.2 with the clock scaled so that 1 sits on the top grid point. With 4 qubits the other eigenvalues fall on grid points 6 and 3, and the answer is exact. With 6 qubits they do not, and the fidelity drops to 0.999379. So more clock qubits are not always better in a specific example. On average they are, and the worst case improves steadily.",
          "In practice one does not know the eigenvalues in advance, which is why the error is analysed as a worst case over all positions between grid points. The original paper does this through the evolution time: phase estimation then has an error of order 1/t₀ in λ, a relative error of order 1/(λt₀) in 1/λ, and since every eigenvalue is at least 1/κ, a time t₀ = O(κ/ε) gives a final error ε.",
        ],
      },
      {
        h: "The cost of more clock qubits",
        list: [
          "Each extra clock qubit doubles the longest evolution time e^(iAt) that phase estimation needs. If simulating the evolution costs time proportional to t, the total cost doubles too.",
          "The clock qubits themselves add width, which is small compared with the doubling in depth.",
          "A finer grid means the estimate λ̃ is closer to λ, so the factor 1/λ̃ is better. In the paper’s analysis this is where the 1/ε comes from: the evolution time t₀ = O(κ/ε) grows in proportion to 1/ε, and with it the cost.",
        ],
        p: ["So the trade-off is between precision and circuit depth, which the lab shows as precision gained against a doubling cost per qubit. The lab shows only the precision side, because its simulation does not count gates."],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the table as a law. The curve depends on where the eigenvalues fall. Change the matrix and the numbers move, and the curve is not monotone for every system.",
          "Confusing the clock grid with the eigenvalue range. The scaling is chosen so the largest eigenvalue fits. Eigenvalues much smaller than the largest get few grid points, which is why a big condition number needs more clock qubits.",
        ],
        callout: "Clock error comes from eigenvalues falling between grid points. It shrinks as clock qubits are added, in the example by about 3.5 times per qubit, and vanishes when every weighted eigenvalue lies on the grid.",
      },
    ],
    tryIt: [
      { label: "Lab, Clock precision tab: drag the smaller eigenvalue and watch the curve move", href: "/hhl-linear-systems-lab" },
      { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    ],
    faq: [
      { q: "Why does the curve not fall smoothly?", a: "Because it depends on the exact position of each eigenvalue between grid points, which changes with every slider move." },
      { q: "Is the exact phase estimation formula used?", a: "Yes. The lab sums the full amplitudes rather than rounding the eigenvalue to the nearest grid point." },
      { q: "Can I choose the scaling differently?", a: "Yes. A different scaling moves the eigenvalues relative to the grid and changes the result. The lab fixes one standard choice." },
      { q: "Does the clock error add to the Hamiltonian simulation error?", a: "In a real circuit, yes. The lab only models the clock part." },
    ],
    related: ["the-hhl-algorithm-step-by-step", "condition-number-and-success-probability", "hhl-versus-classical-solvers"],
  },
  {
    slug: "condition-number-and-success-probability",
    title: "Condition number and success probability",
    summary: "The condition number κ controls how small the rotation constant must be and therefore how often the measurement succeeds. This guide computes success probabilities and amplification rounds for κ from 2 to 20.",
    minutes: 10,
    sections: [
      {
        h: "Why small eigenvalues hurt",
        p: [
          "The rotation sets the ancilla's |1⟩ amplitude to C/λ̃. For this to be a valid amplitude it must not exceed 1 for any eigenvalue that can appear, so C cannot exceed the smallest eigenvalue. A smaller C means a smaller amplitude for every eigenvalue, and so a smaller success probability. If the eigenvalues are 1 and 1/κ, then C is at most 1/κ and the amplitude for the largest eigenvalue is only 1/κ.",
          "The condition number is also the thing that makes a linear system numerically sensitive in classical computing: small errors in b can become large errors in x when κ is large. So it enters twice, once as a classical conditioning effect and once as a cost.",
        ],
      },
      {
        h: "The numbers",
        p: [
          "In the lab with eigenvalues 1 and 1/κ, eigenvectors at 30 degrees and b at 20 degrees, six clock qubits give success probabilities 0.2716 for κ = 2, 0.0665 for κ = 5, 0.0374 for κ = 10 and 0.0313 for κ = 20. The third Python check recomputes them independently.",
          "These do not fall as fast as 1/κ². In this example b lies mostly along the eigenvector with eigenvalue 1, which carries about 97 percent of its weight, and only about 3 percent along the small-eigenvalue direction. The rotation amplitude C/λ is close to 1 along the small-eigenvalue direction by construction, so that small piece contributes a floor of about 0.03 to the success probability, while the large-eigenvalue piece contributes about 0.97/κ². A different b would show a different dependence, and a b with more weight on the small eigenvalue would give a higher success probability. The lab's ideal curve, Σ β² (C/λ)², shows the limit of an infinitely precise clock. The third Python check splits it into the two parts: 0.0302 from the small-eigenvalue direction at every κ, and 0.24246, 0.03879, 0.00970 and 0.00242 from the large one. It also adds κ = 100, where six clock qubits give only 0.0053 against an ideal 0.0303, because the small eigenvalue is then below one grid step. A large condition number needs a finer clock.",
        ],
        table: "kappa",
      },
      {
        h: "Amplitude amplification",
        p: [
          "A low success probability can be raised by amplitude amplification, a Grover-like procedure that needs about (π/4)/√P repeats of the whole circuit. The table prints this count: 1.5 rounds for κ = 2 and 4.4 rounds for κ = 20 in this example. Amplification costs depth, since each round runs the whole circuit and its inverse. With r rounds the success becomes sin²((2r + 1)θ), where sin²θ is the starting probability. The third Python check shows one round lifting 0.2716 to 0.9946, and four rounds lifting 0.0313 to 0.9991.",
          "The original paper states the general case: with C = O(1/κ) and eigenvalues at most 1, the success probability is at least of order 1/κ², and amplitude amplification brings the number of repetitions down to O(κ). Ambainis later reduced the κ² of the total running time to κ log³ κ with variable-time amplitude amplification. The third Python check shows the worst case behind the first statement: with b along the large-eigenvalue direction, the ideal success is exactly 1/κ², and the amplification rounds needed are 7, 78 and 785 for κ = 10, 100 and 1,000.",
        ],
      },
      {
        h: "Fidelity can go up and down",
        p: [
          "The fidelity column is 0.99997 at κ = 2, 0.99956 at κ = 5, 0.99965 at κ = 10 and 0.99997 at κ = 20, not monotone. The clock is fixed at six qubits, and the scaling changes with the eigenvalues, so the position of the small eigenvalue on the grid shifts each time. Fidelity here reflects the grid fit more than κ.",
        ],
      },
      {
        h: "Dealing with large κ",
        list: [
          "Preconditioning: multiply the system by a matrix that makes it better conditioned. Clader, Jacobs and Sprouse proposed a preconditioned version of the algorithm in 2013, with a preconditioner made compatible with the quantum circuit, and applied it to the electromagnetic scattering cross section of a target. Aaronson notes that they could not rule out a classical algorithm with a similar running time.",
          "Regularisation: drop the contribution of eigenvalues below a threshold, which gives an approximate solution. This changes the answer.",
          "Accept the cost and keep κ small by choosing the problem. Many practical matrices have large condition numbers, so this is a real restriction.",
        ],
        callout: "The success probability falls as the smallest eigenvalue shrinks. Amplitude amplification recovers some of it at a cost of about (π/4)/√P rounds.",
      },
    ],
    tryIt: [
      { label: "Lab, Condition number tab: compare the solid and dashed curves", href: "/hhl-linear-systems-lab" },
      { label: "Oracle Algorithms Lab: what a query advantage does not mean", href: "/oracle-algorithms-lab/what-a-query-advantage-does-not-mean" },
    ],
    faq: [
      { q: "What is κ for a typical matrix?", a: "It depends entirely on the problem. Matrices from discretised differential equations can have a condition number that grows as the grid is refined. In the fourth Python check the one-dimensional Laplacian has κ of about 1,050 at 50 points and 65,000 at 400 points, about four times larger for each doubling." },
      { q: "Why not choose C larger?", a: "Then the rotation amplitude would exceed 1 for small eigenvalues, which is not allowed." },
      { q: "Does κ affect the classical solvers too?", a: "Yes. Shewchuk’s notes bound the conjugate gradient method at about ½ √κ ln(2/ε) iterations for a symmetric positive definite matrix, so its cost grows like √κ." },
      { q: "Is amplitude amplification free?", a: "No. It multiplies the circuit depth by the number of rounds." },
    ],
    related: ["clock-precision-and-phase-estimation", "hhl-versus-classical-solvers", "loading-b-and-reading-the-answer"],
  },
  {
    slug: "loading-b-and-reading-the-answer",
    title: "Loading b and reading the answer",
    summary: "The circuit may be short, but getting data in and results out can cost more. This guide explains the input and output caveats, what quantity you can estimate cheaply, and why they matter for the claimed speedup.",
    minutes: 10,
    sections: [
      {
        h: "Getting b into amplitudes",
        p: [
          "HHL needs the state |b⟩ with amplitudes proportional to the entries of b. If b is a list of N numbers stored classically, preparing that state in general takes time proportional to N, since each number has to be written somewhere. That would remove the advantage before the algorithm starts.",
          "The speedup claim therefore needs another route. The original paper names one: b can be prepared efficiently if its entries and the partial sums of their squares can be computed efficiently, for instance from a formula. Aaronson’s commentary in Nature Physics lists loading as the first item of fine print: the vector has to be fairly uniform, or held in a quantum random access memory that can be read in superposition. He adds that such a memory would have to be passive, since a memory with a processor for every stored number would let a classical parallel computer solve the problem quickly as well. Whether a large quantum memory of that kind can be built is not settled by any source on this page.",
        ],
      },
      {
        h: "Getting information out",
        p: [
          "The output is a quantum state. To learn one amplitude to precision δ you need on the order of 1/δ² repeated preparations, because the amplitude is estimated from outcome frequencies. This is the statistical error of counting, the same reasoning as in the Bell Inequality Lab's statistics guide. To learn all N amplitudes you need at least N repeats, even with perfect precision demands dropped to a minimum, so the full vector costs at least linear time in N. The fifth Python check samples the 4 by 4 output: the mean error of each estimated amplitude size falls like one over the square root of the number of shots, at about 0.25 to 0.4 divided by that root, and the counts never reveal the sign of the −0.6301 entry.",
        ],
      },
      {
        h: "What can be done cheaply",
        list: [
          "Estimate a single number such as ⟨x|M|x⟩, where M is an operator whose expectation value is cheap to measure. The cost is the preparation cost times 1/δ² for precision δ.",
          "Decide between two hypotheses about x, for example whether x is closer to one reference state or another.",
          "Use |x⟩ as input to another quantum algorithm without ever reading it, which avoids readout altogether.",
        ],
        p: ["Each of these changes the task, from 'find x' to 'compute a property of x'. Whether a property of that kind is useful for the application is a question for the application, and it is easy to oversell."],
      },
      {
        h: "A worked comparison",
        p: [
          "For the 4 by 4 example the exact solution is (0.0700, 0.7702, 0.0700, −0.6301). A measurement of the data register in the computational basis returns |01⟩ with probability 0.5931 and |11⟩ with probability 0.3971, and the first and third outcomes about 0.0049 each. To distinguish 0.0700 from 0.0 in an amplitude by counting you need many hundreds of runs. For a vector with a million entries of similar size, the same estimates would need an overwhelming number of runs. The fifth Python check computes these probabilities from the solution. In 100 shots the outcome 00 appears at least once only with chance 0.388, and in 1,000 shots it is expected about 5 times.",
        ],
        table: "four",
      },
      {
        h: "Dequantization",
        p: [
          "In July 2018 Ewin Tang posted a classical algorithm for the recommendation-systems problem that Kerenidis and Prakash had solved on a quantum computer. Given a data structure that supports certain ℓ²-norm sampling operations, it samples from a low-rank approximation of the matrix in time polynomial in the rank and logarithmic in the dimensions, only polynomially slower than the quantum algorithm. Tang concludes that the quantum algorithm does not in fact give an exponential speedup over classical algorithms. The lesson drawn was that the claimed advantage depended on a comparison in which the classical side did not get the same kind of access to the data. The same question is asked of HHL-style speedups, and Aaronson’s commentary, written before Tang’s paper, had already argued that a classical random-sampling method comes within a quadratic factor of one related quantum algorithm.",
        ],
        callout: "The circuit being short does not make the task short. Loading b and extracting x are separate costs, and only a property of x, not the full vector, can be had cheaply.",
      },
    ],
    tryIt: [
      { label: "Lab, Cost sketch tab: note what the HHL expression leaves out", href: "/hhl-linear-systems-lab" },
      { label: "Bell Inequality Lab: statistics of a Bell test", href: "/bell-inequality-lab#statistics-of-a-bell-test" },
    ],
    faq: [
      { q: "Can a quantum computer store 2^n numbers in n qubits?", a: "It holds 2^n amplitudes, but reading them back out gives limited information. The storage is not equivalent to a classical memory of that size." },
      { q: "What is QRAM?", a: "A proposed memory that can load classical data into a superposition in logarithmic time. Whether it can be built at scale is an open question." },
      { q: "Is estimating ⟨x|M|x⟩ useful?", a: "It can be, when M is a quantity the application cares about. That has to be argued for each application." },
      { q: "Does readout cost make HHL useless?", a: "No. It restricts the tasks where an advantage is possible to those that need a property of x and have efficient input." },
    ],
    related: ["what-hhl-solves-and-what-it-returns", "hhl-versus-classical-solvers", "hhl-in-practice-and-in-the-hype"],
  },
  {
    slug: "hhl-versus-classical-solvers",
    title: "HHL versus classical solvers",
    summary: "A fair comparison needs to say which classical algorithm, which matrix class and what output. This guide tabulates the scaling expressions, with constants dropped, and explains what they do and do not show.",
    minutes: 10,
    sections: [
      {
        h: "The classical side",
        list: [
          "Dense Gaussian elimination takes about (2/3) N³ arithmetic operations for N equations. It finds every entry. The fourth Python check counts 6.672 × 10⁸ operations in a plain implementation for N = 1,000, against (2/3) N³ = 6.667 × 10⁸.",
          "For sparse symmetric positive definite systems, Shewchuk’s notes bound the conjugate gradient method at about ½ √κ ln(2/ε) iterations, from his bound 2((√κ − 1)/(√κ + 1))^i on the error after i iterations. Each iteration is dominated by a matrix-vector product with one operation per non-zero entry, about s N for s non-zeros per row.",
          "Structured matrices, such as those from regular grids, often admit faster special solvers. The comparison below is for general sparse matrices.",
        ],
      },
      {
        h: "The quantum expression",
        p: [
          "The original paper’s analysis gives a running time of Õ(log(N) s² κ²/ε), where the tilde hides smaller logarithmic factors. It counts only the circuit that prepares the solution state. The table evaluates log₂N · s² κ²/ε and the classical expressions for a few sizes. They are not runtimes. They have different constants, and the quantum expression leaves out loading and readout.",
        ],
        table: "scaling",
      },
      {
        h: "What the table suggests",
        list: [
          "At log₂ N = 20 with κ = 100, the quantum expression is about 2.0 × 10¹⁰ against about 4.0 × 10⁸ for conjugate gradient. The classical side is smaller, because the κ² and 1/ε factors are heavy.",
          "At log₂ N = 30 with the same κ, the two are 3.0 × 10¹⁰ and 4.1 × 10¹¹, so the quantum expression is smaller.",
          "At κ = 10,000 for log₂ N = 30 the order reverses, with 3.0 × 10¹⁴ for the quantum expression against 4.1 × 10¹² for conjugate gradient.",
          "The last row, with s = 100 and ε = 10⁻⁶ at log₂ N = 40, has the two expressions within a factor of two of each other.",
        ],
        p: ["The fourth Python check evaluates the same expressions independently and gets the same numbers. They show that the advantage, if any, needs very large N and small κ, and that the dependence on κ and ε is a strong effect, not a footnote."],
      },
      {
        h: "What the comparison ignores",
        list: [
          "Constants. A real quantum circuit has overhead from error correction and Hamiltonian simulation that these expressions omit.",
          "Task mismatch. The classical algorithms return x, and HHL returns a state. A classical algorithm for the same property of x may be much cheaper than finding all of x.",
          "Improved quantum algorithms. Ambainis reduced the dependence on κ from κ² to κ log³ κ, and Childs, Kothari and Somma made the dependence on precision polynomial in log(1/ε) instead of 1/ε. Both change the table. The lab uses the original form.",
          "Hardware. No fault-tolerant machine runs these today.",
        ],
        callout: "The advantage of HHL, where there is one, depends on huge N, small κ, sparsity, easy input and a property-type output. The numbers in the table are scaling expressions, not timings.",
      },
    ],
    tryIt: [
      { label: "Lab, Cost sketch tab: raise κ to 10,000 and watch the ordering change", href: "/hhl-linear-systems-lab" },
      { label: "Hype cycle: quantum advantage claims", href: "/future/quantum-advantage-2030-future" },
    ],
    faq: [
      { q: "Is the conjugate gradient bound exact?", a: "No. It is an upper bound, and Shewchuk notes that the method usually converges faster. In the fourth Python check on the one-dimensional Laplacian it reached an error reduction of 10⁻⁶ in 50 to 400 iterations, against bounds of 236 to 1,852." },
      { q: "Why log N in the quantum expression?", a: "Because the data register has log N qubits, and simulating evolution under a sparse matrix costs polynomially in the number of qubits." },
      { q: "Which problems might qualify?", a: "Those with sparse, well-conditioned matrices, efficient state preparation and a property-type answer. Finding real examples that also defeat the best classical methods is the open question that Aaronson’s commentary and the dequantization results press on." },
      { q: "Does the table prove anything about quantum computers?", a: "No. It compares formulas. Use it to see which parameters matter." },
    ],
    related: ["condition-number-and-success-probability", "loading-b-and-reading-the-answer", "hhl-in-practice-and-in-the-hype"],
  },
  {
    slug: "hhl-in-practice-and-in-the-hype",
    title: "HHL in practice and in the hype",
    summary: "What has actually been demonstrated, which application claims need which assumptions, and how to read a headline that mentions HHL. The experiments and claims are described as their papers report them.",
    minutes: 9,
    sections: [
      {
        h: "What has been demonstrated",
        p: [
          "Three groups posted small demonstrations to arXiv in February 2013, as their arXiv numbers show. Cai and co-workers solved a 2 by 2 system with matrix [[1.5, 0.5], [0.5, 1.5]], eigenvalues 1 and 2, on four photonic qubits, and report output fidelities from 0.825 to 0.993 for three input vectors. Barz and co-workers used polarisation-encoded photons with two consecutive entangling gates on one pair of qubits. Pan and co-workers used a nuclear magnetic resonance processor for a 2 by 2 system and report fidelities above 96 percent. The Cai paper describes compiling its circuit down to four qubits and four entangling gates, with the inverse phase estimation done semiclassically by measurement and feed-forward. These are proofs of concept. They show the building blocks working and do not test the scaling claim.",
          "The lab's 2 by 2 case is the same size. With six clock qubits it has a larger clock than the two register qubits of the Cai experiment, and it is ideal, with no noise.",
        ],
      },
      {
        h: "Application claims, and what each needs",
        list: [
          "Differential equations. Discretising a differential equation gives a large sparse system, which matches the sparsity requirement. Berry’s 2010 paper extends quantum simulation methods to general inhomogeneous sparse linear differential equations, with the solution encoded in amplitudes so that global features of it can be extracted. The fourth Python check shows the catch in a simple case: the condition number of the one-dimensional Laplacian grows about four times with each doubling of the grid.",
          "Regression and machine learning. Solving normal equations is a linear system, and claims here depend on how the data is loaded. The dequantization results discussed in the input and output guide bear directly on these.",
          "Finance and optimisation. Claims often rest on a linear solve as a subroutine, and the same assumptions apply.",
        ],
        p: ["In each case, ask four questions: how is the data loaded, how large is κ, how sparse is the matrix and what is read out. An article that does not answer them is not making a checkable claim."],
      },
      {
        h: "Reading a headline",
        list: [
          "'Solves linear equations exponentially faster' is the usual shorthand and it drops every caveat. The honest version is a state-preparation speedup under conditions.",
          "'Demonstrated on a quantum computer' usually means a 2 by 2 or small system. Check the size and whether the circuit was tailored to it.",
          "'Quantum advantage for X' should name the best classical method it was compared with.",
        ],
      },
      {
        h: "A self-check using the lab",
        list: [
          "Open the cost sketch and enter the parameters of a claimed application. If κ is in the thousands and ε is tight, see whether the quantum expression still beats conjugate gradient.",
          "Open the condition-number tab and note how the number of amplification rounds grows.",
          "Remember that the whole table leaves out loading and readout.",
        ],
        callout: "HHL is a real algorithm with real caveats. Demonstrations have been tiny, and an application claim should be checked against input, output, κ and sparsity.",
      },
    ],
    tryIt: [
      { label: "Lab, Cost sketch tab", href: "/hhl-linear-systems-lab" },
      { label: "Research: Harrow, Hassidim and Lloyd, 2009", href: "/research/harrow-hassidim-lloyd-linear-systems-2009" },
      { label: "Quantum advantage in 2030?", href: "/future/quantum-advantage-2030-future" },
    ],
    faq: [
      { q: "Did anyone solve a real problem with HHL?", a: "None of the sources on this page reports one. The published experiments are 2 by 2 demonstrations." },
      { q: "Is HHL important even if it has no practical use yet?", a: "It introduced a template, phase estimation followed by a rotation by the inverse eigenvalue. Its paper also argues that inverting matrices is as hard as general quantum computation: a fast classical algorithm for the same task would let classical computers simulate quantum circuits efficiently, which the authors call highly unlikely." },
      { q: "Will fault-tolerant machines change this?", a: "They would remove the noise obstacle. The input, output and condition number issues would remain." },
      { q: "Where can I read the details?", a: "Start with the original paper and the Aaronson commentary listed in the sources." },
    ],
    related: ["hhl-versus-classical-solvers", "loading-b-and-reading-the-answer", "run-hhl-in-code"],
  },
  {
    slug: "run-hhl-in-code",
    title: "Run HHL in code",
    summary: "A NumPy program computes the exact phase-estimation amplitudes, builds the HHL output state for a 2 by 2 system and compares it with a classical solve. It prints the fidelity and success probability and matches the lab.",
    minutes: 9,
    sections: [
      {
        h: "The program",
        p: [
          "The script defines the clock-outcome probabilities by summing the exact phase-estimation amplitudes, then builds the HHL output for a matrix with eigenvalues 1 and 0.25. It sets the scale so that the largest eigenvalue sits on the top grid point and uses the smallest eigenvalue as the rotation constant. It then compares the normalised output with the classical solution, and sweeps the number of clock qubits and the condition number. It needs NumPy.",
        ],
        code: [{ title: "HHL for a 2 by 2 system, clock sweep and condition number sweep", code: DEMO, note: "Output when run for this page on 14 December 2026:\nclassical solution [ 1.2002 -0.1091] normalised [ 0.9959 -0.0906]\nclock qubits 2: success 0.07300  fidelity 0.964424\nclock qubits 4: success 0.08598  fidelity 0.998393\nclock qubits 6: success 0.08935  fidelity 0.999871\nclock qubits 8: success 0.09035  fidelity 0.999989\nkappa 2: success 0.2716  amplification rounds 1.5\nkappa 5: success 0.0665  amplification rounds 3.0\nkappa 10: success 0.0374  amplification rounds 4.1\nkappa 20: success 0.0313  amplification rounds 4.4" }],
        callout: "When run for this page on 14 December 2026, the script printed classical solution (1.2002, −0.1091), normalised (0.9959, −0.0906); clock qubits 2, 4, 6, 8 give success 0.07300, 0.08598, 0.08935, 0.09035 and fidelity 0.964424, 0.998393, 0.999871, 0.999989; κ = 2, 5, 10, 20 give success 0.2716, 0.0665, 0.0374, 0.0313 and amplification rounds 1.5, 3.0, 4.1, 4.4. These agree with the lab.",
      },
      {
        h: "Reading the output",
        list: [
          "The classical solution has a first entry much larger than the second, and the normalised vector is close to (1, −0.09). The HHL output state converges to it as the clock gets finer.",
          "Success probability rises with the clock precision, since the smearing reduces. It stays near 0.09 for this system because C is tied to the smallest eigenvalue.",
          "The rounds column is (π/4)/√P. For κ = 20 it is 4.4, so a handful of amplification rounds would make the output nearly certain.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change the eigenvector angle and the b angle and see how the success probability changes. If b lines up with the eigenvector of the smaller eigenvalue, the success probability rises.",
          "Replace the scale by a different value and see how the grid fit changes the fidelity.",
          "Build the 4 by 4 case with the Hadamard eigenvectors and check that the fidelity is exactly 1 with 4 clock qubits.",
          "Add a classical check that the success probability equals Σ β² g² computed by hand.",
        ],
        p: ["The script does not build circuits. To go further, write the phase estimation and controlled rotation with a circuit library and compare, which tests the simulation against the algebra. The second Python check on this page does exactly that in Qiskit, and the circuit and the formula agree."],
        callout: "A short NumPy program reproduces the lab's HHL output, fidelity, success probability and amplification rounds, and compares them with a classical solve.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Solve a system tab", href: "/hhl-linear-systems-lab" },
      { label: "Guide: The HHL algorithm, step by step", href: "#the-hhl-algorithm-step-by-step" },
    ],
    faq: [
      { q: "Why compute the clock probabilities by a sum?", a: "It is the exact definition of the phase estimation output, and it avoids relying on an approximation." },
      { q: "Does the script simulate noise?", a: "No. Everything is ideal." },
      { q: "Could I use SciPy?", a: "You could use it for the classical solve, but NumPy suffices." },
      { q: "How do I know the simulation is right?", a: "The lab's TypeScript and this NumPy script were written independently and give the same numbers, and the Qiskit circuit in the second Python check gives the same output state." },
    ],
    related: ["the-hhl-algorithm-step-by-step", "clock-precision-and-phase-estimation", "condition-number-and-success-probability"],
  },
  {
    slug: "check-hhl-in-python",
    title: "Check the lab in Python",
    summary: "Five scripts that test the lab independently: the phase estimation formula, a gate-by-gate Qiskit circuit for HHL, the condition number and amplitude amplification, the classical solvers and the cost sketch, and readout and the non-Hermitian embedding.",
    minutes: 12,
    sections: [
      {
        h: "What these checks are for",
        p: [
          "Every number in the guides above comes from the lab’s TypeScript engine, which simulates HHL in the eigenbasis of A with the exact phase-estimation amplitudes. The five scripts below test it from other directions, with no code shared with the lab. The second builds the actual circuit gate by gate. The output under each script is what it printed when it was run for this page on 14 December 2026.",
          "Where a check tests a statement from the sources, such as the conjugate gradient bound or the embedding of a non-Hermitian matrix, it tests it on examples. That shows the code and the statement agree on those examples, and the proofs are in the papers.",
        ],
      },
      {
        h: "Check 1: the phase estimation probabilities",
        p: [
          "The first script computes the probability of each clock outcome in two ways, by summing the phase-estimation amplitudes and by the closed form |sin(Nπδ)/(N sin(πδ))|², for 97 phases and clocks of 2, 4 and 6 qubits. It then looks at a phase exactly on a grid point and at phases halfway between two points.",
          "The two methods agree to 3 × 10⁻¹⁵, and the probabilities add to one. A phase on the grid gives its outcome with certainty. Halfway between points, the two nearest outcomes take 0.4268 each with two clock qubits and approach 4/π² = 0.4053 each as the clock grows, so about 19 percent always lands further away.",
        ],
        code: [{ title: "Check 1: phase estimation probabilities", code: CHECK1, note: "Output when run for this page on 14 December 2026:\nsum and closed form agree, and probabilities add to 1: largest gap 3.0e-15\nphase exactly on grid point 5 of 16: probability of outcome 5 = 1.0\nphase halfway between grid points (d = 0.5):\n  m = 2: two nearest outcomes 0.4268 each, together 0.8536, all others 0.1464\n  m = 4: two nearest outcomes 0.4066 each, together 0.8132, all others 0.1868\n  m = 6: two nearest outcomes 0.4054 each, together 0.8107, all others 0.1893\n  m = 8: two nearest outcomes 0.4053 each, together 0.8106, all others 0.1894\nlimit for many clock qubits: each nearest outcome 4/pi^2 = 0.4053  together 8/pi^2 = 0.8106" }],
      },
      {
        h: "Check 2: the HHL circuit, gate by gate",
        p: [
          "The second script builds HHL in Qiskit from the matrix itself: it loads b, applies Hadamard gates to the clock, applies controlled powers of e^(2πiA/scale), an inverse quantum Fourier transform, one multi-controlled Y rotation for each clock value, and the inverse of the phase estimation. It then keeps the part of the state vector with the clock at zero and the ancilla at one.",
          "For the 2 by 2 example with 2, 4 and 6 clock qubits, and the 4 by 4 example with 4 and 6, the circuit’s success probability and output state agree with the lab’s eigenbasis formula to twelve decimal places. The fidelities with NumPy’s solution are the lab’s: 0.964424, 0.998393 and 0.999871, then 1.000000 and 0.999379.",
        ],
        code: [{ title: "Check 2: HHL built gate by gate in Qiskit", code: CHECK2, note: "Output when run for this page on 14 December 2026:\n2 by 2, eigenvalues 1 and 0.25, 2 clock qubits: circuit success 0.07300 formula 0.07300 | circuit fidelity 0.964424 | overlap of circuit and formula states 1.000000000000 | qubits 4\n2 by 2, eigenvalues 1 and 0.25, 4 clock qubits: circuit success 0.08598 formula 0.08598 | circuit fidelity 0.998393 | overlap of circuit and formula states 1.000000000000 | qubits 6\n2 by 2, eigenvalues 1 and 0.25, 6 clock qubits: circuit success 0.08935 formula 0.08935 | circuit fidelity 0.999871 | overlap of circuit and formula states 1.000000000000 | qubits 8\n4 by 4, eigenvalues 1, 0.7, 0.4, 0.2, 4 clock qubits: circuit success 0.34000 formula 0.34000 | circuit fidelity 1.000000 | overlap of circuit and formula states 1.000000000000 | qubits 7\n4 by 4, eigenvalues 1, 0.7, 0.4, 0.2, 6 clock qubits: circuit success 0.32913 formula 0.32913 | circuit fidelity 0.999379 | overlap of circuit and formula states 1.000000000000 | qubits 9" }],
      },
      {
        h: "Check 3: condition number and amplitude amplification",
        p: [
          "The third script recomputes the success probabilities of the condition-number table, splits the ideal value into the contributions of the two eigen-directions, shows the worst case where b lies along the large eigenvalue, and works out how many amplitude amplification rounds each probability needs and what the success is after them.",
          "The table is reproduced: 0.2716, 0.0665, 0.0374 and 0.0313. The small-eigenvalue direction adds 0.0302 at every κ, which is the floor in the guide. At κ = 100 the six-qubit clock falls well short of the ideal, 0.0053 against 0.0303. In the worst case the success is exactly 1/κ², and the rounds needed grow like κ: 7, 78 and 785.",
        ],
        code: [{ title: "Check 3: condition number and amplitude amplification", code: CHECK3, note: "Output when run for this page on 14 December 2026:\nweights of b on the eigenvectors (eigenvalue 1, eigenvalue 1/kappa): [0.9698 0.0302]\nkappa  success(6 clock qubits)  ideal  large-eigenvalue part  small-eigenvalue part  1/kappa^2\n    2  0.2716                   0.2726 0.24246               0.0302                 0.25000\n    5  0.0665                   0.0689 0.03879               0.0302                 0.04000\n   10  0.0374                   0.0399 0.00970               0.0302                 0.01000\n   20  0.0313                   0.0326 0.00242               0.0302                 0.00250\n  100  0.0053                   0.0303 0.00010               0.0302                 0.00010\nworst case, b along the eigenvector with eigenvalue 1: ideal success = 1/kappa^2\n  kappa 2: 0.25\n  kappa 10: 0.01\n  kappa 100: 0.0001\namplitude amplification: rounds r = round(pi/(4 theta) - 1/2), success after r rounds, (pi/4)/sqrt(P)\n  P = 0.2716 : r =   1, success after r rounds 0.9946, (pi/4)/sqrt(P) = 1.5\n  P = 0.0665 : r =   3, success after r rounds 0.9364, (pi/4)/sqrt(P) = 3.0\n  P = 0.0374 : r =   4, success after r rounds 0.9677, (pi/4)/sqrt(P) = 4.1\n  P = 0.0313 : r =   4, success after r rounds 0.9991, (pi/4)/sqrt(P) = 4.4\n  P = 0.0001 : r =  78, success after r rounds 1.0000, (pi/4)/sqrt(P) = 78.5\nrounds for the worst case P = 1/kappa^2 grow like kappa: [7, 78, 785]" }],
      },
      {
        h: "Check 4: the classical solvers and the cost sketch",
        p: [
          "The fourth script counts the operations of plain Gaussian elimination, runs conjugate gradient on the one-dimensional Laplacian for four sizes and compares the iterations with Shewchuk’s bound, and evaluates the lab’s cost-sketch expressions.",
          "Elimination comes to (2/3)N³ within 0.1 percent at N = 1,000. The Laplacian’s condition number grows about four times with each doubling of N, from 1,054 to 65,170. Conjugate gradient needed 50 to 400 iterations against bounds of 236 to 1,852, and the bound computed from the error formula matches ½ √κ ln(2/ε) to within one iteration. The cost-sketch rows match the lab’s table.",
        ],
        code: [{ title: "Check 4: classical solvers and the cost sketch", code: CHECK4, note: "Output when run for this page on 14 December 2026:\nGaussian elimination, N = 10: 705 operations, (2/3) N^3 = 666.7, ratio 1.058\nGaussian elimination, N = 100: 6.716e+05 operations, (2/3) N^3 = 6.667e+05, ratio 1.007\nGaussian elimination, N = 1000: 6.672e+08 operations, (2/3) N^3 = 6.667e+08, ratio 1.001\nconjugate gradient, 1D Laplacian, error in the A-norm reduced by eps = 1e-6:\n  N =  50: kappa    1053.5, iterations used   50, smallest i with 2 rho^i <= eps   236, 1/2 sqrt(kappa) ln(2/eps) =   235.5\n  N = 100: kappa    4133.6, iterations used  100, smallest i with 2 rho^i <= eps   467, 1/2 sqrt(kappa) ln(2/eps) =   466.4\n  N = 200: kappa   16373.2, iterations used  200, smallest i with 2 rho^i <= eps   929, 1/2 sqrt(kappa) ln(2/eps) =   928.2\n  N = 400: kappa   65169.5, iterations used  400, smallest i with 2 rho^i <= eps  1852, 1/2 sqrt(kappa) ln(2/eps) =  1851.9\ncost sketch (log2 N, kappa, s, eps): elimination (2/3)N^3 | CG s N (1/2) sqrt(kappa) ln(2/eps) | HHL log2(N) s^2 kappa^2 / eps\n  (20, 100, 10, 1e-3): 7.69e+17 | 3.99e+08 | 2.00e+10\n  (30, 100, 10, 1e-3): 8.25e+26 | 4.08e+11 | 3.00e+10\n  (30, 10000, 10, 1e-3): 8.25e+26 | 4.08e+12 | 3.00e+14\n  (40, 100, 100, 1e-6): 8.86e+35 | 7.98e+15 | 4.00e+15" }],
      },
      {
        h: "Check 5: reading the answer, and a non-Hermitian matrix",
        p: [
          "The fifth script samples the 4 by 4 output state in the computational basis for 100 to 100,000 shots, 500 times each, and measures how well the amplitude sizes are recovered. It then embeds a random non-Hermitian 3 by 3 matrix in the Hermitian form used by the original paper and solves it.",
          "The error falls like one over the square root of the number of shots, and the signs never show up in the counts. The embedded matrix is Hermitian, its solution is (0, x) as the paper says, and its eigenvalues are the singular values of A with both signs, so its condition number is the same as that of A.",
        ],
        code: [{ title: "Check 5: readout and the non-Hermitian embedding", code: CHECK5, note: "Output when run for this page on 14 December 2026:\nnormalised solution [ 0.07    0.7702  0.07   -0.6301]  outcome probabilities [0.0049 0.5931 0.0049 0.3971]\n     100 shots: mean error in |amplitude| [0.0597 0.0251 0.0591 0.0303], times sqrt(shots) [0.597 0.251 0.591 0.303]\n    1000 shots: mean error in |amplitude| [0.0131 0.0077 0.0128 0.0094], times sqrt(shots) [0.415 0.243 0.403 0.299]\n   10000 shots: mean error in |amplitude| [0.0039 0.0025 0.0039 0.0031], times sqrt(shots) [0.389 0.249 0.394 0.31 ]\n  100000 shots: mean error in |amplitude| [0.0013 0.0008 0.0013 0.001 ], times sqrt(shots) [0.405 0.245 0.41  0.302]\n  the signs of the amplitudes (the -0.6301) never appear in these counts\n  chance of seeing outcome 00 at least once in 100 shots: 0.388; expected count in 1000 shots: 4.9\nnon-Hermitian 3 by 3: embedded matrix Hermitian True | first half of y is zero True | second half equals A^-1 b True\n  eigenvalues of the embedded matrix come in pairs +-sigma: [0.7589 0.7589 2.2959 2.2959 3.4236 3.4236] | singular values of A: [0.7589 2.2959 3.4236]" }],
      },
      {
        h: "What the checks do not show",
        list: [
          "They work with 2 by 2 and 4 by 4 systems. They say nothing about large problems, error correction or real hardware.",
          "The circuit in check 2 uses whole matrix exponentials as gates. It does not count the cost of Hamiltonian simulation.",
          "The cost sketch compares formulas with constants dropped. It is not a benchmark.",
          "The random draws use fixed seeds, so the output repeats exactly.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Solve a system and Condition number tabs", href: "/hhl-linear-systems-lab" },
      { label: "Guide: Run HHL in code", href: "#run-hhl-in-code" },
      { label: "Guide: What the papers report", href: "#what-the-papers-report-on-hhl" },
    ],
    faq: [
      { q: "What do I need to run the scripts?", a: "Python 3 with NumPy for checks 1, 3, 4 and 5, and Qiskit and SciPy for check 2. The checks on this page were run with Python 3.13, NumPy 2.5 and Qiskit 2.6." },
      { q: "Why build the circuit when the formula already works?", a: "The formula is a shortcut that works in the eigenbasis. The circuit uses only gates and the matrix itself, so agreement shows that the shortcut describes what the gates do." },
      { q: "Does check 2 say anything about circuit depth?", a: "No. It uses whole matrix powers and multi-controlled rotations as single instructions and simulates the state vector. A real device would have to break them into many smaller gates." },
      { q: "Why did conjugate gradient stop at exactly N iterations?", a: "For these matrices that is what it did in the run. It shows how loose the worst-case bound can be, which Shewchuk’s notes point out." },
      { q: "Can I change the matrix?", a: "Yes. Each script builds its matrices at the top. Keep the eigenvalues positive for checks 2 and 3, since the clock mapping assumes that." },
    ],
    related: ["run-hhl-in-code", "the-hhl-algorithm-step-by-step", "condition-number-and-success-probability"],
  },
  {
    slug: "what-the-papers-report-on-hhl",
    title: "What the papers report",
    summary: "What each paper in the sources says, in a few lines: the original algorithm and its costs, the fine print, the later improvements in κ and precision, preconditioning, dequantization, the 2013 experiments and the classical baseline.",
    minutes: 10,
    sections: [
      {
        h: "The original algorithm",
        p: [
          "Harrow, Hassidim and Lloyd posed the problem as preparing |x⟩ ∝ A⁻¹|b⟩ for a sparse Hermitian A and an efficiently preparable |b⟩, and estimating quantities such as ⟨x|M|x⟩. Their analysis gives a running time of Õ(log(N) s² κ²/ε). They compare it with conjugate gradient at O(Ns√κ log(1/ε)) for positive definite matrices and O(Nsκ log(1/ε)) otherwise, and note that the quantum dependence on κ and ε is worse while the dependence on N is far better.",
          "They also argue that the task is as hard as general quantum computation: a circuit of T gates on n qubits can be simulated by inverting a sparse matrix of size O(2ⁿκ) with κ = O(T²) or O(T), so a classical algorithm polynomial in log N, κ and 1/ε would let classical computers simulate quantum circuits efficiently, which they call highly unlikely. The paper handles a non-Hermitian matrix by an embedding of twice the size, and the fifth Python check confirms it.",
        ],
      },
      {
        h: "The fine print",
        p: [
          "Aaronson’s 2015 commentary in Nature Physics lists four conditions. The vector b has to be loaded quickly, which needs either a fairly uniform b or a quantum random access memory. The computer has to apply e^(−iAt) efficiently, which works for sparse matrices and some other special classes. The matrix has to be well conditioned. And the output is a quantum state, not x, so reading one entry takes about n repetitions. If any step costs a power of n, the exponential speedup is gone.",
          "He adds two points that matter for any claim built on HHL. A quantum memory would have to be passive, without a processor for every stored number, or a classical parallel machine could do as well. And a quantum speedup can disappear once the classical side is given the same conditions: for one related algorithm he argues that a classical random-sampling method is at most quadratically slower.",
        ],
      },
      {
        h: "Improvements in κ and in precision",
        p: [
          "Ambainis introduced variable-time amplitude amplification in 2010 and used it to reduce the HHL running time from O(κ² log N) to O(κ log³ κ log N), so the cost grows almost linearly with the condition number.",
          "Childs, Kothari and Somma, first posted in 2015, describe HHL as running in time polynomial in log N and 1/ε, and give an algorithm whose running time is polynomial in log(1/ε), an exponential improvement in the dependence on precision. In the cost sketch of the lab, that would replace the 1/ε factor by a much smaller one.",
        ],
      },
      {
        h: "Preconditioning and dequantization",
        p: [
          "Clader, Jacobs and Sprouse, in Physical Review Letters in 2013, added a preconditioner compatible with the quantum algorithm and claim that it greatly widens the set of problems with an exponential speedup. They apply it to computing the electromagnetic scattering cross section of a target. Aaronson notes that they could not rule out a classical algorithm with a comparable running time.",
          "Tang’s paper of July 2018 gave a classical algorithm for the recommendation-systems problem of Kerenidis and Prakash that runs in time polynomial in the rank and logarithmic in the dimensions, given ℓ²-norm sampling access to the data. Tang concludes that the quantum algorithm does not give an exponential speedup. It is the clearest example of the comparison that Aaronson asked for.",
        ],
      },
      {
        h: "The 2013 experiments",
        p: [
          "Cai and co-workers ran a 2 by 2 system on four photonic qubits, with matrix [[1.5, 0.5], [0.5, 1.5]], and report fidelities of 0.993, 0.825 and 0.836 for three input vectors. They compiled the circuit to four qubits and four entangling gates and did the inverse phase estimation semiclassically. Barz and co-workers, posting on 5 February 2013, ran a photonic version with two consecutive entangling gates, the first heralded by measuring two extra photons. Pan and co-workers ran a 2 by 2 system on a nuclear magnetic resonance processor, published in Physical Review A in 2014, with fidelities above 96 percent.",
          "All three show that the steps work on hardware. None of them is large enough to test the scaling, and the circuits were simplified for the specific matrices used.",
        ],
      },
      {
        h: "The classical baseline",
        p: [
          "Shewchuk’s notes on conjugate gradient, dated 4 August 1994, give the error bound 2((√κ − 1)/(√κ + 1))^i after i iterations, which leads to about ½ √κ ln(2/ε) iterations, each dominated by a matrix-vector product with one operation per non-zero entry. The method needs a symmetric positive definite matrix, and the notes point out that it usually converges faster than the bound.",
          "This is the classical side of the lab’s cost sketch. Berry’s 2010 paper on linear differential equations shows the kind of problem where both sides meet: discretisation gives sparse systems, and their condition number grows as the grid is refined, as the fourth Python check shows for the one-dimensional Laplacian.",
        ],
      },
      {
        h: "How to read an HHL claim",
        list: [
          "Check what is loaded and how. A classical list of N numbers costs time proportional to N to load unless a special memory is assumed.",
          "Check κ and ε. The original cost grows like κ²/ε, and later algorithms improve both, so say which version is meant.",
          "Check what is read out. One expectation value is cheap, and the whole vector is not.",
          "Check the classical comparison. Ask whether the classical method was given the same access to the data and asked for the same output.",
          "Check the size of any experiment. The published demonstrations are 2 by 2.",
        ],
        callout: "The original paper gives Õ(log(N) s² κ²/ε) for preparing |x⟩. Ambainis improved κ², Childs, Kothari and Somma improved 1/ε, and Aaronson’s four caveats about input, evolution, conditioning and output still decide whether a speedup is real.",
      },
    ],
    tryIt: [
      { label: "Lab: the Cost sketch tab", href: "/hhl-linear-systems-lab" },
      { label: "Guide: Check the lab in Python", href: "#check-hhl-in-python" },
      { label: "Research: Harrow, Hassidim and Lloyd, 2009", href: "/research/harrow-hassidim-lloyd-linear-systems-2009" },
    ],
    faq: [
      { q: "Is the original running time with or without amplitude amplification?", a: "The paper’s analysis of Õ(log(N) s² κ²/ε) includes the O(κ) amplification rounds. Without them the number of repetitions would be of order κ², since the success probability can be as low as about 1/κ²." },
      { q: "Why does Aaronson write κ and not κ²?", a: "His commentary describes the running time as growing roughly like log(n) κ s/ε. He was summarising the state of the art after later improvements, and he states it only roughly." },
      { q: "Did the experiments use the sine-shaped clock state?", a: "The Cai paper describes a compiled circuit with two register qubits and a semiclassical inverse phase estimation. The sources on this page do not report a sine-shaped clock in any experiment." },
      { q: "Did dequantization break HHL itself?", a: "Tang’s paper is about the recommendation-systems algorithm, not HHL. Its lesson about giving the classical side the same data access is what carries over to HHL-style claims." },
      { q: "Is there a faster algorithm than HHL today?", a: "The sources here show two improvements, in κ and in precision. Later work goes further, but it is not among the sources on this page." },
    ],
    related: ["what-hhl-solves-and-what-it-returns", "hhl-versus-classical-solvers", "hhl-in-practice-and-in-the-hype"],
  },
];
