import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const toricCode: DictionaryTerm = {
  slug: "toric-code",
  term: "Toric Code",
  shortDefinition: "Kitaev's topological code with qubits on the edges of a square lattice wrapped onto a torus; vertex (X) and plaquette (Z) checks of weight 4 protect two logical qubits whose logical operators are strings that wrap around the torus. It is the parent of the surface code.",
  category: "Error Correction",
  definition: "In 1997 Alexei Kitaev proposed storing quantum information not in particular qubits but in the global shape of a system. Put qubits on the edges of an L × L square grid and glue the opposite sides together, making a doughnut (torus). Each vertex gets a check that is X on its four edges; each square (plaquette) gets a check that is Z on its four edges. Errors show up as pairs of 'defects' (failed checks) at the ends of strings of flipped edges. A logical error requires a string of errors that wraps all the way around the torus, at least L edges long, so the code distance grows with the lattice size while every check stays local and of weight 4. The torus encodes two logical qubits, one for each independent way of wrapping around. Because a torus cannot be built on a flat chip, practical devices use the planar version with boundaries, the surface code, but the toric code remains the cleanest model for understanding topological protection, anyons and decoding.",
  technicalDefinition: "On an L × L periodic square lattice with n = 2L² edge qubits, the stabilizers are A_v = Π_{e∋v} X_e for each vertex and B_p = Π_{e∈∂p} Z_e for each plaquette. Each vertex check shares 0 or 2 edges with each plaquette check, so all commute. The product of all A_v and the product of all B_p are both the identity, so there are 2L² − 2 independent stabilizers and k = 2 logical qubits. Logical operators are non-contractible loops: Z̄₁, Z̄₂ are strings of Z along the two cycles of the lattice, X̄₁, X̄₂ are strings of X on the dual lattice; the code distance is L, giving [[2L², 2, L]]. Violated checks behave as anyons (e at vertices, m at plaquettes) created in pairs at the ends of error strings. Minimum-weight perfect matching on these defects is a standard decoder; the optimal threshold for independent bit-flip noise with perfect measurements is about 10.9% (Dennis et al., from the mapping to the random-bond Ising model). In 2D the code is not thermally stable: at any non-zero temperature, the memory time stops growing with L (Brown et al. review).",
  analogy: "Draw a loop on a doughnut. A loop that can shrink to a point is harmless, like a rubber band you can slide off. A loop that goes around the hole cannot be removed without cutting the doughnut. The toric code stores information in which of these unshrinkable loops are present, so small local damage cannot change it.",
  useCases: [
    "Theoretical model of topological quantum memory",
    "Teaching anyons, string operators and matching decoders",
    "Benchmark for decoders and threshold calculations",
    "Simulating topological order on quantum processors",
  ],
  relatedTerms: [
    { slug: "surface-code", term: "Surface Code" },
    { slug: "color-code", term: "Colour Code" },
    { slug: "topological-qubit", term: "Topological Qubit" },
    { slug: "decoder", term: "Decoder" },
    { slug: "code-distance", term: "Code Distance" },
    { slug: "css-code", term: "CSS Code" },
  ],
  misconceptions: [
    "The toric code is not what devices build. They build the planar surface code, which needs no periodic wiring.",
    "Topological protection is not absolute. Errors still happen; the code only makes logical errors require long strings, which become rare below threshold.",
    "The 2D toric code is not a self-correcting memory. Without active error correction, thermal noise destroys it in a time that does not grow with size.",
    "The two logical qubits are not stored in two particular places. Each is spread over the whole lattice.",
  ],
  comparison: [
    "Toric code versus surface code: the torus has no boundaries and stores 2 logical qubits in 2L² qubits; the planar surface code has rough and smooth boundaries and stores 1 in about d² data qubits.",
    "Toric code versus colour code: both are topological CSS codes; colour codes have transversal Cliffords but heavier checks.",
    "Toric code versus topological qubits (Majorana-based): the toric code is an error-correcting code run by active measurements; Majorana proposals aim for protection built into the hardware's physics.",
    "2D versus 4D toric code: in 4D, below a critical temperature, logical observables relax on times exponentially long in the system size (Alicki et al.); in 2D the memory lifetime stops growing with size (Brown et al. review).",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Proposed", value: "A. Kitaev, 1997 (arXiv preprint)" },
    { label: "Parameters", value: "[[2L², 2, L]]" },
    { label: "Checks", value: "Weight-4 vertex (X) and plaquette (Z)" },
    { label: "Independent checks", value: "2L² − 2 (two global dependencies)" },
  ],
  article: [
    {
      h: "Errors as strings, defects as endpoints",
      p: [
        "A single Z error on an edge violates the two vertex checks at its ends. A second Z error on an adjacent edge cancels one of those violations and moves it along: a chain of Z errors lights up only its two endpoints. The syndrome therefore shows where error strings end, not where they run. A decoder must guess how to pair up the lit-up vertices with short strings, which minimum-weight matching does efficiently.",
        "Guessing wrong is usually harmless. If the true error string and the correction string together form a closed loop that can be shrunk to a point, that loop is a product of plaquette or vertex checks and acts trivially. Only when the combined loop wraps around the torus does it become a logical operator. That needs at least L errors in a row, which is why the distance equals L and why logical errors become exponentially rare in L below threshold.",
      ],
      formula: [
        "A_v = Π_{e∋v} X_e,   B_p = Π_{e∈∂p} Z_e",
        "Π_v A_v = I,   Π_p B_p = I",
        "k = 2L² − (L² − 1) − (L² − 1) = 2",
        "d = L",
      ],
    },
    {
      h: "Toric code sizes",
      table: {
        head: ["L", "Qubits 2L²", "Independent X / Z checks", "Logical qubits", "Distance"],
        rows: [
          ["3", "18", "8 / 8", "2", "3"],
          ["4", "32", "15 / 15", "2", "4"],
          ["5", "50", "24 / 24", "2", "5"],
        ],
        caption: "Check ranks computed over GF(2) in NumPy; anticommutation between X and Z checks verified to be zero.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Counting logical qubits by rank",
      setup: "Build the vertex and plaquette check matrices for L = 3, 4 and 5 and compute their ranks over GF(2).",
      steps: [
        "L = 3: 9 vertex checks with rank 8, 9 plaquette checks with rank 8; k = 18 − 16 = 2",
        "L = 4: rank 15 each; k = 32 − 30 = 2",
        "L = 5: rank 24 each; k = 50 − 48 = 2",
        "Every X check commutes with every Z check (zero anticommuting pairs)",
      ],
      result: "The number of logical qubits does not grow with size: it is fixed by the topology of the torus (two independent holes to wrap around). Increasing L only increases the distance.",
    },
    {
      title: "How a logical error forms",
      setup: "On an L = 5 torus, Z errors occur on four consecutive horizontal edges in one row. What does the syndrome show, and what happens if a fifth error completes the row?",
      steps: [
        "Four errors: only the two vertices at the ends of the chain are violated",
        "The shortest correction connects them the short way round (1 edge) instead of the long way (4 edges)",
        "That correction plus the 4 errors forms a loop of 5 edges wrapping the torus: a logical Z error",
        "With five errors, the loop is complete, no checks are violated, and the logical error goes undetected",
      ],
      result: "Errors covering more than half the distance get 'corrected' the wrong way round. That is the toric version of a distance-L code correcting at most (L − 1)/2 errors.",
    },
    {
      title: "Qubits per logical qubit",
      setup: "Compare qubits per logical qubit for the toric code at L = 11 and the rotated planar surface code at d = 11 (data qubits only).",
      steps: [
        "Toric: 2 × 121 = 242 qubits for 2 logical qubits, 121 per logical",
        "Rotated surface code: 11² = 121 data qubits for 1 logical",
        "Same cost per logical qubit, but the surface code needs only a flat grid",
      ],
      result: "Dropping the torus costs nothing in qubits per logical qubit once the rotated layout is used. That is why the surface code, not the toric code, appears in hardware roadmaps.",
    },
    {
      title: "Matching on a small torus",
      setup: "On an L = 6 torus, the syndrome shows two violated vertices four steps apart along a row. What correction does minimum-weight matching choose?",
      steps: [
        "Distance one way: 4 edges; the other way round: 6 − 4 = 2 edges",
        "Matching picks the 2-edge path, the shorter way round the torus",
        "If the true error was the 4-edge string, the combined loop wraps the torus: logical failure",
      ],
      result: "On a torus 'shortest' must be measured with wrap-around. Decoders that ignore periodicity fail more often, which is a common bug in first toric-code simulations.",
    },
  ],
  practice: [
    { q: "How many qubits does an L × L toric code use?", a: "2L²." },
    { q: "How many logical qubits does it store?", a: "Two." },
    { q: "Why are there only 2L² − 2 independent checks?", a: "The products of all vertex checks and of all plaquette checks are both the identity." },
    { q: "What is the code distance?", a: "L." },
    { q: "What does a chain of Z errors light up?", a: "Only the vertex checks at its two endpoints." },
    { q: "Why is the surface code used instead in hardware?", a: "It is planar and needs no periodic wiring." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Dictionary: surface code", href: "/dictionary/surface-code" },
    { label: "Dictionary: decoder", href: "/dictionary/decoder" },
  ],
  sources: [
    { label: "A. Yu. Kitaev, “Fault-tolerant quantum computation by anyons”, arXiv:quant-ph/9707021 (DOI 10.1016/S0003-4916(02)00018-0)", note: "Opened 13 Dec 2026. Proposes a two-dimensional system with anyonic excitations as a fault-tolerant quantum computer, with gates by braiding and measurement by fusion.", href: "https://arxiv.org/abs/quant-ph/9707021" },
    { label: "E. Dennis, A. Kitaev, A. Landahl and J. Preskill, “Topological quantum memory”, arXiv:quant-ph/0110143", note: "Opened 13 Dec 2026. Section IV F: with perfect measurements the threshold is p_c = 0.1094 ± 0.0002, the critical point of the 2D random-bond Ising model on the Nishimori line; with faulty measurements p_c < 0.11.", href: "https://arxiv.org/abs/quant-ph/0110143" },
    { label: "B. J. Brown, D. Loss, J. K. Pachos, C. N. Self and J. R. Wootton, “Quantum memories at finite temperature”, arXiv:1411.6643 (Reviews of Modern Physics 88, 045005, 2016)", note: "Opened 13 Dec 2026. Section III.F.2: for the 2D toric code at finite temperature, the memory lifetime in the large-size limit no longer depends on system size.", href: "https://arxiv.org/abs/1411.6643" },
    { label: "R. Alicki, M. Horodecki, P. Horodecki and R. Horodecki, “On thermal stability of topological qubit in Kitaev's 4D model”, arXiv:0811.0033", note: "Opened 13 Dec 2026. Below a critical temperature, logical observables of the 4D toric code have relaxation times exponentially long in the system size.", href: "https://arxiv.org/abs/0811.0033" },
    { label: "QuantumAtlas worked-example check", note: "Check matrices, GF(2) ranks and commutation computed in NumPy on 9 December 2026." },
  ],
};
