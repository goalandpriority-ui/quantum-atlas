import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const fermion: DictionaryTerm = {
  slug: "fermion",
  term: "Fermion",
  shortDefinition: "A particle with half-integer spin, such as an electron, proton, neutron or quark, whose joint wave function changes sign when two identical copies are swapped; fermions obey the Pauli exclusion principle and Fermi–Dirac statistics.",
  category: "Core Principles",
  definition: "Fermions are the particles that make up matter: electrons, protons, neutrons and the quarks inside them. What sets them apart is how identical copies behave together. Swapping two identical fermions flips the sign of their joint quantum state, and as a result no two of them can be in the same state. This one rule gives atoms their shell structure, makes solids rigid and decides how electrons conduct in metals and semiconductors. Simulating fermions is one of the main expected uses of quantum computers, and it needs care, because qubits are not fermions and the sign rule has to be built in by the encoding.",
  technicalDefinition: "Fermions have spin s = ½, 3/2, …. A state of N identical fermions is antisymmetric under any transposition of particle labels. In second quantisation, annihilation and creation operators satisfy the canonical anticommutation relations {a_p, a_q†} = δ_pq, {a_p, a_q} = {a_p†, a_q†} = 0. Occupation numbers are 0 or 1. In thermal equilibrium the mean occupation of a level with energy E is the Fermi–Dirac distribution f(E) = 1/(e^((E − μ)/kT) + 1). Mapping n fermionic modes to n qubits requires non-local strings: Jordan–Wigner gives a_j = Z⊗…⊗Z⊗σ⁻⊗I⊗…, with up to n − 1 Z factors; Bravyi–Kitaev reduces the string length to O(log n). Non-interacting fermions (quadratic Hamiltonians) are efficiently simulable classically (matchgate circuits).",
  analogy: "Fermions behave like people who each insist on a seat to themselves. Seat them in a theatre and they spread out row by row. Swap two of them and the arrangement gets a minus sign, an invisible label that never shows up on its own but changes how different arrangements add together.",
  useCases: [
    "Quantum chemistry: electrons in molecules",
    "Condensed-matter models such as the Hubbard model",
    "Nuclear physics simulations with protons and neutrons",
    "Understanding semiconductors and the devices that control qubits",
  ],
  relatedTerms: [
    { slug: "pauli-exclusion-principle", term: "Pauli Exclusion Principle" },
    { slug: "boson", term: "Boson" },
    { slug: "spin", term: "Spin" },
    { slug: "quantum-chemistry-simulation", term: "Quantum Chemistry Simulation" },
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "topological-qubit", term: "Topological Qubit" },
  ],
  misconceptions: [
    "Composite particles made of fermions are not always fermions. A helium-4 atom contains six fermions (2 protons, 2 neutrons, 2 electrons) and is a boson; an even number of fermions makes a boson.",
    "Qubits are not fermions. Operators on different qubits commute, while fermionic operators on different modes anticommute, which is why mappings such as Jordan–Wigner are needed.",
    "The sign under exchange is not just bookkeeping. It causes the exchange interaction, chemical bonding and magnetism.",
  ],
  comparison: [
    "Fermion versus boson: fermions have half-integer spin, antisymmetric states and occupation 0 or 1; bosons have integer spin, symmetric states and any occupation.",
    "Jordan–Wigner versus Bravyi–Kitaev: Jordan–Wigner is simple and keeps occupation numbers directly in qubits, but its Z strings grow linearly with the number of modes; Bravyi–Kitaev stores partial sums of occupations and needs only logarithmic-length strings.",
    "Free versus interacting fermions: non-interacting fermion problems reduce to diagonalising an n × n matrix and are easy classically; interacting ones, such as strongly correlated molecules, are where quantum computers are expected to help.",
    "Fermions versus anyons: in two dimensions, exchange can produce any phase (anyons) or even a unitary matrix (non-Abelian anyons). Majorana-based topological qubits rely on the latter.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Spin", value: "Half-integer" },
    { label: "Exchange sign", value: "−1" },
    { label: "Anticommutation", value: "{a_p, a_q†} = δ_pq" },
    { label: "Occupation (thermal)", value: "f(E) = 1/(e^((E − μ)/kT) + 1)" },
  ],
  article: [
    {
      h: "Encoding fermions in qubits",
      p: [
        "A quantum computer stores fermionic states by giving each spin-orbital one qubit: |0⟩ for empty, |1⟩ for occupied. The hard part is the operators. Creating an electron in orbital j must give a minus sign for every occupied orbital that comes before j in some fixed ordering, because the many-fermion state is antisymmetric. Jordan–Wigner implements this by placing a Z on every earlier qubit: Z gives −1 on |1⟩ and +1 on |0⟩, so the product of the Z's is exactly the required sign.",
        "The cost is locality. A hopping term a_i†a_j between orbitals far apart in the ordering becomes a Pauli string of length about |i − j|. For a two-dimensional lattice no ordering keeps all neighbours close, and circuits get deeper. Bravyi–Kitaev, ternary-tree and other encodings trade simplicity for shorter strings, and some encodings add extra qubits to make every term local.",
      ],
      formula: [
        "{a_p, a_q†} = δ_pq,   {a_p, a_q} = 0",
        "Jordan–Wigner:  a_j = Z₀ ⊗ … ⊗ Z_{j−1} ⊗ σ⁻_j",
        "n_j = a_j†a_j = (I − Z_j)/2",
        "f(E) = 1/(e^((E − μ)/kT) + 1)",
      ],
    },
    {
      h: "Fermions in qubit hardware",
      p: [
        "Fermions are not only the target of simulations; they are also the stuff of the hardware. Spin qubits are single electrons. Superconducting qubits rely on electrons pairing into Cooper pairs, which act as bosons and can condense into a single superconducting state. Quasiparticles, broken Cooper pairs that behave as fermionic excitations, are a known source of errors in superconducting qubits. Majorana zero modes, which are fermionic modes split into two halves, are the basis of proposed topological qubits.",
      ],
    },
    {
      h: "Common fermions",
      table: {
        head: ["Particle", "Spin", "Role"],
        rows: [
          ["Electron", "½", "Chemistry, electronics, spin qubits"],
          ["Proton", "½", "Nuclei, NMR"],
          ["Neutron", "½", "Nuclei, neutron interferometry"],
          ["Quarks", "½", "Constituents of protons and neutrons"],
          ["³He atom", "½ (total)", "Fermionic quantum fluid, dilution refrigerators"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking Jordan–Wigner anticommutation",
      setup: "Build a₀, a₁, a₂ for three fermionic modes with Jordan–Wigner (a_j = Z…Z σ⁻ I…I) as 8 × 8 matrices and check the anticommutation rules.",
      steps: [
        "a₀ = σ⁻ ⊗ I ⊗ I, a₁ = Z ⊗ σ⁻ ⊗ I, a₂ = Z ⊗ Z ⊗ σ⁻",
        "{a_i, a_j†} − δ_ij I: largest entry 0 for all nine pairs",
        "{a_i, a_j}: largest entry 0 for all pairs",
        "Without the Z strings, a₀ and a₁ would commute instead of anticommute",
      ],
      result: "The Z strings are exactly what turns commuting qubit operators into anticommuting fermionic ones. This numerical check is a quick test for any fermion-to-qubit encoding before it is used in a simulation.",
    },
    {
      title: "Occupation of a level above the chemical potential",
      setup: "An electron level lies 0.1 eV above the chemical potential at 300 K. Find its mean occupation.",
      steps: [
        "kT at 300 K = 0.02585 eV",
        "(E − μ)/kT = 3.87",
        "f = 1/(e^3.87 + 1) = 0.0205",
      ],
      result: "About 2% occupied. In a semiconductor, this kind of tail sets how many electrons are thermally excited into the conduction band, and it falls off exponentially as temperature drops, which is why cryogenic control electronics behave differently.",
    },
    {
      title: "Counting Pauli-string length",
      setup: "In Jordan–Wigner with 20 modes, how long is the Pauli string for the hopping term a₂†a₁₇ + a₁₇†a₂?",
      steps: [
        "The Z strings of a₂ and a₁₇ cancel on qubits 0 and 1 (Z² = I)",
        "Z factors remain on qubits 3 to 16: 14 qubits",
        "Plus X or Y on qubits 2 and 17: total weight 16",
      ],
      result: "A single hopping term touches 16 of the 20 qubits. Encodings with shorter strings, or an orbital ordering that places strongly coupled orbitals next to each other, reduce circuit depth considerably.",
    },
    {
      "title": "Free fermions: a 16 × 16 problem that is really 4 × 4",
      "setup": "Four sites in an open chain with hopping H = −Σ (a_j†a_(j+1) + h.c.), two fermions. Solve it twice: as a 16 × 16 qubit Hamiltonian via Jordan–Wigner, and as a 4 × 4 single-particle matrix.",
      "steps": [
        "Single-particle matrix: −1 on the off-diagonals; eigenvalues −2cos(kπ/5) = −1.618, −0.618, 0.618, 1.618",
        "Fill the two lowest levels (exclusion): E = −1.618 − 0.618 = −2.236",
        "Jordan–Wigner 16 × 16 Hamiltonian, restricted to states with 2 particles: lowest eigenvalue −2.236",
        "The two methods agree to machine precision"
      ],
      "result": "For non-interacting fermions, the 2ⁿ-dimensional problem collapses to an n × n matrix plus the exclusion rule, which is why such systems are classically easy. Interactions between the fermions break this shortcut, and that is where quantum simulation is expected to help."
    },
  ],
  practice: [
    { q: "Is a deuteron (1 proton + 1 neutron) a fermion or boson?", a: "A boson: two fermions combine to integer spin." },
    { q: "What is f(E) at E = μ?", a: "½, at any temperature." },
    { q: "Write the number operator for mode j under Jordan–Wigner.", a: "(I − Z_j)/2." },
    { q: "Why are non-interacting fermion circuits classically simulable?", a: "They reduce to linear algebra on an n × n single-particle matrix." },
    { q: "Is ³He a fermion or a boson?", a: "A fermion: 2 protons, 1 neutron and 2 electrons make 5 fermions, an odd number." },
  ],
  tryIt: [
    { label: "Quantum Chemistry Lab", href: "/quantum-chemistry-lab" },
    { label: "Hamiltonian Simulation Lab", href: "/hamiltonian-simulation-lab" },
    { label: "Lesson: introduction to quantum chemistry", href: "/learn/quantum-chemistry-introduction" },
    { label: "Dictionary: Pauli exclusion principle", href: "/dictionary/pauli-exclusion-principle" },
    { label: "Dictionary: topological qubit", href: "/dictionary/topological-qubit" },
  ],
  sources: [
    { label: "S. Bravyi and A. Kitaev, “Fermionic quantum computation”, arXiv:quant-ph/0003137 (Annals of Physics, DOI 10.1006/aphy.2002.6254)", note: "Opened 13 Dec 2026. Simulating a fermionic gate on m modes with qubit gates costs O(m) in the straightforward encoding; other encodings cut this to O(log m) or a constant.", href: "https://arxiv.org/abs/quant-ph/0003137" },
    { label: "J. T. Seeley, M. J. Richard and P. J. Love, “The Bravyi–Kitaev transformation for quantum computation of electronic structure”, arXiv:1208.5986 (Journal of Chemical Physics, DOI 10.1063/1.4768229)", note: "Opened 13 Dec 2026. Jordan–Wigner needs O(n) qubit operations per fermionic operation and Bravyi–Kitaev O(log n); worked example: molecular hydrogen in a minimal basis.", href: "https://arxiv.org/abs/1208.5986" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
