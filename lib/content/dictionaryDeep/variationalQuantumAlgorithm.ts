import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const variationalQuantumAlgorithm: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "A quantum circuit with knobs, tuned by a classical optimiser",
      p: [
        "A variational quantum algorithm (VQA) prepares a quantum state with a parameterised circuit, measures a cost function on it, and hands the result to a classical optimiser that picks new parameters. The loop repeats until the cost stops improving. The quantum part is kept short so it can run on noisy hardware; the classical part does the search. VQE (for ground-state energies) and QAOA (for combinatorial optimisation) are the best-known examples; the same pattern is used for linear systems, quantum machine learning and simulating dynamics.",
        "Detailed walkthroughs of VQE and QAOA are on the algorithm pages and in the VQE and QAOA playground guides. This entry describes the family as a whole: its parts, its costs and its known weaknesses.",
      ],
      formula: [
        "θ* = argmin_θ C(θ),   C(θ) = ⟨ψ(θ)| H |ψ(θ)⟩  (for VQE)",
        "variational principle:  C(θ) ≥ E₀  for every θ",
      ],
    },
    {
      h: "The four parts",
      table: {
        head: ["Part", "Choices", "What can go wrong"],
        rows: [
          ["Cost function", "Energy of a Hamiltonian, a classification loss, a fidelity", "Global costs can make the landscape flat"],
          ["Ansatz (circuit)", "Hardware-efficient, problem-inspired (UCC, QAOA), symmetry-preserving", "Too shallow to reach the answer, or too expressive to train"],
          ["Measurement", "Pauli terms grouped into commuting sets, classical shadows", "Shot counts can be enormous"],
          ["Optimiser", "Gradient descent with parameter-shift, SPSA, COBYLA, natural gradient", "Noise in estimates, local minima, slow convergence"],
        ],
      },
    },
    {
      h: "The measurement bottleneck",
      p: [
        "Each cost evaluation is an average over many repetitions of the circuit, so it carries statistical error that falls only as 1/√shots. A molecular Hamiltonian can have thousands of Pauli terms, each estimated separately or in commuting groups. Gradients multiply the cost: the parameter-shift rule needs two cost evaluations per parameter. Totals of 10⁹ to 10¹² circuit runs are common in resource estimates for chemistry-scale VQE, which is a major reason practical demonstrations remain small.",
      ],
    },
    {
      h: "Known weaknesses",
      list: [
        "Barren plateaus: for many ansätze the gradient vanishes exponentially with the number of qubits.",
        "Local minima and traps: even without plateaus, the landscape can be rugged.",
        "No performance guarantee: unlike phase estimation, a VQA gives a best-effort answer with no proof of accuracy.",
        "Classical competition: for problems small enough to run today, classical methods (DMRG, coupled cluster, good heuristics for optimisation) usually match or beat VQAs.",
        "Possible classical simulability: some work argues that ansätze provably free of barren plateaus may also be efficiently simulable classically (Cerezo and colleagues, 2023 preprint).",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A one-parameter landscape",
      setup: "State |ψ(θ)⟩ = Ry(θ)|0⟩ and cost H = Z + X. Then ⟨Z⟩ = cos θ and ⟨X⟩ = sin θ.",
      steps: [
        "C(θ) = cos θ + sin θ = √2 cos(θ − π/4)",
        "Minimum −√2 ≈ −1.414 at θ = 5π/4",
        "Exact ground energy of Z + X is −√2, so this ansatz can reach it",
      ],
      result: "The variational principle guarantees every θ gives C ≥ −√2; the optimiser's job is to find θ = 5π/4.",
    },
    {
      title: "Gradient from two shifted circuits",
      setup: "Same cost, at θ = 0. Parameter-shift rule: dC/dθ = [C(θ + π/2) − C(θ − π/2)]/2.",
      steps: [
        "C(π/2) = 0 + 1 = 1",
        "C(−π/2) = 0 − 1 = −1",
        "dC/dθ = (1 − (−1))/2 = 1",
        "Check: derivative of cos θ + sin θ at 0 is −sin 0 + cos 0 = 1",
      ],
      result: "The gradient is exact (apart from shot noise) using only two runs of the same circuit with shifted angles, which is why the rule suits hardware.",
    },
    {
      title: "A shot budget",
      setup: "1,000 Pauli terms, 10,000 shots per term, 50 parameters, gradients by parameter shift (2 evaluations per parameter), 100 optimiser iterations. Assume 10,000 shots per second.",
      steps: [
        "Shots per iteration: 1,000 × 10⁴ × 2 × 50 = 10⁹",
        "Total: 10¹¹ shots",
        "Time: 10¹¹ / 10⁴ = 10⁷ s ≈ 116 days",
      ],
      result: "Grouping commuting terms, smarter shot allocation and fewer parameters cut this by large factors, but the scale explains why VQE on hardware is still limited to small molecules.",
    },
  ],
  practice: [
    { q: "What does the classical computer do in a VQA?", a: "It chooses new parameters based on measured cost values (the optimisation)." },
    { q: "Why does the variational principle help VQE?", a: "Every trial energy is an upper bound on the true ground-state energy, so lower is always better." },
    { q: "How many cost evaluations does the parameter-shift rule need per parameter?", a: "Two." },
    { q: "Name two well-known VQAs.", a: "VQE and QAOA." },
    { q: "Does a VQA come with an accuracy guarantee?", a: "No. It is a heuristic." },
  ],
  tryIt: [
    { label: "VQE and QAOA Playground", href: "/vqe-qaoa-playground" },
    { label: "Guide: gradients and the parameter-shift rule", href: "/vqe-qaoa-playground/gradients-and-the-parameter-shift-rule" },
    { label: "Algorithm: VQE", href: "/algorithms/vqe" },
    { label: "Algorithm: QAOA", href: "/algorithms/qaoa" },
    { label: "Shot count calculator", href: "/calculators/shot-count-calculator" },
  ],
  sources: [
    { label: "M. Cerezo, A. Arrasmith, R. Babbush et al., “Variational quantum algorithms”, arXiv:2012.09265 (Nature Reviews Physics 3, 625–644, 2021)", note: "Opened 12 Dec 2026. Review of variational quantum algorithms: cost functions, ansätze, gradients, optimisers, barren plateaus and applications.", href: "https://arxiv.org/abs/2012.09265" },
    { label: "M. Cerezo, M. Larocca, D. García-Martín et al., “Does provable absence of barren plateaus imply classical simulability?”, arXiv:2312.09121 (preprint)", note: "Opened 12 Dec 2026. Argues that the structure used to avoid barren plateaus tends to confine the problem to small subspaces, so many such losses may be classically simulable once data is gathered from a quantum device; lists caveats.", href: "https://arxiv.org/abs/2312.09121" },
    { label: "A. Peruzzo et al., “A variational eigenvalue solver on a photonic quantum processor” (2014)", note: "", href: "/research/peruzzo-variational-eigensolver-2014" },
    { label: "E. Farhi, J. Goldstone and S. Gutmann, “A quantum approximate optimization algorithm” (2014)", note: "", href: "/research/farhi-qaoa-2014" },
    { label: "A. Kandala et al., hardware-efficient VQE (2017)", note: "", href: "/research/kandala-hardware-efficient-vqe-2017" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
