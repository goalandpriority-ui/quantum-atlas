import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const leakageError: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Falling out of the qubit",
      p: [
        "A qubit is two levels picked out of a physical system that has more. Leakage happens when the system ends up in a level outside those two, such as the |2⟩ state of a transmon, another hyperfine level of an ion, or an atom that has escaped its tweezer. The qubit is then neither 0 nor 1. Ordinary error models (bit flips, phase flips, depolarisation) assume the state stays in the two-level space, so leakage is a separate kind of error that needs its own detection and repair.",
        "Leakage is especially harmful in error correction. A leaked qubit can stay leaked for many cycles, and its gates with neighbours go wrong every time, spreading correlated errors. Codes designed for independent Pauli errors handle this badly unless leakage is removed quickly.",
      ],
    },
    {
      h: "Where it comes from",
      table: {
        head: ["Platform", "Main leakage path", "Notes"],
        rows: [
          ["Transmon", "Fast pulses drive the |1⟩→|2⟩ transition; two-qubit gates pass near |11⟩↔|02⟩", "Weak anharmonicity makes the |2⟩ level close in energy"],
          ["Trapped ion", "Spontaneous scattering during laser gates to levels outside the qubit", "Rare but long-lived without repumping"],
          ["Neutral atom", "Atom loss from the trap; decay from the Rydberg level to other states", "Loss can be detected, making it an erasure"],
          ["Spin qubit", "Valley or orbital excitations; charge leaves the dot", "Depends on valley splitting"],
          ["Photonic", "Photon loss", "Usually treated as erasure"],
        ],
      },
    },
    {
      h: "Measuring leakage",
      p: [
        "A three-state readout that distinguishes |2⟩ from |1⟩ gives a direct count. Without one, leakage can be estimated from randomized benchmarking: if the population in the computational subspace is tracked, it decays to a plateau rather than staying constant. Fitting p(m) = A + Bλᵐ to that population gives an average leakage rate per gate (the leakage randomized benchmarking method of Wood and Gambetta).",
      ],
      formula: [
        "computational-subspace population:  p(m) = A + B λᵐ",
        "leakage rate per gate:  L₁ = (1 − A)(1 − λ)",
        "seepage (return) rate:  L₂ = A(1 − λ)",
      ],
    },
    {
      h: "Fixing it",
      list: [
        "Pulse shaping such as DRAG, which cancels the component of a drive that excites the leakage transition.",
        "Leakage reduction units: operations that return leaked population to the computational space, for example a swap with a fresh ancilla or a reset pulse that moves |2⟩ back to |0⟩ or |1⟩.",
        "Repumping lasers in ion and atom systems that bring population back to the qubit levels.",
        "Erasure conversion: design the hardware so that leakage is detectable and its location known. A code can correct about twice as many erasures as unknown errors.",
        "Regular reset of ancillas in each error-correction cycle, so leakage on measured qubits does not persist.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Leakage over a long circuit",
      setup: "Each gate leaks with probability 10⁻⁴. A qubit undergoes 1,000 gates.",
      steps: [
        "Probability of no leakage: (1 − 10⁻⁴)¹⁰⁰⁰ ≈ 0.905",
        "Probability of at least one leakage event: ≈ 9.5%",
      ],
      result: "A rate that looks negligible per gate matters at circuit scale, especially because the leaked state persists.",
    },
    {
      title: "Leakage events in a surface-code run",
      setup: "A distance-5 rotated surface code uses 49 physical qubits. Leakage probability per qubit per cycle is 10⁻⁴. Run 25 cycles.",
      steps: [
        "Expected events: 49 × 25 × 10⁻⁴ ≈ 0.12",
      ],
      result: "Roughly one run in eight sees a leakage event. Without removal, that event can corrupt many later syndrome rounds.",
    },
    {
      title: "Leakage rate from benchmarking data",
      setup: "The computational-subspace population in a benchmarking experiment fits A = 0.95 and λ = 0.998.",
      steps: [
        "L₁ = (1 − 0.95)(1 − 0.998) = 0.05 × 0.002",
        "L₁ = 1 × 10⁻⁴ per gate",
      ],
      result: "The plateau value A sets the balance between leaking out and seeping back; λ sets how quickly that balance is reached.",
    },
  ],
  practice: [
    { q: "Why can't ordinary Pauli error models describe leakage?", a: "They assume the state stays in the two-level qubit space; leakage leaves it." },
    { q: "What is the main leakage level in a transmon?", a: "The second excited state, |2⟩." },
    { q: "What is a leakage reduction unit?", a: "An operation that returns leaked population to the computational space." },
    { q: "Why is converting leakage into erasure helpful?", a: "Errors at known locations are easier to correct: a code of distance d can fix d − 1 erasures." },
    { q: "If A = 0.9 and λ = 0.999, what is L₁?", a: "0.1 × 0.001 = 1 × 10⁻⁴." },
  ],
  tryIt: [
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Dictionary: transmon", href: "/dictionary/transmon" },
  ],
  sources: [
    { label: "C. J. Wood and J. M. Gambetta, “Quantification and characterization of leakage errors”, arXiv:1704.03081 (Physical Review A 97, 032306, 2018)", note: "Opened 12 Dec 2026. Leakage randomized benchmarking: the computational-subspace population is fitted to p(m) = A + Bλ₁ᵐ, giving leakage rate L₁ = (1 − A)(1 − λ₁) and seepage rate L₂ = A(1 − λ₁).", href: "https://arxiv.org/abs/1704.03081" },
    { label: "F. Motzoi, J. M. Gambetta, P. Rebentrost and F. K. Wilhelm, “Simple pulses for elimination of leakage in weakly nonlinear qubits”, arXiv:0901.0534 (Physical Review Letters 103, 110501, 2009)", note: "Opened 12 Dec 2026. DRAG: a second control proportional to the time derivative of the first cancels leakage to the third level, cutting the gate error by about an order of magnitude.", href: "https://arxiv.org/abs/0901.0534" },
    { label: "Y. Wu, S. Kolkowitz, S. Puri and J. D. Thompson, “Erasure conversion for fault-tolerant quantum computing in alkaline earth Rydberg atom arrays”, arXiv:2201.03540 (Nature Communications, 2022)", note: "Opened 12 Dec 2026. Proposal with ¹⁷¹Yb: about 98% of errors converted to detectable erasures, raising the surface-code threshold from 0.937% to 4.15%.", href: "https://arxiv.org/abs/2201.03540" },
    { label: "Google Quantum AI, “Quantum error correction below the surface code threshold” (2024)", note: "Uses leakage removal in each cycle.", href: "/research/google-below-threshold-2024" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
