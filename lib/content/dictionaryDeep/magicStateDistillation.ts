import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. The 35p³ formula is from Bravyi and Kitaev (2005).
export const magicStateDistillation: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Making the one gate error correction cannot do cheaply",
      p: [
        "Error-correcting codes such as the surface code make Clifford gates (H, S, CNOT) cheap and reliable, but no code can make a full universal gate set transversal (the Eastin–Knill theorem; see the research page). The usual missing gate is T. The workaround is to prepare a special resource state, a magic state such as T|+⟩, and consume it with Clifford operations and a measurement to apply a T gate (gate teleportation). Magic states prepared directly are noisy. Magic state distillation, introduced by Bravyi and Kitaev in 2005 (see the research page), takes many noisy copies and, using only Clifford operations and measurements, outputs fewer copies with much lower error.",
        "Because a large algorithm needs millions to billions of T gates, the factories that distil magic states often dominate the space and time of a fault-tolerant computer. The T gate entry gives the basic error formula; this entry covers how distillation works, what factories cost and what newer methods change.",
      ],
      formula: [
        "15-to-1:  p_out ≈ 35 p_in³   (leading order)",
        "acceptance probability ≈ 1 − 15 p_in",
        "two levels:  p ≈ 35 (35 p_in³)³",
      ],
    },
    {
      h: "How the 15-to-1 protocol works",
      list: [
        "Take 15 noisy magic states and use them to apply T gates within an encoding circuit for the 15-qubit quantum Reed–Muller code, which has a transversal T gate.",
        "Measure the code's checks. If any check fails, an error was detected and the batch is discarded.",
        "If all pass, decode: one magic state comes out, wrong only if three or more errors conspired in a pattern the checks cannot see. The 35 counts those patterns at weight three.",
        "Repeat in levels: feed outputs of one level into the next for more suppression.",
      ],
    },
    {
      h: "Protocols and alternatives",
      table: {
        head: ["Method", "Idea", "Note"],
        rows: [
          ["15-to-1 (Reed–Muller)", "15 inputs, 1 output, cubic suppression", "The standard reference protocol"],
          ["Triorthogonal codes (e.g. 3k + 8 → k)", "Many outputs per batch", "Better ratio at the same suppression order"],
          ["10-to-2 and related", "Smaller codes, quadratic suppression", "Useful for early levels"],
          ["Low-overhead factory layouts", "Distil at small code distance for early levels", "Litinski (2019) argued that distilling a magic state can cost less than a logical Clifford gate on full-distance qubits"],
          ["Magic state cultivation", "Grow and check a T state inside a colour code, then move it to the surface code", "Gidney et al. (2024): near-billion-to-one infidelity at 0.1% physical error with far less space-time (see the research page)"],
        ],
      },
    },
    {
      h: "Where factories sit in a resource estimate",
      p: [
        "A resource estimate counts T gates in the algorithm, chooses a target error per T state so the total failure probability stays small, picks a distillation (or cultivation) scheme that reaches it, and works out how many factories are needed to supply T states as fast as the algorithm consumes them. If factories are too few, the computation waits for magic states; if too many, they waste qubits. Gidney's 2025 estimate for factoring RSA-2048 relies on cultivation to reduce this cost (see the research page).",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Starting from poor states",
      setup: "Injected magic states have error 1% (p = 10⁻²). Target: below 10⁻¹¹ per T state.",
      steps: [
        "Level 1: 35 × (10⁻²)³ = 3.5 × 10⁻⁵",
        "Level 2: 35 × (3.5 × 10⁻⁵)³ ≈ 1.5 × 10⁻¹²",
      ],
      result: "Two levels reach the target even from 1% inputs, which is why the threshold of distillation is so forgiving. The cost is 15 × 15 = 225 inputs per output, before discards.",
    },
    {
      title: "Discards raise the cost",
      setup: "At p = 1%, the acceptance probability is about 1 − 15p.",
      steps: [
        "Acceptance ≈ 0.85",
        "Expected inputs per accepted output: 15 / 0.85 ≈ 17.6",
      ],
      result: "Poor inputs waste about 18% more states at the first level; at later levels inputs are clean and almost every batch passes.",
    },
    {
      title: "How many factories?",
      setup: "An algorithm needs 10⁹ T gates. One factory delivers a T state every 10 µs (illustrative).",
      steps: [
        "One factory: 10⁹ × 10 µs = 10⁴ s ≈ 2.8 hours of T-state production",
        "Four factories in parallel: about 0.7 hours",
      ],
      result: "Run time can be limited by T-state supply rather than by the algorithm's logic. More factories buy speed with qubits.",
    },
  ],
  practice: [
    { q: "Why are magic states needed at all?", a: "Codes cannot make a universal gate set transversal, so non-Clifford gates such as T need another route." },
    { q: "What does 15-to-1 distillation output for input error 10⁻³?", a: "About 35 × 10⁻⁹ = 3.5 × 10⁻⁸." },
    { q: "What happens to a batch whose checks fail?", a: "It is discarded." },
    { q: "What operations does distillation use?", a: "Only Clifford operations and measurements." },
    { q: "What is magic state cultivation?", a: "A method that grows and repeatedly checks a T state inside a colour code before moving it to the surface code, with much lower cost than standard factories." },
  ],
  tryIt: [
    { label: "Shor Resource Lab", href: "/shor-resource-lab" },
    { label: "Surface code overhead calculator", href: "/calculators/surface-code-overhead-calculator" },
    { label: "RSA break resource estimator", href: "/calculators/rsa-break-resource-estimator" },
    { label: "Dictionary: T gate", href: "/dictionary/t-gate" },
    { label: "Dictionary: fault tolerance", href: "/dictionary/fault-tolerance" },
  ],
  sources: [
    { label: "D. Litinski, “Magic State Distillation: Not as Costly as You Think”, arXiv:1905.06903 (Quantum 3, 205, 2019)", note: "Opened 12 Dec 2026. Most qubits in a distillation protocol can use a much lower code distance; the paper argues it can cost less to distil a magic state than to perform a logical Clifford gate on full-distance logical qubits.", href: "https://arxiv.org/abs/1905.06903" },
    { label: "S. Bravyi and A. Kitaev, “Universal quantum computation with ideal Clifford gates and noisy ancillas” (2005)", note: "15-to-1 protocol, 35p³.", href: "/research/bravyi-kitaev-magic-states-2005" },
    { label: "B. Eastin and E. Knill, “Restrictions on transversal encoded quantum gate sets” (2009)", note: "", href: "/research/eastin-knill-transversal-gates-2009" },
    { label: "C. Gidney, N. Shutty and C. Jones, “Magic state cultivation” (2024)", note: "", href: "/research/gidney-magic-state-cultivation-2024" },
    { label: "C. Gidney, RSA-2048 with less than a million noisy qubits (2025)", note: "", href: "/research/gidney-rsa-million-qubits-2025" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
