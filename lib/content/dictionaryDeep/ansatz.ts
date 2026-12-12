import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const ansatz: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "An educated guess for the shape of the answer",
      p: [
        "An ansatz (German for “approach” or “starting point”; plural ansätze) is a family of trial states described by a few parameters. In quantum computing it is usually a parameterised circuit: fixed gates plus rotation gates whose angles are the parameters. The ansatz decides which states a variational algorithm can reach at all. If the true answer lies outside the family, no amount of optimisation will find it; if the family is too large and unstructured, the optimiser may never find the good region.",
        "Physicists used the word long before quantum computing, for trial wavefunctions in variational calculations (the Hartree–Fock determinant and the Bethe ansatz are examples).",
      ],
    },
    {
      h: "Common families",
      table: {
        head: ["Ansatz", "Built from", "Strength", "Weakness"],
        rows: [
          ["Hardware-efficient", "Layers of native rotations and entanglers on neighbouring qubits", "Shallow, easy to run", "No physics built in; prone to barren plateaus"],
          ["Unitary coupled cluster (UCCSD)", "Exponentials of fermionic excitation operators from chemistry", "Physically motivated; systematically improvable", "Deep circuits when compiled"],
          ["ADAPT-VQE", "Grows the circuit one operator at a time from a pool", "Compact circuits tailored to the problem", "Many measurements to choose each operator"],
          ["QAOA", "Alternating cost and mixer layers with 2p parameters", "Structured; links to adiabatic evolution", "Needs many layers for hard instances"],
          ["Symmetry-preserving", "Gates that conserve particle number, spin or other symmetries", "Stays in the right subspace", "Harder to build on some hardware"],
          ["Hamiltonian variational", "Layers of exponentials of the Hamiltonian's own terms", "Problem-structured; often trainable", "Depth depends on the Hamiltonian"],
        ],
      },
    },
    {
      h: "Expressibility versus trainability",
      p: [
        "Expressibility measures how much of the state space an ansatz can cover. More layers and parameters increase it. But highly expressive circuits behave like random circuits, and random circuits have exponentially small gradients (barren plateaus). The practical goal is an ansatz just expressive enough for the problem, with structure (symmetries, locality, a good starting point such as the Hartree–Fock state) that keeps it trainable. This trade-off is the central design question.",
      ],
    },
    {
      h: "Counting parameters and gates",
      formula: [
        "hardware-efficient, L layers on n qubits (Ry + Rz per qubit, CNOT ladder, final rotation layer):",
        "parameters = 2n(L + 1),   CNOTs = L(n − 1)",
        "UCCSD (no symmetry reduction):  singles = o·v,  doubles = C(o,2)·C(v,2)",
        "o = occupied spin-orbitals,  v = virtual spin-orbitals",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Sizing a hardware-efficient ansatz",
      setup: "n = 8 qubits, L = 4 layers.",
      steps: [
        "Parameters: 2 × 8 × (4 + 1) = 80",
        "CNOTs: 4 × 7 = 28",
      ],
      result: "Cheap to run, but 80 parameters already make the optimisation and gradient cost significant.",
    },
    {
      title: "Counting UCCSD excitations",
      setup: "LiH in a minimal basis: 12 spin-orbitals, 4 electrons. H₂O in a minimal basis: 14 spin-orbitals, 10 electrons.",
      steps: [
        "LiH: o = 4, v = 8 → singles 32, doubles C(4,2)·C(8,2) = 6 × 28 = 168",
        "H₂O: o = 10, v = 4 → singles 40, doubles C(10,2)·C(4,2) = 45 × 6 = 270",
      ],
      result: "Hundreds of parameters even for small molecules in tiny basis sets; symmetry reduces the count, but each double excitation compiles to many CNOTs.",
    },
    {
      title: "An ansatz that cannot reach the answer",
      setup: "Two qubits: apply Ry(θ) to qubit 1, then CNOT from qubit 1 to qubit 2, starting from |00⟩.",
      steps: [
        "State: cos(θ/2)|00⟩ + sin(θ/2)|11⟩",
        "θ = π/2 gives the Bell state (|00⟩ + |11⟩)/√2",
        "No θ gives any weight on |01⟩ or |10⟩",
      ],
      result: "If the ground state needs |01⟩ or |10⟩ components, this ansatz fails no matter how well it is optimised. Choosing the family is as important as optimising within it.",
    },
    {
      title: "A symmetry-preserving building block",
      setup: "In chemistry, |01⟩ and |10⟩ mean one electron in either of two orbitals. A Givens rotation G(θ) acts as |01⟩ → cos θ|01⟩ + sin θ|10⟩ and |10⟩ → −sin θ|01⟩ + cos θ|10⟩, leaving |00⟩ and |11⟩ unchanged.",
      steps: [
        "Start from |01⟩ (one electron)",
        "G(θ)|01⟩ = cos θ|01⟩ + sin θ|10⟩, still exactly one electron for every θ",
        "θ = π/4 gives an equal superposition of the two orbitals",
      ],
      result: "The ansatz cannot leave the one-electron subspace, so the optimiser never wastes effort on states with the wrong particle number. Building symmetry in shrinks the search space without losing the answer.",
    },
  ],
  practice: [
    { q: "What does 'ansatz' mean in a variational algorithm?", a: "The parameterised family of trial states, usually a parameterised circuit." },
    { q: "What is the main weakness of hardware-efficient ansätze?", a: "They lack problem structure and often suffer barren plateaus." },
    { q: "How many parameters does a p-layer QAOA have?", a: "2p." },
    { q: "Why start a chemistry ansatz from the Hartree–Fock state?", a: "It is usually close to the true ground state, giving the optimiser a good starting point." },
    { q: "For n = 6 and L = 3 in the hardware-efficient form above, how many parameters?", a: "2 × 6 × 4 = 48." },
  ],
  tryIt: [
    { label: "VQE and QAOA Playground", href: "/vqe-qaoa-playground" },
    { label: "Guide: choosing an ansatz", href: "/vqe-qaoa-playground/choosing-an-ansatz-expressibility-and-trainability" },
    { label: "Quantum Chemistry Lab", href: "/quantum-chemistry-lab" },
    { label: "Dictionary: barren plateau", href: "/dictionary/barren-plateau" },
  ],
  sources: [
    { label: "H. R. Grimsley, S. E. Economou, E. Barnes and N. J. Mayhall, “An adaptive variational algorithm for exact molecular simulations on a quantum computer”, arXiv:1812.11173 (Nature Communications, 2019)", note: "Opened 12 Dec 2026. ADAPT-VQE grows the ansatz one operator at a time, chosen by the molecule being simulated.", href: "https://arxiv.org/abs/1812.11173" },
    { label: "S. Sim, P. D. Johnson and A. Aspuru-Guzik, “Expressibility and entangling capability of parameterized quantum circuits for hybrid quantum-classical algorithms”, arXiv:1905.10876 (Advanced Quantum Technologies, 2019)", note: "Opened 12 Dec 2026. Proposes expressibility and entangling capability as descriptors for comparing circuit ansätze.", href: "https://arxiv.org/abs/1905.10876" },
    { label: "J. Romero, R. Babbush, J. R. McClean, C. Hempel, P. Love and A. Aspuru-Guzik, “Strategies for quantum computing molecular energies using the unitary coupled cluster ansatz”, arXiv:1701.02691", note: "Opened 12 Dec 2026. Ways to shorten UCC circuits and an analytic gradient that cuts sampling cost by orders of magnitude.", href: "https://arxiv.org/abs/1701.02691" },
    { label: "A. Kandala et al., hardware-efficient VQE (2017)", note: "", href: "/research/kandala-hardware-efficient-vqe-2017" },
    { label: "QuantumAtlas worked-example check", note: "Counts recomputed on 8 December 2026." },
  ],
};
