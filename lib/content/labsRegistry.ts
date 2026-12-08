// Single list of every interactive lab. Header, Footer, the Tools page, the Labs hub,
// the search index and the sitemap all read from here, so a new lab is added once.
// Plain data only: no imports, so it is safe to load in client components.

export type LabEntry = {
  route: string;
  name: string;
  blurb: string;
  guides: boolean;
};

export type LabGroup = {
  id: string;
  title: string;
  intro: string;
  labs: LabEntry[];
};

export const labGroups: LabGroup[] = [
  {
    id: "states",
    title: "Qubits, states and entanglement",
    intro: "Single qubits, mixed states, correlations, channels and the tools used to measure them.",
    labs: [
      { route: "/bloch-sphere", name: "Bloch Sphere Lab", blurb: "Rotate a single qubit and read measurements", guides: true },
      { route: "/entanglement-visualizer", name: "Entanglement Lab", blurb: "Bell tests, the CHSH game, GHZ and W states", guides: true },
      { route: "/density-matrix-lab", name: "Density Matrix Lab", blurb: "Mixed states, partial trace and fidelity", guides: true },
      { route: "/entanglement-measures-lab", name: "Entanglement Measures Lab", blurb: "Concurrence, negativity and the PPT test", guides: true },
      { route: "/bell-inequality-lab", name: "Bell Inequality Lab", blurb: "CHSH, the Tsirelson bound and detection loopholes", guides: true },
      { route: "/quantum-channels-lab", name: "Quantum Channels Lab", blurb: "Kraus operators, Choi matrices and the Bloch ball", guides: true },
      { route: "/stabilizer-formalism-lab", name: "Stabilizer Formalism Lab", blurb: "Clifford circuits and the tableau simulator", guides: true },
      { route: "/tomography-lab", name: "Quantum Tomography Lab", blurb: "Reconstruct states and processes from data", guides: true },
      { route: "/quantum-teleportation-lab", name: "Teleportation Lab", blurb: "Teleportation and superdense coding", guides: true },
    ],
  },
  {
    id: "circuits",
    title: "Circuits and compilation",
    intro: "Build circuits, translate them between frameworks and see what a compiler does to them.",
    labs: [
      { route: "/circuit-builder", name: "Circuit Builder", blurb: "Build and run circuits with a gate library", guides: false },
      { route: "/quantum-circuit-converter", name: "Circuit Converter", blurb: "Qiskit, Cirq, PennyLane and OpenQASM", guides: true },
      { route: "/compiler-lab", name: "Quantum Compiler Lab", blurb: "Native gates, optimisation and routing", guides: true },
    ],
  },
  {
    id: "algorithms",
    title: "Algorithms",
    intro: "The main quantum algorithms, simulated exactly so you can see where the speed-up comes from and where it stops.",
    labs: [
      { route: "/grovers-builder", name: "Grover’s Algorithm Lab", blurb: "Build and run Grover search", guides: true },
      { route: "/oracle-algorithms-lab", name: "Oracle Algorithms Lab", blurb: "Deutsch–Jozsa, Bernstein–Vazirani and Simon", guides: true },
      { route: "/qft-phase-estimation-lab", name: "QFT and Phase Estimation Lab", blurb: "Fourier transform and phase estimation", guides: true },
      { route: "/shors-algorithm-lab", name: "Shor’s Algorithm Lab", blurb: "Factoring step by step", guides: true },
      { route: "/shor-resource-lab", name: "Shor Resource Lab", blurb: "Period finding and the cost of factoring", guides: true },
      { route: "/amplitude-estimation-lab", name: "Amplitude Estimation Lab", blurb: "Quantum counting and amplitude estimation", guides: true },
      { route: "/quantum-walk-lab", name: "Quantum Walk Lab", blurb: "Hadamard walks, cycles and continuous-time walks", guides: true },
      { route: "/hhl-linear-systems-lab", name: "HHL Linear Systems Lab", blurb: "Condition number and success probability", guides: true },
      { route: "/hamiltonian-simulation-lab", name: "Hamiltonian Simulation Lab", blurb: "Trotter formulas, error and gate cost", guides: true },
      { route: "/vqe-qaoa-playground", name: "VQE and QAOA Playground", blurb: "Train a variational circuit", guides: true },
      { route: "/quantum-kernel-lab", name: "Quantum Kernel Lab", blurb: "Feature maps, kernels and concentration", guides: true },
      { route: "/boson-sampling-lab", name: "Boson Sampling Lab", blurb: "Photon interference, permanents and loss", guides: true },
      { route: "/random-circuit-sampling-lab", name: "Random Circuit Sampling Lab", blurb: "Porter–Thomas statistics and cross-entropy tests", guides: true },
    ],
  },
  {
    id: "applications",
    title: "Optimisation and applications",
    intro: "Problems people hope to solve with quantum computers, with honest baselines next to each one.",
    labs: [
      { route: "/quantum-annealing-lab", name: "Quantum Annealing Lab", blurb: "Ising energies, the minimum gap and anneal time", guides: true },
      { route: "/ising-qubo-lab", name: "Ising and QUBO Lab", blurb: "Encode problems as energies and penalties", guides: true },
      { route: "/max-cut-lab", name: "Max-Cut Lab", blurb: "Classical heuristics and one-layer QAOA", guides: true },
      { route: "/portfolio-optimization-lab", name: "Portfolio Optimization Lab", blurb: "From mean-variance to a QUBO", guides: true },
      { route: "/quantum-chemistry-lab", name: "Quantum Chemistry Lab", blurb: "The hydrogen molecule, from integrals to qubits", guides: true },
      { route: "/quantum-game-theory-lab", name: "Quantum Game Theory Lab", blurb: "The entangled Prisoner’s Dilemma and equilibria", guides: true },
      { route: "/quantum-metrology-lab", name: "Quantum Metrology Lab", blurb: "Fisher information, GHZ states and squeezing", guides: true },
      { route: "/quantum-random-number-lab", name: "Quantum Random Number Lab", blurb: "Bias, extraction and randomness tests", guides: true },
    ],
  },
  {
    id: "security",
    title: "Cryptography and security",
    intro: "Quantum key distribution, attacks on today’s cryptography and the move to quantum-safe systems.",
    labs: [
      { route: "/bb84-quantum-key-lab", name: "BB84 Quantum Key Lab", blurb: "Key exchange and eavesdropping", guides: true },
      { route: "/e91-qkd-lab", name: "E91 Key Distribution Lab", blurb: "Entangled pairs, the Bell test and eavesdropping", guides: true },
      { route: "/grover-attack-lab", name: "Grover Attack Lab", blurb: "Key search, toy ciphers and the cost of the square root", guides: true },
      { route: "/post-quantum-crypto-lab", name: "Post-Quantum Crypto Lab", blurb: "Noisy equations, hash signatures and sizes", guides: true },
      { route: "/lattice-problems-lab", name: "Lattice Problems Lab", blurb: "Bases, LLL reduction and short vectors", guides: true },
      { route: "/migration-timeline-lab", name: "Migration Timeline Lab", blurb: "Mosca’s inequality and quantum-safe planning", guides: true },
    ],
  },
  {
    id: "hardware",
    title: "Noise, error correction and hardware",
    intro: "Why qubits fail, how that is measured and corrected, and how the main qubit types differ.",
    labs: [
      { route: "/quantum-noise-lab", name: "Noise and Decoherence Lab", blurb: "T1, T2, noise channels and gate budgets", guides: true },
      { route: "/decoherence-t1-t2-lab", name: "Decoherence T1/T2 Lab", blurb: "Inversion recovery, Ramsey and echo", guides: true },
      { route: "/quantum-error-correction-lab", name: "Error Correction Lab", blurb: "Repetition, Steane, Shor and five-qubit codes", guides: true },
      { route: "/surface-code-lab", name: "Surface Code Lab", blurb: "Decoder, threshold and overhead", guides: true },
      { route: "/randomized-benchmarking-lab", name: "Randomized Benchmarking Lab", blurb: "Clifford sequences and decay fits", guides: true },
      { route: "/quantum-volume-lab", name: "Quantum Volume Lab", blurb: "Model circuits, heavy outputs and the pass test", guides: true },
      { route: "/pulse-calibration-lab", name: "Pulse Calibration Lab", blurb: "Rabi, Ramsey and pulse shape", guides: true },
      { route: "/transmon-lab", name: "Transmon Qubit Lab", blurb: "Energy levels, charge noise and leakage", guides: true },
      { route: "/trapped-ion-lab", name: "Trapped-Ion Qubit Lab", blurb: "Normal modes and the Mølmer–Sørensen gate", guides: true },
      { route: "/neutral-atom-lab", name: "Neutral-Atom Qubit Lab", blurb: "Rydberg blockade and tweezer arrays", guides: true },
      { route: "/photonic-lab", name: "Photonic Qubit Lab", blurb: "Interferometers, photon interference and loss", guides: true },
      { route: "/spin-qubit-lab", name: "Spin Qubit Lab", blurb: "Exchange, square-root-of-swap and nuclear noise", guides: true },
    ],
  },
];

export const allLabs: LabEntry[] = labGroups.reduce<LabEntry[]>((acc, g) => acc.concat(g.labs), []);

export const extraTools: { route: string; name: string; blurb: string }[] = [
  { route: "/race", name: "Quantum vs Classical Race", blurb: "Watch the two scaling curves diverge" },
  { route: "/calculators", name: "Calculators", blurb: "In-depth interactive calculators" },
  { route: "/tools", name: "Quick Tools", blurb: "Small interactive tools" },
];
