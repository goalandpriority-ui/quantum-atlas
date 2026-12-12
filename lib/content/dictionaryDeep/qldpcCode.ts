import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const qldpcCode: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Sparse checks, many logical qubits",
      p: [
        "A quantum low-density parity-check (qLDPC) code is a stabilizer code in which every check acts on only a few qubits and every qubit takes part in only a few checks, no matter how large the code grows. The surface code is itself a qLDPC code, with checks of weight four on a flat grid. What people usually mean by “qLDPC codes”, though, are codes that keep the sparse checks but drop the requirement of a flat, nearest-neighbour layout, and in exchange encode many logical qubits per block with good distance.",
        "The motivation is overhead. A surface code encodes one logical qubit per patch, so its qubit count grows as the number of logical qubits times d². Good qLDPC codes can encode many logical qubits in one block with a much smaller total.",
      ],
      formula: [
        "code parameters:  [[n, k, d]]  (physical, logical, distance)",
        "encoding rate:  k / n",
        "2D local codes (Bravyi–Poulin–Terhal bound):  k d² = O(n)",
        "good qLDPC families:  k ∝ n  and  d ∝ n  (Panteleev–Kalachev, 2022)",
      ],
    },
    {
      h: "Why flat layouts are limited",
      p: [
        "Bravyi, Poulin and Terhal proved in 2010 that codes with local checks on a 2D grid satisfy k d² ≤ c n, where c depends only on how local the checks are. The surface code sits at this limit with k = 1. To beat it, some checks must connect distant qubits. That is the hardware price: qLDPC codes need long-range couplers, multi-layer wiring, movable qubits (atoms or ions), or photonic links.",
      ],
    },
    {
      h: "Families you will meet",
      table: {
        head: ["Family", "Idea", "Note"],
        rows: [
          ["Hypergraph product codes", "Combine two classical codes into a quantum one", "Simple to construct; distance grows only as √n"],
          ["Lifted and balanced product codes", "Products with group symmetries", "Panteleev–Kalachev (2022) gave the first good (linear-rate, linear-distance) family"],
          ["Bivariate bicycle codes", "Checks built from two commuting cyclic shifts", "IBM's [[144, 12, 12]] “gross” code, threshold about 0.8% (see the research page)"],
          ["Quantum Tanner codes", "Codes on expander complexes", "Also good; related constructions"],
          ["Hyperbolic surface codes", "Surface codes on curved (negatively curved) tilings", "Better rate than flat surface codes, still local in a curved geometry"],
        ],
      },
    },
    {
      h: "Costs beyond connectivity",
      list: [
        "Decoding: matching decoders do not apply; belief propagation with ordered-statistics post-processing (BP+OSD) and newer decoders are used, and they are slower.",
        "Logical gates: with many logical qubits in one block, acting on one of them without disturbing the others needs extra machinery, such as ancilla blocks or lattice-surgery-like measurements.",
        "Syndrome circuits: higher-weight checks and longer-range connections make fault-tolerant scheduling harder.",
        "A common plan is to use qLDPC codes as dense memory and surface-code-like regions or other methods for computation.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Gross code versus surface code",
      setup: "IBM's gross code is [[144, 12, 12]] and needs 144 more qubits for checks, 288 in total. Compare with 12 rotated surface-code patches of distance 12 (d² data plus d² − 1 ancillas each).",
      steps: [
        "Surface code per logical qubit: 144 + 143 = 287",
        "For 12 logical qubits: 12 × 287 = 3,444",
        "Gross code: 288",
        "Ratio: 3,444 / 288 ≈ 12",
      ],
      result: "Roughly twelve times fewer physical qubits for the same number of logical qubits and the same distance, consistent with the “about ten times” saving reported in the paper.",
    },
    {
      title: "Encoding rate",
      setup: "Compare k/n for the two codes above, counting all physical qubits.",
      steps: [
        "Surface code (d = 12): 1/287 ≈ 0.35%",
        "Gross code: 12/288 ≈ 4.2%",
      ],
      result: "About 4% of the physical qubits carry logical information in the gross code, against well under 1% for the surface code.",
    },
    {
      title: "A hypergraph product",
      setup: "Take the classical [7, 4, 3] Hamming code (7 bits, 3 checks) and form its hypergraph product with itself. For a full-rank check matrix, n = n₁n₂ + m₁m₂ and k = k₁k₂.",
      steps: [
        "n = 7 × 7 + 3 × 3 = 58",
        "k = 4 × 4 = 16",
        "d = 3 (the smaller of the classical distances)",
      ],
      result: "A [[58, 16, 3]] code: 16 logical qubits with distance 3 in 58 qubits. A distance-3 rotated surface code uses 17 qubits for one logical qubit, so 16 would need 272.",
    },
  ],
  practice: [
    { q: "What makes a code 'low-density'?", a: "Each check acts on a bounded number of qubits and each qubit is in a bounded number of checks." },
    { q: "Is the surface code a qLDPC code?", a: "Yes, but with k = 1 per patch; 'qLDPC' usually refers to codes with much better rate." },
    { q: "What does the Bravyi–Poulin–Terhal bound limit?", a: "Codes with local checks in 2D: k d² = O(n)." },
    { q: "What are the parameters of IBM's gross code?", a: "[[144, 12, 12]]." },
    { q: "Name one extra cost of qLDPC codes.", a: "Long-range connectivity (or harder decoding, or harder logical gates)." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Surface code overhead calculator", href: "/calculators/surface-code-overhead-calculator" },
    { label: "Dictionary: stabilizer code", href: "/dictionary/stabilizer-code" },
    { label: "Dictionary: surface code", href: "/dictionary/surface-code" },
  ],
  sources: [
    { label: "S. Bravyi, D. Poulin and B. Terhal, “Tradeoffs for reliable quantum information storage in 2D systems”, arXiv:0909.5200 (Physical Review Letters 104, 050503, 2010)", note: "Opened 12 Dec 2026. Shows that k d² = O(n) for 2D codes with local checks, with a constant that depends only on the locality of the checks.", href: "https://arxiv.org/abs/0909.5200" },
    { label: "J.-P. Tillich and G. Zémor, “Quantum LDPC codes with positive rate and minimum distance proportional to n^½”, arXiv:0903.0566 (IEEE Transactions on Information Theory, 2014)", note: "Opened 12 Dec 2026. Quantum LDPC codes with fixed non-zero rate whose minimum distance grows as the square root of the block length.", href: "https://arxiv.org/abs/0903.0566" },
    { label: "S. Bravyi et al., “High-threshold and low-overhead fault-tolerant quantum memory” (2024)", note: "Gross code.", href: "/research/bravyi-high-threshold-low-overhead-memory-2024" },
    { label: "P. Panteleev and G. Kalachev, “Asymptotically good quantum and locally testable classical LDPC codes” (2022)", note: "", href: "/research/panteleev-kalachev-good-qldpc-codes-2022" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
