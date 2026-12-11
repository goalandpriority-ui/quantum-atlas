import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const unitaryOperator: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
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
        caption: "CNOT bound ⌈(4ⁿ − 3n − 1)/4⌉ as stated by Shende, Bullock and Markov; the table values are QuantumAtlas evaluations of that formula.",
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
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "V. V. Shende, S. S. Bullock and I. L. Markov, “Synthesis of quantum logic circuits”, arXiv:quant-ph/0406176 (IEEE Transactions on Computer-Aided Design 25, 2006)", note: "Opened 11 Dec 2026. Section 1 states that generic n-qubit operators need at least ⌈(4ⁿ − 3n − 1)/4⌉ CNOTs, and the paper's own construction uses (23/48)·4ⁿ − (3/2)·2ⁿ + 4/3, within a factor of two of that bound.", href: "https://arxiv.org/abs/quant-ph/0406176" },
    { label: "G. Vidal and C. M. Dawson, “A universal quantum circuit for two-qubit transformations with three CNOT gates”, arXiv:quant-ph/0307177 (Physical Review A 69, 010301, 2004)", note: "Opened 11 Dec 2026. Three CNOT gates, with single-qubit gates, are necessary and sufficient to implement an arbitrary two-qubit unitary; the paper also identifies the two-qubit gates that need only two.", href: "https://arxiv.org/abs/quant-ph/0307177" },
    { label: "QuantumAtlas worked-example check", note: "All matrix products and eigenvalues recomputed in NumPy on 8 December 2026." },
  ],
};
