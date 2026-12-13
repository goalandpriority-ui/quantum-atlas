import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const purification: DictionaryTerm = {
  slug: "purification",
  term: "Purification",
  shortDefinition: "A pure state of a system together with an extra reference system whose partial trace gives back a chosen mixed state; every mixed state has one, which lets mixed states be studied as parts of pure ones.",
  category: "Math Foundations",
  definition: "Purification is the idea that every mixed state can be seen as one part of a larger pure state. Take a mixed state ρ of system A. It is always possible to add a second system R, often called the reference or the environment, and find a pure state of A and R together such that ignoring R leaves exactly ρ. The mixedness of A is then explained as entanglement with R. This turns many questions about mixed states into questions about pure states, which are usually easier, and it is the mathematical background of the statement that noise is entanglement with an environment.",
  technicalDefinition: "Given ρ_A = Σ_k p_k |k⟩⟨k| (spectral decomposition), the state |ψ⟩_AR = Σ_k √p_k |k⟩_A |k⟩_R satisfies Tr_R |ψ⟩⟨ψ| = ρ_A. The reference needs dimension at least rank(ρ_A). Any ensemble {q_i, |φ_i⟩} for ρ_A also gives a purification Σ_i √q_i |φ_i⟩|i⟩_R. All purifications of ρ_A on the same reference are related by a unitary on R alone (on references of different sizes, by an isometry). Uhlmann's theorem expresses the fidelity of two mixed states through purifications: F(ρ, σ) = max |⟨ψ_ρ|ψ_σ⟩|², maximised over purifications, which equals (Tr|√ρ √σ|)².",
  analogy: "Think of a photograph cropped from a larger picture. The crop on its own looks blurred and uncertain at the edges; the full picture is sharp. Purification says every blurred crop can be explained as part of some sharp full picture, and many different full pictures give the same crop.",
  useCases: [
    "Proving properties of mixed states using pure-state tools",
    "Computing fidelity between mixed states (Uhlmann's theorem)",
    "Modelling noise as entanglement with an environment",
    "Security proofs in quantum cryptography, where the eavesdropper is assumed to hold the purifying system",
  ],
  relatedTerms: [
    { slug: "mixed-state", term: "Mixed State" },
    { slug: "partial-trace", term: "Partial Trace" },
    { slug: "schmidt-decomposition", term: "Schmidt Decomposition" },
    { slug: "quantum-state-fidelity", term: "Quantum State Fidelity" },
    { slug: "decoherence", term: "Decoherence" },
    { slug: "density-matrix", term: "Density Matrix" },
  ],
  misconceptions: [
    "Purification is not a physical operation that removes noise. It is a mathematical construction; the purifying system may be an inaccessible environment.",
    "A mixed state does not have a unique purification. Any unitary on the reference gives another one, and all of them are equally valid.",
    "The reference system does not have to be as large as A. Its dimension only needs to match the rank of ρ, which can be much smaller.",
  ],
  comparison: [
    "Purification versus partial trace: they are inverse ideas. The partial trace goes from a pure joint state to a mixed part; purification goes from a mixed part back to some pure joint state.",
    "Purification versus Stinespring dilation: purification extends a state to a pure state on a larger system; Stinespring dilation extends a channel to a unitary on a larger system. Applying the dilation to a purified input gives a purified output.",
    "Purification versus ensemble decomposition: an ensemble lists pure states and probabilities; a purification hides the list inside entanglement. Measuring the reference in different bases produces the different ensembles.",
    "Minimal versus larger purifications: the minimal reference has dimension rank(ρ); larger references work too and are related to the minimal one by an isometry.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Standard construction", value: "|ψ⟩ = Σ √p_k |k⟩_A |k⟩_R" },
    { label: "Reference size", value: "At least rank(ρ_A)" },
    { label: "Uniqueness", value: "Unique up to a unitary on the reference" },
    { label: "Uhlmann", value: "F(ρ, σ) = max |⟨ψ_ρ|ψ_σ⟩|²" },
  ],
  article: [
    {
      h: "Building a purification",
      p: [
        "The recipe is short. Diagonalise ρ to get eigenvalues p_k and eigenvectors |k⟩. Pair each eigenvector with an orthonormal state |k⟩_R of a new system and weight the pair by √p_k. Tracing out R removes the cross terms, because the |k⟩_R are orthogonal, and leaves Σ p_k |k⟩⟨k| = ρ. The result is, by construction, already in Schmidt form, with Schmidt coefficients √p_k. So the entanglement entropy of the purification equals the von Neumann entropy of ρ.",
        "The recipe also works with any ensemble that produces ρ, not just the eigen-ensemble: pair each |φ_i⟩ with an orthonormal reference state and weight it by √q_i. Different ensembles give different purifications, but they differ only by a unitary acting on R. Conversely, if someone holding R measures it in a basis, the outcome selects one member of an ensemble for A. The choice of measurement on R chooses the ensemble.",
      ],
      formula: [
        "ρ_A = Σ_k p_k |k⟩⟨k|",
        "|ψ⟩_AR = Σ_k √p_k |k⟩_A |k⟩_R,   Tr_R |ψ⟩⟨ψ| = ρ_A",
        "|ψ′⟩_AR = (I ⊗ U_R)|ψ⟩_AR  is also a purification",
        "Uhlmann:  F(ρ, σ) = max_{purifications} |⟨ψ_ρ|ψ_σ⟩|² = (Tr|√ρ √σ|)²",
      ],
    },
    {
      h: "Why cryptographers like it",
      p: [
        "In a security proof for quantum key distribution, the worst case is that everything outside Alice and Bob's systems is held by the eavesdropper. If Alice and Bob's shared state is ρ_AB, the eavesdropper can be assumed to hold a purification of it, |ψ⟩_ABE. Because all purifications are related by unitaries on E, this assumption is fully general: whatever the eavesdropper actually holds can be obtained from the purification by an operation on E. The amount of information the eavesdropper can have then follows from the entropy of ρ_AB, which Alice and Bob can estimate from their own data.",
      ],
    },
    {
      h: "Purification and noise",
      p: [
        "A qubit that has decohered is, in the purification picture, a qubit entangled with its environment. The environment is too large and too uncontrolled to measure, so the qubit's state is the mixed reduced state. This does not mean the environment's state is literally a neat two-level reference: the physical environment is a huge system, and the purification is the minimal mathematical stand-in that reproduces the same statistics for the qubit. Error correction works within this picture: syndrome measurements transfer the entanglement with the environment onto ancilla qubits, which are then reset.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Purifying a diagonal state",
      setup: "Purify ρ = diag(0.75, 0.25) with a one-qubit reference.",
      steps: [
        "Eigenvalues 0.75 and 0.25, eigenvectors |0⟩ and |1⟩",
        "|ψ⟩ = √0.75 |0⟩|0⟩ + √0.25 |1⟩|1⟩ = 0.8660|00⟩ + 0.5|11⟩",
        "Tracing out the reference: 0.75|0⟩⟨0| + 0.25|1⟩⟨1| = ρ",
        "Entanglement entropy of |ψ⟩: −0.75 log₂ 0.75 − 0.25 log₂ 0.25 = 0.811 bits, equal to S(ρ)",
      ],
      result: "The purification is a partly entangled two-qubit state, with exactly as much entanglement as the mixed state has entropy. A CNOT after a rotation of the first qubit to cos θ|0⟩ + sin θ|1⟩ with cos² θ = 0.75 (θ = 30°) prepares it on hardware.",
    },
    {
      title: "Two purifications of the same state",
      setup: "ρ = 0.7|0⟩⟨0| + 0.3|+⟩⟨+| = [[0.85, 0.15], [0.15, 0.15]]. Build one purification from the ensemble and one from the eigenvectors.",
      steps: [
        "From the ensemble: √0.7|0⟩|0⟩ + √0.3|+⟩|1⟩ = 0.8367|00⟩ + 0.3873|01⟩ + 0.3873|11⟩",
        "From the eigen-decomposition: eigenvalues 0.8808 and 0.1192, eigenvectors (0.9796, 0.2011) and (0.2011, −0.9796)",
        "Both give ρ after tracing out the reference (checked numerically)",
        "Measuring the reference of the first in the Z basis gives |0⟩ (prob. 0.7) or |+⟩ (prob. 0.3) for the system",
      ],
      result: "The two purifications look different but are related by a unitary on the reference. Measuring the reference in different bases recovers different ensembles for the same ρ, which is the Hughston–Jozsa–Wootters result in action.",
    },
    {
      title: "Fidelity through purifications",
      setup: "Find the fidelity between ρ = diag(0.75, 0.25) and the maximally mixed state I/2, using Uhlmann's theorem.",
      steps: [
        "Purifications: |ψ_ρ⟩ = √0.75|00⟩ + √0.25|11⟩ and |ψ_σ⟩ = √0.5|00⟩ + √0.5|11⟩",
        "Overlap: √0.375 + √0.125 = 0.6124 + 0.3536 = 0.9659",
        "F = 0.9659² = 0.9330",
        "Direct formula (Tr√(√ρ σ √ρ))² gives the same 0.9330",
      ],
      result: "For commuting states the best purifications share the same reference basis, and the fidelity reduces to the classical Bhattacharyya overlap of the eigenvalues, squared. A purification-based argument also shows at once that fidelity cannot decrease under a channel.",
    },
  ],
  practice: [
    { q: "What is a purification of I/2?", a: "Any Bell state, for example (|00⟩ + |11⟩)/√2." },
    { q: "What reference dimension is needed to purify a rank-3 state?", a: "At least 3, so two qubits as reference." },
    { q: "Does a pure state need a purification?", a: "It is its own purification; the reference can be a fixed state |0⟩_R." },
    { q: "How are two purifications of the same ρ on the same reference related?", a: "By a unitary acting on the reference alone." },
    { q: "What is the entanglement entropy of a purification of ρ?", a: "S(ρ), the von Neumann entropy of the mixed state." },
  ],
  tryIt: [
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Lesson: density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    { label: "Dictionary: partial trace", href: "/dictionary/partial-trace" },
    { label: "Dictionary: quantum state fidelity", href: "/dictionary/quantum-state-fidelity" },
  ],
  sources: [
    { label: "J. L. Dodd and M. A. Nielsen, “A simple operational interpretation of the fidelity”, arXiv:quant-ph/0111053 (Physical Review A 66, 044301)", note: "Opened 12 Dec 2026. Uses the fidelity F(ρ, σ) = tr√(√ρ σ √ρ) (the square-root convention) and relies on Uhlmann's theorem, citing A. Uhlmann (Reports on Mathematical Physics 9, 273, 1976) and R. Jozsa (Journal of Modern Optics 41, 2315, 1994).", href: "https://www.arxiv.org/abs/quant-ph/0111053" },
    { label: "K. A. Kirkpatrick, “The Schrödinger–HJW theorem”, arXiv:quant-ph/0305068", note: "Opened 13 Dec 2026. Any two ensembles giving the same density matrix are related by a unitary on an ancilla that purifies it; the result goes back to Schrödinger (1936) and was rediscovered by Hughston, Jozsa and Wootters (1993).", href: "https://arxiv.org/abs/quant-ph/0305068" },
    { label: "P. W. Shor and J. Preskill, “Simple proof of security of the BB84 quantum key distribution protocol” (2000)", note: "", href: "/research/shor-preskill-bb84-security-proof-2000" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
