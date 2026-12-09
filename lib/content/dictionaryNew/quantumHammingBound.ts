import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumHammingBound: DictionaryTerm = {
  slug: "quantum-hamming-bound",
  term: "Quantum Hamming Bound",
  shortDefinition: "A counting limit on how many logical qubits k a code of n physical qubits can carry while correcting t errors, if every correctable error needs its own syndrome: 2^{n−k} ≥ Σ_{j=0}^{t} 3^j C(n, j).",
  category: "Error Correction",
  definition: "An error-correcting code uses its checks to tell errors apart. Each check gives one bit of syndrome, and a code on n qubits that stores k logical qubits has n − k checks, so it can produce at most 2^{n−k} different syndromes. On the other side, count the errors it must handle: no error, any single-qubit error (3 kinds on each of n qubits), any two-qubit error, and so on up to t. If every error needs its own syndrome, there must be at least as many syndromes as errors. That inequality is the quantum Hamming bound, the quantum version of a classical bound from coding theory, introduced by Ekert and Macchiavello in 1996. It quickly tells you that the five-qubit code is as small as a single-error-correcting code can be, and it limits how efficiently larger codes can store information. One subtlety: degenerate codes, where different errors act identically on the stored data, do not need distinct syndromes for every error, so the bound's assumption does not strictly apply to them.",
  technicalDefinition: "For a non-degenerate [[n, k, 2t + 1]] code, the 2^{n−k} syndromes must distinguish all Pauli errors of weight at most t, of which there are Σ_{j=0}^{t} 3^j C(n, j); each such error maps the 2^k-dimensional code space to an orthogonal subspace, giving 2^k Σ 3^j C(n, j) ≤ 2^n. For t = 1 this reads 2^{n−k} ≥ 1 + 3n. Asymptotically, with n → ∞ and t/n = x fixed, the rate obeys k/n ≤ 1 − h(x) − x log₂ 3, with h the binary entropy. Ekert and Macchiavello introduced quantum versions of the Hamming and Gilbert–Varshamov bounds. Gottesman constructed an infinite class of codes saturating the bound for t = 1, encoding k = n − j − 2 qubits in n = 2^j qubits. Codes that meet the bound with equality, like the [[5,1,3]] code, are called perfect.",
  analogy: "A hotel with a fixed number of rooms (syndromes) must give each guest (possible error) a separate room. If the guest list is longer than the room count, someone cannot be housed, unless some guests are happy to share (degeneracy).",
  useCases: [
    "Finding the smallest possible code for a given number of correctable errors",
    "Upper-bounding the rate of good quantum codes",
    "Recognising perfect codes",
    "Comparing quantum and classical coding limits",
  ],
  relatedTerms: [
    { slug: "knill-laflamme-conditions", term: "Knill–Laflamme Conditions" },
    { slug: "five-qubit-code", term: "Five-Qubit Code" },
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "steane-code", term: "Steane Code" },
    { slug: "code-distance", term: "Code Distance" },
    { slug: "qldpc-code", term: "qLDPC Code" },
  ],
  misconceptions: [
    "The bound is not guaranteed for degenerate codes. Its counting assumes each error needs its own syndrome.",
    "Meeting the bound does not mean a code exists. The bound is necessary, not sufficient.",
    "It is not the only limit. Other bounds on quantum codes can be tighter in some regimes.",
    "Quantum codes do not just copy classical ones. Each qubit has three error types, so a quantum code needs far more syndromes than a classical code of the same length.",
  ],
  comparison: [
    "Quantum versus classical Hamming bound: classical single-error correction needs 1 + n syndromes; quantum needs 1 + 3n.",
    "Hamming bound versus Gilbert–Varshamov bound: Hamming is an upper limit on rate; Gilbert–Varshamov shows good codes exist at a lower rate.",
    "Hamming bound versus Knill–Laflamme conditions: the conditions decide whether a given code corrects a given error set; the bound says how small any such code can be.",
    "Perfect versus non-perfect codes: perfect codes use every syndrome exactly; others leave some unused.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "t = 1 form", value: "2^{n−k} ≥ 1 + 3n" },
    { label: "Introduced", value: "Ekert and Macchiavello, arXiv 1996" },
    { label: "Saturating family (t = 1)", value: "[[2^j, 2^j − j − 2, 3]] (Gottesman 1996)" },
    { label: "Asymptotic rate limit hits zero at", value: "t/n ≈ 0.189" },
  ],
  article: [
    {
      h: "Counting syndromes against errors",
      p: [
        "With t = 1 the bound is easy to apply by hand. For one logical qubit, n − 1 checks give 2^{n−1} syndromes, and 1 + 3n errors need them. At n = 4: 8 < 13, impossible. At n = 5: 16 = 16, possible with nothing to spare. For two correctable errors the error count jumps to 1 + 3n + 9C(n, 2), and the smallest n allowed for one logical qubit is 10. For three errors it is 15.",
        "For large codes the bound becomes a limit on the rate k/n. If a fraction x of qubits may be in error, the rate can be at most 1 − h(x) − x log₂ 3. At x = 1% this allows a rate of up to 0.90, at 5% up to 0.63 and at 10% up to 0.37, and it reaches zero at x ≈ 18.9%. Real codes with efficient decoders sit well below these numbers, but the bound shows how much room is left.",
      ],
      formula: [
        "2^{n−k} ≥ Σ_{j=0}^{t} 3^j C(n, j)",
        "t = 1:  2^{n−k} ≥ 1 + 3n",
        "Rate: k/n ≤ 1 − h(t/n) − (t/n) log₂ 3",
      ],
    },
    {
      h: "Smallest n allowed for one logical qubit",
      table: {
        head: ["Correctable errors t", "Errors to distinguish at that n", "Syndromes 2^{n−1}", "Smallest n"],
        rows: [
          ["1", "1 + 15 = 16", "16", "5"],
          ["2", "1 + 30 + 405 = 436", "512", "10"],
          ["3", "1 + 45 + 945 + 12,285 = 13,276", "16,384", "15"],
        ],
        caption: "For non-degenerate codes; computed in NumPy.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Gottesman's saturating family",
      setup: "Gottesman's codes encode k = n − j − 2 qubits in n = 2^j qubits and correct one error. Compare k with the largest k the bound allows, n − log₂(1 + 3n), for j = 3, 4, 5, 6.",
      steps: [
        "j = 3: n = 8, k = 3; bound allows 8 − log₂ 25 = 3.36",
        "j = 4: n = 16, k = 10; bound allows 16 − log₂ 49 = 10.39",
        "j = 5: n = 32, k = 25; bound allows 25.40",
        "j = 6: n = 64, k = 56; bound allows 56.41",
      ],
      result: "In every case k equals the largest whole number the bound permits, which is what 'saturating' means here. The rate k/n approaches 1 as j grows, because single-error correction costs only about log₂(3n) checks.",
    },
    {
      title: "Quantum versus classical at length 7",
      setup: "A classical single-error-correcting code of length 7 must distinguish 1 + 7 = 8 situations; a quantum one must distinguish 1 + 3 × 7 = 22. Compare with the classical Hamming code [7, 4] and the Steane code [[7, 1, 3]].",
      steps: [
        "Classical: 3 checks give 8 syndromes, exactly enough: 4 data bits, a perfect code",
        "Quantum: 22 situations need at least 5 checks (32 syndromes), so k ≤ 2",
        "The Steane code uses 6 checks for k = 1, leaving 64 − 22 = 42 syndromes unused",
      ],
      result: "Each qubit can fail in three ways, so quantum codes need roughly log₂ 3 more checks per qubit position. The Steane code is not perfect, but its CSS structure makes its checks and gates simpler than the five-qubit code's.",
    },
    {
      title: "Where the rate limit vanishes",
      setup: "Solve 1 − h(x) − x log₂ 3 = 0 for the error fraction x at which no positive rate is allowed.",
      steps: [
        "x = 0.10: 1 − 0.469 − 0.158 = 0.37",
        "x = 0.15: 1 − 0.610 − 0.238 = 0.15",
        "Root by bisection: x ≈ 0.189",
      ],
      result: "Non-degenerate codes cannot have positive rate if more than about 19% of qubits may be in error. Degenerate codes are not bound by this counting argument, which is one reason degeneracy is studied so closely.",
    },
    {
      title: "How many syndromes go unused?",
      setup: "For the five-qubit, Steane and Shor codes, compare the number of syndromes 2^{n−k} with the 1 + 3n single-qubit errors.",
      steps: [
        "Five-qubit: 16 syndromes, 16 errors, 0 unused (perfect)",
        "Steane: 64 syndromes, 22 errors, 42 unused",
        "Shor: 256 syndromes, 28 errors, 228 unused, but some single-qubit errors share a syndrome because the code is degenerate",
      ],
      result: "Unused syndromes are not waste: they can flag some two-qubit errors. Shared syndromes in the Shor code are not failures either, because the errors sharing them act identically on the stored data.",
    },
  ],
  practice: [
    { q: "Quantum Hamming bound for t = 1?", a: "2^{n−k} ≥ 1 + 3n." },
    { q: "Smallest n to correct one error on one logical qubit?", a: "5." },
    { q: "Smallest n for two errors (non-degenerate)?", a: "10." },
    { q: "Who introduced the quantum Hamming bound?", a: "Ekert and Macchiavello (1996)." },
    { q: "Largest k for n = 16, t = 1?", a: "10 (Gottesman's [[16, 10, 3]])." },
    { q: "Why doesn't the bound strictly apply to degenerate codes?", a: "Different errors that act identically on the code space can share a syndrome." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: five-qubit code", href: "/dictionary/five-qubit-code" },
    { label: "Dictionary: Knill–Laflamme conditions", href: "/dictionary/knill-laflamme-conditions" },
  ],
  sources: [
    { label: "A. Ekert and C. Macchiavello, “Error correction in quantum communication”, arXiv:quant-ph/9602022 (1996)", note: "arXiv abstract page opened 9 December 2026. Introduces quantum Hamming and Gilbert–Varshamov bounds.", href: "https://arxiv.org/abs/quant-ph/9602022" },
    { label: "D. Gottesman, “A class of quantum error-correcting codes saturating the quantum Hamming bound”, Phys. Rev. A 54, 1862 (1996)", note: "arXiv abstract page opened 9 December 2026. Source of the k = n − j − 2, n = 2^j family.", href: "https://arxiv.org/abs/quant-ph/9604038" },
    { label: "QuantumAtlas worked-example check", note: "Bound evaluations, smallest-n search and the rate root computed in NumPy on 9 December 2026." },
  ],
};
