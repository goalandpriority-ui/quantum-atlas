import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const isingModel: DictionaryTerm = {
  slug: "ising-model",
  term: "Ising Model",
  shortDefinition: "A model of spins sᵢ = ±1 on the sites of a graph, with energy E = −Σ Jᵢⱼsᵢsⱼ − Σ hᵢsᵢ. It is the standard toy model of magnetism and phase transitions, the input format for quantum annealers and QAOA (every QUBO maps to it), and, with a transverse field added, the simplest model with a quantum phase transition.",
  category: "Core Principles",
  definition: "The Ising model places a two-valued variable, a spin sᵢ = +1 (up) or −1 (down), on each node of a graph. Each edge carries a coupling Jᵢⱼ that rewards aligned neighbours when positive (ferromagnetic) or anti-aligned neighbours when negative (antiferromagnetic), and each node may feel a field hᵢ that favours one direction. The energy of a configuration is E = −Σ Jᵢⱼsᵢsⱼ − Σ hᵢsᵢ (sign conventions vary between papers). Three uses matter for quantum computing. First, optimisation: finding the lowest-energy configuration of an Ising model with arbitrary couplings is NP-hard, and Lucas showed that many NP problems, including all 21 of Karp's NP-complete problems, can be written as Ising ground-state problems, so the model is the native input of quantum annealers and of QAOA. Second, quantum simulation: adding a transverse field −Γ Σ σˣ gives the transverse-field Ising model, whose ground state changes from ordered to disordered at a critical field. Vojta's review uses the magnet LiHoF₄ as a physical example, and D-Wave's King et al. drove a 2000-qubit Ising chain through this transition. Third, teaching: the one-dimensional chain is exactly solvable, so it is a common check for simulators and algorithms.",
  technicalDefinition: "Classical Ising: E(s) = −Σ_{(i,j)} Jᵢⱼsᵢsⱼ − Σᵢ hᵢsᵢ, sᵢ ∈ {±1}; Boltzmann weight e^{−βE}. On a quantum computer the spins become Pauli Z operators, H_C = −Σ Jᵢⱼ ZᵢZⱼ − Σ hᵢZᵢ, diagonal in the computational basis. Transverse-field Ising model (TFIM): H = −J Σᵢ ZᵢZᵢ₊₁ − h Σᵢ Xᵢ. For the 1D chain a Jordan–Wigner transformation maps it to free fermions with single-particle energies ε_k = 2√(J² + h² − 2Jh cos k); the ground-state energy is −½Σ_k ε_k, the gap is 2|J − h|, and the quantum critical point is h = J. King et al. write the annealer form as H(s) = −Γ(s)Σσˣ + 𝒥(s)Σ Jσᶻᵢσᶻᵢ₊₁ with s = t/t_a.",
  analogy: "A row of people each holding a card up or down. Each pair of neighbours is happier when their cards match (ferromagnet) or differ (antiferromagnet). The Ising problem is to find the arrangement that makes the whole row as happy as possible. A transverse field is like a constant urge to flip, which, if strong enough, prevents any agreement from forming.",
  useCases: [
    "Native problem format for quantum annealers and QAOA cost Hamiltonians",
    "Benchmark model for quantum simulators: quench dynamics, phase transitions, Kibble–Zurek scaling",
    "Exactly solvable 1D test case for checking simulators and tensor-network codes",
    "Model of real magnets such as LiHoF₄ and of statistical-physics problems",
  ],
  relatedTerms: [
    { slug: "qubo", term: "QUBO" },
    { slug: "quantum-annealing", term: "Quantum Annealing" },
    { slug: "quantum-phase-transition", term: "Quantum Phase Transition" },
    { slug: "spin-glass", term: "Spin Glass" },
    { slug: "heisenberg-model", term: "Heisenberg Model" },
    { slug: "qaoa", term: "QAOA" },
    { slug: "hamiltonian", term: "Hamiltonian" },
  ],
  misconceptions: [
    "The classical Ising model is not quantum. All terms commute and are diagonal; it becomes a quantum problem only when a non-commuting term such as a transverse field is added.",
    "Not every Ising model is hard. A ferromagnetic chain or any model with all couplings of one sign on a bipartite graph has an obvious ground state; hardness comes from frustration and disorder.",
    "Sign conventions differ. Some papers write +J ΣZZ with J < 0 for ferromagnets (King et al. do), others write −J ΣZZ with J > 0. Always check before comparing numbers.",
    "Hardware Ising models are not fully connected. Lucas notes that dense problems must be embedded on sparse hardware graphs using chains of strongly coupled qubits.",
  ],
  comparison: [
    "Ising vs QUBO: the same problem in spin variables s = ±1 instead of binary x ∈ {0, 1}, related by x = (1 + s)/2.",
    "Ising vs Heisenberg: Ising couples only the z components (ZZ); Heisenberg couples all three (XX + YY + ZZ) and has quantum fluctuations even without a field.",
    "Classical Ising vs transverse-field Ising: adding −hΣX makes the model quantum and creates a phase transition at zero temperature.",
    "Ferromagnetic vs spin-glass Ising: uniform couplings give simple ordered ground states; random-sign couplings give frustration, many near-degenerate minima and NP-hard ground-state search.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Energy", value: "E = −Σ Jᵢⱼsᵢsⱼ − Σ hᵢsᵢ, sᵢ = ±1" },
    { label: "Hardness", value: "Ground state of general Ising spin glasses is NP-hard (Lucas)" },
    { label: "TFIM critical point", value: "h = J for H = −JΣZZ − hΣX (1D)" },
    { label: "Largest experiment cited", value: "2000-qubit Ising chain annealed coherently (King et al., 2022)" },
    { label: "Kink scaling", value: "Defect density ∝ t_a^(−1/2) in fast anneals (King et al., Eq. 4)" },
  ],
  article: [
    {
      h: "A six-spin ring counted by hand and by computer",
      p: [
        "Take six spins on a ring with ferromagnetic coupling J = 1 and no field: E = −Σᵢ sᵢsᵢ₊₁, with s₇ = s₁. We enumerated all 2⁶ = 64 configurations in NumPy.",
        "The energies take only four values. E = −6 occurs twice (all up or all down: the two ground states). E = −2 occurs 30 times: these have two domain walls, or 'kinks', each costing 2J. E = +2 occurs 30 times (four kinks) and E = +6 twice (alternating spins, six kinks). On a ring the number of kinks must be even, which is why no odd values appear.",
        "The partition function Z = Σ e^{−βE} can be compared with the transfer-matrix result Z = (2 cosh βJ)ᴺ + (2 sinh βJ)ᴺ. At β = 0.5 both give 132.855, and at β = 1 both give 1032.594. Agreement to rounding error is a quick check that a simulator or sampler is set up correctly before it is pointed at a harder model.",
      ],
      formula: [
        "E = −J Σᵢ sᵢ sᵢ₊₁ (ring of N spins)",
        "Z = (2 cosh βJ)ᴺ + (2 sinh βJ)ᴺ",
        "Energy of a configuration with k kinks: −NJ + 2kJ",
      ],
    },
    {
      h: "Frustration: why some Ising models are hard",
      p: [
        "Put three spins on a triangle with antiferromagnetic coupling, E = +Σ sᵢsⱼ over the three edges. Every pair wants to disagree, but with three spins and two values at least one pair must agree. Enumerating the 8 states gives energy −1 for six of them and +3 for the two all-equal states.",
        "So the ground state is six-fold degenerate and no single configuration satisfies every bond. This is called frustration. On large graphs with random-sign couplings, frustration produces a rugged energy landscape with many local minima separated by high barriers. Lucas notes that finding ground states of Ising spin glasses is NP-hard, and this is the reason quantum annealing and QAOA on Ising inputs are not expected to solve all instances efficiently.",
        "Frustration also explains why problem mapping matters. Lucas's encodings of graph colouring, number partitioning and other problems all produce Ising models where the constraints conflict, and the answer sits in one of many local minima.",
      ],
    },
    {
      h: "The transverse-field Ising chain: a quantum phase transition you can compute",
      p: [
        "Adding a field in the x direction, H = −J Σ ZᵢZᵢ₊₁ − h Σ Xᵢ, makes the model quantum because X and Z do not commute. At h = 0 the ground states are all-up and all-down; at h ≫ J the ground state is all spins along +x, with no z order. In between there is a quantum phase transition.",
        "We diagonalised periodic chains of 8, 10 and 12 spins exactly (J = 1). The table shows the ground-state energy per spin and the gap to the first excited state. In the ordered phase (h = 0.5) the lowest two levels become nearly degenerate, with a gap falling from 1.5 × 10⁻³ to 7 × 10⁻⁵ as N grows, the finite-size remnant of the two ordered ground states. In the disordered phase (h = 1.5) the gap stays near 1.0. At h = 1 the gap shrinks like 1/N: gap × N ≈ 1.58, 1.57, 1.57.",
        "The exact free-fermion formula E₀/N = −(1/N)Σ_k √(1 + h² − 2h cos k), summed over the momenta k = ±π/12, ±3π/12, …, ±11π/12, reproduces the N = 12 energies to every printed digit: −1.06355, −1.27688 and −1.67205. Its gap 2|1 − h| equals 1.0 at h = 1.5, matching the numerics.",
      ],
      table: {
        head: ["N", "h = 0.5: E₀/N, gap", "h = 1.0: E₀/N, gap", "h = 1.5: E₀/N, gap"],
        rows: [
          ["8", "−1.06364, 0.00146", "−1.28146, 0.19698", "−1.67313, 1.01945"],
          ["10", "−1.06356, 0.00032", "−1.27849, 0.15740", "−1.67230, 1.00757"],
          ["12", "−1.06355, 0.00007", "−1.27688, 0.13109", "−1.67205, 1.00303"],
        ],
        caption: "QuantumAtlas exact diagonalisation with NumPy, periodic boundary conditions, J = 1, 10 December 2026.",
      },
    },
  ],
  workedExamples: [
    {
      title: "From QUBO to Ising in one substitution",
      setup: "Convert y = −x₁ − x₂ + 2x₁x₂ (minimised when exactly one variable is 1) to Ising form.",
      steps: [
        "Substitute xᵢ = (1 + sᵢ)/2.",
        "−x₁ − x₂ = −1 − (s₁ + s₂)/2.",
        "2x₁x₂ = (1 + s₁ + s₂ + s₁s₂)/2.",
        "Sum: y = −0.5 + 0.5 s₁s₂. Linear terms cancel.",
      ],
      result: "The Ising form is an antiferromagnetic coupling J = 0.5 (favouring s₁ ≠ s₂) plus a constant. y = −1 when the spins differ and 0 when they agree, matching the QUBO.",
    },
    {
      title: "Kink density versus anneal time",
      setup: "King et al. report that in the coherent regime the kink density scales as t_a^(−1/2). How much lower is it at t_a = 49 ns than at 4.8 ns?",
      steps: [
        "Ratio = (49 / 4.8)^(1/2).",
        "49 / 4.8 = 10.21.",
        "√10.21 = 3.19.",
      ],
      result: "About 3.2 times fewer kinks for a 10 times longer anneal. Slowing down helps only as the square root, which is the quantum Kibble–Zurek prediction the experiment confirmed.",
    },
    {
      title: "Counting domain-wall states on a ring",
      setup: "On a ring of N = 6 spins, how many configurations have exactly 2 kinks?",
      steps: [
        "Choose 2 of the 6 bonds to be kinks: C(6, 2) = 15 ways.",
        "For each choice, the first domain can be up or down: × 2.",
        "Total: 30.",
      ],
      result: "30 configurations, each with energy −6 + 2 × 2 = −2, exactly as the enumeration found.",
    },
  ],
  practice: [
    { q: "What is the ground-state energy of a 10-spin ferromagnetic ring with J = 1 and no field?", a: "−10, with all spins aligned (two degenerate states)." },
    { q: "Why can a ring have only even numbers of kinks?", a: "Going round the ring you must return to the starting spin value, so the number of flips must be even." },
    { q: "In H = −JΣZZ − hΣX, where is the critical point of the 1D chain?", a: "At h = J." },
    { q: "Why does adding a transverse field make the model quantum?", a: "X does not commute with ZZ, so the Hamiltonian is no longer diagonal and its eigenstates are superpositions of spin configurations." },
    { q: "What does frustration mean in an Ising model?", a: "No configuration satisfies every coupling at once, as in an antiferromagnetic triangle." },
  ],
  tryIt: [
    { label: "QUBO and the x = (1 + s)/2 mapping", href: "/dictionary/qubo" },
    { label: "Quantum annealing", href: "/dictionary/quantum-annealing" },
    { label: "Hamiltonian", href: "/dictionary/hamiltonian" },
  ],
  sources: [
    {
      label: "Lucas, Ising formulations of many NP problems, arXiv:1302.5843",
      note: "arXiv abstract page and PDF opened 10 December 2026. Ising forms of Karp's 21 problems, NP-hardness of Ising spin glasses, chimera-graph embedding remarks.",
      href: "https://arxiv.org/abs/1302.5843",
    },
    {
      label: "King et al., Coherent quantum annealing in a programmable 2000-qubit Ising chain, arXiv:2202.05847",
      note: "arXiv abstract page and PDF opened 10 December 2026. Annealer Hamiltonian (Eq. 1), 2000-qubit chain, anneal times 4.8 ns and 49 ns, kink density ∝ t_a^(−1/2), cumulant ratio 2 − √2.",
      href: "https://arxiv.org/abs/2202.05847",
    },
    {
      label: "Vojta, Quantum phase transitions, arXiv:cond-mat/0309604",
      note: "arXiv abstract page and PDF opened 10 December 2026. Transverse-field Ising model (Eq. 21) and LiHoF₄ example.",
      href: "https://arxiv.org/abs/cond-mat/0309604",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Six-spin ring enumeration and partition function, triangle frustration count, exact diagonalisation of 8-, 10- and 12-spin TFIM chains and free-fermion check, computed with NumPy on 10 December 2026.",
    },
  ],
};
