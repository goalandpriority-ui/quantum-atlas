import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const orthonormalBasis: DictionaryTerm = {
  slug: "orthonormal-basis",
  term: "Orthonormal Basis",
  shortDefinition: "A set of unit-length, mutually perpendicular state vectors from which every state can be built; each one corresponds to a possible outcome of one measurement.",
  category: "Math Foundations",
  definition: "An orthonormal basis is a complete set of states that are all perpendicular to one another and each of length one. Every state of the system can be written as a combination of them, in exactly one way. In quantum mechanics, each orthonormal basis is the list of outcomes of some complete measurement, so choosing a basis is choosing what question to ask the system.",
  technicalDefinition: "Vectors {|e_k⟩}, k = 0 … d − 1, form an orthonormal basis of a d-dimensional Hilbert space if ⟨e_j|e_k⟩ = δ_jk and they span the space, equivalently Σ_k |e_k⟩⟨e_k| = I. Any state is |ψ⟩ = Σ_k c_k |e_k⟩ with c_k = ⟨e_k|ψ⟩, and Σ |c_k|² = 1. The matrix whose columns are the basis vectors is unitary, so changing between orthonormal bases is a unitary transformation.",
  analogy: "An orthonormal basis is like a set of compass directions that are all at right angles: north, east and up. Any position can be given as so many steps along each, and because the directions do not overlap, each step count can be read off independently.",
  useCases: [
    "Defining what a measurement can return (one outcome per basis vector)",
    "Writing states as lists of amplitudes",
    "Changing measurement basis with a unitary rotation before a Z measurement",
    "Building entangled measurements, such as the Bell-basis measurement in teleportation",
  ],
  relatedTerms: [
    { slug: "computational-basis", term: "Computational Basis" },
    { slug: "inner-product", term: "Inner Product" },
    { slug: "hilbert-space", term: "Hilbert Space" },
    { slug: "bell-state", term: "Bell State" },
    { slug: "unitary-operator", term: "Unitary Operator" },
    { slug: "measurement-collapse", term: "Measurement Collapse" },
  ],
  misconceptions: [
    "There is not just one basis. A qubit has infinitely many orthonormal bases, one for each axis through the Bloch sphere.",
    "Basis states of one basis are not “more real” than superpositions; |+⟩ is a basis state of the X basis and a superposition in the Z basis.",
    "Orthogonal states on the Bloch sphere are at opposite points (180° apart), not at right angles.",
  ],
  comparison: [
      "Orthonormal versus merely linearly independent: any d independent vectors span the space, but only orthonormal ones give coefficients by single inner products and coefficients whose squares are probabilities.",
      "Basis versus measurement: every orthonormal basis defines a projective measurement, but general measurements (POVMs) can have more outcomes than the dimension and use non-orthogonal elements; these are not bases.",
      "Product bases versus entangled bases: the computational basis of two qubits is made of product states; the Bell basis is made entirely of entangled states. Both are orthonormal and complete, and a unitary (CNOT then Hadamard) converts one into the other.",
      "Mutually unbiased versus merely different: two bases can differ without being unbiased. The Z basis and a basis tilted by 30° are different, but outcomes are far from random, so such a pair is useless for BB84-style security."
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Orthonormal", value: "⟨e_j|e_k⟩ = 1 if j = k, else 0" },
    { label: "Complete", value: "Σ |e_k⟩⟨e_k| = I" },
    { label: "Size", value: "d vectors for dimension d (2ⁿ for n qubits)" },
    { label: "Mutually unbiased bases", value: "Up to d + 1 for prime-power d; 3 for a qubit" },
  ],
  article: [
    {
      h: "What makes a basis orthonormal",
      p: [
        "Two conditions define an orthonormal basis. Orthonormality: each vector has length 1 and every pair has inner product 0. Completeness: there are enough vectors to describe every state, which in dimension d means exactly d of them. A qubit therefore has bases of two states, a qutrit of three, and an n-qubit register of 2ⁿ.",
        "Orthonormality is what makes components easy to find. To learn how much of |e_k⟩ a state contains, take one inner product, c_k = ⟨e_k|ψ⟩; the other basis vectors do not interfere because they are orthogonal to |e_k⟩. In a basis that is not orthogonal, finding the coefficients would need solving a system of equations, and they would no longer be probabilities.",
      ],
      formula: [
        "⟨e_j|e_k⟩ = δ_jk",
        "|ψ⟩ = Σ_k ⟨e_k|ψ⟩ |e_k⟩",
        "P(k) = |⟨e_k|ψ⟩|²,   Σ_k P(k) = 1",
        "change of basis:  c′ = U† c,  U = [|e₀⟩ |e₁⟩ …]",
      ],
    },
    {
      h: "Bases that appear everywhere",
      table: {
        head: ["Basis", "Vectors", "Measured by"],
        rows: [
          ["Z (computational)", "|0⟩, |1⟩", "Standard readout"],
          ["X (Hadamard)", "|+⟩ = (|0⟩ + |1⟩)/√2, |−⟩ = (|0⟩ − |1⟩)/√2", "H, then Z readout"],
          ["Y", "|+i⟩ = (|0⟩ + i|1⟩)/√2, |−i⟩ = (|0⟩ − i|1⟩)/√2", "S†, H, then Z readout"],
          ["Bell (two qubits)", "Φ± = (|00⟩ ± |11⟩)/√2, Ψ± = (|01⟩ ± |10⟩)/√2", "CNOT, H on the first qubit, then Z readout"],
          ["Fourier (n qubits)", "QFT|k⟩ for k = 0 … 2ⁿ − 1", "Inverse QFT, then Z readout"],
        ],
      },
    },
    {
      h: "Mutually unbiased bases",
      p: [
        "Two orthonormal bases are mutually unbiased when every vector of one has the same overlap with every vector of the other: |⟨e_j|f_k⟩|² = 1/d. Then a state that is certain in one basis gives completely random results in the other. The Z, X and Y bases of a qubit are mutually unbiased in pairs. This property is the engine of BB84 quantum key distribution, which uses two of them, and of efficient state tomography, which uses all three. In dimension d a complete set has d + 1 mutually unbiased bases; such sets are known when d is a prime power, but none is known for d = 6 (Durt et al., 2010).",
      ],
    },
    {"h": "Measuring in any basis on real hardware", "p": ["Hardware usually measures only in the computational basis. To measure in another orthonormal basis {|e_k⟩}, apply the unitary U† that maps each |e_k⟩ to the computational state |k⟩, then measure normally. The outcome k means “found in |e_k⟩”. For the X basis U† is a Hadamard; for the Y basis it is S† followed by a Hadamard; for the Bell basis it is a CNOT followed by a Hadamard on the first qubit.", "The rotation costs gates and therefore adds error, and a mistake in the rotation is indistinguishable from a different state. Measurement-basis rotations are often the last gates in a circuit, and their errors are included in what experiments report as readout or SPAM error."]},
  ],
  workedExamples: [
    {
      "title": "Gram–Schmidt on two vectors, then a change of basis",
      "setup": "Start from the non-orthogonal pair v₁ = (1, 1) and v₂ = (1, 0). Turn them into an orthonormal basis, then expand the state s = (3, 4)/5 in it.",
      "steps": [
        "Normalise v₁: e₁ = (1, 1)/√2 = (0.7071, 0.7071)",
        "Remove the e₁ part of v₂: v₂ − ⟨e₁|v₂⟩e₁ = (1, 0) − 0.7071·(0.7071, 0.7071) = (0.5, −0.5)",
        "Normalise: e₂ = (0.7071, −0.7071), which is the |−⟩ state",
        "Coefficients of s: ⟨e₁|s⟩ = 7/(5√2) = 0.9899 and ⟨e₂|s⟩ = −1/(5√2) = −0.1414",
        "Probabilities: 0.98 and 0.02, which add to 1"
      ],
      "result": "Gram–Schmidt here happened to produce the X basis. The state s, which gives 36% / 64% in the Z basis, is almost entirely |+⟩: 98% / 2% in the X basis. The same state looks very different depending on which orthonormal basis is measured."
    },
    {
      title: "Checking the Bell basis",
      setup: "Write the four Bell states as vectors over |00⟩, |01⟩, |10⟩, |11⟩ and compute all 16 inner products.",
      steps: [
        "Φ⁺ = (1, 0, 0, 1)/√2, Φ⁻ = (1, 0, 0, −1)/√2, Ψ⁺ = (0, 1, 1, 0)/√2, Ψ⁻ = (0, 1, −1, 0)/√2",
        "Diagonal inner products: 1 each; off-diagonal: 0 each",
        "Four orthonormal vectors in a 4-dimensional space, so the set is complete",
      ],
      result: "The Bell states are a genuine orthonormal basis made entirely of entangled states, which is why a Bell measurement has four clean outcomes.",
    },
    {
      title: "|01⟩ in the Bell basis",
      setup: "Expand |01⟩ = (0, 1, 0, 0) using c_k = ⟨Bell_k|01⟩.",
      steps: [
        "⟨Φ⁺|01⟩ = ⟨Φ⁻|01⟩ = 0",
        "⟨Ψ⁺|01⟩ = ⟨Ψ⁻|01⟩ = 1/√2",
        "|01⟩ = (Ψ⁺ + Ψ⁻)/√2",
      ],
      result: "A Bell measurement on the product state |01⟩ returns Ψ⁺ or Ψ⁻, each with probability ½, and never Φ±.",
    },
    {
      title: "Unbiased bases for a qubit",
      setup: "Compute the overlap of |0⟩ with each Y-basis state.",
      steps: [
        "⟨+i|0⟩ = 1/√2 and ⟨−i|0⟩ = 1/√2",
        "Squared overlaps: ½ and ½ = 1/d for d = 2",
      ],
      result: "A Z-basis state gives a fair coin in the Y basis, as it does in the X basis. Three mutually unbiased bases, the qubit's maximum, are exactly the three Bloch-sphere axes.",
    },
    {"title": "A basis tilted by 120°", "setup": "Measure |0⟩ in the orthonormal basis whose first vector has a Bloch vector 120° away from |0⟩'s.", "steps": ["P(first outcome) = cos²(120°/2) = cos²(60°) = 0.25", "P(second outcome) = 0.75", "On hardware: rotate by −120° about the y axis, then measure Z"], "result": "Any axis on the Bloch sphere defines a two-outcome orthonormal basis, and the outcome probabilities depend only on the angle to the state."},
  ],
  practice: [
    { q: "How many vectors are in an orthonormal basis for 3 qubits?", a: "2³ = 8." },
    { q: "Are |0⟩ and |+⟩ an orthonormal basis?", a: "No. ⟨0|+⟩ = 1/√2 ≠ 0." },
    { q: "What is the matrix whose columns are an orthonormal basis?", a: "A unitary matrix." },
    { q: "Name a two-qubit orthonormal basis made of entangled states.", a: "The Bell basis." },
    { q: "How many mutually unbiased bases does a qubit have?", a: "Three: X, Y and Z." },
  ],
  tryIt: [
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "BB84 Quantum Key Lab", href: "/bb84-quantum-key-lab" },
    { label: "Lesson: linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
    { label: "Dictionary: Bell state", href: "/dictionary/bell-state" },
  ],
  sources: [
    { label: "T. Durt, B.-G. Englert, I. Bengtsson and K. Życzkowski, “On mutually unbiased bases”, arXiv:1004.3348 (DOI 10.1142/S0219749910006502)", note: "Opened 13 Dec 2026. Review: maximal sets of N + 1 mutually unbiased bases are known in prime-power dimensions, while none is known for composite dimensions such as 6, 10 and 12.", href: "https://arxiv.org/abs/1004.3348" },
    { label: "S. Axler, Linear Algebra Done Right, fourth edition (Springer, 2024; open access)", note: "Opened 12 Dec 2026. The book's site describes it as open access under a Creative Commons licence and says its treatment of inner product spaces leads to the finite-dimensional spectral theorem and its consequences, such as the singular value decomposition.", href: "https://linear.axler.net/" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
