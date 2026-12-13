import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumChannel: DictionaryTerm = {
  slug: "quantum-channel",
  term: "Quantum Channel",
  shortDefinition: "The most general physical transformation of a quantum state, written as a completely positive, trace-preserving map ρ → E(ρ); unitary gates, noise, discarding a subsystem and measuring without recording are all channels.",
  category: "Math Foundations",
  definition: "A quantum channel is any physically possible way a quantum state can change. A perfect gate is a channel, and so is a noisy gate, a qubit sitting idle and losing coherence, a photon travelling down a lossy fibre, or a measurement whose result is thrown away. Mathematically a channel is a map that takes density matrices to density matrices and stays valid even when the system is entangled with something else that the channel does not touch. The word comes from communication theory: a channel is what carries quantum information from a sender to a receiver, possibly with noise.",
  technicalDefinition: "A quantum channel is a linear map E: L(H_A) → L(H_B) that is completely positive (E ⊗ id_k maps positive operators to positive operators for every k) and trace-preserving (Tr E(ρ) = Tr ρ). Equivalent descriptions: a Kraus representation E(ρ) = Σ K_i ρ K_i† with Σ K_i†K_i = I; a Choi matrix J(E) = (id ⊗ E)(|Ω⟩⟨Ω|) that is positive semidefinite with Tr_B J = I_A (for unnormalised |Ω⟩ = Σ|ii⟩); a Stinespring dilation E(ρ) = Tr_E(V ρ V†) with an isometry V. Channels compose, E₂ ∘ E₁, and tensor, E₁ ⊗ E₂. A channel is unital if E(I) = I, and entanglement-breaking if (id ⊗ E)(ρ) is separable for every input.",
  analogy: "A channel is like a postal route for fragile parcels. A perfect route (unitary) delivers each parcel unchanged, apart from a known rotation. A bad route scuffs, shakes or loses parts of the contents. A channel description lists exactly what the route can do to any parcel, including parcels that are tied by string to others not on the route.",
  useCases: [
    "Modelling noise in gates, idling qubits and readout",
    "Describing transmission through optical fibres and free space in quantum communication",
    "Defining capacities: how much quantum or classical information a noisy link can carry",
    "Comparing ideal and real gates with fidelity and diamond-norm measures",
  ],
  relatedTerms: [
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "cptp-map", term: "CPTP Map" },
    { slug: "decoherence", term: "Decoherence" },
    { slug: "pauli-errors", term: "Pauli Errors" },
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "unitary-operator", term: "Unitary Operator" },
  ],
  misconceptions: [
    "A channel is not just “noise”. A perfect unitary gate and the identity are channels too.",
    "Positivity alone is not enough. The transpose map takes every density matrix to a density matrix, but it is not a channel, because it fails on half of an entangled state.",
    "A channel is not determined by what it does to a few states. Knowing the outputs for |0⟩ and |1⟩ is not enough; a qubit channel needs the outputs for a full operator basis (for example |0⟩, |1⟩, |+⟩ and |+i⟩).",
  ],
  comparison: [
    "Channel versus unitary: a unitary is reversible and keeps pure states pure; a general channel can be irreversible and can turn pure states into mixed ones. A channel is unitary exactly when it has a single Kraus operator.",
    "Channel versus measurement: a measurement with recorded outcomes is an instrument, a set of completely positive maps that add up to a channel. Forgetting the outcome gives the channel itself.",
    "Unital versus non-unital: Pauli and depolarising channels are unital and send I/2 to itself; amplitude damping is non-unital and pushes every state towards |0⟩.",
    "Classical versus quantum channel: a classical channel is a matrix of transition probabilities; a quantum channel also acts on coherences and on entanglement with other systems.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Definition", value: "Completely positive, trace-preserving linear map" },
    { label: "Representations", value: "Kraus, Choi matrix, Stinespring, Pauli transfer matrix" },
    { label: "Qubit channel parameters", value: "12 real numbers" },
    { label: "Composition", value: "Channels in sequence or in parallel are channels" },
  ],
  article: [
    {
      h: "Why “completely” positive",
      p: [
        "A map must at least take valid density matrices to valid density matrices: positive operators with trace 1. But quantum systems can be entangled with other systems that the map does not act on. If a qubit A is entangled with a qubit R, and a process acts only on A, the result for the pair must still be a valid state. Requiring this for every possible R is complete positivity. The transpose map shows the difference: it sends each single-qubit density matrix to another one, but applied to half of a Bell pair it produces a matrix with eigenvalue −0.5, which no physical state has.",
        "Complete positivity together with trace preservation turns out to be exactly the right condition. Every such map can be realised by adding an environment in a fixed state, applying a joint unitary, and discarding the environment (Stinespring). Conversely, every process of that kind is completely positive and trace-preserving. So the abstract definition and the physical picture agree.",
      ],
      formula: [
        "E(ρ) = Σ_i K_i ρ K_i†,   Σ_i K_i†K_i = I",
        "E(ρ) = Tr_env [ U (ρ ⊗ |e₀⟩⟨e₀|) U† ]",
        "Choi:  J(E) = Σ_jk |j⟩⟨k| ⊗ E(|j⟩⟨k|) ≥ 0,   Tr_out J = I",
        "qubit depolarising:  E(ρ) = (1 − p)ρ + p I/2",
      ],
    },
    {
      h: "Channels in hardware characterisation",
      p: [
        "Device benchmarks are statements about channels. A gate's average fidelity compares the real channel with the ideal unitary, averaged over pure input states. Randomized benchmarking estimates an average error per gate by turning the noise into an effective depolarising channel. Gate set tomography and process tomography reconstruct the full channel, usually as a Choi matrix or a Pauli transfer matrix. A single-qubit channel has 12 real parameters (d⁴ − d²); a two-qubit channel has 240. This growth is why full process tomography is rarely done beyond two qubits.",
        "Error-correction analysis usually starts from Pauli channels, in which each Pauli error happens with some probability. A technique called Pauli twirling, which surrounds gates with random Pauli operators, converts more general noise into a Pauli channel with the same average fidelity. That makes the simple model more accurate in practice than it might seem.",
      ],
    },
    {
      h: "Some standard channels",
      table: {
        head: ["Channel", "What it models", "Unital?", "Entanglement-breaking?"],
        rows: [
          ["Identity", "A perfect wire", "Yes", "No"],
          ["Phase flip / dephasing", "Loss of phase coherence (T2)", "Yes", "Only for full dephasing (p = ½)"],
          ["Depolarising (1 − p)ρ + p I/2", "Generic noise after twirling", "Yes", "For p ≥ 2/3"],
          ["Amplitude damping", "Energy relaxation (T1)", "No", "Only for γ = 1"],
          ["Erasure", "Photon loss with a loss flag", "No (output has a flag state)", "Only for erasure probability 1"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Two noisy gates in a row",
      setup: "Each of two gates is followed by depolarising noise ρ → (1 − p)ρ + p I/2 with p = 0.1. What single channel describes both?",
      steps: [
        "Each channel shrinks the Bloch vector by 0.9",
        "Two in a row: shrink by 0.9 × 0.9 = 0.81",
        "That is a depolarising channel with p_eff = 1 − 0.81 = 0.19",
      ],
      result: "Depolarising errors compose by multiplying their survival factors, not by adding probabilities: 0.19 rather than 0.2. For small p the difference is negligible, which is why error budgets often just add error rates.",
    },
    {
      title: "A Pauli channel and its fidelity",
      setup: "A gate's noise is a Pauli channel with p_X = 0.01, p_Y = 0.005, p_Z = 0.02.",
      steps: [
        "The x component of the Bloch vector is flipped by Y and Z errors: factor 1 − 2(p_Y + p_Z) = 0.95",
        "y component: 1 − 2(p_X + p_Z) = 0.94",
        "z component: 1 − 2(p_X + p_Y) = 0.97",
        "Process (entanglement) fidelity: 1 − (p_X + p_Y + p_Z) = 0.965",
        "Average gate fidelity: (2 × 0.965 + 1)/3 = 0.9767",
      ],
      result: "The channel is anisotropic: z information survives best because Z errors, the most common here, do not affect it. Average gate fidelity is always higher than process fidelity for a qubit, so the two must not be compared directly.",
    },
    {
      title: "When does noise destroy all entanglement?",
      setup: "One half of a Bell pair passes through the depolarising channel with strength p. The pair becomes the Werner state (1 − p)|Φ⁺⟩⟨Φ⁺| + p I/4.",
      steps: [
        "Entanglement test (partial transpose): smallest eigenvalue is (1 − 3(1 − p))/4",
        "p = 0.5: smallest eigenvalue −0.125, so the pair is still entangled",
        "p = 2/3: smallest eigenvalue 0, the boundary",
        "p = 0.7: smallest eigenvalue +0.025, so the pair is separable",
      ],
      result: "For p ≥ 2/3 the depolarising channel is entanglement-breaking: whatever the input, the output is unentangled with anything else. Such a channel can be simulated by measuring and re-preparing, so it cannot carry quantum information at all.",
    },
  ],
  practice: [
    { q: "Is a Hadamard gate a quantum channel?", a: "Yes: a unitary channel with one Kraus operator." },
    { q: "Is the amplitude-damping channel unital?", a: "No: it sends I/2 towards |0⟩⟨0|." },
    { q: "How many real parameters describe a general qubit channel?", a: "12." },
    { q: "What is the composition of dephasing with p₁ = 0.1 and p₂ = 0.2 (coherence factors 1 − 2p)?", a: "Factor 0.8 × 0.6 = 0.48, so p_eff = (1 − 0.48)/2 = 0.26." },
    { q: "Why is the transpose not a channel?", a: "It is positive but not completely positive: on half of a Bell pair it gives a negative eigenvalue." },
  ],
  tryIt: [
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
    { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" },
    { label: "Dictionary: decoherence", href: "/dictionary/decoherence" },
  ],
  sources: [
    { label: "D. Kretschmann, D. Schlingemann and R. F. Werner, “The information-disturbance tradeoff and the continuity of Stinespring's representation”, arXiv:quant-ph/0605009 (2006)", note: "Opened 13 Dec 2026. The abstract calls Stinespring's dilation theorem the basic structure theorem for quantum channels: any channel arises from a unitary evolution on a larger system. The paper proves that channels close in cb-norm have unitary dilations close in operator norm.", href: "https://arxiv.org/abs/quant-ph/0605009" },
    { label: "M. Horodecki, P. W. Shor and M. B. Ruskai, “General entanglement breaking channels”, arXiv:quant-ph/0302031 (Reviews in Mathematical Physics 15, 629, 2003)", note: "Opened 13 Dec 2026. Studies channels that leave any entangled input separable when applied to one half, with their canonical form and equivalent characterisations.", href: "https://arxiv.org/abs/quant-ph/0302031" },
    { label: "M. A. Nielsen, “A simple formula for the average gate fidelity of a quantum dynamical operation”, arXiv:quant-ph/0205035 (Physics Letters A 303, 249, 2002)", note: "Opened 12 Dec 2026. Eq. (3), due to the Horodeckis: F_avg = (d·F_e + 1)/(d + 1).", href: "https://arxiv.org/abs/quant-ph/0205035" },
    { label: "Y.-Z. You, PHYS 130B lecture notes, “Quantum channels” (section 6.3.3)", note: "Opened 13 Dec 2026. Every physical channel has a Kraus (operator-sum) form, with the completeness relation ensuring trace preservation; amplitude damping has two Kraus operators with decay probability γ = 1 − e^(−t/T₁); phase damping removes coherences and keeps populations; the depolarising channel replaces the state with the maximally mixed state with probability p.", href: "https://everettyou.github.io/teaching/PHYS130B/notes/ch6_quantum-foundations/6-3-3-quantum-channels.html" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
