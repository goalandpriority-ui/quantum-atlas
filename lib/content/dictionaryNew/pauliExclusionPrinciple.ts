import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const pauliExclusionPrinciple: DictionaryTerm = {
  slug: "pauli-exclusion-principle",
  term: "Pauli Exclusion Principle",
  shortDefinition: "No two identical fermions can occupy the same quantum state. It follows from the antisymmetry of the many-fermion wave function and explains atomic shells, the stability of matter, and why quantum chemistry maps neatly onto qubits.",
  category: "Core Principles",
  definition: "The Pauli exclusion principle says that two identical fermions, such as two electrons, can never be in exactly the same quantum state. In an atom this means each orbital holds at most two electrons, one spin up and one spin down, so electrons fill shells one after another instead of all dropping into the lowest level. That is why the periodic table has its structure, why metals have electrons moving at high speed even at zero temperature, and why ordinary matter does not collapse. For quantum computing the principle has a practical side: each spin-orbital is either empty or occupied, so it can be stored in one qubit.",
  technicalDefinition: "For identical fermions the many-particle state is antisymmetric under exchange of any two particles: ψ(…, x_i, …, x_j, …) = −ψ(…, x_j, …, x_i, …), where x includes position and spin. A product state with two particles in the same single-particle state φ would satisfy ψ = −ψ and hence vanish. Antisymmetric states are built as Slater determinants. In second quantisation, fermionic creation operators satisfy {a_p†, a_q†} = 0, so (a_p†)² = 0 and occupation numbers n_p ∈ {0, 1}. The number of N-electron basis states in M spin-orbitals is C(M, N). The principle follows from the spin–statistics theorem of relativistic quantum field theory.",
  analogy: "Picture a cinema where every seat is labelled by row, number and a colour (the spin). Fermions are customers with a strict rule: one per labelled seat. Bosons are customers who happily pile into the same seat. Fill the cinema with fermions and later arrivals must take seats further back, which is how electrons fill higher shells.",
  useCases: [
    "Explaining atomic shell structure and the periodic table",
    "Mapping molecular orbitals to qubits in quantum chemistry",
    "Pauli spin blockade readout in silicon spin qubits",
    "Degeneracy pressure in metals, white dwarfs and neutron stars",
  ],
  relatedTerms: [
    { slug: "fermion", term: "Fermion" },
    { slug: "spin", term: "Spin" },
    { slug: "boson", term: "Boson" },
    { slug: "quantum-chemistry-simulation", term: "Quantum Chemistry Simulation" },
    { slug: "spin-qubit", term: "Spin Qubit" },
    { slug: "wave-function", term: "Wave Function" },
  ],
  misconceptions: [
    "The principle is not a force. There is no exclusion field pushing electrons apart; the effect comes from the required symmetry of the wave function, and it shows up as an energy cost.",
    "Two electrons can share an orbital if their spins differ. The rule applies to the full state, including spin.",
    "It does not apply to bosons. Photons, and atoms with integer total spin, can crowd into the same state, as in lasers and Bose–Einstein condensates.",
  ],
  comparison: [
    "Fermions versus bosons: fermions obey exclusion and fill levels one at a time; bosons can share states and tend to bunch together.",
    "Exclusion versus Coulomb repulsion: both keep electrons apart, but exclusion acts only between identical fermions with the same spin and would act even without charge.",
    "Antisymmetric wave function versus occupation-number picture: the first writes a function of all particle coordinates with a minus sign under exchange; the second lists which spin-orbitals are occupied, with exclusion built in as n ∈ {0, 1}. Quantum chemistry on qubits uses the second.",
    "Pauli exclusion versus Pauli matrices: different things named after the same physicist. The matrices describe spin-½ operators; the principle describes identical fermions.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Statement", value: "At most one identical fermion per quantum state" },
    { label: "Origin", value: "Antisymmetric many-fermion wave function" },
    { label: "Occupation", value: "n_p ∈ {0, 1}" },
    { label: "States for N electrons in M spin-orbitals", value: "C(M, N)" },
  ],
  article: [
    {
      h: "From a minus sign to the periodic table",
      p: [
        "Take two electrons and two single-particle states φ_a and φ_b. The antisymmetric combination is ψ(x₁, x₂) = [φ_a(x₁)φ_b(x₂) − φ_b(x₁)φ_a(x₂)]/√2. If a = b, the two terms cancel and ψ is zero everywhere: there is no such state. More generally, the amplitude for two identical fermions to be found at the same point with the same spin is always zero, so they avoid each other. Applied to the orbitals of an atom, with each spatial orbital holding one up and one down electron, this produces the shell filling 1s² 2s² 2p⁶ … that organises the periodic table.",
        "The same rule gives metals their high-speed electrons. Free electrons in copper must stack up in momentum states, two per state, up to the Fermi energy, about 7 eV. Even at absolute zero the fastest electrons move at about 1.6 × 10⁶ m/s. In white dwarfs and neutron stars this “degeneracy pressure” holds the star up against gravity.",
      ],
      formula: [
        "ψ(x₁, x₂) = −ψ(x₂, x₁)",
        "ψ = [φ_a(x₁)φ_b(x₂) − φ_b(x₁)φ_a(x₂)]/√2 = 0  if  a = b",
        "{a_p†, a_q†} = 0  ⇒  (a_p†)² = 0",
        "E_F = (ħ²/2m)(3π²n)^(2/3)",
      ],
    },
    {
      h: "Why chemistry fits onto qubits",
      p: [
        "Because each spin-orbital is either empty or occupied, a register of M qubits has exactly the right number of basis states, 2^M, to store every occupation pattern of M spin-orbitals. The Jordan–Wigner and Bravyi–Kitaev transformations write the fermionic operators as Pauli strings, with extra Z operators to keep track of the antisymmetry signs. A water molecule in the minimal STO-3G basis has 7 spatial orbitals, 14 spin-orbitals and 10 electrons, so it needs 14 qubits before symmetry reductions (QuantumAtlas count: as in McArdle et al.'s lithium example, a minimal basis gives oxygen 1s, 2s and three 2p orbitals and each hydrogen one 1s; arithmetic checked below).",
        "The exclusion principle also limits which states are physical. With N electrons fixed, only C(M, N) of the 2^M qubit basis states are relevant, and good ansatz circuits are designed to stay inside that particle-number sector.",
      ],
    },
    {
      h: "Shell capacities",
      table: {
        head: ["Subshell", "Spatial orbitals", "Electrons it can hold"],
        rows: [
          ["s (l = 0)", "1", "2"],
          ["p (l = 1)", "3", "6"],
          ["d (l = 2)", "5", "10"],
          ["f (l = 3)", "7", "14"],
        ],
        caption: "Each subshell has 2l + 1 spatial orbitals and therefore 2(2l + 1) places for electrons.",
      },
    },
  ],
  workedExamples: [
    {
      title: "How big is the state space for water?",
      setup: "Water in STO-3G: 14 spin-orbitals and 10 electrons. Count the basis states with and without the exclusion principle and with fixed spin.",
      steps: [
        "Qubit register of 14 qubits: 2¹⁴ = 16,384 states",
        "States with exactly 10 electrons: C(14, 10) = 1,001",
        "With 5 spin-up and 5 spin-down electrons in 7 orbitals each: C(7, 5)² = 21² = 441",
      ],
      result: "Exclusion plus particle-number and spin conservation shrink the relevant space from 16,384 to 441 states. Classical exact methods exploit this, and so do quantum algorithms that use symmetry-preserving circuits.",
    },
    {
      title: "Fermi energy of copper",
      setup: "Copper has about 8.47 × 10²⁸ conduction electrons per cubic metre. Find the Fermi energy with E_F = (ħ²/2m)(3π²n)^(2/3).",
      steps: [
        "3π²n = 2.508 × 10³⁰ m⁻³; to the power 2/3: 1.846 × 10²⁰ m⁻²",
        "ħ²/2m = 6.104 × 10⁻³⁹ J·m²",
        "E_F = 1.127 × 10⁻¹⁸ J = 7.03 eV",
      ],
      result: "Room temperature corresponds to only 0.026 eV, so the conduction electrons in copper are almost all frozen into filled states by exclusion. Only those within a few kT of the Fermi energy can respond to heat or fields, which is why the electronic heat capacity of metals is so small.",
    },
    {
      title: "Pauli spin blockade",
      setup: "Two electrons in a double quantum dot try to move into the same dot, where only the lowest orbital is available. Which spin states can make the move?",
      steps: [
        "Both electrons in one orbital requires an antisymmetric spin part: only the singlet (|↑↓⟩ − |↓↑⟩)/√2",
        "The three triplet states have symmetric spin parts and are blocked",
        "Measuring whether charge moved therefore distinguishes singlet (moves) from triplet (blocked)",
      ],
      result: "Exclusion turns a spin question into a charge question, which a nearby charge sensor can detect. This is the basis of singlet–triplet readout in many silicon and gallium-arsenide spin-qubit devices.",
    },
    {
      "title": "Why H₂ in a minimal basis reduces to two states",
      "setup": "H₂ in a minimal basis has 2 spatial orbitals (bonding and antibonding), so 4 spin-orbitals and 4 qubits, with 2 electrons.",
      "steps": [
        "All qubit basis states: 2⁴ = 16",
        "Exactly 2 electrons (exclusion: each spin-orbital 0 or 1): C(4, 2) = 6",
        "One spin-up and one spin-down electron: 2 × 2 = 4",
        "Keeping the ground state's spatial symmetry and singlet spin leaves 2 configurations: both electrons in the bonding orbital, or both in the antibonding orbital"
      ],
      "result": "The ground state of H₂ is a superposition of just two determinants. That is why the smallest VQE demonstrations on H₂ could be reduced to a one-qubit problem with a single parameter."
    },
  ],
  practice: [
    { q: "How many electrons can the n = 2 shell hold?", a: "8: 2 in 2s and 6 in 2p." },
    { q: "What is (a†)² for a fermionic mode?", a: "0." },
    { q: "How many ways can 2 electrons occupy 4 spin-orbitals?", a: "C(4, 2) = 6." },
    { q: "Does the exclusion principle apply to photons?", a: "No. Photons are bosons." },
    { q: "Why does a minimal-basis H₂ calculation need 4 qubits?", a: "2 spatial orbitals × 2 spins = 4 spin-orbitals." },
  ],
  tryIt: [
    { label: "Quantum Chemistry Lab", href: "/quantum-chemistry-lab" },
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Lesson: introduction to quantum chemistry", href: "/learn/quantum-chemistry-introduction" },
    { label: "Dictionary: quantum chemistry simulation", href: "/dictionary/quantum-chemistry-simulation" },
    { label: "Dictionary: spin qubit", href: "/dictionary/spin-qubit" },
  ],
  sources: [
    { label: "The Nobel Prize in Physics 1945, Wolfgang Pauli, facts page, nobelprize.org", note: "Opened 13 Dec 2026. Pauli received the 1945 prize “for the discovery of the Exclusion Principle, also called the Pauli Principle”.", href: "https://www.nobelprize.org/prizes/physics/1945/pauli/facts/" },
    { label: "S. McArdle, S. Endo, A. Aspuru-Guzik, S. C. Benjamin and X. Yuan, “Quantum computational chemistry”, arXiv:1808.10402 (Reviews of Modern Physics 92, 015003, 2020)", note: "Opened 13 Dec 2026. Section III.D.1: STO-nG sets are minimal bases holding only the orbitals needed for the Hartree–Fock state, for lithium {1s, 2s, 2px, 2py, 2pz}; Table I: second-quantised encoding uses one qubit per spin-orbital.", href: "https://arxiv.org/abs/1808.10402" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
