import type { Reference } from "@/lib/content/gatesGuide";

export const DENSITY_REVIEWED = "14 December 2026";

export type DSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "qubit" | "reduced" | "distance" | "chord" | "measure";
};

export type DensityGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: DSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "C. A. Fuchs and J. van de Graaf, “Cryptographic distinguishability measures for quantum mechanical states”, arXiv:quant-ph/9712042 (submitted 18 December 1997, revised 3 April 1998)", url: "https://arxiv.org/pdf/quant-ph/9712042", note: "Used for the paper’s survey of four distinguishability measures, its quantity B = Tr √(√ρ₀ ρ₁ √ρ₀) without a square and the link it draws to Uhlmann’s transition probability, B as the largest overlap between purifications of the two states, Theorem 1, which states 1 − B ≤ ½ Tr|ρ₀ − ρ₁| ≤ √(1 − B²), and Helstrom’s result that the smallest error probability for telling two equally likely states apart is ½ − ¼ Tr|ρ₀ − ρ₁|, reached by a projective measurement." },
  { label: "Nielsen, “Probability distributions consistent with a mixed state”, arXiv:quant-ph/9909020", url: "https://arxiv.org/pdf/quant-ph/9909020", note: "Used for the classification theorem: weights p_i and states |ψ_i⟩ give ρ exactly when √p_i |ψ_i⟩ = Σ_j u_ij |e_j⟩ for a unitary u, where the |e_j⟩ are the eigenvectors of ρ scaled by the square roots of their eigenvalues, padded with zero vectors when the ensemble is larger. The paper attributes the result to Schrödinger in 1936, to Jaynes, and to Hughston, Jozsa and Wootters, Physics Letters A 183, 14 (1993), and states that purifications of one state are related by a unitary." },
  { label: "Dür, Vidal and Cirac, “Three qubits can be entangled in two inequivalent ways”, arXiv:quant-ph/0005115", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0005115", note: "Used for the W state (|001⟩ + |010⟩ + |100⟩)/√3 and the statements that it keeps maximal bipartite entanglement when any one qubit is traced out, while the GHZ state with one qubit traced out is completely unentangled." },
  { label: "Peres, “Separability criterion for density matrices”, arXiv:quant-ph/9604005, Physical Review Letters 77, 1413 (1996)", url: "https://arxiv.org/abs/quant-ph/9604005", note: "Used for the criterion that a separable state has a partial transpose with no negative eigenvalues, so a negative eigenvalue proves entanglement, and for the paper’s remark that the test is stronger than Bell inequalities. Submitted 8 April 1996 and revised 17 June 1996." },
  { label: "Jozsa, “Fidelity for mixed quantum states”, Journal of Modern Optics 41(12), 2315–2323 (1994)", url: "https://scilit.com/publications/8f1906c69a59071397d847ac554294df", note: "Used for the abstract’s statement that the paper proposes a fidelity for mixed states in terms of Uhlmann’s transition probability formula and gives elementary proofs of its properties." },
  { label: "Liang, Yeh, Mendonça, Teh, Reid and Drummond, “Quantum fidelity measures for mixed states”, arXiv:1810.08034", url: "https://ar5iv.labs.arxiv.org/html/1810.08034", note: "Used for the Uhlmann–Jozsa fidelity as the squared quantity (Tr √(√ρ σ √ρ))², equal to the largest transition probability between purifications, the remark that some authors use its square root, and the result that the super-fidelity Tr(ρσ) + √(1 − Tr ρ²) √(1 − Tr σ²) equals the Uhlmann–Jozsa fidelity for a single qubit." },
];

const DEMO = `import numpy as np
from scipy.linalg import sqrtm

X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]], dtype=complex)

def rho_from_bloch(x, y, z):
    return (np.eye(2) + x * X + y * Y + z * Z) / 2

def entropy(r):
    w = np.linalg.eigvalsh(r)
    w = w[w > 1e-12]
    return float(-(w * np.log2(w)).sum())

def fidelity(a, b):
    s = sqrtm(a)
    return float(np.real(np.trace(sqrtm(s @ b @ s))) ** 2)

def trace_distance(a, b):
    return float(0.5 * np.abs(np.linalg.eigvalsh(a - b)).sum())

r1 = rho_from_bloch(0.3, -0.4, 0.5)
r2 = rho_from_bloch(-0.2, 0.1, 0.6)
print("purity", round(float(np.real(np.trace(r1 @ r1))), 4), "entropy", round(entropy(r1), 4))
print("fidelity", round(fidelity(r1, r2), 4), "trace distance", round(trace_distance(r1, r2), 4))
print("outcome chances for Z, X, Y = +1:", [round(float(np.real(np.trace(r1 @ (np.eye(2) + P) / 2))), 3) for P in (Z, X, Y)])

def ket(n, entries):
    v = np.zeros(2 ** n, dtype=complex)
    for i, a in entries:
        v[i] = a
    return v

def reduced(psi, n, keep):
    t = psi.reshape([2] * n)
    t = np.moveaxis(t, keep, list(range(len(keep)))).reshape(2 ** len(keep), -1)
    return t @ t.conj().T

ghz = ket(3, [(0, 2 ** -0.5), (7, 2 ** -0.5)])
w = ket(3, [(1, 3 ** -0.5), (2, 3 ** -0.5), (4, 3 ** -0.5)])
for name, psi in (("GHZ", ghz), ("W", w)):
    for keep in ([0], [0, 1]):
        r = reduced(psi, 3, keep)
        print(name, "keep", keep, "purity", round(float(np.real(np.trace(r @ r))), 4), "entropy", round(entropy(r), 4))

zero, one = np.array([1, 0]), np.array([0, 1])
plus, minus = (zero + one) / 2 ** 0.5, (zero - one) / 2 ** 0.5
e1 = 0.5 * np.outer(zero, zero) + 0.5 * np.outer(one, one)
e2 = 0.5 * np.outer(plus, plus) + 0.5 * np.outer(minus, minus)
print("two ensembles give the same matrix:", bool(np.allclose(e1, e2)))
`;

const CHECK1 = `import numpy as np

X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]], dtype=complex)

def rho(x, y, z):
    return (np.eye(2) + x * X + y * Y + z * Z) / 2

def entropy(r):
    w = np.linalg.eigvalsh(r)
    w = w[w > 1e-12]
    return abs(float(-(w * np.log2(w)).sum()))

def h2(p):
    return 0.0 if p in (0, 1) else float(-p * np.log2(p) - (1 - p) * np.log2(1 - p))

print("r     eigenvalues      purity  (1+r^2)/2  entropy  binary entropy of (1+r)/2")
for r in (0, 0.25, 0.5, 0.75, 0.9, 1):
    m = rho(0, 0, r)
    w = np.linalg.eigvalsh(m)[::-1]
    print(f"{r:<5} {w[0]:.4f}, {w[1]:.4f}   {np.trace(m @ m).real:.4f}  {(1 + r * r) / 2:.4f}     {entropy(m) + 0.0:.4f}   {h2((1 + r) / 2):.4f}")

m = rho(0.3, -0.4, 0.5)
print("Bloch (0.3, -0.4, 0.5): Hermitian", np.allclose(m, m.conj().T), "trace", round(np.trace(m).real, 12),
      "eigenvalues", np.round(np.linalg.eigvalsh(m)[::-1], 4), "purity", round(np.trace(m @ m).real, 4), "entropy", round(entropy(m), 4))
for name, P in (("Z", Z), ("X", X), ("Y", Y)):
    avg = np.trace(m @ P).real
    print(name, "average", round(avg, 4), "chance of +1", round((1 + avg) / 2, 4))`;

