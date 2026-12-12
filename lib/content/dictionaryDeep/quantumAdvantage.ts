import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumAdvantage: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "One phrase, several meanings",
      p: [
        "Quantum advantage is used for any case where a quantum computer does something better than the best classical alternative. The phrase is overloaded, and most disagreements about advantage claims come from people meaning different things. Better at what (speed, accuracy, cost, energy)? Compared with which classical method (the one the authors tried, or the best one anyone can find)? On what task (a contrived benchmark, or a problem someone would pay to solve)?",
      ],
    },
    {
      h: "Kinds of advantage",
      table: {
        head: ["Kind", "Meaning", "Status (as of the review date)"],
        rows: [
          ["Provable (theoretical)", "Proven separation in a model, e.g. query complexity or shallow circuits", "Many results; some unconditional for restricted models"],
          ["Computational (beyond-classical)", "A real device beats the best classical methods on some task", "Claimed for sampling and some simulations; claims contested"],
          ["Practical (useful)", "Beats classical methods on a problem with real value", "Not yet established in the published literature"],
          ["Utility", "IBM's term for accurate results on problems at a scale where brute-force classical methods fail", "Claimed in 2023; classical methods then reproduced those results"],
          ["Resource advantage", "Same answer with less energy or cost", "Sometimes claimed; depends heavily on what is counted"],
        ],
      },
    },
    {
      h: "The classical target moves",
      p: [
        "Advantage is always relative to classical methods, which improve. IBM's 2023 kicked-Ising experiment was reproduced within weeks by tensor-network and other methods (see the Tindall et al. research page). D-Wave's 2025 dynamics claim drew classical tensor-network simulations soon after (Tindall et al., 2025). Ewin Tang's 2019 quantum-inspired recommendation algorithm removed an expected exponential speedup in machine learning (see the research page). A credible advantage claim needs a fair effort at the strongest classical competitors, ideally by people outside the team making the claim.",
      ],
    },
    {
      h: "Speedup size matters",
      p: [
        "Error-corrected quantum operations are far slower than classical ones, by factors of thousands to millions per step. A quadratic speedup (Grover-type) only wins once the problem is large enough to repay that overhead, and by then the runtime may be impractical. Babbush and colleagues argued in 2021 that quadratic speedups are unlikely to give practical advantage on early fault-tolerant machines, and that larger-than-quadratic speedups (as in chemistry simulation or factoring) are where advantage is most likely (see the research page).",
      ],
      formula: [
        "classical time ≈ N t_c,  quantum time ≈ √N t_q",
        "break-even:  √N* = t_q / t_c  ⇒  N* = (t_q / t_c)²",
      ],
    },
    {
      h: "Questions to ask of any advantage claim",
      list: [
        "Which classical methods were compared, and were they given comparable effort and hardware?",
        "Is the result verified, and how, when the classical answer is unavailable?",
        "Does the advantage survive at the accuracy the application needs?",
        "Is the task useful, or a benchmark?",
        "Who wrote the claim? Claims in press releases by makers should be read as claims until reviewed and reproduced.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Break-even for a quadratic speedup",
      setup: "A classical step takes 1 ns. Compare a quantum step of 10 µs with one of 100 µs.",
      steps: [
        "Ratio 10⁴: N* = 10⁸, classical time at break-even = 10⁸ × 1 ns = 0.1 s",
        "Ratio 10⁵: N* = 10¹⁰, classical time at break-even = 10 s",
      ],
      result: "The quantum computer only starts winning on problems a single classical core already finishes in seconds or less; parallel classical hardware pushes break-even further out. This is why quadratic speedups alone are a weak basis for advantage.",
    },
    {
      title: "Speeding up part of a workflow",
      setup: "A workflow spends 10% of its time on a step that a quantum computer could make instantaneous. The rest stays classical.",
      steps: [
        "New time = 0.9 of the original",
        "Overall speedup = 1/0.9 ≈ 1.11",
      ],
      result: "Even an infinite speedup on a small part gives an 11% gain. Advantage at the application level needs the quantum step to dominate the cost.",
    },
    {
      title: "Polynomial versus exponential gaps",
      setup: "A classical method scales as N⁴, a quantum method as N³ with a constant factor 1,000 times larger.",
      steps: [
        "Equal when 1,000 N³ = N⁴, so N = 1,000",
        "At N = 10,000 the quantum method is 10 times faster",
      ],
      result: "A polynomial gap can give advantage, but only beyond a crossover that may already be expensive. Exponential gaps cross over sooner and grow faster.",
    },
  ],
  practice: [
    { q: "What is the difference between computational and practical advantage?", a: "Computational advantage beats classical methods on some task; practical advantage does so on a problem with real value." },
    { q: "Why are quadratic speedups a weak basis for early advantage?", a: "Quantum steps are much slower, so break-even only comes at very large problem sizes." },
    { q: "If t_q / t_c = 1,000, what is the break-even N for a quadratic speedup?", a: "10⁶." },
    { q: "What happened after IBM's 2023 utility experiment?", a: "Classical tensor-network methods reproduced its results." },
    { q: "Name one question to ask of any advantage claim.", a: "Were the strongest classical methods tried? (Others: verification, usefulness, accuracy, who makes the claim.)" },
  ],
  tryIt: [
    { label: "Quadratic speedup break-even calculator", href: "/calculators/quadratic-speedup-breakeven-calculator" },
    { label: "Classical simulation memory calculator", href: "/calculators/classical-simulation-memory-calculator" },
    { label: "Dictionary: quantum supremacy", href: "/dictionary/quantum-supremacy" },
    { label: "Dictionary: quantum speedup", href: "/dictionary/quantum-speedup" },
  ],
  sources: [
    { label: "J. Tindall et al., “Dynamics of disordered quantum systems using flexible tensor network methods”, arXiv:2503.05693 (2025)", note: "Opened 12 Dec 2026. Simulates the annealing dynamics of Ising spin glasses studied on D-Wave's Advantage2 system, which had been claimed to be beyond classical computation, reaching high accuracy with modest resources.", href: "https://arxiv.org/abs/2503.05693" },
    { label: "R. Babbush et al., “Focus beyond quadratic speedups for error-corrected quantum advantage” (2021)", note: "", href: "/research/babbush-beyond-quadratic-speedups-2021" },
    { label: "Y. Kim et al., “Evidence for the utility of quantum computing before fault tolerance” (2023)", note: "", href: "/research/kim-utility-before-fault-tolerance-2023" },
    { label: "J. Tindall et al. (2024)", note: "Classical reproduction of the 2023 experiment.", href: "/research/tindall-tensor-network-eagle-kicked-ising-2024" },
    { label: "E. Tang, quantum-inspired recommendation algorithm (2019)", note: "", href: "/research/tang-quantum-inspired-recommendation-2019" },
    { label: "A. D. King et al., beyond-classical quantum simulation (2025)", note: "D-Wave's claim.", href: "/research/king-beyond-classical-quantum-simulation-2025" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
