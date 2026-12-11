import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const tGate: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "Definition and its family",
      p: [
        "The T gate adds a phase of e^(iπ/4) to |1⟩ and leaves |0⟩ alone. On the Bloch sphere it is a 45° turn about the z axis. It belongs to a family of phase gates: Z is a 180° turn, S a 90° turn, T a 45° turn. Two T gates make an S, and eight make the identity.",
      ],
      formula: [
        "T = diag(1, e^(iπ/4)) = diag(1, (1 + i)/√2)",
        "T² = S,   T⁴ = Z,   T⁸ = I",
        "T† = diag(1, e^(−iπ/4))",
        "T = e^(iπ/8) · Rz(π/4)",
      ],
    },
    {
      h: "Why such a small rotation matters so much",
      p: [
        "H, S and CNOT generate the Clifford group. Clifford circuits can create superposition and entanglement, yet the Gottesman–Knill theorem shows they can be simulated efficiently on an ordinary computer. They are not enough for a quantum advantage.",
        "Adding T changes that. Clifford + T is a universal gate set: together the gates can approximate any unitary to any accuracy. In this sense T is where the 'quantum' difficulty of a circuit lives, and simulation methods whose cost grows exponentially only in the number of T gates exist for that reason.",
      ],
    },
    {
      h: "The T gate in fault-tolerant computing",
      p: [
        "In the leading error-correcting codes, Clifford gates are relatively cheap to perform on logical qubits. The surface code, for example, does logical CNOTs by lattice surgery and logical H and S with modest overhead. T is not transversal in the surface code, and the Eastin–Knill theorem shows that no code can make a universal set of gates transversal.",
        "The standard workaround is magic-state injection. A special state |T⟩ = T|+⟩ is prepared, purified by magic-state distillation, and then consumed by a short Clifford circuit with a measurement to apply T to a data qubit. Distillation factories can take a large share of a fault-tolerant machine, so T-count (the number of T gates) and T-depth are the main cost figures in resource estimates for algorithms such as Shor's or chemistry simulation.",
      ],
      formula: [
        "|T⟩ = T|+⟩ = (|0⟩ + e^(iπ/4)|1⟩)/√2",
        "15-to-1 distillation: output error ≈ 35·p³  (p = input error, leading order)",
      ],
    },
    {
      h: "T-counts of common circuits",
      table: {
        head: ["Circuit", "T-count in standard constructions", "Note"],
        rows: [
          ["Toffoli (CCX)", "7", "With 6 CNOTs and no ancilla"],
          ["Temporary logical AND (compute and uncompute)", "4", "Gidney's construction: four T gates compute the AND into a fresh qubit, and erasing it later costs no T gates"],
          ["Controlled-S", "3", "Cheaper than a general controlled phase"],
          ["Arbitrary Rz(θ) to accuracy ε", "about 3·log₂(1/ε)", "From optimal Clifford+T synthesis; grows slowly with accuracy"],
          ["n-bit adder (ripple carry)", "proportional to n", "Each carry step uses Toffoli-like logic"],
        ],
        caption: "Counts from the opened papers listed under Sources (Amy et al. for Toffoli, Gidney for the temporary AND, Ross and Selinger for rotations); the controlled-S and adder rows are QuantumAtlas circuit counts. Check the source for the variant you use.",
      },
    },
    {
      h: "On today's (non-error-corrected) hardware",
      p: [
        "On physical qubits T is just another Z rotation and is usually as cheap as S or Z: often a virtual phase update with no physical pulse. The expensive-T picture is a property of error-corrected logical qubits, not of current noisy devices. That difference is why compiler cost models differ: NISQ compilers minimise two-qubit gates, fault-tolerant compilers minimise T gates.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Check that two T gates make an S",
      setup: "Compute T·T.",
      steps: [
        "T·T = diag(1, e^(iπ/4)·e^(iπ/4)) = diag(1, e^(iπ/2))",
        "e^(iπ/2) = i",
        "diag(1, i) = S",
      ],
      result: "Phase gates add their angles: 45° + 45° = 90°.",
    },
    {
      title: "Where does T move |+⟩?",
      setup: "Apply T to |+⟩ = (|0⟩ + |1⟩)/√2 and find the Bloch vector.",
      steps: [
        "T|+⟩ = (|0⟩ + e^(iπ/4)|1⟩)/√2",
        "x = cos 45° ≈ 0.707, y = sin 45° ≈ 0.707, z = 0",
      ],
      result: "The state sits on the equator halfway between +x and +y. This is the magic state |T⟩ used for gate injection.",
    },
    {
      title: "T sandwiched by Hadamards changes probabilities",
      setup: "Compute the measurement probabilities of H·T·H|0⟩.",
      steps: [
        "H|0⟩ = |+⟩, then T adds 45° of phase, then H",
        "P(0) = cos²(π/8) ≈ 0.854,  P(1) = sin²(π/8) ≈ 0.146",
      ],
      result: "A pure phase gate becomes a change in probabilities once it sits between basis changes. This is how T ends up affecting results.",
    },
    {
      title: "Distillation error suppression",
      setup: "Input magic states have error p = 10⁻³. Use the leading-order 15-to-1 formula, output ≈ 35·p³.",
      steps: [
        "One round: 35 × (10⁻³)³ = 3.5 × 10⁻⁸",
        "Cost: 15 noisy states per output state",
        "Two rounds (on 3.5 × 10⁻⁸ inputs): about 35 × (3.5 × 10⁻⁸)³ ≈ 1.5 × 10⁻²¹, at 225 inputs per output",
      ],
      result: "Distillation drives errors down very fast but multiplies the number of noisy states needed, which is why T-count dominates fault-tolerant cost.",
    },
  ],
  practice: [
    { q: "How many T gates make a Z gate?", a: "Four: 4 × 45° = 180°." },
    { q: "Is the circuit H, S, CNOT, H on two qubits efficiently simulable classically?", a: "Yes. It contains only Clifford gates, so the Gottesman–Knill theorem applies, however much entanglement it makes." },
    { q: "Why is T expensive on a surface-code computer but cheap on today's chips?", a: "On error-corrected logical qubits T cannot be done transversally and needs a distilled magic state. On physical qubits T is just a small Z rotation, often done in software." },
    { q: "What does T† do on the Bloch sphere?", a: "Rotates 45° about z in the opposite direction, so T·T† = I." },
    { q: "A circuit has 50 Toffoli gates and nothing else non-Clifford. Roughly what is its T-count with the standard decomposition?", a: "50 × 7 = 350." },
  ],
  tryIt: [
    { label: "Circuit Builder gate page for T", href: "/circuit-builder/gates#t" },
    { label: "Stabilizer Formalism Lab: what Clifford circuits can and cannot do", href: "/stabilizer-formalism-lab" },
    { label: "Surface code overhead calculator", href: "/calculators/surface-code-overhead-calculator" },
    { label: "Shor Resource Lab: T-count and the cost of factoring", href: "/shor-resource-lab" },
    { label: "Dictionary: magic state distillation", href: "/dictionary/magic-state-distillation" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "S. Bravyi and A. Kitaev, “Universal quantum computation with ideal Clifford gates and noisy ancillas”, arXiv:quant-ph/0403025 (Physical Review A 71, 022316, 2005)", note: "Opened 11 Dec 2026. Clifford gates plus magic states give universal quantum computing; Section VI's 15-qubit protocol takes 15 noisy copies with error ε and outputs one with error ≈ 35ε³ (Eq. 38), threshold ε₀ ≈ 0.141. Its 'H-type' magic state is related to the T-gate state T|+⟩ by a Clifford rotation (QuantumAtlas check).", href: "https://arxiv.org/abs/quant-ph/0403025" },
    { label: "B. Eastin and E. Knill, “Restrictions on transversal encoded quantum gate sets”, arXiv:0811.4262 (Physical Review Letters 102, 110502, 2009)", note: "Opened 11 Dec 2026. A code that can detect any error on a single physical subsystem cannot have a universal set of transversal encoded gates.", href: "https://arxiv.org/abs/0811.4262" },
    { label: "M. Amy, D. Maslov, M. Mosca and M. Roetteler, “A meet-in-the-middle algorithm for fast synthesis of depth-optimal quantum circuits”, arXiv:1206.0758 (IEEE TCAD 32, 818, 2013)", note: "Opened 11 Dec 2026. Finds a Clifford+T Toffoli decomposition with T-depth 3, a 40% reduction on the previous best.", href: "https://arxiv.org/abs/1206.0758" },
    { label: "C. Gidney, “Halving the cost of quantum addition”, arXiv:1709.06648 (Quantum 2, 74, 2018)", note: "Opened 11 Dec 2026. A temporary logical-AND uses four T gates to compute the AND of two qubits into an ancilla and zero T gates to erase it later, cutting an n-bit adder from 8n + O(1) to 4n + O(1) T gates.", href: "https://arxiv.org/abs/1709.06648" },
    { label: "N. J. Ross and P. Selinger, “Optimal ancilla-free Clifford+T approximation of z-rotations”, arXiv:1403.2975 (2014)", note: "Opened 11 Dec 2026. In the typical case the approximating circuits have T-count 3·log₂(1/ε) + O(log(log(1/ε))).", href: "https://arxiv.org/abs/1403.2975" },
    { label: "V. V. Shende and I. L. Markov, “On the CNOT-cost of TOFFOLI gates”, arXiv:0803.2316 (2008)", note: "Opened 11 Dec 2026. Proves the standard six-CNOT Toffoli decomposition is CNOT-optimal, and that the n-qubit Toffoli needs at least 2n CNOTs.", href: "https://arxiv.org/abs/0803.2316" },
    { label: "QuantumAtlas worked-example check", note: "Matrix identities and probabilities on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
