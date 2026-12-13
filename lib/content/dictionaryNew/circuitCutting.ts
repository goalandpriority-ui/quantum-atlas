import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const circuitCutting: DictionaryTerm = {
  slug: "circuit-cutting",
  term: "Circuit Cutting",
  shortDefinition: "Splitting a quantum circuit that is too large for one device into smaller pieces that run separately, then recombining their measurement results classically to recover the original expectation values, at a cost in shots that grows exponentially with the number of cuts.",
  category: "Gates & Circuits",
  definition: "If a circuit needs 100 qubits and a processor has 50, one option is circuit cutting (also called circuit knitting). The circuit is cut at a few places: either through a wire (a qubit's timeline) or through a two-qubit gate. Each piece then runs on its own, with the cut replaced by measurements on one side and state preparations on the other, in several variations. A classical post-processing step weights and combines the results from all variations to reproduce what the full circuit would have given. The method is exact in expectation, but each cut multiplies the number of shots needed for a given precision, so it is only practical when the circuit can be split with a handful of cuts. It is used to run larger experiments on today's devices and to link small processors before quantum interconnects are available.",
  technicalDefinition: "A wire cut uses the identity ρ = ½ Σ_{P∈{I,X,Y,Z}} Tr(Pρ) P: the upstream piece measures in the X, Y and Z bases, and the downstream piece is run with the corresponding eigenstates prepared, with signs from the eigenvalues; this basic scheme has eight terms of weight ½, so γ = 4 and the sampling overhead is γ² = 16 per cut (QuantumAtlas count from the identity). A gate cut writes a non-local gate as a quasi-probability mixture of local operations, Σ_i c_i (A_i ⊗ B_i), with γ = Σ|c_i|; for CZ (or any CNOT-class gate) γ = 3 is achievable, giving overhead 9 per cut, in line with Mitarai and Fujii's O(9ᵏ/ε²) for k cuts. For k cuts the overhead multiplies to roughly γ^{2k}. Because some coefficients are negative, results are combined as a quasi-probability estimator, whose variance is what the overhead measures. Cutting preserves exact expectation values but not individual output samples.",
  analogy: "A jigsaw puzzle too big for your table can be assembled in sections, as long as you note how the edges should match. Every cut edge means more checking at the end, and with many cuts the checking takes longer than the puzzle.",
  useCases: [
    "Running circuits larger than one processor by splitting them",
    "Linking several small processors without quantum interconnects",
    "Reducing the depth or width of variational circuits for expectation values",
    "Testing modular architectures before real quantum links exist",
  ],
  relatedTerms: [
    { slug: "quantum-circuit", term: "Quantum Circuit" },
    { slug: "hybrid-quantum-classical", term: "Hybrid Quantum–Classical" },
    { slug: "quantum-error-mitigation", term: "Quantum Error Mitigation" },
    { slug: "transpilation", term: "Transpilation" },
    { slug: "qubit-routing", term: "Qubit Routing" },
    { slug: "quantum-teleportation", term: "Quantum Teleportation" },
  ],
  misconceptions: [
    "Circuit cutting does not make large circuits cheap. The shot cost grows exponentially with the number of cuts.",
    "It does not reproduce individual bit strings. It recovers expectation values (and sometimes distributions) from many samples, not single samples of the full circuit.",
    "It is not the same as distributed quantum computing. Pieces exchange only classical data, so no entanglement is shared between them.",
    "Not every circuit cuts well. Highly connected circuits need many cuts and are no easier to run in pieces.",
  ],
  comparison: [
    "Wire cut versus gate cut: wire cuts sever a qubit's timeline (overhead 16 in the basic scheme); gate cuts replace a two-qubit gate (overhead 9 for CZ).",
    "Circuit cutting versus quantum interconnects: interconnects share entanglement between modules; cutting replaces it with exponential classical and sampling overhead.",
    "Circuit cutting versus error mitigation: both use quasi-probability estimators and pay in shots; mitigation fights noise, cutting fights size.",
    "Circuit cutting versus tensor-network simulation: tensor networks contract the whole circuit classically; cutting runs the pieces on quantum hardware and contracts only the cut indices.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Wire-cut identity", value: "ρ = ½ Σ_P Tr(Pρ) P" },
    { label: "Basic wire-cut overhead", value: "16× shots per cut" },
    { label: "CZ gate-cut overhead", value: "9× shots per cut (Mitarai and Fujii)" },
    { label: "k cuts", value: "Overhead multiplies, ≈ γ^{2k}" },
  ],
  article: [
    {
      h: "How a wire cut works",
      p: [
        "Any single-qubit state can be expanded in the Pauli basis: ρ = ½(I + ⟨X⟩X + ⟨Y⟩Y + ⟨Z⟩Z). Cutting a wire uses this expansion. The upstream piece is run three times, measuring the cut qubit in the X, Y and Z bases to estimate ⟨X⟩, ⟨Y⟩ and ⟨Z⟩. The downstream piece is run with the cut qubit freshly prepared in eigenstates of I, X, Y and Z, and the results are combined with ± signs given by the eigenvalues. Multiplying matching terms and adding gives the expectation value of the full circuit exactly.",
        "The catch is statistical. Each term is estimated from finite shots, and the signs mean errors do not average out as kindly as in a direct run. The variance grows by the square of the sum of absolute coefficients, which for this basic wire cut is 4² = 16. With two cuts the factors multiply to 256, with three to 4,096, and the method soon becomes more expensive than waiting for a bigger machine.",
      ],
      formula: [
        "ρ = ½ Σ_{P ∈ {I,X,Y,Z}} Tr(Pρ) P",
        "⟨O⟩ = ½ Σ_P ⟨P⟩_up · Σ_s s ⟨O⟩_down(|s⟩)",
        "Shots needed ≈ γ^{2k} / ε²",
      ],
    },
    {
      h: "Shot overhead by number of cuts",
      table: {
        head: ["Cuts k", "Wire cuts (16^k)", "CZ gate cuts (9^k)"],
        rows: [
          ["1", "16", "9"],
          ["2", "256", "81"],
          ["3", "4,096", "729"],
          ["5", "1.0 × 10⁶", "59,049"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the wire-cut identity",
      setup: "Take a random single-qubit state ρ and compute ½ Σ_P Tr(Pρ) P over P = I, X, Y, Z.",
      steps: [
        "The four expectation values are 1, ⟨X⟩, ⟨Y⟩ and ⟨Z⟩",
        "The weighted sum of Pauli matrices reproduces ρ exactly (NumPy check with a random state)",
      ],
      result: "Because the identity holds for any state, a qubit's state can be passed from one piece of a circuit to another as classical numbers, at the cost of measuring and preparing in several bases.",
    },
    {
      title: "Cutting a two-gate circuit",
      setup: "The circuit prepares R_y(1.1)|0⟩, then (after the cut) applies R_x(0.7) and measures ⟨Z⟩. Reconstruct ⟨Z⟩ from the two pieces and compare with the direct value.",
      steps: [
        "Direct: ⟨Z⟩ = 0.3469",
        "Upstream expectations: ⟨I⟩ = 1, ⟨X⟩ = 0.891, ⟨Y⟩ = 0, ⟨Z⟩ = 0.454",
        "Downstream (eigenvalue-weighted ⟨Z⟩ after R_x(0.7)): 0 for I, 0 for X, 1.288 for Y, 1.530 for Z",
        "Sum: ½ (1 × 0 + 0.891 × 0 + 0 × 1.288 + 0.454 × 1.530) = 0.3469",
      ],
      result: "The reconstruction is exact. Notice that only some terms contribute here, but the method does not know that in advance; in general every term must be sampled, which is where the overhead comes from.",
    },
    {
      title: "How many shots for three cuts?",
      setup: "An expectation value is wanted to ±0.01. A direct run needs about 10⁴ shots. How many are needed with two wire cuts, and with three CZ gate cuts?",
      steps: [
        "Two wire cuts: 16² = 256 × 10⁴ = 2.6 × 10⁶ shots",
        "Three CZ cuts: 9³ = 729 × 10⁴ = 7.3 × 10⁶ shots",
        "At 10⁴ shots per second, these take about 4 and 12 minutes",
      ],
      result: "A few cuts are affordable; ten are not (16¹⁰ ≈ 10¹² times more shots). Circuit cutting therefore suits circuits with naturally weak connections between parts, such as a chain of clusters joined by single gates.",
    },
    {
      title: "Choosing where to cut",
      setup: "A 20-qubit circuit splits into two 10-qubit halves joined by either 2 CZ gates or by one qubit's wire passing between them. Which cut is cheaper?",
      steps: [
        "Two gate cuts: 9² = 81",
        "One wire cut: 16",
        "Cutting the single wire is five times cheaper",
      ],
      result: "Cut-finding is an optimisation problem: software searches for the set of wire and gate cuts that splits the circuit into pieces that fit the hardware with the smallest overhead.",
    },
    {
      "title": "How many subcircuit variants?",
      "setup": "In the basic wire-cutting scheme, each cut needs the upstream piece measured in 3 bases (X, Y, Z; the I term reuses Z data) and the downstream piece prepared in 6 eigenstates (|0⟩, |1⟩, |±⟩, |±i⟩). Count the variants for 1, 2 and 3 cuts between the same two pieces.",
      "steps": [
        "1 cut: 3 upstream and 6 downstream variants",
        "2 cuts: 3² = 9 and 6² = 36",
        "3 cuts: 27 and 216"
      ],
      "result": "Besides the shot overhead, the number of distinct circuits to compile and run grows exponentially too. Each variant needs its own shots, so batching and parallel execution matter in practice."
    },
  ],
  practice: [
    { q: "Overhead of one basic wire cut?", a: "16." },
    { q: "Overhead of one CZ gate cut (optimal scheme)?", a: "9." },
    { q: "Overhead of 4 wire cuts?", a: "16⁴ = 65,536." },
    { q: "Does circuit cutting share entanglement between pieces?", a: "No; only classical data." },
    { q: "What does circuit cutting reconstruct?", a: "Expectation values of the full circuit." },
    { q: "Why do negative coefficients increase cost?", a: "They raise the variance of the quasi-probability estimator." },
    {"q": "Upstream bases needed per basic wire cut?", "a": "Three: X, Y and Z."},
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Compiler Lab", href: "/compiler-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Dictionary: quantum error mitigation", href: "/dictionary/quantum-error-mitigation" },
    { label: "Dictionary: hybrid quantum–classical", href: "/dictionary/hybrid-quantum-classical" },
  ],
  sources: [
    { label: "T. Peng, A. W. Harrow, M. Ozols and X. Wu, “Simulating large quantum circuits on a small quantum computer”, arXiv:1904.00102 (Physical Review Letters 125, 150504, 2020)", note: "Opened 13 Dec 2026. Circuits that split into clusters of at most d qubits linked by K qubits of communication can be run on a d-qubit machine in time about 2^O(K); used to estimate the BeH₂ energy on half the usual qubits.", href: "https://arxiv.org/abs/1904.00102" },
    { label: "K. Mitarai and K. Fujii, “Constructing a virtual two-qubit gate by sampling single-qubit operations”, arXiv:1909.07534 (New Journal of Physics, DOI 10.1088/1367-2630/abd7bc)", note: "Opened 13 Dec 2026. Decomposes a two-qubit gate into single-qubit measurements and π/2 rotations sampled from a quasi-probability distribution, with sampling cost about O(9ᵏ/ε²) for k cuts.", href: "https://arxiv.org/abs/1909.07534" },
    { label: "QuantumAtlas worked-example check", note: "Wire-cut identity and reconstruction computed in NumPy on 9 December 2026." },
  ],
};
