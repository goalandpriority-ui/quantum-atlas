import type { DictionaryTerm } from "../dictionary";

// Arithmetic and identities checked with NumPy on 8 Dec 2026. Code conventions are described, not run.
export const quantumSdk: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The software between you and the qubits",
      p: [
        "A quantum SDK (software development kit) is a library for writing, compiling, simulating and running quantum programs. Qiskit (IBM), Cirq (Google), PennyLane (Xanadu), the Amazon Braket SDK, pytket (Quantinuum), CUDA-Q (NVIDIA) and Q# (Microsoft) are widely used examples; the QuantumAtlas framework pages compare them in detail. Most are Python libraries, open source, and can target several hardware providers as well as their own simulators.",
        "Choosing an SDK matters less than understanding what every SDK does underneath, because the same few components appear in all of them, and the same mistakes happen in all of them.",
      ],
    },
    {
      h: "What an SDK contains",
      table: {
        head: ["Component", "Purpose"],
        rows: [
          ["Circuit representation", "Data structure for qubits, gates, measurements and classical control"],
          ["Gate library", "Standard and parameterised gates, plus ways to define new ones"],
          ["Transpiler / compiler", "Maps circuits to a device's native gates and connectivity, and optimises them"],
          ["Simulators", "State-vector, density-matrix, stabilizer and tensor-network back ends"],
          ["Primitives", "High-level calls such as sampling bitstrings or estimating expectation values"],
          ["Provider interfaces", "Submitting jobs to hardware, retrieving results and calibration data"],
          ["Interchange formats", "OpenQASM 2/3 and others, to move circuits between tools"],
          ["Extras", "Error mitigation, chemistry and optimisation modules, automatic differentiation"],
        ],
      },
    },
    {
      h: "Conventions that cause silent errors",
      list: [
        "Bit ordering: Qiskit writes bitstrings with qubit 0 on the right (little-endian); many textbooks and some other SDKs put qubit 0 on the left.",
        "Global phase: different SDKs define rotation and phase gates with different global phases. Results agree for measurement statistics but can differ when a gate is made controlled.",
        "Angle conventions: some gates take θ, others θ/2, or turns rather than radians.",
        "Default measurement and reset behaviour, and whether simulators include noise by default.",
        "API changes between major versions: code examples age quickly, so pin versions and label code that was not run.",
      ],
    },
    {
      h: "Simulators and their limits",
      p: [
        "Every SDK ships a state-vector simulator, which stores 2ⁿ complex amplitudes. That sets a hard memory wall around 30 qubits on a typical laptop. Stabilizer simulators handle thousands of qubits but only for Clifford circuits; tensor-network simulators handle many qubits when entanglement stays low. Knowing which simulator a function uses by default saves a lot of confusion when a 35-qubit test suddenly runs out of memory.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Reading a Qiskit bitstring",
      setup: "A 3-qubit circuit applies X to qubit 0 only, then measures all qubits. In Qiskit's convention, which bitstring appears?",
      steps: [
        "Qubit 0 is 1; qubits 1 and 2 are 0",
        "Qiskit prints qubit 2, qubit 1, qubit 0 from left to right",
        "Result: \"001\"",
      ],
      result: "A textbook that writes qubit 0 first would write 100 for the same state. Mixing the two conventions is one of the most common bugs when porting circuits.",
    },
    {
      title: "Phase gate versus Rz",
      setup: "Compare P(θ) = diag(1, e^(iθ)) with Rz(θ) = diag(e^(−iθ/2), e^(iθ/2)).",
      steps: [
        "e^(iθ/2) · Rz(θ) = diag(1, e^(iθ)) = P(θ)",
        "So they differ only by the global phase e^(iθ/2)",
        "Controlled versions differ: controlled-P(θ) ≠ controlled-Rz(θ), because the phase becomes relative",
      ],
      result: "Identical as single-qubit gates, different once controlled. Check definitions before translating circuits between SDKs.",
    },
    {
      title: "Simulator memory",
      setup: "State vector at 16 bytes per amplitude.",
      steps: [
        "30 qubits: 2³⁰ × 16 B = 16 GiB",
        "34 qubits: 2³⁴ × 16 B = 256 GiB",
      ],
      result: "Four extra qubits need sixteen times the memory. Single-precision simulation halves the memory at the cost of accuracy.",
    },
  ],
  practice: [
    { q: "Name three widely used quantum SDKs.", a: "For example Qiskit, Cirq and PennyLane (others: Braket SDK, pytket, CUDA-Q, Q#)." },
    { q: "In Qiskit, a 2-qubit result \"10\" means what?", a: "Qubit 1 is 1 and qubit 0 is 0." },
    { q: "What format is commonly used to exchange circuits between SDKs?", a: "OpenQASM." },
    { q: "Why do P(θ) and Rz(θ) behave differently when controlled?", a: "They differ by a global phase, which becomes a relative phase in the controlled version." },
    { q: "How much memory does a 32-qubit state vector need at 16 bytes per amplitude?", a: "64 GiB." },
  ],
  tryIt: [
    { label: "Frameworks compared", href: "/frameworks/compare" },
    { label: "Quantum Circuit Converter", href: "/quantum-circuit-converter" },
    { label: "Lesson: choosing your first quantum framework", href: "/learn/choosing-your-first-quantum-framework" },
    { label: "Dictionary: transpilation", href: "/dictionary/transpilation" },
    { label: "Dictionary: global phase", href: "/dictionary/global-phase" },
  ],
  sources: [
    { label: "IBM Quantum documentation, “Bit ordering in the Qiskit SDK”", note: "Opened 12 Dec 2026. In strings, bit n−1 is the leftmost bit and bit 0 the rightmost; by default Qiskit follows the little-endian convention.", href: "https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering" },
    { label: "A. W. Cross et al., “OpenQASM 3: A broader and deeper quantum assembly language”, arXiv:2104.14722 (ACM Transactions on Quantum Computing, 2022)", note: "Opened 12 Dec 2026. Adds arbitrary control flow and calls to external classical functions.", href: "https://arxiv.org/abs/2104.14722" },
    { label: "QuantumAtlas framework pages", note: "Detailed comparisons.", href: "/frameworks/compare" },
    { label: "QuantumAtlas worked-example check", note: "Identity and memory figures checked on 8 December 2026." },
  ],
};
