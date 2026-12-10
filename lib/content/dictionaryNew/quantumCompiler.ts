import type { DictionaryTerm } from "../dictionary";

// Numbers from Qiskit 2.6.3 runs and NumPy on 9 Dec 2026.
export const quantumCompiler: DictionaryTerm = {
  slug: "quantum-compiler",
  term: "Quantum Compiler",
  shortDefinition: "Software that turns a quantum program written in terms of abstract gates into instructions a particular device can run: it decomposes gates into the device's native set, places logical qubits on physical ones, inserts SWAPs where the hardware's connectivity requires them, optimises gate counts, and schedules operations in time. Qiskit's transpiler and tket, from Cambridge Quantum Computing, are well-documented examples.",
  category: "Software & Tools",
  definition: "A quantum algorithm is usually written with convenient gates: Toffolis, controlled rotations, a whole quantum Fourier transform as one block, and two-qubit gates between any pair of qubits. Real hardware offers a few native gates and, on many chips, two-qubit gates only between physically neighbouring qubits. A quantum compiler bridges the gap. Its typical stages are synthesis (expand high-level operations into standard gates), layout or placement (choose which physical qubit holds each logical qubit), routing (insert SWAPs or other moves so that every two-qubit gate acts on neighbours), translation or rebase (rewrite into the native gate set), optimisation (cancel and merge gates to reduce count and depth), and scheduling (fix timing, including delays). Because two-qubit gates are slower and noisier than one-qubit gates, compilers usually aim to minimise the two-qubit gate count. The Qiskit paper describes its transpiler as pipelines of passes organised by a pass manager, an architecture it compares to classical compiler frameworks like LLVM. The tket paper describes a language-agnostic, retargetable optimising compiler and notes that finding an optimal routing is NP-complete in general, so practical compilers use heuristics.",
  technicalDefinition: "Qiskit represents a circuit internally as a directed acyclic graph (DAG) of operations and transforms it through a pass manager: an ordered pipeline of analysis and transformation passes, grouped into standard stages, that act according to a Target describing the backend's instruction set, connectivity and properties. The output is an ISA circuit, one whose every instruction is native and executable. tket (Sivarajah et al.) applies passes such as rebases between gate sets, peephole optimisations, Clifford simplification, phase-gadget and Pauli-gadget resynthesis for chemistry circuits, and a placement-plus-routing step: find an initial injective map of logical to physical qubits, then insert SWAPs (three CX gates each on superconducting devices) to satisfy remaining interactions. Optimal routing is NP-complete in general. Compiler quality is usually measured by two-qubit gate count and depth of the output.",
  analogy: "A travel agent turning 'visit these cities in this order' into a real itinerary: booking only routes that airlines actually fly (native gates), choosing which hotel each traveller starts in (layout), adding connecting flights where there is no direct route (SWAPs), and trimming wasted legs (optimisation).",
  useCases: [
    "Running the same algorithm on superconducting, trapped-ion or neutral-atom hardware with different gate sets",
    "Reducing two-qubit gate counts so circuits finish before decoherence ruins them",
    "Mapping circuits onto chips with limited connectivity such as heavy-hex lattices",
    "Inserting delays and dynamical-decoupling pulses during scheduling",
  ],
  relatedTerms: [
    { slug: "transpilation", term: "Transpilation" },
    { slug: "qubit-routing", term: "Qubit Routing" },
    { slug: "native-gate-set", term: "Native Gate Set" },
    { slug: "qubit-connectivity", term: "Qubit Connectivity" },
    { slug: "circuit-optimization", term: "Circuit Optimization" },
    { slug: "openqasm", term: "OpenQASM" },
    { slug: "qir", term: "QIR (Quantum Intermediate Representation)" },
  ],
  misconceptions: [
    "Compilation is not just translation. In our run, compiling a five-qubit QFT for a line of qubits gave 62 CNOTs with no optimisation and 30 with the highest level, on the same hardware model.",
    "A compiled circuit is not always on the same qubits in the same order. Routing permutes qubits; the compiler records the final layout so results can be interpreted correctly.",
    "There is no single best compiler for every circuit. The tket paper reports that on default passes most benchmark circuits changed little, while a chemistry-specific pass gave larger reductions on UCCSD chemistry circuits but could make other circuits worse.",
    "A higher optimisation level is not guaranteed to help. In our run levels 2 and 3 produced the same CNOT count; extra passes cost compile time.",
  ],
  comparison: [
    "Quantum vs classical compilers: both use intermediate representations and pass pipelines; quantum compilers must also solve qubit placement and routing under connectivity limits.",
    "Compiler vs transpiler: Qiskit uses 'transpiler' for its circuit-to-circuit compilation; the dictionary's transpilation entry covers that usage.",
    "Superconducting vs trapped-ion targets: tket notes ion traps can have physical SWAPs, while superconducting devices implement a SWAP with three CX gates.",
    "Generic vs domain-specific passes: generic peephole rules work on any circuit; tket's Pauli-gadget passes exploit the structure of chemistry circuits.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Typical stages", value: "Synthesis, layout, routing, translation, optimisation, scheduling" },
    { label: "Main cost metric", value: "Two-qubit gate count and depth (tket benchmarks)" },
    { label: "Routing complexity", value: "Optimal routing NP-complete in general (tket paper)" },
    { label: "Our QFT test", value: "5 qubits on a line: 62 CNOTs at level 0, 30 at level 3 (Qiskit 2.6.3)" },
    { label: "Qiskit internals", value: "DAG representation, pass manager, Target model, Rust for performance-critical code" },
  ],
  article: [
    {
      h: "The pipeline",
      p: [
        "Figure 1 of the Qiskit paper lays out the stack. A physics problem becomes an abstract circuit (for example, exponentials of Pauli operators), which is synthesised into standard gates. The circuit then passes through rewriting stages, routing, optimisation and scheduling, that make it comply with the target's instruction set architecture (ISA) and suppress errors. The resulting ISA circuit has every gate and its timing explicit, and code generation turns it into instructions for the controller.",
        "The figure's example peephole optimisation rewrites a subcircuit of CNOT depth 26 into one of depth 12. Qiskit organises such steps as passes, run by a pass manager that can branch on circuit or device properties; it defines standard stages with hook points where plug-ins can replace or extend passes.",
        "The tket paper describes the same problem from a different codebase: a language-agnostic compiler with front ends for several SDKs, rebase passes that map any gate set to a device's native set, generic and specialised optimisation passes, and noise-aware placement and routing. Its authors define the two-qubit gate count as the number of maximally entangling two-qubit gates, the figure they optimise most.",
      ],
    },
    {
      h: "A five-qubit QFT through Qiskit",
      p: [
        "We compiled a five-qubit quantum Fourier transform with Qiskit 2.6.3 for a hardware model with qubits in a line (0–1–2–3–4) and native gates CX, RZ, SX and X, at each of Qiskit's four optimisation levels, with a fixed random seed. For every output we checked with Qiskit's Operator class that the compiled circuit, including its final qubit permutation, implements the same unitary as the original.",
        "Decomposed without connectivity limits and without optimisation, the QFT has 26 CNOTs. On the line, level 0 needed 62 CNOTs (routing SWAPs add three CNOTs each), level 1 reduced this to 50, and levels 2 and 3 to 30. With all-to-all connectivity, level 3 gave 20 CNOTs: the QFT's final qubit-reversal SWAPs (six CNOTs) were absorbed into the output permutation rather than executed.",
        "The spread, 20 to 62 CNOTs for the same logical operation, is the reason compilers matter. With a two-qubit error rate of 1% per gate, the probability that no two-qubit error occurs is roughly 0.99²⁰ = 0.82 versus 0.99⁶² = 0.54.",
      ],
      table: {
        head: ["Setting", "CNOTs", "Depth", "Unitary check"],
        rows: [
          ["Decomposed, no connectivity limit, level 0", "26", "34", "—"],
          ["Line, level 0", "62", "84", "Equivalent"],
          ["Line, level 1", "50", "55", "Equivalent"],
          ["Line, level 2", "30", "51", "Equivalent"],
          ["Line, level 3", "30", "51", "Equivalent"],
          ["All-to-all, level 3", "20", "—", "—"],
        ],
        caption: "QuantumAtlas run, Qiskit 2.6.3, seed_transpiler = 7, 9 December 2026. Other seeds or versions can give different numbers.",
      },
    },
    {
      h: "Routing is the hard part",
      p: [
        "If two qubits that must interact are not neighbours, the compiler can move logical qubits by SWAPs, or sometimes use a gate decomposition that acts at a distance. The tket paper notes that finding an optimal solution this way is NP-complete in general, and that SWAPs cost three CX gates on superconducting devices but can be physical operations on ion traps.",
        "tket handles routing in two steps: find an initial placement that satisfies as many interactions as possible, using a noise-aware graph placement, then permute qubits through the remaining time slices with SWAP networks. Qiskit similarly separates layout from routing.",
        "The Qiskit paper also shows a different route around connectivity: dynamic circuits, where mid-circuit measurement and feed-forward replace long chains of SWAPs in some cases, making circuits shorter and more reliable on limited connectivity.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Counting routing overhead",
      setup: "QuantumAtlas calculation from our Qiskit runs above.",
      steps: [
        "Unconstrained, optimised: 20 CNOTs.",
        "Line, optimised (level 3): 30 CNOTs.",
        "Overhead from connectivity: 10 extra CNOTs, 50% more.",
        "Without optimisation on the line: 62 CNOTs, more than three times the unconstrained optimum.",
      ],
      result: "Connectivity and optimisation each change the two-qubit count by large factors. QuantumAtlas run.",
    },
    {
      title: "How gate count becomes success probability",
      setup: "QuantumAtlas calculation, assuming independent two-qubit errors of probability p = 0.01 and ignoring other errors.",
      steps: [
        "20 CNOTs: (0.99)²⁰ = 0.818.",
        "30 CNOTs: (0.99)³⁰ = 0.740.",
        "62 CNOTs: (0.99)⁶² = 0.536.",
        "At p = 0.005 the same counts give 0.905, 0.860 and 0.733.",
      ],
      result: "A compiler that cuts two-qubit gates by half can raise the chance of an error-free run by tens of percentage points. QuantumAtlas calculation.",
    },
    {
      title: "SWAP cost on different hardware",
      setup: "QuantumAtlas calculation using the tket paper's remark on SWAP implementations.",
      steps: [
        "Superconducting: one SWAP = 3 CX gates.",
        "Moving a qubit across 4 links takes 4 SWAPs = 12 CX on a superconducting line.",
        "If a trapped-ion device can reorder ions physically, the same move uses no entangling gates.",
        "So a routing-heavy circuit can be much cheaper on hardware with all-to-all or movable qubits, though those moves take time of their own.",
      ],
      result: "The compiler's target model decides what 'expensive' means. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "Name the compiler stage that chooses which physical qubit holds each logical qubit.",
      a: "Layout (placement).",
    },
    {
      q: "How many CX gates does a SWAP cost on a superconducting device?",
      a: "Three.",
    },
    {
      q: "Why did all-to-all compilation of the QFT need 6 fewer CNOTs than the unoptimised abstract circuit?",
      a: "The final SWAPs that reverse qubit order were absorbed into the output qubit permutation instead of being executed.",
    },
    {
      q: "What does 'ISA circuit' mean in the Qiskit paper?",
      a: "A circuit that uses only instructions of the hardware's instruction set architecture, with all gates and timing explicit.",
    },
    {
      q: "Is optimal qubit routing easy?",
      a: "No. The tket paper notes it is NP-complete in general, so compilers use heuristics.",
    },
  ],
  tryIt: [
    { label: "Compiler Lab", href: "/compiler-lab" },
    { label: "Quantum Circuit Converter", href: "/quantum-circuit-converter" },
    { label: "Circuit Builder", href: "/circuit-builder" },
  ],
  sources: [
    {
      label: "Javadi-Abhari et al., Quantum computing with Qiskit, arXiv:2405.08810",
      note: "arXiv abstract page and PDF opened 9 December 2026. Software stack figure, ISA circuits, DAG, pass manager and stages, Target, primitives, dynamic circuits, use of Rust.",
      href: "https://arxiv.org/abs/2405.08810",
    },
    {
      label: "Sivarajah et al., t|ket⟩: A Retargetable Compiler for NISQ Devices, arXiv:2003.10611",
      note: "arXiv abstract page and PDF opened 9 December 2026. Rebase, optimisation passes, two-qubit gate count definition, placement and routing, NP-completeness, SWAP costs, benchmarks.",
      href: "https://arxiv.org/abs/2003.10611",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Five-qubit QFT compiled with Qiskit 2.6.3 at four optimisation levels with unitary-equivalence checks, and success-probability arithmetic, on 9 December 2026.",
    },
  ],
};
