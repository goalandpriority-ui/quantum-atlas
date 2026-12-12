import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const matrixExponential: DictionaryTerm = {
  slug: "matrix-exponential",
  term: "Matrix Exponential",
  shortDefinition: "The operator e^A = I + A + A²/2! + …; in quantum computing e^(−iHt) turns a Hamiltonian into time evolution and e^(−iθP/2) turns a Pauli into a rotation gate.",
  category: "Math Foundations",
  definition: "The matrix exponential extends the ordinary exponential function to matrices. In quantum mechanics it connects the two main kinds of operator: a Hermitian operator H, such as an energy, becomes a unitary operator e^(−iHt), the evolution that the energy causes over time t. Every rotation gate, every pulse on hardware and every step of a Hamiltonian simulation is a matrix exponential.",
  technicalDefinition: "e^A = Σ_{k≥0} A^k / k!. If A = Σ λ_j P_j (spectral decomposition), e^A = Σ e^(λ_j) P_j. For Hermitian H and real t, e^(−iHt) is unitary. For any operator P with P² = I (a Pauli string, for example), e^(−iθP/2) = cos(θ/2) I − i sin(θ/2) P. In general e^(A+B) ≠ e^A e^B unless [A, B] = 0; the Baker–Campbell–Hausdorff formula gives e^A e^B = e^(A + B + [A, B]/2 + …).",
  analogy: "If H is a steady push and t is how long you push, the matrix exponential is where you end up. For ordinary numbers, steady growth compounds into e^(rt). For quantum states, a steady Hamiltonian compounds into a rotation e^(−iHt), which turns the state without changing its length.",
  useCases: [
    "Defining time evolution under a Hamiltonian",
    "Writing rotation gates R_x, R_y, R_z and Pauli-string rotations such as R_zz",
    "Hamiltonian simulation by product formulas (Trotter steps)",
    "Modelling pulses and continuous drives on hardware",
  ],
  relatedTerms: [
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "unitary-operator", term: "Unitary Operator" },
    { slug: "rotation-gate", term: "Rotation Gate" },
    { slug: "commutator", term: "Commutator" },
    { slug: "spectral-theorem", term: "Spectral Theorem" },
    { slug: "schrodinger-equation", term: "Schrödinger Equation" },
  ],
  misconceptions: [
    "The exponential of a matrix is not the matrix of exponentials of its entries. e^X is not [[1, e], [e, 1]].",
    "e^(A+B) = e^A e^B is false for non-commuting A and B; the difference is the source of Trotter error.",
    "Computing e^(−iHt) classically is not cheap for many qubits: the matrix has 2ⁿ × 2ⁿ entries. Doing it efficiently is a task for quantum computers.",
  ],
  comparison: [
      "Matrix exponential versus entry-wise exponential: e^A is defined by the power series, not by exponentiating each entry; the two agree only for diagonal matrices.",
      "Time-independent versus time-dependent Hamiltonians: e^(−iHt) solves the Schrödinger equation only when H is constant; for a changing H the evolution is a time-ordered exponential, approximated by many short steps.",
      "Trotter versus higher-order formulas: the first-order split has error proportional to t²/r; the symmetric second-order split has error proportional to t³/r², at the cost of slightly more gates per step. Higher orders reduce error further with growing gate counts.",
      "Exponential of a Hermitian versus anti-Hermitian generator: e^(−iHt) is unitary; e^(−Ht) (imaginary time) is not, and is used in classical algorithms and some quantum heuristics to drive states towards the ground state."
  ],
  lastUpdated: "December 12, 2026",
  keyFacts: [
    { label: "Series", value: "e^A = I + A + A²/2! + A³/3! + …" },
    { label: "Pauli rotation", value: "e^(−iθP/2) = cos(θ/2) I − i sin(θ/2) P" },
    { label: "Unitarity", value: "e^(−iHt) is unitary when H is Hermitian" },
    { label: "Product rule", value: "e^(A+B) = e^A e^B only if [A, B] = 0" },
  ],
  article: [
    {
      h: "From generators to gates",
      p: [
        "The Schrödinger equation, iħ d|ψ⟩/dt = H|ψ⟩, has the solution |ψ(t)⟩ = e^(−iHt/ħ)|ψ(0)⟩ when H does not change in time. The matrix exponential is therefore the operator that every quantum computer physically implements: hardware applies a Hamiltonian (a microwave drive, a laser, a coupling) for a set time, and the result is a unitary that is its exponential. Gate names are a convenient shorthand for particular exponentials.",
        "For the operators that appear most often, the exponential has a closed form. Any Pauli string P squares to the identity, so the power series splits into even terms (giving cos) and odd terms (giving sin): e^(−iθP/2) = cos(θ/2) I − i sin(θ/2) P. That one identity defines R_x, R_y, R_z, the two-qubit rotations R_xx, R_zz used in trapped-ion and variational circuits, and the Pauli rotations that make up a Trotter step.",
      ],
      formula: [
        "|ψ(t)⟩ = e^(−iHt/ħ) |ψ(0)⟩",
        "R_x(θ) = e^(−iθX/2) = [[cos(θ/2), −i sin(θ/2)], [−i sin(θ/2), cos(θ/2)]]",
        "R_zz(θ) = e^(−iθ Z⊗Z/2) = CNOT · (I ⊗ R_z(θ)) · CNOT",
        "first-order Trotter:  e^(−i(A+B)t) ≈ (e^(−iAt/r) e^(−iBt/r))^r",
        "second-order (symmetric):  e^(−iAt/2r) e^(−iBt/r) e^(−iAt/2r), repeated r times",
      ],
    },
    {
      h: "When exponentials do not split",
      p: [
        "If A and B commute, e^(−i(A+B)t) equals e^(−iAt) e^(−iBt) exactly, and a Hamiltonian made of commuting terms can be simulated term by term. Real Hamiltonians are made of terms that do not commute, such as a ZZ coupling and a transverse X field. Splitting them introduces an error whose leading term is proportional to t² times the commutator. Breaking the time into r short steps shrinks the error per step faster than the number of steps grows, so the total error falls as t²/r for the first-order formula and as t³/r² for the symmetric second-order formula. This trade-off between accuracy and circuit depth is the central cost in digital quantum simulation.",
      ],
    },
    {
      h: "Computing it classically",
      table: {
        head: ["Method", "When it is used", "Cost"],
        rows: [
          ["Closed form", "Paulis and other operators with P² = I", "Trivial"],
          ["Diagonalise, then exponentiate eigenvalues", "Small Hermitian or normal matrices", "About N³ for an N × N matrix"],
          ["Scaling and squaring with Padé approximants", "General dense matrices (standard library routines)", "About N³"],
          ["Krylov methods applied to a vector", "Large sparse Hamiltonians, e^(−iHt)|ψ⟩ only", "Many sparse matrix–vector products"],
          ["Quantum computer", "Large Hamiltonians with local structure", "Polynomial in qubits for many physical models"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      "title": "How many series terms does a gate need?",
      "setup": "The X rotation by θ = π/2 is U = e^(−iθX/2) = cos(π/4) I − i sin(π/4) X. Compare this exact form with the power series cut off after a few terms.",
      "steps": [
        "Exact: U = [[0.7071, −0.7071i], [−0.7071i, 0.7071]]; acting on |0⟩ it gives P(0) = P(1) = 0.5",
        "Series to second order (I + M + M²/2, M = −iπX/4): largest entry error 0.078",
        "Series to fourth order: largest entry error 0.0025",
        "For this small matrix the closed form is exact, so the series is only a check, not the method"
      ],
      "result": "The power series converges, but slowly when the exponent is large; numerical libraries use scaling-and-squaring with Padé approximants instead. For Pauli generators the closed form cos − i sin is exact and should always be preferred."
    },
    {
      title: "R_x(π/3) from the closed form",
      setup: "θ = π/3, so cos(θ/2) = cos 30° ≈ 0.866 and sin(θ/2) = 0.5.",
      steps: [
        "R_x(π/3) = [[0.866, −0.5i], [−0.5i, 0.866]]",
        "Applied to |0⟩: 0.866|0⟩ − 0.5i|1⟩, so P(1) = 0.25",
        "Matches a NumPy exponential computed by diagonalisation",
      ],
      result: "A 60° rotation about x moves 25% of the probability to |1⟩. The same closed form gives any rotation angle with no series to sum.",
    },
    {
      title: "Trotter error, measured",
      setup: "Compare e^(−i(X+Z)s) with the split product e^(−iXs) e^(−iZs), using the spectral-norm distance.",
      steps: [
        "s = 1: error ≈ 0.80, useless",
        "s = 0.1: error ≈ 0.0100, close to the estimate s²‖[X, Z]‖/2 = 0.01 × 2/2 = 0.01",
        "Symmetric split e^(−iXs/2) e^(−iZs) e^(−iXs/2): error ≈ 0.31 at s = 1 and ≈ 0.00037 at s = 0.1",
      ],
      result: "Shrinking the step by 10 cut the first-order error by 80 times (close to the predicted 100 for small steps) and the symmetric error by about 840 times. The commutator sets the scale of the error.",
    },
    {
      title: "A ZZ rotation as a circuit",
      setup: "Check that e^(−iθZ⊗Z/2) equals CNOT · (I ⊗ R_z(θ)) · CNOT for θ = 0.4.",
      steps: [
        "Both are diagonal with phases e^(∓iθ/2) set by the parity of the two bits",
        "The first CNOT writes the parity into the second qubit; R_z applies the parity-dependent phase; the second CNOT undoes the parity",
        "NumPy confirms the two 4 × 4 matrices agree",
      ],
      result: "Two-qubit exponentials compile into two CNOTs and one rotation. Every ZZ term in an Ising or QAOA cost layer is built this way.",
    },
    {
      title: "A series that stops",
      setup: "Compute e^N for N = [[0, 1], [0, 0]].",
      steps: [
        "N² = 0, so every term after the linear one vanishes",
        "e^N = I + N = [[1, 1], [0, 1]]",
      ],
      result: "The result is not unitary, because N is not anti-Hermitian. Only exponentials of −i times a Hermitian matrix are guaranteed to be valid quantum gates.",
    },
    {"title": "Length of a π pulse", "setup": "A resonant drive gives H = (ħΩ/2)X with Rabi frequency Ω = 2π × 10 MHz. How long must it run to apply X (up to a phase)?", "steps": ["e^(−iHt/ħ) = e^(−iΩtX/2) = R_x(Ωt)", "An X gate needs Ωt = π", "t = π / (2π × 10⁷ s⁻¹) = 50 ns"], "result": "Gate times on hardware come straight from the exponent: the rotation angle is the drive strength times the duration. Doubling the drive halves the gate time, until leakage to other levels sets a limit."},
  ],
  practice: [
    { q: "What is e^(−iπZ/2)?", a: "cos(π/2) I − i sin(π/2) Z = −iZ, which is Z up to a global phase." },
    { q: "When does e^(A+B) = e^A e^B hold?", a: "When A and B commute." },
    { q: "Why is e^(−iHt) unitary for Hermitian H?", a: "Its eigenvalues e^(−iE_k t) all have magnitude 1, with orthogonal eigenvectors." },
    { q: "How does the first-order Trotter error scale with the number of steps r?", a: "As t²/r." },
    { q: "How many CNOTs does a standard R_zz circuit use?", a: "Two." },
  ],
  tryIt: [
    { label: "Hamiltonian Simulation Lab", href: "/hamiltonian-simulation-lab" },
    { label: "Trotter error step calculator", href: "/calculators/trotter-error-step-calculator" },
    { label: "Algorithm: Trotter–Suzuki decomposition", href: "/algorithms/trotter-suzuki-decomposition" },
    { label: "Dictionary: rotation gate", href: "/dictionary/rotation-gate" },
    { label: "Dictionary: commutator", href: "/dictionary/commutator" },
  ],
  sources: [
    { label: "A. M. Childs, Y. Su, M. C. Tran, N. Wiebe and S. Zhu, “A theory of Trotter error”, arXiv:1912.08854 (Physical Review X 11, 011020, 2021)", note: "Opened 12 Dec 2026. Develops Trotter error bounds that use the commutativity of the summands, rather than truncating the Baker–Campbell–Hausdorff expansion, and so gets tighter bounds when terms nearly commute.", href: "https://arxiv.org/abs/1912.08854" },
    { label: "S. Lloyd, “Universal quantum simulators”, Science 273, 1073 (1996) (PDF copy on an MIT course page)", note: "Opened 12 Dec 2026. Recalls Feynman's 1982 conjecture that quantum computers could simulate other quantum systems more efficiently than classical ones, and shows that a local Hamiltonian can be simulated by evolving it locally over small time slices, with a number of steps that grows polynomially (proportional to the number of variables).", href: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf" },
    { label: "SciPy reference documentation, scipy.linalg.expm", note: "Opened 12 Dec 2026. The routine is a Padé approximation whose order is chosen from the input; it cites A. H. Al-Mohy and N. J. Higham, “A new scaling and squaring algorithm for the matrix exponential”, SIAM Journal on Matrix Analysis and Applications 31(3), 970–989 (2009).", href: "https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.expm.html" },
    { label: "QuantumAtlas worked-example check", note: "Exponentials and Trotter errors recomputed in NumPy on 9 December 2026." },
  ],
};
