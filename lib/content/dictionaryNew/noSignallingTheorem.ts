import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const noSignallingTheorem: DictionaryTerm = {
  slug: "no-signalling-theorem",
  term: "No-Signalling Theorem",
  shortDefinition: "The result that local operations on one half of an entangled system cannot change the measurement statistics of the other half, so entanglement alone cannot be used to send information, faster than light or otherwise.",
  category: "Core Principles",
  definition: "Entangled particles show correlations that no local hidden-variable model can reproduce, and this sometimes leads people to think one party could send a message by choosing how to measure. The no-signalling theorem says this is impossible. Whatever Alice does to her particle (any unitary, any measurement, any channel) and whatever result she gets, Bob's description of his own particle, averaged over her outcomes, stays exactly the same. Correlations only show up when the two parties compare their results, and comparing results needs an ordinary classical channel, limited by the speed of light. This is why teleportation needs two classical bits per qubit and why quantum key distribution does not transmit information faster than light.",
  technicalDefinition: "Let ρ_AB be any bipartite state. If Alice applies a channel E_A (including any measurement with outcomes averaged over), Bob's reduced state is Tr_A[(E_A ⊗ I_B)(ρ_AB)] = Tr_A[ρ_AB] = ρ_B, because a trace-preserving map on A leaves the partial trace over A unchanged. Equivalently, for any POVM {M_a} on A and {N_b} on B, the marginal p(b) = Σ_a Tr[(M_a ⊗ N_b)ρ_AB] = Tr[N_b ρ_B] does not depend on Alice's choice of POVM. In the language of correlation boxes, quantum correlations satisfy Σ_a p(a,b|x,y) = p(b|y) for all x. No-signalling is weaker than quantum theory: Popescu–Rohrlich boxes satisfy it and reach CHSH = 4, above Tsirelson's quantum bound 2√2.",
  analogy: "Two people each hold one of a pair of matched sealed envelopes. Opening yours tells you instantly what the other envelope contains, but the other person learns nothing from your opening it: their envelope looks the same to them whether you opened yours, burned it or ignored it. Entanglement is stranger than envelopes, but it shares this property.",
  useCases: [
    "Explaining why entanglement does not violate relativity",
    "Security proofs in device-independent cryptography, which assume only no-signalling",
    "Bounding what any future physical theory could allow (PR boxes, information causality)",
    "Checking simulations and experiments: a marginal that depends on the distant setting is a bug or a loophole",
  ],
  relatedTerms: [
    { slug: "entanglement", term: "Entanglement" },
    { slug: "quantum-nonlocality", term: "Quantum Nonlocality" },
    { slug: "no-cloning-theorem", term: "No-Cloning Theorem" },
    { slug: "quantum-teleportation", term: "Quantum Teleportation" },
    { slug: "partial-trace", term: "Partial Trace" },
    { slug: "bell-inequality", term: "Bell Inequality" },
  ],
  misconceptions: [
    "Measuring one particle does not “send” anything to the other. The joint state updates, but Bob's local statistics do not change.",
    "No-signalling does not make entanglement useless for communication. With a classical channel it enables teleportation and superdense coding.",
    "Nonlocality and no-signalling are not in conflict. Bell violations show correlations cannot be explained locally; no-signalling shows they cannot be used to send messages.",
  ],
  comparison: [
    "No-signalling versus locality: local hidden-variable models obey both; quantum theory obeys no-signalling but violates Bell locality.",
    "No-signalling versus no-cloning: if unknown states could be cloned, Bob could tell which basis Alice measured in, which would allow signalling. No-cloning is one of the things that keeps quantum theory no-signalling.",
    "Quantum versus PR-box correlations: both are no-signalling; quantum correlations reach CHSH = 2√2 ≈ 2.83, PR boxes reach 4.",
    "Teleportation versus signalling: teleportation moves a qubit but needs two classical bits sent at light speed or slower; before they arrive, Bob's qubit is maximally mixed.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Statement", value: "Tr_A[(E_A ⊗ I)(ρ_AB)] = ρ_B for any channel E_A" },
    { label: "Quantum CHSH bound", value: "2√2 ≈ 2.83 (Tsirelson)" },
    { label: "No-signalling CHSH bound", value: "4 (PR box)" },
    { label: "Teleportation cost", value: "2 classical bits per qubit" },
  ],
  article: [
    {
      h: "Why Bob's state cannot change",
      p: [
        "Everything Bob can measure is determined by his reduced density matrix ρ_B = Tr_A ρ_AB. Any operation Alice performs is a completely positive trace-preserving map on her system. Trace preservation means Tr_A[E_A(X)] = Tr_A[X] for every operator X on A ⊗ B, so the partial trace over A, and hence ρ_B, is untouched. Measurement fits the same picture: if Alice measures and does not tell Bob the result, Bob must average over her outcomes, which is a trace-preserving map. Each individual outcome does change Bob's conditional state, but Bob does not know which outcome occurred, and the average is always ρ_B.",
        "The proof uses only two ingredients: the tensor-product structure of the joint system and the linearity of quantum operations. Nonlinear modifications of quantum mechanics, and devices such as perfect cloners, generally break it, which is one reason physicists take linearity so seriously.",
      ],
      formula: [
        "ρ_B = Tr_A ρ_AB",
        "Tr_A[(E_A ⊗ I_B)(ρ_AB)] = ρ_B  for every CPTP map E_A",
        "Σ_a p(a,b | x,y) = p(b | y)  (independent of x)",
      ],
    },
    {
      h: "What no-signalling allows and forbids",
      table: {
        head: ["Task", "Possible?", "Why"],
        rows: [
          ["Bob learns Alice's measurement basis from his own qubit", "No", "ρ_B is unchanged"],
          ["Correlated random bits at a distance (E91 key)", "Yes", "Correlations, not messages"],
          ["Violating CHSH up to 2√2", "Yes", "Nonlocal but no-signalling"],
          ["Teleporting a qubit without classical bits", "No", "Bob's qubit is maximally mixed until the bits arrive"],
          ["Sending 2 bits with 1 qubit plus prior entanglement", "Yes (superdense coding)", "The qubit itself is physically sent"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Alice's choice does not reach Bob",
      setup: "Alice and Bob share |Φ⁺⟩. Alice either measures in Z, measures in X, or does nothing. Compute Bob's reduced state in each case.",
      steps: [
        "Nothing: ρ_B = Tr_A|Φ⁺⟩⟨Φ⁺| = I/2",
        "Z measurement: outcomes 0 and 1 with probability ½ each, leaving Bob in |0⟩ or |1⟩; average = ½|0⟩⟨0| + ½|1⟩⟨1| = I/2",
        "X measurement: outcomes + and − with probability ½ each, leaving Bob in |+⟩ or |−⟩; average = ½|+⟩⟨+| + ½|−⟩⟨−| = I/2",
      ],
      result: "All three give the same matrix I/2, so no measurement by Bob can reveal which choice Alice made. The ensembles differ, but the density matrices are identical.",
    },
    {
      title: "How cloning would break the rule",
      setup: "Suppose Bob could make 10 perfect copies of his qubit. In the Z-ensemble case he holds |0⟩ or |1⟩; in the X-ensemble case he holds |+⟩ or |−⟩. Bob measures all 10 copies in Z.",
      steps: [
        "Z ensemble: every copy gives the same result, so P(all 10 agree) = 1",
        "X ensemble: each copy gives an independent random bit, so P(all 10 agree) = 2 × 0.5¹⁰ = 0.00195",
        "Bob would identify Alice's basis correctly with probability above 99.8%",
      ],
      result: "Cloning would turn identical density matrices into distinguishable ensembles and allow instant signalling. The no-cloning theorem forbids it, so quantum theory stays consistent with relativity.",
    },
    {
      title: "The classical delay in teleportation",
      setup: "Alice teleports a qubit to Bob over 1,000 km of optical fibre. Light in fibre travels at about 2 × 10⁵ km/s.",
      steps: [
        "Alice's Bell measurement gives 2 bits; until Bob gets them, his qubit is in state I/2",
        "Delay for the bits: 1,000 km ÷ 2 × 10⁵ km/s = 5 ms",
        "After applying the correction X^a Z^b, Bob holds the original state",
      ],
      result: "The qubit's information arrives no earlier than the 2 classical bits: 5 ms over this link. The entanglement was distributed in advance, but it carried no message by itself.",
    },
    {
      "title": "Checking a correlation table for signalling",
      "setup": "A PR box outputs bits a, b with p(a, b | x, y) = ½ if a ⊕ b = xy, and 0 otherwise. Check whether Alice's input x changes Bob's marginal, and compute CHSH.",
      "steps": [
        "For any x, y: the two allowed outcome pairs each have probability ½, and b takes 0 in one and 1 in the other",
        "So p(b | x, y) = ½ for every x: no signalling",
        "Correlators E(x, y) = +1 for (0,0), (0,1), (1,0) and −1 for (1,1)",
        "CHSH = 1 + 1 + 1 − (−1) = 4",
        "The quantum optimum has p(a ⊕ b = xy) = cos²(π/8) = 0.854, giving 2√2 ≈ 2.83"
      ],
      "result": "No-signalling alone allows CHSH up to 4. Quantum theory stops at 2.83, so quantum mechanics is more restrictive than no-signalling; explaining that gap is an open research theme (information causality, macroscopic locality)."
    },
  ],
  practice: [
    { q: "What is Bob's reduced state for a Bell pair, whatever Alice does?", a: "I/2." },
    { q: "Does a Bell violation imply signalling?", a: "No. Quantum correlations violate Bell inequalities and are still no-signalling." },
    { q: "Maximum CHSH value for no-signalling boxes?", a: "4, reached by the PR box." },
    { q: "How many classical bits does teleporting one qubit need?", a: "Two." },
    { q: "Name one hypothetical device that would allow signalling.", a: "A perfect cloner of unknown states." },
    {"q": "Success probability of the optimal quantum CHSH strategy?", "a": "cos²(π/8) ≈ 0.854."},
  ],
  tryIt: [
    { label: "Bell Inequality Lab", href: "/bell-inequality-lab" },
    { label: "Quantum Teleportation Lab", href: "/quantum-teleportation-lab" },
    { label: "E91 QKD Lab", href: "/e91-qkd-lab" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Lesson: entanglement", href: "/learn/entanglement" },
  ],
  sources: [
    { label: "N. Brunner, D. Cavalcanti, S. Pironio, V. Scarani and S. Wehner, “Bell nonlocality”, arXiv:1303.2849 (Reviews of Modern Physics 86, 419, 2014)", note: "Opened 13 Dec 2026. Section II.A.1: no-signalling means one party cannot signal to the other by choice of input; Section II.B.3: every quantum behaviour satisfies the no-signalling constraints; Section I.A: the singlet reaches the CHSH value 2√2 (Tsirelson's bound); Section II.C.2: the Popescu–Rohrlich box reaches 4 while still being no-signalling.", href: "https://arxiv.org/abs/1303.2849" },
    { label: "S. Popescu and D. Rohrlich, “Nonlocality as an axiom for quantum theory”, arXiv:quant-ph/9508009 (1995)", note: "Opened 13 Dec 2026. Shows that correlations respecting relativistic causality can violate the CHSH inequality more strongly than quantum correlations do.", href: "https://arxiv.org/abs/quant-ph/9508009" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
