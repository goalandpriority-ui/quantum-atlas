import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const groundState: DictionaryTerm = {
  slug: "ground-state",
  term: "Ground State",
  shortDefinition: "The lowest-energy eigenstate of a Hamiltonian; finding it is the central task of quantum chemistry, condensed-matter physics and many quantum algorithms, and it is what a system relaxes to at zero temperature.",
  category: "Core Principles",
  definition: "Every quantum system has a Hamiltonian, and the Hamiltonian has a lowest energy. The state with that energy is the ground state. For a qubit, it is usually |0⟩. For a molecule, its energy decides bond lengths and reaction rates. For a magnet, its structure decides whether the material is ordered. Computing ground states is easy for small systems and exponentially hard in general, because the state space grows as 2ⁿ for n qubits. This is why ground-state problems are among the main expected applications of quantum computers, through methods such as quantum phase estimation, the variational quantum eigensolver and adiabatic state preparation. The size of the energy gap to the first excited state is almost as important as the ground state itself.",
  technicalDefinition: "For a Hermitian Hamiltonian H with spectrum E₀ ≤ E₁ ≤ …, the ground-state energy is E₀ = min_{|ψ⟩} ⟨ψ|H|ψ⟩ (the variational or Rayleigh–Ritz principle) and the ground state |ψ₀⟩ is the minimising eigenvector. If several eigenvectors share E₀, the ground space is degenerate. The spectral gap is Δ = E₁ − E₀ (computed above the ground space if degenerate). For any trial state, ⟨ψ|H|ψ⟩ ≥ E₀, which gives rigorous upper bounds. Deciding whether the ground energy of a k-local Hamiltonian is below a threshold is QMA-complete (Kempe, Kitaev and Regev, 2004), so no efficient quantum algorithm is expected for all cases; useful algorithms need a good initial state or a promised gap.",
  analogy: "Imagine a ball in a hilly landscape that loses energy to friction. It eventually comes to rest at the bottom of the deepest valley. The ground state is that resting place. The catch for quantum systems is that the landscape has 2ⁿ dimensions, and the ball can be spread over many valleys at once.",
  useCases: [
    "Quantum chemistry: molecular energies, bond lengths and reaction barriers",
    "Condensed matter: magnetism, superconductivity and phases of matter",
    "Optimisation problems encoded in Ising Hamiltonians (annealing, QAOA)",
    "Benchmarking quantum algorithms such as VQE and phase estimation",
  ],
  relatedTerms: [
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "eigenstate", term: "Eigenstate" },
    { slug: "variational-quantum-algorithm", term: "Variational Quantum Algorithm" },
    { slug: "quantum-annealing", term: "Quantum Annealing" },
    { slug: "thermal-state", term: "Thermal State" },
    { slug: "quantum-chemistry-simulation", term: "Quantum Chemistry Simulation" },
  ],
  misconceptions: [
    "The ground state is not always a simple product state. In many interacting systems it is highly entangled.",
    "A quantum computer does not find any ground state efficiently. The general problem is QMA-hard; speed-ups need structure, a good initial guess or a large gap.",
    "A low variational energy does not guarantee a good state. A trial state can have energy close to E₀ and still have poor overlap with the true ground state when the gap is small.",
  ],
  comparison: [
    "Ground state versus excited states: excited states are other eigenvectors with higher energy; algorithms like phase estimation can target them too, but variational methods need extra constraints.",
    "Ground state versus thermal state: the thermal state at temperature T is a mixture weighted by e^{−E/kT}; it approaches the ground state only when kT is well below the gap.",
    "Variational energy versus exact energy: the variational principle gives an upper bound; exact diagonalisation gives the true value but only for small systems.",
    "Ground state of the qubit versus ground state of the problem: a physical qubit's |0⟩ is its own ground state; a problem Hamiltonian's ground state is something the algorithm must prepare.",
    "Ground state versus steady state of a noisy device: a quantum computer that is left idle relaxes towards its own qubits' ground states (all |0⟩), not towards the ground state of the problem Hamiltonian it is meant to solve.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Definition", value: "Eigenvector with the lowest eigenvalue E₀ of H" },
    { label: "Variational bound", value: "⟨ψ|H|ψ⟩ ≥ E₀ for every normalised |ψ⟩" },
    { label: "Spectral gap", value: "Δ = E₁ − E₀" },
    { label: "Complexity", value: "k-local ground energy: QMA-complete" },
  ],
  article: [
    {
      h: "Variational principle and gaps",
      p: [
        "The variational principle is simple and powerful: no state has expected energy below E₀. Any trial state therefore gives an upper bound on the ground-state energy, and lowering the energy of a parametrised trial state is a way to approach the ground state. This is the basis of the variational quantum eigensolver and of classical methods such as Hartree–Fock and DMRG.",
        "The gap Δ controls how easy the ground state is to reach. Adiabatic preparation needs a run time that grows roughly as 1/Δ² for simple schedules. Phase estimation needs enough precision to separate E₀ from E₁. At finite temperature, the ground-state population is high only if kT ≪ Δ. A small gap, as at a phase transition, makes everything harder.",
      ],
      formula: [
        "H|ψ₀⟩ = E₀|ψ₀⟩,   E₀ = min ⟨ψ|H|ψ⟩",
        "Δ = E₁ − E₀",
        "Adiabatic time  T ≳ ‖∂H/∂s‖ / Δ_min²",
      ],
    },
    {
      h: "Transverse-field Ising ring, 6 spins (exact diagonalisation)",
      table: {
        head: ["Field h (J = 1)", "E₀", "E₀ per spin", "Gap Δ"],
        rows: [
          ["0.5 (ordered)", "−6.385", "−1.064", "0.0069"],
          ["1.0 (critical)", "−7.727", "−1.288", "0.263"],
          ["2.0 (paramagnetic)", "−12.769", "−2.128", "2.014"],
        ],
        caption: "H = −Σ Z_i Z_{i+1} − h Σ X_i with periodic boundaries. In the ordered phase the two lowest states are almost degenerate, so the gap is tiny.",
      },
    },
  ],
  workedExamples: [
    {
      title: "A variational upper bound for two spins",
      setup: "Two spin-½ particles with H = S₁·S₂ (J = 1). Compare the energy of the product state |↑↓⟩ with the exact ground state.",
      steps: [
        "Exact eigenvalues: −0.75 (singlet) and +0.25 (three triplet states)",
        "⟨↑↓|H|↑↓⟩ = −0.25",
        "−0.25 ≥ −0.75: the product state gives a valid but loose upper bound",
        "The true ground state is the singlet (|↑↓⟩ − |↓↑⟩)/√2, which is maximally entangled",
      ],
      result: "No product state can reach −0.75; the ground state is entangled. This is the simplest example of why quantum hardware, which can make entangled trial states, can beat mean-field approximations.",
    },
    {
      title: "Néel guess versus exact for a 4-spin chain",
      setup: "Open Heisenberg chain of 4 spins, H = Σ S_i·S_{i+1}. Compare the classical Néel state |↑↓↑↓⟩ with the exact ground energy.",
      steps: [
        "Néel energy: 3 bonds × (−0.25) = −0.75",
        "Exact diagonalisation (16 × 16 matrix): E₀ = −1.616, E₁ = −0.957",
        "Gap Δ = 0.659",
      ],
      result: "The best classical-looking guess captures less than half the binding energy. Quantum fluctuations, i.e. entanglement between neighbouring spins, account for the rest.",
    },
    {
      title: "Gaps near a phase transition",
      setup: "Use the 6-spin transverse-field Ising table above to judge how hard adiabatic preparation would be at each field.",
      steps: [
        "h = 2.0: Δ ≈ 2.0, ground state is easy to reach",
        "h = 1.0: Δ ≈ 0.26, about 8 times smaller",
        "h = 0.5: Δ ≈ 0.007; the two lowest states are near-degenerate (the two ferromagnetic orderings)",
        "Adiabatic run time scales like 1/Δ²: (2.014/0.263)² ≈ 58 times longer at the critical point than at h = 2",
      ],
      result: "Small gaps, especially those that shrink with system size near phase transitions, set the cost of ground-state preparation. In the ordered phase the near-degeneracy is harmless only if either ordering is acceptable.",
    },
    {
      title: "Is the system actually in its ground state?",
      setup: "The 4-spin Heisenberg chain above has Δ = 0.659 in units of J. Suppose J/k = 10 mK in a quantum simulator. Find the ground-state population at 2 mK, using only the two lowest levels as a rough estimate.",
      steps: [
        "Δ/kT = 0.659 × 10 mK / 2 mK = 3.30",
        "Ratio of populations: e^{−3.30} = 0.037; the first excited level is triply degenerate, so weight 3 × 0.037 = 0.11",
        "Ground population ≈ 1/(1 + 0.11) ≈ 0.90; including all 16 levels gives 0.898",
      ],
      result: "Even with kT five times below the energy scale J, about 10% of the population sits in excited states because of the gap and the degeneracy. Preparing ground states by cooling needs kT well below Δ, not just below J.",
    },
  ],
  practice: [
    { q: "What does the variational principle guarantee?", a: "Any trial state's energy is at least E₀." },
    { q: "Ground energy of H = S₁·S₂?", a: "−3/4." },
    { q: "Why does a small gap make adiabatic preparation slow?", a: "The run time scales roughly as 1/Δ²." },
    { q: "Is the ground state of interacting spins always a product state?", a: "No; it is often entangled, as the singlet shows." },
    { q: "Complexity class of the general k-local ground-energy problem?", a: "QMA-complete." },
    { q: "When does a thermal state approximate the ground state?", a: "When kT is much smaller than the gap." },
    {"q": "What is the spectral gap of H = S₁·S₂?", "a": "1, from −0.75 to +0.25."},
  ],
  tryIt: [
    { label: "Quantum Chemistry Lab", href: "/quantum-chemistry-lab" },
    { label: "Hamiltonian Simulation Lab", href: "/hamiltonian-simulation-lab" },
    { label: "Lesson: introduction to quantum chemistry", href: "/learn/quantum-chemistry-introduction" },
    { label: "Dictionary: variational quantum algorithm", href: "/dictionary/variational-quantum-algorithm" },
    { label: "Dictionary: quantum annealing", href: "/dictionary/quantum-annealing" },
  ],
  sources: [
    { label: "J. Kempe, A. Kitaev and O. Regev, “The complexity of the local Hamiltonian problem”, arXiv:quant-ph/0406180 (2004)", note: "Opened 13 Dec 2026. The k-local Hamiltonian problem is a natural complete problem for QMA; it was known to be QMA-complete for k ≥ 3, and this paper proves the 2-local case QMA-complete.", href: "https://arxiv.org/abs/quant-ph/0406180" },
    { label: "A. Peruzzo, J. McClean, P. Shadbolt et al., “A variational eigenvalue solver on a photonic quantum processor”, arXiv:1304.3061 (Nature Communications 5, 4213, 2014)", note: "Opened 13 Dec 2026. Pairs a quantum processor with classical optimisation of an ansatz to find ground-state energies with low coherence needs, computing the ground-state energy of HeH⁺.", href: "https://arxiv.org/abs/1304.3061" },
    { label: "QuantumAtlas worked-example check", note: "Exact diagonalisation and numbers computed in NumPy on 9 December 2026." },
  ],
};
