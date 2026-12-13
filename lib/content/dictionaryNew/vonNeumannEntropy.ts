import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const vonNeumannEntropy: DictionaryTerm = {
  slug: "von-neumann-entropy",
  term: "Von Neumann Entropy",
  shortDefinition: "S(ρ) = −Tr(ρ log₂ ρ), the quantum version of Shannon entropy: zero for pure states, log₂ d for the maximally mixed state, and the standard measure of entanglement for pure two-part states.",
  category: "Math Foundations",
  definition: "Von Neumann entropy measures how much uncertainty a quantum state contains, in bits. It is computed from the eigenvalues of the density matrix exactly as Shannon entropy is computed from a probability distribution. A pure state has zero entropy; a maximally mixed qubit has one bit. The same number answers several practical questions: how many qubits are needed to store a source of quantum states, how entangled a pure state of two systems is, and how much information a system shares with its surroundings.",
  technicalDefinition: "S(ρ) = −Tr(ρ log₂ ρ) = −Σ_i λ_i log₂ λ_i, with 0 log 0 = 0, where λ_i are the eigenvalues of ρ. Properties: 0 ≤ S ≤ log₂ d; S is invariant under unitaries; S is concave; it is subadditive, S(AB) ≤ S(A) + S(B), and satisfies strong subadditivity, S(ABC) + S(B) ≤ S(AB) + S(BC). For a pure state of AB, S(A) = S(B), the entanglement entropy. The conditional entropy S(A|B) = S(AB) − S(B) can be negative, which never happens classically. Schumacher's theorem: n copies of a source with density matrix ρ can be compressed into about nS(ρ) qubits with vanishing error as n grows.",
  analogy: "Shannon entropy counts how many yes/no questions you need, on average, to identify a message. Von Neumann entropy does the same for quantum states, but you are allowed to choose the best basis to ask in. The basis that diagonalises ρ is the best one, so the eigenvalues decide the answer.",
  useCases: [
    "Measuring entanglement of pure bipartite states (entanglement entropy)",
    "Setting the limit for quantum data compression (Schumacher compression)",
    "Studying entanglement growth and area laws in many-body physics and tensor networks",
    "Defining quantum mutual information and channel capacities",
  ],
  relatedTerms: [
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "purity", term: "Purity" },
    { slug: "schmidt-decomposition", term: "Schmidt Decomposition" },
    { slug: "entanglement", term: "Entanglement" },
    { slug: "partial-trace", term: "Partial Trace" },
    { slug: "mixed-state", term: "Mixed State" },
  ],
  misconceptions: [
    "The entropy is not computed from the diagonal entries of ρ in an arbitrary basis. The diagonal gives a Shannon entropy that is at least as large as S, and usually larger.",
    "Entanglement entropy measures entanglement only for pure global states. For a mixed global state, S(A) > 0 can come from classical noise.",
    "Negative conditional entropy is not a mistake. S(A|B) = −1 for a Bell pair, and it has an operational meaning: Alice can transfer her state to Bob and gain one bit of entanglement in the process (state merging).",
  ],
  comparison: [
    "Von Neumann versus Shannon entropy: Shannon entropy belongs to a probability distribution; von Neumann entropy belongs to a density matrix and equals the Shannon entropy of its eigenvalues. Measuring ρ in any basis gives a distribution whose Shannon entropy is at least S(ρ).",
    "Von Neumann entropy versus purity: purity is related to the 2-Rényi entropy, S₂ = −log₂ Tr(ρ²) ≤ S. Purity is easier to measure; von Neumann entropy has the operational meanings (compression, merging).",
    "Entanglement entropy versus concurrence: for two qubits in a pure state both measure entanglement and each determines the other. Concurrence extends neatly to mixed two-qubit states; entanglement entropy does not, without an extra optimisation.",
    "Thermodynamic versus von Neumann entropy: for a thermal state, the thermodynamic entropy is k_B ln 2 times S. For a non-equilibrium state, S remains defined while thermodynamic entropy in the usual sense may not be.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Formula", value: "S(ρ) = −Σ λ_i log₂ λ_i" },
    { label: "Range", value: "0 to log₂ d bits" },
    { label: "Pure bipartite state", value: "S(A) = S(B)" },
    { label: "Bell pair", value: "S(A) = 1 bit, S(A|B) = −1 bit" },
  ],
  article: [
    {
      h: "From eigenvalues to bits",
      p: [
        "To compute S, diagonalise ρ and treat its eigenvalues as a probability distribution. For diag(0.9, 0.1), the entropy is −0.9 log₂ 0.9 − 0.1 log₂ 0.1 = 0.469 bits. For a pure state the only non-zero eigenvalue is 1, and log 1 = 0, so S = 0. For I/d every eigenvalue is 1/d and S = log₂ d: one bit per qubit for a maximally mixed register.",
        "The basis matters for the intermediate steps but not for the answer. If ρ is not diagonal, its diagonal entries in the computational basis give a Shannon entropy H that is never smaller than S. Measuring in the eigenbasis of ρ is the least random measurement one can make on it, and its randomness is exactly S.",
      ],
      formula: [
        "S(ρ) = −Tr(ρ log₂ ρ) = −Σ_i λ_i log₂ λ_i",
        "0 ≤ S(ρ) ≤ log₂ d",
        "S(AB) ≤ S(A) + S(B)          (subadditivity)",
        "|ψ⟩_AB pure  ⇒  S(A) = S(B) = −Σ_k λ_k² log₂ λ_k²  (Schmidt coefficients λ_k)",
        "I(A:B) = S(A) + S(B) − S(AB)   (mutual information)",
      ],
    },
    {
      h: "Entanglement entropy",
      p: [
        "When two systems share a pure state, all the uncertainty in each part comes from entanglement, and the entropy of either part is the standard measure of how entangled they are. One Bell pair has entanglement entropy 1. A state with Schmidt coefficients λ_k has entanglement entropy equal to the Shannon entropy of λ_k², and it gives the number of Bell pairs that can be distilled from many copies of the state using local operations and classical communication.",
        "In many-body physics, the entropy of a region measures how much entanglement crosses its boundary. Ground states of gapped one-dimensional systems obey an area law: the entropy stays bounded as the region grows. This is why matrix product states, which can only hold a limited amount of entanglement across each cut, simulate such systems efficiently. Random circuits, by contrast, quickly produce volume-law entropy, which is one reason they are hard to simulate classically.",
      ],
    },
    {
      h: "When entropy goes negative",
      p: [
        "Classically, knowing two variables can never be less uncertain than knowing one of them, so conditional entropy H(A|B) is never negative. Quantum mechanically, S(AB) can be smaller than S(B). For a Bell pair, S(AB) = 0 and S(B) = 1, so S(A|B) = −1. The pair as a whole is perfectly known while each part is maximally random. Negative conditional entropy is a sufficient sign of entanglement, and in the state-merging protocol it counts entanglement that is gained rather than spent.",
      ],
    },
    {
      h: "Entropy of some standard states",
      table: {
        head: ["State", "Entropy S (bits)", "Notes"],
        rows: [
          ["Any pure state", "0", ""],
          ["diag(0.9, 0.1)", "0.469", "A 10% error mixture"],
          ["Maximally mixed qubit I/2", "1", "Also one half of a Bell pair"],
          ["One qubit of (|00⟩ + |01⟩ + |10⟩)/√3", "0.550", "Partly entangled pair"],
          ["One qubit of a 3-qubit GHZ state", "1", "Reduced state is diag(½, ½)"],
          ["n-qubit maximally mixed I/2ⁿ", "n", ""],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Entropy versus the diagonal’s Shannon entropy",
      setup: "ρ = [[0.85, 0.15], [0.15, 0.15]], the state of a source emitting |0⟩ with probability 0.7 and |+⟩ with probability 0.3.",
      steps: [
        "Eigenvalues: 0.8808 and 0.1192",
        "S = −0.8808 log₂ 0.8808 − 0.1192 log₂ 0.1192 = 0.527 bits",
        "Diagonal in the Z basis: (0.85, 0.15), Shannon entropy 0.610 bits",
        "Ensemble labels (0.7, 0.3): Shannon entropy 0.881 bits",
      ],
      result: "Three different numbers: 0.881 bits for the preparation labels, 0.610 for a Z measurement, and 0.527 for the state itself. The non-orthogonal states |0⟩ and |+⟩ overlap, so the source carries less uncertainty than its labels suggest, and S is the smallest of the three.",
    },
    {
      title: "How many qubits does a source need?",
      setup: "A source emits 1,000 qubits, each in state diag(0.9, 0.1) independently. How many qubits are needed to store the batch faithfully?",
      steps: [
        "S = 0.469 bits per qubit",
        "Schumacher compression: about 1000 × 0.469 ≈ 469 qubits",
        "Compression is into the “typical subspace”, spanned by basis strings with about 100 ones",
      ],
      result: "Roughly 470 qubits instead of 1,000, with error that goes to zero as the batch grows. A pure-state source (S = 0) could, in the limit, be compressed to almost nothing, since nothing about it is uncertain.",
    },
    {
      title: "Mutual information and conditional entropy of a Bell pair",
      setup: "Alice and Bob share (|00⟩ + |11⟩)/√2.",
      steps: [
        "S(AB) = 0 since the pair is pure",
        "S(A) = S(B) = 1 since each half is I/2",
        "Mutual information I(A:B) = 1 + 1 − 0 = 2 bits",
        "Conditional entropy S(A|B) = 0 − 1 = −1 bit",
      ],
      result: "Two bits of mutual information is twice the classical maximum for two bits, and it matches superdense coding, where one qubit of a Bell pair carries two classical bits. The negative conditional entropy shows the state is entangled.",
    },
  ],
  practice: [
    { q: "What is S for diag(0.5, 0.25, 0.25)?", a: "0.5 + 0.5 + 0.5 = 1.5 bits." },
    { q: "Can S(ρ) exceed n bits for n qubits?", a: "No. log₂ 2ⁿ = n is the maximum." },
    { q: "A pure 2-qubit state has S(A) = 0. What does this say?", a: "It is a product state: no entanglement." },
    { q: "Which is larger for a non-diagonal ρ: S(ρ) or the Shannon entropy of its diagonal?", a: "The Shannon entropy of the diagonal (or equal, if ρ is diagonal)." },
    { q: "What is S(A|B) for a product of two pure states?", a: "0 − 0 = 0." },
  ],
  tryIt: [
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Lesson: entanglement", href: "/learn/entanglement" },
    { label: "Dictionary: entanglement", href: "/dictionary/entanglement" },
    { label: "Dictionary: partial trace", href: "/dictionary/partial-trace" },
  ],
  sources: [
    { label: "E. Witten, “A mini-introduction to information theory”, arXiv:1805.11965 (DOI 10.1007/s40766-020-00004-5)", note: "Opened 13 Dec 2026. Short introduction to classical Shannon entropy and quantum von Neumann entropy, with relative entropy, conditional entropy and mutual information.", href: "https://arxiv.org/abs/1805.11965" },
    { label: "M. Horodecki, J. Oppenheim and A. Winter, “Quantum information can be negative”, arXiv:quant-ph/0505062 (Nature, DOI 10.1038/nature03909)", note: "Opened 13 Dec 2026. The quantum communication needed to merge a shared state onto one party equals the conditional entropy, which can be negative; a negative value leaves the parties with entanglement for later use (quantum state merging).", href: "https://arxiv.org/abs/quant-ph/0505062" },
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Density matrix basics”", note: "Opened 11 Dec 2026. Diagonal entries are the probabilities of a standard basis measurement; off-diagonal entries describe superposition and relative phase; pure states are ρ = |ψ⟩⟨ψ|.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/density-matrix-basics" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
