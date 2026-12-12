import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const partialTrace: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Describing a part when you cannot see the whole",
      p: [
        "The partial trace is the rule for getting the state of one subsystem out of the state of a larger system. If you hold qubit A and someone else holds qubit B, every experiment you can do on A alone is predicted by a 2 × 2 density matrix ρ_A, and the partial trace is how ρ_A is computed from the joint state ρ_AB. It does not involve measuring B, sending anything to B, or knowing what B's owner does. It answers the question: what does A look like to someone who has no access to B?",
        "The answer is often surprising. When A and B are entangled, the joint state can be perfectly pure while ρ_A is mixed. The randomness in A is not ignorance about a hidden local value; it is what entanglement looks like from one side. That makes the partial trace the main tool for measuring entanglement, modelling decoherence, and reasoning about what a qubit inside a larger register is doing.",
      ],
      formula: [
        "definition:  ρ_A = Tr_B(ρ_AB) = Σ_j (I ⊗ ⟨j|) ρ_AB (I ⊗ |j⟩)",
        "in indices:  (ρ_A)_{ik} = Σ_j (ρ_AB)_{ij, kj}",
        "purity:  Tr(ρ_A²) = 1 for a pure state, 1/d for a maximally mixed state",
        "entanglement entropy (pure ρ_AB):  S(ρ_A) = S(ρ_B) = −Σ λ log₂ λ",
      ],
    },
    {
      h: "How to compute it",
      list: [
        "Write ρ_AB as a 4 × 4 matrix (for two qubits), with rows and columns labelled 00, 01, 10, 11, where the first digit is A and the second is B.",
        "To trace out B, keep only entries whose B labels match in row and column, and add them up for each pair of A labels.",
        "In code, reshape the matrix into a four-index array of shape (2, 2, 2, 2) ordered (A row, B row, A column, B column) and sum over the two B indices, for example np.einsum('ijkj->ik', rho.reshape(2, 2, 2, 2)).",
        "Check the result: it must have trace 1, be Hermitian and have no negative eigenvalues.",
        "The most common bug is the qubit order. Many SDKs (Qiskit among them) list qubit 0 as the rightmost digit, so the subsystem called A in a paper may be the second tensor factor in the code.",
      ],
    },
    {
      h: "What it guarantees",
      table: {
        head: ["Property", "Meaning"],
        rows: [
          ["Local predictions", "Every measurement on A alone has statistics Tr(ρ_A M), whatever happens to B"],
          ["No signalling", "Any operation Bob applies to B leaves ρ_A unchanged, so entanglement cannot carry a message on its own"],
          ["Schmidt link", "For a pure joint state, ρ_A and ρ_B have the same non-zero eigenvalues: the squared Schmidt coefficients"],
          ["Mixed parts, pure whole", "A mixed ρ_A together with a pure ρ_AB is the signature of entanglement"],
          ["Purification", "Any mixed state can be seen as the partial trace of some pure state on a larger system"],
        ],
      },
    },
    {
      h: "Decoherence as a partial trace",
      p: [
        "Decoherence is the partial trace applied to the environment. A qubit in superposition interacts with its surroundings, and the joint state of qubit and environment becomes entangled. Nothing inside the joint state is lost, but the environment is out of reach, so the qubit's description is the partial trace over it. The off-diagonal elements of ρ, which carry the coherence, are multiplied by the overlap between the environment states that correspond to |0⟩ and |1⟩. When those environment states become distinguishable, the overlap goes to zero and the qubit looks like a classical coin. The third worked example puts numbers on this.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A partly entangled pair",
      setup: "|ψ⟩ = cos(π/6)|00⟩ + sin(π/6)|11⟩. Trace out the second qubit.",
      steps: [
        "Only the |00⟩⟨00| and |11⟩⟨11| entries survive the trace: ρ_A = diag(cos²(π/6), sin²(π/6)) = diag(0.75, 0.25)",
        "Purity Tr(ρ_A²) = 0.75² + 0.25² = 0.625",
        "Entanglement entropy: −0.75 log₂ 0.75 − 0.25 log₂ 0.25 ≈ 0.811 bits",
      ],
      result: "Between a product state (0 bits) and a Bell pair (1 bit). The same numbers come out if you trace out the first qubit instead, as the Schmidt link requires.",
    },
    {
      title: "One qubit of a W state",
      setup: "|W⟩ = (|001⟩ + |010⟩ + |100⟩)/√3. Keep the first qubit and trace out the other two.",
      steps: [
        "First qubit is 1 in one of three terms and 0 in two: diagonal (2/3, 1/3)",
        "Off-diagonal terms would need the other two qubits to match between a term with first qubit 0 and one with first qubit 1. They never do (01 or 10 against 00), so they vanish",
        "ρ₁ = diag(0.667, 0.333)",
      ],
      result: "A qubit of a W state looks like a biased coin. The same reasoning on a GHZ state gives diag(0.5, 0.5).",
    },
    {
      title: "Partial dephasing from an environment",
      setup: "A qubit in |+⟩ couples to an environment so that the joint state becomes (|0⟩|e₀⟩ + |1⟩|e₁⟩)/√2, with environment overlap ⟨e₀|e₁⟩ = 0.6.",
      steps: [
        "Trace out the environment: ρ = [[0.5, 0.3], [0.3, 0.5]]",
        "The coherence is 0.5 × 0.6 = 0.3, down from 0.5",
        "P(+) when measuring X: 0.5 + 0.3 = 0.8, down from 1",
      ],
      result: "The qubit was never touched by a measurement, yet its X-basis certainty fell from 100% to 80%. When the overlap reaches 0, P(+) falls to 50% and the superposition is no longer visible.",
    },
    {
      title: "No signalling in numbers",
      setup: "Alice and Bob share (|00⟩ + |11⟩)/√2. Bob either does nothing or measures his qubit in the Z basis without telling Alice the result.",
      steps: [
        "Bob does nothing: ρ_A = I/2",
        "Bob measures: the joint state becomes |00⟩ or |11⟩ with probability ½ each, so ρ_A = ½|0⟩⟨0| + ½|1⟩⟨1| = I/2",
      ],
      result: "Alice's reduced state is identical, so no experiment on her side can tell what Bob did. Correlations appear only when they compare results over a classical channel.",
    },
  ],
  practice: [
    { q: "Does taking a partial trace require measuring the traced-out system?", a: "No. It describes what can be predicted without access to it." },
    { q: "The joint state is |0⟩|+⟩. What is ρ_A?", a: "|0⟩⟨0|, a pure state, because the joint state is a product." },
    { q: "If ρ_AB is pure and ρ_A has eigenvalues 0.9 and 0.1, what are the non-zero eigenvalues of ρ_B?", a: "Also 0.9 and 0.1." },
    { q: "What is the purity of one qubit of a Bell pair?", a: "0.5." },
    { q: "Why does the partial trace show that entanglement cannot send messages?", a: "Operations on B do not change ρ_A, so A's local statistics carry no information about them." },
  ],
  tryIt: [
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Lesson: density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    { label: "Two-qubit entanglement calculator", href: "/calculators/two-qubit-entanglement-calculator" },
    { label: "Dictionary: density matrix", href: "/dictionary/density-matrix" },
  ],
  sources: [
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Multiple systems”", note: "Opened 12 Dec 2026. Defines the reduced state of a subsystem through the partial trace, and shows that for each of the four Bell states the reduced state of either qubit is the completely mixed state I/2.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/multiple-systems" },
    { label: "W. H. Zurek, “Decoherence, einselection, and the quantum origins of the classical”, arXiv:quant-ph/0105127 (Reviews of Modern Physics 75, 715, 2003)", note: "Opened 11 Dec 2026. The environment monitors certain observables of a system and destroys interference between their pointer states (einselection); in a measurement this turns system–apparatus entanglement into classical correlation.", href: "https://arxiv.org/abs/quant-ph/0105127" },
    { label: "IBM Quantum Documentation, “Bit ordering in the Qiskit SDK”", note: "Opened 11 Dec 2026. By default Qiskit uses little-endian ordering: in a bit string bit 0 is the rightmost bit and bit n−1 the leftmost; in an integer bit 0 is the least significant bit; in circuit diagrams qubit 0 is the top wire. The page notes this can confuse readers who expect the leftmost bit to be bit 0.", href: "https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
