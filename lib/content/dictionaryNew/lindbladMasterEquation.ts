import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const lindbladMasterEquation: DictionaryTerm = {
  slug: "lindblad-master-equation",
  term: "Lindblad Master Equation",
  shortDefinition: "The most general equation of motion for the density matrix of an open quantum system with memoryless (Markovian) noise; it adds dissipation terms, built from jump operators, to the usual Hamiltonian evolution.",
  category: "Core Principles",
  definition: "Real qubits are never isolated. They lose energy, pick up phase noise and interact with their surroundings. The Lindblad master equation describes how the density matrix of such an open system changes in time when the environment has no memory. It keeps the familiar Hamiltonian part, which gives coherent evolution, and adds one term for each noise process, described by a jump operator: σ⁻ for energy decay, Z for dephasing, a for photon loss from a cavity. Lindblad (and independently Gorini, Kossakowski and Sudarshan) proved in 1976 that this form is the only one that always produces a valid density matrix. It is the workhorse of noise modelling, from T1/T2 decay of qubits to driven atoms, lasers and cavity QED.",
  technicalDefinition: "dρ/dt = −(i/ħ)[H, ρ] + Σ_k (L_k ρ L_k† − ½{L_k† L_k, ρ}), where the L_k are jump operators (with rates absorbed into them) and {A, B} = AB + BA. This generates a semigroup of completely positive, trace-preserving maps e^{tℒ}, and every such Markovian semigroup has this form (GKSL theorem, 1976). At most d² − 1 independent jump operators are needed for a d-level system. For a qubit, L = √γ₁ σ⁻ gives energy relaxation with T1 = 1/γ₁, and L = √(γ_φ/2) Z gives pure dephasing at rate γ_φ, so coherences decay at 1/T2 = γ₁/2 + γ_φ. The equation can be unravelled into stochastic quantum trajectories in which jumps L_k occur with probability ⟨L_k†L_k⟩dt in each time step.",
  analogy: "Think of a bank account. The Hamiltonian part is the interest that changes the balance smoothly; the Lindblad terms are random withdrawals and deposits that happen at certain rates. The master equation tracks the expected balance across many possible histories, without following any single one.",
  useCases: [
    "Modelling T1 and T2 decay in qubit simulators",
    "Driven-dissipative systems: atoms in lasers, cavity QED, resonance fluorescence",
    "Designing reset and dissipative state-preparation schemes",
    "Quantum trajectory simulations and noise-aware compilation",
  ],
  relatedTerms: [
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "amplitude-damping", term: "Amplitude Damping" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
  ],
  misconceptions: [
    "Not every open-system dynamics is Lindbladian. Environments with memory (non-Markovian noise, such as 1/f noise) need other descriptions.",
    "Jump operators are not unique. Different sets of L_k (related by unitary mixing or shifts) can give the same equation.",
    "The ½{L†L, ρ} term is not optional. Without it, the trace of ρ would not be preserved.",
  ],
  comparison: [
    "Lindblad equation versus Kraus operators: Kraus operators describe a single noise step (a channel); the Lindblad equation describes continuous-time noise whose solution at any time is a channel.",
    "Lindblad versus Schrödinger equation: the Schrödinger equation keeps pure states pure; the Lindblad equation can turn pure states into mixed ones (and, for decay, mixed into pure).",
    "Lindblad versus Bloch equations: the optical and magnetic Bloch equations are the Lindblad equation for a qubit written in Bloch-vector components.",
    "Master equation versus quantum trajectories: the master equation gives the average; trajectories give individual random histories whose average reproduces it.",
    "Lindblad versus Redfield equation: the Redfield equation is derived from a weak system–bath coupling and can violate positivity; applying the secular approximation brings it to Lindblad form.",
    "Lindblad versus Bloch–Redfield in simulators: many open-source simulators accept collapse operators in Lindblad form; their rates are usually taken directly from measured T1 and T2 values.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Equation", value: "ρ̇ = −i[H, ρ] + Σ (LρL† − ½{L†L, ρ})" },
    { label: "Energy relaxation", value: "L = √γ₁ σ⁻,  T1 = 1/γ₁" },
    { label: "Pure dephasing", value: "L = √(γ_φ/2) Z,  1/T2 = γ₁/2 + γ_φ" },
    { label: "Proved", value: "Lindblad; Gorini, Kossakowski, Sudarshan (1976)" },
  ],
  article: [
    {
      h: "Anatomy of the equation",
      p: [
        "The commutator −i[H, ρ] is the closed-system part; on its own it rotates the Bloch vector. Each jump operator contributes two pieces. L ρ L† describes the jump actually happening, for example σ⁻ moving population from |1⟩ to |0⟩. The anticommutator −½{L†L, ρ} describes the “no-jump” evolution: when no jump is recorded, the state still shifts towards the outcomes that make a jump less likely. Together they keep Tr ρ = 1 and ρ positive at all times.",
        "Rates sit inside the jump operators. Writing L = √γ σ⁻ means the decay rate is γ. For dephasing, conventions differ: L = √(γ_φ/2) Z makes off-diagonal elements decay at γ_φ, while some texts write √γ_φ Z and get 2γ_φ. Always check which convention a paper or simulator uses before comparing T2 values.",
      ],
      formula: [
        "dρ/dt = −i[H, ρ] + Σ_k ( L_k ρ L_k† − ½ L_k†L_k ρ − ½ ρ L_k†L_k )",
        "Qubit decay:  ρ₁₁(t) = ρ₁₁(0) e^{−γ₁t}",
        "Coherence:  |ρ₀₁(t)| = |ρ₀₁(0)| e^{−t/T2},  1/T2 = γ₁/2 + γ_φ",
      ],
    },
    {
      h: "Driven, decaying qubit: steady-state excited population",
      table: {
        head: ["Drive Ω / decay γ", "Steady-state ρ₁₁"],
        rows: [
          ["0.5", "0.167"],
          ["1", "0.333"],
          ["3", "0.474"],
          ["10", "0.498"],
        ],
        caption: "Resonant drive H = (Ω/2)X with L = √γ σ⁻; formula ρ₁₁ = (Ω²/4)/(γ²/4 + Ω²/2), checked by integrating the master equation.",
      },
    },
  ],
  workedExamples: [
    {
      title: "T1 and T2 from jump operators",
      setup: "A qubit starts in |+⟩ with L₁ = √γ₁ σ⁻ (T1 = 100 µs) and L₂ = √(γ_φ/2) Z (T_φ = 150 µs). Integrate the master equation for 50 µs.",
      steps: [
        "Predicted T2: 1/T2 = 1/200 + 1/150 µs⁻¹, so T2 = 85.7 µs",
        "Numerical (RK4, 5,000 steps): ρ₁₁ = 0.30327; analytic 0.5 e^{−0.5} = 0.30327",
        "Numerical |ρ₀₁| = 0.27902; analytic 0.5 e^{−50/85.7} = 0.27902",
      ],
      result: "Two jump operators reproduce the usual T1 and T2 behaviour exactly. Adding further operators (thermal excitation σ⁺, leakage to a third level) extends the model without changing its structure.",
    },
    {
      title: "Saturating a two-level atom",
      setup: "A resonant drive with Rabi frequency Ω acts on a qubit decaying at rate γ. Find the steady-state excited population for Ω = γ and check numerically.",
      steps: [
        "Analytic steady state: ρ₁₁ = (Ω²/4)/(γ²/4 + Ω²/2)",
        "Ω = γ: 0.25/(0.25 + 0.5) = 1/3",
        "Integrating from |0⟩ for 60/γ gives 0.33333",
        "Ω = 10γ gives 0.498: strong driving saturates at ½, never above",
      ],
      result: "Continuous driving cannot invert a decaying two-level system; it saturates at half. This is why lasers need at least three levels, and why a qubit's population must be set with short pulses rather than steady drives.",
    },
    {
      title: "Quantum jumps in a trajectory simulation",
      setup: "A trajectory simulation of a qubit with T1 = 100 µs uses time steps of 1 ns. What is the jump probability per step when the qubit is in |1⟩, and how many jumps are expected in 100 µs per trajectory?",
      steps: [
        "Jump probability per step: γ dt ⟨σ⁺σ⁻⟩ = (1/100 µs) × 1 ns × 1 = 10⁻⁵",
        "Over 100 µs = 10⁵ steps: at most one jump (it can only decay once); the probability it has happened is 1 − e⁻¹ = 0.632",
        "Averaging many trajectories reproduces ρ₁₁(t) = e^{−t/T1}",
      ],
      result: "Each trajectory shows a sudden jump at a random time; the smooth exponential appears only on average. Trajectory methods store a state vector (2ⁿ numbers) instead of a density matrix (4ⁿ), which makes larger noisy simulations possible.",
    },
    {
      title: "Counting the parameters",
      setup: "How many jump operators can a general Lindblad equation need for one qubit, for two qubits, and for a qutrit?",
      steps: [
        "At most d² − 1 independent jump operators",
        "Qubit (d = 2): 3",
        "Two qubits (d = 4): 15",
        "Qutrit (d = 3): 8",
      ],
      result: "The general noise model grows quickly with system size. Real models keep only physically motivated operators (local decay and dephasing on each qubit, a few correlated terms) to remain tractable.",
    },
  ],
  practice: [
    { q: "Which jump operator describes energy relaxation of a qubit?", a: "√γ₁ σ⁻." },
    { q: "With L = √(γ_φ/2) Z only, how fast do coherences decay?", a: "At rate γ_φ." },
    { q: "Steady-state excited population of a resonantly driven qubit with Ω = 3γ?", a: "About 0.474." },
    { q: "Why can't strong continuous driving invert a two-level atom?", a: "The steady state saturates at ρ₁₁ = ½." },
    { q: "What does the anticommutator term ensure?", a: "That the trace of ρ is preserved (no-jump evolution)." },
    { q: "Is 1/f noise well described by a Lindblad equation?", a: "Not in general; it has memory (non-Markovian)." },
    {"q": "How many jump operators can a general two-qubit Lindblad equation need?", "a": "Up to 15."},
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Lesson: density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
  ],
  sources: [
    { label: "D. Manzano, “A short introduction to the Lindblad master equation”, arXiv:1906.04478 (DOI 10.1063/1.5115323)", note: "Opened 13 Dec 2026. Self-contained introduction to the Lindblad (GKSL) master equation, the most general generator of Markovian quantum dynamics, with its derivation and ways to solve it.", href: "https://arxiv.org/abs/1906.04478" },
    { label: "Y.-Z. You, PHYS 130B lecture notes, “Quantum channels” (section 6.3.3)", note: "Opened 13 Dec 2026. Every physical channel has a Kraus (operator-sum) form, with the completeness relation ensuring trace preservation; amplitude damping has two Kraus operators with decay probability γ = 1 − e^(−t/T₁); phase damping removes coherences and keeps populations; the depolarising channel replaces the state with the maximally mixed state with probability p.", href: "https://everettyou.github.io/teaching/PHYS130B/notes/ch6_quantum-foundations/6-3-3-quantum-channels.html" },
    { label: "QuantumAtlas worked-example check", note: "Master equation integrated with RK4 in NumPy on 9 December 2026." },
  ],
};
