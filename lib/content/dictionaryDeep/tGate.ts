import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const tGate: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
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
          ["Temporary logical AND (compute and uncompute)", "4", "Gidney's construction: the AND result goes into a fresh qubit and is later erased by measurement"],
          ["Controlled-S", "3", "Cheaper than a general controlled phase"],
          ["Arbitrary Rz(θ) to accuracy ε", "about 3·log₂(1/ε)", "From optimal Clifford+T synthesis; grows slowly with accuracy"],
          ["n-bit adder (ripple carry)", "proportional to n", "Each carry step uses Toffoli-like logic"],
        ],
        caption: "Counts are from published constructions cited from memory; check the source for the variant you use.",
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
    { label: "S. Bravyi and A. Kitaev, “Universal quantum computation with ideal Clifford gates and noisy ancillas,” Physical Review A 71 (2005)", note: "Magic states and 15-to-1 distillation with the 35p³ leading term. Cited from memory." },
    { label: "B. Eastin and E. Knill, “Restrictions on transversal encoded quantum gate sets” (2009)", note: "No code has a universal transversal gate set. Cited from memory." },
    { label: "M. Amy, D. Maslov, M. Mosca and M. Roetteler, meet-in-the-middle T-depth optimisation (2013)", note: "T-count and T-depth of Toffoli and related circuits. Cited from memory." },
    { label: "C. Gidney, “Halving the cost of quantum addition,” Quantum 2 (2018)", note: "The 4-T temporary AND. Cited from memory." },
    { label: "N. J. Ross and P. Selinger, “Optimal ancilla-free Clifford+T approximation of z-rotations” (2016)", note: "About 3·log₂(1/ε) T gates per rotation. Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Matrix identities and probabilities on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
