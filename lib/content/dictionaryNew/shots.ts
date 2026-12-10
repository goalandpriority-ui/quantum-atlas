import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const shots: DictionaryTerm = {
  slug: "shots",
  term: "Shots",
  shortDefinition: "The number of times a quantum circuit is run and measured. Each shot returns one bit string, so probabilities and expectation values are estimated from counts, with statistical error shrinking as 1/√(shots). Estimating a probability near 0.5 to ±0.01 takes about 2,500 shots; Wecker, Hastings and Troyer estimated 10⁸–10⁹ samples per energy evaluation for small molecules at 1 mHa accuracy.",
  category: "Software & Tools",
  definition: "Measuring a qubit destroys its superposition and gives a single random outcome. To learn the probability of an outcome, or the average value of an observable, a quantum computer must prepare the same state and measure it many times. Each repetition is called a shot. With N shots, the fraction of times an outcome appears estimates its probability p, with standard error √(p(1 − p)/N). Quadrupling the shots halves the error. This square-root law sets the cost of almost every near-term algorithm: a variational algorithm needs an energy estimate at each optimisation step, and each estimate needs enough shots to resolve the energy to the required accuracy. Wecker, Hastings and Troyer worked out that for a Hamiltonian H = Σ hᵢOᵢ with each term's variance at most 1, the total number of measurements needed for error ε is about (Σ|hᵢ|)²/ε². For molecules such as HeH⁺, BeH₂ and H₂O at 1 milli-Hartree, they found 10⁸ to 10⁹ samples per energy evaluation, and for Fe₂S₂ about 10¹³. Qiskit's primitives expose shots through a sampler, which returns measurement outcomes, and an estimator, which returns post-processed expectation values.",
  technicalDefinition: "For a measurement with outcomes in {0, 1} and probability p, the count after N shots is Binomial(N, p); the estimator p̂ = k/N has variance p(1 − p)/N. Hoeffding's inequality gives P(|p̂ − p| ≥ ε) ≤ 2e^{−2Nε²}, so N ≥ ln(2/δ)/(2ε²) shots guarantee error below ε with probability 1 − δ for any p. For an observable O with eigenvalues in [−1, 1], the sample mean has variance Var(O)/N. For H = Σᵢ hᵢOᵢ measured with Mᵢ shots for term i, Var(Ê) = Σ hᵢ² Var(Oᵢ)/Mᵢ; minimising over a fixed total M gives Mᵢ ∝ |hᵢ|√Var(Oᵢ), and with Var(Oᵢ) ≤ 1, M ≈ (Σ|hᵢ|)²/ε² (Wecker et al., Eq. 15). Grouping commuting terms into one measurement setting, or using randomised schemes such as classical shadows, reduces the count.",
  analogy: "Estimating how biased a coin is by flipping it. Ten flips give a rough guess; a hundred flips are better; to be twice as precise you need four times as many flips. A quantum computer's 'coin' is reprepared and remeasured for every flip.",
  useCases: [
    "Estimating output probabilities of a circuit on hardware or a sampling simulator",
    "Estimating energies in variational algorithms such as VQE",
    "Budgeting hardware time: total time ≈ shots × (circuit time + reset and readout time)",
    "Choosing how many repetitions are needed to distinguish two hypotheses in benchmarking",
  ],
  relatedTerms: [
    { slug: "expectation-value", term: "Expectation Value" },
    { slug: "born-rule", term: "Born Rule" },
    { slug: "measurement-collapse", term: "Measurement Collapse" },
    { slug: "variational-quantum-eigensolver", term: "Variational Quantum Eigensolver" },
    { slug: "readout-error", term: "Readout Error" },
    { slug: "sampling-complexity", term: "Sampling Complexity" },
    { slug: "shot-noise", term: "Shot Noise" },
  ],
  misconceptions: [
    "More qubits do not mean fewer shots. The number of shots depends on the accuracy wanted and the variance of what is measured, not directly on qubit count.",
    "A single shot does not reveal the state. It returns one bit string; the probabilities appear only in the statistics of many shots.",
    "Shots do not remove hardware noise. They reduce statistical error; systematic errors such as readout bias remain no matter how many shots are taken.",
    "The 1/√N law is not specific to quantum computers. It is ordinary sampling statistics; what is quantum is that each sample consumes a fresh preparation of the state.",
  ],
  comparison: [
    "Shots vs circuit executions with different parameters: shots repeat one circuit; a parameter sweep runs many circuits, each with its own shots.",
    "Sampling simulators vs exact simulators: a state-vector simulator can return exact probabilities; a sampling mode mimics hardware by drawing shots.",
    "Shots in quantum computing vs shot noise in optics: both are counting statistics; shot noise in an interferometer comes from the discreteness of photons.",
    "Grouped vs ungrouped measurement: measuring commuting Pauli terms together shares shots across terms and lowers the total.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Standard error", value: "√(p(1 − p)/N) for a probability; ±0.005 at p = 0.5 with 10,000 shots" },
    { label: "Hoeffding guarantee", value: "N ≥ ln(2/δ)/(2ε²): 18,445 shots for ε = 0.01, δ = 0.05" },
    { label: "Energy estimation", value: "M ≈ (Σ|hᵢ|)²/ε² (Wecker, Hastings and Troyer)" },
    { label: "Small molecules", value: "10⁸–10⁹ samples per energy at 1 mHa (HeH⁺, BeH₂, H₂O)" },
    { label: "Fe₂S₂ estimate", value: "About 10¹³ samples per energy evaluation" },
  ],
  article: [
    {
      h: "The square-root law, simulated",
      p: [
        "Suppose an outcome has probability 0.5. We simulated 5,000 independent experiments of N shots each with NumPy and measured how much the estimated probability scattered. With 100 shots the standard deviation was 0.0505; with 1,000 it was 0.0161; with 10,000 it was 0.0050. The formula √(0.25/N) gives 0.050, 0.0158 and 0.0050.",
        "Each extra decimal place of precision costs 100 times more shots. To estimate p = 0.5 to ±0.01 at one standard deviation takes 2,500 shots. If you want a guarantee that holds for any p, with 95% confidence that the error is below 0.01, Hoeffding's inequality asks for ln(40)/(2 × 10⁻⁴) = 18,445 shots.",
        "The same law applies to expectation values. Measuring an observable with values ±1 and variance σ² gives a mean with standard error σ/√N. Lower-variance observables need fewer shots, which is the starting point for Wecker et al.'s allocation of shots among Hamiltonian terms.",
      ],
      formula: [
        "SE(p̂) = √(p(1 − p)/N)",
        "N ≥ ln(2/δ) / (2ε²)",
        "M ≈ (Σ|hᵢ|)² / ε²",
      ],
    },
    {
      h: "Why shots dominate variational algorithms",
      p: [
        "Wecker, Hastings and Troyer write the energy as E = Σ hᵢ⟨Oᵢ⟩ and allocate Mᵢ measurements to term i. Minimising the total error for a fixed total M gives Mᵢ ∝ |hᵢ|, and bounding each variance by 1 gives M ≈ (Σ|hᵢ|)²/ε².",
        "For their molecular examples they report Σ|hᵢ| of 11.3 Ha for HeH⁺, 12.3 Ha for BeH₂ and 36 Ha for H₂O, giving 10⁸ to 10⁹ samples per energy evaluation at an error of 1 mHa, about a thousand times more than for their Hubbard-model example. For Fe₂S₂ in a minimal basis, Σ|hᵢ| ≈ 3 kHa leads to about 10¹³ samples per evaluation, and with 10⁶ evaluations to optimise, 10¹⁹ samples in total, which they conclude is too many for the variational approach in that form.",
        "For the Hubbard model they estimate M ≈ 12/(ε²N) samples per term with N measurements made in parallel; with t = 1, U = 8, N = 100 and ε = 10⁻³, that is about 120,000 samples for each of five terms, 600,000 per energy evaluation.",
      ],
      table: {
        head: ["System (Wecker et al.)", "Σ|hᵢ|", "M at ε = 1 mHa"],
        rows: [
          ["HeH⁺", "11.3 Ha", "1.3 × 10⁸"],
          ["BeH₂", "12.3 Ha", "1.5 × 10⁸"],
          ["H₂O", "36 Ha", "1.3 × 10⁹"],
          ["Fe₂S₂ (STO-3G)", "≈ 3,000 Ha", "≈ 9 × 10¹²"],
        ],
        caption: "Σ|hᵢ| values from arXiv:1507.08969; M = (Σ|hᵢ|)²/ε² computed by QuantumAtlas. The paper rounds these to 10⁸–10⁹ and about 10¹³.",
      },
    },
    {
      h: "Shots in software",
      p: [
        "The Qiskit paper describes two primitives. A sampler runs circuits and returns measurement outcomes, the raw shots; an estimator returns expectation values, handling the grouping, measurement-basis changes and post-processing. Both can run inside a runtime environment co-located with the quantum processor to reduce the latency of quantum-classical loops.",
        "On hardware, wall-clock time is roughly shots × (circuit duration + measurement + reset), plus queueing and compilation. Wecker et al. assumed 1 µs gate and measurement times in their estimates; at that speed 10⁹ shots of even a short circuit take minutes to hours, and 10¹⁹ would take far longer than any practical budget.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Shots to resolve a small energy difference",
      setup: "QuantumAtlas calculation. Two candidate states differ in ⟨O⟩ by 0.02, with variance about 1 for each. We want the difference to be 3 standard errors.",
      steps: [
        "Standard error of a difference of two independent means: √(2/N).",
        "Require 3√(2/N) ≤ 0.02, so √(2/N) ≤ 0.00667.",
        "N ≥ 2/0.00667² = 45,000 shots per state.",
        "Halving the difference to 0.01 needs 180,000 shots per state.",
      ],
      result: "Small differences are expensive: shots scale as 1/(difference)². QuantumAtlas calculation.",
    },
    {
      title: "Reproducing Wecker et al.'s H₂O estimate",
      setup: "QuantumAtlas calculation with Σ|hᵢ| = 36 Ha and ε = 1 mHa.",
      steps: [
        "M ≈ 36² / (10⁻³)² = 1,296 / 10⁻⁶.",
        "M ≈ 1.3 × 10⁹ samples per energy evaluation.",
        "At 1 µs per shot, ignoring all overhead: 1,300 s, about 22 minutes, per evaluation.",
        "An optimisation needing 1,000 evaluations would take about 15 days of continuous running.",
      ],
      result: "Even small molecules make shot counts the bottleneck. QuantumAtlas calculation from the paper's inputs; the 1,000 evaluations are illustrative.",
    },
    {
      title: "How many shots for a 95% guarantee?",
      setup: "QuantumAtlas calculation with Hoeffding's inequality.",
      steps: [
        "ε = 0.05, δ = 0.05: N = ln(40)/(2 × 0.0025) = 738.",
        "ε = 0.01, δ = 0.05: N = 18,445.",
        "ε = 0.01, δ = 0.001: N = ln(2,000)/(2 × 10⁻⁴) = 38,005.",
        "The confidence level enters only logarithmically; the precision enters as 1/ε².",
      ],
      result: "Tightening precision is far more costly than tightening confidence. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "With 400 shots and p = 0.5, what is the standard error?",
      a: "√(0.25/400) = 0.025.",
    },
    {
      q: "By what factor must shots increase to cut the error by 10?",
      a: "100.",
    },
    {
      q: "Using M ≈ (Σ|hᵢ|)²/ε², how many samples for Σ|hᵢ| = 5 Ha and ε = 10 mHa?",
      a: "25 / 10⁻⁴ = 250,000.",
    },
    {
      q: "What do Qiskit's sampler and estimator primitives return?",
      a: "The sampler returns measurement outcomes; the estimator returns post-processed expectation values.",
    },
    {
      q: "Do more shots fix a 2% readout bias?",
      a: "No. They shrink random error; a systematic bias needs calibration or mitigation.",
    },
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Dictionary: expectation value", href: "/dictionary/expectation-value" },
  ],
  sources: [
    {
      label: "Wecker, Hastings and Troyer, Towards Practical Quantum Variational Algorithms, arXiv:1507.08969",
      note: "arXiv abstract page and PDF opened 9 December 2026. Measurement-count formula, molecular Σ|hᵢ| values, Fe₂S₂ estimate, Hubbard estimate, 1 µs assumption.",
      href: "https://arxiv.org/abs/1507.08969",
    },
    {
      label: "Javadi-Abhari et al., Quantum computing with Qiskit, arXiv:2405.08810",
      note: "arXiv abstract page and PDF opened 9 December 2026. Sampler and estimator primitives, runtime environment.",
      href: "https://arxiv.org/abs/2405.08810",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Binomial sampling simulations, Hoeffding counts and shot estimates computed with NumPy on 9 December 2026.",
    },
  ],
};
