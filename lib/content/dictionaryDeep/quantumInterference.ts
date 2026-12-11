import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumInterference: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "Amplitudes add, then you square",
      p: [
        "In classical probability, if an outcome can happen in two ways, you add the probabilities of the two ways. Quantum mechanics adds something else first: each way of reaching an outcome carries a complex amplitude, the amplitudes of all ways are summed, and only then is the magnitude squared to give a probability. Because amplitudes can be negative or complex, two ways can cancel (destructive interference) or reinforce (constructive interference).",
        "The cross term is the whole story. For two paths with amplitudes a and b, the probability is |a|² + |b|² + 2·Re(a*·b). The first two terms are what a classical mixture would give. The last term depends on the relative phase between the paths, and it can be positive, negative or zero.",
      ],
      formula: [
        "P = |a + b|² = |a|² + |b|² + 2·Re(a* b)",
        "equal magnitudes, relative phase φ:  P ∝ 1 + cos φ",
      ],
    },
    {
      h: "The simplest example: two Hadamards",
      p: [
        "Start in |0⟩ and apply H: the qubit is in (|0⟩ + |1⟩)/√2 and a measurement would give 0 or 1 at random. Apply H again and the result is |0⟩ with certainty. The second H sends |0⟩ to (|0⟩ + |1⟩)/√2 and |1⟩ to (|0⟩ − |1⟩)/√2. Adding these with equal weight, the two contributions to |1⟩ have opposite signs and cancel; the two contributions to |0⟩ add.",
        "A classical coin flipped twice stays random. The qubit becomes deterministic again because the two 'histories' that lead to 1 carry opposite signs. This is a one-qubit version of the Mach–Zehnder interferometer used in optics.",
      ],
    },
    {
      h: "Interferometers",
      p: [
        "In a Mach–Zehnder interferometer a beam splitter sends a photon down two paths, a phase shift φ is applied to one path, and a second beam splitter recombines them. The probability of reaching one detector is cos²(φ/2) and the other sin²(φ/2). Scanning φ produces fringes. The photon goes through one at a time, so the pattern is not caused by photons interacting with each other: each photon interferes with itself.",
        "Interferometers are also the basis of quantum sensing. A small physical effect such as a magnetic field, rotation or gravity shifts φ, and the shift is read from the change in detection probability. Atomic clocks, atom-interferometer gravimeters and NV-centre magnetometers all work this way.",
      ],
    },
    {
      h: "Which-path information destroys it",
      p: [
        "If anything in the environment records which path was taken, the two paths are no longer indistinguishable and the cross term vanishes. The record does not have to be read by anyone: it only has to exist. More precisely, if the two paths leave the environment in states |e₀⟩ and |e₁⟩, the fringe visibility is multiplied by |⟨e₀|e₁⟩|. Perfectly distinguishable records give zero visibility.",
        "There is a quantitative trade-off, the Englert relation (also derived by Jaeger, Shimony and Vaidman): the path distinguishability D and the fringe visibility V satisfy D² + V² ≤ 1. Partial path information gives partial fringes. Decoherence in a quantum computer is the same effect: the environment learning a little about the qubit's state erodes the interference that algorithms depend on.",
      ],
      formula: [
        "V = (P_max − P_min) / (P_max + P_min)",
        "D² + V² ≤ 1   (equality for pure states)",
      ],
    },
    {
      h: "Interference as the engine of quantum algorithms",
      p: [
        "A superposition over many inputs is not useful by itself, because measuring it returns one random input. Algorithms are designed so that the paths leading to wrong answers cancel and the paths leading to right answers add. Deutsch–Jozsa, Bernstein–Vazirani and Simon's algorithm end with Hadamards that make the wrong answers cancel exactly. The quantum Fourier transform in Shor's algorithm makes amplitudes add only at outputs related to the period. Grover's algorithm uses repeated reflections that steadily move amplitude toward the marked item.",
        "Interference is also why quantum speedups are hard to find: a problem needs structure that lets the wrong answers cancel. Simply 'trying all answers in parallel' is a misleading description, because without interference a quantum computer would behave like a random sampler.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Fringes in a Mach–Zehnder interferometer",
      setup: "Ideal balanced interferometer with phase difference φ. Find the probability of the 'bright' detector for φ = 0, π/3, π/2 and π.",
      steps: [
        "P = cos²(φ/2)",
        "φ = 0: P = 1",
        "φ = π/3: cos²(30°) = 0.75",
        "φ = π/2: cos²(45°) = 0.5",
        "φ = π: P = 0, all photons go to the other detector",
      ],
      result: "A phase that no single-path measurement could detect becomes a measurable change in counts.",
    },
    {
      title: "Three paths that cancel",
      setup: "Three paths have equal magnitude and phases 0, 2π/3 and 4π/3. What is the total amplitude?",
      steps: [
        "Sum = 1 + e^(i2π/3) + e^(i4π/3)",
        "These are the three cube roots of unity, which sum to 0",
      ],
      result: "Probability 0. This is the kind of cancellation the quantum Fourier transform exploits for outputs not related to the period.",
    },
    {
      title: "Partial which-path information",
      setup: "A marker makes the two paths distinguishable with D = 0.6, the paths are otherwise ideal.",
      steps: [
        "For pure states D² + V² = 1",
        "V = √(1 − 0.36) = 0.8",
      ],
      result: "The fringes keep 80% of their contrast. Same visibility would come from unbalanced paths with intensities 0.8 and 0.2: V = 2√(0.8 × 0.2)/(0.8 + 0.2) = 0.8.",
    },
    {
      title: "Grover with four items",
      setup: "Four items, one marked (index 2). Start in the uniform superposition, apply the oracle (flip the sign of item 2) and the diffusion step (reflect about the mean).",
      steps: [
        "After the oracle, amplitudes: ½, ½, −½, ½. Mean = ¼",
        "Reflect about the mean: 2·¼ − a for each amplitude",
        "Unmarked: ½ − ½ = 0; marked: ½ + ½ = 1",
      ],
      result: "One iteration finds the item with probability 1. The three wrong answers cancelled exactly.",
    },
  ],
  practice: [
    { q: "What is H·H|1⟩?", a: "|1⟩. The paths to |0⟩ cancel this time." },
    { q: "Two paths each give probability 0.25 on their own. What range of probabilities can the combined outcome have?", a: "Amplitudes of magnitude 0.5 each, so |a + b|² ranges from 0 to 1, depending on the relative phase. Classically it would be 0.5." },
    { q: "Does a detector that records which path a photon took, but is never read, destroy the fringes?", a: "Yes. The record makes the paths distinguishable whether or not anyone looks." },
    { q: "Can interference make a probability negative?", a: "No. The cross term can be negative, but the total |a + b|² is never below zero." },
    { q: "Visibility of fringes is 0.6. What is the largest possible path distinguishability?", a: "D ≤ √(1 − 0.36) = 0.8." },
  ],
  tryIt: [
    { label: "Circuit Builder: apply H twice and watch the |1⟩ amplitude cancel", href: "/circuit-builder" },
    { label: "Grover's Algorithm Lab: amplitude amplification step by step", href: "/grovers-builder" },
    { label: "Quantum Metrology Lab: phase estimation with interferometers", href: "/quantum-metrology-lab" },
    { label: "Phase estimation precision calculator", href: "/calculators/phase-estimation-precision-calculator" },
    { label: "Dictionary: superposition", href: "/dictionary/superposition" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "F. De Zela, “Comment on ‘Fringe visibility and which-way information: an inequality’”, arXiv:1305.0861", note: "Opened 11 Dec 2026. States the relation D² + V² ≤ 1 between path distinguishability and fringe visibility, attributed to Englert (1996) and to Jaeger, Shimony and Vaidman, and repairs a step in Englert's proof. Equality for pure path markers is a QuantumAtlas derivation.", href: "https://arxiv.org/abs/1305.0861" },
    { label: "L. K. Grover, “A fast quantum mechanical algorithm for database search”, arXiv:quant-ph/9605043 (1996)", note: "Opened 11 Dec 2026. Finds a marked item among N in about √N steps by adjusting phases so that correct answers add and wrong ones cancel.", href: "https://arxiv.org/abs/quant-ph/9605043" },
    { label: "QuantumAtlas worked-example check", note: "All numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
