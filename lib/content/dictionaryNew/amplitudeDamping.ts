import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const amplitudeDamping: DictionaryTerm = {
  slug: "amplitude-damping",
  term: "Amplitude Damping",
  shortDefinition: "The quantum channel that models energy loss: an excited qubit decays to its ground state with probability γ, the excited population shrinks by (1 − γ) and the coherence by √(1 − γ); it is the noise behind T1.",
  category: "Core Principles",
  definition: "Amplitude damping describes a qubit giving its energy away to an environment that is effectively at zero temperature. A superconducting qubit emitting a microwave photon into its circuit, an atom emitting a photon by spontaneous emission and a photon being absorbed in an optical fibre are all modelled this way. The channel moves population from |1⟩ to |0⟩ and, as a side effect, also reduces the coherence between them. Unlike dephasing or depolarising noise, it is not unital: it has a preferred fixed point, |0⟩, and it can make a mixed state purer. Its strength is a single number γ, which for continuous decay over a time t is 1 − e^{−t/T1}.",
  technicalDefinition: "Kraus operators: K₀ = [[1, 0], [0, √(1 − γ)]] and K₁ = [[0, √γ], [0, 0]], with K₀†K₀ + K₁†K₁ = I. The action on a qubit density matrix is ρ₁₁ → (1 − γ)ρ₁₁, ρ₀₀ → ρ₀₀ + γρ₁₁, ρ₀₁ → √(1 − γ)ρ₀₁. On the Bloch vector: (x, y, z) → (√(1 − γ)x, √(1 − γ)y, γ + (1 − γ)z). Composition: two channels with γ₁ and γ₂ give 1 − γ = (1 − γ₁)(1 − γ₂), so continuous decay has γ(t) = 1 − e^{−t/T1}. At finite temperature the generalised amplitude-damping channel has fixed point with excited population p_exc = 1/(e^{hν/kT} + 1) for a two-level system. A Stinespring dilation is a beam splitter (or partial SWAP) with an environment mode in |0⟩.",
  analogy: "Imagine a ball sitting on a shelf above the floor. Every second there is a small chance the shelf tips and the ball drops. Once on the floor it stays there. If you have many shelves, the fraction of balls still up falls exponentially. Amplitude damping is that drop, with the twist that a ball in a quantum superposition of shelf and floor also loses the definite phase between the two.",
  useCases: [
    "Modelling T1 relaxation in superconducting, spin and atomic qubits",
    "Photon loss in optical fibres and photonic circuits",
    "Noise models for error-correction and error-mitigation studies",
    "Designing qubit reset by deliberately coupling to a lossy mode",
  ],
  relatedTerms: [
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "stinespring-dilation", term: "Stinespring Dilation" },
    { slug: "decoherence", term: "Decoherence" },
  ],
  misconceptions: [
    "Amplitude damping does not only change populations; it also shrinks the coherence, by √(1 − γ).",
    "It does not always make states more mixed. Applied to I/2, it pushes the state towards the pure |0⟩.",
    "It is not a Pauli channel. Twirling can approximate it by one for simulation, but the real channel is non-unital and biased.",
  ],
  comparison: [
    "Amplitude damping versus dephasing: amplitude damping changes populations and costs energy; pure dephasing keeps populations and only removes phase.",
    "Amplitude damping versus depolarising: depolarising has fixed point I/2 and is unital; amplitude damping has fixed point |0⟩ and is not.",
    "Zero-temperature versus generalised amplitude damping: at finite temperature the qubit relaxes to a thermal state with a small excited population, not to |0⟩.",
    "T1 versus T2: amplitude damping alone gives T2 = 2T1, because the coherence factor is √(1 − γ) = e^{−t/(2T1)}.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Kraus operators", value: "K₀ = diag(1, √(1−γ)), K₁ = √γ |0⟩⟨1|" },
    { label: "Population", value: "ρ₁₁ → (1 − γ)ρ₁₁" },
    { label: "Coherence", value: "ρ₀₁ → √(1 − γ)ρ₀₁" },
    { label: "Continuous decay", value: "γ(t) = 1 − e^{−t/T1}" },
  ],
  article: [
    {
      h: "The two Kraus operators",
      p: [
        "K₁ is the jump: it takes |1⟩ to |0⟩ and corresponds to the environment receiving one quantum of energy. K₀ is the no-jump evolution: |0⟩ is untouched, and the |1⟩ amplitude is reduced by √(1 − γ). The no-jump operator is the subtle part. Even when no photon is emitted, the observer (or the environment) has gained a little evidence that the qubit was more likely in |0⟩, so the state is pulled towards |0⟩. That is why a superposition loses coherence even in runs where no decay happens.",
        "Because populations decay by (1 − γ) and coherences by √(1 − γ), a qubit limited only by amplitude damping has T2 = 2T1. Any extra frequency noise adds pure dephasing and makes T2 shorter.",
      ],
      formula: [
        "K₀ = [[1, 0], [0, √(1 − γ)]],   K₁ = [[0, √γ], [0, 0]]",
        "(x, y, z) → (√(1−γ) x, √(1−γ) y, γ + (1−γ) z)",
        "1 − γ_total = Π (1 − γ_k)",
        "γ(t) = 1 − e^{−t/T1}",
      ],
    },
    {
      h: "Where amplitude damping appears",
      table: {
        head: ["Platform", "Physical process", "Typical way γ is written"],
        rows: [
          ["Superconducting qubit", "Photon emission into circuit and dielectric loss", "1 − e^{−t/T1}"],
          ["Trapped ion (optical qubit)", "Spontaneous emission from metastable level", "1 − e^{−t/τ}"],
          ["Photonic qubit (single rail)", "Absorption or scattering in fibre", "1 − η, η = transmission"],
          ["Finite temperature", "Emission and absorption from a thermal bath", "Generalised amplitude damping"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Damping during an idle gate",
      setup: "A qubit with T1 = 150 µs idles for 1 µs while other qubits are being operated. Find γ and its effect on |+⟩.",
      steps: [
        "γ = 1 − e^{−1/150} = 0.00664",
        "Excited population of |+⟩: 0.5 → 0.5 × (1 − 0.00664) = 0.4967",
        "Coherence: 0.5 → 0.5 × √(1 − 0.00664) = 0.4983",
      ],
      result: "Each microsecond of idling costs about 0.66% of the excited population. In a circuit with many idle moments, this is why compilers try to schedule gates to minimise waiting.",
    },
    {
      title: "Many small decays combine",
      setup: "A qubit passes through 20 operations, each with amplitude damping γ = 0.05. What is the total γ?",
      steps: [
        "1 − γ_total = (1 − 0.05)²⁰ = 0.95²⁰ = 0.3585",
        "γ_total = 0.6415",
        "A naive sum 20 × 0.05 = 1.0 overestimates the decay",
      ],
      result: "Survival probabilities multiply, they do not add. After 20 steps, 36% of the excited population remains.",
    },
    {
      title: "Thermal population at finite temperature",
      setup: "A 5 GHz transmon is coupled to a bath at an effective temperature of 60 mK. What excited population does generalised amplitude damping drive it to?",
      steps: [
        "hν/kT = (6.626 × 10⁻³⁴ × 5 × 10⁹) / (1.381 × 10⁻²³ × 0.06) = 4.0",
        "p_exc = 1 / (e⁴ + 1) = 1.80%",
        "At a true 20 mK this would fall to about 6 × 10⁻⁶",
      ],
      result: "A warm effective bath leaves about 1.8% residual excitation, which shows up as reset and readout error. This is why active reset is used instead of only waiting several T1.",
    },
    {
      title: "Photon loss in fibre as amplitude damping",
      setup: "A single-rail photonic qubit (vacuum |0⟩ or one photon |1⟩) travels 50 km of fibre with loss 0.2 dB/km.",
      steps: [
        "Total loss: 50 × 0.2 = 10 dB",
        "Transmission η = 10^{−10/10} = 0.1",
        "Amplitude-damping parameter γ = 1 − η = 0.9",
      ],
      result: "Ninety percent of photons are lost over 50 km. This is why long-distance quantum communication needs repeaters or satellites rather than longer fibre.",
    },
    {
      "title": "Noise that purifies",
      "setup": "Apply amplitude damping with γ = 0.5 to the maximally mixed state I/2. Compare the purity before and after.",
      "steps": [
        "Bloch vector of I/2: (0, 0, 0)",
        "After damping: z = γ + (1 − γ) × 0 = 0.5; x and y stay 0",
        "Purity = (1 + |r|²)/2: before 0.5, after (1 + 0.25)/2 = 0.625"
      ],
      "result": "Amplitude damping made the state purer. Unital channels such as dephasing and depolarising can never do this; non-unital ones can, which is exactly how qubit reset by coupling to a cold, lossy mode works."
    },
    {
      "title": "Amplitude damping as a beam splitter",
      "setup": "Model the channel as a beam splitter mixing the qubit mode with an empty environment mode. Which splitting angle θ gives γ = 0.25, and what happens to |1⟩?",
      "steps": [
        "A beam splitter with transmission amplitude cos θ sends a single excitation to the environment with probability sin²θ, so γ = sin²θ",
        "γ = 0.25 → sin θ = 0.5 → θ = 30°",
        "|1⟩|0⟩_E → cos 30° |1⟩|0⟩_E + sin 30° |0⟩|1⟩_E = 0.866|1⟩|0⟩_E + 0.5|0⟩|1⟩_E",
        "Tracing out the environment gives ρ₁₁ = 0.75 and ρ₀₀ = 0.25, matching the Kraus form"
      ],
      "result": "The beam-splitter picture is the Stinespring dilation of amplitude damping. It makes clear that the lost energy, and the lost information, sit in the environment mode rather than vanishing."
    },
  ],
  practice: [
    { q: "What is the fixed point of zero-temperature amplitude damping?", a: "|0⟩." },
    { q: "With γ = 0.19, by what factor does ρ₀₁ shrink?", a: "√0.81 = 0.9." },
    { q: "T1 = 50 µs; γ after 50 µs?", a: "1 − e⁻¹ = 0.632." },
    { q: "Is amplitude damping unital?", a: "No: it does not map I/2 to itself." },
    { q: "With only amplitude damping, what is T2?", a: "2T1." },
    {"q": "Purity of I/2 after amplitude damping with γ = 1?", "a": "1: the state becomes |0⟩."},
    {"q": "Beam-splitter angle that gives γ = 0.5?", "a": "45°."},
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Photonic Lab", href: "/photonic-lab" },
  ],
  sources: [
    { label: "Y.-Z. You, PHYS 130B lecture notes, “Quantum channels” (section 6.3.3)", note: "Opened 13 Dec 2026. Every physical channel has a Kraus (operator-sum) form, with the completeness relation ensuring trace preservation; amplitude damping has two Kraus operators with decay probability γ = 1 − e^(−t/T₁); phase damping removes coherences and keeps populations; the depolarising channel replaces the state with the maximally mixed state with probability p.", href: "https://everettyou.github.io/teaching/PHYS130B/notes/ch6_quantum-foundations/6-3-3-quantum-channels.html" },
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section III.B.2 defines Γ1 = 1/T1 and Γ2 = 1/T2 = Γ1/2 + Γφ, explains T2* from Ramsey experiments and T2E from the Hahn echo, and notes T2 can never exceed 2T1; Section III.D.2 covers CPMG sequences; qubits run at dilution-refrigerator temperatures of about 10–20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
