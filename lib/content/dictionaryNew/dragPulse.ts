import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const dragPulse: DictionaryTerm = {
  slug: "drag-pulse",
  term: "DRAG Pulse",
  shortDefinition: "Derivative Removal by Adiabatic Gate: a pulse-shaping method for weakly anharmonic qubits such as transmons, which adds a quadrature component proportional to the derivative of the main pulse to suppress leakage to the |2⟩ level and the phase errors caused by it.",
  category: "Gates & Circuits",
  definition: "A transmon is not a true two-level system. It is a slightly non-linear oscillator whose |1⟩→|2⟩ transition sits only a few hundred megahertz below the |0⟩→|1⟩ transition. A short microwave pulse has a broad frequency spectrum, so part of it can drive the unwanted |1⟩→|2⟩ transition, pushing population out of the qubit (leakage) and shifting the qubit's phase. Making pulses longer narrows their spectrum but wastes coherence. DRAG, introduced by Motzoi, Gambetta, Rebentrost and Wilhelm in 2009, takes another route: alongside the usual in-phase pulse envelope, it plays a second, out-of-phase envelope shaped like the time derivative of the first. This extra component interferes destructively with the leakage path. Together with a small frequency correction, DRAG lets transmon single-qubit gates run in roughly 20–30 ns with errors well below 10⁻³, and it is the default pulse shape in most superconducting-qubit control stacks.",
  technicalDefinition: "In the frame rotating at the qubit frequency, a driven three-level transmon has H = α|2⟩⟨2| + (Ω_x(t)/2)(a + a†) + (Ω_y(t)/2)(i a† − i a), with anharmonicity α (about −2π × 200–350 MHz) and a|n⟩ = √n|n − 1⟩. The |1⟩↔|2⟩ matrix element is √2 times larger than |0⟩↔|1⟩. DRAG sets Ω_y(t) = −β Ω̇_x(t)/α with β of order 1, which to first order in Ω/α cancels the leakage coupling, and adds a detuning δ(t) or a constant frame shift to cancel the AC Stark shift from the |2⟩ level, which otherwise appears as a phase error. In practice β and the detuning are calibrated experimentally, for example by amplifying the error with repeated pulse pairs. DRAG is a first-order analytic solution; numerical optimal control can improve on it for very short gates.",
  analogy: "Pushing a child on a swing next to a second, slightly different swing: push abruptly and you also set the second swing moving. DRAG adds a carefully timed sideways nudge that cancels the push on the second swing, so only the intended swing moves.",
  useCases: [
    "Single-qubit gates on transmon and other weakly anharmonic qubits",
    "Reducing leakage that would otherwise damage error-correction cycles",
    "Shortening gates to save coherence time",
    "Starting point for numerically optimised pulse shapes",
  ],
  relatedTerms: [
    { slug: "transmon", term: "Transmon" },
    { slug: "leakage-error", term: "Leakage Error" },
    { slug: "pulse-level-control", term: "Pulse-Level Control" },
    { slug: "rabi-oscillation", term: "Rabi Oscillation" },
    { slug: "optimal-control", term: "Optimal Control" },
    { slug: "rotating-wave-approximation", term: "Rotating-Wave Approximation" },
  ],
  misconceptions: [
    "DRAG is not only about leakage. For many transmon gates the larger benefit is removing the phase error caused by the |2⟩ level, which needs the detuning or frame correction as well.",
    "The DRAG coefficient is not a universal constant. It depends on the pulse length, the anharmonicity and the conventions of the control electronics, and is calibrated on each qubit.",
    "DRAG does not make pulses arbitrarily short. Once the gate time approaches 1/|α|, higher-order effects dominate and leakage returns.",
    "DRAG is not needed for every qubit type. Qubits with large anharmonicity, such as trapped ions or many spin qubits, do not have a nearby |2⟩ transition to avoid.",
  ],
  comparison: [
    "DRAG versus a plain Gaussian pulse: the Gaussian has only one quadrature; DRAG adds a derivative-shaped quadrature to cancel leakage and phase errors.",
    "DRAG versus longer pulses: longer pulses also reduce leakage but cost coherence; DRAG keeps pulses short.",
    "DRAG versus optimal control: DRAG is a one-parameter analytic correction; optimal control can shape the pulse with many parameters and handle more effects, at the price of harder calibration.",
    "DRAG versus composite pulses: composite pulses cancel amplitude or detuning errors with sequences; DRAG cancels a specific unwanted transition within one pulse.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Introduced", value: "Motzoi, Gambetta, Rebentrost and Wilhelm, 2009" },
    { label: "Extra quadrature", value: "Ω_y = −β Ω̇_x / α" },
    { label: "Problem solved", value: "Leakage to |2⟩ and Stark-shift phase error" },
    { label: "Typical transmon α/2π", value: "−200 to −350 MHz" },
  ],
  article: [
    {
      h: "Why a derivative?",
      p: [
        "A pulse of length T has a spectrum about 1/T wide. For a 20 ns Gaussian that is tens of megahertz, so very little of it reaches the |1⟩→|2⟩ transition 300 MHz away. At 6 ns, a meaningful part does. The leakage amplitude is roughly proportional to the Fourier component of the pulse at the anharmonicity, and the derivative of the envelope, played in the other quadrature, generates exactly the term that cancels this component to first order. Another way to see it is that DRAG is the first step of a transformation that 'dresses' the qubit states to include a little of |2⟩, so the drive is designed for the dressed states rather than the bare ones.",
        "Even when leakage is tiny, the |2⟩ level still pushes the |1⟩ level while the drive is on (an AC Stark shift). That shifts the qubit frequency during the pulse and shows up as a phase error. Virtual Z corrections before and after the pulse cannot remove all of it, because the shift happens during the rotation and tilts its axis. A small detuning of the drive, calibrated together with the DRAG coefficient, does.",
      ],
      formula: [
        "H = α|2⟩⟨2| + (Ω_x/2)(a + a†) + (Ω_y/2)(i a† − i a)",
        "Ω_y(t) = −β Ω̇_x(t) / α",
        "|1⟩↔|2⟩ coupling is √2 × the |0⟩↔|1⟩ coupling",
        "Gate time limit ≈ a few × 1/|α|",
      ],
    },
    {
      h: "Simulated π pulse on a three-level transmon (α/2π = −300 MHz)",
      table: {
        head: ["Gaussian length", "Plain: leakage / qubit error", "DRAG only: leakage / qubit error", "DRAG + detuning: leakage / qubit error"],
        rows: [
          ["20 ns", "1.3 × 10⁻⁵ / 4.5 × 10⁻³", "8 × 10⁻¹¹ / 4.6 × 10⁻³", "5.5 × 10⁻⁷ / 3.2 × 10⁻⁵"],
          ["10 ns", "2.2 × 10⁻⁴ / 1.8 × 10⁻²", "9.9 × 10⁻⁷ / 1.9 × 10⁻²", "3.5 × 10⁻⁵ / 1.6 × 10⁻⁴"],
          ["6 ns", "9.5 × 10⁻³ / 5.5 × 10⁻²", "2.9 × 10⁻⁵ / 5.8 × 10⁻²", "1.7 × 10⁻³ / 2.7 × 10⁻³"],
        ],
        caption: "QuantumAtlas simulation of a three-level model with no decoherence. 'Qubit error' is the gate infidelity in the {|0⟩, |1⟩} block after the best virtual Z corrections. The DRAG + detuning column is the best point found on a coarse grid of β and detuning, minimising total error, so its leakage is not the minimum possible.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Leakage of a plain Gaussian pulse",
      setup: "Simulate a Gaussian π pulse (σ = T/4, truncated at ±2σ) on a three-level transmon with α/2π = −300 MHz for T = 20, 10 and 6 ns. Record the average leakage out of the qubit subspace.",
      steps: [
        "20 ns: leakage 1.3 × 10⁻⁵",
        "10 ns: 2.2 × 10⁻⁴",
        "6 ns: 9.5 × 10⁻³, almost 1%",
      ],
      result: "Leakage rises steeply as the pulse gets shorter, roughly as the pulse spectrum starts to reach the |1⟩→|2⟩ transition. Below about 10 ns a plain pulse is unusable for error correction, where leaked qubits are particularly harmful.",
    },
    {
      title: "Adding the derivative quadrature",
      setup: "Add Ω_y = −β Ω̇_x/α to the same pulses, choosing β to minimise leakage.",
      steps: [
        "Best β on the scanned grid: 1.0 for all three lengths",
        "Leakage at 20 ns: 8 × 10⁻¹¹; at 10 ns: 9.9 × 10⁻⁷; at 6 ns: 2.9 × 10⁻⁵",
        "But the error inside the qubit subspace barely changes: 4.6 × 10⁻³ at 20 ns",
      ],
      result: "The derivative term kills leakage by orders of magnitude, but on its own it leaves a phase error from the Stark shift. Leakage and gate error are different quantities, and a calibration that only watches leakage can miss the larger error.",
    },
    {
      title: "Fixing the phase error with a detuning",
      setup: "Optimise both β and a small drive detuning δ to minimise the total error (leakage plus qubit-subspace infidelity).",
      steps: [
        "20 ns: β ≈ 0.8, δ/2π ≈ 1.6 MHz, total error ≈ 3 × 10⁻⁵ (down from 4.5 × 10⁻³)",
        "10 ns: total ≈ 2 × 10⁻⁴ (down from 1.8 × 10⁻²)",
        "6 ns: total ≈ 4 × 10⁻³ (down from about 6 × 10⁻²)",
      ],
      result: "With both corrections, a 10 ns gate reaches the 10⁻⁴ range in this model, a hundredfold improvement. At 6 ns the first-order fix runs out: the pulse is only about two periods of the anharmonicity, and better shapes need numerical optimal control.",
    },
    {
      title: "A rule of thumb for minimum gate time",
      setup: "With α/2π = −300 MHz, compare the gate times above with 1/|α/2π|.",
      steps: [
        "1/(300 MHz) = 3.3 ns",
        "6 ns ≈ 1.8 × 3.3 ns: the regime where DRAG starts failing",
        "20 ns ≈ 6 × 3.3 ns: comfortably adiabatic, plain pulses already have low leakage",
      ],
      result: "Single-qubit gate times of transmons cluster around 20–40 ns because that is several times 1/|α|, where DRAG works very well and coherence cost is still small. Increasing the anharmonicity would allow faster gates but reduces the charge-noise protection that defines the transmon.",
    },
  ],
  practice: [
    { q: "What does DRAG stand for?", a: "Derivative Removal by Adiabatic Gate." },
    { q: "Which transition causes leakage in a transmon π pulse?", a: "|1⟩ → |2⟩." },
    { q: "How much larger is the |1⟩–|2⟩ matrix element than |0⟩–|1⟩?", a: "√2 times." },
    { q: "What shape does the DRAG quadrature have?", a: "The time derivative of the main envelope." },
    { q: "Why add a detuning as well?", a: "To cancel the Stark-shift phase error that DRAG alone leaves." },
    { q: "1/|α| for α/2π = −250 MHz?", a: "4 ns." },
  ],
  tryIt: [
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Dictionary: leakage error", href: "/dictionary/leakage-error" },
    { label: "Dictionary: transmon", href: "/dictionary/transmon" },
    { label: "Dictionary: pulse-level control", href: "/dictionary/pulse-level-control" },
  ],
  sources: [
    { label: "F. Motzoi, J. M. Gambetta, P. Rebentrost and F. K. Wilhelm, “Simple pulses for elimination of leakage in weakly nonlinear qubits”, arXiv:0901.0534 (Physical Review Letters 103, 110501, 2009)", note: "Opened 12 Dec 2026. DRAG: a second control proportional to the time derivative of the first cancels leakage to the third level, cutting the gate error by about an order of magnitude.", href: "https://arxiv.org/abs/0901.0534" },
    { label: "J. M. Gambetta, F. Motzoi, S. T. Merkel and F. K. Wilhelm, “Analytic control methods for high-fidelity unitary operations in a weakly nonlinear oscillator”, arXiv:1011.1949 (DOI 10.1103/PhysRevA.83.012308)", note: "Opened 13 Dec 2026. Derives families of pulse shapes that suppress leakage out of the qubit subspace, extending DRAG to oscillators with more than one leakage transition.", href: "https://arxiv.org/abs/1011.1949" },
    { label: "QuantumAtlas simulation", note: "Three-level transmon model with Gaussian and DRAG pulses, integrated in NumPy on 9 December 2026. A simulation without decoherence, not device data." },
  ],
};
