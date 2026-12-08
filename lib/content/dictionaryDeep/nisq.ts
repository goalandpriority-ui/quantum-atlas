import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const nisq: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "Where the name comes from",
      p: [
        "NISQ stands for Noisy Intermediate-Scale Quantum. John Preskill introduced the term in a 2018 talk and paper to describe the machines he expected in the near future: tens to a few hundred qubits, too many to simulate easily by brute force, but without error correction, so every gate adds noise that is never removed. “Intermediate-scale” refers to the qubit count; “noisy” is the limiting factor. Preskill was careful to say that whether such devices could solve useful problems was an open question (see the research page).",
        "The term caught on as the name of an era and of a style of algorithm: short circuits, hybrid with classical computers, tolerant of some noise. It is now often contrasted with fault-tolerant (or early fault-tolerant) quantum computing, in which logical qubits protected by error correction run long algorithms.",
      ],
    },
    {
      h: "The depth wall",
      p: [
        "Without error correction, circuit fidelity falls roughly as the product of the individual gate fidelities. With two-qubit error rates around 10⁻³, a circuit can contain a few hundred to a few thousand two-qubit gates before the output is mostly noise. That caps what can be run, regardless of how many qubits are on the chip: adding qubits without lowering error rates mostly adds width that cannot be used deeply.",
      ],
      formula: [
        "circuit fidelity ≈ Π (1 − eᵢ)  ≈  e^(−Σ eᵢ)",
        "gates until fidelity halves:  G ≈ ln 2 / e  (for small e)",
      ],
    },
    {
      h: "Typical NISQ approaches",
      table: {
        head: ["Approach", "Idea", "Main obstacle"],
        rows: [
          ["Variational algorithms (VQE, QAOA)", "Short parameterised circuits tuned by a classical optimiser", "Measurement cost, barren plateaus, competition from classical heuristics"],
          ["Analogue and digital simulation", "Let the device evolve like a physical model", "Verifying results classically at scale"],
          ["Sampling experiments", "Show a task hard to simulate classically", "Not useful by itself; classical algorithms keep improving"],
          ["Error mitigation", "Post-process noisy results to estimate noiseless values", "Sampling cost grows exponentially with circuit size"],
          ["Quantum machine learning", "Quantum circuits as models or kernels", "Unclear advantage; data loading"],
        ],
      },
    },
    {
      h: "What the NISQ era showed",
      list: [
        "Sampling experiments (Google 2019, USTC's Jiuzhang 2020 and later) reached regimes that were hard to simulate at the time, though improved classical methods narrowed several claims.",
        "IBM's 2023 127-qubit kicked-Ising experiment with error mitigation was presented as evidence of utility, not advantage; tensor-network methods later reproduced its results classically (see the research pages).",
        "No NISQ algorithm has yet given a widely accepted practical advantage on a commercially relevant problem (as of the last review date; this is the state of the published literature, not a prediction).",
        "Error rates and control improved enough that error correction below threshold became possible, which is shifting attention towards early fault tolerance.",
      ],
    },
    {
      h: "Is NISQ over?",
      p: [
        "The word is used less in 2025–2026 than in 2019–2022, as companies focus on logical qubits and error correction. But devices without full error correction will remain common for years, and research on what they can do continues. A fair summary is that NISQ describes a kind of machine and a set of methods, not a period with a clean end date.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How deep can a NISQ circuit go?",
      setup: "Two-qubit gate error 0.3%, other errors ignored.",
      steps: [
        "1,000 gates: 0.997¹⁰⁰⁰ ≈ 0.050",
        "Gates until fidelity halves: ln 0.5 / ln 0.997 ≈ 231",
      ],
      result: "Around 200 two-qubit gates keep half the signal; a thousand leave about 5%. Algorithms like Shor's at useful size need billions.",
    },
    {
      title: "The cost of extracting a weak signal",
      setup: "Estimate an expectation value to ±0.01. Without noise, about 1/ε² = 10,000 shots are needed. Noise damps the signal to 5% of its ideal size, and mitigation rescales it.",
      steps: [
        "The effective precision needed on the raw signal is 0.05 × 0.01 = 0.0005",
        "Shots ≈ 1/(0.0005)² = 4 × 10⁶",
      ],
      result: "Damping the signal by 20 times raises the shot count by 400 times. This is the basic reason error mitigation becomes expensive as circuits grow.",
    },
    {
      title: "Why 50 qubits was the landmark",
      setup: "Store a full 50-qubit state vector with 16 bytes per complex amplitude.",
      steps: [
        "2⁵⁰ ≈ 1.13 × 10¹⁵ amplitudes",
        "× 16 bytes ≈ 1.8 × 10¹⁶ bytes ≈ 18 petabytes",
      ],
      result: "Beyond the memory of any single supercomputer, which is why about 50 qubits was seen as the start of hard-to-simulate territory. Methods that avoid storing the full state (tensor networks) shift that boundary for specific circuits.",
    },
  ],
  practice: [
    { q: "What does NISQ stand for?", a: "Noisy Intermediate-Scale Quantum." },
    { q: "Who introduced the term and when?", a: "John Preskill, 2018." },
    { q: "Why does adding qubits not, by itself, help a NISQ device run longer algorithms?", a: "Depth is limited by noise; without lower error rates, the extra qubits cannot be used in deep circuits." },
    { q: "With 0.1% two-qubit error, roughly how many gates halve the fidelity?", a: "About ln 2 / 0.001 ≈ 693." },
    { q: "What usually replaces NISQ as the next stage?", a: "(Early) fault-tolerant quantum computing with error-corrected logical qubits." },
  ],
  tryIt: [
    { label: "Circuit success probability calculator", href: "/calculators/circuit-success-probability-calculator" },
    { label: "Error mitigation overhead calculator", href: "/calculators/error-mitigation-overhead-calculator" },
    { label: "Classical simulation memory calculator", href: "/calculators/classical-simulation-memory-calculator" },
    { label: "VQE and QAOA Playground", href: "/vqe-qaoa-playground" },
    { label: "Dictionary: quantum advantage", href: "/dictionary/quantum-advantage" },
  ],
  sources: [
    { label: "J. Preskill, “Quantum computing in the NISQ era and beyond” (2018)", note: "", href: "/research/preskill-nisq-era-2018" },
    { label: "Y. Kim et al., “Evidence for the utility of quantum computing before fault tolerance” (2023)", note: "", href: "/research/kim-utility-before-fault-tolerance-2023" },
    { label: "J. Tindall et al., tensor-network simulation of the IBM kicked Ising experiment (2024)", note: "", href: "/research/tindall-tensor-network-eagle-kicked-ising-2024" },
    { label: "Y. Quek et al., limits of error mitigation (2024)", note: "", href: "/research/quek-limits-of-error-mitigation-2024" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
