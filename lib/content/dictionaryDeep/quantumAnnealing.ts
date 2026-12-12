import type { DictionaryTerm } from "../dictionary";

// Numbers checked by enumeration on 8 Dec 2026.
export const quantumAnnealing: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Letting a quantum system settle into a low-energy answer",
      p: [
        "Quantum annealing is a way of searching for low-energy states of an Ising or QUBO problem by slowly changing a quantum system's Hamiltonian. The system starts in the easy ground state of a strong transverse field, where every spin is in superposition. The field is reduced while the problem Hamiltonian is switched on. If the change is slow enough and the system stays cold and isolated, it tracks the ground state and ends in the problem's lowest-energy configuration. In practice the change is not slow enough and the device is not isolated, so annealers return a distribution of low-energy samples rather than a guaranteed optimum.",
        "The idea was formulated by Kadowaki and Nishimori in 1998 (see the research page). D-Wave Systems built commercial superconducting annealers starting from 2011. The algorithm page on quantum annealing and the annealing lab guides cover the minimum gap and runtime analysis; this entry covers how problems are put on the hardware and how results should be judged.",
      ],
      formula: [
        "H(s) = −A(s)/2 · Σ Xᵢ + B(s)/2 · H_problem,   s from 0 to 1",
        "H_problem = Σ hᵢ Zᵢ + Σ J_ij Zᵢ Zⱼ",
        "QUBO ↔ Ising:  xᵢ = (1 − zᵢ)/2  with xᵢ ∈ {0, 1}, zᵢ ∈ {+1, −1}",
      ],
    },
    {
      h: "From a problem to the chip",
      list: [
        "Formulate the task as a QUBO: binary variables, a quadratic cost, and constraints turned into penalty terms.",
        "Scale the coefficients into the hardware's allowed range; precision is limited, so very different coefficient sizes cause errors.",
        "Embed: the chip's qubits are sparsely connected, so each logical variable becomes a chain of physical qubits held together by strong couplings.",
        "Anneal many times (typically microseconds to milliseconds each) and collect samples.",
        "Post-process: fix broken chains, apply classical local search, pick the best answers.",
      ],
    },
    {
      h: "Annealing versus gate-based computing",
      table: {
        head: ["", "Quantum annealer", "Gate-based quantum computer"],
        rows: [
          ["Model", "Analogue evolution of a fixed Hamiltonian family", "Programmable sequence of gates"],
          ["Universality", "Not universal as built (stoquastic Ising)", "Universal"],
          ["Qubit counts", "Thousands", "Tens to hundreds of high-quality qubits"],
          ["Error correction", "No standard scheme", "Developed theory and early demonstrations"],
          ["Main use", "Sampling low-energy states, optimisation heuristics, simulating magnets", "General algorithms"],
        ],
        caption: "Adiabatic quantum computing with general (non-stoquastic) Hamiltonians is universal (Aharonov et al., 2007), but current annealers do not implement it.",
      },
    },
    {
      h: "Judging annealing results",
      p: [
        "Speedup claims for annealers have repeatedly depended on the classical comparison: simulated annealing, parallel tempering, specialised heuristics or exact solvers. Fair benchmarks compare time-to-solution at fixed success probability, include embedding and post-processing time, and use the best available classical method. D-Wave's 2025 claim concerned simulating the dynamics of magnetic models rather than optimisation (see the King et al. research page), and in 2025 Tindall and colleagues reported tensor-network simulations of these spin-glass dynamics, which had been claimed to be beyond classical reach.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A one-hot constraint as a penalty",
      setup: "Exactly one of x₁, x₂, x₃ must be 1. Penalty P = (x₁ + x₂ + x₃ − 1)².",
      steps: [
        "Enumerate all 8 assignments",
        "P = 0 for 100, 010, 001",
        "P = 1 for 000, 110, 101, 011",
        "P = 4 for 111",
      ],
      result: "The valid choices are exactly the zero-penalty states. Expanding the square gives linear and pairwise terms, so it fits a QUBO.",
    },
    {
      title: "Converting to Ising variables",
      setup: "Take one QUBO term 2x₁x₂ and substitute xᵢ = (1 − zᵢ)/2.",
      steps: [
        "2 × (1 − z₁)(1 − z₂)/4 = ½ (1 − z₁ − z₂ + z₁z₂)",
        "Constant ½, fields h₁ = h₂ = −½, coupling J₁₂ = ½",
      ],
      result: "Every QUBO maps to an Ising model plus a constant; the hardware is programmed with h and J.",
    },
    {
      title: "Physical qubits after embedding",
      setup: "A problem with 100 fully connected variables needs chains of length about 10 on a sparse chip (an illustrative figure; real chain lengths depend on the topology).",
      steps: [
        "Physical qubits ≈ 100 × 10 = 1,000",
      ],
      result: "Dense problems use far more qubits than variables, so the headline qubit count overstates the size of problem that fits.",
    },
  ],
  practice: [
    { q: "What Hamiltonian does a quantum annealer start with?", a: "A strong transverse field, whose ground state has every spin in superposition." },
    { q: "Why is embedding needed?", a: "The chip's qubits are sparsely connected, so variables become chains of physical qubits." },
    { q: "Are current annealers universal quantum computers?", a: "No. They implement a restricted (stoquastic) Ising Hamiltonian." },
    { q: "What is a fair way to compare annealers with classical solvers?", a: "Time-to-solution at fixed success probability, against the best classical method, including overheads." },
    { q: "In the penalty (x₁ + x₂ + x₃ − 1)², what is the penalty for 110?", a: "1." },
  ],
  tryIt: [
    { label: "Quantum Annealing Lab", href: "/quantum-annealing-lab" },
    { label: "Ising and QUBO Lab", href: "/ising-qubo-lab" },
    { label: "Algorithm: quantum annealing", href: "/algorithms/quantum-annealing" },
    { label: "Hardware: D-Wave Advantage2", href: "/hardware/dwave-advantage2" },
  ],
  sources: [
    { label: "J. Tindall, A. Mello, M. Fishman, M. Stoudenmire and D. Sels, “Dynamics of disordered quantum systems with two- and three-dimensional tensor networks”, arXiv:2503.05693 (2025)", note: "Opened 12 Dec 2026. Simulates with lattice-specific tensor networks the spin-glass dynamics run on D-Wave's annealer, which had been claimed to be beyond classical reach.", href: "https://arxiv.org/abs/2503.05693" },
    { label: "T. Kadowaki and H. Nishimori, “Quantum annealing in the transverse Ising model” (1998)", note: "", href: "/research/kadowaki-nishimori-quantum-annealing-1998" },
    { label: "M. W. Johnson et al., “Quantum annealing with manufactured spins” (2011)", note: "", href: "/research/johnson-quantum-annealing-manufactured-spins-2011" },
    { label: "D. Aharonov et al., adiabatic computation equivalent to the circuit model (2007)", note: "", href: "/research/aharonov-adiabatic-equivalent-circuit-2007" },
    { label: "A. D. King et al., beyond-classical simulation (2025)", note: "", href: "/research/king-beyond-classical-quantum-simulation-2025" },
    { label: "QuantumAtlas worked-example check", note: "Penalty table enumerated on 8 December 2026." },
  ],
};
