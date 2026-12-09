import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const interleavedRandomizedBenchmarking: DictionaryTerm = {
  slug: "interleaved-randomized-benchmarking",
  term: "Interleaved Randomized Benchmarking",
  shortDefinition: "A variant of randomized benchmarking that estimates the error of one specific Clifford gate. It compares an ordinary random-Clifford decay with a second decay in which the target gate is inserted after every random Clifford; the ratio of the two decay constants gives the gate's error, together with a rigorous but often wide bound.",
  category: "Benchmarks & Metrics",
  definition: "Standard randomized benchmarking gives one number: the average error of a random Clifford gate. That is useful for comparing devices but does not say whether, for example, the X/2 pulse is better than the Y/2 pulse. Interleaved randomized benchmarking, introduced in 2012 by Magesan and colleagues from the University of Waterloo, IBM and Raytheon BBN, answers that question. You run two experiments. The reference experiment is ordinary RB. In the interleaved experiment the gate C you care about is placed after every random Clifford, and the sequence is then inverted as usual. Both survival curves decay exponentially; the interleaved one decays faster because it contains extra copies of C. Comparing the two decay constants gives an estimate of C's average error that, like ordinary RB, is insensitive to state-preparation and measurement errors. The method also comes with a bound on how far that estimate can be from the truth; for unfavourable noise that bound can be much wider than the estimate itself.",
  technicalDefinition: "Let p be the decay constant of standard Clifford RB on dimension d, F̄ = A·p^m + B, and p_C that of the interleaved experiment, in which each random Clifford C_i is followed by the target Clifford C before the final inversion. Magesan et al. (arXiv:1203.4550) estimate the average error rate of C as r_C^est = (d − 1)(1 − p_C/p)/d, and show that the true r_C lies in [r_C^est − E, r_C^est + E] with E = min{ (d − 1)[|p − p_C/p| + (1 − p)]/d , 2(d² − 1)(1 − p)/(p d²) + 4√(1 − p)√(d² − 1)/p }. E vanishes when the average Clifford error channel is depolarizing; for Pauli-channel noise the second expression loses its square-root term.",
  analogy: "Timing how long a relay team takes over a fixed course, then repeating the course with the same team but with one particular runner inserted after every leg. The extra slowdown per leg tells you how slow that runner is, without needing a stopwatch accurate enough to time a single leg by itself. If runners help or hinder each other, the estimate can be off, and the bound tells you how much.",
  useCases: [
    "Measuring the error of one named gate, such as a CNOT, CZ or a single-qubit π/2 pulse",
    "Comparing calibrations of the same gate before and after tuning",
    "Testing whether a deliberate miscalibration shows up as the expected change in error",
    "Separating gate error from state-preparation and measurement (SPAM) error when tomography is unreliable",
  ],
  relatedTerms: [
    { slug: "randomized-benchmarking", term: "Randomized Benchmarking" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "spam-errors", term: "SPAM Errors" },
    { slug: "quantum-process-tomography", term: "Quantum Process Tomography" },
    { slug: "coherent-error", term: "Coherent Error" },
    { slug: "cycle-benchmarking", term: "Cycle Benchmarking" },
  ],
  misconceptions: [
    "The interleaved estimate is not guaranteed to be close to the true error. It is exact for depolarizing noise; otherwise the true value can lie anywhere in the bound, which in Magesan et al.'s own experiment was [0, 0.016] around an estimate of 0.003.",
    "Interleaved RB only applies to gates in the Clifford group, because the inversion at the end of each sequence must be a Clifford. A T gate needs other methods.",
    "The estimate is not r_C = 1 − p_C/p. The factor (d − 1)/d converts a decay constant into an average error; for one qubit it halves the ratio.",
    "A lower interleaved estimate for gate A than gate B does not prove A is better when their bounds overlap widely.",
  ],
  comparison: [
    "Interleaved RB vs standard RB: standard RB gives the average error over all Cliffords; interleaved RB isolates one gate by comparing two decays.",
    "Interleaved RB vs process tomography: tomography returns a full process matrix but folds SPAM into it; interleaved RB returns one number insensitive to SPAM. Magesan et al. found tomography giving errors several times larger than interleaved RB on the same gates.",
    "Interleaved RB vs cycle benchmarking: cycle benchmarking estimates the fidelity of a whole multi-qubit cycle using random Pauli twirling, and scales to more qubits; interleaved RB needs full Clifford sequences on the qubits involved.",
    "Interleaved RB vs gate set tomography: GST self-consistently reconstructs every gate including coherent errors, at much higher experimental cost.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Introduced", value: "Magesan, Gambetta, Johnson, Ryan, Chow, Merkel, da Silva, Keefe, Rothwell, Ohki, Ketchen, Steffen, arXiv:1203.4550 (2012)" },
    { label: "Estimate", value: "r_C^est = (d − 1)(1 − p_C/p)/d" },
    { label: "Exact when", value: "The average Clifford error is depolarizing (bound E = 0)" },
    { label: "First experiment", value: "One superconducting transmon; reference r = 0.008 ± 0.002" },
    { label: "X/2 gate result", value: "Estimate 0.003 with bound [0, 0.016]" },
  ],
  article: [
    {
      h: "The two experiments",
      p: [
        "Both experiments use random sequences of m Clifford gates followed by one Clifford that inverts the whole sequence, so that without errors the qubit returns to its starting state. Averaging the survival probability over random sequences gives F̄(m) = A·p^m + B, where A and B absorb state-preparation and measurement errors and p carries the gate error.",
        "In the interleaved experiment the target gate C is inserted after each random Clifford. The random Cliffords still twirl the noise, so the decay is still a single exponential, with a constant p_C that includes the error of C on top of the average Clifford error. If the error channels were depolarizing, p_C would equal p times C's own depolarizing parameter, which is where the ratio p_C/p comes from.",
      ],
      formula: ["F̄(m) = A·p^m + B,   F̄_C(m) = A_C·p_C^m + B_C", "r_C^est = (d − 1)(1 − p_C/p)/d"],
    },
    {
      h: "The bound and why it can be wide",
      p: [
        "Real errors are not depolarizing, so p_C/p is only an estimate of C's depolarizing parameter. Magesan et al. proved that the true average error lies within E of the estimate, where E is the smaller of two expressions. The first depends on how far p_C/p is from p and on the reference error 1 − p. The second contains √(1 − p), so for small reference errors it is much larger than the error itself; it only helps in special cases. If the noise is known to be a Pauli channel, the square-root term drops out.",
        "In practice the first expression usually sets the bound, and it is roughly as large as the reference error plus the difference between the two decays. When the reference Cliffords are noisier than the gate being tested, the bound can easily swamp the estimate.",
      ],
      formula: [
        "E₁ = (d − 1)[ |p − p_C/p| + (1 − p) ]/d",
        "E₂ = 2(d² − 1)(1 − p)/(p d²) + 4√(1 − p)√(d² − 1)/p",
        "E = min(E₁, E₂)",
      ],
    },
    {
      h: "What the 2012 experiment found",
      p: [
        "The demonstration used a single superconducting transmon qubit, 32 random sequences at each length and lengths from 2 to 96 Clifford gates. The reference fit gave p = 0.984 ± 0.004, an average Clifford error of r = 0.008 ± 0.002, which the authors compared with about 0.006 expected from decoherence. Interleaving X/2 gave p_C = 0.978 ± 0.005 and an estimated error of 0.003 ± 0.003, with a bound of [0, 0.016].",
        "Quantum process tomography on the same gates gave noticeably larger errors, 0.011 (+0.011/−0.009) for X/2 and 0.020 (+0.009/−0.008) for Y/2, which the authors attributed to state-preparation and measurement errors that tomography does not separate. They also miscalibrated the X/2 pulse amplitude on purpose. The interleaved estimates (0.003, 0.011 and 0.029 for errors of 0, π/20 and π/10 rad) rose with the deliberate error, and the theoretical extra error from the miscalibration alone, 2(1 − cos²(ε/2))/3, was 0.000, 0.004 and 0.016, inside each bound.",
      ],
      table: {
        head: ["Amplitude error ε", "r_C^est", "Theory for ε only", "Bound on r_C"],
        rows: [
          ["0", "0.003", "0.000", "[0, 0.016]"],
          ["π/20", "0.011", "0.004", "[0, 0.022]"],
          ["π/10", "0.029", "0.016", "[0, 0.058]"],
        ],
        caption: "Deliberately miscalibrated X/2 gate, values from Table I of Magesan et al., arXiv:1203.4550. The measured estimate also includes the gate's other errors, which is why it exceeds the miscalibration-only theory.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Reproducing the X/2 estimate and bound",
      setup: "Use the paper's single-qubit values p = 0.984 and p_C = 0.978 (d = 2).",
      steps: [
        "p_C/p = 0.978/0.984 = 0.99390.",
        "r_C^est = (1/2)(1 − 0.99390) = 0.00305 ≈ 0.003.",
        "E₁ = (1/2)[|0.984 − 0.99390| + 0.016] = (1/2)(0.00990 + 0.016) = 0.01295.",
        "E₂ = 6(0.016)/(0.984·4) + 4√0.016·√3/0.984 = 0.0244 + 0.8906 = 0.915, so E = E₁.",
        "Interval: 0.00305 ± 0.01295, clipped below at zero, gives [0, 0.016].",
      ],
      result: "The recomputed bound matches the published [0, 0.016]. With the Y/2 value p_C = 0.979 the estimate is 0.00254. QuantumAtlas recalculation of published numbers.",
    },
    {
      title: "Miscalibration theory",
      setup: "Check the 'theory' column: a rotation-angle error ε adds an average error 2(1 − cos²(ε/2))/3 on one qubit.",
      steps: [
        "ε = π/20: cos(π/40) = 0.99692, squared 0.99384, so 2(0.00616)/3 = 0.0041.",
        "ε = π/10: cos(π/20) = 0.98769, squared 0.97553, so 2(0.02447)/3 = 0.0163.",
        "Doubling ε roughly quadruples the error, as expected for a small coherent rotation.",
      ],
      result: "0.004 and 0.016, matching Table I. QuantumAtlas calculation.",
    },
    {
      title: "How the bound behaves with better reference gates",
      setup: "Compute estimate and E₁ for an illustrative one-qubit case p = 0.9999, p_C = 0.9997, and a two-qubit case (d = 4) with p = 0.99, p_C = 0.98.",
      steps: [
        "One qubit: r_C^est = (1/2)(1 − 0.99980) = 1.0 × 10⁻⁴; E₁ = (1/2)(|0.9999 − 0.99980| + 0.0001) = 1.0 × 10⁻⁴.",
        "So r_C lies in [0, 2 × 10⁻⁴]: the bound is as large as the estimate.",
        "Two qubits: r_C^est = (3/4)(1 − 0.98990) = 0.0076; E₁ = 0.0076 as well; E₂ = 1.58 is useless.",
      ],
      result: "In these illustrative cases the guaranteed interval is from zero to twice the estimate. The estimate is still informative under typical noise, but the guarantee alone is weak. QuantumAtlas calculation.",
    },
  ],
  practice: [
    { q: "Write the interleaved RB estimate of a gate's error.", a: "r_C^est = (d − 1)(1 − p_C/p)/d, with p the reference decay and p_C the interleaved decay." },
    { q: "For one qubit with p = 0.99 and p_C = 0.985, estimate r_C.", a: "(1/2)(1 − 0.985/0.99) = (1/2)(0.00505) = 0.0025." },
    { q: "When is the interleaved estimate exact?", a: "When the average error channel of the Clifford gates is depolarizing; then the bound E is zero." },
    { q: "Why can interleaved RB not directly benchmark a T gate?", a: "The sequences must stay within the Clifford group so the final inverting gate is a Clifford; T is not a Clifford." },
    { q: "Why did tomography report larger errors than interleaved RB in the 2012 experiment?", a: "The authors attributed it to state-preparation and measurement errors, which tomography folds into the gate estimate and RB separates out." },
  ],
  tryIt: [
    { label: "Interleaved RB guide (simulation)", href: "/randomized-benchmarking-lab/interleaved-randomized-benchmarking" },
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
    { label: "Fitting the decay and SPAM (guide)", href: "/randomized-benchmarking-lab/fitting-the-decay-and-spam" },
  ],
  sources: [
    { label: "E. Magesan et al., “Efficient measurement of quantum gate error by interleaved randomized benchmarking”, arXiv:1203.4550", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the protocol, the estimate and bound formulas, the transmon experiment (32 sequences, lengths 2–96, p and p_C values, tomography comparison) and Table I.", href: "https://arxiv.org/abs/1203.4550" },
    { label: "QuantumAtlas calculation", note: "Estimates, bounds E₁ and E₂ and miscalibration theory values recomputed with NumPy on 9 December 2026; the 10⁻⁴-level and two-qubit decay values are illustrative." },
  ],
};
