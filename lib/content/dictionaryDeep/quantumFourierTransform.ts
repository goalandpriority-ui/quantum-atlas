import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumFourierTransform: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "A Fourier transform on amplitudes",
      p: [
        "The quantum Fourier transform (QFT) is a circuit that applies the discrete Fourier transform to the 2ⁿ amplitudes of an n-qubit state. It turns information held in phases, such as a repeating pattern or an eigenvalue's angle, into information held in which basis state is most likely to be measured. That conversion is the step that makes Shor's algorithm and quantum phase estimation work.",
        "Two facts about the QFT need to be held together. It is remarkably cheap: about n²/2 gates for a transform on 2ⁿ numbers, against about n·2ⁿ operations for the classical fast Fourier transform. And it is not a faster FFT: the transformed amplitudes cannot be read out. Measurement returns one basis state, so the QFT is only useful when the output is concentrated on a few states that carry the answer, which is exactly the situation in period finding.",
        "The QuantumAtlas algorithm page, Qiskit lesson and QFT lab build the circuit and run small cases. This entry focuses on the product form that explains why the circuit is so short, on gate counts and the approximate QFT, and on the readout limit.",
      ],
      formula: [
        "definition:  QFT|j⟩ = 2^(−n/2) Σ_k e^(2πi jk / 2ⁿ) |k⟩",
        "product form:  QFT|j⟩ = ⊗_ℓ (|0⟩ + e^(2πi · 0.j_{n−ℓ+1}…j_n) |1⟩)/√2",
        "exact circuit:  n Hadamards, n(n − 1)/2 controlled phases, ⌊n/2⌋ swaps",
        "controlled phase between qubits k apart:  R = diag(1, e^(2πi/2^(k+1)))",
      ],
    },
    {
      h: "Why the circuit is short",
      p: [
        "The product form says that the QFT of a basis state is not entangled: each output qubit is in its own superposition, with a phase set by a binary fraction of the input. The first output qubit depends only on the last input bit, the next on the last two bits, and so on. Building qubit ℓ therefore needs one Hadamard and controlled phases from the qubits whose bits enter its fraction, which is where the triangular n(n − 1)/2 pattern of controlled rotations comes from. The output appears in reversed qubit order, so the textbook circuit ends with swaps, which software often drops by relabelling qubits instead.",
      ],
    },
    {
      h: "Classical FFT versus QFT",
      table: {
        head: ["", "Classical FFT", "Quantum Fourier transform"],
        rows: [
          ["Input", "2ⁿ numbers stored in memory", "2ⁿ amplitudes of an n-qubit state"],
          ["Cost", "About n·2ⁿ arithmetic operations", "About n²/2 gates (fewer if approximate)"],
          ["Output", "All 2ⁿ transformed numbers, readable", "One sampled basis state per run"],
          ["Useful when", "You need the whole spectrum", "The spectrum is sharply peaked and the peak location is the answer"],
          ["Main use", "Signal processing, convolution, PDE solvers", "Period finding, phase estimation, hidden-subgroup problems"],
        ],
      },
    },
    {
      h: "The approximate QFT",
      p: [
        "Most of the controlled rotations in a large QFT are tiny. A rotation between qubits 20 places apart changes a phase by 2π/2²¹, far smaller than the error of any physical gate. Coppersmith's approximate QFT drops every rotation below a cutoff, keeping only those between qubits fewer than m places apart. The gate count becomes roughly n·m instead of n²/2, and Coppersmith bounds the phase error by 2πn·2^(−m), so a cutoff a little above log₂ n keeps it small. In fault-tolerant machines the saving matters doubly, because each small rotation must itself be built from many T gates.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "QFT of |3⟩ on two qubits",
      setup: "n = 2, so 2ⁿ = 4 and the phase step is e^(2πi/4) = i. Transform the basis state |3⟩.",
      steps: [
        "Amplitude of |k⟩: e^(2πi · 3k/4)/2 = i^(3k)/2",
        "k = 0, 1, 2, 3: 1/2, −i/2, −1/2, i/2",
        "Every outcome has probability ¼",
      ],
      result: "A single basis state becomes a uniform superposition whose phases rotate by −90° per step. Measuring it directly gives a random 2-bit number; the information is all in the phases, waiting for an inverse QFT.",
    },
    {
      title: "Product form for |5⟩ on three qubits",
      setup: "j = 5 = 101 in binary. Each output qubit gets phase 2π times a binary fraction made from the last bits of j.",
      steps: [
        "Fraction 0.1 (last bit): 0.5, a phase of π, so that qubit is |−⟩",
        "Fraction 0.01 (last two bits): 0.25, a phase of π/2",
        "Fraction 0.101 (all bits): 0.625, a phase of 5π/4",
      ],
      result: "Three independent single-qubit states, no entanglement. Checked against the full 8-entry definition in NumPy.",
    },
    {
      title: "Gate counts, exact and approximate",
      setup: "Compare a 5-qubit QFT with a 30-qubit QFT that keeps only rotations between qubits fewer than m = 10 places apart.",
      steps: [
        "n = 5: 5 Hadamards, 10 controlled phases, 2 swaps",
        "n = 30, exact: 435 controlled phases",
        "n = 30, approximate (m = 10): 225 controlled phases; rough error scale 30π/2¹⁰ ≈ 0.09",
        "Classical FFT on 2³⁰ numbers: about 30 × 2³⁰ ≈ 3.2 × 10¹⁰ operations",
      ],
      result: "The approximate circuit nearly halves the rotations at this size, and the saving grows with n. The classical FFT is far more work but returns every output value; the QFT returns one sample.",
    },
  ],
  practice: [
    { q: "What does the one-qubit QFT reduce to?", a: "A Hadamard gate." },
    { q: "How many controlled-phase gates does an exact 8-qubit QFT use?", a: "8 × 7 / 2 = 28." },
    { q: "Why can't the QFT replace the FFT in signal processing?", a: "Its output amplitudes cannot be read out; measurement returns one basis state per run." },
    { q: "Is the QFT of a basis state entangled?", a: "No. It is a product of single-qubit states." },
    { q: "What does the approximate QFT drop?", a: "Controlled rotations between qubits more than a cutoff distance apart, whose angles are tiny." },
  ],
  tryIt: [
    { label: "Algorithm: quantum Fourier transform", href: "/algorithms/quantum-fourier-transform" },
    { label: "Lesson: Qiskit quantum Fourier transform", href: "/learn/qiskit-quantum-fourier-transform" },
    { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    { label: "Dictionary: quantum phase estimation", href: "/dictionary/quantum-phase-estimation" },
    { label: "Dictionary: Shor's algorithm", href: "/dictionary/shors-algorithm" },
  ],
  sources: [
    { label: "D. Coppersmith, “An approximate Fourier transform useful in quantum factoring”, arXiv:quant-ph/0201067 (IBM research report, 1994)", note: "Opened 12 Dec 2026. Deletes the two-bit interactions between bits m or more places apart; this needs about L·m two-bit operations, with phase error at most 2πL·2^(−m).", href: "https://arxiv.org/abs/quant-ph/0201067" },
    { label: "IBM Quantum Learning, Computer science module, “Quantum Fourier transform”", note: "Opened 12 Dec 2026. Defines the QFT and builds its circuit recursively from Hadamards and controlled phase gates, with a final set of SWAPs to restore the qubit order.", href: "https://quantum.cloud.ibm.com/learning/en/modules/computer-science/qft" },
    { label: "P. W. Shor (1997)", note: "Use of the QFT for period finding.", href: "/research/shor-prime-factorization-1997" },
    { label: "QuantumAtlas worked-example check", note: "Amplitudes, phases and gate counts recomputed in NumPy on 8 December 2026." },
  ],
};
