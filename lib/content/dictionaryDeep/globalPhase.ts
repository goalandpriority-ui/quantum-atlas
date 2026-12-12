import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const globalPhase: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Definition",
      p: [
        "A global phase is a factor e^(iγ) that multiplies an entire state vector: |ψ⟩ and e^(iγ)|ψ⟩. No measurement can tell these apart, because every probability |⟨k|ψ⟩|² and every expectation value ⟨ψ|A|ψ⟩ is unchanged when the same unit-size factor multiplies everything. Physically they are the same state. That is why a qubit state is described by two real numbers (the Bloch-sphere angles) rather than four.",
      ],
      formula: [
        "|e^(iγ)⟨k|ψ⟩|² = |⟨k|ψ⟩|²",
        "ρ = |ψ⟩⟨ψ| is unchanged by e^(iγ)",
      ],
    },
    {
      h: "Why gate tables can disagree and both be right",
      p: [
        "Many gates are defined differently in different textbooks and toolkits, but only up to global phase. The rotation Rz(λ) = diag(e^(−iλ/2), e^(iλ/2)) and the phase gate P(λ) = diag(1, e^(iλ)) differ only by e^(−iλ/2), so on their own they act identically. Similarly, H = i·Ry(π/2)·Rz(π): the rotation form of the Hadamard matches it only up to a phase. Compilers freely drop global phases to simplify circuits.",
      ],
    },
    {
      h: "When a global phase stops being global",
      p: [
        "A phase that is global for a gate on its own can become a relative phase when that gate is controlled by another qubit. Controlled-Rz(λ) and controlled-P(λ) are different two-qubit gates: the phase e^(−iλ/2) now applies only when the control is 1, which is a relative phase on the control qubit. This is the same mechanism as phase kickback, and it trips up people who build controlled versions of gates taken from tables that ignore global phase.",
        "Global phase can also matter physically when a system is split and recombined, as in an interferometer, because the phase of one arm relative to the other is then a relative phase of the whole experiment. The rule is: a phase is ignorable only if it multiplies everything you will ever interfere.",
      ],
    },
    {
      h: "Global phase in time evolution",
      p: [
        "Adding a constant to a Hamiltonian, H → H + c·I, multiplies the time-evolution operator by e^(−ict/ħ), a global phase. That is why only energy differences are measurable: the zero of energy can be set anywhere. Simulation software and chemistry codes use this freely, for example by shifting a Hamiltonian so its ground energy is near zero, which can reduce the number of terms or the precision needed without changing any measurable result.",
        "Circuit libraries often keep track of the global phase anyway, in a separate field, so that a circuit can later be used as a controlled block correctly. Equivalence checks in compilers usually compare circuits 'up to global phase'.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Probabilities are unchanged",
      setup: "Compare |ψ⟩ = 0.6|0⟩ + 0.8|1⟩ with i|ψ⟩ = 0.6i|0⟩ + 0.8i|1⟩.",
      steps: [
        "Z basis: |0.6|² = |0.6i|² = 0.36 and |0.8|² = |0.8i|² = 0.64",
        "X basis: P(+) = |0.6 + 0.8|²/2 = 0.98 for both (the i factors out)",
      ],
      result: "Identical in every basis, so identical physically.",
    },
    {
      title: "Rz versus phase gate",
      setup: "Show Rz(λ) = e^(−iλ/2)·P(λ).",
      steps: [
        "e^(−iλ/2)·diag(1, e^(iλ)) = diag(e^(−iλ/2), e^(iλ/2))",
        "This is Rz(λ)",
      ],
      result: "On one qubit they are the same operation.",
    },
    {
      title: "Controlled versions differ",
      setup: "Compare controlled-Rz(π) with controlled-Z (which is controlled-P(π)).",
      steps: [
        "Controlled-Rz(π) = diag(1, 1, −i, i)",
        "Controlled-Z = diag(1, 1, 1, −1)",
        "Ratio: controlled-Rz(π) = (S† on the control) · CZ",
      ],
      result: "The 'ignorable' phase −i became an S† gate on the control qubit. Treating these two as equal would give wrong results.",
    },
    {
      title: "Shifting a Hamiltonian",
      setup: "H = −(ω/2)Z and H′ = H + 5ħ·I. Compare their time evolution.",
      steps: [
        "U′(t) = e^(−i5t)·U(t), because I commutes with everything",
        "The extra factor multiplies every amplitude equally",
      ],
      result: "Every probability and expectation value is identical. Only the energy gap ħω is physical.",
    },
    {
      title: "X as a rotation",
      setup: "Compare X with Rx(π) = cos(π/2)·I − i·sin(π/2)·X.",
      steps: [
        "Rx(π) = −i·X",
        "So X = i·Rx(π)",
      ],
      result: "A device that implements Rx(π) has implemented X. The factor i is irrelevant unless the gate is controlled.",
    },
    {
      title: "S versus Rz(π/2), alone and controlled",
      setup: "S = diag(1, i) and Rz(π/2) = diag(e^(−iπ/4), e^(iπ/4)). Compare them alone and as controlled gates.",
      steps: [
        "Alone: S = e^(iπ/4)·Rz(π/2), so they are the same operation",
        "Controlled: controlled-Rz(π/2) = (T† on the control) · controlled-S",
        "The phase e^(−iπ/4) reappears as a T† gate on the control qubit",
      ],
      result: "A compiler that swaps one for the other inside a controlled block must add the T† correction, or the circuit's output changes.",
    },
  ],
  practice: [
    { q: "Are S and Rz(π/2) the same gate on one qubit?", a: "Yes, up to the global phase e^(iπ/4). Their controlled versions differ by a T† on the control." },
    { q: "Why can a constant be added to any Hamiltonian without changing predictions?", a: "It only multiplies the evolution by a global phase." },
    { q: "Are |0⟩ and −|0⟩ the same physical state?", a: "Yes, they differ by a global phase of −1." },
    { q: "Are |+⟩ and |−⟩ related by a global phase?", a: "No. The minus sign is only on |1⟩: a relative phase." },
    { q: "Why can compilers delete global phases?", a: "They have no effect on any measurement of the circuit's output." },
    { q: "When does a gate's global phase matter?", a: "When the gate is controlled by another qubit, or when its output interferes with something that did not get the same phase." },
    { q: "How many real parameters does a pure qubit state have after removing normalisation and global phase?", a: "Two." },
  ],
  tryIt: [
    { label: "Circuit Builder: compare controlled-Rz and controlled-phase", href: "/circuit-builder" },
    { label: "Quantum Circuit Converter: gate definitions across toolkits", href: "/quantum-circuit-converter" },
    { label: "Bloch Sphere: global phase has no position on the sphere", href: "/bloch-sphere" },
    { label: "Dictionary: relative phase", href: "/dictionary/relative-phase" },
    { label: "Dictionary: phase kickback", href: "/dictionary/phase-kickback" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Quantum circuits, “Limitations on quantum information”", note: "Opened 11 Dec 2026. States that differ by a global phase are equivalent, while relative phase matters; the no-cloning theorem; non-orthogonal states cannot be discriminated perfectly, and a CNOT copies standard basis states.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/limitations-on-quantum-information" },
    { label: "A. Barenco, C. H. Bennett, R. Cleve et al., “Elementary gates for quantum computation”, arXiv:quant-ph/9503016 (Physical Review A 52, 3457, 1995)", note: "Opened 11 Dec 2026. One-qubit gates together with the two-qubit XOR (CNOT) can build any unitary on any number of qubits; the paper counts the gates needed for Toffoli-type and other controlled gates.", href: "https://arxiv.org/abs/quant-ph/9503016" },
    { label: "IBM Quantum Documentation, Qiskit API, “QuantumCircuit”", note: "Opened 12 Dec 2026. The circuit object has a global_phase attribute, “the global phase of the current circuit scope in radians”, which can be set directly and matters when the circuit is later used as a controlled gate.", href: "https://quantum.cloud.ibm.com/docs/api/qiskit/qiskit.circuit.QuantumCircuit" },
    { label: "QuantumAtlas worked-example check", note: "Matrices recomputed in NumPy on 8 December 2026." },
  ],
};
