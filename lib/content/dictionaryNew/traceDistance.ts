import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const traceDistance: DictionaryTerm = {
  slug: "trace-distance",
  term: "Trace Distance",
  shortDefinition: "D(ρ, σ) = ½ Tr|ρ − σ|, a distance between quantum states that equals the best possible advantage in telling them apart with one measurement; it runs from 0 (identical) to 1 (perfectly distinguishable).",
  category: "Math Foundations",
  definition: "Trace distance measures how different two quantum states are, in the most practical sense: how well any measurement can tell them apart. If someone hands you one of two states at random, the best possible chance of guessing correctly is (1 + D)/2. Identical states have D = 0 and cannot be told apart at all; orthogonal states have D = 1 and can be told apart perfectly. Trace distance is a true distance (it is symmetric and obeys the triangle inequality), it never increases under noise, and it bounds the difference in every measurement probability, which is why it is the standard way to state how close a real state is to an ideal one.",
  technicalDefinition: "D(ρ, σ) = ½ ‖ρ − σ‖₁ = ½ Σ_i |μ_i|, where μ_i are the eigenvalues of the Hermitian matrix ρ − σ. Equivalently, D = max_{0 ≤ P ≤ I} Tr(P(ρ − σ)), the largest difference in the probability of any measurement outcome. Helstrom: with equal priors, the optimal success probability for distinguishing ρ and σ is (1 + D)/2. For commuting states D reduces to the total variation distance of the eigenvalue distributions. For qubits, D = |r − s|/2 for Bloch vectors r, s. For pure states, D = √(1 − |⟨ψ|φ⟩|²). Fuchs–van de Graaf: 1 − √F ≤ D ≤ √(1 − F). Under any CPTP map E, D(E(ρ), E(σ)) ≤ D(ρ, σ).",
  analogy: "Picture two loaded dice that you can roll once. The trace distance is like the largest gap, over all possible bets, between the chance of winning that bet with die A and with die B. If the dice are identical, no bet helps; if they never show the same faces, one roll settles it. For quantum states the bets are measurements, and you may pick the best one.",
  useCases: [
    "Stating security in quantum key distribution (ε-secure keys)",
    "Bounding how far a noisy state's measurement statistics can be from the ideal",
    "Comparing tomography results with targets",
    "Proving that noise channels reduce distinguishability",
  ],
  relatedTerms: [
    { slug: "quantum-state-fidelity", term: "Quantum State Fidelity" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "bloch-sphere", term: "Bloch Sphere" },
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "quantum-state-tomography", term: "Quantum State Tomography" },
    { slug: "projector", term: "Projector" },
  ],
  misconceptions: [
    "Trace distance is not the distance on the Bloch sphere surface. For qubits it is half the straight-line distance between Bloch vectors, so |0⟩ and |1⟩ (opposite poles) have D = 1, not π.",
    "A small trace distance does not mean the states differ only a little in every quantity. Measurement probabilities differ by at most D, but quantities like expectation values of large operators can differ by D times the operator norm.",
    "Trace distance is not 1 − fidelity. The two are related by the Fuchs–van de Graaf inequalities, and for pure states D = √(1 − F).",
  ],
  comparison: [
    "Trace distance versus fidelity: fidelity measures overlap and is convenient for pure targets; trace distance measures distinguishability and is a proper metric. Security definitions usually use trace distance; hardware benchmarks usually report fidelity.",
    "Trace distance versus Hilbert–Schmidt distance: the Hilbert–Schmidt distance √Tr((ρ − σ)²) is easier to compute but can increase under some channels, so it lacks an operational meaning.",
    "Trace distance versus diamond norm: trace distance compares states; the diamond norm compares channels, by maximising the trace distance of their outputs over all inputs, including entangled ones.",
    "Quantum versus classical: for diagonal (commuting) states, trace distance is exactly the classical total variation distance between the two probability distributions.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Formula", value: "D = ½ Σ |eigenvalues of ρ − σ|" },
    { label: "Best guessing probability", value: "(1 + D)/2" },
    { label: "Qubits", value: "D = |r − s|/2" },
    { label: "Pure states", value: "D = √(1 − |⟨ψ|φ⟩|²)" },
  ],
  article: [
    {
      h: "Distance as distinguishability",
      p: [
        "Suppose a referee prepares either ρ or σ with equal probability and hands you the system. You may perform any measurement and must then guess. The best measurement projects onto the positive part of ρ − σ: guess ρ if the outcome lands there, σ otherwise. Its success probability is (1 + D)/2, and no measurement does better. This is Helstrom's result, and it gives trace distance a concrete meaning: D = 0.1 means the best possible guess is right only 55% of the time.",
        "The same maximisation gives another reading. For any measurement outcome with projector or POVM element P, the probability of that outcome differs between ρ and σ by at most D. A state with D = 0.01 from the ideal state can change any probability by at most one percentage point, whatever the measurement.",
      ],
      formula: [
        "D(ρ, σ) = ½ Tr|ρ − σ| = ½ Σ_i |μ_i|",
        "D = max_{0 ≤ P ≤ I} Tr(P(ρ − σ))",
        "P(success) = (1 + D)/2   (Helstrom, equal priors)",
        "qubit:  D = |r − s|/2",
        "1 − √F ≤ D ≤ √(1 − F)",
      ],
    },
    {
      h: "Contractivity: noise only blurs",
      p: [
        "If both states pass through the same noisy channel, they can only become harder to tell apart: D(E(ρ), E(σ)) ≤ D(ρ, σ). For a depolarising channel that shrinks Bloch vectors by 1 − p, trace distance shrinks by exactly the same factor. Contractivity also shows why post-processing cannot help an eavesdropper: whatever she does to her system, her ability to distinguish two possibilities does not grow.",
        "In quantum key distribution, a key is called ε-secure if the real joint state of key and eavesdropper is within trace distance ε of an ideal state in which the key is uniform and independent of the eavesdropper. Because trace distance bounds every probability, an ε-secure key behaves like a perfect key except with probability at most ε, and this guarantee composes when the key is used in later protocols.",
      ],
    },
    {
      h: "Common cases",
      table: {
        head: ["States", "Trace distance", "Best guess probability"],
        rows: [
          ["|0⟩ and |1⟩", "1", "1"],
          ["|0⟩ and |+⟩", "0.707", "0.854"],
          ["|0⟩ and a state 30° away on the Bloch sphere", "0.259", "0.629"],
          ["diag(0.9, 0.1) and diag(0.6, 0.4)", "0.3", "0.65"],
          ["Any state and itself", "0", "0.5"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Two classical-looking states",
      setup: "ρ = diag(0.9, 0.1) and σ = diag(0.6, 0.4). Find D and the best guessing probability.",
      steps: [
        "ρ − σ = diag(0.3, −0.3)",
        "D = ½ (0.3 + 0.3) = 0.3",
        "Best guess: (1 + 0.3)/2 = 0.65",
        "Optimal measurement: Z; guess ρ on outcome 0, σ on outcome 1. Success = ½ × 0.9 + ½ × 0.4 = 0.65",
      ],
      result: "For diagonal states, trace distance is the classical total variation distance, and the best measurement is the obvious one in the shared basis.",
    },
    {
      title: "A small tilt and its distinguishability",
      setup: "|ψ⟩ = |0⟩ and |φ⟩ = cos(15°)|0⟩ + sin(15°)|1⟩, which is 30° away on the Bloch sphere.",
      steps: [
        "Overlap: |⟨ψ|φ⟩| = cos 15° = 0.9659, so F = 0.9330",
        "Pure-state formula: D = √(1 − 0.9330) = sin 15° = 0.2588",
        "Best guess: (1 + 0.2588)/2 = 0.629",
      ],
      result: "A state with 93% fidelity can still be identified correctly almost 63% of the time with one copy. Fidelity in the 90s sounds high, but the trace distance shows how visible the error is.",
    },
    {
      title: "Bloch vectors and a noisy channel",
      setup: "ρ has Bloch vector (0, 0, 0.8) and σ has (0.6, 0, 0). Both then pass through a depolarising channel with p = 0.2.",
      steps: [
        "|r − s| = √(0.6² + 0.8²) = 1.0, so D = 0.5 before the noise",
        "Depolarising shrinks both vectors by 1 − p = 0.8: (0, 0, 0.64) and (0.48, 0, 0)",
        "New distance |r′ − s′| = 0.8, so D = 0.4",
      ],
      result: "The trace distance fell from 0.5 to 0.4, exactly by the factor 0.8. Every noise channel contracts distances in this way; none can increase them.",
    },
  ],
  practice: [
    { q: "What is D(|+⟩, |−⟩)?", a: "1: they are orthogonal." },
    { q: "What is D(|0⟩, I/2)?", a: "Bloch vectors (0,0,1) and 0, so D = 0.5." },
    { q: "Two pure states have overlap |⟨ψ|φ⟩|² = 0.99. What is D?", a: "√0.01 = 0.1." },
    { q: "If D = 0.2, what is the best chance of guessing correctly?", a: "0.6." },
    { q: "Can a quantum gate increase the trace distance between two states?", a: "No. A unitary keeps it the same; noise can only decrease it." },
  ],
  tryIt: [
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "Dictionary: quantum state fidelity", href: "/dictionary/quantum-state-fidelity" },
    { label: "Dictionary: density matrix", href: "/dictionary/density-matrix" },
  ],
  sources: [
    { label: "C. A. Fuchs and J. van de Graaf, “Cryptographic distinguishability measures for quantum-mechanical states”, arXiv:quant-ph/9712042 (1997)", note: "Opened 13 Dec 2026. Section 4.1, Proposition 1, Eq. (17): with equal priors the smallest error probability for telling ρ₀ from ρ₁ is ½ − ¼ Tr|ρ₀ − ρ₁|, a problem the paper credits to Helstrom; Theorem 1 bounds the trace distance by the fidelity.", href: "https://arxiv.org/abs/quant-ph/9712042" },
    { label: "P. W. Shor and J. Preskill, “Simple proof of security of the BB84 quantum key distribution protocol” (2000)", note: "", href: "/research/shor-preskill-bb84-security-proof-2000" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
