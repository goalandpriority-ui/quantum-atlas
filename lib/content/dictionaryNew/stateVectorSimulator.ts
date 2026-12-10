import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const stateVectorSimulator: DictionaryTerm = {
  slug: "state-vector-simulator",
  term: "State-Vector Simulator",
  shortDefinition: "A classical program that stores all 2ⁿ complex amplitudes of an n-qubit state and updates them gate by gate. It is exact and handles any gate, but memory doubles with every added qubit: at 16 bytes per amplitude, 30 qubits need 16 GiB and 45 qubits need half a pebibyte, which is why the largest published runs used supercomputers.",
  category: "Software & Tools",
  definition: "A state-vector simulator represents the quantum state of n qubits as a list of 2ⁿ complex numbers, one for each basis state from |00…0⟩ to |11…1⟩. Applying a single-qubit gate means multiplying pairs of amplitudes by a 2 × 2 matrix; a two-qubit gate acts on groups of four. After the last gate, the squared magnitudes give the probability of each measurement outcome, and samples can be drawn from them. This approach, which the Qulacs authors call Schrödinger's method, is exact and works for any gate set, unlike stabilizer simulators, which handle only Clifford circuits. Its weakness is memory. With double-precision complex numbers each amplitude takes 16 bytes, so the state takes 2ⁿ⁺⁴ bytes, as De Raedt and co-authors write. A laptop with 16 GB can hold 29 qubits; Häner and Steiger used 8,192 nodes of the Cori II supercomputer and 0.5 petabytes to simulate a 45-qubit circuit in 2017; and they note that 50 qubits would need 16 petabytes. Qulacs, for example, uses this method for circuits of moderate size, where it is usually faster than tensor-network or path-sum methods.",
  technicalDefinition: "Store |ψ⟩ = Σ_x c_x |x⟩ as a complex array of length 2ⁿ. A k-qubit gate U acting on qubits q₁…q_k updates the array by applying the 2ᵏ × 2ᵏ matrix to each of the 2ⁿ⁻ᵏ groups of amplitudes that differ only in those qubits; Häner and Steiger note that the same matrix is used 2ⁿ⁻ᵏ times, so permuting it once to sorted qubit order makes memory access local. Each gate costs O(2ⁿ) time, and the memory is 16 · 2ⁿ bytes in double precision. Distributed simulators split the array across 2ᵍ nodes by the top g qubit indices; gates on those 'global' qubits require communication, which Häner and Steiger reduced to two all-to-all exchanges for their circuits by scheduling gates and swapping global and local qubits. JUQCS–A (De Raedt et al.) stores amplitudes in 2-byte adaptive codes, cutting memory by a factor of eight at some cost in speed.",
  analogy: "A spreadsheet with one row for every possible answer. With 3 qubits there are 8 rows; with 30 qubits there are about a billion. Every gate rewrites the whole spreadsheet. It is exact, but each extra qubit doubles the number of rows.",
  useCases: [
    "Testing small quantum algorithms exactly before running them on hardware",
    "Producing reference outputs to check experiments, as Häner and Steiger note for calibration and benchmarking",
    "Simulating variational circuits many times with different parameters, a design goal of Qulacs",
    "Computing exact expectation values without shot noise",
  ],
  relatedTerms: [
    { slug: "hilbert-space", term: "Hilbert Space" },
    { slug: "tensor-product", term: "Tensor Product" },
    { slug: "tensor-network-simulator", term: "Tensor-Network Simulator" },
    { slug: "stabilizer-simulator", term: "Stabilizer Simulator" },
    { slug: "quantum-supremacy", term: "Quantum Supremacy" },
    { slug: "random-circuit-sampling", term: "Random Circuit Sampling" },
    { slug: "quantum-simulator", term: "Quantum Simulator" },
  ],
  misconceptions: [
    "Exponential memory does not mean only tiny circuits can be simulated. 30 qubits fit in 16 GiB, and supercomputers have handled 45 to 48.",
    "A state-vector simulator is not a quantum simulator in the hardware sense. It is classical software running on ordinary processors; the term quantum simulator can also mean a controllable quantum device built to mimic another quantum system.",
    "Simulating a circuit's state is not the same as sampling it like hardware. A simulator can read any amplitude directly; hardware only returns measurement samples.",
    "More gates do not change memory. A state-vector run needs the same 2ⁿ⁺⁴ bytes whether the circuit has ten gates or ten thousand; time grows with gate count.",
  ],
  comparison: [
    "State-vector vs tensor-network simulation: state vectors cost time exponential in qubit count; tensor networks cost time exponential in a contraction width that can be small for shallow circuits.",
    "State-vector vs stabilizer simulation: state vectors handle any gate; stabilizer simulators handle Clifford circuits in polynomial time.",
    "State-vector vs density-matrix simulation: a density matrix stores 4ⁿ entries, so a 15-qubit density matrix is as large as a 30-qubit state vector.",
    "Double vs reduced precision: JUQCS–E uses 8-byte floats (16 bytes per amplitude); JUQCS–A uses 2-byte codes, letting a 16 GB notebook reach 32 qubits instead of 29.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Memory", value: "16 × 2ⁿ bytes in double precision (2ⁿ⁺⁴ bytes)" },
    { label: "45 qubits", value: "0.5 PB; simulated on 8,192 Cori II nodes (Häner and Steiger 2017)" },
    { label: "48 qubits", value: "JUQCS–A on Sunway TaihuLight and the K computer (De Raedt et al.)" },
    { label: "16 GB notebook", value: "29 qubits in double precision, 32 with JUQCS–A's 2-byte coding" },
    { label: "Time per gate", value: "Proportional to 2ⁿ; about ×4 per two added qubits in our NumPy test" },
  ],
  article: [
    {
      h: "How the update works",
      p: [
        "Number the basis states by bit strings. A Hadamard on qubit k pairs each amplitude whose k-th bit is 0 with the one whose k-th bit is 1, and replaces the pair (a, b) with ((a + b)/√2, (a − b)/√2). Every amplitude is touched once, so one gate costs about 2ⁿ operations. A CNOT does not even need arithmetic: it swaps the amplitudes of basis states where the control is 1 and the target differs.",
        "We wrote a 10-line NumPy version that reshapes the vector into n axes of length 2 and applies a gate with a tensor contraction on one axis. It produced the three-qubit GHZ state (0.7071 on |000⟩ and |111⟩) and matched the full 8 × 8 Kronecker-product matrix to machine precision on a random state. Applying H to every qubit of |0…0⟩ gave the uniform distribution, 1/2ⁿ per outcome, for n up to 24.",
        "Real simulators are much faster than this sketch. Häner and Steiger layered three optimisations: vectorised single-core kernels with compiler intrinsics, OpenMP threads across a node, and MPI between nodes. They report a 3× faster time-to-solution than the previous state of the art for a 30-qubit circuit on one socket and over 4× for a 36-qubit circuit on 64 sockets of Edison: 99 s in total, of which 90.9 s was simulation.",
      ],
      formula: [
        "Memory = 16 × 2ⁿ bytes",
        "H on qubit k:  (a, b) → ((a + b)/√2, (a − b)/√2)",
        "Cost per gate ∝ 2ⁿ",
      ],
    },
    {
      h: "The memory wall",
      p: [
        "Each qubit doubles the memory. The table below is our arithmetic at 16 bytes per amplitude; De Raedt and co-authors state the same rule as 2ⁿ⁺⁴ bytes.",
        "Häner and Steiger simulated a 45-qubit 'quantum supremacy' circuit on Cori II, using 8,192 nodes and 0.5 PB, and wrote that 49 qubits would need 8 PB, possibly with solid-state drives since their scheme needed only two all-to-all communication steps. De Raedt's group reached 48 qubits with JUQCS–A on the Sunway TaihuLight and the K computer, and 45 qubits with the double-precision JUQCS–E.",
        "Beyond this, state vectors stop being practical, and simulations of larger circuits switch to methods that avoid storing the full state, such as tensor-network contraction or Schrödinger–Feynman hybrids. The Qulacs paper notes that for circuits with few qubits and enough memory, Schrödinger's method is much faster than Feynman path sums.",
      ],
      table: {
        head: ["Qubits", "Amplitudes", "Memory (16 B each)", "Comment"],
        rows: [
          ["20", "1.05 × 10⁶", "16 MiB", "Instant on a laptop"],
          ["29", "5.4 × 10⁸", "8 GiB", "Fits a 16 GB notebook (De Raedt et al.)"],
          ["30", "1.07 × 10⁹", "16 GiB", "Needs a large workstation"],
          ["45", "3.5 × 10¹³", "0.5 PiB", "Cori II, 8,192 nodes (Häner and Steiger)"],
          ["50", "1.1 × 10¹⁵", "16 PiB", "'16 petabytes' (Häner and Steiger)"],
        ],
        caption: "QuantumAtlas calculation of 16 × 2ⁿ bytes; comments from the cited papers.",
      },
    },
    {
      h: "When to use a state-vector simulator",
      p: [
        "For up to about 30 qubits and any gate set, a state vector is the simplest exact method. Qulacs was designed for this range, for research on near-term algorithms where small circuits are simulated many times with different parameters, and it supports GPUs as well as CPUs.",
        "For Clifford circuits, such as most error-correction experiments, a stabilizer simulator scales to thousands of qubits. For shallow circuits on many qubits, tensor-network simulators can be far cheaper; the Qulacs authors note they are not good for deeper circuits or fewer qubits. For noise, a density-matrix simulation needs 4ⁿ entries, so many simulators instead sample noisy trajectories on state vectors.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How many qubits fit in your computer?",
      setup: "QuantumAtlas calculation. Memory per amplitude 16 bytes; the state must fit in RAM with some room left.",
      steps: [
        "8 GB laptop: 2ⁿ × 16 ≤ 8 × 2³⁰ gives n ≤ 29, but with no room for anything else; 28 qubits (4 GiB) is realistic.",
        "16 GB: 29 qubits (8 GiB), matching De Raedt et al.'s notebook figure.",
        "1 TB server: 2⁴⁰ / 16 = 2³⁶, so 36 qubits (1 TiB) only if nothing else uses memory; 35 qubits in practice.",
        "Each doubling of RAM adds exactly one qubit.",
      ],
      result: "Memory sets a hard ceiling that grows by one qubit per doubling. QuantumAtlas calculation.",
    },
    {
      title: "Timing a gate as n grows",
      setup: "QuantumAtlas run: our NumPy tensor-contraction simulator applying H to each qubit in turn, 9 December 2026. Timings depend on hardware and are shown for scaling only.",
      steps: [
        "n = 16 (1 MiB): 0.8 ms per gate.",
        "n = 20 (16 MiB): 8.9 ms per gate.",
        "n = 22 (64 MiB): 66 ms per gate.",
        "n = 24 (256 MiB): 245 ms per gate, about 3.7× the n = 22 time, close to the ideal factor 4.",
      ],
      result: "Time per gate grows with the vector length 2ⁿ. A 1,000-gate circuit at 24 qubits would take about 4 minutes in this naive code. QuantumAtlas run.",
    },
    {
      title: "Reduced precision buys qubits",
      setup: "QuantumAtlas calculation using De Raedt et al.'s JUQCS–A: 2-byte numbers instead of 16-byte complex doubles.",
      steps: [
        "Memory reduction factor: 16 / 2 = 8 = 2³.",
        "So the same memory holds 3 more qubits.",
        "16 GB notebook: 29 qubits in double precision becomes 32 qubits.",
        "The cost is extra computation for encoding and decoding, which makes some gates slower.",
      ],
      result: "Every factor of 2 in bytes per amplitude is worth one qubit. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "How much memory does a 25-qubit state vector need in double precision?",
      a: "16 × 2²⁵ = 512 MiB.",
    },
    {
      q: "How many times larger is a 40-qubit state vector than a 30-qubit one?",
      a: "2¹⁰ = 1,024 times.",
    },
    {
      q: "Why does a CNOT need no floating-point arithmetic in a state-vector simulator?",
      a: "It only permutes amplitudes, swapping those where the control is 1 and the target bit differs.",
    },
    {
      q: "A density matrix of how many qubits has the same number of entries as a 30-qubit state vector?",
      a: "15 qubits, since 4¹⁵ = 2³⁰.",
    },
    {
      q: "What two numbers did Häner and Steiger report for their 45-qubit run?",
      a: "8,192 nodes of Cori II and 0.5 petabytes of memory.",
    },
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
  ],
  sources: [
    {
      label: "Häner and Steiger, 0.5 Petabyte Simulation of a 45-Qubit Quantum Circuit, arXiv:1704.01127",
      note: "arXiv abstract page and PDF opened 9 December 2026. 45 qubits on 8,192 Cori II nodes, 0.5 PB, 16 PB for 50 qubits, 8 PB for 49, optimisation layers, Edison timings.",
      href: "https://arxiv.org/abs/1704.01127",
    },
    {
      label: "De Raedt et al., Massively parallel quantum computer simulator, eleven years later, arXiv:1805.04708",
      note: "arXiv abstract page and PDF opened 9 December 2026. JUQCS–E and JUQCS–A, 2ⁿ⁺⁴ bytes, 48 qubits, 16 GB notebook figures.",
      href: "https://arxiv.org/abs/1805.04708",
    },
    {
      label: "Suzuki et al., Qulacs: a fast and versatile quantum circuit simulator for research purpose, arXiv:2011.13524",
      note: "arXiv abstract page and PDF opened 9 December 2026. Schrödinger vs Feynman methods, tensor-network comparison, design goals.",
      href: "https://arxiv.org/abs/2011.13524",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Memory table, NumPy state-vector simulator, GHZ and Kronecker checks and timings computed on 9 December 2026.",
    },
  ],
};
