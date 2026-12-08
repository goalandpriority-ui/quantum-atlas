import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const logicalErrorRate: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "The error rate that algorithms see",
      p: [
        "The logical error rate is how often an error-corrected (logical) qubit ends up wrong after the code and decoder have done their work. It is the number that decides whether a fault-tolerant algorithm succeeds: an algorithm that uses a hundred logical qubits for a billion steps needs a logical error rate per step far below one in a hundred billion. Physical error rates around 10⁻³ are far from that; error correction exists to bridge the gap.",
        "How the logical error rate scales with code distance is covered in the code distance and threshold theorem entries. This entry is about what the number means, how experiments measure and report it, and how to turn it into an error budget.",
      ],
    },
    {
      h: "Per what? Units matter",
      table: {
        head: ["Reported as", "Meaning", "Typical use"],
        rows: [
          ["Per cycle (per round)", "Probability of a logical error in one round of syndrome measurement", "Memory experiments; most surface-code papers"],
          ["Per logical operation", "Error of a logical gate, including the cycles it takes", "Algorithm resource estimates"],
          ["Per shot", "Probability the final logical result is wrong after the whole experiment", "Small demonstrations; must be converted"],
          ["Per qubit per cycle", "As above, for one logical qubit among several", "Multi-qubit logical experiments"],
        ],
        caption: "A per-shot error after 25 cycles can look 25 times worse than the per-cycle figure. Always check which one is quoted.",
      },
    },
    {
      h: "Converting a per-shot error to a per-cycle error",
      p: [
        "In a memory experiment the logical state is prepared, held for n cycles and measured. If each cycle independently flips the logical state with probability ε, an odd number of flips gives a wrong answer. The resulting per-shot error approaches 50% for long runs, not 100%, because two flips cancel. Experiments fit this decay to extract ε.",
      ],
      formula: [
        "P_L(n) = ½ [1 − (1 − 2ε)ⁿ]",
        "ε = ½ [1 − (1 − 2P_L(n))^(1/n)]",
      ],
    },
    {
      h: "What else goes into the reported number",
      list: [
        "Basis: X-basis and Z-basis memories can have different rates; papers often average them.",
        "Decoder: a better (slower) decoder gives a lower logical error rate from the same data. Real-time decoding is harder than offline decoding.",
        "Post-selection: discarding runs with leakage or other flagged events lowers the reported rate; the discard fraction should be reported alongside.",
        "Correlated events: rare bursts (for example from radiation) can dominate at very low rates and are not captured by a simple exponential fit.",
      ],
    },
    {
      h: "Where experiments are",
      p: [
        "Google's 2024 surface-code memory on its Willow chip reported about 0.143% logical error per cycle at distance 7, with errors falling by about 2.14 for each step of distance by 2 (see the research page). Useful algorithms need roughly 10⁻⁹ to 10⁻¹² per logical operation, so several more orders of magnitude are required, through larger distances, lower physical errors, or more efficient codes.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Per-shot to per-cycle",
      setup: "A memory experiment holds the logical qubit for 25 cycles and finds the final result wrong in 7% of shots.",
      steps: [
        "1 − 2 × 0.07 = 0.86",
        "0.86^(1/25) ≈ 0.99399",
        "ε = ½ (1 − 0.99399) ≈ 0.0030",
      ],
      result: "About 0.30% per cycle. Dividing 7% by 25 would give 0.28%, close here, but the simple division fails badly for longer runs.",
    },
    {
      title: "Distance needed for a target",
      setup: "A code has ε = 3 × 10⁻³ per cycle at distance 3 and suppression factor Λ per distance step of 2. Target: 10⁻¹² per cycle. Rotated surface code uses 2d² − 1 physical qubits.",
      steps: [
        "Λ = 2: need 2^k > 3 × 10⁹ → k ≥ 32 → d = 3 + 64 = 67 → 8,977 qubits",
        "Λ = 4: need 4^k > 3 × 10⁹ → k ≥ 16 → d = 35 → 2,449 qubits",
      ],
      result: "Doubling Λ cuts the qubits per logical qubit by more than three. Λ, not the raw logical error rate at small distance, is what makes fault tolerance affordable.",
    },
    {
      title: "Error budget for an algorithm",
      setup: "An algorithm needs 100 logical qubits for 10⁸ cycles, and we want at most a 10% chance of any logical error.",
      steps: [
        "Logical qubit-cycles: 100 × 10⁸ = 10¹⁰",
        "Required ε ≲ 0.1 / 10¹⁰ = 10⁻¹¹",
      ],
      result: "This is the kind of target behind resource estimates for factoring and chemistry, roughly eight orders of magnitude below today's best surface-code memories.",
    },
  ],
  practice: [
    { q: "Why does a long memory experiment's error approach 50%, not 100%?", a: "An even number of logical flips cancels, so the final result becomes random." },
    { q: "A paper reports 1% logical error after 10 cycles. What is ε per cycle?", a: "½(1 − 0.98^(1/10)) ≈ 0.00101, about 0.10%." },
    { q: "Name two things besides hardware that change the reported logical error rate.", a: "The decoder and post-selection (also basis, and how correlated events are handled)." },
    { q: "With Λ = 2, how much does going from d = 7 to d = 11 reduce ε?", a: "Two steps, so about four times." },
    { q: "What was Google's reported distance-7 logical error per cycle in 2024?", a: "About 0.143%." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Surface code overhead calculator", href: "/calculators/surface-code-overhead-calculator" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: code distance", href: "/dictionary/code-distance" },
    { label: "Dictionary: logical qubit", href: "/dictionary/logical-qubit" },
  ],
  sources: [
    { label: "Google Quantum AI, “Quantum error correction below the surface code threshold” (2024)", note: "0.143% per cycle at d = 7, Λ ≈ 2.14.", href: "/research/google-below-threshold-2024" },
    { label: "Google Quantum AI, “Suppressing quantum errors by scaling a surface code logical qubit” (2023)", note: "", href: "/research/google-suppressing-errors-surface-code-2023" },
    { label: "A. G. Fowler, M. Mariantoni, J. M. Martinis and A. N. Cleland, “Surface codes: towards practical large-scale quantum computation” (2012)", note: "", href: "/research/fowler-surface-codes-2012" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
