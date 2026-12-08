import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const hadamardGate: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  definition:
    "The Hadamard gate, written H, is a single-qubit gate that turns |0⟩ into (|0⟩ + |1⟩)/√2 and |1⟩ into (|0⟩ − |1⟩)/√2. It changes between the Z basis (0 and 1) and the X basis (+ and −), and applying it twice gives back the original state. It is the most common way to start an algorithm from an equal superposition.",
  article: [
    {
      h: "The matrix and what it does to each basis state",
      formula: [
        "H = (1/√2) [[1, 1], [1, −1]]",
        "H|0⟩ = (|0⟩ + |1⟩)/√2 = |+⟩",
        "H|1⟩ = (|0⟩ − |1⟩)/√2 = |−⟩",
        "H|+⟩ = |0⟩,  H|−⟩ = |1⟩,  H² = I",
      ],
      p: [
        "The minus sign in the corner is the important part. Without it, H would map both |0⟩ and |1⟩ to the same state and could not be undone. With it, the two outputs are orthogonal, so H is reversible and applying it twice makes the two routes to |1⟩ cancel.",
      ],
    },
    {
      h: "Three ways to picture H",
      list: [
        "A basis change: H turns a Z-basis question into an X-basis question. Measuring in the X basis on hardware that only measures 0/1 means applying H and then measuring.",
        "A rotation: on the Bloch sphere H is a 180° turn about the axis halfway between x and z. It swaps the north pole with the +x point and the south pole with the −x point, and sends +y to −y.",
        "A one-qubit Fourier transform: H is the quantum Fourier transform on one qubit. The n-qubit version, H on every qubit, is the Fourier transform over bit strings, and it appears in Deutsch–Jozsa, Bernstein–Vazirani and Simon's algorithm.",
      ],
    },
    {
      h: "H on many qubits: the Walsh–Hadamard transform",
      p: [
        "Applying H to each of n qubits is written H⊗ⁿ. On the all-zero input it gives the uniform superposition, with every bit string at amplitude 1/√(2ⁿ). On a general bit string x the signs depend on x: the amplitude of the output string y is (−1)^(x·y)/√(2ⁿ), where x·y is the number of positions where both x and y have a 1.",
        "That sign pattern is the reason the transform is useful. Bernstein–Vazirani hides a secret string s in a phase (−1)^(s·x); one layer of Hadamards before and one after turns that phase pattern straight into the string s, using a single query where a classical algorithm needs n.",
      ],
      formula: [
        "H⊗ⁿ|0…0⟩ = (1/√2ⁿ) Σ_y |y⟩",
        "H⊗ⁿ|x⟩ = (1/√2ⁿ) Σ_y (−1)^(x·y) |y⟩",
      ],
    },
    {
      h: "Identities that compilers use",
      list: [
        "H·X·H = Z and H·Z·H = X: conjugating by H exchanges bit flips and phase flips.",
        "H·Y·H = −Y.",
        "Hadamards on both qubits around a CNOT reverse which qubit is the control and which is the target.",
        "A CZ gate with H on the target before and after is a CNOT.",
        "H = i·Rz(π/2)·Rx(π/2)·Rz(π/2): on hardware with virtual Z rotations, H costs one physical X-type pulse plus two free Z rotations.",
        "H is a Clifford gate. It maps Pauli operators to Pauli operators, so circuits of H, S and CNOT alone can be simulated efficiently on a classical computer.",
      ],
    },
    {
      h: "Where H appears in algorithms",
      list: [
        "Grover's search: H⊗ⁿ prepares the starting superposition, and the diffusion step is H⊗ⁿ, a phase flip on |0…0⟩, then H⊗ⁿ again.",
        "Phase estimation and Shor's algorithm: H on each counting qubit before the controlled operations, so that phase kickback can write the phase into them.",
        "Bell states: H then CNOT.",
        "Error correction: H converts a bit-flip code into a phase-flip code, and is used to measure X-type stabilizers.",
        "BB84: H selects which of the two bases a bit is encoded in.",
      ],
    },
    {
      h: "History of the name",
      p: [
        "Hadamard matrices are square matrices of +1 and −1 entries whose rows are mutually orthogonal. They are named after Jacques Hadamard, who studied them in 1893, building on earlier work by James Joseph Sylvester in 1867. The 2 × 2 case divided by √2 is the gate. Larger Hadamard matrices built by repeated tensor products are the Walsh functions used in signal processing long before quantum computing.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "H twice: two paths cancel",
      setup: "Apply H twice to |1⟩ and track the amplitudes.",
      steps: [
        "H|1⟩ = (|0⟩ − |1⟩)/√2",
        "H again: (1/√2)·H|0⟩ − (1/√2)·H|1⟩ = ½(|0⟩ + |1⟩) − ½(|0⟩ − |1⟩)",
        "|0⟩ terms: ½ − ½ = 0;  |1⟩ terms: ½ + ½ = 1",
      ],
      result: "The state returns to |1⟩. The amplitudes for |0⟩ came by two routes with opposite signs and cancelled.",
    },
    {
      title: "Walsh–Hadamard signs for three qubits",
      setup: "Apply H⊗3 to |101⟩. What is the amplitude of |011⟩?",
      steps: [
        "x = 101, y = 011",
        "Positions where both are 1: only the last bit, so x·y = 1",
        "Amplitude = (−1)¹/√8 ≈ −0.354",
        "Full output (×√8): + − + − − + − + for y = 000 … 111",
      ],
      result: "All eight outcomes are still equally likely (each 1/8); the input string is hidden in the signs, where a second H⊗3 can recover it.",
    },
    {
      title: "Measure in the X basis using H",
      setup: "A qubit is in |−⟩. Hardware only measures 0/1. How do you confirm the state is |−⟩ and not |+⟩?",
      steps: [
        "Apply H: H|−⟩ = |1⟩",
        "Measure: result 1 every time",
        "Had the state been |+⟩: H|+⟩ = |0⟩, result 0 every time",
      ],
      result: "H plus a 0/1 measurement is an X-basis measurement. The same trick with S† before H gives a Y-basis measurement.",
    },
    {
      title: "Check the Euler form",
      setup: "Verify that Rz(π/2)·Rx(π/2)·Rz(π/2) equals H up to a global phase.",
      steps: [
        "Multiply the three matrices numerically",
        "The result equals −i·H entry by entry",
        "So H = i·Rz(π/2)·Rx(π/2)·Rz(π/2); the factor i is a global phase",
      ],
      result: "Hardware can implement H as one X-rotation pulse with two Z rotations around it.",
    },
  ],
  practice: [
    { q: "What is H|+⟩, and why?", a: "|0⟩. H is its own inverse and H|0⟩ = |+⟩, so H|+⟩ = H·H|0⟩ = |0⟩." },
    { q: "After H⊗4 on |0000⟩, what is the probability of measuring 1010?", a: "1/2⁴ = 1/16 = 0.0625. Every string is equally likely." },
    { q: "What is H·Y·H?", a: "−Y. Conjugation by H fixes the y axis up to a sign while swapping x and z." },
    { q: "In Bernstein–Vazirani with secret s = 110, what does the final H⊗3 return?", a: "The string 110 with probability 1, from a single oracle query." },
    { q: "Is H enough, with CNOT, to make a universal gate set?", a: "No. H and CNOT (with S) generate only Clifford circuits, which are efficiently simulable. A non-Clifford gate such as T is needed." },
  ],
  tryIt: [
    { label: "Circuit Builder: H once, H twice, H on several qubits", href: "/circuit-builder" },
    { label: "Circuit Builder gate page for H", href: "/circuit-builder/gates/h" },
    { label: "Oracle Algorithms Lab: Deutsch–Jozsa and Bernstein–Vazirani", href: "/oracle-algorithms-lab" },
    { label: "Bloch Sphere Lab: watch H swap the poles and the equator", href: "/bloch-sphere" },
    { label: "Grover's Algorithm Lab: H in the diffusion step", href: "/grovers-builder" },
  ],
  sources: [
    { label: "J. Hadamard, “Résolution d'une question relative aux déterminants” (1893)", note: "The study of the matrices that carry his name. Cited from memory." },
    { label: "E. Bernstein and U. Vazirani, “Quantum complexity theory” (1993, journal version 1997)", note: "The Bernstein–Vazirani algorithm built on the Walsh–Hadamard transform. Cited from memory." },
    { label: "M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information", note: "Chapter 4 lists the gate identities used above. Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "All matrices and numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
