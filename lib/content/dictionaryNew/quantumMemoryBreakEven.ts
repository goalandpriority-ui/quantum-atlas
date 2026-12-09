import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumMemoryBreakEven: DictionaryTerm = {
  slug: "quantum-memory-break-even",
  term: "Quantum Memory Break-Even",
  shortDefinition: "The milestone at which an error-corrected logical qubit stores quantum information longer than the best physical component in the same system; it shows error correction helps in practice, not yet that it scales.",
  category: "Error Correction",
  definition: "Error correction adds qubits, gates and measurements, and every one of them can fail. For years, encoded qubits in experiments lost their information faster than the hardware's best single qubit, because the machinery of correction introduced more errors than it removed. Break-even is the point where that flips: the logical qubit, with correction running, holds its information longer than any of the physical parts it is built from would on their own. The comparison has to be fair, which is why papers specify the reference: the best qubit or resonator in the device, the uncorrected version of the same encoding, or the average physical qubit. Break-even has been reported with bosonic codes in microwave cavities and, more recently, with surface codes. It is an important milestone but not the finish line: useful algorithms need logical errors millions of times lower, which requires showing that errors keep falling as codes grow.",
  technicalDefinition: "Let T_L be the logical lifetime (for example the 1/e decay time of process fidelity or of logical Pauli expectation values under repeated correction) and T_ref the lifetime of a reference: the best physical element in the system, an unencoded qubit in the same mode, or a specified ensemble average. Break-even means T_L > T_ref; a coherence gain G = T_L/T_ref > 1 quantifies the margin. Ofek et al. reported a cat-code logical lifetime of 320 µs, 20 times the transmon's, over twice an uncorrected encoding's and 10% longer than the resonator's best Fock-state encoding. Sivak et al. reported G = 2.27 ± 0.07 relative to the best of all the imperfect components involved, combining improved superconducting-circuit fabrication with model-free reinforcement learning. Google Quantum AI reported a distance-7 surface-code memory with 0.143% error per cycle that exceeds its best physical qubit's lifetime by a factor of 2.4 ± 0.3. Break-even concerns memory; break-even for logical gates is a separate, harder milestone.",
  analogy: "Hiring a security team only makes sense if the shop loses less to theft with the team than without it, counting the team's own mistakes. Break-even is the first month the books show a net saving.",
  useCases: [
    "Benchmarking whether an error-correction system helps at all",
    "Comparing codes and hardware platforms on a common footing",
    "Tracking progress from demonstrations to useful logical qubits",
    "Motivating hardware-efficient (bosonic) encodings",
  ],
  relatedTerms: [
    { slug: "pseudo-threshold", term: "Pseudo-Threshold" },
    { slug: "logical-qubit", term: "Logical Qubit" },
    { slug: "bosonic-code", term: "Bosonic Code" },
    { slug: "cat-qubit", term: "Cat Qubit" },
    { slug: "gkp-qubit", term: "GKP Qubit" },
    { slug: "logical-error-rate", term: "Logical Error Rate" },
  ],
  misconceptions: [
    "Break-even is not fault tolerance. It shows the code helps at one size; it does not show that larger codes keep helping.",
    "The reference matters. Beating the average qubit is easier than beating the best one, and beating a transmon is easier than beating a long-lived cavity.",
    "Break-even for memory is not break-even for computation. Gates on logical qubits add more errors.",
    "Post-selection can flatter results. Discarding runs where something went wrong is not the same as correcting them; good papers state whether they post-select.",
  ],
  comparison: [
    "Break-even versus pseudo-threshold: break-even is an experimental milestone against a measured reference; a pseudo-threshold is usually a simulated crossing.",
    "Break-even versus below-threshold scaling: scaling means larger codes give lower error (Λ > 1); break-even means one code beats one reference.",
    "Bosonic versus surface-code break-even: bosonic codes reached it first with few components; surface codes reached it with many qubits and showed scaling too.",
    "Memory versus gate break-even: storing information is easier than processing it.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Cat code (Ofek et al., 2016)", value: "320 µs logical lifetime, 10% beyond the best element" },
    { label: "Real-time QEC (Sivak et al.)", value: "Coherence gain G = 2.27 ± 0.07" },
    { label: "Surface code d = 7 (Google, 2024)", value: "2.4 ± 0.3 × best physical qubit lifetime" },
    { label: "Not shown by break-even", value: "Scaling to large codes, logical gates" },
  ],
  article: [
    {
      h: "Choosing a fair reference",
      p: [
        "A logical qubit can be compared with several things, and the claim changes with each. Ofek et al. list three in one sentence: their corrected cat-code qubit lived 20 times longer than the system's transmon, more than twice as long as an uncorrected logical encoding, and 10% longer than the best element, the resonator's 0/1 Fock-state encoding. Only the last comparison is break-even in the strict sense. The first two show that correction helps but do not rule out that a simpler encoding in the best component would do as well.",
        "Sivak et al. define a coherence gain G against the best of all the imperfect components involved and report G = 2.27. Google Quantum AI compare their distance-7 surface code with the lifetime of their best physical qubit and report a factor of 2.4, while also reporting Λ = 2.14, the error reduction per distance step. The second number is what break-even alone cannot show: that bigger codes help.",
      ],
      formula: [
        "Break-even: T_L > T_ref",
        "Coherence gain: G = T_L / T_ref",
        "Per-cycle error ε over n cycles: survival ≈ (1 − ε)^n",
      ],
    },
    {
      h: "Reported break-even results (from opened abstracts)",
      table: {
        head: ["Experiment", "Encoding", "Reported comparison"],
        rows: [
          ["Ofek et al. (arXiv 2016)", "Cat states in a superconducting resonator", "320 µs; 20× transmon; >2× uncorrected encoding; +10% over best element"],
          ["Sivak et al. (arXiv 2022)", "Error-corrected logical qubit, real-time QEC", "G = 2.27 ± 0.07 over best component"],
          ["Google Quantum AI (arXiv 2024)", "Distance-7 surface code, 101 qubits", "2.4 ± 0.3 × best physical qubit; 0.143% per cycle"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Unpacking the 2016 numbers",
      setup: "Ofek et al. report a logical lifetime of 320 µs that is 20 times the transmon's, over twice an uncorrected encoding's, and 10% longer than the best element. Work out the implied reference lifetimes.",
      steps: [
        "Transmon: 320 / 20 = 16 µs",
        "Uncorrected logical encoding: less than 320 / 2 = 160 µs",
        "Best element (resonator Fock encoding): 320 / 1.1 ≈ 291 µs",
      ],
      result: "The headline factor of 20 compares with the weakest part of the system; the strict break-even margin is 10%. Both are true, but only the second shows that correction beat everything else available.",
    },
    {
      title: "From error per cycle to survival",
      setup: "A distance-7 surface code has 0.143% logical error per cycle with a 1.1 µs cycle. Estimate the probability of no logical error after 1,000 cycles, and after 1 ms.",
      steps: [
        "1,000 cycles (1.1 ms): (1 − 0.00143)^1000 = 0.239",
        "1 ms ≈ 909 cycles: (1 − 0.00143)^909 = 0.272",
        "So about a quarter of runs survive a millisecond without any logical error",
      ],
      result: "Break-even with a factor of 2.4 still means the logical qubit fails within a few hundred microseconds on average. Useful algorithms need billions of cycles, so the per-cycle error must fall by many more orders of magnitude.",
    },
    {
      title: "How far is break-even from useful?",
      setup: "Suppose an algorithm needs 10⁹ cycles on one logical qubit with 1% total failure. Compare the required per-cycle error with 0.143%.",
      steps: [
        "Required: 0.01 / 10⁹ = 10⁻¹¹ per cycle",
        "Gap: 1.43 × 10⁻³ / 10⁻¹¹ ≈ 1.4 × 10⁸",
        "With Λ = 2.14 per distance step of 2, that needs about log(1.4 × 10⁸)/log(2.14) ≈ 25 more steps, around d = 57, if Λ stayed constant",
      ],
      result: "Break-even is the first rung of a long ladder. The size of the remaining gap is why improving Λ (through lower physical error) matters as much as adding qubits.",
    },
    {
      title: "Why post-selection is reported separately",
      setup: "An experiment discards 30% of runs in which a leakage detector fired, and the remaining runs show a logical error of 0.1% per cycle. What does this say about an unselected run?",
      steps: [
        "The 0.1% applies only to the 70% of runs kept",
        "A computer cannot discard runs mid-algorithm without restarting, so the effective cost includes repeats",
        "The unselected error rate (including discarded runs as failures) could be much higher",
      ],
      result: "Ofek et al. stress that their 320 µs result used no post-selection. When comparing break-even claims, check whether results are post-selected, because the two are different kinds of evidence.",
    },
  ],
  practice: [
    { q: "What does break-even compare?", a: "The logical qubit's lifetime with that of a reference component, ideally the best one in the system." },
    { q: "Coherence gain reported by Sivak et al.?", a: "G = 2.27 ± 0.07." },
    { q: "Transmon lifetime implied by Ofek et al.'s 20× figure?", a: "16 µs." },
    { q: "Does break-even show that larger codes help?", a: "No; that needs scaling evidence such as Λ > 1." },
    { q: "Survival after 500 cycles at 0.143% per cycle?", a: "(1 − 0.00143)^500 ≈ 0.49." },
    { q: "Factor by which the d = 7 surface code exceeded its best physical qubit?", a: "2.4 ± 0.3." },
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Dictionary: bosonic code", href: "/dictionary/bosonic-code" },
    { label: "Dictionary: logical qubit", href: "/dictionary/logical-qubit" },
  ],
  sources: [
    { label: "N. Ofek et al., “Demonstrating quantum error correction that extends the lifetime of quantum information”, arXiv:1602.04768 (2016)", note: "arXiv abstract page opened 9 December 2026. Source of the 320 µs, 20×, 2× and 10% figures.", href: "https://arxiv.org/abs/1602.04768" },
    { label: "V. V. Sivak et al., “Real-time quantum error correction beyond break-even”, Nature, DOI 10.1038/s41586-023-05782-6", note: "arXiv abstract page opened 9 December 2026. Source of G = 2.27.", href: "https://arxiv.org/abs/2211.09116" },
    { label: "Google Quantum AI (R. Acharya et al.), “Quantum error correction below the surface code threshold”, Nature 638, 920 (2025)", note: "arXiv abstract page and PDF author line opened 9 December 2026.", href: "https://arxiv.org/abs/2408.13687" },
    { label: "QuantumAtlas worked-example check", note: "Implied lifetimes, survival probabilities and distance extrapolation computed in NumPy on 9 December 2026." },
  ],
};
