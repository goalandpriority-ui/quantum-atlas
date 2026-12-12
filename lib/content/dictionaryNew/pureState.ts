import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const pureState: DictionaryTerm = {
  slug: "pure-state",
  term: "Pure State",
  shortDefinition: "A quantum state that can be written as a single state vector |ψ⟩; it carries no classical uncertainty about which state was prepared, and its density matrix has purity exactly 1.",
  category: "Math Foundations",
  definition: "A pure state is a quantum state known as completely as quantum mechanics allows. It is described by one normalised vector |ψ⟩, and every measurement probability follows from that vector by the Born rule. Measurement outcomes can still be random, because |ψ⟩ may be a superposition in the measured basis, but there is always some basis in which the outcome is certain. A state that is not pure is a mixed state: it carries extra classical uncertainty on top of the quantum kind.",
  technicalDefinition: "A state ρ on a Hilbert space of dimension d is pure if ρ = |ψ⟩⟨ψ| for some unit vector |ψ⟩. Equivalent tests: Tr(ρ²) = 1; ρ has one eigenvalue equal to 1 and the rest 0 (rank 1); ρ² = ρ; the von Neumann entropy S(ρ) = 0. For a qubit, pure states are exactly the points on the surface of the Bloch sphere, |r| = 1. Vectors differing by a global phase, e^(iφ)|ψ⟩, give the same ρ and are the same physical state. A pure state of a composite system can still have mixed parts: the reduced state of either half of a Bell pair is I/2.",
  analogy: "A pure state is like a coin that has been placed on the table at a definite angle, perhaps on its edge. Flipping it over in a particular way still gives random results, but you know exactly how it was set. A mixed state is a coin set at one of several angles, and nobody wrote down which.",
  useCases: [
    "Describing the ideal output of a quantum circuit before noise",
    "Setting the target that fidelity and tomography results are compared against",
    "Checking for entanglement: a pure joint state is entangled exactly when its parts are mixed",
    "Counting how much information a state vector simulation must store",
  ],
  relatedTerms: [
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "mixed-state", term: "Mixed State" },
    { slug: "purity", term: "Purity" },
    { slug: "bloch-sphere", term: "Bloch Sphere" },
    { slug: "global-phase", term: "Global Phase" },
    { slug: "superposition", term: "Superposition" },
  ],
  misconceptions: [
    "A pure state does not give certain outcomes in every measurement. |+⟩ is pure, yet a Z measurement on it is a fair coin.",
    "Superposition is not the same as being pure. |0⟩ is pure and not a superposition in the Z basis; a superposition state is always pure, but a mixture of |0⟩ and |1⟩ is neither.",
    "A pure state of two qubits does not mean each qubit is pure. In a Bell state the pair is pure and each qubit alone is maximally mixed.",
  ],
  comparison: [
    "Pure versus mixed: a pure state is one vector; a mixed state is a probability-weighted collection of vectors that cannot be reduced to one. Purity Tr(ρ²) is 1 for the first and below 1 for the second.",
    "Pure state versus basis state: every basis state is pure, but most pure states are superpositions of basis states. Purity says nothing about which basis the state is simple in.",
    "State vector versus density matrix for a pure state: both describe the same physics. The vector needs 2ⁿ complex numbers for n qubits, the density matrix 4ⁿ; the vector carries an extra global phase that has no physical meaning.",
    "Pure globally versus pure locally: a product state |a⟩|b⟩ is pure as a whole and in each part; an entangled pure state is pure only as a whole.",
  ],
  lastUpdated: "December 12, 2026",
  keyFacts: [
    { label: "Test", value: "Tr(ρ²) = 1, equivalently rank(ρ) = 1" },
    { label: "Entropy", value: "S(ρ) = 0" },
    { label: "Qubit picture", value: "A point on the surface of the Bloch sphere" },
    { label: "Free real parameters (n qubits)", value: "2·2ⁿ − 2" },
  ],
  article: [
    {
      h: "What “pure” rules out",
      p: [
        "In a lab, two kinds of uncertainty can affect a qubit. The first is quantum: even a perfectly prepared |+⟩ gives a random answer when measured in the Z basis. The second is classical: the preparation itself might have gone one of several ways, or the qubit might have become correlated with something we are not tracking. A pure state has only the first kind. Whatever randomness it shows comes from the measurement basis not matching the state, not from missing information about the state.",
        "This gives a practical test. For any pure state there is a measurement whose outcome is certain: the projective measurement onto |ψ⟩ itself. For a mixed state no such measurement exists. A maximally mixed qubit, ρ = I/2, gives a fair coin in every basis.",
      ],
    },
    {
      h: "Four equivalent tests",
      p: [
        "Given a density matrix, any one of the following decides whether it is pure. They agree because the eigenvalues of ρ are non-negative and add to 1: the only way for their squares to add to 1 as well is for one eigenvalue to be 1 and the rest 0.",
      ],
      formula: [
        "ρ = |ψ⟩⟨ψ|                (one vector)",
        "Tr(ρ²) = 1                (purity)",
        "ρ² = ρ                    (ρ is a projector)",
        "S(ρ) = −Tr(ρ log ρ) = 0   (zero entropy)",
        "qubit:  |r| = 1  where ρ = (I + r·σ)/2",
      ],
    },
    {
      h: "Pure states in a real device",
      p: [
        "Real qubits are never exactly pure. Reset leaves a small excited-state population, gates are slightly off, and the environment slowly entangles with the qubit. What hardware papers report as a state-preparation fidelity is, in effect, how close the prepared mixed state is to the intended pure one. Pure states are still the right model for the ideal circuit, and simulators that track state vectors assume them; density-matrix and Monte Carlo trajectory simulators are used when noise must be included.",
        "The state of a closed system that starts pure stays pure under unitary evolution, because U|ψ⟩ is again a single vector. Purity is lost only when the system interacts with something outside the description, or when we forget a measurement result. This is why loss of purity is a direct measure of decoherence.",
      ],
    },
    {
      h: "How many numbers a pure state needs",
      table: {
        head: ["Qubits n", "Complex amplitudes 2ⁿ", "Free real parameters 2·2ⁿ − 2", "Density-matrix parameters 4ⁿ − 1"],
        rows: [
          ["1", "2", "2", "3"],
          ["2", "4", "6", "15"],
          ["10", "1,024", "2,046", "1,048,575"],
          ["30", "about 1.07 × 10⁹", "about 2.1 × 10⁹", "about 1.15 × 10¹⁸"],
        ],
        caption: "Normalisation removes one real parameter and the global phase removes another. A density matrix is Hermitian with trace 1, leaving 4ⁿ − 1.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking that (0.6, 0.8i) is pure and finding where it sits",
      setup: "Take |ψ⟩ = 0.6|0⟩ + 0.8i|1⟩. Build ρ = |ψ⟩⟨ψ|, check its purity and find its Bloch vector.",
      steps: [
        "Normalisation: 0.6² + 0.8² = 0.36 + 0.64 = 1",
        "ρ = [[0.36, −0.48i], [0.48i, 0.64]]; the off-diagonal entries are complex conjugates, as a Hermitian matrix needs",
        "Tr(ρ²) = 1 to machine precision",
        "Bloch vector from x = Tr(ρX), y = Tr(ρY), z = Tr(ρZ): (0, 0.96, −0.28)",
        "Length: √(0.96² + 0.28²) = √(0.9216 + 0.0784) = 1",
      ],
      result: "The state is pure and sits on the Bloch sphere surface, slightly below the equator on the +y side. A Z measurement gives 1 with probability 0.64; a Y measurement gives +1 with probability (1 + 0.96)/2 = 0.98.",
    },
    {
      title: "Global phase disappears, relative phase does not",
      setup: "Compare |ψ⟩ = (|0⟩ + |1⟩)/√2 with e^(iπ/3)|ψ⟩ and with (|0⟩ + e^(iπ/3)|1⟩)/√2.",
      steps: [
        "For e^(iπ/3)|ψ⟩: ρ = e^(iπ/3)|ψ⟩⟨ψ|e^(−iπ/3) = |ψ⟩⟨ψ|, identical to the original",
        "For the relative phase: ρ₀₁ = e^(−iπ/3)/2 = 0.25 − 0.433i instead of 0.5",
        "Bloch vectors: (1, 0, 0) for the first two, (0.5, 0.866, 0) for the third",
      ],
      result: "The density matrix removes the global phase automatically, which is one reason it is the cleaner description. A relative phase is physical: it rotates the state 60° around the equator, and an X measurement now gives + with probability 0.75 instead of 1.",
    },
    {
      title: "Pure as a pair, mixed in each part",
      setup: "Two qubits are in (|01⟩ − |10⟩)/√2, the singlet. Find the purity of the pair and of each qubit.",
      steps: [
        "The pair is one vector, so Tr(ρ_AB²) = 1",
        "Tracing out B gives ρ_A = ½|0⟩⟨0| + ½|1⟩⟨1| = I/2",
        "Tr(ρ_A²) = ¼ + ¼ = 0.5, the minimum for a qubit",
      ],
      result: "Knowing the whole perfectly while knowing each part not at all is the signature of maximal entanglement. For a pure joint state, the parts are pure exactly when the state is a product state.",
    },
  ],
  practice: [
    { q: "Is ρ = [[0.5, 0.5], [0.5, 0.5]] pure?", a: "Yes: it is |+⟩⟨+|, with Tr(ρ²) = 1." },
    { q: "Is ρ = [[0.5, 0], [0, 0.5]] pure?", a: "No: Tr(ρ²) = 0.5. It is the maximally mixed state." },
    { q: "How many free real parameters does a 3-qubit pure state have?", a: "2·8 − 2 = 14." },
    { q: "Can unitary gates turn a pure state into a mixed one?", a: "No. U|ψ⟩ is again a single vector. Mixing needs noise, measurement without recording, or ignoring part of a system." },
    { q: "Where on the Bloch sphere are the pure states?", a: "On the surface, |r| = 1." },
  ],
  tryIt: [
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Lesson: density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    { label: "Lesson: the math of a qubit", href: "/learn/the-math-of-a-qubit" },
    { label: "Dictionary: density matrix", href: "/dictionary/density-matrix" },
  ],
  sources: [
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Density matrix basics”", note: "Opened 11 Dec 2026. Diagonal entries are the probabilities of a standard basis measurement; off-diagonal entries describe superposition and relative phase; pure states are ρ = |ψ⟩⟨ψ|.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/density-matrix-basics" },
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Bloch sphere”", note: "Opened 11 Dec 2026. The parametrisation cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩, the poles and equator points, orthogonal states as antipodal points, mixed states inside the Bloch ball with I/2 at the centre, and the Pauli expansion that gives the Bloch vector.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/bloch-sphere" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
