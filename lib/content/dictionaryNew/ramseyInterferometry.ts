import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const ramseyInterferometry: DictionaryTerm = {
  slug: "ramsey-interferometry",
  term: "Ramsey Interferometry",
  shortDefinition: "A measurement scheme that uses two π/2 pulses separated by a period of free evolution to convert an accumulated phase into a population difference; it underlies atomic clocks, qubit frequency calibration, T2* measurement and many quantum sensors.",
  category: "Core Principles",
  definition: "Ramsey's method, developed by Norman Ramsey around 1950 for molecular beams, splits a measurement into three steps. A first π/2 pulse puts the system into an equal superposition. The system then evolves freely for a time T, during which any difference between its frequency and the drive's frequency builds up a relative phase. A second π/2 pulse turns that phase into a measurable population. Scanning T or the drive frequency produces interference fringes, Ramsey fringes. Because the phase grows with T, long free evolution gives very fine frequency resolution, which is why caesium and optical clocks use the method. On qubits, the same experiment calibrates the qubit frequency and measures T2*, the time over which fringes wash out.",
  technicalDefinition: "In the rotating frame of the drive, a qubit with detuning Δ = ω_q − ω_d acquires phase φ = ΔT during free evolution. The sequence R_x(π/2) – free evolution – R_x(π/2) gives P₀ = (1 + cos φ)/2 (sign conventions vary). With dephasing, P₀(T) = ½[1 + C(T) cos(ΔT + φ₀)], where C(T) is the coherence envelope: exponential e^{−T/T2*} for white frequency noise, Gaussian for quasi-static noise. The fringe width in frequency is about 1/(2T). With N independent repetitions, the frequency uncertainty at best phase sensitivity is δω ≈ 1/(C T √N). The second pulse's phase can be stepped instead of T to read out φ directly.",
  analogy: "Two runners start together, one on each of two identical tracks. After running for a while they are told to stop and compare positions. A tiny difference in speed shows up as a gap, and the longer they run, the bigger the gap. Ramsey's first pulse starts the race, free evolution is the run, and the second pulse compares positions.",
  useCases: [
    "Atomic clocks and the SI definition of the second",
    "Calibrating qubit frequencies",
    "Measuring T2* and characterising frequency noise",
    "Magnetometry and electrometry with NV centres, ions and atoms",
  ],
  relatedTerms: [
    { slug: "rabi-oscillation", term: "Rabi Oscillation" },
    { slug: "spin-echo", term: "Spin Echo" },
    { slug: "quantum-sensing", term: "Quantum Sensing" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "quantum-interference", term: "Quantum Interference" },
  ],
  misconceptions: [
    "Ramsey fringes do not measure T2. They measure T2*, which includes slow frequency drifts that a spin echo would remove.",
    "A longer free-evolution time does not always help. Once T approaches T2*, contrast drops and sensitivity gets worse.",
    "The fringe frequency is not the qubit frequency. It is the detuning between qubit and drive.",
  ],
  comparison: [
    "Ramsey versus Rabi: Rabi spectroscopy keeps the drive on, so its linewidth is limited by the pulse length and power; Ramsey separates the pulses, so the linewidth is set by the free time T.",
    "Ramsey versus spin echo: a spin echo adds a π pulse in the middle, cancelling static detuning; it measures T2 but loses sensitivity to a static signal.",
    "Ramsey versus Mach–Zehnder interferometer: the same structure, beam splitter – phase – beam splitter, with π/2 pulses as beam splitters.",
    "Single-qubit Ramsey versus GHZ Ramsey: with an n-qubit GHZ state the phase grows n times faster, giving Heisenberg-limited sensitivity but n times faster dephasing.",
    "Ramsey versus Rabi spectroscopy linewidth: for the same total time, Ramsey's central fringe is narrower (about 1/(2T)) than the Rabi resonance, which is why clocks use separated pulses.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Sequence", value: "π/2 — free evolution T — π/2 — measure" },
    { label: "Signal", value: "P₀ = ½[1 + C(T) cos(ΔT)]" },
    { label: "Fringe width", value: "≈ 1/(2T) in frequency" },
    { label: "Measures", value: "Detuning Δ and T2*" },
  ],
  article: [
    {
      h: "How the phase becomes a population",
      p: [
        "After the first π/2 pulse, the Bloch vector points along the equator. During free evolution in the rotating frame, it rotates around Z by the angle ΔT. The second π/2 pulse rotates the equator back onto the Z axis, so the angle the vector has turned becomes its height: in phase with the first pulse it goes to one pole, a quarter turn ahead it lands on the equator (P = ½), and so on. Ramsey is therefore an interferometer in which the two π/2 pulses play the role of beam splitters and the free evolution is the path difference.",
        "Sensitivity is highest where the fringe is steepest, at P = ½, and the steepness grows with T. That is the core reason long coherence times matter so much for clocks and sensors: the attainable phase, and hence frequency resolution, scales with how long the superposition survives.",
      ],
      formula: [
        "φ = Δ T",
        "P₀ = ½[1 + C(T) cos φ]",
        "δΔ ≈ 1 / (C T √N)",
        "Fringe spacing in detuning: 1/T (in Hz)",
      ],
    },
    {
      h: "Ramsey uses in practice",
      table: {
        head: ["Application", "What the phase encodes", "Free time"],
        rows: [
          ["Caesium fountain clock", "Detuning from 9,192,631,770 Hz", "About 0.5–1 s (NIST)"],
          ["Qubit frequency calibration", "Drive–qubit detuning", "Up to a few T2*"],
          ["NV magnetometry", "Zeeman shift from a magnetic field", "Up to T2* (µs)"],
          ["Optical lattice clock", "Laser detuning from an optical transition", "Up to seconds"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Reading detuning and T2* from fringes",
      setup: "A qubit is driven 200 kHz below its frequency, and T2* = 20 µs with exponential decay. Predict P₀ at T = 2.5, 5, 10 and 50 µs.",
      steps: [
        "Fringe period = 1/200 kHz = 5 µs",
        "T = 2.5 µs: half a period, cos = −1, P₀ = ½(1 − e^{−0.125}) = 0.059",
        "T = 5 µs: full period, P₀ = ½(1 + e^{−0.25}) = 0.889",
        "T = 10 µs: P₀ = ½(1 + e^{−0.5}) = 0.803; T = 50 µs: P₀ = 0.541",
      ],
      result: "Fitting such data gives the detuning (from the fringe period) and T2* (from the envelope). A deliberate detuning makes the fit easier; the true qubit frequency is the drive frequency plus the fitted detuning.",
    },
    {
      title: "How finely can Ramsey measure frequency?",
      setup: "Use free time T = 20 µs, full contrast and N = 1,000 repetitions at the steepest point of the fringe.",
      steps: [
        "δω ≈ 1/(T√N) = 1/(20 × 10⁻⁶ × 31.6) = 1,581 rad/s",
        "In hertz: δf = 1,581 / 2π ≈ 252 Hz",
        "Doubling T halves this; quadrupling N also halves it",
      ],
      result: "A few thousand shots pin a GHz qubit frequency to a few hundred hertz. In practice, decay of contrast before 20 µs and readout errors increase the number of shots needed.",
    },
    {
      title: "Resolution of a caesium clock",
      setup: "The SI second is defined by the caesium hyperfine frequency 9,192,631,770 Hz. If a fountain clock has a Ramsey free time of about 1 s, estimate the fringe width and its fractional size.",
      steps: [
        "Fringe width ≈ 1/(2T) = 0.5 Hz",
        "Fractional width = 0.5 / 9.19 × 10⁹ = 5.4 × 10⁻¹¹",
        "Averaging over many cycles locates the fringe centre far more precisely than its width",
      ],
      result: "A single fringe is about 5 × 10⁻¹¹ wide in fractional terms; averaging over days brings clock uncertainties far below that. Optical clocks gain further by having transition frequencies about 50,000 times higher.",
    },
    {
      title: "Sensing a magnetic field with an NV centre",
      setup: "An NV electron spin shifts by about 28 GHz per tesla. Find the Ramsey phase accumulated in T = 1 µs from a field of 1 µT.",
      steps: [
        "Frequency shift: 28 × 10⁹ Hz/T × 10⁻⁶ T = 28 kHz",
        "Phase: 2π × 28 × 10³ × 10⁻⁶ = 0.176 rad",
        "Population change near the steepest point: about ½ × 0.176 = 0.088",
      ],
      result: "A microtesla field produces a clearly measurable 9% population change in one microsecond. Weaker fields need longer T, limited by T2*, or many repetitions.",
    },
  ],
  practice: [
    { q: "Ramsey fringes at detuning 1 MHz: period in time?", a: "1 µs." },
    { q: "What does a Ramsey experiment's envelope decay measure?", a: "T2*." },
    { q: "Where on the fringe is phase sensitivity highest?", a: "At P = ½, where the slope is steepest." },
    { q: "Which pulse turns phase into population?", a: "The second π/2 pulse." },
    { q: "Effect of doubling free time on frequency resolution (ignoring decay)?", a: "It halves the uncertainty." },
    { q: "What does adding a π pulse in the middle turn Ramsey into?", a: "A Hahn spin echo." },
    {"q": "Fringe width of a Ramsey experiment with T = 10 µs?", "a": "About 50 kHz."},
    {"q": "Why does a GHZ state of n qubits make Ramsey fringes n times faster?", "a": "The phase between |0…0⟩ and |1…1⟩ accumulates n times the single-qubit detuning."},
    {"q": "Phase accumulated by a 50 kHz detuning in 4 µs?", "a": "2π × 0.2 ≈ 1.26 rad."},
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Dictionary: quantum sensing", href: "/dictionary/quantum-sensing" },
  ],
  sources: [
    { label: "N. F. Ramsey, “A molecular beam resonance method with separated oscillating fields”, Physical Review 78, 695 (1950)", note: "Opened 13 Dec 2026. Abstract page: oscillating fields at the entry and exit of the region give resonance lines about 0.6 times as wide as the single-field method and less sensitive to field inhomogeneity.", href: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.78.695" },
    { label: "BIPM, “SI base unit: second”", note: "Opened 13 Dec 2026. The second is defined by fixing the caesium-133 ground-state hyperfine frequency Δν_Cs at exactly 9 192 631 770 Hz.", href: "https://www.bipm.org/en/si-base-units/second" },
    { label: "NIST, “Cesium fountain atomic clocks”", note: "Opened 13 Dec 2026. The round trip up and down through the microwave cavity takes about half a second, giving an observation time of about one second, limited by gravity.", href: "https://www.nist.gov/pml/time-and-frequency-division/time-realization/cesium-fountain-atomic-clocks" },
    { label: "C. L. Degen, F. Reinhard and P. Cappellaro, “Quantum sensing”, arXiv:1611.02427 (Reviews of Modern Physics 89, 035002, 2017)", note: "Opened 13 Dec 2026. Review of quantum sensing principles and platforms, naming spin qubits, trapped ions and flux qubits as the most common.", href: "https://arxiv.org/abs/1611.02427" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