const CHECK2 = `import numpy as np

z, o = np.array([1, 0], complex), np.array([0, 1], complex)
p, mi = (z + o) / np.sqrt(2), (z - o) / np.sqrt(2)
pi, mi_ = (z + 1j * o) / np.sqrt(2), (z - 1j * o) / np.sqrt(2)
proj = lambda v: np.outer(v, v.conj())
mixes = [0.5 * proj(z) + 0.5 * proj(o), 0.5 * proj(p) + 0.5 * proj(mi), 0.5 * proj(pi) + 0.5 * proj(mi_)]
print("three equal mixtures equal I/2:", [bool(np.allclose(m, np.eye(2) / 2)) for m in mixes])

# Chords of the Bloch ball through (0, 0, 0.6)
def ket(nx, nz):
    t = np.arccos(np.clip(nz, -1, 1))
    return np.array([np.cos(t / 2), np.sin(t / 2) * (1 if nx >= 0 else -1)], complex)
r = 0.6
target = (np.eye(2) + r * np.diag([1, -1])) / 2
for ang in (0, 30, 60, 80):
    a = np.radians(ang); d = (np.sin(a), np.cos(a))
    bq = r * d[1]; disc = np.sqrt(bq * bq - (r * r - 1)); t1, t2 = -bq - disc, -bq + disc
    A, B = (t1 * d[0], r + t1 * d[1]), (t2 * d[0], r + t2 * d[1]); w = t2 / (t2 - t1)
    mix = w * proj(ket(*A)) + (1 - w) * proj(ket(*B))
    print(f"chord {ang:>2} deg: A ({A[0]:.3f}, {A[1]:.3f}) weight {w:.4f}, B ({B[0]:.3f}, {B[1]:.3f}) weight {1 - w:.4f}, largest gap {abs(mix - target).max():.1e}")

# Classification theorem (Schrodinger; Hughston, Jozsa and Wootters): sqrt(p_i)|psi_i> = sum_j u_ij |e_j>,
# with |e_j> the eigenvectors scaled by sqrt(eigenvalue). Build u for a 3-member ensemble and check that its columns are orthonormal.
rng = np.random.default_rng(3)
vs = [rng.normal(size=2) + 1j * rng.normal(size=2) for _ in range(3)]
vs = [v / np.linalg.norm(v) for v in vs]; ps = np.array([0.5, 0.3, 0.2])
R = sum(q * proj(v) for q, v in zip(ps, vs))
lam, E = np.linalg.eigh(R)
u = np.array([[E[:, j].conj() @ (np.sqrt(q) * v) / np.sqrt(lam[j]) for j in range(2)] for q, v in zip(ps, vs)])
print("ensemble of 3 states for a qubit: u has", u.shape, "entries, u^dagger u = I:", bool(np.allclose(u.conj().T @ u, np.eye(2))),
      "rebuilt vectors match:", bool(np.allclose([u[i] @ (E * np.sqrt(lam)).T for i in range(3)], [np.sqrt(q) * v for q, v in zip(ps, vs)])))

# No signalling: Alice measures her half of (|00> + |11>)/sqrt(2) in Z or in X; Bob's state is I/2 either way.
bell = (np.kron(z, z) + np.kron(o, o)) / np.sqrt(2)
for basis, (a0, a1) in (("Z", (z, o)), ("X", (p, mi))):
    bob = np.zeros((2, 2), complex); ens = []
    for a in (a0, a1):
        cond = np.kron(a.conj(), np.eye(2)) @ bell; q = np.vdot(cond, cond).real
        bob += proj(cond); v = cond / np.sqrt(q); ens.append(f"{q:.2f} x ({v[0].real:+.3f}, {v[1].real:+.3f})")
    print("Alice measures", basis, "-> Bob gets", " and ".join(ens), "|", "Bob's matrix is I/2:", bool(np.allclose(bob, np.eye(2) / 2)))`;

const CHECK3 = `import numpy as np

def ket(n, entries):
    v = np.zeros(2 ** n, complex)
    for i, a in entries: v[i] = a
    return v
def reduced(psi, n, keep):
    t = np.moveaxis(psi.reshape([2] * n), keep, list(range(len(keep)))).reshape(2 ** len(keep), -1)
    return t @ t.conj().T
def reduced_by_definition(psi, n, keep):
    # entry (a, b) = sum over the ignored qubits c of rho[(a, c), (b, c)], qubit 0 most significant
    rho = np.outer(psi, psi.conj()); k = len(keep); out = np.zeros((2 ** k, 2 ** k), complex)
    drop = [q for q in range(n) if q not in keep]
    def index(a, c):
        bits = [0] * n
        for j, q in enumerate(keep): bits[q] = (a >> (k - 1 - j)) & 1
        for j, q in enumerate(drop): bits[q] = (c >> (len(drop) - 1 - j)) & 1
        return int("".join(map(str, bits)), 2)
    for a in range(2 ** k):
        for b in range(2 ** k):
            out[a, b] = sum(rho[index(a, c), index(b, c)] for c in range(2 ** len(drop)))
    return out
def entropy(r):
    w = np.linalg.eigvalsh(r); w = w[w > 1e-12]; return abs(float(-(w * np.log2(w)).sum()))
def ghz(n): return ket(n, [(0, 2 ** -0.5), (2 ** n - 1, 2 ** -0.5)])
def w(n): return ket(n, [(2 ** j, n ** -0.5) for j in range(n)])

for name, psi, n in (("GHZ", ghz(3), 3), ("W", w(3), 3), ("GHZ", ghz(4), 4), ("W", w(4), 4)):
    row = []
    for keep in ([0], [0, 1]):
        r = reduced(psi, n, keep)
        assert np.allclose(r, reduced_by_definition(psi, n, keep))
        row.append(f"keep {keep}: purity {np.trace(r @ r).real:.4f} entropy {entropy(r):.4f}")
    print(f"{name} {n} qubits | " + " | ".join(row))
print("reshape method and entry-by-entry definition agree in every case")

# Is the pair left after tracing out one qubit entangled? Peres test: a negative eigenvalue of the partial transpose means entangled.
def partial_transpose(r):
    return r.reshape(2, 2, 2, 2).transpose(0, 3, 2, 1).reshape(4, 4)
for name, psi in (("GHZ", ghz(3)), ("W", w(3))):
    pair = reduced(psi, 3, [0, 1])
    print(name, "pair after tracing out one qubit: smallest eigenvalue of the partial transpose", round(float(np.linalg.eigvalsh(partial_transpose(pair)).min()), 4))
bell = ket(2, [(0, 2 ** -0.5), (3, 2 ** -0.5)])
r = reduced(bell, 2, [0]); print("Bell pair, one qubit:", np.round(r.real, 4).tolist(), "entropy", round(entropy(r), 4))`;

const CHECK4 = `import numpy as np
from scipy.linalg import sqrtm

X = np.array([[0, 1], [1, 0]], complex); Y = np.array([[0, -1j], [1j, 0]]); Z = np.array([[1, 0], [0, -1]], complex)
rho = lambda x, y, z: (np.eye(2) + x * X + y * Y + z * Z) / 2
def msqrt(a):
    w, V = np.linalg.eigh((a + a.conj().T) / 2); return (V * np.sqrt(np.clip(w, 0, None))) @ V.conj().T
def F(a, b):
    s = msqrt(a); return float(np.real(np.trace(msqrt(s @ b @ s))) ** 2)
def F_scipy(a, b):
    s = sqrtm(a); return float(np.real(np.trace(sqrtm(s @ b @ s))) ** 2)
def T(a, b): return float(0.5 * np.abs(np.linalg.eigvalsh(a - b)).sum())
def F_qubit(a, b): return float(np.real(np.trace(a @ b)) + 2 * np.sqrt(max(np.linalg.det(a).real, 0) * max(np.linalg.det(b).real, 0)))
def F_super(a, b): return float(np.real(np.trace(a @ b)) + np.sqrt(max(1 - np.trace(a @ a).real, 0)) * np.sqrt(max(1 - np.trace(b @ b).real, 0)))

rows = [("|0> and |0>", rho(0, 0, 1), rho(0, 0, 1)), ("|0> and |+>", rho(0, 0, 1), rho(1, 0, 0)), ("|0> and |1>", rho(0, 0, 1), rho(0, 0, -1)),
        ("|0> and I/2", rho(0, 0, 1), rho(0, 0, 0)), ("pure, 60 degrees", rho(0, 0, 1), rho(np.sin(np.pi / 3), 0, np.cos(np.pi / 3))),
        ("(0.3,-0.4,0.5) and (-0.2,0.1,0.6)", rho(0.3, -0.4, 0.5), rho(-0.2, 0.1, 0.6))]
for name, a, b in rows:
    f, t = F(a, b), T(a, b)
    print(f"{name:<34} F {f:.4f}  qubit formula {F_qubit(a, b):.4f}  T {t:.4f}  1-sqrt(F) {1 - np.sqrt(f):.4f}  sqrt(1-F) {np.sqrt(max(1 - f, 0)):.4f}")
a, b = rows[-1][1], rows[-1][2]
print("SciPy sqrtm for the last row:", round(F_scipy(rows[-1][1], rows[-1][2]), 4))
print("half the distance between Bloch vectors:", round(0.5 * np.linalg.norm(np.array([0.3, -0.4, 0.5]) - np.array([-0.2, 0.1, 0.6])), 4))

rng = np.random.default_rng(42)
def rand_state(d, rank):
    G = rng.normal(size=(d, rank)) + 1j * rng.normal(size=(d, rank)); M = G @ G.conj().T; return M / np.trace(M).real
worst = {}
for d in (2, 3):
    lo = hi = np.inf; gq = 0
    for _ in range(2000):
        a, b = rand_state(d, d), rand_state(d, d); f, t = F(a, b), T(a, b)
        lo = min(lo, t - (1 - np.sqrt(f))); hi = min(hi, np.sqrt(max(1 - f, 0)) - t)
        if d == 2: gq = max(gq, abs(f - F_qubit(a, b)), abs(f - F_super(a, b)))
    print(f"dimension {d}, 2,000 random pairs: smallest margin on the left {lo:.2e}, on the right {hi:.2e}" + (f", largest gap to the qubit formulae {gq:.1e}" if d == 2 else ""))
gap = 0
for _ in range(2000):
    a, b = rand_state(3, 1), rand_state(3, 1); gap = max(gap, abs(T(a, b) - np.sqrt(max(1 - F(a, b), 0))))
print("pure states, dimension 3: largest |T - sqrt(1 - F)|", f"{gap:.1e}")

# Helstrom: best chance of telling two equally likely states apart is 1/2 + T/2. Search over projective qubit measurements.
a, b = rows[-1][1], rows[-1][2]
best = 0
for th in np.linspace(0, np.pi, 361):
    for ph in np.linspace(0, 2 * np.pi, 721):
        v = np.array([np.cos(th / 2), np.exp(1j * ph) * np.sin(th / 2)]); P = np.outer(v, v.conj())
        best = max(best, 0.5 * np.trace(P @ a).real + 0.5 * np.trace((np.eye(2) - P) @ b).real)
print("best success over a grid of measurements", round(best, 4), "Helstrom 1/2 + T/2", round(0.5 + 0.5 * T(a, b), 4))`;

