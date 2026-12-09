import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const tCount: DictionaryTerm = {
  slug: "t-count",
  term: "T-Count",
  shortDefinition: "The number of T (and T†) gates in a Clifford+T circuit; because T gates are by far the most expensive operation on error-corrected hardware, T-count (and T-depth) is the main cost measure for fault-tolerant algorithms.",
  category: "Gates & Circuits",
  definition: "In a surface-code quantum computer, Clifford gates such as H, S and CNOT can be done with relatively cheap techniques. The T gate cannot: it needs a magic state, produced noisily and then purified in a distillation factory that may occupy many physical qubits and take many code cycles. That makes the number of T gates the dominant cost of most fault-tolerant algorithms. Resource estimates for factoring, chemistry and simulation therefore quote T-counts (often 10⁸ to 10¹⁰) along with logical qubit counts. Reducing T-count is an active area: better decompositions of Toffoli gates, rotation synthesis, phase-polynomial optimisation and ancilla-based tricks can cut T-counts by large factors.",
  technicalDefinition: "For a circuit over {Clifford, T}, the T-count is the number of T and T† gates; T-depth is the number of layers containing T gates when commuting gates are parallelised. Exact results (cited from memory): the doubly controlled Z (CCZ) and Toffoli need T-count 7 without ancillas; with one ancilla and measurement-based uncomputation, a Toffoli costs 4 T gates; a logical AND whose uncomputation uses measurement costs 4 T gates and 0 T for uncomputation. Diagonal Clifford+T circuits correspond to phase polynomials: a circuit applies e^{i(π/4)f(x)} with f a sum of parities, and minimising T-count becomes a coding-theory problem. An arbitrary z-rotation at accuracy ε needs about 3 log₂(1/ε) T gates.",
  analogy: "Picture a factory where most parts are stamped out cheaply, but one special part must be hand-crafted and quality-checked. The price of the final product is set almost entirely by how many of those special parts it uses. T gates are the special parts.",
  useCases: [
    "Resource estimation for fault-tolerant algorithms",
    "Comparing algorithm variants and compilation strategies",
    "Sizing magic-state factories and run times",
    "Benchmarking circuit-optimisation tools",
  ],
  relatedTerms: [
    { slug: "t-gate", term: "T Gate" },
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
    { slug: "toffoli-gate", term: "Toffoli Gate" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "solovay-kitaev-theorem", term: "Solovay–Kitaev Theorem" },
    { slug: "fault-tolerance", term: "Fault Tolerance" },
  ],
  misconceptions: [
    "T-count is not the whole cost. Logical qubit count, T-depth, routing and code cycles all matter; on some layouts, T-depth or factory throughput sets the run time.",
    "Clifford gates are not completely free. They still cost code cycles and qubits, just much less than T gates in typical surface-code estimates.",
    "On NISQ hardware T-count is not especially meaningful. Without error correction, T is just another single-qubit rotation and often a virtual Z.",
  ],
  comparison: [
    "T-count versus CNOT count: CNOT count is the main cost measure for noisy, uncorrected hardware; T-count is the main measure for error-corrected machines.",
    "T-count versus T-depth: T-count measures total work (factory output needed); T-depth measures how many sequential rounds of T gates there are (time, if factories are fast enough).",
    "T-count versus Toffoli count: many estimates quote Toffoli or AND counts instead, converting at 4 or 7 T per Toffoli depending on the construction.",
    "Magic-state cost versus other non-Clifford resources: some architectures use CCZ factories directly or other non-Clifford gates; T-count is the most common common currency.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Toffoli / CCZ (no ancilla)", value: "7 T gates" },
    { label: "Toffoli with measurement-based uncompute", value: "4 T gates" },
    { label: "z-rotation at accuracy ε", value: "≈ 3 log₂(1/ε) T gates" },
    { label: "Why it matters", value: "Each T needs a distilled magic state" },
  ],
  article: [
    {
      h: "Phase polynomials: where 7 comes from",
      p: [
        "Diagonal circuits made of CNOTs and T gates apply phases that depend on parities of the input bits. A T gate on a wire carrying the parity x₁ ⊕ x₂ adds a phase e^{iπ/4} when that parity is 1. The CCZ gate needs a phase of π (four eighth-turns) on |111⟩ only. The identity 4·x₁x₂x₃ = x₁ + x₂ + x₃ − (x₁⊕x₂) − (x₁⊕x₃) − (x₂⊕x₃) + (x₁⊕x₂⊕x₃) shows how: T on the three single bits and on the triple parity, T† on the three pairwise parities, seven T-type gates in total, with CNOTs computing the parities.",
        "Finding the minimum number of terms in such an expansion is a problem about Reed–Muller codes, and it is how optimisers reduce T-counts of large diagonal blocks. For non-diagonal circuits, the usual strategy is to isolate diagonal pieces between Hadamard layers and optimise each.",
      ],
      formula: [
        "4 x₁x₂x₃ = x₁ + x₂ + x₃ − (x₁⊕x₂) − (x₁⊕x₃) − (x₂⊕x₃) + (x₁⊕x₂⊕x₃)",
        "CCZ = Π e^{±i(π/4)(parity)}  over 7 parities",
        "T per rotation ≈ 3 log₂(1/ε)",
      ],
    },
    {
      h: "Typical T costs (cited from memory unless computed)",
      table: {
        head: ["Operation", "T-count", "Note"],
        rows: [
          ["T or T†", "1", "By definition"],
          ["S, H, CNOT", "0", "Clifford"],
          ["CCZ / Toffoli, no ancilla", "7", "Phase-polynomial identity checked here"],
          ["Toffoli with ancilla and measurement uncompute", "4", "Cited from memory"],
          ["z-rotation, ε = 10⁻⁶", "≈ 60", "3 log₂(1/ε) estimate"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the 7-T CCZ phase polynomial",
      setup: "Evaluate f(x) = x₁ + x₂ + x₃ − (x₁⊕x₂) − (x₁⊕x₃) − (x₂⊕x₃) + (x₁⊕x₂⊕x₃) for all eight inputs.",
      steps: [
        "f = 0 for 000, 001, 010, 011, 100, 101, 110",
        "f = 4 for 111",
        "Phase e^{i(π/4)f}: 1 everywhere except e^{iπ} = −1 on |111⟩, which is CCZ",
      ],
      result: "Seven T-type gates on seven parities implement CCZ exactly. Adding Hadamards on the target turns it into a Toffoli with the same T-count.",
    },
    {
      title: "Run time set by the factory",
      setup: "An algorithm needs 10⁹ T gates. One magic-state factory delivers one T state every 10 µs. How long does the computation take if T gates are the bottleneck, and with 4 factories?",
      steps: [
        "One factory: 10⁹ × 10 µs = 10⁴ s ≈ 2.8 hours",
        "Four factories in parallel: about 42 minutes, if the algorithm's T-depth allows that much parallelism",
      ],
      result: "T-count translates directly into run time and into qubits spent on factories. That trade-off between time and space is at the heart of published resource estimates.",
    },
    {
      title: "Toffoli counts to T-counts",
      setup: "A modular-arithmetic circuit uses 2 × 10⁷ Toffoli gates. Convert to T-count with the 7-T and the 4-T constructions.",
      steps: [
        "7 T per Toffoli: 1.4 × 10⁸",
        "4 T per Toffoli (ancilla + measurement uncompute): 8 × 10⁷",
        "Saving: 43%",
      ],
      result: "The choice of Toffoli construction alone changes the T budget by almost a factor of two, which is why resource estimates state their conversion explicitly.",
    },
    {
      title: "Rotations versus Toffolis",
      setup: "A chemistry simulation needs 5 × 10⁵ arbitrary rotations at ε = 10⁻⁹ each and 10⁶ Toffolis. Which dominates the T-count?",
      steps: [
        "Rotations: 3 log₂(10⁹) ≈ 90 T each, so 4.5 × 10⁷",
        "Toffolis at 4 T each: 4 × 10⁶",
        "Rotations are about 11 times more costly",
      ],
      result: "For algorithms built from many small rotations, synthesis dominates. That is why newer chemistry algorithms replace rotations with arithmetic (Toffoli-based) operations or phase-gradient tricks.",
    },
    {
      "title": "Powers of T",
      "setup": "Find the T-count of T^k for k = 1 to 8, using T² = S, T⁴ = Z and T⁸ = I.",
      "steps": [
        "T² = S and T⁴ = Z are Clifford, so k = 2, 4, 6, 8 have T-count 0",
        "T³ = S·T, T⁵ = Z·T and T⁷ = T† each have T-count 1",
        "So the T-count of T^k is 1 if k is odd, 0 if k is even"
      ],
      "result": "Optimisers exploit exactly this: merging adjacent T gates on the same qubit (or the same parity in a phase polynomial) often turns two T gates into one S gate, saving two expensive non-Clifford operations at no cost."
    },
    {
      "title": "T-count of a 32-bit adder",
      "setup": "A ripple-carry adder for two n-bit numbers uses about 2n Toffoli gates (cited from memory for the Cuccaro design). Gidney's adder instead uses about n temporary logical-AND gates that cost 4 T to compute and 0 T to uncompute, because uncomputation is done with a measurement and a Clifford correction (also cited from memory). Compare the two for n = 32.",
      "steps": [
        "Cuccaro: 2 × 32 = 64 Toffolis at 7 T each = 448 T",
        "Gidney: about 32 ANDs at 4 T each = 128 T; the uncomputing half costs no T gates",
        "Saving: 448 / 128 = 3.5×"
      ],
      "result": "Arithmetic is cheap per operation but is repeated millions of times in algorithms such as Shor's. Factors of two to four per adder, found by smarter Toffoli constructions, change total resource estimates by the same factor."
    },
  ],
  practice: [
    { q: "T-count of a Clifford circuit?", a: "Zero." },
    { q: "T-count of an ancilla-free Toffoli?", a: "Seven." },
    { q: "Why is T expensive on error-corrected hardware?", a: "It needs a distilled magic state." },
    { q: "Difference between T-count and T-depth?", a: "Total number of T gates versus number of sequential layers containing T gates." },
    { q: "T-count of a z-rotation at ε = 10⁻³?", a: "About 30." },
    { q: "Run time for 10⁸ T gates at one T per 5 µs?", a: "500 s." },
    {"q": "T-count of T⁵?", "a": "1 (T⁵ = Z·T)."},
    {"q": "T-count of T⁶?", "a": "0 (T⁶ = Z·S)."},
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Lesson: quantum gates", href: "/learn/quantum-gates" },
    { label: "Dictionary: magic state distillation", href: "/dictionary/magic-state-distillation" },
    { label: "Dictionary: Toffoli gate", href: "/dictionary/toffoli-gate" },
  ],
  sources: [
    { label: "M. Amy, D. Maslov, M. Mosca and M. Roetteler, “A meet-in-the-middle algorithm for fast synthesis of depth-optimal quantum circuits”, IEEE TCAD 32 (2013)", note: "Cited from memory. 7-T Toffoli." },
    { label: "C. Jones, “Low-overhead constructions for the fault-tolerant Toffoli gate”, Physical Review A 87 (2013)", note: "Cited from memory. 4-T Toffoli with ancilla." },
    { label: "C. Gidney, “Halving the cost of quantum addition”, Quantum 2 (2018)", note: "Cited from memory. Measurement-based uncomputation of AND." },
    { label: "QuantumAtlas worked-example check", note: "Phase polynomial and cost arithmetic checked in NumPy on 9 December 2026." },
  ],
};
