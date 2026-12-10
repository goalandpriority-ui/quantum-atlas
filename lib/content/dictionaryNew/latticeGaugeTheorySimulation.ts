import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const latticeGaugeTheorySimulation: DictionaryTerm = {
  slug: "lattice-gauge-theory-simulation",
  term: "Lattice Gauge Theory Simulation",
  shortDefinition: "Using a quantum computer to simulate gauge theories, the theories of forces such as electromagnetism and the strong force, on a discretised space lattice. The aim is real-time dynamics (particle collisions, pair creation, matter at high density) where classical Monte Carlo methods suffer from sign problems. The first digital demonstration, in 2016, simulated electron–positron pair creation in the one-dimensional Schwinger model on four trapped-ion qubits.",
  category: "Applications",
  definition: "Gauge theories describe how matter particles interact through force-carrying fields, with a local symmetry (gauge invariance) that ties the two together through Gauss's law. Lattice gauge theory puts matter on the sites and the gauge field on the links of a grid, which makes the theory computable. Classically, lattice QCD is evaluated with Monte Carlo sampling in imaginary time, which works well for static properties but, as the Snowmass review by Bauer and co-authors explains, is hampered by sign problems for real-time dynamics, such as collider events, and for matter at finite density. A quantum computer can represent the lattice wavefunction directly and evolve it in real time. The practical steps are: truncate the volume, discretise space, digitise or truncate the gauge field's infinite Hilbert space on each link, map fermions to qubits, and enforce or exploit Gauss's law. Martinez et al. (2016) did this for the Schwinger model, quantum electrodynamics in one space dimension, which shares confinement, chiral symmetry breaking and a topological theta vacuum with QCD. They eliminated the gauge field using Gauss's law, leaving four spins with long-range interactions, and ran over 200 gates on a trapped-ion processor to watch the vacuum decay into electron–positron pairs.",
  technicalDefinition: "Kogut–Susskind Hamiltonian of the lattice Schwinger model (Martinez et al., Eq. 1): Ĥ = −iw Σₙ [Φ̂†ₙ e^{iθ̂ₙ} Φ̂ₙ₊₁ − h.c.] + J Σₙ L̂ₙ² + m Σₙ (−1)ⁿ Φ̂†ₙΦ̂ₙ, with w = 1/(2a), J = g²a/2, staggered fermions (electrons on odd sites, positrons as holes on even sites), and link operators [θ̂ₙ, L̂ₘ] = iδₙₘ. After a Jordan–Wigner transformation, Gauss's law L̂ₙ − L̂ₙ₋₁ = ½[σᶻₙ + (−1)ⁿ] fixes every L̂ₙ from the spins (with a chosen background field), so the gauge field can be removed. The result is Ĥ_S = Ĥ_ZZ + Ĥ_± + Ĥ_Z with nearest-neighbour hopping Ĥ_± = w Σ(σ⁺ₙσ⁻ₙ₊₁ + h.c.) and long-range ZZ terms from the electric energy, Ĥ_ZZ = (J/2) Σ_{m<n} (N − n) σᶻₘσᶻₙ. Observables: particle density ν(t) = (1/2N) Σₗ⟨(−1)ˡσᶻₗ(t) + 1⟩ and the vacuum persistence (Loschmidt echo) |G(t)|² = |⟨vac|e^{−iĤt}|vac⟩|².",
  analogy: "Simulating weather on a grid of cities, where the 'wind' between neighbouring cities must always balance what each city sends out. Gauge theory is that kind of bookkeeping for forces: the field on each road is fixed by the charges in the towns. In one dimension you can drop the roads entirely and just track the towns, because the bookkeeping tells you the field.",
  useCases: [
    "Real-time dynamics of particle collisions and string breaking, beyond Monte Carlo reach",
    "Dense nuclear matter and early-universe physics where sign problems block classical methods",
    "Benchmark problems for quantum hardware with built-in physical checks (Gauss's law)",
    "Testing truncation, digitisation and error-mitigation strategies for quantum field theory",
  ],
  relatedTerms: [
    { slug: "hamiltonian-simulation", term: "Hamiltonian Simulation" },
    { slug: "fermion", term: "Fermion" },
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "hubbard-model", term: "Hubbard Model" },
    { slug: "quantum-advantage", term: "Quantum Advantage" },
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "quantum-chemistry-simulation", term: "Quantum Chemistry Simulation" },
  ],
  misconceptions: [
    "Quantum simulation of QCD is not available today. The demonstrated cases are small 1D or few-site models; full 3D QCD needs far larger, error-corrected machines.",
    "A lattice simulation is not automatically the continuum theory. Bauer et al. list volume truncation, lattice spacing, field truncation, time-discretisation errors and renormalisation as systematic effects to control.",
    "Gauge invariance does not come for free on hardware. Noise can push the state out of the physical (Gauss-law-obeying) subspace; Martinez et al. avoided this by eliminating the gauge field, at the cost of long-range interactions.",
    "Classical lattice QCD is not obsolete. Monte Carlo methods remain highly successful for static, zero-density quantities; quantum methods target what they cannot do.",
  ],
  comparison: [
    "Quantum vs Monte Carlo lattice gauge theory: Monte Carlo samples Euclidean (imaginary-time) paths and fails with sign problems; quantum simulation evolves states in real time.",
    "Eliminating vs keeping the gauge field: elimination (possible in 1D) saves qubits but gives long-range couplings; keeping link registers stays local but needs field truncation and more qubits.",
    "Digital vs analogue: Martinez et al. used gate sequences on ions; analogue proposals engineer the gauge Hamiltonian directly in atoms.",
    "Schwinger model vs QCD: the Schwinger model has a U(1) gauge field in 1+1 dimensions; QCD has SU(3) gluons in 3+1 dimensions, with far larger link Hilbert spaces.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "First digital demonstration", value: "Schwinger model, 4 trapped-ion qubits, over 200 gates (Martinez et al., 2016)" },
    { label: "Classical obstacle", value: "Sign problems in real-time and finite-density Monte Carlo (Bauer et al.)" },
    { label: "Gauss law (1D)", value: "Lₙ − Lₙ₋₁ = ½[σᶻₙ + (−1)ⁿ]: fixes the field from the charges" },
    { label: "Observed physics", value: "Pair creation, vacuum decay (Loschmidt echo), entanglement growth" },
    { label: "Systematics", value: "Volume, lattice spacing, field truncation, time discretisation" },
  ],
  article: [
    {
      h: "From the Schwinger model to four spins",
      p: [
        "The Kogut–Susskind formulation puts one fermion mode on each lattice site. Electrons sit on odd sites and positrons appear as holes on even sites, so the mass term carries a staggered sign. Each link between sites n and n + 1 carries an electric field L̂ₙ and its conjugate θ̂ₙ. Hopping creates or destroys an electron–positron pair while changing the field on the link between them.",
        "Martinez et al. first mapped the fermions to spins with a Jordan–Wigner transformation. In one dimension, Gauss's law then fixes the electric field on every link from the spins to its left. Substituting it into the electric energy J Σ L̂ₙ² removes the gauge field completely. What is left is a spin chain with nearest-neighbour flip terms and long-range ZZ couplings, ideal for trapped ions, whose native Mølmer–Sørensen interaction couples all ions at once.",
        "The qubit saving is large. With the field kept, each link needs a register. Truncating Lₙ to the three values −1, 0, +1 needs 2 qubits per link (our illustration), so four sites need 4 + 3 × 2 = 10 qubits, and the register must be policed to stay in the Gauss-law subspace. After elimination the same physics fits in 4 qubits, and charge conservation further restricts the dynamics to the 6 states with total σᶻ = 0.",
      ],
      formula: [
        "Ĥ = −iw Σ [Φ†ₙ e^{iθₙ} Φₙ₊₁ − h.c.] + J Σ Lₙ² + m Σ (−1)ⁿ Φ†ₙΦₙ",
        "Gauss: Lₙ − Lₙ₋₁ = ½ [σᶻₙ + (−1)ⁿ]",
        "ν(t) = (1/2N) Σₗ ⟨(−1)ˡ σᶻₗ(t) + 1⟩",
      ],
    },
    {
      h: "Pair creation, simulated",
      p: [
        "We rebuilt the four-site spin model in NumPy: hopping w Σ(σ⁺σ⁻ + h.c.), staggered mass (m/2) Σ(−1)ˡσᶻₗ, and electric energy J Σ Lₙ² with Lₙ obtained from Gauss's law (zero background field). We started from the bare vacuum (ν = 0) and evolved exactly with J = w = 1, as in the paper's main figures.",
        "For a light particle, m/w = 0.1, the particle density peaked at ν = 0.584 near wt = 1.0. Since ν = 0.5 means one pair on average for N = 4, the vacuum briefly holds more than one pair. The vacuum persistence |G|² fell as low as 0.051. For m/w = 2, ν peaked at only 0.175, earlier (wt = 0.54), and |G|² never dropped below 0.666.",
        "That matches the qualitative statement in Martinez et al.: larger masses raise the cost of pair creation, giving faster oscillations with suppressed amplitude. The paper's measured curves, after more than 200 gates, agreed with theory once a simple decoherence model was included.",
      ],
      table: {
        head: ["m / w", "Peak ν", "Time of peak (wt)", "Minimum |G(t)|²", "Ground-state ν"],
        rows: [
          ["0.1", "0.584", "1.01", "0.051", "0.232"],
          ["0.5", "0.463", "0.89", "0.201", "0.154"],
          ["1.0", "0.332", "0.74", "0.405", "0.099"],
          ["2.0", "0.175", "0.54", "0.666", "0.047"],
        ],
        caption: "QuantumAtlas exact simulation of the 4-site lattice Schwinger model in spin form, J = w = 1, start from the bare vacuum, t from 0 to 6/w in steps of 0.01, 10 December 2026. Simulation, not hardware.",
      },
    },
    {
      h: "Why the field is interested, and what stands in the way",
      p: [
        "Bauer et al.'s Snowmass review sets out the motivation. Collider events involve hadrons, so their description is non-perturbative. They also involve real-time dynamics, where standard lattice Monte Carlo is blocked by sign problems; today such events are modelled with perturbation theory, parton showers built on classical emission probabilities, and phenomenological hadronisation models. Matter at high density, relevant to neutron stars and heavy-ion collisions, has a similar sign problem.",
        "The same review lists the costs. A finite machine forces truncation of the volume, a lattice spacing, a digitisation of field values on each link, and a time step or analogue approximation. Each introduces systematic error that must be controlled and extrapolated away, and renormalisation has to be handled as the lattice is refined.",
        "This is why near-term work focuses on 1D models such as the Schwinger model. They have analytic and classical checks, built-in conservation laws to flag errors, and enough of QCD's features (confinement, theta vacuum) to make lessons transferable.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Particle density of a basis state",
      setup: "For N = 4 sites, the vacuum has (−1)ˡσᶻₗ = −1 on every site. One hop flips sites 2 and 3. What is ν?",
      steps: [
        "ν = (1/2N) Σ [(−1)ˡσᶻₗ + 1]: each unflipped site contributes 0 and each flipped site contributes 2.",
        "Two flipped sites: Σ = 4.",
        "ν = 4 / (2 × 4) = 0.5.",
      ],
      result: "ν = 0.5, one electron–positron pair, matching Martinez et al.'s statement that ν = 0.5 corresponds to one pair on average.",
    },
    {
      title: "Electric field from Gauss's law",
      setup: "With zero background field, compute L₁, L₂ and L₃ for the one-pair state above (sites 2 and 3 flipped).",
      steps: [
        "Lₙ = Σ_{l≤n} [σᶻₗ + (−1)ˡ]/2. In the vacuum, σᶻₗ = −(−1)ˡ so every term is 0.",
        "Site 2 flipped: σᶻ₂ = +1 instead of −1, so its term is (1 + 1)/2 = 1. Site 3 flipped: σᶻ₃ = −1 instead of +1, term (−1 − 1)/2 = −1.",
        "L₁ = 0, L₂ = 1, L₃ = 1 − 1 = 0.",
      ],
      result: "Only the link between the pair carries flux, costing J × 1² = J. A wider pair would stretch the flux over more links, costing more: that linear cost is confinement in the Schwinger model.",
    },
    {
      title: "Qubits with and without the gauge field",
      setup: "A chain of 20 sites, link field truncated to 5 values (−2 … 2). Count qubits both ways.",
      steps: [
        "5 values need ⌈log₂ 5⌉ = 3 qubits per link; 19 links → 57 qubits.",
        "Plus 20 site qubits: 77 qubits.",
        "With the field eliminated: 20 qubits.",
      ],
      result: "77 vs 20 qubits. In 1D elimination wins on qubits but needs all-to-all ZZ couplings; in 2D and 3D elimination is not available, so link registers are unavoidable.",
    },
  ],
  practice: [
    { q: "Why can't classical Monte Carlo easily compute real-time gauge dynamics?", a: "Real-time and finite-density path integrals have sign problems, so importance sampling needs exponentially many samples." },
    { q: "What did Martinez et al. simulate, and on what hardware?", a: "The lattice Schwinger model (1+1D QED) with four trapped-ion qubits." },
    { q: "How did they remove the gauge field?", a: "With Gauss's law, which in 1D fixes each link's field from the charges, leaving a spin model with long-range interactions." },
    { q: "What does |G(t)|² measure?", a: "The probability that the system is still in the bare vacuum: the vacuum persistence, or Loschmidt echo." },
    { q: "Name two systematic errors in lattice quantum simulation.", a: "Any two of: finite volume, lattice spacing, field truncation or digitisation, time discretisation." },
  ],
  tryIt: [
    { label: "Hamiltonian simulation", href: "/dictionary/hamiltonian-simulation" },
    { label: "Fermions and Jordan–Wigner-style mappings", href: "/dictionary/fermion" },
    { label: "Trapped-ion qubits", href: "/dictionary/trapped-ion-qubit" },
  ],
  sources: [
    {
      label: "Martinez et al., Real-time dynamics of lattice gauge theories with a few-qubit quantum computer, arXiv:1605.04570",
      note: "arXiv abstract page and PDF opened 10 December 2026. Kogut–Susskind Hamiltonian (Eq. 1), Gauss-law elimination, Ĥ_ZZ form, ν(t) definition, over 200 gates, mass dependence, Loschmidt echo.",
      href: "https://arxiv.org/abs/1605.04570",
    },
    {
      label: "Bauer et al., Quantum Simulation for High Energy Physics (Snowmass 2021), arXiv:2204.03381",
      note: "arXiv abstract page and PDF opened 10 December 2026. Sign problems for real-time and dense matter, current collider modelling, truncation and digitisation systematics.",
      href: "https://arxiv.org/abs/2204.03381",
    },
    {
      label: "QuantumAtlas calculation",
      note: "4-site Schwinger spin-model time evolution for four masses, Gauss-law field values and qubit counts with link registers, computed with NumPy on 10 December 2026. Simulation, not hardware.",
    },
  ],
};
