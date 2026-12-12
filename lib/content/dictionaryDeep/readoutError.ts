import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const readoutError: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "When the measurement reports the wrong bit",
      p: [
        "A readout (measurement) error happens when the device reports 1 for a qubit that was in |0⟩, or 0 for one that was in |1⟩. It is separate from gate errors: the computation may have been perfect, and the final bit is still recorded wrongly. On many devices readout is among the largest single error sources. On Google's 53-qubit Sycamore processor in 2019, for example, the average readout error was 3.1% per qubit measured alone and 3.8% with all qubits measured together, against 0.16% for single-qubit gates and 0.62% for two-qubit gates running simultaneously. Figures vary widely by platform and device.",
      ],
    },
    {
      h: "Why it happens",
      list: [
        "Relaxation during readout: the qubit decays from |1⟩ to |0⟩ before the measurement has finished. This makes P(0|1) larger than P(1|0) on many superconducting devices.",
        "Overlapping signals: the measured signals for |0⟩ and |1⟩ have noise, and their distributions overlap; amplifiers with more noise make the overlap worse.",
        "Excitation: measurement drives can push a qubit into |1⟩ or into leakage levels.",
        "Crosstalk: measuring one qubit disturbs neighbours, which matters for mid-circuit measurement in error correction.",
        "For atoms and ions: imperfect fluorescence collection, or atom loss during imaging.",
      ],
    },
    {
      h: "The assignment matrix",
      p: [
        "Readout errors for one qubit are summarised by a 2 × 2 assignment (confusion) matrix A, whose entry A[i][j] is the probability of reporting i when the true state was j. Measured probabilities equal A times the true probabilities. If A is known from calibration (prepare |0⟩, measure many times; prepare |1⟩, measure many times), the true distribution can be estimated by inverting A. This is readout error mitigation.",
        "For n qubits the full matrix is 2ⁿ × 2ⁿ, which quickly becomes impossible to calibrate. A common approximation assumes errors are independent and uses a tensor product of n single-qubit matrices. Other methods avoid a noise model altogether: van den Berg, Minev and Temme turn the readout bias in an expectation value into a single factor that is measured and divided out.",
      ],
      formula: [
        "p_measured = A · p_true",
        "p_true ≈ A⁻¹ · p_measured",
        "single qubit:  A = [[P(0|0), P(0|1)], [P(1|0), P(1|1)]]",
      ],
    },
    {
      h: "Limits of mitigation",
      p: [
        "Inverting A corrects averages, not individual shots: you get better estimates of probabilities, but you still cannot tell which specific shots were wrong. The inversion also amplifies statistical noise, so more shots are needed for the same precision, and it can produce small negative 'probabilities' that must be clipped. For error correction, readout errors are handled differently: they appear as measurement errors in syndrome histories and are dealt with by repeated rounds and the decoder.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Correcting a measured distribution",
      setup: "Calibration gives P(0|0) = 0.98, P(1|0) = 0.02, P(0|1) = 0.05, P(1|1) = 0.95. A circuit's measured result is 60% zeros, 40% ones.",
      steps: [
        "A = [[0.98, 0.05], [0.02, 0.95]]",
        "Solve A·p = (0.60, 0.40)",
        "p_true ≈ (0.591, 0.409)",
      ],
      result: "The corrected estimate shifts about 0.9 percentage points toward 1, because |1⟩ was more often misread as 0.",
    },
    {
      title: "Decay during readout",
      setup: "A qubit with T₁ = 100 µs is measured with a 500 ns readout. Estimate the chance it decays before readout ends.",
      steps: [
        "1 − e^(−0.5/100) ≈ 0.005",
      ],
      result: "About 0.5% of |1⟩ states can become |0⟩ from relaxation alone, which is why faster readout and longer T₁ both reduce P(0|1). Decay halfway through readout may or may not cause an error, so this is an upper estimate for this mechanism.",
    },
    {
      title: "Many-qubit readout",
      setup: "Each of 20 qubits is read correctly with probability 0.99, independently. What is the chance the whole bitstring is right?",
      steps: [
        "0.99²⁰ ≈ 0.818",
        "With 0.95 per qubit: 0.95²⁰ ≈ 0.358",
      ],
      result: "Readout errors compound over qubits, so mitigation matters most for wide circuits.",
    },
  ],
  practice: [
    { q: "Why is P(0|1) often larger than P(1|0)?", a: "|1⟩ can relax to |0⟩ during the measurement." },
    { q: "What does readout error mitigation need as input?", a: "A calibrated assignment matrix." },
    { q: "Can mitigation tell which shots were wrong?", a: "No. It corrects estimated probabilities, not individual results." },
    { q: "Why is the full n-qubit assignment matrix impractical?", a: "It has 2ⁿ × 2ⁿ entries, needing exponentially many calibration experiments." },
    { q: "How does error correction treat readout errors?", a: "As measurement errors in the syndrome history, handled by repeated rounds and decoding." },
  ],
  tryIt: [
    { label: "Readout error correction calculator", href: "/calculators/readout-error-correction-calculator" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Shot count calculator", href: "/calculators/shot-count-calculator" },
    { label: "Dictionary: syndrome measurement", href: "/dictionary/syndrome-measurement" },
  ],
  sources: [
    { label: "Arute et al. (2019), full paper text, Fig. 2a (copy hosted on a University of Virginia course site)", note: "Opened 12 Dec 2026. Average errors on the 53-qubit Sycamore processor, isolated and simultaneous: single-qubit gates 0.15% and 0.16%, two-qubit gates 0.36% and 0.62%, readout 3.1% and 3.8%.", href: "https://uvatoc.github.io/docs/quantumsupremacy.pdf" },
    { label: "S. Bravyi, S. Sheldon, A. Kandala, D. C. McKay and J. M. Gambetta, “Mitigating measurement errors in multi-qubit experiments”, arXiv:2006.14044 (Physical Review A 103, 042605, 2021)", note: "Opened 12 Dec 2026. Tensor-product and correlated Markovian noise models; mitigation applies the inverse noise matrix to measured outcome probabilities, with overhead growing exponentially in the maximum error rate times the number of qubits.", href: "https://arxiv.org/abs/2006.14044" },
    { label: "E. van den Berg, Z. K. Minev and K. Temme, “Model-free readout-error mitigation for quantum expectation values”, arXiv:2012.09738 (Physical Review A 105, 032620, 2022)", note: "Opened 12 Dec 2026. Turns readout bias in an expectation value into a single multiplicative factor that is measured and divided out, with no assumption on the form of the noise.", href: "https://arxiv.org/abs/2012.09738" },
    { label: "QuantumAtlas worked-example check", note: "Matrix inversion and probabilities recomputed in NumPy on 8 December 2026." },
  ],
};
