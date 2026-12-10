import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const quantumOptimization: DictionaryTerm = {
  slug: "quantum-optimization",
  term: "Quantum Optimization",
  shortDefinition: "The use of quantum algorithms (Grover-type search, quantum annealing, QAOA and other variational methods, and quantum subroutines for convex problems) to find minima or maxima of cost functions. Proven speedups exist in some exact settings, but they are mostly polynomial, and for heuristic methods on real problems the size of any advantage is an open question that has to be settled by careful benchmarking against the best classical solvers.",
  category: "Algorithms",
  definition: "Quantum optimization covers algorithms that use a quantum computer to search for good solutions of an optimisation problem: a combinatorial one such as max-cut or scheduling, written as a QUBO or Ising Hamiltonian, or a continuous or convex one such as a linear or semidefinite program. The 2023 review by Abbas and about 40 co-authors, 'Challenges and Opportunities in Quantum Optimization', separates two settings. In the exact or provable setting, algorithms come with guarantees: Grover-based minimisation gives a quadratic speedup over brute-force search, O(√2ⁿ) instead of O(2ⁿ), but the review stresses that 'a quadratic speedup over an exponential run time is still an exponential run time', and that against the best classical algorithm for a specific problem the gain is usually sub-quadratic. It also states that exponential quantum speedups for NP-hard problems are unlikely. In the heuristic setting, methods such as quantum annealing and QAOA have no worst-case guarantee of beating classical methods, so their value has to be measured on concrete instances. The review proposes benchmarking along solution quality, time-to-solution and cost-to-solution, and argues that fair comparison with classical heuristics is the central open task of the field.",
  technicalDefinition: "Combinatorial form: minimise C(z) over z ∈ {0,1}ⁿ, encoded as a diagonal Hamiltonian H_C with H_C|z⟩ = C(z)|z⟩, often from a QUBO via xᵢ = (1 + sᵢ)/2 → Zᵢ. Quantum annealing evolves H(t) = (1 − λ(t))H_mixer + λ(t)H_C; by the adiabatic theorem the run time must scale as T = O(1/Δ²) with Δ the minimum spectral gap, and the review notes that for glassy problems Δ closes exponentially with system size. QAOA prepares |γ, β⟩ = Π_{j=1}^{p} e^{−iβⱼH_M} e^{−iγⱼH_C} |+⟩^{⊗n} with H_M = Σ Xᵢ and tunes (γ, β) classically to optimise ⟨H_C⟩ or a risk-aware statistic such as CVaR_α (the mean of the best α-fraction of samples). Worst-case bounds quoted in the review for max-cut on 3-regular graphs: approximation ratio ≥ 0.692 at p = 1 (Farhi et al.), 0.7559 at p = 2 and, under assumptions, 0.7924 at p = 3 (Wurtz and Love), against 0.87856 for the classical Goemans–Williamson algorithm.",
  analogy: "Looking for the lowest point in a huge mountain range at night. A quantum algorithm gives you new ways to explore, tunnelling through some ridges or interfering paths so that low valleys light up more often, but the range is still huge, and an experienced classical hiker with a good map may still get there first.",
  useCases: [
    "Combinatorial problems written as QUBO or Ising models: max-cut, scheduling, routing, portfolio selection",
    "Sampling many good, diverse solutions rather than one optimum",
    "Quantum subroutines (Grover-type search, quantum linear algebra) inside exact or convex solvers",
    "Benchmarks for comparing quantum hardware and heuristics against classical solvers",
  ],
  relatedTerms: [
    { slug: "qubo", term: "QUBO" },
    { slug: "qaoa", term: "QAOA" },
    { slug: "quantum-annealing", term: "Quantum Annealing" },
    { slug: "ising-model", term: "Ising Model" },
    { slug: "grovers-algorithm", term: "Grover's Algorithm" },
    { slug: "variational-quantum-algorithm", term: "Variational Quantum Algorithm" },
    { slug: "quantum-advantage", term: "Quantum Advantage" },
  ],
  misconceptions: [
    "A quantum computer does not 'try all solutions at once and pick the best'. The Abbas et al. review calls this out directly: the list of candidates is still exponential, and extra work is needed to make good ones likely when measured.",
    "Quantum computers are not expected to solve NP-hard problems in polynomial time. The proven gains for generic search are quadratic at best.",
    "A good result on a small instance is not evidence of advantage. At 5 or 20 variables brute force on a laptop is instant; the question is how cost grows with size against the best classical method.",
    "Approximation ratio alone is not a fair benchmark. Time, number of shots, classical pre- and post-processing and hardware cost all belong in the comparison.",
  ],
  comparison: [
    "Exact vs heuristic: Grover-type minimisation has a provable (quadratic) speedup over brute force; annealing and QAOA are heuristics whose performance is measured instance by instance.",
    "Quantum annealing vs QAOA: annealing is a continuous analogue evolution on special hardware; QAOA is a gate-model circuit with p layers and classically tuned angles, which approximates annealing in the limit of many layers.",
    "QAOA vs Goemans–Williamson for max-cut: GW guarantees 0.878 of the optimum on every graph; QAOA's proven worst-case bounds on 3-regular graphs (0.692 at p = 1) are lower.",
    "Expectation value vs CVaR objective: the mean over all shots treats a bad sample like a good one; CVaR_α averages only the best α-fraction, which suits problems where one good sample is enough.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Generic search speedup", value: "O(√2ⁿ) vs O(2ⁿ): quadratic, still exponential" },
    { label: "Annealing time", value: "T = O(1/Δ²), Δ = minimum spectral gap" },
    { label: "QAOA p = 1 bound", value: "≥ 0.692 approximation ratio, max-cut on 3-regular graphs" },
    { label: "Classical reference", value: "Goemans–Williamson max-cut ratio ≈ 0.87856" },
    { label: "Benchmark axes", value: "Solution quality, diversity, time-to-solution, cost-to-solution" },
  ],
  article: [
    {
      h: "Where speedups are proven and where they are not",
      p: [
        "The Abbas et al. review begins with complexity theory because it sets the ceiling. Grover's algorithm searches an unstructured list of N items with about (π/4)√N queries, and Dürr–Høyer style minimisation turns this into a quadratic speedup for finding the minimum of a function over 2ⁿ inputs. The review notes that without extra assumptions about the problem this is the best a quantum computer can do for discrete optimisation.",
        "That ceiling matters because real classical solvers are not brute force. For a 40-variable problem, brute force checks 2⁴⁰ ≈ 1.1 × 10¹² assignments and Grover needs about (π/4) × 2²⁰ ≈ 8.2 × 10⁵ iterations. But branch-and-bound, local search and problem-specific methods usually beat brute force by a wide margin, so the review writes that the advantage over the best classical method is typically sub-quadratic. It also points out that the travelling salesperson problem, the textbook example of hardness, has very large instances solved close to optimality classically, while some problems with fewer than 100 variables remain hard.",
        "The heuristic side is where most experimental work happens. Quantum annealing relies on the adiabatic theorem: move slowly enough and the system stays in the ground state. The required time scales as 1/Δ², and for glassy problems the gap Δ closes exponentially with size, so following the adiabatic path exactly takes exponential time. Practical annealers and QAOA therefore run fast, non-adiabatic schedules and are judged by the quality of what they return.",
      ],
      formula: [
        "Grover minimisation: O(√(2ⁿ)) evaluations vs O(2ⁿ) for brute force",
        "Annealing: H(t) = (1 − λ(t)) H_M + λ(t) H_C,  T = O(1/Δ²)",
        "QAOA: |γ, β⟩ = Πⱼ e^{−iβⱼ H_M} e^{−iγⱼ H_C} |+⟩^{⊗n}",
      ],
    },
    {
      h: "QAOA on a five-node max-cut: a simulated run",
      p: [
        "To make the heuristic setting concrete, we took the five-node graph used in our QUBO entry (edges 1-2, 1-3, 2-4, 3-4, 3-5, 4-5) and simulated depth-1 QAOA exactly with NumPy. This is a noiseless state-vector simulation, not hardware.",
        "First the classical baseline. Of the 32 assignments, the cut sizes are distributed as 0 (2 states), 2 (8), 3 (12), 4 (6) and 5 (4). The maximum cut is 5, reached by 4 assignments (two partitions and their mirror images). A uniformly random assignment cuts 3 edges on average and hits the optimum with probability 4/32 = 0.125.",
        "Then QAOA. A grid search over γ ∈ [0, π] (201 points) and β ∈ [0, π/2] (101 points) found the best expected cut 4.109 at γ ≈ 0.644, β ≈ 0.361, an approximation ratio of 4.109/5 = 0.822. The probability of measuring an optimal cut rose from 0.125 to 0.416.",
        "That is a real improvement over random guessing, but not over brute force: checking 32 assignments takes microseconds. The point of the example is the mechanics: a quantum circuit reshapes the probability distribution toward good answers, and the classical optimiser tunes two angles to do so.",
      ],
      table: {
        head: ["Method", "Expected cut", "P(optimal cut)", "Samples for 99% chance of an optimum"],
        rows: [
          ["Uniform random assignment", "3.000", "0.125", "35"],
          ["QAOA p = 1, best grid angles (simulation)", "4.109", "0.416", "9"],
          ["Brute force over 32 states", "5 (exact)", "1", "32 evaluations, deterministic"],
        ],
        caption: "QuantumAtlas NumPy simulation, 10 December 2026. Samples needed = ⌈ln(0.01)/ln(1 − P)⌉.",
      },
    },
    {
      h: "How the review says results should be judged",
      p: [
        "Abbas et al. list four axes on which a quantum optimiser could improve on classical ones: solution quality, solution diversity, time-to-solution and cost-to-solution. They argue that comparisons must use the best classical heuristics, not brute force, and must count everything: classical parameter tuning, repeated shots, error mitigation, and the wall-clock time of the quantum processor including queuing and readout.",
        "A common metric for heuristics is time-to-solution at 99% confidence. If a single run of time t returns an optimal answer with probability P, the number of independent runs needed is ln(0.01)/ln(1 − P), so TTS₉₉ = t × ln(0.01)/ln(1 − P). In the five-node example, P = 0.416 gives 8.6 runs, rounded up to 9; P = 0.125 gives 34.5, rounded up to 35. The metric rewards a high success probability only if each run is not much slower.",
        "The review also discusses alternative objectives for variational algorithms. In our five-node simulation, the plain expectation was 4.109, while CVaR with α = 0.5 (average of the best half of the probability mass) was 4.832, and CVaR at α = 0.2 was exactly 5, because more than 20% of the probability sits on optimal cuts. Optimising CVaR instead of the mean focuses the circuit on producing some excellent samples, which is what an optimisation user actually needs.",
      ],
      formula: [
        "TTS₉₉ = t_run × ln(1 − 0.99) / ln(1 − P_success)",
        "CVaR_α = mean of the best α-fraction of sampled costs",
        "Approximation ratio r = ⟨C⟩ / C_max",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Quadratic speedup on an exponential problem",
      setup: "An n = 100 binary problem has no structure to exploit. Compare brute force with Grover minimisation, assuming (illustratively) 10⁶ Grover iterations per second.",
      steps: [
        "Brute force: 2¹⁰⁰ ≈ 1.27 × 10³⁰ evaluations.",
        "Grover: about (π/4)√(2¹⁰⁰) = (π/4) × 2⁵⁰ ≈ 8.8 × 10¹⁴ iterations.",
        "At the assumed 10⁶ iterations per second: 8.8 × 10⁸ s ≈ 28 years.",
        "Doubling the rate to 2 × 10⁶ per second only halves this; adding 2 variables doubles it.",
      ],
      result: "The quadratic speedup turns an impossible job into a merely very long one. The run time still grows exponentially, which is exactly the review's point.",
    },
    {
      title: "Reading a QAOA result",
      setup: "A p = 1 QAOA simulation on the five-node graph returns expected cut 4.109 and P(optimum) = 0.416. Is that good?",
      steps: [
        "Approximation ratio: 4.109 / 5 = 0.822.",
        "Random guessing: expected cut 3.0, ratio 0.600, P(optimum) = 0.125.",
        "Goemans–Williamson guarantee: at least 0.878 of the optimum on every graph.",
        "Time-to-solution counts: 9 QAOA shots vs 35 random samples vs 32 brute-force evaluations for certainty.",
      ],
      result: "QAOA clearly beats random sampling, but on this size it does not beat either brute force or the classical approximation guarantee. Any advantage claim has to come from scaling to sizes where classical methods struggle.",
    },
    {
      title: "Adiabatic run time from a gap",
      setup: "Suppose the minimum gap of an annealing path is Δ = 0.1 (energy units) for one instance and Δ = 0.01 for a larger one. Use T ∝ 1/Δ².",
      steps: [
        "Δ = 0.1 gives 1/Δ² = 100.",
        "Δ = 0.01 gives 1/Δ² = 10,000.",
        "A tenfold smaller gap needs a hundredfold longer adiabatic run.",
        "If Δ shrinks like e^{−an}, T grows like e^{2an}: exponential in n.",
      ],
      result: "The minimum gap controls adiabatic run time. Exponentially small gaps in glassy problems are why annealing is run as a fast heuristic rather than an exact adiabatic algorithm.",
    },
  ],
  practice: [
    { q: "What is the best general speedup a quantum computer is known to offer for unstructured discrete minimisation?", a: "Quadratic: about √(2ⁿ) evaluations instead of 2ⁿ, via Grover-based minimisation. The run time is still exponential." },
    { q: "Why is the gain over real classical solvers usually less than quadratic?", a: "Because classical solvers exploit structure and beat brute force, while the quadratic speedup is measured against brute force." },
    { q: "If P(success) = 0.25 per shot, how many shots for a 99% chance of at least one success?", a: "ln(0.01)/ln(0.75) ≈ 16.0, so 17 shots." },
    { q: "What does CVaR with α = 1 equal?", a: "The ordinary expectation value over all samples." },
    { q: "What classical approximation ratio does QAOA have to compete with for max-cut?", a: "Goemans–Williamson's 0.87856, guaranteed on every graph." },
  ],
  tryIt: [
    { label: "QUBO: how problems are written for quantum optimisers", href: "/dictionary/qubo" },
    { label: "QAOA: the gate-model optimisation algorithm", href: "/dictionary/qaoa" },
    { label: "Quantum annealing", href: "/dictionary/quantum-annealing" },
  ],
  sources: [
    {
      label: "Abbas et al., Challenges and Opportunities in Quantum Optimization, arXiv:2312.02279",
      note: "arXiv abstract page and PDF opened 10 December 2026. Exact vs heuristic settings, Grover minimisation, the 'still exponential' remark, T = O(1/Δ²), QAOA approximation bounds (0.692, 0.7559, 0.7924), Goemans–Williamson 0.87856, CVaR, benchmarking axes.",
      href: "https://arxiv.org/abs/2312.02279",
    },
    {
      label: "Lucas, Ising formulations of many NP problems, arXiv:1302.5843",
      note: "arXiv abstract page and PDF opened 10 December 2026. Ising encodings used as input to annealing and QAOA.",
      href: "https://arxiv.org/abs/1302.5843",
    },
    {
      label: "Glover, Kochenberger and Du, A Tutorial on Formulating and Using QUBO Models, arXiv:1811.11538",
      note: "arXiv abstract page and PDF opened 10 December 2026. QUBO formulations and max-cut example graph.",
      href: "https://arxiv.org/abs/1811.11538",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Five-node max-cut enumeration, p = 1 QAOA state-vector simulation with a 201 × 101 angle grid, CVaR values, time-to-solution and Grover arithmetic computed with NumPy on 10 December 2026. Simulation, not hardware.",
    },
  ],
};
