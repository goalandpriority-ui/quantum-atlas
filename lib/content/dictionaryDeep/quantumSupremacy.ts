import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumSupremacy: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "A milestone, not a useful computation",
      p: [
        "Quantum supremacy means a quantum device doing some well-defined task that no classical computer can do in any reasonable time. The task does not have to be useful. John Preskill used the term in a 2012 paper to name the point at which quantum devices leave classical simulation behind. The word “supremacy” was later criticised, and many researchers now say “beyond-classical” or “quantum computational advantage” for the same idea.",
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
        "Google, 2019: 53-qubit Sycamore took about 200 seconds to sample one random circuit a million times; Google estimated about 10,000 years for a state-of-the-art supercomputer. IBM researchers argued soon after that a disk-based simulation on the Summit supercomputer could take days instead, and a 2021 tensor-network method produced a million samples of the largest circuit in about 15 hours on 512 GPUs, at a higher fidelity than the chip's.",
        "USTC Jiuzhang, 2020: Gaussian boson sampling detecting up to 76 photons in about 200 seconds, with a claimed classical cost of 2.5 billion years. Later classical algorithms targeted imperfections such as photon loss (see the 2024 Oh et al. page).",
        "Xanadu Borealis, 2022: programmable Gaussian boson sampling with time-multiplexed light (see the research page).",
        "D-Wave, 2025: claimed beyond-classical simulation of quench dynamics in spin glasses on annealing hardware; a tensor-network team published classical simulations of these annealing dynamics shortly after.",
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
      setup: "The 2019 experiment's estimated fidelity for the largest circuits was about 0.2% (measured on simplified ‘elided’ versions of them), and a classical spoofer only needs to match that, not produce perfect samples.",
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
    { label: "J. Preskill, “Quantum computing and the entanglement frontier”, arXiv:1203.5813 (2012)", note: "Opened 12 Dec 2026. Uses the term “quantum supremacy” for the point where a controllable quantum system performs a task beyond the reach of classical computers.", href: "https://arxiv.org/abs/1203.5813" },
    { label: "F. Arute et al., “Quantum supremacy using a programmable superconducting processor”, Nature 574, 505–510 (2019), Google Research publication page", note: "Opened 12 Dec 2026. 53 qubits; the Sycamore processor takes about 200 seconds to sample one circuit instance a million times, which the authors estimate would take a state-of-the-art supercomputer about 10,000 years.", href: "https://research.google/pubs/quantum-supremacy-using-a-programmable-superconducting-processor/" },
    { label: "Arute et al. (2019), full paper text (copy hosted on a University of Virginia course site)", note: "Opened 12 Dec 2026. Reports cross-entropy fidelity F_XEB = (2.24 ± 0.21) × 10⁻³ for the elided versions of the largest circuits.", href: "https://uvatoc.github.io/docs/quantumsupremacy.pdf" },
    { label: "E. Pednault, J. A. Gunnels, G. Nannicini, L. Horesh and R. Wisnieff, “Leveraging secondary storage to simulate deep 54-qubit Sycamore circuits”, arXiv:1910.09534 (2019)", note: "Opened 12 Dec 2026. Estimates that, using disk storage on the Summit supercomputer, such circuits could be simulated with high fidelity in a matter of days.", href: "https://arxiv.org/abs/1910.09534" },
    { label: "F. Pan, K. Chen and P. Zhang, “Solving the sampling problem of the Sycamore quantum circuits”, arXiv:2111.03011 (Physical Review Letters 129, 090502)", note: "Opened 12 Dec 2026. Tensor-network contraction produced a million bitstrings for the 53-qubit, 20-cycle circuit at fidelity about 0.0037 in about 15 hours on 512 GPUs.", href: "https://arxiv.org/abs/2111.03011" },
    { label: "A. D. King et al., “Beyond-classical computation in quantum simulation”, arXiv:2403.00910 (Science, 2025)", note: "Opened 12 Dec 2026. D-Wave's annealers produce samples matching Schrödinger-equation solutions for quench dynamics in spin glasses; the authors argue leading tensor-network and neural-network methods cannot match that accuracy in reasonable time.", href: "https://arxiv.org/abs/2403.00910" },
    { label: "J. Tindall et al., “Dynamics of disordered quantum systems using flexible tensor network methods”, arXiv:2503.05693 (2025)", note: "Opened 12 Dec 2026. Simulates the annealing dynamics of Ising spin glasses studied on D-Wave's Advantage2 system, which had been claimed to be beyond classical computation, reaching high accuracy with modest resources.", href: "https://arxiv.org/abs/2503.05693" },
    { label: "F. Arute et al., “Quantum supremacy using a programmable superconducting processor” (2019)", note: "", href: "/research/arute-quantum-supremacy-2019" },
    { label: "H.-S. Zhong et al., Jiuzhang (2020)", note: "", href: "/research/zhong-jiuzhang-photonic-advantage-2020" },
    { label: "L. S. Madsen et al., Borealis (2022)", note: "", href: "/research/madsen-borealis-photonic-advantage-2022" },
    { label: "D. Aharonov et al., polynomial-time classical algorithm for noisy random circuit sampling (2023)", note: "", href: "/research/aharonov-noisy-random-circuit-sampling-2023" },
    { label: "C. Oh et al., classical algorithm for Gaussian boson sampling (2024)", note: "", href: "/research/oh-classical-algorithm-gaussian-boson-sampling-2024" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
