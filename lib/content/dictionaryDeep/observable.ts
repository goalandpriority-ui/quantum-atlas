import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const observable: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "A quantity you can measure, written as a matrix",
      p: [
        "An observable is anything you can measure about a quantum system: the energy of a molecule, the spin of an electron along some axis, the number of photons in a cavity, or the parity of a group of qubits. In the mathematics, each observable is a Hermitian operator (a matrix equal to its own conjugate transpose). The operator packs three facts into one object: which values a measurement can return (its eigenvalues), which states give each value with certainty (its eigenvectors), and how likely each value is for any other state.",
        "In quantum computing the word appears most often in two places. Hardware measures one observable natively, usually Z on each qubit. Algorithms such as VQE, QAOA and Hamiltonian simulation need the average value of a different observable, often a sum of many Pauli strings. Much practical work is about turning the second into repeated runs of the first.",
      ],
      formula: [
        "spectral form:  A = Σ_i a_i |a_i⟩⟨a_i|,   a_i real",
        "outcome probability:  P(a_i) = |⟨a_i|ψ⟩|²",
        "expectation value:  ⟨A⟩ = ⟨ψ|A|ψ⟩ = Σ_i a_i P(a_i)",
        "variance:  Var(A) = ⟨A²⟩ − ⟨A⟩²",
      ],
    },
    {
      h: "Measuring something other than Z",
      p: [
        "If the device only measures Z, any other single-qubit observable is reached by rotating the state first. To measure X, apply a Hadamard and then measure Z: the Hadamard maps the X eigenstates |+⟩ and |−⟩ onto |0⟩ and |1⟩. To measure Y, apply S† and then a Hadamard. For a Pauli string such as X⊗Z⊗Y, each qubit gets its own rotation and the result is the product of the ±1 outcomes. That product is what the string's eigenvalue is, so one shot yields one ±1 sample of the whole string.",
        "An observable that is a weighted sum, H = Σ c_j P_j, cannot usually be measured in one setting because its terms do not commute. The standard approach estimates each ⟨P_j⟩ separately and adds them with weights c_j. Terms that commute qubit by qubit (for example X⊗I and I⊗X) can share the same shots, which is why grouping strategies matter for the cost of variational algorithms.",
      ],
    },
    {
      h: "Common observables in quantum computing",
      table: {
        head: ["Observable", "Eigenvalues", "Typical use"],
        rows: [
          ["Z on one qubit", "+1 for |0⟩, −1 for |1⟩", "The native measurement on most hardware"],
          ["Number operator n = (I − Z)/2", "0 and 1", "Bit value; occupation of a fermionic mode after Jordan–Wigner"],
          ["Pauli string, e.g. Z⊗Z", "+1 and −1", "Parity checks in error correction; terms in Ising and molecular Hamiltonians"],
          ["Total magnetisation Σ Z_i on n qubits", "n, n − 2, …, −n", "Order parameter in spin-model simulations"],
          ["Hamiltonian H", "The energy levels", "Ground-state energy in VQE and phase estimation"],
          ["Projector |ψ⟩⟨ψ|", "1 and 0", "Fidelity with a target state"],
        ],
      },
    },
    {
      h: "Commuting and non-commuting observables",
      p: [
        "Two observables can be measured together, in the sense that one experiment gives sharp values for both, only if their operators commute. Z⊗Z and X⊗X commute (each Pauli anticommutes once, and two sign flips cancel), so a Bell state can have definite values of both, and stabilizer codes rely on measuring many such commuting products at once. X and Z on the same qubit do not commute, so measuring one randomises the other. This is the operator form of the uncertainty principle, and it is the reason each new measurement basis needs its own shots.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Expectation values for a rotated qubit",
      setup: "Apply R_y(π/3) to |0⟩, giving cos(π/6)|0⟩ + sin(π/6)|1⟩. Compute ⟨Z⟩ and ⟨X⟩.",
      steps: [
        "⟨Z⟩ = cos²(π/6) − sin²(π/6) = cos(π/3) = 0.5",
        "⟨X⟩ = 2 cos(π/6) sin(π/6) = sin(π/3) ≈ 0.866",
        "Each shot still returns +1 or −1; 0.5 and 0.866 are averages over many shots",
      ],
      result: "The pair (⟨X⟩, ⟨Z⟩) is the Bloch vector projected onto the x–z plane; its length is 1 because the state is pure and ⟨Y⟩ = 0.",
    },
    {
      title: "Shots for a target precision",
      setup: "Estimate ⟨Z⟩ ≈ 0.5 to a standard error of 0.01.",
      steps: [
        "Var(Z) = ⟨Z²⟩ − ⟨Z⟩² = 1 − 0.25 = 0.75",
        "Standard error = √(Var/N), so N = 0.75 / 0.01² = 7,500 shots",
      ],
      result: "Observables near ±1 are cheaper to estimate than those near 0 because their variance is smaller. Shot budgets in VQE come from sums of such terms.",
    },
    {
      title: "A three-term Hamiltonian and grouping",
      setup: "H = 0.5 Z⊗Z + 0.3 X⊗I + 0.3 I⊗X on two qubits, measured in the state |00⟩.",
      steps: [
        "⟨Z⊗Z⟩ = 1, ⟨X⊗I⟩ = ⟨I⊗X⟩ = 0, so ⟨H⟩ = 0.5",
        "Exact eigenvalues of H: −0.781, −0.5, 0.5, 0.781",
        "Grouping: {Z⊗Z} needs a Z setting; {X⊗I, I⊗X} share one X setting, so 2 settings instead of 3",
      ],
      result: "|00⟩ has energy 0.5, well above the ground energy −0.781, so a variational method would keep adjusting parameters. Grouping cut the number of circuit settings by a third even in this tiny case.",
    },
    {
      title: "Magnetisation of a GHZ state",
      setup: "M = Z₁ + Z₂ + Z₃ on (|000⟩ + |111⟩)/√2.",
      steps: [
        "Outcomes: +3 for |000⟩ and −3 for |111⟩, each with probability ½",
        "⟨M⟩ = 0",
        "⟨M²⟩ = 9, so Var(M) = 9",
      ],
      result: "The average is zero but no single shot ever returns 0. The large variance is the signature of a cat-like state; a product state with ⟨M⟩ = 0, such as |+++⟩, has variance 3.",
    },
  ],
  practice: [
    { q: "Why must an observable be Hermitian?", a: "Its eigenvalues, the possible measurement results, must be real, and its eigenvectors must form an orthonormal basis." },
    { q: "How do you measure X on hardware that only measures Z?", a: "Apply a Hadamard, then measure Z." },
    { q: "What values can one shot of the Pauli string X⊗Z return?", a: "+1 or −1." },
    { q: "Do Z⊗Z and X⊗X commute?", a: "Yes. They anticommute on each qubit, and the two signs cancel." },
    { q: "If ⟨Z⟩ = 0.8, how many shots give a standard error of 0.01?", a: "Var = 1 − 0.64 = 0.36, so N = 0.36 / 10⁻⁴ = 3,600." },
  ],
  tryIt: [
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Lesson: variational quantum eigensolver", href: "/learn/variational-quantum-eigensolver" },
    { label: "Shot count calculator", href: "/calculators/shot-count-calculator" },
    { label: "Dictionary: classical shadow", href: "/dictionary/classical-shadow" },
    { label: "Dictionary: eigenstate", href: "/dictionary/eigenstate" },
  ],
  sources: [
    { label: "R. de Wolf, “Quantum Computing: Lecture Notes”, arXiv:1907.09415", note: "Opened 12 Dec 2026. Section 1.2.2: an observable M = Σ λᵢPᵢ is a Hermitian matrix; outcome λᵢ has probability ‖Pᵢ|φ⟩‖², and the expected value is Tr(M|φ⟩⟨φ|).", href: "https://arxiv.org/abs/1907.09415" },
    { label: "D. Gottesman, “The Heisenberg representation of quantum computers”, arXiv:quant-ph/9807006 (1998)", note: "Opened 11 Dec 2026. Tracks how Pauli operators evolve instead of states; the stabilizer operations it covers produce entanglement but fall short of full quantum computing power (the Gottesman–Knill theorem).", href: "https://arxiv.org/abs/quant-ph/9807006" },
    { label: "A. Peruzzo et al., “A variational eigenvalue solver on a photonic quantum processor” (2014)", note: "", href: "/research/peruzzo-variational-eigensolver-2014" },
    { label: "H.-Y. Huang, R. Kueng and J. Preskill, “Predicting many properties of a quantum system from very few measurements” (2020)", note: "", href: "/research/huang-classical-shadows-2020" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
