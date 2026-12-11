import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const universalGateSet: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "What 'universal' means here",
      p: [
        "A set of gates is universal if circuits built from it can implement any unitary operation on any number of qubits, either exactly or to any desired accuracy. Classical computing has a similar idea: NAND alone is universal for Boolean logic. The quantum version is subtler, because the set of possible operations is continuous. A finite gate set can only produce countably many circuits, so with finite sets universality means approximation to arbitrary precision.",
      ],
    },
    {
      h: "Common universal sets",
      table: {
        head: ["Gate set", "Exact or approximate", "Where it is used"],
        rows: [
          ["All single-qubit gates + CNOT", "Exact", "Textbook proofs; continuous-parameter compilers"],
          ["Rz(θ), √X (or Rx), and one entangling gate (CNOT, CZ, ECR, iSWAP, MS…)", "Exact (θ continuous)", "Native gate sets of many current devices"],
          ["H, S, CNOT, T (Clifford + T)", "Approximate", "Fault-tolerant computing"],
          ["Toffoli + H", "Approximate, for real-amplitude computation that can simulate any circuit", "Theory"],
        ],
      },
      p: [
        "Dropping a gate can break universality. Clifford gates alone (H, S, CNOT) are not universal and can be simulated efficiently on a classical computer. Single-qubit gates alone are not universal, because they cannot create entanglement. Almost any two-qubit entangling gate plus arbitrary single-qubit gates is universal, which is why hardware groups are free to pick whatever entangling gate their physics makes easiest.",
      ],
    },
    {
      h: "How good is approximation?",
      p: [
        "The Solovay–Kitaev theorem guarantees that if a finite gate set generates a dense subset of single-qubit gates (and includes inverses), any gate can be approximated to accuracy ε with O(logᶜ(1/ε)) gates, where c is a constant close to 4 in the standard construction. So doubling precision costs only a little more circuit. For Clifford + T, specialised algorithms do better still: about 3·log₂(1/ε) T gates per arbitrary Z rotation.",
        "There is a catch at the other end. Universality says every unitary can be built, not that it can be built cheaply. A counting argument shows that most n-qubit unitaries need a number of gates that grows exponentially in n. Algorithms are useful because the unitaries they need have short circuits.",
      ],
      formula: [
        "gate count for accuracy ε:  O(logᶜ(1/ε)),  c ≈ 4 (Solovay–Kitaev)",
        "Clifford+T, one Rz(θ):  about 3·log₂(1/ε) T gates",
        "generic n-qubit unitary:  at least ⌈(4ⁿ − 3n − 1)/4⌉ CNOTs",
      ],
    },
    {
      h: "Native gates and compilation",
      p: [
        "Each device exposes a small native set. Superconducting devices commonly offer virtual Rz rotations, a √X pulse and one two-qubit gate (CZ, CNOT-like echoed cross-resonance, or an iSWAP variant). Trapped ions commonly offer arbitrary single-qubit rotations and a Mølmer–Sørensen (XX-type) entangling gate. A compiler translates circuits written with any gates into the native set; the translation is possible precisely because each native set is universal.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Build a Hadamard from rotations",
      setup: "Show that Rz(π) followed by Ry(π/2) gives H up to a global phase.",
      steps: [
        "Rz(π) = −i·Z, so apart from the phase −i it leaves |0⟩ alone and sends |1⟩ to −|1⟩",
        "Ry(π/2) maps |0⟩ to |+⟩ and |1⟩ to −|−⟩, so −|1⟩ goes to |−⟩",
        "Net effect: |0⟩ → |+⟩ and |1⟩ → |−⟩, which is H. As matrices, Ry(π/2)·Rz(π) = −i·H",
        "The reverse order, Ry(π/2) then Rz(π), does not give H",
      ],
      result: "The global phase −i has no effect, so a device with only rotations can still do H.",
    },
    {
      title: "Precision is cheap",
      setup: "Using about 3·log₂(1/ε) T gates per rotation, compare ε = 10⁻³ and ε = 10⁻⁹.",
      steps: [
        "ε = 10⁻³: log₂(1000) ≈ 10, about 30 T gates",
        "ε = 10⁻⁹: log₂(10⁹) ≈ 30, about 90 T gates",
      ],
      result: "A million times more precision costs three times as many T gates.",
    },
    {
      title: "Minimum CNOTs for generic unitaries",
      setup: "Use the lower bound ⌈(4ⁿ − 3n − 1)/4⌉ for n = 2, 3, 4.",
      steps: [
        "n = 2: (16 − 7)/4 = 2.25 → 3",
        "n = 3: (64 − 10)/4 = 13.5 → 14",
        "n = 4: (256 − 13)/4 = 60.75 → 61",
      ],
      result: "For two qubits the bound of 3 is also achievable, so any two-qubit gate needs at most 3 CNOTs. The bound quadruples with every added qubit.",
    },
  ],
  practice: [
    { q: "Is {H, T} universal?", a: "Not on its own: it acts on one qubit and cannot create entanglement. Add CNOT and it is." },
    { q: "Is {H, S, CNOT} universal?", a: "No. These are Clifford gates and can be simulated efficiently classically." },
    { q: "Why do different hardware companies choose different two-qubit gates?", a: "Almost any entangling gate plus single-qubit gates is universal, so each platform uses the one its physics makes fastest and most accurate." },
    { q: "Does universality mean every algorithm runs efficiently?", a: "No. It means every unitary can be built; most need exponentially many gates." },
    { q: "How many CNOTs are always enough for an arbitrary two-qubit unitary?", a: "Three, with single-qubit gates around them." },
  ],
  tryIt: [
    { label: "Quantum Compiler Lab: translate circuits into native gate sets", href: "/compiler-lab" },
    { label: "Circuit Builder: build H from rotations", href: "/circuit-builder" },
    { label: "Stabilizer Formalism Lab: why Clifford gates alone are not enough", href: "/stabilizer-formalism-lab" },
    { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" },
    { label: "Dictionary: T gate", href: "/dictionary/t-gate" },
  ],
  sources: [
    { label: "A. Barenco, C. H. Bennett, R. Cleve et al., “Elementary gates for quantum computation”, arXiv:quant-ph/9503016 (Physical Review A 52, 3457, 1995)", note: "Opened 11 Dec 2026. One-qubit gates together with the two-qubit XOR (CNOT) can build any unitary on any number of qubits; the paper counts the gates needed for Toffoli-type and other controlled gates.", href: "https://arxiv.org/abs/quant-ph/9503016" },
    { label: "C. M. Dawson and M. A. Nielsen, “The Solovay–Kitaev algorithm”, arXiv:quant-ph/0505030 (2005)", note: "Opened 11 Dec 2026. Compiles any one-qubit gate into gates from a fixed finite set to accuracy ε, with a sequence of O(log^3.97(1/ε)) gates found in O(log^2.71(1/ε)) time.", href: "https://arxiv.org/abs/quant-ph/0505030" },
    { label: "N. J. Ross and P. Selinger, “Optimal ancilla-free Clifford+T approximation of z-rotations”, arXiv:1403.2975 (2014)", note: "Opened 11 Dec 2026. In the typical case the approximating circuits have T-count 3·log₂(1/ε) + O(log(log(1/ε))).", href: "https://arxiv.org/abs/1403.2975" },
    { label: "G. Vidal and C. M. Dawson, “A universal quantum circuit for two-qubit transformations with three CNOT gates”, arXiv:quant-ph/0307177 (Physical Review A 69, 010301, 2004)", note: "Opened 11 Dec 2026. Three CNOT gates, with single-qubit gates, are necessary and sufficient to implement an arbitrary two-qubit unitary; the paper also identifies the two-qubit gates that need only two.", href: "https://arxiv.org/abs/quant-ph/0307177" },
    { label: "QuantumAtlas worked-example check", note: "Matrix identities recomputed in NumPy on 8 December 2026." },
  ],
};
