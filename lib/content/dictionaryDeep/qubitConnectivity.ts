import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const qubitConnectivity: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Which qubits can talk directly",
      p: [
        "Qubit connectivity describes which pairs of qubits can perform a two-qubit gate directly. It is usually drawn as a coupling graph: qubits are nodes and each direct coupling is an edge. Algorithms are written as if any qubit could interact with any other, so when two qubits that must interact are not connected, the compiler inserts SWAP gates to move quantum states next to each other. Each SWAP costs three CNOTs, adding error and depth. Connectivity therefore directly affects how good a device is in practice, even with the same gate fidelities.",
      ],
    },
    {
      h: "Common layouts",
      table: {
        head: ["Layout", "Neighbours per qubit", "Typical platform", "Trade-off"],
        rows: [
          ["Linear chain", "2", "Early devices, some spin-qubit arrays", "Simple wiring; long routing distances"],
          ["Square grid", "Up to 4", "Superconducting chips designed for the surface code", "Good for local codes; routing still needed for algorithms"],
          ["Heavy-hex", "2 or 3", "IBM superconducting processors", "Fewer neighbours reduce frequency collisions and crosstalk, the reason Chamberland and colleagues give for the layout"],
          ["All-to-all", "All others", "Trapped ions in one chain", "No routing within the chain; gates can be slower and chains limited in size"],
          ["Reconfigurable", "Changes during the circuit", "Neutral atoms moved by tweezers; ions shuttled in QCCD traps", "Flexible; movement takes time"],
          ["Long-range couplers", "Grid plus some long links", "Proposals for qLDPC codes on superconducting chips", "Enables more efficient codes; harder to build"],
        ],
      },
    },
    {
      h: "Graph measures that matter",
      list: [
        "Degree: number of neighbours per qubit. Higher degree means fewer SWAPs, but more crosstalk risk.",
        "Diameter: the largest number of hops between any two qubits. It bounds the worst-case routing cost.",
        "Average distance: the typical number of hops, which sets the typical routing overhead.",
        "Number of edges compared with the n(n − 1)/2 pairs an algorithm might need.",
      ],
      formula: [
        "SWAP = 3 CNOTs",
        "linear chain of n qubits: diameter n − 1, average distance (n + 1)/3",
        "L × L grid: diameter 2(L − 1)",
      ],
    },
    {
      h: "Routing is a hard problem",
      p: [
        "Finding the fewest SWAPs to run a circuit on a given coupling graph is NP-hard: Ito and colleagues proved this in 2023 even for qubits on a simple line. Compilers therefore use heuristics such as SABRE, a SWAP-based search that also runs through the circuit backwards to choose a good starting layout. Initial placement matters too: mapping heavily interacting logical qubits to nearby physical qubits can remove most SWAPs. Some algorithms (QAOA on hardware-native graphs, nearest-neighbour Trotter steps) are chosen precisely because they fit a device's connectivity.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A CNOT across a line",
      setup: "A CNOT between qubits 0 and 9 on a 10-qubit linear chain. Two-qubit gate error 0.5%.",
      steps: [
        "Move qubit 0's state next to 9: 8 SWAPs = 24 CNOTs",
        "Plus the CNOT itself: 25 two-qubit gates",
        "Success: 0.995²⁵ ≈ 0.882, versus 0.995 for a direct gate",
      ],
      result: "One logical CNOT costs about 12% error instead of 0.5%. On all-to-all hardware it would be a single gate.",
    },
    {
      title: "Pairs versus edges",
      setup: "100 qubits. Compare all pairs with the edges of a 10 × 10 grid.",
      steps: [
        "All pairs: 100 × 99 / 2 = 4,950",
        "Grid edges: 2 × 10 × 9 = 180",
      ],
      result: "Only about 3.6% of pairs are directly connected; the rest need routing.",
    },
    {
      title: "Initial placement matters",
      setup: "Three logical qubits a, b, c on a 3-qubit line. The circuit has 10 CNOTs between a and b and 1 between a and c. Assume each non-adjacent CNOT is routed with one SWAP there and one SWAP back.",
      steps: [
        "Placement b–a–c (a in the middle): every pair needed is adjacent, 0 SWAPs",
        "Placement a–b–c: a–c is two hops apart, 1 × 2 = 2 SWAPs = 6 extra CNOTs",
        "Placement a–c–b: a–b is two hops apart, 10 × 2 = 20 SWAPs = 60 extra CNOTs",
      ],
      result: "The same circuit on the same hardware costs 0, 6 or 60 extra CNOTs depending only on where the compiler puts each logical qubit.",
    },
    {
      title: "Average distance on a line and a grid",
      setup: "100 qubits arranged as a line or as a 10 × 10 grid.",
      steps: [
        "Line: average distance (100 + 1)/3 ≈ 33.7 hops",
        "Grid: average Manhattan distance ≈ 6.7 hops (computed over all pairs)",
        "Grid diameter: 2 × 9 = 18",
      ],
      result: "Going from a line to a grid cuts the typical routing cost by about five times for the same number of qubits.",
    },
  ],
  practice: [
    { q: "How many CNOTs make one SWAP?", a: "Three." },
    { q: "What is the diameter of a 6 × 6 grid?", a: "2 × 5 = 10." },
    { q: "Which platform typically offers all-to-all connectivity in one chain?", a: "Trapped ions." },
    { q: "Why might a designer choose fewer neighbours per qubit?", a: "To reduce crosstalk and frequency collisions." },
    { q: "What does a routing compiler insert when two qubits are not connected?", a: "SWAP gates (or uses movement, on reconfigurable hardware)." },
  ],
  tryIt: [
    { label: "Compiler Lab", href: "/compiler-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Neutral Atom Lab", href: "/neutral-atom-lab" },
    { label: "Guide: connectivity, compilation and what is hidden", href: "/quantum-volume-lab/connectivity-compilation-and-what-is-hidden" },
    { label: "Dictionary: swap gate", href: "/dictionary/swap-gate" },
  ],
  sources: [
    { label: "G. Li, Y. Ding and Y. Xie, “Tackling the qubit mapping problem for NISQ-era quantum devices”, arXiv:1809.02573 (2019)", note: "Opened 12 Dec 2026. SABRE: a SWAP-based bidirectional heuristic search, with a reverse traversal of the circuit to choose the initial mapping and a decay effect that trades depth against gate count.", href: "https://arxiv.org/abs/1809.02573" },
    { label: "C. Chamberland, G. Zhu, T. J. Yoder, J. B. Hertzberg and A. W. Cross, “Topological and subsystem codes on low-degree graphs with flag qubits”, arXiv:1907.09528 (Physical Review X 10, 011022, 2020)", note: "Opened 12 Dec 2026. Introduces the heavy-hexagon and heavy-square layouts, described as suited to superconducting qubits because they minimise frequency collisions and crosstalk.", href: "https://arxiv.org/abs/1907.09528" },
    { label: "T. Ito, N. Kakimura, N. Kamiyama, Y. Kobayashi and Y. Okamoto, “Algorithmic theory of qubit routing”, arXiv:2305.02059 (WADS 2023)", note: "Opened 12 Dec 2026. Theorem 1 proves qubit routing (fewest swaps) NP-hard even when the coupling graph is a path; the paper notes earlier NP-hardness arguments were informal.", href: "https://arxiv.org/abs/2305.02059" },
    { label: "A. W. Cross et al., “Validating quantum computers using randomized model circuits” (2019)", note: "Connectivity in QV.", href: "/research/cross-quantum-volume-2019" },
    { label: "QuantumAtlas worked-example check", note: "Distances computed in NumPy on 8 December 2026." },
  ],
};
