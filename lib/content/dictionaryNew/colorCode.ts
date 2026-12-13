import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const colorCode: DictionaryTerm = {
  slug: "color-code",
  term: "Colour Code (Color Code)",
  shortDefinition: "A family of topological CSS codes defined on lattices whose faces can be coloured with three colours so that neighbouring faces differ; each face carries both an X and a Z check, and in two dimensions the whole Clifford group is transversal. The Steane code is the smallest example.",
  category: "Error Correction",
  definition: "The surface code needs lattice surgery or other tricks to perform logical Clifford gates. Colour codes, introduced by Bombín and Martin-Delgado in 2006, trade some of the surface code's simplicity for much easier logical gates. Qubits sit on the vertices of a lattice, such as a hexagonal (6.6.6) or square-octagon (4.8.8) tiling, where the faces can be coloured red, green and blue with no two neighbours sharing a colour. Every face has an X check and a Z check acting on all qubits around it. Because the X and Z checks have the same supports, applying H, S or CNOT to every qubit performs the same gate on the logical qubit. Colour codes also use fewer data qubits than surface codes at the same distance. The costs are heavier checks (weight 6 or 8), more complex syndrome circuits and harder decoding, which historically gave lower thresholds.",
  technicalDefinition: "A 2D colour code is defined on a 3-valent, 3-face-colourable lattice. For every face f, S_X(f) = Π_{v∈f} X_v and S_Z(f) = Π_{v∈f} Z_v. The triangular 6.6.6 code with distance d (odd) has n = (3d² + 1)/4 data qubits and (n − 1)/2 faces, each giving one X and one Z check, encoding one logical qubit; d = 3 gives the [[7, 1, 3]] Steane code. All 2D colour codes are self-dual CSS codes with transversal H and S (up to a known phase convention) and transversal CNOT, hence the full Clifford group transversal. 3D colour codes have a transversal T gate, with H done by code switching (Kubica and Beverland); code switching between 2D and 3D versions offers a route to universality without magic-state distillation. Colour codes are locally equivalent to copies of the surface code (Kubica, Yoshida and Pastawski, 2015).",
  analogy: "Picture a honeycomb where every cell is painted red, green or blue so that touching cells always differ. Each cell watches the six corners around it for two kinds of trouble. Because both alarms cover exactly the same corners, swapping the meaning of the alarms (a Hadamard on every corner) leaves the whole system's logic unchanged.",
  useCases: [
    "Logical qubits with transversal Clifford gates",
    "Experiments on trapped ions and neutral atoms with high connectivity",
    "Code switching for fault-tolerant T gates (3D colour codes)",
    "Magic-state preparation and cultivation schemes",
  ],
  relatedTerms: [
    { slug: "steane-code", term: "Steane Code" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "css-code", term: "CSS Code" },
    { slug: "toric-code", term: "Toric Code" },
    { slug: "fault-tolerance", term: "Fault Tolerance" },
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
  ],
  misconceptions: [
    "Fewer data qubits does not mean fewer total qubits in every layout. Weight-6 checks may need extra ancilla or flag qubits to measure fault tolerantly.",
    "Transversal Cliffords do not make colour codes universal. T still needs magic states or code switching.",
    "The colour code is not exotic. Its smallest member is the familiar Steane code.",
    "Colour codes are not always worse than surface codes. Thresholds depend on the decoder and the syndrome-extraction circuit, so comparisons only hold for a stated noise model and decoder.",
  ],
  comparison: [
    "Colour code versus surface code: colour codes have transversal Clifford gates and fewer data qubits; surface codes have weight-4 checks, simpler decoding and higher circuit-level thresholds.",
    "2D versus 3D colour codes: 2D codes have transversal Cliffords; 3D codes have transversal T but not H.",
    "6.6.6 versus 4.8.8 lattices: 6.6.6 has weight-6 checks only; 4.8.8 mixes weight-4 and weight-8 checks and has transversal S with a simpler phase convention.",
    "Colour code versus Steane code: the Steane code is the distance-3 triangular colour code; larger colour codes extend it to any odd distance.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Introduced", value: "Bombín and Martin-Delgado, 2006" },
    { label: "Triangular 6.6.6 data qubits", value: "(3d² + 1)/4" },
    { label: "Check weight", value: "6 in the bulk, 4 on the boundary (6.6.6)" },
    { label: "Transversal (2D)", value: "H, S, CNOT: all Cliffords" },
  ],
  article: [
    {
      h: "Why the same support for X and Z matters",
      p: [
        "In the surface code, X checks and Z checks live on different sets of qubits (vertices and plaquettes, or the two colours of a checkerboard). A Hadamard on every qubit swaps X and Z checks, which maps the code to a rotated copy of itself rather than to itself, so a logical H needs extra steps. In a colour code every face carries both an X and a Z check on the same qubits. Swapping X and Z leaves the check set unchanged, so H on every qubit is a logical H. A similar argument, using the fact that every face has a weight divisible by 2 with the right structure, makes S on every qubit a logical S (or S†).",
        "Fewer data qubits follow from the geometry. A distance-d triangular 6.6.6 colour code needs (3d² + 1)/4 data qubits; a rotated surface code needs d². At d = 7 that is 37 against 49, a 24% saving in data qubits, though each colour-code check is heavier.",
      ],
      formula: [
        "S_X(f) = Π_{v∈f} X_v,   S_Z(f) = Π_{v∈f} Z_v",
        "n(d) = (3d² + 1)/4,   faces = (n − 1)/2",
        "d = 3 → [[7, 1, 3]] (Steane)",
      ],
    },
    {
      h: "Qubit counts: triangular 6.6.6 colour code versus rotated surface code",
      table: {
        head: ["Distance d", "Colour data", "Colour data + 2 ancillas per face", "Surface data", "Surface data + ancillas"],
        rows: [
          ["3", "7", "13", "9", "17"],
          ["5", "19", "37", "25", "49"],
          ["7", "37", "73", "49", "97"],
          ["9", "61", "121", "81", "161"],
        ],
        caption: "Ancilla counts assume one ancilla per check; real circuits may share ancillas or add flag qubits.",
      },
    },
  ],
  workedExamples: [
    {
      title: "The smallest colour code is Steane",
      setup: "Take the distance-3 triangular colour code: 7 qubits and 3 faces, each face a group of 4 qubits. Compare with the Steane code's checks.",
      steps: [
        "n = (3 × 9 + 1)/4 = 7; faces = (7 − 1)/2 = 3",
        "Each face carries an X and a Z check of weight 4: 6 checks in total",
        "The three faces are exactly the supports of the rows of the Hamming parity-check matrix, so the code is the Steane code",
      ],
      result: "Everything said about the Steane code, including transversal H and S, is the d = 3 case of the colour code. The family extends those properties to larger distances.",
    },
    {
      title: "Data-qubit savings at larger distance",
      setup: "Compute data qubits for colour and rotated surface codes at d = 5, 7 and 9, and the ratio.",
      steps: [
        "d = 5: 19 against 25 (76%)",
        "d = 7: 37 against 49 (76%)",
        "d = 9: 61 against 81 (75%)",
      ],
      result: "The colour code approaches 3/4 of the surface code's data qubits. With one ancilla per check, the totals are 73 against 97 at d = 7, also about 25% fewer, provided the weight-6 checks can be measured with that few ancillas.",
    },
    {
      title: "Heavier checks, longer circuits",
      setup: "Count the CNOTs needed to measure every check once with one ancilla per check, at distance 7.",
      steps: [
        "Colour code: 9 interior faces of weight 6 and 9 boundary faces of weight 4, each with an X and a Z check: 2 × (54 + 36) = 180",
        "Rotated surface code: about 48 checks; interior checks have weight 4, boundary checks weight 2: roughly 4 × 36 + 2 × 12 = 168",
        "The colour code uses about 7% more CNOTs per round despite having about 25% fewer qubits, and its weight-6 checks each need 6 sequential CNOT steps instead of 4",
      ],
      result: "Fewer qubits but slightly more gates per round, and each weight-6 measurement takes more time steps and offers more ways for a single fault to spread. This is the main reason colour codes have historically shown lower circuit-level thresholds.",
    },
    {
      title: "Logical H without lattice surgery",
      setup: "A logical Hadamard is needed on a distance-7 logical qubit. Compare the operations required in a colour code and in a surface code.",
      steps: [
        "Colour code: one layer of 37 physical Hadamards, in a single time step",
        "Surface code: H on every qubit swaps the roles of X and Z checks, rotating the patch; the patch must then be restored, usually taking several code cycles of extra operations",
        "Both are fault tolerant, but the colour code needs no additional code cycles",
      ],
      result: "For algorithms heavy in Clifford gates, colour codes can save time. For memory-dominated workloads, the surface code's simpler checks usually win.",
    },
  ],
  practice: [
    { q: "Data qubits in a d = 11 triangular 6.6.6 colour code?", a: "(3 × 121 + 1)/4 = 91." },
    { q: "Which code is the d = 3 colour code?", a: "The Steane code." },
    { q: "What weight are the checks on a triangular hexagonal colour code?", a: "6 in the bulk and 4 on the boundary." },
    { q: "Which gates are transversal in 2D colour codes?", a: "All Clifford gates: H, S and CNOT." },
    { q: "Which colour-code dimension has a transversal T?", a: "Three-dimensional colour codes." },
    { q: "How many colours are needed for the faces?", a: "Three, with neighbouring faces different." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Dictionary: Steane code", href: "/dictionary/steane-code" },
    { label: "Dictionary: surface code", href: "/dictionary/surface-code" },
  ],
  sources: [
    { label: "H. Bombín and M. A. Martin-Delgado, “Topological quantum distillation”, arXiv:quant-ph/0605138 (DOI 10.1103/PhysRevLett.97.180501)", note: "Opened 13 Dec 2026. Introduces “color codes” on lattices where three links meet at each site and plaquettes are 3-colourable, implementing the Clifford group bitwise on the physical qubits (the phase gate needs suitable plaquette sizes).", href: "https://arxiv.org/abs/quant-ph/0605138" },
    { label: "A. Kubica, B. Yoshida and F. Pastawski, “Unfolding the color code”, arXiv:1503.02065 (DOI 10.1088/1367-2630/17/8/083026)", note: "Opened 13 Dec 2026. The d-dimensional colour code on a closed manifold is equivalent to multiple decoupled copies of the d-dimensional toric code, up to local unitaries and ancillas.", href: "https://arxiv.org/abs/1503.02065" },
    { label: "A. Kubica and M. E. Beverland, “Universal transversal gates with color codes: a simplified approach”, arXiv:1410.0069 (DOI 10.1103/PhysRevA.91.032330)", note: "Opened 13 Dec 2026. 3D colour codes have a transversal phase gate R₃ = diag(1, e^{iπ/4}) (the T gate) and transversal CNOT; with H by code switching, {H, CNOT, R₃} is universal without state distillation.", href: "https://arxiv.org/abs/1410.0069" },
    { label: "QuantumAtlas worked-example check", note: "Qubit and gate counts computed from the lattice formulas in NumPy on 9 December 2026." },
  ],
};