const CHECK5 = `import numpy as np

X = np.array([[0, 1], [1, 0]], complex); Y = np.array([[0, -1j], [1j, 0]]); Z = np.array([[1, 0], [0, -1]], complex)
plus = np.array([1, 1], complex) / np.sqrt(2); rho = np.outer(plus, plus.conj())
def chances(r):
    return {name: round(float((1 + np.trace(r @ P).real) / 2), 4) for name, P in (("Z", Z), ("X", X), ("Y", Y))}
print("|+> before dephasing, chance of +1:", chances(rho))
for lam in (0.5, 1.0):
    d = rho.copy(); d[0, 1] *= 1 - lam; d[1, 0] *= 1 - lam
    print(f"dephasing strength {lam}: matrix {np.round(d.real, 3).tolist()} chance of +1: {chances(d)}")
# Measuring in Z and not recording the result gives the diagonal mixture
P0, P1 = np.diag([1, 0]).astype(complex), np.diag([0, 1]).astype(complex)
print("measure Z, forget the result:", np.round((P0 @ rho @ P0 + P1 @ rho @ P1).real, 3).tolist())
# Post-measurement state for outcome 0: P rho P / Tr(P rho)
post = P0 @ rho @ P0 / np.trace(P0 @ rho).real
print("after outcome 0:", np.round(post.real, 3).tolist())

# Size of a density matrix: 4^n complex entries, 16 bytes each in double precision; 4^n - 1 real parameters
for n in (1, 2, 4, 5, 10, 12, 20, 30):
    print(f"n = {n:>2}: entries {4 ** n:.3g}, memory {16 * 4 ** n / 2 ** 30:.3g} GiB, state vector {16 * 2 ** n / 2 ** 30:.3g} GiB, parameters {4 ** n - 1:.4g}")
print("bytes for a 4-qubit density matrix in NumPy:", np.zeros((16, 16), complex).nbytes)`;

