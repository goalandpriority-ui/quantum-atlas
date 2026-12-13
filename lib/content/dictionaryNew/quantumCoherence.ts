import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumCoherence: DictionaryTerm = {
  slug: "quantum-coherence",
  term: "Quantum Coherence",
  shortDefinition: "The presence of definite phase relations between the components of a superposition in a chosen basis, shown by non-zero off-diagonal elements of the density matrix in that basis.",
  category: "Core Principles",
  definition: "A qubit in |+⟩ = (|0⟩ + |1⟩)/√2 and a qubit that is |0⟩ or |1⟩ with equal probability give the same 50/50 results in a Z measurement. They differ in coherence: the first has a fixed phase between |0⟩ and |1⟩, so it can interfere, while the second does not. In a density matrix the coherence sits in the off-diagonal entries. Interference experiments, Ramsey fringes, quantum algorithms and quantum sensing all need it, and decoherence is the process of losing it. Coherence is always defined relative to a basis: |+⟩ is coherent in the Z basis but is an eigenstate, with no coherence, in the X basis. Since about 2014, coherence has also been treated as a resource with its own measures.",
  technicalDefinition: "Fix an orthonormal basis {|i⟩}. The incoherent states are those diagonal in it: δ = Σ_i p_i |i⟩⟨i|. A state ρ is coherent if it has a non-zero off-diagonal element ρ_ij = ⟨i|ρ|j⟩, i ≠ j. Standard measures (Baumgratz, Cramer and Plenio, 2014) include the l₁-norm of coherence C_l1(ρ) = Σ_{i≠j} |ρ_ij| and the relative entropy of coherence C_re(ρ) = S(Δ(ρ)) − S(ρ), where Δ(ρ) = Σ_i |i⟩⟨i|ρ|i⟩⟨i| is the fully dephased state. Both vanish exactly on incoherent states and do not increase under incoherent operations. For a d-dimensional system, the maximum is C_l1 = d − 1 and C_re = log₂ d, reached by the uniform superposition.",
  analogy: "Picture a choir. If every singer holds the same note in step, their voices add into one strong tone: that is coherence. If each singer starts at a random moment, you hear the same notes, but the sound no longer builds or cancels predictably. The individual notes are the populations; the timing between singers is the coherence.",
  useCases: [
    "Interference in algorithms: Hadamard-sandwich circuits, phase estimation, Grover",
    "Quantum sensing: Ramsey and spin-echo phase measurements",
    "Benchmarking qubits through T2 and T2* times",
    "Resource theories in quantum thermodynamics and biology debates",
  ],
  relatedTerms: [
    { slug: "superposition", term: "Superposition" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "decoherence", term: "Decoherence" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "von-neumann-entropy", term: "Von Neumann Entropy" },
    { slug: "quantum-discord", term: "Quantum Discord" },
  ],
  misconceptions: [
    "Coherence is not a property of a state alone. It depends on the basis; every pure state is incoherent in its own eigenbasis.",
    "Equal measurement probabilities do not imply coherence. A 50/50 classical mixture has none.",
    "Coherence and entanglement are not the same resource. A single qubit can be coherent; entanglement needs at least two systems.",
  ],
  comparison: [
    "Coherence versus purity: purity Tr ρ² is basis-independent; coherence depends on the basis. A pure state can be incoherent (|0⟩ in Z) and a mixed state can be coherent.",
    "Coherence versus entanglement: entanglement can be seen as coherence that cannot be removed by local basis changes; converting coherence into entanglement takes incoherent two-qubit operations such as CNOT.",
    "l₁ versus relative-entropy measure: C_l1 is easy to read from the matrix; C_re has an operational meaning as the distillable coherence (number of maximally coherent qubits per copy).",
    "Coherence time versus coherence: T2 measures how fast the off-diagonal elements decay; coherence measures how big they are at one moment.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Where it lives", value: "Off-diagonal elements of ρ in a chosen basis" },
    { label: "l₁ measure", value: "C_l1 = Σ_{i≠j} |ρ_ij|" },
    { label: "Relative-entropy measure", value: "C_re = S(Δ(ρ)) − S(ρ)" },
    { label: "Maximum for n qubits", value: "C_l1 = 2ⁿ − 1, C_re = n bits" },
  ],
  article: [
    {
      h: "Populations and coherences",
      p: [
        "Write a qubit's density matrix in the Z basis. The diagonal entries ρ₀₀ and ρ₁₁ are populations: the probabilities of getting 0 or 1. The off-diagonal entry ρ₀₁ (and its conjugate ρ₁₀) is the coherence. Its magnitude says how much definite phase there is between |0⟩ and |1⟩, and its argument is that phase. On the Bloch sphere, |ρ₀₁| is half the length of the vector's projection onto the equatorial plane. A Z measurement reads only the populations; to see the coherence you must first rotate it into the populations, which is exactly what a Hadamard or a π/2 pulse before measurement does.",
        "Dephasing noise shrinks the off-diagonal elements and leaves the diagonal alone. Fully dephasing gives Δ(ρ), the diagonal part, which has the same Z statistics but no interference. The relative entropy of coherence measures how much entropy that step would add.",
      ],
      formula: [
        "ρ = [[ρ₀₀, ρ₀₁], [ρ₁₀, ρ₁₁]]",
        "C_l1(ρ) = Σ_{i≠j} |ρ_ij|",
        "C_re(ρ) = S(Δ(ρ)) − S(ρ)",
        "Ramsey fringe contrast = 2|ρ₀₁|",
      ],
    },
    {
      h: "Coherence of common states (Z basis)",
      table: {
        head: ["State", "C_l1", "C_re (bits)"],
        rows: [
          ["|0⟩", "0", "0"],
          ["|+⟩", "1", "1"],
          ["I/2 (maximally mixed)", "0", "0"],
          ["|+⟩⊗|+⟩⊗|+⟩", "7", "3"],
          ["Bell state |Φ⁺⟩", "1", "1"],
          ["[[0.7, 0.3], [0.3, 0.3]]", "0.6", "0.299"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Reading coherence from a density matrix",
      setup: "ρ = [[0.7, 0.3], [0.3, 0.3]] in the Z basis. Compute the l₁ coherence and the relative entropy of coherence.",
      steps: [
        "C_l1 = |0.3| + |0.3| = 0.6",
        "Dephased state Δ(ρ) = diag(0.7, 0.3); S(Δ(ρ)) = h(0.7) = 0.8813 bits",
        "Eigenvalues of ρ: 0.8606 and 0.1394; S(ρ) = 0.5828 bits",
        "C_re = 0.8813 − 0.5828 = 0.2985 bits",
      ],
      result: "The state is mixed (purity 0.76) but still carries about 0.30 bits of distillable coherence. Its Ramsey contrast would be 2 × 0.3 = 0.6.",
    },
    {
      title: "Same state, different basis",
      setup: "Compute the coherence of |+⟩ in the Z basis and in the X basis.",
      steps: [
        "Z basis: ρ = [[0.5, 0.5], [0.5, 0.5]], so C_l1 = 1 and C_re = 1 bit",
        "X basis: |+⟩ is a basis vector, so ρ = diag(1, 0), C_l1 = 0 and C_re = 0",
      ],
      result: "The state is maximally coherent in one basis and incoherent in another. Saying a state “has coherence” only makes sense once the basis is fixed, usually the computational or energy basis.",
    },
    {
      title: "Coherence grows with qubit number",
      setup: "Compute both measures for |+⟩^⊗n with n = 1, 3 and 10.",
      steps: [
        "Every entry of the 2ⁿ × 2ⁿ density matrix equals 1/2ⁿ, so C_l1 = (2ⁿ × 2ⁿ − 2ⁿ)/2ⁿ = 2ⁿ − 1",
        "n = 1: 1;  n = 3: 7;  n = 10: 1,023",
        "Δ(ρ) is uniform over 2ⁿ outcomes, S = n; the state is pure, so C_re = n",
      ],
      result: "The l₁ measure grows exponentially and the relative-entropy measure linearly. The relative-entropy value is the more operational one: it equals the number of single-qubit |+⟩ states that could be extracted.",
    },
    {
      "title": "Turning coherence into entanglement",
      "setup": "Start with |ψ⟩ = √0.7|0⟩ + √0.3|1⟩ and an ancilla in |0⟩. Apply a CNOT with |ψ⟩ as control.",
      "steps": [
        "Coherence of |ψ⟩ in the Z basis: C_re = h(0.7) = 0.881 bits (the state is pure)",
        "After the CNOT: √0.7|00⟩ + √0.3|11⟩",
        "Reduced state of either qubit: diag(0.7, 0.3), so entanglement entropy = h(0.7) = 0.881 ebits"
      ],
      "result": "An incoherent operation (the CNOT maps basis states to basis states) converted all 0.881 bits of coherence into the same amount of entanglement. Results of this kind are why coherence is treated as the single-system resource behind entanglement."
    },
    {
      "title": "How dephasing hits multi-qubit coherence",
      "setup": "Three qubits in |+⟩^⊗3 each suffer dephasing that multiplies single-qubit coherence by 0.9. Compute C_l1 before and after.",
      "steps": [
        "Before: every off-diagonal element is 1/8, C_l1 = 2³ − 1 = 7",
        "After: an element ⟨i|ρ|j⟩ is multiplied by 0.9^d, where d is the number of bits in which i and j differ",
        "Sum over all i, j: 8 × (1 + 0.9)³ / 8 = 6.859; subtract the diagonal 1: C_l1 = 5.859"
      ],
      "result": "A 10% loss per qubit costs about 16% of the total l₁ coherence for three qubits, and the elements between the most different basis states (d = 3) lose 27%. Larger superpositions decohere faster, which is a recurring theme in scaling quantum hardware."
    },
  ],
  practice: [
    { q: "Where does coherence appear in a density matrix?", a: "In the off-diagonal elements, in the chosen basis." },
    { q: "C_l1 of a 50/50 mixture of |0⟩ and |1⟩?", a: "0." },
    { q: "Maximum C_re for 4 qubits?", a: "4 bits." },
    { q: "If |ρ₀₁| = 0.2, what Ramsey contrast do you expect?", a: "0.4." },
    { q: "Does a pure state always have coherence?", a: "No. It is incoherent in its own eigenbasis." },
    {"q": "Is the CNOT an incoherent operation in the Z basis?", "a": "Yes: it maps computational basis states to computational basis states."},
    {"q": "C_l1 of |+⟩^⊗2?", "a": "3."},
    {"q": "C_re of [[0.7, 0.3], [0.3, 0.3]] to two decimals?", "a": "0.30 bits."},
    {"q": "Which operation reveals coherence in a Z-basis measurement?", "a": "A Hadamard or π/2 pulse before the measurement, which rotates coherence into populations."},
  ],
  tryIt: [
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Lesson: density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    { label: "Dictionary: superposition", href: "/dictionary/superposition" },
  ],
  sources: [
    { label: "T. Baumgratz, M. Cramer and M. B. Plenio, “Quantifying coherence”, arXiv:1311.0275 (Physical Review Letters 113, 140401, 2014)", note: "Opened 13 Dec 2026. Incoherent states are the density matrices diagonal in a fixed basis (Eq. 3); the l1-norm of coherence is the sum of the moduli of the off-diagonal entries and the relative entropy of coherence is S(ρ_diag) − S(ρ) (Eqs. 1, 2, 8, 9).", href: "https://arxiv.org/abs/1311.0275" },
    { label: "A. Streltsov, G. Adesso and M. B. Plenio, “Colloquium: Quantum coherence as a resource”, arXiv:1609.02439 (Reviews of Modern Physics 89, 041003, 2017)", note: "Opened 13 Dec 2026. Review of how coherence is characterised, quantified, manipulated and used as a resource, and of its links to entanglement.", href: "https://arxiv.org/abs/1609.02439" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
