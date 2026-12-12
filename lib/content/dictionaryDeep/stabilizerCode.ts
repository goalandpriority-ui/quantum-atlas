import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const stabilizerCode: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "A code defined by its checks",
      p: [
        "A stabilizer code is described not by listing its code states but by listing the checks they pass. The checks are commuting Pauli strings S₁, …, S_m on n physical qubits, called stabilizer generators. The code space is every state that returns +1 for all of them. With m = n − k independent generators, the code space holds k logical qubits.",
        "This description, developed by Daniel Gottesman in 1997, turned code design into algebra with Pauli strings. Almost every code used in practice, including the surface code, colour codes and quantum LDPC codes, is a stabilizer code.",
      ],
      formula: [
        "code space = { |ψ⟩ : Sᵢ|ψ⟩ = |ψ⟩ for all i }",
        "n physical qubits, n − k generators  ⇒  k logical qubits",
        "notation:  [[n, k, d]]",
      ],
    },
    {
      h: "Errors and syndromes",
      p: [
        "A Pauli error E either commutes or anticommutes with each generator. If it anticommutes with Sᵢ, measuring Sᵢ gives −1 instead of +1. The list of results is the syndrome, and with n − k generators there are 2ⁿ⁻ᵏ possible syndromes. A decoder maps each syndrome to the most likely error. Errors that commute with every generator are invisible: either they are themselves stabilizers (harmless) or they are logical operators (undetected logical errors). The smallest weight of such a logical operator is the code distance d.",
      ],
    },
    {
      h: "Well-known examples",
      table: {
        head: ["Code", "[[n, k, d]]", "Notes"],
        rows: [
          ["Three-qubit bit-flip", "[[3, 1, 1]]", "Distance 3 for X errors only, 1 for Z"],
          ["Five-qubit (perfect) code", "[[5, 1, 3]]", "Smallest code correcting any single-qubit error"],
          ["Steane code", "[[7, 1, 3]]", "CSS code from the classical Hamming code; transversal Clifford gates"],
          ["Shor code", "[[9, 1, 3]]", "First quantum code"],
          ["Rotated surface code", "[[d², 1, d]]", "Weight-4 checks on a 2D grid; high threshold"],
          ["Bivariate bicycle 'gross' code", "[[144, 12, 12]]", "Quantum LDPC code; needs longer-range connections"],
        ],
        caption: "Gross-code parameters as summarised on our research page for Bravyi et al. (2024).",
      },
    },
    {
      h: "CSS codes",
      p: [
        "A large family, named after Calderbank, Shor and Steane, uses generators that are either all-X or all-Z. The Z-type checks detect bit flips and the X-type checks detect phase flips, each built from a classical code. The Steane code uses the classical [7, 4, 3] Hamming code for both. CSS codes make circuits simpler and allow some logical gates to be applied transversally, qubit by qubit.",
      ],
    },
    {
      h: "Counting limits",
      p: [
        "A code that corrects any single-qubit error on n qubits must give each of the 3n possible single-qubit Pauli errors, plus 'no error', a distinct syndrome (for non-degenerate codes). That needs 2ⁿ⁻ᵏ ≥ 1 + 3n. For k = 1 the smallest n that satisfies this is 5, with equality: 16 = 1 + 15. That is why the five-qubit code is called perfect.",
      ],
      formula: [
        "quantum Hamming bound (t = 1):  2ⁿ⁻ᵏ ≥ 1 + 3n",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Count logical qubits",
      setup: "A code has 9 physical qubits and 8 independent stabilizer generators.",
      steps: [
        "k = n − (number of generators) = 9 − 8 = 1",
        "Number of syndromes = 2⁸ = 256",
      ],
      result: "One logical qubit, as in Shor's code. Most syndromes are not needed for single errors, which is why the Shor code is degenerate.",
    },
    {
      title: "Check the five-qubit code is perfect",
      setup: "Apply the quantum Hamming bound to n = 5, k = 1 and to n = 7, k = 1.",
      steps: [
        "n = 5: 2⁴ = 16, 1 + 3·5 = 16. Exactly enough",
        "n = 7: 2⁶ = 64, 1 + 3·7 = 22. 42 syndromes to spare",
      ],
      result: "The five-qubit code uses every syndrome. The Steane code has spare capacity but simpler, CSS-type checks.",
    },
    {
      title: "Which checks does an error trip?",
      setup: "Bit-flip code generators Z₁Z₂ and Z₂Z₃. Find the syndrome of the error Y₂.",
      steps: [
        "Y anticommutes with Z on the same qubit",
        "Z₁Z₂ includes Z₂: anticommutes → −1",
        "Z₂Z₃ includes Z₂: anticommutes → −1",
      ],
      result: "Syndrome (−1, −1), the same as X₂. The bit-flip code sees the X part of Y and misses the Z part.",
    },
    {
      title: "Qubit efficiency of an LDPC code",
      setup: "Compare 12 logical qubits in the gross code with 12 surface-code patches of similar distance (d = 13).",
      steps: [
        "Gross code: 144 data + 144 check qubits = 288",
        "Surface code: 12 × (2 × 13² − 1) = 12 × 337 = 4,044",
      ],
      result: "About 14 times fewer qubits in this rough comparison, at the cost of connections between distant qubits.",
    },
  ],
  practice: [
    { q: "Do stabilizer generators have to commute?", a: "Yes. Otherwise no state could be a +1 eigenstate of all of them." },
    { q: "A [[15, 1, 3]] code has how many independent generators?", a: "14." },
    { q: "An error commutes with all generators but is not itself a stabilizer. What is it?", a: "A logical operator: an undetectable logical error." },
    { q: "What makes a code CSS?", a: "Every generator is either all-X or all-Z." },
    { q: "Could a four-qubit code correct every single-qubit error on one logical qubit?", a: "No. 2³ = 8 < 1 + 12 = 13 for non-degenerate codes, and the quantum Singleton bound n − k ≥ 2(d − 1), here 3 ≥ 4, rules out degenerate ones too." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab: build stabilizer states and codes", href: "/stabilizer-formalism-lab" },
    { label: "Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" },
    { label: "Dictionary: code distance", href: "/dictionary/code-distance" },
  ],
  sources: [
    { label: "R. Laflamme, C. Miquel, J. P. Paz and W. H. Zurek, “Perfect quantum error correcting code”, arXiv:quant-ph/9602019 (1996)", note: "Opened 12 Dec 2026. Encodes one qubit in five, the minimal number needed to protect against any error on a single qubit.", href: "https://arxiv.org/abs/quant-ph/9602019" },
    { label: "D. Gottesman, “Stabilizer codes and quantum error correction,” PhD thesis (1997)", note: "The stabilizer formalism.", href: "/research/gottesman-stabilizer-codes-thesis-1997" },
    { label: "A. R. Calderbank and P. W. Shor, “Good quantum error-correcting codes exist” (1996)", note: "CSS construction.", href: "/research/calderbank-shor-good-codes-exist-1996" },
    { label: "A. M. Steane, “Error correcting codes in quantum theory” (1996)", note: "The Steane code.", href: "/research/steane-error-correcting-codes-1996" },
    { label: "S. Bravyi et al., “High-threshold and low-overhead fault-tolerant quantum memory” (2024)", note: "The gross code.", href: "/research/bravyi-high-threshold-low-overhead-memory-2024" },
    { label: "QuantumAtlas worked-example check", note: "Counts and commutation checks recomputed in NumPy on 8 December 2026." },
  ],
};
