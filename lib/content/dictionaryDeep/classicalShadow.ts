import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const classicalShadow: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Measure first, decide what to estimate later",
      p: [
        "A classical shadow is a compact classical record of a quantum state, built from randomised measurements, from which many properties can be estimated afterwards. The recipe, introduced by Huang, Kueng and Preskill in 2020 (see the research page), is simple: before each measurement, apply a random unitary from a fixed set (for example, a random choice of X, Y or Z basis on each qubit), measure, and store which unitary was used and what came out. Each such snapshot can be turned into an unbiased (though very noisy) estimate of the state. Averaging the estimates for an observable over many snapshots gives its expectation value.",
        "The key result is that the number of snapshots needed to estimate M observables grows only with log M, not with M. Full state tomography, by contrast, needs a number of measurements exponential in the number of qubits.",
      ],
      formula: [
        "random Pauli snapshot:  ρ̂ = ⊗ⱼ (3 Uⱼ† |bⱼ⟩⟨bⱼ| Uⱼ − I)",
        "E[ρ̂] = ρ  (unbiased)",
        "snapshots for M k-local Pauli observables to error ε:  N ∝ 3ᵏ log(M) / ε²",
      ],
    },
    {
      h: "How a single estimate works",
      p: [
        "For a Pauli observable such as Z₁Z₂, only snapshots where qubits 1 and 2 were both measured in the Z basis contribute. Each such snapshot gives 3 × 3 = 9 times the product of the two ±1 outcomes; all other snapshots give 0. The factor 9 exactly compensates for the 1/9 chance of picking the right bases. Averaging over all snapshots gives an unbiased estimate of ⟨Z₁Z₂⟩.",
      ],
    },
    {
      h: "What shadows are good for",
      table: {
        head: ["Use", "Measurement set", "Comment"],
        rows: [
          ["Many local observables (energies of local Hamiltonians)", "Random Pauli bases", "Cost grows as 3ᵏ for k-local terms"],
          ["Fidelity with a stabilizer state", "Random Clifford unitaries", "Efficient even for global observables with small norm"],
          ["Entanglement (second Rényi entropy) of small subsystems", "Random Pauli or Clifford", "Uses pairs of snapshots"],
          ["Training data for classical machine learning of quantum systems", "Random Pauli", "Shadows can be fed to classical models"],
          ["Error mitigation and benchmarking", "Various", "Shadows combined with noise models"],
        ],
      },
    },
    {
      h: "Limitations",
      list: [
        "High-weight observables are expensive with Pauli shadows: 3ᵏ grows quickly.",
        "Clifford shadows need deep random circuits on noisy hardware, adding errors.",
        "Noise in the random unitaries biases the estimates unless it is characterised and corrected (robust shadow methods exist).",
        "If you already know the few observables you need, grouped direct measurement can be cheaper; derandomised shadows choose bases deterministically for a fixed list.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Estimating ⟨Z⟩ for |0⟩",
      setup: "One qubit in |0⟩. Each snapshot picks X, Y or Z with probability 1/3. The estimator for ⟨Z⟩ is 3b if Z was chosen (b = ±1 outcome) and 0 otherwise.",
      steps: [
        "Z chosen (probability 1/3): outcome +1, estimate 3",
        "X or Y chosen (probability 2/3): estimate 0",
        "Mean: (1/3) × 3 = 1, which equals ⟨Z⟩",
        "Variance: (1/3) × 9 − 1² = 2",
      ],
      result: "Each snapshot is very noisy (variance 2 compared with 0 for a direct Z measurement), but the average is correct, and the same snapshots also estimate ⟨X⟩ and ⟨Y⟩.",
    },
    {
      title: "A two-qubit correlation",
      setup: "Bell state (|00⟩ + |11⟩)/√2, estimate ⟨Z₁Z₂⟩.",
      steps: [
        "Both qubits measured in Z: probability 1/9; outcomes always equal, so b₁b₂ = +1, estimate 9",
        "Otherwise: estimate 0",
        "Mean: (1/9) × 9 = 1 = ⟨Z₁Z₂⟩",
      ],
      result: "The 3ᵏ scaling shows up directly: for k = 2 only one snapshot in nine contributes.",
    },
    {
      title: "Snapshot budget",
      setup: "Estimate M = 1,000 two-local Pauli observables to ε = 0.01, using N ≈ 3ᵏ ln(M)/ε² (up to a constant factor).",
      steps: [
        "3² = 9",
        "ln 1000 ≈ 6.9",
        "N ≈ 9 × 6.9 / 10⁻⁴ ≈ 6.2 × 10⁵",
      ],
      result: "About 600,000 snapshots (times a constant from the proof) for all 1,000 observables at once. Measuring each separately with 10⁴ shots would need 10⁷.",
    },
  ],
  practice: [
    { q: "What is stored for each snapshot of a classical shadow?", a: "Which random unitary was applied and the measurement outcome." },
    { q: "Why multiply by 3 for each qubit in the Pauli shadow estimator?", a: "To compensate for the 1/3 chance of choosing the right basis, making the estimate unbiased." },
    { q: "How does the snapshot count grow with the number of observables M?", a: "Logarithmically, as log M." },
    { q: "For a 3-local Pauli observable, what fraction of random Pauli snapshots contribute?", a: "1/27." },
    { q: "Which measurement set suits fidelity with a stabilizer state?", a: "Random Clifford unitaries." },
  ],
  tryIt: [
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "Shot count calculator", href: "/calculators/shot-count-calculator" },
    { label: "Dictionary: Pauli gates", href: "/dictionary/pauli-gates" },
    { label: "Dictionary: Bell state", href: "/dictionary/bell-state" },
  ],
  sources: [
    { label: "H.-Y. Huang, R. Kueng and J. Preskill, “Efficient estimation of Pauli observables by derandomization”, arXiv:2103.07510 (Physical Review Letters 127, 030503, 2021)", note: "Opened 12 Dec 2026. Replaces random single-qubit measurements with fixed Pauli measurements; order log L copies suffice for L low-weight Pauli observables.", href: "https://arxiv.org/abs/2103.07510" },
    { label: "S. Chen, W. Yu, P. Zeng and S. T. Flammia, “Robust shadow estimation”, arXiv:2011.09636 (PRX Quantum 2, 030348, 2021)", note: "Opened 12 Dec 2026. Mitigates measurement noise in the Huang–Kueng–Preskill shadow protocol.", href: "https://arxiv.org/abs/2011.09636" },
    { label: "H.-Y. Huang, R. Kueng and J. Preskill, “Predicting many properties of a quantum system from very few measurements” (2020)", note: "", href: "/research/huang-classical-shadows-2020" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
