import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumSpeedup: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "What is being compared",
      p: [
        "A quantum speedup compares how the cost of solving a problem grows with input size on a quantum computer versus the best classical method. It is a statement about scaling, so it says nothing by itself about who wins at a particular size or on particular hardware. Claims are only meaningful if both sides are stated: which quantum algorithm, which classical algorithm, and which cost measure (gates, queries, wall-clock time, energy).",
      ],
    },
    {
      h: "Kinds of speedup",
      table: {
        head: ["Kind", "Example", "Status"],
        rows: [
          ["Exponential (superpolynomial)", "Factoring and discrete log (Shor); simulating quantum dynamics", "Relative to the best known classical algorithms; not proven against all classical algorithms"],
          ["Quadratic", "Unstructured search (Grover); Monte Carlo estimation (amplitude estimation)", "Provably optimal in the query model"],
          ["Polynomial (smaller)", "Some graph and optimisation problems", "Often eaten by overheads"],
          ["Heuristic / unproven", "QAOA, VQE, quantum machine learning on many tasks", "Benchmarked case by case; many claims later matched classically"],
          ["Sampling", "Random circuit sampling, boson sampling", "Rests on complexity conjectures; classical methods keep improving"],
        ],
      },
    },
    {
      h: "Why quadratic speedups are fragile",
      p: [
        "Error-corrected quantum operations are expected to be much slower than classical ones, by many orders of magnitude per elementary step, and each quantum step needs a large classical decoder working beside it. A quadratic speedup turns N steps into √N, so the quantum side only wins once N is large enough to beat the constant-factor slowdown. Analyses such as Babbush et al. (2021) concluded that, under plausible assumptions about early fault-tolerant hardware, quadratic speedups alone are unlikely to give practical advantage for realistic run times, and that algorithms with larger speedups are the better target.",
      ],
      formula: [
        "classical time:  N / r_c",
        "quantum time:   k·√N / r_q",
        "breakeven:  √N = k · r_c / r_q",
      ],
    },
    {
      h: "Dequantisation",
      p: [
        "Several claimed exponential speedups in quantum machine learning were later matched by classical algorithms that get similar sampling access to the data. Ewin Tang's 2018 classical recommendation-system algorithm is the best-known example. The lesson: a speedup claim must state its input model (how the data gets into the quantum computer), because loading classical data can itself cost as much as the computation.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Breakeven for a quadratic speedup",
      setup: "Classical hardware checks r_c = 10⁹ candidates per second. A quantum computer runs r_q = 10⁴ Grover iterations per second, with k = 1 for simplicity.",
      steps: [
        "Breakeven: √N = 10⁹ / 10⁴ = 10⁵, so N = 10¹⁰",
        "Run time at breakeven: 10¹⁰ / 10⁹ = 10 seconds on both",
        "For N = 10¹⁶: classical 10⁷ s (about 116 days); quantum 10⁸/10⁴ = 10⁴ s (about 2.8 hours)",
      ],
      result: "The quantum machine wins only for problems big enough that classical brute force takes long. Larger k or slower quantum gates push breakeven much higher.",
    },
    {
      title: "Exponential versus quadratic",
      setup: "Compare speedup factors for N = 10¹² under a quadratic speedup and an exponential one turning 2ⁿ into n³ with n = 40 (2⁴⁰ ≈ 1.1 × 10¹²).",
      steps: [
        "Quadratic: 10¹² → 10⁶, a factor of 10⁶",
        "Exponential: 1.1 × 10¹² → 40³ = 64,000, a factor of about 1.7 × 10⁷, and growing much faster with n",
      ],
      result: "At n = 80 the exponential case saves a factor of about 2.4 × 10¹⁸, while the quadratic case on the same size saves about 10¹². The gap widens with size.",
    },
  ],
  practice: [
    { q: "Is Grover's speedup proven optimal?", a: "Yes, in the query model: about √N queries are necessary." },
    { q: "Is Shor's speedup proven against all classical algorithms?", a: "No. It is exponential relative to the best known classical factoring algorithms." },
    { q: "What does 'dequantised' mean?", a: "A classical algorithm was found that matches the claimed quantum speedup under the same data-access assumptions." },
    { q: "Why do slow quantum gates hurt quadratic speedups more than exponential ones?", a: "A constant slowdown is overcome only at very large sizes when the saving is just √N; an exponential saving overwhelms it quickly." },
    { q: "Name two things a speedup claim must specify.", a: "The classical baseline it compares against, and the cost measure (and input model)." },
  ],
  tryIt: [
    { label: "Quadratic speedup breakeven calculator", href: "/calculators/quadratic-speedup-breakeven-calculator" },
    { label: "Grover search calculator", href: "/calculators/grover-search-calculator" },
    { label: "Grover Attack Lab: what quadratic speedups mean for keys", href: "/grover-attack-lab" },
    { label: "Dictionary: BQP", href: "/dictionary/bqp" },
    { label: "Dictionary: quantum advantage", href: "/dictionary/quantum-advantage" },
  ],
  sources: [
    { label: "R. Babbush, J. McClean, M. Newman, C. Gidney, S. Boixo and H. Neven, “Focus beyond quadratic speedups for error-corrected quantum advantage”, arXiv:2011.04149 (PRX Quantum 2, 010103)", note: "Opened 12 Dec 2026. Concludes that quadratic speedups are unlikely to give advantage on early fault-tolerant machines, even if the surface-code gate rate improves by more than an order of magnitude; quartic speedups look much more practical.", href: "https://arxiv.org/abs/2011.04149" },
    { label: "E. Tang, “A quantum-inspired classical algorithm for recommendation systems”, arXiv:1807.04271 (2018)", note: "Opened 12 Dec 2026. A classical algorithm with ℓ²-norm sampling access matches the quantum recommendation algorithm of Kerenidis and Prakash up to polynomial factors, so that algorithm gives no exponential speedup.", href: "https://arxiv.org/abs/1807.04271" },
    { label: "A. Montanaro, “Quantum algorithms: an overview”, arXiv:1511.04206 (npj Quantum Information 2, 15023)", note: "Opened 12 Dec 2026. Survey of known quantum algorithms and their applications: cryptography, search and optimisation, simulation of quantum systems and linear equations.", href: "https://arxiv.org/abs/1511.04206" },
    { label: "QuantumAtlas worked-example check", note: "All numbers recomputed in Python on 8 December 2026." },
  ],
};
