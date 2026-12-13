import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const fiveQubitCode: DictionaryTerm = {
  slug: "five-qubit-code",
  term: "Five-Qubit Code",
  shortDefinition: "The smallest quantum code that can correct an arbitrary error on any single qubit: five physical qubits encode one logical qubit, with four stabilizers that are cyclic shifts of XZZXI. It is a [[5, 1, 3]] 'perfect' code, but not a CSS code.",
  category: "Error Correction",
  definition: "How few qubits are needed to protect one qubit against any single-qubit error? Each of the n qubits can suffer an X, Y or Z error, giving 3n possible errors plus 'no error', and the syndrome must tell them apart. With n − 1 checks there are 2^{n−1} syndromes, so 2^{n−1} ≥ 3n + 1, which first holds at n = 5. In 1996 two groups (Laflamme, Miquel, Paz and Zurek; and Bennett, DiVincenzo, Smolin and Wootters) found a code that meets this bound exactly. Its four checks mix X and Z on the same check, so it cannot be split into separate bit-flip and phase-flip parts the way CSS codes can. That compactness comes at a price: syndrome circuits need both controlled-X and controlled-Z interactions, and its logical gates are harder to implement fault tolerantly than in the Steane code. It remains the standard example of a perfect code and has been demonstrated on NMR, ion and superconducting devices.",
  technicalDefinition: "Stabilizer generators: g₁ = XZZXI, g₂ = IXZZX, g₃ = XIXZZ, g₄ = ZXIXZ; the fifth cyclic shift ZZXIX equals g₁g₂g₃g₄, so the code is invariant under cyclic permutation of qubits. Logical operators X̄ = XXXXX and Z̄ = ZZZZZ, with minimum-weight representatives of weight 3, giving distance 3. The 15 single-qubit Pauli errors have 15 distinct non-zero syndromes, saturating the quantum Hamming bound 2^{n−k} ≥ 1 + 3n; the code is non-degenerate at weight 1. It is not CSS: no choice of generators separates into pure X and pure Z checks. Its generators mix X and Z in the same operator, so unlike the Steane code it is not a CSS code.",
  analogy: "A five-member team where each of four referees watches four players with different rules (some check for fouls, some for offside). Every possible single offence by a single player produces a unique pattern of referee whistles, with no pattern wasted. It is efficient, but the referees' rules are complicated.",
  useCases: [
    "Smallest possible single-error-correcting quantum memory",
    "Benchmark for small-scale QEC experiments",
    "Teaching the quantum Hamming bound and non-CSS stabilizer codes",
    "Building block in some concatenation and code-switching schemes",
  ],
  relatedTerms: [
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "steane-code", term: "Steane Code" },
    { slug: "shor-code", term: "Shor Code" },
    { slug: "css-code", term: "CSS Code" },
    { slug: "code-distance", term: "Code Distance" },
    { slug: "syndrome-measurement", term: "Syndrome Measurement" },
  ],
  misconceptions: [
    "Fewer qubits does not mean simpler hardware. Mixed X/Z checks need more varied two-qubit interactions than CSS codes.",
    "The weight-5 operators XXXXX and ZZZZZ are not the only logicals. Multiplying by stabilizers gives weight-3 versions, which is what sets the distance.",
    "Perfect does not mean best in every respect. It means the syndromes are used exactly, not that its threshold or gates are best.",
    "The five-qubit code cannot correct two errors. Distance 3 corrects only one.",
  ],
  comparison: [
    "Five-qubit versus Steane code: 5 against 7 qubits; Steane is CSS with transversal Cliffords, the five-qubit code is not.",
    "Five-qubit versus Shor code: the five-qubit code is non-degenerate and minimal; the Shor code is degenerate and larger.",
    "Five-qubit code versus surface code: the five-qubit code is a fixed small code; the surface code grows in distance on a grid.",
    "Five-qubit code versus four-qubit [[4, 2, 2]] code: the four-qubit code only detects single errors; five qubits are needed to correct them.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Parameters", value: "[[5, 1, 3]]" },
    { label: "Stabilizers", value: "Cyclic shifts of XZZXI" },
    { label: "Single-qubit errors", value: "15, with 15 distinct syndromes" },
    { label: "Type", value: "Non-CSS, perfect, cyclic" },
  ],
  article: [
    {
      h: "Reading the checks",
      p: [
        "Each check acts on four of the five qubits: X on two, Z on two. An X error on a qubit is caught by the checks that have Z (or Y) on that qubit; a Z error by the checks that have X there; a Y error by both kinds. Because of the cyclic pattern, every qubit sits under each type of Pauli in a different set of checks, and the 15 resulting syndromes are all different. For example, X₁ anticommutes only with g₄ (syndrome 0001), Z₁ with g₁ and g₃ (1010), and Y₁ with g₁, g₃ and g₄ (1011): Y's syndrome is the XOR of X's and Z's, as it must be.",
        "The checks are not independent of the cyclic symmetry: the fifth shift ZZXIX is the product of the four generators. Shifting every qubit one place round the ring maps the code to itself, which makes syndrome tables easy to write down: once you know qubit 1's three syndromes, the others follow by rotation.",
      ],
      formula: [
        "g₁ = XZZXI, g₂ = IXZZX, g₃ = XIXZZ, g₄ = ZXIXZ",
        "g₁g₂g₃g₄ = ZZXIX",
        "Quantum Hamming bound: 2^{n−k} ≥ 1 + 3n  → 16 ≥ 16 at n = 5",
        "syndrome(Y_j) = syndrome(X_j) ⊕ syndrome(Z_j)",
      ],
    },
    {
      h: "Some syndromes (g₁g₂g₃g₄)",
      table: {
        head: ["Error", "Syndrome"],
        rows: [
          ["X₁", "0001"],
          ["Z₁", "1010"],
          ["Y₁", "1011"],
          ["X₂", "1000"],
          ["Z₃", "0010"],
        ],
        caption: "Computed by checking commutation in NumPy; all 15 single-qubit errors give distinct non-zero syndromes.",
      },
    },
  ],
  workedExamples: [
    {
      title: "The fifth shift is not new",
      setup: "Multiply the four generators XZZXI, IXZZX, XIXZZ and ZXIXZ and compare with the fifth cyclic shift ZZXIX.",
      steps: [
        "Matrix product of the four 32 × 32 operators equals ZZXIX exactly (with sign +1)",
        "So only four of the five shifts are independent",
        "5 qubits − 4 checks = 1 logical qubit",
      ],
      result: "The cyclic symmetry is built in without adding constraints. Experiments often measure all five shifts anyway, because the redundant check helps detect measurement errors.",
    },
    {
      title: "Finding the distance by brute force",
      setup: "Search all 4⁵ − 1 = 1,023 non-identity Pauli strings on five qubits for those that commute with every check but act non-trivially on the code space. What is the smallest weight?",
      steps: [
        "Weight 1 and 2: none are logical operators (every one is detected)",
        "Weight 3: logical operators exist",
        "Minimum weight 3, so the distance is 3",
      ],
      result: "The obvious logicals XXXXX and ZZZZZ have weight 5, but multiplying by stabilizers brings them down to weight 3. The distance is set by the smallest representative, not the most natural-looking one.",
    },
    {
      title: "A smaller syndrome circuit",
      setup: "Count the two-qubit gates to measure every check once with one ancilla per check, for the five-qubit, Steane and Shor codes.",
      steps: [
        "Five-qubit: 4 checks × weight 4 = 16",
        "Steane: 6 checks × weight 4 = 24",
        "Shor: 6 × 2 + 2 × 6 = 24",
      ],
      result: "The five-qubit code is cheapest per round as well as in qubits. Its disadvantage appears in logical gates and in fault-tolerant ancilla preparation, not in raw syndrome cost.",
    },
    {
      title: "Using the syndrome table",
      setup: "The measured syndrome is 1011. Which correction should be applied, and what if the syndrome had been 1010?",
      steps: [
        "1011 matches Y₁, so apply Y to qubit 1",
        "1010 matches Z₁, so apply Z to qubit 1",
        "Because the code is non-degenerate for single errors, each syndrome has exactly one weight-1 explanation",
      ],
      result: "A lookup table of 15 entries is a complete decoder for single errors. Two simultaneous errors produce some syndrome in the same table and are miscorrected, which is expected at distance 3.",
    },
    {
      "title": "Every weight-2 error is fatal",
      "setup": "With perfect syndrome measurement, compare the five-qubit code's block failure rate with an unprotected qubit when each qubit independently suffers some Pauli error with probability p.",
      "steps": [
        "The code is perfect: each of the 16 syndromes points to exactly one correction of weight 0 or 1",
        "A weight-2 error E is then 'corrected' by a weight-≤1 operator C. The product EC has trivial syndrome and weight at most 3, but every non-identity stabilizer has weight 4, so EC is a logical operator: the block fails",
        "Block failure = 1 − (1 − p)⁵ − 5p(1 − p)⁴",
        "p = 0.1%: 1.0 × 10⁻⁵ (100 times better); p = 1%: 9.8 × 10⁻⁴ (10 times better); p = 5%: 2.3 × 10⁻² (only 2.2 times better)",
        "Solving failure = p gives a break-even point of about p = 13.1%"
      ],
      "result": "Because the code is perfect, it has no spare syndromes to catch any two-qubit error, unlike the Steane code, which corrects many X–Z pairs. Its pseudo-threshold of 13% assumes perfect checks; with noisy 16-CNOT syndrome circuits the real figure is far lower."
    },
  ],
  practice: [
    { q: "What is the first generator of the five-qubit code?", a: "XZZXI." },
    { q: "Why is it called perfect?", a: "It saturates the quantum Hamming bound: 16 syndromes for 1 + 15 cases." },
    { q: "Is the five-qubit code CSS?", a: "No." },
    { q: "Minimum weight of a logical operator?", a: "3." },
    { q: "Syndrome of Y₁ given X₁ → 0001 and Z₁ → 1010?", a: "1011." },
    { q: "Smallest n for a single-error-correcting code of one qubit?", a: "5." },
    {"q": "Block failure of the five-qubit code at p = 1% with perfect checks?", "a": "About 9.8 × 10⁻⁴."},
    {"q": "Can the five-qubit code ever survive a weight-2 error?", "a": "No. Every weight-2 error is mapped onto a logical operator."},
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Dictionary: stabilizer code", href: "/dictionary/stabilizer-code" },
    { label: "Dictionary: code distance", href: "/dictionary/code-distance" },
    { label: "Dictionary: Steane code", href: "/dictionary/steane-code" },
  ],
  sources: [
    { label: "R. Laflamme, C. Miquel, J. P. Paz and W. H. Zurek, “Perfect quantum error correcting code”, arXiv:quant-ph/9602019 (1996)", note: "Opened 12 Dec 2026. Encodes one qubit in five, the minimal number needed to protect against any error on a single qubit.", href: "https://arxiv.org/abs/quant-ph/9602019" },
    { label: "C. H. Bennett, D. P. DiVincenzo, J. A. Smolin and W. K. Wootters, “Mixed state entanglement and quantum error correction”, arXiv:quant-ph/9604024 (DOI 10.1103/PhysRevA.54.3824)", note: "Opened 13 Dec 2026. Links entanglement purification and quantum codes, gives hashing-based codes with rate 1 − S where S is the error entropy, and presents a simple 5-qubit single-error-correcting code.", href: "https://arxiv.org/abs/quant-ph/9604024" },
    { label: "QuantumAtlas worked-example check", note: "Generator product, syndromes and brute-force distance computed in NumPy on 9 December 2026." },
  ],
};
