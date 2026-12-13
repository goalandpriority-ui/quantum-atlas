import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const graphState: DictionaryTerm = {
  slug: "graph-state",
  term: "Graph State",
  shortDefinition: "A multi-qubit entangled state defined by a mathematical graph: each vertex is a qubit prepared in |+⟩ and each edge is a CZ gate; graph states include Bell, GHZ and cluster states and are a convenient language for stabilizer entanglement.",
  category: "Gates & Circuits",
  definition: "Draw any graph: dots connected by lines. Put a qubit in |+⟩ on every dot and apply a CZ along every line. The result is a graph state. This simple recipe captures a huge family of entangled states. Two vertices joined by an edge give a Bell pair (up to a Hadamard); a star graph gives a GHZ state; a grid gives a cluster state. The graph also tells you the state's stabilizers and its entanglement across any cut. Different graphs can describe states that are equivalent under single-qubit operations, related by a graph operation called local complementation. Graph states are used in measurement-based computing, quantum networks, error-correcting codes and multipartite entanglement theory.",
  technicalDefinition: "For a simple graph G = (V, E) with adjacency matrix Γ, |G⟩ = Π_{(a,b)∈E} CZ_ab |+⟩^{⊗n}. Equivalently, |G⟩ = 2^{−n/2} Σ_x (−1)^{x^T Γ_upper x}|x⟩, and |G⟩ is the unique state with K_a|G⟩ = |G⟩ for K_a = X_a Π_{b∈N(a)} Z_b. Every stabilizer state is equivalent to some graph state under local Clifford gates (Hein et al., 2006, Proposition 4). Two graph states are equivalent under local Clifford operations if and only if their graphs are related by a sequence of local complementations (complementing the subgraph induced on a vertex's neighbourhood). The entanglement entropy across a bipartition A|B equals the GF(2) rank of the off-diagonal block Γ_AB. There are 2^{n(n−1)/2} labelled graphs on n vertices.",
  analogy: "Think of a party where each guest (qubit) arrives alone and calm (|+⟩), and every handshake (edge) creates a lasting link. The guest list and the handshake pattern fully describe the party. Two different handshake patterns can still describe parties that feel the same once each guest rearranges their own outfit, which is local equivalence.",
  useCases: [
    "Resource states for measurement-based quantum computing",
    "Quantum networks and multi-party secret sharing",
    "Describing stabilizer codes and their encoders",
    "Photonic entanglement generation and fusion schemes",
  ],
  relatedTerms: [
    { slug: "cluster-state", term: "Cluster State" },
    { slug: "ghz-state", term: "GHZ State" },
    { slug: "controlled-z-gate", term: "Controlled-Z Gate (CZ)" },
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "bell-state", term: "Bell State" },
    { slug: "measurement-based-quantum-computing", term: "Measurement-Based Quantum Computing" },
  ],
  misconceptions: [
    "Different graphs do not always mean different entanglement. Graphs related by local complementation give states that differ only by single-qubit Clifford gates.",
    "Graph states are not all equally hard to simulate. All stabilizer states, graph states included, are efficiently simulable classically; their value is as resources, combined with non-stabilizer measurements.",
    "A graph state is not the same as a graph used in QAOA. QAOA problem graphs describe a cost function; graph-state graphs describe CZ edges.",
  ],
  comparison: [
    "Graph state versus cluster state: a cluster is a graph state on a regular lattice.",
    "Graph state versus GHZ state: GHZ is locally equivalent to the star graph (and to the complete graph).",
    "Graph state versus general stabilizer state: every stabilizer state is a graph state up to local Clifford gates.",
    "Graph states versus W states: W states are not stabilizer states and cannot be written as graph states, even up to local operations.",
    "Graph states versus Dicke states: Dicke states are permutation-symmetric and not stabilizer states; graph states are stabilizer states with symmetry only if the graph has it.",
    "Graph states versus tensor-network states: graph states have a fixed amplitude magnitude and only ±1 signs; matrix-product and PEPS states allow general amplitudes and include graph states as special cases.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Recipe", value: "|+⟩ on vertices, CZ on edges" },
    { label: "Stabilizers", value: "K_a = X_a Π_{b∈N(a)} Z_b" },
    { label: "Entropy across a cut", value: "rank_GF(2)(Γ_AB)" },
    { label: "Local equivalence", value: "Local complementation of the graph" },
  ],
  article: [
    {
      h: "Reading a graph state from its graph",
      p: [
        "The graph encodes everything. Each vertex gives a stabilizer generator: X on that vertex, Z on each neighbour. The amplitudes are all ±2^{−n/2}, with the sign given by the parity of edges inside the set of qubits that are 1. Entanglement across any cut is the rank (over bits) of the matrix of edges crossing the cut. For a star graph, any cut separating the centre from some leaves has rank 1, so every bipartition carries exactly 1 bit, the signature of a GHZ state.",
        "Local complementation is the key equivalence. Pick a vertex and toggle every edge between its neighbours. The new graph state differs from the old one only by single-qubit Clifford gates on that vertex and its neighbours. Starting from a three-vertex line and complementing at the middle vertex gives a triangle; both have 1 bit of entanglement for every single-qubit cut, and both are GHZ-equivalent.",
      ],
      formula: [
        "|G⟩ = Π_{(a,b)∈E} CZ_ab |+⟩^⊗n",
        "K_a = X_a Π_{b∈N(a)} Z_b",
        "S(A) = rank_GF(2)(Γ_AB)",
        "Number of labelled graphs on n vertices: 2^{n(n−1)/2}",
      ],
    },
    {
      h: "How many graphs?",
      table: {
        head: ["Vertices n", "Labelled graphs 2^{n(n−1)/2}"],
        rows: [
          ["3", "8"],
          ["4", "64"],
          ["5", "1,024"],
          ["10", "3.5 × 10¹³"],
        ],
        caption: "Most of these are locally equivalent to each other; the number of genuinely different entanglement classes is far smaller.",
      },
    },
  ],
  workedExamples: [
    {
      title: "A star graph is a GHZ state",
      setup: "Build the star graph on four qubits (centre 1, leaves 2, 3, 4), then apply Hadamards to the three leaves. Compare with the GHZ state (|0000⟩ + |1111⟩)/√2.",
      steps: [
        "Three CZ gates from the centre to each leaf on |+⟩^⊗4",
        "Apply H on qubits 2, 3, 4",
        "Fidelity with GHZ: 1.000",
      ],
      result: "GHZ states are star graph states up to local Hadamards. This is how many experiments prepare GHZ states: one qubit in |+⟩ and a fan of CZ (or CNOT) gates.",
    },
    {
      title: "Local complementation in action",
      setup: "Compare the 3-qubit line graph (1–2–3) and the triangle (1–2, 2–3, 1–3). Compute the entanglement entropy of each single qubit.",
      steps: [
        "Line: S = 1, 1, 1 bits for qubits 1, 2, 3",
        "Triangle: S = 1, 1, 1 bits",
        "Local complementation at vertex 2 of the line adds the edge 1–3, giving the triangle",
      ],
      result: "The two graphs look different but describe locally equivalent states. For three qubits, every connected graph state is GHZ-equivalent; differences between classes only appear from four qubits on.",
    },
    {
      title: "Stabilizers of a square",
      setup: "Four qubits on a square (1–2–3–4–1). Write the stabilizer generators and the entanglement across the cut {1, 2} | {3, 4}.",
      steps: [
        "K₁ = X₁Z₂Z₄, K₂ = Z₁X₂Z₃, K₃ = Z₂X₃Z₄, K₄ = Z₁Z₃X₄",
        "Edges crossing the cut: 2–3 and 4–1; the crossing matrix has rank 2",
        "Entanglement entropy across the cut: 2 bits",
      ],
      result: "The square carries two bits across a cut that a line graph (1–2–3–4) would cross with only one edge. Adding edges across a cut adds entanglement only when they are independent over GF(2).",
    },
    {
      title: "Graph-state amplitudes",
      setup: "For the 3-qubit line graph, find the amplitude sign of |111⟩ and |101⟩.",
      steps: [
        "Sign = (−1)^(number of edges with both ends equal to 1)",
        "|111⟩: edges 1–2 and 2–3 are both active, sign (+1)",
        "|101⟩: no edge has both ends 1, sign +1; |110⟩: edge 1–2 active, sign −1",
        "All amplitudes have magnitude 1/√8 = 0.354",
      ],
      result: "Graph states are uniform superpositions with signs set by a quadratic function of the bits. This structure is why they are stabilizer states and why measurement outcomes on them are easy to predict classically.",
    },
    {
      "title": "Telling the 4-qubit line from the star",
      "setup": "Compute the entanglement entropy of the three ways to split four qubits into pairs, for the line 1–2–3–4 and the star centred on 1.",
      "steps": [
        "Line: {1,2}|{3,4}: 1 bit; {1,3}|{2,4}: 2 bits; {1,4}|{2,3}: 2 bits",
        "Star: 1 bit for all three cuts",
        "Local operations cannot change entanglement entropy, so no single-qubit gates turn one into the other"
      ],
      "result": "With four qubits, graph states split into genuinely different classes: the star (GHZ-type) and the line (cluster-type). The line's 2-bit cuts are why linear and 2D clusters are useful for computation while GHZ states are mainly used for sensing and shared randomness."
    },
  ],
  practice: [
    { q: "What gate does each edge represent?", a: "A CZ." },
    { q: "Stabilizer for a vertex with neighbours 2 and 5?", a: "X on the vertex, Z on 2 and 5." },
    { q: "Which graph gives a GHZ state up to local gates?", a: "The star graph (or the complete graph)." },
    { q: "How many labelled graphs on 4 vertices?", a: "64." },
    { q: "Is a W state a graph state?", a: "No." },
    { q: "What operation relates locally equivalent graph states?", a: "Local complementation." },
    {"q": "Entropy of the line 1–2–3–4 across {1,3}|{2,4}?", "a": "2 bits."},
    {"q": "Can the 4-qubit star be turned into the 4-qubit line by single-qubit gates?", "a": "No; their pair-cut entropies differ."},
    {"q": "Sign of the |110⟩ amplitude in the 3-qubit line graph?", "a": "−1: edge 1–2 has both ends equal to 1."},
    {"q": "How many stabilizer generators does an n-vertex graph state have?", "a": "n, one per vertex."},
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Entanglement Visualizer", href: "/entanglement-visualizer" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: cluster state", href: "/dictionary/cluster-state" },
    { label: "Dictionary: W state", href: "/dictionary/w-state" },
  ],
  sources: [
    { label: "M. Hein, W. Dür, J. Eisert, R. Raussendorf, M. Van den Nest and H.-J. Briegel, “Entanglement in graph states and its applications”, arXiv:quant-ph/0602096 (2006)", note: "Opened 13 Dec 2026. Section 2.2.2: every stabilizer state is equivalent to a graph state under local Clifford gates (Proposition 4), and two graph states are local-Clifford equivalent exactly when their graphs are related by a sequence of local complementations (Proposition 5).", href: "https://arxiv.org/abs/quant-ph/0602096" },
    { label: "M. Hein, J. Eisert and H. J. Briegel, “Multi-party entanglement in graph states”, arXiv:quant-ph/0307130 (Physical Review A 69, 062311, 2004)", note: "Opened 13 Dec 2026. Graph states have qubits on vertices and Ising interactions on edges; bounds their entanglement with the Schmidt measure and gives rules for local Pauli measurements and local-unitary equivalence.", href: "https://arxiv.org/abs/quant-ph/0307130" },
    { label: "M. Van den Nest, J. Dehaene and B. De Moor, “Graphical description of the action of local Clifford transformations on graph states”, arXiv:quant-ph/0308151 (DOI 10.1103/PhysRevA.69.022316)", note: "Opened 13 Dec 2026. Translates local Clifford operations on graph states into rules on graphs; one basic rule, applied repeatedly, generates the whole local-Clifford orbit.", href: "https://arxiv.org/abs/quant-ph/0308151" },
    { label: "QuantumAtlas worked-example check", note: "Fidelities, entropies and amplitudes computed in NumPy on 9 December 2026." },
  ],
};
