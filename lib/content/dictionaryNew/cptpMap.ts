import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const cptpMap: DictionaryTerm = {
  slug: "cptp-map",
  term: "CPTP Map",
  shortDefinition: "Short for completely positive, trace-preserving map: the two conditions a linear map on density matrices must meet to describe a physical process. CPTP maps and quantum channels are the same thing.",
  category: "Math Foundations",
  definition: "“CPTP” names the two tests that separate physically possible state changes from mathematical maps that only look reasonable. Trace-preserving means probabilities still add up to 1 after the map. Completely positive means the map produces a valid state even when it acts on one part of a larger, possibly entangled, system. A linear map that passes both tests is exactly a quantum channel, and every such map can be built from a unitary on the system plus an environment. The term appears constantly in papers on noise, error mitigation and quantum information theory, and checking the CPTP conditions is a routine step when fitting noise models to data.",
  technicalDefinition: "A linear map E: L(H_A) → L(H_B) is positive if X ≥ 0 implies E(X) ≥ 0; completely positive (CP) if id_k ⊗ E is positive for all k; trace-preserving (TP) if Tr E(X) = Tr X for all X; trace non-increasing if Tr E(X) ≤ Tr X for X ≥ 0. Choi's theorem: E is CP if and only if its Choi matrix J(E) = Σ_jk |j⟩⟨k| ⊗ E(|j⟩⟨k|) is positive semidefinite, and it suffices to check k = dim H_A. E is TP if and only if Tr_B J(E) = I_A. A CP map is TP if and only if its Kraus operators satisfy Σ K_i†K_i = I. Positive but not completely positive maps, such as the transpose, are used as entanglement witnesses (Peres–Horodecki criterion).",
  analogy: "Think of rules for editing a shared spreadsheet. “Positive” means each sheet you edit still makes sense on its own. “Completely positive” means the edit still makes sense when your sheet is linked to sheets other people hold. A rule that breaks linked sheets cannot be a real operation, even if every sheet looks fine in isolation.",
  useCases: [
    "Checking that a fitted noise model is physical",
    "Constraining process tomography so the result is a valid channel",
    "Detecting entanglement with positive but not completely positive maps",
    "Describing post-selection and heralded operations as trace-decreasing CP maps",
  ],
  relatedTerms: [
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "entanglement", term: "Entanglement" },
    { slug: "partial-trace", term: "Partial Trace" },
    { slug: "quantum-error-mitigation", term: "Quantum Error Mitigation" },
  ],
  misconceptions: [
    "Positive and completely positive are not the same. The transpose is positive on single systems but not completely positive.",
    "A CP map need not preserve trace. Post-selected operations are CP and trace-decreasing; their output trace is the success probability.",
    "Unphysical maps are not useless. Probabilistic error cancellation applies the inverse of a noise channel, which is usually not CP, by sampling physical operations with signed weights.",
  ],
  comparison: [
    "CP versus positive: positivity checks single-system inputs; complete positivity also checks inputs entangled with any ancilla. Only CP maps can be implemented physically.",
    "TP versus trace non-increasing: trace-preserving maps always happen; trace non-increasing maps describe one branch of a measurement, which happens with probability equal to the output trace.",
    "CPTP versus unitary: unitaries are the CPTP maps that are also invertible by another CPTP map. Every other CPTP map loses information irreversibly.",
    "CPTP versus Hermiticity-preserving: some numerical methods produce maps that keep matrices Hermitian but are not CP. These must be projected back onto the CPTP set before being used as noise models.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "CP test", value: "Choi matrix J(E) ≥ 0" },
    { label: "TP test", value: "Tr_out J(E) = I, or Σ K_i†K_i = I" },
    { label: "Free parameters", value: "d⁴ − d² (12 for a qubit, 240 for two qubits)" },
    { label: "Classic non-example", value: "Transpose: positive, not CP" },
  ],
  article: [
    {
      h: "The two conditions, and why each is needed",
      p: [
        "Trace preservation is the easier condition. A density matrix has trace 1 because the probabilities of all measurement outcomes add up to 1. A process that always happens must keep it so. Maps that lose trace are still meaningful, but they describe something that happens only sometimes: a heralded gate that succeeds with probability p, or one branch of a measurement.",
        "Complete positivity is subtler. Imagine a map that acts on qubit A while qubit R, entangled with A, is left alone. The combined output must still be a valid state, otherwise the map predicts negative probabilities for some joint measurement. Requiring this for an ancilla of every size is complete positivity, and Choi showed that an ancilla as large as A is enough. In practice this gives a single test: build the Choi matrix by applying the map to one half of a maximally entangled state, and check that it has no negative eigenvalues.",
      ],
      formula: [
        "Positive:   X ≥ 0  ⇒  E(X) ≥ 0",
        "Completely positive:   (id_k ⊗ E)(X) ≥ 0  for all k and all X ≥ 0",
        "Choi test:  J(E) = Σ_jk |j⟩⟨k| ⊗ E(|j⟩⟨k|) ≥ 0",
        "Trace-preserving:  Tr_out J(E) = I_in  ⇔  Σ K_i†K_i = I",
      ],
    },
    {
      h: "Unphysical maps in practice",
      p: [
        "Process tomography reconstructs a channel from measured data, and statistical noise often produces a Choi matrix with small negative eigenvalues. A common fix is to fit the data under the constraint that the result is CPTP, for example by maximum likelihood over Choi matrices that are positive with the right partial trace. Without this step, simulations that use the fitted model can produce negative probabilities.",
        "Error mitigation uses non-CP maps on purpose. To cancel a noise channel N, one would like to apply N⁻¹, which is usually not completely positive and cannot be run directly. Probabilistic error cancellation writes N⁻¹ as a combination of physical operations with some negative coefficients, runs the operations at random, and reweights the results. The cost is sampling overhead that grows with the size of the negative part.",
      ],
    },
    {
      h: "Maps and their properties",
      table: {
        head: ["Map on one qubit", "Positive?", "CP?", "TP?"],
        rows: [
          ["Unitary ρ → UρU†", "Yes", "Yes", "Yes"],
          ["Amplitude damping", "Yes", "Yes", "Yes"],
          ["Post-selection ρ → |0⟩⟨0|ρ|0⟩⟨0|", "Yes", "Yes", "No (trace = P(0))"],
          ["Transpose ρ → ρᵀ", "Yes", "No", "Yes"],
          ["Universal NOT ρ → I − ρ", "Yes", "No", "Yes"],
          ["Inverse of depolarising noise", "No", "No", "Yes"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "The transpose fails on half of a Bell pair",
      setup: "Apply the transpose to qubit B of |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 and look at the eigenvalues.",
      steps: [
        "ρ = |Φ⁺⟩⟨Φ⁺| has entries ½ at |00⟩⟨00|, |00⟩⟨11|, |11⟩⟨00|, |11⟩⟨11|",
        "Partial transpose on B moves |00⟩⟨11| to |01⟩⟨10| and |11⟩⟨00| to |10⟩⟨01|",
        "The result is ½ SWAP, with eigenvalues 0.5, 0.5, 0.5 and −0.5",
      ],
      result: "A negative eigenvalue means a “probability” of −0.5 for the singlet outcome, which is impossible. So the transpose is not a physical process. Turned around, this is a test: a state whose partial transpose has a negative eigenvalue must be entangled.",
    },
    {
      title: "Checking amplitude damping with its Choi matrix",
      setup: "Build the Choi matrix of amplitude damping with γ = 0.3 and check the CPTP conditions.",
      steps: [
        "J = Σ_jk |j⟩⟨k| ⊗ E(|j⟩⟨k|), a 4 × 4 matrix",
        "Eigenvalues: 0, 0, 0.3 and 1.7; none negative, so E is CP",
        "Partial trace over the output: the 2 × 2 identity, so E is TP",
        "Two non-zero eigenvalues: the minimal Kraus representation has 2 operators",
      ],
      result: "The Choi matrix packs the whole channel into one positive matrix. Its rank gives the minimal number of Kraus operators, and its eigenvectors, reshaped into 2 × 2 matrices, give a Kraus set directly.",
    },
    {
      title: "The universal NOT is not allowed",
      setup: "The map ρ → I − ρ sends every pure qubit state to its antipode on the Bloch sphere. Test it for complete positivity.",
      steps: [
        "On single qubits it is positive: I − |ψ⟩⟨ψ| = |ψ⊥⟩⟨ψ⊥|",
        "Its Choi matrix is I ⊗ I − 2|Φ⁺⟩⟨Φ⁺|",
        "Normalised by ½, the eigenvalues are 0.5, 0.5, 0.5 and −0.5",
      ],
      result: "The map is positive but not CP, so no device can flip an unknown qubit state perfectly. The best physical approximation reaches only fidelity 2/3, the same as measuring and re-preparing (Bužek, Hillery and Werner, 1999).",
    },
  ],
  practice: [
    { q: "Is ρ → ½ρ a CPTP map?", a: "It is CP but not TP: the trace halves." },
    { q: "How many real parameters does a two-qubit CPTP map have?", a: "4⁴ − 4² = 240." },
    { q: "What single matrix test decides complete positivity?", a: "The Choi matrix must be positive semidefinite." },
    { q: "Is the partial trace a CPTP map?", a: "Yes. It discards a subsystem, which is physical." },
    { q: "Why does probabilistic error cancellation need extra shots?", a: "It simulates a non-CP inverse map using signed weights, which increases the variance of the estimate." },
  ],
  tryIt: [
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "Dictionary: quantum error mitigation", href: "/dictionary/quantum-error-mitigation" },
    { label: "Dictionary: partial trace", href: "/dictionary/partial-trace" },
  ],
  sources: [
    { label: "M. Jiang, S. Luo and S. Fu, “Channel-state duality”, Physical Review A 87, 022310 (2013), accepted manuscript", note: "Opened 13 Dec 2026. Defines the Choi operator Σᵢⱼ eᵢⱼ ⊗ X(eᵢⱼ) of a linear map, states that the map is completely positive if and only if this operator is positive, which yields the Kraus form Σ Xⱼ A Xⱼ†, and contrasts it with Jamiołkowski's original correspondence, related by a partial transpose.", href: "https://link.aps.org/accepted/10.1103/PhysRevA.87.022310" },
    { label: "A. Peres, “Separability criterion for density matrices”, arXiv:quant-ph/9604005 (DOI 10.1103/PhysRevLett.77.1413)", note: "Opened 13 Dec 2026. A necessary condition for a two-part state to be separable is that its partial transpose has no negative eigenvalues.", href: "https://arxiv.org/abs/quant-ph/9604005" },
    { label: "V. Bužek, M. Hillery and R. F. Werner, “Optimal manipulations with qubits: Universal-NOT gate”, arXiv:quant-ph/9901053 (1999)", note: "Opened 13 Dec 2026. A perfect NOT of an unknown qubit is impossible; the best universal NOT can be built by estimating the state and preparing its complement, with fidelity (N + 1)/(N + 2) for N input copies, which is 2/3 for one copy.", href: "https://arxiv.org/abs/quant-ph/9901053" },
    { label: "K. Temme, S. Bravyi and J. M. Gambetta, “Error mitigation for short-depth quantum circuits” (2017)", note: "", href: "/research/temme-error-mitigation-short-depth-2017" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
