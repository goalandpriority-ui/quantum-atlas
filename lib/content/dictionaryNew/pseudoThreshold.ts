import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy, Stim and PyMatching on 9 Dec 2026.
export const pseudoThreshold: DictionaryTerm = {
  slug: "pseudo-threshold",
  term: "Pseudo-Threshold",
  shortDefinition: "The physical error rate at which one particular code, at one particular size, starts to beat an unencoded qubit (logical error = physical error); unlike the true threshold, it changes with code size and is usually lower.",
  category: "Error Correction",
  definition: "The threshold theorem talks about a family of codes: below a certain physical error rate, making the code bigger always helps, and the logical error can be made as small as you like. That critical rate is the threshold. In practice people often ask a simpler question about a single code: at what physical error rate does this specific code, of this specific size, do better than a bare qubit? That crossing point is the pseudo-threshold. It is easy to measure in simulation or experiment, but it can be misleading. A small code may cross break-even only at an error rate well below the asymptotic threshold, and different code sizes give different pseudo-thresholds, which drift towards the true threshold as the code grows. Svore, Cross, Chuang and Aho showed that pseudo-thresholds are a generic phenomenon and gave examples where they differ from the true threshold by a factor of 4. When a paper quotes a 'threshold' from a single small code, it is often a pseudo-threshold.",
  technicalDefinition: "For a code family with logical error rate ε_L(p, d), the threshold p_th is the point where curves for different d cross (for p < p_th, ε_L decreases with d). The pseudo-threshold of a code of size d is the solution p*(d) of ε_L(p*, d) = p, or more generally of ε_L = ε_ref for a chosen reference such as the error of an unencoded qubit over the same duration. Since ε_L(p, d) ≈ A(d) (p/p_th)^{(d+1)/2}, p*(d) depends on the prefactor A(d) and converges to p_th as d grows when A is bounded. Pseudo-thresholds depend on the reference (per round, per gate or per memory time), the noise model (code capacity, phenomenological, circuit level) and which components are included, which is why Svore et al. call them estimates based on a subset of components and a low level of recursion.",
  analogy: "A new runner beats the club's slowest member in their first race. That shows they are faster than one person on one day, not that they are fast. The true measure is how they rank as the field grows.",
  useCases: [
    "Quick benchmark of a small code in simulation",
    "Checking whether a small experiment can beat a bare qubit",
    "Comparing decoders or syndrome circuits at a fixed size",
    "Understanding why early threshold estimates varied so much",
  ],
  relatedTerms: [
    { slug: "threshold-theorem", term: "Threshold Theorem" },
    { slug: "quantum-memory-break-even", term: "Quantum Memory Break-Even" },
    { slug: "circuit-level-noise", term: "Circuit-Level Noise" },
    { slug: "logical-error-rate", term: "Logical Error Rate" },
    { slug: "concatenated-code", term: "Concatenated Code" },
    { slug: "surface-code", term: "Surface Code" },
  ],
  misconceptions: [
    "A pseudo-threshold is not the threshold. It belongs to one code size and moves as the code grows.",
    "Beating a bare qubit once does not show scaling. Only the crossing of several code sizes shows that bigger codes help.",
    "Pseudo-thresholds are not always lower than the threshold, though they usually are for small codes with many fault locations.",
    "The number depends on the comparison. Per round, per gate and per unit of time give different pseudo-thresholds for the same code.",
  ],
  comparison: [
    "Pseudo-threshold versus threshold: one code size against a bare qubit, versus the crossing of a whole family.",
    "Pseudo-threshold versus break-even: break-even usually compares against the best physical component in an actual experiment; a pseudo-threshold is usually a simulated crossing.",
    "Code-capacity versus circuit-level pseudo-thresholds: the first ignores syndrome circuits and is much higher.",
    "Pseudo-threshold versus Λ: Λ measures how much errors fall per distance step below threshold; the pseudo-threshold marks where one code begins to help at all.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Definition", value: "ε_L(p*, d) = p* for a fixed code size d" },
    { label: "Behaviour", value: "Approaches the threshold as d grows" },
    { label: "Possible gap", value: "Factor of 4 in examples by Svore et al. (2006)" },
    { label: "Simulated surface code (circuit level)", value: "About 0.43%, 0.70%, 0.83% for d = 3, 5, 7" },
  ],
  article: [
    {
      h: "Why pseudo-thresholds move",
      p: [
        "Near threshold, the logical error of a distance-d code behaves roughly like A (p/p_th)^{(d+1)/2}. Setting this equal to p and solving gives the pseudo-threshold. If A were 1, every code size would cross exactly at p_th. In reality A is often smaller or larger than 1 and depends on d, because it counts how many low-weight fault paths lead to failure. For a toy model with A = 0.1 and p_th = 1%, the pseudo-thresholds are 0.10% at d = 3, 0.32% at d = 5, 0.46% at d = 7 and 0.56% at d = 9, creeping towards 1%.",
        "A circuit-level simulation of the rotated surface code shows the same pattern. Comparing the logical error per round with the physical error rate p gives crossings at about 0.43% (d = 3), 0.70% (d = 5) and 0.83% (d = 7). At p = 1%, the d = 7 code still has a lower logical error per round than d = 5 and d = 3, so the actual threshold of this model is above 1%, higher than any of the pseudo-thresholds.",
      ],
      formula: [
        "Pseudo-threshold: ε_L(p*, d) = p*",
        "Toy model: A (p*/p_th)^{(d+1)/2} = p*",
        "Threshold: ∂ε_L/∂d < 0 for p < p_th",
      ],
    },
    {
      h: "Rotated surface code, circuit-level noise (QuantumAtlas simulation)",
      table: {
        head: ["Physical error p", "d = 3", "d = 5", "d = 7"],
        rows: [
          ["0.1%", "2.5 × 10⁻⁴", "2.6 × 10⁻⁵", "2.9 × 10⁻⁶"],
          ["0.3%", "2.2 × 10⁻³", "6.7 × 10⁻⁴", "2.0 × 10⁻⁴"],
          ["0.5%", "5.7 × 10⁻³", "2.9 × 10⁻³", "1.5 × 10⁻³"],
          ["0.7%", "1.07 × 10⁻²", "7.1 × 10⁻³", "4.8 × 10⁻³"],
          ["1.0%", "2.02 × 10⁻²", "1.73 × 10⁻²", "1.54 × 10⁻²"],
        ],
        caption: "Logical error per round; every gate, reset, measurement and idle fails with probability p. Stim 1.16 + PyMatching 2.4, d rounds, 400,000 to 2,000,000 shots per point, seed 2026.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Reading pseudo-thresholds off a simulation",
      setup: "Using the table, find where each code's logical error per round equals p, by interpolating on log scales between the bracketing points.",
      steps: [
        "d = 3: ratio ε_L/p is 0.74 at 0.3% and 1.15 at 0.5%, so the crossing is about 0.43%",
        "d = 5: ratio 0.57 at 0.5% and 1.01 at 0.7%, crossing about 0.70%",
        "d = 7: ratio 0.68 at 0.7% and 1.54 at 1.0%, crossing about 0.83%",
        "At 1.0% the curves are still ordered d = 7 < d = 5 < d = 3, so the threshold is above 1%",
      ],
      result: "Each code size has its own break-even point, all of them below the family's threshold. Quoting 0.43% as 'the threshold' from a d = 3 study would underestimate the true value by more than a factor of two in this model.",
    },
    {
      title: "A toy model of the drift",
      setup: "Take ε_L = 0.1 (p/0.01)^{(d+1)/2}. Solve ε_L = p for d = 3, 5, 7 and 9.",
      steps: [
        "d = 3: 0.1 p²/10⁻⁴ = p ⇒ p* = 0.10%",
        "d = 5: 0.1 p³/10⁻⁶ = p ⇒ p* = 0.32%",
        "d = 7: p* = 0.46%; d = 9: p* = 0.56%",
        "As d → ∞ the prefactor matters less and p* → p_th = 1%",
      ],
      result: "The same code family gives pseudo-thresholds that differ by a factor of 5.6 between d = 3 and d = 9. Svore et al. found gaps of up to a factor of 4 between pseudo-thresholds and thresholds in realistic circuits.",
    },
    {
      title: "Perfect checks give a much higher number",
      setup: "The Steane code with perfect syndrome measurement and independent X errors at rate p fails whenever two or more qubits flip. Find where block failure equals p.",
      steps: [
        "Failure = 1 − (1 − p)⁷ − 7p(1 − p)⁶",
        "Solving Failure = p numerically: p* ≈ 5.8%",
        "With faulty syndrome circuits, the same code's pseudo-threshold falls by more than an order of magnitude",
      ],
      result: "Pseudo-thresholds depend heavily on the noise model. A code-capacity number like 5.8% says the code's structure is good; it says nothing about whether real circuits will work.",
    },
    {
      title: "Which comparison? Per round or per unit time",
      setup: "A distance-3 surface code at p = 0.3% has logical error 2.2 × 10⁻³ per round. One round takes about 8 gate layers. Compare with a bare qubit over the same time.",
      steps: [
        "Against a single physical operation (3 × 10⁻³), the encoded round (2.2 × 10⁻³) wins, but only by a factor of 1.4",
        "Bare qubit over 8 layers: roughly 8 × 0.3% = 2.4% chance of an error",
        "Against that reference the encoded qubit is about 11 times better",
      ],
      result: "The pseudo-threshold depends on what you compare with. Per-round comparisons against a single gate are the strictest; per-time comparisons against an idling bare qubit are more generous. Papers should, and good ones do, state the reference.",
    },
  ],
  practice: [
    { q: "What equation defines the pseudo-threshold of a code of size d?", a: "ε_L(p*, d) = p* (or ε_L = a chosen reference error)." },
    { q: "Does the pseudo-threshold depend on code size?", a: "Yes; it moves towards the threshold as d grows." },
    { q: "Simulated surface-code pseudo-threshold at d = 5?", a: "About 0.70%." },
    { q: "Toy-model pseudo-threshold at d = 3 with A = 0.1, p_th = 1%?", a: "0.10%." },
    { q: "Who showed pseudo-thresholds are generic?", a: "Svore, Cross, Chuang and Aho (2006)." },
    { q: "How do you find a true threshold in simulation?", a: "Look for the crossing of curves for several code sizes." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Dictionary: logical error rate", href: "/dictionary/logical-error-rate" },
  ],
  sources: [
    { label: "K. M. Svore, A. W. Cross, I. L. Chuang and A. V. Aho, “A flow-map model for analyzing pseudothresholds in fault-tolerant quantum computing”, Quant. Inf. Comp. 6, 193 (2006)", note: "arXiv abstract page opened 9 December 2026. Source of the factor-of-4 statement.", href: "https://arxiv.org/abs/quant-ph/0508176" },
    { label: "C. Gidney, “Stim: a fast stabilizer circuit simulator”, Quantum 5, 497 (2021)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2103.02202" },
    { label: "QuantumAtlas simulation", note: "Stim 1.16 and PyMatching 2.4, rotated surface code memory experiments, seed 2026, run 9 December 2026." },
  ],
};
