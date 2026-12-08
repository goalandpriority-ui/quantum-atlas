import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumChemistrySimulation: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "Computing molecules with a quantum computer",
      p: [
        "Quantum chemistry simulation means using a quantum computer to calculate properties of molecules and materials, above all their electronic energies: the ground-state energy at a given geometry, energy differences between states, and reaction barriers. These numbers decide reaction rates, binding strengths and colours. Classical methods (Hartree–Fock, density functional theory, coupled cluster, DMRG) work well for many molecules but struggle with strongly correlated electrons, as in some catalysts, transition-metal complexes and magnetic materials. That gap is the main hoped-for application of quantum computers.",
        "The QuantumAtlas chemistry lesson and lab work through a toy model step by step. This entry gives the big picture: how a molecule becomes a qubit problem, which algorithms are used, what resource estimates say, and what “chemical accuracy” requires.",
      ],
    },
    {
      h: "The pipeline",
      list: [
        "Choose a molecule, geometry and basis set (the set of orbitals used to describe electrons).",
        "Compute one- and two-electron integrals classically; this gives the electronic Hamiltonian in second quantisation.",
        "Choose an active space: the orbitals and electrons that matter most, to keep the problem small.",
        "Map fermions to qubits (Jordan–Wigner, Bravyi–Kitaev or parity mapping): one qubit per spin-orbital in the simplest mappings.",
        "Run an algorithm: VQE on near-term devices, or phase estimation (with qubitization and factorised Hamiltonians) on fault-tolerant machines.",
        "Compare with classical methods on the same active space, and check whether the result reaches chemical accuracy.",
      ],
    },
    {
      h: "What resource estimates say",
      table: {
        head: ["Study", "Target", "Reported estimate"],
        rows: [
          ["Reiher et al. (2017)", "FeMoco, the nitrogenase cofactor", "About 10¹⁴ or more gates with Trotterised phase estimation (see research page)"],
          ["Lee et al. (2021)", "FeMoco with tensor hypercontraction and qubitization", "About 4 million physical qubits and about 4 days (see research page)"],
          ["Later work", "Cytochrome P450, battery electrolytes and others", "Similar scale; estimates keep falling as algorithms improve (cited from memory)"],
        ],
        caption: "Estimates assume error-corrected machines with specific error rates and cycle times; they are not predictions of when such machines will exist.",
      },
    },
    {
      h: "Chemical accuracy",
      p: [
        "Chemists often target an energy error of 1 kcal/mol, called chemical accuracy, because reaction rates change by roughly a factor of five at room temperature for each 1 kcal/mol in a barrier (cited from memory). In atomic units this is about 1.6 milli-Hartree. Note that chemical accuracy refers to agreement with experiment, which also requires a large enough basis set; reaching 1.6 mHa relative to the exact answer in a small basis does not guarantee it.",
      ],
      formula: [
        "1 kcal/mol ≈ 1.594 × 10⁻³ Hartree ≈ 43.4 meV",
        "phase-estimation cost (qubitization):  ≈ (π/2) · λ / ε  walk steps",
        "λ = norm of the Hamiltonian's coefficients,  ε = target precision",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How fast exact methods blow up",
      setup: "N₂ in a cc-pVDZ basis has 28 spatial orbitals and 14 electrons (7 spin up, 7 spin down). Count determinants for full configuration interaction.",
      steps: [
        "Ways to place 7 up-spin electrons in 28 orbitals: C(28, 7) = 1,184,040",
        "Same for down spins; total C(28, 7)² ≈ 1.4 × 10¹²",
      ],
      result: "Over a trillion determinants for a small molecule in a modest basis. On a quantum computer the same problem needs 56 qubits in the Jordan–Wigner mapping.",
    },
    {
      title: "Converting chemical accuracy",
      setup: "Express 1.6 mHa in kcal/mol (1 Hartree ≈ 627.5 kcal/mol).",
      steps: [
        "1.6 × 10⁻³ × 627.5 ≈ 1.0 kcal/mol",
      ],
      result: "The two descriptions agree; papers switch between them freely.",
    },
    {
      title: "Phase-estimation step count",
      setup: "A Hamiltonian with coefficient norm λ = 1,000 Hartree (an illustrative value for a mid-sized active space). Target ε = 1.6 mHa.",
      steps: [
        "λ/ε = 1,000 / 0.0016 = 625,000",
        "× π/2 ≈ 980,000 walk steps",
      ],
      result: "Each walk step needs many Toffoli gates, so total costs reach billions of non-Clifford gates. Lowering λ through better factorisation is one of the main levers in resource estimates.",
    },
  ],
  practice: [
    { q: "Why is chemistry considered a natural application of quantum computers?", a: "Electrons are quantum particles, and strongly correlated cases are exponentially hard for exact classical methods." },
    { q: "How many qubits does Jordan–Wigner use per spin-orbital?", a: "One." },
    { q: "What is chemical accuracy in Hartree?", a: "About 1.6 × 10⁻³ Hartree (1 kcal/mol)." },
    { q: "Name the molecule most often used as a benchmark in fault-tolerant resource estimates.", a: "FeMoco, the nitrogenase cofactor." },
    { q: "Why choose an active space?", a: "To restrict the calculation to the most important orbitals and electrons, keeping the problem tractable." },
  ],
  tryIt: [
    { label: "Quantum Chemistry Lab", href: "/quantum-chemistry-lab" },
    { label: "Lesson: quantum chemistry introduction", href: "/learn/quantum-chemistry-introduction" },
    { label: "Algorithm: VQE", href: "/algorithms/vqe" },
    { label: "Algorithm: quantum phase estimation", href: "/algorithms/quantum-phase-estimation" },
    { label: "Dictionary: ansatz", href: "/dictionary/ansatz" },
  ],
  sources: [
    { label: "A. Aspuru-Guzik et al., “Simulated quantum computation of molecular energies” (2005)", note: "", href: "/research/aspuru-guzik-molecular-energies-2005" },
    { label: "M. Reiher et al., “Elucidating reaction mechanisms on quantum computers” (2017)", note: "", href: "/research/reiher-reaction-mechanisms-quantum-computers-2017" },
    { label: "J. Lee et al., “Even more efficient quantum computations of chemistry through tensor hypercontraction” (2021)", note: "", href: "/research/lee-tensor-hypercontraction-chemistry-2021" },
    { label: "S. McArdle et al., “Quantum computational chemistry,” Reviews of Modern Physics (2020)", note: "Review. Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
