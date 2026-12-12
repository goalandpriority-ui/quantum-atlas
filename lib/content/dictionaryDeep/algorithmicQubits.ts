import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. The metric definition is from IonQ's published description, opened 12 Dec 2026.
export const algorithmicQubits: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "A vendor metric for usable width",
      p: [
        "Algorithmic qubits (#AQ) is a benchmark introduced by IonQ to describe how many qubits a machine can use in real algorithm circuits. Raw qubit count does not answer that, because noise limits how many gates can run before the result is lost. In IonQ's published definition, a system has #AQ = N if it runs a set of benchmark circuits, taken from the QED-C application-oriented benchmark repository, at widths up to N with up to N² two-qubit (CX) gates, and each circuit's result fidelity, minus its statistical error, stays above a threshold of 1/e ≈ 0.37.",
        "It is a metric defined and reported by one company about its own and others' systems. Numbers quoted with it are that company's claims unless independently reproduced, and the definition has changed over time. Treat it as one view among several, not a neutral ranking.",
      ],
    },
    {
      h: "How it compares with other metrics",
      table: {
        head: ["Metric", "Circuits", "Depth assumed", "Result reported"],
        rows: [
          ["Qubit count", "None", "None", "Physical qubits on the chip"],
          ["Quantum volume", "Random square model circuits", "Depth = width", "2ⁿ for the largest passing n"],
          ["Algorithmic qubits", "Application-style benchmark circuits", "Up to width² two-qubit gates", "Largest passing width N"],
          ["Layer fidelity / EPLG", "Layers of two-qubit gates across the chip", "One layer, measured at scale", "Error per layered gate"],
          ["Logical qubits", "Error-corrected memory or gates", "Many cycles", "Number of logical qubits and their error rates"],
        ],
        caption: "EPLG (error per layered gate) was proposed by McKay and colleagues in 2023 and measured on IBM processors.",
      },
    },
    {
      h: "Why N² gates",
      p: [
        "Many algorithms of interest use a number of two-qubit gates that grows faster than their width; a quadratic budget is a simple stand-in. The consequence is that each increase in #AQ demands a sharp drop in error. Under a simple model where every two-qubit gate keeps a fraction (1 − e) of the fidelity, passing at N requires (1 − e)^(N²) > 1/e, which means e ≲ 1/N².",
      ],
      formula: [
        "pass at width N (simple model):  (1 − e)^(N²) > 1/e",
        "⇒  e < 1 − exp(−1/N²) ≈ 1/N²",
      ],
    },
    {
      h: "Reading an #AQ claim",
      list: [
        "Check which benchmark suite version and which circuits were included; dropping hard circuits changes the result.",
        "Check whether error mitigation was used and whether it counts towards passing.",
        "Compare with metrics the same device reports elsewhere, such as two-qubit gate fidelity and quantum volume.",
        "Remember that a single number cannot capture speed (circuit layers per second), which matters for practical use.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Gate error needed for a given #AQ",
      setup: "Use the simple model (1 − e)^(N²) > 1/e for N = 20, 36 and 64.",
      steps: [
        "N = 20: 400 gates, e < 0.25%",
        "N = 36: 1,296 gates, e < 0.077%",
        "N = 64: 4,096 gates, e < 0.024%",
      ],
      result: "Each step up asks for roughly ten times fewer errors per gate across the circuit. This model ignores readout and single-qubit errors, so real requirements are tighter.",
    },
    {
      title: "Same device, two metrics",
      setup: "Suppose a device's effective two-qubit error is 0.5%. Estimate the QV width from the quantum volume entry's model (n²/2 blocks, f > 0.48) and #AQ from the model here.",
      steps: [
        "QV model: n ≤ 17",
        "#AQ model: (0.995)^(N²) > 0.368 → N² < 199.5 → N ≤ 14",
      ],
      result: "The two metrics give different widths for the same hardware because they assume different circuit sizes. Neither is the ‘true’ number of useful qubits.",
    },
    {
      title: "Readout tightens the gate budget",
      setup: "At N = 20, add a 1% readout error on each of the 20 measured qubits to the simple model.",
      steps: [
        "Readout survival: 0.99²⁰ ≈ 0.818",
        "Gates must now keep 0.368 / 0.818 ≈ 0.450 of the fidelity",
        "(1 − e)⁴⁰⁰ > 0.450 → e < 0.20%, down from 0.25% without readout error",
      ],
      result: "Every other error source eats into the same 1/e budget, so the two-qubit error alone overstates what a device can reach.",
    },
    {
      title: "From width to gate count",
      setup: "A vendor claims #AQ = 25.",
      steps: [
        "Two-qubit gate budget: 25² = 625",
      ],
      result: "The claim means benchmark circuits on 25 qubits with up to about 625 two-qubit gates passed the 1/e fidelity threshold, according to the vendor's tests.",
    },
  ],
  practice: [
    { q: "Who introduced the algorithmic qubits metric?", a: "IonQ." },
    { q: "What is the fidelity threshold used for passing?", a: "1/e, about 0.37, according to IonQ's published definition." },
    { q: "How many two-qubit gates are allowed at #AQ = 30?", a: "Up to 900." },
    { q: "Is #AQ an independent standard?", a: "No. It is a vendor-defined metric; claims made with it should be treated as the vendor's claims." },
    { q: "Why does #AQ require rapidly falling error rates?", a: "The gate budget grows as N², so the allowed error per gate falls roughly as 1/N²." },
  ],
  tryIt: [
    { label: "Quantum Volume Lab", href: "/quantum-volume-lab" },
    { label: "Circuit success probability calculator", href: "/calculators/circuit-success-probability-calculator" },
    { label: "Dictionary: quantum volume", href: "/dictionary/quantum-volume" },
    { label: "Dictionary: circuit depth", href: "/dictionary/circuit-depth" },
  ],
  sources: [
    { label: "IonQ, “Algorithmic Qubits: A Better Single-Number Metric” (IonQ resources page, last updated 23 January 2025)", note: "Opened 12 Dec 2026. #AQ = N when every benchmark circuit, taken from the QED-C repository, has width at most N and at most N² CX gates, and its classical fidelity minus statistical error exceeds the threshold t = 1/e ≈ 0.37.", href: "https://ionq.com/resources/algorithmic-qubits-a-better-single-number-metric" },
    { label: "T. Lubinski, S. Johri, P. Varosy et al., “Application-oriented performance benchmarks for quantum computing”, arXiv:2110.03137 (IEEE Transactions on Quantum Engineering, 2023)", note: "Opened 12 Dec 2026. Open-source suite that maps result fidelity as a function of circuit width and depth across many algorithms.", href: "https://arxiv.org/abs/2110.03137" },
    { label: "D. C. McKay, I. Hincks, E. J. Pritchett, M. Carroll, L. C. G. Govia and S. T. Merkel, “Benchmarking quantum processor performance at scale”, arXiv:2311.05933 (2023)", note: "Opened 12 Dec 2026. Defines error per layered gate (EPLG) from layer fidelity on a connected chain of two-qubit gates; reports EPLG at N = 80 on two IBM processors.", href: "https://arxiv.org/abs/2311.05933" },
    { label: "A. W. Cross et al., “Validating quantum computers using randomized model circuits” (2019)", note: "Quantum volume, for comparison.", href: "/research/cross-quantum-volume-2019" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
