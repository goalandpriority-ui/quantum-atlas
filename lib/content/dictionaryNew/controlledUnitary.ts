import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const controlledUnitary: DictionaryTerm = {
  slug: "controlled-unitary",
  term: "Controlled-Unitary Gate (Controlled-U)",
  shortDefinition: "A gate that applies a unitary U to target qubits only when a control qubit is |1⟩, and does nothing when it is |0⟩; on superpositions it creates entanglement or phase kickback, and it is the engine of phase estimation, the Hadamard test and many oracles.",
  category: "Gates & Circuits",
  definition: "Controlled-NOT and controlled-Z are special cases of a general pattern: take any gate U and make it conditional on a control qubit. On a classical-looking input the meaning is simple: control 0 leaves the target alone, control 1 applies U. When the control is in superposition the gate does something with no classical analogue. If the target is an eigenstate of U with eigenvalue e^{iφ}, the target is untouched and the phase φ jumps onto the control instead (phase kickback). That is how phase estimation reads out eigenvalues, how Shor's algorithm finds periods, and how the Hadamard test measures ⟨ψ|U|ψ⟩. Building controlled-U from a hardware's native gates is a standard compilation task, and its cost (usually two CNOTs or more per controlled single-qubit gate) is a key factor in algorithm resource counts.",
  technicalDefinition: "For a control qubit and an m-qubit unitary U, C(U) = |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ U. Any single-qubit U can be written U = e^{iα} A X B X C with ABC = I (Barenco et al., 1995, Lemmas 4.3 and 5.1), giving C(U) = (P(α) ⊗ A) CNOT (I ⊗ B) CNOT (I ⊗ C), where P(α) = diag(1, e^{iα}) acts on the control. For rotations the construction simplifies: C(R_y(θ)) = (I ⊗ R_y(θ/2)) CNOT (I ⊗ R_y(−θ/2)) CNOT. The global phase of U becomes a relative phase: C(e^{iα} I) = P(α) ⊗ I, so controlled versions of gates that differ only by global phase are different gates. If U|u⟩ = e^{iφ}|u⟩, then C(U)(|+⟩|u⟩) = ((|0⟩ + e^{iφ}|1⟩)/√2)|u⟩, which is phase kickback.",
  analogy: "Think of a light switch wired to a dimmer: when the switch is off nothing happens, and when it is on the dimmer setting U is applied. The quantum twist is that the switch can be halfway between on and off, and then the dimmer's setting can leave a mark on the switch itself.",
  useCases: [
    "Quantum phase estimation and Shor's algorithm (controlled-U^{2^k})",
    "Hadamard tests for expectation values and overlaps",
    "Controlled rotations in the quantum Fourier transform",
    "Linear-combination-of-unitaries methods for Hamiltonian simulation",
  ],
  relatedTerms: [
    { slug: "cnot-gate", term: "CNOT Gate" },
    { slug: "controlled-z-gate", term: "Controlled-Z Gate (CZ)" },
    { slug: "multi-controlled-gate", term: "Multi-Controlled Gate" },
    { slug: "unitary-operator", term: "Unitary Operator" },
    { slug: "ancilla-qubit", term: "Ancilla Qubit" },
    { slug: "kak-decomposition", term: "KAK Decomposition" },
  ],
  misconceptions: [
    "A global phase on U is not irrelevant once U is controlled. C(−I) is a Z gate on the control qubit, not the identity.",
    "Controlled-U does not always leave the control unchanged. Phase kickback changes the control's relative phase whenever the target is an eigenstate with a non-trivial eigenvalue.",
    "Controlled-U is not automatically cheap if U is cheap. A one-pulse single-qubit gate usually becomes two CNOTs plus single-qubit gates once controlled.",
    "Controlling U^{2^k} is not always 2^k times the cost of controlling U. For modular multiplication, U^{2^k} is itself one multiplication by a different constant, which is why Shor's algorithm is efficient.",
  ],
  comparison: [
    "Controlled-U versus CNOT: CNOT is controlled-X, the cheapest non-trivial case; general controlled-U needs extra single-qubit gates and often extra CNOTs.",
    "Controlled-U versus classically controlled U: a classical control is a measured bit and creates no entanglement; a quantum control can be in superposition.",
    "Controlled-U versus multi-controlled U: more controls require decomposition into Toffolis or ancilla-based ladders, with costs growing in the number of controls.",
    "Controlled-U versus the Hadamard test: the Hadamard test is a circuit built around one controlled-U, used to estimate Re⟨ψ|U|ψ⟩ from the control's statistics.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Definition", value: "|0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ U" },
    { label: "Single-qubit U", value: "At most 2 CNOTs + single-qubit gates" },
    { label: "Global phase", value: "Becomes a phase gate on the control" },
    { label: "Key effect", value: "Phase kickback onto the control" },
  ],
  article: [
    {
      h: "Building controlled-U from CNOTs",
      p: [
        "The trick behind the standard construction is that X flips the direction of rotation. Write U (up to phase) as a product A X B X C with ABC = I. When the control is 0, the CNOTs do nothing and the target sees ABC = I. When the control is 1, both CNOTs act and the target sees A X B X C = U. A phase gate on the control then restores the global phase of U, which matters because it is now a relative phase.",
        "For a y-rotation the recipe is especially short: rotate the target by θ/2, CNOT, rotate by −θ/2, CNOT. With control 0 the two half-rotations cancel. With control 1 the X conjugation reverses the middle rotation, so the two halves add to θ. The same idea, with Z rotations, gives the controlled-phase gates of the quantum Fourier transform, which need two CNOTs each.",
      ],
      formula: [
        "C(U) = |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ U",
        "U = e^{iα} A X B X C,  ABC = I",
        "C(R_y(θ)) = (I ⊗ R_y(θ/2)) · CNOT · (I ⊗ R_y(−θ/2)) · CNOT",
        "C(U)|+⟩|u⟩ = (|0⟩ + e^{iφ}|1⟩)/√2 ⊗ |u⟩   when U|u⟩ = e^{iφ}|u⟩",
      ],
    },
    {
      h: "Costs of common controlled gates",
      table: {
        head: ["Gate", "CNOTs needed", "Note"],
        rows: [
          ["Controlled-X (CNOT)", "1", "Native or one native gate on most hardware"],
          ["Controlled-Z", "1", "CNOT with Hadamards on the target"],
          ["Controlled-R_y(θ), controlled-phase", "2", "Checked here for θ = 1.0"],
          ["General controlled single-qubit U", "2", "ABC construction"],
          ["Controlled-SWAP (Fredkin)", "8 with the standard Toffoli circuit", "6 CNOTs for Toffoli (Shende and Markov) plus 2; see the Fredkin entry"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the controlled-R_y construction",
      setup: "Multiply out (I ⊗ R_y(θ/2)) · CNOT · (I ⊗ R_y(−θ/2)) · CNOT for θ = 1.0 and compare with |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ R_y(1.0).",
      steps: [
        "Control 0 block: R_y(0.5) R_y(−0.5) = I",
        "Control 1 block: R_y(0.5) X R_y(−0.5) X = R_y(0.5) R_y(0.5) = R_y(1.0), since X R_y(φ) X = R_y(−φ)",
        "NumPy comparison of the full 4 × 4 matrices: equal to machine precision",
      ],
      result: "Two CNOTs and two single-qubit rotations make any controlled y-rotation. The same pattern with R_z gives controlled-phase gates, which is why QFT circuits on CNOT hardware cost two CNOTs per controlled rotation.",
    },
    {
      title: "Phase kickback with φ = 2π × 0.3",
      setup: "The target is an eigenstate of U with eigenvalue e^{2πi·0.3}. The control starts in |+⟩, controlled-U is applied, then H on the control. What is the probability of reading 0?",
      steps: [
        "After controlled-U: control = (|0⟩ + e^{iφ}|1⟩)/√2, target unchanged",
        "After H: P(0) = cos²(φ/2) = cos²(0.3π)",
        "P(0) = 0.345, P(1) = 0.655",
      ],
      result: "One controlled-U gives a biased coin whose bias encodes the phase. Phase estimation sharpens this by using controlled-U, controlled-U², controlled-U⁴ and so on, so that each control qubit learns one binary digit of 0.3.",
    },
    {
      title: "The global phase that does not go away",
      setup: "U = −I is physically the same as I when applied alone. Compute C(−I).",
      steps: [
        "C(−I) = |0⟩⟨0| ⊗ I − |1⟩⟨1| ⊗ I = Z ⊗ I",
        "So controlling a global phase of π gives a Z on the control",
        "In general C(e^{iα} I) = P(α) ⊗ I, a phase gate on the control",
      ],
      result: "When compilers build controlled-U from a matrix, they must track the global phase they would normally drop. Forgetting it is a classic bug: the circuit looks right on every basis state of the target but gives wrong interference on the control.",
    },
    {
      title: "How many controlled-U calls does phase estimation need?",
      setup: "Textbook phase estimation with t control qubits applies controlled-U^{2^k} for k = 0 … t − 1. If each power is implemented by repeating controlled-U, how many calls are needed for t = 10?",
      steps: [
        "Calls: 1 + 2 + 4 + … + 2⁹ = 2¹⁰ − 1 = 1,023",
        "Each extra bit of precision doubles the number of calls",
        "For modular exponentiation, U^{2^k} is one multiplication by a precomputed constant, so the count drops to t = 10 controlled multiplications",
      ],
      result: "Phase estimation is only efficient when high powers of U can be built cheaply. For Shor's algorithm they can; for a general Hamiltonian evolution, U^{2^k} means evolving for 2^k times longer, so cost grows with the precision wanted.",
    },
  ],
  practice: [
    { q: "Write C(U) in terms of projectors.", a: "|0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ U." },
    { q: "What is C(−I)?", a: "Z on the control (tensor identity on the target)." },
    { q: "How many CNOTs does a general controlled single-qubit gate need?", a: "Two." },
    { q: "P(0) in the kickback circuit for φ = π/2?", a: "cos²(π/4) = 0.5." },
    { q: "Controlled-U calls for 6-bit phase estimation with repeated U?", a: "63." },
    { q: "Why does X B X reverse a y-rotation?", a: "Because X R_y(θ) X = R_y(−θ)." },
    {"q": "What does C(U) do if the control is |0⟩?", "a": "Nothing to the target."},
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Hamiltonian Simulation Lab", href: "/hamiltonian-simulation-lab" },
    { label: "Dictionary: CNOT gate", href: "/dictionary/cnot-gate" },
    { label: "Dictionary: ancilla qubit", href: "/dictionary/ancilla-qubit" },
  ],
  sources: [
    { label: "A. Barenco, C. H. Bennett, R. Cleve et al., “Elementary gates for quantum computation”, arXiv:quant-ph/9503016 (Physical Review A 52, 3457, 1995)", note: "Opened 13 Dec 2026. Lemma 4.3: for W in SU(2) there are A, B, C in SU(2) with ABC = I and A·X·B·X·C = W; Lemma 5.1 uses this to build a controlled-W from two CNOTs, and Corollary 5.3 handles a general U(2) gate with at most four one-qubit gates and two CNOTs.", href: "https://arxiv.org/abs/quant-ph/9503016" },
    { label: "V. V. Shende and I. L. Markov, “On the CNOT-cost of TOFFOLI gates”, arXiv:0803.2316 (2008)", note: "Opened 11 Dec 2026. Proves the standard six-CNOT Toffoli decomposition is CNOT-optimal, and that the n-qubit Toffoli needs at least 2n CNOTs.", href: "https://arxiv.org/abs/0803.2316" },
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "QuantumAtlas worked-example check", note: "Matrix identities and kickback probabilities computed in NumPy on 9 December 2026." },
  ],
};
