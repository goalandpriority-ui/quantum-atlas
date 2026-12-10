import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const logicalGate: DictionaryTerm = {
  slug: "logical-gate",
  term: "Logical Gate",
  shortDefinition: "A gate that acts on the encoded information of logical qubits rather than on individual physical qubits. It is carried out by some physical procedure (bitwise transversal gates, lattice surgery, code deformation, gate teleportation with magic states, or simply a change in classical bookkeeping) chosen so that it maps codewords to codewords and does not spread errors uncontrollably. Because no code has a universal set of transversal gates, every fault-tolerant design combines several of these methods.",
  category: "Error Correction",
  definition: "Once quantum information is stored in a code, the gates of an algorithm have to act on the logical qubits. A logical gate is any physical procedure whose overall effect on the code space equals the desired gate on the encoded qubits. There are several families. Transversal gates apply one physical gate to each qubit of a block (or to matching pairs between blocks); they are simple and, because they never couple two qubits of the same block, a single fault causes at most one error per block. Eastin and Knill proved that a code able to detect an arbitrary error on any single physical subsystem cannot have a universal set of transversal gates, so at least one gate needs another route. Lattice surgery, introduced for planar surface codes by Horsman, Fowler, Devitt and Van Meter, merges and splits code patches to perform joint measurements, giving CNOT gates with only nearest-neighbour operations at the cost of about d rounds of error correction per step. Gate teleportation consumes a prepared magic state to apply a non-Clifford gate such as T. Pauli gates can often be applied in software by updating a record of pending corrections, the Pauli frame. In 2023 Bluvstein and co-authors applied logical gates transversally on a neutral-atom processor with up to 280 physical qubits.",
  technicalDefinition: "For a stabilizer code with code space projector P, a physical operation U implements logical gate Ū if U P = P U and U restricted to the code space equals Ū in the logical basis (up to a phase). Transversal: U = ⊗ᵢ Uᵢ with each Uᵢ acting on qubit i of each block. Eastin–Knill: if the code detects arbitrary errors on any single subsystem, the transversal logical gates form a finite group, so they cannot be universal. [[8,3,2]] cube code: 8 physical qubits on the vertices of a cube, logical Z on edges (weight 2), logical X on faces (weight 4); applying T to even-parity vertices and T† to odd-parity vertices implements logical CCZ on its three logical qubits. Lattice surgery: merging two planar patches measures a joint logical operator (e.g. X̄X̄ or Z̄Z̄); with d rounds of syndrome measurement per merge or split.",
  analogy: "A text encrypted with a code word: you cannot edit the meaning by changing one letter. To make an edit you need an operation that works on the encrypted text as a whole and produces a valid encryption of the edited message. Some edits are easy, others need a prepared helper document.",
  useCases: [
    "Compiling algorithms into fault-tolerant operations on logical qubits",
    "Choosing codes by which gates they make cheap (transversal CNOT, transversal CCZ, Clifford by lattice surgery)",
    "Planning magic-state factories for the non-transversal gates",
    "Demonstrations of logical algorithms on neutral-atom, ion and superconducting hardware",
  ],
  relatedTerms: [
    { slug: "transversal-gate", term: "Transversal Gate" },
    { slug: "lattice-surgery", term: "Lattice Surgery" },
    { slug: "magic-state", term: "Magic State" },
    { slug: "gate-teleportation", term: "Gate Teleportation" },
    { slug: "eastin-knill-theorem", term: "Eastin–Knill Theorem" },
    { slug: "logical-qubit", term: "Logical Qubit" },
    { slug: "logical-operator", term: "Logical Operator" },
  ],
  misconceptions: [
    "A logical gate is not the same physical gate applied once. It can be a layer of many physical gates, a sequence of measurements, or a pure change of classical bookkeeping.",
    "Transversal gates are not always available. The Eastin–Knill theorem guarantees that at least one gate in a universal set must be done another way.",
    "Logical gates are not error-free. They have their own logical error rate, which must be measured and can differ between gate types.",
    "A gate that is transversal on one code may not be on another. The [[8,3,2]] code has a transversal CCZ but no transversal Hadamard.",
  ],
  comparison: [
    "Logical gate vs logical operator: a logical operator is a Pauli that acts on the code space; a logical gate is any operation, including non-Pauli ones, that acts correctly on encoded states.",
    "Transversal vs lattice surgery: transversal gates take one step but need connections between matching qubits; lattice surgery uses neighbours only but takes about d rounds.",
    "Clifford vs non-Clifford logical gates: Clifford gates usually have cheaper constructions; non-Clifford gates usually need magic states or special codes.",
    "Pauli frame vs physical Pauli gate: tracking a Pauli in software costs nothing and adds no error; applying it physically costs a layer of gates.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "No-go result", value: "No universal transversal gate set for codes detecting any single-subsystem error (Eastin–Knill)" },
    { label: "Lattice surgery", value: "Horsman et al. (arXiv 2011): merge and split planar codes, d rounds per step" },
    { label: "Planar vs defect qubit at d = 3", value: "13 vs 72 physical qubits (Horsman et al.)" },
    { label: "Transversal CNOT demo", value: "Surface codes d = 3 to 7, neutral atoms (Bluvstein et al., arXiv 2023)" },
    { label: "Largest logical circuit there", value: "48 logical qubits, 228 logical two-qubit gates, 48 logical CCZ" },
  ],
  article: [
    {
      h: "What a logical gate has to do",
      p: [
        "A code picks out a small subspace of the physical qubits' state space, the code space, and labels a basis of it as the logical states |0̄⟩, |1̄⟩ and so on. A procedure counts as a logical gate if it takes every encoded state to the encoded version of the gate's output, keeps the state inside the code space, and is fault-tolerant: a single fault in the procedure should cause only errors the code can still correct.",
        "The simplest way to meet the last condition is to never let two qubits of the same block interact. That is what 'transversal' means. A bitwise CNOT between two copies of a CSS code, for example, maps codewords to codewords and gives the logical CNOT; any single faulty physical CNOT damages one qubit in each block, which the code fixes. Eastin and Knill showed why this cannot be the whole story: for any code that can detect an arbitrary error on one subsystem, the transversal logical gates form a finite group, while a universal set has to generate a continuous family. Some gate must therefore come from a different construction.",
        "Pauli gates are a special case. Since a Pauli only flips signs of stabilizer outcomes and measurement results, a controller can record it in a classical 'Pauli frame' and reinterpret later measurement results instead of applying it. Clifford gates move the frame around in a predictable way, so this record stays cheap to maintain throughout a Clifford circuit.",
      ],
    },
    {
      h: "The main constructions",
      p: [
        "Transversal gates suit hardware where qubits in different blocks can interact in matched pairs. In Bluvstein et al.'s neutral-atom processor, a transversal CNOT is done by moving one code block so that its atoms interlace with the other's and then firing one parallel layer of two-qubit gates. They report that the entangling operation improved as surface-code distance grew from 3 to 7, using a 'correlated' decoder that accounts for how errors spread across the two blocks during the gate.",
        "Lattice surgery suits fixed two-dimensional layouts. Horsman et al. showed that two planar surface-code patches can be merged by initialising the qubits between them and running about d rounds of syndrome measurement; the outcomes reveal a joint logical parity such as Z̄Z̄. Splitting reverses the process. Combining merges, splits and single-patch measurements yields a CNOT. The same paper notes that a distance-3 planar qubit needs 13 physical qubits against 72 for the double-defect version used in braiding schemes, one reason planar patches with lattice surgery became the common surface-code design.",
        "Magic-state methods supply the non-Clifford gate. A noisy magic state is prepared, purified by distillation or a related protocol, and consumed by gate teleportation using only Clifford operations and measurement.",
        "Code choice changes the menu. The small three-dimensional [[8,3,2]] code, used by Bluvstein et al., has transversal CCZ, CZ and Z gates within a block and transversal CNOT between blocks, but no transversal Hadamard; they work around the missing H by preparing and measuring in the X or Z basis at the start and end of a circuit. With these gates they ran sampling circuits with up to 48 logical qubits, 228 logical two-qubit gates and 48 logical CCZ gates.",
      ],
      table: {
        head: ["Method", "Typical gates", "Cost", "Example in the sources"],
        rows: [
          ["Pauli frame", "X, Y, Z", "Classical bookkeeping only", "Standard practice; no physical gate"],
          ["Transversal", "CNOT on CSS codes; CCZ on [[8,3,2]]", "One parallel layer; needs matched connectivity", "Bluvstein et al., surface and [[8,3,2]] codes"],
          ["Lattice surgery", "Joint Pauli measurements → CNOT", "About d rounds per merge or split", "Horsman et al., planar surface codes"],
          ["Magic state + teleportation", "T, CCZ, other non-Clifford", "Factory qubits and time", "Used with surface codes in resource estimates"],
        ],
        caption: "Main ways of implementing logical gates. Costs are qualitative summaries of the cited papers.",
      },
    },
    {
      h: "How good is a logical gate?",
      p: [
        "A logical gate earns its place only if it beats the physical gate it replaces, or at least improves as the code grows. Bluvstein et al. give an example from state preparation: with a fault-tolerant initialisation that postselects on an ancilla flag, their logical |0̄⟩ preparation on distance-3 colour codes reached 99.91% (+0.04/−0.09), averaged over five logical qubits, above both the physical |0⟩ preparation (99.32%) and the physical two-qubit gate fidelity (99.5%). A four-logical-qubit GHZ state, made in a ten-logical-qubit circuit in which five more logical qubits served as flags, reached 72(2)% fidelity with correlated decoding and 99.85% (+0.1/−1.0) when they postselected on all stabilizers of the computation qubits, which discards many runs.",
        "Two cautions apply. Error detection (discarding runs that show any syndrome) gives high fidelities at a cost in accepted shots that grows with circuit size; error correction keeps every run. And small-code demonstrations say little about the logical error per gate at the distances a full machine would use.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Checking a transversal CCZ on the [[8,3,2]] cube code",
      setup: "Place 8 qubits on cube vertices v = (v₁, v₂, v₃). Logical state |x₁x₂x₃⟩ is (|f⟩ + |f ⊕ 11111111⟩)/√2 with f(v) = x₁v₁ ⊕ x₂v₂ ⊕ x₃v₃. Apply T to vertices with even v₁+v₂+v₃ and T† to odd ones. Compute the 8 × 8 matrix of this operation on the logical basis.",
      steps: [
        "Build the eight 256-dimensional logical vectors and the diagonal of the physical operation in NumPy.",
        "Logical matrix = L† D L. Its diagonal is (1, 1, 1, 1, 1, 1, 1, −1); all off-diagonal entries are 0.",
        "Check by hand for |111̄⟩: f = v₁⊕v₂⊕v₃ is 1 on the four odd vertices, each picking up e^{−iπ/4}; product e^{−iπ} = −1. The complement is 1 on the four even vertices: e^{+iπ} = −1. Same phase on both terms.",
        "For |100̄⟩: f = v₁ is 1 on two even and two odd vertices; phases e^{iπ/4}·e^{iπ/4}·e^{−iπ/4}·e^{−iπ/4} = 1.",
        "So the operation is exactly CCZ on the three logical qubits, built from single-qubit gates only.",
      ],
      result: "A non-Clifford logical gate from one layer of physical T and T† gates. The same check shows that Z on the two ends of an edge acts as logical Z on one of the three qubits. (QuantumAtlas calculation.)",
    },
    {
      title: "Time cost: transversal CNOT versus lattice surgery",
      setup: "Count error-correction rounds for one logical CNOT at distance d = 7, taking about d rounds per lattice-surgery merge or split (Horsman et al.) and treating a transversal CNOT as one parallel gate layer followed by ordinary error-correction rounds.",
      steps: [
        "Lattice-surgery CNOT, schematic: one merge and split for a Z̄Z̄ measurement with an ancilla patch, then one for X̄X̄; about 2d = 14 rounds when the two measurements run one after the other.",
        "Transversal CNOT: one parallel layer of physical CNOTs, then error correction continues as usual.",
        "Transversal CNOT requires pairwise connections between matching qubits of the two blocks: easy with movable atoms, hard on a fixed 2D chip.",
        "Lattice surgery needs only nearest neighbours, which is why fixed-layout superconducting designs use it.",
      ],
      result: "Hardware connectivity decides which logical gate is cheaper; the round count here is a schematic estimate, not a measured figure. (QuantumAtlas illustrative count.)",
    },
    {
      title: "Logical versus physical fidelity in one experiment",
      setup: "Bluvstein et al. report physical |0⟩ preparation 99.32%, physical two-qubit gate 99.5% and fault-tolerant logical |0̄⟩ preparation 99.91% on distance-3 colour codes. Convert to error rates and compare.",
      steps: [
        "Physical preparation error: 1 − 0.9932 = 0.68%.",
        "Physical two-qubit gate error: 0.5%.",
        "Logical preparation error: 0.09% (with postselection on the flag).",
        "Ratio to physical preparation: 0.68/0.09 ≈ 7.6.",
        "The logical number benefits from discarding flagged runs, so it is an error-detected figure, not a full error-corrected one.",
      ],
      result: "Encoding plus a flag check gave about 7.6× lower preparation error than the physical operation, with postselection. (QuantumAtlas arithmetic on reported values.)",
    },
  ],
  practice: [
    { q: "What does transversal mean for a logical gate?", a: "It applies gates only between corresponding qubits of different blocks (or single-qubit gates), never coupling two qubits within one block." },
    { q: "Why can no code have only transversal gates and still be universal, if it detects any single-subsystem error?", a: "Eastin and Knill showed its transversal logical gates form a finite group, which cannot be universal." },
    { q: "How many rounds of syndrome measurement does a lattice-surgery merge take?", a: "About d, the code distance." },
    { q: "Which non-Clifford gate is transversal on the [[8,3,2]] code?", a: "CCZ, using T on even vertices and T† on odd vertices." },
    { q: "Why is a Pauli gate often free on a fault-tolerant machine?", a: "It can be tracked classically in the Pauli frame and accounted for in later measurement results." },
  ],
  tryIt: [
    { label: "Transversal gate", href: "/dictionary/transversal-gate" },
    { label: "Lattice surgery", href: "/dictionary/lattice-surgery" },
    { label: "Eastin–Knill theorem", href: "/dictionary/eastin-knill-theorem" },
  ],
  sources: [
    {
      label: "Eastin and Knill, Restrictions on transversal encoded quantum gate sets, arXiv:0811.4262",
      note: "arXiv abstract page and PDF opened 10 December 2026. Definition of transversal operators and the no-go result for universal transversal gate sets.",
      href: "https://arxiv.org/abs/0811.4262",
    },
    {
      label: "Horsman, Fowler, Devitt and Van Meter, Surface code quantum computing by lattice surgery, arXiv:1111.4022",
      note: "arXiv abstract page and PDF opened 10 December 2026. Merge and split of planar codes, d rounds of error correction, 13 vs 72 physical qubits at distance 3.",
      href: "https://arxiv.org/abs/1111.4022",
    },
    {
      label: "Bluvstein et al., Logical quantum processor based on reconfigurable atom arrays, arXiv:2312.03982",
      note: "arXiv abstract page and PDF opened 10 December 2026. 280 physical qubits, transversal CNOT by atom transport, d = 3 to 7, correlated decoding, [[8,3,2]] transversal gates, 48 logical qubits / 228 two-qubit / 48 CCZ, preparation and GHZ fidelities.",
      href: "https://arxiv.org/abs/2312.03982",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Logical matrix of the [[8,3,2]] T/T† layer and edge-Z operators, the schematic round count and the fidelity arithmetic, computed with NumPy on 10 December 2026.",
    },
  ],
};
