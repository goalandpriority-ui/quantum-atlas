import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumWalk: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "The quantum version of a random walk",
      p: [
        "A quantum walk is the quantum counterpart of a random walk on a graph. Instead of a walker that moves to a random neighbour at each step, the walker is in a superposition of positions, and the amplitudes for different paths interfere. Because of interference, quantum walks spread across a line in time proportional to t rather than √t, and on suitable graphs they reach targets that a classical walker would take exponentially longer to find. Quantum walks are both a model of computation (universal, as Childs showed in 2009; cited from memory) and a design tool behind several quantum algorithms.",
        "The QuantumAtlas lesson and lab on quantum walks work through the Hadamard walk on a line, spreading rates and walks on cycles. This entry summarises the two kinds of walk and the algorithms built on them.",
      ],
      formula: [
        "discrete (coined) walk step:  U = S · (C ⊗ I)   (coin, then shift)",
        "continuous-time walk:  |ψ(t)⟩ = e^(−iγAt) |ψ(0)⟩,  A = adjacency matrix",
        "spread on a line:  classical σ ∝ √t,  quantum σ ∝ t",
      ],
    },
    {
      h: "Discrete versus continuous time",
      table: {
        head: ["", "Discrete (coined) walk", "Continuous-time walk"],
        rows: [
          ["State space", "Position ⊗ coin (direction)", "Position only"],
          ["Evolution", "Repeated unitary steps", "e^(−iHt) with H from the graph"],
          ["Key early work", "Aharonov, Davidovich, Zagury (1993); Ambainis et al. (2001)", "Farhi and Gutmann (1998)"],
          ["Szegedy's framework", "Quantises any Markov chain into a walk", "—"],
          ["Typical use", "Search and element distinctness", "Glued trees, NAND-tree evaluation, spatial search"],
        ],
        caption: "Attributions cited from memory.",
      },
    },
    {
      h: "Algorithms built on quantum walks",
      list: [
        "Glued trees (Childs et al., 2003): an exponential speedup for finding the exit of a specially constructed graph, provably impossible to match classically with oracle access (cited from memory).",
        "Element distinctness (Ambainis, 2004): decide whether a list of N items has a repeat with about N^(2/3) queries, compared with N classically.",
        "Spatial search: find a marked vertex on a grid or other graph in about √N time for many graph families (with a log factor in 2D).",
        "NAND-tree evaluation (Farhi, Goldstone and Gutmann, 2007): evaluate a game tree with N leaves in about √N time.",
        "Quantising Markov chains (Szegedy, 2004): quadratic speedups in hitting times, used for sampling and optimisation algorithms.",
      ],
    },
    {
      h: "Physical quantum walks",
      p: [
        "Quantum walks have been realised directly with photons in waveguide arrays, trapped ions moving in phase space, and neutral atoms in optical lattices. These are useful demonstrations of interference and of transport phenomena (such as localisation in disordered lattices), but a walk on a graph with N sites built physically needs N sites, so these experiments do not by themselves give algorithmic speedups.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Element distinctness speedup",
      setup: "A list of N = 10⁶ items. Compare query counts.",
      steps: [
        "Classical: about N = 10⁶ queries",
        "Grover-based approach: about N^(3/4) ≈ 31,600",
        "Ambainis's quantum walk: about N^(2/3) = 10,000",
      ],
      result: "The walk improves on simple Grover search by about three times here, and the gap grows with N. Constant factors are ignored.",
    },
    {
      title: "Search on a complete graph",
      setup: "A continuous-time walk on a complete graph of N = 10,000 vertices with one marked vertex, using the Childs–Goldstone search Hamiltonian. Optimal time ≈ (π/2)√N.",
      steps: [
        "√10,000 = 100",
        "Time ≈ 157 (in units set by the hopping rate)",
      ],
      result: "This reproduces Grover's √N scaling in a continuous-time setting. On a 2D grid the same approach needs an extra logarithmic factor or extra resources.",
    },
    {
      title: "NAND tree",
      setup: "A balanced binary NAND tree with N = 2²⁰ leaves. Classical randomised evaluation scales as about N^0.753 (Saks–Wigderson, cited from memory); the quantum walk as about N^0.5.",
      steps: [
        "Classical: (2²⁰)^0.753 ≈ 34,000",
        "Quantum: (2²⁰)^0.5 = 1,024",
      ],
      result: "A polynomial speedup of about 33 times at this size, for evaluating game trees.",
    },
  ],
  practice: [
    { q: "How does the spread of a quantum walk on a line scale with time?", a: "Linearly in t (classical random walks spread as √t)." },
    { q: "What two operations make one step of a coined walk?", a: "A coin operation and a conditional shift." },
    { q: "What is the query complexity of Ambainis's element distinctness algorithm?", a: "About N^(2/3)." },
    { q: "Which framework turns a classical Markov chain into a quantum walk?", a: "Szegedy's quantisation." },
    { q: "Are quantum walks universal for quantum computation?", a: "Yes (Childs, 2009, for continuous-time walks; cited from memory)." },
  ],
  tryIt: [
    { label: "Quantum Walk Lab", href: "/quantum-walk-lab" },
    { label: "Lesson: quantum walks explained", href: "/learn/quantum-walks-explained" },
    { label: "Algorithm: quantum walk search", href: "/algorithms/quantum-walk-search" },
    { label: "Dictionary: amplitude amplification", href: "/dictionary/amplitude-amplification" },
  ],
  sources: [
    { label: "Y. Aharonov, L. Davidovich and N. Zagury, “Quantum random walks” (1993)", note: "Cited from memory." },
    { label: "E. Farhi and S. Gutmann, “Quantum computation and decision trees” (1998)", note: "Cited from memory." },
    { label: "A. M. Childs et al., “Exponential algorithmic speedup by quantum walk” (2003)", note: "Cited from memory." },
    { label: "A. Ambainis, “Quantum walk algorithm for element distinctness” (2004)", note: "Cited from memory." },
    { label: "E. Farhi, J. Goldstone and S. Gutmann, “A quantum algorithm for the Hamiltonian NAND tree” (2007)", note: "Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
