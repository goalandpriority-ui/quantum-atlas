import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const crosstalk: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "When operating one qubit disturbs another",
      p: [
        "Crosstalk is any unwanted effect on a qubit caused by operations on, or the mere presence of, other qubits. It matters because error rates are usually measured one gate at a time, while real circuits run many gates in parallel. A processor whose isolated two-qubit gates look excellent can perform much worse on a full circuit if neighbouring qubits disturb each other. Crosstalk is also correlated: it tends to hit two or more qubits together, which is harder for error-correcting codes than independent errors.",
      ],
    },
    {
      h: "Kinds of crosstalk",
      table: {
        head: ["Kind", "Cause", "Example platform"],
        rows: [
          ["Always-on coupling (ZZ)", "Residual interaction shifts a qubit's frequency depending on its neighbour's state", "Fixed-coupling superconducting qubits"],
          ["Control-line (classical) crosstalk", "Drive signals leak onto neighbouring lines or couple through the chip", "Superconducting, spin qubits"],
          ["Frequency crowding", "Neighbouring qubits or transitions sit too close in frequency", "Superconducting, ion chains with shared motional modes"],
          ["Optical crosstalk", "Laser beams addressing one ion or atom partly illuminate its neighbours", "Trapped ions, neutral atoms"],
          ["Measurement-induced", "Reading out one qubit dephases or excites its neighbours", "Superconducting (shared readout lines), ions (scattered light)"],
        ],
      },
    },
    {
      h: "ZZ crosstalk in numbers",
      p: [
        "In many superconducting chips, two coupled qubits have a small residual interaction ζ: the frequency of qubit A shifts by ζ depending on whether B is in |0⟩ or |1⟩. If A sits idle in a superposition while B is excited, A accumulates an unwanted conditional phase φ = 2πζt. Tunable couplers, careful frequency planning and echo pulses on idle qubits are the usual fixes.",
      ],
      formula: [
        "H_ZZ = (ζ/4) Z_A Z_B  (in frequency units, ×2π for angular)",
        "conditional phase during idle time t:  φ = 2π ζ t",
        "fidelity of |+⟩ after phase φ:  cos²(φ/2)",
      ],
    },
    {
      h: "How crosstalk is measured",
      list: [
        "Simultaneous randomized benchmarking: benchmark qubits one at a time, then all at once. The increase in error rate is attributed to crosstalk.",
        "Spectator tests: run a gate or an idle on one qubit while preparing neighbours in |0⟩, |1⟩ or superposition, and compare.",
        "Joint Ramsey or ZZ-characterisation experiments that measure ζ directly for each coupled pair.",
        "Cycle benchmarking and gate-set tomography, which can separate local errors from correlated ones at higher cost.",
      ],
    },
    {
      h: "Mitigation",
      p: [
        "Hardware: tunable couplers that switch off interactions, larger frequency spacings, heavy-hex or sparse layouts that reduce the number of neighbours, better shielding and wiring. Control: pulses shaped to avoid neighbouring transitions, and compensation pulses for known leakage of drive signals. Compilation: crosstalk-aware schedulers avoid running gates in parallel on pairs that interfere, accepting a slightly deeper circuit. Dynamical decoupling on idle qubits cancels static ZZ phases.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Idle phase from static ZZ",
      setup: "ζ = 50 kHz between qubits A and B. A is idle in |+⟩ for 1 µs while B is in |1⟩.",
      steps: [
        "φ = 2π × 50 × 10³ × 10⁻⁶ ≈ 0.314 rad",
        "Fidelity with the intended |+⟩: cos²(0.157) ≈ 0.976",
      ],
      result: "About 2.4% error from idling one microsecond next to an excited neighbour, much larger than typical single-qubit gate errors. A single echo pulse on A would cancel most of it.",
    },
    {
      title: "Leaked drive on a neighbour",
      setup: "A π pulse on qubit A leaks onto neighbour B at −30 dB in amplitude, at a frequency resonant with B.",
      steps: [
        "Amplitude ratio: 10^(−30/20) ≈ 0.0316",
        "B rotates by 0.0316 × π",
        "Excitation probability: sin²(0.0316π/2) ≈ 0.0025",
      ],
      result: "A 0.25% error on B for every π pulse on A. This is why neighbouring qubits are kept at different frequencies, so leaked drive is off-resonant.",
    },
    {
      title: "Simultaneous versus isolated benchmarking",
      setup: "A qubit's error per Clifford is 0.10% when benchmarked alone and 0.15% when all neighbours are benchmarked at the same time.",
      steps: [
        "Extra error: 0.05% per Clifford",
        "Share due to crosstalk: 0.05 / 0.15 ≈ 33%",
      ],
      result: "A third of the error seen in parallel operation comes from crosstalk, which isolated benchmarks would miss entirely.",
    },
  ],
  practice: [
    { q: "Why is crosstalk worse for error correction than independent errors of the same size?", a: "It produces correlated errors on several qubits, which codes correct less easily." },
    { q: "What does simultaneous randomized benchmarking compare?", a: "Error rates with qubits benchmarked alone and all together." },
    { q: "With ζ = 100 kHz, what conditional phase builds up in 0.5 µs?", a: "2π × 10⁵ × 5 × 10⁻⁷ ≈ 0.314 rad." },
    { q: "Name a hardware fix for ZZ crosstalk.", a: "Tunable couplers (or larger detunings between neighbours)." },
    { q: "What causes optical crosstalk in ion traps?", a: "Laser light aimed at one ion partly hitting its neighbours." },
  ],
  tryIt: [
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Compiler Lab", href: "/compiler-lab" },
    { label: "Dictionary: qubit connectivity", href: "/dictionary/qubit-connectivity" },
  ],
  sources: [
    { label: "J. M. Gambetta, A. D. Córcoles, S. T. Merkel et al., “Characterization of addressability by simultaneous randomized benchmarking”, arXiv:1204.6308 (Physical Review Letters 109, 240504, 2012)", note: "Opened 12 Dec 2026. Addressability is read from the difference between gate fidelities measured in isolation and simultaneously.", href: "https://arxiv.org/abs/1204.6308" },
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section III.B.2 defines Γ1 = 1/T1 and Γ2 = 1/T2 = Γ1/2 + Γφ, explains T2* from Ramsey experiments and T2E from the Hahn echo, and notes T2 can never exceed 2T1; Section III.D.2 covers CPMG sequences; qubits run at dilution-refrigerator temperatures of about 10–20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "P. Murali, D. C. McKay, M. Martonosi and A. Javadi-Abhari, “Software mitigation of crosstalk on noisy intermediate-scale quantum computers”, arXiv:2001.02826 (ASPLOS 2020)", note: "Opened 12 Dec 2026. Crosstalk-aware scheduling improved application error rates by up to 5.6× on IBM 20-qubit systems.", href: "https://arxiv.org/abs/2001.02826" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
