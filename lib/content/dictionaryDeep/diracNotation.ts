import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const diracNotation: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The pieces",
      p: [
        "Dirac notation (bra–ket notation), introduced by Paul Dirac in 1939, is the shorthand almost all quantum computing writing uses. It names vectors and operators by what they mean rather than by long lists of numbers, and it makes the rules for combining them hard to get wrong.",
      ],
      table: {
        head: ["Symbol", "Name", "As a matrix", "Meaning"],
        rows: [
          ["|ψ⟩", "ket", "column vector", "A state"],
          ["⟨ψ|", "bra", "row vector, the conjugate transpose of |ψ⟩", "The 'test' for state ψ"],
          ["⟨φ|ψ⟩", "bracket (inner product)", "a complex number", "Overlap; |⟨φ|ψ⟩|² is a probability"],
          ["|ψ⟩⟨φ|", "outer product", "a matrix", "An operator that maps |φ⟩ to |ψ⟩"],
          ["⟨ψ|A|ψ⟩", "expectation value", "a number", "Average result of measuring A"],
          ["|ψ⟩|φ⟩, |ψφ⟩", "tensor product", "Kronecker product", "Two systems together"],
        ],
      },
    },
    {
      h: "Rules that do most of the work",
      list: [
        "Orthonormal basis: ⟨0|0⟩ = ⟨1|1⟩ = 1 and ⟨0|1⟩ = 0. Most calculations reduce to these.",
        "Conjugate symmetry: ⟨φ|ψ⟩ = ⟨ψ|φ⟩*. The bra of a|ψ⟩ is a*⟨ψ|.",
        "Completeness: Σₖ |k⟩⟨k| = I. Inserting this 'resolution of the identity' is how you change basis.",
        "Operators from outer products: X = |0⟩⟨1| + |1⟩⟨0|, Z = |0⟩⟨0| − |1⟩⟨1|, and a projector onto |ψ⟩ is |ψ⟩⟨ψ|.",
        "Read right to left: A B |ψ⟩ means apply B first, then A.",
      ],
      formula: [
        "X = |0⟩⟨1| + |1⟩⟨0|",
        "Z = |0⟩⟨0| − |1⟩⟨1|",
        "I = |0⟩⟨0| + |1⟩⟨1|",
        "P(k) = ⟨ψ|k⟩⟨k|ψ⟩ = |⟨k|ψ⟩|²",
      ],
    },
    {
      h: "Common labels you will see",
      list: [
        "|0⟩, |1⟩: computational basis (Z eigenstates).",
        "|+⟩, |−⟩: X eigenstates, (|0⟩ ± |1⟩)/√2.",
        "|+i⟩, |−i⟩ (or |↻⟩, |↺⟩): Y eigenstates, (|0⟩ ± i|1⟩)/√2.",
        "|x⟩ for an n-bit string x: shorthand for |x₁⟩|x₂⟩…|xₙ⟩.",
        "|Φ⁺⟩, |Ψ⁻⟩ and so on: Bell states.",
        "|0_L⟩, |1_L⟩ or |0̄⟩: logical states of an error-correcting code.",
      ],
    },
    {
      h: "Two-qubit operators in Dirac form",
      p: [
        "Multi-qubit gates are often clearest as sums of projectors and operators. CNOT is |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ X: 'if the first qubit is 0, do nothing to the second; if it is 1, apply X'. Any controlled-U has the same shape with U in place of X. A controlled-Z is symmetric, |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ Z, which can also be written as I ⊗ I − 2|11⟩⟨11|: a minus sign on |11⟩ only.",
      ],
      formula: [
        "CNOT = |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ X",
        "controlled-U = |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ U",
        "CZ = I ⊗ I − 2|11⟩⟨11|",
      ],
    },
    {
      h: "Common mistakes",
      list: [
        "Forgetting to conjugate when turning a ket into a bra: the bra of (|0⟩ + i|1⟩)/√2 is (⟨0| − i⟨1|)/√2.",
        "Treating ⟨ψ|φ⟩ (a number) and |ψ⟩⟨φ| (an operator) as interchangeable.",
        "Reading products left to right: in A B |ψ⟩, B acts first.",
        "Mixing qubit-ordering conventions when writing |01⟩ for different toolkits.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "An outer product as a matrix",
      setup: "Write |0⟩⟨1| as a 2 × 2 matrix and apply it to |1⟩ and |0⟩.",
      steps: [
        "|0⟩ = (1, 0)ᵀ, ⟨1| = (0, 1), so |0⟩⟨1| = [[0, 1], [0, 0]]",
        "|0⟩⟨1| |1⟩ = |0⟩ ⟨1|1⟩ = |0⟩",
        "|0⟩⟨1| |0⟩ = |0⟩ ⟨1|0⟩ = 0",
      ],
      result: "Outer products are 'replace |1⟩ with |0⟩' instructions. Sums of them build any operator.",
    },
    {
      title: "An expectation value without matrices",
      setup: "|ψ⟩ = (√3/2)|0⟩ + (1/2)|1⟩. Find ⟨ψ|Z|ψ⟩.",
      steps: [
        "Z|ψ⟩ = (√3/2)|0⟩ − (1/2)|1⟩",
        "⟨ψ|Z|ψ⟩ = (√3/2)² ⟨0|0⟩ − (1/2)² ⟨1|1⟩ (cross terms vanish because ⟨0|1⟩ = 0)",
        "= 3/4 − 1/4 = 0.5",
      ],
      result: "Matches P(0) − P(1) = 0.75 − 0.25.",
    },
    {
      title: "Changing basis by inserting the identity",
      setup: "Write |0⟩ in the X basis.",
      steps: [
        "|0⟩ = (|+⟩⟨+| + |−⟩⟨−|)|0⟩",
        "⟨+|0⟩ = ⟨−|0⟩ = 1/√2",
        "|0⟩ = (|+⟩ + |−⟩)/√2",
      ],
      result: "Measuring |0⟩ in the X basis gives + or − with probability ½ each.",
    },
    {
      title: "CNOT without matrices",
      setup: "Apply CNOT = |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ X to |1⟩|0⟩ and to |+⟩|0⟩.",
      steps: [
        "|1⟩|0⟩: first term gives ⟨0|1⟩ = 0; second gives |1⟩ ⊗ X|0⟩ = |1⟩|1⟩",
        "|+⟩|0⟩ = (|0⟩|0⟩ + |1⟩|0⟩)/√2 → (|00⟩ + |11⟩)/√2",
      ],
      result: "The Dirac form gives a Bell state in two lines, with no 4 × 4 matrices.",
    },
    {
      title: "A projector and a probability",
      setup: "Write the projector onto |+⟩ and use it to find P(+) for the state |0⟩.",
      steps: [
        "|+⟩⟨+| = ½(|0⟩ + |1⟩)(⟨0| + ⟨1|) = ½(|0⟩⟨0| + |0⟩⟨1| + |1⟩⟨0| + |1⟩⟨1|)",
        "As a matrix: ½[[1, 1], [1, 1]]",
        "P(+) = ⟨0|(|+⟩⟨+|)|0⟩ = ½",
      ],
      result: "Probabilities are expectation values of projectors: P(k) = ⟨ψ|Πₖ|ψ⟩.",
    },
  ],
  practice: [
    { q: "Write the projector onto |1⟩ as a matrix.", a: "[[0, 0], [0, 1]]." },
    { q: "What is the bra of (|0⟩ + i|1⟩)/√2?", a: "(⟨0| − i⟨1|)/√2." },
    { q: "What is ⟨+|−⟩?", a: "0. They are orthogonal." },
    { q: "Write Y as outer products.", a: "Y = −i|0⟩⟨1| + i|1⟩⟨0|." },
    { q: "Is ⟨ψ|φ⟩ the same as ⟨φ|ψ⟩?", a: "Only up to complex conjugation: ⟨ψ|φ⟩ = ⟨φ|ψ⟩*." },
    { q: "What does |01⟩ mean?", a: "|0⟩ ⊗ |1⟩: first qubit 0, second qubit 1 (in textbook order)." },
    { q: "Is |ψ⟩⟨ψ| a number or an operator?", a: "An operator: the projector onto |ψ⟩ (for normalised |ψ⟩)." },
  ],
  tryIt: [
    { label: "Circuit Builder: see states written as kets", href: "/circuit-builder" },
    { label: "Bloch Sphere: the six named states", href: "/bloch-sphere" },
    { label: "Dictionary: Hilbert space", href: "/dictionary/hilbert-space" },
    { label: "Dictionary: tensor product", href: "/dictionary/tensor-product" },
  ],
  sources: [
    { label: "P. A. M. Dirac, “A new notation for quantum mechanics”, Mathematical Proceedings of the Cambridge Philosophical Society 35(3), 416–418 (1939)", note: "Opened 12 Dec 2026. Bibliographic record checked: the paper that introduced bra and ket notation.", href: "https://centre.santafe.edu/thermocomp/A_new_notation_for_quantum_mechanics" },
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "QuantumAtlas worked-example check", note: "All products recomputed in NumPy on 8 December 2026." },
  ],
};
