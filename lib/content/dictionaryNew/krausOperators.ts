import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const krausOperators: DictionaryTerm = {
  slug: "kraus-operators",
  term: "Kraus Operators",
  shortDefinition: "A set of matrices K_i with Σ K_i†K_i = I that describe a noisy or open-system process as ρ → Σ K_i ρ K_i†; every physical quantum channel can be written this way.",
  category: "Math Foundations",
  definition: "Kraus operators are the standard way to write down what noise, measurement or any other physical process does to a quantum state. Instead of a single unitary U, a process is given by several matrices K₁, K₂, …. Each one describes one way things can go: for a bit-flip channel, one operator says “nothing happened” and another says “X was applied”. The output state is the sum of K_i ρ K_i† over all of them. The only rule is that Σ K_i†K_i = I, which makes sure probabilities still add up to 1. Simulators, noise models in SDKs and textbooks on error correction all describe noise in this form.",
  technicalDefinition: "A linear map E on d × d matrices has a Kraus (operator-sum) representation E(ρ) = Σ_{i=1}^{m} K_i ρ K_i† if and only if it is completely positive (Choi's theorem); it is trace-preserving if and only if Σ K_i†K_i = I. At most d² Kraus operators are needed; the minimal number equals the rank of the Choi matrix. Two sets {K_i} and {L_j} describe the same channel if and only if L_j = Σ_i u_ji K_i for some unitary (or isometry) u, after padding with zero operators. For a selective measurement, outcome i occurs with probability p_i = Tr(K_i ρ K_i†) and leaves K_i ρ K_i†/p_i.",
  analogy: "Think of a parcel service with several possible routes. Each Kraus operator is one route, saying what happens to the parcel along it. The final state of the parcel is a weighted sum over routes. The rule Σ K_i†K_i = I says that, all routes together, every parcel arrives somewhere: nothing is lost.",
  useCases: [
    "Writing noise models: bit flip, phase flip, depolarising, amplitude damping",
    "Describing generalised measurements and their post-measurement states",
    "Running Monte Carlo trajectory simulations, where one Kraus operator is chosen at random per step",
    "Analysing which errors a quantum error-correcting code must correct",
  ],
  relatedTerms: [
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "cptp-map", term: "CPTP Map" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "pauli-errors", term: "Pauli Errors" },
    { slug: "decoherence", term: "Decoherence" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
  ],
  misconceptions: [
    "Kraus operators do not need to be unitary or Hermitian. The amplitude-damping operator K₁ = √γ |0⟩⟨1| is neither.",
    "The Kraus operators of a channel are not unique. Different sets related by a unitary mixing give exactly the same channel.",
    "Each Kraus operator alone is not a quantum state or a probability. The probability of “branch i” depends on the input state: p_i = Tr(K_i ρ K_i†).",
  ],
  comparison: [
    "Kraus form versus unitary evolution: a unitary is the special case of one Kraus operator, K₁ = U. More than one operator is needed exactly when the process is noisy or involves forgetting information.",
    "Kraus form versus Choi matrix: Kraus operators are convenient for applying a channel; the Choi matrix is convenient for checking properties (complete positivity is positivity of the Choi matrix) and for tomography.",
    "Kraus form versus Lindblad equation: the Lindblad master equation describes continuous-time noise with jump operators; integrating it over a time step gives a channel, which can then be written with Kraus operators.",
    "Kraus form versus Pauli transfer matrix: the PTM is a real matrix acting on Pauli expectation values; it is convenient for composing channels and for Pauli-based benchmarking.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Channel", value: "E(ρ) = Σ K_i ρ K_i†" },
    { label: "Trace preservation", value: "Σ K_i†K_i = I" },
    { label: "Maximum needed", value: "d² operators (4 for one qubit)" },
    { label: "Non-uniqueness", value: "L_j = Σ u_ji K_i, u unitary" },
  ],
  article: [
    {
      h: "Standard single-qubit noise in Kraus form",
      p: [
        "Most noise models used in simulators are short lists of Kraus operators. A bit-flip channel with probability p uses √(1 − p) I and √p X. Phase flip replaces X with Z. The depolarising channel uses I, X, Y and Z with weights that add to 1. Amplitude damping, which models energy relaxation (T1), cannot be written with Paulis: it uses K₀ = |0⟩⟨0| + √(1 − γ) |1⟩⟨1| and K₁ = √γ |0⟩⟨1|. K₁ is the “jump”: it takes |1⟩ to |0⟩, which is what spontaneous emission does. K₀ is the “no jump” branch, and it still changes the state, because seeing no decay makes |0⟩ slightly more likely.",
      ],
      table: {
        head: ["Channel", "Kraus operators", "Effect on Bloch vector (x, y, z)"],
        rows: [
          ["Bit flip (p)", "√(1−p) I, √p X", "(x, (1−2p)y, (1−2p)z)"],
          ["Phase flip (p)", "√(1−p) I, √p Z", "((1−2p)x, (1−2p)y, z)"],
          ["Depolarising (p)", "√(1−3p/4) I, √(p/4) X, √(p/4) Y, √(p/4) Z", "(1−p)(x, y, z)"],
          ["Amplitude damping (γ)", "|0⟩⟨0| + √(1−γ)|1⟩⟨1|, √γ |0⟩⟨1|", "(√(1−γ)x, √(1−γ)y, γ + (1−γ)z)"],
        ],
        caption: "The depolarising channel here is ρ → (1 − p)ρ + p I/2.",
      },
    },
    {
      h: "Where Kraus operators come from",
      p: [
        "Every Kraus representation arises from a unitary interaction with an environment. Let the system start in ρ and an environment start in |e₀⟩. A unitary U acts on both. If the environment is then ignored, the system's state is Σ_i ⟨e_i|U|e₀⟩ ρ ⟨e₀|U†|e_i⟩, where |e_i⟩ is any orthonormal basis for the environment. So K_i = ⟨e_i|U|e₀⟩, an operator on the system alone. Choosing a different environment basis gives a different but equivalent set of Kraus operators, which explains the unitary freedom.",
        "This also explains trajectory simulation. Instead of evolving the full density matrix, a simulator keeps a state vector, picks branch i with probability ‖K_i|ψ⟩‖², and applies K_i followed by renormalisation. Averaging many such runs reproduces the channel, at the memory cost of a state vector rather than a density matrix.",
      ],
      formula: [
        "E(ρ) = Σ_i K_i ρ K_i†,   Σ_i K_i†K_i = I",
        "K_i = ⟨e_i| U |e₀⟩   (from a system–environment unitary)",
        "p_i = Tr(K_i ρ K_i†),   ρ_i = K_i ρ K_i† / p_i",
        "L_j = Σ_i u_ji K_i  gives the same E for unitary u",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Amplitude damping on |+⟩",
      setup: "Apply amplitude damping with γ = 0.3 to |+⟩. K₀ = [[1, 0], [0, √0.7]], K₁ = [[0, √0.3], [0, 0]].",
      steps: [
        "Check: K₀†K₀ + K₁†K₁ = diag(1, 0.7) + diag(0, 0.3) = I",
        "K₀ρK₀† = [[0.5, 0.4183], [0.4183, 0.35]]",
        "K₁ρK₁† = [[0.15, 0], [0, 0]]",
        "Output ρ′ = [[0.65, 0.4183], [0.4183, 0.35]]",
        "Bloch vector: (0.8367, 0, 0.3); the x component is √0.7 = 0.8367 of its old value",
      ],
      result: "The excited-state population fell from 0.5 to 0.35 (a 30% decay of it), and the coherence fell by √0.7. In T1 language, γ = 1 − e^(−t/T1), so γ = 0.3 corresponds to waiting about 0.357 T1.",
    },
    {
      title: "Phase flip and coherence",
      setup: "Apply a phase-flip channel with p = 0.1 to |+⟩: K₀ = √0.9 I, K₁ = √0.1 Z.",
      steps: [
        "K₀ρK₀† = 0.9 × [[0.5, 0.5], [0.5, 0.5]]",
        "K₁ρK₁† = 0.1 × [[0.5, −0.5], [−0.5, 0.5]]",
        "Sum: [[0.5, 0.4], [0.4, 0.5]]",
        "Coherence fell from 0.5 to 0.4, by the factor 1 − 2p = 0.8",
      ],
      result: "The populations did not change; only the off-diagonal terms shrank. An X measurement now gives + with probability 0.9 instead of 1.",
    },
    {
      title: "A different Kraus set for the same channel",
      setup: "Mix the phase-flip operators with a Hadamard-like unitary: L₀ = (K₀ + K₁)/√2, L₁ = (K₀ − K₁)/√2.",
      steps: [
        "L₀ = diag(0.8944, 0.4472), L₁ = diag(0.4472, 0.8944)",
        "Check: L₀†L₀ + L₁†L₁ = diag(0.8 + 0.2, 0.2 + 0.8) = I",
        "Apply to |+⟩: output [[0.5, 0.4], [0.4, 0.5]], identical to before",
      ],
      result: "The new operators are not Paulis and do not look like “phase flips”, yet the channel is exactly the same. Physical statements depend only on the channel, never on which Kraus set was used to write it down.",
    },
    {
      "title": "A weak measurement written as Kraus operators",
      "setup": "A detector weakly measures Z with M₀ = diag(√0.9, √0.1) and M₁ = diag(√0.1, √0.9). It is applied to |+⟩.",
      "steps": [
        "Completeness: M₀†M₀ + M₁†M₁ = diag(0.9 + 0.1, 0.1 + 0.9) = I",
        "Probability of outcome 0: ‖M₀|+⟩‖² = (0.9 + 0.1)/2 = 0.5",
        "State after outcome 0: (√0.9|0⟩ + √0.1|1⟩) renormalised = 0.9487|0⟩ + 0.3162|1⟩, still pure",
        "If the outcome is not recorded: ρ = M₀ρM₀† + M₁ρM₁† = [[0.5, 0.3], [0.3, 0.5]]"
      ],
      "result": "Each outcome nudges the state towards |0⟩ or |1⟩ without collapsing it. Forgetting the outcome leaves a dephased state, coherence 0.3 instead of 0.5. The same Kraus operators describe both the recorded measurement and the resulting noise channel."
    },
  ],
  practice: [
    { q: "What are Kraus operators for the identity channel?", a: "A single operator, K₁ = I." },
    { q: "Do K₀ = √0.5 I and K₁ = √0.5 X satisfy the completeness rule?", a: "Yes: 0.5 I + 0.5 X² = I." },
    { q: "What is the maximum number of Kraus operators needed for a 2-qubit channel?", a: "d² = 16." },
    { q: "Which channel cannot be written with Pauli Kraus operators: depolarising or amplitude damping?", a: "Amplitude damping." },
    { q: "For a bit flip with p = 0.05 on |0⟩, what is P(1) afterwards?", a: "0.05." },
  ],
  tryIt: [
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Dictionary: Pauli errors", href: "/dictionary/pauli-errors" },
    { label: "Dictionary: T1 and T2 times", href: "/dictionary/t1-t2-times" },
  ],
  sources: [
    { label: "M. Jiang, S. Luo and S. Fu, “Channel-state duality”, Physical Review A 87, 022310 (2013), accepted manuscript", note: "Opened 13 Dec 2026. Defines the Choi operator Σᵢⱼ eᵢⱼ ⊗ X(eᵢⱼ) of a linear map, states that the map is completely positive if and only if this operator is positive, which yields the Kraus form Σ Xⱼ A Xⱼ†, and contrasts it with Jamiołkowski's original correspondence, related by a partial transpose.", href: "https://link.aps.org/accepted/10.1103/PhysRevA.87.022310" },
    { label: "Y.-Z. You, PHYS 130B lecture notes, “Quantum channels” (section 6.3.3)", note: "Opened 13 Dec 2026. Every physical channel has a Kraus (operator-sum) form, with the completeness relation ensuring trace preservation; amplitude damping has two Kraus operators with decay probability γ = 1 − e^(−t/T₁); phase damping removes coherences and keeps populations; the depolarising channel replaces the state with the maximally mixed state with probability p.", href: "https://everettyou.github.io/teaching/PHYS130B/notes/ch6_quantum-foundations/6-3-3-quantum-channels.html" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
