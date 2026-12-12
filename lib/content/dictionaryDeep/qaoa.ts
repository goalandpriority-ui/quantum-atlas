import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026 (exact state-vector simulation, grid search over the two angles).
export const qaoa: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Alternating layers for optimisation",
      p: [
        "The Quantum Approximate Optimization Algorithm (QAOA) looks for good solutions to combinatorial problems, such as cutting a graph into two sides so that as many edges as possible cross between them (MaxCut). Farhi, Goldstone and Gutmann introduced it in 2014. The circuit starts from an equal superposition of every bit string and applies p rounds of two operations: a cost layer e^(−iγC), which gives each bit string a phase proportional to its cost, and a mixer layer e^(−iβB) with B = Σ X_i, which lets amplitude flow between bit strings that differ by one bit. The 2p angles are tuned by a classical optimiser to maximise the expected cost, and the final state is sampled to obtain candidate solutions.",
        "QAOA can be read in two ways. As p grows without limit, it can follow an adiabatic path and reach the optimum, so it is at least as powerful as quantum annealing in that limit. At small p it is a shallow, structured variational circuit whose performance can sometimes be computed exactly, which makes it one of the few near-term algorithms with proven guarantees, and also one whose guarantees can be compared directly with classical algorithms.",
        "The QuantumAtlas algorithm page and lesson treat the triangle, and the MaxCut lab covers the classical side of the problem. This entry computes one-layer QAOA exactly on small rings, shows how the probability of sampling an optimal cut compares with random guessing, and counts the gates a layer needs.",
      ],
      formula: [
        "MaxCut cost:  C = Σ_(i,j)∈E (1 − Z_i Z_j)/2",
        "state:  |γ, β⟩ = Π_(k=1..p) e^(−iβ_k B) e^(−iγ_k C) |+⟩^⊗n",
        "objective:  maximise F_p(γ, β) = ⟨γ, β| C |γ, β⟩",
        "approximation ratio:  F_p / C_max",
      ],
    },
    {
      h: "What is known",
      table: {
        head: ["Result", "Statement"],
        rows: [
          ["Rings (2-regular graphs), p = 1", "Each edge is cut with probability 3/4 at the best angles, so the ratio is at least 0.75"],
          ["3-regular graphs, p = 1", "Ratio at least 0.6924 for every such graph (Farhi et al. 2014)"],
          ["Classical comparison", "The Goemans–Williamson algorithm guarantees about 0.878 on every graph, beating low-depth QAOA"],
          ["Locality limit", "At fixed p, each edge's expectation depends only on nodes within distance p, which limits low-depth QAOA on some graph families (Farhi et al. 2014; Bravyi et al. 2020)"],
          ["Large p", "Performance improves with p, but parameter optimisation and noise become harder"],
        ],
      },
    },
    {
      h: "Practical notes",
      list: [
        "Good angles transfer: optimal γ and β for one graph are often close to optimal for similar graphs, so optimisation can be warm-started.",
        "Each cost layer needs one ZZ rotation (typically two CNOTs) per edge, plus routing on hardware with limited connectivity.",
        "Sampling matters as much as the expectation: the answer reported is the best bit string seen, not the average.",
        "Constraints, such as choosing exactly k items, need penalty terms or constraint-preserving mixers.",
        "Claims of advantage should be checked against strong classical heuristics, not only against random guessing.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "One layer on a ring of six",
      setup: "MaxCut on a 6-node ring (6 edges; the best cut, alternating sides, cuts all 6). p = 1, angles chosen by grid search.",
      steps: [
        "Best angles found: γ = 135°, β = 67.5° (one of several symmetric choices)",
        "Expected cut: 4.5 edges, so each edge is cut with probability 0.75",
        "Probability of sampling one of the two optimal strings: 0.285, against 2/64 ≈ 0.031 for random guessing",
      ],
      result: "The approximation ratio is 0.75, as the theory for rings predicts. One layer makes the best answer about nine times more likely than chance, though it is still far from certain.",
    },
    {
      title: "An odd ring",
      setup: "A 5-node ring has 5 edges, but no split cuts all of them; the best cut is 4. p = 1 at the same angles.",
      steps: [
        "Expected cut: 3.75 edges (each edge still cut with probability 0.75)",
        "Approximation ratio: 3.75 / 4 ≈ 0.94",
        "Probability of an optimal string: 0.879, against 10/32 ≈ 0.31 at random",
      ],
      result: "The local behaviour per edge is identical to the 6-ring, but because the optimum is lower, the ratio looks much better. Approximation ratios depend on the instance as well as on the algorithm.",
    },
    {
      title: "Gates for one layer",
      setup: "A 3-regular graph with 100 nodes has 150 edges. Count two-qubit gates per QAOA layer before routing.",
      steps: [
        "One ZZ rotation per edge: 150 rotations",
        "Two CNOTs each: 300 CNOTs per layer",
        "p = 5 layers: 1,500 CNOTs, plus SWAPs on a device without all-to-all connectivity",
      ],
      result: "At a 0.5% two-qubit error rate, 1,500 gates leave about e^(−7.5) ≈ 0.06% chance of an error-free run. Depth, not qubit count, is what limits QAOA on current hardware.",
    },
  ],
  practice: [
    { q: "What are the two kinds of layers in QAOA?", a: "A cost layer e^(−iγC) and a mixer layer e^(−iβB)." },
    { q: "How many parameters does QAOA have at depth p?", a: "2p: one γ and one β per layer." },
    { q: "For a ring with p = 1, what fraction of edges is cut on average at the best angles?", a: "3/4." },
    { q: "Which classical algorithm guarantees a MaxCut ratio of about 0.878?", a: "Goemans–Williamson." },
    { q: "Why report the best sampled bit string rather than the expectation?", a: "The task is to find a good cut; the expectation is only the optimisation target." },
  ],
  tryIt: [
    { label: "Algorithm: QAOA", href: "/algorithms/qaoa" },
    { label: "Lesson: QAOA", href: "/learn/qaoa-quantum-approximate-optimization" },
    { label: "MaxCut Lab", href: "/max-cut-lab" },
    { label: "QAOA depth and quality calculator", href: "/calculators/qaoa-depth-quality-calculator" },
    { label: "Dictionary: quantum annealing", href: "/dictionary/quantum-annealing" },
  ],
  sources: [
    { label: "M. X. Goemans and D. P. Williamson, “Improved Approximation Algorithms for Maximum Cut and Satisfiability Problems Using Semidefinite Programming”, Journal of the ACM 42, 1115–1145 (1995)", note: "Opened 12 Dec 2026. Bibliographic details from David P. Williamson's publication page.", href: "http://www.davidpwilliamson.net/work/publication/goemans-w-95-b/" },
    { label: "S. Bravyi, A. Kliesch, R. Koenig and E. Tang, “Obstacles to State Preparation and Variational Optimization from Symmetry Protection”, arXiv:1910.08980 (Physical Review Letters 125, 260505, 2020)", note: "Opened 12 Dec 2026. Gives the Goemans–Williamson ratio as approximately 0.878 on an arbitrary graph, and shows that on some graph instances it beats QAOA at any constant depth.", href: "https://arxiv.org/abs/1910.08980" },
    { label: "E. Farhi, J. Goldstone and S. Gutmann, “A quantum approximate optimization algorithm” (2014)", note: "", href: "/research/farhi-qaoa-2014" },
    { label: "QuantumAtlas worked-example check", note: "Exact state-vector simulation in NumPy on 8 December 2026." },
  ],
};
