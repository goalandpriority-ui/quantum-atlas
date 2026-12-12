import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed in Python on 8 Dec 2026. Device parameters in the examples are illustrative.
export const randomCircuitSampling: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  useCases: [
    "Testing whether a processor can run circuits that are hard to simulate classically",
    "Benchmarking full-system fidelity with cross-entropy benchmarking",
    "Driving research on classical simulation methods, which have repeatedly narrowed claimed gaps",
  ],
  article: [
    {
      h: "A task designed to be hard to fake",
      p: [
        "Random circuit sampling (RCS) is the task of producing bit strings whose statistics match the output distribution of a randomly chosen quantum circuit. The circuit is built from layers of randomly selected single-qubit gates and a fixed pattern of two-qubit gates, deep enough that the output state is spread over almost all 2ⁿ bit strings with a characteristic, highly uneven pattern of probabilities. A quantum processor runs the circuit and measures. A classical computer, as far as anyone knows, has to simulate the circuit to imitate it, at a cost that grows exponentially with the number of qubits for sufficiently deep circuits.",
        "RCS was chosen for quantum-advantage experiments because it plays to a noisy processor's strengths: it needs no error correction, no useful algorithm and no particular input, only many qubits and good gates. Google's 2019 Sycamore experiment used it with 53 qubits and 20 cycles. The Zuchongzhi team in China later ran up to 56 qubits and 20 cycles (2021), and Google ran 67 qubits at 32 cycles (2023). The task has no known practical use; it is a test of whether a machine can do something classical computers struggle to reproduce.",
        "The QuantumAtlas RCS lab and its guides cover the output distribution (Porter–Thomas statistics) and cross-entropy scoring in depth. This entry looks at the fidelity budget of an RCS experiment, how many samples are needed to see a small signal, why verification is paradoxical, and what limits the claims.",
      ],
      formula: [
        "linear cross-entropy benchmark:  F_XEB = 2ⁿ ⟨p_ideal(x)⟩_samples − 1",
        "ideal sampler:  F_XEB ≈ 1;  uniform random guessing:  F_XEB ≈ 0",
        "fidelity model:  F ≈ Π_gates (1 − e_g) × Π_qubits (1 − e_readout)",
        "statistical error with S samples:  σ ≈ 1/√S (approximate)",
      ],
    },
    {
      h: "How an experiment is scored",
      list: [
        "Choose a random circuit for the device's qubit layout and run it to collect many bit strings.",
        "For each sampled bit string, compute its ideal probability p_ideal(x) on a classical computer. This step is only possible for circuits small or shallow enough to simulate, or for simplified versions of the full circuit.",
        "Average 2ⁿ p_ideal(x) over the samples and subtract 1 to get F_XEB. A device that sampled perfectly would score about 1; one that output uniform noise would score about 0.",
        "Compare the measured score with the fidelity predicted from individual gate and readout errors. Agreement on smaller and simplified circuits supports extrapolation to the full circuit, where the ideal probabilities cannot be computed.",
      ],
    },
    {
      h: "Limits of the claims",
      table: {
        head: ["Issue", "What it means"],
        rows: [
          ["Verification paradox", "The circuits where the claim matters most are the ones whose scores cannot be checked directly; confidence rests on extrapolation"],
          ["Improving classical algorithms", "Google's 2019 paper estimated 10,000 years on a supercomputer. IBM researchers estimated days on the Summit supercomputer using disk storage, and Pan, Chen and Zhang produced a million samples at fidelity about 0.0037 in about 15 hours on 512 GPUs"],
          ["Noise makes it easier to fake", "Aharonov and colleagues (2023) gave a polynomial-time classical algorithm for random circuits with constant noise per gate, so noisy RCS cannot stay classically hard as systems grow unless noise falls"],
          ["No useful output", "Passing an RCS test shows control and fidelity, not the ability to solve a practical problem"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Fidelity budget for a 60-qubit circuit",
      setup: "Illustrative device: 600 two-qubit gates at 0.3% error, 1,200 single-qubit gates at 0.05%, and 1% readout error on each of 60 qubits.",
      steps: [
        "Two-qubit gates: 0.997⁶⁰⁰ ≈ 0.165",
        "Single-qubit gates: 0.9995¹²⁰⁰ ≈ 0.549",
        "Readout: 0.99⁶⁰ ≈ 0.547",
        "Predicted circuit fidelity: 0.165 × 0.549 × 0.547 ≈ 0.050",
      ],
      result: "About 5%: small, but far above zero. RCS experiments run at fidelities like this or lower, which is why the statistics of the score matter so much.",
    },
    {
      title: "Samples needed to see a small fidelity",
      setup: "Expected F_XEB = 0.002 (0.2%). Each sample contributes a value with spread about 1, so σ ≈ 1/√S.",
      steps: [
        "1 million samples: σ ≈ 0.001, so the signal is about 2σ from zero",
        "For a 5σ signal: √S = 5 / 0.002 = 2,500, so S ≈ 6.25 million",
      ],
      result: "Halving the fidelity quadruples the samples needed. In practice, results are combined over many circuits to build significance, and the error bar reported depends on how they are combined.",
    },
    {
      title: "Memory for exact state-vector simulation",
      setup: "Store all amplitudes of a 53-qubit state in single precision (8 bytes per complex amplitude).",
      steps: [
        "2⁵³ ≈ 9.0 × 10¹⁵ amplitudes",
        "× 8 bytes = 2⁵⁶ bytes = 64 PiB",
      ],
      result: "Beyond the memory of any single supercomputer at the time of the 2019 experiment, which is why the classical rebuttals used tensor-network contraction, slicing and approximate methods instead of storing the state.",
    },
  ],
  practice: [
    { q: "What score does an ideal sampler get on the linear XEB?", a: "About 1." },
    { q: "What score does uniform random output get?", a: "About 0." },
    { q: "Why can't the XEB of the full-size circuit be computed directly?", a: "Computing the ideal probabilities requires a classical simulation that is too expensive at that size." },
    { q: "If F_XEB = 0.01, roughly how many samples give a 5σ signal?", a: "(5/0.01)² = 250,000." },
    { q: "Does a successful RCS experiment show a practical quantum advantage?", a: "No. The task has no known practical use." },
  ],
  tryIt: [
    { label: "Random Circuit Sampling Lab", href: "/random-circuit-sampling-lab" },
    { label: "Dictionary: cross-entropy benchmarking", href: "/dictionary/cross-entropy-benchmarking" },
    { label: "Dictionary: quantum supremacy", href: "/dictionary/quantum-supremacy" },
    { label: "Circuit success probability calculator", href: "/calculators/circuit-success-probability-calculator" },
    { label: "Classical simulation memory calculator", href: "/calculators/classical-simulation-memory-calculator" },
  ],
  sources: [
    { label: "S. Boixo, S. V. Isakov, V. N. Smelyanskiy, R. Babbush, N. Ding, Z. Jiang, M. J. Bremner, J. M. Martinis and H. Neven, “Characterizing quantum supremacy in near-term devices”, arXiv:1608.00263 (Nature Physics, 2018)", note: "Opened 12 Dec 2026. Proposes sampling from random circuits as a supremacy test, with cross entropy approximating circuit fidelity and extrapolated beyond the simulable regime; argues about fifty superconducting qubits could suffice.", href: "https://arxiv.org/abs/1608.00263" },
    { label: "Y. Wu et al., “Strong quantum computational advantage using a superconducting quantum processor”, arXiv:2106.14734 (Physical Review Letters 127, 180501, 2021)", note: "Opened 12 Dec 2026. Zuchongzhi, 66 working qubits; random circuit sampling with up to 56 qubits and 20 cycles, estimated at 2–3 orders of magnitude harder to simulate than the 53-qubit Sycamore task.", href: "https://arxiv.org/abs/2106.14734" },
    { label: "A. Morvan et al., “Phase transition in random circuit sampling”, arXiv:2304.11119 (Nature, 2024)", note: "Opened 12 Dec 2026. Random circuit sampling with 67 qubits at 32 cycles, stated to be beyond existing classical supercomputers even accounting for noise.", href: "https://arxiv.org/abs/2304.11119" },
    { label: "E. Pednault, J. A. Gunnels, G. Nannicini, L. Horesh and R. Wisnieff, “Leveraging secondary storage to simulate deep 54-qubit Sycamore circuits”, arXiv:1910.09534 (2019)", note: "Opened 12 Dec 2026. Estimates that, using disk storage on the Summit supercomputer, such circuits could be simulated with high fidelity in a matter of days.", href: "https://arxiv.org/abs/1910.09534" },
    { label: "F. Pan, K. Chen and P. Zhang, “Solving the sampling problem of the Sycamore quantum circuits”, arXiv:2111.03011 (Physical Review Letters 129, 090502)", note: "Opened 12 Dec 2026. Tensor-network contraction produced a million bitstrings for the 53-qubit, 20-cycle circuit at fidelity about 0.0037 in about 15 hours on 512 GPUs.", href: "https://arxiv.org/abs/2111.03011" },
    { label: "F. Arute et al., “Quantum supremacy using a programmable superconducting processor” (2019)", note: "", href: "/research/arute-quantum-supremacy-2019" },
    { label: "D. Aharonov, X. Gao, Z. Landau, Y. Liu and U. Vazirani, “A polynomial-time classical algorithm for noisy random circuit sampling” (2023)", note: "", href: "/research/aharonov-noisy-random-circuit-sampling-2023" },
    { label: "QuantumAtlas worked-example check", note: "Fidelity products, sample counts and memory recomputed in Python on 8 December 2026." },
  ],
};
