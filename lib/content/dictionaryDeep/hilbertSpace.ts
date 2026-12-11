import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const hilbertSpace: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "What the term means in practice",
      p: [
        "A Hilbert space is the set of all possible state vectors of a quantum system, together with a way to compare any two of them (the inner product). For the systems used in quantum computing it is just ℂᵈ: lists of d complex numbers, with the usual rules for adding vectors and multiplying them by numbers. The infinite-dimensional cases that matter in physics (a particle moving along a line, a mode of light) need more care, but a quantum programmer can treat 'Hilbert space' as 'the complex vector space the state lives in'.",
        "The dimension d is the number of perfectly distinguishable outcomes a single measurement can have. A qubit has d = 2, a qutrit d = 3. The basis states |0⟩, |1⟩, … are one convenient set of perpendicular unit vectors; any other orthonormal set of d vectors is an equally valid basis, and changing basis is exactly what gates like H do.",
      ],
      formula: [
        "qubit:  ℂ²,  |ψ⟩ = α|0⟩ + β|1⟩",
        "n qubits:  ℂ^(2ⁿ)",
        "inner product:  ⟨ψ|φ⟩ = Σₖ ψₖ* φₖ",
        "norm:  ‖ψ‖ = √⟨ψ|ψ⟩ = 1 for a physical state",
      ],
    },
    {
      h: "The inner product does the physical work",
      p: [
        "The inner product ⟨ψ|φ⟩ is a complex number. Its squared magnitude |⟨ψ|φ⟩|² is the probability that a system prepared in |φ⟩ passes a test for |ψ⟩. Orthogonal states (inner product 0) can be told apart with certainty; states with inner product of magnitude 1 are physically the same state. Everything in between is partially distinguishable, which is the root of results such as the no-cloning theorem and the security of quantum key distribution.",
        "Notice that the inner product conjugates the first vector. Without that, the 'length' of a vector like (1, i) would come out as 1 + i² = 0, which makes no sense for a probability. Dirac's bra–ket notation builds this in: the bra ⟨ψ| is the conjugate transpose of the ket |ψ⟩.",
      ],
    },
    {
      h: "Exponential growth with qubit count",
      p: [
        "Combining systems multiplies their dimensions, because the joint space is the tensor product. n qubits live in a space of dimension 2ⁿ. A general state needs 2ⁿ complex amplitudes to write down, which is why storing the full state vector stops being practical in the mid-40s: at 16 bytes per amplitude, 45 qubits already need about 0.56 petabytes and 50 qubits about 18 petabytes.",
        "This size is not the same as information you can get out. Holevo's bound limits the classical information that n qubits can deliver to n bits. The large space matters because interference between its many amplitudes can be steered during a computation, not because the amplitudes can be read.",
      ],
      table: {
        head: ["Qubits", "Amplitudes", "Memory at 16 bytes each (complex128)"],
        rows: [
          ["10", "1,024", "16 KiB"],
          ["20", "1,048,576", "16 MiB"],
          ["30", "about 1.07 × 10⁹", "16 GiB"],
          ["40", "about 1.10 × 10¹²", "16 TiB"],
          ["50", "about 1.13 × 10¹⁵", "16 PiB"],
        ],
        caption: "Memory doubles with every added qubit. Techniques such as tensor networks or stabilizer simulation avoid storing the full vector for special circuits.",
      },
    },
    {
      h: "Subspaces you will meet",
      list: [
        "The computational subspace: physical devices such as transmons have more than two levels, and the qubit is the two lowest. Population escaping to higher levels is called leakage.",
        "The code space: an error-correcting code stores one logical qubit in a two-dimensional subspace of many physical qubits. Errors push the state out of it, and syndrome measurements detect that.",
        "Symmetry sectors: in chemistry simulations, states with the wrong particle number or spin can be excluded, reducing the space that has to be searched.",
        "Decoherence-free subspaces: some noise acts the same way on several states, and information stored in their differences is protected.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Overlap of two equator states",
      setup: "|ψ⟩ = (|0⟩ + |1⟩)/√2 and |φ⟩ = (|0⟩ + i|1⟩)/√2. Find ⟨ψ|φ⟩ and the probability that |φ⟩ passes a test for |ψ⟩.",
      steps: [
        "⟨ψ|φ⟩ = (1·1 + 1·i)/2 = (1 + i)/2",
        "|⟨ψ|φ⟩|² = (1² + 1²)/4 = 0.5",
      ],
      result: "The states point 90° apart on the Bloch sphere's equator, which corresponds to 45° in Hilbert space, so the overlap probability is cos²(45°) = 0.5.",
    },
    {
      title: "Why the conjugate is needed",
      setup: "Compute the length of (1, i)/√2 with and without conjugation.",
      steps: [
        "Without conjugation: (1² + i²)/2 = (1 − 1)/2 = 0",
        "With conjugation: (1·1 + (−i)·i)/2 = (1 + 1)/2 = 1",
      ],
      result: "Only the conjugated inner product gives the correct norm, so probabilities add to 1.",
    },
    {
      title: "How big a simulation fits in a laptop?",
      setup: "A laptop has 32 GiB of RAM free. How many qubits can a state-vector simulator hold at complex128 precision?",
      steps: [
        "Memory = 16 bytes × 2ⁿ",
        "2ⁿ ≤ 32 GiB / 16 B = 2³¹, so n ≤ 31",
        "Gates need working memory too, so in practice about 30 qubits",
      ],
      result: "Each extra qubit doubles the memory. Single precision (8 bytes per amplitude) buys exactly one more qubit.",
    },
    {
      title: "Product states use far fewer numbers",
      setup: "Compare the real parameters needed for a general 20-qubit state and a 20-qubit product state.",
      steps: [
        "General: 2 × 2²⁰ − 2 ≈ 2.1 million real numbers (subtracting normalisation and global phase)",
        "Product: 2 angles per qubit × 20 = 40 real numbers",
      ],
      result: "Almost all of the Hilbert space is entangled states. Unentangled states are a tiny corner of it.",
    },
  ],
  practice: [
    { q: "What is the dimension of the Hilbert space of 3 qubits and 1 qutrit?", a: "2³ × 3 = 24." },
    { q: "Are (|0⟩ + |1⟩)/√2 and −(|0⟩ + |1⟩)/√2 different points in Hilbert space? Are they different physical states?", a: "Different vectors, same physical state: they differ only by a global phase, and |⟨ψ|φ⟩| = 1." },
    { q: "Two states have inner product 0. What does that mean experimentally?", a: "A single measurement can tell them apart with certainty." },
    { q: "Does a 2ⁿ-dimensional Hilbert space mean n qubits can store 2ⁿ classical bits?", a: "No. Holevo's bound limits the readable classical information to n bits." },
    { q: "Is |ψ⟩ = 0.6|0⟩ + 0.6|1⟩ a valid state?", a: "No. Its norm is √0.72 ≈ 0.85. Divide by it to normalise." },
  ],
  tryIt: [
    { label: "Classical simulation memory calculator", href: "/calculators/classical-simulation-memory-calculator" },
    { label: "Bloch Sphere: one-qubit Hilbert space drawn as a sphere", href: "/bloch-sphere" },
    { label: "Circuit Builder: watch the state vector grow with qubits", href: "/circuit-builder" },
    { label: "Dictionary: tensor product", href: "/dictionary/tensor-product" },
    { label: "Dictionary: density matrix", href: "/dictionary/density-matrix" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "J. Wright (scribe N. Resch), “Quantum information theory and Holevo's bound”, CMU 18-859BB Lecture 18 (10 Nov 2015)", note: "Opened 11 Dec 2026. Theorem 5.9 states Holevo's 1973 bound: accessible information ≤ Holevo information ≤ log d. For n qubits d = 2ⁿ, so at most n bits can be read out.", href: "https://www.cs.cmu.edu/~odonnell/quantum15/lecture18.pdf" },
    { label: "QuantumAtlas worked-example check", note: "Inner products and memory figures recomputed in NumPy on 8 December 2026." },
  ],
};
