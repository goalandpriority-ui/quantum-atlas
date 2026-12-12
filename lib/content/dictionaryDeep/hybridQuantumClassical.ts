import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const hybridQuantumClassical: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Every quantum computation is partly classical",
      p: [
        "Hybrid quantum-classical computing splits a task between a quantum processor and classical computers, each doing what it is good at. In one sense every quantum computation is hybrid: classical computers compile the circuit, generate control pulses, read out measurement results and post-process them. The term is used more specifically for workflows where classical and quantum steps alternate and depend on each other, such as variational algorithms, error-correction decoding, and circuits that change based on mid-circuit measurements.",
        "What matters in practice is the timescale of the loop. A variational optimiser can wait seconds between quantum jobs; a decoder in error correction must keep up with microsecond cycles; feed-forward within a circuit must act before the qubits decohere.",
      ],
    },
    {
      h: "Loops at different speeds",
      table: {
        head: ["Pattern", "Loop time", "Where classical work runs", "Example"],
        rows: [
          ["Variational outer loop", "Seconds to minutes per iteration", "Cloud or local workstation", "VQE, QAOA, quantum machine learning training"],
          ["Batch post-processing", "After all shots", "Any classical computer", "Error mitigation, classical shadows, sample-based diagonalisation"],
          ["Real-time decoding", "About 1 µs per cycle for superconducting surface codes", "FPGAs, ASICs or GPUs next to the control system", "Fault-tolerant memory and logic"],
          ["Mid-circuit feed-forward", "Well under the coherence time", "Control electronics", "Teleportation corrections, dynamic circuits, magic-state injection"],
          ["Quantum-centric supercomputing", "Mixed", "HPC centre with a co-located quantum processor", "Workflows that split large problems into quantum and classical parts"],
        ],
      },
    },
    {
      h: "Why hybrid design matters",
      list: [
        "Latency: if the classical step is slow, qubits idle and decohere, or the whole computation slows down.",
        "Bandwidth: error correction produces syndrome data continuously, which must be moved and decoded at the same rate.",
        "Division of labour: classical computers handle everything that does not need quantum effects, keeping quantum circuits as short as possible.",
        "Overall speedup: if the quantum step is a small part of the total runtime, accelerating it gains little.",
      ],
    },
    {
      h: "Sample-based methods",
      p: [
        "A recent strand of hybrid work uses the quantum computer to produce samples (bitstrings) that identify an important subspace, and a classical supercomputer then diagonalises the Hamiltonian restricted to that subspace. Robledo-Moreno and colleagues reported chemistry calculations of this kind in 2024, pairing an IBM Heron processor with the Fugaku supercomputer and circuits of up to 77 qubits. The quantum device need not be error-free, because the classical step checks and refines what the samples suggest; whether this gives advantage over purely classical methods is still being tested.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Syndrome bandwidth for a decoder",
      setup: "A distance-7 rotated surface code has d² − 1 = 48 ancilla qubits measured every cycle. Cycle time 1.1 µs (as in Google's 2024 experiment).",
      steps: [
        "Bits per cycle: 48",
        "Rate: 48 / 1.1 µs ≈ 44 million bits per second for one logical qubit",
        "100 logical qubits: about 4.4 billion bits per second",
      ],
      result: "The decoder must process this stream continuously with bounded delay. If it falls behind, the backlog grows and the computation stalls.",
    },
    {
      title: "Is the feed-forward fast enough?",
      setup: "A qubit has T₂ = 100 µs. Compare a classical decision taking 1 µs on control electronics with one taking 1 ms over a network.",
      steps: [
        "1 µs: coherence loss ≈ 1 − e^(−0.01) ≈ 1%",
        "1 ms: e^(−10) ≈ 4.5 × 10⁻⁵ coherence left",
      ],
      result: "Feed-forward must happen in the control system, not over a network.",
    },
    {
      title: "Variational loop wall-clock time",
      setup: "200 optimiser iterations. Each needs 101 circuit jobs (1 cost plus 2 × 50 gradient evaluations), each taking 0.5 s on the device plus 2 s of queue and network overhead.",
      steps: [
        "Per job: 2.5 s",
        "Per iteration: 101 × 2.5 ≈ 252 s",
        "Total: 200 × 252 s ≈ 50,500 s ≈ 14 hours",
      ],
      result: "80% of the time is overhead. Running jobs in a reserved session or batching circuits cuts most of it, which is why providers offer such modes.",
    },
  ],
  practice: [
    { q: "Why must error-correction decoding run near the quantum hardware?", a: "It must keep up with microsecond cycles; network latency is too large." },
    { q: "Name a hybrid pattern that tolerates seconds of latency.", a: "A variational optimiser's outer loop (or batch post-processing)." },
    { q: "If the quantum part is 20% of a workflow's runtime and becomes instantaneous, what is the overall speedup?", a: "1/0.8 = 1.25." },
    { q: "What is mid-circuit feed-forward?", a: "Using a measurement result during the circuit to decide later gates." },
    { q: "How many ancilla measurements per cycle does a distance-5 rotated surface code produce?", a: "5² − 1 = 24." },
  ],
  tryIt: [
    { label: "VQE and QAOA Playground", href: "/vqe-qaoa-playground" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Teleportation Lab", href: "/quantum-teleportation-lab" },
    { label: "Dictionary: decoder", href: "/dictionary/decoder" },
    { label: "Dictionary: variational quantum algorithm", href: "/dictionary/variational-quantum-algorithm" },
  ],
  sources: [
    { label: "J. Robledo-Moreno, M. Motta, H. Haas et al., “Chemistry beyond the scale of exact diagonalization on a quantum-centric supercomputer”, arXiv:2405.05068", note: "Opened 12 Dec 2026. A Heron processor with the Fugaku supercomputer; quantum samples give ground-state energy upper bounds for N₂ and iron-sulfur clusters, with circuits up to 77 qubits.", href: "https://arxiv.org/abs/2405.05068" },
    { label: "A. Peruzzo et al. (2014)", note: "First VQE, a hybrid loop.", href: "/research/peruzzo-variational-eigensolver-2014" },
    { label: "Google Quantum AI, “Quantum error correction below the surface code threshold” (2024)", note: "Cycle time and real-time decoding.", href: "/research/google-below-threshold-2024" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
