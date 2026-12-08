import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const unitaryOperator: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "Definition",
      p: [
        "A unitary operator U is a linear map whose conjugate transpose is its inverse: U†U = UU† = I. As a matrix, its columns are orthonormal vectors, and so are its rows. Every closed quantum system evolves by a unitary, and every ideal quantum gate is one.",
      ],
      formula: [
        "U†U = I",
        "⟨Uψ|Uφ⟩ = ⟨ψ|φ⟩   (inner products preserved)",
        "eigenvalues: |λ| = 1, so λ = e^(iθ)",
        "U = e^(−iHt) for some Hermitian H",
      ],
    },
    {
      h: "Why evolution has to be unitary",
      p: [
        "A quantum state must stay normalised, otherwise the Born rule would give probabilities that do not add to 1. Unitaries are exactly the linear maps that keep every vector's length. They also keep angles between vectors, so states that start perfectly distinguishable stay distinguishable. Information is never lost under unitary evolution, which is why every ideal gate can be undone by applying U†.",
        "The link to physics is the Schrödinger equation. A system with Hamiltonian H evolves for time t by U = e^(−iHt/ħ). Because H is Hermitian, this exponential is always unitary. Gate design on real hardware amounts to choosing control pulses that make the time evolution equal to the desired U.",
      ],
    },
    {
      h: "What is not unitary",
      list: [
        "Measurement: it projects the state and cannot be reversed.",
        "Noise on an open system: decoherence and relaxation are described by channels that act on density matrices, not by a single unitary on the qubit.",
        "Resetting a qubit to |0⟩: two different input states end up the same, so information is lost.",
        "Classical AND, OR, and copying an unknown state: none of them keep inner products.",
      ],
    },
    {
      h: "How many unitaries are there?",
      p: [
        "The unitaries on n qubits form a continuous group, U(2ⁿ), described by 4ⁿ real parameters (one of which is a global phase with no physical effect). One qubit needs 3 physical parameters; this is why any single-qubit gate can be written as three rotations, for example Rz(α)Ry(β)Rz(γ). Two qubits need 15. That number grows so fast that most n-qubit unitaries need exponentially many elementary gates; efficient quantum algorithms use the special, structured unitaries that can be built with few gates.",
      ],
      table: {
        head: ["Qubits", "Real parameters (ignoring global phase)", "Lower bound on CNOTs for a generic unitary"],
        rows: [["1", "3", "0"], ["2", "15", "3"], ["3", "63", "14"], ["4", "255", "61"]],
        caption: "CNOT bound ⌈(4ⁿ − 3n − 1)/4⌉ from Shende, Markov and Bullock; cited from memory.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Check that H is unitary",
      setup: "H = (1/√2)[[1, 1], [1, −1]]. Compute H†H.",
      steps: [
        "H is real and symmetric, so H† = H",
        "H·H = ½[[1+1, 1−1], [1−1, 1+1]] = [[1, 0], [0, 1]]",
      ],
      result: "H†H = I, so H is unitary and is its own inverse.",
    },
    {
      title: "A matrix that is not a valid gate",
      setup: "Test M = [[1, 1], [0, 1]].",
      steps: [
        "M†M = [[1, 1], [1, 2]] ≠ I",
        "M|1⟩ = (1, 1), length √2: the state is no longer normalised",
      ],
      result: "M cannot be a quantum gate. A transformation that stretches vectors would make probabilities exceed 1.",
    },
    {
      title: "Eigenvalues lie on the unit circle",
      setup: "Find the eigenvalues of S = diag(1, i) and of X.",
      steps: [
        "S: 1 = e^(i0) and i = e^(iπ/2)",
        "X: +1 and −1 = e^(iπ)",
      ],
      result: "Every eigenvalue has magnitude 1. Phase estimation reads out exactly these angles θ in e^(iθ).",
    },
    {
      title: "Undoing a circuit",
      setup: "A circuit applies H, then T, then CNOT. What undoes it?",
      steps: [
        "Inverse of a product reverses the order: (ABC)† = C†B†A†",
        "CNOT† = CNOT, T† = diag(1, e^(−iπ/4)), H† = H",
        "Apply CNOT, then T†, then H",
      ],
      result: "This 'uncompute' step is used constantly in algorithms to clean up helper qubits.",
    },
  ],
  practice: [
    { q: "Is the product of two unitaries always unitary?", a: "Yes. (UV)†(UV) = V†U†UV = V†V = I." },
    { q: "Is the sum of two unitaries always unitary?", a: "No. I + I = 2I doubles every vector's length." },
    { q: "What is the inverse of Rx(θ)?", a: "Rx(−θ)." },
    { q: "Can a unitary map |0⟩ and |+⟩ to the same state?", a: "No. Unitaries keep inner products, and |⟨0|+⟩| ≈ 0.707 ≠ 1." },
    { q: "How many real parameters describe a general single-qubit gate up to global phase?", a: "Three." },
  ],
  tryIt: [
    { label: "Circuit Builder: any gate followed by its inverse returns the input", href: "/circuit-builder" },
    { label: "Quantum Compiler Lab: break a unitary into native gates", href: "/compiler-lab" },
    { label: "Hamiltonian Simulation Lab: unitaries from e^(−iHt)", href: "/hamiltonian-simulation-lab" },
    { label: "QFT and Phase Estimation Lab: reading eigenphases of a unitary", href: "/qft-phase-estimation-lab" },
    { label: "Dictionary: Hamiltonian", href: "/dictionary/hamiltonian" },
  ],
  sources: [
    { label: "M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information, chapters 2 and 4", note: "Unitary evolution and gate decompositions. Cited from memory." },
    { label: "V. V. Shende, I. L. Markov and S. S. Bullock, “Minimal universal two-qubit controlled-NOT-based circuits” (2004)", note: "CNOT lower bounds. Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "All matrix products and eigenvalues recomputed in NumPy on 8 December 2026." },
  ],
};
