import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const mixedState: DictionaryTerm = {
  slug: "mixed-state",
  term: "Mixed State",
  shortDefinition: "A quantum state that cannot be written as a single state vector; it combines quantum uncertainty with classical uncertainty, and is described by a density matrix with purity below 1.",
  category: "Math Foundations",
  definition: "A mixed state describes a quantum system when we do not know for certain which pure state it is in. This happens when a preparation is unreliable, when noise acts on a qubit, when a measurement result is lost, or when the system is entangled with something else that we are not looking at. The mixed state is written as a density matrix ρ, which gives every measurement probability without saying which pure state was “really” there. Often there is no such fact to know: different mixtures of pure states can give exactly the same ρ.",
  technicalDefinition: "A density matrix ρ is a Hermitian, positive semidefinite operator with Tr(ρ) = 1. It is mixed when it is not of the form |ψ⟩⟨ψ|, equivalently when Tr(ρ²) < 1, rank(ρ) > 1 or S(ρ) > 0. Any ensemble {p_i, |ψ_i⟩} gives ρ = Σ p_i |ψ_i⟩⟨ψ_i|, and two ensembles give the same ρ exactly when their vectors √p_i|ψ_i⟩ are related by a unitary (or isometric) mixing (the Hughston–Jozsa–Wootters result). The most mixed state in dimension d is I/d, with purity 1/d. For a qubit, mixed states are the points strictly inside the Bloch sphere, |r| < 1.",
  analogy: "Think of a deck of photos of the same object taken from different angles, shuffled, with one drawn at random. A pure state is a single photo you are handed. A mixed state is the shuffled deck: you know the odds for each photo, but not which one you got. Unlike real photos, quantum mixtures built from different decks can be impossible to tell apart.",
  useCases: [
    "Describing noisy qubits and the output of real hardware",
    "Describing one part of an entangled system",
    "Modelling thermal states of a qubit at finite temperature",
    "Representing a state after a measurement whose result was discarded",
  ],
  relatedTerms: [
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "pure-state", term: "Pure State" },
    { slug: "purity", term: "Purity" },
    { slug: "partial-trace", term: "Partial Trace" },
    { slug: "decoherence", term: "Decoherence" },
    { slug: "von-neumann-entropy", term: "Von Neumann Entropy" },
  ],
  misconceptions: [
    "A mixed state is not a superposition. (|0⟩ + |1⟩)/√2 gives + every time in an X measurement; the 50/50 mixture of |0⟩ and |1⟩ gives + only half the time.",
    "A mixed state does not have a unique “true” list of pure states behind it. The 50/50 mixture of |0⟩ and |1⟩ and the 50/50 mixture of |+⟩ and |−⟩ are the same state.",
    "Mixedness is not always ignorance about the preparation. Half of a Bell pair is mixed even though the pair was prepared perfectly.",
  ],
  comparison: [
    "Mixed state versus superposition: a superposition is one pure vector with several components, and its components can interfere; a mixture is a list of alternatives with probabilities, and the alternatives do not interfere.",
    "Proper versus improper mixture: a proper mixture comes from a random preparation (someone flipped a coin); an improper mixture comes from ignoring part of an entangled system. The density matrix is the same, so no local measurement tells them apart.",
    "Mixed state versus classical probability distribution: a diagonal density matrix behaves like a classical distribution; off-diagonal entries (coherences) have no classical counterpart.",
    "Slightly mixed versus maximally mixed: a state with purity 0.99 is close to pure and still useful; I/d gives uniformly random results in every basis and carries no information.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Test", value: "Tr(ρ²) < 1" },
    { label: "Most mixed state", value: "I/d, purity 1/d" },
    { label: "Qubit picture", value: "Strictly inside the Bloch sphere, |r| < 1" },
    { label: "Ensembles", value: "Many different ensembles give the same ρ" },
  ],
  article: [
    {
      h: "Three ways a state becomes mixed",
      p: [
        "The first is a random preparation. A source that emits |0⟩ with probability 0.7 and |+⟩ with probability 0.3, and does not report which, produces the mixed state 0.7|0⟩⟨0| + 0.3|+⟩⟨+|. The second is noise. When a qubit interacts with its environment, the joint state of qubit and environment remains pure, but the qubit alone is described by a mixed state, because the environment is not measured. Decoherence is exactly this process. The third is entanglement with another system that is part of the experiment but not of the current description: each half of a Bell pair is maximally mixed.",
        "The mathematics treats all three in the same way. Whatever the cause, the state of the system is the density matrix that predicts its measurement statistics, and that matrix is all that can be learned from measurements on the system alone.",
      ],
    },
    {
      h: "Same state, different stories",
      p: [
        "Take the maximally mixed qubit I/2. It can be produced by sending |0⟩ or |1⟩ at random, by sending |+⟩ or |−⟩ at random, by sending a random point on the Bloch sphere, or by taking half of a Bell pair. All four procedures give identical statistics for every possible measurement on the qubit. This is not a gap in the theory: it is the reason quantum key distribution can be secure and why no-signalling holds. If Bob could tell which ensemble Alice chose, Alice could send messages faster than light by choosing which basis to measure her half of a Bell pair in.",
      ],
      formula: [
        "ρ = Σ_i p_i |ψ_i⟩⟨ψ_i|,   p_i ≥ 0,   Σ p_i = 1",
        "½|0⟩⟨0| + ½|1⟩⟨1| = ½|+⟩⟨+| + ½|−⟩⟨−| = I/2",
        "qubit:  ρ = (I + r·σ)/2,   |r| < 1  for mixed states",
        "Tr(ρ²) = (1 + |r|²)/2",
      ],
    },
    {
      h: "Thermal states",
      p: [
        "A qubit with energy splitting ħω in contact with surroundings at temperature T settles into the thermal state ρ = e^(−H/kT)/Z, which is diagonal in the energy basis with excited-state population 1/(1 + e^(ħω/kT)). For a superconducting qubit at about 5 GHz and an effective temperature of about 50 mK, ħω/kT ≈ 4.8 and the excited population is about 0.8%. This residual mixedness is one reason hardware resets qubits actively rather than waiting for them to cool. (Illustrative numbers; real effective temperatures are reported per device.)",
      ],
    },
    {
      h: "Pure, mixed and their measures",
      table: {
        head: ["Quantity", "Pure state", "Mixed state", "Maximally mixed (d = 2)"],
        rows: [
          ["Purity Tr(ρ²)", "1", "between 1/d and 1", "0.5"],
          ["Von Neumann entropy (bits)", "0", "between 0 and log₂ d", "1"],
          ["Rank", "1", "2 to d", "2"],
          ["Bloch-vector length", "1", "between 0 and 1", "0"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "An unreliable source: 70% |0⟩, 30% |+⟩",
      setup: "A source emits |0⟩ with probability 0.7 and |+⟩ with probability 0.3. Find ρ, its eigenvalues, Bloch vector, purity, and the chance of + in an X measurement.",
      steps: [
        "ρ = 0.7|0⟩⟨0| + 0.3|+⟩⟨+| = [[0.85, 0.15], [0.15, 0.15]]",
        "Eigenvalues: 0.8808 and 0.1192 (they add to 1, both positive)",
        "Bloch vector: (0.3, 0, 0.7), length 0.7616, so the state is inside the sphere",
        "Purity: (1 + 0.7616²)/2 = 0.79",
        "P(+) = ⟨+|ρ|+⟩ = 0.7·0.5 + 0.3·1 = 0.65",
      ],
      result: "The eigenvalues are not 0.7 and 0.3, because |0⟩ and |+⟩ are not orthogonal: the ensemble probabilities and the spectrum of ρ are different things. The spectrum is what fixes purity and entropy.",
    },
    {
      title: "Superposition versus mixture under an X measurement",
      setup: "Compare |+⟩ with the 50/50 mixture of |0⟩ and |1⟩. Both give 50/50 in a Z measurement.",
      steps: [
        "|+⟩⟨+| = [[0.5, 0.5], [0.5, 0.5]]; mixture = [[0.5, 0], [0, 0.5]]",
        "Z measurement: diagonal entries are equal, so P(0) = 0.5 for both",
        "X measurement: P(+) = ½(ρ₀₀ + ρ₁₁) + Re ρ₀₁ = 1 for |+⟩ and 0.5 for the mixture",
      ],
      result: "The off-diagonal entries decide the X statistics. A Z measurement alone can never tell a superposition from a mixture; that is why tomography must measure in more than one basis.",
    },
    {
      title: "Two ensembles that cannot be told apart",
      setup: "Ensemble A: |0⟩ or |1⟩, ½ each. Ensemble B: |+⟩ or |−⟩, ½ each. Measure along a general Bloch direction n.",
      steps: [
        "Both ensembles give ρ = I/2",
        "For any direction n, P(+n) = Tr(ρ (I + n·σ)/2) = ½",
        "So every measurement, in every basis, gives a fair coin for both ensembles",
      ],
      result: "Since the predictions are identical for every measurement, quantum mechanics treats them as the same state. Any protocol whose security relies on hiding a basis choice uses exactly this fact.",
    },
  ],
  practice: [
    { q: "Is (|0⟩⟨0| + |1⟩⟨1|)/2 the same state as |+⟩?", a: "No. The first is maximally mixed; |+⟩ is pure and gives + with certainty in an X measurement." },
    { q: "What is the purity of a qubit with Bloch vector length 0.6?", a: "(1 + 0.36)/2 = 0.68." },
    { q: "Can a mixed state become pure under a unitary gate?", a: "No. Unitaries preserve the eigenvalues of ρ, so purity is unchanged." },
    { q: "Name two physically different preparations of I/2.", a: "A random choice of |0⟩ or |1⟩; half of a Bell pair. Others are possible." },
    { q: "What is the smallest purity possible for three qubits?", a: "1/8 = 0.125, reached by I/8." },
  ],
  tryIt: [
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Lesson: density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    { label: "Dictionary: partial trace", href: "/dictionary/partial-trace" },
    { label: "Dictionary: decoherence", href: "/dictionary/decoherence" },
  ],
  sources: [
    { label: "K. A. Kirkpatrick, “The Schrödinger–HJW theorem”, arXiv:quant-ph/0305068", note: "Opened 13 Dec 2026. Any two ensembles giving the same density matrix are related by a unitary on an ancilla that purifies it; the result goes back to Schrödinger (1936) and was rediscovered by Hughston, Jozsa and Wootters (1993).", href: "https://arxiv.org/abs/quant-ph/0305068" },
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Density matrix basics”", note: "Opened 11 Dec 2026. Diagonal entries are the probabilities of a standard basis measurement; off-diagonal entries describe superposition and relative phase; pure states are ρ = |ψ⟩⟨ψ|.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/density-matrix-basics" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026. The thermal-state figure uses illustrative device values." },
  ],
};
