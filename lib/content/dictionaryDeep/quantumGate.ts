import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumGate: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "A gate is a unitary matrix",
      p: [
        "A gate on n qubits is a 2ⁿ × 2ⁿ complex matrix U that is unitary, meaning U†U = I, where U† is the conjugate transpose. Unitarity is exactly the condition that keeps probabilities summing to one for every input state. It also means every gate can be undone: the inverse is U†.",
        "Applying a gate to a state is matrix–vector multiplication. Applying several gates in a row is multiplying their matrices, with the first gate on the right. That order trips up beginners: in a circuit diagram read left to right, the matrix product is written right to left.",
      ],
      formula: [
        "U†U = UU† = I",
        "|ψ_out⟩ = U|ψ_in⟩",
        "circuit A then B then C  →  matrix C·B·A",
      ],
    },
    {
      h: "The standard gate set",
      table: {
        head: ["Gate", "Qubits", "Matrix or action", "What it does"],
        rows: [
          ["X", "1", "[[0,1],[1,0]]", "Bit flip: |0⟩ ↔ |1⟩"],
          ["Z", "1", "[[1,0],[0,−1]]", "Phase flip: |1⟩ → −|1⟩"],
          ["Y", "1", "[[0,−i],[i,0]]", "Bit and phase flip"],
          ["H", "1", "[[1,1],[1,−1]]/√2", "Swaps the Z and X bases"],
          ["S", "1", "diag(1, i)", "Quarter turn about z"],
          ["T", "1", "diag(1, e^(iπ/4))", "Eighth turn about z; the usual non-Clifford gate"],
          ["Rx, Ry, Rz(θ)", "1", "exp(−iθσ/2)", "Rotation by any angle"],
          ["CNOT", "2", "flip target if control is 1", "The standard entangling gate"],
          ["CZ", "2", "diag(1,1,1,−1)", "Phase −1 on |11⟩; symmetric in the two qubits"],
          ["SWAP", "2", "|01⟩ ↔ |10⟩", "Exchanges two qubits; costs 3 CNOTs"],
          ["Toffoli", "3", "flip target if both controls are 1", "Reversible AND; needs about 6 CNOTs and 7 T gates in a standard decomposition"],
        ],
      },
    },
    {
      h: "Universality: a small set builds everything",
      p: [
        "A gate set is universal if circuits built from it can approximate any unitary on any number of qubits to any accuracy. One-qubit gates plus CNOT are universal exactly. For fault-tolerant machines the usual finite set is Clifford + T: H, S and CNOT generate the Clifford group, and adding T makes the set universal.",
        "Exact universality is not free. A generic n-qubit unitary needs a number of gates that grows exponentially with n, so most unitaries can never be built efficiently. Useful algorithms are the rare ones with short circuits. For one-qubit gates, the Solovay–Kitaev theorem shows that any rotation can be approximated to accuracy ε by a sequence of gates from a finite universal set whose length grows only like a power of log(1/ε).",
      ],
    },
    {
      h: "Native gates and compilation",
      p: [
        "Hardware does not run 'H' or 'CNOT' directly. Each platform has a few native operations set by its physics: microwave pulses and a particular two-qubit interaction on superconducting chips (such as CZ, iSWAP-like or cross-resonance gates), laser-driven rotations and the Mølmer–Sørensen gate on trapped ions, and Rydberg-mediated CZ gates on neutral atoms. A compiler, or transpiler, rewrites the circuit into native gates, maps logical qubits to physical ones, inserts SWAPs where qubits are not connected, and simplifies.",
        "Z rotations are often 'virtual' on superconducting hardware: they are done by shifting the phase of later pulses and take no time and add almost no error. That is why compilers like to push work into Z rotations.",
      ],
    },
    {
      h: "Gate quality",
      p: [
        "Each real gate is slightly wrong. The usual figure of merit is average gate fidelity, measured by randomized benchmarking or similar methods. Two-qubit gates are typically about ten times worse than one-qubit gates on the same device, so circuit cost is usually counted in two-qubit gates and in depth (the number of layers). A rough estimate of a circuit's success probability is the product of all the gate fidelities; it ignores how errors combine but is good enough for planning.",
      ],
      formula: [
        "P(success) ≈ Π F_gate  ≈  F₁^(n₁) × F₂^(n₂)",
      ],
    },
    {
      h: "Gates that are not unitary",
      list: [
        "Measurement is not a gate in this sense: it is irreversible and probabilistic.",
        "Reset puts a qubit back to |0⟩ whatever it was, which no unitary can do.",
        "Noise turns the intended unitary into a quantum channel, described by Kraus operators rather than one matrix.",
        "Classically controlled gates, applied only if an earlier measurement gave 1, are allowed in circuits and are used in teleportation and error correction.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Check that H is unitary",
      setup: "H = (1/√2)[[1, 1], [1, −1]]. Compute H†H.",
      steps: [
        "H is real and symmetric, so H† = H",
        "H·H = ½[[1·1 + 1·1, 1·1 + 1·(−1)], [1·1 + (−1)·1, 1·1 + (−1)(−1)]] = ½[[2, 0], [0, 2]]",
        "= I",
      ],
      result: "H is unitary and is its own inverse. Applying H twice does nothing.",
    },
    {
      title: "Conjugating by H swaps X and Z",
      setup: "Compute H·Z·H and H·X·H.",
      steps: [
        "H·Z·H = [[0, 1], [1, 0]] = X",
        "H·X·H = [[1, 0], [0, −1]] = Z",
      ],
      result: "A phase flip sandwiched between Hadamards is a bit flip, and the reverse. Compilers use identities like this to cancel and simplify gates.",
    },
    {
      title: "A gate on one qubit of two",
      setup: "Apply X to the first qubit of |01⟩. The two-qubit matrix is X ⊗ I.",
      steps: [
        "X ⊗ I swaps the first bit: |0b⟩ ↔ |1b⟩",
        "|01⟩ → |11⟩",
        "As vectors: (0, 1, 0, 0) → (0, 0, 0, 1)",
      ],
      result: "A one-qubit gate inside a bigger register is the tensor product of the gate with identities on the other qubits.",
    },
    {
      title: "Estimate a circuit's success probability",
      setup: "A circuit has 100 one-qubit gates at fidelity 0.999 and 50 two-qubit gates at fidelity 0.99.",
      steps: [
        "One-qubit part: 0.999¹⁰⁰ ≈ 0.905",
        "Two-qubit part: 0.99⁵⁰ ≈ 0.605",
        "Total ≈ 0.905 × 0.605 ≈ 0.547",
      ],
      result: "Half the 'gate budget' is lost to only 50 two-qubit gates. Reducing two-qubit count is usually the most valuable compiler optimisation.",
    },
  ],
  practice: [
    { q: "Is the matrix [[1, 0], [0, 2]] a valid gate?", a: "No. It is not unitary: it would turn |1⟩ into 2|1⟩ and break normalisation." },
    { q: "What is the inverse of S = diag(1, i)?", a: "S† = diag(1, −i), also called S-dagger. S·S† = I." },
    { q: "A circuit applies A, then B, to a qubit. Which matrix product describes it?", a: "B·A. The first gate acts first, so its matrix is on the right." },
    { q: "Why is Clifford + T universal while Clifford alone is not?", a: "Clifford circuits map Pauli operators to Pauli operators and can be simulated efficiently on a classical computer (Gottesman–Knill). T breaks that structure and, with the Cliffords, generates a dense set of unitaries." },
    { q: "Each SWAP costs 3 CNOTs at 99% fidelity. Roughly what fidelity does one SWAP have?", a: "0.99³ ≈ 0.970, about 3% error per SWAP." },
  ],
  tryIt: [
    { label: "Circuit Builder: build circuits gate by gate and see the state", href: "/circuit-builder" },
    { label: "Quantum Compiler Lab: native gates, optimisation and routing", href: "/compiler-lab" },
    { label: "Circuit success probability calculator", href: "/calculators/circuit-success-probability-calculator" },
    { label: "Randomized Benchmarking Lab: how gate fidelity is measured", href: "/randomized-benchmarking-lab" },
    { label: "Lesson: quantum gates", href: "/learn/quantum-gates" },
  ],
  sources: [
    { label: "D. Deutsch, “Quantum computational networks,” Proceedings of the Royal Society A (1989)", note: "Defined the quantum circuit model. Cited from memory." },
    { label: "A. Barenco et al., “Elementary gates for quantum computation,” Physical Review A 52 (1995)", note: "One-qubit gates plus CNOT are universal; gate counts for Toffoli and controlled gates. Cited from memory." },
    { label: "C. M. Dawson and M. A. Nielsen, “The Solovay–Kitaev algorithm” (2005)", note: "An accessible account of the Solovay–Kitaev theorem. Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "All matrices and numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
