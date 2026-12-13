import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const outerProduct: DictionaryTerm = {
  slug: "outer-product",
  term: "Outer Product",
  shortDefinition: "The operator |a⟩⟨b| formed from a ket and a bra; it maps |b⟩ to |a⟩, and sums of outer products build every gate, projector and density matrix.",
  category: "Math Foundations",
  definition: "An outer product combines a ket and a bra in the order |a⟩⟨b|, which gives a matrix rather than a number. Acting on a state, it measures how much of |b⟩ the state contains and returns that much of |a⟩. Outer products are the building blocks for writing operators in quantum computing: gates, measurement projectors and density matrices are all sums of them.",
  technicalDefinition: "For vectors a and b with N components, |a⟩⟨b| is the N × N matrix with entries a_i b_j*. It acts as (|a⟩⟨b|)|c⟩ = ⟨b|c⟩|a⟩. Every outer product of non-zero vectors has rank 1. Any operator can be written as A = Σ_ij A_ij |i⟩⟨j| in an orthonormal basis, and the identity is Σ_k |k⟩⟨k| (completeness). The adjoint is (|a⟩⟨b|)† = |b⟩⟨a|, and Tr(|a⟩⟨b|) = ⟨b|a⟩.",
  analogy: "An outer product is a one-line instruction for a sorting machine: look for items of type b, and for every one you find, put out the same amount of type a. A general operator is a list of such instructions, one for each pair of types.",
  useCases: [
    "Writing density matrices, ρ = Σ p_k |ψ_k⟩⟨ψ_k|",
    "Writing measurement projectors, P = |k⟩⟨k|",
    "Expressing gates and controlled gates compactly without full matrices",
    "Changing basis by inserting the identity Σ |k⟩⟨k|",
  ],
  relatedTerms: [
    { slug: "dirac-notation", term: "Dirac Notation" },
    { slug: "inner-product", term: "Inner Product" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "projector", term: "Projector" },
    { slug: "tensor-product", term: "Tensor Product" },
    { slug: "spectral-theorem", term: "Spectral Theorem" },
  ],
  misconceptions: [
    "⟨a|b⟩ and |a⟩⟨b| are not the same thing in a different order. The first is a single number; the second is a whole matrix.",
    "An outer product is not a tensor product of two states. |a⟩⟨b| is an operator on one system; |a⟩ ⊗ |b⟩ is a state of two systems.",
    "A sum of outer products is not automatically a valid quantum gate; it must also be unitary.",
  ],
  comparison: [
      "Outer product versus tensor product: |a⟩⟨b| maps one system to itself; |a⟩ ⊗ |b⟩ is a joint state of two systems. In matrix terms the first is a column times a row, the second is a longer column.",
      "Rank-one versus general operators: a single outer product always has rank 1, so it can only ever output multiples of |a⟩. Gates, Hamiltonians and mixed states need sums of several outer products.",
      "State vector versus density matrix: |ψ⟩ keeps a meaningless global phase and cannot describe mixtures; |ψ⟩⟨ψ| removes the phase and extends naturally to mixtures, at the cost of squaring the number of entries.",
      "Outer product versus projector: |ψ⟩⟨ψ| for a normalised |ψ⟩ is itself a projector; |a⟩⟨b| with a ≠ b is not, since it is neither Hermitian nor idempotent."
  ],
  lastUpdated: "December 12, 2026",
  keyFacts: [
    { label: "Matrix entries", value: "(|a⟩⟨b|)_ij = a_i b_j*" },
    { label: "Action", value: "(|a⟩⟨b|)|c⟩ = ⟨b|c⟩ |a⟩" },
    { label: "Rank", value: "1 (for non-zero vectors)" },
    { label: "Completeness", value: "Σ_k |k⟩⟨k| = I" },
  ],
  article: [
    {
      h: "From numbers to operators",
      p: [
        "The inner product ⟨b|c⟩ turns two vectors into a number. The outer product |a⟩⟨b| keeps the bra open, waiting for a ket: whatever state comes in, it is tested against |b⟩ and the result scales |a⟩. That single rule makes outer products the most convenient way to describe what an operator does, one input–output pair at a time.",
        "Seen as a matrix, |a⟩⟨b| is a column times a row. For a qubit, |0⟩⟨0| is the matrix with a single 1 in the top-left corner, |1⟩⟨0| has a single 1 in the bottom-left, and so on. The four outer products |i⟩⟨j| of basis states are the four matrix units, and any 2 × 2 matrix is a weighted sum of them. The same holds for n qubits with 4ⁿ matrix units.",
      ],
      formula: [
        "A = Σ_ij A_ij |i⟩⟨j|,   A_ij = ⟨i|A|j⟩",
        "X = |0⟩⟨1| + |1⟩⟨0|,   Z = |0⟩⟨0| − |1⟩⟨1|",
        "Y = −i|0⟩⟨1| + i|1⟩⟨0|",
        "controlled-U = |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ U",
      ],
    },
    {
      h: "Three jobs outer products do",
      table: {
        head: ["Object", "Built from outer products as", "What it means"],
        rows: [
          ["Pure-state density matrix", "|ψ⟩⟨ψ|", "The full description of a pure state, phase ambiguity removed"],
          ["Mixed-state density matrix", "Σ p_k |ψ_k⟩⟨ψ_k|", "A statistical mixture of pure states"],
          ["Projector", "Σ_{k in S} |k⟩⟨k|", "“Is the system in the subspace S?”"],
          ["Identity", "Σ_k |k⟩⟨k| over a basis", "Used to change basis or insert a measurement"],
          ["Controlled gate", "|0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ U", "Apply U only when the control is 1"],
          ["Spectral form", "Σ λ_k |v_k⟩⟨v_k|", "Any Hermitian operator, from its eigenvalues and eigenvectors"],
        ],
      },
    },
    {
      h: "Why |ψ⟩⟨ψ| is better than |ψ⟩",
      p: [
        "A state vector |ψ⟩ carries an unobservable global phase: |ψ⟩ and e^(iθ)|ψ⟩ are the same physical state. The outer product removes it automatically, because e^(iθ)|ψ⟩ ⟨ψ|e^(−iθ) = |ψ⟩⟨ψ|. That is one reason density matrices are the preferred description when noise, mixtures or subsystems are involved: they contain exactly the physical information and no more. The price is size: a density matrix for n qubits has 4ⁿ entries against 2ⁿ for a state vector.",
      ],
    },
    {"h": "The cost of writing states as outer products", "p": ["A state vector for n qubits has 2ⁿ complex entries; the density matrix |ψ⟩⟨ψ| has 4ⁿ. At 16 bytes per entry, 20 qubits need 16 MiB as a vector and 16 TiB as a density matrix. Simulators that model noise exactly with density matrices therefore reach far fewer qubits than state-vector simulators, and many noisy simulators instead sample random pure states (quantum trajectories) so that only vectors are stored.", "The same counting explains why tomography is expensive: reconstructing ρ means estimating about 4ⁿ numbers. Outer-product notation hides the size of these objects, so it is worth keeping the count in mind when reading a formula such as ρ = Σ p_k |ψ_k⟩⟨ψ_k| for a large register."]},
  ],
  workedExamples: [
    {
      "title": "Building the Hadamard gate from two outer products",
      "setup": "A gate that sends |0⟩ to |+⟩ and |1⟩ to |−⟩ can be written directly as H = |+⟩⟨0| + |−⟩⟨1|, with |±⟩ = (|0⟩ ± |1⟩)/√2.",
      "steps": [
        "|+⟩⟨0| is the column (0.7071, 0.7071) times the row (1, 0): it fills only the first column",
        "|−⟩⟨1| is the column (0.7071, −0.7071) times the row (0, 1): it fills only the second column",
        "Sum: H = [[0.7071, 0.7071], [0.7071, −0.7071]]",
        "Check: H·H = I to within 2 × 10⁻¹⁷ in double precision, as a Hadamard should"
      ],
      "result": "Any gate can be written this way: list where each basis state must go, and add one outer product per basis state. The recipe “output ket times input bra” is how textbooks and SDKs build gates from a truth table of states."
    },
    {
      title: "Density matrix of a complex state",
      setup: "|ψ⟩ = (√3/2)|0⟩ + (i/2)|1⟩. Compute ρ = |ψ⟩⟨ψ|.",
      steps: [
        "Entries ρ_ij = ψ_i ψ_j*",
        "ρ₀₀ = 3/4, ρ₁₁ = 1/4",
        "ρ₀₁ = (√3/2)(−i/2) ≈ −0.433i, ρ₁₀ = +0.433i",
      ],
      result: "The diagonal holds the probabilities 0.75 and 0.25; the off-diagonal entries hold the relative phase (here 90°) and the coherence. Multiplying |ψ⟩ by any global phase leaves ρ unchanged.",
    },
    {
      title: "Building Y from outer products",
      setup: "Check that Y = −i|0⟩⟨1| + i|1⟩⟨0| sends |0⟩ to i|1⟩.",
      steps: [
        "Apply to |0⟩: −i|0⟩⟨1|0⟩ + i|1⟩⟨0|0⟩",
        "⟨1|0⟩ = 0 and ⟨0|0⟩ = 1",
        "Result: i|1⟩",
      ],
      result: "Reading a gate as a list of “from → to” instructions is often quicker than multiplying matrices, especially for sparse gates on many qubits.",
    },
    {
      title: "A mixture that is not obvious from its parts",
      setup: "A source emits |0⟩ with probability 0.7 and |+⟩ with probability 0.3. ρ = 0.7|0⟩⟨0| + 0.3|+⟩⟨+|.",
      steps: [
        "|+⟩⟨+| has every entry ½, so ρ = [[0.85, 0.15], [0.15, 0.15]]",
        "Eigenvalues: about 0.881 and 0.119",
      ],
      result: "The two ingredients are not orthogonal, so the eigenvalues are not 0.7 and 0.3. Different mixtures can give the same ρ, and only ρ, not the recipe, affects measurements.",
    },
    {
      title: "A controlled-Hadamard without a 4 × 4 multiplication",
      setup: "Write controlled-H as |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ H and apply it to |1⟩|0⟩.",
      steps: [
        "First term: ⟨0|1⟩ = 0, so it contributes nothing",
        "Second term: |1⟩ ⊗ H|0⟩ = |1⟩(|0⟩ + |1⟩)/√2",
        "Unitarity check in NumPy: (CH)(CH)† = I",
      ],
      result: "Any controlled gate follows the same two-term pattern, which is how SDKs build controlled versions of arbitrary gates.",
    },
    {"title": "Vector versus density matrix memory", "setup": "Store a 20-qubit state at 16 bytes per complex entry, first as |ψ⟩ and then as |ψ⟩⟨ψ|.", "steps": ["Vector: 2²⁰ × 16 bytes = 16 MiB", "Density matrix: 4²⁰ × 16 bytes = 2⁴⁴ bytes = 16 TiB", "Ratio: 2²⁰ ≈ one million"], "result": "The outer product squares the size. A laptop handles the vector; the density matrix needs a large cluster."},
  ],
  practice: [
    { q: "Is |0⟩⟨1| a number or a matrix?", a: "A matrix (the one with a single 1 in the top-right corner)." },
    { q: "What is (|a⟩⟨b|)†?", a: "|b⟩⟨a|." },
    { q: "What is Tr(|0⟩⟨+|)?", a: "⟨+|0⟩ = 1/√2." },
    { q: "Write Z as a sum of outer products.", a: "|0⟩⟨0| − |1⟩⟨1|." },
    { q: "What is the rank of |ψ⟩⟨ψ|?", a: "1." },
  ],
  tryIt: [
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Lesson: density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    { label: "Lesson: linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
    { label: "Dictionary: density matrix", href: "/dictionary/density-matrix" },
    { label: "Dictionary: Dirac notation", href: "/dictionary/dirac-notation" },
  ],
  sources: [
    { label: "P. A. M. Dirac, “A new notation for quantum mechanics”, Mathematical Proceedings of the Cambridge Philosophical Society 35(3), 416–418 (1939)", note: "Opened 12 Dec 2026. Bibliographic record checked: the paper that introduced bra and ket notation.", href: "https://centre.santafe.edu/thermocomp/A_new_notation_for_quantum_mechanics" },
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Density matrix basics”", note: "Opened 11 Dec 2026. Diagonal entries are the probabilities of a standard basis measurement; off-diagonal entries describe superposition and relative phase; pure states are ρ = |ψ⟩⟨ψ|.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/density-matrix-basics" },
    { label: "R. de Wolf, “Quantum Computing: Lecture Notes”, arXiv:1907.09415", note: "Opened 12 Dec 2026. Section 1.2.2: an observable M = Σ λᵢPᵢ is a Hermitian matrix; outcome λᵢ has probability ‖Pᵢ|φ⟩‖², and the expected value is Tr(M|φ⟩⟨φ|).", href: "https://arxiv.org/abs/1907.09415" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
