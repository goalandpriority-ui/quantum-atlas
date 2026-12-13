import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const spectralTheorem: DictionaryTerm = {
  slug: "spectral-theorem",
  term: "Spectral Theorem",
  shortDefinition: "The result that every Hermitian or unitary (more generally, normal) matrix can be written as a sum of its eigenvalues times projectors onto perpendicular eigenvectors.",
  category: "Math Foundations",
  definition: "The spectral theorem says that the matrices quantum mechanics cares most about, observables and gates, can always be broken down into simple pieces: a set of perpendicular directions and a number for each direction. Along each direction the matrix just multiplies by its number. This is what guarantees that measurements have well-defined outcomes and that functions of operators, such as square roots of gates or time evolution, make sense.",
  technicalDefinition: "A matrix A is normal if A A† = A† A. The spectral theorem states that A is normal if and only if A = U D U† for a unitary U and a diagonal D; equivalently A = Σ_k λ_k P_k, where λ_k are the distinct eigenvalues and P_k are orthogonal projectors with P_k P_j = δ_kj P_k and Σ P_k = I. Hermitian matrices (real λ_k) and unitary matrices (|λ_k| = 1) are normal. For any function f, f(A) = Σ_k f(λ_k) P_k.",
  analogy: "Think of a graphic equaliser on a music system. Any setting can be described as a list of frequency bands and how much each is boosted. The bands do not interfere with one another. The spectral theorem says an observable or gate is just such a list: independent directions, each with its own multiplier.",
  useCases: [
    "Defining projective measurements of an observable from its eigenvalues and eigenprojectors",
    "Computing functions of operators, such as e^(−iHt), √X or log ρ",
    "Writing density matrices as mixtures of orthogonal pure states",
    "Explaining why phase estimation returns eigenvalues of a unitary",
  ],
  relatedTerms: [
    { slug: "eigenvalue", term: "Eigenvalue" },
    { slug: "eigenstate", term: "Eigenstate" },
    { slug: "hermitian-operator", term: "Hermitian Operator" },
    { slug: "unitary-operator", term: "Unitary Operator" },
    { slug: "projector", term: "Projector" },
    { slug: "matrix-exponential", term: "Matrix Exponential" },
  ],
  misconceptions: [
    "Not every matrix can be diagonalised. [[0, 1], [0, 0]] has only one eigenvector direction and no spectral decomposition; it is not normal.",
    "The eigenvectors are not unique when an eigenvalue repeats. The projector onto the whole eigenspace is unique, which is why the theorem is best stated with projectors.",
    "Diagonalising in some basis is not the same as diagonalising with a unitary. The spectral theorem promises orthonormal eigenvectors, which only normal matrices have.",
  ],
  comparison: [
      "Spectral decomposition versus singular value decomposition: the spectral form A = U D U† needs a normal matrix and uses one unitary; the SVD A = U Σ V† works for any matrix, rectangular included, and uses two. For Hermitian positive matrices they coincide.",
      "Diagonalisable versus unitarily diagonalisable: some non-normal matrices can be diagonalised with a non-unitary change of basis; the spectral theorem promises a unitary one, which keeps eigenvectors orthonormal and probabilities meaningful.",
      "Eigenvectors versus eigenprojectors: when an eigenvalue repeats, eigenvectors can be chosen in many ways, but the projector onto the eigenspace is unique; measurement outcomes correspond to the projectors.",
      "Spectral form versus Pauli form: a Hermitian operator can be given by its eigenvalues and projectors or by Pauli-string coefficients. The first is natural for measurement and functions; the second is natural for hardware, which measures Pauli strings."
  ],
  lastUpdated: "December 12, 2026",
  keyFacts: [
    { label: "Applies to", value: "Normal matrices (A A† = A† A), including Hermitian and unitary" },
    { label: "Form", value: "A = Σ λ_k P_k = U D U†" },
    { label: "Functions", value: "f(A) = Σ f(λ_k) P_k" },
    { label: "Measurement link", value: "Outcome λ_k with probability ⟨ψ|P_k|ψ⟩" },
  ],
  article: [
    {
      h: "What the theorem guarantees",
      p: [
        "Every observable in quantum mechanics is Hermitian, and every gate is unitary. The spectral theorem says both kinds of matrix have a complete set of orthonormal eigenvectors. Concretely, the matrix can be rewritten as a weighted sum of projectors, one for each distinct eigenvalue, and the projectors split the whole state space into perpendicular pieces. Inside each piece the operator acts as plain multiplication by its eigenvalue.",
        "This decomposition is the bridge from linear algebra to physics. For an observable A = Σ λ_k P_k, the projectors P_k are the measurement outcomes and the λ_k are the numbers the meter shows. For a unitary U = Σ e^(iφ_k) P_k, the angles φ_k are what phase estimation reads out. For a density matrix ρ = Σ p_k P_k, the eigenvalues are the probabilities of an equivalent mixture of orthogonal states, and the von Neumann entropy is computed from them.",
      ],
      formula: [
        "A = Σ_k λ_k P_k,   P_k P_j = δ_kj P_k,   Σ_k P_k = I",
        "A = U D U†,   columns of U = orthonormal eigenvectors",
        "f(A) = Σ_k f(λ_k) P_k",
        "normal:  A A† = A† A",
      ],
    },
    {
      h: "Functions of operators",
      p: [
        "Because the projectors do not interact, applying a function to an operator reduces to applying it to each eigenvalue. Time evolution e^(−iHt), square roots of gates such as √X and √SWAP, the logarithm used in relative entropy, and the inverse used in linear-system algorithms are all defined this way. In software, the same idea is how small matrices are exponentiated exactly: diagonalise, apply the function to the diagonal, transform back. The cost is the diagonalisation, which grows as the cube of the matrix size, so for n qubits about 8ⁿ operations.",
      ],
    },
    {
      h: "Which matrices qualify",
      table: {
        head: ["Matrix", "Normal?", "Spectral decomposition"],
        rows: [
          ["Hermitian (observables, Hamiltonians)", "Yes", "Real eigenvalues, orthogonal projectors"],
          ["Unitary (gates)", "Yes", "Eigenvalues on the unit circle"],
          ["Density matrices", "Yes", "Eigenvalues ≥ 0 summing to 1"],
          ["Projectors", "Yes", "Eigenvalues 0 and 1"],
          ["[[1, 1], [0, 1]] or [[0, 1], [0, 0]]", "No", "None with orthogonal eigenvectors"],
        ],
      },
    },
    {"h": "Eigenvalues of a density matrix", "p": ["A density matrix is Hermitian with non-negative eigenvalues that sum to 1, so its spectral decomposition reads ρ = Σ p_k |v_k⟩⟨v_k|: a mixture of orthogonal pure states with probabilities p_k. The eigenvalues alone fix the purity Tr(ρ²) = Σ p_k² and the von Neumann entropy S = −Σ p_k log₂ p_k, both basis-independent measures of how mixed the state is.", "This is also how mixed states are simulated and compared: diagonalise ρ, then work with its eigenvalues. Two density matrices with the same eigenvalues differ only by a unitary rotation, so they are equally pure and equally entropic, even if one looks diagonal and the other does not."]},
  ],
  workedExamples: [
    {
      title: "Spectral decomposition of the Hadamard gate",
      setup: "H = (1/√2)[[1, 1], [1, −1]] is Hermitian and unitary.",
      steps: [
        "Eigenvalues: +1 and −1 (H² = I)",
        "Projector for +1: P₊ ≈ [[0.854, 0.354], [0.354, 0.146]]; for −1: P₋ = I − P₊",
        "H = P₊ − P₋",
      ],
      result: "The +1 eigenvector points halfway between the Z and X axes on the Bloch sphere (22.5° from |0⟩ in state space). The Hadamard is a 180° rotation about that axis, which the decomposition makes visible.",
    },
    {
      title: "A square root of X",
      setup: "X = P₊ − P₋, with P₊ = |+⟩⟨+| and P₋ = |−⟩⟨−|. Define √X = √1 · P₊ + √(−1) · P₋ = P₊ + iP₋.",
      steps: [
        "P₊ = ½[[1, 1], [1, 1]], P₋ = ½[[1, −1], [−1, 1]]",
        "√X = ½[[1 + i, 1 − i], [1 − i, 1 + i]]",
        "Check in NumPy: (√X)² = X",
      ],
      result: "This is the √X gate native to several superconducting processors. Choosing −1 or −i for the square roots gives other valid square roots, differing by phases.",
    },
    {
      title: "A matrix with no spectral decomposition",
      setup: "N = [[0, 1], [0, 0]].",
      steps: [
        "N N† = [[1, 0], [0, 0]] but N† N = [[0, 0], [0, 1]], so N is not normal",
        "Its only eigenvalue is 0, with only one eigenvector direction, |0⟩",
        "N² = 0 even though N ≠ 0",
      ],
      result: "Such matrices appear as pieces of physical operators (this one is |0⟩⟨1|, a lowering operator), but never as observables or gates. The spectral theorem is what rules them out of those roles.",
    },
    {"title": "Entropy from a spectral decomposition", "setup": "ρ = [[0.6, 0.2], [0.2, 0.4]].", "steps": ["Eigenvalues: 0.5 ± √(0.1² + 0.2²) = 0.5 ± 0.224, so about 0.724 and 0.276", "Purity: 0.724² + 0.276² = 0.60", "Entropy: −0.724 log₂ 0.724 − 0.276 log₂ 0.276 ≈ 0.85 bits"], "result": "The diagonal entries 0.6 and 0.4 are not the eigenvalues; the off-diagonal coherence pulls them apart. Entropies and purities must be computed from the eigenvalues, not the diagonal."},
  ],
  practice: [
    { q: "Which matrices does the spectral theorem apply to?", a: "Normal matrices, those with A A† = A† A, including Hermitian and unitary ones." },
    { q: "Write Z in spectral form.", a: "Z = |0⟩⟨0| − |1⟩⟨1|." },
    { q: "If ρ has eigenvalues 0.9 and 0.1, what is its purity?", a: "0.81 + 0.01 = 0.82." },
    { q: "How is e^(−iHt) computed from the spectral form of H?", a: "Σ_k e^(−iE_k t) P_k." },
    { q: "Is the eigenvector for a repeated eigenvalue unique?", a: "No, but the projector onto its eigenspace is." },
  ],
  tryIt: [
    { label: "Lesson: linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Dictionary: eigenvalue", href: "/dictionary/eigenvalue" },
    { label: "Dictionary: projector", href: "/dictionary/projector" },
    { label: "Dictionary: Hermitian operator", href: "/dictionary/hermitian-operator" },
  ],
  sources: [
    { label: "S. Axler, Linear Algebra Done Right, fourth edition (Springer, 2024; open access)", note: "Opened 12 Dec 2026. The book's site describes it as open access under a Creative Commons licence and says its treatment of inner product spaces leads to the finite-dimensional spectral theorem and its consequences, such as the singular value decomposition.", href: "https://linear.axler.net/" },
    { label: "R. de Wolf, “Quantum Computing: Lecture Notes”, arXiv:1907.09415", note: "Opened 12 Dec 2026. Section 1.2.2: an observable M = Σ λᵢPᵢ is a Hermitian matrix; outcome λᵢ has probability ‖Pᵢ|φ⟩‖², and the expected value is Tr(M|φ⟩⟨φ|).", href: "https://arxiv.org/abs/1907.09415" },
    { label: "LAPACK Users' Guide, “Eigenvalue Problems” (section 3.4.3)", note: "Opened 12 Dec 2026. Reducing a dense symmetric matrix to tridiagonal form with xSYTRD costs (4/3)n³ + O(n²) flops; eigenvalues of the tridiagonal matrix alone then cost O(n²) more.", href: "https://netlib.org/lapack/lug/node70.html" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
