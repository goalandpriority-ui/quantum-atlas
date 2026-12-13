import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const dephasing: DictionaryTerm = {
  slug: "dephasing",
  term: "Dephasing",
  shortDefinition: "Loss of the phase relation between the components of a superposition, which shrinks the off-diagonal elements of the density matrix while leaving the populations unchanged; it sets the T2 and T2* times of a qubit.",
  category: "Core Principles",
  definition: "Dephasing is the part of decoherence that destroys phase without exchanging energy. A qubit in |+⟩ keeps a 50/50 chance of being found in |0⟩ or |1⟩, but if its energy splitting wobbles because of magnetic noise, charge fluctuations or flux noise, the relative phase between |0⟩ and |1⟩ drifts randomly. After averaging over that randomness, the state becomes a classical mixture that no longer interferes. On the Bloch sphere, the vector shrinks towards the Z axis. Dephasing is often the fastest error process in real qubits, which is why T2 is usually shorter than 2T1 and why techniques such as spin echo and dynamical decoupling exist.",
  technicalDefinition: "The phase-damping channel on a qubit is E(ρ) = (1 − p)ρ + p ZρZ, equivalently with Kraus operators K₀ = √(1 − p) I and K₁ = √p Z. It maps ρ₀₁ → (1 − 2p)ρ₀₁ and leaves ρ₀₀ and ρ₁₁ unchanged. In continuous time, the off-diagonal element decays as e^{−t/T_φ} for Markovian (white) noise, with total coherence time given by 1/T2 = 1/(2T1) + 1/T_φ. For quasi-static Gaussian frequency noise with standard deviation σ_f, a Ramsey signal decays as exp(−(2πσ_f t)²/2), defining T2* = √2/(2πσ_f). For a random phase φ with Gaussian spread σ (radians), the coherence factor is E[e^{iφ}] = e^{−σ²/2}.",
  analogy: "Picture runners who start a lap together at the same pace. Each has a slightly different speed, so after a while they are spread around the track. Nobody has stopped running (no energy is lost), but the group is no longer together. Dephasing is that spreading of phases; spin echo is telling every runner to turn round at the halfway mark so they all arrive back together.",
  useCases: [
    "Characterising qubits through Ramsey (T2*) and Hahn-echo (T2) experiments",
    "Designing dynamical decoupling sequences",
    "Noise models in simulators and error-correction threshold studies",
    "Understanding the quantum-to-classical transition",
  ],
  relatedTerms: [
    { slug: "decoherence", term: "Decoherence" },
    { slug: "quantum-coherence", term: "Quantum Coherence" },
    { slug: "amplitude-damping", term: "Amplitude Damping" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "quantum-channel", term: "Quantum Channel" },
  ],
  misconceptions: [
    "Dephasing does not change the measurement probabilities in the Z basis; only interference is lost.",
    "Dephasing is not always irreversible. Slow (quasi-static) noise can be undone by spin echo; only fast, truly random noise is lost for good.",
    "T2 is not independent of T1. Energy relaxation also destroys phase, giving the bound T2 ≤ 2T1.",
  ],
  comparison: [
    "Dephasing versus amplitude damping: dephasing shrinks the Bloch vector towards the Z axis and costs no energy; amplitude damping pulls it towards |0⟩ and changes populations.",
    "Dephasing versus depolarising: depolarising noise shrinks the whole Bloch vector equally in all directions; dephasing shrinks only the X and Y components.",
    "T2* versus T2: T2* includes static frequency offsets and is measured by Ramsey; T2 removes them with an echo pulse.",
    "Dephasing versus measurement: a measurement in the Z basis that nobody reads out has exactly the effect of full dephasing (p = ½).",
    "Dephasing versus leakage: dephasing stays inside the qubit subspace; leakage moves population to levels outside it, such as the second excited state of a transmon, and needs different correction.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Channel", value: "E(ρ) = (1 − p)ρ + p ZρZ" },
    { label: "Effect", value: "ρ₀₁ → (1 − 2p)ρ₀₁; populations unchanged" },
    { label: "Rate relation", value: "1/T2 = 1/(2T1) + 1/T_φ" },
    { label: "Gaussian static noise", value: "T2* = √2 / (2πσ_f)" },
  ],
  article: [
    {
      h: "What happens to the density matrix",
      p: [
        "Write a qubit as ρ = [[ρ₀₀, ρ₀₁], [ρ₁₀, ρ₁₁]]. Dephasing multiplies ρ₀₁ and ρ₁₀ by a factor between 0 and 1 and leaves the diagonal alone. On the Bloch sphere this means the X and Y components shrink while Z stays fixed. Full dephasing (factor 0) leaves only the diagonal: the state has the same Z statistics but behaves like a classical coin. Because the Z component is untouched, a qubit sitting in |0⟩ or |1⟩ is immune to pure dephasing; only superpositions are affected.",
        "Physically, dephasing comes from fluctuations in the qubit frequency. In superconducting qubits, typical sources are flux noise, charge noise and photons in the readout resonator; in spin qubits, nuclear spins and charge noise; in trapped ions, magnetic-field fluctuations and laser phase noise. Each fluctuation adds a random phase φ; averaging e^{iφ} over the noise gives the decay of coherence.",
      ],
      formula: [
        "E(ρ) = (1 − p)ρ + p ZρZ",
        "ρ₀₁ → (1 − 2p) ρ₀₁",
        "⟨e^{iφ}⟩ = e^{−σ²/2}  (Gaussian phase, spread σ)",
        "1/T2 = 1/(2T1) + 1/T_φ",
      ],
    },
    {
      h: "Fast noise, slow noise and echoes",
      p: [
        "The time dependence of the noise matters. If the frequency offset is constant during each run but changes between runs (quasi-static noise), every run accumulates a phase proportional to time, and averaging gives a Gaussian decay exp(−(t/T2*)²). A π pulse halfway through a run (Hahn echo) reverses the accumulated phase, so a constant offset cancels exactly. Noise that changes during the run is only partly cancelled. Dynamical decoupling sequences such as CPMG apply many π pulses to filter out more of the slow noise, at the cost of more gates.",
      ],
      table: {
        head: ["Experiment", "Pulse sequence", "Time constant"],
        rows: [
          ["Ramsey", "π/2 — wait t — π/2", "T2* (includes static offsets)"],
          ["Hahn echo", "π/2 — t/2 — π — t/2 — π/2", "T2 (echo)"],
          ["CPMG", "π/2 — (τ — π — τ)ⁿ — π/2", "Longer T2 for slow noise"],
          ["Inversion recovery", "π — wait t — measure", "T1 (not dephasing)"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "How much coherence survives a random phase",
      setup: "A qubit in |+⟩ picks up a random phase φ drawn from a Gaussian with standard deviation σ = 0.5 rad. Find the remaining coherence |ρ₀₁| relative to its starting value.",
      steps: [
        "Coherence factor = ⟨e^{iφ}⟩ = e^{−σ²/2} = e^{−0.125}",
        "= 0.8825",
        "Monte Carlo check with 10⁶ samples: 0.8827",
        "Ramsey contrast drops from 1 to 0.88; Z probabilities stay at 0.5 each",
      ],
      result: "A phase spread of half a radian costs about 12% of the coherence. Doubling σ to 1 rad would leave e^{−0.5} = 0.61.",
    },
    {
      title: "Separating pure dephasing from relaxation",
      setup: "A qubit has T1 = 120 µs and measured T2 = 90 µs. Find the pure-dephasing time T_φ.",
      steps: [
        "1/T_φ = 1/T2 − 1/(2T1) = 1/90 − 1/240 µs⁻¹",
        "= 0.01111 − 0.00417 = 0.00694 µs⁻¹",
        "T_φ = 144 µs",
      ],
      result: "Relaxation alone would allow T2 up to 2T1 = 240 µs; the extra frequency noise brings it down to 90 µs. Improving T_φ is the main way to approach the 2T1 limit.",
    },
    {
      title: "Static frequency noise and the echo",
      setup: "A spin qubit's frequency fluctuates between runs with Gaussian spread σ_f = 10 kHz, constant within a run. Find T2* and say what a Hahn echo does.",
      steps: [
        "Ramsey decay exp(−(2πσ_f t)²/2) reaches 1/e when 2πσ_f t = √2",
        "T2* = √2 / (2π × 10⁴ Hz) = 22.5 µs",
        "With a π pulse at t/2, the phase gained in the second half cancels the first exactly for a constant offset",
      ],
      result: "Ramsey shows a fast 22.5 µs decay, but the echo removes this static component entirely; the echo T2 is then set only by noise that changes within a single run.",
    },
    {
      "title": "Dephasing accumulates over a circuit",
      "setup": "Each gate in a 50-gate sequence applies phase damping with p = 0.01. Also compare a single qubit with a 10-qubit GHZ state idling for 10 µs with T_φ = 144 µs.",
      "steps": [
        "Per gate, ρ₀₁ is multiplied by 1 − 2p = 0.98",
        "After 50 gates: 0.98⁵⁰ = 0.364",
        "Single qubit idle: e^{−10/144} = 0.933",
        "GHZ state: the coherence between |0…0⟩ and |1…1⟩ decays n times faster, e^{−10 × 10/144} = 0.499"
      ],
      "result": "Small per-gate dephasing compounds to a 64% loss over 50 gates, and entangled states such as GHZ dephase n times faster than single qubits. That faster decay is the price of the n-fold phase sensitivity that makes GHZ states useful for sensing."
    },
  ],
  practice: [
    { q: "Which density-matrix entries does dephasing change?", a: "Only the off-diagonal ones." },
    { q: "Phase-damping factor on ρ₀₁ for p = 0.1?", a: "1 − 2p = 0.8." },
    { q: "T1 = 100 µs, T_φ = ∞. What is T2?", a: "200 µs (2T1)." },
    { q: "Is |1⟩ affected by pure dephasing?", a: "No; it has no coherence in the Z basis." },
    { q: "What does a Hahn echo remove?", a: "Phase from frequency offsets that are constant during the run." },
    {"q": "Coherence factor of a 5-qubit GHZ state after a time with single-qubit factor 0.9?", "a": "0.9⁵ ≈ 0.59."},
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
  ],
  sources: [
    { label: "E. L. Hahn, “Spin echoes”, Physical Review 80, 580 (1950)", note: "Opened 12 Dec 2026. Abstract page: pulses applied to spins produce spontaneous echo signals at times set by the pulse sequence.", href: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.80.580" },
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section III.B.2 defines Γ1 = 1/T1 and Γ2 = 1/T2 = Γ1/2 + Γφ, explains T2* from Ramsey experiments and T2E from the Hahn echo, and notes T2 can never exceed 2T1; Section III.D.2 covers CPMG sequences; qubits run at dilution-refrigerator temperatures of about 10–20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "Y.-Z. You, PHYS 130B lecture notes, “Quantum channels” (section 6.3.3)", note: "Opened 13 Dec 2026. Every physical channel has a Kraus (operator-sum) form, with the completeness relation ensuring trace preservation; amplitude damping has two Kraus operators with decay probability γ = 1 − e^(−t/T₁); phase damping removes coherences and keeps populations; the depolarising channel replaces the state with the maximally mixed state with probability p.", href: "https://everettyou.github.io/teaching/PHYS130B/notes/ch6_quantum-foundations/6-3-3-quantum-channels.html" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026, including a 10⁶-sample Monte Carlo check." },
  ],
};
