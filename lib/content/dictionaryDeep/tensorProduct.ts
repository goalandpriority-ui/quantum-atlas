import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const tensorProduct: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "How systems combine",
      p: [
        "The tensor product (symbol ⊗) is the rule quantum mechanics uses to describe several systems at once. If qubit A is in |a⟩ and qubit B in |b⟩, the pair is in |a⟩ ⊗ |b⟩, usually shortened to |a⟩|b⟩ or |ab⟩. The joint space has dimension equal to the product of the parts' dimensions, not the sum: two qubits give 4 dimensions, ten give 1,024.",
        "For column vectors the tensor product is computed by the Kronecker product: each entry of the first vector multiplies the whole second vector. The same rule applies to matrices, so a gate acting on one qubit of a pair is written as U ⊗ I or I ⊗ U.",
      ],
      formula: [
        "(a₀, a₁) ⊗ (b₀, b₁) = (a₀b₀, a₀b₁, a₁b₀, a₁b₁)",
        "|0⟩ ⊗ |1⟩ = |01⟩ = (0, 1, 0, 0)",
        "(A ⊗ B)(|a⟩ ⊗ |b⟩) = A|a⟩ ⊗ B|b⟩",
        "(A ⊗ B)(C ⊗ D) = AC ⊗ BD",
      ],
    },
    {
      h: "Product states and entangled states",
      p: [
        "A two-qubit state that can be written as |a⟩ ⊗ |b⟩ is a product state: each qubit has its own state. Most vectors in the joint space cannot be written that way; those are entangled. For two qubits with amplitudes (c₀₀, c₀₁, c₁₀, c₁₁) there is a quick test: the state is a product state exactly when c₀₀·c₁₁ − c₀₁·c₁₀ = 0. Twice the magnitude of that quantity is the concurrence, a standard measure of two-qubit entanglement for pure states.",
        "Tensor products of operators behave the same way. X ⊗ X is a 'product operator', while CNOT is not a product of single-qubit operators. That is why CNOT can create entanglement and X ⊗ X cannot.",
      ],
      formula: [
        "product state  ⇔  c₀₀c₁₁ − c₀₁c₁₀ = 0",
        "concurrence (pure)  C = 2|c₀₀c₁₁ − c₀₁c₁₀|",
      ],
    },
    {
      h: "Qubit ordering conventions",
      p: [
        "There is no universal agreement on which qubit is written first. The more common convention puts qubit 0 on the left, so |01⟩ means qubit 0 is 0 and qubit 1 is 1. Qiskit uses the opposite (little-endian) order: the rightmost bit is qubit 0, and IBM's own course calls this reversal a frequent source of confusion. When a result looks 'swapped', the ordering convention is the first thing to check. Gate matrices for CNOT also look different depending on the convention, even though the physical operation is the same.",
      ],
      table: {
        head: ["Bitstring shown", "Textbook order (q0 first)", "Qiskit order (q0 last)"],
        rows: [
          ["01", "q0 = 0, q1 = 1", "q0 = 1, q1 = 0"],
          ["110", "q0 = 1, q1 = 1, q2 = 0", "q0 = 0, q1 = 1, q2 = 1"],
        ],
      },
    },
    {
      h: "Why the dimension multiplies",
      p: [
        "Classically, describing two bits takes two bits: the parts' descriptions are listed side by side. A quantum description has to give an amplitude for every combination of outcomes, because those combinations can interfere. With two qubits there are four combinations and so four amplitudes. That multiplication, repeated over n qubits, is where the 2ⁿ growth comes from and why entangled states exist at all: there are far more joint amplitude lists than lists that factor into separate parts.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Build |0⟩ ⊗ |+⟩",
      setup: "Compute the four-entry vector for |0⟩ ⊗ (|0⟩ + |1⟩)/√2.",
      steps: [
        "(1, 0) ⊗ (1/√2, 1/√2)",
        "= (1·1/√2, 1·1/√2, 0, 0)",
        "= (0.707, 0.707, 0, 0) = (|00⟩ + |01⟩)/√2",
      ],
      result: "Only outcomes starting with 0 appear, and the second qubit is evenly split: exactly what the two separate states say.",
    },
    {
      title: "Hadamard on both qubits",
      setup: "Apply H ⊗ H to |00⟩.",
      steps: [
        "(H ⊗ H)(|0⟩ ⊗ |0⟩) = H|0⟩ ⊗ H|0⟩",
        "= |+⟩ ⊗ |+⟩ = ½(|00⟩ + |01⟩ + |10⟩ + |11⟩)",
        "All four amplitudes are 0.5",
      ],
      result: "Uniform superposition over all inputs, the first step of many algorithms. It is still a product state.",
    },
    {
      title: "Test a state for entanglement",
      setup: "Is (|00⟩ + |01⟩ + |10⟩ − |11⟩)/2 a product state?",
      steps: [
        "c₀₀ = c₀₁ = c₁₀ = ½, c₁₁ = −½",
        "c₀₀c₁₁ − c₀₁c₁₀ = −¼ − ¼ = −½",
        "Concurrence = 2 × ½ = 1",
      ],
      result: "Maximally entangled, although every amplitude has the same size. One sign decides it.",
    },
    {
      title: "X on the second qubit as a 4 × 4 matrix",
      setup: "Write I ⊗ X and apply it to |10⟩.",
      steps: [
        "I ⊗ X = [[X, 0], [0, X]] in 2 × 2 blocks",
        "|10⟩ = (0, 0, 1, 0) maps to (0, 0, 0, 1) = |11⟩",
      ],
      result: "Only the second qubit flipped. Writing I ⊗ X in the wrong order (X ⊗ I) would flip the first qubit instead.",
    },
  ],
  practice: [
    { q: "What is the dimension of three qubits?", a: "2 × 2 × 2 = 8." },
    { q: "Write |1⟩ ⊗ |0⟩ as a vector.", a: "(0, 0, 1, 0)." },
    { q: "Is (|00⟩ + |11⟩)/√2 a product state?", a: "No. c₀₀c₁₁ − c₀₁c₁₀ = ½ ≠ 0." },
    { q: "Simplify (X ⊗ Z)(X ⊗ Z).", a: "XX ⊗ ZZ = I ⊗ I." },
    { q: "Qiskit reports the bitstring '10' for two qubits. Which qubit was measured as 1?", a: "Qubit 1. In Qiskit's order the rightmost character is qubit 0." },
  ],
  tryIt: [
    { label: "Two-qubit entanglement calculator: test any state for entanglement", href: "/calculators/two-qubit-entanglement-calculator" },
    { label: "Entanglement Lab: product versus entangled states", href: "/entanglement-visualizer" },
    { label: "Circuit Builder: apply gates to one qubit of several", href: "/circuit-builder" },
    { label: "Quantum Circuit Converter: compare Qiskit and Cirq conventions", href: "/quantum-circuit-converter" },
    { label: "Dictionary: Hilbert space", href: "/dictionary/hilbert-space" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "W. K. Wootters, “Entanglement of formation of an arbitrary state of two qubits”, arXiv:quant-ph/9709029 (Physical Review Letters 80, 2245, 1998)", note: "Opened 11 Dec 2026. Defines the concurrence C(ψ) = |⟨ψ|ψ̃⟩| for pure states and C(ρ) = max{0, λ₁ − λ₂ − λ₃ − λ₄} for mixed states, from 0 for product states to 1 for the singlet. For a pure state it equals 2|ad − bc| (QuantumAtlas derivation, checked in NumPy).", href: "https://arxiv.org/abs/quant-ph/9709029" },
    { label: "IBM Quantum Documentation, “Bit ordering in the Qiskit SDK”", note: "Opened 11 Dec 2026. By default Qiskit uses little-endian ordering: in a bit string bit 0 is the rightmost bit and bit n−1 the leftmost; in an integer bit 0 is the least significant bit; in circuit diagrams qubit 0 is the top wire. The page notes this can confuse readers who expect the leftmost bit to be bit 0.", href: "https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering" },
    { label: "IBM Quantum Learning, Basics of quantum information: Quantum circuits, “Circuits”", note: "Opened 11 Dec 2026. Wires stand for qubits and gates for operations; information flows left to right with no feedback loops; measurements write outcomes to classical bits drawn as double lines. The course calls Qiskit's qubit ordering a reversal of the more common convention and a frequent source of confusion.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/circuits" },
    { label: "QuantumAtlas worked-example check", note: "All vectors and matrices recomputed in NumPy on 8 December 2026." },
  ],
};
