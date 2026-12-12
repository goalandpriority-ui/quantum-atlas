import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumSimulator: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Two meanings",
      p: [
        "“Quantum simulator” means two different things, and context decides which. In physics, it is a controllable quantum system used to imitate another quantum system that is hard to study directly: for example, atoms in an optical lattice standing in for electrons in a material. In software, it is a classical program that computes what a quantum circuit would do, used to develop and test algorithms. Both are covered here.",
        "The physics sense goes back to Feynman's 1982 argument that simulating quantum mechanics with classical computers is exponentially costly, so quantum systems should be used to simulate quantum systems (see the research page).",
      ],
    },
    {
      h: "Physical quantum simulators",
      table: {
        head: ["Type", "How it works", "Examples"],
        rows: [
          ["Analogue", "The simulator's own Hamiltonian is engineered to match the target", "Cold atoms in optical lattices (Hubbard models), Rydberg arrays (spin models), trapped-ion chains"],
          ["Digital", "A gate-based computer implements the target's time evolution with Trotter steps or other algorithms", "Simulating spin chains or molecules on superconducting or ion processors"],
          ["Hybrid (digital-analogue)", "Native interactions plus gates", "Rydberg arrays with local addressing"],
          ["Annealer-based", "Annealing hardware run as a dynamical simulator", "D-Wave's 2025 spin-glass dynamics study"],
        ],
      },
    },
    {
      h: "Strengths and limits of analogue simulation",
      list: [
        "Scale: analogue simulators have reached hundreds of particles (e.g. a 256-atom Rydberg simulator in 2021; see the research page) long before gate-based machines could.",
        "Native physics: no compilation overhead when the device's interactions match the target model.",
        "No error correction: errors in the engineered Hamiltonian accumulate and are hard to bound.",
        "Verification: when classical computers cannot check the answer, trust rests on cross-checks with smaller systems, different platforms and theory.",
        "Restricted: each machine simulates a limited family of models.",
      ],
    },
    {
      h: "Classical simulators of quantum circuits",
      table: {
        head: ["Method", "Cost driver", "Practical reach"],
        rows: [
          ["State vector", "2ⁿ complex amplitudes", "About 30 qubits on a laptop, mid-40s on supercomputers"],
          ["Density matrix (with noise)", "4ⁿ entries", "About half as many qubits"],
          ["Stabilizer (Clifford) simulation", "Polynomial", "Thousands of qubits, but Clifford gates only (plus few T gates)"],
          ["Tensor networks / MPS", "Entanglement in the circuit", "Hundreds of qubits for shallow or weakly entangled circuits"],
          ["Pauli-path and other approximate methods", "Noise level and circuit structure", "Large noisy circuits in some regimes"],
        ],
        caption: "Reach figures are rough orders of magnitude.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Why the Hubbard model is hard classically",
      setup: "A 20-site Fermi–Hubbard model: each site can be empty, spin up, spin down, or doubly occupied, so 4²⁰ basis states. Store one state at 16 bytes per complex amplitude.",
      steps: [
        "4²⁰ ≈ 1.1 × 10¹²",
        "Memory ≈ 1.1 × 10¹² × 16 bytes ≈ 17.6 TB",
      ],
      result: "Symmetries cut this somewhat, but 20 sites is already at the edge of exact methods. An optical lattice holds thousands of sites, which is the case for analogue simulation.",
    },
    {
      title: "State vector memory for circuit simulators",
      setup: "16 bytes per amplitude.",
      steps: [
        "30 qubits: 2³⁰ × 16 B = 16 GiB",
        "40 qubits: 2⁴⁰ × 16 B = 16 TiB",
        "50 qubits: 2⁵⁰ ≈ 1.1 × 10¹⁵ amplitudes, about 18 PB",
      ],
      result: "Each extra qubit doubles memory. Laptop simulation stops around 30 qubits; supercomputers reach the mid-40s.",
    },
    {
      title: "Hamiltonian parameter errors in an analogue simulator",
      setup: "A spin-chain simulator implements couplings J with a 1% calibration error. Evolve for time t = 100/J.",
      steps: [
        "Accumulated phase error per coupling ≈ 0.01 × J × t = 1 radian",
      ],
      result: "Small errors in the Hamiltonian become large after long evolution, so analogue simulators are most reliable for short times or for quantities insensitive to small parameter changes.",
    },
  ],
  practice: [
    { q: "What are the two meanings of 'quantum simulator'?", a: "A controllable quantum system imitating another quantum system, or classical software that simulates quantum circuits." },
    { q: "Who argued in 1982 that quantum systems should simulate quantum systems?", a: "Richard Feynman." },
    { q: "How many qubits can a 64 GiB laptop handle with a 16-byte state vector?", a: "About 32 (2³² × 16 B = 64 GiB), less in practice." },
    { q: "What is the main weakness of analogue simulators?", a: "No error correction, so errors in the engineered Hamiltonian accumulate and results are hard to verify." },
    { q: "Which classical method handles thousands of qubits, and what is its restriction?", a: "Stabilizer simulation; it handles Clifford circuits (and only a few non-Clifford gates)." },
  ],
  tryIt: [
    { label: "Hamiltonian Simulation Lab", href: "/hamiltonian-simulation-lab" },
    { label: "Classical simulation memory calculator", href: "/calculators/classical-simulation-memory-calculator" },
    { label: "Lesson: quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
    { label: "Algorithm: Trotter–Suzuki decomposition", href: "/algorithms/trotter-suzuki-decomposition" },
  ],
  sources: [
    { label: "I. M. Georgescu, S. Ashhab and F. Nori, “Quantum simulation”, arXiv:1308.6253 (Reviews of Modern Physics 86, 153, 2014)", note: "Opened 12 Dec 2026. Review of quantum simulation and its platforms.", href: "https://arxiv.org/abs/1308.6253" },
    { label: "R. P. Feynman, “Simulating physics with computers” (1982)", note: "", href: "/research/feynman-simulating-physics-1982" },
    { label: "S. Lloyd, “Universal quantum simulators” (1996)", note: "", href: "/research/lloyd-universal-quantum-simulators-1996" },
    { label: "S. Ebadi et al., 256-atom programmable quantum simulator (2021)", note: "", href: "/research/ebadi-256-atom-quantum-simulator-2021" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
