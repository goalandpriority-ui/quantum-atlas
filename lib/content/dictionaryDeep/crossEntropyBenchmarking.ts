import type { DictionaryTerm } from "../dictionary";

// Toy example computed with NumPy on 8 Dec 2026.
export const crossEntropyBenchmarking: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Scoring samples against ideal probabilities",
      p: [
        "Cross-entropy benchmarking (XEB) measures how well a quantum processor samples from the output distribution of a circuit. Run a circuit many times and collect bitstrings. Then compute, on a classical computer, the ideal probability of each bitstring you observed. A faithful device tends to output bitstrings that are more likely than average under the ideal distribution; a device that has lost its quantum signal outputs bitstrings at random, which on average have only typical probability. The linear XEB fidelity turns this into one number, close to 1 for an ideal device on suitable random circuits and close to 0 for random noise.",
        "XEB was introduced for random circuit sampling and used in Google's 2019 quantum supremacy experiment, where it was estimated at about 0.2% for the largest circuits (see the research page). It is also used as a general benchmark for gate quality on smaller circuits.",
      ],
      formula: [
        "linear XEB:  F_XEB = 2ⁿ ⟨P_ideal(xᵢ)⟩ − 1",
        "average over the observed samples xᵢ",
        "Porter–Thomas output, ideal sampler:  ⟨P_ideal⟩ = 2/2ⁿ  →  F_XEB = 1",
        "uniform random sampler:  ⟨P_ideal⟩ = 1/2ⁿ  →  F_XEB = 0",
      ],
    },
    {
      h: "Why random circuits",
      p: [
        "For deep random circuits the ideal output probabilities follow the Porter–Thomas (exponential) distribution, which makes the formula above give 1 for a perfect device. For structured circuits the ideal value differs, so a normalised version divides by the ideal sampler's score. Random circuits also make the noise behave roughly like global depolarisation, in which case F_XEB approximates the circuit's overall fidelity.",
      ],
    },
    {
      h: "Strengths and weaknesses",
      table: {
        head: ["Strength", "Weakness"],
        rows: [
          ["Uses the whole circuit, including crosstalk and idle errors", "Needs the ideal probabilities, which become impossible to compute for large circuits"],
          ["Works with modest sample counts when F is not tiny", "For very small F, millions of samples are needed to separate it from zero"],
          ["Approximates circuit fidelity under random-circuit noise", "Can be spoofed by classical algorithms that bias towards likely bitstrings at reduced fidelity"],
          ["Matches a simple product-of-fidelities error model well", "Not a test of a useful computation"],
        ],
      },
    },
    {
      h: "The verification problem",
      p: [
        "The circuits that matter most for supremacy claims are exactly the ones whose ideal probabilities cannot be computed. Experiments therefore verify XEB on smaller or simplified circuits that can be simulated and extrapolate, relying on a fidelity model. Pan, Chen and Zhang later solved the 2019 sampling task with tensor networks in about 15 hours on 512 GPUs, at an estimated fidelity of about 0.0037, higher than the experiment's, against the original estimate of about 10,000 years, so XEB-based claims are best read with the classical-spoofing literature in mind.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A three-qubit toy",
      setup: "A 3-qubit circuit has ideal probabilities 0.30, 0.20, 0.15, 0.12, 0.10, 0.07, 0.04, 0.02 for its 8 bitstrings (sorted). A noisy device gives 10 samples whose ideal probabilities are 0.30, 0.20, 0.15, 0.30, 0.12, 0.20, 0.10, 0.07, 0.04, 0.15.",
      steps: [
        "Mean ideal probability of samples: 1.63/10 = 0.163",
        "F_XEB = 8 × 0.163 − 1 = 0.304",
        "An ideal sampler would score 8 × Σp² − 1 = 8 × 0.1838 − 1 = 0.470 (not 1, because this distribution is not Porter–Thomas)",
        "Normalised: 0.304 / 0.470 ≈ 0.65",
      ],
      result: "The device keeps about 65% of the ideal signal, with large uncertainty from only 10 samples. A uniform random sampler would score 8 × 0.125 − 1 = 0.",
    },
    {
      title: "Predicting XEB from component errors",
      setup: "Illustrative circuit on 50 qubits with 1,000 single-qubit gates at 0.1% error, 400 two-qubit gates at 0.5% error and 50 readouts at 2% error.",
      steps: [
        "Single-qubit gates: 0.999¹⁰⁰⁰ ≈ 0.368",
        "Two-qubit gates: 0.995⁴⁰⁰ ≈ 0.135",
        "Readout: 0.98⁵⁰ ≈ 0.364",
        "Product ≈ 0.018",
      ],
      result: "The predicted XEB is about 1.8%. Comparing this prediction with measured XEB on smaller circuits is how experiments test the error model.",
    },
    {
      title: "Samples needed to see a small fidelity",
      setup: "For Porter–Thomas output, each sample contributes noise of about 1 to the XEB estimate, so the standard error is about 1/√N. Target: show F = 0.002 at 5 standard errors.",
      steps: [
        "5/√N = 0.002",
        "N = (5/0.002)² = 6.25 × 10⁶",
      ],
      result: "Millions of samples per circuit family, which is why supremacy-scale experiments run for minutes even at high repetition rates.",
    },
  ],
  practice: [
    { q: "What does F_XEB equal for a sampler that outputs uniformly random bitstrings?", a: "0." },
    { q: "Why does XEB need classical simulation?", a: "It needs the ideal probability of each observed bitstring." },
    { q: "What distribution do ideal outputs of deep random circuits follow?", a: "Porter–Thomas (an exponential distribution of probabilities)." },
    { q: "If F ≈ 0.01, about how many samples give a 5-standard-error result?", a: "(5/0.01)² = 250,000." },
    { q: "Is a high XEB proof of a useful quantum computation?", a: "No. It shows faithful sampling from a random circuit, not a useful result." },
  ],
  tryIt: [
    { label: "Random Circuit Sampling Lab", href: "/random-circuit-sampling-lab" },
    { label: "Guide: cross-entropy benchmarking", href: "/random-circuit-sampling-lab/cross-entropy-benchmarking" },
    { label: "Circuit success probability calculator", href: "/calculators/circuit-success-probability-calculator" },
    { label: "Dictionary: randomized benchmarking", href: "/dictionary/randomized-benchmarking" },
  ],
  sources: [
    { label: "F. Arute et al., “Quantum supremacy using a programmable superconducting processor”, Nature 574, 505–510 (2019), Google Research publication page", note: "Opened 12 Dec 2026. 53 qubits; the Sycamore processor takes about 200 seconds to sample one circuit instance a million times, which the authors estimate would take a state-of-the-art supercomputer about 10,000 years.", href: "https://research.google/pubs/quantum-supremacy-using-a-programmable-superconducting-processor/" },
    { label: "F. Pan, K. Chen and P. Zhang, “Solving the sampling problem of the Sycamore quantum circuits”, arXiv:2111.03011 (Physical Review Letters 129, 090502)", note: "Opened 12 Dec 2026. Tensor-network contraction produced a million bitstrings for the 53-qubit, 20-cycle circuit at fidelity about 0.0037 in about 15 hours on 512 GPUs.", href: "https://arxiv.org/abs/2111.03011" },
    { label: "S. Boixo et al., “Characterizing quantum supremacy in near-term devices” (2018)", note: "XEB proposal.", href: "/research/boixo-characterizing-supremacy-2018" },
    { label: "F. Arute et al., “Quantum supremacy using a programmable superconducting processor” (2019)", note: "Linear XEB at scale.", href: "/research/arute-quantum-supremacy-2019" },
    { label: "QuantumAtlas worked-example check", note: "Toy example and products computed in NumPy on 8 December 2026." },
  ],
};
