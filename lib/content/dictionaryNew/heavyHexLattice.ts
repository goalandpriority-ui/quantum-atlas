import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const heavyHexLattice: DictionaryTerm = {
  slug: "heavy-hex-lattice",
  term: "Heavy-Hex Lattice",
  shortDefinition: "A qubit layout in which qubits sit on both the vertices and the edges of a hexagonal grid, so every qubit has only two or three neighbours. Proposed by IBM researchers for fixed-frequency superconducting qubits, it trades some extra qubits for far fewer frequency collisions, and runs a matching error-correcting code with the help of flag qubits.",
  category: "Hardware & Errors",
  definition: "On a superconducting chip, two-qubit gates usually act only between physically coupled neighbours, so the coupling graph matters. A square grid, where each qubit has four neighbours, is the natural home of the surface code. But each extra neighbour is another qubit whose frequency must stay clear of this one's. With fixed-frequency transmons, whose frequencies scatter during fabrication, too many neighbours means too many accidental near-coincidences: frequency collisions that spoil gates. The heavy-hex lattice reduces the number of neighbours. Start from a honeycomb of hexagons, put a qubit on every corner (three neighbours) and an extra qubit in the middle of every edge (two neighbours). On average each qubit has only 2.4 neighbours. Chamberland, Zhu, Yoder, Hertzberg and Cross at IBM designed an error-correcting code for this layout, the heavy hexagon code, and showed with simulations that it reduces frequency collisions substantially compared with a surface code on a square grid, at the cost of 10–20% more qubits.",
  technicalDefinition: "Chamberland et al. (arXiv:1907.09528) define the heavy hexagon code as a subsystem code, a hybrid of the surface and Bacon–Shor codes, on a hexagonal lattice with qubits on vertices and edges: about 60% of qubits have degree 2 and the rest degree 3, for an average degree of 12/5. A distance-d code has parameters [[d², 1, d]] and uses (d+1)/2·(d−1) syndrome qubits and d(d−1) flag qubits, (5d² − 2d − 1)/2 qubits in total. Gauge generators are weight-two Z-type and weight-four X-type in the bulk; products of the Z gauge generators give surface-code-type weight-four Z stabilisers and the X stabilisers are Bacon–Shor-type strips. Flag qubits and a modified minimum-weight perfect-matching decoder allow correction up to the full distance despite the low connectivity. Simulations give a threshold of about 0.45% for X errors; Z errors are handled Bacon–Shor style with no threshold, though logical Z error rates stayed low for the distances studied.",
  analogy: "Seating guests at round tables so that no two people with the same name sit next to each other. With four neighbours per seat you need many different names to avoid clashes; with only two or three neighbours a handful of names suffices. The heavy-hex layout is a seating plan with fewer neighbours, so fewer clashes, at the price of a few extra seats.",
  useCases: [
    "Laying out fixed-frequency transmon processors driven by cross-resonance gates",
    "Running the heavy hexagon subsystem code with flag qubits for error correction",
    "Reducing the fabrication precision needed to avoid frequency collisions",
    "Comparing qubit counts and thresholds against the rotated surface code on a square grid",
  ],
  relatedTerms: [
    { slug: "surface-code", term: "Surface Code" },
    { slug: "flag-qubit", term: "Flag Qubit" },
    { slug: "frequency-collision", term: "Frequency Collision" },
    { slug: "qubit-connectivity", term: "Qubit Connectivity" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
    { slug: "crosstalk", term: "Crosstalk" },
    { slug: "threshold-theorem", term: "Threshold Theorem" },
    { slug: "qubit-calibration", term: "Qubit Calibration" },
  ],
  misconceptions: [
    "Low connectivity does not automatically cut the code distance. Chamberland et al. note that this would be the naive expectation; flag qubits and their modified decoder recover correction up to the full distance.",
    "The heavy hexagon code is not just the surface code on a different grid. It is a subsystem code mixing surface-code and Bacon–Shor features; the heavy square code in the same paper is the surface code mapped onto a heavy square lattice.",
    "Fewer neighbours is not free. Each degree-4 vertex is replaced by extra ancilla qubits, so a heavy-hex implementation needs 10–20% more qubits than a rotated surface code of the same distance.",
    "Heavy-hex does not remove the need for calibration. It lowers the chance of frequency collisions for a given fabrication spread, but individual qubits still need tuning and checking.",
  ],
  comparison: [
    "Heavy hexagon vs rotated surface code: average degree 2.4 vs 4; 10–20% more qubits; about an order of magnitude fewer frequency collisions at the same fabrication spread; X-error threshold ~0.45% vs ~0.67% (Chamberland et al.).",
    "Heavy hexagon vs heavy square code: both use flag qubits on low-degree graphs; the heavy square code has a threshold of about 0.3% for both X and Z errors, the heavy hexagon about 0.45% for X errors only.",
    "Frequencies needed: a degree-4 surface-code layout needs at least five distinct frequencies to avoid collisions; the heavy hexagon layout needs three in the bulk (Chamberland et al.).",
    "Cross-resonance vs other gate schemes: Chamberland et al. optimise their codes for cross-resonance gates, but state that the low-degree property mitigates frequency collisions and crosstalk across architectures that also include controlled-phase gates and tunable couplers.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Degree", value: "~60% of qubits degree 2, rest degree 3; average 12/5 = 2.4" },
    { label: "Code parameters", value: "[[d², 1, d]], total qubits (5d² − 2d − 1)/2" },
    { label: "Qubit count", value: "19 at d = 3; 57 at d = 5" },
    { label: "Threshold (simulated)", value: "~0.45% for X errors (surface code ~0.67%)" },
    { label: "Frequency collisions", value: "~10× fewer than rotated surface code; tolerates ~2× the fabrication spread" },
  ],
  article: [
    {
      h: "Why connectivity causes frequency collisions",
      p: [
        "Chamberland et al. start from a hardware constraint. With the cross-resonance interaction used to drive two-qubit gates between fixed-frequency transmons, the frequencies of a control qubit and its targets must stay inside a window: close enough for a reasonable gate rate, but avoiding several forbidden coincidences between transition frequencies of neighbours. The more neighbours a qubit has, the more such conditions must hold at once. A degree-4 square lattice needs at least five distinct frequencies to avoid all collisions.",
        "Fabrication does not hit frequencies exactly. The paper characterises the spread by σ_f, the standard deviation of transmon frequencies. For typical devices with f₀₁ ~ 5 GHz and anharmonicity of about −330 to −340 MHz, keeping σ_f below 50 MHz already needs device parameters controlled to better than 1%. A layout that tolerates a larger σ_f is therefore easier to build.",
      ],
    },
    {
      h: "The lattice and its code",
      p: [
        "A degree-4 vertex can always be split into two degree-3 vertices by adding an ancilla. Applying this idea produces lattices with qubits on both vertices and edges, which Chamberland et al. call heavy hexagon and heavy square. In the heavy hexagon lattice about 60% of qubits have degree 2 and the rest degree 3, for an average degree of 12/5.",
        "Data qubits sit on an effective square grid with d along each row and column, so the code stores one logical qubit in d² data qubits. The remaining qubits are syndrome-measurement ancillas and flag qubits: (d+1)/2·(d−1) of the first and d(d−1) of the second. In the bulk only three distinct frequencies are needed. The gauge group contains weight-two Z-type and weight-four X-type generators; the Z-type stabilisers are surface-code plaquettes obtained as products of two weight-two gauge measurements, and the X-type stabilisers are Bacon–Shor strips.",
      ],
      formula: [
        "[[n, k, d]] = [[d², 1, d]]",
        "Total qubits = d² + (d+1)(d−1)/2 + d(d−1) = (5d² − 2d − 1)/2",
      ],
      table: {
        head: ["d", "Data", "Syndrome", "Flag", "Heavy hexagon total", "Rotated surface code (2d² − 1)", "Extra"],
        rows: [
          ["3", "9", "4", "6", "19", "17", "+12%"],
          ["5", "25", "12", "20", "57", "49", "+16%"],
          ["7", "49", "24", "42", "115", "97", "+19%"],
          ["9", "81", "40", "72", "193", "161", "+20%"],
          ["11", "121", "60", "110", "291", "241", "+21%"],
        ],
        caption: "Heavy hexagon counts from Chamberland et al.'s formulas (19 and 57 qubits at d = 3 and 5 match their Fig. 11 legend); the rotated surface code count 2d² − 1 and the percentages are QuantumAtlas calculations.",
      },
    },
    {
      h: "Flag qubits and the threshold",
      p: [
        "Measuring a weight-four check through intermediate ancillas can let one fault spread into a two-qubit error, which on its own would reduce the effective distance. Chamberland et al. place flag qubits that detect such spreading and modify minimum-weight perfect-matching decoding to use the flag outcomes, keeping the full distance while respecting the limited connectivity. Their simulations give a threshold of about 0.3% for the heavy square code for both X and Z errors, and about 0.45% for X errors in the heavy hexagon code, close to the surface-code value of about 0.67%. Because the heavy hexagon code treats Z errors with a Bacon–Shor-type structure, it has no threshold for them, although logical Z error rates stayed low for the distances studied.",
        "Their Monte Carlo study of collisions, using at least 10³ random devices per point, found that achieving fewer than one average collision is only possible for σ_f below about 30 MHz in any case, but that the rotated surface code shows roughly an order of magnitude more collisions than the heavy hexagon or heavy square codes at the same σ_f and distance, and needs qubits prepared about twice as precisely.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Deriving the average degree of 12/5",
      setup: "Count qubits and their degrees per hexagon in an infinite heavy-hex lattice.",
      steps: [
        "A hexagon has 6 corners, each shared by 3 hexagons: 6/3 = 2 corner qubits per hexagon, each of degree 3.",
        "It has 6 edges, each shared by 2 hexagons: 6/2 = 3 edge qubits per hexagon, each of degree 2.",
        "Average degree = (2 × 3 + 3 × 2)/(2 + 3) = 12/5 = 2.4.",
        "Fraction of degree-2 qubits = 3/5 = 60%.",
      ],
      result: "Both the 12/5 average and the 'about 60%' degree-2 fraction quoted by Chamberland et al. follow from this counting. QuantumAtlas derivation.",
    },
    {
      title: "Qubit overhead against the rotated surface code",
      setup: "Compare (5d² − 2d − 1)/2 with 2d² − 1 for d = 3, 5, 7, 9, 11.",
      steps: [
        "d = 3: 19 vs 17 (+11.8%).",
        "d = 5: 57 vs 49 (+16.3%).",
        "d = 7: 115 vs 97 (+18.6%).",
        "d = 9: 193 vs 161 (+19.9%).",
        "d = 11: 291 vs 241 (+20.7%). For large d the ratio tends to (5/2)/2 = 1.25.",
      ],
      result: "For the small distances Chamberland et al. studied, the overhead is the 10–20% they quote; for very large distances it approaches 25%. QuantumAtlas calculation (the rotated surface code count of 2d² − 1 is our assumption of d² data plus d² − 1 measure qubits).",
    },
  ],
  practice: [
    { q: "How many qubits does a distance-7 heavy hexagon code use?", a: "(5 × 49 − 14 − 1)/2 = 115." },
    { q: "Why does a degree-4 lattice need more distinct qubit frequencies?", a: "Each control qubit must avoid frequency collisions with all its neighbours; with four neighbours at least five distinct frequencies are needed, versus three in the bulk of the heavy hexagon layout." },
    { q: "What job do flag qubits do in the heavy hexagon code?", a: "They detect when a single fault during a weight-four measurement spreads into a higher-weight error, so the decoder can correct up to the full distance." },
    { q: "Give the simulated thresholds for the heavy square and heavy hexagon codes.", a: "About 0.3% for both X and Z errors (heavy square); about 0.45% for X errors (heavy hexagon)." },
    { q: "What does σ_f measure, and why does it matter here?", a: "The standard deviation of fabricated transmon frequencies; the lower-degree lattice tolerates a larger σ_f before collisions appear." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Transmon Lab", href: "/transmon-lab" },
  ],
  sources: [
    { label: "C. Chamberland, G. Zhu, T. J. Yoder, J. B. Hertzberg, A. W. Cross, “Topological and subsystem codes on low-degree graphs with flag qubits”, arXiv:1907.09528", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the lattice definition, degree statistics, code parameters and qubit counts, gauge and stabiliser structure, thresholds, frequency-collision conditions and the σ_f Monte Carlo comparison. Authors' affiliation: IBM T. J. Watson Research Center.", href: "https://arxiv.org/abs/1907.09528" },
    { label: "QuantumAtlas calculation", note: "Average degree, qubit counts for d = 3–11 and overhead percentages computed with NumPy on 9 December 2026." },
  ],
};