export const guides: DensityGuide[] = [
  {
    slug: "what-is-a-density-matrix",
    title: "What is a density matrix?",
    summary: "A density matrix describes a quantum state that may be mixed, uncertain or part of a larger system. This guide gives its three defining properties and the qubit form in terms of the Bloch vector.",
    minutes: 8,
    sections: [
      {
        h: "Why a state vector is not enough",
        p: [
          "A state vector |ψ⟩ describes a system whose state is known exactly. Many real situations are not like that. A qubit may have come from a source that prepares |0⟩ half the time and |1⟩ half the time. It may be one half of an entangled pair, in which case it has no state vector of its own. It may have been disturbed by noise. In every case the right description is a density matrix ρ, which covers all of these with one formalism.",
          "For a pure state, ρ = |ψ⟩⟨ψ|. For a mixture that is |ψ_i⟩ with chance p_i, ρ is the sum of p_i |ψ_i⟩⟨ψ_i|. The matrix collects everything that can be predicted from the state: the chance of any measurement outcome is a trace of ρ with an operator.",
        ],
        formula: ["ρ = Σ_i p_i |ψ_i⟩⟨ψ_i|"],
      },
      {
        h: "Three properties",
        list: [
          "Hermitian: ρ equals its conjugate transpose, so its eigenvalues are real.",
          "Trace one: the diagonal entries sum to 1, since the chances of the basis outcomes sum to 1.",
          "Positive semidefinite: no eigenvalue is negative, since each eigenvalue is a chance.",
        ],
        p: [
          "Any matrix with these three properties is a valid state, and its eigenvalues are the weights of a mixture of orthogonal pure states. The lab’s first tab builds ρ from a Bloch vector and reads the eigenvalues back from the matrix with a Jacobi eigenvalue routine. The first Python check on this page builds the same matrices with NumPy, confirms that they are Hermitian with trace one, and gets the same eigenvalues.",
        ],
      },
      {
        h: "The qubit case",
        p: [
          "Every qubit state can be written ρ = (I + xX + yY + zZ)/2, where X, Y and Z are the Pauli matrices and (x, y, z) is the Bloch vector, whose length is at most 1. The averages of the three Pauli observables are x, y and z. Length 1 is a pure state, on the surface of the ball. Shorter vectors are mixed states inside it, and the centre is the maximally mixed state I/2.",
          "For a state with Bloch vector (0.3, −0.4, 0.5), ρ has eigenvalues 0.8536 and 0.1464, as follows from the length √0.5 = 0.7071 and the formula (1 ± r)/2. The table lists states along the z axis.",
        ],
        table: "qubit",
      },
      {
        h: "What the matrix tells you",
        list: [
          "The diagonal gives the chances of the basis outcomes. For a qubit these are (1 ± z)/2.",
          "The off-diagonal entries are coherences. They carry the relative phase of a superposition, and noise reduces them. A diagonal ρ is a classical mixture.",
          "The spectrum tells you how mixed the state is, through the purity and the entropy, the subject of the next guide.",
        ],
        callout: "A density matrix is Hermitian, has trace 1 and has no negative eigenvalues. For a qubit it is (I + x X + y Y + z Z)/2 with a Bloch vector of length at most 1.",
      },
    ],
    tryIt: [
      { label: "Lab, One qubit tab: choose a state and read the matrix", href: "/density-matrix-lab" },
      { label: "Dictionary: Density matrix", href: "/dictionary/density-matrix" },
      { label: "Learn: Density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    ],
    faq: [
      { q: "Is a density matrix the same as a density of states?", a: "No. The name comes from the operator’s use in describing ensembles. It is unrelated to the density of states of solid-state physics." },
      { q: "Can ρ have a negative eigenvalue?", a: "No. A negative eigenvalue would give a negative probability for some measurement." },
      { q: "Do I need density matrices for circuits?", a: "Not for ideal circuits on pure states. They become necessary with noise, with measurement of part of a system, and for entangled subsystems." },
    ],
    related: ["bloch-ball-purity-and-entropy", "mixtures-and-the-ensemble-ambiguity", "partial-trace-and-reduced-states"],
  },
  {
    slug: "bloch-ball-purity-and-entropy",
    title: "The Bloch ball, purity and entropy",
    summary: "Mixed qubit states fill the inside of the Bloch sphere. Their purity and entropy follow from the length of the Bloch vector. This guide gives the formulas and checks them against the lab.",
    minutes: 8,
    sections: [
      {
        h: "Inside the sphere",
        p: [
          "A pure qubit state is a point on the Bloch sphere. A mixed state is a point inside it, and the length r of its Bloch vector measures how pure it is. The eigenvalues of ρ are (1 + r)/2 and (1 − r)/2, so r = 1 gives (1, 0) and r = 0 gives (1/2, 1/2). The lab’s table lists six values of r, each computed from the matrix and agreeing with this formula.",
        ],
        table: "qubit",
      },
      {
        h: "Purity",
        p: [
          "The purity is Tr ρ², the sum of the squared eigenvalues. For a qubit it equals (1 + r²)/2. It is 1 for a pure state and 1/2 for the maximally mixed state, and for a state with r = 0.5 it is 0.625. In general the purity of a d-dimensional state runs from 1/d to 1.",
          "Purity is easy to compute and easy to measure indirectly, which is why it is used as a quick test of whether a state is pure. It does not by itself say how the mixedness arose.",
        ],
        formula: ["purity = Tr ρ² = (1 + r²)/2 for a qubit"],
      },
      {
        h: "Von Neumann entropy",
        p: [
          "The von Neumann entropy is S(ρ) = −Tr ρ log₂ ρ, which equals −Σ λ log₂ λ over the eigenvalues. For a qubit it is the binary entropy of (1 + r)/2. It is 0 for a pure state and 1 bit for the maximally mixed state. The values 0.9544, 0.8113, 0.5436 and 0.2864 for r = 0.25, 0.5, 0.75 and 0.9 are in the table above, and the first Python check on this page gets the same values from NumPy for a general qubit state: Bloch vector (0.3, −0.4, 0.5) has purity 0.75 and entropy 0.6009, as in the lab.",
          "Entropy is flatter than purity near the pure end. At r = 0.9 the purity is 0.905, only 9.5% below 1, while the entropy is already 0.2864 bits, which shows that entropy is the more sensitive measure of small amounts of mixing. Both are 'functions of the eigenvalues', so two states with the same spectrum have the same purity and entropy even if they point in different directions.",
        ],
      },
      {
        h: "Where mixedness comes from",
        list: [
          "Classical ignorance: the state is one of several pure states and we do not know which.",
          "Entanglement: the qubit is part of a larger pure state and we ignore the rest. The partial-trace guide shows this.",
          "Noise: a pure state is passed through a channel that loses information. The Quantum Channels Lab covers this.",
        ],
        p: [
          "The density matrix alone does not say which of these happened. Two states with the same matrix are physically identical for every measurement, which is the point of the next guide.",
        ],
        callout: "Qubit with Bloch vector length r: eigenvalues (1 ± r)/2, purity (1 + r²)/2, entropy equal to the binary entropy of (1 + r)/2. Pure at r = 1, maximally mixed at r = 0.",
      },
    ],
    tryIt: [
      { label: "Lab, One qubit tab: slide r from 1 to 0", href: "/density-matrix-lab" },
      { label: "Bloch sphere: limits, mixed and entangled states", href: "/bloch-sphere#bloch-sphere-limits-mixed-and-entangled" },
    ],
    faq: [
      { q: "Why log base 2?", a: "It gives the entropy in bits. With natural logarithms the unit is nats, and the values differ by a constant factor." },
      { q: "Is purity enough to tell mixed from pure?", a: "Yes for that question. It equals 1 only for pure states." },
      { q: "What is the maximum entropy of n qubits?", a: "n bits, reached by the maximally mixed state I/2ⁿ." },
    ],
    related: ["what-is-a-density-matrix", "partial-trace-and-reduced-states", "fidelity-and-trace-distance"],
  },
  {
    slug: "mixtures-and-the-ensemble-ambiguity",
    title: "Mixtures and the ensemble ambiguity",
    summary: "Many different mixtures of pure states give the same density matrix, and no measurement can tell them apart. This guide shows three equal mixtures of I/2 and a family of decompositions of one mixed state.",
    minutes: 8,
    sections: [
      {
        h: "Same matrix, different recipes",
        p: [
          "Take a qubit that is |0⟩ half the time and |1⟩ half the time. Its density matrix is I/2. Take another that is |+⟩ half the time and |−⟩ half the time. Its density matrix is also I/2. A third, |+i⟩ and |−i⟩ in equal parts, gives I/2 again. The lab computes all three and finds the same matrix.",
          "The three sources differ in how they were made, and no experiment on a single qubit distinguishes them. Every prediction about measurement outcomes comes from ρ, so the recipe is not part of the state. For this reason the density matrix, and not the list of pure states in a mixture, is the physical description.",
        ],
      },
      {
        h: "A whole family of decompositions",
        p: [
          "The ambiguity is not limited to I/2. Take the mixed state with Bloch vector (0, 0, 0.6). Any chord of the Bloch ball through that point gives two pure states at its ends. With weights chosen so that the weighted average of the two Bloch vectors is (0, 0, 0.6), the mixture reproduces ρ. The table gives four chords. The weights vary from 0.20 to 0.44 for the first state as the chord turns from 0° to 80°, and in every row the largest difference between the mixture’s matrix and ρ is at the level of 10⁻¹⁶.",
        ],
        table: "chord",
      },
      {
        h: "What the theorem says",
        p: [
          "The result behind this is the classification theorem for ensembles. Nielsen’s paper in the sources states it this way: weights p_i and pure states |ψ_i⟩ give the density matrix ρ exactly when each vector √p_i |ψ_i⟩ equals Σ_j u_ij |e_j⟩, where the |e_j⟩ are the eigenvectors of ρ scaled by the square roots of their eigenvalues and u is a unitary matrix. If the ensemble has more members than ρ has eigenvectors, the list of |e_j⟩ is padded with zero vectors, so an ensemble can be larger than the dimension. Nielsen attributes the theorem to Schrödinger in 1936, to Jaynes, and to Hughston, Jozsa and Wootters in 1993. The second Python check on this page builds a three-member ensemble for a qubit state, recovers the 3 by 2 block of u from it, and confirms that its columns are orthonormal, u†u = I, and that u rebuilds the original vectors.",
          "The physical consequence is that a distant party cannot change your density matrix. If Alice and Bob share the Bell pair (|00⟩ + |11⟩)/√2 and Alice measures her qubit in the Z basis, Bob’s qubit is |0⟩ or |1⟩ with chance one half each. If she measures in the X basis, it is |+⟩ or |−⟩ with chance one half each. The ensembles differ, but both average to I/2, so nothing Bob can measure reveals Alice’s choice and she cannot signal to him this way. The second Python check carries out both cases and confirms that Bob’s matrix is I/2 in each.",
        ],
      },
      {
        h: "What to take away",
        list: [
          "Use ρ, not the mixture, as the state. Two preparations with the same ρ are the same state.",
          "A mixture’s weights are not uniquely defined. Only the eigen-decomposition has orthogonal pure states, and even that is ambiguous when eigenvalues are equal, as in I/2.",
          "Talking about 'which pure state the system is really in' has no meaning for a mixed state, except as a statement about how it was prepared.",
        ],
        callout: "Equal mixtures of |0⟩ and |1⟩, of |+⟩ and |−⟩, and of |+i⟩ and |−i⟩ are the same state, I/2. A mixed state has infinitely many pure-state decompositions.",
      },
    ],
    tryIt: [
      { label: "Lab, Ensembles tab: turn the chord direction and watch the weights", href: "/density-matrix-lab" },
      { label: "Dictionary: Density matrix", href: "/dictionary/density-matrix" },
    ],
    faq: [
      { q: "Is the mixture I/2 the same as a random pure state?", a: "A state drawn at random from all directions with equal chance averages to I/2, so yes in terms of what any measurement gives." },
      { q: "Does the ambiguity matter in practice?", a: "It matters when someone says a source emits one thing. For predictions, only ρ matters." },
      { q: "Are the chord weights unique for a direction?", a: "Yes. Given a chord, the weights are fixed by the requirement that the average of the two Bloch vectors equals the target." },
    ],
    related: ["what-is-a-density-matrix", "partial-trace-and-reduced-states", "bloch-ball-purity-and-entropy"],
  },
  {
    slug: "partial-trace-and-reduced-states",
    title: "Partial trace and reduced states",
    summary: "To describe part of a larger system, trace out the rest. For a pure whole, a mixed part means entanglement. This guide computes GHZ and W reductions and checks them against NumPy.",
    minutes: 9,
    sections: [
      {
        h: "Tracing out",
        p: [
          "Suppose a system of several qubits is in the state ρ, and we care about only some of them. The state of those qubits alone is the reduced density matrix, found by the partial trace: sum over the basis states of the qubits that are ignored. Entry by entry, the reduced matrix at (a, b) is the sum over c of the entries of ρ at ((a, c), (b, c)), with c running over the ignored qubits. The result is a valid density matrix, and it gives the correct chance of every measurement on the kept qubits.",
          "The lab computes it from the definition for up to four qubits. The third Python check on this page computes it twice, once from the definition entry by entry and once by reshaping the state into a tensor and contracting indices, and both give the numbers in the table for the GHZ and W states of three and four qubits.",
        ],
      },
      {
        h: "Whole pure, part mixed",
        p: [
          "If the whole is in a pure state and the part is a product with the rest, the part is pure. If the part is entangled with the rest, the part is mixed, and its entropy measures how much. The Bell state gives a single qubit with entropy 1 bit, the maximum, and the part is as mixed as it can be.",
          "For three qubits, the GHZ state (|000⟩ + |111⟩)/√2 gives purity 1/2 and entropy 1 bit for every single qubit and every pair. The W state gives purity 5/9 = 0.5556 and entropy 0.9183 for every single qubit and every pair. They differ in what survives losing a qubit: tracing out one qubit of GHZ leaves a classical mixture of |00⟩ and |11⟩ with no entanglement, but tracing out one qubit of W leaves a pair that is still entangled. Dür, Vidal and Cirac, who used this difference to show that three qubits can be entangled in two inequivalent ways, describe the W state as keeping maximal bipartite entanglement when any one qubit is traced out, and the GHZ state as completely unentangled after the same step.",
        ],
        table: "reduced",
      },
      {
        h: "Checking that the W pair is entangled",
        p: [
          "Peres gave a simple test that can be run on the two-qubit state left after tracing out. Take the partial transpose: transpose the indices of one qubit and leave the other alone. If the state is separable, a mixture of product states, the result has no negative eigenvalues. So a negative eigenvalue proves entanglement. Peres notes that the test is stronger than Bell inequalities: it detects entanglement in states that satisfy them.",
          "The third Python check applies the test. For the pair left from W, the smallest eigenvalue of the partial transpose is −0.206, so that pair is entangled. For the pair left from GHZ it is 0.0, so the test finds nothing, which agrees with Dür, Vidal and Cirac. The test only goes one way in the form Peres states it: a negative eigenvalue proves entanglement, and no negative eigenvalue is consistent with a separable state.",
        ],
      },
      {
        h: "Four qubits",
        p: [
          "The four-qubit rows show how the values depend on size and the way the rest is traced. GHZ stays at purity 1/2 for every part. For W with four qubits, one qubit has purity 0.625, which is (3/4)² + (1/4)², and entropy 0.8113 bits, which is the binary entropy of 1/4, while two qubits have purity 0.5 and entropy 1 bit. These come from the lab’s calculation and the structure of the W state, which has a single excitation spread equally over the qubits.",
        ],
      },
      {
        h: "Why it matters",
        list: [
          "Every real subsystem is part of something larger, and the reduced state is what you can predict about it.",
          "Decoherence is partial trace in disguise: a qubit interacts with an environment, and tracing out the environment leaves a mixed qubit.",
          "Entropy of a reduced state is a measure of entanglement for pure wholes, taken up in the Entanglement Measures Lab.",
        ],
        callout: "Partial trace gives the state of part of a system. For a pure whole, GHZ gives purity 1/2 and W gives 5/9 for any one or two of three qubits. A mixed part signals entanglement.",
      },
    ],
    tryIt: [
      { label: "Lab, Subsystems tab: GHZ, then W, with three qubits", href: "/density-matrix-lab" },
      { label: "Dictionary: Partial trace", href: "/dictionary/partial-trace" },
      { label: "Entanglement Visualizer: GHZ, W states and monogamy", href: "/entanglement-visualizer#ghz-w-states-and-monogamy" },
    ],
    faq: [
      { q: "Does the order of qubits matter?", a: "Only for labelling. The lab numbers qubits from 0, with qubit 0 as the most significant bit." },
      { q: "Is tracing out the same as measuring and forgetting?", a: "It gives the same state for the kept part as measuring the rest and ignoring the result." },
      { q: "Why is the maximally entangled pair’s part maximally mixed?", a: "Each qubit’s state is I/2, so it carries no information on its own. All the information is in the correlations." },
    ],
    related: ["bloch-ball-purity-and-entropy", "mixtures-and-the-ensemble-ambiguity", "measurement-and-expectation-values"],
  },
  {
    slug: "fidelity-and-trace-distance",
    title: "Fidelity and trace distance",
    summary: "Two ways to compare quantum states. This guide defines both, gives the qubit shortcuts, and checks the inequality between them on 2,000 random pairs.",
    minutes: 8,
    sections: [
      {
        h: "Fidelity",
        p: [
          "The fidelity of two states is F(ρ, σ) = (Tr √(√ρ σ √ρ))². It is 1 when the states are equal and 0 when they are orthogonal. If one of them is pure, |ψ⟩, it reduces to ⟨ψ|σ|ψ⟩, the chance that σ passes a test for |ψ⟩. Careful: conventions differ. Jozsa’s 1994 paper and the paper by Liang and co-workers use this squared form, which Liang and co-workers call the Uhlmann–Jozsa fidelity and describe as the largest transition probability between purifications of the two states. Fuchs and van de Graaf work with the same quantity without the square, and Liang and co-workers note that some authors call that the fidelity. The lab uses the squared form.",
          "For qubits there is a closed form, F = Tr(ρσ) + 2√(det ρ det σ). The lab computes the fidelity both ways, with the matrix square root from an eigendecomposition and with this formula. In a run of 2,000 random pairs of qubit states made for this page, the two differed by at most 1.1 × 10⁻¹⁴. For Bloch vectors (0.3, −0.4, 0.5) and (−0.2, 0.1, 0.6) both give 0.8716, and so does SciPy’s matrix square root in the fourth Python check. The formula is a case of the super-fidelity, Tr(ρσ) + √(1 − Tr ρ²) √(1 − Tr σ²), which Liang and co-workers show equals the fidelity for a single qubit. For a qubit 1 − Tr ρ² = 2 det ρ, so the two expressions are the same, and the fourth check finds them equal to within 3 × 10⁻¹⁴ on 2,000 random pairs.",
        ],
        formula: ["F(ρ, σ) = ( Tr √( √ρ σ √ρ ) )²", "qubits: F = Tr(ρσ) + 2 √(det ρ · det σ)"],
      },
      {
        h: "Trace distance",
        p: [
          "The trace distance is T(ρ, σ) = ½ Σ |λ_i|, where λ_i are the eigenvalues of ρ − σ. It is 0 for equal states and 1 for perfectly distinguishable ones. Its operational meaning is the largest difference between the chances of any measurement outcome under the two states. For qubits it equals half the distance between the Bloch vectors: for the last row of the table both give 0.3571 in the fourth Python check.",
        ],
        table: "distance",
      },
      {
        h: "Guessing which state you have",
        p: [
          "Fuchs and van de Graaf give the trace distance a second meaning, through a result of Helstrom. Suppose someone prepares ρ or σ with chance one half each and you must guess which. The smallest possible chance of error is ½ − ¼ Tr|ρ − σ|, which is ½ − T/2, and it is reached by a projective measurement. So the best chance of guessing right is ½ + T/2. Equal states give one half, a coin toss, and orthogonal states give one.",
          "The fourth Python check tests this for the last pair in the table. It tries measurements along a grid of directions on the Bloch sphere, guesses ρ or σ from the outcome, and finds a best success chance of 0.6785. Helstrom’s formula gives ½ + 0.3571/2 = 0.6785.",
        ],
        formula: ["best chance of guessing correctly = ½ + ½ T(ρ, σ)"],
      },
      {
        h: "The two are tied together",
        p: [
          "Fuchs and van de Graaf prove, as Theorem 1 of their paper, that 1 − B ≤ T ≤ √(1 − B²), where B is the fidelity without the square. With the squared fidelity F = B² used here this reads 1 − √F ≤ T ≤ √(1 − F). The table’s last two columns show the bounds, and every row respects them. For two pure states the upper bound is an equality: pure states 60° apart on the Bloch sphere give F = 0.75 and T = 0.5 = √0.25. The fourth Python check tests the inequality on 2,000 random pairs in dimension two and 2,000 in dimension three and finds no violation, and it confirms the equality for random pure states in dimension three to within 6 × 10⁻⁸, a gap that comes from rounding in square roots of eigenvalues near zero.",
          "The two measures answer different questions. A small trace distance means no measurement can tell the states apart much. A high fidelity means the states overlap a lot. The inequality says they cannot disagree strongly.",
        ],
      },
      {
        h: "Which to use",
        list: [
          "Fidelity for 'how close is the state I made to the state I wanted', the usual figure of merit for state preparation and for gates.",
          "Trace distance for 'how well could anyone distinguish these two states', as in security proofs and error bounds.",
          "Always state which convention is used, squared or not, since a fidelity of 0.99 in one convention is 0.98 in the other.",
        ],
        callout: "F is the overlap, T is the best-case distinguishability. 1 − √F ≤ T ≤ √(1 − F), with equality on the right for pure states.",
      },
    ],
    tryIt: [
      { label: "Lab, Fidelity and distance tab: move state B away from A", href: "/density-matrix-lab" },
      { label: "Dictionary: Quantum state fidelity", href: "/dictionary/quantum-state-fidelity" },
      { label: "Calculator: Teleportation fidelity", href: "/calculators/teleportation-fidelity-calculator" },
    ],
    faq: [
      { q: "Why is fidelity sometimes quoted as a square root?", a: "Because both conventions are in use. Fuchs and van de Graaf work with Tr √(√ρ σ √ρ) without a square, while Jozsa’s 1994 paper and the paper by Liang and co-workers use its square, which Liang and co-workers call the Uhlmann–Jozsa fidelity. Check which one each source uses." },
      { q: "Is fidelity a distance?", a: "No. It is a similarity. Functions of it, such as the arccosine of its square root, are distances." },
      { q: "Can T and F both be zero and one?", a: "Only at the extremes: equal states give F = 1 and T = 0, orthogonal pure states give F = 0 and T = 1." },
    ],
    related: ["bloch-ball-purity-and-entropy", "measurement-and-expectation-values", "run-a-density-matrix-calculation-in-code"],
  },
  {
    slug: "measurement-and-expectation-values",
    title: "Measurement and expectation values",
    summary: "The chance of an outcome is a trace of ρ with a projector, and the average of an observable is Tr(ρA). This guide works an example, and shows how dephasing removes the off-diagonal terms.",
    minutes: 8,
    sections: [
      {
        h: "Born rule for density matrices",
        p: [
          "If a measurement has a projector P for one outcome, the chance of that outcome is Tr(ρP). The average of an observable A is Tr(ρA). For a pure state these reduce to the familiar ⟨ψ|P|ψ⟩ and ⟨ψ|A|ψ⟩. After the measurement, the state for outcome P is PρP divided by its chance.",
          "For a qubit with Bloch vector (x, y, z), the average of Pauli Z is z, of X is x and of Y is y. The chance of the +1 outcome of each is (1 + average)/2.",
        ],
        formula: ["Pr(outcome) = Tr(ρ P)", "⟨A⟩ = Tr(ρ A)"],
      },
      {
        h: "A worked example",
        p: [
          "Take the state with Bloch vector (0.3, −0.4, 0.5), the same one used elsewhere in the lab. The table gives the averages and outcome chances for the three Pauli measurements. A Z measurement gives +1 with chance 0.75, an X measurement with chance 0.65 and a Y measurement with chance 0.30. The NumPy program in the guide on running a calculation in code, and the first Python check, compute the same three numbers from the matrix.",
          "Measuring all three bases on many copies gives estimates of x, y and z, and therefore of ρ. That is quantum state tomography for one qubit, the subject of a later lab.",
        ],
        table: "measure",
      },
      {
        h: "Coherence and dephasing",
        p: [
          "Write a qubit’s density matrix in the Z basis. The diagonal entries are the chances of 0 and 1, and the off-diagonal entries are the coherences, proportional to x and y. A Z measurement sees only the diagonal. An X or Y measurement sees the off-diagonal entries.",
          "Dephasing noise shrinks the off-diagonal entries and leaves the diagonal alone. The state moves along a line toward the z axis in the Bloch ball. For the |+⟩ state, with Bloch vector (1, 0, 0), a Z measurement gives 0 and 1 equally often and an X measurement gives +1 every time. After full dephasing the Z statistics are the same, but the X measurement gives +1 and −1 equally often. The information about the phase is gone, and it is gone from the matrix, whatever else happens to the qubit. The fifth Python check shows the steps: dephasing that halves the off-diagonal entries drops the chance of +1 in an X measurement from 1 to 0.75, full dephasing drops it to 0.5, and the Z chances stay at 0.5 throughout.",
        ],
      },
      {
        h: "Measurement and mixedness",
        list: [
          "Measuring a qubit and not recording the result turns a state into the diagonal mixture of the outcomes in the measured basis. That is a mixed state even if the start was pure.",
          "Recording the result gives a pure state again, one of the basis states.",
          "The same ρ describes both before the choice of whether to look. Which description applies depends on what the observer knows.",
        ],
        callout: "Probabilities are Tr(ρP) and averages are Tr(ρA). Dephasing removes the off-diagonal entries, which are what X and Y measurements see.",
      },
    ],
    tryIt: [
      { label: "Lab, One qubit tab: set |+⟩ and shrink r", href: "/density-matrix-lab" },
      { label: "Dictionary: Quantum state tomography", href: "/dictionary/quantum-state-tomography" },
      { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Why is Tr(ρP) a probability?", a: "ρ is positive with trace 1 and P is a projector, so the trace is between 0 and 1, and the outcome chances of a complete set of projectors sum to 1." },
      { q: "What does ‘decoherence’ do to ρ?", a: "It shrinks the coherences, the off-diagonal entries, in the basis the environment ‘measures’." },
      { q: "Can I get ρ from Z measurements alone?", a: "No. They give only the diagonal. Three bases are needed for a qubit." },
    ],
    related: ["what-is-a-density-matrix", "fidelity-and-trace-distance", "density-matrices-in-practice"],
  },
  {
    slug: "density-matrices-in-practice",
    title: "Density matrices in practice",
    summary: "Where density matrices show up: noisy qubits, tomography, entanglement between subsystems, and simulation cost. A short map of what the next labs build on, with the lab’s own numbers for size.",
    minutes: 8,
    sections: [
      {
        h: "Noisy qubits",
        p: [
          "A real qubit is never exactly in a pure state. Preparation errors, noise during gates and idle decay all push it toward mixed states. A density matrix is the natural way to describe the result, and quantities such as purity and fidelity with the intended state are the usual figures of merit. The Quantum Noise Lab on this site covers specific noise models, and the Quantum Channels Lab treats general noise as maps on density matrices.",
        ],
      },
      {
        h: "Tomography",
        p: [
          "Quantum state tomography reconstructs ρ from measurements in several bases, as the previous guide described for one qubit. For n qubits the matrix has 4ⁿ − 1 independent real parameters, so the number of measurement settings and the data needed grow fast. For two qubits it is 15 parameters, and for five it is 1,023, as the fifth Python check prints. Practical methods try to reduce this, and the Tomography Lab on this site covers them.",
        ],
      },
      {
        h: "Entangled parts",
        p: [
          "When part of a system is entangled with the rest, only the reduced density matrix describes it. The lab shows that the reduced state of one qubit in a GHZ or Bell state is maximally mixed or close to it. Measures of entanglement are built from such quantities, and the Entanglement Measures Lab develops them.",
        ],
      },
      {
        h: "The cost of storing ρ",
        p: [
          "A pure state of n qubits needs 2ⁿ complex amplitudes. A density matrix needs 4ⁿ complex entries, the square of that. The lab’s engine works with at most four qubits, a 16 by 16 matrix with 256 entries, and the eigenvalue routine embeds it in a real 32 by 32 matrix. In NumPy each complex entry takes 16 bytes, so the fifth Python check’s table gives 0.0156 GiB for ten qubits, 0.25 GiB for twelve, about 16,400 GiB for twenty and about 1.7 × 10¹⁰ GiB for thirty. A thirty-qubit state vector takes 16 GiB, the same as a fifteen-qubit density matrix, so on a given machine a full density-matrix simulation reaches about half as many qubits as a state-vector simulation.",
        ],
      },
      {
        h: "A checklist for reading claims",
        list: [
          "Is the figure a fidelity, and is it squared or not?",
          "Is the state compared with the ideal target, or with a noisy reference?",
          "Is a purity or entropy quoted for the whole system or for a part?",
          "How many measurement settings and repetitions went into a reconstructed ρ, and was it forced to be a valid state?",
        ],
        callout: "Density matrices are the language of noise, subsystems and tomography. Storing one costs the square of what a pure state costs.",
      },
    ],
    tryIt: [
      { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
      { label: "Dictionary: Decoherence", href: "/dictionary/decoherence" },
      { label: "Lab, Subsystems tab: four qubits", href: "/density-matrix-lab" },
    ],
    faq: [
      { q: "Why 4ⁿ − 1?", a: "A Hermitian 2ⁿ by 2ⁿ matrix has 4ⁿ real parameters, and fixing the trace to 1 removes one." },
      { q: "Do quantum computers store density matrices?", a: "No. A quantum computer holds a physical state. Density matrices are how we describe it, or simulate noisy ones classically." },
      { q: "Where do I go next?", a: "The Quantum Channels Lab shows how noise acts on density matrices, and the Entanglement Measures Lab uses reduced states." },
    ],
    related: ["measurement-and-expectation-values", "partial-trace-and-reduced-states", "run-a-density-matrix-calculation-in-code"],
  },
  {
    slug: "run-a-density-matrix-calculation-in-code",
    title: "Run a density matrix calculation in code",
    summary: "A NumPy and SciPy program builds a qubit density matrix, computes purity, entropy, fidelity and trace distance, takes partial traces of GHZ and W states, and checks the ensemble ambiguity. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds ρ from a Bloch vector, finds eigenvalues with the Hermitian eigenvalue routine, uses SciPy’s matrix square root for the fidelity, and computes the partial trace by reshaping the state into a tensor. It needs NumPy and SciPy.",
        ],
        code: [{ title: "Purity, entropy, fidelity, trace distance, partial trace and ensembles", code: DEMO, note: "Output when run for this page on 14 December 2026:\npurity 0.75 entropy 0.6009\nfidelity 0.8716 trace distance 0.3571\noutcome chances for Z, X, Y = +1: [0.75, 0.65, 0.3]\nGHZ keep [0] purity 0.5 entropy 1.0\nGHZ keep [0, 1] purity 0.5 entropy 1.0\nW keep [0] purity 0.5556 entropy 0.9183\nW keep [0, 1] purity 0.5556 entropy 0.9183\ntwo ensembles give the same matrix: True" }],
        callout: "When run for this page on 14 December 2026, the script printed purity 0.75 and entropy 0.6009 for the Bloch vector (0.3, −0.4, 0.5); fidelity 0.8716 and trace distance 0.3571 against (−0.2, 0.1, 0.6); outcome chances 0.75, 0.65 and 0.3; GHZ reductions with purity 0.5 and entropy 1.0; W reductions with purity 0.5556 and entropy 0.9183; and True for the equality of the two ensembles. All agree with the lab.",
      },
      {
        h: "Reading the output",
        list: [
          "Purity 0.75 means r² = 0.5, so the Bloch vector has length 0.7071.",
          "The fidelity and trace distance equal the lab’s values and the entries in the distance table.",
          "The three outcome chances equal the measurement table.",
          "GHZ and W reductions equal the reduced-states table.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change the Bloch vector to length 1 and check that the purity is 1 and the entropy 0.",
          "Compare the fidelity from SciPy with Tr(ρσ) + 2√(det ρ det σ).",
          "Compute the trace distance of two Bloch vectors and compare it with half their separation.",
          "Take the partial trace of the four-qubit W state and compare with the table: purity 0.625 for one qubit and 0.5 for two.",
        ],
        p: [
          "The reshape-based partial trace depends on the order of the tensor axes. If you change the number of qubits, check the result on a state whose answer you know, such as a Bell pair.",
        ],
        callout: "A short NumPy program reproduces the lab’s purity, entropy, fidelity, trace distance and reductions.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Subsystems and Fidelity tabs", href: "/density-matrix-lab" },
      { label: "Guide: Partial trace and reduced states", href: "#partial-trace-and-reduced-states" },
    ],
    faq: [
      { q: "Why do I need SciPy?", a: "For the matrix square root in the fidelity. NumPy has no matrix square root, though one can be written with an eigendecomposition, as the lab does." },
      { q: "Does the code scale?", a: "The partial trace works on a state vector of 2ⁿ entries and builds a matrix only for the kept qubits, so it is cheap. A full n-qubit density matrix takes 16 · 4ⁿ bytes in NumPy: 0.25 GiB at twelve qubits and 16 GiB at fifteen, from the memory table in the fifth Python check." },
      { q: "Is the partial trace code general?", a: "It works for any number of qubits and any list of kept qubits, provided the state is given as a vector with the qubit order matching the reshape." },
    ],
    related: ["fidelity-and-trace-distance", "partial-trace-and-reduced-states", "what-is-a-density-matrix"],
  },
  {
    slug: "check-density-matrices-in-python",
    title: "Check the lab in Python",
    summary: "Five short NumPy and SciPy scripts that recompute the lab’s numbers independently: the qubit table, ensembles and the classification theorem, partial traces and the Peres test, fidelity, trace distance and the Fuchs–van de Graaf inequality, and measurement, dephasing and memory.",
    minutes: 11,
    sections: [
      {
        h: "What these checks are for",
        p: [
          "Every number in the guides above comes from the lab’s TypeScript engine, which finds eigenvalues with Jacobi rotations on a real embedding of each matrix. The five scripts below recompute the same numbers independently in Python, with no code shared with the lab, and print what they find. Each runs on its own. The output under each script is what it printed when it was run for this page on 14 December 2026.",
          "Where a check tests a theorem from the sources, such as the classification of ensembles, the Peres criterion or the Fuchs–van de Graaf inequality, it tests it on examples and random cases. That shows the code and the theorem agree. It is not a proof, and the proofs are in the papers.",
        ],
      },
      {
        h: "Check 1: the qubit table and the measurement table",
        p: [
          "The first script builds the qubit density matrix (I + xX + yY + zZ)/2 for Bloch vectors along the z axis, computes eigenvalues, purity and entropy from the matrix, and compares them with the formulas (1 ± r)/2, (1 + r²)/2 and the binary entropy of (1 + r)/2. It then checks the state with Bloch vector (0.3, −0.4, 0.5) and the chances of +1 in Z, X and Y measurements.",
          "Every row of the matrix calculation matches its formula, and the numbers match the lab’s table. The general state is Hermitian with trace one, has eigenvalues 0.8536 and 0.1464, purity 0.75 and entropy 0.6009, and gives +1 with chance 0.75, 0.65 and 0.3 for Z, X and Y.",
        ],
        code: [{ title: "Check 1: qubit table and measurement chances", code: CHECK1, note: "Output when run for this page on 14 December 2026:\nr     eigenvalues      purity  (1+r^2)/2  entropy  binary entropy of (1+r)/2\n0     0.5000, 0.5000   0.5000  0.5000     1.0000   1.0000\n0.25  0.6250, 0.3750   0.5312  0.5312     0.9544   0.9544\n0.5   0.7500, 0.2500   0.6250  0.6250     0.8113   0.8113\n0.75  0.8750, 0.1250   0.7812  0.7812     0.5436   0.5436\n0.9   0.9500, 0.0500   0.9050  0.9050     0.2864   0.2864\n1     1.0000, 0.0000   1.0000  1.0000     0.0000   0.0000\nBloch (0.3, -0.4, 0.5): Hermitian True trace 1.0 eigenvalues [0.8536 0.1464] purity 0.75 entropy 0.6009\nZ average 0.5 chance of +1 0.75\nX average 0.3 chance of +1 0.65\nY average -0.4 chance of +1 0.3" }],
      },
      {
        h: "Check 2: equal mixtures, chords, the classification theorem and no signalling",
        p: [
          "The second script confirms that the three equal mixtures give I/2, rebuilds the four chord decompositions of the state with Bloch vector (0, 0, 0.6), tests the classification theorem on a three-member ensemble, and carries out Alice’s two measurements on a shared Bell pair.",
          "The chord weights are 0.2000, 0.2276, 0.3244 and 0.4354, as in the lab, with gaps of at most 1.5 × 10⁻¹⁶ between the mixture and ρ. The unitary in the theorem has orthonormal columns and rebuilds the ensemble. Bob’s matrix is I/2 whichever basis Alice measures in, although his ensemble is different in the two cases.",
        ],
        code: [{ title: "Check 2: ensembles and the classification theorem", code: CHECK2, note: "Output when run for this page on 14 December 2026:\nthree equal mixtures equal I/2: [True, True, True]\nchord  0 deg: A (-0.000, -1.000) weight 0.2000, B (0.000, 1.000) weight 0.8000, largest gap 1.2e-17\nchord 30 deg: A (-0.737, -0.676) weight 0.2276, B (0.217, 0.976) weight 0.7724, largest gap 1.5e-16\nchord 60 deg: A (-1.000, 0.023) weight 0.3244, B (0.480, 0.877) weight 0.6756, largest gap 2.8e-17\nchord 80 deg: A (-0.897, 0.442) weight 0.4354, B (0.692, 0.722) weight 0.5646, largest gap 1.1e-16\nensemble of 3 states for a qubit: u has (3, 2) entries, u^dagger u = I: True rebuilt vectors match: True\nAlice measures Z -> Bob gets 0.50 x (+1.000, +0.000) and 0.50 x (+0.000, +1.000) | Bob's matrix is I/2: True\nAlice measures X -> Bob gets 0.50 x (+0.707, +0.707) and 0.50 x (+0.707, -0.707) | Bob's matrix is I/2: True" }],
      },
      {
        h: "Check 3: partial traces of GHZ and W, and the Peres test",
        p: [
          "The third script computes the reduced states of GHZ and W for three and four qubits twice, by reshaping and from the definition, and then applies the Peres partial-transpose test to the pair left after tracing out one qubit of each three-qubit state.",
          "The two methods agree in every case and match the lab’s table: GHZ gives purity 0.5 and entropy 1 for every part, three-qubit W gives 0.5556 and 0.9183, and four-qubit W gives 0.625 and 0.8113 for one qubit and 0.5 and 1 for two. The partial transpose of the W pair has a negative eigenvalue, −0.206, and that of the GHZ pair has none.",
        ],
        code: [{ title: "Check 3: partial traces and the Peres test", code: CHECK3, note: "Output when run for this page on 14 December 2026:\nGHZ 3 qubits | keep [0]: purity 0.5000 entropy 1.0000 | keep [0, 1]: purity 0.5000 entropy 1.0000\nW 3 qubits | keep [0]: purity 0.5556 entropy 0.9183 | keep [0, 1]: purity 0.5556 entropy 0.9183\nGHZ 4 qubits | keep [0]: purity 0.5000 entropy 1.0000 | keep [0, 1]: purity 0.5000 entropy 1.0000\nW 4 qubits | keep [0]: purity 0.6250 entropy 0.8113 | keep [0, 1]: purity 0.5000 entropy 1.0000\nreshape method and entry-by-entry definition agree in every case\nGHZ pair after tracing out one qubit: smallest eigenvalue of the partial transpose 0.0\nW pair after tracing out one qubit: smallest eigenvalue of the partial transpose -0.206\nBell pair, one qubit: [[0.5, 0.0], [0.0, 0.5]] entropy 1.0" }],
      },
      {
        h: "Check 4: fidelity, trace distance and their inequality",
        p: [
          "The fourth script computes the fidelity of the six pairs in the lab’s distance table with an eigendecomposition and with the qubit formula, adds SciPy’s matrix square root for one pair, and compares the trace distance with half the distance between Bloch vectors. It then tests the Fuchs–van de Graaf inequality on 2,000 random pairs in dimensions two and three, checks the pure-state equality, and searches for the best measurement for telling two states apart.",
          "The six rows match the lab. In dimension two the qubit formula and the super-fidelity of Liang and co-workers agree with the general fidelity to within 3 × 10⁻¹⁴. No random pair violates the inequality, pure states meet the upper bound with equality, and the best measurement on the grid succeeds with chance 0.6785, which is Helstrom’s ½ + T/2.",
        ],
        code: [{ title: "Check 4: fidelity, trace distance and Fuchs–van de Graaf", code: CHECK4, note: "Output when run for this page on 14 December 2026:\n|0> and |0>                        F 1.0000  qubit formula 1.0000  T 0.0000  1-sqrt(F) 0.0000  sqrt(1-F) 0.0000\n|0> and |+>                        F 0.5000  qubit formula 0.5000  T 0.7071  1-sqrt(F) 0.2929  sqrt(1-F) 0.7071\n|0> and |1>                        F 0.0000  qubit formula 0.0000  T 1.0000  1-sqrt(F) 1.0000  sqrt(1-F) 1.0000\n|0> and I/2                        F 0.5000  qubit formula 0.5000  T 0.5000  1-sqrt(F) 0.2929  sqrt(1-F) 0.7071\npure, 60 degrees                   F 0.7500  qubit formula 0.7500  T 0.5000  1-sqrt(F) 0.1340  sqrt(1-F) 0.5000\n(0.3,-0.4,0.5) and (-0.2,0.1,0.6)  F 0.8716  qubit formula 0.8716  T 0.3571  1-sqrt(F) 0.0664  sqrt(1-F) 0.3584\nSciPy sqrtm for the last row: 0.8716\nhalf the distance between Bloch vectors: 0.3571\ndimension 2, 2,000 random pairs: smallest margin on the left 3.88e-02, on the right 1.45e-11, largest gap to the qubit formulae 2.8e-14\ndimension 3, 2,000 random pairs: smallest margin on the left 1.37e-01, on the right 2.15e-04\npure states, dimension 3: largest |T - sqrt(1 - F)| 6.0e-08\nbest success over a grid of measurements 0.6785 Helstrom 1/2 + T/2 0.6785" }],
      },
      {
        h: "Check 5: measurement, dephasing and memory",
        p: [
          "The fifth script measures |+⟩ in three bases before and after dephasing, shows that measuring and forgetting the result leaves the diagonal and that a recorded outcome leaves a pure state, and prints the size of an n-qubit density matrix in entries, memory and parameters.",
          "The X chance falls from 1 to 0.75 to 0.5 as the dephasing grows, while Z and Y stay at 0.5. The memory table is the one used in the guide on density matrices in practice, and a four-qubit matrix takes 4,096 bytes in NumPy.",
        ],
        code: [{ title: "Check 5: measurement, dephasing and memory", code: CHECK5, note: "Output when run for this page on 14 December 2026:\n|+> before dephasing, chance of +1: {'Z': 0.5, 'X': 1.0, 'Y': 0.5}\ndephasing strength 0.5: matrix [[0.5, 0.25], [0.25, 0.5]] chance of +1: {'Z': 0.5, 'X': 0.75, 'Y': 0.5}\ndephasing strength 1.0: matrix [[0.5, 0.0], [0.0, 0.5]] chance of +1: {'Z': 0.5, 'X': 0.5, 'Y': 0.5}\nmeasure Z, forget the result: [[0.5, 0.0], [0.0, 0.5]]\nafter outcome 0: [[1.0, 0.0], [0.0, 0.0]]\nn =  1: entries 4, memory 5.96e-08 GiB, state vector 2.98e-08 GiB, parameters 3\nn =  2: entries 16, memory 2.38e-07 GiB, state vector 5.96e-08 GiB, parameters 15\nn =  4: entries 256, memory 3.81e-06 GiB, state vector 2.38e-07 GiB, parameters 255\nn =  5: entries 1.02e+03, memory 1.53e-05 GiB, state vector 4.77e-07 GiB, parameters 1023\nn = 10: entries 1.05e+06, memory 0.0156 GiB, state vector 1.53e-05 GiB, parameters 1.049e+06\nn = 12: entries 1.68e+07, memory 0.25 GiB, state vector 6.1e-05 GiB, parameters 1.678e+07\nn = 20: entries 1.1e+12, memory 1.64e+04 GiB, state vector 0.0156 GiB, parameters 1.1e+12\nn = 30: entries 1.15e+18, memory 1.72e+10 GiB, state vector 16 GiB, parameters 1.153e+18\nbytes for a 4-qubit density matrix in NumPy: 4096" }],
      },
      {
        h: "What the checks do not show",
        list: [
          "They work with one to four qubits and small random samples, sizes that any laptop handles.",
          "They check the mathematics of ideal density matrices. They do not model a noisy device or a tomography experiment.",
          "The theorems they test are proved in the sources. The checks show agreement on examples, not proofs.",
          "The random draws use fixed seeds, so they repeat exactly. Other seeds give other margins, but no violations are expected, since the theorems hold for every pair.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the One qubit and Fidelity tabs", href: "/density-matrix-lab" },
      { label: "Guide: Run a density matrix calculation in code", href: "#run-a-density-matrix-calculation-in-code" },
      { label: "Guide: What the papers report", href: "#what-the-papers-report-on-density-matrices" },
    ],
    faq: [
      { q: "What do I need to run the scripts?", a: "Python 3 with NumPy, and SciPy for the fourth check. The checks on this page were run with Python 3.13 and NumPy 2.5." },
      { q: "Why does the qubit table show 0.5312 here and 0.5313 in the lab?", a: "The exact purity at r = 0.25 is 0.53125. Python rounds that half to the even digit and the lab’s formatting rounds it up, so the two differ only in the last printed digit. The same happens at r = 0.75, where the exact value is 0.78125." },
      { q: "Why does check 4 not use SciPy’s square root everywhere?", a: "For states with a zero eigenvalue the matrix square root of a singular matrix can give warnings. An eigendecomposition with negative rounding errors set to zero is more robust, and SciPy is used once as a cross-check." },
      { q: "Does check 4 prove the inequality?", a: "No. Fuchs and van de Graaf prove it. The check shows that the code and the formula agree with their theorem on random pairs." },
      { q: "Can I change the states?", a: "Yes. Every script builds its states at the top, so you can change a Bloch vector, the number of qubits or the number of random pairs and run it again." },
    ],
    related: ["run-a-density-matrix-calculation-in-code", "fidelity-and-trace-distance", "partial-trace-and-reduced-states"],
  },
  {
    slug: "what-the-papers-report-on-density-matrices",
    title: "What the papers report",
    summary: "What each paper in the sources says, in a few lines, and how it connects to the lab: the classification of ensembles, two kinds of three-qubit entanglement, the Peres test, the conventions for fidelity, and the bounds between fidelity and trace distance.",
    minutes: 9,
    sections: [
      {
        h: "Many ensembles, one matrix",
        p: [
          "Nielsen’s paper on probability distributions consistent with a mixed state states the classification theorem used in the guide on mixtures: weights p_i and states |ψ_i⟩ give ρ exactly when the vectors √p_i |ψ_i⟩ are obtained from the scaled eigenvectors of ρ by a unitary matrix, with zero vectors added when the ensemble is larger than the dimension. He attributes the theorem to Schrödinger in 1936, to Jaynes, and to Hughston, Jozsa and Wootters in 1993, and notes that two purifications of the same state are related by a unitary in the same way.",
          "For the lab this means that the chords of the Ensembles tab are not special. Every decomposition of a mixed qubit, with two members or with many, comes from the eigen-decomposition by such a unitary, and the second Python check builds one for a three-member ensemble.",
        ],
      },
      {
        h: "Two kinds of three-qubit entanglement",
        p: [
          "Dür, Vidal and Cirac show that three qubits can be entangled in two inequivalent ways, represented by the GHZ state and by the W state (|001⟩ + |010⟩ + |100⟩)/√3. The difference that matters for the Subsystems tab is what happens when one qubit is lost. They describe the W state as keeping maximal bipartite entanglement when any one qubit is traced out, and the GHZ state as completely unentangled after the same step.",
          "The lab’s numbers fit this. The one-qubit and two-qubit parts of GHZ have purity 1/2 and the two-qubit part is a classical mixture of |00⟩ and |11⟩. The W parts have purity 5/9, and the two-qubit part is entangled, as the Peres test in the third Python check confirms.",
        ],
      },
      {
        h: "The partial-transpose test",
        p: [
          "Peres’s paper, published in Physical Review Letters in 1996, gives a necessary condition for a state to be separable: its partial transpose, with the indices of one subsystem transposed, has no negative eigenvalues. A state whose partial transpose has a negative eigenvalue must therefore be entangled. Peres notes that the test is stronger than Bell inequalities, since it detects entanglement in states that satisfy them.",
          "It is the quickest test to run on a small reduced state, and it is the one the third Python check uses on the pairs left from GHZ and W. For larger systems the Entanglement Measures Lab on this site goes further.",
        ],
      },
      {
        h: "Fidelity and its conventions",
        p: [
          "Jozsa’s 1994 paper in the Journal of Modern Optics proposes a fidelity for mixed states in terms of Uhlmann’s transition probability formula and gives elementary proofs of its properties. Liang and co-workers, in a paper on fidelity measures for mixed states, call the squared quantity (Tr √(√ρ σ √ρ))² the Uhlmann–Jozsa fidelity, describe it as the largest transition probability between purifications of the two states, and note that some authors use its square root instead.",
          "The same paper discusses other measures, including the super-fidelity Tr(ρσ) + √(1 − Tr ρ²) √(1 − Tr σ²), and shows that it equals the Uhlmann–Jozsa fidelity for a single qubit. That is why the lab’s closed form for qubits works, and the fourth Python check confirms it numerically.",
        ],
      },
      {
        h: "Fidelity, trace distance and guessing",
        p: [
          "Fuchs and van de Graaf survey four ways to measure how distinguishable two quantum states are, with cryptography in mind. They work with B = Tr √(√ρ₀ ρ₁ √ρ₀), the fidelity without a square, show that it is the largest overlap between purifications, and prove in Theorem 1 that 1 − B ≤ ½ Tr|ρ₀ − ρ₁| ≤ √(1 − B²). In the squared convention that is 1 − √F ≤ T ≤ √(1 − F).",
          "They also present Helstrom’s result: when two states are equally likely, the smallest chance of guessing wrong is ½ − ¼ Tr|ρ₀ − ρ₁|, reached by a projective measurement. That turns the trace distance into a success chance, ½ + T/2, and the fourth Python check finds that chance by searching over measurements.",
        ],
      },
      {
        h: "How to read a figure of merit",
        list: [
          "Check whether a quoted fidelity is squared. A value of 0.99 in the unsquared convention is about 0.98 in the squared one.",
          "A fidelity bounds the trace distance through the Fuchs–van de Graaf inequality, so a high fidelity limits how well any test can tell the states apart.",
          "A mixed reduced state of a pure whole means entanglement with the rest, but which pairs stay entangled depends on the kind of state, as GHZ and W show.",
          "An ensemble described for a source is one recipe among many. Only the density matrix is fixed by the physics.",
        ],
        callout: "The sources prove what the lab shows on examples: ensembles with one matrix are related by a unitary, W keeps pairwise entanglement and GHZ does not, a negative partial transpose means entanglement, and 1 − √F ≤ T ≤ √(1 − F).",
      },
    ],
    tryIt: [
      { label: "Lab: the Ensembles, Subsystems and Fidelity tabs", href: "/density-matrix-lab" },
      { label: "Guide: Check the lab in Python", href: "#check-density-matrices-in-python" },
      { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    ],
    faq: [
      { q: "Who first proved the classification of ensembles?", a: "Nielsen’s paper attributes it to Schrödinger in 1936, to Jaynes, and to Hughston, Jozsa and Wootters in 1993." },
      { q: "Is the W state more entangled than GHZ?", a: "Neither is simply more entangled. Dür, Vidal and Cirac show that three qubits can be entangled in two inequivalent ways, with GHZ and W as the two representatives. They differ in what survives losing a qubit." },
      { q: "Does the Peres test detect every entangled state?", a: "Peres states that a separable state has a partial transpose with no negative eigenvalues. A negative eigenvalue therefore proves entanglement. This page uses the test only in that direction, the one stated in the paper." },
      { q: "Which fidelity should I report?", a: "Either, as long as you say which. The squared form, the Uhlmann–Jozsa fidelity, is the one this lab uses, and its value for pure states is the overlap |⟨ψ|φ⟩|²." },
      { q: "Where does Helstrom’s result come from?", a: "Fuchs and van de Graaf present it as a proposition in their survey. The lab uses it to give the trace distance a meaning: the best chance of guessing which of two equally likely states you hold is ½ + T/2." },
    ],
    related: ["mixtures-and-the-ensemble-ambiguity", "partial-trace-and-reduced-states", "fidelity-and-trace-distance"],
  },
];
