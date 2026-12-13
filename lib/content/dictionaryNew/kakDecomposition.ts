import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const kakDecomposition: DictionaryTerm = {
  slug: "kak-decomposition",
  term: "KAK Decomposition",
  shortDefinition: "The result that any two-qubit gate can be written as single-qubit gates, followed by an entangling core exp(i(a XX + b YY + c ZZ)), followed by more single-qubit gates; the three numbers (a, b, c) say how entangling the gate is and how many CNOTs it needs.",
  category: "Gates & Circuits",
  definition: "Two-qubit gates have 15 parameters, but most of those only describe single-qubit rotations before and after. The KAK (or Cartan) decomposition separates out what is genuinely two-qubit: every two-qubit gate equals (A₁ ⊗ A₂) · exp(i(aXX + bYY + cZZ)) · (B₁ ⊗ B₂). The three coordinates a, b, c capture everything about the gate's entangling power. Gates with the same coordinates are interchangeable up to single-qubit gates, which is why CNOT and CZ count as the same gate, and why iSWAP and SWAP are different from them. Compilers use this to decide the minimum number of native two-qubit gates needed: 0, 1, 2 or 3 CNOTs, depending on the coordinates. The name comes from the Lie-group decomposition G = KAK, applied to quantum gates by Khaneja and Glaser and by Kraus and Cirac around 2001.",
  technicalDefinition: "For U ∈ SU(4): U = (A₁ ⊗ A₂) exp(i(c₁ XX + c₂ YY + c₃ ZZ)) (B₁ ⊗ B₂), with A_j, B_j ∈ SU(2) and canonical coordinates in the Weyl chamber π/4 ≥ c₁ ≥ c₂ ≥ |c₃|. The coordinates can be computed by transforming to the magic (Bell) basis M, forming m = (M†UM)ᵀ(M†UM) and reading the eigenphases of m. Local-equivalence classes are also captured by the Makhlin invariants G₁ = tr²(m)/(16 det U) and G₂ = (tr²(m) − tr(m²))/(4 det U). Examples: identity (0, 0, 0); CNOT and CZ (π/4, 0, 0); iSWAP (π/4, π/4, 0); SWAP (π/4, π/4, π/4); √iSWAP (π/8, π/8, 0). The minimum CNOT count is 0 for (0,0,0), 1 for (π/4,0,0), 2 if c₃ = 0, and 3 otherwise (Vidal and Dawson; Shende, Markov and Bullock, 2004).",
  analogy: "Picture a two-person dance. Before and after the move where the partners actually interact, each dancer can spin on the spot however they like. The KAK decomposition says that any routine is: some solo spins, one core move described by three numbers, and more solo spins. Two routines with the same core numbers are the same dance with different flourishes.",
  useCases: [
    "Finding the minimum number of CNOTs (or other native gates) for a two-qubit block",
    "Comparing native gates on different hardware (CZ, iSWAP, MS, fSim)",
    "Re-synthesising two-qubit blocks during transpilation",
    "Measuring entangling power and designing new native gates",
  ],
  relatedTerms: [
    { slug: "euler-angle-decomposition", term: "Euler Angle Decomposition" },
    { slug: "cnot-gate", term: "CNOT Gate" },
    { slug: "iswap-gate", term: "iSWAP Gate" },
    { slug: "swap-gate", term: "SWAP Gate" },
    { slug: "transpilation", term: "Transpilation" },
    { slug: "molmer-sorensen-gate", term: "Mølmer–Sørensen Gate" },
  ],
  misconceptions: [
    "CNOT and CZ are not different gates from the KAK point of view. They have the same coordinates and differ by Hadamards.",
    "A gate with more parameters is not necessarily more entangling. Only the three canonical coordinates matter.",
    "Every two-qubit gate can be built from at most three CNOTs; four or more are never necessary.",
  ],
  comparison: [
    "KAK versus Euler decomposition: Euler splits one-qubit gates into three rotations; KAK splits two-qubit gates into local parts plus a three-parameter core.",
    "KAK coordinates versus Makhlin invariants: both classify gates up to local operations; coordinates are more intuitive, invariants are easier to compute robustly.",
    "CNOT count versus √iSWAP count: in √iSWAP units, almost all two-qubit gates need at most three, and many common ones two.",
    "KAK versus general n-qubit synthesis: for three or more qubits there is no comparably simple canonical form, and optimal synthesis is much harder.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Form", value: "(A₁⊗A₂) exp(i(c₁XX + c₂YY + c₃ZZ)) (B₁⊗B₂)" },
    { label: "CNOT, CZ", value: "(π/4, 0, 0)" },
    { label: "iSWAP; SWAP", value: "(π/4, π/4, 0); (π/4, π/4, π/4)" },
    { label: "CNOT count", value: "0, 1, 2 or 3 depending on coordinates" },
  ],
  article: [
    {
      h: "Why three numbers are enough",
      p: [
        "A two-qubit unitary has 15 real parameters (ignoring global phase). Single-qubit gates on each side contribute 3 + 3 before and 3 + 3 after, which accounts for 12. The remaining 3 parameters cannot be removed by local operations, and the KAK theorem says they can always be put into the specific form a XX + b YY + c ZZ. Because XX, YY and ZZ commute with each other, the core is simply three independent two-qubit rotations.",
        "Restricting the coordinates to a region called the Weyl chamber removes redundancies, so each local-equivalence class appears once. The chamber is a tetrahedron whose corners include the identity, CNOT, iSWAP and SWAP. Every two-qubit gate is a point in or on it, which gives a geometric picture of how different native gates relate.",
      ],
      formula: [
        "U = (A₁ ⊗ A₂) · exp(i(c₁ XX + c₂ YY + c₃ ZZ)) · (B₁ ⊗ B₂)",
        "15 = 3 + 3 + 3 + 3 + 3  (four local gates + core)",
        "G₁ = tr²(m)/(16 det U),  G₂ = (tr²(m) − tr(m²))/(4 det U)",
      ],
    },
    {
      h: "Makhlin invariants of common gates (computed)",
      table: {
        head: ["Gate", "Coordinates", "(G₁, G₂)", "Minimum CNOTs"],
        rows: [
          ["Identity", "(0, 0, 0)", "(1, 3)", "0"],
          ["CNOT, CZ, MS(π/4)", "(π/4, 0, 0)", "(0, 1)", "1"],
          ["√iSWAP", "(π/8, π/8, 0)", "(0.25, 1)", "2"],
          ["iSWAP, CNOT·SWAP", "(π/4, π/4, 0)", "(0, −1)", "2"],
          ["SWAP", "(π/4, π/4, π/4)", "(−1, −3)", "3"],
        ],
        caption: "Each gate's invariants match those of exp(i(c₁XX + c₂YY + c₃ZZ)) at the listed coordinates, confirming local equivalence.",
      },
    },
  ],
  workedExamples: [
    {
      title: "CNOT and CZ are the same gate up to local operations",
      setup: "Compute the Makhlin invariants of CNOT, CZ and the canonical gate exp(i(π/4)XX).",
      steps: [
        "CNOT: (G₁, G₂) = (0, 1)",
        "CZ: (0, 1)",
        "exp(iπ/4 XX): (0, 1)",
      ],
      result: "All three are locally equivalent. Hardware with a native CZ or Mølmer–Sørensen gate therefore implements one CNOT per native gate.",
    },
    {
      title: "iSWAP is CNOT followed by SWAP",
      setup: "Compare the invariants of iSWAP with those of CNOT · SWAP.",
      steps: [
        "iSWAP: (0, −1)",
        "CNOT · SWAP: (0, −1)",
        "Canonical (π/4, π/4, 0): (0, −1)",
      ],
      result: "iSWAP is locally a CNOT followed by a SWAP. That is why a compiler that is allowed to relabel qubits can treat one iSWAP almost like one CNOT, but without relabelling a CNOT needs two iSWAPs.",
    },
    {
      title: "How many CNOTs does a random gate need?",
      setup: "Draw a random two-qubit unitary (seeded QR decomposition of a Gaussian matrix) and classify it.",
      steps: [
        "Invariants: G₁ = −0.056 + 0.169i, G₂ = −0.236",
        "G₁ is not real, so c₃ ≠ 0 (gates with c₃ = 0 have real invariants)",
        "So the gate needs the maximum, 3 CNOTs",
      ],
      result: "A generic two-qubit gate needs 3 CNOTs. Only special gates, those with c₃ = 0, can be done with 2. This is the basis of the familiar bound used by every major compiler.",
    },
    {
      title: "Parameter counting for a two-qubit block",
      setup: "A compiler sees a two-qubit block containing 6 CNOTs and 20 single-qubit gates. What is the most it needs after KAK re-synthesis?",
      steps: [
        "Multiply the block into one 4 × 4 unitary",
        "KAK: at most 3 CNOTs",
        "Single-qubit gates: at most 4 layers of one-qubit gates (each at most three Euler rotations), i.e. up to 8 single-qubit unitaries",
      ],
      result: "Any two-qubit block, however long, collapses to at most 3 CNOTs. Two-qubit block consolidation is one of the most effective optimisation passes in practice.",
    },
    {
      "title": "Controlled-phase gates need two CNOTs",
      "setup": "Compute the Makhlin invariants of the controlled-phase gate CP(φ) = diag(1, 1, 1, e^{iφ}) for φ = π, π/2 and π/4, and read off the CNOT count.",
      "steps": [
        "φ = π (CZ): G₁ = 0, G₂ = 1, the CNOT class, so 1 CNOT",
        "φ = π/2: G₁ = 0.5, G₂ = 2",
        "φ = π/4: G₁ = 0.854, G₂ = 2.707",
        "Pattern: G₁ = cos²(φ/2), G₂ = 1 + 2cos²(φ/2), always real, so c₃ = 0 and 2 CNOTs suffice",
        "Neither value equals the identity (1, 3) or CNOT (0, 1), so 2 CNOTs are also necessary"
      ],
      "result": "Every controlled-phase gate except CZ itself needs exactly two CNOTs. This is why the controlled rotations in the quantum Fourier transform are compiled as two CNOTs plus single-qubit Rz gates on CNOT-based hardware."
    },
  ],
  practice: [
    { q: "How many canonical coordinates does a two-qubit gate have?", a: "Three." },
    { q: "Canonical coordinates of CZ?", a: "(π/4, 0, 0)." },
    { q: "Maximum number of CNOTs any two-qubit gate needs?", a: "Three." },
    { q: "Which gate sits at (π/4, π/4, π/4)?", a: "SWAP." },
    { q: "If a gate has c₃ = 0, how many CNOTs at most?", a: "Two." },
    { q: "Are iSWAP and CNOT locally equivalent?", a: "No; iSWAP is locally equivalent to CNOT followed by SWAP." },
    {"q": "Makhlin G₁ of CP(π/2)?", "a": "0.5."},
    {"q": "CNOTs needed for a general controlled-phase gate?", "a": "Two."},
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Lesson: quantum gates", href: "/learn/quantum-gates" },
    { label: "Dictionary: transpilation", href: "/dictionary/transpilation" },
    { label: "Dictionary: iSWAP gate", href: "/dictionary/iswap-gate" },
  ],
  sources: [
    { label: "N. Khaneja and S. J. Glaser, “Cartan decomposition of SU(2ⁿ), constructive controllability of spin systems and universal quantum computing”, arXiv:quant-ph/0010100", note: "Opened 13 Dec 2026. Builds any n-qubit unitary from one- and two-qubit operations by repeated Cartan decompositions of SU(2ⁿ).", href: "https://arxiv.org/abs/quant-ph/0010100" },
    { label: "B. Kraus and J. I. Cirac, “Optimal creation of entanglement using a two-qubit gate”, arXiv:quant-ph/0011050 (DOI 10.1103/PhysRevA.63.062309)", note: "Opened 13 Dec 2026. Decomposes any two-qubit gate into local unitaries around a nonlocal core with three parameters, taken in the range π/4 ≥ α_x ≥ α_y ≥ α_z ≥ 0.", href: "https://arxiv.org/abs/quant-ph/0011050" },
    { label: "Yu. Makhlin, “Nonlocal properties of two-qubit gates and mixed states and optimization of quantum computations”, arXiv:quant-ph/0002045 (DOI 10.1023/A:1022144002391)", note: "Opened 13 Dec 2026. Gives a complete set of 3 real polynomial invariants of two-qubit gates under single-qubit operations.", href: "https://arxiv.org/abs/quant-ph/0002045" },
    { label: "J. Zhang, J. Vala, S. Sastry and K. B. Whaley, “Geometric theory of nonlocal two-qubit operations”, arXiv:quant-ph/0209120 (DOI 10.1103/PhysRevA.67.042313)", note: "Opened 13 Dec 2026. Shows that local equivalence classes of two-qubit gates correspond one-to-one to points in a tetrahedron, and derives the local invariants.", href: "https://arxiv.org/abs/quant-ph/0209120" },
    { label: "V. V. Shende, I. L. Markov and S. S. Bullock, “Minimal universal two-qubit quantum circuits”, arXiv:quant-ph/0308033 (DOI 10.1103/PhysRevA.69.062321)", note: "Opened 13 Dec 2026. Fifteen rotations and three CNOTs suffice for any two-qubit operator, and almost all two-qubit operators need at least three CNOTs.", href: "https://arxiv.org/abs/quant-ph/0308033" },
    { label: "G. Vidal and C. M. Dawson, “A universal quantum circuit for two-qubit transformations with three CNOT gates”, arXiv:quant-ph/0307177", note: "Opened 13 Dec 2026. Theorem 2: a two-qubit gate can be done with two CNOTs if and only if the third canonical coefficient is zero.", href: "https://arxiv.org/abs/quant-ph/0307177" },
    { label: "QuantumAtlas worked-example check", note: "Makhlin invariants computed in NumPy on 9 December 2026." },
  ],
};
