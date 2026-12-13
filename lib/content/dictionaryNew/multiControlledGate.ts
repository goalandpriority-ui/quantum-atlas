import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const multiControlledGate: DictionaryTerm = {
  slug: "multi-controlled-gate",
  term: "Multi-Controlled Gate",
  shortDefinition: "A gate that acts on a target only when several control qubits are all |1⟩ (or a chosen pattern of 0s and 1s); the Toffoli is the two-control case, and multi-controlled X and Z gates appear in Grover's algorithm, oracles and arithmetic.",
  category: "Gates & Circuits",
  definition: "Many algorithms need an action that happens only when a whole pattern of qubits matches: flip a phase when the register holds the marked item, or add a carry only when several bits are set. That is a multi-controlled gate. With two controls it is the Toffoli (for X) or CCZ (for Z). With n controls it is written C^n(U). Hardware does not provide these directly, so compilers break them into one- and two-qubit gates, and the cost depends strongly on whether spare qubits (ancillas) are available. Control conditions can also be on |0⟩ ('open controls'), which costs only a pair of X gates per open control. Because their cost grows with the number of controls, multi-controlled gates often dominate the gate count of search and arithmetic circuits on today's hardware.",
  technicalDefinition: "C^n(U) = (I − Π) ⊗ I + Π ⊗ U, where Π = |1…1⟩⟨1…1| on the n controls. The multi-controlled Z, C^{n−1}(Z), is the diagonal gate that negates only |1…1⟩ and is symmetric in all n qubits: there is no distinguished target. Standard decompositions: with n − 2 clean ancillas, C^n(X) uses a ladder of 2n − 3 Toffolis (n − 2 to compute, one onto the target, n − 2 to uncompute); with a single extra qubit in any state, O(n) Toffolis suffice (Barenco et al., 1995, Lemma 7.3); with no extra qubits, Θ(n²) elementary gates (Corollary 7.6). Multi-controlled rotations follow from multi-controlled X: C^n(R_y(θ)) = (I ⊗ R_y(θ/2)) C^n(X) (I ⊗ R_y(−θ/2)) C^n(X). An open control on qubit j is implemented by X_j before and after the gate.",
  analogy: "A bank vault that opens only when several managers turn their keys together. One key does nothing; every key must be turned. Hardware only offers two-key locks, so a many-key vault is built from a chain of two-key locks and some temporary boxes (ancillas) holding partial results.",
  useCases: [
    "Phase oracles and the diffusion operator in Grover search",
    "Comparators, adders and other reversible arithmetic",
    "Uniformly controlled rotations for state preparation",
    "Implementing Boolean functions as reversible circuits",
  ],
  relatedTerms: [
    { slug: "toffoli-gate", term: "Toffoli Gate" },
    { slug: "controlled-unitary", term: "Controlled-Unitary Gate" },
    { slug: "ancilla-qubit", term: "Ancilla Qubit" },
    { slug: "quantum-oracle", term: "Quantum Oracle" },
    { slug: "uncomputation", term: "Uncomputation" },
    { slug: "t-count", term: "T-Count" },
  ],
  misconceptions: [
    "A multi-controlled Z has no special target. Swapping which qubit is called the target gives the same matrix.",
    "More controls do not cost the same as one. Without ancillas, decompositions grow at least linearly and simple ones quadratically.",
    "Open controls (conditioned on 0) are not a different kind of gate. They are the same gate wrapped in X gates.",
    "A multi-controlled gate on n qubits is not 'just one gate' for error purposes. On a noisy device it may be dozens of two-qubit gates, and its error is roughly their sum.",
  ],
  comparison: [
    "Multi-controlled X versus Toffoli: the Toffoli is C²(X); C^n(X) for n > 2 is usually built from Toffolis.",
    "Multi-controlled Z versus multi-controlled X: they differ only by Hadamards on the target, but the Z version is symmetric and often easier to optimise as a phase polynomial.",
    "Clean versus dirty ancillas: clean ancillas start in |0⟩ and allow the cheapest ladders; dirty ancillas can be in any state and must be returned unchanged, which costs extra gates.",
    "Multi-controlled gates versus a uniformly controlled gate: a uniformly controlled gate applies a different U for every control pattern, and is used in state preparation.",
    "Relative-phase Toffolis versus exact Toffolis: relative-phase versions leave known phases on some basis states but use fewer CNOTs; inside a ladder that is later uncomputed, the phases cancel.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Two controls", value: "Toffoli (CCX) or CCZ" },
    { label: "C^n(X) with n − 2 clean ancillas", value: "2n − 3 Toffolis (compute, target, uncompute)" },
    { label: "Open control", value: "X before and after" },
    { label: "Symmetry", value: "C^{n−1}(Z) treats all n qubits equally" },
  ],
  article: [
    {
      h: "Why cost grows and how ancillas help",
      p: [
        "A two-qubit gate can only check two qubits at once. To test whether n controls are all 1, partial answers must be stored somewhere: the AND of the first two controls, then the AND of that with the third, and so on. Clean ancillas make this a simple ladder of Toffolis: compute the ANDs, apply the final gate, then uncompute the ladder so the ancillas return to |0⟩. Without ancillas the circuit must keep the partial ANDs implicitly, using the controls themselves and longer sequences of gates, which is why ancilla-free constructions are more expensive.",
        "On error-corrected hardware the relevant cost is T gates. Each Toffoli costs 7 T in the standard decomposition, or 4 T for a temporary AND that is later uncomputed by measurement. On noisy hardware the relevant cost is CNOTs, with about 6 per Toffoli in the standard decomposition and fewer when some phase errors can be tolerated (relative-phase Toffolis) inside a ladder that is later uncomputed.",
      ],
      formula: [
        "C^n(U) = (I − Π) ⊗ I + Π ⊗ U,  Π = |1…1⟩⟨1…1|",
        "C^n(X) with n − 2 clean ancillas: 2n − 3 Toffolis",
        "C^n(R_y(θ)) = R_y(θ/2) · C^n(X) · R_y(−θ/2) · C^n(X)   (rotations on the target)",
      ],
    },
    {
      h: "Rough CNOT cost of C^n(X) with clean ancillas",
      table: {
        head: ["Controls n", "Toffolis (2n − 3)", "CNOTs (6 per Toffoli)", "Success at 99.5% per CNOT"],
        rows: [
          ["3", "3", "18", "0.91"],
          ["5", "7", "42", "0.81"],
          ["10", "17", "102", "0.60"],
        ],
        caption: "Ignores single-qubit errors, routing SWAPs and the extra cost of nearest-neighbour layouts; optimised constructions are cheaper.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Multi-controlled Z has no target",
      setup: "Write the CCZ gate as a matrix and compare CCZ with the gate obtained by calling qubit 1 the target instead of qubit 3.",
      steps: [
        "CCZ = diag(1, 1, 1, 1, 1, 1, 1, −1): only |111⟩ changes sign",
        "Renaming the target permutes the qubits, but |111⟩ maps to itself and all other basis states stay unsigned",
        "So the matrix is identical; CCX = (I ⊗ I ⊗ H) CCZ (I ⊗ I ⊗ H) on whichever qubit is chosen as the X target",
      ],
      result: "Phase-type multi-controlled gates are symmetric. Compilers exploit this to pick the target that best fits the hardware connectivity, which often saves SWAP gates.",
    },
    {
      title: "Error budget of a 10-control gate on noisy hardware",
      setup: "C^{10}(X) is built from 17 Toffolis (2n − 3 with clean ancillas), each decomposed into 6 CNOTs. With 99.5% CNOT fidelity, estimate the success probability.",
      steps: [
        "CNOTs: 17 × 6 = 102",
        "Success ≈ 0.995^102 = 0.60",
        "Single-qubit gates, SWAPs for connectivity and idle errors push it lower",
      ],
      result: "One line in an algorithm can cost 40% fidelity on a NISQ device. This is why Grover search beyond a handful of qubits does not work on current noisy hardware, even though the circuit is short on paper.",
    },
    {
      title: "Multi-controlled rotation from multi-controlled X",
      setup: "Verify that (I ⊗ I ⊗ R_y(0.4)) CCX (I ⊗ I ⊗ R_y(−0.4)) CCX equals the doubly controlled R_y(0.8).",
      steps: [
        "If either control is 0, CCX does nothing and the two half-rotations cancel",
        "If both controls are 1, CCX acts as X, reversing the middle rotation, so the halves add to R_y(0.8)",
        "NumPy comparison of the 8 × 8 matrices: equal",
      ],
      result: "Any multi-controlled y- or z-rotation costs two multi-controlled X gates plus two single-qubit rotations. The expensive part is always the control logic, not the rotation itself.",
    },
    {
      title: "Open controls for a marked item",
      setup: "A Grover oracle must flip the phase of the basis state |0101⟩ only. How is it built from a multi-controlled Z?",
      steps: [
        "C³(Z) on four qubits negates |1111⟩",
        "Wrap qubits 1 and 3 (the ones that must be 0) with X before and after",
        "The X gates map |0101⟩ to |1111⟩, the phase is applied, and the X gates map it back",
        "Extra cost: 4 X gates, which are cheap single-qubit gates",
      ],
      result: "Any single marked bit string needs one multi-controlled Z plus at most 2n X gates. The diffusion operator of Grover search uses the same trick around |0…0⟩.",
    },
  ],
  practice: [
    { q: "What is C²(X) called?", a: "The Toffoli gate." },
    { q: "How many Toffolis for C⁶(X) with 4 clean ancillas?", a: "2 × 6 − 3 = 9." },
    { q: "Which basis state does CCZ negate?", a: "|111⟩." },
    { q: "How do you condition on a control being 0?", a: "Put X gates on that control before and after." },
    { q: "Success at 99% per CNOT for 42 CNOTs?", a: "0.99⁴² ≈ 0.66." },
    { q: "Is there a target qubit in C^{n−1}(Z)?", a: "No; the gate is symmetric in all qubits." },
    {"q": "Cost of an open control compared with a normal one?", "a": "Two extra X gates."},
    {"q": "How is C^n(Z) turned into C^n(X)?", "a": "Hadamards on the target before and after."},
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: Toffoli gate", href: "/dictionary/toffoli-gate" },
    { label: "Dictionary: quantum oracle", href: "/dictionary/quantum-oracle" },
    { label: "Dictionary: ancilla qubit", href: "/dictionary/ancilla-qubit" },
    { label: "Learn: quantum gates", href: "/learn/quantum-gates" },
  ],
  sources: [
    { label: "A. Barenco, C. H. Bennett, R. Cleve et al., “Elementary gates for quantum computation”, arXiv:quant-ph/9503016 (Physical Review A 52, 3457, 1995)", note: "Opened 13 Dec 2026. Section 7: Lemma 7.2 builds a multi-controlled NOT from 4(m − 2) Toffolis using extra bits that may start in any state and are restored; Lemma 7.3 needs one extra bit and 8(n − 5) Toffolis; Corollary 7.6 needs no extra bits and Θ(n²) basic operations.", href: "https://arxiv.org/abs/quant-ph/9503016" },
    { label: "D. Maslov, “On the advantages of using relative phase Toffolis with an application to multiple control Toffoli optimization”, arXiv:1508.03273 (DOI 10.1103/PhysRevA.93.022311)", note: "Opened 13 Dec 2026. Replaces some Toffolis inside multi-controlled Toffoli circuits with relative-phase versions, reducing CNOT count, T count and ancillas.", href: "https://arxiv.org/abs/1508.03273" },
    { label: "QuantumAtlas worked-example check", note: "Matrix identities and success probabilities computed in NumPy on 9 December 2026." },
  ],
};
