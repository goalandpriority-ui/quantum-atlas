import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumWalk: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The quantum version of a random walk",
      p: [
        "A quantum walk is the quantum counterpart of a random walk on a graph. Instead of a walker that moves to a random neighbour at each step, the walker is in a superposition of positions, and the amplitudes for different paths interfere. Because of interference, quantum walks spread across a line in time proportional to t rather than √t, and on suitable graphs they reach targets that a classical walker would take exponentially longer to find. Quantum walks are both a model of computation (Childs showed in 2009 that quantum walk is a universal computational primitive) and a design tool behind several quantum algorithms.",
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
          ["Key early work", "Nayak and Vishwanath (2000)", "Farhi and Gutmann (1998)"],
          ["Szegedy's framework", "Quantises any Markov chain into a walk", "—"],
          ["Typical use", "Search and element distinctness", "Glued trees, NAND-tree evaluation, spatial search"],
        ],
        caption: "Attributions from the papers listed under Sources.",
      },
    },
    {
      h: "Algorithms built on quantum walks",
      list: [
        "Glued trees (Childs et al., 2003): an exponential speedup for finding the exit of a specially constructed graph, and no classical algorithm can solve it with high probability in subexponential time.",
        "Element distinctness (Ambainis, 2004): decide whether a list of N items has a repeat with about N^(2/3) queries, compared with N classically.",
        "Spatial search: find a marked vertex on a grid or other graph in about √N time for many graph families (with a log factor in 2D).",
        "NAND-tree evaluation (Farhi, Goldstone and Gutmann, 2007): evaluate a game tree with N leaves in about √N time.",
        "Quantising Markov chains (Szegedy, 2004): the cost's dependence on the spectral gap δ and marked fraction ε improves from 1/(δε) to 1/√(δε).",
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
      setup: "A balanced binary NAND tree with N = 2²⁰ leaves. Classical randomised evaluation scales as about N^0.753 (as stated by Farhi, Goldstone and Gutmann); the quantum walk as about N^0.5.",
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
    { q: "Are quantum walks universal for quantum computation?", a: "Yes (Childs, 2009)." },
  ],
  tryIt: [
    { label: "Quantum Walk Lab", href: "/quantum-walk-lab" },
    { label: "Lesson: quantum walks explained", href: "/learn/quantum-walks-explained" },
    { label: "Algorithm: quantum walk search", href: "/algorithms/quantum-walk-search" },
    { label: "Dictionary: amplitude amplification", href: "/dictionary/amplitude-amplification" },
  ],
  sources: [
    { label: "A. M. Childs, “Universal computation by quantum walk”, arXiv:0806.1972 (Physical Review Letters 102, 180501, 2009)", note: "Opened 12 Dec 2026. Quantum walk can be regarded as a universal computational primitive.", href: "https://arxiv.org/abs/0806.1972" },
    { label: "E. Farhi and S. Gutmann, “Quantum computation and decision trees”, arXiv:quant-ph/9706062 (Physical Review A 58, 915, 1998)", note: "Opened 12 Dec 2026. Continuous-time quantum evolution on decision trees.", href: "https://arxiv.org/abs/quant-ph/9706062" },
    { label: "A. Nayak and A. Vishwanath, “Quantum walk on the line”, arXiv:quant-ph/0010117 (2000)", note: "Opened 12 Dec 2026. Discrete quantum walks on the line, motivated by random-walk methods in classical algorithms.", href: "https://arxiv.org/abs/quant-ph/0010117" },
    { label: "A. M. Childs, R. Cleve, E. Deotto, E. Farhi, S. Gutmann and D. A. Spielman, “Exponential algorithmic speedup by quantum walk”, arXiv:quant-ph/0209131 (STOC 2003)", note: "Opened 12 Dec 2026. An oracle problem solved exponentially faster by a quantum walk; no classical algorithm solves it with high probability in subexponential time.", href: "https://arxiv.org/abs/quant-ph/0209131" },
    { label: "A. Ambainis, “Quantum walk algorithm for element distinctness”, arXiv:quant-ph/0311001 (2004)", note: "Opened 12 Dec 2026. An O(N^(2/3))-query quantum algorithm.", href: "https://arxiv.org/abs/quant-ph/0311001" },
    { label: "E. Farhi, J. Goldstone and S. Gutmann, “A Quantum Algorithm for the Hamiltonian NAND Tree”, arXiv:quant-ph/0702144 (2007)", note: "Opened 12 Dec 2026. A continuous-time quantum walk with run time proportional to √N; classically a randomised algorithm needs to evaluate about N^0.753 of the leaves.", href: "https://arxiv.org/abs/quant-ph/0702144" },
    { label: "M. Szegedy, “Spectra of quantized walks and a √(δε) rule”, arXiv:quant-ph/0401053 (2004)", note: "Opened 12 Dec 2026. For the quantised version of a Markov-chain algorithm the cost falls from order 1/(δε) to 1/√(δε).", href: "https://arxiv.org/abs/quant-ph/0401053" },
    { label: "A. M. Childs and J. Goldstone, “Spatial search by quantum walk”, arXiv:quant-ph/0306054 (Physical Review A 70, 022314, 2004)", note: "Opened 12 Dec 2026. Full √N search on d-dimensional lattices for d > 4 and √N poly(log N) in d = 4; cites Aaronson and Ambainis for √N poly(log N) in d = 2.", href: "https://arxiv.org/abs/quant-ph/0306054" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
