import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. Measured values in the examples are illustrative.
export const quantumErrorMitigation: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  useCases: [
    "Estimating energies and other expectation values on noisy hardware, for example in variational algorithms",
    "Stretching the useful depth of circuits on processors that cannot yet run error correction",
    "Checking results by comparing mitigated and unmitigated estimates",
  ],
  article: [
    {
      h: "Correcting the answer instead of the qubits",
      p: [
        "Quantum error mitigation is a set of methods that reduce the bias that noise puts into the results of a quantum computation, without encoding qubits in an error-correcting code. Error correction detects and fixes errors while the computation runs and needs many physical qubits per logical one. Mitigation lets the errors happen, runs extra or modified circuits, and combines the results classically so that the estimate lands closer to the noise-free value.",
        "Two features define the whole field. First, mitigation targets expectation values, such as an energy or a correlation, not individual output bitstrings. Second, it pays in samples: removing bias increases variance, so more shots are needed for the same error bar, and for deep circuits that cost grows exponentially. The QuantumAtlas algorithm page on error mitigation works through zero-noise extrapolation and probabilistic error cancellation in detail; this entry maps the wider family and puts numbers on the costs.",
      ],
    },
    {
      h: "The main families",
      table: {
        head: ["Method", "Idea", "Main cost or assumption"],
        rows: [
          ["Readout mitigation", "Measure a calibration matrix of read errors and invert it on the results", "Calibration shots; assumes read errors are stable"],
          ["Zero-noise extrapolation (ZNE)", "Run at amplified noise levels and extrapolate to zero noise", "Needs controllable noise scaling and a fitting model; extrapolation amplifies variance"],
          ["Probabilistic error cancellation (PEC)", "Sample circuits from a quasi-probability mix that inverts a learned noise model", "Unbiased if the model is right; shots grow as γ², exponential in circuit size"],
          ["Symmetry verification and post-selection", "Discard runs that break a known conservation law, such as particle number or parity", "Only catches errors that break the symmetry; discards data"],
          ["Virtual distillation", "Use several copies of the state to estimate Tr(ρᴹO)/Tr(ρᴹ), suppressing error components", "Needs M copies and a joint measurement between them"],
          ["Learning-based methods (e.g. Clifford data regression)", "Fit a correction from circuits that can be simulated classically", "Assumes the noise on training circuits matches the target circuit"],
        ],
      },
    },
    {
      h: "The limits",
      p: [
        "Mitigation is a bridge, not a destination. Quek and co-authors proved that, for broad classes of local noise, any error-mitigation strategy needs a number of samples that grows exponentially with circuit depth (see the research page). The constant in that exponent is set by the error per layer, so better hardware pushes the wall out but does not remove it. The practical sweet spot is circuits whose total error, roughly the sum of all gate errors, is of order one: small enough that the signal survives, large enough that unmitigated results are visibly wrong.",
        "The best-known demonstration is IBM's 2023 experiment on a 127-qubit processor, which used zero-noise extrapolation with a learned noise model on circuits with up to 2,880 two-qubit gates to estimate observables of a kicked Ising model (see the research page). The authors framed this as evidence of utility, not advantage, and classical simulation groups reproduced the results with approximate methods within months.",
      ],
    },
    {
      h: "Good practice",
      list: [
        "Always report the unmitigated value next to the mitigated one, with error bars on both.",
        "Benchmark the method on circuits with known answers (for example Clifford circuits) before trusting it on unknown ones.",
        "Combine methods carefully: readout mitigation first, then gate-error mitigation. Double-counting the same error source biases the result.",
        "Watch the variance. A mitigated estimate with an error bar larger than the bias it removed is not an improvement.",
        "Pauli twirling before ZNE or PEC makes the noise easier to model and scale.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Two-point Richardson extrapolation and its variance",
      setup: "An observable measures 0.72 at the native noise level (scale 1) and 0.40 at triple noise (scale 3), each with the same statistical error σ (illustrative values).",
      steps: [
        "Linear extrapolation to scale 0: E₀ = (3 × 0.72 − 1 × 0.40)/2 = 0.88",
        "The coefficients are 1.5 and −0.5, so Var(E₀) = (1.5² + 0.5²)σ² = 2.5σ²",
        "The error bar grows by √2.5 ≈ 1.58, so 2.5 times the shots restore it",
      ],
      result: "Extrapolation moved the estimate by 0.16 but made it noisier. Using higher noise scales or higher-order fits removes more bias and costs more variance.",
    },
    {
      title: "PEC cost for depolarising noise",
      setup: "A single-qubit depolarising channel shrinks the Bloch vector by f = 1 − p with p = 0.01. Its inverse, written as a mix of Pauli operations, has one-norm γ = (3/f − 1)/2. The circuit has 100 such noisy operations.",
      steps: [
        "γ = (3/0.99 − 1)/2 ≈ 1.0152 per operation",
        "Total γ = 1.0152¹⁰⁰ ≈ 4.5",
        "Shot overhead γ² ≈ 20",
      ],
      result: "One percent noise on 100 operations already multiplies the shot budget by about 20. Doubling the circuit to 200 operations squares that factor to about 400, which is the exponential wall in practice.",
    },
    {
      title: "Post-selection on a symmetry",
      setup: "A chemistry circuit should conserve electron number. In 1,000 runs, 820 results have the right number and 180 do not.",
      steps: [
        "Keep the 820 valid runs and discard the rest",
        "Shot overhead: 1/0.82 ≈ 1.22",
        "Errors that preserve electron number are not caught",
      ],
      result: "Cheap and assumption-light, which is why symmetry checks are used almost everywhere in chemistry experiments. As circuits grow the kept fraction shrinks exponentially, so the overhead eventually grows like other methods.",
    },
    {
      title: "Virtual distillation with two copies",
      setup: "The noisy state is ρ = 0.9|ψ⟩⟨ψ| + 0.1|ψ⊥⟩⟨ψ⊥|, with the error component orthogonal to the ideal state. Estimate with ρ²/Tr(ρ²) instead of ρ.",
      steps: [
        "Weights in ρ²: 0.9² = 0.81 and 0.1² = 0.01",
        "Normalised error weight: 0.01 / 0.82 ≈ 0.012",
        "Down from 0.10 with one copy",
      ],
      result: "Squaring suppresses the error component about eightfold here. The method fails to remove errors that keep the dominant eigenvector away from the ideal state, such as coherent errors.",
    },
  ],
  practice: [
    { q: "What kind of output does error mitigation target?", a: "Expectation values, not individual bitstrings." },
    { q: "Why does error mitigation need more shots?", a: "Removing bias increases the variance of the estimator." },
    { q: "Values 0.60 at noise scale 1 and 0.36 at scale 3. What is the linear zero-noise estimate?", a: "(3 × 0.60 − 0.36)/2 = 0.72." },
    { q: "If PEC has total γ = 10, by what factor do shots grow?", a: "γ² = 100." },
    { q: "Name one limit proved for error mitigation.", a: "For broad local noise, the samples needed grow exponentially with circuit depth (Quek et al.)." },
  ],
  tryIt: [
    { label: "Error mitigation overhead calculator", href: "/calculators/error-mitigation-overhead-calculator" },
    { label: "Algorithm: quantum error mitigation", href: "/algorithms/quantum-error-mitigation" },
    { label: "Readout error correction calculator", href: "/calculators/readout-error-correction-calculator" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Dictionary: Pauli errors", href: "/dictionary/pauli-errors" },
  ],
  sources: [
    { label: "W. J. Huggins et al., “Virtual Distillation for Quantum Error Mitigation”, arXiv:2011.07064 (Physical Review X 11, 041036, 2021)", note: "Opened 12 Dec 2026. Mitigates errors by entangling and measuring M copies of a noisy state.", href: "https://arxiv.org/abs/2011.07064" },
    { label: "B. Koczor, “Exponential Error Suppression for Near-Term Quantum Devices”, arXiv:2011.05942 (Physical Review X 11, 031057, 2021)", note: "Opened 12 Dec 2026. The error is suppressed exponentially as Qⁿ with the number of copies n, where Q < 1.", href: "https://arxiv.org/abs/2011.05942" },
    { label: "S. Endo, S. C. Benjamin and Y. Li, “Practical Quantum Error Mitigation for Near-Future Applications”, arXiv:1712.09271 (Physical Review X 8, 031027, 2018)", note: "Opened 12 Dec 2026. Builds on error extrapolation and quasi-probability decomposition.", href: "https://arxiv.org/abs/1712.09271" },
    { label: "K. Temme, S. Bravyi and J. M. Gambetta, “Error mitigation for short-depth quantum circuits” (2017)", note: "", href: "/research/temme-error-mitigation-short-depth-2017" },
    { label: "Y. Kim et al., “Evidence for the utility of quantum computing before fault tolerance” (2023)", note: "", href: "/research/kim-utility-before-fault-tolerance-2023" },
    { label: "Y. Quek et al., “Exponentially tighter bounds on limitations of quantum error mitigation” (2024)", note: "", href: "/research/quek-limits-of-error-mitigation-2024" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
