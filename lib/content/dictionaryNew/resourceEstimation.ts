import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const resourceEstimation: DictionaryTerm = {
  slug: "resource-estimation",
  term: "Resource Estimation",
  shortDefinition: "Working out how many physical qubits and how much time a quantum algorithm would need on a fault-tolerant machine with stated hardware assumptions (error rate, gate speed, connectivity, error-correcting code). It turns 'Shor's algorithm breaks RSA' into concrete numbers such as millions of qubits running for hours or days.",
  category: "Benchmarks & Metrics",
  definition: "Saying that a quantum algorithm runs in polynomial time does not say whether it needs a thousand qubits or a billion, or a second or a century. Resource estimation answers that by compiling the algorithm down through every layer of a hypothetical fault-tolerant computer. First count the logical resources: logical qubits, the number of non-Clifford operations such as T or Toffoli gates, and the depth. Then pick a physical qubit (its error rate and operation time), an error-correcting code and a way of making magic states, and work out the code distance needed so the whole computation succeeds with high probability. The answer is a number of physical qubits and a runtime. Because every assumption feeds into the answer, an estimate is only as meaningful as its stated assumptions, and estimates for the same task have fallen sharply over time: Gidney and Ekerå estimated 20 million noisy qubits and 8 hours for 2048-bit RSA in 2019, and Gidney revised it to under a million qubits and under a week in 2025, under the same hardware assumptions.",
  technicalDefinition: "A resource estimate maps an algorithm to (Q, C, M) at the logical level, the number of logical qubits, logical time steps and magic (T or Toffoli) states, together with target error budgets P per logical qubit-step and P_T per magic state. Given a physical qubit model (error rate p, measurement and gate times) and a code family with logical error rate P(d) and patch size n(d), one chooses the smallest distance d with Q·C·P(d) within budget and a magic-state factory D meeting P_T, then reports physical qubits Q·n(d) + F·n(D) for F parallel factories and runtime C·τ(d). Beverland et al. (arXiv:2211.07629) formalise this stack and implement it in a tool; Gidney and Ekerå (arXiv:1905.09749) and Gidney (arXiv:2505.15917) give hand-optimised estimates for factoring.",
  analogy: "Estimating the cost of a building from its plans. The architect's drawing is the algorithm; the bill of materials depends on the bricks you can buy (physical qubits), how strong each brick is (error rate) and how fast the crew works (gate time). Two estimates for the same drawing can differ tenfold if one assumes better bricks, so the assumptions must be printed next to the price.",
  useCases: [
    "Setting post-quantum cryptography timelines by estimating the cost of breaking RSA and elliptic-curve keys",
    "Comparing qubit technologies by how their speed and error rate change total qubit count and runtime",
    "Deciding whether a chemistry or materials application is worth pursuing on early fault-tolerant hardware",
    "Guiding algorithm research toward the costliest parts, usually non-Clifford gates and magic-state factories",
  ],
  relatedTerms: [
    { slug: "shors-algorithm", term: "Shor's Algorithm" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "logical-qubit", term: "Logical Qubit" },
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
    { slug: "magic-state-cultivation", term: "Magic State Cultivation" },
    { slug: "t-count", term: "T-Count" },
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
  ],
  misconceptions: [
    "A qubit count is not meaningful without its assumptions. The same 2048-bit factoring task needs about 37 million patch qubits or 8.6 million depending on whether the physical error rate is 10⁻³ or 10⁻⁴ in Beverland et al.'s estimates.",
    "Logical qubits are not physical qubits. Beverland et al.'s factoring program needs 25,481 logical qubits but millions of physical ones.",
    "Estimates are not predictions of when a machine will exist. They describe what a machine with stated properties would need.",
    "Lower estimates do not mean the original authors made mistakes. Gidney's 2025 estimate keeps the 2019 hardware assumptions and gains mainly from new techniques: approximate residue arithmetic, yoked surface codes and magic state cultivation.",
  ],
  comparison: [
    "Resource estimation vs complexity analysis: complexity gives asymptotic scaling; resource estimation gives concrete counts with constants, overheads and hardware assumptions.",
    "Logical vs physical estimates: logical counts (qubits, Toffolis, depth) depend only on the algorithm and its compilation; physical counts add the code, distance, factories and hardware speed.",
    "Hand-optimised vs tool-based estimates: Gidney–Ekerå tune every layer for one algorithm; Beverland et al.'s tool applies one framework to many algorithms and qubit types.",
    "Resource estimation vs benchmarking: benchmarks measure existing hardware; resource estimates are about hypothetical future hardware.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "RSA-2048, 2019", value: "20 million noisy qubits, 8 hours (Gidney & Ekerå, arXiv:1905.09749)" },
    { label: "RSA-2048, 2025", value: "Under 1 million noisy qubits, under a week (Gidney, arXiv:2505.15917)" },
    { label: "Shared assumptions", value: "Square grid, nearest neighbours, 0.1% gate error, 1 µs code cycle, 10 µs reaction time" },
    { label: "Microsoft framework", value: "Beverland et al., arXiv:2211.07629: hundreds of thousands to millions of qubits for three applications" },
    { label: "Factoring at (ns, 10⁻⁴)", value: "25,481 logical qubits, d = 13, 8.72M physical qubits, 17 h 43 min" },
  ],
  article: [
    {
      h: "Layers of an estimate",
      p: [
        "Beverland and colleagues at Microsoft and ETH Zurich describe resource estimation as passing an application through abstract layers of the stack. At the top the algorithm is compiled to a logical program with a number of logical qubits Q, a minimum number of logical time steps C_min and a number of T states M, plus the error rate each logical operation and each T state may have. Below that, a quantum error-correcting code is chosen; its distance d sets the patch size n(d) and the duration τ(d) of a logical time step. Magic states come from factories with their own size n(D), duration τ(D) and output error.",
        "Their analysis of three applications found that practical quantum advantage needs hundreds of thousands to millions of physical qubits, and they list three requirements at scale: controllable (more than a million well-connected qubits with parallel operations failing under one part in a thousand), fast (operations under a microsecond for runtimes of a month or less at around a million qubits) and small (qubits of tens of microns to avoid linking modules).",
      ],
      table: {
        head: ["Application", "Logical qubits Q", "Min. logical steps C_min", "T states M"],
        rows: [
          ["2D transverse-field Ising dynamics", "230", "1.5 × 10⁵", "2.4 × 10⁶"],
          ["Quantum chemistry (carbon fixation catalyst)", "2,740", "4.1 × 10¹¹", "5.4 × 10¹¹"],
          ["Factoring 2048-bit integer", "25,481", "1.2 × 10¹⁰", "1.5 × 10¹⁰"],
        ],
        caption: "Logical-level estimates from Table I of Beverland et al., arXiv:2211.07629.",
      },
    },
    {
      h: "How hardware choices change the answer",
      p: [
        "For factoring, Beverland et al. tabulate the logical qubit and factory cost across six physical qubit models. Improving the physical error rate from 10⁻³ to 10⁻⁴ cuts the code distance from 27 to 13, reducing qubits by about a factor of four and halving the logical time step. Switching from microsecond to nanosecond operations shrinks the logical time step from milliseconds to microseconds. T factories each need several thousand physical qubits and produce a new T state only once every 10 to 15 logical time steps, so many run in parallel.",
      ],
      table: {
        head: ["Qubit model", "Code, d", "n(d)", "Logical step τ(d)", "Factory qubits", "Factory time"],
        rows: [
          ["µs, 10⁻³", "Surface, 27", "1,458", "16 ms", "17,640", "163 ms"],
          ["µs, 10⁻⁴", "Surface, 13", "338", "7 ms", "4,840", "85 ms"],
          ["ns, 10⁻³", "Surface, 27", "1,458", "10 µs", "33,320", "128 µs"],
          ["ns, 10⁻⁴", "Surface, 13", "338", "5 µs", "5,760", "72 µs"],
          ["ns, 10⁻⁴ Majorana", "Hastings–Haah, 15", "1,012", "4 µs", "21,840", "52 µs"],
          ["ns, 10⁻⁶ Majorana", "Hastings–Haah, 7", "244", "2 µs", "16,416", "23 µs"],
        ],
        caption: "Per-logical-qubit and per-factory resources for factoring, Table III of Beverland et al., arXiv:2211.07629.",
      },
    },
    {
      h: "Factoring estimates over time",
      p: [
        "Gidney and Ekerå's 2019 estimate assumed a planar grid of qubits with nearest-neighbour connectivity, a physical gate error rate of 10⁻³, a 1 µs surface-code cycle and a 10 µs reaction time, and accounted for noise, repeated attempts and spacetime layout. They estimated 2048-bit RSA in eight hours with 20 million noisy qubits, a spacetime volume a hundredfold less than earlier estimates. In the abstract circuit model their construction uses 3n + 0.002n lg n logical qubits, 0.3n³ + 0.0005n³ lg n Toffolis and a measurement depth of 500n² + n² lg n.",
        "In 2025 Gidney kept the same assumptions and estimated under a million noisy qubits and under a week. The qubit reduction comes mainly from approximate residue arithmetic (Chevignard, Fouque and Schrottenloher, 2024), from storing idle logical qubits in yoked surface codes and from using magic state cultivation instead of large distillation factories. The longer runtime comes from more Toffoli gates and fewer factories than in 2019, though the Toffoli count is over 100 times lower than Chevignard–Fouque–Schrottenloher's.",
      ],
      formula: ["Logical qubits: 3n + 0.002 n lg n", "Toffolis: 0.3n³ + 0.0005 n³ lg n", "Measurement depth: 500n² + n² lg n"],
    },
  ],
  workedExamples: [
    {
      title: "Gidney–Ekerå abstract costs for n = 2048",
      setup: "Evaluate the three abstract-circuit formulas with lg 2048 = 11.",
      steps: [
        "Logical qubits: 3(2048) + 0.002(2048)(11) = 6,144 + 45 = 6,189.",
        "Toffolis: 0.3(2048³) + 0.0005(2048³)(11) = 2.577 × 10⁹ + 0.047 × 10⁹ = 2.62 × 10⁹.",
        "Measurement depth: 500(2048²) + 2048²(11) = 2.14 × 10⁹.",
      ],
      result: "About 6,200 logical qubits and 2.6 billion Toffolis before any error-correction overhead. QuantumAtlas evaluation of the published formulas.",
    },
    {
      title: "Rebuilding Beverland et al.'s physical total",
      setup: "For factoring on the (ns, 10⁻⁴) model the paper gives Q = 25,481, C_min = 1.23 × 10¹⁰, n(d) = 2d² = 338, τ(d) = 5.2 µs, and F = 18 factories of 5,760 qubits.",
      steps: [
        "Patch qubits: 25,481 × 338 = 8,612,578.",
        "Factory qubits: 18 × 5,760 = 103,680.",
        "Total: 8,716,258 ≈ 8.72 million, matching the paper.",
        "Runtime: 1.23 × 10¹⁰ × 5.2 µs = 63,960 s ≈ 17.8 h; the paper reports 17 h 43 min.",
      ],
      result: "Almost all the qubits are in the logical patches; factories are about 1%. QuantumAtlas recomputation of published values.",
    },
    {
      title: "What speed and error rate do",
      setup: "Using C_min = 1.23 × 10¹⁰ and Table III, estimate patch qubits and the minimum runtime for other qubit models (ignoring factories).",
      steps: [
        "(ns, 10⁻³): 25,481 × 1,458 = 37.2 million patch qubits; 1.23 × 10¹⁰ × 10 µs ≈ 34 h.",
        "(µs, 10⁻³): same qubits; 1.23 × 10¹⁰ × 16 ms ≈ 6.2 years.",
        "(µs, 10⁻⁴): 8.6 million qubits; 1.23 × 10¹⁰ × 7 ms ≈ 2.7 years.",
        "With 25,481 perfect qubits at 100 ns per step, the paper notes about 20 minutes.",
      ],
      result: "A thousandfold slower operation time turns a day-and-a-half computation into years; a tenfold better error rate cuts qubits fourfold. Lower bounds ignoring factory limits; QuantumAtlas calculation from published inputs.",
    },
  ],
  practice: [
    { q: "Why does a resource estimate need a physical error rate?", a: "It sets the code distance needed for the logical error budget, which sets the qubits per logical qubit and the time per logical step." },
    { q: "Using n(d) = 2d², how many physical qubits per logical patch at d = 27?", a: "2 × 729 = 1,458." },
    { q: "What three techniques reduced Gidney's 2025 qubit estimate?", a: "Approximate residue arithmetic, yoked surface codes for idle qubits and magic state cultivation." },
    { q: "In Beverland et al.'s (ns, 10⁻⁴) factoring example, roughly what fraction of qubits are in factories?", a: "103,680 of 8.72 million, about 1.2%." },
    { q: "Name Beverland et al.'s three qubit requirements at scale.", a: "Controllable, fast and small." },
  ],
  tryIt: [
    { label: "Shor Resource Lab", href: "/shor-resource-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
  ],
  sources: [
    { label: "M. E. Beverland et al., “Assessing requirements to scale to practical quantum advantage”, arXiv:2211.07629", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the framework, the three requirements, Table I (logical estimates), Table III (per-qubit and factory costs), the 18-factory (ns, 10⁻⁴) factoring example and the 20-minute perfect-qubit figure.", href: "https://arxiv.org/abs/2211.07629" },
    { label: "C. Gidney, M. Ekerå, “How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits”, arXiv:1905.09749", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the hardware assumptions, the hundredfold spacetime reduction and the abstract-circuit cost formulas.", href: "https://arxiv.org/abs/1905.09749" },
    { label: "C. Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits”, arXiv:2505.15917", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the under-a-million, under-a-week estimate and the reasons for the change.", href: "https://arxiv.org/abs/2505.15917" },
    { label: "QuantumAtlas calculation", note: "Formula evaluations, qubit totals and runtimes recomputed with NumPy on 9 December 2026 from the published inputs." },
  ],
};
