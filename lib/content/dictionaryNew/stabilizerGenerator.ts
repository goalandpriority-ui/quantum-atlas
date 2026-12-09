import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const stabilizerGenerator: DictionaryTerm = {
  slug: "stabilizer-generator",
  term: "Stabilizer Generator",
  shortDefinition: "One of a small, independent set of commuting Pauli operators whose products give the whole stabilizer group of a code; the generators are what hardware actually measures in each round of error correction.",
  category: "Error Correction",
  definition: "A stabilizer code is defined by a group of Pauli operators that all leave the encoded state unchanged. That group is large: for the Steane code it has 64 members. Nobody measures all of them. Instead, one picks a generating set, a handful of members whose products produce everything else, and measures only those. Their outcomes, the syndrome, tell the decoder which checks an error has tripped. Because the group can be generated in many ways, the choice of generators is a design decision. Low-weight generators need fewer gates to measure and spread fewer errors. Local generators, acting only on neighbouring qubits, suit chips with nearest-neighbour wiring. Extra, redundant generators can be measured to catch faulty measurements. When people draw a surface code as a chequerboard of plaquettes, each plaquette is one stabilizer generator.",
  technicalDefinition: "A stabilizer group S is an abelian subgroup of the n-qubit Pauli group with −I ∉ S. A set {g₁, …, g_r} generates S if every element is a product of g's, and it is independent if no g_i is a product of the others; an [[n, k]] code has r = n − k independent generators and |S| = 2^r. In the binary symplectic representation each generator is a row of a check matrix [H_X | H_Z] of size r × 2n; independence means GF(2) rank r, and commutation means H_X H_Zᵀ + H_Z H_Xᵀ = 0 (mod 2). The syndrome of a Pauli error E is the r-bit vector of symplectic products with the rows; the syndrome of a product of generators is the XOR of their syndromes. Changing the generating set is an invertible GF(2) row operation, so it changes syndromes by a fixed linear map but not the information they carry.",
  analogy: "A spreadsheet's totals: you only enter a few independent figures, and every other total (row sums, column sums, grand total) follows from them. Measuring generators is like checking those few figures; every other check in the group follows automatically.",
  useCases: [
    "Specifying a code compactly (a few rows instead of 2^r operators)",
    "Designing syndrome-extraction circuits",
    "Adding redundant checks to handle measurement errors",
    "Choosing local, low-weight checks that fit hardware connectivity",
  ],
  relatedTerms: [
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "logical-operator", term: "Logical Operator" },
    { slug: "syndrome-measurement", term: "Syndrome Measurement" },
    { slug: "flag-qubit", term: "Flag Qubit" },
    { slug: "steane-code", term: "Steane Code" },
    { slug: "surface-code", term: "Surface Code" },
  ],
  misconceptions: [
    "A code does not have one correct set of generators. Any independent generating set describes the same code.",
    "More generators do not make a better code. A redundant generator adds no protection to the data; it only helps check the measurements.",
    "Generators are not the same as the code's stabilizers. They are a basis for the stabilizer group, not every element of it.",
    "Low weight is a design choice, not automatic. A bad choice of generators for a good code can make syndrome circuits needlessly deep.",
  ],
  comparison: [
    "Stabilizer generator versus stabilizer: every generator is a stabilizer; most stabilizers are products of generators.",
    "Generator versus gauge operator: in subsystem codes, the measured gauge operators need not commute, and stabilizers are recovered as their products.",
    "Independent versus overcomplete generating sets: independent sets are minimal; overcomplete sets, as in the toric code, include products that act as checks on the checks.",
    "Generators versus parity-check rows: for CSS codes, X-type and Z-type generators are literally the rows of two classical parity-check matrices.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Number needed", value: "n − k independent generators" },
    { label: "Group size", value: "2^{n−k} elements (up to phase)" },
    { label: "Commutation test", value: "H_X H_Zᵀ + H_Z H_Xᵀ = 0 (mod 2)" },
    { label: "Syndrome of a product", value: "XOR of the generators' syndromes" },
  ],
  article: [
    {
      h: "From generators to the whole group",
      p: [
        "Two independent commuting Paulis, XX and ZZ, generate a group of four: II, XX, ZZ and XX · ZZ = −YY. Their common +1 eigenspace is one state, the Bell state |Φ⁺⟩. Add a third qubit and the generators Z₁Z₂ and Z₂Z₃ give the bit-flip code: four stabilizers, a two-dimensional code space, one logical qubit. The rule behind both examples is that each independent generator halves the space, so n − k generators leave 2^k dimensions for k logical qubits.",
        "The check matrix makes this mechanical. Each generator becomes a row, X parts on the left and Z parts on the right. Gaussian elimination over GF(2) tells you whether the rows are independent, row operations give equivalent generating sets, and the syndrome of any error is a matrix–vector product. This is also how stabilizer simulators handle large codes without ever writing down the full group.",
      ],
      formula: [
        "S = ⟨g₁, …, g_{n−k}⟩,  |S| = 2^{n−k}",
        "dim(code space) = 2^n / 2^{n−k} = 2^k",
        "syndrome(E)_i = 0 if [E, g_i] = 0, 1 if {E, g_i} = 0",
      ],
    },
    {
      h: "Generators of common codes",
      table: {
        head: ["Code", "Generators", "Weights", "CNOTs per round (one per qubit in each check)"],
        rows: [
          ["Bit-flip [[3,1,1]]", "Z₁Z₂, Z₂Z₃", "2, 2", "4"],
          ["Five-qubit [[5,1,3]]", "Cyclic shifts of XZZXI (4)", "4 each", "16"],
          ["Steane [[7,1,3]]", "3 X-type + 3 Z-type from Hamming rows", "4 each", "24"],
          ["Rotated surface code d = 5", "16 bulk + 8 boundary", "4 and 2", "80"],
        ],
        caption: "CNOT counts assume one CNOT per qubit in each check and no flag qubits.",
      },
    },
  ],
  workedExamples: [
    {
      title: "How many ways to choose the generators?",
      setup: "Count the different independent generating sets for the Bell-pair stabilizer group {II, XX, ZZ, −YY} and for the Steane code's six-generator group.",
      steps: [
        "Bell pair: any two of the three non-identity elements generate the group, so 3 choices",
        "In general, an r-generator group has (2^r − 1)(2^r − 2)…(2^r − 2^{r−1}) ordered bases",
        "For r = 6: 20,158,709,760 ordered bases; dividing by 6! = 720 gives 27,998,208 unordered sets",
        "(This counts all bases; a CSS-preserving choice, with X-type and Z-type kept separate, is a much smaller subset.)",
      ],
      result: "Even a seven-qubit code can be described by about 28 million different generating sets. Engineers pick the ones with low weight and local support, because those are the cheapest to measure.",
    },
    {
      title: "Reading the syndrome of a Y error",
      setup: "In the Steane code, use the Hamming rows 0001111, 0110011 and 1010101 for both the Z-type and X-type generators. A Y error hits qubit 3.",
      steps: [
        "Y = iXZ has both an X part and a Z part on qubit 3",
        "Z-type generators detect the X part: column 3 of the Hamming matrix is (0, 1, 1)",
        "X-type generators detect the Z part: also (0, 1, 1)",
        "Full syndrome: 011 | 011, which the decoder reads as 'X and Z on qubit 3', that is, Y₃",
      ],
      result: "The six generators split cleanly into two classical Hamming checks. Each half points to the qubit position in binary, and seeing the same position in both halves identifies a Y error.",
    },
    {
      title: "A redundant generator that checks the checks",
      setup: "Measure the Steane code's three Z-type generators g₁, g₂, g₃ plus a fourth, g₁g₂ (rows 0001111 + 0110011 = 0111100). One measurement outcome is wrong.",
      steps: [
        "The four rows have GF(2) rank 3: g₁g₂ adds no new information about the data",
        "Its outcome must equal the XOR of the g₁ and g₂ outcomes when all are measured correctly",
        "If one of the three outcomes g₁, g₂ or g₁g₂ is flipped, the XOR test fails and the round is flagged as unreliable",
        "Cost: 4 more CNOTs (the extra check has weight 4), 28 instead of 24",
      ],
      result: "Redundant generators cost gates but buy information about measurement faults. Codes with built-in redundancy, such as the toric code, where the product of all vertex checks is the identity, get such consistency checks without measuring anything extra.",
    },
    {
      title: "Generator weight sets the circuit cost",
      setup: "A rotated distance-5 surface code has 24 generators. Count CNOTs per round and compare with the Steane code.",
      steps: [
        "Bulk: (d − 1)² = 16 plaquettes of weight 4, 64 CNOTs",
        "Boundary: 2(d − 1) = 8 checks of weight 2, 16 CNOTs",
        "Total 80 CNOTs on 25 data qubits, 3.2 per data qubit",
        "Steane: 24 CNOTs on 7 data qubits, 3.4 per data qubit",
      ],
      result: "Both codes cost about three to four CNOTs per data qubit per round, because their generators have weight at most 4. Codes with heavy generators (weight 8 or more) cost more per round and spread errors further, which is why low-weight generators are a design target.",
    },
  ],
  practice: [
    { q: "How many independent generators does a [[9,1,3]] code have?", a: "8." },
    { q: "How many elements does its stabilizer group have?", a: "2⁸ = 256 (up to phase)." },
    { q: "What is the product of XX and ZZ?", a: "−YY." },
    { q: "Do generators of a stabilizer group have to commute?", a: "Yes, all of them pairwise." },
    { q: "Syndrome of g₁g₂ in terms of g₁ and g₂?", a: "The XOR of their syndromes." },
    { q: "Number of generators of a rotated surface code with d = 7?", a: "d² − 1 = 48." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: stabilizer code", href: "/dictionary/stabilizer-code" },
  ],
  sources: [
    { label: "D. Gottesman, “Stabilizer Codes and Quantum Error Correction”, PhD thesis, arXiv:quant-ph/9705052 (1997)", note: "arXiv abstract page opened 9 December 2026. The stabilizer formalism and generator description of codes.", href: "https://arxiv.org/abs/quant-ph/9705052" },
    { label: "R. Chao and B. W. Reichardt, “Quantum error correction with only two extra qubits”, Phys. Rev. Lett. 121, 050502 (2018)", note: "arXiv abstract page opened 9 December 2026. Example of measuring generators with minimal ancillas.", href: "https://arxiv.org/abs/1705.02329" },
    { label: "QuantumAtlas worked-example check", note: "Basis counts, GF(2) ranks and CNOT tallies computed in NumPy on 9 December 2026." },
  ],
};
