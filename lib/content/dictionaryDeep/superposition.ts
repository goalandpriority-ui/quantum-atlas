import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const superposition: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "What the word means in the mathematics",
      p: [
        "Superposition is the statement that quantum states can be added. If |a⟩ and |b⟩ are allowed states of a system, then so is any combination c₁|a⟩ + c₂|b⟩ with complex weights, once it is rescaled so the probabilities add to one. The rule comes from the Schrödinger equation being linear: if two motions are solutions, their sum is a solution too.",
        "For a qubit this means that besides |0⟩ and |1⟩ the qubit can be in α|0⟩ + β|1⟩ for any complex α and β with |α|² + |β|² = 1. Nothing extra is being claimed. The physics is in what follows from it: the weights can be negative or complex, and weights from different routes to the same outcome add before they are squared.",
      ],
      formula: [
        "|ψ⟩ = Σₓ cₓ |x⟩,   Σₓ |cₓ|² = 1",
        "P(x) = |cₓ|²   (Born rule)",
        "Two routes to the same outcome:  amplitude = c₁ + c₂,  probability = |c₁ + c₂|²  ≠  |c₁|² + |c₂|²",
      ],
    },
    {
      h: "Superposition is always relative to a basis",
      p: [
        "Whether a state 'is in superposition' depends on which set of states you write it in. The state |0⟩ is a definite value in the Z basis, but in the X basis it is (|+⟩ + |−⟩)/√2, an equal superposition. The state |+⟩ is an equal superposition of 0 and 1, but it is a definite outcome if you measure in the X basis: it gives + every time.",
        "So the useful question is never 'is this qubit in superposition?' but 'is it in superposition of the states I am about to measure?' This is why choosing a measurement basis matters in protocols such as BB84, where Alice's bits look random to anyone measuring in the wrong basis.",
      ],
    },
    {
      h: "Superposition versus a random mixture",
      p: [
        "A qubit in |+⟩ and a coin flipped to 0 or 1 with equal odds give the same statistics when measured in 0/1: half zeros, half ones. They are different physical situations, and a single extra gate tells them apart.",
        "Apply a Hadamard gate before measuring. The superposition |+⟩ turns into |0⟩ and gives 0 every time. The random mixture stays random: half the runs were |0⟩, which becomes |+⟩, and half were |1⟩, which becomes |−⟩, and both give 50/50. In the density-matrix language, |+⟩ has off-diagonal terms (coherences) of ½ and the mixture has zeros there. Those off-diagonal terms are exactly what decoherence destroys.",
      ],
      table: {
        head: ["Preparation", "Measure in 0/1", "Apply H, then measure"],
        rows: [
          ["|+⟩ = (|0⟩ + |1⟩)/√2", "50% 0, 50% 1", "100% 0"],
          ["|−⟩ = (|0⟩ − |1⟩)/√2", "50% 0, 50% 1", "100% 1"],
          ["Random 0 or 1 (mixture)", "50% 0, 50% 1", "50% 0, 50% 1"],
        ],
      },
    },
    {
      h: "Many qubits: superposition over bit strings",
      p: [
        "With n qubits the basis states are the 2ⁿ bit strings, and a general state is a superposition over all of them. Applying a Hadamard to each of n qubits that start in 0 gives every bit string the same amplitude, 1/√(2ⁿ). Many algorithms start this way.",
        "This is the source of the popular claim that a quantum computer 'tries every answer at once'. The claim misleads because a measurement returns only one bit string, chosen at random with these probabilities. A uniform superposition measured straight away is just an expensive random number generator. Algorithms work by following the superposition with gates that make amplitudes interfere, so that wrong answers cancel and right ones build up.",
      ],
    },
    {
      h: "How superpositions are made and what destroys them",
      list: [
        "Made by gates: H gives an equal superposition, and a rotation Ry(θ) gives any split, cos(θ/2) on 0 and sin(θ/2) on 1.",
        "Made by physics: a microwave or laser pulse of the right length and phase rotates the qubit; the pulse area sets the split. Calibrating that pulse is a daily task on real hardware.",
        "Destroyed by measurement in the basis concerned, which leaves one definite outcome.",
        "Destroyed gradually by decoherence: the environment learns which state the qubit is in, the relative phase becomes random, and the superposition decays into a mixture. The timescale is the coherence time T2.",
        "Larger superpositions are more fragile. A GHZ state of N qubits typically loses its phase about N times faster than one qubit under independent dephasing, which is why large cat-like states are hard to keep.",
      ],
    },
    {
      h: "Superposition is necessary but not sufficient for a speed-up",
      p: [
        "Classical computers can simulate any circuit of n qubits that stays in a product state, no matter how much superposition each qubit has, because each qubit then needs only two numbers. Circuits made only of Clifford gates also stay easy to simulate, even with superposition and entanglement, by the Gottesman–Knill theorem.",
        "Speed-ups need large entangled superpositions together with gates outside these easy families, and a problem whose structure lets interference concentrate the answer. Superposition is the starting material, not the advantage itself.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Make an unequal superposition with a rotation",
      setup: "Apply Ry(π/3) to |0⟩. What are the amplitudes and the probability of measuring 1?",
      steps: [
        "Ry(θ)|0⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩",
        "θ/2 = π/6 = 30°, so cos 30° ≈ 0.866 and sin 30° = 0.5",
        "P(0) = 0.866² = 0.75,  P(1) = 0.5² = 0.25",
      ],
      result: "A rotation by 60° on the Bloch sphere gives a 75/25 split. To get any target probability p for 1, choose θ = 2·arcsin(√p).",
    },
    {
      title: "Same 0/1 statistics, different states",
      setup: "Compare |+⟩ = (|0⟩ + |1⟩)/√2 and |+i⟩ = (|0⟩ + i|1⟩)/√2 by measuring in the X basis (apply H, then measure).",
      steps: [
        "In 0/1 both give P(0) = P(1) = 0.5",
        "H|+⟩ = |0⟩  →  X-basis outcome '+' with probability 1",
        "H|+i⟩ = ((1 + i)|0⟩ + (1 − i)|1⟩)/2  →  |1 + i|²/4 = 0.5 each",
      ],
      result: "The relative phase (1 versus i) is invisible in one basis and decisive in another. Full characterisation of a state needs measurements in several bases, which is what tomography does.",
    },
    {
      title: "Uniform superposition of three qubits",
      setup: "Apply H to each of three qubits starting in |000⟩.",
      steps: [
        "(H|0⟩)⊗3 = ((|0⟩ + |1⟩)/√2)⊗3",
        "Every one of the 2³ = 8 bit strings has amplitude 1/√8 ≈ 0.354",
        "Each outcome has probability 1/8 = 0.125",
      ],
      result: "Measured immediately, this is a fair 8-sided die. Its value comes only when later gates make the 8 amplitudes interfere.",
    },
    {
      title: "Tell a superposition from a mixture",
      setup: "A box gives you qubits that are either all |+⟩, or each randomly |0⟩ or |1⟩. You may apply one gate and measure 100 times.",
      steps: [
        "Apply H to each qubit, then measure",
        "If the qubits were |+⟩: H|+⟩ = |0⟩, expect 100 zeros",
        "If they were a mixture: expect about 50 zeros, standard deviation √(100 × 0.25) = 5",
      ],
      result: "Getting 100 zeros out of 100 by chance from the mixture has probability 2⁻¹⁰⁰, so one round of 100 shots settles it.",
    },
  ],
  practice: [
    { q: "Is |1⟩ a superposition?", a: "Not in the 0/1 basis. In the X basis it is (|+⟩ − |−⟩)/√2, an equal superposition. Superposition is always relative to a basis." },
    { q: "Which angle θ in Ry(θ)|0⟩ gives P(1) = 0.1?", a: "θ = 2·arcsin(√0.1) ≈ 2 × 18.43° ≈ 36.9°." },
    { q: "Two paths lead to outcome 1 with amplitudes +0.5 and −0.5. What is P(1)? What would it be if they were classical probabilities 0.25 and 0.25?", a: "Amplitudes add first: 0.5 − 0.5 = 0, so P(1) = 0. Classical probabilities would add to 0.5. That difference is interference." },
    { q: "Why is 'a quantum computer tries every answer at once' misleading?", a: "Because measurement returns one answer at random. Without interference that makes the right answer likely, the superposition gives no advantage over guessing." },
    { q: "A qubit decoheres fully in the 0/1 basis. What happens to its density matrix?", a: "The diagonal entries (probabilities of 0 and 1) stay; the off-diagonal entries, which carry the relative phase, go to zero. The state becomes a classical mixture." },
  ],
  tryIt: [
    { label: "Bloch Sphere Lab: move the state and watch both basis probabilities", href: "/bloch-sphere" },
    { label: "Superposition, visual lesson", href: "/learn/superposition-visual" },
    { label: "Circuit Builder: H on three qubits, then measure", href: "/circuit-builder" },
    { label: "Density Matrix Lab: compare |+⟩ with a 50/50 mixture", href: "/density-matrix-lab" },
    { label: "Lesson: superposition", href: "/learn/superposition" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "IBM Quantum Learning, Basics of quantum information: Quantum circuits, “Limitations on quantum information”", note: "Opened 11 Dec 2026. States that differ by a global phase are equivalent, while relative phase matters; the no-cloning theorem; non-orthogonal states cannot be discriminated perfectly, and a CNOT copies standard basis states.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/limitations-on-quantum-information" },
    { label: "IBM Quantum Learning, General formulation of quantum information: Density matrices, “Density matrix basics”", note: "Opened 11 Dec 2026. Diagonal entries are the probabilities of a standard basis measurement; off-diagonal entries describe superposition and relative phase; pure states are ρ = |ψ⟩⟨ψ|.", href: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/density-matrix-basics" },
    { label: "D. Gottesman, “The Heisenberg representation of quantum computers”, arXiv:quant-ph/9807006 (1998)", note: "Opened 11 Dec 2026. Tracks how Pauli operators evolve instead of states; the stabilizer operations it covers produce entanglement but fall short of full quantum computing power (the Gottesman–Knill theorem).", href: "https://arxiv.org/abs/quant-ph/9807006" },
    { label: "QuantumAtlas worked-example check", note: "All numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
