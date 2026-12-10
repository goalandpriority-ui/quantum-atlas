import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy/SciPy on 10 Dec 2026.
export const quantumPhaseTransition: DictionaryTerm = {
  slug: "quantum-phase-transition",
  term: "Quantum Phase Transition",
  shortDefinition: "A sudden change in the ground state of a many-body system at zero temperature, driven by a non-thermal parameter such as a magnetic field, pressure or laser detuning rather than by heat. Order is destroyed by quantum fluctuations. Near the critical point the energy gap closes, which is why quantum annealers and adiabatic state preparation slow down there, and why Rydberg-atom and superconducting simulators are used to study these transitions.",
  category: "Core Principles",
  definition: "Ordinary phase transitions, such as melting, happen when temperature is raised and thermal fluctuations destroy order. Vojta's review describes a different class: transitions at absolute zero, reached by tuning a non-thermal parameter such as pressure, magnetic field or chemical composition, where order is destroyed solely by quantum fluctuations rooted in the uncertainty principle. The textbook example is the transverse-field Ising model. Vojta's experimental example is LiHoF₄, whose holmium spins order ferromagnetically below about 1.5 K; a transverse field of about 50 kOe destroys the order even at zero temperature, at a quantum critical point. Although the transition sits at T = 0, its influence extends to a 'quantum critical' region at finite temperature. Near the critical point the correlation length diverges as ξ ∝ |r − r_c|^−ν and the characteristic energy (the gap) vanishes as |r − r_c|^{νz}, where z is the dynamical exponent. For quantum computing this has two consequences. Annealing and adiabatic algorithms must pass through such transitions, and the small gap there sets how slowly they must run. And programmable simulators now study transitions directly: Bernien et al. drove a 51-atom Rydberg chain into ordered Z₂ phases, and King et al. annealed a 2000-qubit Ising chain through its critical point.",
  technicalDefinition: "A ground-state energy E₀(r) of H(r) = H₀ + rH₁ is non-analytic at r = r_c in the thermodynamic limit. Scaling near the quantum critical point (QCP): ξ ∝ |t|^−ν with t = (r − r_c)/r_c, correlation time τ_c ∝ ξ^z ∝ |t|^{−νz}, characteristic energy ħω_c ∝ |t|^{νz}. Quantum effects dominate when ħω_c > k_BT, giving crossover lines k_BT ∝ |r − r_c|^{νz} that bound the quantum critical region. Quantum–classical mapping: identifying 1/k_BT with an imaginary-time extent turns a d-dimensional quantum transition into a (d + z)-dimensional classical one; Vojta shows the 1D classical Ising chain's transfer matrix M = e^{J/T}(1 + e^{−2J/T}σˣ) has the form of a single quantum spin in a transverse field. In finite systems the gap at the transition scales as a power of 1/N; Bernien et al. note it scales as 1/N for their Rydberg chain.",
  analogy: "Water freezing because you cool it is a thermal transition. A quantum phase transition is like keeping the water at absolute zero but slowly changing the rules (say, the strength of a magnetic field) until the frozen pattern suddenly can no longer hold, because the particles' own quantum restlessness becomes stronger than the force keeping them in line.",
  useCases: [
    "Understanding where adiabatic algorithms and quantum annealers slow down (gap minima)",
    "Benchmarks for analogue and digital quantum simulators (Rydberg arrays, annealers)",
    "Explaining puzzles in heavy-fermion compounds, rare-earth magnetic insulators and high-temperature superconductors, examples Vojta lists",
    "Testing Kibble–Zurek predictions for defects created when a transition is crossed at finite speed",
  ],
  relatedTerms: [
    { slug: "ising-model", term: "Ising Model" },
    { slug: "quantum-annealing", term: "Quantum Annealing" },
    { slug: "adiabatic-theorem", term: "Adiabatic Theorem" },
    { slug: "rydberg-blockade", term: "Rydberg Blockade" },
    { slug: "ground-state", term: "Ground State" },
    { slug: "heisenberg-model", term: "Heisenberg Model" },
    { slug: "spin-glass", term: "Spin Glass" },
  ],
  misconceptions: [
    "A quantum phase transition is not irrelevant because T = 0 is unreachable. Vojta stresses that the quantum critical point controls a whole region of the finite-temperature phase diagram.",
    "Not every abrupt change in a quantum computer's output is a phase transition. A true transition needs the thermodynamic limit; in finite systems one sees a smooth crossover with a minimum gap.",
    "Quantum phase transitions are not driven by temperature. The control parameter is a field, pressure, coupling or detuning; temperature only blurs the transition.",
    "Small gaps at the transition are not just a hardware problem. They are a property of the Hamiltonian, so any adiabatic method must slow down there.",
  ],
  comparison: [
    "Quantum vs classical (thermal) phase transition: the first is driven by quantum fluctuations at T = 0 with a non-thermal parameter; the second by thermal fluctuations as T changes.",
    "Clean transition vs glassy phase: at a clean continuous transition the gap closes as a power of 1/N (our Rydberg and Ising numbers); the Abbas et al. optimisation review notes that in the glassy phase met during annealing of hard problems the gap closes exponentially with size.",
    "Quantum critical point vs quantum critical region: the point is a single parameter value at T = 0; the region is the fan above it at finite T where critical behaviour is still visible.",
    "Adiabatic crossing vs quench: a slow sweep follows the ground state and creates few defects; a sudden quench (as in Bernien et al.'s oscillation experiments) creates many excitations.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Driver", value: "Quantum fluctuations at T = 0, tuned by field, pressure, composition or detuning" },
    { label: "Scaling", value: "ξ ∝ |t|^−ν, gap ∝ |t|^{νz}" },
    { label: "LiHoF₄ (Vojta)", value: "Ordered below ≈ 1.5 K; QCP at ≈ 50 kOe transverse field" },
    { label: "Rydberg chain (Bernien et al.)", value: "51 atoms; Z₂ transition near Δ ≈ 0.5Ω; 5.4 domain walls after correction" },
    { label: "Annealer (King et al.)", value: "2000-qubit Ising chain annealed coherently through the QCP" },
  ],
  article: [
    {
      h: "The transverse-field Ising chain as the reference case",
      p: [
        "For H = −J Σ ZᵢZᵢ₊₁ − h Σ Xᵢ, the ground state is ferromagnetically ordered for h < J and disordered for h > J. In our Ising-model entry we diagonalised chains of 8–12 spins and confirmed with the exact free-fermion dispersion that the infinite-chain gap is 2|J − h|. That linear vanishing means νz = 1 for this transition.",
        "At the critical point itself, a finite chain still has a gap, but it shrinks with size. Our exact diagonalisation gave gap × N ≈ 1.58, 1.57, 1.57 for N = 8, 10, 12, so the gap falls as 1/N, the signature of z = 1.",
        "Vojta uses the same model to explain the quantum–classical mapping. The transfer matrix of a classical Ising chain, M = [[e^{J/T}, e^{−J/T}], [e^{−J/T}, e^{J/T}]], equals e^{J/T}(1 + e^{−2J/T}σˣ), which has the form of a single quantum spin in a transverse field. More generally, a quantum system in d dimensions behaves like a classical one in d + z dimensions, with imaginary time as the extra direction.",
      ],
      formula: [
        "H = −J Σ ZᵢZᵢ₊₁ − h Σ Xᵢ,  critical point h = J",
        "Gap = 2|J − h|  ⇒  νz = 1",
        "ξ ∝ |t|^−ν,  τ_c ∝ ξ^z,  ħω_c ∝ |t|^{νz}",
      ],
    },
    {
      h: "A Rydberg-atom transition, simulated",
      p: [
        "Bernien et al. trapped up to 51 rubidium atoms in optical tweezers and drove them to the Rydberg state 70S₁/₂ with Rabi frequency Ω = 2π × 2 MHz. Strong interactions prevent neighbouring atoms from both being excited (the Rydberg blockade, radius about 9 µm). Sweeping the laser detuning Δ from negative to positive takes the chain from a disordered state into a crystal where every other atom is excited, the Z₂ phase. With closer spacings they also saw Z₃ and Z₄ order.",
        "We simulated a 7-atom version with their Hamiltonian, H/ħ = Σ (Ω/2)σˣᵢ − Δ Σ nᵢ + Σ Vᵢⱼnᵢnⱼ, using their nearest-neighbour interaction 2π × 24 MHz and 1/r⁶ fall-off, and a linear sweep of Δ from −2π × 14 to +2π × 14 MHz (our illustrative protocol, not theirs). The probability of ending in the perfect Z₂ state was 0.003 for a 0.1 µs sweep, 0.008 for 0.3 µs, 0.17 for 1 µs and 0.59 for 3 µs. Fast sweeps leave the system excited; slow sweeps follow the ground state.",
        "The reason is the gap. We computed the minimum gap along the sweep for chains of 7, 9, 11 and 13 atoms: 0.94, 0.78, 0.67 and 0.58 MHz, with the minimum near Δ ≈ 1.2–1.6 MHz, i.e. Δ/Ω ≈ 0.6–0.8. The gap shrinks roughly like 1/N (gap × N rises only slowly, from 6.6 to 7.6), in line with Bernien et al.'s statement that the gap scales as 1/N, and the minimum sits at positive Δ/Ω, consistent with their measured transition near Δ ≈ 0.5Ω in 51 atoms.",
      ],
      table: {
        head: ["Atoms N", "Minimum gap (MHz)", "Δ at minimum (MHz)", "Gap × N"],
        rows: [
          ["7", "0.938", "1.2", "6.57"],
          ["9", "0.782", "1.4", "7.04"],
          ["11", "0.666", "1.6", "7.33"],
          ["13", "0.584", "1.6", "7.59"],
        ],
        caption: "QuantumAtlas simulation with NumPy and SciPy sparse eigensolvers, Ω = 2π × 2 MHz, V₁ = 2π × 24 MHz with 1/r⁶ tails, open chains, Δ grid step 0.2 MHz, 10 December 2026. Simulation, not experiment.",
      },
    },
    {
      h: "What experiments see when crossing a transition",
      p: [
        "Because the gap is smallest at the transition, a sweep at finite speed creates defects there. In Bernien et al.'s 51-atom chain these defects are domain walls: two neighbouring atoms in the same state. From 18,439 runs at Δ = 2π × 14 MHz they measured an average of 9.01 domain walls, or 5.4 after correcting for detection errors, and attributed them to non-adiabatic transitions at the critical point plus spontaneous emission (about 1.1 photons scattered per microsecond for the whole array). The variance of the domain-wall density peaked at the transition, a standard signature of criticality.",
        "King et al. did the analogous experiment with a superconducting annealer: a 1D transverse-field Ising chain of up to 2000 qubits, annealed in as little as a few nanoseconds. In the fast, coherent regime the kink density followed the quantum Kibble–Zurek prediction, falling as t_a^(−1/2), with no fitting parameters.",
        "Vojta's LiHoF₄ example shows the same physics in a natural material: the ordered phase is bounded by a line of thermal transitions that ends at the quantum critical point at about 50 kOe.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How the gap scales near a QCP",
      setup: "For the transverse-field Ising chain, gap = 2|J − h|. Compare h = 0.9J and h = 0.99J.",
      steps: [
        "h = 0.9J: gap = 2 × 0.1J = 0.2J.",
        "h = 0.99J: gap = 2 × 0.01J = 0.02J.",
        "Moving ten times closer to the critical point shrinks the gap tenfold, since νz = 1.",
      ],
      result: "0.2J vs 0.02J. With νz = 2 the same move would shrink the gap a hundredfold.",
    },
    {
      title: "Adiabatic time from the minimum gap",
      setup: "Using T ∝ 1/Δ²_min and our simulated Rydberg gaps, compare N = 7 and N = 13.",
      steps: [
        "Gap ratio: 0.938 / 0.584 = 1.61.",
        "Time ratio: 1.61² = 2.58.",
        "Doubling N roughly multiplies the required sweep time by 2.6.",
      ],
      result: "A polynomially closing gap means a polynomially growing sweep time. This is the benign case; the Abbas et al. review notes exponentially closing gaps in the glassy phase of hard optimisation problems.",
    },
    {
      title: "Where quantum criticality is visible at finite temperature",
      setup: "With ħω_c ∝ |r − r_c|^{νz}, quantum effects dominate when ħω_c > k_BT. For νz = 1, how does the crossover temperature change if |r − r_c| doubles?",
      steps: [
        "k_BT_cross ∝ |r − r_c|^{νz} = |r − r_c|.",
        "Doubling the distance doubles the crossover temperature.",
        "So the quantum critical region opens up as a fan above the QCP.",
      ],
      result: "The crossover temperature grows linearly with distance from the QCP when νz = 1, producing the fan-shaped quantum critical region in Vojta's phase diagrams.",
    },
  ],
  practice: [
    { q: "What drives a quantum phase transition?", a: "Quantum fluctuations at zero temperature, as a non-thermal parameter such as field, pressure or detuning is varied." },
    { q: "Where is the critical point of H = −JΣZZ − hΣX in 1D?", a: "At h = J." },
    { q: "Why do annealers slow down near a phase transition?", a: "The energy gap is smallest there, and adiabatic run time grows as the inverse gap squared." },
    { q: "What did Bernien et al. use as a sign of the transition in 51 atoms?", a: "A drop in domain-wall density and a peak in its variance near Δ ≈ 0.5Ω." },
    { q: "Which material does Vojta use as an example, and at what field is its QCP?", a: "LiHoF₄, at a transverse field of about 50 kOe." },
  ],
  tryIt: [
    { label: "Ising model: exact diagonalisation of the transverse-field chain", href: "/dictionary/ising-model" },
    { label: "Quantum annealing", href: "/dictionary/quantum-annealing" },
    { label: "Neutral-atom qubits", href: "/dictionary/neutral-atom-qubit" },
  ],
  sources: [
    {
      label: "Vojta, Quantum phase transitions, arXiv:cond-mat/0309604",
      note: "arXiv abstract page and PDF opened 10 December 2026. Definition, scaling relations, quantum critical region, quantum–classical mapping, transverse-field Ising model, LiHoF₄ (≈ 1.5 K, ≈ 50 kOe).",
      href: "https://arxiv.org/abs/cond-mat/0309604",
    },
    {
      label: "Bernien et al., Probing many-body dynamics on a 51-atom quantum simulator, arXiv:1707.04344",
      note: "arXiv abstract page and PDF opened 10 December 2026. Rydberg Hamiltonian, Ω = 2π × 2 MHz, blockade radius 9 µm, V = 2π × 24 MHz, Z₂/Z₃/Z₄ order, domain walls 9.01 and 5.4, transition near Δ ≈ 0.5Ω, 1/N gap scaling.",
      href: "https://arxiv.org/abs/1707.04344",
    },
    {
      label: "King et al., Coherent quantum annealing in a programmable 2000-qubit Ising chain, arXiv:2202.05847",
      note: "arXiv abstract page and PDF opened 10 December 2026. Coherent annealing through the QCP, Kibble–Zurek kink scaling.",
      href: "https://arxiv.org/abs/2202.05847",
    },
    {
      label: "Abbas et al., Challenges and Opportunities in Quantum Optimization, arXiv:2312.02279",
      note: "arXiv abstract page and PDF opened 10 December 2026. Quantum phase transitions during annealing and exponential gap closing in the glassy phase.",
      href: "https://arxiv.org/abs/2312.02279",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Rydberg-chain sweeps (N = 7) and minimum gaps (N = 7–13), transverse-field Ising gaps from our Ising-model entry, computed with NumPy and SciPy on 10 December 2026. Simulations, not experiments.",
    },
  ],
};
