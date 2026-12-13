import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const qubitRouting: DictionaryTerm = {
  slug: "qubit-routing",
  term: "Qubit Routing",
  shortDefinition: "The compiler step that makes every two-qubit gate act on physically connected qubits, by inserting SWAP gates (or using bridge gates) to move logical qubits around a device with limited connectivity; it often adds more two-qubit gates than any other compilation step.",
  category: "Gates & Circuits",
  definition: "Algorithms are written as if any qubit can interact with any other. Most hardware does not allow that: superconducting chips couple each qubit to two to four neighbours, and many other platforms have their own restrictions. Before a circuit runs, the compiler must first choose an initial placement (layout) of logical qubits onto physical ones and then, whenever a gate needs two qubits that are not neighbours, bring them together. The usual tool is the SWAP gate, which exchanges the states of two neighbouring qubits at the cost of three CNOTs. Finding the cheapest sequence of SWAPs is a hard combinatorial problem, so practical routers use heuristics that look a few gates ahead. Routing overhead is a major reason why the same algorithm can have very different success rates on devices with similar gate fidelities.",
  technicalDefinition: "Given a coupling graph G of physical qubits and a circuit of two-qubit gates, routing finds a sequence of layouts π_t (bijections from logical to physical qubits) and SWAPs on edges of G such that each gate acts on adjacent physical qubits under the current layout. Qubit routing is NP-hard, even on a line of qubits (Ito et al.); widely used heuristics such as SABRE score candidate SWAPs by the summed distances of the front layer of gates plus a weighted look-ahead set (Li, Ding and Xie). Alternatives to SWAP include the bridge gate (a CNOT between qubits at distance 2 using 4 CNOTs and leaving the layout unchanged), swap networks for all-to-all interaction patterns (n(n − 1)/2 interaction-plus-SWAP blocks on a line, which visit every pair once), shuttling in trapped-ion and neutral-atom systems, and teleportation-based routing. The final layout differs from the initial one; the compiler records the permutation so that measurement results can be relabelled.",
  analogy: "Seating guests at a long table for a dinner where specific pairs must talk. Guests can only talk to their immediate neighbours, so the host keeps asking adjacent guests to swap seats. A good host plans the swaps so that upcoming conversations need as few moves as possible.",
  useCases: [
    "Compiling circuits onto superconducting chips with sparse coupling maps",
    "Scheduling ion shuttling and atom moves on reconfigurable hardware",
    "Choosing qubit layouts that minimise SWAPs and avoid poor qubits",
    "Designing algorithms (swap networks) that are naturally nearest-neighbour",
  ],
  relatedTerms: [
    { slug: "qubit-connectivity", term: "Qubit Connectivity" },
    { slug: "swap-gate", term: "SWAP Gate" },
    { slug: "transpilation", term: "Transpilation" },
    { slug: "native-gate-set", term: "Native Gate Set" },
    { slug: "circuit-depth", term: "Circuit Depth" },
    { slug: "cnot-gate", term: "CNOT Gate" },
  ],
  misconceptions: [
    "Routing is not optional on sparse hardware. Every non-adjacent two-qubit gate must be routed somehow.",
    "Compilers do not find the minimum number of SWAPs. Exact minimisation is too expensive; heuristics give good, not optimal, answers.",
    "A SWAP is not always the best tool. Bridge gates, swap networks or shuttling can be cheaper depending on the circuit.",
    "The output qubits are not where they started. Routing permutes logical qubits, and results must be relabelled, not treated as errors.",
  ],
  comparison: [
    "Routing versus layout: layout picks the starting placement; routing handles everything that placement cannot satisfy.",
    "SWAP versus bridge: a SWAP costs 3 CNOTs and changes the layout; a bridge CNOT over distance 2 costs 4 CNOTs and leaves the layout unchanged.",
    "Gate-based routing versus shuttling: superconducting chips must move states with gates; ions and atoms can physically move, which costs time but not two-qubit gates.",
    "Heuristic routing versus swap networks: heuristics adapt to any circuit; swap networks are fixed patterns that are optimal for circuits where every pair interacts.",
    "Routing on a grid versus heavy-hex lattices: heavy-hex devices have fewer couplings per qubit (2 or 3) to limit crosstalk, so routing generally needs more SWAPs than on a square grid with 4.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "SWAP cost", value: "3 CNOTs" },
    { label: "Bridge CNOT (distance 2)", value: "4 CNOTs, layout unchanged" },
    { label: "Reverse n qubits on a line", value: "n(n − 1)/2 SWAPs" },
    { label: "Optimal routing", value: "NP-hard, even on a line (Ito et al.)" },
  ],
  article: [
    {
      h: "Three ways to connect distant qubits",
      p: [
        "The most common is the SWAP chain: move one qubit next to the other, one edge at a time, then apply the gate. Each SWAP costs three CNOTs, and the moved qubit stays in its new place, which may help or hurt later gates. A router with look-ahead tries to pick SWAPs that serve several upcoming gates at once.",
        "A bridge gate performs a CNOT across one intermediate qubit without moving anything: four CNOTs in a fixed pattern. It costs the same four CNOTs as one SWAP followed by a CNOT, but leaves every qubit in place, so it is the better choice when later gates want the current layout. For circuits where every pair interacts, such as QAOA on a complete graph or some chemistry ansätze, a swap network applies a regular pattern of combined interaction-plus-SWAP blocks that visits every pair exactly once in n layers on a line.",
      ],
      formula: [
        "SWAP = CNOT₁₂ CNOT₂₁ CNOT₁₂",
        "Bridge: CNOT₀→₂ = CNOT₁₂ CNOT₀₁ CNOT₁₂ CNOT₀₁",
        "Swap network on a line: n(n − 1)/2 blocks in n layers",
      ],
    },
    {
      h: "Routing costs for a complete interaction graph on 8 qubits",
      table: {
        head: ["Connectivity", "Two-qubit gates", "Fidelity at 99.5% each"],
        rows: [
          ["All-to-all (no routing)", "28 × 2 = 56 CNOTs", "0.755"],
          ["Line, swap network (3 CNOTs per ZZ + SWAP block)", "28 × 3 = 84 CNOTs", "0.656"],
        ],
        caption: "One QAOA layer with an R_ZZ on every pair; a combined ZZ-plus-SWAP block is a two-qubit gate, so it needs at most 3 CNOTs (Shende, Markov and Bullock; Kivlichan et al.).",
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the bridge gate",
      setup: "Verify that CNOT₁₂ · CNOT₀₁ · CNOT₁₂ · CNOT₀₁ equals a CNOT from qubit 0 to qubit 2 on a line 0–1–2.",
      steps: [
        "If qubit 0 is 0, the two CNOT₀₁ do nothing and the two CNOT₁₂ cancel",
        "If qubit 0 is 1, qubit 1 is flipped between the two CNOT₁₂, so qubit 2 receives exactly one net flip",
        "NumPy comparison of the 8 × 8 matrices: equal",
      ],
      result: "Four nearest-neighbour CNOTs implement a distance-2 CNOT and leave every qubit where it was. Compilers choose between this and a SWAP depending on what later gates need.",
    },
    {
      title: "Reversing a line of qubits",
      setup: "Some algorithms (for example a QFT written without final SWAPs) end with the qubit order reversed. How many nearest-neighbour SWAPs reverse 5 and 20 qubits on a line?",
      steps: [
        "Each adjacent SWAP fixes at most one inverted pair; a full reversal has n(n − 1)/2 inverted pairs",
        "n = 5: 10 SWAPs = 30 CNOTs",
        "n = 20: 190 SWAPs = 570 CNOTs, in depth about n = 20 using odd–even transposition",
      ],
      result: "Reordering is quadratic in gate count on a line. That is why compilers usually just relabel outputs (a classical permutation) rather than physically reversing qubits.",
    },
    {
      title: "QAOA on a complete graph with a swap network",
      setup: "One QAOA layer on all 28 pairs of 8 qubits. Compare an all-to-all device (2 CNOTs per R_ZZ) with a line using a swap network (3 CNOTs per combined R_ZZ + SWAP).",
      steps: [
        "All-to-all: 56 CNOTs, fidelity 0.995⁵⁶ = 0.755",
        "Line with swap network: 84 CNOTs, fidelity 0.995⁸⁴ = 0.656",
        "Naive routing (separate SWAPs and R_ZZ gates) would cost more than the swap network",
      ],
      result: "A well-chosen routing pattern costs only 50% more gates for the hardest case, every pair interacting. The final qubit order is reversed, which is a free relabelling.",
    },
    {
      title: "Routing versus a bad qubit",
      setup: "A logical CNOT can be routed through physical qubit A (CNOT error 0.4%) or B (CNOT error 2%); each route needs one SWAP plus the CNOT. Estimate the success of each route.",
      steps: [
        "Route A: 4 CNOTs at 99.6%: 0.996⁴ = 0.984",
        "Route B: 4 CNOTs at 98%: 0.98⁴ = 0.922",
        "The longer route through good qubits can beat a shorter route through a bad one",
      ],
      result: "Modern routers weight edges by calibrated error rates, not just distance. Calibration data changes daily, so the best layout and routing for a circuit can change too.",
    },
  ],
  practice: [
    { q: "How many CNOTs in a SWAP?", a: "Three." },
    { q: "How many CNOTs in a bridge gate across one qubit?", a: "Four." },
    { q: "SWAPs to reverse 6 qubits on a line?", a: "15." },
    { q: "Does a bridge gate change the layout?", a: "No." },
    { q: "Why do outputs need relabelling after routing?", a: "SWAPs leave logical qubits on different physical qubits." },
    { q: "Pairs visited by a swap network on 10 qubits?", a: "45, every pair once." },
    {"q": "Success of a route with 7 CNOTs at 99.5%?", "a": "0.995⁷ ≈ 0.966."},
  ],
  tryIt: [
    { label: "Compiler Lab", href: "/compiler-lab" },
    { label: "Quantum Volume Lab", href: "/quantum-volume-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: qubit connectivity", href: "/dictionary/qubit-connectivity" },
    { label: "Dictionary: SWAP gate", href: "/dictionary/swap-gate" },
  ],
  sources: [
    { label: "G. Li, Y. Ding and Y. Xie, “Tackling the qubit mapping problem for NISQ-era quantum devices” (SABRE), arXiv:1809.02573", note: "Opened 13 Dec 2026. The heuristic cost sums the distances of the front-layer gates and adds a weighted, normalised sum over an extended look-ahead set, with a decay factor.", href: "https://arxiv.org/abs/1809.02573" },
    { label: "T. Ito, N. Kakimura, N. Kamiyama, Y. Kobayashi and Y. Okamoto, “Algorithmic theory of qubit routing”, arXiv:2305.02059", note: "Opened 13 Dec 2026. Proves that qubit routing is NP-hard, even on linear nearest-neighbour architectures.", href: "https://arxiv.org/abs/2305.02059" },
    { label: "I. D. Kivlichan, J. McClean, N. Wiebe et al., “Quantum simulation of electronic structure with linear depth and connectivity”, arXiv:1711.04789 (DOI 10.1103/PhysRevLett.120.110501)", note: "Opened 13 Dec 2026. Fermionic swap networks: N(N − 1)/2 combined interaction-plus-swap gates on a line give one Trotter step in depth N; each such gate needs at most three CNOT or CZ gates.", href: "https://arxiv.org/abs/1711.04789" },
    { label: "V. V. Shende, I. L. Markov and S. S. Bullock, “Minimal universal two-qubit quantum circuits”, arXiv:quant-ph/0308033 (DOI 10.1103/PhysRevA.69.062321)", note: "Opened 13 Dec 2026. Fifteen rotations and three CNOTs suffice for any two-qubit operator, and almost all two-qubit operators need at least three CNOTs.", href: "https://arxiv.org/abs/quant-ph/0308033" },
    { label: "QuantumAtlas worked-example check", note: "Bridge-gate identity, SWAP counts and fidelity products computed in NumPy on 9 December 2026." },
  ],
};
