import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const schmidtDecomposition: DictionaryTerm = {
  slug: "schmidt-decomposition",
  term: "Schmidt Decomposition",
  shortDefinition: "A way of writing any pure state of two systems as Σ λ_k |a_k⟩|b_k⟩ with orthonormal |a_k⟩, |b_k⟩ and non-negative λ_k; the λ_k fully describe the entanglement between the two parts.",
  category: "Math Foundations",
  definition: "The Schmidt decomposition rewrites a pure state of two systems in the simplest possible form: a single sum in which each term pairs one basis state of the first system with one basis state of the second, and no cross terms appear. The weights in that sum, the Schmidt coefficients, contain everything about the entanglement between the two parts. One non-zero coefficient means a product state; several equal coefficients mean maximal entanglement. Computing the decomposition is the same as computing a singular value decomposition, so it is easy to do numerically.",
  technicalDefinition: "For a unit vector |ψ⟩ ∈ H_A ⊗ H_B, there exist orthonormal sets {|a_k⟩} ⊂ H_A, {|b_k⟩} ⊂ H_B and real λ_k > 0 with Σ λ_k² = 1 such that |ψ⟩ = Σ_{k=1}^{r} λ_k |a_k⟩|b_k⟩. The Schmidt rank r ≤ min(d_A, d_B). Writing |ψ⟩ = Σ_ij C_ij |i⟩|j⟩, the λ_k are the singular values of the d_A × d_B coefficient matrix C, and |a_k⟩, |b_k⟩ come from its left and right singular vectors. The reduced states are ρ_A = Σ λ_k² |a_k⟩⟨a_k| and ρ_B = Σ λ_k² |b_k⟩⟨b_k|, so they have the same non-zero spectrum, and the entanglement entropy is −Σ λ_k² log₂ λ_k². For two qubits, the concurrence is 2λ₁λ₂ = 2|det C|.",
  analogy: "Imagine two dancers whose movements are linked. Described from the audience, the routine looks complicated, with each move of one partner related to several moves of the other. The Schmidt decomposition finds the pair of viewpoints from which the routine is simple: each move of one dancer is matched with exactly one move of the other, with a weight saying how often that pairing happens.",
  useCases: [
    "Deciding whether a pure two-part state is entangled, and by how much",
    "Computing entanglement entropy and concurrence",
    "Truncating matrix product states and other tensor networks",
    "Building purifications and proving results about reduced density matrices",
  ],
  relatedTerms: [
    { slug: "entanglement", term: "Entanglement" },
    { slug: "von-neumann-entropy", term: "Von Neumann Entropy" },
    { slug: "partial-trace", term: "Partial Trace" },
    { slug: "tensor-product", term: "Tensor Product" },
    { slug: "purification", term: "Purification" },
    { slug: "bell-state", term: "Bell State" },
  ],
  misconceptions: [
    "Counting terms in the computational basis does not measure entanglement. (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2 has four terms and is a product state; (|00⟩ + |11⟩)/√2 has two and is maximally entangled.",
    "There is no Schmidt decomposition for three or more parties in general. A state of three qubits usually cannot be written as Σ λ_k |a_k⟩|b_k⟩|c_k⟩ with orthonormal sets.",
    "The Schmidt decomposition is for pure states. A mixed state of two systems has an operator version, but it does not directly measure entanglement.",
  ],
  comparison: [
    "Schmidt decomposition versus SVD: they are the same calculation. The SVD is the matrix statement; the Schmidt form reads the matrix as a two-party state.",
    "Schmidt decomposition versus spectral decomposition of ρ_A: the squared Schmidt coefficients are the eigenvalues of ρ_A, and the |a_k⟩ are its eigenvectors. The Schmidt form also gives the partner states |b_k⟩.",
    "Schmidt rank versus tensor rank: for two parties they coincide with the matrix rank of C. For three or more parties the tensor rank is defined differently and is much harder to compute.",
    "Product state versus entangled state: Schmidt rank 1 means product; rank 2 or more means entangled. This test is exact for pure states.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Form", value: "|ψ⟩ = Σ λ_k |a_k⟩|b_k⟩" },
    { label: "How to compute", value: "Singular values of the coefficient matrix C" },
    { label: "Schmidt rank", value: "≤ min(d_A, d_B)" },
    { label: "Entanglement entropy", value: "−Σ λ_k² log₂ λ_k²" },
  ],
  article: [
    {
      h: "From amplitudes to a matrix",
      p: [
        "Write a two-qubit state as a 2 × 2 table of amplitudes: the row is the first qubit's bit, the column the second's. For (|00⟩ + |11⟩)/√2 the table is diag(1/√2, 1/√2); for a product state |a⟩|b⟩ it is the outer product of the two vectors, which has rank 1. Local unitaries on A and B act on this table as U_A C U_Bᵀ, which changes the rows and columns but not the singular values. So the singular values are exactly the features of the state that local operations cannot alter, and they are the Schmidt coefficients.",
        "The same picture works for any split of any number of qubits. Group the qubits of part A into a row index and those of part B into a column index; the resulting matrix has 2^(n_A) rows and 2^(n_B) columns, and its singular values are the Schmidt coefficients across that cut.",
      ],
      formula: [
        "|ψ⟩ = Σ_ij C_ij |i⟩_A |j⟩_B",
        "C = U Σ V†   (singular value decomposition)",
        "|ψ⟩ = Σ_k λ_k |a_k⟩|b_k⟩,   |a_k⟩ = U|k⟩,   |b_k⟩ = V*|k⟩",
        "ρ_A = C C†,   eigenvalues λ_k²",
        "two qubits:  concurrence = 2λ₁λ₂ = 2|det C|",
      ],
    },
    {
      h: "Schmidt coefficients and tensor networks",
      p: [
        "A matrix product state stores an n-qubit state as a chain of small tensors. The size of the bond between two tensors, the bond dimension χ, must be at least the Schmidt rank across that cut for the representation to be exact. For a 20-qubit state cut in the middle, the Schmidt rank can be as large as 2¹⁰ = 1,024. Simulators keep only the χ largest Schmidt coefficients at each cut and discard the rest. The overlap of the truncated state with the original is the sum of the kept λ_k², so the discarded weight is a direct, computable error.",
        "This is why low-entanglement states are cheap to simulate: if a few Schmidt coefficients carry almost all the weight at every cut, a small χ suffices. Circuits that generate high entanglement across many cuts quickly need χ close to the maximum, and tensor-network simulation loses its advantage.",
      ],
    },
    {
      h: "Reading entanglement from the coefficients",
      table: {
        head: ["Schmidt coefficients λ_k² (two qubits)", "Entanglement entropy", "Concurrence", "Verdict"],
        rows: [
          ["(1, 0)", "0", "0", "Product state"],
          ["(0.9, 0.1)", "0.469", "0.6", "Weakly entangled"],
          ["(0.8202, 0.1798)", "0.680", "0.768", "Moderately entangled"],
          ["(0.5, 0.5)", "1", "1", "Maximally entangled (Bell state)"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Four terms, maximally entangled",
      setup: "Find the Schmidt coefficients of |ψ⟩ = (|00⟩ + |01⟩ + |10⟩ − |11⟩)/2.",
      steps: [
        "Coefficient matrix C = ½[[1, 1], [1, −1]], which is the Hadamard matrix divided by √2",
        "Its singular values are 1/√2 and 1/√2",
        "Schmidt coefficients squared: 0.5 and 0.5",
        "Entanglement entropy: 1 bit",
      ],
      result: "Despite having four equally weighted terms, this is a maximally entangled state: it is a Bell state with a Hadamard applied to one qubit. Changing the − to + would give rank 1 and a product state, so a single sign decides between none and maximal entanglement.",
    },
    {
      title: "Decomposing an uneven state",
      setup: "|ψ⟩ = 0.6|00⟩ + 0.48|10⟩ + 0.64|11⟩. Find its Schmidt coefficients, entropy and concurrence.",
      steps: [
        "Check normalisation: 0.36 + 0.2304 + 0.4096 = 1",
        "C = [[0.6, 0], [0.48, 0.64]], det C = 0.384",
        "Singular values: λ₁ = 0.9057, λ₂ = 0.4240; squares 0.8202 and 0.1798",
        "Entropy: −0.8202 log₂ 0.8202 − 0.1798 log₂ 0.1798 = 0.680 bits",
        "Concurrence: 2 × 0.384 = 0.768, which equals 2λ₁λ₂",
      ],
      result: "The state is entangled but well short of maximal. Its entanglement entropy of 0.68 means that, from many copies, about 68 Bell pairs per 100 copies can be distilled with local operations and classical communication.",
    },
    {
      title: "Truncating to a smaller bond dimension",
      setup: "A state across some cut has Schmidt coefficients squared (0.70, 0.20, 0.07, 0.03). A simulator keeps only χ = 2.",
      steps: [
        "Kept weight: 0.70 + 0.20 = 0.90",
        "Discarded weight: 0.07 + 0.03 = 0.10",
        "Overlap of the renormalised truncated state with the original: |⟨ψ|ψ_χ⟩|² = 0.90",
        "With χ = 3: kept weight 0.97, fidelity 0.97",
      ],
      result: "Each truncation costs a fidelity equal to the kept weight. Over many cuts and many time steps these losses multiply, which is why tensor-network simulations of hard circuits report a falling estimated fidelity as they run.",
    },
    {
      "title": "A qubit and a qutrit",
      "setup": "System A is a qubit and system B a three-level qutrit, in the state (|0⟩|0⟩ + |0⟩|1⟩ + |1⟩|2⟩)/√3.",
      "steps": [
        "Coefficient matrix C (2 rows, 3 columns) = (1/√3) × [[1, 1, 0], [0, 0, 1]]",
        "Singular values: √(2/3) = 0.8165 and √(1/3) = 0.5774; a third is impossible, since C has only 2 rows",
        "Schmidt form: 0.8165 |0⟩ (|0⟩ + |1⟩)/√2 + 0.5774 |1⟩|2⟩",
        "Entanglement entropy: −(2/3) log₂(2/3) − (1/3) log₂(1/3) = 0.918 bits"
      ],
      "result": "The qutrit has three levels, but only two of them are ever paired with the qubit: the Schmidt rank is limited by the smaller system. The partner state (|0⟩ + |1⟩)/√2 of the qutrit is a superposition, which the plain amplitude list did not show."
    },
  ],
  practice: [
    { q: "What is the Schmidt rank of |0⟩|+⟩?", a: "1: it is a product state." },
    { q: "Maximum Schmidt rank of a qubit and a qutrit?", a: "2, the smaller dimension." },
    { q: "Concurrence of cos θ|00⟩ + sin θ|11⟩?", a: "2 cos θ sin θ = sin 2θ." },
    { q: "For a pure state, if ρ_A has eigenvalues (0.75, 0.25), what are the eigenvalues of ρ_B?", a: "The same: 0.75 and 0.25 (plus zeros if B is larger)." },
    { q: "Do local unitaries change the Schmidt coefficients?", a: "No. They change the Schmidt bases only." },
  ],
  tryIt: [
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Entanglement Visualizer", href: "/entanglement-visualizer" },
    { label: "Lesson: multi-qubit systems and tensor products", href: "/learn/multi-qubit-systems-tensor-products" },
    { label: "Dictionary: tensor product", href: "/dictionary/tensor-product" },
    { label: "Dictionary: entanglement", href: "/dictionary/entanglement" },
  ],
  sources: [
    { label: "O. Gühne and G. Tóth, “Entanglement detection”, arXiv:0811.2803 (Physics Reports 474, 1, 2009)", note: "Opened 13 Dec 2026. Section 2.1, Lemma 2, Eq. (3): any bipartite pure state is Σ λₖ |αₖβₖ⟩ with orthonormal local bases and positive coefficients, which are the square roots of the eigenvalues of CC†; the number of terms is the Schmidt rank, and product states have Schmidt rank one.", href: "https://arxiv.org/abs/0811.2803" },
    { label: "K. A. Kirkpatrick, “The Schrödinger–HJW theorem”, arXiv:quant-ph/0305068", note: "Opened 13 Dec 2026. Any two ensembles giving the same density matrix are related by a unitary on an ancilla that purifies it; the result goes back to Schrödinger (1936) and was rediscovered by Hughston, Jozsa and Wootters (1993).", href: "https://arxiv.org/abs/quant-ph/0305068" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
