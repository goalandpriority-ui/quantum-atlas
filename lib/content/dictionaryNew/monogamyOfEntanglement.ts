import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const monogamyOfEntanglement: DictionaryTerm = {
  slug: "monogamy-of-entanglement",
  term: "Monogamy of Entanglement",
  shortDefinition: "The rule that entanglement cannot be freely shared: if qubit A is maximally entangled with B, it cannot be entangled with anything else, and in general C²_AB + C²_AC ≤ C²_A(BC) (the CKW inequality). It underlies the security of quantum key distribution.",
  category: "Core Principles",
  definition: "Monogamy is a basic limit on how entanglement can be distributed. Classical correlations can be shared without limit: if Alice's coin always matches Bob's, it can also match Charlie's. Entanglement is different. If Alice's qubit is maximally entangled with Bob's, it can have no entanglement at all with Charlie's, and no correlation stronger than a classical one. Partial entanglement can be shared, but only within a fixed budget. This is why quantum key distribution can be secure: if Alice and Bob confirm their qubits are strongly entangled, an eavesdropper's qubits cannot be entangled with them, and the key is private.",
  technicalDefinition: "For three qubits in any state, Coffman, Kundu and Wootters (2000) proved C²(ρ_AB) + C²(ρ_AC) ≤ C²_{A(BC)}, where for a pure global state C²_{A(BC)} = τ_{A(BC)} = 4 det ρ_A. The difference τ_ABC = τ_{A(BC)} − τ_AB − τ_AC is the three-tangle, a permutation-invariant measure of genuine three-way entanglement: 1 for GHZ, 0 for W. Osborne and Verstraete (2006) extended the inequality to n qubits: Σ_{j≠1} τ_{1j} ≤ τ_{1(2…n)}. Monogamy also applies to Bell nonlocality: if Alice and Bob violate CHSH, Alice and Charlie cannot both violate it (Toner–Verstraete). Not every entanglement measure is monogamous in this additive form; squared concurrence and squashed entanglement are.",
  analogy: "Think of entanglement as a fixed amount of attention a qubit can give. Classical correlations are like gossip that can be repeated to anyone. Entanglement is like an exclusive conversation: the more of it a qubit spends on one partner, the less it has for anyone else, and a fully exclusive conversation leaves nothing for a third party.",
  useCases: [
    "Security of quantum key distribution against eavesdroppers",
    "Understanding three-qubit entanglement classes (GHZ versus W)",
    "Limits on entanglement in many-body ground states",
    "Quantum repeater and network design: entanglement swapping trades links",
  ],
  relatedTerms: [
    { slug: "concurrence", term: "Concurrence" },
    { slug: "entanglement", term: "Entanglement" },
    { slug: "ghz-state", term: "GHZ State" },
    { slug: "w-state", term: "W State" },
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
    { slug: "no-cloning-theorem", term: "No-Cloning Theorem" },
  ],
  misconceptions: [
    "Monogamy does not forbid a qubit from being entangled with many others. It limits how much pairwise entanglement it can have in total; a W state spreads entanglement over all pairs.",
    "Monogamy is not about classical correlations. A qubit maximally entangled with B can still be classically correlated with C, for example via a later measurement.",
    "Not every entanglement measure obeys the simple sum inequality. Concurrence itself fails it; its square obeys it.",
  ],
  comparison: [
    "Entanglement versus classical correlation: classical correlations can be copied and shared freely; entanglement is monogamous. This is closely related to the no-cloning theorem.",
    "GHZ versus W states: GHZ puts all its entanglement into three-way form (three-tangle 1, no pairwise entanglement); W puts all of it into pairs (pairwise concurrence 2/3 each, three-tangle 0).",
    "Monogamy of entanglement versus monogamy of nonlocality: both limit sharing, but nonlocality monogamy is stricter: at most one pair among three parties can violate CHSH.",
    "Monogamy versus entanglement swapping: swapping does not violate monogamy; it consumes A–B and C–D entanglement to create A–D entanglement.",
    "Monogamy of entanglement versus monogamy of nonlocality: CHSH violations are also monogamous; if A and B violate CHSH, A and C cannot violate it with the same measurements on A.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "CKW inequality", value: "C²_AB + C²_AC ≤ 4 det ρ_A" },
    { label: "Three-tangle", value: "GHZ 1, W 0" },
    { label: "W state pairs", value: "C_AB = C_AC = 2/3" },
    { label: "Main application", value: "Security of QKD" },
  ],
  article: [
    {
      h: "Why entanglement cannot be shared freely",
      p: [
        "Suppose qubits A and B are in a Bell state. Their joint state is pure, so the joint state of A, B and any third system C must be a product, |Φ⁺⟩_AB ⊗ |χ⟩_C. Tracing out B leaves A in I/2, uncorrelated with C. There is no room for A to share anything quantum with C. The general CKW inequality makes this quantitative: the squared concurrences of A with each partner cannot add up to more than A's total entanglement with everyone, 4 det ρ_A for a pure global state.",
        "For quantum key distribution the consequence is direct. Alice and Bob estimate how close their shared state is to a Bell state from a sample of their results. The closer it is, the less entanglement, and the less information, any eavesdropper can hold. Security proofs turn this into a precise bound on the eavesdropper's knowledge and hence on how much privacy amplification is needed.",
      ],
      formula: [
        "C²(ρ_AB) + C²(ρ_AC) ≤ τ_{A(BC)} = 4 det ρ_A",
        "three-tangle:  τ_ABC = τ_{A(BC)} − C²_AB − C²_AC",
        "n qubits:  Σ_{j≠1} C²_{1j} ≤ τ_{1(2…n)}",
      ],
    },
    {
      h: "Two ways to entangle three qubits",
      p: [
        "The GHZ state (|000⟩ + |111⟩)/√2 and the W state (|001⟩ + |010⟩ + |100⟩)/√3 are the two inequivalent classes of genuine three-qubit entanglement: neither can be turned into the other with local operations and classical communication, even with some probability of failure (Dür, Vidal and Cirac, 2000). Monogamy explains the difference in numbers. In GHZ, each pair has zero concurrence; all entanglement is three-way. In W, each pair has concurrence 2/3, the three-tangle is zero, and the pairs use up the whole budget: (2/3)² + (2/3)² = 8/9 = 4 det ρ_A.",
      ],
    },
    {
      h: "Monogamy budgets for three-qubit states",
      table: {
        head: ["State", "C²_AB", "C²_AC", "4 det ρ_A", "Three-tangle"],
        rows: [
          ["|Φ⁺⟩_AB ⊗ |0⟩_C", "1", "0", "1", "0"],
          ["GHZ", "0", "0", "1", "1"],
          ["W", "4/9", "4/9", "8/9", "0"],
          ["|000⟩", "0", "0", "0", "0"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "The W state saturates the CKW inequality",
      setup: "For |W⟩ = (|001⟩ + |010⟩ + |100⟩)/√3, compute C_AB, C_AC and 4 det ρ_A.",
      steps: [
        "ρ_A = diag(2/3, 1/3), so 4 det ρ_A = 4 × 2/9 = 8/9 = 0.889",
        "Tracing out C: C_AB = 2/3 by the Wootters formula; by symmetry C_AC = 2/3",
        "C²_AB + C²_AC = 4/9 + 4/9 = 8/9",
        "Three-tangle: 8/9 − 8/9 = 0",
      ],
      result: "The W state uses its entire entanglement budget on pairs. This makes it robust: losing any one qubit leaves the other two with concurrence 2/3.",
    },
    {
      title: "GHZ: all three-way, no pairs",
      setup: "For |GHZ⟩ = (|000⟩ + |111⟩)/√2, compute the same quantities.",
      steps: [
        "ρ_A = diag(½, ½), so 4 det ρ_A = 1",
        "ρ_AB = ½(|00⟩⟨00| + |11⟩⟨11|), a classical mixture: C_AB = 0, and likewise C_AC = 0",
        "Three-tangle = 1 − 0 − 0 = 1",
      ],
      result: "The GHZ state's entanglement exists only among all three together. Measuring or losing one qubit destroys all entanglement between the other two, which is why GHZ states are fragile but ideal for some sensing and secret-sharing tasks.",
    },
    {
      title: "Monogamy as an eavesdropping bound",
      setup: "Alice and Bob verify that their two-qubit state has concurrence C_AB = 0.95. Eve holds a qubit E. Bound C_AE.",
      steps: [
        "For qubit A, 4 det ρ_A ≤ 1 for any state, so C²_AB + C²_AE ≤ 1",
        "C²_AE ≤ 1 − 0.9025 = 0.0975",
        "C_AE ≤ 0.312",
      ],
      result: "High verified entanglement between Alice and Bob forces Eve's entanglement with Alice to be small. Full QKD security proofs use entropic versions of this argument to bound Eve's information, but the logic is the same.",
    },
    {
      "title": "An uneven W-type state",
      "setup": "|ψ⟩ = √0.5|100⟩ + √0.3|010⟩ + √0.2|001⟩. Compute the pairwise concurrences and check the CKW inequality for A.",
      "steps": [
        "For this family the pairwise concurrences are twice the products of amplitudes",
        "C_AB = 2√(0.5 × 0.3) = 0.775; C_AC = 2√(0.5 × 0.2) = 0.632; C_BC = 2√(0.3 × 0.2) = 0.490",
        "C_AB² + C_AC² = 0.6 + 0.4 = 1.0",
        "ρ_A = diag(0.5, 0.5), so the tangle of A with BC is 4 det ρ_A = 1.0"
      ],
      "result": "The inequality is saturated: all of A's entanglement is pairwise and the three-tangle is zero, as for every W-class state of this form. A shares more with B than with C because B's amplitude is larger, and the shares must add up to the fixed total."
    },
  ],
  practice: [
    { q: "If C_AB = 1, what is the maximum C_AC?", a: "0." },
    { q: "Three-tangle of the W state?", a: "0." },
    { q: "Three-tangle of the GHZ state?", a: "1." },
    { q: "Does concurrence (not squared) satisfy C_AB + C_AC ≤ C_A(BC)?", a: "Not in general; the squared form does." },
    { q: "Why does monogamy make QKD secure?", a: "Strong verified entanglement between Alice and Bob leaves no room for Eve to be entangled with them." },
    {"q": "For the uneven W state above, what is C_AB² + C_AC²?", "a": "1.0, equal to the tangle of A with BC."},
    {"q": "Can a qubit be maximally entangled with two others at once?", "a": "No. Monogamy forbids it."},
  ],
  tryIt: [
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "E91 QKD Lab", href: "/e91-qkd-lab" },
    { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
    { label: "Dictionary: W state", href: "/dictionary/w-state" },
    { label: "Dictionary: no-cloning theorem", href: "/dictionary/no-cloning-theorem" },
  ],
  sources: [
    { label: "V. Coffman, J. Kundu and W. K. Wootters, “Distributed entanglement”, arXiv:quant-ph/9907047 (DOI 10.1103/PhysRevA.61.052306)", note: "Opened 13 Dec 2026. Proves that for three qubits the tangle of A with B plus that of A with C cannot exceed the tangle of A with BC, and defines the permutation-invariant three-way tangle.", href: "https://arxiv.org/abs/quant-ph/9907047" },
    { label: "T. J. Osborne and F. Verstraete, “General monogamy inequality for bipartite qubit entanglement”, arXiv:quant-ph/0502176 (DOI 10.1103/PhysRevLett.96.220503)", note: "Opened 13 Dec 2026. Proves the monogamy inequality conjectured by Coffman, Kundu and Wootters for any number of qubits.", href: "https://arxiv.org/abs/quant-ph/0502176" },
    { label: "W. Dür, G. Vidal and J. I. Cirac, “Three qubits can be entangled in two inequivalent ways”, arXiv:quant-ph/0005115 (Physical Review A 62, 062314, 2000)", note: "Opened 13 Dec 2026. GHZ-class and W-class states cannot be turned into each other by local operations and classical communication, not even with a very small probability of success.", href: "https://arxiv.org/abs/quant-ph/0005115" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
