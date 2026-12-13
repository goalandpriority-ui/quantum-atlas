import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumDiscord: DictionaryTerm = {
  slug: "quantum-discord",
  term: "Quantum Discord",
  shortDefinition: "A measure of quantum correlation defined as the gap between two classically equivalent forms of mutual information; it can be non-zero even for unentangled states, and it is asymmetric between the two parties.",
  category: "Core Principles",
  definition: "Quantum discord tries to capture all the ways in which correlations between two systems are non-classical, not just entanglement. In classical information theory there are two equivalent ways to write the mutual information between A and B. For quantum systems they differ, because learning about A by measuring B can disturb B. Discord is the size of that difference, minimised over the best possible measurement on B. Entangled pure states have discord equal to their entanglement entropy, but some mixed states with no entanglement at all still have positive discord. This led to interest in whether discord explains speed-ups in models with little entanglement, such as DQC1. Its operational meaning remains debated, and it is mainly a tool in quantum information theory rather than in hardware benchmarks.",
  technicalDefinition: "For a bipartite state ρ_AB, the quantum mutual information is I(A:B) = S(A) + S(B) − S(AB). The classical correlation obtainable by measuring B is J(A|B) = S(A) − min_{Π_k} Σ_k p_k S(ρ_{A|k}), minimised over measurements {Π_k} on B (projective or POVM), with p_k = Tr[(I ⊗ Π_k)ρ] and ρ_{A|k} the conditional state of A. Discord is D(A|B) = I(A:B) − J(A|B) ≥ 0 (Ollivier and Zurek, 2001; Henderson and Vedral, 2001). D(A|B) = 0 if and only if ρ is classical on B: ρ = Σ_k p_k ρ_A^k ⊗ |k⟩⟨k| for an orthonormal basis {|k⟩}. In general D(A|B) ≠ D(B|A). For pure states, D = S(A) = S(B). Computing discord is NP-hard in general; closed forms exist for Bell-diagonal two-qubit states.",
  analogy: "Imagine two diaries that share entries. Reading one diary tells you something about the other: that is correlation. If the diaries are written in ordinary ink, reading changes nothing. If one is written in an ink that smudges when you read it, you can never extract all the shared information without damage. Discord measures how much of the correlation is locked away in that smudging ink.",
  useCases: [
    "Studying quantum correlations beyond entanglement",
    "Analysing mixed-state quantum computation such as DQC1",
    "Quantum thermodynamics and work extraction from correlations",
    "Classifying classical-quantum states used in some cryptographic and metrological proofs",
  ],
  relatedTerms: [
    { slug: "entanglement", term: "Entanglement" },
    { slug: "von-neumann-entropy", term: "Von Neumann Entropy" },
    { slug: "mixed-state", term: "Mixed State" },
    { slug: "povm", term: "POVM (Positive Operator-Valued Measure)" },
    { slug: "entanglement-entropy", term: "Entanglement Entropy" },
    { slug: "quantum-coherence", term: "Quantum Coherence" },
  ],
  misconceptions: [
    "Discord is not another name for entanglement. Separable states can have positive discord.",
    "Discord is not symmetric. A state can have zero discord when B is measured and positive discord when A is measured.",
    "Non-zero discord is not proof of a quantum advantage. Almost all states have some discord, including many that are easy to simulate classically.",
  ],
  comparison: [
    "Discord versus entanglement: for pure states they coincide; for mixed states discord is never smaller than zero and can be positive without entanglement. Entanglement is the stronger, more operationally established resource.",
    "Discord versus mutual information: mutual information counts all correlations, classical and quantum; discord is the part that cannot be accessed by measuring one side.",
    "Discord versus coherence: coherence is about superpositions in a fixed basis of one system; discord is about correlations between two systems that no local basis captures classically.",
    "One-way versus two-way discord: D(A|B) uses measurements on B only; symmetric versions require the state to be classical on both sides to vanish.",
    "Discord versus negativity: negativity detects only entanglement and is zero for every separable state; discord can be positive on separable states and is much harder to compute.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Definition", value: "D(A|B) = I(A:B) − J(A|B)" },
    { label: "Zero discord", value: "Classical on the measured side" },
    { label: "Pure states", value: "D = entanglement entropy" },
    { label: "Computation", value: "NP-hard in general" },
  ],
  article: [
    {
      h: "Two mutual informations that should agree",
      p: [
        "Classically, mutual information can be written as H(A) + H(B) − H(AB) or as H(A) − H(A|B), where H(A|B) is the average uncertainty about A after learning B. They are equal by Bayes' rule. For quantum states, the first form gives I(A:B) from von Neumann entropies. The second requires actually learning B, i.e. measuring it, and the result depends on the measurement. The best measurement gives J(A|B), the classical correlation. Whatever remains, I − J, is discord: correlation that cannot be extracted by any local measurement on B without disturbing the state.",
        "The states with zero discord on B are exactly those that look like a classical label on B attached to quantum states on A: ρ = Σ_k p_k ρ_A^k ⊗ |k⟩⟨k|. Measuring B in the basis {|k⟩} reveals the label and disturbs nothing. Any other state, even an unentangled mixture of product states in non-orthogonal bases, has positive discord.",
      ],
      formula: [
        "I(A:B) = S(A) + S(B) − S(AB)",
        "J(A|B) = S(A) − min_{Π_k} Σ_k p_k S(ρ_{A|k})",
        "D(A|B) = I(A:B) − J(A|B) ≥ 0",
        "D(A|B) = 0  ⇔  ρ = Σ_k p_k ρ_A^k ⊗ |k⟩⟨k|",
      ],
    },
    {
      h: "Why discord attracted interest",
      p: [
        "In the DQC1 model (“one clean qubit”), a single pure qubit and many maximally mixed ones are used to estimate the normalised trace of a unitary, a task with no known efficient classical algorithm. The state during the computation has very little entanglement but non-zero discord, which suggested that discord might be the resource behind the speed-up (Datta, Shaji and Caves). Later work showed that almost all states have non-zero discord and that zero-discord states are a set of measure zero, so discord alone cannot be the full explanation. It remains a useful diagnostic and has operational meanings in specific protocols such as state merging and local broadcasting.",
      ],
    },
    {
      h: "Correlations in common two-qubit states",
      table: {
        head: ["State", "Entangled?", "I(A:B) (bits)", "D(A|B) (bits)"],
        rows: [
          ["Bell pair", "Yes", "2", "1"],
          ["Werner, p = 0.5", "Yes", "0.451", "0.262"],
          ["Werner, p = 0.2", "No", "0.078", "0.049"],
          ["½(|00⟩⟨00| + |11⟩⟨11|)", "No", "1", "0"],
          ["Classical–quantum state below (measure A)", "No", "0.601", "0"],
        ],
        caption: "Discord values found by numerical minimisation over projective measurements on the measured side.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Zero on one side, positive on the other",
      setup: "ρ = ½(|0⟩⟨0| ⊗ |0⟩⟨0| + |1⟩⟨1| ⊗ |+⟩⟨+|): A carries a classical label, B carries |0⟩ or |+⟩.",
      steps: [
        "Mutual information: I(A:B) = 0.601 bits",
        "Measuring A in the Z basis reveals the label and leaves B undisturbed: J(B|A) = 0.601, so D(B|A) = 0",
        "Measuring B in any basis cannot distinguish |0⟩ from |+⟩ perfectly; the best measurement gives J(A|B) = 0.399",
        "So D(A|B) = 0.601 − 0.399 = 0.20 bits",
      ],
      result: "The same unentangled state has no discord from A's side and 0.20 bits from B's. Discord tracks whether the side being measured stores its information in orthogonal states.",
    },
    {
      title: "A separable state with discord",
      setup: "The Werner state ρ = p|Φ⁺⟩⟨Φ⁺| + (1 − p)I/4 is separable for p ≤ 1/3. Compute its correlations at p = 0.2.",
      steps: [
        "Concurrence: max(0, (3 × 0.2 − 1)/2) = 0, so no entanglement",
        "Mutual information: 0.078 bits",
        "Classical correlation (best measurement on B): 0.029 bits",
        "Discord: 0.078 − 0.029 = 0.049 bits",
      ],
      result: "Most of the little correlation this noisy state has is quantum in the discord sense, even though there is no entanglement. At p = 1, discord rises to 1 bit, equal to the entanglement entropy of the Bell pair.",
    },
    {
      title: "Discord of a pure state",
      setup: "For a pure two-qubit state with Schmidt coefficients squared (0.9, 0.1), find I(A:B), J(A|B) and D(A|B).",
      steps: [
        "S(A) = S(B) = h(0.9) = 0.469; S(AB) = 0",
        "I(A:B) = 2 × 0.469 = 0.938 bits",
        "Measuring B in its Schmidt basis leaves A pure, so J(A|B) = S(A) = 0.469",
        "D(A|B) = 0.938 − 0.469 = 0.469 bits = entanglement entropy",
      ],
      result: "For pure states, discord and entanglement entropy coincide and mutual information is twice either. The differences between these quantities appear only for mixed states.",
    },
  ],
  practice: [
    { q: "Can a separable state have non-zero discord?", a: "Yes, for example a Werner state with p = 0.2." },
    { q: "Discord of a Bell pair?", a: "1 bit." },
    { q: "Is D(A|B) always equal to D(B|A)?", a: "No. Discord is asymmetric." },
    { q: "Which states have D(A|B) = 0?", a: "Those of the form Σ p_k ρ_A^k ⊗ |k⟩⟨k| with orthonormal |k⟩." },
    { q: "Why is discord hard to compute in general?", a: "It needs a minimisation over all measurements on one side; the problem is NP-hard." },
    {"q": "For a pure state with S(A) = 0.469, what is the mutual information?", "a": "0.938 bits."},
  ],
  tryIt: [
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Dictionary: von Neumann entropy", href: "/dictionary/von-neumann-entropy" },
    { label: "Dictionary: mixed state", href: "/dictionary/mixed-state" },
    { label: "Dictionary: entanglement", href: "/dictionary/entanglement" },
  ],
  sources: [
    { label: "H. Ollivier and W. H. Zurek, “Introducing quantum discord”, arXiv:quant-ph/0105072 (DOI 10.1103/PhysRevLett.88.017901)", note: "Opened 13 Dec 2026. Defines discord as the gap between two classically equivalent expressions for mutual information, as a test of whether correlations are classical.", href: "https://arxiv.org/abs/quant-ph/0105072" },
    { label: "L. Henderson and V. Vedral, “Classical, quantum and total correlations”, arXiv:quant-ph/0105028 (DOI 10.1088/0305-4470/34/35/315)", note: "Opened 13 Dec 2026. Introduces a measure of classical correlations to split total correlations into classical and quantum parts.", href: "https://arxiv.org/abs/quant-ph/0105028" },
    { label: "A. Datta, A. Shaji and C. M. Caves, “Quantum discord and the power of one qubit”, arXiv:0709.0548", note: "Opened 13 Dec 2026. In DQC1 there is no entanglement between the control qubit and the mixed qubits, yet the discord across that split is non-zero for typical circuits.", href: "https://arxiv.org/abs/0709.0548" },
    { label: "QuantumAtlas worked-example check", note: "Discord values found by numerical minimisation over projective measurements in NumPy on 9 December 2026." },
  ],
};
