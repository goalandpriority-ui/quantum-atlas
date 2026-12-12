import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const randomizedBenchmarking: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "One error rate, free of readout errors",
      p: [
        "Randomized benchmarking (RB) estimates the average error per gate by running random sequences of Clifford gates of increasing length m, each followed by the single Clifford that undoes the whole sequence. Ideally every sequence returns the qubit to its starting state. With noise, the probability of getting the starting state back decays with m. Because preparation and measurement errors only affect the start and end, they enter the fit as constants, and the decay rate reflects gate errors alone. That is the main reason RB became the standard way to quote gate quality.",
        "Random Cliffords also average (twirl) the noise into a simple depolarising form, so one number summarises it. The QuantumAtlas RB lab guides go through fitting, sequence lengths and statistics in detail; this entry gives the definitions and the variants you meet in papers.",
      ],
      formula: [
        "survival probability:  F(m) = A pᵐ + B",
        "error per Clifford:  r = (d − 1)(1 − p) / d,   d = 2ⁿ",
        "one qubit:  r = (1 − p)/2;   two qubits:  r = 3(1 − p)/4",
      ],
    },
    {
      h: "Variants",
      table: {
        head: ["Variant", "What it adds", "Output"],
        rows: [
          ["Standard Clifford RB", "Random Cliffords plus inversion", "Average error per Clifford"],
          ["Interleaved RB", "A fixed target gate inserted after every random Clifford", "Estimate of that gate's error, with bounds"],
          ["Simultaneous RB", "Sequences on several qubits at once", "Crosstalk contribution"],
          ["Leakage RB", "Tracks population left in the qubit space", "Leakage and seepage rates"],
          ["Purity (unitarity) RB", "Measures how the state's purity decays", "Splits coherent from incoherent error"],
          ["Direct and mirror RB, cycle benchmarking", "Native gates or circuit layers instead of full Cliffords", "Scales to more qubits"],
        ],
      },
    },
    {
      h: "What the number does and does not say",
      list: [
        "RB reports an average over all input states. The worst-case error, which matters for fault tolerance, can be much larger, especially for coherent errors.",
        "Error per Clifford is not error per native gate: a single-qubit Clifford compiles to more than one physical pulse. A common convention divides by the average number of native gates per Clifford, for example 1.875 in the decomposition Barends and colleagues used (2014); check which convention a paper uses.",
        "Gate-dependent noise and leakage can make the decay non-exponential. A poor fit is a warning, not a detail.",
        "RB says nothing about which error occurred; tomography or gate-set tomography is needed for that.",
      ],
    },
    {
      h: "Interleaved RB",
      p: [
        "To isolate one gate G, run a reference RB experiment and an interleaved one with G after every random Clifford. The ratio of the two decay constants estimates G's error. The estimate comes with systematic bounds that can be wide when the reference error is not much smaller than the gate error.",
      ],
      formula: [
        "r_G ≈ (d − 1)(1 − p_int / p_ref) / d",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Recovering p from two sequence lengths",
      setup: "A single-qubit RB curve with A = B = 0.5 gives survival 0.8702 at m = 100 and 0.6503 at m = 400.",
      steps: [
        "Subtract B: 0.3702 and 0.1503",
        "Ratio: 0.1503 / 0.3702 = p³⁰⁰",
        "p = (0.406)^(1/300) ≈ 0.997",
        "r = (1 − 0.997)/2 = 0.0015",
      ],
      result: "Error per Clifford 0.15%. Real fits use many lengths and random sequences, with A and B fitted too.",
    },
    {
      title: "Per Clifford to per pulse",
      setup: "r = 0.15% per Clifford, and the decomposition uses on average 1.875 native pulses per Clifford.",
      steps: [
        "0.0015 / 1.875 ≈ 0.0008",
      ],
      result: "About 0.08% per native pulse, assuming errors are equal for all pulses. Quoting the per-pulse figure without saying so makes a device look nearly twice as good.",
    },
    {
      title: "Interleaved estimate",
      setup: "Single qubit: p_ref = 0.997, p_int = 0.9955.",
      steps: [
        "p_int / p_ref ≈ 0.99850",
        "r_G = (1 − 0.99850)/2 ≈ 0.00075",
      ],
      result: "The interleaved gate has an estimated error of about 0.075%, smaller than the Clifford average because it is a single native gate.",
    },
    {
      title: "Two-qubit RB",
      setup: "A two-qubit RB experiment gives p = 0.99.",
      steps: [
        "d = 4",
        "r = 3 × (1 − 0.99)/4 = 0.0075",
      ],
      result: "0.75% per two-qubit Clifford. In the construction Córcoles and colleagues used, a two-qubit Clifford contains on average 1.5 CNOTs plus single-qubit gates, so the CNOT error itself is smaller.",
    },
  ],
  practice: [
    { q: "Why are preparation and measurement errors not mixed into the RB error rate?", a: "They only affect the start and end of each sequence, so they enter the fit as the constants A and B." },
    { q: "For one qubit, convert p = 0.996 to an error per Clifford.", a: "(1 − 0.996)/2 = 0.002." },
    { q: "What does interleaved RB estimate?", a: "The error of one specific gate." },
    { q: "Does RB report worst-case error?", a: "No. It reports an average over states; worst-case error can be larger." },
    { q: "What does simultaneous RB reveal?", a: "Crosstalk, by comparing error rates with and without neighbours running." },
  ],
  tryIt: [
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
    { label: "Guide: what randomized benchmarking is", href: "/randomized-benchmarking-lab/what-randomized-benchmarking-is" },
    { label: "Guide: interleaved RB", href: "/randomized-benchmarking-lab/interleaved-randomized-benchmarking" },
    { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" },
  ],
  sources: [
    { label: "E. Knill, D. Leibfried, R. Reichle et al., “Randomized benchmarking of quantum gates”, arXiv:0707.0963 (Physical Review A 77, 012307, 2008)", note: "Opened 12 Dec 2026. Long sequences of randomly chosen gates on trapped-ion qubits; error probability per randomised π/2 pulse 0.00482(17).", href: "https://arxiv.org/abs/0707.0963" },
    { label: "E. Magesan, J. M. Gambetta and J. Emerson, “Characterizing quantum gates via randomized benchmarking”, arXiv:1109.6887 (Physical Review A 85, 042311, 2012)", note: "Opened 12 Dec 2026. Eq. (3.9): zeroth-order model F = A₀pᵐ + B₀ with preparation and measurement errors absorbed in A₀ and B₀; Eq. (3.4): r = (d − 1)(1 − p)/d with d = 2ⁿ.", href: "https://arxiv.org/abs/1109.6887" },
    { label: "E. Magesan, J. M. Gambetta and J. Emerson, “Robust randomized benchmarking of quantum processes”, arXiv:1009.3639 (Physical Review Letters 106, 180504, 2011)", note: "Opened 12 Dec 2026. Randomized benchmarking estimates an average error rate under general time- and gate-dependent noise.", href: "https://arxiv.org/abs/1009.3639" },
    { label: "E. Magesan, J. M. Gambetta, B. R. Johnson et al., “Efficient measurement of quantum gate error by interleaved randomized benchmarking”, arXiv:1203.4550 (Physical Review Letters 109, 080505, 2012)", note: "Opened 12 Dec 2026. Eq. (4): r_est = (d − 1)(1 − p_int/p)/d, a bounded estimate valid when the noise varies little across the Clifford gates.", href: "https://arxiv.org/abs/1203.4550" },
    { label: "R. Barends, J. Kelly, A. Megrant et al., “Logic gates at the surface code threshold: superconducting qubits poised for fault-tolerant quantum computing”, arXiv:1402.4848 (2014)", note: "Opened 12 Dec 2026. Supplementary information: “The average number of single qubit gates per single qubit Clifford is 1.875”, so per-gate error is the per-Clifford error divided by 1.875.", href: "https://arxiv.org/abs/1402.4848" },
    { label: "A. D. Córcoles, J. M. Gambetta, J. M. Chow et al., “Process verification of two-qubit quantum gates by randomized benchmarking”, arXiv:1210.7011 (2012)", note: "Opened 12 Dec 2026. Their construction of the two-qubit Clifford group uses on average 1.5 CNOT gates per Clifford.", href: "https://arxiv.org/abs/1210.7011" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
