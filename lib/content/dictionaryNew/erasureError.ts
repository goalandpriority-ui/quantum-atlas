import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const erasureError: DictionaryTerm = {
  slug: "erasure-error",
  term: "Erasure Error",
  shortDefinition: "An error whose location is known: the qubit is lost, leaked or flagged as damaged, so the decoder knows which qubit to distrust even if it does not know what happened to it; codes can correct about twice as many erasures as unknown errors.",
  category: "Error Correction",
  definition: "Most errors are silent: a qubit gets flipped and nothing announces it, so the code has to work out both where and what went wrong. An erasure is different. Something tells you which qubit was hit. A photon that never reaches the detector, an atom missing from its trap, or a qubit found outside its computational levels are all erasures. Knowing the location is worth a lot. A code of distance d can correct up to d − 1 erasures but only (d − 1)/2 unknown errors, roughly twice as many. Thresholds are much higher too: topological codes can tolerate losing up to half their qubits in the limit of large codes. That is why there is a whole line of hardware work on turning ordinary errors into erasures, called erasure conversion. Erasures are not free, though. Detecting them needs extra measurements, and an undetected erasure is just an ordinary error.",
  technicalDefinition: "The quantum erasure channel with probability ε maps ρ to (1 − ε) ρ + ε |e⟩⟨e|, where |e⟩ is a flag state orthogonal to the qubit space, so the receiver learns whether an erasure occurred. Bennett, DiVincenzo and Smolin showed its capacities are exactly Q = max{0, 1 − 2ε} for quantum information and Q₂ = C = 1 − ε with two-way classical assistance or for classical information. Q = 0 at ε = 1/2 reflects the no-cloning theorem: if half the qubits could be lost and still decoded, two receivers could each decode a copy. For a stabilizer code, a set of erased positions E can be corrected if and only if no nontrivial logical operator is supported on E; in particular any d − 1 erasures are correctable. Grassl, Beth and Pellizzari showed four qubits are necessary and sufficient to encode one qubit and correct one erasure, compared with five for an unknown error.",
  analogy: "Correcting a misprint in a book is hard if you do not know which word is wrong; you have to read everything for sense. If a page is torn and you can see exactly which words are missing, filling them in from context is much easier.",
  useCases: [
    "Photonic quantum computing, where photon loss is the main error and can be detected",
    "Neutral-atom arrays, where lost atoms can be imaged",
    "Leakage detection in superconducting and trapped-ion qubits",
    "Designing hardware so that the dominant error is an erasure",
  ],
  relatedTerms: [
    { slug: "erasure-conversion", term: "Erasure Conversion" },
    { slug: "code-distance", term: "Code Distance" },
    { slug: "leakage-error", term: "Leakage Error" },
    { slug: "union-find-decoder", term: "Union-Find Decoder" },
    { slug: "no-cloning-theorem", term: "No-Cloning Theorem" },
    { slug: "neutral-atom-qubit", term: "Neutral Atom Qubit" },
  ],
  misconceptions: [
    "An erasure is not a harmless error. The qubit's information is still gone; only its location is known.",
    "A code cannot correct any number of erasures. Losing half or more of the qubits can never be corrected, by no-cloning.",
    "Detecting erasures is not free. The detection step takes time and can itself cause errors or miss events.",
    "Erasure is not the same as leakage. Leakage becomes an erasure only once it is detected; undetected leakage is worse than an ordinary error because it spreads.",
  ],
  comparison: [
    "Erasure versus Pauli error: erasures have known location; Pauli errors do not. A distance-d code corrects d − 1 of the former and (d − 1)/2 of the latter.",
    "Erasure versus leakage: leakage is a physical event (leaving the qubit levels); erasure is the information that a specific qubit is unreliable.",
    "Erasure versus loss: loss of a photon or atom is the most common physical erasure.",
    "Erasure channel versus depolarising channel: the erasure channel's capacities are known exactly; the depolarising channel's are not.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Correctable erasures", value: "d − 1 (vs (d − 1)/2 unknown errors)" },
    { label: "Quantum capacity", value: "Q = max{0, 1 − 2ε} (Bennett, DiVincenzo, Smolin 1997)" },
    { label: "Smallest single-erasure code", value: "4 qubits (Grassl, Beth, Pellizzari)" },
    { label: "Topological codes, pure loss", value: "Up to 50% loss tolerable (Stace, Barrett, Doherty)" },
  ],
  article: [
    {
      h: "Why knowing the location helps",
      p: [
        "A distance-d code has no logical operator of weight below d. If at most d − 1 positions are erased, no logical operator fits inside them, so the decoder can always find a correction supported on the erased set that clears the syndrome, and any such correction is right. With unknown errors, the decoder must choose between two weight-(d/2) explanations that differ by a logical operator, which is why it can only guarantee (d − 1)/2.",
        "The same logic sets the ultimate limit. The quantum capacity of the erasure channel, 1 − 2ε, reaches zero at ε = 1/2. Stace, Barrett and Doherty showed that topological codes reach this bound: the maximum tolerable loss rate is 50%, set by the bond-percolation threshold of the square lattice, which saturates the no-cloning bound.",
      ],
      formula: [
        "Erasure channel: ρ → (1 − ε) ρ + ε |e⟩⟨e|",
        "Q = max{0, 1 − 2ε},  C = Q₂ = 1 − ε",
        "Distance d corrects any d − 1 erasures",
      ],
    },
    {
      h: "Erasure channel capacities",
      table: {
        head: ["Erasure probability ε", "Quantum capacity Q", "Classical capacity C"],
        rows: [
          ["10%", "0.80", "0.90"],
          ["25%", "0.50", "0.75"],
          ["50%", "0", "0.50"],
          ["60%", "0", "0.40"],
        ],
        caption: "Qubits (or bits) per channel use, from Q = max{0, 1 − 2ε} and C = 1 − ε.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Erasures versus flips on a repetition code",
      setup: "A 5-qubit repetition code protects against bit flips. Compare p = 10% unknown bit flips with ε = 10% erasures (an erased qubit is replaced by a random bit). Majority vote ignores erased qubits.",
      steps: [
        "Unknown flips: the vote fails if 3 or more of 5 flip: 8.56 × 10⁻³",
        "Erasures: the vote over surviving qubits is always right, unless all 5 are erased: ½ × 0.1⁵ = 5.0 × 10⁻⁶",
        "Ratio: erasures are about 1,700 times less harmful at the same rate",
      ],
      result: "This is a classical, bit-flip-only model, so it ignores the no-cloning limit that applies to full quantum codes. It still shows the core effect: if you know which qubits are bad, the remaining good ones carry the answer.",
    },
    {
      title: "Capacity at the no-cloning limit",
      setup: "Using Q = max{0, 1 − 2ε}, find how many encoded qubits per physical qubit are possible at ε = 10%, 25% and 50%.",
      steps: [
        "ε = 10%: Q = 0.8 logical qubits per physical qubit, asymptotically",
        "ε = 25%: Q = 0.5",
        "ε = 50%: Q = 0, while the classical capacity is still 0.5",
      ],
      result: "Quantum information dies at 50% erasure but classical information does not. If half of a quantum code's qubits could be lost and still decoded, the lost half could be decoded too, producing two copies of an unknown state.",
    },
    {
      title: "Four qubits suffice for one erasure",
      setup: "Grassl, Beth and Pellizzari showed that four qubits can encode one qubit and correct one erasure, while five are needed against one unknown error. Compare with the Steane code (7 qubits, distance 3).",
      steps: [
        "Against one erasure, a distance-2 code suffices (d − 1 = 1), and four qubits are enough",
        "Against one unknown error, distance 3 is needed, and the smallest such code has five qubits",
        "The Steane code corrects up to 2 erasures (d − 1 = 2) or 1 unknown error",
      ],
      result: "Erasure-dominated hardware can use smaller codes for the same protection, or get more protection from the same code. This is the main reason hardware designers want errors to show up as erasures.",
    },
    {
      title: "Which erasure patterns are fatal?",
      setup: "A Steane-code block loses 3 qubits. Is it always correctable?",
      steps: [
        "Three erasures exceed d − 1 = 2, so correction is not guaranteed",
        "It fails exactly when the erased set contains the support of a logical operator: the 7 weight-3 Hamming codewords",
        "There are C(7, 3) = 35 ways to choose 3 qubits; 7 of them are fatal",
        "So 28 of 35 three-qubit erasure patterns (80%) are still correctable",
      ],
      result: "The d − 1 rule is a guarantee, not the full story. Many larger erasure patterns are still correctable, which is one reason erasure thresholds can be so high.",
    },
  ],
  practice: [
    { q: "Erasures correctable by a distance-7 code?", a: "6." },
    { q: "Unknown errors correctable by the same code?", a: "3." },
    { q: "Quantum capacity of the erasure channel at ε = 0.3?", a: "0.4." },
    { q: "Why is Q zero at ε = 1/2?", a: "No-cloning: otherwise two receivers could each decode the state." },
    { q: "Smallest code correcting one erasure?", a: "Four qubits." },
    { q: "Maximum tolerable loss for topological codes?", a: "50%." },
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Neutral Atom Lab", href: "/neutral-atom-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Dictionary: code distance", href: "/dictionary/code-distance" },
  ],
  sources: [
    { label: "C. H. Bennett, D. P. DiVincenzo and J. A. Smolin, “Capacities of quantum erasure channels”, Phys. Rev. Lett. 78, 3217 (1997)", note: "arXiv paper opened 9 December 2026; capacity formulas Q = max{0, 1 − 2ε} and Q₂ = C = 1 − ε read from Eq. (2).", href: "https://arxiv.org/abs/quant-ph/9701015" },
    { label: "M. Grassl, T. Beth and T. Pellizzari, “Codes for the quantum erasure channel”, Phys. Rev. A 56, 33 (1997)", note: "arXiv abstract page opened 9 December 2026. Four qubits are necessary and sufficient for one erasure.", href: "https://arxiv.org/abs/quant-ph/9610042" },
    { label: "T. M. Stace, S. D. Barrett and A. C. Doherty, “Thresholds for topological codes in the presence of loss”, Phys. Rev. Lett. 102, 200501 (2009)", note: "arXiv abstract page opened 9 December 2026. 50% loss threshold from bond percolation.", href: "https://arxiv.org/abs/0904.3556" },
    { label: "QuantumAtlas worked-example check", note: "Repetition-code failure rates and Hamming-codeword counts computed in NumPy on 9 December 2026." },
  ],
};
