import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed in Python on 9 Dec 2026. Counts in the examples are illustrative.
export const computationalBasis: DictionaryTerm = {
  slug: "computational-basis",
  term: "Computational Basis",
  shortDefinition: "The standard basis of bit-string states |00…0⟩ to |11…1⟩, in which qubits are prepared, written down and usually measured.",
  category: "Math Foundations",
  definition: "The computational basis is the set of states that correspond to ordinary bit strings: for one qubit |0⟩ and |1⟩, for two qubits |00⟩, |01⟩, |10⟩ and |11⟩, and so on. It is the default language of quantum computing. Qubits start in it, amplitudes are listed in its order, and the standard measurement on most hardware reports which computational-basis state was found.",
  technicalDefinition: "For n qubits the computational basis is {|x⟩ : x ∈ {0,1}ⁿ}, the 2ⁿ tensor products of single-qubit Z eigenstates. It is the joint eigenbasis of the operators Z₁, …, Z_n. A state is written |ψ⟩ = Σ_x a_x |x⟩, and measuring all qubits in this basis returns x with probability |a_x|². Each bit string can also be read as an integer, which fixes the order of the amplitude vector, but software differs on whether qubit 0 is the leftmost or rightmost bit.",
  analogy: "The computational basis is like the set of all possible rows on a light-switch panel: every switch either off or on. Classical computers sit on exactly one row at a time; a quantum register can hold a weighted combination of rows, but a readout always shows one row.",
  useCases: [
    "Initialising qubits (normally to |0…0⟩)",
    "Listing amplitudes in a fixed order for simulators",
    "Reading out results as bit strings and counts",
    "Encoding classical inputs as basis states (basis encoding)",
  ],
  relatedTerms: [
    { slug: "orthonormal-basis", term: "Orthonormal Basis" },
    { slug: "qubit", term: "Qubit" },
    { slug: "tensor-product", term: "Tensor Product" },
    { slug: "measurement-collapse", term: "Measurement Collapse" },
    { slug: "readout-error", term: "Readout Error" },
    { slug: "quantum-sdk", term: "Quantum SDK" },
  ],
  misconceptions: [
    "The computational basis is not physically special. It is the basis the hardware happens to read out; other bases are reached with a rotation first.",
    "A computational-basis state of many qubits is never entangled. Entanglement needs superpositions of basis states.",
    "Bit-string labels are not universal. The same state is written |01⟩ in one SDK and |10⟩ in another if they order qubits differently.",
  ],
  comparison: [
      "Computational basis versus X basis: the computational basis is the eigenbasis of Z; the X basis (|+⟩, |−⟩) is the eigenbasis of X. Hardware reads the first directly and the second after a Hadamard.",
      "Basis encoding versus amplitude encoding: basis encoding stores one bit string exactly and cheaply; amplitude encoding stores 2ⁿ numbers in n qubits but needs, in general, about 2ⁿ gates to prepare and many shots to read out.",
      "Bit string versus integer label: |101⟩ and |5⟩ name the same state only under a stated ordering convention; under the reversed convention |101⟩ is still 5, but |110⟩ would become 3 instead of 6.",
      "Basis states versus product states: every computational-basis state is a product state, but most product states, such as |+⟩|0⟩, are superpositions in the computational basis."
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "States for n qubits", value: "2ⁿ bit strings" },
    { label: "Operators diagonal in it", value: "Z on any qubit, and products of Z" },
    { label: "Default start", value: "|0…0⟩" },
    { label: "Ordering", value: "Varies by software: check whether qubit 0 is leftmost or rightmost" },
  ],
  article: [
    {
      h: "Bit strings as quantum states",
      p: [
        "A quantum register of n qubits can be in any superposition of 2ⁿ basis states, and the computational basis labels them by the bit strings a classical register could hold. This is what lets quantum algorithms take classical inputs and give classical outputs: an input x is prepared as |x⟩ by applying X to the qubits whose bits are 1, the circuit transforms the state, and a final measurement in the same basis returns a bit string.",
        "Mathematically, the computational basis is the set of joint eigenstates of all the single-qubit Z operators. A state |x⟩ has Z_i = +1 where bit i is 0 and −1 where it is 1. That is why measuring “in the Z basis” and measuring “in the computational basis” mean the same thing, and why any observable that is a product of Z operators, such as a parity Z₁Z₂Z₃, can be computed directly from the measured bit strings.",
      ],
      formula: [
        "|x⟩ = |x₁⟩ ⊗ |x₂⟩ ⊗ … ⊗ |x_n⟩,   x_i ∈ {0, 1}",
        "Z_i |x⟩ = (−1)^(x_i) |x⟩",
        "integer label:  x = Σ_i x_i 2^(position of bit i)",
        "⟨Z_i Z_j⟩ = Σ_x P(x) (−1)^(x_i + x_j)",
      ],
    },
    {
      h: "Ordering conventions",
      p: [
        "Writing a multi-qubit state as a vector needs an order for the 2ⁿ basis states, which means deciding which qubit is the most significant bit. Textbooks usually put qubit 0 on the left. Qiskit puts qubit 0 on the right, so its bit strings read “backwards” compared with most papers. The physics does not change, but a misread ordering silently swaps qubits in every result, and it is the most common cause of “my circuit gives the wrong answer” for beginners.",
      ],
    },
    {
      h: "Working with measured bit strings",
      list: [
        "Counts: a run of N shots gives a dictionary of bit strings and how often each appeared.",
        "Marginals: the probability that one qubit read 1 is the sum of the counts of all strings with a 1 in that position, divided by N.",
        "Expectation of Z-products: weight each string by (−1) raised to the number of 1s in the chosen positions.",
        "Hamming weight: the number of 1s in a string; many error models and cost functions depend on it.",
        "Readout errors act on bit strings, so readout correction is a matrix acting on the vector of counts.",
      ],
    },
    {"h": "Basis encoding of classical data", "p": ["The simplest way to load classical data into a quantum computer is basis encoding: a bit string x becomes the state |x⟩, prepared by applying X to every qubit whose bit is 1. It is cheap, exact and needs no rotations, so it is used for inputs to oracles and arithmetic circuits, such as the number being factored in Shor's algorithm.", "Its limitation is capacity. One basis state holds one bit string, so storing many numbers needs one qubit per bit of every number, or a superposition over basis states where each term is one data item. Amplitude encoding stores 2ⁿ numbers in n qubits instead, but preparing such a state generally costs about 2ⁿ gates. Choosing between the two is a recurring trade-off in quantum machine learning and data-loading proposals."]},
  ],
  workedExamples: [
    {
      title: "From bit string to vector index",
      setup: "Which entry of the 16-component state vector holds the amplitude of |1011⟩, with the leftmost bit most significant?",
      steps: [
        "1011 in binary = 8 + 0 + 2 + 1 = 11",
        "Entries are numbered 0 … 15, so it is entry 11 (the twelfth)",
        "If the SDK puts qubit 0 on the right, the same physical state is labelled 1101 = 13 there",
      ],
      result: "Always check the ordering convention before comparing a simulator's vector with a paper's formula.",
    },
    {
      title: "Marginal probabilities from counts",
      setup: "1,000 shots on three qubits gave {000: 480, 011: 20, 101: 130, 110: 370}, written with qubit 0 as the rightmost bit.",
      steps: [
        "Qubit 0 is 1 in 011 and 101: (20 + 130)/1,000 = 0.15",
        "Qubit 1 is 1 in 011 and 110: (20 + 370)/1,000 = 0.39",
        "Qubit 2 is 1 in 101 and 110: (130 + 370)/1,000 = 0.50",
      ],
      result: "Marginals throw away correlations: here qubits 1 and 2 are both 1 in 37% of shots, far more than 0.39 × 0.50 ≈ 0.20 would suggest if they were independent.",
    },
    {
      title: "A parity from the same counts",
      setup: "Estimate ⟨Z₁Z₂⟩ (qubits 1 and 2) from the counts above.",
      steps: [
        "000: bits 0,0 → +1; 011: bits 0,1 → −1; 101: bits 1,0 → −1; 110: bits 1,1 → +1",
        "(480 − 20 − 130 + 370)/1,000 = 0.70",
      ],
      result: "A two-qubit correlation comes straight from computational-basis data with no extra circuits, because Z₁Z₂ is diagonal in this basis.",
    },
    {"title": "Preparing a classical input", "setup": "Prepare the integer 13 in a 4-qubit register (textbook order, most significant bit first).", "steps": ["13 = 1101 in binary", "Apply X to the three qubits holding 1s; the Hamming weight, 3, is the gate count", "Measuring returns 1101 with certainty on an ideal device"], "result": "Basis encoding costs at most one X gate per bit. Storing 1,000 ten-bit numbers side by side would need 10,000 qubits, which is why superposition-based encodings are studied despite their loading cost."},
  ],
  practice: [
    { q: "How many computational-basis states does a 5-qubit register have?", a: "32." },
    { q: "Which gate prepares |1⟩ from |0⟩?", a: "X." },
    { q: "In textbook order (qubit 0 leftmost), what integer labels |110⟩?", a: "6." },
    { q: "Is |0101⟩ entangled?", a: "No. Every computational-basis state is a product state." },
    { q: "What is Z₁Z₂ for the string 10 (bits for qubits 1 and 2)?", a: "−1." },
  ],
  tryIt: [
    { label: "Lesson: reading a quantum circuit diagram", href: "/learn/reading-a-quantum-circuit-diagram" },
    { label: "Lesson: multi-qubit systems and tensor products", href: "/learn/multi-qubit-systems-tensor-products" },
    { label: "Readout error correction calculator", href: "/calculators/readout-error-correction-calculator" },
    { label: "Dictionary: quantum SDK", href: "/dictionary/quantum-sdk" },
    { label: "Dictionary: orthonormal basis", href: "/dictionary/orthonormal-basis" },
  ],
  sources: [
    { label: "IBM Quantum Documentation, “Bit ordering in the Qiskit SDK”", note: "Opened 11 Dec 2026. By default Qiskit uses little-endian ordering: in a bit string bit 0 is the rightmost bit and bit n−1 the leftmost; in an integer bit 0 is the least significant bit; in circuit diagrams qubit 0 is the top wire. The page notes this can confuse readers who expect the leftmost bit to be bit 0.", href: "https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering" },
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in Python on 9 December 2026." },
  ],
};
