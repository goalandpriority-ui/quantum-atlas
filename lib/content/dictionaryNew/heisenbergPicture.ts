import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const heisenbergPicture: DictionaryTerm = {
  slug: "heisenberg-picture",
  term: "Heisenberg Picture",
  shortDefinition: "A way of describing quantum dynamics in which states stay fixed and operators (observables) evolve in time; it gives exactly the same predictions as the Schrödinger picture, where states evolve and operators stay fixed.",
  category: "Core Principles",
  definition: "Quantum mechanics only predicts expectation values and probabilities, and these depend on states and operators together. That leaves a choice of bookkeeping. In the Schrödinger picture, the state moves and observables are fixed. In the Heisenberg picture, the state is frozen at its initial value and every observable carries the time dependence instead. The two pictures always agree on measurable quantities. The Heisenberg picture is convenient when you care about how a few observables change, when equations of motion look like classical ones (as for the harmonic oscillator), and in quantum computing for propagating Pauli operators backwards through circuits, which underlies stabilizer simulation, Pauli propagation methods and error-propagation analysis.",
  technicalDefinition: "With time-evolution operator U(t) = e^{−iHt/ħ} (time-independent H), the Schrödinger state is |ψ(t)⟩ = U(t)|ψ(0)⟩, and the Heisenberg operator is A_H(t) = U(t)† A U(t). Expectation values agree: ⟨ψ(t)|A|ψ(t)⟩ = ⟨ψ(0)|A_H(t)|ψ(0)⟩. Heisenberg operators obey the Heisenberg equation dA_H/dt = (i/ħ)[H, A_H] + (∂A/∂t)_H. Any operator commuting with H is conserved. For a circuit U = U_L ⋯ U_1, an observable is conjugated gate by gate in reverse order: A → U_L† A U_L → …. Clifford gates map Pauli operators to Pauli operators, which is why stabilizer circuits can be simulated efficiently in this picture (Gottesman–Knill). The interaction picture splits the time dependence between states and operators.",
  analogy: "Watching a carousel, you can either stand still and see the horses go round, or ride on it and see the world go round. Both views describe the same relative motion. The Schrödinger picture is standing on the ground watching the state move; the Heisenberg picture is riding with the state and watching the measuring instruments move.",
  useCases: [
    "Stabilizer simulation and Pauli propagation of observables through circuits",
    "Tracking how errors spread through gates (error propagation)",
    "Quantum optics and the harmonic oscillator (equations of motion for a and a†)",
    "Deriving conservation laws and Ehrenfest's theorem",
  ],
  relatedTerms: [
    { slug: "schrodinger-equation", term: "Schrödinger Equation" },
    { slug: "time-evolution-operator", term: "Time-Evolution Operator" },
    { slug: "commutator", term: "Commutator" },
    { slug: "unitary-operator", term: "Unitary Operator" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "stabilizer-code", term: "Stabilizer Code" },
  ],
  misconceptions: [
    "The Heisenberg picture is not a different theory. Every prediction matches the Schrödinger picture.",
    "In the Heisenberg picture, the state does not collapse continuously; it is fixed until a measurement is applied.",
    "Operators evolve with U†AU, not UAU†. Getting the order wrong runs time backwards.",
  ],
  comparison: [
    "Heisenberg versus Schrödinger picture: same predictions; Schrödinger evolves a vector (2ⁿ numbers for n qubits), Heisenberg evolves an operator (up to 4ⁿ Pauli coefficients), which is cheaper only when the operator stays simple.",
    "Heisenberg versus interaction picture: the interaction picture moves the free evolution into the operators and keeps only the interaction in the states, which is the starting point of the rotating-wave approximation.",
    "Heisenberg picture versus classical mechanics: Heisenberg equations for x and p of a harmonic oscillator have the same form as Hamilton's equations, which is why expectation values follow classical trajectories (Ehrenfest).",
    "Heisenberg picture versus the Heisenberg uncertainty principle: same person, unrelated ideas.",
    "Heisenberg picture versus Pauli frame tracking: in error-corrected hardware, Pauli corrections are not applied physically but tracked in software and pushed through later Clifford gates, which is Heisenberg-picture bookkeeping in real time.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Operator evolution", value: "A_H(t) = U(t)† A U(t)" },
    { label: "Equation of motion", value: "dA_H/dt = (i/ħ)[H, A_H]" },
    { label: "Conserved quantity", value: "[H, A] = 0 ⇒ A_H(t) = A" },
    { label: "Circuits", value: "Conjugate observables gate by gate, last gate first" },
  ],
  article: [
    {
      h: "Same numbers, different bookkeeping",
      p: [
        "An expectation value is a sandwich ⟨ψ|U† A U|ψ⟩. You can group it as (⟨ψ|U†) A (U|ψ⟩), the Schrödinger picture, or as ⟨ψ|(U† A U)|ψ⟩, the Heisenberg picture. Nothing physical depends on the grouping. The choice is about which object is easier to track. For a single expectation value of a simple observable after a shallow circuit, tracking the observable is often far cheaper: a Pauli operator pushed backwards through a few gates touches only the qubits in its light cone, while the state lives on all of them.",
        "This is the core of several modern simulation tricks. For Clifford circuits a Pauli maps to a single Pauli at each gate, so the whole calculation stays tiny. For near-Clifford circuits, each T gate splits a Pauli into two, and methods that truncate small coefficients (Pauli propagation) estimate observables of large circuits whose states would be impossible to store.",
      ],
      formula: [
        "⟨A⟩(t) = ⟨ψ(t)|A|ψ(t)⟩ = ⟨ψ(0)|U† A U|ψ(0)⟩",
        "dA_H/dt = (i/ħ)[H, A_H]",
        "H = (ω/2)Z:  X_H(t) = X cos ωt − Y sin ωt",
        "Oscillator:  a_H(t) = a e^{−iωt}",
      ],
    },
    {
      h: "How Clifford gates move Pauli operators (Heisenberg picture)",
      table: {
        head: ["Gate U", "U† X U", "U† Z U"],
        rows: [
          ["H", "Z", "X"],
          ["S", "−Y", "Z"],
          ["CNOT (control 1)", "X₁ → X₁X₂", "Z₂ → Z₁Z₂"],
          ["CZ", "X₁ → X₁Z₂", "Z₁ → Z₁"],
        ],
        caption: "Each entry is the conjugated operator; for single-qubit Paulis on one qubit of a two-qubit gate, the image is shown after the arrow.",
      },
    },
  ],
  workedExamples: [
    {
      title: "A precessing spin in both pictures",
      setup: "H = (ω/2)Z, initial state |+⟩. Find ⟨X⟩ at ωt = π/3 in the Heisenberg picture.",
      steps: [
        "U = e^{−iωtZ/2}; X_H(t) = U†XU",
        "Numerically at ωt = π/3: X_H has off-diagonal entries 0.5 ± 0.866i, i.e. X_H = 0.5X − 0.866Y",
        "⟨+|X_H|+⟩ = 0.5 (⟨+|Y|+⟩ = 0)",
        "Schrödinger check: the state rotates by π/3 about Z, so ⟨X⟩ = cos(π/3) = 0.5",
      ],
      result: "Both pictures give 0.5. In the Heisenberg picture the operator rotates and the state stays at |+⟩; in the Schrödinger picture the Bloch vector rotates and X stays fixed.",
    },
    {
      title: "Checking equality for a less trivial Hamiltonian",
      setup: "H = 0.7X + 0.4Z, initial state |0⟩, t = 1 (ħ = 1). Compute ⟨Z⟩ both ways.",
      steps: [
        "Schrödinger: |ψ(1)⟩ = U|0⟩, then ⟨ψ(1)|Z|ψ(1)⟩ = 0.21476",
        "Heisenberg: Z_H = U†ZU, then ⟨0|Z_H|0⟩ = 0.21476",
      ],
      result: "The two numbers agree to all printed digits, as they must. Codes that estimate observables often switch to whichever picture uses less memory.",
    },
    {
      title: "Propagating an error through a CNOT",
      setup: "An X error occurs on the control qubit just before a CNOT. What error does it become after the gate?",
      steps: [
        "Error before the gate, then gate: CNOT · X₁ = (CNOT X₁ CNOT†) · CNOT",
        "CNOT X₁ CNOT† = X₁X₂",
        "So the circuit equals the ideal CNOT followed by X on both qubits",
      ],
      result: "A single X error on a control spreads to two qubits. Fault-tolerant circuit design is largely about arranging gates so that such spreading cannot turn one fault into an uncorrectable pattern, and the analysis is done in exactly this operator-propagation picture.",
    },
    {
      title: "A conserved quantity",
      setup: "Two qubits evolve under H = (XX + YY)/2, the exchange interaction used for iSWAP-type gates. Show that the total Z₁ + Z₂ is conserved.",
      steps: [
        "Compute [H, Z₁ + Z₂]: the exchange term swaps |01⟩ ↔ |10⟩ and leaves |00⟩, |11⟩ alone",
        "Both |01⟩ and |10⟩ have Z₁ + Z₂ = 0, so the swap does not change it; the commutator is zero",
        "Heisenberg equation: d(Z₁ + Z₂)_H/dt = 0",
      ],
      result: "Exchange conserves the number of excitations. This is why iSWAP-family gates never connect |00⟩ with |11⟩, and why errors that do so point to a different physical mechanism.",
    },
    {
      "title": "Bell-state correlations by propagating Paulis",
      "setup": "The circuit H on qubit 1, then CNOT (1 → 2), acts on |00⟩. Find ⟨Z₁Z₂⟩ and ⟨X₁X₂⟩ without writing the state, by pushing the observables back through the gates.",
      "steps": [
        "CNOT conjugation: Z₁ → Z₁, Z₂ → Z₁Z₂, so Z₁Z₂ → Z₁ · Z₁Z₂ = Z₂; H on qubit 1 leaves Z₂ alone; ⟨00|Z₂|00⟩ = 1",
        "CNOT: X₁ → X₁X₂, X₂ → X₂, so X₁X₂ → X₁X₂ · X₂ = X₁; then H turns X₁ into Z₁; ⟨00|Z₁|00⟩ = 1",
        "Both correlations equal +1, as expected for |Φ⁺⟩"
      ],
      "result": "Each observable stayed a single Pauli throughout, so the calculation took two lines. This is the Heisenberg-picture idea behind stabilizer simulation, scaled up to thousands of qubits in tools that track Pauli frames."
    },
  ],
  practice: [
    { q: "Which picture keeps the state fixed?", a: "The Heisenberg picture." },
    { q: "Heisenberg equation of motion?", a: "dA/dt = (i/ħ)[H, A] (plus any explicit time dependence)." },
    { q: "What is H† Z H for the Hadamard gate?", a: "X." },
    { q: "If [H, A] = 0, how does A_H(t) behave?", a: "It is constant." },
    { q: "Under H = ωa†a, what is a_H(t)?", a: "a e^{−iωt}." },
    { q: "Why are Clifford circuits easy in the Heisenberg picture?", a: "Each gate maps a Pauli to a single Pauli, so the tracked operator stays small." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Hamiltonian Simulation Lab", href: "/hamiltonian-simulation-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: Schrödinger equation", href: "/dictionary/schrodinger-equation" },
    { label: "Dictionary: commutator", href: "/dictionary/commutator" },
  ],
  sources: [
    { label: "D. Gottesman, “The Heisenberg representation of quantum computers”, arXiv:quant-ph/9807006 (1998)", note: "Opened 13 Dec 2026. Describes quantum computation by how operators evolve rather than states; for stabilizer operations this gives an efficient classical description (the Gottesman–Knill theorem).", href: "https://arxiv.org/abs/quant-ph/9807006" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
