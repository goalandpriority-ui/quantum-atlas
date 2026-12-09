import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const logicalOperator: DictionaryTerm = {
  slug: "logical-operator",
  term: "Logical Operator",
  shortDefinition: "An operator on the physical qubits of an error-correcting code that leaves the code space in place but changes the encoded information, such as the encoded X̄ or Z̄; it commutes with every stabilizer without being one.",
  category: "Error Correction",
  definition: "An error-correcting code stores a few logical qubits inside many physical ones. The checks of the code (the stabilizers) are chosen so that the stored state is unchanged by them. A logical operator is the opposite kind of object: it also passes every check, so the code cannot see it, but it does change the stored data. Logical X̄ flips the encoded bit, and logical Z̄ flips the encoded phase. This dual nature is why logical operators matter twice. When we want to compute, they are the gates we apply on purpose. When noise strikes, a chain of physical errors that happens to form a logical operator is exactly the kind of error that slips past the code. The smallest number of qubits any logical operator touches is the code distance, so finding short logical operators is the same as finding a code's weak spots.",
  technicalDefinition: "For a stabilizer code with stabilizer group S on n qubits, a logical Pauli operator is an element of the normalizer N(S) (Paulis commuting with all of S) that is not in S (up to phase). For an [[n, k, d]] code, |N(S)| = 2^{n+k} and |S| = 2^{n−k} (ignoring phases), so N(S)/S has 4^k cosets: one per logical Pauli. Each coset contains 2^{n−k} physically different operators that act identically on the code space, because they differ by a stabilizer. Logical operators come in anticommuting pairs X̄_j, Z̄_j for j = 1 … k, which generate the logical Pauli group. The distance is d = min{wt(P) : P ∈ N(S) \\ S}. Reading a logical Z̄ out destructively is done by measuring the physical qubits in a product basis and computing the parity that Z̄ represents, after classical correction.",
  analogy: "A bank vault checks that every gold bar in it still weighs exactly one kilogram. A clever thief who swaps every bar for a different bar of the same weight passes every check, yet the vault's contents have changed. Logical operators are those weight-preserving swaps: invisible to the checks, but they change what is stored.",
  useCases: [
    "Defining encoded gates and measurements on logical qubits",
    "Finding the distance of a code (the shortest logical operator)",
    "Designing decoders: the decoder's job is to avoid completing a logical operator",
    "Reading out a logical qubit from destructive physical measurements",
  ],
  relatedTerms: [
    { slug: "logical-qubit", term: "Logical Qubit" },
    { slug: "stabilizer-generator", term: "Stabilizer Generator" },
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "code-distance", term: "Code Distance" },
    { slug: "transversal-gate", term: "Transversal Gate" },
    { slug: "steane-code", term: "Steane Code" },
  ],
  misconceptions: [
    "A logical operator does not have a single physical form. Multiplying it by any stabilizer gives another operator with exactly the same effect on encoded data.",
    "Logical operators are not errors by definition. Applied on purpose they are gates; produced by noise they are the uncorrectable errors.",
    "A heavy logical operator is not 'more logical'. Its weight depends on which representative you pick; only the minimum weight, the distance, is a property of the code.",
    "Commuting with all stabilizers is not enough to be a logical operator. Stabilizers themselves commute with all stabilizers but act trivially on the code.",
  ],
  comparison: [
    "Logical operator versus stabilizer: both commute with all stabilizers; stabilizers act as the identity on the code space, logical operators do not.",
    "Logical operator versus detectable error: a detectable error anticommutes with at least one stabilizer and so trips a check; a logical operator trips none.",
    "Logical Pauli versus logical gate: logical Paulis are in the normalizer of S; logical gates such as H̄ or T̄ need not be Paulis at all.",
    "Physical versus logical weight: a logical operator on a surface code of distance d touches at least d qubits, while each check touches only 4.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Defined as", value: "Element of N(S) not in S" },
    { label: "Logical classes", value: "4^k for k logical qubits" },
    { label: "Representatives per class", value: "2^{n−k}" },
    { label: "Minimum weight", value: "The code distance d" },
  ],
  article: [
    {
      h: "Many faces of one operator",
      p: [
        "In the three-qubit bit-flip code, logical Z̄ can be written as Z₁, Z₂ or Z₃, or as Z₁Z₂Z₃. All four act identically on a|000⟩ + b|111⟩, because they differ by the stabilizers Z₁Z₂ and Z₂Z₃. This freedom is not a curiosity. In a surface code, a logical Z̄ is a string of Z operators running from one boundary to the opposite one, and it can be bent along any path; a decoder that applies corrections only needs to make sure that the combined error-plus-correction is not such a string.",
        "The bookkeeping is simple in the binary (symplectic) picture. Every Pauli on n qubits is a 2n-bit vector, and two Paulis commute when their symplectic product is 0. The normalizer is the set of vectors orthogonal (symplectically) to every stabilizer generator, a subspace of dimension n + k. The stabilizers form a subspace of dimension n − k inside it. The quotient has dimension 2k, matching k pairs of X̄ and Z̄.",
      ],
      formula: [
        "P is logical  ⇔  [P, s] = 0 for all s ∈ S  and  P ∉ S",
        "|N(S)| = 2^{n+k},  |S| = 2^{n−k},  |N(S)/S| = 4^k",
        "d = min{ wt(P) : P ∈ N(S) \\ S }",
      ],
    },
    {
      h: "Logical operators of common codes",
      table: {
        head: ["Code", "X̄ (one choice)", "Z̄ (one choice)", "Minimum weight"],
        rows: [
          ["Bit-flip [[3,1,1]] vs Z", "X₁X₂X₃", "Z₁", "1 (for Z)"],
          ["Five-qubit [[5,1,3]]", "XXXXX", "ZZZZZ", "3"],
          ["Steane [[7,1,3]]", "X on 3 qubits of a weight-3 Hamming codeword", "Z on the same 3 qubits", "3"],
          ["Rotated surface code, distance d", "X string across the patch", "Z string across the other way", "d"],
        ],
        caption: "Each operator can be multiplied by any stabilizer without changing its logical action.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Counting the logical operators of the five-qubit code",
      setup: "Enumerate all 4⁵ = 1,024 Pauli strings on five qubits (ignoring phases). Keep those that commute with the four generators XZZXI, IXZZX, XIXZZ and ZXIXZ, and sort them into stabilizers and logicals.",
      steps: [
        "Strings commuting with all four generators: 64 = 2^{5+1}",
        "Of these, 16 are stabilizers: the identity and 15 operators of weight 4",
        "The other 48 are nontrivial logical operators: 30 of weight 3 and 18 of weight 5",
        "48 = 3 × 16: three logical classes (X̄, Ȳ, Z̄), each with 16 representatives",
      ],
      result: "No logical operator has weight 1 or 2, so the distance is 3. The count matches the formula 2^{n−k} = 16 representatives per class. Numbers from a NumPy enumeration.",
    },
    {
      title: "Weight-3 forms of Steane's logical X",
      setup: "In the Steane code, X̄ can be any X-type operator whose support is an odd-weight codeword of the [7,4] Hamming code. Count the lightest forms.",
      steps: [
        "The 16 Hamming codewords have weights 0 (once), 3 (seven times), 4 (seven times) and 7 (once)",
        "Odd-weight codewords give X̄: seven of weight 3 and one of weight 7 (X on all qubits)",
        "Even-weight codewords give the eight X-type stabilizers (including the identity)",
      ],
      result: "There are seven different weight-3 ways to write X̄. Any one of them can be used to apply X̄ or to describe what an uncorrectable error looks like. A decoder fails exactly when its correction completes one of these 16 X̄ representatives.",
    },
    {
      title: "Reading out a logical qubit with one bad bit",
      setup: "A Steane-code qubit is measured destructively in the Z basis and returns the bit string 1011011. Recover the logical value. (Z̄ = Z on all seven qubits, so the logical bit is the parity of a corrected codeword.)",
      steps: [
        "Raw parity: 1 + 0 + 1 + 1 + 0 + 1 + 1 = 5, odd, which would read as logical 1",
        "Hamming syndrome of the string: (1, 1, 1), which points to position 7",
        "Flip bit 7: 1011010, a valid codeword of weight 4",
        "Corrected parity is even: logical 0",
      ],
      result: "One flipped bit changed the raw parity and would have given the wrong answer. Decoding the classical string first, then evaluating the logical operator, gives the right one. This is how logical measurements are processed in experiments.",
    },
    {
      title: "Why the decoder thinks in logical classes",
      setup: "In the bit-flip code, an X₁ error occurs. The syndrome (Z₁Z₂, Z₂Z₃) = (1, 0). Compare two corrections: X₁ and X₂X₃.",
      steps: [
        "X₁ · X₁ = I: the state is restored",
        "X₁ · X₂X₃ = X₁X₂X₃ = X̄: a logical bit flip",
        "Both corrections clear the syndrome, but they lie in different logical classes",
        "At error rate p, X₁ alone has probability about p, while X₂X₃ has about p²; the decoder picks the more likely class",
      ],
      result: "Clearing the syndrome is easy; picking the right logical class is the real job. Every decoder, from lookup tables to matching, is a rule for choosing among classes that all explain the same syndrome.",
    },
  ],
  practice: [
    { q: "How many logical Pauli classes does a code with k = 2 have?", a: "4² = 16, including the identity." },
    { q: "How many representatives does each logical class of the Steane code have?", a: "2^{7−1} = 64." },
    { q: "What is the shortest logical operator's weight called?", a: "The code distance." },
    { q: "Is ZZZZZ a logical operator of the five-qubit code?", a: "Yes: it is a representative of Z̄." },
    { q: "Raw Steane readout 0000001: what is the logical value?", a: "Syndrome points to bit 7; corrected string 0000000; logical 0." },
    { q: "Does a stabilizer change the encoded state?", a: "No. It acts as the identity on the code space." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Learn: quantum error correction", href: "/learn/quantum-error-correction" },
  ],
  sources: [
    { label: "D. Gottesman, “Stabilizer Codes and Quantum Error Correction”, PhD thesis, arXiv:quant-ph/9705052 (1997)", note: "arXiv abstract page opened 9 December 2026. Standard reference for normalizers and logical operators.", href: "https://arxiv.org/abs/quant-ph/9705052" },
    { label: "E. Dennis, A. Kitaev, A. Landahl and J. Preskill, “Topological quantum memory”, J. Math. Phys. 43, 4452 (2002)", note: "arXiv abstract page opened 9 December 2026. Encoded operations as nontrivial homology cycles.", href: "https://arxiv.org/abs/quant-ph/0110143" },
    { label: "QuantumAtlas worked-example check", note: "Five-qubit enumeration, Hamming weights and readout decoding computed in NumPy on 9 December 2026." },
  ],
};
