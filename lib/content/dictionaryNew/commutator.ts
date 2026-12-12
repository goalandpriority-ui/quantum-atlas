import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const commutator: DictionaryTerm = {
  slug: "commutator",
  term: "Commutator",
  shortDefinition: "The operator [A, B] = AB − BA, which measures how much the order of two operations matters; it decides which observables can be measured together and which quantities are conserved.",
  category: "Math Foundations",
  definition: "The commutator of two operators is the difference between applying them in one order and in the other. If it is zero, the operators commute and order does not matter. In quantum mechanics this single expression answers several practical questions: can two quantities be measured at the same time, does a quantity stay constant as the system evolves, and how large is the error when a complicated evolution is split into simpler steps.",
  technicalDefinition: "[A, B] = AB − BA. It is antisymmetric, [A, B] = −[B, A], linear in each argument, and satisfies the product rule [A, BC] = [A, B]C + B[A, C]. If A and B are Hermitian, [A, B] is anti-Hermitian and i[A, B] is Hermitian. For Paulis, [X, Y] = 2iZ, [Y, Z] = 2iX, [Z, X] = 2iY. In the Heisenberg picture an observable evolves as dA/dt = (i/ħ)[H, A], so A is conserved when [H, A] = 0. The anticommutator is {A, B} = AB + BA.",
  analogy: "Putting on socks and then shoes is not the same as shoes and then socks; the commutator is the difference between the two outcomes. Putting on a hat and a watch commutes: either order gives the same result.",
  useCases: [
    "Deciding which observables can share a measurement setting",
    "Finding conserved quantities and symmetries of a Hamiltonian",
    "Estimating Trotter error in Hamiltonian simulation",
    "Stating uncertainty relations, ΔA ΔB ≥ ½|⟨[A, B]⟩|",
  ],
  relatedTerms: [
    { slug: "uncertainty-principle", term: "Uncertainty Principle" },
    { slug: "observable", term: "Observable" },
    { slug: "pauli-gates", term: "Pauli Gates" },
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "matrix-exponential", term: "Matrix Exponential" },
    { slug: "stabilizer-code", term: "Stabilizer Code" },
  ],
  misconceptions: [
    "Commuting is not the same as being independent or unrelated. Z₁Z₂ and X₁X₂ commute even though they act on the same two qubits.",
    "Two operators that commute on one state need not commute as operators. The commutator is a property of the operators, not of a particular state.",
    "Pauli strings never “partly” commute: any two either commute or anticommute.",
  ],
  comparison: [
      "Commutator versus anticommutator: [A, B] = AB − BA vanishes for compatible observables; {A, B} = AB + BA vanishes for anticommuting ones such as X and Z. Error detection in stabilizer codes is an anticommutation test.",
      "Commuting versus qubit-wise commuting: Z⊗Z and X⊗X commute but do not commute qubit by qubit, so measuring them together needs an entangling rotation; Z⊗I and Z⊗Z commute qubit-wise and share the plain Z readout.",
      "Commutator versus uncertainty: the commutator is an operator; the Robertson bound uses its expectation value in a particular state, so the same pair of observables can have a tight bound in one state and a trivial one in another.",
      "Exact versus split evolution: when [A, B] = 0, e^(−i(A+B)t) splits exactly; when not, the commutator sets the leading error of the split, which is the basis of Trotter error estimates."
  ],
  lastUpdated: "December 12, 2026",
  keyFacts: [
    { label: "Definition", value: "[A, B] = AB − BA" },
    { label: "Pauli rule", value: "[X, Y] = 2iZ and cyclic" },
    { label: "Pauli strings", value: "Commute iff an even number of positions anticommute" },
    { label: "Conservation", value: "[H, A] = 0 ⇒ ⟨A⟩ constant in time" },
  ],
  article: [
    {
      h: "When order matters",
      p: [
        "Matrices, unlike ordinary numbers, generally give different results when multiplied in different orders. The commutator packages that difference into one operator. A zero commutator means two operators share a full set of eigenvectors: there is a basis in which both are diagonal. That is the precise sense in which two quantities can “have definite values at the same time”, and it is why commuting observables can be measured together in one experiment.",
        "Non-zero commutators carry physical meaning. For position and momentum, [x, p] = iħ, and this one equation implies the Heisenberg uncertainty relation. For qubits, [X, Z] = −2iY: measuring X disturbs Z, and the size of the commutator sets the trade-off.",
      ],
      formula: [
        "[A, B] = AB − BA,   {A, B} = AB + BA",
        "[X, Y] = 2iZ,  [Y, Z] = 2iX,  [Z, X] = 2iY",
        "Robertson:  ΔA ΔB ≥ ½ |⟨[A, B]⟩|",
        "Heisenberg picture:  dA/dt = (i/ħ) [H, A]",
        "first-order Trotter error ≈ (t²/2) ‖[A, B]‖ for e^(−i(A+B)t) ≈ e^(−iAt) e^(−iBt)",
      ],
    },
    {
      h: "The Pauli-string shortcut",
      p: [
        "Single-qubit Paulis either commute (if equal, or if one is I) or anticommute (if different and neither is I). For strings acting on many qubits, count the positions where the two strings anticommute. An even count means the strings commute; an odd count means they anticommute. This rule, checkable by eye, is used everywhere: to group Hamiltonian terms for measurement, to check that stabilizers of a code are compatible, and to see which errors a stabilizer detects (an error is detected exactly when it anticommutes with the stabilizer).",
      ],
    },
    {
      h: "Commutators in practice",
      table: {
        head: ["Question", "Commutator test", "Example"],
        rows: [
          ["Can A and B be measured together?", "[A, B] = 0", "Z⊗Z, X⊗X and Y⊗Y all commute: one Bell-basis measurement gives all three"],
          ["Is A conserved under H?", "[H, A] = 0", "Exchange X₁X₂ + Y₁Y₂ conserves total Z₁ + Z₂ (number of excitations)"],
          ["Does an error get detected?", "{E, S} = 0, i.e. E anticommutes with S", "X₁ anticommutes with Z₁Z₂ and flips its value"],
          ["Is Trotter splitting exact?", "[A, B] = 0", "Commuting terms can be exponentiated separately without error"],
        ],
      },
    },
    {"h": "Commuting groups and measurement cost", "p": ["Estimating a Hamiltonian's energy on hardware means estimating each Pauli term. Terms that commute can share one measurement setting, so the number of settings is the number of commuting groups. Grouping qubit-wise (each qubit measured in the same basis for all terms in the group) is simple to implement. General commuting groups can be smaller in number but need an extra entangling circuit to rotate into their shared eigenbasis.", "The choice affects run time directly: fewer settings mean fewer distinct circuits to compile, queue and run, and often fewer total shots for a given precision. For molecular Hamiltonians with thousands of terms, grouping by commutation is one of the main tools for making variational algorithms affordable."]},
  ],
  workedExamples: [
    {
      title: "[X, Z] by matrices",
      setup: "X = [[0, 1], [1, 0]], Z = [[1, 0], [0, −1]].",
      steps: [
        "XZ = [[0, −1], [1, 0]] and ZX = [[0, 1], [−1, 0]]",
        "[X, Z] = XZ − ZX = [[0, −2], [2, 0]]",
        "That matrix is −2iY",
      ],
      result: "[Z, X] = 2iY, matching the cyclic rule. Because the commutator is non-zero, no state has definite values of both X and Z.",
    },
    {
      title: "Counting anticommuting positions",
      setup: "Do X⊗X⊗Z and Z⊗Y⊗I commute? Do X⊗Z⊗I and Z⊗Z⊗X?",
      steps: [
        "First pair: (X, Z) anticommute, (X, Y) anticommute, (Z, I) commute → 2 positions → commute",
        "Second pair: (X, Z) anticommute, (Z, Z) commute, (I, X) commute → 1 position → anticommute",
      ],
      result: "No matrix multiplication needed. For strings on 100 qubits the rule still takes one pass along the strings.",
    },
    {
      title: "A conserved quantity",
      setup: "H = X₁X₂ + Y₁Y₂ (an exchange interaction). Test whether N = Z₁ + Z₂ is conserved.",
      steps: [
        "Checked numerically: [X₁X₂ + Y₁Y₂, Z₁ + Z₂] = 0",
        "H moves |01⟩ to |10⟩ and back but never connects |00⟩ or |11⟩ to anything",
        "So the number of 1s is conserved",
      ],
      result: "Symmetries found this way are used to post-select noisy results (discard runs that break them) and to shrink simulations to one symmetry sector.",
    },
    {
      title: "Heisenberg equation for a driven qubit",
      setup: "H = (ω/2)X (units with ħ = 1). Find dZ/dt.",
      steps: [
        "dZ/dt = i[H, Z] = i(ω/2)[X, Z] = i(ω/2)(−2iY) = ωY",
        "Similarly dY/dt = −ωZ",
      ],
      result: "Z and Y rotate into each other at angular frequency ω: the Rabi oscillation, read off from two commutators without solving for the state.",
    },
    {"title": "Grouping a five-term Hamiltonian", "setup": "Terms Z⊗I, I⊗Z, Z⊗Z, X⊗X, Y⊗Y on two qubits.", "steps": ["Qubit-wise groups: {Z⊗I, I⊗Z, Z⊗Z}, {X⊗X}, {Y⊗Y}: 3 settings", "General commuting: X⊗X and Y⊗Y commute (two anticommuting positions), so {X⊗X, Y⊗Y} is one group: 2 settings", "Z⊗I does not commute with X⊗X (one anticommuting position), so the Z group cannot join them"], "result": "General commutation saves one of three settings here, at the price of a Bell-basis rotation before measuring the X⊗X, Y⊗Y group."},
  ],
  practice: [
    { q: "What is [Y, Z]?", a: "2iX." },
    { q: "Do Z⊗Z and X⊗I commute?", a: "No. They anticommute (one anticommuting position)." },
    { q: "Do Z⊗Z and X⊗X commute?", a: "Yes. Two anticommuting positions." },
    { q: "If [H, A] = 0, what happens to ⟨A⟩ over time?", a: "It stays constant." },
    { q: "Is [A, B] Hermitian when A and B are Hermitian?", a: "No, it is anti-Hermitian; i[A, B] is Hermitian." },
  ],
  tryIt: [
    { label: "Lesson: uncertainty principle", href: "/learn/uncertainty-principle" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Trotter error step calculator", href: "/calculators/trotter-error-step-calculator" },
    { label: "Dictionary: observable", href: "/dictionary/observable" },
    { label: "Dictionary: uncertainty principle", href: "/dictionary/uncertainty-principle" },
  ],
  sources: [
    { label: "P. J. Coles, M. Berta, M. Tomamichel and S. Wehner, “Entropic uncertainty relations and their applications”, arXiv:1511.04857 (Reviews of Modern Physics 89, 015002, 2017)", note: "Opened 12 Dec 2026. Reviews Heisenberg's 1927 argument, notes that Kennard (1927) gave the first rigorous position–momentum relation, states Robertson's 1929 relation (Eq. 2) and the Maassen–Uffink 1988 entropic relation H(X) + H(Z) ≥ log(1/c) (Eq. 31).", href: "https://arxiv.org/abs/1511.04857" },
    { label: "A. M. Childs, Y. Su, M. C. Tran, N. Wiebe and S. Zhu, “A theory of Trotter error”, arXiv:1912.08854 (Physical Review X 11, 011020, 2021)", note: "Opened 12 Dec 2026. Develops Trotter error bounds that use the commutativity of the summands, rather than truncating the Baker–Campbell–Hausdorff expansion, and so gets tighter bounds when terms nearly commute.", href: "https://arxiv.org/abs/1912.08854" },
    { label: "QuantumAtlas worked-example check", note: "Commutators recomputed in NumPy on 9 December 2026." },
  ],
};
