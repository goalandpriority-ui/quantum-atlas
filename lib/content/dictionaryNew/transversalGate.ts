import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const transversalGate: DictionaryTerm = {
  slug: "transversal-gate",
  term: "Transversal Gate",
  shortDefinition: "A logical gate on an error-correcting code applied as independent single-qubit gates on each physical qubit (or as gates between matching qubits of different blocks), so that a single fault can never spread to two qubits of the same block.",
  category: "Error Correction",
  definition: "To compute on encoded data without decoding it, we need logical gates. The simplest kind is transversal: apply a gate to qubit 1 of the block, the same or another gate to qubit 2, and so on, never letting two qubits of the same block interact. For two-block gates such as CNOT, qubit 1 of block A interacts only with qubit 1 of block B, qubit 2 with qubit 2, and so on. The appeal is that errors stay contained. A faulty physical gate can damage at most one qubit per block, which the code can then correct, so transversal gates are automatically fault tolerant. They are also fast: all the physical gates run in parallel in one step. The drawback is that no code has enough of them. The Eastin–Knill theorem shows that no code able to detect arbitrary single-qubit errors has a universal set of transversal gates, so every scheme supplements them with something else, such as magic states.",
  technicalDefinition: "A logical unitary Ū on a code block of n qubits is transversal if it can be written as U = u₁ ⊗ u₂ ⊗ ⋯ ⊗ u_n with each u_i acting on qubit i (and, for multi-block gates, on the i-th qubit of each block). Transversal gates map any single-qubit Pauli error to an error supported on a single qubit per block, so a code of distance d stays able to correct the same faults afterwards. All logical Paulis of a stabilizer code are transversal. CSS codes have a transversal CNOT between two blocks. Codes with doubly even structure, such as the Steane code, have transversal H and S (up to a logical Pauli or inverse), giving the logical Clifford group; triorthogonal codes such as the [[15, 1, 3]] quantum Reed–Muller code have a transversal T. Eastin and Knill proved that if a code detects arbitrary errors on any single subsystem, its transversal logical gates cannot be universal; Zeng, Cross and Chuang proved the same for GF(4)-additive codes.",
  analogy: "A row of rowers each pulling their own oar. One rower slipping disturbs only their own oar, not the boat's other oars. A gate that tied two rowers' oars together would let one slip knock out both.",
  useCases: [
    "Fault-tolerant logical Clifford gates on CSS codes",
    "Logical T gates on Reed–Muller-type codes",
    "Fast logical CNOTs between code blocks in architectures that can move qubits (atoms, ions)",
    "Code switching between codes with complementary transversal gates",
  ],
  relatedTerms: [
    { slug: "eastin-knill-theorem", term: "Eastin–Knill Theorem" },
    { slug: "fault-tolerance", term: "Fault Tolerance" },
    { slug: "steane-code", term: "Steane Code" },
    { slug: "css-code", term: "CSS Code" },
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
    { slug: "lattice-surgery", term: "Lattice Surgery" },
  ],
  misconceptions: [
    "Transversal does not mean the same gate on every qubit. The u_i may differ, as long as each acts on a single qubit (per block).",
    "Applying a gate transversally does not always give the same logical gate. S on every Steane qubit gives logical S†, and T on every Reed–Muller qubit gives logical T†.",
    "Having transversal gates does not make a code universal. Eastin–Knill forbids a universal transversal set for codes that detect all single-qubit errors.",
    "Transversal gates are not always easy in hardware. A transversal CNOT needs every qubit of one block to interact with its partner in the other block at once.",
  ],
  comparison: [
    "Transversal gate versus lattice surgery: transversal gates take one step but need matching qubits to interact; lattice surgery uses only nearest-neighbour checks but takes about d rounds.",
    "Transversal gate versus magic-state injection: transversal gates are cheap and limited; magic states supply the missing non-Clifford gate at higher cost.",
    "Transversal versus code switching: code switching moves data between codes with different transversal gates to cover a universal set.",
    "Transversal versus fault-tolerant non-transversal circuits: both avoid spreading errors, but the latter need careful design, flags or verified ancillas.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Form", value: "U = u₁ ⊗ u₂ ⊗ ⋯ ⊗ u_n" },
    { label: "Always transversal", value: "Logical Paulis (any stabilizer code)" },
    { label: "Steane code", value: "Transversal Clifford gates (H, S, CNOT)" },
    { label: "[[15,1,3]] Reed–Muller code", value: "Transversal T (as T†^⊗15) and CNOT" },
  ],
  article: [
    {
      h: "Why errors cannot spread",
      p: [
        "Consider a Pauli error E on qubit j before a transversal gate U. After the gate the error becomes U E U†, and because U factors into single-qubit pieces, this is u_j E u_j† on qubit j only. A two-block transversal CNOT can copy an error from qubit j of block A to qubit j of block B, but never to another position in either block. So a single fault leaves at most one error per block, which any distance-3 code can correct.",
        "This guarantee is what makes transversal gates the gold standard. Non-transversal circuits can also be fault tolerant, but each needs its own argument, extra ancillas or flags. Transversal gates get fault tolerance for free, and in architectures where qubits can be moved into matching positions, such as neutral atoms or trapped ions, they can also be very fast.",
      ],
      formula: [
        "U = ⊗_i u_i  ⇒  U E_j U† = (u_j E u_j†)_j",
        "CNOT^{⊗n}: X_j^A → X_j^A X_j^B,  Z_j^B → Z_j^A Z_j^B",
        "Reed–Muller [[15,1,3]]: T^{⊗15} = T̄†",
      ],
    },
    {
      h: "Transversal gates of common codes",
      table: {
        head: ["Code", "Transversal logical gates", "Missing for universality"],
        rows: [
          ["Any stabilizer code", "Logical Paulis", "Everything else"],
          ["Steane [[7,1,3]]", "H, S (as S†), CNOT", "T"],
          ["Reed–Muller [[15,1,3]]", "T (as T†), CNOT", "H"],
          ["Surface code (two patches)", "CNOT between aligned patches", "H needs patch rotation, T needs magic states"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Transversal T on the 15-qubit Reed–Muller code",
      setup: "The logical |0̄⟩ of the [[15, 1, 3]] code is an equal superposition of the 16 codewords of the [15, 4] simplex code; |1̄⟩ uses their complements. Apply T to every qubit (T|1⟩ = e^{iπ/4}|1⟩) and track the phases.",
      steps: [
        "Simplex codewords have weights 0 (once) and 8 (fifteen times); a string of weight w picks up phase e^{iπw/4}",
        "|0̄⟩: weights 0 and 8 give phases 1 and e^{2πi} = 1",
        "|1̄⟩: complements have weights 15 (once) and 7 (fifteen times): e^{i15π/4} = e^{i7π/4} = e^{−iπ/4}",
        "So T^{⊗15} maps |0̄⟩ → |0̄⟩ and |1̄⟩ → e^{−iπ/4}|1̄⟩: logical T†; applying T† to every qubit gives logical T",
      ],
      result: "Every codeword of each logical state picks up the same phase, so the code space is preserved exactly. The weights being 0 or 8 mod 8 is what makes this work, and it is a much stronger condition than the Steane code satisfies.",
    },
    {
      title: "Error budget of a transversal CNOT",
      setup: "A transversal CNOT between two Steane blocks uses 7 physical CNOTs, each failing with probability 10⁻³ (any two-qubit Pauli). Estimate the chance that one block receives two errors from this gate alone.",
      steps: [
        "Each faulty CNOT damages at most one qubit per block",
        "Two errors in one block need two faulty CNOTs: C(7, 2) × (10⁻³)² = 2.1 × 10⁻⁵ as an upper estimate",
        "A non-transversal circuit where one fault can hit two qubits of a block would fail at first order, about 10⁻³",
      ],
      result: "Transversality pushes the failure from first to second order in the physical error rate. That squared dependence is the whole point of fault tolerance.",
    },
    {
      title: "Speed: transversal CNOT versus lattice surgery",
      setup: "Two distance-15 surface-code patches need a logical CNOT. Compare the number of syndrome rounds for a transversal CNOT (possible when qubits can be moved into alignment) with lattice surgery, which needs about d rounds per merge or split and two such steps.",
      steps: [
        "Transversal: 225 physical CNOTs in parallel, one gate layer, followed by ordinary error correction",
        "Lattice surgery: about 2 × 15 = 30 rounds of syndrome extraction for the merge and split operations",
        "With rounds of 1 µs, that is about 30 µs versus a single gate layer plus a round of correction",
      ],
      result: "Where hardware allows long-range interactions between matching qubits, transversal gates can make logical Clifford circuits much faster. On fixed 2D chips with only nearest-neighbour coupling, lattice surgery is used instead.",
    },
    {
      title: "Why Pauli gates cost nothing",
      setup: "On the bit-flip code, logical X̄ = X₁X₂X₃ and logical Z̄ = Z₁. On the Steane code X̄ = X^{⊗7}. Explain why logical Paulis are free in practice.",
      steps: [
        "Every logical Pauli of a stabilizer code is a product of single-qubit Paulis, so it is transversal",
        "Paulis map Paulis to Paulis, so instead of applying them, software can track them (a Pauli frame) and reinterpret later measurement results",
        "The physical gate count for a logical Pauli is then zero",
      ],
      result: "Transversal Paulis are not just cheap but often skipped entirely. The hard part of a universal gate set is always the non-Clifford gate, which is where the Eastin–Knill theorem bites.",
    },
  ],
  practice: [
    { q: "What does S on every Steane qubit give?", a: "Logical S† (inverse of S)." },
    { q: "Which code has a transversal T?", a: "The [[15, 1, 3]] quantum Reed–Muller code (as T† on every qubit)." },
    { q: "How many qubits per block can one faulty transversal CNOT damage?", a: "At most one." },
    { q: "Does the Steane code have a transversal T?", a: "No." },
    { q: "Why can't a code have both transversal H and T while detecting all single-qubit errors?", a: "That would make a universal transversal set, forbidden by Eastin–Knill." },
    { q: "Physical CNOTs in a transversal CNOT between two d = 5 rotated surface patches?", a: "25." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: Eastin–Knill theorem", href: "/dictionary/eastin-knill-theorem" },
    { label: "Dictionary: lattice surgery", href: "/dictionary/lattice-surgery" },
  ],
  sources: [
    { label: "B. Eastin and E. Knill, “Restrictions on transversal encoded quantum gate sets”, Phys. Rev. Lett. 102, 110502 (2009)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/0811.4262" },
    { label: "B. Zeng, A. Cross and I. L. Chuang, “Transversality versus universality for additive quantum codes”, arXiv:0706.1382 (2007)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/0706.1382" },
    { label: "S. Bravyi and A. Kitaev, “Universal quantum computation with ideal Clifford gates and noisy ancillas”, Phys. Rev. A 71, 022316 (2005)", note: "arXiv abstract page opened 9 December 2026. Magic states as the complement to transversal Clifford gates.", href: "https://arxiv.org/abs/quant-ph/0403025" },
    { label: "QuantumAtlas worked-example check", note: "Reed–Muller codeword weights and phases computed in NumPy on 9 December 2026." },
  ],
};
