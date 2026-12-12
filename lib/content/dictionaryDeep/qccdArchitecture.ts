import type { DictionaryTerm } from "../dictionary";

// Arithmetic recomputed on 8 Dec 2026. Timing values in the examples are illustrative, not device specifications.
export const qccdArchitecture: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Moving ions instead of wiring them",
      p: [
        "The quantum charge-coupled device (QCCD) is an architecture for trapped-ion quantum computers in which ions are moved between zones of a segmented trap, rather than all sitting in one long chain. It was proposed by Kielpinski, Monroe and Wineland in 2002 (see the research page). The name borrows from the charge-coupled device in cameras, which moves charge packets across a chip. In a QCCD, voltages on many small electrodes push ions along the trap, split chains apart and merge them, so that any two ions can be brought together for a gate.",
        "The motivation is scale. A single chain gets harder to control as it grows: its vibrational modes crowd together, gates slow down and become harder to address precisely. Small chains in separate zones avoid this, and transport gives all-to-all connectivity at the cost of time.",
      ],
    },
    {
      h: "Zones and operations",
      table: {
        head: ["Element", "Role"],
        rows: [
          ["Memory (storage) zones", "Hold ions not currently in use, away from gate lasers"],
          ["Interaction (gate) zones", "Where laser or microwave gates act on a few ions"],
          ["Loading zone", "Where new ions are ionised and captured"],
          ["Junctions (X, Y or T shaped)", "Let ions turn corners for 2D layouts"],
          ["Transport", "Move an ion or small crystal along the trap"],
          ["Split and merge", "Separate one crystal into two, or join two into one"],
          ["Swap / rotation", "Exchange the order of two ions in a crystal"],
          ["Sympathetic cooling", "A second ion species, cooled by laser, removes motional energy without disturbing the qubit ions"],
        ],
      },
    },
    {
      h: "Strengths and costs",
      list: [
        "Connectivity: any pair can interact after transport, so no SWAP gates are needed.",
        "Gate quality: small crystals in a dedicated zone allow well-controlled, high-fidelity gates.",
        "Time: transport, splitting, merging and re-cooling take much longer than the gates themselves, so circuits run slowly in wall-clock terms.",
        "Heating: each transport adds motional energy, which must be removed before the next high-fidelity gate.",
        "Control electronics: hundreds of electrodes need precise, fast voltage waveforms, a scaling challenge similar to wiring in superconducting chips.",
      ],
    },
    {
      h: "In practice",
      p: [
        "The QCCD system that Pino and colleagues described in 2021 used ¹⁷¹Yb⁺ ions as qubits and ¹³⁸Ba⁺ ions as coolants, one coolant for each qubit; Quantinuum's H-series machines are also QCCD designs (see the QuantumAtlas hardware page for the H2). Research groups have demonstrated junction transport and 2D trap layouts. Alternatives for scaling trapped ions include photonic links between separate traps and long chains with individually addressed beams; the two approaches can also be combined.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Where the time goes",
      setup: "Illustrative times for one two-qubit gate between ions in different zones: two transports of 50 µs, split and merge 100 µs total, re-cooling 300 µs, gate 200 µs.",
      steps: [
        "Total: 2 × 50 + 100 + 300 + 200 = 700 µs",
        "The gate itself: 200 / 700 ≈ 29% of the time",
      ],
      result: "Most time goes to moving and cooling, not computing. Faster transport and cooling are as important as faster gates.",
    },
    {
      title: "Parallel interaction zones",
      setup: "A circuit has 100 two-qubit gates, each taking 700 µs as above.",
      steps: [
        "All in sequence: 100 × 700 µs = 70 ms",
        "With 4 interaction zones working in parallel (if the circuit allows): about 17.5 ms",
      ],
      result: "Adding zones speeds things up only as far as the circuit has independent gates to run at the same time.",
    },
    {
      title: "Why junctions matter",
      setup: "100 zones arranged either as one linear track or as a 10 × 10 grid connected by junctions. Moving an ion by one zone takes 20 µs (illustrative). Compare the average trip between two random zones.",
      steps: [
        "Linear track: average distance (100 + 1)/3 ≈ 33.7 zones → about 670 µs",
        "10 × 10 grid: average distance ≈ 6.7 zones → about 130 µs",
      ],
      result: "A 2D layout cuts typical transport time about five times, which is why junctions, though harder to build without heating the ions, are central to scaling QCCD machines.",
    },
    {
      title: "Mode crowding in one long chain",
      setup: "A chain of N ions has N axial motional modes. Suppose they must fit in a fixed frequency band of 2 MHz.",
      steps: [
        "N = 8: average spacing 250 kHz",
        "N = 32: average spacing 62.5 kHz",
      ],
      result: "Closer modes force slower gates to avoid exciting the wrong mode. Splitting 32 ions into four zones of 8 keeps the spacing wide. (The band and the even spacing are simplifications.)",
    },
  ],
  practice: [
    { q: "What does QCCD stand for?", a: "Quantum charge-coupled device." },
    { q: "Why use a second ion species?", a: "For sympathetic cooling: it can be laser-cooled without disturbing the qubit ions." },
    { q: "What replaces SWAP gates in a QCCD?", a: "Physically moving ions so the required pair sits in the same zone." },
    { q: "What is the main cost of the QCCD approach?", a: "Time spent on transport, splitting, merging and re-cooling (and the control electronics needed)." },
    { q: "Who proposed the architecture?", a: "Kielpinski, Monroe and Wineland, in 2002." },
  ],
  tryIt: [
    { label: "Trapped Ion Lab", href: "/trapped-ion-lab" },
    { label: "Guide: all-to-all connectivity and moving ions", href: "/trapped-ion-lab/all-to-all-connectivity-and-moving-ions" },
    { label: "Hardware: Quantinuum H2", href: "/hardware/quantinuum-h2" },
    { label: "Dictionary: trapped ion qubit", href: "/dictionary/trapped-ion-qubit" },
  ],
  sources: [
    { label: "J. M. Pino et al., “Demonstration of the trapped-ion quantum CCD computer architecture”, arXiv:2003.01293 (Nature, 2021)", note: "Opened 12 Dec 2026. A Honeywell cryogenic surface trap; ¹⁷¹Yb⁺ hyperfine clock states as qubits and ¹³⁸Ba⁺ as coolant ions, paired one to one; tested with four- and six-qubit circuits and a quantum volume of 64.", href: "https://arxiv.org/abs/2003.01293" },
    { label: "D. Kielpinski, C. Monroe and D. J. Wineland, “Architecture for a large-scale ion-trap quantum computer” (2002)", note: "", href: "/research/kielpinski-ion-trap-architecture-2002" },
    { label: "QuantumAtlas hardware page: Quantinuum H2", note: "", href: "/hardware/quantinuum-h2" },
    { label: "QuantumAtlas worked-example check", note: "Arithmetic recomputed on 8 December 2026; times are illustrative." },
  ],
};
