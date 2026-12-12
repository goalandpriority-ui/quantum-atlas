import type { DictionaryTerm } from "../dictionary";

// Identities checked with NumPy on 8 Dec 2026.
export const transpilation: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "From the circuit you wrote to the circuit that runs",
      p: [
        "Transpilation is the process of rewriting a quantum circuit so it can run on a particular device. The word comes from Qiskit, where the transpiler turns an abstract circuit into one that uses only the device's native gates, respects which qubits are connected, and is as short as possible. Other toolkits call the same thing compilation. The output computes the same unitary (up to global phase and qubit relabelling) but can look very different from the input.",
        "Transpilation quality matters a great deal on noisy hardware: two compilers can produce circuits for the same algorithm that differ several times in two-qubit gate count, and that difference translates directly into success probability.",
      ],
    },
    {
      h: "The usual stages",
      table: {
        head: ["Stage", "What it does", "Example"],
        rows: [
          ["Unrolling / basis translation", "Rewrite every gate in the device's native set", "H → Rz(π/2)·√X·Rz(π/2) on IBM-style hardware"],
          ["Layout", "Choose which physical qubit holds each logical qubit", "Put heavily interacting qubits next to each other"],
          ["Routing", "Insert SWAPs (or moves) so two-qubit gates act on connected pairs", "SABRE and other heuristics"],
          ["Optimisation", "Cancel and merge gates, resynthesise blocks", "Two adjacent CNOTs on the same pair cancel; Rz(a)Rz(b) = Rz(a + b)"],
          ["Scheduling", "Assign start times, insert delays or dynamical decoupling on idle qubits", "Echo pulses during long idles"],
        ],
        caption: "Qiskit runs these as six stages (init, layout, routing, translation, optimization, scheduling) and offers optimisation levels 0–3, where higher levels give more optimised circuits at the cost of longer compile times.",
      },
    },
    {
      h: "Free gates and expensive gates",
      p: [
        "On superconducting hardware, Z rotations are often implemented as “virtual” gates: a change of the reference phase of later pulses, with no duration and essentially no error. Compilers therefore push work into Rz where they can. On fault-tolerant hardware the cost model flips: Clifford gates are cheap and T gates are expensive, so arbitrary rotations are approximated by sequences of H, S and T, and compilers minimise T-count and T-depth.",
      ],
      formula: [
        "Rz(π/2) · √X · Rz(π/2) = e^(−iπ/4) H",
        "Clifford+T approximation of Rz to accuracy ε:  T-count ≈ 3 log₂(1/ε)  (Ross–Selinger, typical case)",
      ],
    },
    {
      h: "Things to check in a transpiled circuit",
      list: [
        "Two-qubit gate count and two-qubit depth, which dominate error.",
        "The final qubit mapping: routing permutes qubits, so measurement results may need relabelling.",
        "Whether the transpiler's randomness changes results from run to run; some passes are stochastic, and running several seeds can help.",
        "Whether approximations were allowed (approximate synthesis trades exactness for fewer gates).",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Hadamard in an Rz–√X basis",
      setup: "Check that Rz(π/2) · √X · Rz(π/2) equals H up to a global phase, with Rz(θ) = diag(e^(−iθ/2), e^(iθ/2)) and √X = ½[[1+i, 1−i], [1−i, 1+i]].",
      steps: [
        "Multiply the three matrices numerically",
        "Divide element by element by H = (1/√2)[[1, 1], [1, −1]]",
        "Every ratio equals 0.7071 − 0.7071i = e^(−iπ/4)",
      ],
      result: "The product is e^(−iπ/4)·H, so H costs one physical √X pulse plus two virtual Z rotations.",
    },
    {
      title: "Gate cancellation",
      setup: "A circuit contains H·H on qubit 0, then CNOT(0,1)·CNOT(0,1), then Rz(0.3)·Rz(0.5) on qubit 1.",
      steps: [
        "H·H = I, removed",
        "CNOT·CNOT = I, removed",
        "Rz(0.3)·Rz(0.5) = Rz(0.8), merged",
      ],
      result: "Five gates become one. Real circuits rarely contain such obvious pairs in the source, but they appear after basis translation and routing, which is why optimisation runs after those stages.",
    },
    {
      title: "Cost of an arbitrary rotation in fault-tolerant hardware",
      setup: "Approximate an Rz rotation to accuracy ε = 10⁻¹⁰ using Clifford+T.",
      steps: [
        "log₂(10¹⁰) ≈ 33.2",
        "T-count ≈ 3 × 33.2 ≈ 100",
      ],
      result: "About 100 T gates for one small rotation. Algorithms with many rotations, such as chemistry simulations, are dominated by this cost, which motivates rotation-free formulations and magic-state factories.",
    },
  ],
  practice: [
    { q: "What does the routing stage add to a circuit?", a: "SWAP gates (or moves) so two-qubit gates act on connected qubits." },
    { q: "Why are Rz gates often called free on superconducting hardware?", a: "They are implemented as virtual frame changes, with no pulse and essentially no error." },
    { q: "What does Rz(0.2)·Rz(0.7) simplify to?", a: "Rz(0.9)." },
    { q: "In fault-tolerant compilation, which gate count is usually minimised?", a: "T-count (and T-depth)." },
    { q: "Why might measured bitstrings need relabelling after transpilation?", a: "Layout and routing permute logical qubits among physical ones." },
  ],
  tryIt: [
    { label: "Compiler Lab", href: "/compiler-lab" },
    { label: "Quantum Circuit Converter", href: "/quantum-circuit-converter" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: qubit connectivity", href: "/dictionary/qubit-connectivity" },
    { label: "Dictionary: universal gate set", href: "/dictionary/universal-gate-set" },
  ],
  sources: [
    { label: "IBM Quantum documentation, “Transpiler stages”", note: "Opened 12 Dec 2026. The six stages are init, layout, routing, translation, optimization and scheduling.", href: "https://quantum.cloud.ibm.com/docs/guides/transpiler-stages" },
    { label: "IBM Quantum documentation, “Set transpiler optimization level”", note: "Opened 12 Dec 2026. optimization_level takes 0 to 3; higher levels give more optimised circuits at the cost of longer compile times (0: no optimisation; 3: more layout and routing effort plus two-qubit block resynthesis).", href: "https://quantum.cloud.ibm.com/docs/guides/set-optimization" },
    { label: "G. Li, Y. Ding and Y. Xie, “Tackling the qubit mapping problem for NISQ-era quantum devices”, arXiv:1809.02573 (2019)", note: "Opened 12 Dec 2026. SABRE: a SWAP-based bidirectional heuristic search, with a reverse traversal of the circuit to choose the initial mapping and a decay effect that trades depth against gate count.", href: "https://arxiv.org/abs/1809.02573" },
    { label: "D. C. McKay, C. J. Wood, S. Sheldon, J. M. Chow and J. M. Gambetta, “Efficient Z-gates for quantum computing”, arXiv:1612.00858 (Physical Review A 96, 022330, 2017)", note: "Opened 11 Dec 2026. On superconducting qubits, zero-duration virtual Z gates set by the microwave drive phase, combined with two X(π/2) pulses, give any single-qubit gate.", href: "https://arxiv.org/abs/1612.00858" },
    { label: "N. J. Ross and P. Selinger, “Optimal ancilla-free Clifford+T approximation of z-rotations”, arXiv:1403.2975 (2014)", note: "Opened 11 Dec 2026. In the typical case the approximating circuits have T-count 3·log₂(1/ε) + O(log(log(1/ε))).", href: "https://arxiv.org/abs/1403.2975" },
    { label: "QuantumAtlas worked-example check", note: "Matrix identity checked in NumPy on 8 December 2026." },
  ],
};
