import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumCircuit: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "How to read a circuit diagram",
      p: [
        "A quantum circuit is a recipe: a set of qubits, a sequence of gates applied to them, and measurements at the end (sometimes in the middle). In a diagram each horizontal line is one qubit and time runs from left to right. Boxes on a line are single-qubit gates; a dot joined by a vertical line to a ⊕ symbol is a CNOT, with the dot on the control. A meter symbol is a measurement, and a double line after it carries a classical bit.",
        "The lines are not wires that carry signals. In most hardware the qubits stay where they are and the 'gates' are pulses of microwaves or laser light applied to them; the diagram is a timeline. In photonic systems the picture is closer to literal, because photons do travel through optical components.",
      ],
    },
    {
      h: "From the diagram to the mathematics",
      p: [
        "Each gate is a unitary matrix, and gates applied one after another multiply. Because matrices act on the vector to their right, the matrix product is written in the reverse of the diagram order: a circuit that applies A, then B, then C computes C·B·A|ψ⟩. Gates on different qubits in the same time step combine with the tensor product. The final measurement turns the amplitudes into probabilities with the Born rule.",
      ],
      formula: [
        "diagram: A then B then C   ⇒   |ψ_out⟩ = C·B·A |ψ_in⟩",
        "parallel gates on qubits 1 and 2:  U₁ ⊗ U₂",
      ],
    },
    {
      h: "Size measures",
      table: {
        head: ["Measure", "Meaning", "Why it matters"],
        rows: [
          ["Width", "Number of qubits", "Must fit on the device; drives classical simulation cost"],
          ["Depth", "Number of time steps when gates that can run in parallel are grouped", "Longer depth means more decoherence during the run"],
          ["Two-qubit gate count", "Number of entangling gates", "Usually the main error source on current hardware"],
          ["T-count / T-depth", "Number of T gates and their layers", "Main cost on error-corrected hardware"],
          ["Shots", "How many times the circuit is run", "Sets the statistical precision of the results"],
        ],
      },
    },
    {
      h: "Logical circuit versus what runs",
      p: [
        "The circuit you write is rarely what the hardware runs. A compiler (transpiler) rewrites it into the device's native gates, inserts SWAPs to respect which qubits are connected, merges and cancels gates, and schedules them in time. The compiled circuit can be several times deeper than the original. Comparing the depth and two-qubit count before and after compilation is a good first check of whether a circuit is realistic for a device.",
        "Circuits can also include mid-circuit measurements and classical control: measure a qubit, then choose the next gate based on the result. Teleportation, error-correction cycles and qubit reset all need this. Some older tools only allowed measurement at the end, so check whether your toolkit and device support it.",
      ],
    },
    {
      h: "Circuits as a model of computation",
      p: [
        "The circuit model is the standard way to define what a quantum computer can do efficiently. A problem is in BQP if a family of circuits, one for each input size and with size polynomial in it, solves it with probability at least 2/3. Other models, such as measurement-based and adiabatic computing, are equivalent in power, up to polynomial overhead, so the circuit picture loses nothing.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A three-qubit GHZ circuit",
      setup: "Apply H to q0, then CNOT q0→q1, then CNOT q1→q2, starting from |000⟩.",
      steps: [
        "After H: (|000⟩ + |100⟩)/√2",
        "After CNOT q0→q1: (|000⟩ + |110⟩)/√2",
        "After CNOT q1→q2: (|000⟩ + |111⟩)/√2",
        "Width 3, depth 3, two CNOTs",
      ],
      result: "Measurements return 000 or 111, each half the time. Using CNOT q0→q2 for the last gate gives the same state.",
    },
    {
      title: "Counting depth",
      setup: "Four qubits. Layer gates: H on all four, then CNOT q0→q1 and CNOT q2→q3, then CNOT q1→q2.",
      steps: [
        "The four Hs act on different qubits: 1 layer",
        "The two CNOTs touch disjoint qubits: 1 layer",
        "The last CNOT needs q1 and q2, which were busy: 1 more layer",
      ],
      result: "Depth 3 with 7 gates. Depth counts layers, not gates.",
    },
    {
      title: "Rough success probability",
      setup: "A compiled circuit has 100 single-qubit gates at 99.9% fidelity and 20 two-qubit gates at 99%. Ignore idle and readout errors.",
      steps: [
        "0.999¹⁰⁰ ≈ 0.905",
        "0.99²⁰ ≈ 0.818",
        "Product ≈ 0.74",
      ],
      result: "About a 74% chance that no gate error occurred. The two-qubit gates cost more than all 100 single-qubit gates. This is a rough estimate, not a guarantee of output quality.",
    },
    {
      title: "Order of matrix multiplication",
      setup: "A circuit applies X then H to |0⟩. Compute the output.",
      steps: [
        "Matrix form: H·X|0⟩ (X is applied first, so it sits next to the state)",
        "X|0⟩ = |1⟩, then H|1⟩ = (|0⟩ − |1⟩)/√2 = |−⟩",
        "Doing it in the wrong order, X·H|0⟩ = X|+⟩ = |+⟩, gives a different state",
      ],
      result: "Getting the order wrong is one of the most common hand-calculation mistakes.",
    },
  ],
  practice: [
    { q: "A circuit has 5 qubits and 12 layers. What are its width and depth?", a: "Width 5, depth 12." },
    { q: "Can two gates on the same qubit be in the same layer?", a: "No. Gates in one layer must act on disjoint qubits." },
    { q: "Why do compiled circuits often get deeper?", a: "Native-gate decomposition and SWAP routing for limited connectivity add gates." },
    { q: "In matrix form, which gate of a circuit is written leftmost?", a: "The last one applied." },
    { q: "Name a protocol that needs a mid-circuit measurement with classical control.", a: "Teleportation: Bob's correction depends on Alice's measurement results." },
  ],
  tryIt: [
    { label: "Circuit Builder: build and run circuits step by step", href: "/circuit-builder" },
    { label: "Quantum Compiler Lab: see what a circuit becomes after compilation", href: "/compiler-lab" },
    { label: "Circuit success probability calculator", href: "/calculators/circuit-success-probability-calculator" },
    { label: "Quantum Circuit Converter: one circuit in several toolkits", href: "/quantum-circuit-converter" },
    { label: "Dictionary: quantum gate", href: "/dictionary/quantum-gate" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Quantum circuits, “Circuits”", note: "Opened 11 Dec 2026. Wires stand for qubits and gates for operations; information flows left to right with no feedback loops; measurements write outcomes to classical bits drawn as double lines. The course calls Qiskit's qubit ordering a reversal of the more common convention and a frequent source of confusion.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/circuits" },
    { label: "IBM Quantum Learning, Fundamentals of quantum algorithms, “Deutsch–Jozsa algorithm”", note: "Opened 11 Dec 2026. Gives H⊗ⁿ|x⟩ as a normalised sum of (−1)^(x·y)|y⟩, and solves the Bernstein–Vazirani problem (find s from f(x) = s·x) with one query, where classical algorithms need n.", href: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm" },
    { label: "J. Watrous, “Quantum computational complexity”, arXiv:0804.3401 (2008)", note: "Opened 11 Dec 2026. Section IV.1 defines BQP through polynomial-time generated families of quantum circuits that accept yes-instances with probability at least 2/3 and no-instances with probability at most 1/3.", href: "https://arxiv.org/abs/0804.3401" },
    { label: "R. Raussendorf and H. J. Briegel, “Computational model underlying the one-way quantum computer”, arXiv:quant-ph/0108067 (2001)", note: "Opened 11 Dec 2026. Any quantum logic network can be simulated on the one-way (measurement-based) quantum computer.", href: "https://arxiv.org/abs/quant-ph/0108067" },
    { label: "D. Aharonov, W. van Dam, J. Kempe, Z. Landau, S. Lloyd and O. Regev, “Adiabatic quantum computation is equivalent to standard quantum computation”, arXiv:quant-ph/0405098 (2004)", note: "Opened 11 Dec 2026. Shows that the adiabatic model and the standard circuit model are polynomially equivalent.", href: "https://arxiv.org/abs/quant-ph/0405098" },
    { label: "QuantumAtlas worked-example check", note: "States and probabilities recomputed in NumPy on 8 December 2026." },
  ],
};
