import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumSupremacy: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "A milestone, not a useful computation",
      p: [
        "Quantum supremacy means a quantum device doing some well-defined task that no classical computer can do in any reasonable time. The task does not have to be useful. John Preskill proposed the term in 2012 (cited from memory) to name the point at which quantum devices leave classical simulation behind. The word “supremacy” was later criticised, and many researchers now say “beyond-classical” or “quantum computational advantage” for the same idea.",
        "A supremacy claim has three parts: a task, a quantum experiment that does it, and an argument that the best classical method would take much longer. The third part is the weak point, because classical algorithms keep improving, and several claims have been narrowed or overturned after publication.",
      ],
    },
    {
      h: "The tasks used",
      table: {
        head: ["Task", "What the device does", "Why it is believed hard classically"],
        rows: [
          ["Random circuit sampling", "Samples outputs of random gate circuits on many qubits", "Output probabilities are hard to compute; complexity-theory arguments for exact sampling"],
          ["Boson sampling", "Sends identical photons through a large interferometer and samples detection patterns", "Linked to computing matrix permanents, which is #P-hard"],
          ["Gaussian boson sampling", "Uses squeezed light instead of single photons", "Linked to hafnians; also believed hard"],
          ["Simulation of quantum dynamics", "Evolves a many-body system and measures observables", "Entanglement growth defeats tensor-network methods at large times"],
        ],
      },
    },
    {
      h: "Claims and responses",
      list: [
        "Google, 2019: 53-qubit Sycamore sampled random circuits in about 200 seconds; Google estimated 10,000 years on the Summit supercomputer. IBM argued soon after that a disk-based simulation could take days instead (cited from memory), and later tensor-network simulations reproduced the task much faster (see the research page and cited-from-memory notes).",
        "USTC Jiuzhang, 2020: Gaussian boson sampling detecting up to 76 photons in about 200 seconds, with a claimed classical cost of 2.5 billion years. Later classical algorithms targeted imperfections such as photon loss (see the 2024 Oh et al. page).",
        "Xanadu Borealis, 2022: programmable Gaussian boson sampling with time-multiplexed light (see the research page).",
        "D-Wave, 2025: claimed beyond-classical simulation of quantum dynamics in spin models on annealing hardware; other groups published classical simulations of related instances shortly after (cited from memory).",
      ],
    },
    {
      h: "Noise limits the claims",
      p: [
        "Aharonov and colleagues showed in 2023 that if every gate has a fixed noise rate, noisy random circuit sampling can be simulated classically in polynomial time as the number of qubits grows (see the research page). Supremacy experiments with fixed noise are therefore a window, not a permanent state: to stay beyond classical reach at larger sizes, noise must fall or error correction must be used.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "The size of the 2019 state space",
      setup: "Sycamore used 53 qubits. Store the full state vector at 8 bytes per amplitude (single-precision complex).",
      steps: [
        "2⁵³ ≈ 9.0 × 10¹⁵ amplitudes",
        "× 8 bytes ≈ 7.2 × 10¹⁶ bytes ≈ 72 petabytes",
      ],
      result: "More than the RAM of any supercomputer, but within reach of large disk storage, which is why IBM's disk-based rebuttal was plausible.",
    },
    {
      title: "The size of the claimed speedup",
      setup: "Google's estimate: 10,000 years classically versus 200 seconds on the chip.",
      steps: [
        "10,000 years ≈ 10,000 × 3.156 × 10⁷ s ≈ 3.2 × 10¹¹ s",
        "Ratio: 3.2 × 10¹¹ / 200 ≈ 1.6 × 10⁹",
      ],
      result: "A claimed factor of about a billion. Later classical methods cut that gap by many orders of magnitude, which shows how sensitive these claims are to the classical side.",
    },
    {
      title: "Why fidelity was the hard part",
      setup: "The 2019 experiment's estimated fidelity for the largest circuits was about 0.2%, and a classical spoofer only needs to match that, not produce perfect samples.",
      steps: [
        "A classical method that achieves fidelity 0.002 can drop most of the computation",
        "Tensor-network methods exploit this by computing a small fraction of the full contraction",
      ],
      result: "Low fidelity makes the quantum task easier to imitate. This is a general lesson: the classical target is the noisy device, not an ideal one.",
    },
  ],
  practice: [
    { q: "Does quantum supremacy require a useful task?", a: "No. Any well-defined task that classical computers cannot do in reasonable time qualifies." },
    { q: "What task did Google's 2019 experiment use?", a: "Random circuit sampling." },
    { q: "Why are supremacy claims often disputed?", a: "Classical algorithms improve, and the classical cost estimate is the weakest part of the claim." },
    { q: "What does the 2023 Aharonov et al. result imply for noisy sampling experiments?", a: "With fixed noise per gate, they become classically simulable at large size, so lower noise or error correction is needed to stay ahead." },
    { q: "Name an alternative term for quantum supremacy.", a: "Quantum computational advantage, or beyond-classical computation." },
  ],
  tryIt: [
    { label: "Random Circuit Sampling Lab", href: "/random-circuit-sampling-lab" },
    { label: "Guide: what supremacy claims do and do not show", href: "/random-circuit-sampling-lab/what-supremacy-claims-do-and-do-not-show" },
    { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
    { label: "Algorithm: quantum supremacy sampling", href: "/algorithms/quantum-supremacy-sampling" },
    { label: "Dictionary: cross-entropy benchmarking", href: "/dictionary/cross-entropy-benchmarking" },
  ],
  sources: [
    { label: "F. Arute et al., “Quantum supremacy using a programmable superconducting processor” (2019)", note: "", href: "/research/arute-quantum-supremacy-2019" },
    { label: "H.-S. Zhong et al., Jiuzhang (2020)", note: "", href: "/research/zhong-jiuzhang-photonic-advantage-2020" },
    { label: "L. S. Madsen et al., Borealis (2022)", note: "", href: "/research/madsen-borealis-photonic-advantage-2022" },
    { label: "D. Aharonov et al., polynomial-time classical algorithm for noisy random circuit sampling (2023)", note: "", href: "/research/aharonov-noisy-random-circuit-sampling-2023" },
    { label: "C. Oh et al., classical algorithm for Gaussian boson sampling (2024)", note: "", href: "/research/oh-classical-algorithm-gaussian-boson-sampling-2024" },
    { label: "J. Preskill, “Quantum computing and the entanglement frontier” (2012)", note: "Origin of the term. Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
