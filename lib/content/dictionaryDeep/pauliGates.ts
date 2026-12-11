import type { DictionaryTerm } from "../dictionary";

// Numbers and identities recomputed with NumPy on 8 Dec 2026.
export const pauliGates: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "The three matrices",
      p: [
        "The Pauli matrices X, Y and Z, together with the identity I, are the four simplest single-qubit operations. They are named after Wolfgang Pauli, who used them in 1927 to describe electron spin. In quantum computing they play three roles at once: they are gates, they are the observables you measure, and they are the standard model of errors.",
      ],
      formula: [
        "X = [[0, 1], [1, 0]]      X|0⟩ = |1⟩,  X|1⟩ = |0⟩",
        "Y = [[0, −i], [i, 0]]     Y|0⟩ = i|1⟩,  Y|1⟩ = −i|0⟩",
        "Z = [[1, 0], [0, −1]]     Z|0⟩ = |0⟩,  Z|1⟩ = −|1⟩",
      ],
    },
    {
      h: "The algebra in four lines",
      p: [
        "Almost everything about Pauli operators follows from a few rules. Each one squares to the identity, so each is its own inverse. Any two different ones anticommute: XZ = −ZX. Multiplying two gives the third, with a factor of ±i. And each has eigenvalues +1 and −1, so measuring a Pauli observable always returns ±1.",
      ],
      formula: [
        "X² = Y² = Z² = I",
        "XY = iZ,  YZ = iX,  ZX = iY",
        "XZ = −ZX  (and likewise for every distinct pair)",
        "XYZ = iI",
      ],
    },
    {
      h: "Paulis as gates",
      list: [
        "X is the quantum NOT. On the Bloch sphere it is a half turn about the x axis.",
        "Z leaves |0⟩ alone and flips the sign of |1⟩. It is invisible to a 0/1 measurement on its own but turns |+⟩ into |−⟩.",
        "Y = iXZ does both a bit flip and a phase flip.",
        "Paulis are Clifford gates and are cheap. On many superconducting devices Z is a 'virtual' gate done by shifting later pulse phases, and X is one calibrated π pulse.",
        "In teleportation, Bob's correction is X, Z, both, or neither, depending on Alice's two measured bits.",
      ],
    },
    {
      h: "Paulis as observables",
      p: [
        "Measuring 'in the Z basis' means measuring the observable Z: result +1 for |0⟩ and −1 for |1⟩. Measuring X is done by applying H first; measuring Y, by applying S† then H. The average of many such results is the expectation value ⟨P⟩, and the three expectation values ⟨X⟩, ⟨Y⟩, ⟨Z⟩ are exactly the coordinates of the Bloch vector.",
        "For several qubits, a Pauli string such as Z⊗Z or X⊗I⊗X is measured the same way, by multiplying the ±1 results of the single-qubit measurements. Variational algorithms such as VQE write the energy of a molecule as a weighted sum of Pauli strings and estimate each term from shots.",
      ],
    },
    {
      h: "Paulis as a basis for everything",
      p: [
        "Any 2 × 2 matrix is a unique combination of I, X, Y and Z. In particular every one-qubit density matrix is ρ = (I + xX + yY + zZ)/2. For n qubits, the 4ⁿ Pauli strings form a basis for all 2ⁿ × 2ⁿ matrices, so any Hamiltonian, observable or noise process can be expanded in them. The coefficient of each string P in a matrix A is Tr(PA)/2ⁿ.",
      ],
      formula: [
        "A = Σ_P a_P · P,   a_P = Tr(P·A) / 2ⁿ",
        "ρ = ½(I + ⟨X⟩X + ⟨Y⟩Y + ⟨Z⟩Z)",
      ],
    },
    {
      h: "Paulis as errors",
      p: [
        "A bit-flip error is an unwanted X, a phase-flip error an unwanted Z, and Y is both. The remarkable fact behind quantum error correction is that correcting these three discrete errors is enough: any small, continuous error on a qubit can be expanded in Paulis, and measuring the syndrome projects it onto one of them, which is then undone. Stabilizer codes are defined by commuting Pauli strings, and the surface code's stabilizers are products of four X's or four Z's.",
        "Pauli errors are also convenient to simulate. Clifford circuits with Pauli noise remain efficiently simulable, which is why error-correction thresholds are usually estimated with Pauli noise models, and why techniques such as Pauli twirling deliberately convert other noise into Pauli noise.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Multiply two Paulis",
      setup: "Compute X·Y and check it against the rule XY = iZ.",
      steps: [
        "X·Y = [[0,1],[1,0]]·[[0,−i],[i,0]] = [[i, 0], [0, −i]]",
        "i·Z = i·[[1,0],[0,−1]] = [[i, 0], [0, −i]]",
        "Equal, so XY = iZ. Reversing the order gives YX = −iZ",
      ],
      result: "Different Paulis anticommute, which is why the order of a bit flip and a phase flip only changes an overall sign.",
    },
    {
      title: "Read a density matrix in Pauli coordinates",
      setup: "ρ = [[0.7, 0.2 − 0.1i], [0.2 + 0.1i, 0.3]]. Find ⟨X⟩, ⟨Y⟩, ⟨Z⟩.",
      steps: [
        "⟨X⟩ = Tr(Xρ) = 2·Re(ρ₀₁) = 0.4",
        "⟨Y⟩ = Tr(Yρ) = −2·Im(ρ₀₁) = 0.2",
        "⟨Z⟩ = ρ₀₀ − ρ₁₁ = 0.4",
        "Bloch length = √(0.16 + 0.04 + 0.16) = 0.6, purity = (1 + 0.36)/2 = 0.68",
      ],
      result: "Three expectation values describe the whole qubit state. This is the basis of single-qubit tomography.",
    },
    {
      title: "Measure a two-qubit Pauli string",
      setup: "Find ⟨Z⊗Z⟩ and ⟨X⊗X⟩ for the Bell state (|00⟩ + |11⟩)/√2.",
      steps: [
        "Z⊗Z gives +1 on |00⟩ and |11⟩, so ⟨Z⊗Z⟩ = +1",
        "X⊗X maps |00⟩ ↔ |11⟩, leaving the state unchanged, so ⟨X⊗X⟩ = +1",
        "Each single ⟨Z⊗I⟩, ⟨I⊗Z⟩ = 0",
      ],
      result: "The Bell state is the unique state with ZZ = +1 and XX = +1. Those two Pauli strings are its stabilizers.",
    },
    {
      title: "Commute or anticommute?",
      setup: "Do X⊗X and Z⊗Z commute?",
      steps: [
        "Count positions where the two strings have different non-identity Paulis: position 1 (X vs Z) and position 2 (X vs Z)",
        "Each such position contributes a −1; two of them give (−1)² = +1",
        "So X⊗X and Z⊗Z commute",
      ],
      result: "Pauli strings commute when they differ on an even number of positions. That is why both can be measured together, as stabilizers.",
    },
  ],
  practice: [
    { q: "What is Z·X·Z?", a: "−X. Z anticommutes with X, so ZXZ = −XZZ = −X." },
    { q: "Which Pauli turns |+⟩ into |−⟩?", a: "Z. It flips the sign of the |1⟩ component." },
    { q: "Do X⊗Z and Z⊗X commute?", a: "Yes. They differ at both positions, giving two minus signs, which cancel." },
    { q: "How many n-qubit Pauli strings are there (ignoring overall phases)?", a: "4ⁿ: four choices (I, X, Y, Z) on each qubit." },
    { q: "A qubit has ⟨X⟩ = 0, ⟨Y⟩ = 0, ⟨Z⟩ = −1. What is its state?", a: "|1⟩, the south pole of the Bloch sphere." },
  ],
  tryIt: [
    { label: "Bloch Sphere Lab: X, Y and Z as half turns", href: "/bloch-sphere" },
    { label: "Circuit Builder gate page for X", href: "/circuit-builder/gates#x" },
    { label: "Stabilizer Formalism Lab: Pauli strings and the tableau", href: "/stabilizer-formalism-lab" },
    { label: "Error Correction Lab: bit flips and phase flips", href: "/quantum-error-correction-lab" },
    { label: "Quantum Tomography Lab: estimate ⟨X⟩, ⟨Y⟩, ⟨Z⟩ from shots", href: "/tomography-lab" },
  ],
  sources: [
    { label: "D. Giulini, “Concepts of symmetry in the work of Wolfgang Pauli”, arXiv:0802.4341", note: "Opened 11 Dec 2026. Describes Pauli's 1927 paper “Zur Quantenmechanik des magnetischen Elektrons”, which brought the electron's spin into non-relativistic quantum mechanics.", href: "https://arxiv.org/abs/0802.4341" },
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Bloch sphere”", note: "Opened 11 Dec 2026. The parametrisation cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩, the poles and equator points, orthogonal states as antipodal points, mixed states inside the Bloch ball with I/2 at the centre, and the Pauli expansion that gives the Bloch vector.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/bloch-sphere" },
    { label: "D. Gottesman, “The Heisenberg representation of quantum computers”, arXiv:quant-ph/9807006 (1998)", note: "Opened 11 Dec 2026. Tracks how Pauli operators evolve instead of states; the stabilizer operations it covers produce entanglement but fall short of full quantum computing power (the Gottesman–Knill theorem).", href: "https://arxiv.org/abs/quant-ph/9807006" },
    { label: "D. Gottesman, Stabilizer codes and quantum error correction, PhD thesis, Caltech (1997)", note: "Pauli groups and stabilizer codes.", href: "/research/gottesman-stabilizer-codes-thesis-1997" },
    { label: "QuantumAtlas worked-example check", note: "All matrices and numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
