import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9–10 Dec 2026.
export const expectationValue: DictionaryTerm = {
  slug: "expectation-value",
  term: "Expectation Value",
  shortDefinition: "The average result you would get from measuring an observable O on many copies of the same state: ⟨O⟩ = ⟨ψ|O|ψ⟩, or Tr(ρO) for a mixed state. Quantum algorithms such as VQE output expectation values, estimated on hardware by averaging measurement outcomes over many shots.",
  category: "Math Foundations",
  definition: "An observable such as Z, X⊗X or a molecular Hamiltonian has eigenvalues, the possible measurement results. Measuring it on a state gives one of those eigenvalues at random, with probabilities set by the Born rule. The expectation value is the probability-weighted average of the eigenvalues: what the running average of many measurements settles to. For a pure state it is ⟨ψ|O|ψ⟩; for a density matrix, Tr(ρO). For a single qubit, ⟨Z⟩ = P(0) − P(1), so a qubit in |0⟩ has ⟨Z⟩ = 1, in |1⟩ has −1, and in |+⟩ has 0. Quantum computers can only measure in the computational basis, so to estimate ⟨X⟩ the circuit first applies a Hadamard, and for a sum of Pauli terms H = Σ hᵢPᵢ each term (or each group of commuting terms) is measured in its own basis and the results combined. This is how variational algorithms estimate energies. Because the estimate comes from a finite number of shots, it carries statistical error proportional to the observable's standard deviation divided by √(shots). Huang, Kueng and Preskill showed that randomised 'classical shadow' measurements can estimate M different observables with a number of measurements growing only like log M.",
  technicalDefinition: "⟨O⟩_ρ = Tr(ρO) = Σ_λ λ Tr(ρΠ_λ), where Π_λ projects onto the λ-eigenspace. For a Pauli string P on n qubits, rotate each qubit into the Z basis (H for X, S†H for Y), measure, and average the product of ±1 outcomes on the qubits where P acts. Var(P) = 1 − ⟨P⟩². For H = Σ hᵢPᵢ estimated from shots allocated per term, Var(Ê) = Σ hᵢ² Var(Pᵢ)/Mᵢ. Qubit-wise commuting terms share one setting. Classical shadows (Huang, Kueng and Preskill, arXiv:2002.08953): measure each qubit in a random Pauli basis, invert the measurement channel snapshot by snapshot, and estimate tr(Oᵢρ) by median of means; N ≈ log(M) maxᵢ‖Oᵢ‖²_shadow/ε² snapshots suffice for M observables to error ε, with ‖O‖²_shadow ≤ 4ᵏ‖O‖²_∞ for k-local O, improving to 3ᵏ for tensor products of single-qubit observables.",
  analogy: "The average score of a die. A single roll gives 1 to 6; the expectation, 3.5, is never rolled but is what the average of many rolls approaches. A quantum measurement is a loaded die whose loading is set by the state.",
  useCases: [
    "Estimating molecular energies in the variational quantum eigensolver",
    "Computing cost functions in QAOA and quantum machine-learning models",
    "Measuring correlations such as ⟨Z₁Z₂⟩ to verify entangled states",
    "Predicting many local properties at once with classical shadows",
  ],
  relatedTerms: [
    { slug: "observable", term: "Observable" },
    { slug: "born-rule", term: "Born Rule" },
    { slug: "shots", term: "Shots" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "pauli-gates", term: "Pauli Gates" },
    { slug: "variational-quantum-eigensolver", term: "Variational Quantum Eigensolver" },
    { slug: "parameter-shift-rule", term: "Parameter-Shift Rule" },
  ],
  misconceptions: [
    "The expectation value need not be a possible outcome. ⟨Z⟩ = 0 for |+⟩, though every measurement gives +1 or −1.",
    "An expectation value of zero does not mean the qubit is 'off'. It can mean equal superposition, or a fully mixed state; ⟨Z⟩ alone cannot tell these apart.",
    "Measuring in the Z basis does not give ⟨X⟩. A basis change (a Hadamard before measurement) is needed for each non-Z Pauli.",
    "Classical shadows are not free for every observable. Huang et al. note that global observables such as a Pauli string on all n qubits need a number of random-Pauli snapshots growing exponentially with n.",
  ],
  comparison: [
    "Expectation value vs probability: a probability is the expectation of a projector; ⟨Z⟩ = P(0) − P(1).",
    "Exact vs estimated: a state-vector simulator computes ⟨ψ|O|ψ⟩ exactly; hardware estimates it from shots with error σ/√N.",
    "Term-by-term vs grouped measurement: grouping commuting Pauli terms reduces the number of circuits; it does not change the expected value.",
    "Direct measurement vs classical shadows: direct measurement targets chosen observables; shadows collect random snapshots and pick observables afterwards.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Definition", value: "⟨O⟩ = ⟨ψ|O|ψ⟩ = Tr(ρO)" },
    { label: "Single qubit", value: "⟨Z⟩ = P(0) − P(1); |0⟩ → 1, |1⟩ → −1, |+⟩ → 0" },
    { label: "Variance of a Pauli", value: "Var(P) = 1 − ⟨P⟩²" },
    { label: "Classical shadows", value: "About log(M)·max‖O‖²_shadow/ε² measurements for M observables (Huang, Kueng and Preskill)" },
    { label: "Local Pauli products", value: "Shadow norm at most 3ᵏ for k single-qubit factors" },
  ],
  article: [
    {
      h: "Estimating an energy from two measurement settings",
      p: [
        "Take the two-qubit state cos(0.4)|00⟩ + sin(0.4)|11⟩ and the illustrative Hamiltonian H = 0.5 Z₁ + 0.5 Z₂ + 0.2 X₁X₂. Exactly, ⟨Z₁⟩ = ⟨Z₂⟩ = cos(0.8) = 0.6967 and ⟨X₁X₂⟩ = sin(0.8) = 0.7174, so ⟨H⟩ = 0.8402.",
        "Z₁ and Z₂ can be read from the same computational-basis shots. X₁X₂ needs a second setting with a Hadamard on each qubit before measurement; then the product of the two ±1 outcomes estimates ⟨X₁X₂⟩. We simulated this 2,000 times in NumPy with 1,000 shots per setting. The estimates averaged 0.8408 with a standard deviation of 0.0228; the formula √(Var(A)/1000 + 0.04·Var(XX)/1000), with A = 0.5(Z₁ + Z₂), gives 0.0231.",
        "The Z part contributes most of the error here even though both Z terms share shots, because A takes values ±1 on this state with variance sin²(0.8) = 0.51, while the X₁X₂ term is weighted by only 0.2.",
      ],
      formula: [
        "⟨H⟩ = Σ hᵢ ⟨Pᵢ⟩",
        "Var(Ê) = Σ_settings Var(setting estimator)/N",
        "⟨Z⟩ = P(0) − P(1)",
      ],
    },
    {
      h: "Classical shadows",
      p: [
        "Huang, Kueng and Preskill propose measuring each qubit in a randomly chosen X, Y or Z basis, recording the bases and outcomes, and later using these 'snapshots' to estimate any observable. Their result: order log M measurements suffice to predict M different functions of the state, independent of the number of qubits, and this matches an information-theoretic lower bound. The catch is the shadow norm, which for random Pauli measurements grows with the locality k of the observable: at most 4ᵏ‖O‖², or 3ᵏ for products of single-qubit observables.",
        "We tested this on a four-qubit GHZ state with 20,000 random-Pauli snapshots. For a Pauli product, each snapshot contributes 3ᵏ × (product of ±1 outcomes) if the random bases match the observable on its k qubits, and 0 otherwise. Estimates: ⟨Z₁Z₂⟩ = 0.98 (exact 1), ⟨X₁X₂X₃X₄⟩ = 1.09 (exact 1), ⟨Z₁⟩ = 0.011 (exact 0). The single-snapshot variances were 7.9, 87 and 3.0, close to our calculation 3ᵏ − ⟨P⟩² = 8, 80 and 3.",
        "So weight-2 observables were estimated to about ±0.02 and the weight-4 one to about ±0.07 from the same data. Huang et al. note the limitation directly: a Pauli string on all n qubits needs a number of snapshots exponential in n with random Pauli measurements.",
      ],
      table: {
        head: ["Observable (4-qubit GHZ)", "Exact", "Shadow estimate", "Single-shot variance", "3ᵏ − ⟨P⟩²"],
        rows: [
          ["Z₁Z₂ (k = 2)", "1", "0.980", "7.86", "8"],
          ["X₁X₂X₃X₄ (k = 4)", "1", "1.085", "86.7", "80"],
          ["Z₁ (k = 1)", "0", "0.011", "3.03", "3"],
        ],
        caption: "QuantumAtlas simulation with NumPy, 20,000 random-Pauli snapshots, 9 December 2026.",
      },
    },
    {
      h: "Expectation values in algorithms",
      p: [
        "Variational algorithms minimise ⟨ψ(θ)|H|ψ(θ)⟩ over circuit parameters θ. Each evaluation is an expectation-value estimate, and gradients are often computed from further expectation values using the parameter-shift rule. Wecker, Hastings and Troyer estimated that reaching 1 mHa accuracy for small molecules needs 10⁸–10⁹ samples per energy evaluation, which is why reducing the variance of expectation-value estimates is an active topic.",
        "Qiskit packages this as an estimator primitive that returns post-processed expectation values, separate from a sampler that returns raw outcomes.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "⟨Z⟩ and ⟨X⟩ for a tilted qubit",
      setup: "QuantumAtlas calculation for |ψ⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩ with θ = π/3.",
      steps: [
        "P(0) = cos²(π/6) = 0.75, P(1) = 0.25, so ⟨Z⟩ = 0.5 = cos θ.",
        "After a Hadamard, P(0) = (cos(θ/2) + sin(θ/2))²/2 = 0.933, so ⟨X⟩ = 0.866 = sin θ.",
        "⟨Z⟩² + ⟨X⟩² = 0.25 + 0.75 = 1: the state is pure and lies in the x–z plane of the Bloch sphere.",
        "Var(Z) = 1 − 0.25 = 0.75; with 1,000 shots the error on ⟨Z⟩ is √(0.75/1000) = 0.027.",
      ],
      result: "Expectation values of X, Y and Z are the Bloch-vector components. QuantumAtlas calculation.",
    },
    {
      title: "Correlations of a Bell state",
      setup: "QuantumAtlas calculation for (|00⟩ + |11⟩)/√2.",
      steps: [
        "⟨Z₁⟩ = ⟨Z₂⟩ = 0: each qubit alone looks random.",
        "⟨Z₁Z₂⟩ = 1: outcomes always agree in the Z basis.",
        "⟨X₁X₂⟩ = 1 and ⟨Y₁Y₂⟩ = −1.",
        "Fidelity with the Bell state = (1 + ⟨XX⟩ − ⟨YY⟩ + ⟨ZZ⟩)/4 = 1.",
      ],
      result: "Three two-qubit expectation values certify the Bell state; single-qubit ones cannot. QuantumAtlas calculation.",
    },
    {
      title: "Shots for a weight-4 observable with shadows vs directly",
      setup: "QuantumAtlas calculation for ⟨X₁X₂X₃X₄⟩ = 1 on a GHZ state, target error 0.02.",
      steps: [
        "Direct measurement in the XXXX basis: Var = 1 − 1 = 0 on this ideal state; in general at most 1, so ≤ 2,500 shots.",
        "Random-Pauli shadows: single-shot variance ≈ 3⁴ − 1 = 80, so 80/0.02² = 200,000 snapshots.",
        "But those snapshots also estimate every other Pauli observable of weight ≤ 4 at the same time.",
        "Shadows pay off when many observables are needed; direct measurement wins for one.",
      ],
      result: "The 3ᵏ factor is the price of choosing observables after the fact. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "What is ⟨Z⟩ for a qubit with P(0) = 0.9?",
      a: "0.9 − 0.1 = 0.8.",
    },
    {
      q: "What gate is applied before a computational-basis measurement to estimate ⟨X⟩?",
      a: "A Hadamard.",
    },
    {
      q: "What is the variance of a Pauli observable with ⟨P⟩ = 0.6?",
      a: "1 − 0.36 = 0.64.",
    },
    {
      q: "For H = 2Z₁ − Z₁Z₂ on |01⟩, what is ⟨H⟩?",
      a: "Z₁ = +1, Z₂ = −1, so ⟨H⟩ = 2(1) − (1)(−1) = 3.",
    },
    {
      q: "Why do classical shadows struggle with a Pauli string on all n qubits?",
      a: "With random Pauli bases the shadow norm grows like 3ⁿ, so the number of snapshots grows exponentially in n.",
    },
  ],
  tryIt: [
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Dictionary: shots", href: "/dictionary/shots" },
  ],
  sources: [
    {
      label: "Huang, Kueng and Preskill, Predicting Many Properties of a Quantum System from Very Few Measurements, arXiv:2002.08953",
      note: "arXiv abstract page and PDF opened 9 December 2026. Classical shadows, log M scaling, shadow-norm bounds 4ᵏ and 3ᵏ, lower bound, global-observable limitation.",
      href: "https://arxiv.org/abs/2002.08953",
    },
    {
      label: "Wecker, Hastings and Troyer, Towards Practical Quantum Variational Algorithms, arXiv:1507.08969",
      note: "arXiv abstract page and PDF opened 9 December 2026. Sample counts for energy estimation.",
      href: "https://arxiv.org/abs/1507.08969",
    },
    {
      label: "Javadi-Abhari et al., Quantum computing with Qiskit, arXiv:2405.08810",
      note: "arXiv abstract page and PDF opened 9 December 2026. Estimator and sampler primitives.",
      href: "https://arxiv.org/abs/2405.08810",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Two-setting energy estimation and classical-shadow simulations computed with NumPy on 9 December 2026; the Hamiltonian coefficients are illustrative.",
    },
  ],
};
