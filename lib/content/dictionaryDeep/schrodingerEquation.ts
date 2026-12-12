import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy (CODATA constants) on 8 Dec 2026.
export const schrodingerEquation: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The rule for how quantum states change",
      p: [
        "The Schrödinger equation, published by Erwin Schrödinger in 1926, says how a closed quantum system's state changes in time: the rate of change of the state equals −i/ħ times the Hamiltonian acting on it. Everything a quantum computer does between preparation and measurement is an instance of this equation. A gate is the result of letting a carefully controlled Hamiltonian act for a set time; an algorithm is a long sequence of such evolutions.",
        "The equation is linear, so superpositions evolve as the sum of their parts; that linearity is what makes interference possible. It is also unitary: probabilities always add to one. Measurement is not described by this equation; it is handled separately by the Born rule.",
      ],
      formula: [
        "time-dependent:  iħ ∂|ψ(t)⟩/∂t = H |ψ(t)⟩",
        "time-independent (energy eigenstates):  H |φₙ⟩ = Eₙ |φₙ⟩",
        "solution for constant H:  |ψ(t)⟩ = e^(−iHt/ħ) |ψ(0)⟩ = Σₙ cₙ e^(−iEₙt/ħ) |φₙ⟩",
        "one particle in 1D:  iħ ∂ψ/∂t = −(ħ²/2m) ∂²ψ/∂x² + V(x) ψ",
      ],
    },
    {
      h: "Two forms, two uses",
      p: [
        "The time-independent equation is an eigenvalue problem: find the allowed energies of a system and the states that have them. It gives the energy levels of atoms, the qubit frequency of a transmon, and the ground-state energies that quantum chemistry tries to compute. The time-dependent equation describes dynamics: how a qubit precesses, how a pulse rotates it, how a many-body system evolves after a quench. Once the eigenstates are known, the dynamics follow, because each eigenstate simply picks up a phase e^(−iEₙt/ħ).",
        "The Hamiltonian entry explains H itself, Pauli decompositions and energy scales in hardware. This entry focuses on the equation: solving it, and what goes wrong when it is solved carelessly on a computer.",
      ],
    },
    {
      h: "Solving it on a classical computer",
      table: {
        head: ["Method", "Idea", "Keeps the norm?"],
        rows: [
          ["Exact diagonalisation", "Find all eigenstates, then add the phases", "Yes, but only for small systems (dimension up to roughly 10⁴–10⁵ for full diagonalisation)"],
          ["Matrix exponential (Krylov, Padé)", "Apply e^(−iHΔt) to the state directly", "Yes, to numerical precision"],
          ["Explicit Euler", "ψ(t + Δt) = ψ − (iΔt/ħ) H ψ", "No: the norm grows every step"],
          ["Crank–Nicolson", "Average of explicit and implicit steps", "Yes: the step is unitary"],
          ["Split-operator / Trotter", "Alternate easy pieces of H", "Yes; error from non-commuting pieces"],
          ["Tensor networks", "Compress states with limited entanglement", "Approximately; fails when entanglement grows"],
        ],
      },
    },
    {
      h: "On a quantum computer",
      p: [
        "A quantum computer obeys the Schrödinger equation natively, and Feynman conjectured in 1982 that this would let it simulate other quantum systems more efficiently than a classical computer can. To simulate another system, it must implement e^(−iHt/ħ) for that system's Hamiltonian, using Trotter steps, qubitization or other Hamiltonian-simulation methods. The cost grows polynomially with system size and time for local Hamiltonians (Lloyd, 1996), whereas the classical state vector grows exponentially.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Particle in a box",
      setup: "An electron confined to a 1 nm wide box with infinite walls. Ground-state energy E₁ = h²/(8 m L²).",
      steps: [
        "h² = (6.626 × 10⁻³⁴)², m = 9.109 × 10⁻³¹ kg, L = 10⁻⁹ m",
        "E₁ ≈ 6.02 × 10⁻²⁰ J ≈ 0.376 eV",
        "Higher levels: Eₙ = n² E₁, so E₂ ≈ 1.50 eV, E₃ ≈ 3.38 eV",
      ],
      result: "Confinement alone creates discrete levels. Quantum dots used for spin qubits are boxes of tens of nanometres, so their level spacings are far smaller, in the meV range.",
    },
    {
      title: "A qubit precessing",
      setup: "H = (ħω/2) Z with ω/2π = 5 GHz. Start in |+⟩ = (|0⟩ + |1⟩)/√2.",
      steps: [
        "Each component picks up a phase: |ψ(t)⟩ = (e^(−iωt/2)|0⟩ + e^(iωt/2)|1⟩)/√2",
        "Relative phase ωt grows by 2π every 1/(5 GHz) = 200 ps",
        "Measured in the X basis, P(+) = cos²(ωt/2) oscillates with that period",
      ],
      result: "This free precession is why gates are timed and phased relative to the qubit's own frequency, usually by working in a frame that rotates with it.",
    },
    {
      title: "Why naive integration fails",
      setup: "Integrate the same kind of equation with explicit Euler, ωΔt = 0.1, for 1,000 steps.",
      steps: [
        "Each Euler step multiplies the norm squared by 1 + (ωΔt)² = 1.01",
        "After 1,000 steps: 1.01¹⁰⁰⁰ ≈ 2.1 × 10⁴",
        "Norm ≈ √(2.1 × 10⁴) ≈ 145",
      ],
      result: "Probabilities would add to about 21,000 instead of 1. Unitary integrators (Crank–Nicolson, exact exponentials, split-operator) avoid this by construction.",
    },
  ],
  practice: [
    { q: "What does the time-independent Schrödinger equation give you?", a: "The allowed energies and the corresponding stationary states." },
    { q: "Why does linearity of the equation matter for quantum computing?", a: "Superpositions evolve as sums of their parts, which allows interference." },
    { q: "Does the Schrödinger equation describe measurement?", a: "No. Measurement outcomes are given by the Born rule." },
    { q: "How does an energy eigenstate evolve in time?", a: "It only gains a phase e^(−iEt/ħ); measurement probabilities do not change." },
    { q: "In a 1 nm box, how does E₂ compare with E₁?", a: "E₂ = 4E₁." },
  ],
  tryIt: [
    { label: "Hamiltonian Simulation Lab", href: "/hamiltonian-simulation-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Dictionary: Hamiltonian", href: "/dictionary/hamiltonian" },
    { label: "Dictionary: unitary operator", href: "/dictionary/unitary-operator" },
  ],
  sources: [
    { label: "E. Schrödinger, “Quantisierung als Eigenwertproblem” (1926), scan at the Internet Archive", note: "Opened 12 Dec 2026. Item record lists the title, the author and the date 21 April 1926; the scan comes from Annalen der Physik volume 79.", href: "https://archive.org/details/quantisierung-als-eigenwertproblem" },
    { label: "S. Lloyd, “Universal quantum simulators”, Science 273, 1073 (1996) (PDF copy on an MIT course page)", note: "Opened 12 Dec 2026. Recalls Feynman's 1982 conjecture that quantum computers could simulate other quantum systems more efficiently than classical ones, and shows that a local Hamiltonian can be simulated by evolving it locally over small time slices, with a number of steps that grows polynomially (proportional to the number of variables).", href: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf" },
    { label: "G. H. Low and I. L. Chuang, “Hamiltonian simulation by qubitization”, arXiv:1610.06546 (Quantum 3, 163, 2019)", note: "Opened 11 Dec 2026. Approximates e^(−iHt) with a query complexity the authors show is optimal in all parameters, using at most two extra ancilla qubits.", href: "https://arxiv.org/abs/1610.06546" },
    { label: "R. P. Feynman, “Simulating physics with computers” (1982)", note: "", href: "/research/feynman-simulating-physics-1982" },
    { label: "SciPy physical constants (CODATA)", note: "Constants used in the worked examples.", href: "https://docs.scipy.org/doc/scipy/reference/constants.html" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
