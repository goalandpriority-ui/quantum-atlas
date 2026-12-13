import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const choiMatrix: DictionaryTerm = {
  slug: "choi-matrix",
  term: "Choi Matrix",
  shortDefinition: "The matrix J(E) obtained by applying a channel E to one half of a maximally entangled state; it encodes the whole channel as a single operator, and the channel is completely positive exactly when J is positive semidefinite.",
  category: "Math Foundations",
  definition: "The Choi matrix turns a quantum channel into a quantum state. Take a maximally entangled pair, send one half through the channel and leave the other half alone. The resulting two-system state contains everything about the channel: from it you can recover the output for any input. This is called the Choi–Jamiołkowski correspondence. It makes questions about channels into questions about states. Is the channel physical? Check whether the Choi state is a valid density matrix. How close is it to the ideal gate? Compute a state fidelity. How many Kraus operators does it need? Count the rank.",
  technicalDefinition: "For E: L(ℂ^d) → L(ℂ^{d′}), the (unnormalised) Choi matrix is J(E) = Σ_{j,k} |j⟩⟨k| ⊗ E(|j⟩⟨k|) = (id ⊗ E)(|Ω⟩⟨Ω|), |Ω⟩ = Σ_j |jj⟩. The normalised Choi state is J/d. Properties: E is completely positive ⇔ J ≥ 0 (Choi's theorem); E is trace-preserving ⇔ Tr_out J = I_in; E is unital ⇔ Tr_in J = I_out. The output for any input is E(ρ) = Tr_in[(ρᵀ ⊗ I) J]. The rank of J is the minimal number of Kraus operators, and its eigenvectors (reshaped and scaled by √eigenvalue) give a minimal Kraus set. The entanglement fidelity with the identity is ⟨Φ⁺|J/d|Φ⁺⟩. E is entanglement-breaking ⇔ J/d is separable.",
  analogy: "Testing a postal route with every possible parcel is impossible. Instead, send one half of a perfectly matched pair of gloves down the route and keep the other half. Comparing what arrives with what you kept tells you how the route treats any glove at all. The Choi matrix is that comparison, recorded once.",
  useCases: [
    "Checking whether a fitted or proposed channel is physical",
    "Computing process fidelity of a noisy gate",
    "Finding a minimal set of Kraus operators",
    "Ancilla-assisted process tomography: measure the Choi state as a two-qubit state",
  ],
  relatedTerms: [
    { slug: "cptp-map", term: "CPTP Map" },
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "pauli-transfer-matrix", term: "Pauli Transfer Matrix (PTM)" },
    { slug: "bell-state", term: "Bell State" },
    { slug: "quantum-state-tomography", term: "Quantum State Tomography" },
  ],
  misconceptions: [
    "The Choi matrix is not the PTM or the chi matrix written differently. They contain the same information but are different matrices with different entries.",
    "Normalisation varies between papers. Some define J with trace d, others with trace 1. Formulas for fidelity and output change by factors of d accordingly.",
    "A Choi matrix with a tiny negative eigenvalue from tomography is not “almost a channel” in a safe sense. It must be projected onto valid channels before use, or simulations can produce negative probabilities.",
  ],
  comparison: [
    "Choi matrix versus Kraus operators: Kraus operators are a list of matrices and are not unique; the Choi matrix is a single, unique matrix for each channel. Diagonalising the Choi matrix gives one canonical Kraus set.",
    "Choi matrix versus PTM: the PTM makes composition a matrix product; the Choi matrix makes complete positivity a positivity check. Converting between them is a fixed change of basis.",
    "Choi state versus ordinary state: the normalised Choi state of a channel is a genuine bipartite density matrix, but with the extra constraint that its reduced state on the input side is I/d.",
    "Choi versus Jamiołkowski isomorphism: Jamiołkowski's original version uses a partial transpose and gives a related matrix; in quantum information “Choi matrix” almost always means the form above.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Definition", value: "J = (id ⊗ E)(|Ω⟩⟨Ω|)" },
    { label: "CP test", value: "J ≥ 0" },
    { label: "TP test", value: "Tr_out J = I" },
    { label: "Minimal Kraus number", value: "rank J" },
  ],
  article: [
    {
      h: "One state that stands for a whole channel",
      p: [
        "A channel is a linear map, so it is fixed by what it does to a basis of matrices |j⟩⟨k|. The Choi matrix stores those d² outputs as blocks of one big matrix: block (j, k) is E(|j⟩⟨k|). Physically, the same matrix comes out when E acts on half of the unnormalised entangled vector Σ_j |jj⟩. Because the other half is untouched, any input can be simulated afterwards by projecting the untouched half onto the conjugate of that input. That is the formula E(ρ) = Tr_in[(ρᵀ ⊗ I) J].",
        "The correspondence goes both ways: every positive matrix J with Tr_out J = I comes from exactly one CPTP map. So the set of channels on d dimensions is the same as a set of bipartite states with a fixed marginal. Many results about channels, such as capacity bounds and distinguishability measures, are proved by moving to this state picture.",
      ],
      formula: [
        "J(E) = Σ_jk |j⟩⟨k| ⊗ E(|j⟩⟨k|)",
        "E(ρ) = Tr_in[(ρᵀ ⊗ I) J(E)]",
        "CP ⇔ J ≥ 0,   TP ⇔ Tr_out J = I",
        "F_pro(E, id) = ⟨Φ⁺| J/d |Φ⁺⟩",
        "J = Σ_i |K_i⟩⟩⟨⟨K_i|,   |K⟩⟩ = (I ⊗ K)|Ω⟩",
      ],
    },
    {
      h: "Ancilla-assisted process tomography",
      p: [
        "The physical reading gives an experimental method. Prepare a Bell pair between the qubit under test and an extra qubit, apply the gate or channel to the test qubit, and perform two-qubit state tomography on the pair. The reconstructed state, times d, is the Choi matrix. Compared with standard process tomography, which uses many different input states, this needs only one input state but requires a high-quality ancilla and two-qubit tomography. Both approaches give the same channel when done correctly.",
      ],
    },
    {
      h: "Choi matrices of standard channels (normalised, qubit)",
      table: {
        head: ["Channel", "Choi state J/2", "Eigenvalues", "Kraus rank"],
        rows: [
          ["Identity", "|Φ⁺⟩⟨Φ⁺|", "1, 0, 0, 0", "1"],
          ["Depolarising p = 0.1", "0.9|Φ⁺⟩⟨Φ⁺| + 0.1 I/4", "0.925, 0.025, 0.025, 0.025", "4"],
          ["Complete dephasing", "½(|00⟩⟨00| + |11⟩⟨11|)", "0.5, 0.5, 0, 0", "2"],
          ["Amplitude damping γ = 0.3", "Rank-2 X-shaped matrix", "0.85, 0.15, 0, 0", "2"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Process fidelity from the Choi state",
      setup: "Find the normalised Choi state of the depolarising channel ρ → (1 − p)ρ + p I/2 with p = 0.1, and its fidelity with the identity channel.",
      steps: [
        "J/2 = (1 − p)|Φ⁺⟩⟨Φ⁺| + p I/4",
        "Eigenvalues: 1 − 3p/4 = 0.925 (on Φ⁺) and p/4 = 0.025 three times; all positive, so the map is CP",
        "Process fidelity ⟨Φ⁺|J/2|Φ⁺⟩ = 0.925",
      ],
      result: "The same 0.925 appears as Tr(R)/4 in the Pauli transfer matrix picture. The three equal small eigenvalues are the X, Y and Z error probabilities of 0.025 each.",
    },
    {
      title: "Complete dephasing breaks entanglement",
      setup: "Find the Choi state of the channel that deletes all off-diagonal entries, ρ → diag(ρ).",
      steps: [
        "E(|0⟩⟨0|) = |0⟩⟨0|, E(|1⟩⟨1|) = |1⟩⟨1|, E(|0⟩⟨1|) = E(|1⟩⟨0|) = 0",
        "J/2 = ½(|00⟩⟨00| + |11⟩⟨11|), eigenvalues 0.5, 0.5, 0, 0",
        "Rank 2: two Kraus operators, |0⟩⟨0| and |1⟩⟨1|",
        "J/2 is a mixture of product states, so it is separable",
      ],
      result: "A separable Choi state means the channel is entanglement-breaking: it can be replaced by measuring in the Z basis and re-preparing. No entanglement survives being sent through it.",
    },
    {
      title: "Getting an output back from the Choi matrix",
      setup: "From the Choi matrix of amplitude damping with γ = 0.3, compute the output for the input |1⟩.",
      steps: [
        "E(ρ) = Tr_in[(ρᵀ ⊗ I) J] with ρ = |1⟩⟨1|",
        "(ρᵀ ⊗ I) J picks out the block J₁₁ = E(|1⟩⟨1|)",
        "Result: diag(0.3, 0.7); the excited state decays with probability 0.3",
        "Fidelity with the identity: ⟨Φ⁺|J/2|Φ⁺⟩ = 0.8433",
      ],
      result: "Every output of the channel is stored in the Choi matrix, and reading one off is a single partial trace. The process fidelity 0.8433 matches the PTM value for the same channel.",
    },
    {
      "title": "Kraus operators read off from the Choi state",
      "setup": "The bit-flip channel with p = 0.1 has Choi state J/2 = 0.9|Φ⁺⟩⟨Φ⁺| + 0.1|Ψ⁺⟩⟨Ψ⁺|. Recover its Kraus operators.",
      "steps": [
        "Eigenvalues of J/2: 0.9 and 0.1 (the other two are 0), so the Kraus rank is 2",
        "Eigenvector |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 reshapes to I/√2; scaled by √(2 × 0.9) it gives √0.9 I",
        "Eigenvector |Ψ⁺⟩ = (|01⟩ + |10⟩)/√2 reshapes to X/√2; scaled by √(2 × 0.1) it gives √0.1 X",
        "Process fidelity ⟨Φ⁺|J/2|Φ⁺⟩ = 0.9"
      ],
      "result": "The eigen-decomposition of the Choi matrix gives a minimal Kraus set directly, here the familiar √0.9 I and √0.1 X. For noise reconstructed from tomography, this is how a usable list of error operators is extracted."
    },
  ],
  practice: [
    { q: "What is the Choi state of the identity channel on a qubit?", a: "The Bell state |Φ⁺⟩⟨Φ⁺|." },
    { q: "How do you test complete positivity using the Choi matrix?", a: "Check that all its eigenvalues are non-negative." },
    { q: "A qubit channel's Choi matrix has rank 3. How many Kraus operators does a minimal set have?", a: "3." },
    { q: "Size of the Choi matrix for a two-qubit channel?", a: "16 × 16." },
    { q: "What does a separable Choi state tell you?", a: "The channel is entanglement-breaking." },
  ],
  tryIt: [
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Dictionary: CPTP map", href: "/dictionary/cptp-map" },
    { label: "Dictionary: Kraus operators", href: "/dictionary/kraus-operators" },
  ],
  sources: [
    { label: "M. Jiang, S. Luo and S. Fu, “Channel-state duality”, Physical Review A 87, 022310 (2013), accepted manuscript", note: "Opened 13 Dec 2026. Defines the Choi operator Σᵢⱼ eᵢⱼ ⊗ X(eᵢⱼ) of a linear map, states that the map is completely positive if and only if this operator is positive, which yields the Kraus form Σ Xⱼ A Xⱼ†, and contrasts it with Jamiołkowski's original correspondence, related by a partial transpose.", href: "https://link.aps.org/accepted/10.1103/PhysRevA.87.022310" },
    { label: "Y.-Z. You, PHYS 130B lecture notes, “Quantum channels” (section 6.3.3)", note: "Opened 13 Dec 2026. Every physical channel has a Kraus (operator-sum) form, with the completeness relation ensuring trace preservation; amplitude damping has two Kraus operators with decay probability γ = 1 − e^(−t/T₁); phase damping removes coherences and keeps populations; the depolarising channel replaces the state with the maximally mixed state with probability p.", href: "https://everettyou.github.io/teaching/PHYS130B/notes/ch6_quantum-foundations/6-3-3-quantum-channels.html" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
