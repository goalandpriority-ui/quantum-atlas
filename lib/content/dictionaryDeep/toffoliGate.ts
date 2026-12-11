import type { DictionaryTerm } from "../dictionary";

// Truth table and decomposition counts checked on 8 Dec 2026.
export const toffoliGate: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "What it does",
      p: [
        "The Toffoli gate, also called CCNOT or CCX, acts on three qubits: two controls and one target. It flips the target only when both controls are 1. On basis states the target becomes t ⊕ (a AND b), and the controls pass through unchanged. It is named after Tommaso Toffoli, whose 1980 work on reversible logic came before quantum computing existed.",
      ],
      table: {
        head: ["a b t (in)", "a b t (out)"],
        rows: [
          ["0 0 0", "0 0 0"], ["0 0 1", "0 0 1"], ["0 1 0", "0 1 0"], ["0 1 1", "0 1 1"],
          ["1 0 0", "1 0 0"], ["1 0 1", "1 0 1"], ["1 1 0", "1 1 1"], ["1 1 1", "1 1 0"],
        ],
      },
      formula: [
        "CCX |a, b, t⟩ = |a, b, t ⊕ (a·b)⟩",
        "with t = 0:  output target = a AND b",
      ],
    },
    {
      h: "Reversible computing: why quantum circuits need it",
      p: [
        "Ordinary AND gates throw information away: from an output of 0 you cannot tell whether the inputs were 00, 01 or 10. Quantum gates must be unitary and therefore reversible, so they cannot discard information. Toffoli solves this by keeping the inputs and writing the result into a separate target.",
        "Toffoli is universal for classical reversible computation: with ancilla bits set to 0 or 1, it can build NOT, AND, OR and fan-out, and therefore any Boolean function. This is how quantum algorithms evaluate classical functions on superpositions: the oracle in Grover's search and the modular arithmetic in Shor's algorithm are, at bottom, large reversible circuits made of Toffolis, CNOTs and X gates.",
        "Reversible computing leaves behind 'garbage' bits that hold intermediate results. In a quantum algorithm garbage is harmful, because it stays entangled with the answer and spoils interference. The standard fix, from Charles Bennett's 1973 work on reversible computation, is compute–copy–uncompute: compute the result, copy it with CNOT into a clean register, then run the computation backwards to return the garbage to zero.",
      ],
    },
    {
      h: "Building a Toffoli from smaller gates",
      p: [
        "Hardware has no native three-qubit gate on most platforms, so a Toffoli is compiled. The standard decomposition without extra qubits uses 6 CNOTs, 7 T or T† gates and 2 Hadamards, and Shende and Markov proved that no construction without ancillas can use fewer than 6 CNOTs. With limited connectivity, extra SWAPs are added. On error-corrected machines the 7 T gates dominate the cost; constructions that use an extra qubit and a measurement can reduce the T-count for the common case of computing and later erasing an AND.",
      ],
      table: {
        head: ["Resource", "Standard Toffoli (no ancilla)"],
        rows: [["CNOT", "6"], ["T and T†", "7"], ["H", "2"]],
      },
    },
    {
      h: "Toffoli and quantum universality",
      p: [
        "Toffoli alone only permutes basis states, so it cannot create superposition. Add the Hadamard and the pair is enough for universal quantum computation, in the sense that any quantum computation can be simulated with real amplitudes using only Toffoli and H gates (shown by Shi and by Aharonov). That makes Toffoli + H a simple, if not practical, universal set, and it underlines that the quantum ingredient is H, not the classical logic.",
      ],
    },
    {
      h: "Multi-controlled gates",
      p: [
        "A gate with n controls (Cⁿ-X) flips the target only when all controls are 1. It appears in Grover's diffusion step and in many oracles. With a few clean ancilla qubits it can be built from about 2n Toffolis, or fewer with more ancilla or with measurement-based uncomputation. Without ancillas the gate count grows faster, which is why the number of available helper qubits is a real design parameter.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Compute AND reversibly",
      setup: "Inputs a = 1, b = 1, target t = 0.",
      steps: [
        "Both controls are 1, so flip t: t = 0 ⊕ 1 = 1",
        "Output |1, 1, 1⟩",
        "With a = 1, b = 0: t stays 0, output |1, 0, 0⟩",
      ],
      result: "The target holds a AND b, and the inputs are still there, so the gate can be undone by applying it again.",
    },
    {
      title: "Toffoli as a NOT gate and a copy gate",
      setup: "Show that Toffoli with fixed control values gives NOT and fan-out.",
      steps: [
        "Set a = 1, b = 1: target t → t ⊕ 1 = NOT t",
        "Set b = 1, t = 0: target → a, so a is copied (fan-out)",
        "Set t = 1: target → 1 ⊕ (a·b) = NAND(a, b)",
      ],
      result: "NAND plus fan-out is universal for classical logic, so Toffoli with constant inputs can compute any Boolean function reversibly.",
    },
    {
      title: "Toffoli on a superposition",
      setup: "Controls in |+⟩|+⟩, target |0⟩. Apply Toffoli.",
      steps: [
        "Input: ½(|00⟩ + |01⟩ + |10⟩ + |11⟩) ⊗ |0⟩",
        "Only |11⟩ flips the target: ½(|000⟩ + |010⟩ + |100⟩ + |111⟩)",
        "Measure the target: 1 with probability 1/4",
      ],
      result: "The circuit evaluated AND on all four inputs in one call, but a measurement reveals only one input–output pair. Algorithms need interference afterwards to extract a global property.",
    },
    {
      title: "Cost of an 8-bit comparison oracle",
      setup: "An oracle uses 30 Toffolis. Estimate its T-count and CNOT count with the standard decomposition.",
      steps: [
        "T-count: 30 × 7 = 210",
        "CNOTs from Toffolis: 30 × 6 = 180, plus any extra CNOTs in the oracle itself",
      ],
      result: "Even a small classical function becomes hundreds of gates, which is why oracle cost often dominates the real resource count of Grover-type algorithms.",
    },
  ],
  practice: [
    { q: "What is Toffoli applied twice?", a: "The identity. The target is flipped twice when both controls are 1, and left alone otherwise." },
    { q: "Can Toffoli alone create a superposition from |000⟩?", a: "No. It only permutes basis states. A gate such as H is needed." },
    { q: "Why does a quantum oracle need to uncompute its garbage?", a: "Leftover garbage stays entangled with the result and prevents the interference that the algorithm relies on." },
    { q: "Which input gives output |1,1,0⟩?", a: "|1,1,1⟩. Both controls are 1, so the target 1 is flipped to 0." },
    { q: "How many T gates in 12 standard Toffolis?", a: "12 × 7 = 84." },
  ],
  tryIt: [
    { label: "Circuit Builder gate page for CCX (Toffoli)", href: "/circuit-builder/gates#ccx" },
    { label: "Grover's Algorithm Lab: multi-controlled gates in the oracle and diffusion", href: "/grovers-builder" },
    { label: "Quantum Compiler Lab: decompose a Toffoli into native gates", href: "/compiler-lab" },
    { label: "Shor Resource Lab: how reversible arithmetic drives the cost", href: "/shor-resource-lab" },
    { label: "Dictionary: T gate", href: "/dictionary/t-gate" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "T. Toffoli, “Reversible computing”, MIT technical memo MIT-LCS-TM-151 (February 1980)", note: "Opened 11 Dec 2026. Toffoli's theory of circuits built from invertible primitives; it defines the controlled-swap (Fredkin) gate and discusses Bennett's 1973 compute–copy–uncompute construction for reversible computing.", href: "https://dspace.mit.edu/handle/1721.1/148978" },
    { label: "A. Barenco, C. H. Bennett, R. Cleve et al., “Elementary gates for quantum computation”, arXiv:quant-ph/9503016 (Physical Review A 52, 3457, 1995)", note: "Opened 11 Dec 2026. One-qubit gates together with the two-qubit XOR (CNOT) can build any unitary on any number of qubits; the paper counts the gates needed for Toffoli-type and other controlled gates.", href: "https://arxiv.org/abs/quant-ph/9503016" },
    { label: "V. V. Shende and I. L. Markov, “On the CNOT-cost of TOFFOLI gates”, arXiv:0803.2316 (2008)", note: "Opened 11 Dec 2026. Proves the standard six-CNOT Toffoli decomposition is CNOT-optimal, and that the n-qubit Toffoli needs at least 2n CNOTs.", href: "https://arxiv.org/abs/0803.2316" },
    { label: "M. Amy, D. Maslov, M. Mosca and M. Roetteler, “A meet-in-the-middle algorithm for fast synthesis of depth-optimal quantum circuits”, arXiv:1206.0758 (IEEE TCAD 32, 818, 2013)", note: "Opened 11 Dec 2026. Finds a Clifford+T Toffoli decomposition with T-depth 3, a 40% reduction on the previous best.", href: "https://arxiv.org/abs/1206.0758" },
    { label: "Y. Shi, “Both Toffoli and controlled-NOT need little help to do universal quantum computation”, arXiv:quant-ph/0205115 (2002)", note: "Opened 11 Dec 2026. Toffoli plus any real one-qubit gate that does not preserve the computational basis is universal.", href: "https://arxiv.org/abs/quant-ph/0205115" },
    { label: "D. Aharonov, “A simple proof that Toffoli and Hadamard are quantum universal”, arXiv:quant-ph/0301040 (2003)", note: "Opened 11 Dec 2026. A short proof of Shi's result that Toffoli and Hadamard together can perform any quantum computation.", href: "https://arxiv.org/abs/quant-ph/0301040" },
    { label: "QuantumAtlas worked-example check", note: "Truth tables and state calculations on this page were rechecked in NumPy on 8 December 2026." },
  ],
};
