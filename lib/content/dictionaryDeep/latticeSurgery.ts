import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. Cycle times, distances and layout factors in the examples are illustrative.
export const latticeSurgery: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Computing with patches of code",
      p: [
        "In a surface-code quantum computer, each logical qubit is a square patch of physical qubits on a flat grid, kept alive by measuring the same stabilizers over and over. Storing qubits this way is well understood. Making two logical qubits interact is harder: the obvious method, applying a physical gate between matching qubits of two patches, would need long-range wiring that a planar chip does not have. Lattice surgery solves this by changing which stabilizers are measured. Two neighbouring patches are temporarily merged into one larger patch and then split again, and that merge-and-split measures a joint property of the two logical qubits.",
        "Horsman, Fowler, Devitt and Van Meter introduced the method in 2012 as a replacement for moving holes (defects) around each other in the code. It uses only nearest-neighbour operations, needs fewer qubits than defect braiding, and is now the basis of most resource estimates for fault-tolerant algorithms.",
      ],
      formula: [
        "rough merge (along Z boundaries):  measures Z_L ⊗ Z_L",
        "smooth merge (along X boundaries):  measures X_L ⊗ X_L",
        "merge outcome = product of the new boundary stabilizer results",
        "time per merge ≈ d rounds of stabilizer measurement",
      ],
    },
    {
      h: "What a merge does, step by step",
      list: [
        "Prepare the strip of physical qubits between the two patches in a fixed state (|0⟩ or |+⟩, depending on the boundary type).",
        "Start measuring new stabilizers that span the gap, so the two patches and the strip behave as one larger code.",
        "Multiply together the results of the new stabilizers along the seam. Each individual result is random, but their product is the value of the joint logical operator, such as Z_L⊗Z_L.",
        "Repeat for about d rounds so that a single faulty measurement cannot flip the inferred product.",
        "Split: stop measuring the seam stabilizers and measure the strip qubits individually. The two patches are separate logical qubits again, now with a known joint parity.",
        "Apply a Pauli correction, usually in software (a Pauli frame update), depending on the random outcomes.",
      ],
    },
    {
      h: "From parity measurements to gates",
      p: [
        "A logical CNOT can be built from two joint measurements and an ancilla patch. Prepare the ancilla in |+⟩, measure Z_control⊗Z_ancilla, then measure X_ancilla⊗X_target, and finally measure the ancilla in the Z basis. After Pauli corrections chosen by the three outcomes, the control and target have undergone a CNOT. More generally, any Clifford operation can be built from multi-qubit Pauli measurements, and a T gate can be applied by measuring a joint Pauli between a data qubit and a magic state. Litinski's 2019 “Game of Surface Codes” turned this into a layout language in which a computation is a sequence of Pauli product measurements on tiles of patches.",
      ],
    },
    {
      h: "Why it dominates resource estimates",
      table: {
        head: ["Factor", "Effect on cost"],
        rows: [
          ["Space", "Patches plus routing space between them; layouts commonly reserve space comparable to the data patches themselves"],
          ["Time", "Each merge takes about d code cycles, so a logical operation is microseconds to tens of microseconds on superconducting hardware"],
          ["Parallelism", "Merges on disjoint regions can run at once; routing congestion limits how many"],
          ["T gates", "Lattice surgery handles Cliffords; non-Clifford gates still consume magic states from factories"],
          ["Decoding", "The decoder must process the merged region in real time to fix the Pauli frame before outcomes are used"],
        ],
        caption: "Factoring and chemistry estimates, such as Gidney and Ekerå (2019), assume lattice-surgery layouts.",
      },
    },
  ],
  workedExamples: [
    {
      title: "A merge creates entanglement",
      setup: "Two logical qubits both start in |+⟩_L. A rough merge measures Z_L⊗Z_L.",
      steps: [
        "|+⟩|+⟩ = ½(|00⟩ + |01⟩ + |10⟩ + |11⟩)",
        "Outcome +1 (probability ½): the state becomes (|00⟩ + |11⟩)/√2",
        "Outcome −1 (probability ½): the state becomes (|01⟩ + |10⟩)/√2, which an X correction on one patch turns into the first",
      ],
      result: "Starting from two unentangled patches, one merge and split produces a logical Bell pair. No physical gate ever acted across the two patches; only the measured stabilizers changed.",
    },
    {
      title: "Why the merge repeats for d rounds",
      setup: "A distance-15 merge has about 15 new seam stabilizers, and each measurement is wrong with probability 0.001.",
      steps: [
        "In one round, chance that at least one seam result is wrong: 1 − 0.999¹⁵ ≈ 0.015",
        "A single wrong result flips the inferred product and therefore the logical outcome",
        "Repeating about d rounds lets the decoder spot isolated measurement errors as changes that appear and disappear in time",
      ],
      result: "A one-round merge would give the wrong joint parity 1.5% of the time, far worse than the code's protection. The d-round rule protects the measurement in time as well as in space.",
    },
    {
      title: "Time for a logical CNOT",
      setup: "Distance d = 15 and a 1 µs code cycle (illustrative). The CNOT uses two sequential merges plus a single-round ancilla readout.",
      steps: [
        "Each merge: about 15 cycles = 15 µs",
        "Two merges in sequence: about 30 µs",
        "Plus decoding latency before the Pauli frame is known",
      ],
      result: "Tens of microseconds for one logical CNOT, against tens of nanoseconds for a physical one. Logical clock speed, not just qubit count, is why fault-tolerant algorithms take hours or days in resource estimates.",
    },
    {
      title: "Footprint of a small logical processor",
      setup: "50 logical qubits at d = 15, each a rotated surface-code patch of 2d² − 1 physical qubits. Assume routing space roughly equal to the data patches (an illustrative layout factor of 2).",
      steps: [
        "One patch: 2 × 225 − 1 = 449 physical qubits",
        "50 patches: 22,450",
        "With routing space: about 44,900, before any magic-state factories",
      ],
      result: "Routing space for lattice surgery can double the qubit count. Compact layouts reduce it but slow the computation down because fewer merges can run in parallel.",
    },
    {
      title: "Error budget of one merge",
      setup: "Use the rule of thumb p_L ≈ 0.1 (p/p_th)^((d+1)/2) per patch per round, with p/p_th = 0.1 and d = 15. A merge covers about two patches for about d rounds.",
      steps: [
        "Per patch per round: 0.1 × 0.1⁸ = 10⁻⁹",
        "Merge: about 2 × 15 × 10⁻⁹ = 3 × 10⁻⁸",
      ],
      result: "An algorithm with 10⁷ merges would expect about 0.3 failures, so this distance is marginal; d = 17 would cut the rate by another factor of about 10. Estimates like this decide the distance used in a full design.",
    },
  ],
  practice: [
    { q: "Does lattice surgery move physical qubits?", a: "No. It changes which stabilizers are measured." },
    { q: "What does a rough merge of two patches measure?", a: "The joint logical operator Z_L⊗Z_L." },
    { q: "Why does a merge last about d rounds?", a: "So that isolated measurement errors cannot flip the inferred joint parity." },
    { q: "Which gates does lattice surgery not provide on its own?", a: "Non-Clifford gates such as T, which need magic states." },
    { q: "How many physical qubits are in a d = 11 rotated surface-code patch?", a: "2 × 121 − 1 = 241." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Surface code overhead calculator", href: "/calculators/surface-code-overhead-calculator" },
    { label: "Lesson: path to fault tolerance", href: "/learn/path-to-fault-tolerance" },
    { label: "Dictionary: surface code", href: "/dictionary/surface-code" },
    { label: "Dictionary: magic state distillation", href: "/dictionary/magic-state-distillation" },
  ],
  sources: [
    { label: "D. Litinski, “A Game of Surface Codes: Large-Scale Quantum Computing with Lattice Surgery”, arXiv:1808.02892 (Quantum 3, 128, 2019)", note: "Opened 12 Dec 2026. Section 1.1: the only operations required for universal quantum computing are Pauli product measurements, and a π/8 rotation corresponds to a P ⊗ Z measurement involving a magic state.", href: "https://arxiv.org/abs/1808.02892" },
    { label: "C. Horsman, A. G. Fowler, S. Devitt and R. Van Meter, “Surface code quantum computing by lattice surgery” (2012)", note: "", href: "/research/horsman-lattice-surgery-2012" },
    { label: "A. G. Fowler et al., “Surface codes: towards practical large-scale quantum computation” (2012)", note: "Source of the logical-error rule of thumb.", href: "/research/fowler-surface-codes-2012" },
    { label: "C. Gidney and M. Ekerå, “How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits” (2019)", note: "", href: "/research/gidney-ekera-rsa-20-million-qubits-2019" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
