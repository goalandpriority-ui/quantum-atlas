import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const rabiOscillation: DictionaryTerm = {
  slug: "rabi-oscillation",
  term: "Rabi Oscillation",
  shortDefinition: "The periodic swapping of population between two quantum levels under a steady drive near their transition frequency; it is how single-qubit gates are made and how their pulse amplitudes are calibrated.",
  category: "Core Principles",
  definition: "Shine a resonant drive (microwave, laser or radio-frequency field) on a two-level system that starts in |0⟩, and the probability of finding it in |1⟩ rises, reaches 1, falls back to 0 and repeats. These are Rabi oscillations, named after I. I. Rabi's molecular-beam magnetic resonance work in the 1930s. In a quantum computer every single-qubit rotation is a piece of a Rabi oscillation: a pulse that completes half a cycle is a π pulse (an X gate), a quarter cycle is a π/2 pulse. The oscillation frequency is proportional to the drive amplitude, so measuring Rabi oscillations is the first step in calibrating any qubit. If the drive is off resonance, the oscillation is faster but never reaches full population transfer.",
  technicalDefinition: "In the frame rotating at the drive frequency, with the rotating-wave approximation, a qubit driven with Rabi frequency Ω and detuning Δ has H = (ħ/2)(ΔZ + ΩX). Starting from |0⟩, P₁(t) = (Ω²/Ω′²) sin²(Ω′t/2), with the generalised Rabi frequency Ω′ = √(Ω² + Δ²). On resonance (Δ = 0), P₁(t) = sin²(Ωt/2); a pulse of area θ = ∫Ω dt rotates the Bloch vector by θ about an axis in the equatorial plane set by the drive phase. Ω is proportional to the drive field amplitude and the transition dipole (or coupling) element. With decoherence, the oscillation decays towards P₁ = ½ with a characteristic time set by T1, T2 and drive noise.",
  analogy: "Push a child on a swing exactly in time with its natural rhythm and the swing goes higher and higher, then (if the pushes continue at a fixed phase) the energy flows back to you. Push a little out of rhythm and the swing never gets as high, but the back-and-forth happens faster. A Rabi oscillation is the quantum version, where “height” is the probability of being in the excited state.",
  useCases: [
    "Calibrating π and π/2 pulse amplitudes or durations",
    "Implementing single-qubit gates on every hardware platform",
    "Measuring a qubit's frequency via detuning dependence (Rabi spectroscopy)",
    "Characterising drive noise and decoherence under driving",
  ],
  relatedTerms: [
    { slug: "rotation-gate", term: "Rotation Gate" },
    { slug: "pulse-level-control", term: "Pulse-Level Control" },
    { slug: "ramsey-interferometry", term: "Ramsey Interferometry" },
    { slug: "bloch-sphere", term: "Bloch Sphere" },
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "transmon", term: "Transmon" },
  ],
  misconceptions: [
    "Rabi oscillations are not the qubit's own frequency. The qubit precesses at GHz; the Rabi frequency is set by the drive strength and is usually MHz.",
    "A stronger drive is not always better. Very fast pulses on a transmon start to excite the |2⟩ level, which is why DRAG and other shaped pulses exist.",
    "Off-resonant driving does not just slow things down; it speeds up the oscillation and reduces its amplitude.",
  ],
  comparison: [
    "Rabi versus Ramsey: Rabi drives continuously and measures population versus pulse length or amplitude; Ramsey uses two short pulses separated by free evolution and measures phase.",
    "Rabi frequency versus Larmor frequency: the Larmor (qubit) frequency is the energy splitting; the Rabi frequency is the rate of rotation induced by the drive.",
    "Rabi oscillation versus adiabatic passage: a Rabi π pulse needs the right area; adiabatic rapid passage sweeps the detuning slowly and is robust to amplitude errors.",
    "Rabi oscillations versus Rabi splitting: vacuum Rabi splitting is the energy splitting of a qubit strongly coupled to a cavity, related but not the same experiment.",
    "Rabi oscillation versus Rabi model: the Rabi model is the Hamiltonian of a two-level system coupled to a quantised oscillator, including terms the rotating-wave approximation drops; Rabi oscillations are the dynamics under a classical drive.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Resonant population", value: "P₁(t) = sin²(Ωt/2)" },
    { label: "Detuned", value: "P₁ = (Ω²/Ω′²) sin²(Ω′t/2), Ω′ = √(Ω² + Δ²)" },
    { label: "π pulse length", value: "t_π = π/Ω = 1/(2f_R)" },
    { label: "Scaling", value: "Ω ∝ drive amplitude" },
  ],
  article: [
    {
      h: "From drive to rotation",
      p: [
        "In the rotating frame, a resonant drive looks like a static field along an axis in the equatorial plane of the Bloch sphere. The Bloch vector precesses about that axis at the Rabi frequency, tracing a great circle from the north pole through the equator to the south pole and back. The phase of the drive chooses the axis (X or Y), the area of the pulse chooses the angle. This is why a single microwave or laser source, with controlled amplitude and phase, is enough to implement any single-qubit rotation.",
        "When the drive is detuned by Δ, the effective field tilts out of the equatorial plane. The Bloch vector precesses about the tilted axis at Ω′ = √(Ω² + Δ²), which means faster but on a smaller circle that never reaches the south pole. Scanning the detuning and recording the maximum population gives a Lorentzian-shaped Rabi spectrum centred on the qubit frequency.",
      ],
      formula: [
        "H = (ħ/2)(Δ Z + Ω X)",
        "P₁(t) = (Ω²/(Ω² + Δ²)) sin²(√(Ω² + Δ²) t / 2)",
        "θ = ∫ Ω(t) dt  (pulse area)",
      ],
    },
  ],
  workedExamples: [
    {
      title: "π-pulse length from the Rabi frequency",
      setup: "A transmon is driven on resonance with Rabi frequency Ω/2π = 25 MHz. Find the π-pulse and π/2-pulse lengths. What if the amplitude is reduced by a factor √2?",
      steps: [
        "t_π = 1/(2 × 25 MHz) = 20 ns; t_π/2 = 10 ns",
        "Ω ∝ amplitude, so dividing the amplitude by √2 gives Ω/2π = 17.7 MHz",
        "New t_π = 20 × √2 = 28.3 ns",
      ],
      result: "Gate time and drive amplitude trade off linearly. Shorter gates reduce decoherence during the gate but increase leakage and crosstalk, so practical choices sit in the tens-of-nanoseconds range.",
    },
    {
      title: "A detuned drive",
      setup: "Drive with Ω/2π = 10 MHz but with a detuning Δ/2π = 5 MHz because of a miscalibrated qubit frequency. Find the generalised Rabi frequency, the maximum excited population and when it occurs.",
      steps: [
        "Ω′/2π = √(10² + 5²) = 11.18 MHz",
        "Maximum P₁ = Ω²/Ω′² = 100/125 = 0.80",
        "First maximum at t = 1/(2 × 11.18 MHz) = 44.7 ns, instead of 50 ns on resonance",
      ],
      result: "A frequency error of half the Rabi frequency caps the X gate at 80% transfer. This is why the qubit frequency is calibrated (by Ramsey) before the pulse amplitude.",
    },
    {
      title: "Amplifying a small amplitude error",
      setup: "A π pulse is 2% too strong. Find P₁ after 1, 11 and 25 consecutive pulses, starting in |0⟩.",
      steps: [
        "Rotation after N pulses: N × π × 1.02",
        "N = 1: P₁ = sin²(1.02π/2) = 0.9990",
        "N = 11: P₁ = sin²(11 × 1.02π/2) = 0.885",
        "N = 25: total extra rotation 25 × 0.02π = 0.5π, P₁ = 0.500",
      ],
      result: "A 2% error is nearly invisible in one pulse (0.1% population error) but obvious after 25. Calibration routines repeat pulses to amplify errors like this, then adjust the amplitude until the long sequence lands where it should.",
    },
    {
      title: "Reading a decaying Rabi curve",
      setup: "A Rabi experiment shows P₁(t) = ½[1 − e^{−t/τ} cos(Ωt)] with Ω/2π = 5 MHz and τ = 4 µs. How many full oscillations are visible before the contrast falls to 1/e, and what is the error of a single π pulse from this decay alone?",
      steps: [
        "Oscillation period: 1/5 MHz = 200 ns",
        "Oscillations within τ: 4 µs / 200 ns = 20",
        "π pulse = 100 ns: contrast factor e^{−0.1/4} = 0.975, so P₁ = ½(1 + 0.975) = 0.988",
      ],
      result: "About 1.2% error per π pulse from this decay. Rabi decay mixes T1, T2 and drive-amplitude noise, so it is used as a quick health check rather than a precise noise measurement.",
    },
  ],
  practice: [
    { q: "Rabi frequency 50 MHz: π-pulse length?", a: "10 ns." },
    { q: "Ω = Δ: maximum excited population?", a: "½." },
    { q: "What gate does a resonant π pulse about X implement?", a: "X, up to a global phase." },
    { q: "Doubling drive amplitude changes the Rabi frequency how?", a: "It doubles it." },
    { q: "Why calibrate frequency before amplitude?", a: "Detuning reduces transfer and changes the apparent Rabi frequency." },
    { q: "Generalised Rabi frequency for Ω/2π = 6 MHz and Δ/2π = 8 MHz?", a: "10 MHz." },
    {"q": "Starting in |0⟩, what is P₁ after a π/2 pulse?", "a": "½."},
  ],
  tryIt: [
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Lesson: spin and Stern–Gerlach", href: "/learn/spin-and-stern-gerlach" },
    { label: "Dictionary: pulse-level control", href: "/dictionary/pulse-level-control" },
  ],
  sources: [
    { label: "D. C. McKay, C. J. Wood, S. Sheldon, J. M. Chow and J. M. Gambetta, “Efficient Z-gates for quantum computing”, arXiv:1612.00858 (Physical Review A 96, 022330, 2017)", note: "Opened 11 Dec 2026. On superconducting qubits, zero-duration virtual Z gates set by the microwave drive phase, combined with two X(π/2) pulses, give any single-qubit gate.", href: "https://arxiv.org/abs/1612.00858" },
    { label: "D. Leibfried, R. Blatt, C. Monroe and D. Wineland, “Quantum dynamics of single trapped ions”, Reviews of Modern Physics 75, 281 (2003), NIST copy", note: "Opened 13 Dec 2026. Sec. III.B.1 defines the Lamb–Dicke parameter η = k x₀ with x₀ = √(ħ/2mν), the ground-state extent of the ion's motion; Sec. III.B.3 states the Lamb–Dicke condition that η times the rms of (a + a†) stays much less than 1.", href: "https://www.nist.gov/document/rmp1pdf" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
