import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const circuitDepth: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Time steps, not gate count",
      p: [
        "Circuit depth is the number of time steps a circuit needs when gates on different qubits run in parallel: the length of the longest chain of gates that must happen one after another. Gate count measures total work; depth measures elapsed time. On noisy hardware, depth matters because every qubit decoheres during every step, even when it is idle. In fault-tolerant computing, depth multiplied by the time per logical step gives the run time of an algorithm.",
        "Depth is not a single number until you say what counts. Papers report total depth, two-qubit-gate depth (ignoring single-qubit layers, which are fast and accurate on most hardware), or T-depth (counting only layers of T gates, which are the expensive gates in error-corrected machines).",
      ],
    },
    {
      h: "Depth before and after compilation",
      p: [
        "A circuit written for all-to-all connectivity gets deeper when compiled for real hardware. Routing adds SWAPs; native gate sets may need several gates to build one textbook gate; and crosstalk-aware schedulers may deliberately serialise gates. A circuit with logical depth 20 can easily reach a compiled two-qubit depth of 60 or more on a grid. Reported depths should always say whether they are before or after compilation, and for which device.",
      ],
    },
    {
      h: "Trading width for depth",
      list: [
        "GHZ preparation: a chain of CNOTs has depth n − 1, but a tree of CNOTs (each entangled qubit spreads to a new one at every step) has depth ⌈log₂ n⌉, given enough connectivity.",
        "Adders: a ripple-carry adder has depth growing linearly with the number of bits; carry-lookahead adders reach logarithmic depth using extra ancilla qubits.",
        "Toffoli gates: Amy and colleagues found a decomposition with T-depth 3, and Selinger showed T-depth 1 is possible with four ancilla qubits.",
        "Measurement and feed-forward: with mid-circuit measurement and classical control, some long-range entangled states can be made in constant depth.",
      ],
    },
    {
      h: "Why shallow circuits are interesting in theory",
      p: [
        "Bravyi, Gosset and König proved in 2018 that a constant-depth quantum circuit solves the 2D hidden linear function problem with certainty, while classical circuits with bounded fan-in need depth that grows logarithmically with the input size. This is an unconditional separation between quantum and classical computation, and it shows that depth is a resource worth studying on its own, not just a proxy for noise.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Scheduling a small circuit",
      setup: "Gates in program order on 4 qubits: H(q0), CNOT(q0,q1), H(q2), CNOT(q1,q2), X(q3), CNOT(q2,q3), CNOT(q0,q3). Schedule each gate as early as possible.",
      steps: [
        "Layer 1: H(q0), H(q2), X(q3)",
        "Layer 2: CNOT(q0,q1)",
        "Layer 3: CNOT(q1,q2)",
        "Layer 4: CNOT(q2,q3)",
        "Layer 5: CNOT(q0,q3), which must wait for q3",
      ],
      result: "Depth 5 with 7 gates; two-qubit depth 4. q0 idles through layers 3 and 4, which costs coherence even though no gate acts on it.",
    },
    {
      title: "Depth budget from coherence",
      setup: "T₂ = 100 µs. Each two-qubit layer takes 300 ns including single-qubit gates. Allow at most 10% loss of coherence from idling.",
      steps: [
        "e^(−t/100 µs) ≥ 0.9 → t ≤ −100 × ln 0.9 ≈ 10.5 µs",
        "10.5 µs / 0.3 µs ≈ 35 layers",
      ],
      result: "Roughly 35 two-qubit layers before decoherence alone costs 10%, before counting gate errors. That is why NISQ algorithms are designed to be shallow.",
    },
    {
      title: "GHZ state on 1,024 qubits",
      setup: "Compare a CNOT chain with a CNOT tree, assuming any needed pair can interact.",
      steps: [
        "Chain: 1,023 CNOT layers",
        "Tree: ⌈log₂ 1,024⌉ = 10 CNOT layers",
        "Both use 1,023 CNOTs in total",
      ],
      result: "Same gate count, about 100 times less depth. On a grid without all-to-all connectivity, routing reduces but does not remove the advantage.",
    },
  ],
  practice: [
    { q: "What is the difference between gate count and depth?", a: "Gate count is total gates; depth is the number of sequential time steps when parallel gates share a step." },
    { q: "What is T-depth?", a: "The number of layers containing T gates, a key cost measure for fault-tolerant circuits." },
    { q: "What is the minimum CNOT depth to prepare a 64-qubit GHZ state with all-to-all connectivity?", a: "log₂ 64 = 6." },
    { q: "Why does compilation usually increase depth?", a: "Routing SWAPs, native-gate decompositions and scheduling constraints add layers." },
    { q: "Does an idle qubit lose coherence during layers where it has no gate?", a: "Yes. Idling still exposes it to decoherence." },
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Compiler Lab", href: "/compiler-lab" },
    { label: "Circuit success probability calculator", href: "/calculators/circuit-success-probability-calculator" },
    { label: "Dictionary: quantum circuit", href: "/dictionary/quantum-circuit" },
    { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
  ],
  sources: [
    { label: "S. Bravyi, D. Gosset and R. König, “Quantum advantage with shallow circuits”, arXiv:1704.00690 (Science, 2018)", note: "Opened 12 Dec 2026. Constant-depth quantum circuits solve the 2D hidden linear function problem with certainty; bounded fan-in classical circuits need depth logarithmic in n.", href: "https://arxiv.org/abs/1704.00690" },
    { label: "M. Amy, D. Maslov, M. Mosca and M. Roetteler, “A meet-in-the-middle algorithm for fast synthesis of depth-optimal quantum circuits”, arXiv:1206.0758 (IEEE TCAD 32, 818, 2013)", note: "Opened 12 Dec 2026. Finds a Toffoli decomposition with total T-depth 3.", href: "https://arxiv.org/abs/1206.0758" },
    { label: "P. Selinger, “Quantum circuits of T-depth one”, arXiv:1210.0974 (Physical Review A 87, 042302, 2013)", note: "Opened 12 Dec 2026. A Clifford+T Toffoli of T-depth 1 using four ancilla qubits.", href: "https://arxiv.org/abs/1210.0974" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
