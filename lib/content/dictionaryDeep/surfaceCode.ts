import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const surfaceCode: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "Layout",
      p: [
        "The surface code arranges qubits on a square grid. Data qubits hold the encoded information; between them sit measure (ancilla) qubits. Each measure qubit repeatedly checks the parity of its four neighbouring data qubits, either in the Z basis (Z-type checks, which catch bit flips) or in the X basis (X-type checks, which catch phase flips), in a checkerboard pattern. On the edges, checks involve two data qubits.",
        "In the common 'rotated' layout a patch of distance d has d² data qubits and d² − 1 measure qubits, 2d² − 1 in total, and stores one logical qubit. A logical X is a string of X operators running across the patch from one edge to the opposite edge; a logical Z runs the other way. To cause an undetected logical error, noise has to create a chain at least d qubits long.",
      ],
      formula: [
        "rotated patch:  d² data + (d² − 1) measure = 2d² − 1 qubits",
        "corrects up to ⌊(d − 1)/2⌋ errors",
        "rule of thumb:  p_L ≈ A · (p / p_th)^((d+1)/2),  A ≈ 0.1,  p_th ≈ 1%",
      ],
    },
    {
      h: "Why it became the leading code",
      list: [
        "Only nearest-neighbour connections on a 2D grid are needed, which suits superconducting chips.",
        "Every check involves at most four qubits, so syndrome circuits are short.",
        "The threshold is high: around 1% physical error per operation in circuit-level noise models, much more forgiving than older concatenated codes.",
        "Efficient decoders exist (matching, union-find, neural networks).",
        "Logical operations can be done by lattice surgery: merging and splitting patches along their edges to measure joint logical operators.",
      ],
    },
    {
      h: "Its main cost",
      p: [
        "The surface code stores just one logical qubit per patch, and the qubit count grows as d². At physical error rates near 10⁻³, a logical error rate around 10⁻¹² needs distance about 21, close to 900 physical qubits per logical qubit, before adding space for routing and magic-state factories. That overhead is the main reason for the current interest in quantum LDPC codes, which store many logical qubits per block but need longer-range connections.",
      ],
      table: {
        head: ["Distance d", "Physical qubits (2d² − 1)", "Errors corrected", "p_L at p = 10⁻³ (rule of thumb)"],
        rows: [
          ["3", "17", "1", "about 10⁻³"],
          ["5", "49", "2", "about 10⁻⁴"],
          ["7", "97", "3", "about 10⁻⁵"],
          ["11", "241", "5", "about 10⁻⁷"],
          ["21", "881", "10", "about 10⁻¹²"],
        ],
        caption: "The p_L column uses the rule-of-thumb formula with A = 0.1 and p_th = 1%; real devices differ.",
      },
    },
    {
      h: "Experimental progress",
      p: [
        "The 2023 Google experiment ran distance 3 (17 qubits) and distance 5 (49 qubits) and reported logical errors per cycle of about 3.0% and 2.9%: the larger code was better, but only just. In 2024 the same group reported that each increase of distance by 2 (3 → 5 → 7) cut the logical error per cycle by a factor Λ ≈ 2.14, reaching about 0.143% per cycle at distance 7. A Λ above 1 is the experimental signature of operating below threshold. These figures are the group's own claims, as summarised on our research pages.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Qubits for a distance-7 patch",
      setup: "Count data and measure qubits.",
      steps: [
        "Data: 7² = 49",
        "Measure: 49 − 1 = 48",
        "Total: 97",
      ],
      result: "This matches the qubit count used for the distance-7 memory in the 2024 experiment (which also used extra qubits for leakage removal and other tasks).",
    },
    {
      title: "Extrapolating with Λ",
      setup: "Suppose Λ = 2 and the distance-3 logical error per cycle is 3 × 10⁻³. Estimate distances 5, 7 and the distance needed for 10⁻⁶.",
      steps: [
        "d = 5: 3 × 10⁻³ / 2 = 1.5 × 10⁻³",
        "d = 7: 7.5 × 10⁻⁴",
        "Need a factor 3,000 from d = 3: 2ᵏ ≥ 3000 ⇒ k = 12 steps of +2 ⇒ d = 27",
      ],
      result: "With Λ only 2, reaching low error rates needs very large patches (d = 27 is 1,457 qubits). Raising Λ by lowering physical errors is worth far more than adding qubits.",
    },
    {
      title: "A thousand logical qubits",
      setup: "An algorithm needs 1,000 logical qubits at distance 21. Count physical qubits for the patches alone.",
      steps: [
        "Per patch: 2 × 21² − 1 = 881",
        "1,000 patches: 881,000",
      ],
      result: "Close to a million physical qubits before routing and magic-state factories, which is why published resource estimates for large algorithms often land in the hundreds of thousands to millions of qubits.",
    },
  ],
  practice: [
    { q: "How many physical qubits does a distance-9 rotated surface code patch use?", a: "2 × 81 − 1 = 161." },
    { q: "How many errors can a distance-9 patch correct?", a: "⌊8/2⌋ = 4." },
    { q: "What does Λ > 1 mean in a surface-code experiment?", a: "Larger codes give lower logical error rates: the device is below threshold." },
    { q: "Why do X-type and Z-type checks both appear?", a: "Z-type checks detect X errors, X-type checks detect Z errors; a Y error trips both." },
    { q: "Name one drawback of the surface code.", a: "Low encoding rate: one logical qubit per patch, with qubit count growing as d²." },
  ],
  tryIt: [
    { label: "Surface Code Lab: place errors and watch the syndrome", href: "/surface-code-lab" },
    { label: "Surface code overhead calculator", href: "/calculators/surface-code-overhead-calculator" },
    { label: "Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: decoder", href: "/dictionary/decoder" },
    { label: "Dictionary: code distance", href: "/dictionary/code-distance" },
  ],
  sources: [
    { label: "A. Yu. Kitaev, “Fault-tolerant quantum computation by anyons” (1997/2003)", note: "Toric code, the origin of the surface code.", href: "/research/kitaev-fault-tolerant-anyons-2003" },
    { label: "E. Dennis, A. Kitaev, A. Landahl and J. Preskill, “Topological quantum memory” (2002)", note: "Thresholds and decoding.", href: "/research/dennis-topological-quantum-memory-2002" },
    { label: "A. G. Fowler, M. Mariantoni, J. M. Martinis and A. N. Cleland, “Surface codes: Towards practical large-scale quantum computation” (2012)", note: "Practical layout and the rule-of-thumb formula.", href: "/research/fowler-surface-codes-2012" },
    { label: "Google Quantum AI (2023)", note: "Distance 5 versus 3.", href: "/research/google-suppressing-errors-surface-code-2023" },
    { label: "Google Quantum AI (2024)", note: "Below threshold, Λ ≈ 2.14.", href: "/research/google-below-threshold-2024" },
    { label: "QuantumAtlas worked-example check", note: "All counts and extrapolations recomputed in NumPy on 8 December 2026." },
  ],
};
