import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumNonlocality: DictionaryTerm = {
  slug: "quantum-nonlocality",
  term: "Quantum Nonlocality",
  shortDefinition: "The property of entangled systems to produce correlations between distant measurements that no local hidden-variable model can reproduce, shown by violating a Bell inequality; it does not allow faster-than-light signalling.",
  category: "Core Principles",
  definition: "Quantum nonlocality, or Bell nonlocality, is the name for correlations that are too strong to be explained by any story in which each distant particle carries its own instructions. When two parties measure an entangled state and choose their settings independently, the statistics of their results can violate a Bell inequality, which every local model must obey. The word “nonlocal” does not mean that one measurement sends a signal to the other: each party's results, looked at alone, remain completely random, and nothing can be communicated this way. What nonlocality does provide is a test that needs no trust in the devices, which is why it underpins device-independent cryptography and certified randomness.",
  technicalDefinition: "A behaviour P(a, b | x, y) is Bell-local if it can be written as ∫ dλ ρ(λ) P(a | x, λ) P(b | y, λ); otherwise it is nonlocal. Local behaviours form a polytope whose facets are Bell inequalities. Quantum behaviours P(a, b | x, y) = Tr[(A_a^x ⊗ B_b^y) ρ] form a convex set strictly between the local polytope and the no-signalling polytope (where marginals of one party do not depend on the other's setting). For CHSH the three sets reach 2, 2√2 and 4. Multipartite examples include the GHZ paradox, where three-qubit GHZ correlations give a contradiction with local models in a single run, and the Mermin inequality, with local bound 2 and quantum value 4 for three qubits. Device-independent protocols certify randomness or keys from the observed violation alone.",
  analogy: "Picture a game show where two contestants are put in separate rooms, each asked one of two questions, and they win when their answers satisfy a rule that depends on both questions. Any plan agreed beforehand wins at most 75% of the time. Contestants who share entangled particles can win about 85% of the time, without ever communicating in the game. Nonlocality is that extra 10%.",
  useCases: [
    "Device-independent quantum key distribution",
    "Certified random number generation",
    "Self-testing: identifying the state and measurements from statistics alone",
    "Benchmarking entanglement distribution in quantum networks",
  ],
  relatedTerms: [
    { slug: "bell-inequality", term: "Bell Inequality" },
    { slug: "local-hidden-variables", term: "Local Hidden Variables" },
    { slug: "entanglement", term: "Entanglement" },
    { slug: "ghz-state", term: "GHZ State" },
    { slug: "quantum-steering", term: "Quantum Steering" },
    { slug: "quantum-random-number-generator", term: "Quantum Random Number Generator" },
  ],
  misconceptions: [
    "Nonlocality does not allow faster-than-light communication. The no-signalling principle holds exactly in quantum mechanics.",
    "Every entangled state is not Bell-nonlocal. Some mixed entangled states have local models for all projective measurements.",
    "A larger violation does not always mean more entanglement. For the CGLMP inequality with three-level systems, a larger violation is found for a state that is not maximally entangled (Acín, Durt, Gisin and Latorre), and in higher dimensions the optimal tests generally involve partly entangled states (Brunner et al. review).",
  ],
  comparison: [
    "Nonlocality versus entanglement: entanglement is a property of a state; nonlocality is a property of the statistics produced by measuring it. Nonlocality implies entanglement, not the reverse.",
    "Nonlocality versus steering versus entanglement: these form a hierarchy. Every Bell-nonlocal state is steerable, and every steerable state is entangled, with strict gaps between them.",
    "Quantum versus no-signalling correlations: a hypothetical PR box would win the CHSH game every time without allowing signalling; quantum mechanics stops at 85.4%. Why nature stops there is an open foundations question.",
    "Device-dependent versus device-independent protocols: ordinary QKD trusts the devices' description; device-independent QKD trusts only the observed Bell violation.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Test", value: "Violation of a Bell inequality" },
    { label: "CHSH game win rate", value: "Classical 0.75, quantum 0.854, PR box 1" },
    { label: "Three-qubit Mermin", value: "Local ≤ 2, GHZ gives 4" },
    { label: "Signalling", value: "Impossible: marginals are setting-independent" },
  ],
  article: [
    {
      h: "Nonlocality as a game",
      p: [
        "In the CHSH game, a referee sends random bits x and y to Alice and Bob, who reply with bits a and b without communicating. They win if a ⊕ b = x·y: their answers must agree unless both questions are 1, in which case they must differ. The best fixed plan, “always answer 0”, wins three of the four question pairs, 75%. With a shared Bell pair and well-chosen measurement angles they win with probability cos²(π/8) ≈ 0.854. The win probability is linked to the CHSH value by P = ½ + S/8, so 0.75 corresponds to S = 2 and 0.854 to S = 2√2.",
        "The GHZ version is even starker. Three players share (|000⟩ + |111⟩)/√2. If each measures X or Y with the constraint that an even number of them choose Y, quantum mechanics predicts XXX = +1 and XYY = YXY = YYX = −1 with certainty. Any local assignment of ±1 values to X and Y on each qubit makes the product of the four expressions equal to +1, while the quantum predictions multiply to −1. A single run in the right configuration contradicts local realism, with no statistics needed in the ideal case.",
      ],
      formula: [
        "CHSH game:  win if a ⊕ b = x·y,   P_win = ½ + S/8",
        "classical 0.75,  quantum cos²(π/8) ≈ 0.854,  no-signalling 1",
        "GHZ:  ⟨XXX⟩ = +1,  ⟨XYY⟩ = ⟨YXY⟩ = ⟨YYX⟩ = −1",
        "Mermin:  M = ⟨XXX⟩ − ⟨XYY⟩ − ⟨YXY⟩ − ⟨YYX⟩,  local ≤ 2,  GHZ = 4",
      ],
    },
    {
      h: "Why it does not allow signalling",
      p: [
        "Bob's probabilities for his own outcomes depend on his reduced density matrix, and no operation by Alice on her system changes it. Whatever Alice chooses to measure, Bob sees the same marginal statistics. The correlations only appear when the two records are brought together through an ordinary channel. This is why nonlocality is compatible with relativity, and also why it is useful for security: the correlations are a check that no hidden instructions were planted in the devices, without any message passing between them.",
      ],
    },
    {
      h: "From violation to certified randomness",
      p: [
        "If the observed CHSH value is S > 2, the outcomes cannot have been fixed in advance by anything an adversary knows, as long as the devices cannot signal. A commonly used bound gives the minimum guaranteed randomness per output bit as H_min ≥ 1 − log₂(1 + √(2 − S²/4)) (Pironio et al., 2010, Appendix A.1). At S = 2.5 this is about 0.27 bits per round; at S = 2.7 about 0.49; at the maximum 2√2 a full bit. Randomness beacons built on loophole-free Bell tests have been demonstrated using such bounds.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "The GHZ state reaches the Mermin maximum",
      setup: "Compute M = ⟨XXX⟩ − ⟨XYY⟩ − ⟨YXY⟩ − ⟨YYX⟩ for (|000⟩ + |111⟩)/√2.",
      steps: [
        "⟨XXX⟩ = +1",
        "⟨XYY⟩ = ⟨YXY⟩ = ⟨YYX⟩ = −1, since Y|0⟩ = i|1⟩ and Y|1⟩ = −i|0⟩ give a factor i² = −1",
        "M = 1 + 1 + 1 + 1 = 4 (checked numerically)",
        "Local models: M ≤ 2",
      ],
      result: "The GHZ state reaches the algebraic maximum of 4, double the local bound. This is a larger relative violation than CHSH's 2√2 versus 2, and it grows exponentially with the number of qubits for the n-party Mermin inequalities.",
    },
    {
      title: "Winning the CHSH game",
      setup: "Alice and Bob play the CHSH game with a Bell pair and achieve S = 2√2.",
      steps: [
        "Win probability: ½ + S/8 = ½ + 2.828/8 = 0.854",
        "Equivalently cos²(π/8) = 0.8536",
        "Best classical: 0.75; gap 0.104",
        "Over 10,000 rounds: expected wins 8,536 versus at most 7,500 classically",
      ],
      result: "A 10-percentage-point edge, measurable with a few thousand rounds, is what device-independent protocols build on. Noise reduces S; below S = 2 the edge, and the security, disappear.",
    },
    {
      title: "How much randomness does a violation certify?",
      setup: "Use H_min ≥ 1 − log₂(1 + √(2 − S²/4)) for observed S = 2.5 and S = 2.7.",
      steps: [
        "S = 2.5: √(2 − 1.5625) = 0.661; 1 − log₂(1.661) = 0.268 bits per round",
        "S = 2.7: √(2 − 1.8225) = 0.421; 1 − log₂(1.421) = 0.493 bits per round",
        "S = 2√2: √0 = 0; 1 − log₂ 1 = 1 bit per round",
      ],
      result: "Certified randomness grows steeply near the quantum maximum. Experiments with modest violations therefore need many rounds, and finite-statistics corrections reduce the yield further.",
    },
  ],
  practice: [
    { q: "What is the classical maximum win rate in the CHSH game?", a: "0.75." },
    { q: "Can Alice signal to Bob using a Bell pair alone?", a: "No. Bob's marginal statistics do not depend on Alice's choices." },
    { q: "What CHSH value corresponds to a win rate of 0.8?", a: "S = 8 × 0.3 = 2.4." },
    { q: "Local bound of the three-qubit Mermin inequality?", a: "2." },
    { q: "Does every entangled state violate some Bell inequality with projective measurements?", a: "No. Some mixed entangled states have local models." },
  ],
  tryIt: [
    { label: "Bell Inequality Lab", href: "/bell-inequality-lab" },
    { label: "Quantum Game Theory Lab", href: "/quantum-game-theory-lab" },
    { label: "E91 QKD Lab", href: "/e91-qkd-lab" },
    { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
    { label: "Dictionary: Bell inequality", href: "/dictionary/bell-inequality" },
  ],
  sources: [
    { label: "N. Brunner, D. Cavalcanti, S. Pironio, V. Scarani and S. Wehner, “Bell nonlocality”, arXiv:1303.2849 (Reviews of Modern Physics 86, 419, 2014)", note: "Opened 13 Dec 2026. Review: the singlet reaches CHSH 2√2; the three-party Mermin inequality has local bound 2 and GHZ correlations reach the algebraic bound 4; the GHZ paradox gives a contradiction without an inequality; in higher dimensions optimal tests involve partly entangled states.", href: "https://arxiv.org/abs/1303.2849" },
    { label: "S. Pironio, A. Acín, S. Massar et al., “Random numbers certified by Bell's theorem”, arXiv:0911.3427 (Nature, DOI 10.1038/nature09008)", note: "Opened 13 Dec 2026. Appendix A.1: the min-entropy per output is at least 1 − log₂(1 + √(2 − I²/4)) for CHSH value I, zero at I = 2.", href: "https://arxiv.org/abs/0911.3427" },
    { label: "A. Acín, T. Durt, N. Gisin and J. I. Latorre, “Quantum non-locality in two three-level systems”, arXiv:quant-ph/0111143", note: "Opened 13 Dec 2026. For the CGLMP inequality, a larger violation (stronger resistance to noise) is found for a non-maximally entangled state than for the maximally entangled one.", href: "https://arxiv.org/abs/quant-ph/0111143" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
