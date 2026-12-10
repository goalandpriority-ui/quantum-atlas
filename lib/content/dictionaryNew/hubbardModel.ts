import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const hubbardModel: DictionaryTerm = {
  slug: "hubbard-model",
  term: "Hubbard Model (Fermi-Hubbard Model)",
  shortDefinition: "A lattice model of electrons that can hop between neighbouring sites with amplitude t and pay an energy U when two electrons (spin up and spin down) sit on the same site. Despite having only two parameters it shows magnetism, Mott insulation and possibly superconductivity, much of its two-dimensional phase diagram is still debated, and it is one of the main target problems for quantum simulation.",
  category: "Core Principles",
  definition: "The Hubbard model describes electrons on a lattice with two competing energies. The kinetic term −t Σ c†ᵢσcⱼσ lets an electron of spin σ hop from site j to neighbouring site i, which favours spreading out; the interaction term U Σ nᵢ↑nᵢ↓ charges an energy U for each doubly occupied site, which favours keeping electrons apart. The ratio U/t and the filling n (electrons per site; n = 1 is half filling) set the physics. Arovas, Berg, Kivelson and Raghu's 2021 review calls the repulsive Hubbard model the paradigmatic model of strongly correlated electrons and says much of its phase diagram remains controversial, which is exactly why it is a prized target for quantum computers. At half filling and large U, electrons stop moving (a Mott insulator) and their spins interact antiferromagnetically with J = 4t²/U, giving the Heisenberg model. In one dimension the model is solvable by Bethe ansatz, and spin and charge excitations move at different speeds. Google's 2020 experiment used 16 qubits to simulate an 8-site Hubbard chain and observed this charge–spin separation directly, with circuits of over 600 two-qubit gates.",
  technicalDefinition: "H = −Σ_{⟨ij⟩,σ} tᵢⱼ(c†ᵢσcⱼσ + h.c.) + U Σᵢ nᵢ↑nᵢ↓ (− μ Σ nᵢσ), with fermionic operators c, c† obeying anticommutation relations. Symmetries listed by Arovas et al.: global U(1) charge, SU(2) spin, and on bipartite lattices particle–hole symmetry; at half filling an extra pseudospin SU(2) enlarges the group to SO(4). Strong-coupling limit (U ≫ t) at half filling: second-order perturbation gives the Heisenberg model H = Σ J(Sᵢ·Sⱼ − ¼nᵢnⱼ), J = 4t²/U. On a qubit device each spin-orbital becomes one qubit (two qubits per site) via the Jordan–Wigner transformation; Google's experiment evolved the model with Trotter steps of length τ = 0.3ħ/J_hop.",
  analogy: "Guests choosing seats in a row of two-seat benches. Moving to a neighbouring bench is easy (t), but sharing a bench with someone is awkward (U). If awkwardness is mild, guests wander freely like a metal; if it is severe and there is exactly one guest per bench, everyone freezes in place, and the only thing left to arrange is which way each guest faces.",
  useCases: [
    "Model connected to the cuprate superconductors, whose parent state Arovas et al. describe as a quasi-2D antiferromagnetic insulator",
    "Benchmark problem for classical numerical methods (DMRG, quantum Monte Carlo, tensor networks)",
    "Target for digital quantum simulation and analogue cold-atom simulators",
    "Test case for fermion-to-qubit mappings and Trotter circuit compilation",
  ],
  relatedTerms: [
    { slug: "heisenberg-model", term: "Heisenberg Model" },
    { slug: "fermion", term: "Fermion" },
    { slug: "hamiltonian-simulation", term: "Hamiltonian Simulation" },
    { slug: "quantum-chemistry-simulation", term: "Quantum Chemistry Simulation" },
    { slug: "ising-model", term: "Ising Model" },
    { slug: "quantum-phase-transition", term: "Quantum Phase Transition" },
    { slug: "hamiltonian", term: "Hamiltonian" },
  ],
  misconceptions: [
    "Simple form does not mean solved. Arovas et al. stress that the 2D phase diagram, including whether and where it superconducts, remains controversial.",
    "The model is not about real atoms' full chemistry. It keeps one orbital per site and on-site repulsion only; it is a minimal model meant to capture correlation.",
    "A Mott insulator is not a band insulator. A half-filled band would conduct if U were zero; the insulating behaviour comes from repulsion.",
    "Quantum simulation of the Hubbard model is not yet beyond classical reach. Google's 8-site experiment was checked against exact classical numerics.",
  ],
  comparison: [
    "Hubbard vs Heisenberg: Hubbard has mobile electrons with charge and spin; at half filling and large U it reduces to the Heisenberg spin model with J = 4t²/U.",
    "Hubbard vs tight-binding: tight-binding is the U = 0 limit, solvable with single-particle bands.",
    "Exact diagonalisation vs DMRG and quantum Monte Carlo: exact methods are limited to small clusters; the review compares DMRG on ladders and cylinders and quantum Monte Carlo results, which do not always agree for the 2D model.",
    "Digital quantum simulation vs earlier observations: Google used gate circuits with Trotter steps; their paper notes that spin–charge separation had already been seen in solids (photoemission, tunnelling) and in cold-atom systems.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Hamiltonian", value: "H = −t Σ c†ᵢσcⱼσ + U Σ nᵢ↑nᵢ↓" },
    { label: "Large-U limit", value: "Heisenberg antiferromagnet with J = 4t²/U at half filling" },
    { label: "Qubits needed", value: "2 per site with Jordan–Wigner (16 for 8 sites)" },
    { label: "Google 2020", value: "8-site chain, 16 qubits, > 600 two-qubit gates, U/J = 3" },
    { label: "Open question", value: "Much of the 2D phase diagram remains controversial (Arovas et al.)" },
  ],
  article: [
    {
      h: "The two-site Hubbard model, solved exactly",
      p: [
        "The smallest non-trivial case is two sites with one spin-up and one spin-down electron. The four basis states are: both electrons on site 1, both on site 2, and two states with one on each site. Hopping connects the singly occupied states to the doubly occupied ones; U is the energy of double occupancy.",
        "In the spin-singlet sector the problem reduces to a 2 × 2 matrix and the ground-state energy is E₀ = (U − √(U² + 16t²))/2. We built the full Hamiltonian with explicit fermion signs in NumPy and compared. With t = 1: U = 0 gives −2 (two electrons in the bonding orbital), U = 4 gives −0.8284, U = 20 gives −0.1980 and U = 100 gives −0.0400. All four agree with the formula to 10⁻¹³.",
        "The large-U limit is the key physics. Expanding the square root gives E₀ ≈ −4t²/U: at U = 100, −4/100 = −0.04. Electrons sit one per site and lower their energy only through virtual hops onto the neighbour and back, which works only if their spins are opposite (Pauli exclusion forbids the hop for parallel spins). That energy difference is the antiferromagnetic exchange J = 4t²/U.",
      ],
      formula: [
        "H = −t Σ_σ (c†₁σc₂σ + c†₂σc₁σ) + U (n₁↑n₁↓ + n₂↑n₂↓)",
        "E₀ = (U − √(U² + 16t²)) / 2",
        "U ≫ t:  E₀ ≈ −4t²/U = −J",
      ],
    },
    {
      h: "The Hubbard square: checking a published table",
      p: [
        "Arovas et al. give a table for the four-site ring (the 'Hubbard square') with weak- and strong-coupling formulas for the ground-state energy. We diagonalised the square exactly for several electron numbers and values of U (t = 1) to check them.",
        "With two electrons (one up, one down) and small U, the table gives E₀ ≈ −4t + U/4 − (5/128)U²/t. At U = 0.1 that is −3.97539, and our diagonalisation gives −3.97539. For U ≫ t the table gives −2√2t − 4t²/U; at U = 100 that is −2.8684, and we get −2.8676 (the next-order correction accounts for the rest).",
        "At half filling (four electrons), the small-U formula −4t + 3U/4 − (13/128)U²/t gives −3.926 at U = 0.1, matching our −3.926, and the strong-coupling value −12t²/U gives −0.12 at U = 100, against our −0.11988. The −12t²/U is exactly the Heisenberg-ring energy −3J with J = 4t²/U, a direct check that the Hubbard model becomes a spin model at large U.",
      ],
      table: {
        head: ["U/t (half-filled square)", "Exact E₀ (QuantumAtlas)", "−4t + 3U/4", "−12t²/U"],
        rows: [
          ["0.1", "−3.926", "−3.925", "—"],
          ["1", "−3.341", "−3.250", "—"],
          ["4", "−2.103", "—", "−3.000"],
          ["8", "−1.320", "—", "−1.500"],
          ["20", "−0.586", "—", "−0.600"],
          ["100", "−0.120", "—", "−0.120"],
        ],
        caption: "Exact diagonalisation with NumPy on 10 December 2026, compared with the leading terms of the limits in Arovas et al., Table 2. Neither limit works near U ≈ 4–8, the regime of real materials.",
      },
    },
    {
      h: "Why quantum computers are pointed at it",
      p: [
        "The size of the problem grows quickly. For 8 sites with 2 up and 2 down electrons (the sector Google used), the Hilbert space has C(8, 2)² = 784 states, trivial for a laptop. A 4 × 4 lattice at half filling has C(16, 8)² ≈ 1.66 × 10⁸ states, still feasible with care. A 10 × 10 lattice at half filling has C(100, 50)² ≈ 1.0 × 10⁵⁸ states, far beyond any exact method; classical approaches must approximate, and the review documents where their answers disagree.",
        "On a qubit device the Jordan–Wigner mapping uses one qubit per spin-orbital, so 2N qubits for N sites, and the hopping terms become strings of Pauli operators. Google's 2020 experiment ran an 8-site chain on 16 qubits of a superconducting processor, with U/J = 3, two up and two down electrons, and Trotter steps of τ = 0.3ħ/J. They reported over 600 two-qubit gates in their circuits and used gate calibration and error mitigation to recover the separate spreading speeds of charge and spin densities.",
        "That experiment was checked against exact classical results, which is the honest situation today: hardware is learning to run Hubbard dynamics faithfully, but the sizes that would be classically intractable need far larger and cleaner devices.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Exchange coupling from Hubbard parameters",
      setup: "A material is modelled with t = 0.4 eV and U = 4 eV (illustrative values). Estimate the antiferromagnetic exchange J.",
      steps: [
        "J = 4t²/U.",
        "t² = 0.16 eV².",
        "J = 4 × 0.16 / 4 = 0.16 eV.",
      ],
      result: "J ≈ 0.16 eV. Spin physics happens on an energy scale ten times smaller than U, which is why magnetic order can survive at temperatures where charge is frozen.",
    },
    {
      title: "Qubit count with Jordan–Wigner",
      setup: "How many qubits are needed to encode a 6 × 6 Hubbard lattice?",
      steps: [
        "Sites: 36.",
        "Two spin-orbitals per site: 72.",
        "One qubit per spin-orbital: 72 qubits.",
      ],
      result: "72 qubits, before any ancillas or error-correction overhead. Circuit depth, not qubit count, is usually the harder limit.",
    },
    {
      title: "Dimer energy at intermediate U",
      setup: "Compute the two-site ground-state energy at U = 8, t = 1, and compare with the large-U estimate.",
      steps: [
        "E₀ = (8 − √(64 + 16))/2 = (8 − 8.944)/2 = −0.472.",
        "Large-U estimate: −4/8 = −0.5.",
        "Error of the estimate: about 6%.",
      ],
      result: "−0.472 exactly (our NumPy diagonalisation gives −0.47214). Even at U/t = 8 the perturbative answer is only approximate.",
    },
  ],
  practice: [
    { q: "What does n = 1 mean in the Hubbard model?", a: "Half filling: on average one electron per site." },
    { q: "Why is the large-U exchange antiferromagnetic?", a: "Virtual hopping to a neighbour and back lowers the energy only for opposite spins; Pauli exclusion blocks it for parallel spins." },
    { q: "How many qubits did Google use for its 8-site chain?", a: "16, two per site, one for each spin species." },
    { q: "What is E₀ of the two-site model at U = 0, t = 1?", a: "−2: both electrons in the bonding orbital, each contributing −t." },
    { q: "What does the half-filled Hubbard model become at large U?", a: "The Heisenberg antiferromagnet with J = 4t²/U." },
  ],
  tryIt: [
    { label: "Heisenberg model: the large-U limit", href: "/dictionary/heisenberg-model" },
    { label: "Fermions and why their signs matter", href: "/dictionary/fermion" },
    { label: "Hamiltonian simulation", href: "/dictionary/hamiltonian-simulation" },
  ],
  sources: [
    {
      label: "Arovas, Berg, Kivelson and Raghu, The Hubbard Model, arXiv:2103.12097",
      note: "arXiv abstract page and PDF opened 10 December 2026. Hamiltonian, symmetries, Hubbard-square table (Table 2), strong-coupling t–J form, statement that the phase diagram remains controversial.",
      href: "https://arxiv.org/abs/2103.12097",
    },
    {
      label: "Google AI Quantum and collaborators, Observation of separated dynamics of charge and spin in the Fermi-Hubbard model, arXiv:2010.07965",
      note: "arXiv abstract page and PDF opened 10 December 2026. 8-site chain on 16 qubits, over 600 two-qubit gates, U/J = 3, Trotter step 0.3ħ/J, N↑ = N↓ = 2.",
      href: "https://arxiv.org/abs/2010.07965",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Exact diagonalisation of the two-site and four-site Hubbard models with explicit fermion signs, comparison with Arovas et al.'s limits, and Hilbert-space dimensions, computed with NumPy on 10 December 2026.",
    },
  ],
};
