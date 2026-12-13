import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const pauliTransferMatrix: DictionaryTerm = {
  slug: "pauli-transfer-matrix",
  term: "Pauli Transfer Matrix (PTM)",
  shortDefinition: "A real 4ⁿ × 4ⁿ matrix R with entries R_ij = Tr(P_i E(P_j))/2ⁿ that describes a quantum channel by how it maps Pauli expectation values; channels compose by multiplying their PTMs.",
  category: "Math Foundations",
  definition: "The Pauli transfer matrix is a way of writing a quantum channel as an ordinary real matrix. The state of n qubits can be described by the expectation values of all 4ⁿ Pauli strings. A channel maps those expectation values to new ones, and because channels are linear, the map is a matrix: the PTM. Reading it is direct: row i, column j says how much of Pauli j's expectation value ends up in Pauli i. Gates become permutation-like matrices with signs, noise becomes shrinking factors on the diagonal, and applying gates one after another means multiplying their PTMs. Gate set tomography and many hardware noise reports use this form.",
  technicalDefinition: "For a channel E on n qubits and the normalised Pauli basis {P_i/√(2ⁿ)}, R_ij = (1/2ⁿ) Tr(P_i E(P_j)), i, j = 0 … 4ⁿ − 1, with P₀ = I. Writing ρ = (1/2ⁿ) Σ_j r_j P_j with r_j = Tr(P_j ρ), the output has r′ = R r. R is real because E maps Hermitian operators to Hermitian operators. Trace preservation means the first row is (1, 0, …, 0); unitality means the first column is (1, 0, …, 0)ᵀ. For a unitary U, R is orthogonal. Composition: R(E₂ ∘ E₁) = R(E₂) R(E₁). Process fidelity with the identity is Tr(R)/4ⁿ, and average gate fidelity is (2ⁿ Tr(R)/4ⁿ + 1)/(2ⁿ + 1). A Pauli channel has a diagonal PTM.",
  analogy: "Think of a mixing desk with one fader per Pauli string. The PTM is the wiring chart that says how each input fader feeds each output fader. A perfect gate just reroutes the channels; noise turns some of them down; a non-unital process such as relaxation also adds a fixed offset from the always-on I channel.",
  useCases: [
    "Reporting and comparing noise on single- and two-qubit gates",
    "Composing noisy gates by matrix multiplication",
    "Gate set tomography and other self-consistent characterisation methods",
    "Reading off Pauli error rates from the diagonal of a twirled channel",
  ],
  relatedTerms: [
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "pauli-group", term: "Pauli Group" },
    { slug: "bloch-vector", term: "Bloch Vector" },
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "pauli-errors", term: "Pauli Errors" },
  ],
  misconceptions: [
    "Not every real matrix with first row (1, 0, 0, 0) is a valid PTM. It must also correspond to a completely positive map, which is checked through the Choi matrix.",
    "The PTM of a unitary is not the unitary itself. For one qubit, U is 2 × 2 complex; its PTM is 4 × 4 real and orthogonal.",
    "A diagonal PTM does not mean the channel does nothing. Depolarising noise has a diagonal PTM with entries below 1.",
  ],
  comparison: [
    "PTM versus Kraus operators: Kraus operators are convenient for applying a channel to a state and for trajectory simulation; the PTM is convenient for composing channels and for reading off which Pauli components are damped.",
    "PTM versus Choi matrix: both are 4ⁿ × 4ⁿ and contain the same information. The Choi matrix makes complete positivity easy to check; the PTM makes composition easy.",
    "PTM versus chi (process) matrix: the chi matrix expands the channel as Σ χ_mn P_m ρ P_n and is complex; the PTM acts on expectation values and is real.",
    "Single-qubit PTM versus Bloch-vector map: for one qubit, the lower-right 3 × 3 block of the PTM is the matrix M and the lower-left column is the shift c in the Bloch-vector map r → Mr + c.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Entries", value: "R_ij = Tr(P_i E(P_j))/2ⁿ, real" },
    { label: "Size", value: "4 × 4 for one qubit, 16 × 16 for two" },
    { label: "Composition", value: "R(E₂ ∘ E₁) = R(E₂) R(E₁)" },
    { label: "Process fidelity", value: "Tr(R)/4ⁿ" },
  ],
  article: [
    {
      h: "Reading a single-qubit PTM",
      p: [
        "For one qubit the PTM is 4 × 4, with rows and columns labelled I, X, Y, Z. The top row is always (1, 0, 0, 0) for a trace-preserving channel: the trace of the state is untouched. The rest of the first column tells whether the channel is unital. For depolarising or dephasing noise it is zero; for amplitude damping its Z entry is non-zero, because relaxation pushes every state towards |0⟩, even the maximally mixed one. The lower-right 3 × 3 block says how the Bloch vector is rotated and shrunk.",
        "The diagonal gives the most commonly quoted numbers. For a channel that has been twirled into a Pauli channel, the PTM is diagonal, and its entries f_X, f_Y, f_Z are the Pauli fidelities: the factors by which each Pauli expectation value is reduced. Cycle benchmarking and related protocols estimate exactly these factors.",
      ],
      formula: [
        "R_ij = ½ Tr(P_i E(P_j))   (one qubit)",
        "r′ = R r,   r = (1, ⟨X⟩, ⟨Y⟩, ⟨Z⟩)",
        "R(E₂ ∘ E₁) = R(E₂) R(E₁)",
        "F_pro = Tr(R)/d²,   F_avg = (d F_pro + 1)/(d + 1)",
      ],
    },
    {
      h: "PTMs in characterisation",
      p: [
        "Process tomography estimates R directly by preparing a set of input states, applying the channel and measuring Pauli expectation values. Gate set tomography goes further: it fits the PTMs of all gates, state preparations and measurements together, so that errors in the preparation and measurement do not get blamed on the gates. The fitted PTMs are then constrained to be completely positive and trace-preserving.",
        "Because composition is just multiplication, PTMs make it easy to predict what happens in a sequence of gates, or to separate a gate's ideal action from its error: R_noisy = R_error R_ideal, so R_error = R_noisy R_ideal⁻¹ = R_noisy R_idealᵀ for a unitary ideal gate.",
      ],
    },
    {
      h: "PTMs of common single-qubit channels",
      table: {
        head: ["Channel", "Diagonal (I, X, Y, Z)", "Off-diagonal entries"],
        rows: [
          ["Identity", "(1, 1, 1, 1)", "None"],
          ["Depolarising, p = 0.1", "(1, 0.9, 0.9, 0.9)", "None"],
          ["Amplitude damping, γ = 0.3", "(1, 0.8367, 0.8367, 0.7)", "R_ZI = 0.3"],
          ["Hadamard", "(1, 0, −1, 0)", "R_XZ = R_ZX = 1"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "PTM and fidelity of depolarising noise",
      setup: "Find the PTM of ρ → (1 − p)ρ + p I/2 with p = 0.1, and its process and average fidelities.",
      steps: [
        "I is unchanged: R_II = 1",
        "Each of X, Y, Z is multiplied by 1 − p = 0.9; no mixing between them",
        "R = diag(1, 0.9, 0.9, 0.9)",
        "F_pro = (1 + 2.7)/4 = 0.925; F_avg = (2 × 0.925 + 1)/3 = 0.95",
      ],
      result: "The PTM shows the channel at a glance as uniform shrinking. The average fidelity, 0.95, matches the textbook relation F_avg = 1 − p/2 for this channel.",
    },
    {
      title: "A non-unital channel: amplitude damping",
      setup: "Find the PTM of amplitude damping with γ = 0.3.",
      steps: [
        "X and Y expectation values are multiplied by √0.7 = 0.8367",
        "Z maps to 0.7 Z plus a shift: R_ZZ = 0.7, R_ZI = 0.3",
        "R = [[1, 0, 0, 0], [0, 0.8367, 0, 0], [0, 0, 0.8367, 0], [0.3, 0, 0, 0.7]]",
        "F_pro = (1 + 0.8367 + 0.8367 + 0.7)/4 = 0.8433; F_avg = 0.8956",
      ],
      result: "The 0.3 in the first column is the signature of relaxation: even the maximally mixed state (Bloch vector 0) is pushed to ⟨Z⟩ = 0.3, towards the ground state. A Pauli twirl would delete this entry and keep only the diagonal.",
    },
    {
      title: "Composing a gate with its noise",
      setup: "A Hadamard is followed by depolarising noise with p = 0.1. Find the combined PTM.",
      steps: [
        "Hadamard PTM: X → Z, Z → X, Y → −Y, so R_H has 1 at (X, Z) and (Z, X), −1 at (Y, Y)",
        "Noise PTM: diag(1, 0.9, 0.9, 0.9)",
        "Product: R = R_noise R_H has 0.9 at (X, Z) and (Z, X), −0.9 at (Y, Y)",
        "Fidelity with the ideal Hadamard: Tr(R_Hᵀ R)/4 = (1 + 0.9 + 0.9 + 0.9)/4 = 0.925",
      ],
      result: "Composition is a matrix product, and fidelity with the target is found by undoing the ideal gate with its transpose. The same steps work for 16 × 16 two-qubit PTMs.",
    },
  ],
  practice: [
    { q: "What is the PTM of the identity channel on one qubit?", a: "The 4 × 4 identity matrix." },
    { q: "What does a non-zero R_ZI entry tell you?", a: "The channel is non-unital: it shifts ⟨Z⟩ even for the maximally mixed state." },
    { q: "PTM of a Pauli X gate?", a: "diag(1, 1, −1, −1)." },
    { q: "What size is a two-qubit PTM?", a: "16 × 16." },
    { q: "Is a PTM with first row (1, 0, 0, 0) always trace-preserving?", a: "Yes: that row says the output trace equals the input trace. Complete positivity still has to be checked separately." },
    { q: "Process fidelity for R = diag(1, 0.98, 0.98, 0.99)?", a: "(1 + 0.98 + 0.98 + 0.99)/4 = 0.9875." },
  ],
  tryIt: [
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Dictionary: quantum channel", href: "/dictionary/quantum-channel" },
    { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" },
  ],
  sources: [
    { label: "S. T. Merkel, J. M. Gambetta, J. A. Smolin et al., “Self-consistent quantum process tomography”, arXiv:1211.0322 (Physical Review A 87, 062119, 2013)", note: "Opened 13 Dec 2026. Standard process tomography is badly biased when the preparation and measurement gates are themselves faulty; the paper reconstructs a whole library of gates self-consistently, a precursor of gate set tomography.", href: "https://arxiv.org/abs/1211.0322" },
    { label: "M. A. Nielsen, “A simple formula for the average gate fidelity of a quantum dynamical operation”, arXiv:quant-ph/0205035 (Physics Letters A 303, 249, 2002)", note: "Opened 12 Dec 2026. Eq. (3), due to the Horodeckis: F_avg = (d·F_e + 1)/(d + 1).", href: "https://arxiv.org/abs/quant-ph/0205035" },
    { label: "R. Blume-Kohout, J. K. Gamble, E. Nielsen et al., “Demonstration of qubit operations below a rigorous fault tolerance threshold with gate set tomography”, arXiv:1605.07674 (Nature Communications 8, 14485, 2017)", note: "Opened 12 Dec 2026. Gate set tomography on a trapped-ion qubit; diamond-norm error ≤ 6.7×10⁻⁴ with over 95% confidence.", href: "https://arxiv.org/abs/1605.07674" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
