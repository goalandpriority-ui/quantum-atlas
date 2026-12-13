import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const compositePulse: DictionaryTerm = {
  slug: "composite-pulse",
  term: "Composite Pulse",
  shortDefinition: "A sequence of several rotations, with chosen angles and phases, that together perform a target gate while cancelling the effect of a systematic error such as a wrong pulse amplitude or a frequency offset; BB1 and CORPSE are well-known examples.",
  category: "Gates & Circuits",
  definition: "A single π pulse is only as good as its calibration. If the drive is 5% too strong, the qubit rotates by 1.05π and the gate is wrong. Nuclear magnetic resonance spectroscopists faced this problem decades before quantum computing and found an elegant answer: replace one pulse by a short sequence of pulses about different axes, chosen so that the errors of the individual pulses cancel. The sequence does the same ideal rotation, but its sensitivity to the error is pushed to second, third or higher order. BB1 cancels amplitude (pulse-length) errors; CORPSE cancels frequency offsets; others handle both. Composite pulses are used in trapped-ion and NMR experiments, in spin qubits and in robust state preparation. The price is time: the sequence is several times longer than the plain pulse, so it only pays off when the systematic error is larger than the extra decoherence.",
  technicalDefinition: "For an amplitude error ε, every pulse rotates by θ(1 + ε) about its intended axis. BB1(θ) (Wimperis, as set out by Cummins, Llewellyn and Jones, 2003) appends π_φ₁ 2π_φ₂ π_φ₁ to θ₀ with φ₁ = arccos(−θ/4π) and φ₂ = 3φ₁; the error in the overall rotation is then O(ε³), giving infidelity O(ε⁶). CORPSE (Cummins, Llewellyn and Jones, 2003, Table I) implements θ as three pulses θ₁ = 2π + θ/2 − arcsin(sin(θ/2)/2) along x, θ₂ = 2π − 2 arcsin(sin(θ/2)/2) along −x, and θ₃ = θ/2 − arcsin(sin(θ/2)/2) along x; for θ = π these are 420°, 300° and 60°, and the first-order sensitivity to a detuning f = δ/Ω vanishes. Composite pulses correct systematic errors (constant over the sequence), not random ones, and pulses that correct one error type can worsen another. Gate fidelity, not just state fidelity, should be checked, because some sequences only correct particular input states.",
  analogy: "A golfer who always slices to the right can still land the ball on target by aiming left and then taking a second, compensating shot. Composite pulses aim several 'shots' in different directions so that a consistent bias cancels out.",
  useCases: [
    "Robust single-qubit gates in trapped-ion and NMR systems",
    "Uniform rotations across an ensemble with varying drive strength",
    "Rotations that tolerate laser-intensity or microwave-amplitude drift",
    "Robust state preparation and population transfer",
  ],
  relatedTerms: [
    { slug: "rabi-oscillation", term: "Rabi Oscillation" },
    { slug: "pulse-level-control", term: "Pulse-Level Control" },
    { slug: "dynamical-decoupling", term: "Dynamical Decoupling" },
    { slug: "optimal-control", term: "Optimal Control" },
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "rotation-gate", term: "Rotation Gate" },
  ],
  misconceptions: [
    "Composite pulses do not fix random noise. They cancel errors that are the same for every pulse in the sequence.",
    "A composite pulse is not automatically better. It takes several times longer, so decoherence during the extra time can outweigh the gain for small errors.",
    "Correcting one error type does not correct all. BB1 tolerates amplitude errors; CORPSE tolerates detuning; neither is designed for both.",
    "A sequence that works for |0⟩ may fail for other inputs. Some classic sequences are only state-to-state robust, not full-gate robust.",
  ],
  comparison: [
    "Composite pulses versus optimal control: composite pulses are short analytic sequences with known robustness; optimal control finds numerical pulse shapes for any target and error model.",
    "Composite pulses versus calibration: calibration removes the average error; composite pulses reduce sensitivity to whatever error remains or drifts.",
    "Composite pulses versus dynamical decoupling: both use sequences of rotations; DD protects an idle qubit from noise, composite pulses make a gate robust to control errors.",
    "BB1 versus CORPSE: BB1 targets amplitude error and is 5 times longer for a π pulse; CORPSE targets detuning and is about 4.3 times longer.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "BB1 phases for θ = π", value: "φ₁ = arccos(−1/4) ≈ 104.5°, φ₂ = 3φ₁" },
    { label: "CORPSE for θ = π", value: "420°ₓ 300°₋ₓ 60°ₓ" },
    { label: "Corrects", value: "Systematic errors only" },
    { label: "Cost", value: "4–5× longer than a plain π pulse" },
  ],
  article: [
    {
      h: "How errors cancel",
      p: [
        "With an amplitude error, every rotation is too large by the same fraction. A sequence of rotations about different axes leaves an error term for each pulse, and those terms point in different directions in the space of rotations. BB1 chooses the phases φ₁ and φ₂ so that the error terms of the π, 2π and π pulses add to exactly cancel the error term of the main θ pulse, to first and second order. What remains is third order in ε, so the infidelity scales as ε⁶ instead of ε².",
        "Detuning errors behave differently. A frequency offset tilts the rotation axis out of the equatorial plane by an angle that depends on δ/Ω, and the tilt matters more for longer rotations. CORPSE combines a long rotation, an even longer reversed rotation and a short final one, so that the tilts' effects cancel to first order. The total rotation angle is 13π/3 instead of π, so the sequence takes about 4.3 times as long.",
      ],
      formula: [
        "BB1(θ) = θ₀ · π_{φ₁} · 2π_{φ₂} · π_{φ₁},   φ₁ = arccos(−θ/4π),  φ₂ = 3φ₁",
        "Plain π pulse infidelity ≈ (πε/2)²",
        "CORPSE(π) = 420°ₓ · 300°₋ₓ · 60°ₓ",
        "Detuning: f = δ/Ω",
      ],
    },
    {
      h: "Gate infidelity of a π pulse with systematic errors",
      table: {
        head: ["Error", "Plain pulse", "Composite pulse"],
        rows: [
          ["Amplitude ε = 1%", "2.5 × 10⁻⁴", "BB1: 9 × 10⁻¹²"],
          ["Amplitude ε = 5%", "6.2 × 10⁻³", "BB1: 1.5 × 10⁻⁷"],
          ["Amplitude ε = 10%", "2.5 × 10⁻²", "BB1: 9.2 × 10⁻⁶"],
          ["Detuning f = 0.05", "2.5 × 10⁻³", "CORPSE: 1.9 × 10⁻⁷"],
          ["Detuning f = 0.1", "1.0 × 10⁻²", "CORPSE: 1.0 × 10⁻⁵"],
          ["Detuning f = 0.2", "3.9 × 10⁻²", "CORPSE: 6.0 × 10⁻⁴"],
        ],
        caption: "Gate (not state) infidelities computed in NumPy with ideal instantaneous phase changes and no decoherence.",
      },
    },
  ],
  workedExamples: [
    {
      title: "BB1 against a 5% amplitude error",
      setup: "A π pulse over-rotates by 5%. Compare the gate infidelity of the plain pulse with BB1(π), where every pulse in the sequence carries the same 5% error.",
      steps: [
        "Plain: infidelity 6.2 × 10⁻³ (≈ sin²(0.05π/2))",
        "BB1 phases: φ₁ = arccos(−1/4) = 104.5°, φ₂ = 313.4°",
        "BB1 infidelity: 1.5 × 10⁻⁷",
        "Improvement: about 40,000 times",
      ],
      result: "A sloppy calibration becomes an excellent gate. This is why BB1 is popular where the drive amplitude varies, for example across a laser beam illuminating several ions.",
    },
    {
      title: "CORPSE against a frequency offset",
      setup: "The drive is detuned by f = δ/Ω = 0.1 from the qubit. Compare a plain π pulse with CORPSE (420° along x, 300° along −x, 60° along x).",
      steps: [
        "Plain π pulse: gate infidelity 1.0 × 10⁻²",
        "CORPSE: 1.0 × 10⁻⁵",
        "At f = 0.2 CORPSE still gives 6.0 × 10⁻⁴, against 3.9 × 10⁻² for the plain pulse",
      ],
      result: "A thousand-fold improvement at f = 0.1. Detuning tolerance matters for qubits whose frequency drifts or varies across an ensemble, such as spin qubits or NV centres.",
    },
    {
      title: "When the extra time is not worth it",
      setup: "A plain π pulse takes 20 ns and has a residual amplitude error of 1% (infidelity 2.5 × 10⁻⁴). BB1 takes 100 ns. The qubit has T2 = 50 µs. Estimate the extra dephasing error from the longer pulse.",
      steps: [
        "Extra time: 80 ns",
        "Extra dephasing error ≈ (1 − e^{−t/T₂})/2 = (1 − e^{−0.08/50})/2 ≈ 8 × 10⁻⁴",
        "That is larger than the 2.5 × 10⁻⁴ error BB1 removes",
      ],
      result: "For well-calibrated, short-coherence qubits a composite pulse can make things worse. The trade-off flips when systematic errors are large (several percent) or coherence is long, as in trapped ions.",
    },
    {
      title: "A state-robust but not gate-robust sequence",
      setup: "The sequence 90°ₓ 180°ᵧ 90°ₓ with a 5% amplitude error is used to flip |0⟩ to |1⟩. Compare the |1⟩ population with a plain 180°ₓ pulse.",
      steps: [
        "Plain pulse: P(1) = 0.99384",
        "90–180–90 sequence: P(1) = 0.99996",
        "Starting from other states, the sequence does not perform a robust π rotation: it was designed for population inversion from |0⟩",
      ],
      result: "Classic NMR sequences were often designed for one starting state. For quantum gates, robustness must hold for every input, which is why BB1-type sequences, checked by gate fidelity, are preferred.",
    },
  ],
  practice: [
    { q: "Which error does BB1 correct?", a: "Amplitude (pulse-length) errors." },
    { q: "Which error does CORPSE correct?", a: "Detuning (frequency offset) errors." },
    { q: "BB1 φ₁ for θ = π/2?", a: "arccos(−1/8) ≈ 97.2°." },
    { q: "How does BB1 infidelity scale with ε?", a: "As ε⁶ (rotation error O(ε³))." },
    { q: "Total rotation in CORPSE for a π pulse?", a: "780°, that is 13π/3." },
    { q: "Do composite pulses help against random, shot-to-shot noise?", a: "Only for noise that is constant during one sequence; fast random noise is not cancelled." },
  ],
  tryIt: [
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Trapped Ion Lab", href: "/trapped-ion-lab" },
    { label: "Dictionary: Rabi oscillation", href: "/dictionary/rabi-oscillation" },
    { label: "Dictionary: pulse-level control", href: "/dictionary/pulse-level-control" },
  ],
  sources: [
    { label: "H. K. Cummins, G. Llewellyn and J. A. Jones, “Tackling systematic errors in quantum logic gates with composite rotations”, arXiv:quant-ph/0208092 (DOI 10.1103/PhysRevA.67.042308)", note: "Opened 13 Dec 2026. Section V, Eqs. (24)–(25): Wimperis's BB1 corrects pulse-length errors with 180°_φ₁ 360°_φ₂ 180°_φ₁, φ₂ = 3φ₁ and φ₁ = arccos(−θ/4π), removing error terms below sixth order; Section III: CORPSE (for 180°, pulses of 420°, 300° and 60°) removes the first-order off-resonance error.", href: "https://arxiv.org/abs/quant-ph/0208092" },
    { label: "QuantumAtlas worked-example check", note: "Gate fidelities of plain, BB1 and CORPSE pulses computed in NumPy on 9 December 2026." },
  ],
};
