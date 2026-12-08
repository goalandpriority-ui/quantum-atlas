import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const logicalQubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "Physical versus logical",
      p: [
        "A physical qubit is a single device: one transmon circuit, one trapped ion, one atom. A logical qubit is the qubit an algorithm sees, stored in an error-correcting code across many physical qubits and kept alive by repeated syndrome measurement and decoding. Its two logical states, |0_L⟩ and |1_L⟩, are entangled states of the whole block. Logical operations act on the block as a whole.",
        "The point of a logical qubit is a lower error rate than its parts. Whether that is achieved depends on the code distance, on the physical error rates (which must be below the code's threshold) and on the quality of the decoder. A logical qubit made from noisy parts can be worse than a single physical qubit.",
      ],
    },
    {
      h: "How to read 'logical qubit' claims",
      p: [
        "Announcements use the term loosely, so ask these questions:",
      ],
      list: [
        "Error correction or error detection? Detection codes flag errors and discard the run (post-selection). That improves results but throws away data and does not scale to long computations.",
        "What distance? A distance-2 code detects one error but corrects none.",
        "Memory or computation? Storing a logical state is easier than doing logical gates, especially non-Clifford gates.",
        "Logical error per what? Per QEC cycle, per logical gate, or per whole experiment? The numbers are not comparable across these.",
        "Compared with what? 'Beats the physical qubit' should name which physical qubit (best, average) and which metric.",
        "How many rounds? A logical qubit should survive many cycles of correction, not one.",
      ],
    },
    {
      h: "Milestones reported so far",
      table: {
        head: ["Year", "Group (claim)", "What was reported"],
        rows: [
          ["2023", "Google", "Distance-5 surface code slightly better than distance 3 (about 2.9% vs 3.0% logical error per cycle)"],
          ["2023", "Harvard, QuEra, MIT", "Algorithms on up to 48 encoded qubits in neutral atoms, mainly with error detection"],
          ["2024", "Google", "Distance-7 surface-code memory below threshold, 0.143% error per cycle, about 2.4× the lifetime of the best physical qubit"],
        ],
        caption: "As summarised on our research pages; claims of the research groups.",
      },
    },
    {
      h: "How many will be needed",
      p: [
        "Published resource estimates for cryptographically relevant factoring or for chemistry problems beyond classical reach typically call for hundreds to a few thousand logical qubits with logical error rates around 10⁻¹⁰ to 10⁻¹⁵ per operation. Multiplied by the physical qubits per logical qubit, plus magic-state factories, this gives the 'hundreds of thousands to millions of physical qubits' figures often quoted. Better codes and better physical qubits move these numbers a lot, so treat any single figure as an estimate under stated assumptions.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Surviving many cycles",
      setup: "A logical qubit has error 0.143% per cycle. What is the chance of no logical error over 1,000 cycles?",
      steps: [
        "(1 − 0.00143)¹⁰⁰⁰ ≈ 0.239",
      ],
      result: "Only about 24%. A record logical memory is still far from what a long algorithm needs; larger distance and lower physical error are required.",
    },
    {
      title: "Error budget for a logical algorithm",
      setup: "An algorithm uses 100 logical qubits for 10⁶ cycles each. Target: total failure probability 1%.",
      steps: [
        "Total logical qubit-cycles: 100 × 10⁶ = 10⁸",
        "Allowed logical error per qubit-cycle ≈ 0.01 / 10⁸ = 10⁻¹⁰",
      ],
      result: "About 10⁷ times lower than today's best reported logical memory error per cycle.",
    },
    {
      title: "Error detection is not free",
      setup: "An error-detecting code discards any run where an error is flagged. Each run has a 10% chance of a flag.",
      steps: [
        "Runs kept: 90%",
        "For a circuit 20 times longer, the chance of no flag is about 0.9²⁰ ≈ 0.12",
      ],
      result: "Post-selection works for short circuits but the kept fraction shrinks exponentially with length. Correction, not just detection, is needed for scale.",
    },
  ],
  practice: [
    { q: "Can a logical qubit be worse than a physical qubit?", a: "Yes, if physical errors are above threshold or the encoding circuits add more errors than the code removes." },
    { q: "Is a distance-2 code an error-correcting code?", a: "It can detect a single error but cannot correct it." },
    { q: "Why are logical gates harder than logical memory?", a: "Gates must be done without spreading errors, and non-Clifford gates usually need magic-state distillation." },
    { q: "What does 'logical error per cycle' measure?", a: "The probability that one round of error correction ends with an uncorrected logical error." },
    { q: "Roughly how many physical qubits per logical qubit does a distance-21 surface code use?", a: "2 × 441 − 1 = 881." },
  ],
  tryIt: [
    { label: "Surface code overhead calculator: physical qubits per logical qubit", href: "/calculators/surface-code-overhead-calculator" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Shor Resource Lab: logical qubit counts for factoring", href: "/shor-resource-lab" },
    { label: "Dictionary: surface code", href: "/dictionary/surface-code" },
    { label: "Dictionary: logical error rate", href: "/dictionary/logical-error-rate" },
  ],
  sources: [
    { label: "Google Quantum AI (2023)", note: "Distance 5 versus 3.", href: "/research/google-suppressing-errors-surface-code-2023" },
    { label: "Google Quantum AI (2024)", note: "Below-threshold memory.", href: "/research/google-below-threshold-2024" },
    { label: "D. Bluvstein et al. (2023)", note: "Logical processor with neutral atoms.", href: "/research/bluvstein-logical-quantum-processor-2023" },
    { label: "QuantumAtlas worked-example check", note: "All numbers recomputed in NumPy on 8 December 2026." },
  ],
};
