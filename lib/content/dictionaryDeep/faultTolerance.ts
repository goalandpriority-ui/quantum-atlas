import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const faultTolerance: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Error correction is not enough on its own",
      p: [
        "An error-correcting code protects stored information. A fault-tolerant scheme protects the whole computation, including the gates, the syndrome measurements and the state preparations, from faults in the hardware that carries them out. The design rule is that no single fault anywhere in the circuit may cause more errors in a code block than the code can correct. More generally, a scheme with distance d should tolerate any combination of fewer than about d/2 faults.",
        "The danger comes from gates that spread errors. A CNOT copies an X error from control to target and a Z error from target to control. A careless circuit lets one faulty gate create two or more errors in the same block, which a distance-3 code cannot fix.",
      ],
    },
    {
      h: "Ingredients of a fault-tolerant computer",
      list: [
        "Fault-tolerant syndrome extraction: circuit orderings, flag qubits or repeated measurements so one fault cannot become an uncorrectable error.",
        "Transversal gates where possible: apply a gate qubit-by-qubit between code blocks (for example, CNOT on qubit i of block A and qubit i of block B for all i). One fault then causes at most one error per block.",
        "Lattice surgery or braiding for surface codes: logical two-qubit operations done by merging and splitting patches instead of transversal gates.",
        "Magic states for the gates the code cannot do transversally: the Eastin–Knill theorem rules out a universal transversal gate set, so at least one gate (usually T) comes from distilled magic states.",
        "A real-time decoder and Pauli-frame tracking, so corrections keep up with the computation.",
      ],
    },
    {
      h: "How resource estimates are built",
      p: [
        "A fault-tolerant resource estimate starts from the algorithm's logical qubit count and T-count, picks a code distance high enough that the total logical error stays within budget, adds magic-state factories sized to supply T gates fast enough, and adds routing space. The result is a physical qubit count and a run time. Estimates for breaking RSA-2048 have fallen over the years as algorithms and layouts improved: a widely cited 2019 estimate by Gidney and Ekerå came to about 20 million noisy qubits running for about 8 hours, and Gidney's 2025 estimate came to under a million noisy qubits running for under a week, with the same hardware assumptions of a 0.1% gate error and a 1 µs cycle. These are estimates under stated assumptions, not measurements.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Why a naive syndrome circuit is not fault tolerant",
      setup: "Measure X₁X₂X₃X₄ with one ancilla and four CNOTs from ancilla to data. An X error hits the ancilla after the second CNOT.",
      steps: [
        "The X on the ancilla (the control of the remaining CNOTs) is copied to data qubits 3 and 4",
        "One fault has made two data errors, X₃X₄",
      ],
      result: "In a distance-3 code, two errors may be uncorrectable. Fault-tolerant designs fix the CNOT order, add a flag qubit or use verified ancilla states.",
    },
    {
      title: "Transversal CNOT keeps errors contained",
      setup: "Two Steane-code blocks of 7 qubits. Apply CNOT between qubit i of block A and qubit i of block B, for i = 1 … 7. One CNOT is faulty.",
      steps: [
        "The faulty CNOT touches only qubit i of A and qubit i of B",
        "At most one error per block, which a distance-3 code corrects",
      ],
      result: "This is why transversal gates are fault tolerant by construction.",
    },
    {
      title: "Error budget split",
      setup: "A computation has 10⁸ logical gate steps on 200 logical qubits and must fail with probability under 10%. Find the per-step logical error target.",
      steps: [
        "Locations: 2 × 10¹⁰ logical qubit-steps",
        "Target: 0.1 / (2 × 10¹⁰) = 5 × 10⁻¹²",
      ],
      result: "The code distance is then chosen so the logical error per qubit-step is below 5 × 10⁻¹². Magic-state factories get their own share of the budget.",
    },
  ],
  practice: [
    { q: "What is the basic rule of a fault-tolerant circuit?", a: "A single fault must not cause more errors in a code block than the code can correct." },
    { q: "Why are transversal gates fault tolerant?", a: "Each physical gate touches at most one qubit per block, so one fault causes at most one error per block." },
    { q: "Why can't all logical gates be transversal?", a: "The Eastin–Knill theorem forbids a universal transversal gate set for any code that detects errors." },
    { q: "How does the surface code do logical CNOTs?", a: "Usually by lattice surgery: merging and splitting patches to measure joint logical operators." },
    { q: "Are published qubit counts for breaking RSA measurements?", a: "No. They are resource estimates under assumptions about error rates, speed and architecture." },
  ],
  tryIt: [
    { label: "Shor Resource Lab: fault-tolerant cost of factoring", href: "/shor-resource-lab" },
    { label: "RSA break resource estimator", href: "/calculators/rsa-break-resource-estimator" },
    { label: "Surface code overhead calculator", href: "/calculators/surface-code-overhead-calculator" },
    { label: "Dictionary: magic state distillation", href: "/dictionary/magic-state-distillation" },
    { label: "Dictionary: threshold theorem", href: "/dictionary/threshold-theorem" },
  ],
  sources: [
    { label: "P. W. Shor, “Fault-tolerant quantum computation”, arXiv:quant-ph/9605011 (1996)", note: "Opened 12 Dec 2026. Uses quantum error-correcting codes during the computation itself, so that a circuit of t gates tolerates errors of order 1/(log t)^c per gate instead of 1/t.", href: "https://arxiv.org/abs/quant-ph/9605011" },
    { label: "C. Gidney and M. Ekerå, “How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits”, arXiv:1905.09749 (Quantum 5, 433, 2021)", note: "Opened 12 Dec 2026. Assumes a 0.1% physical gate error, a 1 µs surface-code cycle, a 10 µs reaction time and nearest-neighbour qubits on a planar grid.", href: "https://arxiv.org/abs/1905.09749" },
    { label: "C. Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits”, arXiv:2505.15917 (2025)", note: "Opened 12 Dec 2026. Estimates less than a week with less than a million noisy qubits, under the same assumptions as 2019: 0.1% gate error, 1 µs cycle, 10 µs reaction time, nearest-neighbour grid.", href: "https://arxiv.org/abs/2505.15917" },
    { label: "B. Eastin and E. Knill, “Restrictions on transversal encoded quantum gate sets” (2009)", note: "No universal transversal set.", href: "/research/eastin-knill-transversal-gates-2009" },
    { label: "S. Bravyi and A. Kitaev, “Universal quantum computation with ideal Clifford gates and noisy ancillas” (2005)", note: "Magic states.", href: "/research/bravyi-kitaev-magic-states-2005" },
    { label: "QuantumAtlas worked-example check", note: "Error-propagation steps checked in NumPy on 8 December 2026." },
  ],
};
