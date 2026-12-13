import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const timeEvolutionOperator: DictionaryTerm = {
  slug: "time-evolution-operator",
  term: "Time-Evolution Operator",
  shortDefinition: "The unitary operator U(t) that maps a closed quantum system's state at time 0 to its state at time t; for a time-independent Hamiltonian it is U(t) = e^{−iHt/ħ}, and every quantum gate is one.",
  category: "Core Principles",
  definition: "The Schrödinger equation says how a state changes from moment to moment. The time-evolution operator packages the result over a finite time: feed in the starting state, get out the state at time t. Because it comes from a Hermitian Hamiltonian, it is unitary, so it preserves probabilities and can be reversed. In quantum computing, every gate is the time-evolution operator of some Hamiltonian applied for some duration: an X gate is e^{−iπX/2} up to a phase, made by driving a qubit for exactly the right time. Hamiltonian simulation algorithms are methods for approximating U(t) for a Hamiltonian of interest with a sequence of gates, for example by Trotter–Suzuki splitting.",
  technicalDefinition: "For a closed system, iħ dU/dt = H(t)U with U(0) = I. If H is time-independent, U(t) = e^{−iHt/ħ} = Σ_n e^{−iE_n t/ħ}|n⟩⟨n|, so each energy eigenstate only acquires a phase. If H(t) varies, U(t) = 𝒯 exp(−(i/ħ)∫₀ᵗ H(t′)dt′) with time ordering 𝒯, which reduces to the plain exponential only when H at different times commute. Properties: U†U = I, U(t₁ + t₂) = U(t₂)U(t₁) for time-independent H, U(−t) = U(t)†. For H = A + B with [A, B] ≠ 0, the first-order Trotter formula (e^{−iAt/n}e^{−iBt/n})ⁿ approximates U(t) with error at most (t²/2n)‖[A, B]‖.",
  analogy: "Think of a recipe card that turns any starting ingredients into the dish you will have after a set cooking time. You don't need to watch every minute of cooking; the card tells you the result. The time-evolution operator is that card for quantum states, and it is always reversible: you could, in principle, run it backwards and recover the ingredients.",
  useCases: [
    "Defining quantum gates from physical Hamiltonians and pulse durations",
    "Hamiltonian simulation algorithms (Trotter, qubitization, QSP)",
    "Quantum phase estimation, which needs controlled powers of U",
    "Simulating qubit dynamics in pulse-level software",
  ],
  relatedTerms: [
    { slug: "schrodinger-equation", term: "Schrödinger Equation" },
    { slug: "unitary-operator", term: "Unitary Operator" },
    { slug: "matrix-exponential", term: "Matrix Exponential" },
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "heisenberg-picture", term: "Heisenberg Picture" },
    { slug: "rotation-gate", term: "Rotation Gate" },
  ],
  misconceptions: [
    "e^{−i(A+B)t} is not e^{−iAt}e^{−iBt} unless A and B commute. The difference is the whole reason Trotter error exists.",
    "For a time-dependent Hamiltonian, U(t) is not simply e^{−i∫H dt}; time ordering is needed when H(t) at different times do not commute.",
    "Open systems do not have a unitary time-evolution operator on the system alone; their evolution is a channel, described for example by a Lindblad equation.",
  ],
  comparison: [
    "Time-evolution operator versus Schrödinger equation: the equation is the differential form; U(t) is its solution over a finite interval.",
    "U(t) versus a general quantum gate: every gate is unitary, and every unitary is e^{−iHt} for some Hermitian H, so the two notions coincide.",
    "Unitary evolution versus quantum channel: a channel includes noise and measurement averaging; unitary evolution is the noiseless special case.",
    "Trotter versus exact evolution: Trotter splits U into easy pieces at the cost of an error that shrinks as 1/n (first order) or faster for higher-order formulas.",
    "Time-evolution operator versus propagator in path integrals: the matrix elements ⟨x′|U(t)|x⟩ are the propagator of Feynman's path-integral formulation, the same object written in position space.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Time-independent H", value: "U(t) = e^{−iHt/ħ}" },
    { label: "Unitarity", value: "U†U = I, U(−t) = U(t)†" },
    { label: "Eigenstates", value: "|n⟩ → e^{−iE_n t/ħ}|n⟩" },
    { label: "First-order Trotter error", value: "≤ (t²/2n) ‖[A, B]‖" },
  ],
  article: [
    {
      h: "From Hamiltonian to gate",
      p: [
        "Diagonalise H: in its eigenbasis U(t) is diagonal with entries e^{−iE_n t/ħ}. Only energy differences matter for observable effects, because a common phase is invisible. For a qubit with H = (ħΩ/2)X, U(t) = cos(Ωt/2)I − i sin(Ωt/2)X, which is R_x(Ωt). Choosing Ωt = π gives an X gate (times −i), and Ωt = π/2 gives the √X-type rotation. Two-qubit gates are made the same way from interaction Hamiltonians: an exchange coupling J(XX + YY)/2 applied for the right time gives an iSWAP-type gate, and a ZZ coupling gives a CZ-type gate (up to single-qubit phases).",
        "When a Hamiltonian is a sum of non-commuting parts that hardware can apply one at a time, the evolution is approximated by alternating short pieces. The error comes from the commutator and shrinks as more, shorter pieces are used. This is the basic idea behind digital quantum simulation.",
      ],
      formula: [
        "iħ dU/dt = H U,   U(0) = I",
        "U(t) = Σ_n e^{−iE_n t/ħ} |n⟩⟨n|",
        "H = (Ω/2)X:  U(t) = cos(Ωt/2) I − i sin(Ωt/2) X",
        "‖e^{−i(A+B)t} − (e^{−iAt/n} e^{−iBt/n})ⁿ‖ ≤ (t²/2n) ‖[A, B]‖",
      ],
    },
    {
      h: "Trotter error for H = 0.7X + 0.4Z, t = 1",
      table: {
        head: ["Steps n", "Actual error (spectral norm)", "Bound (t²/2n)‖[A, B]‖"],
        rows: [
          ["1", "0.260", "0.280"],
          ["4", "0.0628", "0.070"],
          ["16", "0.0157", "0.0175"],
        ],
        caption: "A = 0.7X, B = 0.4Z, ‖[A, B]‖ = 0.56. Actual error computed by comparing matrices in NumPy.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Building an X rotation from a drive",
      setup: "A resonant drive gives H = (Ω/2)X with ħ = 1. Write U(t) and find the duration for a π/2 rotation if Ω/2π = 10 MHz.",
      steps: [
        "U(t) = cos(Ωt/2) I − i sin(Ωt/2) X = R_x(Ωt)",
        "At Ωt = π/2: U = (I − iX)/√2, numerically [[0.7071, −0.7071i], [−0.7071i, 0.7071]]",
        "t = (π/2)/Ω = (π/2)/(2π × 10⁷ s⁻¹) = 25 ns",
      ],
      result: "A gate is a time-evolution operator with a specific duration. Halving the drive amplitude doubles the gate time, which is how pulse-level software trades speed against leakage and crosstalk.",
    },
    {
      title: "Trotter error shrinks as 1/n",
      setup: "Approximate U = e^{−i(0.7X + 0.4Z)} by (e^{−i0.7X/n} e^{−i0.4Z/n})ⁿ for n = 1, 4 and 16.",
      steps: [
        "Commutator: [0.7X, 0.4Z] = 0.28[X, Z] = −0.56iY, norm 0.56",
        "Errors: 0.260, 0.0628, 0.0157",
        "Each fourfold increase in n reduces the error fourfold, as first-order Trotter predicts",
      ],
      result: "To reach error 10⁻³ at first order would need about n = 250 steps. Second-order (symmetric) splitting reduces the error as 1/n² and is almost always preferred in practice.",
    },
    {
      title: "Energy eigenstates only pick up phases",
      setup: "For H = 0.7X + 0.4Z, find the energies and the time after which U(t) returns to the identity up to a global phase.",
      steps: [
        "Eigenvalues: ±√(0.7² + 0.4²) = ±0.806",
        "Relative phase between eigenstates after time t: 2 × 0.806 t",
        "Return (up to global phase) when 1.612 t = 2π, i.e. t = 3.897",
      ],
      result: "Any single-qubit Hamiltonian is a rotation about a fixed axis of the Bloch sphere at a rate given by the energy gap. Here the axis is (0.7, 0, 0.4) normalised, and one full turn takes 3.897 time units.",
    },
    {
      title: "Reversing an evolution",
      setup: "A state evolves under U(t) = e^{−iHt}. Which operation undoes it, and how is that realised in practice for H = (Ω/2)X?",
      steps: [
        "U(t)⁻¹ = U(t)† = U(−t) = e^{+iHt}",
        "For a drive, flipping the drive phase by π changes H to −H",
        "Applying the flipped pulse for the same time returns the state exactly (ignoring noise)",
      ],
      result: "Unitary evolution can always be undone by running the Hamiltonian backwards. Echo sequences, Loschmidt-echo experiments and the “uncompute” steps of quantum algorithms all rely on this.",
    },
    {
      "title": "A shaped pulse with a single axis",
      "setup": "A drive along X has a Gaussian envelope Ω(t) with standard deviation 10 ns. What peak Rabi frequency gives a π pulse?",
      "steps": [
        "H(t) = (Ω(t)/2)X: all Hamiltonians point along X, so they commute at different times and no time ordering is needed",
        "U = exp(−(i/2)θX) with pulse area θ = ∫Ω(t)dt = Ω_peak σ√(2π)",
        "θ = π: Ω_peak = π/(10 ns × 2.507) = 1.25 × 10⁸ rad/s, i.e. Ω_peak/2π = 19.9 MHz"
      ],
      "result": "For a single-axis pulse only the area matters, which is why pulse shapes can be chosen freely to reduce spectral leakage. Once a second quadrature is added (as in DRAG pulses), the Hamiltonians at different times no longer commute and the full time-ordered evolution must be computed."
    },
  ],
  practice: [
    { q: "What is U(t) for a time-independent H?", a: "e^{−iHt/ħ}." },
    { q: "U for H = (π/2)X at t = 1?", a: "−iX." },
    { q: "Why is U(t) unitary?", a: "Because H is Hermitian." },
    { q: "When does e^{−i(A+B)t} = e^{−iAt}e^{−iBt}?", a: "When A and B commute." },
    { q: "First-order Trotter: how does error scale with step number n?", a: "As 1/n." },
    { q: "What does an energy eigenstate acquire under U(t)?", a: "Only a phase e^{−iEt/ħ}." },
    {"q": "Gaussian pulse with σ = 20 ns: peak Ω/2π for a π pulse?", "a": "About 10 MHz."},
  ],
  tryIt: [
    { label: "Hamiltonian Simulation Lab", href: "/hamiltonian-simulation-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: matrix exponential", href: "/dictionary/matrix-exponential" },
    { label: "Dictionary: Schrödinger equation", href: "/dictionary/schrodinger-equation" },
  ],
  sources: [
    { label: "A. M. Childs, Y. Su, M. C. Tran, N. Wiebe and S. Zhu, “A theory of Trotter error”, arXiv:1912.08854 (Physical Review X 11, 011020, 2021)", note: "Opened 12 Dec 2026. Develops Trotter error bounds that use the commutativity of the summands, rather than truncating the Baker–Campbell–Hausdorff expansion, and so gets tighter bounds when terms nearly commute.", href: "https://arxiv.org/abs/1912.08854" },
    { label: "S. Lloyd, “Universal quantum simulators”, Science 273, 1073 (1996) (PDF copy on an MIT course page)", note: "Opened 12 Dec 2026. Recalls Feynman's 1982 conjecture that quantum computers could simulate other quantum systems more efficiently than classical ones, and shows that a local Hamiltonian can be simulated by evolving it locally over small time slices, with a number of steps that grows polynomially (proportional to the number of variables).", href: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf" },
    { label: "SciPy reference documentation, scipy.linalg.expm", note: "Opened 12 Dec 2026. The routine is a Padé approximation whose order is chosen from the input; it cites A. H. Al-Mohy and N. J. Higham, “A new scaling and squaring algorithm for the matrix exponential”, SIAM Journal on Matrix Analysis and Applications 31(3), 970–989 (2009).", href: "https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.expm.html" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
