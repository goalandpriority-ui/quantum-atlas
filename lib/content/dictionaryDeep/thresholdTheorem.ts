import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const thresholdTheorem: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "The statement",
      p: [
        "The threshold theorem says that if every physical component fails with probability below some constant p_th, then an arbitrarily long quantum computation can be carried out with arbitrarily small overall error, and the extra cost grows only polylogarithmically with the size of the computation. Below the threshold, adding more error correction makes things better; above it, adding more makes things worse.",
        "It was proved independently around 1996–1998 by several groups: Aharonov and Ben-Or; Knill, Laflamme and Zurek; and Kitaev, with important contributions from Shor, Preskill and Gottesman. It is the reason large-scale quantum computing is considered possible in principle despite noisy hardware.",
      ],
      formula: [
        "p < p_th  ⇒  logical error → 0 as code size grows",
        "overhead for a computation of size N:  O(N · polylog N)",
      ],
    },
    {
      h: "Concatenation: the original argument",
      p: [
        "The first proofs used concatenated codes. Encode each qubit in a small code; then encode each of that code's qubits again in the same code, and so on. If one level turns error p into roughly c·p² (where c counts the ways two faults can cause failure), then p_th = 1/c, and level k gives p_th·(p/p_th)^(2ᵏ). The error falls doubly exponentially in the number of levels while the qubit count only grows exponentially, giving the polylog overhead.",
      ],
      formula: [
        "one level:  p₁ ≈ c·p²,   p_th = 1/c",
        "k levels:  p_k ≈ p_th · (p/p_th)^(2ᵏ)",
      ],
    },
    {
      h: "What the threshold depends on",
      list: [
        "The code: the surface code has a circuit-level threshold near 1%, much higher than early concatenated-code estimates (often quoted around 10⁻⁵ to 10⁻⁴). IBM's bivariate bicycle codes are reported at about 0.8%.",
        "The noise model: thresholds for idealised 'code capacity' noise (only data errors, perfect measurements) are higher than for realistic circuit-level noise.",
        "The decoder: a better decoder raises the effective threshold.",
        "The assumptions: errors must be mostly local and weakly correlated, fresh ancilla qubits must be available, operations must run in parallel, and classical processing must keep up.",
      ],
    },
    {
      h: "Threshold is not the target",
      p: [
        "Being just below threshold is not enough in practice, because the suppression per step is small and the qubit cost is huge. Engineers aim for physical error rates several times below threshold. For the surface code the suppression factor Λ, the drop in logical error per increase of distance by 2, is roughly p_th/p. Google's 2024 experiment reported Λ ≈ 2.14; a Λ of 10 would cut the qubits needed for a given target dramatically.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Concatenated code levels",
      setup: "p = 10⁻³, p_th = 10⁻², each level uses 7 qubits per qubit (Steane-code style).",
      steps: [
        "Level 1: 10⁻² × (0.1)² = 10⁻⁴, 7 qubits",
        "Level 2: 10⁻² × (0.1)⁴ = 10⁻⁶, 49 qubits",
        "Level 3: 10⁻² × (0.1)⁸ = 10⁻¹⁰, 343 qubits",
      ],
      result: "Errors fall doubly exponentially while qubit counts grow by ×7 per level.",
    },
    {
      title: "Just above threshold",
      setup: "Same scheme with p = 1.2 × 10⁻² (above p_th = 10⁻²).",
      steps: [
        "Level 1: 10⁻² × 1.2² = 1.44 × 10⁻²",
        "Level 2: 10⁻² × 1.2⁴ ≈ 2.07 × 10⁻²",
      ],
      result: "Each level makes things worse. That is what 'threshold' means.",
    },
    {
      title: "Λ from physical error",
      setup: "Surface code with p_th ≈ 1%. Estimate Λ for p = 0.5% and p = 0.1%.",
      steps: [
        "p = 0.5%: Λ ≈ 1/0.5 = 2",
        "p = 0.1%: Λ ≈ 1/0.1 = 10",
      ],
      result: "Halving physical error doubles Λ. Every factor of Λ compounds with each step in distance.",
    },
  ],
  practice: [
    { q: "What happens to logical error when code size increases above threshold?", a: "It gets worse." },
    { q: "Does the theorem say error correction is cheap?", a: "It says overhead grows only polylogarithmically with computation size, but the constants can still be very large." },
    { q: "Name one assumption of the theorem.", a: "Errors are local and not too strongly correlated (others: fresh ancillas, parallel operations, fast classical processing)." },
    { q: "Why are surface-code thresholds higher than early concatenated-code thresholds?", a: "Short, local, low-weight checks and efficient decoders tolerate more noise per operation." },
    { q: "With p_th = 1% and p = 0.2%, estimate Λ.", a: "About 5." },
  ],
  tryIt: [
    { label: "Surface code overhead calculator", href: "/calculators/surface-code-overhead-calculator" },
    { label: "Surface Code Lab: compare distances below and above threshold", href: "/surface-code-lab" },
    { label: "Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: fault tolerance", href: "/dictionary/fault-tolerance" },
  ],
  sources: [
    { label: "D. Aharonov and M. Ben-Or, “Fault-tolerant quantum computation with constant error” (1997)", note: "Threshold theorem.", href: "/research/aharonov-ben-or-fault-tolerant-constant-error-1997" },
    { label: "E. Knill, R. Laflamme and W. H. Zurek, “Resilient quantum computation” (1998)", note: "Threshold theorem.", href: "/research/knill-laflamme-zurek-resilient-1998" },
    { label: "A. Yu. Kitaev, “Fault-tolerant quantum computation by anyons”", note: "Topological route.", href: "/research/kitaev-fault-tolerant-anyons-2003" },
    { label: "S. Bravyi et al. (2024)", note: "About 0.8% threshold for bivariate bicycle codes.", href: "/research/bravyi-high-threshold-low-overhead-memory-2024" },
    { label: "Google Quantum AI (2024)", note: "Λ ≈ 2.14.", href: "/research/google-below-threshold-2024" },
    { label: "QuantumAtlas worked-example check", note: "All numbers recomputed in NumPy on 8 December 2026." },
  ],
};
