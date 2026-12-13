import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const clusterState: DictionaryTerm = {
  slug: "cluster-state",
  term: "Cluster State",
  shortDefinition: "A highly entangled multi-qubit state made by preparing qubits in |+⟩ on a lattice and applying CZ between every pair of neighbours; a 2D cluster state is a universal resource for measurement-based quantum computing.",
  category: "Gates & Circuits",
  definition: "A cluster state is a graph state whose graph is a regular lattice: a line, a square grid or a 3D cubic lattice. It is easy to describe and to make in principle. Put every qubit in |+⟩ and apply a CZ gate along every edge. Since all CZ gates commute, they can be applied in any order, even all at once. The result is entangled in a robust way: measuring one qubit in the Z basis cuts it out of the lattice but leaves the rest still entangled. Briegel and Raussendorf introduced cluster states in 2001 and showed that the 2D version, combined with single-qubit measurements, can run any quantum computation. 3D cluster states additionally support topological error correction. Cluster states have been made on several platforms; in continuous-variable optics, a time-multiplexed two-dimensional cluster state supporting about 5,000 operation steps on 5 inputs was reported in 2019 (Asavanant et al.).",
  technicalDefinition: "For a lattice graph G = (V, E), |C⟩ = Π_{(a,b)∈E} CZ_ab |+⟩^{⊗|V|}. It is the unique joint +1 eigenstate of the stabilizers K_a = X_a Π_{b∈N(a)} Z_b for every vertex a, where N(a) is the set of neighbours. For a bipartition A|B, the entanglement entropy equals the rank over GF(2) of the adjacency submatrix connecting A and B, so it is at most the number of edges cut. A 1D cluster has entropy 1 bit across any single cut in the middle and is efficiently simulable as a matrix-product state; 2D clusters have entropy growing with the boundary length and are universal for MBQC. Measuring a qubit in Z removes it (up to local Z corrections on its neighbours); measuring in Y or X changes the graph by local complementation-type rules.",
  analogy: "Picture a fishing net where every knot is a qubit and every string is a CZ bond. Cutting one knot (a Z measurement) leaves a hole but the net still holds together. Pulling on the net in clever ways at chosen knots (measurements at chosen angles) is how a computation is done.",
  useCases: [
    "Resource state for measurement-based quantum computing",
    "Photonic and continuous-variable quantum computing architectures",
    "Topological fault tolerance with 3D cluster states",
    "Benchmarking multi-qubit entanglement on hardware",
  ],
  relatedTerms: [
    { slug: "graph-state", term: "Graph State" },
    { slug: "measurement-based-quantum-computing", term: "Measurement-Based Quantum Computing" },
    { slug: "controlled-z-gate", term: "Controlled-Z Gate (CZ)" },
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "ghz-state", term: "GHZ State" },
    { slug: "entanglement-entropy", term: "Entanglement Entropy" },
  ],
  misconceptions: [
    "A cluster state is not a GHZ state. Losing or measuring one qubit of a GHZ state destroys all its entanglement; a cluster state keeps most of it.",
    "A 1D cluster is not enough for universal MBQC. It supports single-qubit gates only and is classically simulable; a 2D lattice is needed.",
    "The order of CZ gates does not matter. They all commute.",
  ],
  comparison: [
    "Cluster versus graph state: a cluster state is a graph state on a lattice; graph states allow arbitrary graphs.",
    "Cluster versus GHZ state: both are stabilizer states; GHZ is fragile to loss of one qubit, the cluster is robust.",
    "1D versus 2D versus 3D clusters: 1D gives single-qubit gates, 2D gives universality, 3D gives fault tolerance via topological codes.",
    "Qubit versus continuous-variable clusters: CV clusters are made from squeezed light modes and beam splitters; finite squeezing limits their quality.",
    "1D versus 2D clusters: 1D clusters can only implement single-qubit gates; 2D clusters are universal resources.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Recipe", value: "|+⟩ on every site, CZ on every edge" },
    { label: "Stabilizers", value: "K_a = X_a Π_{neighbours} Z_b" },
    { label: "Universal", value: "2D cluster + single-qubit measurements" },
    { label: "Introduced", value: "H. J. Briegel and R. Raussendorf, 2001" },
  ],
  article: [
    {
      h: "Stabilizers and entanglement",
      p: [
        "Every qubit a in a cluster state has a stabilizer K_a = X_a times Z on each neighbour. Before the CZs, each qubit is stabilised by X alone. Each CZ conjugates X on one end into X times Z on the other, so after all edges are applied, each X has picked up a Z from every neighbour. Checking that all K_a have expectation +1 is the standard way to verify a cluster state in simulations and experiments.",
        "Entanglement across a cut is set by how many independent edges the cut crosses. In a 3 × 3 grid, cutting off the top row crosses three vertical edges and gives 3 bits of entanglement entropy; cutting off the centre qubit gives 1 bit, even though it has four edges, because a single qubit can hold at most 1 bit. This growth with the boundary in 2D is what makes the state hard to simulate classically and useful for computation.",
      ],
      formula: [
        "|C⟩ = Π_{(a,b)∈E} CZ_ab |+⟩^⊗N",
        "K_a = X_a Π_{b∈N(a)} Z_b,   K_a|C⟩ = |C⟩",
        "S(A) = rank_GF(2)(Γ_AB) ≤ number of cut edges",
      ],
    },
    {
      h: "Entanglement in a 3 × 3 cluster (computed)",
      table: {
        head: ["Subsystem", "Edges cut", "Entanglement entropy (bits)"],
        rows: [
          ["Top row (3 qubits)", "3", "3"],
          ["Left column (3 qubits)", "3", "3"],
          ["Centre qubit", "4", "1"],
          ["Corner qubit", "2", "1"],
        ],
        caption: "12 edges in total; entropies from the Schmidt decomposition of the 512-amplitude state.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking a 4-qubit linear cluster",
      setup: "Prepare |+⟩^⊗4 and apply CZ on 1–2, 2–3, 3–4. Check the stabilizers.",
      steps: [
        "Expected: X₁Z₂, Z₁X₂Z₃, Z₂X₃Z₄, Z₃X₄",
        "Numerical expectation values: +1, +1, +1, +1",
      ],
      result: "Four independent stabilizers on four qubits fix the state uniquely. Measuring them (in two settings, X on odd sites and Z on even, then the reverse) is an efficient experimental check.",
    },
    {
      title: "Entanglement of a 3 × 3 grid",
      setup: "Build the 3 × 3 cluster (12 CZ gates) and compute the entanglement entropy of the top row and of the centre qubit.",
      steps: [
        "Top row versus the rest: 3 bits (three vertical edges cut, all independent)",
        "Centre qubit versus the rest: 1 bit (four edges cut, but a qubit holds at most 1 bit)",
      ],
      result: "Entropy tracks the number of independent bonds across the cut. In an L × L cluster, cutting the lattice in half gives L bits, which grows with size, unlike a 1D chain where it stays at 1 bit.",
    },
    {
      title: "How gate errors limit cluster size",
      setup: "Build a 10 × 10 cluster with CZ gates of fidelity 0.99, assuming errors simply multiply. Estimate the overall fidelity.",
      steps: [
        "Edges in an L × L grid: 2L(L − 1) = 180",
        "Fidelity ≈ 0.99¹⁸⁰ = 0.164",
      ],
      result: "With 1% gate error, a 100-qubit 2D cluster retains only about 16% fidelity overall. Large cluster states therefore need either very good gates or error correction built into the cluster itself (3D topological clusters).",
    },
    {
      title: "Cutting a qubit out",
      setup: "In a linear cluster 1–2–3, qubit 2 is measured in the Z basis with outcome 0. What remains?",
      steps: [
        "A Z measurement removes qubit 2 and its edges",
        "Qubits 1 and 3 are left in |+⟩ each (for outcome 1, with a Z correction on each)",
        "In a 2D lattice, the same operation simply punches a hole and the rest stays connected",
      ],
      result: "Z measurements are how MBQC carves the computation's wires out of a uniform lattice. The robustness of the remaining entanglement is what makes the cluster a flexible resource.",
    },
    {
      "title": "Linear clusters carry one bit across any cut",
      "setup": "For a 6-qubit linear cluster, compute the entanglement entropy across the middle cut {1, 2, 3} | {4, 5, 6}, and compare with a 3D cluster's edge count.",
      "steps": [
        "Only one edge (3–4) crosses the middle cut, so the GF(2) rank is 1: S = 1 bit (NumPy agrees)",
        "This holds for any length: a 1D cluster never carries more than 1 bit across a cut",
        "An L × L × L 3D cluster has 3L²(L − 1) edges; L = 10 gives 2,700 CZ gates"
      ],
      "result": "One bit across every cut is why 1D clusters are efficiently simulable and cannot support universal MBQC. Two-dimensional clusters carry entanglement proportional to the cut length, and 3D clusters are used for fault-tolerant MBQC."
    },
  ],
  practice: [
    { q: "What two ingredients make a cluster state?", a: "Qubits in |+⟩ and CZ gates on every lattice edge." },
    { q: "Stabilizer of an end qubit of a linear cluster?", a: "X on it and Z on its single neighbour." },
    { q: "Does the order of CZ gates matter?", a: "No; they commute." },
    { q: "Entropy across a middle cut of a long 1D cluster?", a: "1 bit." },
    { q: "Number of edges in a 5 × 5 square cluster?", a: "40." },
    { q: "What does a Z measurement do to a cluster qubit?", a: "Removes it from the graph, with local Z corrections." },
    {"q": "Entanglement across any cut of a 1D cluster?", "a": "1 bit."},
    {"q": "Edges in a 4 × 4 × 4 3D cluster?", "a": "3 × 16 × 3 = 144."},
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Entanglement Visualizer", href: "/entanglement-visualizer" },
    { label: "Dictionary: graph state", href: "/dictionary/graph-state" },
    { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
  ],
  sources: [
    { label: "H. J. Briegel and R. Raussendorf, “Persistent entanglement in arrays of interacting particles”, arXiv:quant-ph/0004051 (Physical Review Letters 86, 910, 2001)", note: "Opened 13 Dec 2026. Introduces the states produced in qubit arrays by Ising-type interactions (cluster states): they have high Schmidt measure, and about N/2 qubits must be measured to disentangle them.", href: "https://arxiv.org/abs/quant-ph/0004051" },
    { label: "R. Raussendorf, J. Harrington and K. Goyal, “A fault-tolerant one-way quantum computer”, arXiv:quant-ph/0510135 (Annals of Physics, DOI 10.1016/j.aop.2006.01.012)", note: "Opened 13 Dec 2026. A fault-tolerant scheme on a 3D cluster state with an error threshold of 1.4% for local depolarizing error, and 0.11% per source when preparation, gate, storage and measurement errors are all included.", href: "https://arxiv.org/abs/quant-ph/0510135" },
    { label: "W. Asavanant, Y. Shiozawa, S. Yokoyama et al., “Generation of time-domain-multiplexed two-dimensional cluster state”, arXiv:1903.03918 (Science 366, 373, 2019)", note: "Opened 13 Dec 2026. Builds a two-dimensional continuous-variable cluster state of optical modes by time-domain multiplexing, supporting about 5,000 operation steps on 5 inputs.", href: "https://arxiv.org/abs/1903.03918" },
    { label: "M. Hein, J. Eisert and H. J. Briegel, “Multi-party entanglement in graph states”, arXiv:quant-ph/0307130 (Physical Review A 69, 062311, 2004)", note: "Opened 13 Dec 2026. Graph states have qubits on vertices and Ising interactions on edges; bounds their entanglement with the Schmidt measure and gives rules for local Pauli measurements and local-unitary equivalence.", href: "https://arxiv.org/abs/quant-ph/0307130" },
    { label: "QuantumAtlas worked-example check", note: "Stabilizers and entropies computed in NumPy on 9 December 2026." },
  ],
};
