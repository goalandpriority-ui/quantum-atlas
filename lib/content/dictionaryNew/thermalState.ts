import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const thermalState: DictionaryTerm = {
  slug: "thermal-state",
  term: "Thermal State",
  shortDefinition: "The mixed state a system settles into when it is in equilibrium with an environment at temperature T: ρ = e^{−H/kT}/Z, the Gibbs state, in which each energy level is occupied with a Boltzmann weight.",
  category: "Core Principles",
  definition: "A thermal state describes a quantum system that has been in contact with a bath long enough to reach equilibrium. Lower energy levels are more likely to be occupied, and how strongly they are favoured depends on the ratio of the level spacing to kT. For a qubit, this sets how often it starts in |1⟩ by accident, which directly limits initialization fidelity. This is one of the main reasons superconducting qubits are run at tens of millikelvin in a dilution refrigerator. Thermal states are also targets of quantum algorithms, because sampling from them is hard for many systems and is needed in chemistry, materials science and optimisation.",
  technicalDefinition: "For a Hamiltonian H and inverse temperature β = 1/(kT), the Gibbs state is ρ_β = e^{−βH}/Z with partition function Z = Tr e^{−βH}. In the energy eigenbasis it is diagonal with populations p_n = e^{−βE_n}/Z, so it has no coherence between energy levels. It is the unique state that minimises the free energy F(ρ) = Tr(ρH) − kT S(ρ), and it maximises the von Neumann entropy at fixed mean energy. For a two-level system with splitting hν, p_exc = 1/(e^{hν/kT} + 1). For a harmonic mode, the mean occupation is n̄ = 1/(e^{hν/kT} − 1) (Bose–Einstein). As T → 0 the thermal state tends to the ground state (or a uniform mixture over a degenerate ground space); as T → ∞ it tends to I/d.",
  analogy: "Picture a bookshelf with several shelves at different heights, and books that are randomly jostled by a shaking room. Lifting a book to a high shelf takes energy, so most books end up low. If the room shakes harder (higher temperature), more books end up on the higher shelves. The thermal state is the steady pattern of shelf occupancy for a given amount of shaking.",
  useCases: [
    "Estimating residual excited-state population and initialization error of qubits",
    "Setting cryogenic temperature targets for superconducting and spin qubits",
    "Gibbs sampling and quantum thermodynamics algorithms",
    "Modelling the starting point of NMR and ensemble quantum experiments",
  ],
  relatedTerms: [
    { slug: "mixed-state", term: "Mixed State" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "von-neumann-entropy", term: "Von Neumann Entropy" },
    { slug: "ground-state", term: "Ground State" },
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "dilution-refrigerator", term: "Dilution Refrigerator" },
  ],
  misconceptions: [
    "A thermal state is not a superposition of energy levels. It is a classical mixture, diagonal in the energy basis.",
    "Fridge temperature is not the qubit's temperature. One measured 3D transmon had an effective temperature of 35 mK, with its excited-state population levelling off near 0.1%, while dilution refrigerators run at about 10 to 20 mK.",
    "Higher temperature does not just add noise linearly; populations depend exponentially on hν/kT.",
  ],
  comparison: [
    "Thermal state versus ground state: the ground state is the T → 0 limit; at finite temperature, excited levels have exponentially small but non-zero weight.",
    "Thermal state versus maximally mixed state: I/d is the T → ∞ limit; any finite temperature still favours low energies.",
    "Thermal state versus steady state of a driven system: a driven, dissipative system can settle into a non-thermal steady state; only an undriven system in contact with a single bath relaxes to a Gibbs state.",
    "Thermal state versus pure thermal-looking states: a typical pure state of a large system can make small subsystems look thermal (eigenstate thermalisation), even though the whole is pure.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Definition", value: "ρ = e^{−H/kT} / Tr e^{−H/kT}" },
    { label: "Qubit excited population", value: "1 / (e^{hν/kT} + 1)" },
    { label: "Harmonic mode occupation", value: "n̄ = 1 / (e^{hν/kT} − 1)" },
    { label: "Variational property", value: "Minimises F = ⟨H⟩ − kT S" },
  ],
  article: [
    {
      h: "Boltzmann weights in practice",
      p: [
        "The key number is x = hν/kT, the level spacing divided by the thermal energy. For x ≫ 1, the excited population is about e^{−x}; for x ≪ 1, the levels are almost equally populated. A useful rule of thumb: 1 GHz corresponds to 48 mK. A 6 GHz transmon therefore has x ≈ 7.2 at 40 mK, giving an excited population below 0.1%. Halving the frequency or doubling the temperature halves x and raises the population by a factor of roughly e^{3.6} ≈ 36.",
        "Spin qubits and NMR are at the other extreme. A nuclear spin at a few hundred MHz, or an electron spin at a few GHz, at room temperature has x ≈ 10⁻⁴ to 10⁻³. The thermal state is almost I/2, with a tiny polarisation. NMR quantum computing worked with such pseudo-pure states, and NV centres overcome it by optical pumping rather than cooling.",
      ],
      formula: [
        "p_n = e^{−E_n/kT} / Z,   Z = Σ_n e^{−E_n/kT}",
        "Two-level: p_exc = 1/(e^{x} + 1),   x = hν/kT",
        "F(ρ) = Tr(ρH) − kT S(ρ) ≥ F(ρ_β) = −kT ln Z",
      ],
    },
    {
      h: "Thermal populations of a 6 GHz qubit",
      table: {
        head: ["Effective temperature", "hν/kT", "Excited population", "Entropy (bits)"],
        rows: [
          ["20 mK", "14.4", "5.6 × 10⁻⁷", "≈ 0"],
          ["40 mK", "7.20", "0.075%", "0.009"],
          ["80 mK", "3.60", "2.7%", "0.177"],
          ["300 K", "9.6 × 10⁻⁴", "≈ 50%", "≈ 1"],
        ],
        caption: "Two-level approximation; the 20 mK entry is e^{−14.4}/(1 + e^{−14.4}).",
      },
    },
  ],
  workedExamples: [
    {
      title: "Initialization error of a transmon",
      setup: "A 6 GHz qubit has an effective temperature of 40 mK, and after a warm-up it rises to 80 mK. Find the excited population and entropy in each case.",
      steps: [
        "40 mK: x = hν/kT = 7.20; p_exc = 1/(e^{7.20} + 1) = 0.00075; entropy 0.009 bits",
        "80 mK: x = 3.60; p_exc = 0.0266; entropy 0.177 bits",
        "Doubling the temperature raises the population by a factor of about 36",
      ],
      result: "At 80 mK, 2.7% of shots start in the wrong state before any gate is applied. This is why many groups add active reset or heralding instead of relying on passive thermalisation.",
    },
    {
      title: "The third level matters too",
      setup: "Model a 6 GHz transmon with anharmonicity −250 MHz as a three-level system (energies 0, 6, 11.75 GHz × h) at 80 mK.",
      steps: [
        "Boltzmann weights: 1, e^{−3.60}, e^{−7.05}",
        "Normalised: p₀ = 0.9726, p₁ = 0.0266, p₂ = 0.00084",
      ],
      result: "Almost one shot in a thousand starts outside the qubit subspace, in |2⟩. This leakage population is invisible to a simple two-level readout and must be handled by reset protocols or leakage detection.",
    },
    {
      title: "Why NV centres need optical pumping",
      setup: "An NV centre's ground-state spin splitting is about 2.87 GHz. Find its thermal polarisation at 300 K, using a two-level approximation.",
      steps: [
        "x = h × 2.87 × 10⁹ / (k × 300) = 4.6 × 10⁻⁴",
        "p_exc = 0.49989; polarisation p₀ − p_exc ≈ 2.3 × 10⁻⁴",
        "Entropy ≈ 1.000 bits: effectively maximally mixed",
      ],
      result: "At room temperature the thermal state is useless as a starting point. Green-laser optical pumping prepares the m_s = 0 state with high probability in under a microsecond, which is what makes room-temperature NV sensing possible.",
    },
    {
      title: "Checking the free-energy minimum",
      setup: "For a qubit with x = hν/kT = 2, minimise F(p) = p x − S(p) (in units of kT, S in nats) over the excited population p.",
      steps: [
        "Scan p from 0 to 0.5 numerically: the minimum is at p = 0.1192",
        "Boltzmann prediction: 1/(e² + 1) = 0.1192",
      ],
      result: "The numerical minimum and the Gibbs formula agree, illustrating that the thermal state is the best compromise between low energy and high entropy at a given temperature.",
    },
    {
      "title": "A low-frequency qubit is never cold",
      "setup": "Some qubit designs (for example fluxonium-type circuits) have transition frequencies of a few hundred MHz. Find the thermal excited population of a 300 MHz qubit at 20 mK.",
      "steps": [
        "x = hν/kT = h × 3 × 10⁸ / (k × 0.02) = 0.72",
        "p_exc = 1/(e^{0.72} + 1) = 0.327",
        "Compare a 6 GHz qubit at the same temperature: p_exc ≈ 5.6 × 10⁻⁷"
      ],
      "result": "A third of the population sits in the excited state at equilibrium, even in a dilution refrigerator. Low-frequency qubits therefore always need active initialization (measurement and feedback, or a reset drive); passive cooling cannot do it."
    },
  ],
  practice: [
    { q: "Rule of thumb: how many millikelvin correspond to 1 GHz?", a: "About 48 mK." },
    { q: "Is a thermal state diagonal in the energy basis?", a: "Yes." },
    { q: "What is the thermal state at infinite temperature?", a: "The maximally mixed state I/d." },
    { q: "Excited population of a qubit with hν/kT = 5?", a: "1/(e⁵ + 1) ≈ 0.0067." },
    { q: "Which quantity does the thermal state minimise?", a: "The free energy ⟨H⟩ − kT S." },
    { q: "Why are superconducting qubits cooled to millikelvin?", a: "So that hν/kT is large and the thermal excited population is negligible." },
    {"q": "Thermal excited population of a 300 MHz qubit at 20 mK?", "a": "About 33%."},
  ],
  tryIt: [
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Dictionary: dilution refrigerator", href: "/dictionary/dilution-refrigerator" },
    { label: "Dictionary: NV centre", href: "/dictionary/nitrogen-vacancy-center" },
  ],
  sources: [
    { label: "X. Y. Jin, A. Kamal, A. P. Sears et al., “Thermal and residual excited-state population in a 3D transmon qubit”, arXiv:1412.2772 (Physical Review Letters 114, 240501, 2015)", note: "Opened 13 Dec 2026. The excited-state population follows a Maxwell–Boltzmann distribution between 35 and 150 mK and saturates at about 0.1% below 35 mK, giving an effective qubit temperature of 35 mK.", href: "https://arxiv.org/abs/1412.2772" },
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section III.B.2 defines Γ1 = 1/T1 and Γ2 = 1/T2 = Γ1/2 + Γφ, explains T2* from Ramsey experiments and T2E from the Hahn echo, and notes T2 can never exceed 2T1; Section III.D.2 covers CPMG sequences; qubits run at dilution-refrigerator temperatures of about 10–20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026 with CODATA values of h and k." },
  ],
};
