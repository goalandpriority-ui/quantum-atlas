import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy and SciPy on 9 Dec 2026.
export const matrixProductState: DictionaryTerm = {
  slug: "matrix-product-state",
  term: "Matrix Product State (MPS)",
  shortDefinition: "A way of writing an n-qubit state as a chain of small matrices, one per qubit, whose product gives each amplitude. The matrix size χ (bond dimension) bounds the entanglement across every cut, so weakly entangled states need only about 2χ²n numbers instead of 2ⁿ. Vidal used this in 2003 to show that quantum computations with little entanglement can be simulated efficiently.",
  category: "Math Foundations",
  definition: "A general state of n qubits needs 2ⁿ complex amplitudes c_{i₁…iₙ}. A matrix product state writes each amplitude as a product of matrices, one for each qubit, chosen according to that qubit's value: c_{i₁…iₙ} = A₁^{i₁} A₂^{i₂} ⋯ Aₙ^{iₙ}. If the matrices are at most χ × χ, the whole state is described by about 2χ²n numbers, linear in n. The catch is that χ limits entanglement. Cutting the chain between qubits l and l+1, the Schmidt rank across that cut cannot exceed χ, so the entanglement entropy is at most log₂ χ. Product states need χ = 1; GHZ and W states need χ = 2 for any n; a random state needs χ up to 2^{n/2}. Vidal showed in 2003 that a pure-state quantum computation can be simulated with resources linear in n and exponential in the entanglement, so an exponential quantum speed-up requires entanglement that grows with the problem size. In condensed-matter physics, MPS underlie the density-matrix renormalisation group (DMRG), which Schollwöck's review describes as extremely accurate for one-dimensional systems because their ground states obey an area law, and much harder in two dimensions, where the needed χ grows exponentially with width.",
  technicalDefinition: "Vidal's form writes |Ψ⟩ = Σ Γ^{[1]i₁}_{α₁} λ^{[1]}_{α₁} Γ^{[2]i₂}_{α₁α₂} λ^{[2]}_{α₂} ⋯ Γ^{[n]iₙ}_{αₙ₋₁} |i₁…iₙ⟩, where the λ^{[l]} are the Schmidt coefficients of the cut [1…l]:[l+1…n] and each α runs to at most χ = max over cuts of the Schmidt rank. This uses about (2χ² + χ)n parameters. A single-qubit gate updates one Γ in O(χ²); a two-qubit gate on neighbours updates two Γs and one λ in O(χ³) operations, after which an SVD may increase the bond dimension, and keeping only the χ largest singular values truncates the state with error equal to the discarded weight Σ_{α>χ} λ_α². Equivalently (Schollwöck), any state can be written with left-normalised matrices obtained by successive SVDs, with dimensions growing as 1 × d, d × d², … until capped at D. For gapped 1D ground states, area laws keep the entanglement entropy bounded as the chain grows, so D stays modest; in 2D the entropy of a cut grows with its length L and D ∼ 2^L.",
  analogy: "Passing a message down a line of people, each allowed to whisper only χ different words to the next. If χ is large enough, any message gets through. If the message is simple (little entanglement), a small χ suffices. The size of the whisper vocabulary is the bond dimension.",
  useCases: [
    "Simulating weakly entangled quantum circuits, for example shallow 1D circuits, with many qubits",
    "Finding ground states of 1D spin chains with DMRG",
    "Simulating time evolution of 1D systems while entanglement stays small (TEBD)",
    "Compressing quantum states for analysis and for some quantum machine-learning models",
  ],
  relatedTerms: [
    { slug: "schmidt-decomposition", term: "Schmidt Decomposition" },
    { slug: "entanglement-entropy", term: "Entanglement Entropy" },
    { slug: "tensor-network-simulator", term: "Tensor-Network Simulator" },
    { slug: "state-vector-simulator", term: "State-Vector Simulator" },
    { slug: "ghz-state", term: "GHZ State" },
    { slug: "von-neumann-entropy", term: "Von Neumann Entropy" },
    { slug: "tensor-product", term: "Tensor Product" },
  ],
  misconceptions: [
    "A large amount of entanglement in the everyday sense does not always mean a large bond dimension. The n-qubit GHZ state is maximally 'cat-like' but has χ = 2 for every n.",
    "MPS are not restricted to 1D physics in principle; any state can be written as an MPS. What fails in 2D is efficiency, because the required bond dimension grows exponentially with the system's width.",
    "Truncating to bond dimension χ does not change a state slightly in every case. For a random 16-qubit state, keeping χ = 16 at the middle cut discards 79% of the norm in our test.",
    "The bond dimension is not a property of the state alone. Vidal notes the decomposition depends on how qubits are ordered along the chain.",
  ],
  comparison: [
    "MPS vs full state vector: about 2χ²n numbers versus 2ⁿ; for χ = 16 and n = 100, 52,800 parameters by Vidal's count versus 1.3 × 10³⁰ amplitudes.",
    "MPS vs general tensor-network contraction: MPS fix a chain shape and track the whole state; circuit contraction can use any network shape but usually computes one amplitude at a time.",
    "MPS vs stabilizer states: stabilizer states can have huge entanglement but special structure; MPS can be any state but need low entanglement.",
    "MPS in 1D vs 2D lattices: Schollwöck notes that DMRG on 2D lattices reaches only small clusters or stripes because resources grow exponentially with width; his review stays in 1D.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Parameters", value: "About (2χ² + χ)n (Vidal 2003)" },
    { label: "Two-qubit gate cost", value: "O(χ³) basic operations (Vidal 2003)" },
    { label: "Entanglement bound", value: "Entropy of any cut ≤ log₂ χ" },
    { label: "Exact bond dimensions", value: "Product state 1; GHZ and W states 2; random state up to 2^{n/2}" },
    { label: "1D vs 2D", value: "Gapped 1D ground states: bounded entropy; 2D: D ∼ 2^L (Schollwöck)" },
  ],
  article: [
    {
      h: "Bond dimension from successive SVDs",
      p: [
        "Reshape an n-qubit state into a 2^l × 2^{n−l} matrix and take its singular-value decomposition. The number of non-zero singular values is the Schmidt rank across the cut after qubit l. Doing this at every cut gives the bond dimensions an exact MPS needs.",
        "Our NumPy check on 10 qubits: the GHZ state (|0…0⟩ + |1…1⟩)/√2 has rank 2 at all nine cuts, and so does the W state (equal superposition of single excitations). A random state has ranks 2, 4, 8, 16, 32, 16, 8, 4, 2, the maximum possible, 2^{min(l, n−l)}. That is why random states cannot be compressed this way, and why highly structured states can.",
        "With bond dimension χ, Vidal counts about (2χ² + χ)n parameters, linear in n. For n = 100 that is 1,000 numbers at χ = 2, 52,800 at χ = 16 and about 13 million at χ = 256, all far below 2¹⁰⁰.",
      ],
      formula: [
        "c_{i₁…iₙ} = A₁^{i₁} A₂^{i₂} ⋯ Aₙ^{iₙ}",
        "Parameters ≈ (2χ² + χ) n",
        "S(cut) ≤ log₂ χ",
      ],
    },
    {
      h: "Why ground states compress",
      p: [
        "Schollwöck's review explains the success of DMRG through area laws: for ground states of gapped, short-range Hamiltonians, the entanglement entropy of a region grows with its boundary, not its volume. In one dimension the boundary is a point, so the entropy stays bounded as the chain grows, and the needed matrix dimension stops growing. At critical points in 1D the entropy grows logarithmically, which still allows chains of order a thousand sites. In two dimensions the boundary grows with the width L, giving D ∼ 2^L, which is why DMRG reaches only small 2D clusters or narrow stripes.",
        "We tested this on the transverse-field Ising chain H = −Σ Z_iZ_{i+1} − g Σ X_i with 16 qubits, using SciPy to find the exact ground state, then looking at the singular values at the middle cut. The 'discarded weight' is the norm lost by keeping only the χ largest.",
        "In the ordered phase (g = 0.5) the finite-chain ground state is close to a GHZ-like cat state, so the middle-cut entropy is about 1 bit, yet the singular values decay fast. At the critical point g = 1 the entropy is 0.61 bits but the decay is slower. Either way χ = 16 reproduces the cut essentially exactly, while a random 16-qubit state loses 79% of its norm at the same χ.",
      ],
      table: {
        head: ["State (16 qubits, middle cut)", "χ = 2", "χ = 4", "χ = 8", "χ = 16"],
        rows: [
          ["Ising ground state, g = 0.5", "3.2 × 10⁻⁴", "1.0 × 10⁻⁷", "3.0 × 10⁻¹¹", "< 10⁻¹⁴"],
          ["Ising ground state, g = 1 (critical)", "1.8 × 10⁻³", "5.4 × 10⁻⁶", "2.1 × 10⁻⁹", "< 10⁻¹⁴"],
          ["Random state", "—", "—", "—", "0.79"],
        ],
        caption: "Discarded weight 1 − Σ_{α≤χ} λ_α². QuantumAtlas calculation with SciPy's sparse eigensolver, 9 December 2026.",
      },
    },
    {
      h: "Simulating circuits with MPS",
      p: [
        "Vidal's 2003 paper turns this into a statement about quantum computing. A computation starting from |0…0⟩ and applying poly(n) one- and two-qubit gates can be tracked as an MPS: a one-qubit gate touches one tensor; a two-qubit gate on neighbouring qubits needs O(χ³) operations and an SVD. If the maximal Schmidt rank χ stays bounded by a polynomial in n throughout, the whole computation is classically simulable with polynomial resources.",
        "He concludes that a pure-state computation can give an exponential speed-up only if entanglement grows with n, and he defines E_χ = log₂ χ as the relevant measure. This does not say entanglement is sufficient for speed-up; stabilizer circuits are highly entangled and still easy to simulate.",
        "In practice, MPS simulators truncate to a maximum χ and report the discarded weight, which gives an estimate of the error in the simulated state. This works well for shallow or 1D circuits and fails for deep random circuits, where entanglement saturates.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "MPS of a three-qubit GHZ state by hand",
      setup: "QuantumAtlas calculation for (|000⟩ + |111⟩)/√2 with 2 × 2 matrices.",
      steps: [
        "Choose A₁⁰ = (1, 0), A₁¹ = (0, 1) as 1 × 2 rows.",
        "Middle: A₂⁰ = diag(1, 0), A₂¹ = diag(0, 1).",
        "Last: A₃⁰ = (1, 0)ᵀ and A₃¹ = (0, 1)ᵀ as 2 × 1 columns, with an overall factor 1/√2 for normalisation.",
        "Product for 000: 1 × 1 × 1 = 1; for 111: 1; any mixed string picks a 0 entry, giving 0.",
      ],
      result: "Bond dimension 2 suffices, and the same pattern works for any n. QuantumAtlas calculation.",
    },
    {
      title: "Memory for a 100-qubit MPS",
      setup: "QuantumAtlas calculation with Vidal's count (2χ² + χ)n, complex doubles at 16 bytes.",
      steps: [
        "χ = 16: 52,800 numbers × 16 B = 845 kB.",
        "χ = 256: 13,132,800 numbers × 16 B = 210 MB.",
        "χ = 1,024: about 2.1 × 10⁸ numbers, 3.4 GB.",
        "Two-qubit gate cost scales as χ³: from χ = 256 to 1,024 is 64 times more work per gate.",
      ],
      result: "Memory grows as χ² and time as χ³; the practical limit is set by how fast entanglement grows. QuantumAtlas calculation.",
    },
    {
      title: "Entropy limit of a given bond dimension",
      setup: "QuantumAtlas calculation: S ≤ log₂ χ across any cut.",
      steps: [
        "χ = 2 can carry at most 1 bit: enough for GHZ (exactly 1 bit across every cut).",
        "χ = 16 carries at most 4 bits.",
        "A random 16-qubit state has nearly 8 bits across the middle cut, needing χ = 256 = 2⁸.",
        "Our Ising ground states had 0.61 and 1.0 bits, so χ = 16 is ample.",
      ],
      result: "Bond dimension is the exponential of the entanglement an MPS can hold. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "What is the bond dimension of a product state?",
      a: "1: every Schmidt decomposition has a single term.",
    },
    {
      q: "What maximum Schmidt rank can a random 12-qubit state have across its middle cut?",
      a: "2⁶ = 64.",
    },
    {
      q: "By Vidal's count, how many parameters does an MPS with χ = 8 on 50 qubits have?",
      a: "(2 × 64 + 8) × 50 = 6,800.",
    },
    {
      q: "Why is DMRG much harder in 2D?",
      a: "Area laws make the entropy of a cut grow with its length L, so the needed bond dimension grows like 2^L.",
    },
    {
      q: "What does Vidal's result imply about quantum speed-ups?",
      a: "A pure-state computation whose entanglement (log₂ χ) stays bounded can be simulated efficiently, so exponential speed-up needs entanglement growing with n.",
    },
  ],
  tryIt: [
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Dictionary: Schmidt decomposition", href: "/dictionary/schmidt-decomposition" },
    { label: "Dictionary: entanglement entropy", href: "/dictionary/entanglement-entropy" },
  ],
  sources: [
    {
      label: "Vidal, Efficient classical simulation of slightly entangled quantum computations, arXiv:quant-ph/0301063",
      note: "arXiv abstract page and PDF opened 9 December 2026. χ as maximal Schmidt rank, (2χ² + χ)n parameters, O(χ³) gate updates, E_χ = log₂ χ, speed-up argument, ordering dependence.",
      href: "https://arxiv.org/abs/quant-ph/0301063",
    },
    {
      label: "Schollwöck, The density-matrix renormalization group in the age of matrix product states, arXiv:1008.3477",
      note: "arXiv abstract page and PDF opened 9 December 2026. MPS construction by SVD, matrix dimensions, area laws, D ∼ 2^L in 2D, critical 1D chains.",
      href: "https://arxiv.org/abs/1008.3477",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Schmidt ranks of GHZ, W and random states, transverse-field Ising ground states and discarded weights, parameter counts, computed with NumPy and SciPy on 9 December 2026.",
    },
  ],
};
