import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumVolume: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "A whole-system benchmark in one number",
      p: [
        "Quantum volume (QV), introduced by IBM researchers in 2019, measures the largest square random circuit a quantum computer can run well: n qubits and n layers. Each layer pairs up the qubits at random and applies a random two-qubit unitary to each pair. The device passes at size n if it produces “heavy” outputs often enough, and the quantum volume is 2ⁿ for the largest n that passes. Because it runs real circuits after compilation, it reflects gate errors, measurement errors, crosstalk, connectivity and compiler quality together, not just qubit count.",
        "The QuantumAtlas quantum volume lab and its guides cover the protocol step by step. This entry gives the definition, the key numbers and how to interpret a reported value.",
      ],
    },
    {
      h: "The heavy-output test",
      p: [
        "For each random circuit, a classical computer works out the ideal probability of every output bitstring and finds the median. Bitstrings above the median are heavy. An ideal device on deep random circuits returns a heavy bitstring with probability about (1 + ln 2)/2 ≈ 0.85; a completely noisy device returns one half the time. The device passes if its heavy-output probability, averaged over many circuits, is above 2/3 with about 97.5% one-sided confidence (the mean minus two standard errors must exceed 2/3).",
      ],
      formula: [
        "QV = 2ⁿ,  n = largest passing width (= depth)",
        "ideal heavy-output probability → (1 + ln 2)/2 ≈ 0.847",
        "pass:  h̄ − 2σ > 2/3,   σ ≈ √(h̄(1 − h̄)/N_circuits)",
      ],
    },
    {
      h: "Rough link to error rates",
      p: [
        "If noise acts like global depolarisation with overall fidelity f, the heavy-output probability is about f × 0.847 + (1 − f) × 0.5. Passing needs f > (2/3 − 0.5)/(0.847 − 0.5) ≈ 0.48. A model circuit of width n has n layers of n/2 two-qubit blocks, so roughly n²/2 blocks before any routing SWAPs. That gives a quick estimate of the largest n a given block error allows, though real results also depend on connectivity, measurement and compilation.",
      ],
    },
    {
      h: "What QV does not tell you",
      list: [
        "It caps at the square-circuit size, so a device with many more qubits than log₂(QV) gains nothing on the metric from the extra qubits.",
        "It uses random circuits, not application circuits; structured circuits can do better or worse.",
        "Results depend on compiler optimisations, which is intended but makes it partly a software benchmark.",
        "It grows exponentially by definition: QV 2²⁰ versus 2¹⁰ is a factor of a thousand in the metric but only twice the circuit width.",
        "It requires classical simulation of every model circuit, which becomes impossible beyond roughly 50 qubits, so it cannot be measured on large devices.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Required fidelity",
      setup: "Use the depolarising model h = 0.847 f + 0.5(1 − f).",
      steps: [
        "Set h = 2/3",
        "f = (0.6667 − 0.5)/(0.8466 − 0.5) ≈ 0.481",
      ],
      result: "The whole compiled circuit must keep about 48% of its fidelity to pass (ignoring statistics).",
    },
    {
      title: "Largest width from block error",
      setup: "Each two-qubit block has error e, and the circuit has n²/2 blocks. Fidelity is (1 − e)^(n²/2). Find the largest n with f > 0.48.",
      steps: [
        "e = 0.5%: n²/2 < ln 0.48 / ln 0.995 ≈ 146 → n ≤ 17",
        "e = 2%: n²/2 < ln 0.48 / ln 0.98 ≈ 36 → n ≤ 8",
      ],
      result: "Under this simple model, cutting the block error by four roughly doubles the passing width. Routing SWAPs on limited connectivity and readout errors push the real answer lower.",
    },
    {
      title: "Statistics decide the pass",
      setup: "A device's mean heavy-output probability is 0.70 at width n.",
      steps: [
        "100 circuits: σ = √(0.7 × 0.3/100) ≈ 0.046, lower bound 0.70 − 0.092 = 0.608, fail",
        "1,000 circuits: σ ≈ 0.0145, lower bound ≈ 0.671, pass",
      ],
      result: "The same device fails or passes depending on how many circuits were run. The criterion asks for confidence, not just a mean above 2/3.",
    },
  ],
  practice: [
    { q: "What is the quantum volume of a device that passes at n = 5 but not 6?", a: "2⁵ = 32." },
    { q: "What is a heavy output?", a: "A bitstring whose ideal probability is above the median for that circuit." },
    { q: "What heavy-output probability does a fully noisy device give?", a: "0.5." },
    { q: "Why can't QV be measured on a 100-qubit square circuit?", a: "Each model circuit's ideal probabilities must be computed classically, which is infeasible at that size." },
    { q: "Does QV include the effect of the compiler?", a: "Yes. Compilation affects circuit depth and error, so a better compiler can raise QV." },
  ],
  tryIt: [
    { label: "Quantum Volume Lab", href: "/quantum-volume-lab" },
    { label: "Guide: what quantum volume is", href: "/quantum-volume-lab/what-quantum-volume-is" },
    { label: "Guide: what quantum volume does not tell you", href: "/quantum-volume-lab/what-quantum-volume-does-not-tell-you" },
    { label: "Dictionary: algorithmic qubits", href: "/dictionary/algorithmic-qubits" },
  ],
  sources: [
    { label: "A. W. Cross, L. S. Bishop, S. Sheldon, P. D. Nation and J. M. Gambetta, “Validating quantum computers using randomized model circuits”, arXiv:1811.12926 (Physical Review A 100, 032328, 2019)", note: "Opened 12 Dec 2026. Defines quantum volume from the largest random circuit of equal width and depth that succeeds (Eq. 7: log₂ V_Q = argmax_m min(m, d(m))), where success means a heavy-output probability above 2/3 with confidence.", href: "https://arxiv.org/abs/1811.12926" },
    { label: "S. Aaronson and L. Chen, “Complexity-theoretic foundations of quantum supremacy experiments”, arXiv:1612.05903 (2016)", note: "Opened 12 Dec 2026. Section 3.3 defines Heavy Output Generation (HOG): output strings at least 2/3 of which have more than the median probability in the circuit's output distribution.", href: "https://arxiv.org/abs/1612.05903" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
