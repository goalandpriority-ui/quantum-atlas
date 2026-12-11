import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const eigenstate: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "Definition",
      p: [
        "An eigenstate of an operator A is a state that A only rescales: A|v⟩ = λ|v⟩. The number λ is the eigenvalue. For an observable (a Hermitian operator such as Z, X or a Hamiltonian), the eigenvalues are real and are the possible results of measuring that observable; the eigenstates are the states that give one particular result with certainty.",
      ],
      formula: [
        "A|v⟩ = λ|v⟩",
        "Z|0⟩ = +|0⟩,  Z|1⟩ = −|1⟩",
        "X|+⟩ = +|+⟩,  X|−⟩ = −|−⟩",
        "A = Σ λₖ |vₖ⟩⟨vₖ|   (spectral decomposition)",
      ],
    },
    {
      h: "Eigenstates and measurement",
      p: [
        "Measuring an observable A on an arbitrary state |ψ⟩ returns one of A's eigenvalues λₖ, with probability |⟨vₖ|ψ⟩|², and leaves the system in the matching eigenstate. If the state is already an eigenstate, the result is certain and the state is unchanged. That is why repeating a measurement right away gives the same answer.",
        "A state can be an eigenstate of one observable and not another. |0⟩ is a Z eigenstate, so Z gives +1 every time, but X gives ±1 at random. No state is a simultaneous eigenstate of X and Z, because these operators do not commute. Operators that do commute, such as Z⊗Z and X⊗X on two qubits, share eigenstates: the four Bell states.",
      ],
    },
    {
      h: "Energy eigenstates",
      p: [
        "The eigenstates of a Hamiltonian are the states of definite energy. They are stationary: under time evolution they only pick up a phase e^(−iEt/ħ), so nothing measurable changes. The lowest-energy one is the ground state. Much of quantum chemistry and materials simulation is the search for ground states and their energies, and algorithms such as VQE, quantum phase estimation and adiabatic state preparation all target them.",
        "A superposition of energy eigenstates with different energies is not stationary: the relative phases change at rates set by the energy differences, which is the origin of oscillations such as Rabi flopping and of qubit precession at the qubit frequency.",
      ],
    },
    {
      h: "Eigenstates of unitaries and phase estimation",
      p: [
        "Unitaries also have eigenstates, with eigenvalues of magnitude 1: U|v⟩ = e^(iθ)|v⟩. Quantum phase estimation reads out θ when given |v⟩ (or a state that overlaps with it). Shor's algorithm is phase estimation on the modular multiplication unitary, whose eigenphases carry the period; chemistry algorithms use phase estimation on e^(−iHt) to read energy eigenvalues.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Ground state of a small Hamiltonian",
      setup: "H = [[1, 0.5], [0.5, −1]] (in some energy unit). Find its eigenvalues and ground state.",
      steps: [
        "Eigenvalues λ = ±√(1² + 0.5²) = ±1.118",
        "Ground state (λ = −1.118) ≈ 0.230|0⟩ − 0.973|1⟩",
        "Measuring Z on the ground state: P(0) ≈ 0.053, P(1) ≈ 0.947",
      ],
      result: "The ground state is mostly |1⟩ with a small admixture of |0⟩ caused by the off-diagonal coupling.",
    },
    {
      title: "Certainty in one basis, randomness in another",
      setup: "Prepare |+⟩. Measure X, then measure Z.",
      steps: [
        "|+⟩ is an X eigenstate with eigenvalue +1: X gives +1 with probability 1",
        "In the Z basis |+⟩ is (|0⟩ + |1⟩)/√2: Z gives ±1 with probability ½ each",
      ],
      result: "Being an eigenstate is a property relative to an observable, not of the state alone.",
    },
    {
      title: "Bell states as shared eigenstates",
      setup: "Check that (|00⟩ + |11⟩)/√2 is an eigenstate of both Z⊗Z and X⊗X.",
      steps: [
        "Z⊗Z: |00⟩ → +|00⟩, |11⟩ → +|11⟩, eigenvalue +1",
        "X⊗X: |00⟩ ↔ |11⟩, the sum is unchanged, eigenvalue +1",
      ],
      result: "Because Z⊗Z and X⊗X commute, both can be measured without disturbing the state. Error-correcting codes rely on this.",
    },
    {
      title: "Stationary versus moving",
      setup: "A qubit has H = −(ω/2)Z. Compare |0⟩ with |+⟩ after time t.",
      steps: [
        "|0⟩ is an eigenstate: it only gains a global phase, measurement statistics never change",
        "|+⟩ is a superposition of eigenstates: the relative phase is ωt, and P(+) = cos²(ωt/2)",
      ],
      result: "Only superpositions of different energies show dynamics. This is the precession seen in Ramsey experiments.",
    },
  ],
  practice: [
    { q: "What are the eigenvalues of Y?", a: "+1 and −1, with eigenstates (|0⟩ ± i|1⟩)/√2." },
    { q: "Is |1⟩ an eigenstate of X?", a: "No. X|1⟩ = |0⟩, which is not a multiple of |1⟩." },
    { q: "Is −|0⟩ an eigenstate of Z with a different eigenvalue than |0⟩?", a: "No. Z(−|0⟩) = −|0⟩ = (+1)(−|0⟩), so the eigenvalue is still +1." },
    { q: "Why do energy eigenstates not change in time?", a: "They only acquire a global phase e^(−iEt/ħ), which has no measurable effect." },
    { q: "Can an operator's eigenvalue be a measurement result if the operator is not Hermitian?", a: "Measurement results are eigenvalues of Hermitian observables, which are real. A non-Hermitian operator such as S has complex eigenvalues and is not an observable." },
  ],
  tryIt: [
    { label: "VQE and QAOA Playground: search for a ground state", href: "/vqe-qaoa-playground" },
    { label: "QFT and Phase Estimation Lab: read the eigenphase of a unitary", href: "/qft-phase-estimation-lab" },
    { label: "Bloch Sphere: eigenstates of X, Y and Z are the six axis points", href: "/bloch-sphere" },
    { label: "Phase estimation precision calculator", href: "/calculators/phase-estimation-precision-calculator" },
    { label: "Dictionary: Hamiltonian", href: "/dictionary/hamiltonian" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "IBM Quantum Learning, Fundamentals of quantum algorithms, “Phase-estimation procedure”", note: "Opened 11 Dec 2026. For a unitary U with eigenvector |ψ⟩ and eigenvalue e^(2πiθ), phase kickback and an inverse quantum Fourier transform estimate θ; the best m-bit approximation is found with probability at least 4/π².", href: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure" },
    { label: "A. Yu. Kitaev, “Quantum measurements and the Abelian Stabilizer Problem”, arXiv:quant-ph/9511026 (1995)", note: "Opened 11 Dec 2026. The method rests on a procedure for measuring an eigenvalue of a unitary operator, the idea behind phase estimation.", href: "https://arxiv.org/abs/quant-ph/9511026" },
    { label: "QuantumAtlas worked-example check", note: "All eigenvalues and eigenvectors recomputed in NumPy on 8 December 2026." },
  ],
};
