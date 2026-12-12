import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const pulseLevelControl: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Below the gate abstraction",
      p: [
        "Every quantum gate is ultimately a shaped analogue signal: a microwave pulse for superconducting and spin qubits, a laser pulse for ions and neutral atoms. Pulse-level control means working with those signals directly, choosing their amplitude, duration, frequency, phase and envelope, rather than with named gates. Hardware teams always work at this level to calibrate gates. Some cloud platforms have offered pulse access to users for research into custom gates, faster operations and characterisation; IBM's Qiskit SDK deprecated its pulse module in version 1.3 and removed it in version 2.0.",
      ],
    },
    {
      h: "Rotation angle comes from pulse area",
      p: [
        "For a qubit driven on resonance, the rotation angle is the time integral of the Rabi frequency Ω(t), which is proportional to the drive amplitude. A π pulse (an X gate) needs area π; a π/2 pulse needs half. Shorter pulses need higher amplitude, which on weakly anharmonic qubits such as transmons excites unwanted levels. Pulse design is a balance between speed (less decoherence during the gate) and selectivity (less leakage and crosstalk).",
      ],
      formula: [
        "θ = ∫ Ω(t) dt",
        "square pulse:  θ = Ω t,   π pulse:  t = π/Ω = 1/(2 f_Rabi)",
        "Gaussian envelope of peak A and width σ:  area = A σ √(2π)",
      ],
    },
    {
      h: "Common pulse techniques",
      table: {
        head: ["Technique", "Purpose"],
        rows: [
          ["Gaussian and cosine envelopes", "Smooth edges reduce spectral spread and leakage"],
          ["DRAG", "Adds a derivative component on the other quadrature to cancel leakage to |2⟩ and phase errors"],
          ["Cross-resonance", "Drives one transmon at its neighbour's frequency to create a two-qubit interaction"],
          ["Composite pulses", "Sequences that cancel amplitude or frequency errors to first or higher order"],
          ["Optimal control (GRAPE, CRAB)", "Numerical optimisation of the whole pulse shape for a target gate"],
          ["Pulse-efficient gates", "Scale native interactions directly to the needed angle instead of compiling from fixed gates"],
        ],
      },
    },
    {
      h: "Calibration",
      list: [
        "Frequency: spectroscopy and Ramsey fringes find the qubit frequency precisely.",
        "Amplitude: Rabi sweeps find the amplitude giving a π rotation; repeated-pulse sequences amplify small errors so they can be measured.",
        "DRAG coefficient: sequences that are sensitive to phase errors tune the derivative component.",
        "Drift: calibrations are repeated, on many machines several times a day, because qubit frequencies and couplings drift.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Length of a square π pulse",
      setup: "A drive gives a Rabi frequency f = Ω/2π = 25 MHz.",
      steps: [
        "t = 1/(2f) = 1/(50 × 10⁶) s",
        "t = 20 ns",
      ],
      result: "Doubling the amplitude halves the pulse to 10 ns, at the cost of more spectral spread and leakage risk.",
    },
    {
      title: "Peak amplitude of a Gaussian π pulse",
      setup: "A Gaussian envelope with σ = 5 ns must have area π, i.e. A σ √(2π) = π with A in rad/s.",
      steps: [
        "A/2π = 0.5 / (σ √(2π))",
        "= 0.5 / (5 × 10⁻⁹ × 2.507)",
        "≈ 39.9 MHz",
      ],
      result: "The peak Rabi frequency is about 40 MHz, double the square pulse in the previous example even though the Gaussian is wider, because its area is spread over the bell shape.",
    },
    {
      title: "How small amplitude errors add up",
      setup: "A π pulse is miscalibrated by 1% in amplitude, so each pulse over-rotates by 0.01π. Apply the pulse repeatedly to amplify the error.",
      steps: [
        "One pulse: error probability sin²(0.01π/2) ≈ 2.5 × 10⁻⁴",
        "50 pulses: total over-rotation 0.5π, error probability sin²(0.25π) = 0.5",
      ],
      result: "Coherent errors add in angle, so they grow quadratically in probability. That makes them dangerous in long circuits, and also easy to detect with repeated-pulse calibration sequences.",
    },
  ],
  practice: [
    { q: "What sets the rotation angle of a resonant pulse?", a: "Its area: the integral of the Rabi frequency over time." },
    { q: "A Rabi frequency of 50 MHz gives what square π-pulse length?", a: "10 ns." },
    { q: "What does DRAG correct?", a: "Leakage to the |2⟩ state and related phase errors in weakly anharmonic qubits." },
    { q: "Why are calibrations repeated during the day?", a: "Qubit frequencies, amplitudes and couplings drift." },
    { q: "Why do repeated-pulse sequences help calibration?", a: "Small coherent errors add up over many pulses and become measurable." },
  ],
  tryIt: [
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Dictionary: rotation gate", href: "/dictionary/rotation-gate" },
    { label: "Dictionary: leakage error", href: "/dictionary/leakage-error" },
  ],
  sources: [
    { label: "F. Motzoi, J. M. Gambetta, P. Rebentrost and F. K. Wilhelm, “Simple pulses for elimination of leakage in weakly nonlinear qubits”, arXiv:0901.0534 (Physical Review Letters 103, 110501, 2009)", note: "Opened 12 Dec 2026. DRAG: a second control proportional to the time derivative of the first cancels leakage to the third level, cutting the gate error by about an order of magnitude.", href: "https://arxiv.org/abs/0901.0534" },
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section III.B.2 defines Γ1 = 1/T1 and Γ2 = 1/T2 = Γ1/2 + Γφ, explains T2* from Ramsey experiments and T2E from the Hahn echo, and notes T2 can never exceed 2T1; Section III.D.2 covers CPMG sequences; qubits run at dilution-refrigerator temperatures of about 10–20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "N. Earnest, C. Tornow and D. J. Egger, “Pulse-efficient circuit transpilation for quantum applications on cross-resonance-based hardware”, arXiv:2105.01063 (Physical Review Research 3, 043088, 2021)", note: "Opened 12 Dec 2026. Scaled cross-resonance pulses cut errors by up to 50% for RZZ and SU(4) gates and shortened a QAOA schedule by up to 52%.", href: "https://arxiv.org/abs/2105.01063" },
    { label: "IBM Quantum, Qiskit SDK 2.0 release notes", note: "Opened 12 Dec 2026. “Qiskit Pulse has been completely removed in this release, following its deprecation in Qiskit v1.3.”", href: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
