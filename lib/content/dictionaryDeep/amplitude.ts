import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const amplitude: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The number behind every probability",
      p: [
        "A probability amplitude is the complex number that quantum mechanics attaches to each possible outcome. Measurement probabilities come from squaring the size of these numbers, but the numbers themselves carry more than probabilities: they have a sign, or more generally a phase, and they add before they are squared. That order of operations, add first and square later, is the whole difference between quantum and classical probability.",
        "Classical probabilities for two routes to the same result simply add, so a result can only become more likely when a second route opens. Amplitudes for two routes can point in opposite directions and cancel, so opening a second route can make a result impossible. Every quantum algorithm that beats a classical one does so by arranging amplitudes so that wrong answers cancel and right answers reinforce.",
      ],
      formula: [
        "state:  |ψ⟩ = Σ_k a_k |k⟩,   Σ_k |a_k|² = 1",
        "Born rule:  P(k) = |a_k|² = a_k* · a_k",
        "two paths to one outcome:  P = |a₁ + a₂|² = |a₁|² + |a₂|² + 2 Re(a₁* a₂)",
      ],
    },
    {
      h: "Magnitude and phase",
      p: [
        "Each amplitude can be written as r·e^(iφ): a magnitude r between 0 and 1 and a phase angle φ. The magnitude fixes the probability of that outcome when you measure in this basis. The phase does not change that probability at all, which is why phases are invisible in a single measurement. Phases become visible only when a later gate mixes outcomes together, because mixing adds amplitudes and the cross term 2 Re(a₁* a₂) depends on the phase difference.",
        "Two kinds of phase need to be kept apart. A phase that multiplies every amplitude by the same factor (a global phase) changes nothing that can ever be measured. A phase that differs between amplitudes (a relative phase) changes interference and therefore changes results after further gates. The states 0.6|0⟩ + 0.8|1⟩ and 0.6|0⟩ − 0.8|1⟩ give the same Z-basis statistics but very different X-basis statistics, as the second worked example shows.",
      ],
    },
    {
      h: "Where amplitudes do the work in algorithms",
      table: {
        head: ["Algorithm or effect", "What happens to the amplitudes"],
        rows: [
          ["Two Hadamards in a row", "The two routes to |1⟩ have amplitudes +½ and −½ and cancel; the routes to |0⟩ add to 1"],
          ["Deutsch–Jozsa", "For a balanced function, the amplitudes of |0…0⟩ from all inputs sum to zero"],
          ["Grover search", "Each iteration moves a little amplitude from unmarked items to the marked one; the marked amplitude grows roughly linearly in the number of iterations, so its probability grows quadratically"],
          ["Quantum Fourier transform", "Phases that rotate with the input value add up only at outcomes that match the period"],
          ["Amplitude estimation", "Estimates an amplitude's size with error falling as 1/M in the number of oracle calls, against 1/√M for repeated sampling"],
        ],
      },
    },
    {
      h: "What amplitudes are not",
      list: [
        "They are not directly measurable. One measurement gives one outcome; many measurements estimate |a_k|², and only with extra circuits can phases be inferred.",
        "They are not the size of a physical wave in space. For many qubits the amplitudes live in a space of 2ⁿ dimensions, not in the room around the device.",
        "They are not a list of hidden answers that the computer reads out. Writing down all 2ⁿ amplitudes is what makes classical simulation expensive, but a quantum computer cannot output them; it can only sample from them.",
        "They are not unique. Multiplying all of them by e^(iθ) gives the same physical state.",
      ],
    },
    {
      h: "Storing amplitudes on a classical computer",
      p: [
        "A state-vector simulator keeps every amplitude in memory. With double-precision complex numbers that is 16 bytes per amplitude, so n qubits need 16 × 2ⁿ bytes. Each extra qubit doubles the memory. This is the simplest way to see why simulating general quantum circuits classically becomes impossible somewhere between 40 and 50 qubits, and why simulators for larger circuits use tensor networks or other tricks that avoid storing every amplitude.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Normalising a state",
      setup: "A calculation gives unnormalised amplitudes (1, 2i, −2) for outcomes |0⟩, |1⟩, |2⟩ of a three-level system.",
      steps: [
        "Squared magnitudes: 1 + 4 + 4 = 9, so the norm is 3",
        "Normalised amplitudes: (1/3, 2i/3, −2/3)",
        "Probabilities: 1/9 ≈ 0.111, 4/9 ≈ 0.444, 4/9 ≈ 0.444",
      ],
      result: "The amplitudes 2i/3 and −2/3 have different phases but equal probabilities. Normalising never changes the ratios between probabilities; it only scales them to sum to 1.",
    },
    {
      title: "Same Z statistics, opposite X statistics",
      setup: "Compare |a⟩ = 0.6|0⟩ + 0.8|1⟩ and |b⟩ = 0.6|0⟩ − 0.8|1⟩. Measuring X is the same as applying H and measuring Z, and H sends |0⟩ to (|0⟩ + |1⟩)/√2 and |1⟩ to (|0⟩ − |1⟩)/√2.",
      steps: [
        "Z basis: both give P(0) = 0.36 and P(1) = 0.64",
        "|a⟩ in the X basis: P(+) = (0.6 + 0.8)² / 2 = 0.98",
        "|b⟩ in the X basis: P(+) = (0.6 − 0.8)² / 2 = 0.02",
      ],
      result: "One minus sign turns a 98% outcome into a 2% outcome. The sign is invisible to one measurement basis and decisive in another.",
    },
    {
      title: "Interferometer with a phase shift",
      setup: "In a balanced two-path interferometer, the two routes to detector 0 carry amplitudes ½ and ½e^(iφ). Set φ = π/3.",
      steps: [
        "P(0) = |½ + ½e^(iφ)|² = cos²(φ/2)",
        "cos²(π/6) = 0.75",
        "If the probabilities simply added: ¼ + ¼ = 0.5 for every φ",
      ],
      result: "Adding amplitudes makes the detector rate swing between 0 and 1 as φ changes; adding probabilities would leave it fixed at 0.5. Seeing that swing is how experiments prove that amplitudes, not probabilities, are what combine.",
    },
    {
      title: "Estimating an amplitude from counts",
      setup: "An outcome has amplitude of size 0.1, so its probability is 0.01. You run 10,000 shots and estimate the amplitude as the square root of the observed frequency.",
      steps: [
        "Standard error of the probability: √(0.01 × 0.99 / 10,000) ≈ 0.00099",
        "Error propagates as σ_a ≈ σ_p / (2a) = 0.00099 / 0.2 ≈ 0.005",
        "Relative error on the amplitude: about 5%; the sign is not measured at all",
      ],
      result: "Small amplitudes are expensive to estimate by sampling. This is the problem that amplitude estimation addresses, at the cost of deeper circuits.",
    },
    {
      title: "Memory for 34 qubits",
      setup: "Store a 34-qubit state vector in double-precision complex numbers (16 bytes each).",
      steps: [
        "Amplitudes: 2³⁴ ≈ 1.7 × 10¹⁰",
        "Memory: 2³⁴ × 16 bytes = 256 GiB",
      ],
      result: "One large server holds it; 35 qubits need 512 GiB and 40 qubits need 16 TiB. The amplitudes are what fill that memory.",
    },
  ],
  practice: [
    { q: "An amplitude is −0.5. What probability does it give?", a: "0.25. The sign does not affect the probability in this basis." },
    { q: "Why can two routes to the same outcome make it less likely than either route alone?", a: "Amplitudes add before squaring, so amplitudes with opposite phases cancel." },
    { q: "Normalise the amplitudes (3, 4i).", a: "(0.6, 0.8i), since √(9 + 16) = 5." },
    { q: "Which is unobservable: a global phase or a relative phase?", a: "A global phase." },
    { q: "How much memory does a 30-qubit state vector take at 16 bytes per amplitude?", a: "2³⁰ × 16 bytes = 16 GiB." },
  ],
  tryIt: [
    { label: "Lesson: the math of a qubit", href: "/learn/the-math-of-a-qubit" },
    { label: "Lesson: interference, visual", href: "/learn/interference-visual" },
    { label: "Amplitude Estimation Lab", href: "/amplitude-estimation-lab" },
    { label: "Classical simulation memory calculator", href: "/calculators/classical-simulation-memory-calculator" },
    { label: "Dictionary: Born rule", href: "/dictionary/born-rule" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "A. Neumaier, “The Born rule – 100 years ago and today”, arXiv:2502.08545", note: "Opened 11 Dec 2026. Born's two 1926 papers on scattering introduced the probabilistic interpretation, first tied to collision processes rather than to measurement.", href: "https://arxiv.org/abs/2502.08545" },
    { label: "IBM Quantum Learning, Fundamentals of quantum algorithms, “Deutsch–Jozsa algorithm”", note: "Opened 11 Dec 2026. Gives H⊗ⁿ|x⟩ as a normalised sum of (−1)^(x·y)|y⟩, and solves the Bernstein–Vazirani problem (find s from f(x) = s·x) with one query, where classical algorithms need n.", href: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
