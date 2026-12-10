import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const blockEncoding: DictionaryTerm = {
  slug: "block-encoding",
  term: "Block Encoding",
  shortDefinition: "A way to put a matrix A that is not unitary into a quantum circuit: build a larger unitary U whose top-left block, with ancilla qubits in |0⟩, equals A/α for some scale factor α ≥ ‖A‖. Block-encodings are the common input format for qubitization, quantum signal processing and quantum singular value transformation.",
  category: "Complexity & Theory",
  definition: "Quantum gates are unitary, but the matrices that algorithms care about, such as a Hamiltonian, a data matrix or the inverse of a linear system, usually are not. A block-encoding gets around this by adding a few ancilla qubits. The circuit U acts on the ancillas and the system together. If the ancillas start in |0⟩ and are found in |0⟩ at the end, the system has been acted on by A/α. If the ancillas are found in any other state, the run is discarded or the result is amplified. The number α is the price: it must be at least the largest singular value of A, and the larger α is compared with what the input state actually feels, the lower the chance of success. Gilyén, Su, Low and Wiebe gave the standard definition in their 2018 paper on quantum singular value transformation, together with a toolbox: block-encodings of sums, products, sparse matrices, density operators and matrices stored in quantum data structures. Once a matrix is block-encoded, the same machinery can apply polynomials to it, simulate e^{−iAt}, invert it or project onto its eigenspaces, at a cost that depends on α.",
  technicalDefinition: "Gilyén, Su, Low and Wiebe (arXiv:1806.01838, Definition 43): for an s-qubit operator A, α, ε ∈ ℝ⁺ and a ∈ ℕ, an (s + a)-qubit unitary U is an (α, a, ε)-block-encoding of A if ‖A − α(⟨0|^{⊗a} ⊗ I)U(|0⟩^{⊗a} ⊗ I)‖ ≤ ε. Since ‖U‖ = 1, necessarily ‖A‖ ≤ α + ε. Closure properties in the same paper: if U is an (α, a, δ)-block-encoding of A and V a (β, b, ε)-block-encoding of B, then (I_b ⊗ U)(I_a ⊗ V) is an (αβ, a + b, αε + βδ)-block-encoding of AB (Lemma 53). Linear combinations Σ y_j A_j are block-encoded with a state-preparation pair (Lemma 52). An s_r-row-sparse, s_c-column-sparse matrix with entries bounded by 1 has a (√(s_r s_c), w + 3, ε)-block-encoding from sparse-access oracles (Lemma 48). A matrix stored in a quantum-accessible data structure has an (‖A‖_F, w + 2, ε)-block-encoding (Lemma 50). A density operator with a purification-preparing unitary has a (1, a + s, 0)-block-encoding (Lemma 45).",
  analogy: "A shop window built into a larger wall. You only see what passes through the window, scaled down to fit the frame. The rest of the wall, the other blocks of the unitary, is there to hold the window up; light that hits the wall instead is the failed runs.",
  useCases: [
    "Input format for qubitization-based Hamiltonian simulation and phase estimation",
    "Applying polynomials of a matrix with quantum singular value transformation",
    "Loading Hamiltonians written as weighted sums of Pauli strings via linear combination of unitaries",
    "Representing density matrices, sparse matrices and QRAM-stored data in one common format",
  ],
  relatedTerms: [
    { slug: "qubitization", term: "Qubitization" },
    { slug: "hamiltonian-simulation", term: "Hamiltonian Simulation" },
    { slug: "ancilla-qubit", term: "Ancilla Qubit" },
    { slug: "unitary-operator", term: "Unitary Operator" },
    { slug: "amplitude-amplification", term: "Amplitude Amplification" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "dequantization", term: "Dequantization" },
  ],
  misconceptions: [
    "A block-encoding does not apply A deterministically. It applies A/α only when the ancillas are measured in |0⟩; the success probability is ‖A|ψ⟩‖²/α², which can be boosted with amplitude amplification.",
    "The scale factor α is not a detail. The cost of every algorithm built on the block-encoding grows with α, so a block-encoding with a smaller α is a better one.",
    "Any matrix with ‖A‖ ≤ 1 can be block-encoded in principle (by the unitary dilation), but the question is whether the encoding circuit is efficient; that depends on the structure of A.",
    "Block-encodings of QRAM-stored matrices use α = ‖A‖_F, the Frobenius norm. That is the input model in which Chia et al. (arXiv:1910.06151) show quantum singular value transformation can be dequantized.",
  ],
  comparison: [
    "Block-encoding vs linear combination of unitaries: LCU is one recipe for building a block-encoding, from a weighted sum of easy unitaries; α is then the sum of absolute weights.",
    "Block-encoding vs oracle access to entries: a sparse-access oracle returns entries of A; Lemma 48 of Gilyén et al. converts it into a block-encoding with α = √(s_r s_c).",
    "Block-encoding vs amplitude encoding: amplitude encoding stores a vector in a state's amplitudes; a block-encoding stores a matrix in a block of a unitary.",
    "Exact vs approximate block-encoding: ε = 0 means the block equals A/α exactly; ε > 0 allows errors from rotation synthesis or truncated data.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Standard definition", value: "Gilyén, Su, Low, Wiebe, arXiv:1806.01838, Definition 43" },
    { label: "Parameters", value: "(α, a, ε): scale factor, number of ancillas, error" },
    { label: "Success probability", value: "‖A|ψ⟩‖²/α² for input |ψ⟩" },
    { label: "Product rule", value: "(αβ, a + b, αε + βδ) for AB, Lemma 53" },
    { label: "Sparse matrices", value: "α = √(s_r s_c), Lemma 48; QRAM data: α = ‖A‖_F, Lemma 50" },
  ],
  article: [
    {
      h: "Reading the definition",
      p: [
        "Write the unitary U in blocks according to the ancilla state. The block where ancillas go in as |0⟩ and come out as |0⟩ is (⟨0|^{⊗a} ⊗ I)U(|0⟩^{⊗a} ⊗ I). Definition 43 of Gilyén et al. asks that this block, multiplied by α, be within ε of A. So the circuit carries A/α in its top-left corner.",
        "Two consequences follow directly. First, ‖A/α‖ cannot exceed 1, because a block of a unitary has norm at most 1, hence α ≥ ‖A‖ − ε. Second, if the input is |0⟩^{⊗a}|ψ⟩, the output is |0⟩^{⊗a}(A/α)|ψ⟩ plus terms with ancillas orthogonal to |0⟩^{⊗a}. Measuring the ancillas and seeing all zeros happens with probability ‖A|ψ⟩‖²/α², and leaves the system in A|ψ⟩/‖A|ψ⟩‖.",
        "The paper notes that the definition covers rectangular matrices too: embed an n × m matrix in the top-left of a 2ˢ × 2ˢ matrix padded with zeros. Sums and products of such embeddings behave as expected, so nothing is lost by working with square blocks.",
      ],
      formula: [
        "U = [ A/α  · ;  ·  · ]  (ancillas in |0⟩ select the top-left block)",
        "‖A − α(⟨0|^{⊗a} ⊗ I) U (|0⟩^{⊗a} ⊗ I)‖ ≤ ε",
        "P(ancillas = 0) = ‖A|ψ⟩‖² / α²",
      ],
    },
    {
      h: "Ways to build one",
      p: [
        "Linear combination of unitaries is the most common route for physics. Write H = Σ_j w_j P_j with Pauli strings P_j and positive weights w_j (signs absorbed into P_j). A PREPARE circuit puts the ancilla register in Σ_j √(w_j/λ)|j⟩ with λ = Σ_j w_j, and a SELECT circuit applies P_j controlled on |j⟩. Then PREPARE† · SELECT · PREPARE is a (λ, ⌈log₂ L⌉, 0)-block-encoding of H for L terms. This is the construction used by Babbush et al. (arXiv:1805.03662) for chemistry, where λ is the sum of absolute Hamiltonian coefficients.",
        "For sparse matrices given by oracles that list the non-zero entries in each row and column, Lemma 48 builds a block-encoding with α = √(s_r s_c), one use of each index oracle and two uses of the entry oracle. For matrices stored in a quantum-accessible data structure, Lemma 50 gives α = ‖A‖_F. For a density operator ρ prepared as part of a pure state, Lemma 45 gives an exact block-encoding with α = 1 using two copies of the preparation circuit and a SWAP.",
        "Once you have block-encodings, you can combine them. Products multiply the scale factors and add the ancilla counts. Linear combinations use one more PREPARE–SELECT layer. Polynomials of A are applied by quantum singular value transformation, which interleaves the block-encoding with single-qubit rotations on one extra ancilla.",
      ],
      table: {
        head: ["Source of A", "Construction", "Scale factor α", "Reference"],
        rows: [
          ["Weighted sum of Paulis Σ w_j P_j", "PREPARE† · SELECT · PREPARE", "Σ |w_j|", "LCU; Babbush et al. 2018"],
          ["s_r × s_c sparse, |entries| ≤ 1", "Sparse-access oracles", "√(s_r s_c)", "Gilyén et al., Lemma 48"],
          ["Matrix in quantum data structure", "Tree-based state preparation", "‖A‖_F", "Gilyén et al., Lemma 50"],
          ["Density operator ρ", "Purification and SWAP", "1", "Gilyén et al., Lemma 45"],
          ["A unitary V", "V itself, no ancilla", "1", "Trivial (1, 0, 0) case"],
          ["Product AB", "Compose the two encodings", "αβ", "Gilyén et al., Lemma 53"],
        ],
        caption: "QuantumAtlas summary of constructions in Gilyén, Su, Low and Wiebe (arXiv:1806.01838) and Babbush et al. (arXiv:1805.03662).",
      },
    },
    {
      h: "Why α decides the cost",
      p: [
        "Algorithms built on block-encodings see the matrix A/α, not A. Qubitization simulates e^{−iHt} with O(αt + log(1/ε)) queries to the block-encoding, because it is really simulating H/α for time αt. Phase estimation through qubitization costs O(λ/ε) queries in Babbush et al., with λ playing the role of α.",
        "So two block-encodings of the same Hamiltonian can differ a great deal in cost. A sum of a thousand Pauli strings with weights that mostly cancel has a large λ even if ‖H‖ is small. Much of the work on chemistry resource estimates goes into rewriting H so that its λ is smaller. QuantumAtlas note: this summary of where cost comes from follows the complexity formulas in the papers cited here.",
        "The QRAM case is instructive. There α = ‖A‖_F, which for a full-rank matrix can be much larger than ‖A‖. Algorithms using this encoding are efficient only when A is close to low-rank, which is also exactly the regime where Chia et al. show a classical sampling algorithm keeps up.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Block-encoding H = 0.5Z + 0.3X with one ancilla",
      setup: "LCU construction. Weights w = (0.5, 0.3), λ = 0.8. PREPARE maps |0⟩ to √(0.5/0.8)|0⟩ + √(0.3/0.8)|1⟩ = 0.7906|0⟩ + 0.6124|1⟩. SELECT = |0⟩⟨0| ⊗ Z + |1⟩⟨1| ⊗ X. U = (PREPARE† ⊗ I) · SELECT · (PREPARE ⊗ I), a 4 × 4 matrix.",
      steps: [
        "NumPy check: U is unitary (U†U = I to machine precision).",
        "Top-left 2 × 2 block of U multiplied by λ = 0.8 gives [[0.5, 0.3], [0.3, −0.5]], which is exactly H.",
        "So U is a (0.8, 1, 0)-block-encoding of H. The norm ‖H‖ = √(0.5² + 0.3²) = 0.583 is below α = 0.8, as required.",
        "Input |ψ⟩ = |0⟩: H|0⟩ = (0.5, 0.3), with ‖H|0⟩‖² = 0.34.",
        "Success probability = 0.34/0.64 = 0.53125, which matches the simulated probability of finding the ancilla in |0⟩.",
      ],
      result: "One ancilla qubit is enough to encode H with α = 0.8; about half the runs succeed for this input. QuantumAtlas calculation.",
    },
    {
      title: "Unitary dilation of a non-symmetric matrix",
      setup: "A = [[0.6, 0.2], [0.1, 0.5]], with largest singular value ‖A‖ = 0.710. Form U = [[A, √(I − AA†)], [√(I − A†A), −A†]].",
      steps: [
        "Since ‖A‖ < 1, both I − AA† and I − A†A are positive, so their square roots exist.",
        "NumPy check: U is a 4 × 4 unitary.",
        "Its top-left block is A itself, so U is a (1, 1, 0)-block-encoding of A.",
        "This shows any matrix with ‖A‖ ≤ 1 can be block-encoded with one ancilla, in principle.",
        "The catch: for an n-qubit A, building U this way means computing matrix square roots of size 2ⁿ, which is exactly what we cannot do classically. Efficient block-encodings need structure such as sparsity or an LCU form.",
      ],
      result: "Existence is easy; efficiency is the real question. QuantumAtlas calculation.",
    },
    {
      title: "Product of two block-encodings",
      setup: "Use the (0.8, 1, 0)-block-encoding of H = 0.5Z + 0.3X from the first example twice to encode H².",
      steps: [
        "Lemma 53 (Gilyén et al.): the composed circuit is an (0.8 × 0.8, 1 + 1, 0) = (0.64, 2, 0)-block-encoding of H².",
        "H² = (0.5² + 0.3²)I = 0.34 I, since Z and X anticommute and their cross terms cancel.",
        "For input |0⟩: ‖H²|0⟩‖² = 0.34² = 0.1156.",
        "Success probability = 0.1156/0.64² = 0.1156/0.4096 = 0.282.",
        "Compare: encoding 0.34 I directly would need α = 0.34 at best, giving success probability 1. The product encoding pays for its generic construction with a larger α.",
      ],
      result: "Scale factors multiply under products, so success probability falls with each layer unless α is close to ‖A‖. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "A unitary U is a (2, 3, 0)-block-encoding of A. What is the largest possible ‖A‖?",
      a: "2. Since the block has norm at most 1, ‖A/2‖ ≤ 1.",
    },
    {
      q: "For H = 0.4X + 0.4Z encoded by LCU, what is α, and what is the success probability for input |0⟩?",
      a: "α = 0.8. H|0⟩ = (0.4, 0.4), ‖H|0⟩‖² = 0.32, so the probability is 0.32/0.64 = 0.5.",
    },
    {
      q: "Why is α = ‖A‖_F for a QRAM-stored matrix a problem for high-rank matrices?",
      a: "‖A‖_F can be up to √(rank) times ‖A‖. A large α makes every downstream algorithm slower, so the encoding is efficient only for near-low-rank matrices.",
    },
    {
      q: "What does Lemma 48 give for a 4-sparse matrix (4 non-zeros per row and column) with entries at most 1?",
      a: "A block-encoding with α = √(4 × 4) = 4.",
    },
    {
      q: "What block-encoding parameters does a plain unitary V have of itself?",
      a: "(1, 0, 0): scale factor 1, no ancillas, no error.",
    },
  ],
  tryIt: [
    { label: "Linear combination of unitaries (algorithm page)", href: "/algorithms/linear-combination-of-unitaries" },
    { label: "Quantum singular value transformation (algorithm page)", href: "/algorithms/quantum-singular-value-transformation" },
    { label: "Dictionary: qubitization", href: "/dictionary/qubitization" },
  ],
  sources: [
    {
      label: "Gilyén, Su, Low and Wiebe, Quantum singular value transformation and beyond, arXiv:1806.01838",
      note: "arXiv abstract page and PDF opened 9 December 2026. Definition 43 and Lemmas 45, 48, 50, 52 and 53, and the remark on rectangular matrices.",
      href: "https://arxiv.org/abs/1806.01838",
    },
    {
      label: "Babbush, Gidney, Berry, Wiebe, McClean, Paler, Fowler and Neven, Encoding electronic spectra in quantum circuits with linear T complexity, arXiv:1805.03662",
      note: "arXiv abstract page and PDF opened 9 December 2026. SELECT and PREPARE oracles, λ as the sum of absolute coefficients, O(λ/ε) phase estimation cost.",
      href: "https://arxiv.org/abs/1805.03662",
    },
    {
      label: "Low and Chuang, Hamiltonian simulation by qubitization, arXiv:1610.06546",
      note: "arXiv abstract page and PDF opened 9 December 2026. H as the projection of a unitary oracle onto a state |G⟩.",
      href: "https://arxiv.org/abs/1610.06546",
    },
    {
      label: "Chia, Gilyén, Li, Lin, Tang and Wang, Sampling-based sublinear low-rank matrix arithmetic framework, arXiv:1910.06151",
      note: "arXiv abstract page and PDF opened 9 December 2026. Dequantization of QSVT for QRAM-based block-encodings.",
      href: "https://arxiv.org/abs/1910.06151",
    },
    {
      label: "QuantumAtlas calculation",
      note: "LCU block-encoding of 0.5Z + 0.3X, unitary dilation of a 2 × 2 matrix, and the product example, computed with NumPy on 9 December 2026.",
    },
  ],
};
