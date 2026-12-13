import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
import { C } from "../circuits";

export const gatesLesson: Lesson = {
  slug: "quantum-gates",
  level: 2,
  levelTitle: "Core Principles",
  title: "Quantum Gates",
  seoTitle: "Quantum Gates Explained: X, H, S, T, CNOT, Universality and Circuit Reading",
  description:
    "A complete guide to quantum gates: unitary matrices, the single-qubit gate set, rotations, CNOT, CZ and SWAP, how to read a circuit and multiply it out, universality (Barenco and Solovay–Kitaev), the exact Toffoli decomposition, Clifford plus T, native gates and gate-count costs.",
  intro: [
    "Quantum gates are the instructions of a quantum computer. A classical program is a sequence of logic operations on bits. A quantum program is a sequence of gates on qubits. Each gate is a reversible, norm-preserving transformation of the joint state, and a circuit is the list of gates in order. Everything that a quantum computer can compute, in the standard model, is a circuit.",
    "This lesson covers the gate set you will meet in every textbook and every software toolkit, and it keeps the arithmetic honest. You will see the matrix of each gate, what it does on the Bloch sphere, how to multiply a circuit out, why a small set of gates is enough to build any operation, and what those gates cost. Along the way we verify standard identities such as H X H = Z, CZ = (I ⊗ H) CNOT (I ⊗ H) and SWAP from three CNOTs, and decompose the Toffoli gate into 6 CNOTs, 2 Hadamards and 7 T-type gates.",
    "You need the Level 0 lessons on linear algebra and tensor products. Superposition and entanglement from the first two lessons of this level give the motivation.",
  ],
  youWillLearn: [
    "Why gates are unitary matrices and what that implies (reversibility, norm preservation).",
    "The matrices and geometric meaning of I, X, Y, Z, H, S, T and the rotation gates.",
    "Useful identities for rewriting circuits, with verification.",
    "CNOT, CZ, SWAP and controlled gates; the Toffoli gate.",
    "How to read a circuit diagram and compute its matrix in the right order.",
    "What universality means, and the Barenco and Solovay–Kitaev results.",
    "Gate counts, T-count and why they matter for fault tolerance.",
    "What a native gate set is and why compilers translate.",
  ],
  prerequisites: [
    { slug: "multi-qubit-systems-tensor-products", title: "Multi-Qubit Systems & Tensor Products" },
    { slug: "superposition", title: "Superposition" },
    { slug: "entanglement", title: "Entanglement" },
  ],
  next: [
    { slug: "quantum-algorithms", title: "Quantum Algorithms" },
    { slug: "reading-a-quantum-circuit-diagram", title: "Reading a Quantum Circuit Diagram" },
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "The explanations are written for this site, and every identity and decomposition on this page was verified numerically with matrices. Each reference below was opened on 13 December 2026, and the note on each says what was checked there. Native gate sets differ by vendor and change often; the hardware examples are given as typical, and IBM's current lists are on its native-gates page below. Later optimal-synthesis results on T-count are covered, with their own sources, in the Solovay–Kitaev lesson.",
  sections: [
    {
      id: "what-is-gate",
      heading: "What a quantum gate is",
      blocks: [
        p("A quantum gate on n qubits is a 2ⁿ × 2ⁿ complex matrix U that maps a state vector |ψ⟩ to U|ψ⟩. For the evolution to be physically valid and to keep probabilities summing to 1, U must be unitary, which means U†U = I, where U† is the conjugate transpose. Two consequences follow directly."),
        ul(
          "Reversibility: U⁻¹ = U†, so every gate can be undone by another gate. No information is lost until you measure.",
          "Norm preservation: ‖U|ψ⟩‖ = ‖|ψ⟩‖ = 1, so a valid state remains a valid state. Lengths and angles between states are unchanged, which is why gates act as rotations."
        ),
        p("Unitarity is much stricter than it looks. A classical gate such as AND is not reversible and has no unitary version without extra bits. Quantum gates are, in that sense, closer to rotations of a high-dimensional space than to logic gates."),
        example(
          "Checking that a matrix is unitary",
          "Take the Hadamard matrix H = (1/√2)[[1, 1], [1, −1]]. It is real and symmetric, so H† = H.",
          "H² = (1/2)[[1+1, 1−1], [1−1, 1+1]] = [[1, 0], [0, 1]] = I. So H†H = I and H is unitary. It is also its own inverse.",
          "Now take M = [[1, 1], [0, 1]]. M†M = [[1, 0], [1, 1]]·[[1, 1], [0, 1]] = [[1, 1], [1, 2]], which is not I. So M is not a valid gate. It would not preserve the length of a vector, for example it takes (0, 1) to (1, 1) of length √2."
        ),
        callout("Circuit model in one sentence", "A quantum program is: prepare |0…0⟩, apply a sequence of unitary gates, then measure. The whole circuit is itself a single unitary matrix, the product of all its gates."),
      ],
    },
    {
      id: "single-qubit",
      heading: "The single-qubit gates",
      blocks: [
        p("Single-qubit gates are 2 × 2 unitary matrices and can be pictured as rotations of the Bloch sphere. The table lists the ones used everywhere."),
        table(
          ["Gate", "Matrix", "Action on the Bloch sphere", "Effect on basis states"],
          [
            ["I", "[[1, 0], [0, 1]]", "no change", "|0⟩ → |0⟩, |1⟩ → |1⟩"],
            ["X", "[[0, 1], [1, 0]]", "180° about x", "|0⟩ ↔ |1⟩ (quantum NOT)"],
            ["Y", "[[0, −i], [i, 0]]", "180° about y", "|0⟩ → i|1⟩, |1⟩ → −i|0⟩"],
            ["Z", "[[1, 0], [0, −1]]", "180° about z", "|1⟩ → −|1⟩ (phase flip)"],
            ["H", "(1/√2)[[1, 1], [1, −1]]", "180° about the (x+z) axis", "|0⟩ → |+⟩, |1⟩ → |−⟩"],
            ["S", "[[1, 0], [0, i]]", "90° about z", "|1⟩ → i|1⟩"],
            ["T", "[[1, 0], [0, e^(iπ/4)]]", "45° about z", "|1⟩ → e^(iπ/4)|1⟩"],
          ],
          "The standard single-qubit gates. S is called the phase gate and T the π/8 gate."
        ),
        p("The Pauli gates X, Y, Z square to the identity, anticommute with each other (XZ = −ZX), and satisfy Y = iXZ. The phase gates are successive square roots of Z: S² = Z and T² = S. So T is a rotation by only 45° about the z axis, which matters later because it is the hard gate for fault-tolerant machines."),
        h3("Rotation gates"),
        p("Every single-qubit gate is a rotation about some axis by some angle, up to a global phase. The three basic families rotate about the coordinate axes:"),
        math(["Rz(θ) = [[e^(−iθ/2), 0], [0, e^(iθ/2)]],   Rx(θ) = e^(−iθX/2),   Ry(θ) = e^(−iθY/2)"], "Rotation gates by angle θ about z, x and y."),
        p("Up to a global phase, Rz(π) = Z, Rz(π/2) = S and Rz(π/4) = T. For example T = e^(iπ/8)·Rz(π/4), and the factor e^(iπ/8) has no physical effect. Any single-qubit gate can be written as Rz(α)·Ry(β)·Rz(γ), the Euler decomposition, so three rotation angles suffice."),
        example(
          "What H does to the sphere",
          "H maps |0⟩ (north pole) to |+⟩ (+x on the equator) and |1⟩ (south) to |−⟩ (−x). It maps +y to −y and leaves the point halfway between +x and +z fixed.",
          "That is a 180° rotation about the axis through (x + z)/√2. Equivalently, H swaps the roles of the x and z axes.",
          "Because H swaps the X and Z axes, it converts a Z-basis measurement into an X-basis one and the other way round.",
          "Applying H twice is a 360° rotation about the same axis, which is the identity: H² = I."
        ),
        C.xflip,
        C.ry,
      ],
    },
    {
      id: "identities",
      heading: "Identities you will use every day",
      blocks: [
        p("A handful of identities let you simplify circuits and change which gate is native. Each of these was checked by multiplying out the matrices."),
        table(
          ["Identity", "Meaning"],
          [
            ["H X H = Z and H Z H = X", "Conjugation by H swaps the X and Z axes."],
            ["H Y H = −Y", "H flips the y axis."],
            ["S² = Z, T² = S, T⁴ = Z", "The phase gates are roots of Z."],
            ["X² = Y² = Z² = H² = I", "These gates are their own inverses."],
            ["Y = i X Z", "Y is built from X and Z up to a phase."],
            ["H Z H = X so Rx(θ) = H Rz(θ) H", "An x-rotation is a z-rotation sandwiched by Hadamards."],
          ],
          "Single-qubit identities."
        ),
        example(
          "Proving H X H = Z by multiplication",
          "H X = (1/√2)[[1, 1], [1, −1]]·[[0, 1], [1, 0]] = (1/√2)[[1, 1], [−1, 1]].",
          "Then (H X) H = (1/2)[[1, 1], [−1, 1]]·[[1, 1], [1, −1]] = (1/2)[[2, 0], [0, −2]] = [[1, 0], [0, −1]] = Z. ✓.",
          "Geometrically: H swaps x and z, so a 180° rotation about x, seen through the swap, becomes a 180° rotation about z.",
          "Practical use: if hardware can only do Z rotations cheaply, as superconducting devices often can by shifting the phase of later pulses, then X rotations cost two extra Hadamards."
        ),
        p("These identities are also how compilers shorten circuits. A run of single-qubit gates on one qubit can always be merged into one matrix, then converted into at most three rotations. A circuit with long chains of single-qubit gates is therefore cheaper than it looks on paper, while the two-qubit gates between them cannot be merged away."),
        C.czAsCx,
      ],
    },
    {
      id: "two-qubit",
      heading: "Two-qubit gates: CNOT, CZ and SWAP",
      blocks: [
        p("Single-qubit gates alone cannot create entanglement. To do that, and to make qubits interact in any useful way, you need gates that act on two qubits at once. The most important is the controlled-NOT, CNOT, also written CX."),
        math(["CNOT = [[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]]"], "In the basis order |00⟩, |01⟩, |10⟩, |11⟩ with the first qubit as control."),
        diagram("cnot-truth", "The CNOT gate in circuit form, with its truth table. The control (dot) is unchanged; the target (⊕) flips when the control is 1."),
        p("CNOT permutes the computational basis states, so on basis inputs it is exactly the classical XOR gate. The quantum behaviour appears on superpositions, as the Bell-state circuit showed: acting on (|0⟩ + |1⟩)|0⟩ it produces an entangled state."),
        h3("CZ and SWAP"),
        ul(
          "CZ applies a Z to the target when the control is 1. Its matrix is diag(1, 1, 1, −1). It is symmetric in the two qubits: it just flips the sign of |11⟩.",
          "SWAP exchanges the states of the two qubits: |01⟩ ↔ |10⟩. It is not an entangling gate by itself, yet it is vital for moving information around on chips with limited connectivity."
        ),
        example(
          "CZ from CNOT, and SWAP from three CNOTs",
          "Conjugating the target of a CNOT by Hadamards gives CZ: (I ⊗ H)·CNOT·(I ⊗ H) = CZ. Reason: H X H = Z, so the controlled flip becomes a controlled phase flip.",
          "SWAP is three CNOTs with alternating control and target: CNOT₁₂ · CNOT₂₁ · CNOT₁₂ = SWAP, where CNOT₂₁ means qubit 2 controls qubit 1. Check on |01⟩: the first CNOT leaves it at |01⟩, the second (qubit 2 controls) gives |11⟩, the third gives |10⟩. ✓",
          "So a SWAP costs three entangling gates, which is expensive. If two qubits that must interact are not directly connected on the chip, each SWAP adds about three CNOTs to the error budget.",
          "I verified both identities numerically with the full 4 × 4 matrices."
        ),
        h3("Controlled gates in general"),
        p("Any single-qubit gate U can be made conditional: controlled-U applies U to the target when the control is 1 and does nothing otherwise. Its matrix is block diagonal, with I in the first block and U in the second. CNOT is controlled-X and CZ is controlled-Z. Controlled-U gates with arbitrary U are central to algorithms such as phase estimation. A control may also be placed on two or more qubits, as in the Toffoli gate below."),
        callout("Phase kickback", "When the target of a controlled-U is in an eigenstate of U with eigenvalue e^(iφ), the control qubit picks up the phase e^(iφ) while the target is unchanged. This ‘kickback’ is how phase information is moved from a target register onto a control qubit, and it underlies phase estimation and Shor’s algorithm."),
      ],
    },
    {
      id: "circuits",
      heading: "Reading a circuit and multiplying it out",
      blocks: [
        p("A circuit diagram has one horizontal line per qubit, with time running from left to right. Gates are boxes or symbols placed on the lines. Two rules prevent most mistakes."),
        ol(
          "Time flows left to right in the diagram, but matrices are applied right to left. A circuit that applies A first, then B, then C has the matrix C·B·A, acting on |ψ⟩ as C(B(A|ψ⟩)).",
          "Gates on different qubits in the same column act in parallel, and combine with the tensor product. Two single-qubit gates A on qubit 1 and B on qubit 2 together are A ⊗ B."
        ),
        example(
          "The Bell circuit as one matrix",
          "The circuit is H on qubit 1, then CNOT with qubit 1 as the control. Its matrix is CNOT · (H ⊗ I).",
          "(H ⊗ I) acts first. Multiplying out gives the 4 × 4 matrix (1/√2) times [[1, 0, 1, 0], [0, 1, 0, 1], [0, 1, 0, −1], [1, 0, −1, 0]].",
          "Applying it to |00⟩ picks out the first column, (1/√2)(1, 0, 0, 1)ᵀ. That is (|00⟩ + |11⟩)/√2 = Φ⁺.",
          "Applying the same matrix to |01⟩, |10⟩ and |11⟩ gives the other three Bell states up to signs: the circuit turns the computational basis into the Bell basis. In reverse, it can be used to measure in the Bell basis, which is the first step of teleportation."
        ),
        example(
          "Order matters",
          "Compare H then S with S then H, both applied to |0⟩.",
          "H then S: H|0⟩ = |+⟩ = (|0⟩ + |1⟩)/√2, then S gives (|0⟩ + i|1⟩)/√2 = |+i⟩.",
          "S then H: S|0⟩ = |0⟩ (S does nothing to |0⟩), then H gives |+⟩.",
          "The results differ, |+i⟩ versus |+⟩, so the two gates do not commute. In matrix form HS ≠ SH. Rearranging gates is only allowed when they provably commute, for example gates on different qubits."
        ),
        p("Measurement is drawn as a meter symbol. After it, a qubit line may continue as a classical wire (a double line). Classical control, where later gates depend on earlier measurement results, is needed for teleportation and error correction. For the layout conventions used by common software, see the Level 6 lesson on reading circuit diagrams."),
        h3("Depth and width"),
        p("The width of a circuit is the number of qubits. The depth is the number of time steps, counting gates that can run in parallel as one step. Depth matters because each time step lets decoherence act. A circuit with 1,000 gates and depth 20 is far friendlier to real hardware than one with 1,000 gates in sequence."),
      ],
    },
    {
      id: "universality",
      heading: "Universality: a few gates are enough",
      blocks: [
        p("A computer would not be practical if it needed a separate physical operation for every possible unitary. Fortunately a small set of gates is universal, meaning any desired operation can be built from it."),
        diagram("universality-ladder", "From a small physical gate set to arbitrary computations. Exact universality needs single-qubit rotations plus CNOT. A finite gate set gives approximate universality, with efficient compilation."),
        p("Barenco and nine co-authors proved the key exact result in their 1995 paper ‘Elementary gates for quantum computation’. Their abstract states that all one-bit gates together with the two-bit exclusive-or gate (CNOT) are universal: any unitary operation on n bits can be written as a composition of these gates. In practice that means arbitrary single-qubit rotations plus one entangling gate."),
        p("There is a catch. Arbitrary rotations form a continuous family, and a real device can only implement a finite menu with finite accuracy. The Solovay–Kitaev theorem says that a finite set of gates that generates a dense set of rotations can approximate any single-qubit gate to accuracy ε with a sequence whose length grows only polylogarithmically in 1/ε. In Dawson and Nielsen’s pedagogical review, the output sequence has length O(log^3.97(1/ε)), and the compiling algorithm itself runs in polylogarithmic time. Later work has improved the exponent substantially, though I did not open those papers."),
        example(
          "What polylogarithmic means in practice",
          "Doubling the number of digits of accuracy does not double the cost. It multiplies it by a modest factor. Take the Dawson–Nielsen scaling as log^k(1/ε) with k ≈ 4 and compare two accuracies, ignoring constants.",
          "For ε = 10⁻³, log₁₀(1/ε) = 3, and 3⁴ = 81.",
          "For ε = 10⁻⁶, log₁₀(1/ε) = 6, and 6⁴ = 1,296. That is 16 times as many gates for 1,000 times better accuracy.",
          "So accuracy is cheap in this sense. The real cost is that each gate in the sequence, if it is a T gate, is expensive under error correction, as the next sections explain."
        ),
        callout("Exact versus approximate", "Exact universality needs a continuum of rotation angles. A finite gate set such as {H, T, CNOT} is approximately universal. For any target and any accuracy, you can find a circuit from the finite set that is within ε of the target, but you generally cannot hit it exactly."),
      ],
    },
    {
      id: "toffoli",
      heading: "A full decomposition: the Toffoli gate",
      blocks: [
        p("The Toffoli gate, or controlled-controlled-NOT, flips a target qubit when both of two control qubits are 1. It is the reversible version of AND and is used in arithmetic circuits. It is a three-qubit gate, so it must be compiled into one- and two-qubit gates before it runs on hardware."),
        p("A standard decomposition uses 6 CNOT gates, 2 Hadamard gates, and 7 gates of type T or T† (the inverse of T), for 15 gates in total. With controls c₁ and c₂ and target t, the sequence in time order is:"),
        ol(
          "H on t",
          "CNOT (c₂ → t)",
          "T† on t",
          "CNOT (c₁ → t)",
          "T on t",
          "CNOT (c₂ → t)",
          "T† on t",
          "CNOT (c₁ → t)",
          "T on c₂, and T on t",
          "H on t",
          "CNOT (c₁ → c₂)",
          "T on c₁, and T† on c₂",
          "CNOT (c₁ → c₂)"
        ),
        example(
          "Gate count",
          "CNOT gates: steps 2, 4, 6, 8, 11, 13, which is 6.",
          "Hadamards: steps 1 and 10, which is 2.",
          "T-type gates: T† (step 3), T (step 5), T† (step 7), T (step 9, on c₂), T (step 9, on t), T (step 12, on c₁) and T† (step 12, on c₂), which is 7.",
          "The T-count is 7 and the CNOT-count is 6. I verified that this sequence multiplies out to the exact 8 × 8 Toffoli permutation matrix, including all phases.",
          "The two-qubit cost matters because CNOT error rates are higher than single-qubit error rates, and the T-count matters under error correction, as explained next."
        ),
        p("The same gate with a different counting convention gives different totals, for example by merging single-qubit gates. When someone quotes a gate count, ask which gates were counted and in what gate set."),
        C.toffoli,
      ],
    },
    {
      id: "clifford-t",
      heading: "Clifford gates, T gates and why T is expensive",
      blocks: [
        p("The Clifford group is generated by H, S and CNOT. Clifford circuits map Pauli operators to Pauli operators, which makes them easy to analyse. They can create any of the stabiliser states, including Bell and GHZ states. The Gottesman–Knill theorem says that Clifford circuits, even with many qubits, can be simulated efficiently on a classical computer. So Clifford gates alone are not enough for a quantum advantage."),
        p("Adding the T gate to the Clifford set gives {H, S, CNOT, T}, called Clifford+T, which is universal (approximately). T is the gate that supplies the extra, hard-to-simulate power."),
        table(
          ["Gate family", "Examples", "Classical simulation", "Fault-tolerant cost"],
          [
            ["Pauli", "X, Y, Z", "Trivial", "Cheap, can be tracked in software"],
            ["Clifford", "H, S, CNOT, CZ", "Efficient (Gottesman–Knill)", "Relatively cheap: ‘transversal’ in many codes"],
            ["Non-Clifford", "T, Toffoli, arbitrary rotations", "Cost grows with the number of such gates", "Expensive: needs magic-state distillation or equivalent"],
          ],
          "Why T gates dominate the cost of fault-tolerant algorithms."
        ),
        p("In many error-correcting codes, Clifford gates can be applied in a fault-tolerant way fairly directly, but the T gate cannot. The usual remedy prepares special ancilla states called magic states, purifies them with a process called distillation that consumes many noisy copies to make a few good ones, and then uses them to apply a T gate by teleportation. The consequence is that resource estimates for fault-tolerant algorithms are often quoted in T-count, because that count dominates the number of physical qubits and the running time."),
        example(
          "Why T-count dominates",
          "Suppose a fault-tolerant machine performs a logical Clifford gate in time t_C and each T gate takes about 10 t_C, including distillation overhead. (These factors are illustrative, since real values depend on the architecture.)",
          "An algorithm with 10⁶ Clifford gates and 10⁶ T gates then takes about 10⁶ t_C for Cliffords and 10⁷ t_C for T gates. The T gates account for over 90% of the running time.",
          "Reducing the T-count of a subroutine by half therefore cuts the total time by about 45%, while halving the Clifford count cuts it by only about 4.5%.",
          "That is why quantum compilers and algorithm designers spend so much effort minimising T-count and T-depth."
        ),
      ],
    },
    {
      id: "kickback",
      heading: "A controlled gate at work: phase kickback with numbers",
      blocks: [
        p("Controlled gates have an effect that has no classical counterpart. When the target is in an eigenstate of the gate being applied, the target does not change, but the control picks up a phase. This is phase kickback, and it is worth working through once with explicit numbers because it is the basis of phase estimation, of Shor’s algorithm, and of the Deutsch oracle in the previous lesson."),
        example(
          "Controlled-S on |+⟩|1⟩",
          "The S gate has eigenstate |1⟩ with eigenvalue i, since S|1⟩ = i|1⟩. Take a control qubit in |+⟩ and a target in |1⟩.",
          "Controlled-S does nothing when the control is 0 and applies S to the target when the control is 1. So (|0⟩|1⟩ + |1⟩|1⟩)/√2 becomes (|0⟩|1⟩ + i|1⟩|1⟩)/√2.",
          "Factor out the target: ((|0⟩ + i|1⟩)/√2) ⊗ |1⟩ = |+i⟩ ⊗ |1⟩. The target is untouched, and the control has moved from |+⟩ to |+i⟩, a 90° turn about the z axis of its Bloch sphere. I confirmed this with the 4 × 4 matrix diag(1, 1, 1, i).",
          "With a T gate instead of S the phase would be e^(iπ/4), a 45° turn. In general a controlled gate whose target eigenvalue is e^(iφ) turns the control by φ about z.",
          "So the phase of the operation has been moved from the ‘gate’ to the ‘control’, where Hadamards and measurement can read it."
        ),
        p("The idea scales. Controlled gates with eigenphases e^(iφ), controlled-U², controlled-U⁴, and so on, each kick back a different multiple of φ onto a different control qubit. The control register then holds the binary digits of φ, which an inverse Fourier transform reads out. That is phase estimation, and it is the core subroutine of Shor’s algorithm and of many chemistry algorithms."),
        C.kickback,
      ],
    },
    {
      id: "implementation",
      heading: "How a gate becomes a pulse",
      blocks: [
        p("A gate in a diagram is a rotation. In hardware, a rotation is produced by a control pulse whose amplitude, duration, frequency and phase are chosen to implement the required unitary. The mapping from gate to pulse is the job of the lowest layer of the software stack."),
        ul(
          "A single-qubit rotation about an axis in the x–y plane is a resonant pulse. The pulse phase selects the axis, and the area under the pulse envelope (amplitude times duration) selects the angle.",
          "A rotation about z can often be done in software. Instead of a pulse, the controller shifts the reference phase for all later pulses on that qubit, which costs no time and adds essentially no error. For this reason Z-type gates, including S and T on many superconducting platforms, are very cheap at the hardware level.",
          "A two-qubit gate needs a controlled interaction between two qubits, for example by tuning two superconducting qubits briefly into resonance, by driving a shared mode of motion in an ion chain, or by exciting neighbouring neutral atoms into highly excited Rydberg states. These are the slowest and noisiest operations, and a large part of hardware research goes into improving them."
        ),
        example(
          "Gate time and error together",
          "Suppose a single-qubit gate lasts 25 ns and a two-qubit gate lasts 100 ns on some device, and the qubit has T1 = 100 µs. (All three numbers are illustrative.)",
          "While the two-qubit gate runs, energy decay alone costs about 100 ns / 100 µs = 0.1% of the excited-state population, since 100 ns ÷ 100,000 ns = 0.001. So even a perfect pulse has a floor of about 0.1% (decay on the qubit that is in |1⟩).",
          "If the other qubit also decays, the loss is roughly twice that. This is one of several contributions to the two-qubit error rate, along with control errors and leakage.",
          "Halving the gate time would halve this particular contribution. That is why faster gates are attractive, and why it matters that very fast pulses risk leakage into other levels, as in the transmon example of the previous level."
        ),
        p("The practical point for a programmer is that the quality of a gate is a property of the calibration, not just the hardware. The same chip can have noticeably different error rates from one day to the next, so providers calibrate regularly and publish error data for each device. When you run a circuit on cloud hardware, check these calibration numbers for the particular qubits your circuit was mapped to."),
      ],
    },
    {
      id: "parameterised",
      heading: "Parameterised gates and variational circuits",
      blocks: [
        p("Not all circuits are fixed in advance. Many near-term algorithms use gates with adjustable angles, such as Ry(θ) and Rz(φ), arranged in a fixed pattern with entangling gates between layers. A classical optimiser runs the circuit, measures an expectation value, updates the angles, and repeats. These are called variational or hybrid quantum–classical algorithms, and the circuit is called an ansatz."),
        p("The reason rotation gates are the natural building block is that they are smooth in their angle. The expectation value of any observable after a rotation by θ is a trigonometric function of θ, namely a combination of cos θ and sin θ, so the optimiser sees a well-behaved landscape. For example, measuring Z after Ry(θ)|0⟩ gives ⟨Z⟩ = cos θ."),
        example(
          "A one-parameter circuit",
          "Prepare |0⟩, apply Ry(θ), measure Z. The state is cos(θ/2)|0⟩ + sin(θ/2)|1⟩, so ⟨Z⟩ = cos²(θ/2) − sin²(θ/2) = cos θ.",
          "If the target is to make ⟨Z⟩ as small as possible, the minimum is −1 at θ = π, where the state is |1⟩.",
          "The optimiser can also estimate the slope exactly by running the circuit twice, at θ + π/2 and θ − π/2. The slope of cos θ is −sin θ = (cos(θ + π/2) − cos(θ − π/2))/2, which equals (−sin θ − sin θ)/2 = −sin θ. ✓ This is the parameter-shift rule for such gates.",
          "On hardware each evaluation is a statistical estimate, so the optimiser needs many shots per point. Noise and the ‘flat landscape’ problem on larger circuits remain open difficulties."
        ),
      ],
    },
    {
      id: "native",
      heading: "Native gates and compilation",
      blocks: [
        p("The gates in a textbook, such as H, CNOT and T, are an abstraction. A physical device implements a specific native gate set, which are the operations the hardware can do directly with calibrated pulses. Everything else is compiled into the native gates. Native sets differ by platform and often by vendor. As typical examples, superconducting devices commonly offer single-qubit rotations (with Z rotations done virtually by changing the phase of later pulses) and one native two-qubit gate of the CZ or CNOT family, while trapped-ion devices commonly offer single-qubit rotations and an entangling gate from the Mølmer–Sørensen family. Check the documentation of the specific device, because these details change."),
        p("A compiler, also called a transpiler, performs several jobs."),
        ul(
          "Decompose: rewrite each gate in terms of native gates, such as a Toffoli into CNOTs and single-qubit rotations.",
          "Map: assign logical circuit qubits to physical qubits so that two-qubit gates fall on connected pairs.",
          "Route: insert SWAPs, each about three CNOTs, when a needed pair is not directly connected.",
          "Optimise: merge single-qubit gates, cancel adjacent gates that undo each other, and reduce depth."
        ),
        example(
          "The cost of poor connectivity",
          "Suppose a 5-qubit device has qubits in a line 0–1–2–3–4 and your circuit needs a CNOT between qubit 0 and qubit 3.",
          "Move qubit 0’s state next to qubit 3 with SWAPs: 0↔1, then 1↔2. That is 2 SWAPs, or about 6 CNOTs, before the CNOT you wanted. You may need further SWAPs afterwards to restore the layout.",
          "If each CNOT has an error of 0.5%, 7 CNOTs have a combined survival probability of about (0.995)⁷ ≈ 0.966, a loss of about 3.4% for this one logical gate.",
          "On a device with all-to-all connectivity, such as many trapped-ion machines, no SWAPs are needed. This is a real architectural advantage, which is traded against slower gates."
        ),
        p("Because of this, the same circuit may have very different depth and error on different devices. Software toolkits report the circuit after compilation, and benchmarks that compare devices must count compiled gates, not circuit-diagram gates."),
      ],
    },
    {
      id: "budget",
      heading: "Gate counts and the error budget",
      blocks: [
        p("Every gate has some error, and the errors add up. A first estimate of the success probability of a circuit with n₁ single-qubit gates at error ε₁, n₂ two-qubit gates at error ε₂, and m measurements at error ε_m is"),
        math(["P_success ≈ (1 − ε₁)^n₁ · (1 − ε₂)^n₂ · (1 − ε_m)^m ≈ exp(−(n₁ε₁ + n₂ε₂ + mε_m))"], "A crude estimate that treats errors as independent and ignores idle errors."),
        example(
          "Will the Bell circuit survive? What about a bigger one?",
          "A Bell-pair circuit has 1 Hadamard, 1 CNOT and 2 measurements. Take ε₁ = 0.0003, ε₂ = 0.005 and ε_m = 0.01 (round illustrative values).",
          "Exponent: 1 × 0.0003 + 1 × 0.005 + 2 × 0.01 = 0.0253. So P_success ≈ e^(−0.0253) ≈ 0.975.",
          "Now take a circuit with 500 single-qubit gates, 300 CNOTs and 20 measurements. Exponent: 500 × 0.0003 + 300 × 0.005 + 20 × 0.01 = 0.15 + 1.5 + 0.2 = 1.85, so P_success ≈ e^(−1.85) ≈ 0.157.",
          "The CNOTs contribute 1.5 out of 1.85, about 81% of the total. Reducing CNOT error from 0.5% to 0.1% would lower their term to 0.3, giving a total of 0.65 and P_success ≈ 0.52.",
          "This is why two-qubit gate quality is the figure to watch."
        ),
        p("The estimate is optimistic. It ignores idle errors while qubits wait, crosstalk, leakage and correlated errors. It also does not say whether the errors matter for the specific output. Real benchmarks measure circuit performance directly. The calculation still gives an immediate feel for what a circuit of a given size demands of the hardware, and for why error correction is the long-term answer."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["Quantum gates are like logic gates with extra states", "They are unitary matrices. They must be reversible, which excludes AND, OR and any many-to-one map."],
            ["The Hadamard gate ‘creates superposition’ and nothing else", "It also changes basis. Applied to a superposition it can undo it. H² = I."],
            ["CNOT copies a qubit", "On basis states it looks like a copy. On a superposition it creates entanglement. No-cloning forbids copying."],
            ["Circuits are read like matrices, left to right", "They are drawn left to right but multiplied right to left."],
            ["All gates cost the same", "Two-qubit gates have much higher error. Under error correction, T gates dominate cost."],
            ["The textbook gate set is what hardware runs", "Hardware runs native gates, and a compiler translates. Compiled gate counts differ from the textbook diagram."],
            ["Universal means every gate is available exactly", "A finite universal set only approximates arbitrary gates, with cost polylogarithmic in 1/ε."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["Show that Z H applied to |0⟩ gives |−⟩ and H Z applied to |0⟩ gives |+⟩. What does that say about the order of gates?", "H|0⟩ = |+⟩ and Z|+⟩ = |−⟩, so Z·H|0⟩ = |−⟩. Z|0⟩ = |0⟩ and H|0⟩ = |+⟩, so H·Z|0⟩ = |+⟩. The results differ, so H and Z do not commute and order matters."],
          ["Compute H S H applied to |0⟩ and describe the result on the Bloch sphere.", "H|0⟩ = |+⟩, S|+⟩ = |+i⟩, H|+i⟩ = ((1+i)/2)|0⟩ + ((1−i)/2)|1⟩. This is the point −y on the equator, a state that is |−i⟩ up to a global phase."],
          ["Verify that T⁴ = Z and T² = S.", "T = diag(1, e^(iπ/4)). T² = diag(1, e^(iπ/2)) = diag(1, i) = S. T⁴ = diag(1, e^(iπ)) = diag(1, −1) = Z."],
          ["What does CZ do to |11⟩, and why is CZ symmetric between its two qubits?", "It multiplies |11⟩ by −1 and leaves other basis states alone. The condition ‘both qubits are 1’ does not distinguish control from target."],
          ["Write SWAP as three CNOTs and test it on |10⟩.", "CNOT₁₂, CNOT₂₁, CNOT₁₂. |10⟩ → |11⟩ (first, q1 controls) → |01⟩ (second, q2 controls q1) → |01⟩ (third, q1 is 0). The result |01⟩ is the swapped state."],
          ["A circuit applies A, then B, then C to a state. Write its matrix.", "C·B·A. The first gate applied is the right-most matrix."],
          ["A device has CNOT error 0.2% and you run 250 CNOTs. Estimate the survival probability from CNOT errors alone.", "exp(−250 × 0.002) = e^(−0.5) ≈ 0.61, about 61%."],
          ["Why does the Toffoli decomposition above have a T-count of 7, and why does that number matter?", "The sequence contains seven T or T† gates. Under fault-tolerant error correction T gates cost far more than Cliffords, so T-count dominates resource estimates."],
          ["What does the Gottesman–Knill theorem imply about circuits made only of H, S and CNOT?", "They can be simulated efficiently on a classical computer, so they cannot give a quantum speed-up on their own, even though they create large entanglement."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Elementary gates for quantum computation", url: "https://arxiv.org/abs/quant-ph/9503016", publisher: "A. Barenco, C. H. Bennett, R. Cleve, D. P. DiVincenzo, N. Margolus, P. Shor, T. Sleator, J. Smolin, H. Weinfurter, arXiv:quant-ph/9503016; Phys. Rev. A (DOI 10.1103/PhysRevA.52.3457)", note: "Opened 13 December 2026 (abstract page). Checked: all one-bit gates plus the two-bit XOR (CNOT) gate are universal for unitary operations on arbitrarily many bits; the paper bounds exact gate counts for small gates." },
    { title: "The Solovay-Kitaev algorithm", url: "https://arxiv.org/abs/quant-ph/0505030", publisher: "C. M. Dawson and M. A. Nielsen, arXiv:quant-ph/0505030", note: "Opened 13 December 2026 (abstract page). Checked: efficient classical algorithm compiling an arbitrary single-qubit gate into a finite gate set; O(log^2.71(1/ε)) time and O(log^3.97(1/ε)) output gates." },
    { title: "Native gates and operations", url: "https://quantum.cloud.ibm.com/docs/guides/native-gates", publisher: "IBM Quantum documentation", note: "Opened 13 December 2026. Checked that each IBM processor family has a native gate set, and the three sets listed: CZ with RZ, SX, X; ECR with RZ, SX, X; and CX with RZ." },
    { title: "Physics 219 Quantum Computation: lecture notes", url: "https://preskill.caltech.edu/ph219/", publisher: "John Preskill, Caltech", note: "Opened 13 December 2026 (course page). Checked that free typeset chapters are linked, including Chapter 5 (Classical and Quantum Circuits). Offered as further reading; no specific statement on this page is taken from it." },
    { title: "A Quantum Engineer's Guide to Superconducting Qubits", url: "https://www.arxiv.org/pdf/1904.06560", publisher: "P. Krantz et al., arXiv:1904.06560", note: "Opened 13 December 2026 (PDF, first 100,000 characters read). Checked that single- and two-qubit operations in superconducting circuits use flux control and microwave drives, the sections on single-qubit gates and the DRAG scheme, the cross-resonance gate, the iSWAP gate in tunable qubits, and the flux-tuned CPHASE gate." },
    { title: "IBM Sets the Course to Build World's First Large-Scale, Fault-Tolerant Quantum Computer", url: "https://newsroom.ibm.com/2025-06-10-IBM-Sets-the-Course-to-Build-Worlds-First-Large-Scale,-Fault-Tolerant-Quantum-Computer-at-New-IBM-Quantum-Data-Center", publisher: "IBM Newsroom, 10 June 2025", note: "Opened 13 December 2026. Checked: IBM Quantum Starling planned for 2029 in Poughkeepsie, New York, to run 100 million quantum operations on 200 logical qubits; Blue Jay described as 1 billion operations over 2,000 logical qubits. Illustrates that fault-tolerant targets are stated in logical qubits and operation counts; the figures are IBM's plans." },
  ],
};
