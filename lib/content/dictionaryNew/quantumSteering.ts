import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumSteering: DictionaryTerm = {
  slug: "quantum-steering",
  term: "Quantum Steering",
  shortDefinition: "The ability of one party, by choosing a measurement on her half of an entangled state, to prepare different ensembles of states for a distant party in a way that no local hidden-state model can explain; it sits between entanglement and Bell nonlocality.",
  category: "Core Principles",
  definition: "Steering is the effect Schrödinger described in 1935 in response to the EPR paper: by measuring her particle in different ways, Alice can “steer” Bob's particle into different sets of states. If they share a Bell pair and Alice measures in the Z basis, Bob's qubit ends up in |0⟩ or |1⟩; if she measures in the X basis, it ends up in |+⟩ or |−⟩. Bob's average state is the same either way, so no message is sent, but once Alice reveals her results, Bob can check that his states match. A steering test asks whether this could be faked by Bob's particle having had some definite state all along, chosen from a hidden list. When it cannot, the state is steerable. Steering tests trust Bob's measuring device but not Alice's, which fits many practical settings.",
  technicalDefinition: "An assemblage {σ_{a|x}} (Bob's unnormalised conditional states for Alice's outcome a of measurement x) admits a local hidden-state (LHS) model if σ_{a|x} = ∫ dλ ρ(λ) P(a | x, λ) σ_λ for some states σ_λ and response functions P(a | x, λ). A state is steerable from Alice to Bob if some measurements give an assemblage with no LHS model (Wiseman, Jones and Doherty, 2007). For the two-qubit Werner family p|Ψ⁻⟩⟨Ψ⁻| + (1 − p)I/4 with projective measurements: entangled for p > 1/3, steerable for p > 1/2, CHSH-violating for p > 1/√2 (local models for all projective measurements are known up to p ≈ 0.683 (Hirsch et al.), so the Bell-locality threshold lies between 0.683 and 1/√2). Linear steering inequalities with n measurement settings take the form (1/n) Σ_k ⟨A_k σ_k⟩ ≤ C_n for LHS models, with C₂ = 1/√2 and C₃ = 1/√3 for the square and octahedron settings (Saunders et al.). Steering can be one-way: some states are steerable from A to B but not from B to A.",
  analogy: "Imagine Alice holds a remote that sets which deck of cards Bob is dealt from, one deck of red cards and black cards, another of hearts and spades. Bob just sees a random card each time and cannot tell which deck is in use. Afterwards Alice tells him which card each was, and they match perfectly in both decks. Steering is the proof that Bob's cards were not all secretly chosen from one fixed deck in advance.",
  useCases: [
    "One-sided device-independent quantum key distribution",
    "Verifying entanglement when only one party's devices are trusted",
    "Certifying entanglement distribution in networks with untrusted nodes",
    "Studying the hierarchy between entanglement and nonlocality",
  ],
  relatedTerms: [
    { slug: "epr-paradox", term: "EPR Paradox" },
    { slug: "quantum-nonlocality", term: "Quantum Nonlocality" },
    { slug: "entanglement", term: "Entanglement" },
    { slug: "local-hidden-variables", term: "Local Hidden Variables" },
    { slug: "bell-state", term: "Bell State" },
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
  ],
  misconceptions: [
    "Steering does not change Bob's state in a way Bob can notice. His reduced density matrix is the same whatever Alice measures; only conditional states differ.",
    "Steering is not the same as Bell nonlocality. Some states are steerable but cannot violate any Bell inequality with the measurements considered.",
    "Steering is not always symmetric. One-way steerable states exist, where Alice can steer Bob but Bob cannot steer Alice.",
  ],
  comparison: [
    "Steering versus entanglement witness: an entanglement witness trusts both parties' devices; steering trusts only Bob's; a Bell test trusts neither.",
    "Steering versus Bell nonlocality: steering rules out models where Bob's system has a hidden quantum state; Bell nonlocality rules out models where both sides have hidden classical instructions. Steering is easier to demonstrate with noise and loss.",
    "Steering versus EPR paradox: steering is the modern, quantitative version of what EPR and Schrödinger discussed; Reid's continuous-variable EPR criterion is a steering test.",
    "Steering versus remote state preparation: remote state preparation uses steering plus classical communication to deliberately prepare chosen states at Bob's location.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Trust model", value: "Bob's device trusted, Alice's not" },
    { label: "Werner thresholds", value: "Entangled > 1/3, steerable > 1/2, CHSH > 1/√2" },
    { label: "Linear inequality (n settings)", value: "(1/n)Σ⟨A_k σ_k⟩ ≤ C_n; C₃ = 1/√3" },
    { label: "Origin", value: "Schrödinger (1935), formalised in 2007" },
  ],
  article: [
    {
      h: "Steering the state of a distant qubit",
      p: [
        "Take the Bell pair |Φ⁺⟩ = (|00⟩ + |11⟩)/√2. If Alice measures Z and gets 0, Bob's qubit is |0⟩; if she gets 1, it is |1⟩. If she measures X instead, Bob's qubit is |+⟩ or |−⟩. Averaged over Alice's outcomes, Bob has I/2 in both cases, so he cannot tell from his side which measurement she chose. The two ensembles, {|0⟩, |1⟩} and {|+⟩, |−⟩}, are different decompositions of the same mixed state, and Alice selects which one Bob's qubit belongs to.",
        "A sceptical Bob might suspect that his qubit simply arrives in some pure state from a hidden list, and that Alice, who knows the list, reports results that fit. Steering inequalities rule this out. They combine Alice's reported results with Bob's trusted measurements in several bases, and they are violated only if no such hidden-state list could explain the data.",
      ],
      formula: [
        "σ_{a|x} = Tr_A[(M_{a|x} ⊗ I) ρ_AB]",
        "LHS model:  σ_{a|x} = ∫ dλ ρ(λ) P(a | x, λ) σ_λ",
        "Σ_a σ_{a|x} = ρ_B  for every x   (no signalling)",
        "linear steering, n settings:  (1/n) Σ_k ⟨A_k σ_k⟩ ≤ C_n,  C₂ = 1/√2,  C₃ = 1/√3",
      ],
    },
    {
      h: "Why steering matters in practice",
      p: [
        "Full device-independent protocols are demanding: they need a loophole-free Bell violation, which requires very high detection efficiency on both sides. In many real scenarios one side is trusted, for example a well-characterised receiver at a bank, while the other side is not. Steering-based protocols, called one-sided device-independent, fit that setting. They tolerate more noise and loss than Bell-based ones, because the steering threshold is lower than the Bell threshold. Continuous-variable steering with squeezed light is a natural platform, since homodyne detection is efficient on the trusted side.",
      ],
    },
    {
      h: "The Werner-state hierarchy",
      table: {
        head: ["Mixing parameter p", "Entangled?", "Steerable (projective)?", "Violates CHSH?"],
        rows: [
          ["0.30", "No", "No", "No"],
          ["0.40", "Yes", "No", "No"],
          ["0.60", "Yes", "Yes", "No"],
          ["0.75", "Yes", "Yes", "Yes (S = 2.12)"],
        ],
        caption: "Werner state p|Ψ⁻⟩⟨Ψ⁻| + (1 − p)I/4. CHSH value 2√2 p.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Conditional states for Bob",
      setup: "Alice and Bob share |Φ⁺⟩. Compute Bob's state after Alice measures Z and gets +1, and after she measures X and gets +1.",
      steps: [
        "Z, outcome +1: Bob's normalised state is |0⟩⟨0| (computed numerically as [[1, 0], [0, 0]])",
        "X, outcome +1: Bob's state is |+⟩⟨+| = [[0.5, 0.5], [0.5, 0.5]]",
        "Each outcome has probability ½, and both averages give Bob I/2",
      ],
      result: "Alice's choice of measurement selects whether Bob holds a Z eigenstate or an X eigenstate, without changing anything Bob can see alone. This is steering in its simplest form.",
    },
    {
      title: "A three-setting steering test on a noisy pair",
      setup: "Alice and Bob share 0.6|Φ⁺⟩⟨Φ⁺| + 0.4 I/4. Bob measures X, Y and Z; Alice reports results for the same three settings (with her Y result sign-flipped, since ⟨YY⟩ = −1 for Φ⁺).",
      steps: [
        "Correlations: ⟨XX⟩ = 0.6, ⟨YY⟩ = −0.6, ⟨ZZ⟩ = 0.6 (checked numerically)",
        "Steering functional: (1/3)(0.6 + 0.6 + 0.6) = 0.6",
        "LHS bound for three settings: 1/√3 = 0.577",
        "0.6 > 0.577: the state is demonstrated to be steerable",
      ],
      result: "This state does not violate CHSH (2√2 × 0.6 = 1.70 < 2), so it is not Bell-nonlocal in that test, but it is steerable. With two settings the bound would be 1/√2 = 0.707, and the test would fail; more settings make the test sharper.",
    },
    {
      title: "Where the thresholds come from",
      setup: "For the Werner family with parameter p, compare the thresholds for entanglement (p > 1/3), steering with many projective measurements (p > 1/2) and CHSH violation (p > 1/√2).",
      steps: [
        "Entanglement: partial transpose has a negative eigenvalue when p > 1/3",
        "Steering: the linear inequality gives p > C_n (1/√2 with two settings, 1/√3 with three); with all projective measurements the threshold is ½ (Wiseman, Jones and Doherty)",
        "CHSH: 2√2 p > 2 needs p > 0.7071",
      ],
      result: "Between p = 1/3 and p = 1/2 the state is entangled but not steerable; between 1/2 and about 0.7 it is steerable but does not violate CHSH. Each step up the hierarchy needs a purer state and buys a weaker trust assumption.",
    },
  ],
  practice: [
    { q: "Whose device is trusted in a steering test?", a: "The steered party's (Bob's)." },
    { q: "Can Bob detect which basis Alice measured?", a: "No. His reduced state is the same for every choice." },
    { q: "Is the Werner state with p = 0.45 steerable with projective measurements?", a: "No: the threshold is 1/2." },
    { q: "LHS bound for a two-setting linear steering inequality?", a: "1/√2 ≈ 0.707." },
    { q: "Can steering be one-way?", a: "Yes. Some states are steerable from A to B but not from B to A." },
  ],
  tryIt: [
    { label: "Bell Inequality Lab", href: "/bell-inequality-lab" },
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "E91 QKD Lab", href: "/e91-qkd-lab" },
    { label: "Dictionary: EPR paradox", href: "/dictionary/epr-paradox" },
    { label: "Dictionary: quantum nonlocality", href: "/dictionary/quantum-nonlocality" },
  ],
  sources: [
    { label: "E. Schrödinger, “Discussion of probability relations between separated systems”, Mathematical Proceedings of the Cambridge Philosophical Society 31, 555–563 (1935)", note: "Opened 13 Dec 2026. Publisher's page: probability relations between two separated systems whose joint state is known, where measuring one system determines the other's observables.", href: "https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/discussion-of-probability-relations-between-separated-systems/C1C71E1AA5BA56EBE6588AAACB9A222D" },
    { label: "H. M. Wiseman, S. J. Jones and A. C. Doherty, “Steering, entanglement, nonlocality, and the Einstein–Podolsky–Rosen paradox”, arXiv:quant-ph/0612147", note: "Opened 13 Dec 2026. Two-qubit Werner states are entangled for η > 1/3, steerable with projective measurements for η > 1/2, and violate a Bell inequality for η > 1/√2.", href: "https://arxiv.org/abs/quant-ph/0612147" },
    { label: "D. J. Saunders, S. J. Jones, H. M. Wiseman and G. J. Pryde, “Experimental EPR-steering using Bell-local states”, arXiv:0909.0805", note: "Opened 13 Dec 2026. Linear steering inequality S_n = (1/n) Σ⟨A_k σ_k⟩ ≤ C_n, with C₂ = 1/√2 and C₃ = 1/√3 for the square and octahedron settings; experiments with up to six settings.", href: "https://arxiv.org/abs/0909.0805" },
    { label: "F. Hirsch, M. T. Quintino, T. Vértesi, M. Navascués and N. Brunner, “Better local hidden variable models for two-qubit Werner states and an upper bound on the Grothendieck constant K_G(3)”, arXiv:1609.06114 (Quantum, DOI 10.22331/q-2017-04-25-3)", note: "Opened 13 Dec 2026. Werner-state correlations from arbitrary projective measurements are local for visibility up to about 0.6829.", href: "https://arxiv.org/abs/1609.06114" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
