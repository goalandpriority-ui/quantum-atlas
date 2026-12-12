import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const innerProduct: DictionaryTerm = {
  slug: "inner-product",
  term: "Inner Product",
  shortDefinition: "A way of combining two state vectors into one complex number, ⟨a|b⟩, whose squared size says how much the two states overlap.",
  category: "Math Foundations",
  definition: "The inner product takes two vectors and returns a single number that measures how much they point in the same direction. In quantum computing it is written ⟨a|b⟩. Its squared magnitude is the probability that a system in state |b⟩ would be found in state |a⟩, so it connects the geometry of states to measurement results.",
  technicalDefinition: "For vectors with components a_k and b_k, ⟨a|b⟩ = Σ_k a_k* b_k. It is linear in the second argument, conjugate-linear in the first, satisfies ⟨a|b⟩ = ⟨b|a⟩*, and ⟨a|a⟩ ≥ 0 with equality only for the zero vector. The norm is ‖a‖ = √⟨a|a⟩. The Cauchy–Schwarz inequality gives |⟨a|b⟩| ≤ ‖a‖ ‖b‖. Two vectors are orthogonal when ⟨a|b⟩ = 0.",
  analogy: "Shine a light straight down on a stick held at an angle above another stick. The length of the shadow one casts along the other is like the inner product: long when they point the same way, zero when they are at right angles.",
  useCases: [
    "Computing measurement probabilities, P = |⟨outcome|ψ⟩|²",
    "Checking whether a set of states forms an orthonormal basis",
    "Measuring how close an experimental state is to a target (fidelity)",
    "Estimating overlaps on hardware with the swap test or kernel methods",
  ],
  relatedTerms: [
    { slug: "dirac-notation", term: "Dirac Notation" },
    { slug: "hilbert-space", term: "Hilbert Space" },
    { slug: "born-rule", term: "Born Rule" },
    { slug: "quantum-state-fidelity", term: "Quantum State Fidelity" },
    { slug: "complex-number", term: "Complex Number" },
    { slug: "orthonormal-basis", term: "Orthonormal Basis" },
  ],
  misconceptions: [
    "The order matters for complex vectors: ⟨a|b⟩ and ⟨b|a⟩ are complex conjugates, not equal. Their squared magnitudes are equal.",
    "An inner product of zero does not mean the states have nothing in common physically; it means one measurement can tell them apart perfectly.",
    "The inner product of two different states can be complex; only its magnitude has a direct probabilistic meaning.",
  ],
  comparison: [
      "Inner product versus outer product: ⟨a|b⟩ is a single complex number; |a⟩⟨b| is a matrix. The first measures overlap, the second builds operators. They are linked by the trace: Tr(|a⟩⟨b|) = ⟨b|a⟩.",
      "Inner product versus fidelity: for pure states fidelity is the squared magnitude |⟨a|b⟩|², which throws away the phase of the inner product. For mixed states fidelity needs the more general Uhlmann formula, because there is no single vector to take an inner product with.",
      "Inner product versus trace distance: both measure closeness, but trace distance is a true distance and directly gives the best chance of telling two states apart. For pure states they are linked: D = √(1 − |⟨a|b⟩|²).",
      "Complex versus real inner product: for real vectors the conjugation does nothing and the inner product is the familiar dot product. Quantum states need the complex version, or the length of a state such as (1, i)/√2 would come out as zero."
  ],
  lastUpdated: "December 12, 2026",
  keyFacts: [
    { label: "Formula", value: "⟨a|b⟩ = Σ a_k* b_k" },
    { label: "Symmetry", value: "⟨a|b⟩ = ⟨b|a⟩*" },
    { label: "Probability", value: "|⟨a|b⟩|² between 0 and 1 for unit vectors" },
    { label: "Bloch-sphere link", value: "|⟨a|b⟩|² = cos²(Θ/2), Θ = angle between Bloch vectors" },
  ],
  article: [
    {
      h: "One number from two states",
      p: [
        "The inner product is the operation that turns the geometry of quantum states into numbers you can measure. Given two normalised states, ⟨a|b⟩ is a complex number of size at most 1. Size 1 means the states are the same up to a global phase. Size 0 means they are orthogonal: perfectly distinguishable by one measurement. Values in between quantify partial overlap, and the squared size is a probability.",
        "In bra–ket notation the inner product is a bra ⟨a| (a row of conjugated amplitudes) followed by a ket |b⟩ (a column of amplitudes). The conjugation is not decoration. Without it, the “length” of the state (1, i)/√2 would come out as (1 + i²)/2 = 0, which is nonsense for a non-zero vector. With it, ⟨a|a⟩ is always a sum of squared moduli and therefore a positive length.",
      ],
      formula: [
        "⟨a|b⟩ = a₀* b₀ + a₁* b₁ + … + a_{N−1}* b_{N−1}",
        "linear:  ⟨a|(β|b⟩ + γ|c⟩) = β⟨a|b⟩ + γ⟨a|c⟩",
        "Cauchy–Schwarz:  |⟨a|b⟩| ≤ ‖a‖ ‖b‖",
        "product states:  (⟨a| ⊗ ⟨c|)(|b⟩ ⊗ |d⟩) = ⟨a|b⟩⟨c|d⟩",
      ],
    },
    {
      h: "What it is used for",
      list: [
        "Measurement: the Born rule says the probability of outcome k is |⟨k|ψ⟩|², the squared inner product with the basis state for k.",
        "Fidelity: for pure states, fidelity is |⟨ψ|φ⟩|², the standard figure of merit for state preparation.",
        "Orthogonality checks: a basis is orthonormal when every pair has inner product 0 and each vector has inner product 1 with itself.",
        "Unitarity: a gate U preserves all inner products, ⟨Ua|Ub⟩ = ⟨a|b⟩, which is the same as saying U†U = I.",
        "Kernels in quantum machine learning: the kernel between two data points is the squared overlap of their encoded states.",
      ],
    },
    {
      h: "Estimating an inner product on hardware",
      p: [
        "A quantum computer cannot print an inner product, but it can estimate its squared size. The swap test uses one ancilla qubit, a Hadamard, a controlled-SWAP between the two registers, and another Hadamard; the ancilla reads 0 with probability (1 + |⟨a|b⟩|²)/2. For two states prepared by known circuits U_a and U_b, applying U_a† after U_b and measuring the all-zeros probability gives |⟨a|b⟩|² directly with no extra qubits, which is how quantum kernel entries are usually estimated. Either way the answer is statistical, so its precision is limited by the number of shots.",
      ],
    },
    {"h": "Inner products of many-qubit states", "p": ["For product states the inner product factorises: the overlap of two n-qubit product states is the product of the n single-qubit overlaps. This makes overlaps shrink very fast. If each qubit's states overlap with squared size 0.9, twenty such qubits give 0.9²⁰ ≈ 0.12, and a hundred give about 3 × 10⁻⁵.", "The same effect has practical consequences. Quantum kernel values, fidelities of large states and the success probability of preparing a target state by chance all tend to be exponentially small in the number of qubits. Estimating an exponentially small number by sampling needs exponentially many shots, which is why overlap-based methods are usually limited to cases where the overlap is known to stay large."]},
  ],
  workedExamples: [
    {
      title: "Inner product of |+i⟩ and |+⟩",
      setup: "|+i⟩ = (|0⟩ + i|1⟩)/√2 and |+⟩ = (|0⟩ + |1⟩)/√2. Compute ⟨+i|+⟩.",
      steps: [
        "Conjugate the bra's amplitudes: (1, −i)/√2",
        "⟨+i|+⟩ = (1 × 1 + (−i) × 1)/2 = (1 − i)/2",
        "|⟨+i|+⟩|² = (1 + 1)/4 = 0.5",
      ],
      result: "The overlap is complex, but its squared size, 0.5, has a clear meaning: measuring |+⟩ in the Y basis gives +i half of the time. The two states sit 90° apart on the Bloch sphere.",
    },
    {
      title: "Overlap from the Bloch-sphere angle",
      setup: "Two pure qubit states have Bloch vectors 60° apart.",
      steps: [
        "|⟨a|b⟩|² = cos²(60°/2) = cos²(30°)",
        "= 0.75",
      ],
      result: "States 60° apart on the sphere are 75% indistinguishable in a single test. Orthogonal states are 180° apart on the sphere, not 90°, which surprises many beginners.",
    },
    {
      title: "Gram–Schmidt in three dimensions",
      setup: "Turn v₁ = (1, 1, 0) and v₂ = (1, 0, 1) into an orthonormal pair.",
      steps: [
        "e₁ = v₁/‖v₁‖ = (0.707, 0.707, 0)",
        "Remove the e₁ part of v₂: v₂ − ⟨e₁|v₂⟩e₁ = (1, 0, 1) − 0.707 × (0.707, 0.707, 0) = (0.5, −0.5, 1)",
        "e₂ = (0.408, −0.408, 0.816); check ⟨e₁|e₂⟩ = 0",
      ],
      result: "Inner products are what let you strip one direction out of another. The same procedure builds orthonormal bases for qutrits or larger registers.",
    },
    {
      title: "Shots for a swap test",
      setup: "The true overlap is |⟨a|b⟩|² = 0.75, so the ancilla reads 0 with probability 0.875. How many shots give the overlap to ±0.01?",
      steps: [
        "Overlap estimate F = 2P₀ − 1, so its standard error is 2√(P₀(1 − P₀)/N)",
        "2√(0.875 × 0.125/N) = 0.01 → N = 4 × 0.109 / 0.0001 ≈ 4,400 shots",
      ],
      result: "The factor of 2 in F = 2P₀ − 1 quadruples the shot count compared with estimating P₀ itself. The direct U_a†U_b method avoids that factor when both preparation circuits are known.",
    },
    {"title": "Overlap of |+⟩ⁿ with |0⟩ⁿ", "setup": "Compute |⟨0…0|+…+⟩|² for n = 20 qubits.", "steps": ["Single qubit: |⟨0|+⟩|² = ½", "Twenty qubits: (½)²⁰ = 2⁻²⁰ ≈ 9.5 × 10⁻⁷", "To see even one all-zeros outcome you expect about 2²⁰ ≈ 10⁶ shots"], "result": "Each qubit halves the overlap. Two states that are each “half similar” qubit by qubit become almost orthogonal as registers grow."},
  ],
  practice: [
    { q: "Compute ⟨0|+⟩.", a: "1/√2 ≈ 0.707." },
    { q: "If ⟨a|b⟩ = 0.6i, what is ⟨b|a⟩?", a: "−0.6i, the complex conjugate." },
    { q: "What is |⟨ψ|ψ⟩| for a normalised state?", a: "1." },
    { q: "What does ⟨a|b⟩ = 0 mean physically?", a: "The states are perfectly distinguishable by one measurement." },
    { q: "Does a unitary gate change inner products?", a: "No. ⟨Ua|Ub⟩ = ⟨a|b⟩." },
  ],
  tryIt: [
    { label: "Lesson: linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
    { label: "Algorithm: swap test", href: "/algorithms/swap-test" },
    { label: "Quantum Kernel Lab", href: "/quantum-kernel-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Dictionary: Dirac notation", href: "/dictionary/dirac-notation" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "H. Buhrman, R. Cleve, J. Watrous and R. de Wolf, “Quantum fingerprinting”, arXiv:quant-ph/0102001 (Physical Review Letters 87, 167902, 2001)", note: "Opened 11 Dec 2026. Quantum fingerprints exponentially shorter than the strings, with a test that tells any two unknown fingerprints apart with high probability.", href: "https://arxiv.org/abs/quant-ph/0102001" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
