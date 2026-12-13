import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const sGate: DictionaryTerm = {
  slug: "s-gate",
  term: "S Gate (Phase Gate)",
  shortDefinition: "The single-qubit gate diag(1, i), which adds a phase of 90° to |1⟩; it is the square root of Z, a quarter turn about the Z axis of the Bloch sphere, and one of the generators of the Clifford group.",
  category: "Gates & Circuits",
  definition: "The S gate, also called the phase gate or √Z, leaves |0⟩ alone and multiplies |1⟩ by i. On the Bloch sphere it turns every state a quarter turn about the Z axis, so it maps |+⟩ to |+i⟩ and swaps the roles of the X and Y axes. Two S gates make a Z gate; two T gates make an S gate. S is a Clifford gate: together with the Hadamard and CNOT it generates the Clifford group, which maps Pauli operators to Pauli operators and can be simulated efficiently on a classical computer. In circuits, S appears in basis changes for measuring Y, in the quantum Fourier transform (in controlled form), and in many error-correction and state-preparation routines. On most hardware it costs no time at all, because it is done as a virtual Z rotation in software.",
  technicalDefinition: "S = [[1, 0], [0, i]] = e^{iπ/4} R_z(π/2), with S² = Z, S⁴ = I and S† = diag(1, −i). Conjugation: S X S† = Y, S Y S† = −X, S Z S† = Z, so S belongs to the single-qubit Clifford group. In the Heisenberg picture S† X S = −Y. S = T², where T = diag(1, e^{iπ/4}). The basis change H S† maps the Y eigenbasis to the computational basis: H S† |+i⟩ = |0⟩. Controlled-S (CS) is diagonal with entries (1, 1, 1, i); it is not a Clifford gate and appears in the quantum Fourier transform as the controlled rotation R₂.",
  analogy: "Picture a dial with an arrow on it, where only the angle of the arrow matters. The S gate turns the arrow a quarter turn about the vertical axis. Turn it twice and the arrow points the opposite way (a Z gate); turn it four times and you are back where you started.",
  useCases: [
    "Changing basis to measure the Y Pauli operator",
    "Preparing |+i⟩ and other Clifford states",
    "Quantum Fourier transform (as a controlled phase)",
    "Clifford circuits in error correction and randomized benchmarking",
  ],
  relatedTerms: [
    { slug: "t-gate", term: "T Gate" },
    { slug: "pauli-gates", term: "Pauli Gates" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "rotation-gate", term: "Rotation Gate" },
    { slug: "hadamard-gate", term: "Hadamard Gate" },
    { slug: "controlled-z-gate", term: "Controlled-Z Gate" },
  ],
  misconceptions: [
    "S is not the same as R_z(π/2). They differ by a global phase e^{iπ/4}, which is invisible alone but matters when the gate is controlled.",
    "S does not change measurement probabilities in the Z basis. It only changes relative phase, which matters after later gates.",
    "Adding S to Clifford circuits does not give universality. S is already a Clifford gate; the T gate (or another non-Clifford gate) is needed.",
  ],
  comparison: [
    "S versus Z: S is a quarter turn about Z; Z is a half turn. S² = Z.",
    "S versus T: T is an eighth turn; T² = S. S is Clifford and cheap in error correction; T is non-Clifford and expensive.",
    "S versus S†: S† turns the other way, diag(1, −i). S† followed by H measures Y.",
    "Physical versus virtual S: on superconducting and many ion systems, Z-axis rotations are implemented by shifting the phase of later pulses, so S takes zero time and has essentially no error.",
    "S versus √X (SX): √X is a quarter turn about X; it is a physical pulse on most hardware, whereas S is usually virtual. Both are Clifford gates, related exactly by H · S · H = √X (checked numerically).",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Matrix", value: "diag(1, i)" },
    { label: "Powers", value: "S² = Z, S⁴ = I, T² = S" },
    { label: "Conjugation", value: "S X S† = Y,  S Y S† = −X" },
    { label: "Class", value: "Clifford gate" },
  ],
  article: [
    {
      h: "What S does to the Bloch sphere",
      p: [
        "S rotates by 90° about Z. Points on the poles stay put, and the equator turns by a quarter: |+⟩ → |+i⟩ → |−⟩ → |−i⟩ → |+⟩ under repeated S. That is why S X S† = Y: rotating the X axis by a quarter turn about Z gives the Y axis. In the language of operators, S maps the Pauli X to Pauli Y, so it shuffles Paulis among themselves, which is the defining property of a Clifford gate.",
        "Measuring along Y uses this. A hardware measurement reads Z. To learn ⟨Y⟩, rotate the Y axis onto the Z axis first: S† turns Y into X, and H turns X into Z. The sequence S† then H, followed by a Z measurement, is a Y measurement. Tomography and classical-shadow protocols use this basis change constantly.",
      ],
      formula: [
        "S = [[1, 0], [0, i]]",
        "S² = Z,   T² = S,   S = e^{iπ/4} R_z(π/2)",
        "S X S† = Y,   S Y S† = −X,   S Z S† = Z",
        "Y measurement:  apply S†, then H, then measure Z",
      ],
    },
    {
      h: "The quarter-turn family",
      table: {
        head: ["Gate", "Matrix", "Rotation about Z", "Clifford?"],
        rows: [
          ["Z", "diag(1, −1)", "180°", "Yes"],
          ["S", "diag(1, i)", "90°", "Yes"],
          ["T", "diag(1, e^{iπ/4})", "45°", "No"],
          ["S†", "diag(1, −i)", "−90°", "Yes"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Turning X into Y",
      setup: "Compute S X S† and S|+⟩.",
      steps: [
        "S X S† = [[0, −i], [i, 0]] = Y",
        "S|+⟩ = (|0⟩ + i|1⟩)/√2 = |+i⟩",
        "On the Bloch sphere: (1, 0, 0) → (0, 1, 0)",
      ],
      result: "S takes the X axis to the Y axis, as a quarter turn about Z should. In stabilizer language, the state stabilised by X becomes the state stabilised by Y.",
    },
    {
      title: "Measuring Y in hardware",
      setup: "A qubit has Bloch vector (0.3, 0.6, 0.7). Apply S† then H and measure in the Z basis. What is P(0), and what does it tell you?",
      steps: [
        "S† rotates by −90° about Z: (0.3, 0.6, 0.7) → (0.6, −0.3, 0.7)",
        "H swaps X and Z (and flips Y): → (0.7, 0.3, 0.6)",
        "P(0) = (1 + z)/2 = (1 + 0.6)/2 = 0.8",
        "So ⟨Y⟩ = 2P(0) − 1 = 0.6, the original y component",
      ],
      result: "The S†–H pair turns a Y measurement into an ordinary Z readout. Three settings (none, H, S†H) give the three Bloch components, the basis of single-qubit tomography.",
    },
    {
      title: "Global phase matters when controlled",
      setup: "S and R_z(π/2) differ by a global phase e^{iπ/4}. Compare their controlled versions.",
      steps: [
        "R_z(π/2) = diag(e^{−iπ/4}, e^{iπ/4}) = e^{−iπ/4} S",
        "Controlled-S = diag(1, 1, 1, i)",
        "Controlled-R_z(π/2) = diag(1, 1, e^{−iπ/4}, e^{iπ/4}) = Controlled-S times a T† on the control",
      ],
      result: "Uncontrolled, the two are the same gate. Controlled, they differ by a T† on the control qubit, which is a non-Clifford gate. Compilers must track such phases when they swap one convention for another.",
    },
    {
      title: "Why S is cheap and T is not in error correction",
      setup: "In a surface-code computer, compare how S and T are implemented on logical qubits.",
      steps: [
        "S is Clifford: it can be done with lattice surgery or by preparing |+i⟩ states, which needs no distillation",
        "T is non-Clifford: it needs a magic state |T⟩ = T|+⟩, prepared noisily and purified by distillation",
        "Magic-state factories can occupy a large fraction of the qubits in resource estimates",
      ],
      result: "S counts as a cheap gate and T as an expensive one. That is why algorithm costs are quoted in T count, while S gates are usually not counted at all.",
    },
    {
      "title": "S moves correlations of a Bell pair",
      "setup": "Apply S to the first qubit of |Φ⁺⟩ = (|00⟩ + |11⟩)/√2. Compare ⟨XX⟩, ⟨YX⟩ and ⟨YY⟩ before and after.",
      "steps": [
        "New state: (|00⟩ + i|11⟩)/√2",
        "Before: ⟨XX⟩ = 1, ⟨YX⟩ = 0, ⟨YY⟩ = −1",
        "After: ⟨XX⟩ = 0, ⟨YX⟩ = 1, ⟨YY⟩ = 0, ⟨XY⟩ = 1",
        "Heisenberg view: S†XS = −Y and S†YS = X on qubit 1, so the old XX correlation now appears as YX"
      ],
      "result": "A local S gate does not change the entanglement, but it relabels which Pauli correlations carry it. Bell-test and tomography analyses have to account for such local phases, or the measured correlations look wrong."
    },
  ],
  practice: [
    { q: "What is S²?", a: "Z." },
    { q: "S applied to |−⟩?", a: "|−i⟩ = (|0⟩ − i|1⟩)/√2." },
    { q: "Which gate sequence measures Y using a Z-basis readout?", a: "S† then H." },
    { q: "Is S a Clifford gate?", a: "Yes." },
    { q: "How many T gates make an S?", a: "Two." },
    { q: "What does S do to Z?", a: "Nothing: S Z S† = Z." },
    {"q": "After S on qubit 1 of |Φ⁺⟩, which two-qubit Pauli has expectation +1 instead of XX?", "a": "YX (and XY)."},
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "Lesson: quantum gates", href: "/learn/quantum-gates" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "D. C. McKay, C. J. Wood, S. Sheldon, J. M. Chow and J. M. Gambetta, “Efficient Z-gates for quantum computing”, arXiv:1612.00858 (Physical Review A 96, 022330, 2017)", note: "Opened 11 Dec 2026. On superconducting qubits, zero-duration virtual Z gates set by the microwave drive phase, combined with two X(π/2) pulses, give any single-qubit gate.", href: "https://arxiv.org/abs/1612.00858" },
    { label: "QuantumAtlas worked-example check", note: "Matrices and identities checked in NumPy on 9 December 2026." },
  ],
};
