import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const eigenvalue: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The numbers a matrix keeps",
      p: [
        "An eigenvalue is a number λ that tells you how a matrix acts along one special direction. Most vectors are turned and stretched when a matrix acts on them; an eigenvector comes out pointing the same way, scaled by λ. Every square matrix has as many eigenvalues as it has rows, counted with repetition, although some may be complex and some may repeat.",
        "Quantum computing uses eigenvalues in three distinct roles. For an observable, the eigenvalues are the only results a measurement can return. For a Hamiltonian, they are the allowed energies, and the smallest one is the ground-state energy that chemistry and optimisation problems are after. For a unitary gate, they are phases e^(iφ), and quantum phase estimation is an algorithm whose whole job is to read φ out. The QuantumAtlas entry on eigenstates covers the vectors; this entry is about the numbers and how to find and use them.",
      ],
      formula: [
        "definition:  A v = λ v,   v ≠ 0",
        "characteristic equation:  det(A − λI) = 0",
        "checks:  Σ λ_i = Tr A,   Π λ_i = det A",
        "2×2 shortcut:  λ = (Tr A ± √((Tr A)² − 4 det A)) / 2",
      ],
    },
    {
      h: "What the type of matrix tells you",
      table: {
        head: ["Matrix type", "Eigenvalues", "Where it appears"],
        rows: [
          ["Hermitian (H = H†)", "Real", "Observables and Hamiltonians"],
          ["Unitary (U†U = I)", "On the unit circle, e^(iφ)", "Gates and time evolution"],
          ["Projector (P² = P)", "0 or 1", "Measurement outcomes, code spaces"],
          ["Pauli string on n qubits", "+1 and −1, each 2ⁿ⁻¹ times", "Stabilizers, Hamiltonian terms"],
          ["Density matrix", "Real, between 0 and 1, summing to 1", "Probabilities of the mixture's pure components"],
          ["General real matrix", "Real or in complex-conjugate pairs", "A rotation matrix has no real eigenvector at all"],
        ],
      },
    },
    {
      h: "Functions of a matrix",
      p: [
        "Eigenvalues make it easy to apply a function to a matrix. If A = Σ λ_i |v_i⟩⟨v_i|, then f(A) = Σ f(λ_i) |v_i⟩⟨v_i|: keep the eigenvectors and apply f to each eigenvalue. This is how time evolution is defined. The operator e^(−iHt) has the same eigenvectors as H and eigenvalues e^(−iE_i t), so each energy level simply accumulates its own phase. Square roots of gates (√X, √SWAP) and the matrix logarithm used in some tomography methods are defined the same way.",
      ],
    },
    {
      h: "Eigenvalues and computational cost",
      p: [
        "Finding all eigenvalues of a dense N × N matrix takes on the order of N³ operations; in LAPACK the first step alone, reducing a symmetric matrix to tridiagonal form, costs about (4/3)N³. For n qubits, N = 2ⁿ, so the cost is about 8ⁿ. At 20 qubits that is around 10¹⁸ operations and the matrix alone, stored as double-precision complex numbers, needs 16 TiB. This is why exact diagonalisation stops being practical in the low twenties of qubits for general Hamiltonians, and why ground-state energies of large systems are an obvious target for quantum algorithms. Classical methods that exploit structure (sparse matrices, symmetries, tensor networks, Lanczos iteration for only the lowest eigenvalue) go much further when the structure allows it.",
        "The gap between the lowest two eigenvalues of a Hamiltonian also sets the speed of adiabatic algorithms. A path through a small gap must be traversed slowly, with run time growing roughly as one over the minimum gap squared.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A 2×2 matrix by hand",
      setup: "Find the eigenvalues of B = [[2, 1], [1, 3]].",
      steps: [
        "Tr B = 5, det B = 2 × 3 − 1 × 1 = 5",
        "λ = (5 ± √(25 − 20)) / 2 = (5 ± √5)/2",
        "λ₁ ≈ 3.618, λ₂ ≈ 1.382; check: sum 5 = trace, product 5 = determinant",
        "Eigenvector for 1.382 ≈ (0.851, −0.526); for 3.618 ≈ (0.526, 0.851)",
      ],
      result: "The trace and determinant checks catch most arithmetic slips before any computer is involved. B is symmetric and real, so both eigenvalues are real and the eigenvectors are perpendicular.",
    },
    {
      title: "A phase that phase estimation reads exactly",
      setup: "U = diag(1, e^(2πi·0.375)) acting on its eigenvector |1⟩. Phase estimation uses three counting qubits.",
      steps: [
        "Eigenvalue on |1⟩: e^(2πi·0.375) = e^(3πi/4) ≈ −0.707 + 0.707i",
        "φ = 0.375 = 3/8 = 0.011 in binary",
        "With three counting qubits, 2³ × 0.375 = 3 exactly, so the output is |011⟩ with probability 1",
      ],
      result: "When φ has an exact t-bit binary form, t counting qubits recover it with certainty. Otherwise the output peaks at the nearest t-bit fraction and more qubits sharpen it.",
    },
    {
      title: "A real matrix with no real eigenvalues",
      setup: "A = [[0, 1], [−1, 0]], a 90° rotation of the plane (it equals iY).",
      steps: [
        "Tr A = 0, det A = 1",
        "λ = (0 ± √(0 − 4)) / 2 = ±i",
        "Both lie on the unit circle, as they must for a unitary",
      ],
      result: "No real vector is left pointing in the same direction by a rotation, so the eigenvectors are complex: (1, ±i)/√2, which are the Y-basis states.",
    },
    {
      title: "Gap at an avoided crossing",
      setup: "An adiabatic path uses H(s) = [[s − 0.5, g], [g, 0.5 − s]] with g = 0.05, for s from 0 to 1.",
      steps: [
        "Eigenvalues: ±√((s − 0.5)² + g²)",
        "Minimum gap at s = 0.5: 2g = 0.1",
        "Required run time scales roughly as 1/gap² ≈ 100 (in the inverse energy unit)",
      ],
      result: "Halving g to 0.025 halves the gap and roughly quadruples the required time. Exponentially small gaps are what make some adiabatic problems hard.",
    },
  ],
  practice: [
    { q: "A matrix has trace 4 and determinant 3. Find its eigenvalues.", a: "λ² − 4λ + 3 = 0, so λ = 1 and 3." },
    { q: "What are the eigenvalues of Z⊗Z?", a: "+1 (for |00⟩ and |11⟩) and −1 (for |01⟩ and |10⟩), each twice." },
    { q: "Why are the eigenvalues of a unitary of the form e^(iφ)?", a: "A unitary preserves length, so it can only multiply an eigenvector by a number of magnitude 1." },
    { q: "If H has eigenvalues E_i, what are the eigenvalues of e^(−iHt)?", a: "e^(−iE_i t), with the same eigenvectors." },
    { q: "Roughly how does the cost of exact diagonalisation grow with qubit count n?", a: "As (2ⁿ)³ = 8ⁿ for a dense matrix." },
  ],
  tryIt: [
    { label: "Lesson: linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
    { label: "Lesson: quantum phase estimation", href: "/learn/quantum-phase-estimation" },
    { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    { label: "Phase estimation precision calculator", href: "/calculators/phase-estimation-precision-calculator" },
    { label: "Dictionary: eigenstate", href: "/dictionary/eigenstate" },
  ],
  sources: [
    { label: "LAPACK Users' Guide, “Eigenvalue Problems” (section 3.4.3)", note: "Opened 12 Dec 2026. Reducing a dense symmetric matrix to tridiagonal form with xSYTRD costs (4/3)n³ + O(n²) flops; eigenvalues of the tridiagonal matrix alone then cost O(n²) more.", href: "https://netlib.org/lapack/lug/node70.html" },
    { label: "A. Y. Kitaev, “Quantum measurements and the Abelian stabilizer problem” (1995)", note: "Phase estimation.", href: "/research/kitaev-abelian-stabilizer-phase-estimation-1995" },
    { label: "D. Aharonov et al., “Adiabatic quantum computation is equivalent to standard quantum computation” (2007)", note: "Gap and run time in adiabatic computing.", href: "/research/aharonov-adiabatic-equivalent-circuit-2007" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
