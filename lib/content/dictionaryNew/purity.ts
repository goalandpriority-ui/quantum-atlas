import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const purity: DictionaryTerm = {
  slug: "purity",
  term: "Purity",
  shortDefinition: "The number Tr(ρ²), which is 1 for a pure state and falls towards 1/d as a state becomes more mixed; a quick, basis-independent measure of how much noise or entanglement a state has picked up.",
  category: "Math Foundations",
  definition: "Purity is a single number that says how close a quantum state is to being pure. It is computed from the density matrix as the trace of ρ squared. A perfectly prepared, isolated state has purity 1. Noise, lost information and entanglement with an unobserved system all lower it, down to a floor of 1/d for a d-dimensional system, where every measurement gives uniformly random results. Purity is popular because it is easy to compute, easy to estimate from experiments, and does not depend on which basis is used.",
  technicalDefinition: "γ(ρ) = Tr(ρ²) = Σ_i λ_i² = Σ_jk |ρ_jk|², where λ_i are the eigenvalues of ρ. It satisfies 1/d ≤ γ ≤ 1, with γ = 1 exactly for pure states and γ = 1/d exactly for I/d. It is invariant under unitaries, γ(UρU†) = γ(ρ), and does not increase under unital channels (channels that leave I/d fixed). For a qubit with Bloch vector r, γ = (1 + |r|²)/2. The linear entropy S_L = 1 − γ (sometimes normalised by d/(d − 1)) is a first-order approximation to the von Neumann entropy. Purity is the 2-Rényi quantity: S₂(ρ) = −log₂ γ.",
  analogy: "Purity is like the sharpness of a photograph. A perfectly focused photo (pure state) shows one clear scene. Blurring mixes neighbouring pixels together, and a completely blurred photo is a uniform grey. Purity measures how much blur has been added, without saying in which direction.",
  useCases: [
    "Tracking decoherence: how fast purity falls during idling or gates",
    "Detecting entanglement in a pure joint state: reduced purity below 1 means the parts are entangled",
    "Measuring state-preparation quality in tomography and randomized measurement experiments",
    "Choosing between state-vector and density-matrix simulation",
  ],
  relatedTerms: [
    { slug: "pure-state", term: "Pure State" },
    { slug: "mixed-state", term: "Mixed State" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "von-neumann-entropy", term: "Von Neumann Entropy" },
    { slug: "classical-shadow", term: "Classical Shadow" },
    { slug: "partial-trace", term: "Partial Trace" },
  ],
  misconceptions: [
    "High purity does not mean high fidelity. A pure state that is the wrong state has purity 1 and fidelity possibly 0.",
    "Purity does not tell you which noise acted. Dephasing and depolarising noise of different strengths can give the same purity.",
    "A mixed state of two qubits is not necessarily entangled, and purity alone cannot tell. Only for a pure joint state does reduced purity below 1 prove entanglement.",
  ],
  comparison: [
    "Purity versus von Neumann entropy: both measure mixedness and both are basis-independent. Purity is a polynomial in ρ, so it can be estimated from two copies with a swap test or from randomized measurements; entropy needs the full spectrum.",
    "Purity versus fidelity: purity compares a state with itself (how mixed is it?); fidelity compares it with a target (is it the right state?). A noisy device usually lowers both, but a coherent over-rotation lowers fidelity and leaves purity at 1.",
    "Purity versus linear entropy: they carry the same information. Linear entropy 1 − γ is zero for pure states and grows with mixing, which some authors find more natural.",
    "Global versus reduced purity: for a pure two-part state, the reduced purities of the two parts are always equal, and they measure entanglement. For a mixed global state they need not be equal.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Formula", value: "γ = Tr(ρ²) = Σ λ_i²" },
    { label: "Range", value: "1/d ≤ γ ≤ 1" },
    { label: "Qubit", value: "γ = (1 + |r|²)/2" },
    { label: "Two-copy estimate", value: "Swap test: P(0) = (1 + γ)/2" },
  ],
  article: [
    {
      h: "Why the square of ρ",
      p: [
        "The eigenvalues λ_i of a density matrix are probabilities: non-negative and adding to 1. The sum of their squares is largest, equal to 1, when one of them is 1 and the rest 0, which is a pure state. It is smallest, equal to 1/d, when all are equal to 1/d. Purity is therefore the quantum version of the “collision probability” of a classical distribution: the chance that two independent draws give the same outcome.",
        "The same reading works physically. If two independent copies of ρ are prepared and compared with a swap test, the test passes with probability (1 + Tr(ρ²))/2. Two copies of a pure state are identical and always pass; two copies of I/2 pass only 75% of the time. This makes purity one of the few non-linear properties of a state that can be measured without full tomography.",
      ],
      formula: [
        "γ(ρ) = Tr(ρ²) = Σ_i λ_i² = Σ_jk |ρ_jk|²",
        "1/d ≤ γ ≤ 1",
        "qubit:  γ = (1 + |r|²)/2",
        "swap test on ρ ⊗ ρ:  P(pass) = (1 + γ)/2",
        "2-Rényi entropy:  S₂ = −log₂ γ",
      ],
    },
    {
      h: "Purity in experiments",
      p: [
        "For a few qubits, purity is computed directly from a tomographically reconstructed ρ. For larger systems, full tomography is too expensive, and experiments use randomized measurements: apply random single-qubit rotations, measure in the computational basis, and combine the bit-string statistics. The second-order Rényi entropy, and hence the purity, of subsystems can be read off this way. A 2019 trapped-ion experiment used this method to measure the entropy of different parts of a many-qubit state. The classical-shadow framework turns the same data into estimates of many properties at once.",
        "Purity is also a quick health check for simulations. If a noise model is applied and purity stays at exactly 1, the model has not actually included any non-unitary noise.",
      ],
    },
    {
      h: "How noise lowers purity",
      table: {
        head: ["Process (single qubit, starting pure)", "Effect on Bloch vector", "Purity after"],
        rows: [
          ["Unitary gate", "Rotated, same length", "1"],
          ["Depolarising, strength p", "Shrinks by factor 1 − p", "(1 + (1 − p)²)/2; p = 0.1 gives 0.905"],
          ["Full dephasing of |+⟩", "x and y components set to 0", "0.5"],
          ["Full dephasing of |0⟩", "Already on the z axis, unchanged", "1"],
        ],
        caption: "The same dephasing channel leaves |0⟩ pure and makes |+⟩ maximally mixed, so purity loss depends on the state as well as the noise.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Purity of a noisy Bell pair and of one of its qubits",
      setup: "A Bell pair is mixed with white noise: ρ = 0.9|Φ⁺⟩⟨Φ⁺| + 0.1 I/4. Find the purity of the pair and of one qubit.",
      steps: [
        "Eigenvalues of ρ: 0.9 + 0.025 = 0.925 once, and 0.025 three times",
        "γ = 0.925² + 3 × 0.025² = 0.8556 + 0.0019 = 0.8575",
        "Each qubit alone: ρ_A = I/2 whatever the mixing, so γ_A = 0.5",
      ],
      result: "The pair (0.8575) is purer than either of its parts (0.5). For every separable (unentangled) state the whole is at most as pure as each part, Tr(ρ_A²) ≥ Tr(ρ_AB²), a consequence of the Nielsen–Kempe majorization result, because purity can only fall under majorization. Since 0.5 < 0.8575, this noisy Bell pair is certainly entangled.",
    },
    {
      title: "Estimating purity with a swap test",
      setup: "Two copies of an unknown qubit state are compared with a swap test 1,000 times, and the test passes 910 times.",
      steps: [
        "P(pass) = 0.91 = (1 + γ)/2, so γ = 2 × 0.91 − 1 = 0.82",
        "Statistical error on P: √(0.91 × 0.09 / 1000) = 0.0090",
        "Error on γ is twice that: about 0.018",
        "From γ = (1 + |r|²)/2: |r| = √0.64 = 0.8",
      ],
      result: "The state has purity 0.82 ± 0.02 and Bloch length about 0.8, learned without measuring the direction of r. To halve the error, four times as many runs are needed.",
    },
    {
      title: "Dephasing on a three-qubit GHZ state",
      setup: "The state (|000⟩ + |111⟩)/√2 suffers independent phase flips with probability 0.05 on each qubit.",
      steps: [
        "Each phase flip scales the coherence between |000⟩ and |111⟩ by 1 − 2 × 0.05 = 0.9",
        "Three qubits: coherence factor 0.9³ = 0.729",
        "ρ has 0.5 on two diagonal entries and 0.3645 on the two off-diagonal ones",
        "γ = 0.5² + 0.5² + 2 × 0.3645² = 0.7657",
      ],
      result: "A 5% error rate per qubit lowered the GHZ purity by more than 23%. Coherences between many-qubit branches decay with the product of all the single-qubit factors, which is why large GHZ states are a demanding benchmark.",
    },
  ],
  practice: [
    { q: "What is the purity of diag(0.8, 0.2)?", a: "0.64 + 0.04 = 0.68." },
    { q: "What is the minimum purity of a 4-qubit state?", a: "1/16 = 0.0625." },
    { q: "A qubit has purity 0.6. What is its Bloch-vector length?", a: "|r|² = 2 × 0.6 − 1 = 0.2, so |r| ≈ 0.447." },
    { q: "Does a Hadamard gate change purity?", a: "No: purity is unchanged by every unitary." },
    { q: "If a swap test passes 75% of the time, what is the state?", a: "γ = 0.5, so the qubit is maximally mixed." },
  ],
  tryIt: [
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Lesson: density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    { label: "Dictionary: classical shadow", href: "/dictionary/classical-shadow" },
  ],
  sources: [
    { label: "T. Brydges, A. Elben, P. Jurcevic et al., “Probing entanglement entropy via randomized measurements”, arXiv:1806.05747 (Science, DOI 10.1126/science.aau4963)", note: "Opened 13 Dec 2026. Measures the entropy of different parts of a quantum system from statistical correlations between randomised measurements, an approach usable for up to several tens of qubits.", href: "https://arxiv.org/abs/1806.05747" },
    { label: "M. A. Nielsen and J. Kempe, “Separable states are more disordered globally than locally”, arXiv:quant-ph/0011117 (DOI 10.1103/PhysRevLett.86.5184)", note: "Opened 13 Dec 2026. For separable states the spectrum of the whole state is majorized by the spectrum of each part, a necessary condition for separability.", href: "https://arxiv.org/abs/quant-ph/0011117" },
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Density matrix basics”", note: "Opened 11 Dec 2026. Diagonal entries are the probabilities of a standard basis measurement; off-diagonal entries describe superposition and relative phase; pure states are ρ = |ψ⟩⟨ψ|.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/density-matrix-basics" },
    { label: "H.-Y. Huang, R. Kueng and J. Preskill, “Predicting many properties of a quantum system from very few measurements” (2020)", note: "", href: "/research/huang-classical-shadows-2020" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
