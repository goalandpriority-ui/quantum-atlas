import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const pauliGroup: DictionaryTerm = {
  slug: "pauli-group",
  term: "Pauli Group",
  shortDefinition: "The set of all tensor products of I, X, Y and Z on n qubits, with overall phases ±1 and ±i; it has 4ⁿ⁺¹ elements and is the backbone of stabilizer codes, error models and Clifford circuits.",
  category: "Math Foundations",
  definition: "The Pauli group is the collection of operators you get by placing one of I, X, Y or Z on each qubit and multiplying by one of four phases: +1, −1, +i or −i. It is closed under multiplication: the product of two Pauli strings is again a Pauli string, up to a phase. Any two elements either commute or anticommute, never anything in between. These simple rules make the Pauli group the natural language for quantum errors, for the checks that error-correcting codes measure, and for the circuits (Clifford circuits) that can be simulated efficiently on a classical computer.",
  technicalDefinition: "The n-qubit Pauli group is P_n = {i^k P₁ ⊗ … ⊗ P_n : k ∈ {0, 1, 2, 3}, P_j ∈ {I, X, Y, Z}}, of order 4ⁿ⁺¹. Every element squares to ±I, and any two elements satisfy PQ = ±QP. Ignoring phases, P_n/⟨iI⟩ ≅ ℤ₂²ⁿ: a Pauli string is labelled by a bit vector (x | z) ∈ F₂²ⁿ, and two strings commute exactly when the symplectic product x·z′ + z·x′ is 0 mod 2. The 4ⁿ phase-free strings, divided by √(2ⁿ), form an orthonormal basis of 2ⁿ × 2ⁿ matrices under the Hilbert–Schmidt inner product. A stabilizer group is an abelian subgroup not containing −I; the Clifford group is the set of unitaries that map the Pauli group to itself under conjugation.",
  analogy: "The Pauli group is like the set of moves on a simple puzzle where each tile can be flipped, rotated or both. Any two sequences of moves either commute or are exactly reversed when swapped. Because the rules are this rigid, the whole puzzle can be tracked with a small table of bits rather than a full picture.",
  useCases: [
    "Describing errors: any single-qubit error can be expanded in I, X, Y, Z",
    "Defining stabilizer codes and their syndrome measurements",
    "Efficient classical simulation of Clifford circuits (Gottesman–Knill)",
    "Writing Hamiltonians and observables as sums of Pauli strings for VQE and simulation",
  ],
  relatedTerms: [
    { slug: "pauli-gates", term: "Pauli Gates" },
    { slug: "pauli-errors", term: "Pauli Errors" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "commutator", term: "Commutator" },
    { slug: "tensor-product", term: "Tensor Product" },
  ],
  misconceptions: [
    "Phases are not just decoration. XZ = −iY, and the phase decides whether a product of stabilizers is +1 or −1 on the code space.",
    "Two Pauli strings that anticommute on some qubits can still commute overall. X⊗X and Z⊗Z anticommute on each qubit but commute as strings, because two minus signs cancel.",
    "The Pauli group is not a universal gate set. Pauli gates alone, or even all Clifford gates, can be simulated efficiently; universality needs a non-Clifford gate such as T.",
  ],
  comparison: [
    "Pauli group versus Clifford group: the Pauli group is the set of operators being mapped; the Clifford group is the set of unitaries that map Paulis to Paulis. The Clifford group is much larger.",
    "Pauli group versus Pauli basis: the group includes phases and multiplication rules; the basis is the 4ⁿ phase-free strings used to expand matrices. Both are called “the Paulis” in practice.",
    "Pauli strings versus general Hermitian operators: every Hermitian operator is a real combination of Pauli strings, but a generic one needs exponentially many terms. Physical Hamiltonians usually need only polynomially many.",
    "Commute versus qubit-wise commute: Pauli strings that commute can be measured together, but only those that commute on every qubit can share a plain product-basis readout.",
  ],
  lastUpdated: "December 12, 2026",
  keyFacts: [
    { label: "Size (n qubits)", value: "4ⁿ⁺¹ elements, 4ⁿ strings without phase" },
    { label: "Commutation", value: "Always commute or anticommute" },
    { label: "Binary form", value: "2n bits (x | z), symplectic product" },
    { label: "Commuting with a given non-identity string", value: "Exactly half of all 4ⁿ strings" },
  ],
  article: [
    {
      h: "Multiplication and commutation rules",
      p: [
        "For one qubit, the products follow a cycle: XY = iZ, YZ = iX, ZX = iY, and reversing the order flips the sign. Each Pauli squares to I. For strings, multiply qubit by qubit and collect the phases. Two strings commute if they anticommute on an even number of positions, and anticommute if on an odd number. This counting rule is all a stabilizer simulator needs to decide whether an error is detected by a check.",
        "In binary form, X on a qubit is (x, z) = (1, 0), Z is (0, 1), Y is (1, 1) and I is (0, 0). A string on n qubits is a 2n-bit vector, multiplication is bitwise addition mod 2 (with a separately tracked phase), and the commutation test is a single dot product mod 2. This turns error correction into linear algebra over F₂, which is why codes can be studied with tools from classical coding theory.",
      ],
      formula: [
        "XY = iZ,  YZ = iX,  ZX = iY,   P² = I",
        "PQ = (−1)^{⟨P, Q⟩} QP,   ⟨P, Q⟩ = x·z′ + z·x′  (mod 2)",
        "|P_n| = 4ⁿ⁺¹",
        "H = Σ_P c_P P,   c_P = Tr(PH)/2ⁿ   for any Hermitian H",
      ],
    },
    {
      h: "Why errors are expanded in Paulis",
      p: [
        "Any single-qubit operator is a combination of I, X, Y and Z, and any n-qubit operator a combination of Pauli strings. If a code can correct a set of Pauli errors, it can correct any error in their linear span, because syndrome measurement projects a superposition of errors onto one Pauli error at a time. This is the discretisation of errors: the infinitely many possible small rotations reduce to a finite list of Pauli strings. Code distance is defined in this language as the smallest weight of a Pauli string that commutes with every stabilizer but is not itself a stabilizer.",
      ],
    },
    {
      h: "Counting Pauli strings",
      table: {
        head: ["Qubits n", "Phase-free strings 4ⁿ", "Weight-1 strings 3n", "Group order 4ⁿ⁺¹"],
        rows: [
          ["1", "4", "3", "16"],
          ["2", "16", "6", "64"],
          ["3", "64", "9", "256"],
          ["10", "1,048,576", "30", "4,194,304"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Multiplying two strings and checking commutation",
      setup: "Compute (X⊗Z)(Z⊗X) and decide whether X⊗Z and Z⊗X commute.",
      steps: [
        "First qubit: XZ = −iY; second qubit: ZX = iY",
        "Product: (−i)(i) Y⊗Y = Y⊗Y",
        "They anticommute on both positions: two sign flips cancel, so the strings commute",
        "Binary check: X⊗Z = (1,0 | 0,1), Z⊗X = (0,1 | 1,0); symplectic product 1·1 + 0·0 + 0·0 + 1·1 = 2 ≡ 0, so they commute",
      ],
      result: "Both methods agree, and NumPy confirms (X⊗Z)(Z⊗X) = (Z⊗X)(X⊗Z) = Y⊗Y. The binary test scales to thousands of qubits at the cost of one dot product.",
    },
    {
      title: "The stabilizer group of a three-qubit GHZ state",
      setup: "The GHZ state (|000⟩ + |111⟩)/√2 is fixed by XXX, ZZI and IZZ. List the full stabilizer group.",
      steps: [
        "Three independent generators give 2³ = 8 elements",
        "Products: ZIZ = ZZI · IZZ; XXX · ZZI = (XZ)(XZ)X = (−iY)(−iY)X = −YYX",
        "Similarly −XYY and −YXY",
        "Full group: {III, XXX, ZZI, IZZ, ZIZ, −YYX, −XYY, −YXY}; each has expectation +1 on GHZ (checked numerically)",
      ],
      result: "Eight Pauli strings with signs describe the GHZ state exactly, using a table of 3 × 6 bits plus signs instead of 8 complex amplitudes. For n qubits the saving is n generators of 2n bits versus 2ⁿ amplitudes.",
    },
    {
      title: "Writing a Hamiltonian as Pauli strings",
      setup: "Expand the two-qubit operator H = |00⟩⟨00| − |11⟩⟨11| in the Pauli basis.",
      steps: [
        "Coefficients c_P = Tr(PH)/4 for each of the 16 strings",
        "Only ZI and IZ survive: Tr(ZI·H) = 1 + 1 = 2, so c = 0.5; same for IZ",
        "H = 0.5 Z⊗I + 0.5 I⊗Z",
      ],
      result: "Two Pauli terms describe H. Hardware estimates ⟨H⟩ by measuring ZI and IZ, which commute qubit-wise and can be read from the same computational-basis shots.",
    },
    {
      "title": "Grouping Hamiltonian terms for measurement",
      "setup": "A two-qubit Hamiltonian has terms ZI, IZ, ZZ, XX and YY. Group them into sets that can be measured together.",
      "steps": [
        "ZI, IZ and ZZ commute qubit-wise: one computational-basis measurement gives all three",
        "XX, YY and ZZ commute with each other (each pair anticommutes on two positions), but not qubit-wise",
        "ZI does not commute with XX: they anticommute on one position only",
        "Two groups: {ZI, IZ, ZZ} measured in the computational basis, {XX, YY, ZZ} measured in the Bell basis (a CNOT and a Hadamard before readout)"
      ],
      "result": "Five terms need only two measurement settings. Using general commutation instead of qubit-wise commutation can reduce the number of settings further, at the cost of an entangling circuit before readout; VQE software chooses between the two."
    },
  ],
  practice: [
    { q: "What is YX?", a: "−iZ." },
    { q: "Do X⊗Y and Y⊗X commute?", a: "Yes: they anticommute on both qubits, so the signs cancel." },
    { q: "How many phase-free Pauli strings act on 4 qubits?", a: "4⁴ = 256." },
    { q: "Write Y in binary (x | z) form.", a: "(1 | 1)." },
    { q: "Of the 16 two-qubit strings, how many commute with Z⊗I?", a: "8, exactly half." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: Pauli gates", href: "/dictionary/pauli-gates" },
    { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" },
    { label: "Dictionary: stabilizer code", href: "/dictionary/stabilizer-code" },
  ],
  sources: [
    { label: "S. Aaronson and D. Gottesman, “Improved simulation of stabilizer circuits”, arXiv:quant-ph/0406196 (Physical Review A 70, 052328, 2004)", note: "Opened 11 Dec 2026. Restates the Gottesman–Knill theorem, gives a faster tableau simulation that avoids Gaussian elimination, and shows that simulating stabilizer circuits is complete for the class ParityL.", href: "https://arxiv.org/abs/quant-ph/0406196" },
    { label: "D. Gottesman, “The Heisenberg representation of quantum computers”, arXiv:quant-ph/9807006 (1998)", note: "Opened 11 Dec 2026. Tracks how Pauli operators evolve instead of states; the stabilizer operations it covers produce entanglement but fall short of full quantum computing power (the Gottesman–Knill theorem).", href: "https://arxiv.org/abs/quant-ph/9807006" },
    { label: "D. Gottesman, “Stabilizer codes and quantum error correction” (1997)", note: "", href: "/research/gottesman-stabilizer-codes-thesis-1997" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
