import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumSensing: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "Measuring with quantum states",
      p: [
        "Quantum sensing uses a quantum system as a probe for a physical quantity: a magnetic or electric field, time, rotation, gravity or temperature. The quantity shifts the energy levels of the probe, which shows up as a phase that accumulates while the probe sits in a superposition. Reading out the phase gives the value. Atomic clocks, SQUID magnetometers and MRI were early examples; newer sensors use NV centres in diamond, cold atoms, trapped ions and squeezed light.",
        "Sensing is often grouped into three tiers: devices that simply use quantised energy levels (such as atomic clocks), devices that use superposition and coherence (Ramsey interferometry), and devices that use entanglement or squeezing to beat the limit set by independent probes.",
      ],
    },
    {
      h: "The basic Ramsey protocol",
      list: [
        "Prepare the probe in |0⟩ and apply a π/2 pulse (a Hadamard-like gate) to make (|0⟩ + |1⟩)/√2.",
        "Let it evolve for time t. A field that shifts the energy splitting by ħω adds a relative phase φ = ωt.",
        "Apply a second π/2 pulse and measure. The probability of 0 is (1 + cos φ)/2, so the counts reveal φ.",
        "Repeat many times, or use many probes, to average down the statistical noise.",
      ],
    },
    {
      h: "Standard quantum limit and Heisenberg limit",
      p: [
        "With N independent probes, the phase uncertainty falls as 1/√N: the standard quantum limit (SQL), set by projection noise. If the N probes are entangled, for example in a GHZ state, the phase accumulates N times faster and the uncertainty can fall as 1/N, the Heisenberg limit. Squeezed states give gains between the two. In practice, entangled states are more fragile: decoherence often removes most of the advantage, and real sensors are usually limited by technical noise rather than by quantum limits.",
      ],
      formula: [
        "SQL:  Δφ ≈ 1/√N",
        "Heisenberg limit:  Δφ ≈ 1/N",
        "magnetic field from phase:  B = φ / (γ t)",
      ],
    },
    {
      h: "Main sensor platforms",
      table: {
        head: ["Platform", "Measures", "Strength"],
        rows: [
          ["NV centres in diamond", "Magnetic fields, temperature, strain", "Works at room temperature; nanometre resolution"],
          ["Atomic vapour cells", "Magnetic fields", "Very high sensitivity without cryogenics"],
          ["Cold-atom interferometers", "Gravity, acceleration, rotation", "Absolute measurements, navigation without GPS"],
          ["Optical atomic clocks", "Time and frequency", "Most precise measurements made"],
          ["SQUIDs", "Magnetic flux", "Long-established; need cryogenic cooling"],
          ["Squeezed light", "Displacement", "Used in gravitational-wave detectors"],
        ],
      },
    },
    {
      h: "Uses",
      p: [
        "Medical imaging of heart and brain signals with magnetometers; mapping underground structures with gravimeters; navigation without satellite signals using atom-based accelerometers and gyroscopes; studying magnetism in materials at the nanoscale with NV centres; and redefining time standards with optical clocks. Gravitational-wave observatories such as LIGO inject squeezed light to lower quantum noise (cited from memory). Many of these are closer to deployment than quantum computing, because they need only one or a few well-controlled qubits.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "SQL versus Heisenberg limit",
      setup: "N = 10⁶ probes, ideal conditions.",
      steps: [
        "SQL: Δφ = 1/√10⁶ = 10⁻³ rad",
        "Heisenberg limit: Δφ = 1/10⁶ = 10⁻⁶ rad",
      ],
      result: "Entanglement could, in principle, improve precision by a factor of 1,000 for the same number of probes.",
    },
    {
      title: "From phase to magnetic field with an NV centre",
      setup: "An NV centre's electron spin has gyromagnetic ratio γ ≈ 2π × 28 GHz/T. Sensing time t = 1 ms. Phase resolution 1 mrad.",
      steps: [
        "γ t = 2π × 2.8 × 10¹⁰ × 10⁻³ ≈ 1.76 × 10⁸ rad/T",
        "B = 10⁻³ / 1.76 × 10⁸ ≈ 5.7 × 10⁻¹² T",
        "≈ 0.0057 nT",
      ],
      result: "Longer coherence lets the phase build up longer, which is why coherence time is the key figure for a sensing qubit.",
    },
    {
      title: "Reading the Ramsey fringe",
      setup: "After a Ramsey sequence, P(0) = (1 + cos φ)/2. 1,000 repetitions give 750 zeros.",
      steps: [
        "P(0) ≈ 0.75",
        "cos φ = 2 × 0.75 − 1 = 0.5",
        "φ = π/3 ≈ 1.047 rad (up to the sign of φ)",
      ],
      result: "Sensitivity is highest where the fringe is steepest, near φ = π/2, so sensors are biased to work there.",
    },
    {
      title: "When entanglement does not help",
      setup: "A GHZ state of N probes dephases N times faster than a single probe. Each probe has coherence time T.",
      steps: [
        "GHZ state: phase gains N times faster, but coherence lasts about T/N",
        "Over a fixed total time, the two effects roughly cancel",
      ],
      result: "Under uncorrelated dephasing the gain over the SQL shrinks to a constant factor. Getting Heisenberg scaling in practice needs error correction or very low noise.",
    },
  ],
  practice: [
    { q: "What is the standard quantum limit for N independent probes?", a: "Δφ ≈ 1/√N." },
    { q: "Which state is often used to reach the Heisenberg limit?", a: "A GHZ state (or other entangled states such as squeezed states)." },
    { q: "Why does coherence time matter for sensing?", a: "The signal phase grows with time, so longer coherence means more phase per measurement." },
    { q: "In a Ramsey measurement, P(0) = 0.5. What is cos φ?", a: "0." },
    { q: "Name a quantum sensor that works at room temperature.", a: "An NV centre in diamond (or an atomic vapour magnetometer)." },
  ],
  tryIt: [
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Quantum sensing precision calculator", href: "/calculators/quantum-sensing-precision-calculator" },
    { label: "Dictionary: nitrogen-vacancy center", href: "/dictionary/nitrogen-vacancy-center" },
    { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
  ],
  sources: [
    { label: "C. L. Degen, F. Reinhard and P. Cappellaro, “Quantum sensing,” Reviews of Modern Physics (2017)", note: "Review and three-tier definition. Cited from memory." },
    { label: "V. Giovannetti, S. Lloyd and L. Maccone, “Quantum-enhanced measurements: beating the standard quantum limit” (2004)", note: "Cited from memory." },
    { label: "N. F. Ramsey, “A molecular beam resonance method with separated oscillating fields” (1950)", note: "Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
