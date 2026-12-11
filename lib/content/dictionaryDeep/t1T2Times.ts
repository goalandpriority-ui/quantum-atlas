import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. Example values are round illustrative
// numbers, not figures for a particular device; device figures are on hardware pages.
export const t1T2Times: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "Two numbers, two kinds of loss",
      p: [
        "T1 and T2 are the two standard timescales for how long a qubit keeps its state. T1 measures energy: how long a qubit put in |1⟩ stays there before relaxing to |0⟩. T2 measures phase: how long a superposition keeps a well-defined relative phase. Both are defined by fitting exponential decays, so after one T1 or T2 about 37% (1/e) of the original signal remains, not zero.",
        "The names come from nuclear magnetic resonance, where T1 was the 'longitudinal' relaxation time along the magnetic field and T2 the 'transverse' time perpendicular to it. On the Bloch sphere those are exactly the z direction and the x–y plane.",
      ],
      formula: [
        "P(1, t) = e^(−t/T1)                 (start in |1⟩)",
        "coherence(t) = e^(−t/T2)            (start on the equator)",
        "1/T2 = 1/(2·T1) + 1/Tφ   ⇒   T2 ≤ 2·T1",
      ],
    },
    {
      h: "How each is measured",
      table: {
        head: ["Experiment", "Pulse sequence", "What is fitted", "Gives"],
        rows: [
          ["Inversion recovery", "π pulse (to |1⟩), wait t, measure", "P(1) against t, exponential decay", "T1"],
          ["Ramsey (free induction decay)", "π/2, wait t, π/2, measure", "Oscillating fringe with decaying envelope", "T2* (includes slow drifts)"],
          ["Hahn echo", "π/2, wait t/2, π, wait t/2, π/2, measure", "Decay of the echo amplitude", "T2E (slow drifts refocused)"],
          ["CPMG / dynamical decoupling", "π/2, train of π pulses, π/2", "Decay with many refocusing pulses", "Longer T2 for low-frequency noise"],
        ],
      },
      p: [
        "When a page quotes 'T2' without saying which, it is worth asking. T2* from a Ramsey experiment includes slow frequency fluctuations and is the most pessimistic; echo-based values can be several times longer. For running circuits, the relevant number depends on whether the circuit itself refocuses drift.",
      ],
    },
    {
      h: "Why T2 ≤ 2·T1",
      p: [
        "Energy relaxation destroys phase as well as population: once the qubit has decayed to |0⟩, there is no superposition left to have a phase. Working through the amplitude-damping process shows that relaxation alone makes the coherence decay at half the rate of the population, so it contributes 1/(2T1) to the dephasing rate. Any additional pure dephasing, with its own time Tφ, adds to the rate. So T2 = 2T1 is the best case, reached only when there is no pure dephasing at all.",
      ],
    },
    {
      h: "What T1 and T2 do and do not tell you",
      list: [
        "They set a floor on gate error. A qubit idle for time t has average fidelity about (3 + e^(−t/T1) + 2e^(−t/T2))/6, so a gate cannot be better than this; real gates add control errors.",
        "The useful ratio is coherence time divided by gate time, not the coherence time alone. Trapped ions can have coherence times of seconds or more but gates of tens to hundreds of microseconds; superconducting qubits have coherence of tens to hundreds of microseconds but gates of tens of nanoseconds.",
        "They vary over time. T1 in superconducting qubits fluctuates as defects in materials drift in and out of resonance with the qubit, so a single reported value is a snapshot.",
        "They are per-qubit numbers. A chip's 'median T1' hides the worst qubits, which often limit a circuit.",
        "They do not capture crosstalk, leakage out of the qubit levels, or correlated errors, all of which matter for error correction.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Fit T1 from one data point",
      setup: "In an inversion-recovery experiment, P(1) = 0.61 after a 50 µs wait. Assume a pure exponential with no readout error.",
      steps: [
        "0.61 = e^(−50/T1)",
        "ln 0.61 ≈ −0.494",
        "T1 = −50 / ln 0.61 ≈ 101 µs",
      ],
      result: "Real fits use many delays and include an offset for readout error, but the logic is the same.",
    },
    {
      title: "Separate pure dephasing from relaxation",
      setup: "A qubit has T1 = 100 µs and T2 = 80 µs. What is the pure dephasing time Tφ?",
      steps: [
        "1/Tφ = 1/T2 − 1/(2T1) = 1/80 − 1/200",
        "= 0.0125 − 0.005 = 0.0075 per µs",
        "Tφ ≈ 133 µs",
      ],
      result: "This qubit is limited by both processes about equally. If T2 had been close to 200 µs, pure dephasing would be negligible.",
    },
    {
      title: "The coherence limit on a one-qubit gate",
      setup: "Same qubit (T1 = 100 µs, T2 = 80 µs), gate time 50 ns.",
      steps: [
        "e^(−0.05/100) ≈ 0.99950,  e^(−0.05/80) ≈ 0.99938",
        "F ≈ (3 + 0.99950 + 2 × 0.99938)/6 ≈ 0.99971",
        "Coherence-limited error ≈ 2.9 × 10⁻⁴",
      ],
      result: "If a randomized-benchmarking experiment on this qubit reports an error near 3 × 10⁻⁴, the gate is coherence-limited; a much higher error points to control problems.",
    },
    {
      title: "How many gates fit before half the signal is gone",
      setup: "T2 = 80 µs, and each layer of a circuit takes 300 ns including a two-qubit gate.",
      steps: [
        "Coherence falls to ½ when t = T2·ln 2 ≈ 80 × 0.693 ≈ 55 µs",
        "Layers in 55 µs ≈ 55 / 0.3 ≈ 185",
      ],
      result: "Even ignoring gate errors, only a few hundred layers are possible before the phase information is mostly lost, which is one way to see why long algorithms need error correction.",
    },
  ],
  practice: [
    { q: "After 3·T1, what fraction of an initially excited qubit's population remains in |1⟩?", a: "e^(−3) ≈ 0.050, about 5%." },
    { q: "Is T2 = 2.5·T1 possible?", a: "No, not for a simple two-level qubit; T2 ≤ 2·T1. Such a report usually mixes values from different qubits or times, or misidentifies an echo time." },
    { q: "Why can a Hahn-echo T2 be longer than a Ramsey T2*?", a: "The π pulse in the middle refocuses phase errors from slow, nearly static frequency offsets. Ramsey includes those offsets; echo cancels them." },
    { q: "Qubit A: T2 = 1 s, gate 100 µs. Qubit B: T2 = 100 µs, gate 25 ns. Which fits more gates in T2?", a: "A: 1 s / 100 µs = 10,000. B: 100 µs / 25 ns = 4,000. A fits more, despite the slower gates." },
    { q: "If T1 = 50 µs and there is no pure dephasing, what is T2?", a: "T2 = 2·T1 = 100 µs." },
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab: run inversion recovery, Ramsey and echo", href: "/decoherence-t1-t2-lab" },
    { label: "Pulse Calibration Lab: Rabi, Ramsey and pulse shape", href: "/pulse-calibration-lab" },
    { label: "Coherence and gate error calculator", href: "/calculators/coherence-gate-error-calculator" },
    { label: "Transmon Qubit Lab: where superconducting coherence comes from", href: "/transmon-lab" },
    { label: "Hardware database: published T1 and T2 values with sources", href: "/hardware" },
  ],
  sources: [
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section III.B.2 defines Γ1 = 1/T1 and Γ2 = 1/T2 = Γ1/2 + Γφ, explains T2* from Ramsey experiments and T2E from the Hahn echo, and notes T2 can never exceed 2T1; Section III.D.2 covers CPMG sequences; qubits run at dilution-refrigerator temperatures of about 10–20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Density matrix basics”", note: "Opened 11 Dec 2026. Diagonal entries are the probabilities of a standard basis measurement; off-diagonal entries describe superposition and relative phase; pure states are ρ = |ψ⟩⟨ψ|.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/density-matrix-basics" },
    { label: "QuantumAtlas worked-example check", note: "All numbers on this page were recomputed in NumPy on 8 December 2026, including a Monte Carlo check of the idle-fidelity formula." },
  ],
};
