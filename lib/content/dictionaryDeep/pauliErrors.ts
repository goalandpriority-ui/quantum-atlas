import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const pauliErrors: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The standard vocabulary of qubit errors",
      p: [
        "A Pauli error is an unwanted X, Y or Z applied to a qubit. X flips |0⟩ and |1⟩ (a bit flip), Z flips the sign of |1⟩ (a phase flip), and Y does both. On several qubits, a Pauli error is a string such as X⊗I⊗Z, and its weight is the number of qubits it touches, here 2.",
        "Real noise is rarely a clean X or Z. Qubits drift, relax, over-rotate and pick up stray phases. Pauli errors matter anyway, for two reasons. First, the four matrices I, X, Y, Z form a basis, so any single-qubit error can be written as a combination of them, and syndrome measurement in an error-correcting code collapses that combination onto one definite Pauli (or none). Second, a technique called Pauli twirling turns any noise channel into one that applies random Pauli errors with fixed probabilities, without changing the average error rate. Together these make Pauli errors the language in which codes, decoders, simulators and benchmarks are written.",
      ],
      formula: [
        "Pauli channel:  ρ → p_I ρ + p_X XρX + p_Y YρY + p_Z ZρZ",
        "depolarising:  p_X = p_Y = p_Z = p/3",
        "products:  XY = iZ,  YZ = iX,  ZX = iY;  any two different Paulis anticommute",
        "weight of P₁⊗…⊗P_n:  number of non-identity factors",
      ],
    },
    {
      h: "How Pauli errors move through gates",
      p: [
        "Clifford gates map Pauli errors to other Pauli errors, so an error that happens early can be tracked exactly through the rest of a Clifford circuit. This is what makes stabilizer simulation fast and what fault-tolerance designers check by hand. The two-qubit rules for CNOT matter most, because they decide whether one fault becomes two.",
      ],
      table: {
        head: ["Error before CNOT", "Error after CNOT", "Effect"],
        rows: [
          ["X on control", "X on control and X on target", "Bit flips spread forward"],
          ["X on target", "X on target", "Stays put"],
          ["Z on control", "Z on control", "Stays put"],
          ["Z on target", "Z on control and Z on target", "Phase flips spread backward"],
          ["Y on control", "Y on control and X on target", "Combines the two rules"],
        ],
        caption: "Through a Hadamard, X and Z swap places; through S, X becomes Y.",
      },
    },
    {
      h: "Coherent errors versus Pauli errors",
      p: [
        "A coherent error is a small, repeatable rotation, for example a gate that always over-rotates by the same angle. Its effect adds up in amplitude: n repetitions of an angle ε give a rotation of nε, and the error probability grows roughly as n². A Pauli error with the same single-step probability adds up in probability, growing roughly as n. For long circuits the difference is large, which is why randomised compiling and Pauli twirling are used: they insert random Pauli gates that cancel logically but scramble the coherent part into stochastic Pauli noise, which is easier to predict, to benchmark and to correct.",
      ],
    },
    {
      h: "Where the model breaks",
      list: [
        "Leakage: a qubit that leaves the two computational levels is not described by any Pauli error on that qubit.",
        "Correlated errors: crosstalk or cosmic-ray events hit many qubits at once; independent Pauli models underestimate them.",
        "Biased noise: some hardware, such as cat qubits, has far more Z than X errors; codes can exploit this, but only if the model records the bias instead of assuming equal p/3.",
        "Non-Markovian noise: errors that depend on earlier history, such as slow drifts, are only approximated by a fixed Pauli channel.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Splitting a depolarising error",
      setup: "A gate has depolarising error p = 0.006, and the qubit is measured in the Z basis right after it.",
      steps: [
        "Each Pauli: 0.006 / 3 = 0.002 for X, Y and Z",
        "Z leaves the measured bit unchanged; X and Y flip it",
        "Chance the measured bit is wrong: 0.002 + 0.002 = 0.004",
      ],
      result: "Only two thirds of depolarising errors show up in a single Z measurement. A Ramsey or X-basis test catches the Z part; this is why error rates measured in one basis need care.",
    },
    {
      title: "Error weights on a five-qubit block",
      setup: "Five qubits each suffer a Pauli error with probability 0.01, independently.",
      steps: [
        "P(weight 0) = 0.99⁵ ≈ 0.951",
        "P(weight 1) = 5 × 0.01 × 0.99⁴ ≈ 0.048",
        "P(weight ≥ 2) = 1 − 0.951 − 0.048 ≈ 0.00098",
      ],
      result: "A code that corrects every weight-1 error, such as the five-qubit code, fails about once in a thousand rounds instead of about once in twenty. Spreading errors (see the CNOT table) is what can turn one fault into weight 2 and break that gain.",
    },
    {
      title: "Coherent build-up versus Pauli build-up",
      setup: "A gate over-rotates by ε = 0.05 rad about x every time it runs. Compare 20 repetitions with no twirling against the same error twirled into a Pauli X channel.",
      steps: [
        "One repetition: error probability sin²(0.025) ≈ 0.000625",
        "Coherent, 20 times: the rotation adds to 1 rad, so sin²(0.5) ≈ 0.230",
        "Twirled, 20 times: about 20 × 0.000625 ≈ 0.0125",
      ],
      result: "The same per-gate error gives 23% failure when it adds coherently and about 1.3% when it adds as Pauli noise. Coherent errors are why one bad calibration can do so much damage in long circuits.",
    },
    {
      title: "Twirling amplitude damping",
      setup: "Amplitude damping with γ = 0.01 (decay of |1⟩ towards |0⟩) is twirled into a Pauli channel.",
      steps: [
        "p_X = p_Y = γ/4 = 0.0025",
        "p_Z = (1 − γ/2 − √(1 − γ))/2 ≈ 6.3 × 10⁻⁶",
      ],
      result: "Twirled T₁ decay is mostly X and Y errors. Pure dephasing, by contrast, gives only Z errors, so a qubit's T₁ and T₂ together set the bias of its Pauli channel.",
    },
  ],
  practice: [
    { q: "What is the weight of X⊗I⊗Z⊗I?", a: "2." },
    { q: "An X error on the control of a CNOT becomes what after the gate?", a: "X on both control and target." },
    { q: "With depolarising p = 0.03, what is the probability of a Z error?", a: "0.01." },
    { q: "Why can codes focus on Pauli errors when real noise is continuous?", a: "Pauli matrices form a basis, and syndrome measurement collapses any error onto one of them." },
    { q: "What does Pauli twirling do to a coherent over-rotation?", a: "Converts it into random Pauli errors with the same average rate, which add in probability instead of amplitude." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Lesson: quantum error correction", href: "/learn/quantum-error-correction" },
    { label: "Dictionary: stabilizer code", href: "/dictionary/stabilizer-code" },
  ],
  sources: [
    { label: "J. J. Wallman and J. Emerson, “Noise tailoring for scalable quantum computation via randomized compiling”, arXiv:1512.01098 (Physical Review A 94, 052325, 2016)", note: "Opened 11 Dec 2026. Inserting random single-qubit gates that cancel logically turns coherent errors into stochastic Pauli errors and sharply lowers worst-case error.", href: "https://arxiv.org/abs/1512.01098" },
    { label: "D. Gottesman, “Stabilizer codes and quantum error correction” (PhD thesis, 1997)", note: "", href: "/research/gottesman-stabilizer-codes-thesis-1997" },
    { label: "Twirled amplitude-damping formula", note: "Standard result, recomputed numerically for γ = 0.01 rather than taken from a source." },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
