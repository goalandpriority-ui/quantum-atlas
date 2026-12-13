import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumZenoEffect: DictionaryTerm = {
  slug: "quantum-zeno-effect",
  term: "Quantum Zeno Effect",
  shortDefinition: "The slowing or freezing of a quantum system's evolution by frequent measurement: because the probability of leaving a state grows quadratically at short times, measuring often keeps resetting the system to where it started.",
  category: "Core Principles",
  definition: "The quantum Zeno effect is the observation that watching a quantum system closely enough can stop it from changing. If a qubit is being slowly rotated from |0⟩ towards |1⟩, and you measure it many times along the way, each measurement most likely finds it still in |0⟩ and resets it there. The more often you measure, the more the evolution is suppressed. The name comes from Zeno's arrow paradox, about an arrow that never moves because at each instant it is still. The effect is real and has been observed in trapped ions, atoms and superconducting circuits. It is also used deliberately, to confine a system to a chosen subspace.",
  technicalDefinition: "For a state |ψ⟩ evolving under H, the survival probability at short times is P(t) = |⟨ψ|e^(−iHt/ħ)|ψ⟩|² ≈ 1 − (t/τ_Z)², with Zeno time τ_Z = ħ/ΔH and ΔH the energy spread of |ψ⟩. With N projective measurements onto |ψ⟩ at intervals t/N, survival is P_N ≈ [1 − (t/(Nτ_Z))²]^N → 1 as N → ∞. For a resonantly driven qubit that would complete a π rotation in time T, P_N = cos^(2N)(π/2N) ≈ 1 − π²/(4N). Frequent measurement onto a subspace with projector Π restricts the dynamics to Π H Π (quantum Zeno dynamics). Strong continuous dissipation or coupling achieves the same effect without explicit measurements. When the decay is exponential (no quadratic short-time region is accessible), or when measurements are spaced so that the decay rate is enhanced, the anti-Zeno effect can accelerate decay instead.",
  analogy: "Imagine a ball rolling very slowly off the top of a gentle hill. At first it barely moves, because it starts from rest. If someone keeps picking it up and putting it back on top every few moments, it never gets going. Quantum evolution starts the same way, with the change growing only quadratically at first, and measurement is the hand that keeps putting the ball back.",
  useCases: [
    "Suppressing leakage out of a qubit or code subspace",
    "Protecting states with frequent measurement or strong dissipation",
    "Engineering constrained dynamics (quantum Zeno dynamics) in atoms and circuits",
    "Interaction-free measurement schemes in optics",
  ],
  relatedTerms: [
    { slug: "measurement-collapse", term: "Measurement Collapse" },
    { slug: "weak-measurement", term: "Weak Measurement" },
    { slug: "projector", term: "Projector" },
    { slug: "rotation-gate", term: "Rotation Gate" },
    { slug: "leakage-error", term: "Leakage Error" },
    { slug: "decoherence", term: "Decoherence" },
  ],
  misconceptions: [
    "The Zeno effect does not freeze every kind of decay. A process that is exponential from the very start, at the time scales the measurements can reach, cannot be slowed this way; measuring at intermediate intervals can even speed it up (anti-Zeno effect).",
    "It does not need a conscious observer. Any interaction that records which state the system is in, such as strong coupling to an environment, has the same effect.",
    "It does not stop all evolution. Evolution within the measured subspace continues; only transitions out of it are suppressed.",
  ],
  comparison: [
    "Zeno versus anti-Zeno effect: Zeno slows evolution when measurements are frequent compared with the Zeno time; anti-Zeno speeds up decay when measurement intervals broaden the energy spread into regions of stronger coupling.",
    "Zeno effect versus dynamical decoupling: both protect a state, but dynamical decoupling uses fast unitary pulses that average out noise, while the Zeno effect uses measurements or dissipation that keep resetting the state.",
    "Zeno effect versus error correction: error correction measures stabilizers and then corrects detected errors; Zeno protection measures and relies on the error probability per interval being quadratically small, without corrections.",
    "Quantum Zeno versus classical watched-pot: classical watching does not change a classical system; quantum measurement changes the state, which is what produces the effect.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Short-time survival", value: "P(t) ≈ 1 − (t/τ_Z)²" },
    { label: "Zeno time", value: "τ_Z = ħ/ΔH" },
    { label: "Driven qubit, N measurements", value: "P = cos^(2N)(π/2N) ≈ 1 − π²/(4N)" },
    { label: "Opposite effect", value: "Anti-Zeno: faster decay for some intervals" },
  ],
  article: [
    {
      h: "Why quadratic short-time behaviour matters",
      p: [
        "Expand the survival amplitude ⟨ψ|e^(−iHt/ħ)|ψ⟩ for small t. The first-order term is a pure phase, −i⟨H⟩t/ħ, so it does not reduce the survival probability. The first real loss appears at second order: P(t) ≈ 1 − (ΔH)² t²/ħ². This is the key fact. If the system is measured after a short time δt, it is found to have left with probability about (δt/τ_Z)², which is much smaller than δt/τ_Z. Splitting a total time t into N intervals gives a total leaving probability of about N(t/Nτ_Z)² = t²/(Nτ_Z²), which goes to zero as N grows.",
        "Classical decay processes, and quantum decay at long times, are exponential: the leaving probability is proportional to δt. Frequent measurement does nothing to an exponential law, since N × (t/N) is still t. The quadratic region exists for every quantum system, but for spontaneous emission from atoms it lasts only a very short time, which is why Zeno-freezing of natural radioactive or atomic decay is impractical.",
      ],
      formula: [
        "P(t) = |⟨ψ|e^(−iHt/ħ)|ψ⟩|² ≈ 1 − (ΔH t/ħ)²",
        "N measurements:  P_N ≈ [1 − (t/(Nτ_Z))²]^N → 1",
        "driven qubit:  P_N = cos^(2N)(π/2N)",
        "Zeno dynamics:  H → Π H Π",
      ],
    },
    {
      h: "Experiments and uses",
      p: [
        "The first clear demonstration is usually credited to Itano, Heinzen, Bollinger and Wineland in 1990. A radio-frequency drive transferred beryllium ions, held in a Penning trap, between two ground-state hyperfine levels, and short laser pulses applied during the drive repeatedly measured which level the ions were in. With more pulses, fewer ions made the transition, in good agreement with calculations. Later experiments with atoms in optical lattices observed both the Zeno and anti-Zeno effects on tunnelling decay.",
        "In quantum computing the idea appears in a quieter form. Measuring the stabilizers of a code frequently suppresses slow, coherent drifts out of the code space, because each round converts a small rotation into a small probability of a detectable error. Proposals for protecting qubits against leakage and for engineering constrained many-body dynamics also rely on Zeno-type confinement, achieved by strong measurement or by strong engineered dissipation.",
      ],
    },
    {
      h: "Survival of a driven qubit",
      table: {
        head: ["Measurements N during a π rotation", "Survival cos^(2N)(π/2N)", "Approximation 1 − π²/(4N)"],
        rows: [
          ["1", "0", "not valid"],
          ["2", "0.25", "not valid"],
          ["5", "0.605", "0.507"],
          ["10", "0.781", "0.753"],
          ["100", "0.976", "0.975"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Freezing a Rabi flip",
      setup: "A drive would rotate a qubit from |0⟩ to |1⟩ in time T (a π pulse). Measure in the Z basis N times at equal intervals during the drive.",
      steps: [
        "Each interval rotates by π/N; the chance of still finding |0⟩ is cos²(π/2N)",
        "After N measurements: P = cos^(2N)(π/2N)",
        "N = 5: P = 0.9045⁵ = 0.605; N = 10: 0.781; N = 100: 0.976",
      ],
      result: "With no measurement the qubit flips with certainty. With 100 measurements it stays in |0⟩ 97.6% of the time. The suppression scales as about π²/(4N), so halving the leftover transfer needs twice as many measurements.",
    },
    {
      title: "The quadratic region in numbers",
      setup: "A state has energy spread ΔH such that τ_Z = 1 µs. Compare survival over 10 µs with no measurement and with 1,000 evenly spaced measurements (assuming the quadratic law holds over each 10 ns interval).",
      steps: [
        "Per interval of 10 ns: leaving probability (0.01 µs / 1 µs)² = 10⁻⁴",
        "Over 1,000 intervals: survival ≈ (1 − 10⁻⁴)¹⁰⁰⁰ = 0.905",
        "Without measurement the quadratic law is not valid at 10 µs ≫ τ_Z; the state will have evolved away substantially",
      ],
      result: "Short intervals compared with τ_Z are what matter. If the intervals had been 1 µs (equal to τ_Z), the quadratic approximation would fail and the measurements would provide little protection.",
    },
    {
      title: "Zeno-protected subspace",
      setup: "Two qubits start in |01⟩. A weak coupling would rotate them towards |10⟩, and the parity Z⊗Z is measured frequently.",
      steps: [
        "|01⟩ and |10⟩ both have parity −1, so the parity measurement does not separate them",
        "The coupling acts within the parity −1 subspace, so the transfer |01⟩ → |10⟩ proceeds normally",
        "Any slow process that would move the state into parity +1 states (|00⟩, |11⟩) is suppressed",
      ],
      result: "Frequent measurement of a projector freezes transitions between subspaces but not within them. This is quantum Zeno dynamics: the effective Hamiltonian becomes the part of H that stays inside the measured subspace.",
    },
  ],
  practice: [
    { q: "Survival of a π-rotated qubit with N = 2 Zeno measurements?", a: "cos⁴(45°) = 0.25." },
    { q: "Does frequent measurement slow an exactly exponential decay?", a: "No: N intervals of length t/N give the same total decay." },
    { q: "What sets the Zeno time?", a: "The energy spread of the initial state: τ_Z = ħ/ΔH." },
    { q: "Which effect can speed up decay when measurements are moderately frequent?", a: "The anti-Zeno effect." },
    { q: "Does Zeno protection stop evolution inside the measured subspace?", a: "No. Only transitions out of it are suppressed." },
  ],
  tryIt: [
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Trapped Ion Lab", href: "/trapped-ion-lab" },
    { label: "Lesson: Schrödinger's cat and measurement", href: "/learn/schrodingers-cat-and-measurement" },
    { label: "Dictionary: measurement collapse", href: "/dictionary/measurement-collapse" },
    { label: "Dictionary: leakage error", href: "/dictionary/leakage-error" },
  ],
  sources: [
    { label: "W. M. Itano, D. J. Heinzen, J. J. Bollinger and D. J. Wineland, “Quantum Zeno effect”, Physical Review A 41, 2295 (1990)", note: "Opened 13 Dec 2026. Abstract page: an rf transition between two ground-state hyperfine levels of Be⁺ ions in a Penning trap was inhibited by light pulses applied during the drive, in good agreement with calculations.", href: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.41.2295" },
    { label: "M. C. Fischer, B. Gutiérrez-Medina and M. G. Raizen, “Observation of the quantum Zeno and anti-Zeno effects in an unstable system”, arXiv:quant-ph/0104035 (Physical Review Letters 87, 040402, 2001)", note: "Opened 13 Dec 2026. Cold sodium atoms tunnelling out of an accelerated optical lattice: frequent measurement during the early non-exponential decay slowed it (Zeno) or sped it up (anti-Zeno).", href: "https://arxiv.org/abs/quant-ph/0104035" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
