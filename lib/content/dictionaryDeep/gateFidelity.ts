import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const gateFidelity: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "What the number means",
      p: [
        "Gate fidelity measures how close a real, noisy gate is to the ideal one. The most quoted version is the average gate fidelity: prepare input states uniformly at random, apply the noisy gate, and compute the average overlap of the output with what the ideal gate would have produced. A two-qubit gate fidelity of 99.9% means an average error of about 10⁻³ per gate. The error rate r = 1 − F is often more useful, because errors add up roughly linearly over a circuit.",
      ],
      formula: [
        "average gate fidelity:  F_avg = ∫ ⟨ψ|U† 𝓔(|ψ⟩⟨ψ|) U|ψ⟩ dψ",
        "process (entanglement) fidelity:  F_avg = (d·F_pro + 1)/(d + 1),  d = 2ⁿ",
        "error rate:  r = 1 − F_avg",
      ],
    },
    {
      h: "How it is measured",
      table: {
        head: ["Method", "What it gives", "Caveats"],
        rows: [
          ["Randomized benchmarking (RB)", "Average error per Clifford gate, separated from preparation and measurement error", "Assumes noise that does not depend much on the gate or time; averages over gates"],
          ["Interleaved RB", "Error of one specific gate", "Estimate has a systematic uncertainty band"],
          ["Cross-entropy benchmarking (XEB)", "Error per layer of random circuits", "Needs classical simulation of the circuits"],
          ["Process tomography", "Full description of the noisy operation", "Cost grows exponentially; mixes in state-preparation and measurement errors"],
          ["Gate set tomography", "Self-consistent model of all gates, preparations and measurements", "Expensive but detailed"],
        ],
      },
    },
    {
      h: "Reading fidelity claims carefully",
      list: [
        "Best versus median: a 'record' pair of qubits may be far better than the typical pair on the same chip.",
        "Isolated versus in context: gates measured alone can look better than in a full circuit, where crosstalk and idle errors add up.",
        "Average versus worst case: average fidelity can hide coherent errors, which add up in amplitude and can grow quadratically with circuit depth.",
        "Leakage: some protocols do not count population that leaves the qubit subspace.",
        "Native versus compiled: the fidelity of a native gate is not the fidelity of a CNOT built from it.",
      ],
    },
    {
      h: "Coherence limit",
      p: [
        "Even a perfectly calibrated gate suffers from decoherence while it runs. For amplitude damping alone, the average error during a gate of length t is about t/(3T₁) when t ≪ T₁. Comparing measured errors with this limit shows how much of a gate's error comes from calibration and control rather than from the qubit's lifetime.",
      ],
      formula: [
        "r_coherence ≈ t / (3T₁)   (amplitude damping, t ≪ T₁)",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Process fidelity to average fidelity",
      setup: "A two-qubit gate has process fidelity 0.99. Convert to average fidelity.",
      steps: [
        "d = 4",
        "F_avg = (4 × 0.99 + 1)/5 = 0.992",
      ],
      result: "The two numbers differ; check which one a paper or data sheet quotes before comparing.",
    },
    {
      title: "The T₁ limit for a gate",
      setup: "T₁ = 100 µs. Find the amplitude-damping error for a 50 ns gate and a 300 ns gate.",
      steps: [
        "50 ns: 50 × 10⁻⁹ / (3 × 10⁻⁴) ≈ 1.7 × 10⁻⁴",
        "300 ns: ≈ 1.0 × 10⁻³",
        "A numerical average over random input states gives the same values",
      ],
      result: "A slow two-qubit gate on this qubit cannot do better than about 99.9% from T₁ alone.",
    },
    {
      title: "How far does 99.9% get you?",
      setup: "A circuit has 1,000 two-qubit gates at 99.9% fidelity. Estimate the chance of no gate error.",
      steps: [
        "0.999¹⁰⁰⁰ ≈ 0.368 ≈ e⁻¹",
      ],
      result: "A rule of thumb: you can run about 1/r gates before an error becomes likely. Beyond that, error mitigation or correction is needed.",
    },
  ],
  practice: [
    { q: "A gate has fidelity 99.5%. What is its error rate?", a: "0.5% (5 × 10⁻³)." },
    { q: "Why does randomized benchmarking separate gate errors from measurement errors?", a: "Measurement and preparation errors only affect the fitted offset; the decay rate with sequence length gives the gate error." },
    { q: "Why can average fidelity understate coherent errors?", a: "Coherent errors add in amplitude, so their effect in long circuits can grow faster than the average error per gate suggests." },
    { q: "What is the T₁-limited error of a 100 ns gate with T₁ = 200 µs?", a: "1 × 10⁻⁷ / (6 × 10⁻⁴) ≈ 1.7 × 10⁻⁴." },
    { q: "Convert a single-qubit process fidelity of 0.999 to average fidelity.", a: "(2 × 0.999 + 1)/3 ≈ 0.9993." },
  ],
  tryIt: [
    { label: "Coherence and gate error calculator", href: "/calculators/coherence-gate-error-calculator" },
    { label: "Circuit success probability calculator", href: "/calculators/circuit-success-probability-calculator" },
    { label: "Dictionary: randomized benchmarking", href: "/dictionary/randomized-benchmarking" },
    { label: "Dictionary: cross-entropy benchmarking", href: "/dictionary/cross-entropy-benchmarking" },
  ],
  sources: [
    { label: "M. A. Nielsen, “A simple formula for the average gate fidelity of a quantum dynamical operation”, arXiv:quant-ph/0205035 (Physics Letters A 303, 249, 2002)", note: "Opened 12 Dec 2026. Eq. (3), due to the Horodeckis: F_avg = (d·F_e + 1)/(d + 1).", href: "https://arxiv.org/abs/quant-ph/0205035" },
    { label: "E. Magesan, J. M. Gambetta and J. Emerson, “Robust randomized benchmarking of quantum processes”, arXiv:1009.3639 (Physical Review Letters 106, 180504, 2011)", note: "Opened 12 Dec 2026. Randomized benchmarking estimates an average error rate under general time- and gate-dependent noise.", href: "https://arxiv.org/abs/1009.3639" },
    { label: "R. Blume-Kohout, J. K. Gamble, E. Nielsen et al., “Demonstration of qubit operations below a rigorous fault tolerance threshold with gate set tomography”, arXiv:1605.07674 (Nature Communications 8, 14485, 2017)", note: "Opened 12 Dec 2026. Gate set tomography on a trapped-ion qubit; diamond-norm error ≤ 6.7×10⁻⁴ with over 95% confidence.", href: "https://arxiv.org/abs/1605.07674" },
    { label: "QuantumAtlas worked-example check", note: "Fidelity conversions and the amplitude-damping limit recomputed in NumPy (with a 20,000-state average) on 8 December 2026." },
  ],
};
