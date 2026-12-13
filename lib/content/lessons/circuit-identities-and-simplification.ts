import type { Lesson } from "../lessonTypes";
import { p, h3, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const circuitIdentitiesLesson: Lesson = {
  slug: "circuit-identities-and-simplification",
  level: 2,
  levelTitle: "Core Principles",
  title: "Circuit Identities and Simplification",
  seoTitle: "Quantum Circuit Identities and Simplification: HH = I, CNOT Rules, Rotation Merging, Global Phase, a 12-Gate Example and Qiskit's Optimization Passes",
  description:
    "A working catalogue of quantum circuit identities, each checked in NumPy: Hadamard and phase-gate rules, Pauli anticommutation, CNOT cancellation and reversal, SWAP from three CNOTs, how X and Z move through a CNOT, rotation merging and diagonal gates, and when a global phase stops being harmless. Then a 12-gate circuit is simplified to 2 gates step by step, with each step verified, and the same moves are traced to Qiskit's transpiler passes and optimization levels 0 to 3. Error budgets use Google's published Willow gate errors.",
  intro: [
    "Two circuits that look nothing alike can do exactly the same thing to every input. A quantum compiler spends much of its effort finding such look-alikes, because a shorter circuit finishes sooner and collects less noise. The rules it uses are circuit identities: small equations between gate sequences that hold for all input states.",
    "This lesson collects the identities you need most, proves each one, and checks each by matrix multiplication in NumPy. It then uses them as a compiler does: a 12-gate, two-qubit circuit with three CNOTs is reduced to two gates with one CNOT, comparing the full 4 × 4 matrix with the original after every move. You will also meet the trap that catches almost everyone, a global phase that is harmless alone but measurable once the gate is controlled.",
    "The last part connects the hand method to Qiskit's transpiler passes and optimization levels, as the Qiskit documentation describes them, and uses Google's published Willow gate errors to show why removing even one two-qubit gate is worth the effort.",
  ],
  youWillLearn: [
    "What it means for two circuits to be equal, and how to test it with matrices, including equality up to a global phase.",
    "A catalogue of single-qubit identities: HH = I, HXH = Z, HZH = X, SS = Z, TT = S, XZ = −ZX and more.",
    "Two-qubit identities: CNOT·CNOT = I, reversing a CNOT with four Hadamards, SWAP from three CNOTs, and why CZ has no preferred control.",
    "The four rules for moving X and Z through a CNOT, and why diagonal gates commute with each other.",
    "When a global phase can be dropped and when, inside a controlled gate, it changes the result.",
    "A complete 12-gate to 2-gate simplification, verified numerically at every step.",
    "Which Qiskit transpiler passes perform these moves, and what optimization levels 0 to 3 do according to the documentation.",
  ],
  prerequisites: [
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "the-hadamard-gate", title: "The Hadamard Gate" },
    { slug: "phase-gates-s-and-t", title: "Phase Gates S and T" },
    { slug: "cnot-and-controlled-gates", title: "CNOT and Controlled Gates" },
  ],
  next: [
    { slug: "the-clifford-group", title: "The Clifford Group" },
    { slug: "gate-decomposition", title: "Gate Decomposition" },
    { slug: "the-solovay-kitaev-idea", title: "The Solovay–Kitaev Idea" },
    { slug: "reading-a-quantum-circuit-diagram", title: "Reading a Quantum Circuit Diagram" },
    { slug: "from-simulator-to-real-hardware", title: "From Simulator to Real Hardware" },
  ],
  checkedOn: "December 12, 2026",
  refsNote:
    "The explanations, worked examples, identities and numbers on this page were written and computed for this site. Every matrix identity, every step of the 12-gate simplification, every probability and every error-budget figure was checked by direct computation in NumPy 2.5.3; the circuit widgets are QuantumAtlas simulations. Each reference below was opened on 12 December 2026, and the note on each says what was checked there. Hardware error rates are Google's reported values from its Willow specification sheet, used only in a simple illustrative model. The pass-by-pass mapping of the worked example onto Qiskit passes is this site's reading of the pass descriptions; the Qiskit code shown was not run.",
  sections: [
    {
      id: "equal-circuits",
      heading: "When are two circuits the same?",
      blocks: [
        p("A circuit on n qubits is a single 2ⁿ × 2ⁿ unitary matrix, the product of its gates. Two circuits are equal when their matrices are equal, because then they send every possible input state to the same output state. Equality on one test input is not enough: X and the identity both leave |+⟩ unchanged, yet they are different gates. A proper check compares all 2ⁿ columns, which is exactly what comparing matrices does."),
        p("There is one relaxation. Multiplying a whole circuit by a number of modulus 1, a global phase e^(iφ), changes no measurement probability on any input, because every amplitude is multiplied by the same factor and |e^(iφ)a|² = |a|². So in practice two circuits count as equivalent when U = e^(iφ)V for some φ. A convenient test is the normalised trace overlap, which equals 1 exactly when the two differ only by a global phase."),
        math([
          "U ≅ V  ⇔  U = e^(iφ) V for some real φ",
          "Test: |Tr(U†V)| / 2ⁿ = 1  (it is below 1 otherwise)",
          "Order: a circuit that applies A, then B, then C has matrix C·B·A",
        ], "Equality up to global phase, and the order rule used throughout this lesson."),
        example(
          "A quick equality test by trace",
          "Compare U = XZ with V = Y. Multiplying out, XZ = [[0, −1], [1, 0]] while Y = [[0, −i], [i, 0]].",
          "U†V: U† = [[0, 1], [−1, 0]], so U†V = [[i, 0], [0, i]] = iI. Its trace is 2i, and |2i| / 2 = 1.",
          "So XZ and Y are equivalent up to a global phase. Reading off the factor, XZ = −iY exactly. NumPy confirms XZ = −iY to machine precision.",
          "Now compare X with Z: X†Z = [[0, −1], [1, 0]] has trace 0, so the overlap is 0. These are as different as two single-qubit gates can be."
        ),
        p("Throughout this lesson, two-qubit matrices are written in the basis |ab⟩ = |00⟩, |01⟩, |10⟩, |11⟩, where a is the upper wire of the diagram and the left factor of each tensor product. CNOTₐ→b means a is the control and b the target. In the interactive circuits, a is q0 and b is q1, and results are printed Qiskit-style with q0 as the rightmost bit."),
        diagram("circuit-anatomy", "Wires, time order and gate columns. A gate further right acts later, so its matrix sits further left in the product."),
      ],
    },
    {
      id: "single-qubit",
      heading: "Single-qubit identities",
      blocks: [
        p("The table below is the core catalogue for one qubit. Every row was checked in NumPy by building the matrices and comparing them entry by entry. The right-hand column says what each identity is good for when you are shortening a circuit."),
        table(
          ["Identity", "Exact or up to phase", "Use in simplification"],
          [
            ["H·H = I", "Exact", "Delete two adjacent Hadamards"],
            ["H·X·H = Z", "Exact", "Turn a sandwiched X into a Z (or the reverse)"],
            ["H·Z·H = X", "Exact", "Same move with roles exchanged"],
            ["H·Y·H = −Y", "Exact (sign is a global phase)", "A sandwiched Y stays a Y"],
            ["S·S = Z", "Exact", "Two S gates become one Z"],
            ["T·T = S", "Exact", "Two T gates become one S"],
            ["T⁴ = Z, T⁸ = I, S⁴ = I", "Exact", "Count phase gates modulo 8 or 4"],
            ["T·T† = I, S·S† = I", "Exact", "Delete an inverse pair"],
            ["X·Z = −Z·X", "Exact", "Swap the order of X and Z at the cost of −1"],
            ["X·Z = −iY", "Up to the phase −i", "Replace an X–Z pair by one Y"],
            ["S·X·S† = Y", "Exact", "Rotate an X into a Y with phase gates"],
            ["H·RZ(θ)·H = RX(θ)", "Exact", "Move a z rotation to the x axis"],
            ["RZ(α)·RZ(β) = RZ(α + β)", "Exact", "Merge neighbouring z rotations"],
          ],
          "Single-qubit identities used in this lesson. Every row was checked in NumPy 2.5.3."
        ),
        p("Most rows come from two facts. First, X, Y, Z and H square to I, so any of them placed twice in a row disappears. Second, the phase gates are powers of one another: with T = diag(1, e^(iπ/4)), T² = diag(1, e^(iπ/2)) = diag(1, i) = S, and S² = diag(1, −1) = Z. A run of k T gates on one wire is therefore diag(1, e^(ikπ/4)), and only k modulo 8 matters."),
        example(
          "HZH = X without multiplying 2 × 2 matrices",
          "Use the eigenvectors. Z has eigenvectors |0⟩ (eigenvalue +1) and |1⟩ (eigenvalue −1). X has eigenvectors |+⟩ (+1) and |−⟩ (−1).",
          "H sends |+⟩ to |0⟩ and |−⟩ to |1⟩. So H·Z·H applied to |+⟩ is H·Z|0⟩ = H|0⟩ = |+⟩, eigenvalue +1.",
          "Applied to |−⟩: H·Z|1⟩ = −H|1⟩ = −|−⟩, eigenvalue −1.",
          "A 2 × 2 matrix is fixed by what it does to two independent vectors. HZH has eigenvalue +1 on |+⟩ and −1 on |−⟩, which is exactly X. Hence HZH = X.",
          "In general, V·U·V† keeps the eigenvalues of U and moves its eigenvectors by V; the same argument gives HXH = Z."
        ),
        callout("The sign in XZ = −ZX", "X and Z anticommute: swapping their order multiplies the circuit by −1. On a single wire that −1 is a global phase and can be ignored. It cannot be ignored if the same X and Z sit inside a larger controlled operation, a point the global-phase section below makes precise."),
      ],
    },
    {
      id: "two-qubit",
      heading: "Two-qubit identities",
      blocks: [
        p("CNOT is its own inverse, so two identical CNOTs in a row cancel. The other two-qubit identities are less obvious and more useful, because they let you change which qubit is the control, build a SWAP, or recognise that a gate has no direction at all."),
        table(
          ["Identity", "Matrix check", "Why it matters"],
          [
            ["CNOTₐ→b · CNOTₐ→b = I", "4 × 4 product equals I", "Adjacent identical CNOTs cancel"],
            ["(H⊗H)·CNOTₐ→b·(H⊗H) = CNOTb→a", "Equal entry by entry", "Reverse a CNOT when the chip only allows one direction"],
            ["CNOTₐ→b · CNOTb→a · CNOTₐ→b = SWAP", "Equal entry by entry", "A SWAP costs three CNOTs"],
            ["CZ with control a = CZ with control b", "Both are diag(1, 1, 1, −1)", "CZ has no control or target"],
            ["(I⊗H)·CNOTₐ→b·(I⊗H) = CZ", "Equal entry by entry", "Convert between CNOT and CZ"],
            ["CZ · CZ = I", "diag entries square to 1", "Adjacent CZs cancel, in either orientation"],
          ],
          "Two-qubit identities. In the basis |ab⟩; each checked in NumPy 2.5.3."
        ),
        h3("Reversing a CNOT with four Hadamards"),
        p("The reversal identity has a short explanation. Hadamards on both wires switch both qubits to the {|+⟩, |−⟩} basis. There, a CNOT whose target is |−⟩ only multiplies the state by (−1)^a, since X|−⟩ = −|−⟩, and that sign flips the control between |+⟩ and |−⟩; a target in |+⟩ changes nothing. So in the ± basis the old target decides whether the old control flips, and the outer Hadamards translate this back."),
        example(
          "Tracking the reversed CNOT on |01⟩",
          "Start in |ab⟩ = |01⟩, so b = 1. Reversed CNOT means b is the control, so we expect a to flip, giving |11⟩.",
          "H⊗H: |0⟩|1⟩ becomes |+⟩|−⟩.",
          "CNOTₐ→b: with b in |−⟩ the control picks up (−1)^a, so |+⟩|−⟩ becomes |−⟩|−⟩.",
          "H⊗H: |−⟩|−⟩ becomes |1⟩|1⟩. The result is |11⟩, as predicted.",
          "Checking the other three basis inputs the same way (or in NumPy) gives |00⟩ → |00⟩, |10⟩ → |10⟩ and |11⟩ → |01⟩: exactly CNOT with b as control."
        ),
        circuit({
          title: "A CNOT run backwards",
          n: 2,
          cols: [[g.X(1)], [g.H(0), g.H(1)], [g.CX(0, 1)], [g.H(0), g.H(1)]],
          shots: 1024,
          predict: "q1 is set to 1. The middle gate has q0 as control, but the Hadamards on both sides should make q1 act as the control instead. What is read?",
          explain: "Always 11: q0 was flipped because q1 was 1, so the sandwich acted as a CNOT from q1 to q0. Without the first X, every shot would read 00. QuantumAtlas simulation.",
        }),
        h3("SWAP from three CNOTs, for any input"),
        p("A neat way to see the three-CNOT SWAP is to follow basis labels with XOR, written ⊕. Start with |x, y⟩. The first CNOT (a controls b) gives |x, x⊕y⟩. The second (b controls a) gives |x⊕x⊕y, x⊕y⟩ = |y, x⊕y⟩. The third (a controls b) gives |y, y⊕x⊕y⟩ = |y, x⟩. The two labels have changed places. Because the circuit permutes basis states with no phases, the same permutation applies to any superposition by linearity, so it swaps every two-qubit state. This is the same trick used to swap two integers in a program without a temporary variable."),
        callout("CZ has no direction", "The Qiskit documentation for CZGate gives its matrix as diag(1, 1, 1, −1) and calls it a symmetric gate. The only entry that changes is the one for |11⟩, and |11⟩ reads the same with the qubits exchanged. That is why a CZ can be drawn with two dots, and why a compiler never needs extra Hadamards to reverse one."),
      ],
    },
    {
      id: "through-cnot",
      heading: "Moving X and Z through a CNOT",
      blocks: [
        p("Simplification is mostly about bringing gates next to each other so that they cancel or merge. That means sliding a gate past a CNOT. Four rules cover the Pauli gates X and Z on either wire. Two say the gate slides through untouched; two say it spreads onto the other wire."),
        table(
          ["Gate before the CNOT", "Equivalent after the CNOT", "Reason"],
          [
            ["Z on the control", "Z on the control", "Both are diagonal in the control's basis"],
            ["X on the target", "X on the target", "Flipping before or after the conditional flip is the same"],
            ["X on the control", "X on the control and X on the target", "The target now flips in the opposite cases"],
            ["Z on the target", "Z on the control and Z on the target", "The target's phase is copied back to the control"],
          ],
          "Propagation rules for CNOT with a as control and b as target. All four were checked as 4 × 4 matrix equations in NumPy 2.5.3."
        ),
        math([
          "CNOT · (Z ⊗ I) = (Z ⊗ I) · CNOT",
          "CNOT · (I ⊗ X) = (I ⊗ X) · CNOT",
          "CNOT · (X ⊗ I) = (X ⊗ X) · CNOT",
          "CNOT · (I ⊗ Z) = (Z ⊗ Z) · CNOT",
        ], "The same four rules as matrix equations. On each side, the gate written on the right acts first."),
        p("The third rule has a classical reading: with the control flipped first, the target flips exactly when the original control was 0, which is a normal CNOT followed by an unconditional flip of the target. The fourth rule is its phase version: in the ± basis a Z on the target is an X, and the CNOT runs backwards there, so the Z spreads to the control."),
        p("Two moves are not allowed, and checking them saves embarrassment. A Z on the target does not commute with a CNOT, and neither does an X on the control. NumPy confirms that (I⊗Z)·CNOT ≠ CNOT·(I⊗Z) and (X⊗I)·CNOT ≠ CNOT·(X⊗I). A frequent slip is to treat the target like the control because both wires carry the same gate symbol."),
        example(
          "An X on the control between two CNOTs",
          "Circuit: CNOTₐ→b, then X on a, then CNOTₐ→b. It looks as if the X might slide out, but X on the control does not pass through untouched.",
          "Use the third rule to move the X past the second CNOT: CNOT·(X⊗I) = (X⊗X)·CNOT. The circuit becomes CNOTₐ→b, CNOTₐ→b, then X on a and X on b.",
          "The two CNOTs cancel. The result is X on both wires: two single-qubit gates in place of three gates including two CNOTs.",
          "NumPy: CNOT·(X⊗I)·CNOT = X⊗X."
        ),
      ],
    },
    {
      id: "rotations",
      heading: "Merging rotations and commuting diagonal gates",
      blocks: [
        p("Rotations about the same axis add their angles. For z rotations this is immediate from the matrix: RZ(α) = diag(e^(−iα/2), e^(iα/2)), and multiplying two diagonal matrices multiplies their entries, so the exponents add. Any run of z rotations on one wire, however long, collapses into one RZ whose angle is the sum, taken modulo 4π for the matrix itself and modulo 2π once global phase is ignored."),
        math([
          "RZ(α) · RZ(β) = diag(e^(−i(α+β)/2), e^(i(α+β)/2)) = RZ(α + β)",
          "RZ(π/3) · RZ(π/6) · RZ(−π/2) = RZ(0) = I",
          "RZ(2π) = −I   (a global phase on its own)",
        ], "Rotation merging. Each line checked in NumPy 2.5.3."),
        p("More generally, any two gates that are diagonal in the computational basis commute, because diagonal matrices always commute. The diagonal family is large: Z, S, S†, T, T†, RZ(θ), the phase gate P(θ), CZ, the controlled phase CP(θ), and any tensor product of these. A compiler may reorder diagonal gates freely, which often brings two that can be merged next to each other."),
        example(
          "Merging two T gates across a CZ",
          "Circuit: T on a, then CZ on (a, b), then T on a.",
          "T and CZ are both diagonal, so they commute. Slide the second T left past the CZ: T on a, T on a, CZ.",
          "T·T = S, so the circuit becomes S on a, then CZ. One gate fewer, and two T gates replaced by one S.",
          "Under error correction that is more than a saving of one gate. In the Clifford+T accounting used by fault-tolerant designs, S is a Clifford gate and T is not, so the T-count of this fragment fell from 2 to 0. NumPy: (T⊗I)·CZ·(T⊗I) = (S⊗I)·CZ."
        ),
        p("Rotations about x merge the same way, because RX(θ) = H·RZ(θ)·H and the inner Hadamards of two neighbouring x rotations cancel: RX(α)·RX(β) = H·RZ(α)·H·H·RZ(β)·H = H·RZ(α + β)·H. The circuit below uses this. Two RZ(π/3) gates sandwiched between Hadamards act as one RX(2π/3), which leaves |0⟩ with probability sin²(π/3) = 3/4 of reading 1."),
        circuit({
          title: "Two z rotations that act as one x rotation",
          n: 1,
          cols: [[g.H(0)], [g.RZ(0, Math.PI / 3)], [g.RZ(0, Math.PI / 3)], [g.H(0)]],
          shots: 1024,
          predict: "The two RZ(π/3) gates merge into RZ(2π/3), and the Hadamards turn it into RX(2π/3). What fraction of shots should read 1?",
          explain: "About 75% read 1, matching sin²(π/3) = 0.75 computed in NumPy. Replacing the two RZ gates by a single RZ(2π/3) gives the same distribution. QuantumAtlas simulation.",
        }),
        callout("Z rotations can be nearly free on hardware", "McKay and co-authors at IBM describe zero-duration ‘virtual’ Z gates, made by changing the phase of later microwave drives rather than driving the qubit; their abstract notes that these plus two X_{π/2} pulses generate any single-qubit gate. On such devices a merged RZ may cost nothing at all."),
      ],
    },
    {
      id: "global-phase",
      heading: "Global phase, and when it stops being global",
      blocks: [
        p("Several common gates differ only by a global phase: RZ(π) = −iZ, S = e^(iπ/4)·RZ(π/2), T = e^(iπ/8)·RZ(π/4) and RZ(2π) = −I. On their own wire each pair is physically identical, and a compiler may swap one for the other or drop a stray −1."),
        p("The trouble starts inside a controlled operation. Controlled-U applies U only on the branch where the control is 1, so an extra factor e^(iφ) on U appears on one branch and not the other. A global phase has become a relative phase, and relative phases are measurable."),
        math([
          "Controlled-Z = diag(1, 1, 1, −1)",
          "Controlled-RZ(π) = diag(1, 1, −i, i)",
          "Controlled-Z = (S ⊗ I) · Controlled-RZ(π)",
          "Controlled-(−I) = Z ⊗ I,   Controlled-RZ(2π) = Z ⊗ I",
        ], "The control qubit a is the left factor. All four lines checked in NumPy 2.5.3."),
        p("The third line says the controlled versions differ by an S gate on the control, a real gate and not a phase. The last line is the most striking case: −I does nothing at all to a single qubit, yet its controlled version is a Z on the control. A compiler therefore has to track the phase of a gate before it adds a control, even though it may ignore the phase afterwards."),
        example(
          "Measuring the difference with a Hadamard test",
          "Put the control a in |+⟩ with H, keep the target b in |0⟩, apply controlled-U, then apply H to the control and measure it. The probability of reading 0 on the control is (1 + Re⟨0|U|0⟩)/2.",
          "For U = Z: Z|0⟩ = |0⟩, so ⟨0|Z|0⟩ = 1 and the probability of 0 is (1 + 1)/2 = 1.",
          "For U = RZ(π) = −iZ: ⟨0|RZ(π)|0⟩ = −i, whose real part is 0, so the probability of 0 is 1/2.",
          "Two gates that are indistinguishable on their own give 100% versus 50% once controlled. NumPy reproduces both numbers, 1.0 and 0.5.",
          "The same effect explains the controlled-phase identity CP(φ) = (P(φ/2) ⊗ I)·Controlled-RZ(φ): P(φ) and RZ(φ) differ by the global phase e^(iφ/2), which reappears as a phase gate on the control."
        ),
        callout("Rule of thumb", "Drop global phases freely in finished circuits and in sub-circuits that will never be controlled. Keep them, or convert them into a gate on the control, whenever a sub-circuit will be wrapped in a control, as in phase estimation, amplitude amplification and the Hadamard test."),
      ],
    },
    {
      id: "worked-simplification",
      heading: "A 12-gate circuit, simplified step by step",
      blocks: [
        p("Here is the full method on one circuit. It acts on two qubits, a (upper wire, q0) and b (lower wire, q1). In time order the twelve gates are listed below. The circuit has three CNOTs and nine single-qubit gates."),
        ol(
          "H on a",
          "H on b",
          "CNOTₐ→b",
          "H on a",
          "H on b",
          "T on b",
          "T on b",
          "CNOTb→a",
          "X on a",
          "CNOTₐ→b",
          "X on a",
          "X on b"
        ),
        p("The plan is to look for a pattern from the catalogue, apply it, and check the new circuit against the original by comparing full 4 × 4 matrices. A step is accepted only if NumPy says the matrices agree."),
        table(
          ["Step", "Move", "Identity used", "Gates left", "CNOTs left", "Matrix equals original?"],
          [
            ["0", "Original circuit", "—", "12", "3", "—"],
            ["1", "Gates 1–5 become one CNOTb→a", "(H⊗H)·CNOTₐ→b·(H⊗H) = CNOTb→a", "8", "3", "Yes"],
            ["2", "The two T gates on b become S on b", "T·T = S", "7", "3", "Yes"],
            ["3", "Slide S on b left past the first CNOTb→a", "Z-type gate on the control commutes", "7", "3", "Yes"],
            ["4", "The two adjacent CNOTb→a cancel", "CNOT·CNOT = I", "5", "1", "Yes"],
            ["5", "Push the first X on a right past CNOTₐ→b", "CNOT·(X⊗I) = (X⊗X)·CNOT", "6", "1", "Yes"],
            ["6", "Cancel X on a with X on a, and X on b with X on b", "X·X = I", "2", "1", "Yes"],
          ],
          "Each row was verified by multiplying out the circuit in NumPy 2.5.3 and comparing with the 12-gate matrix."
        ),
        example(
          "The six steps in words",
          "Step 1. Gates 1 to 5 are Hadamards on both wires, a CNOT from a to b, and Hadamards again: the reversal identity turns them into one CNOT from b to a.",
          "Steps 2 and 3. The two T gates on b merge into S. In both remaining CNOTs of the first half, b is the control, and S, being diagonal, commutes with a control just as Z does. Slide it left so the two CNOTs from b to a meet.",
          "Step 4. The identical adjacent CNOTs cancel. Circuit: S b, X a, CNOTₐ→b, X a, X b.",
          "Step 5. The first X on a sits on the control of CNOTₐ→b; pushing it past turns it into X on a and X on b. The count rises from 5 to 6: some moves lengthen a circuit before it can shrink.",
          "Step 6. Gates on different wires can be reordered, so each pair of X gates meets and cancels. Result: S on b, then CNOTₐ→b. Its matrix sends |00⟩ → |00⟩, |01⟩ → i|01⟩, |10⟩ → |11⟩ and |11⟩ → i|10⟩, matching the twelve-gate product.",
          "A tempting wrong move is to slide S to the right past CNOTₐ→b. There b is the target, and NumPy confirms the two do not commute."
        ),
        p("The two widgets run both versions after the same preparation, an H on q0. Matching distributions on one input do not prove equality (the matrix check does that), but a mismatch would expose an error."),
        circuit({
          title: "The original 12 gates (after an H on q0)",
          n: 2,
          cols: [
            [g.H(0)],
            [g.H(0), g.H(1)],
            [g.CX(0, 1)],
            [g.H(0), g.H(1)],
            [g.T(1)],
            [g.T(1)],
            [g.CX(1, 0)],
            [g.X(0)],
            [g.CX(0, 1)],
            [g.X(0), g.X(1)],
          ],
          shots: 1024,
          predict: "The first column is preparation. The remaining twelve gates should act like S on q1 followed by CNOT from q0 to q1. Starting from (|0⟩ + |1⟩)/√2 on q0, what do you expect?",
          explain: "About half the shots read 00 and half read 11: a Bell pair. The S on q1 meets |0⟩, which it leaves unchanged, and the single surviving CNOT entangles the qubits. QuantumAtlas simulation.",
        }),
        circuit({
          title: "The simplified 2 gates (after the same H)",
          n: 2,
          cols: [[g.H(0)], [g.S(1)], [g.CX(0, 1)]],
          shots: 1024,
          predict: "Same preparation, then only S on q1 and one CNOT. Should the statistics match the 12-gate version?",
          explain: "Yes: roughly 50% 00 and 50% 11, matching the long version. NumPy gives exactly 0.5 and 0.5 for both. QuantumAtlas simulation.",
        }),
        callout("Check every step, not only the end", "A wrong early move can be hidden or compounded by later ones, and a final mismatch does not say where it happened. Comparing matrices after each move pinpoints a bad step at once. Matrices grow as 2ⁿ × 2ⁿ, so compilers instead rely on rules proved once and applied many times."),
      ],
    },
    {
      id: "qiskit-passes",
      heading: "How Qiskit's transpiler performs these moves",
      blocks: [
        p("A compiler does this work with passes, each a small program that rewrites the circuit. The Qiskit list of transpiler passes groups them into layout, routing, basis change, optimizations, scheduling, analysis, synthesis and a few others; identities live in the optimization group. The table summarises the documentation page for each pass."),
        table(
          ["Pass", "What the documentation says it does", "Identity families it covers"],
          [
            ["InverseCancellation", "Cancels gates that are inverses of each other when they occur back to back. The default list includes self-inverse gates such as CX, CZ, X, Y, Z, H and SWAP, and inverse pairs T/T†, S/S† and SX/SX†.", "HH = I, CNOT·CNOT = I, TT† = I"],
            ["CommutativeCancellation", "Cancels redundant self-adjoint gates by using commutation relations in the circuit. The page lists H, X, Y, Z, CX, CY and CZ.", "Cancelling two CNOTs that a commuting gate sits between"],
            ["Optimize1qGatesDecomposition", "Combines each chain of single-qubit gates into one gate and resynthesises it in the target basis. It replaces the chain if it was out of basis, if resynthesis gives lower error, or if the chain amounts to the identity.", "TT = S, RZ merging, HXH = Z, any single-wire run"],
            ["ConsolidateBlocks", "Replaces consecutive blocks of gates with a single unitary node.", "Collecting a two-qubit block for resynthesis"],
            ["RemoveDiagonalGatesBeforeMeasure", "Removes diagonal gates, including two-qubit ones, that come just before a measurement.", "Diagonal gates cannot change computational-basis probabilities"],
          ],
          "Selected optimization passes, as described in the Qiskit API documentation opened on 12 December 2026."
        ),
        p("Two details stand out. Optimize1qGatesDecomposition decides by estimated error, computing a chain's error as the product of its gates' errors, rather than by counting gates. CommutativeCancellation works only on its fixed list of self-adjoint gates, and its page says nothing about merging rotations."),
        p("Read against the 12-gate example (this site's interpretation of the documentation, not a run): step 2 is a single-wire run that Optimize1qGatesDecomposition merges; steps 3 and 4 need the commutation analysis that CommutativeCancellation describes; steps 1, 5 and 6 are easiest for block consolidation followed by two-qubit resynthesis, since the gates involved form small two-qubit unitaries that need only one CNOT."),
        callout("Code sketch (not run)", "In Qiskit, the usual call is transpile(circuit, backend, optimization_level=2). For a hand experiment without a device, a pass manager holding InverseCancellation() and Optimize1qGatesDecomposition(basis=[\"rz\", \"sx\", \"x\"]) can be applied to a circuit and the gate counts compared before and after. This snippet was not run for this lesson; check the current API pages before relying on argument names."),
        h3("Why two-qubit blocks never need more than three CNOTs"),
        p("Resynthesis has a hard ceiling. Vatan and Williams showed that any two-qubit gate can be built from at most 3 CNOTs and 15 elementary one-qubit gates, optimal for their gate family, and a purely real one from at most 2 CNOTs and 12 one-qubit gates. So a stretch acting on only two qubits, however many CNOTs it holds, can be collapsed into one 4 × 4 matrix and rebuilt with three or fewer. Exercise 6 below shows a four-CNOT block that needs only two."),
      ],
    },
    {
      id: "levels",
      heading: "Optimization levels 0 to 3",
      blocks: [
        p("Users rarely call passes one by one. Qiskit bundles them into preset pass managers chosen by an optimization level from 0 to 3. The transpiler documentation calls the level the relative optimization effort, makes level 2 the default as a trade-off between compile time and optimization, and notes that level 3 is not guaranteed to give the best result. The pipeline runs six stages: init, layout, routing, translation, optimization and scheduling."),
        diagram("transpile-flow", "The transpiler's stages. Identities are used mainly in the init and optimization stages; routing tends to add gates, in particular SWAPs."),
        table(
          ["Level", "Init stage (abstract circuit)", "Optimization stage (after translation)"],
          [
            ["0", "No abstract optimization; only unrolls operations on more than three qubits", "Empty"],
            ["1", "Adds simple cancellation of adjacent inverse gates", "Single-qubit resynthesis and simple two-qubit inverse cancellation, looped until size and depth stop changing"],
            ["2 (default)", "Adds a wider set, including commutation analysis, numerical splitting of two-qubit operations and removal of imperceptible operations", "Adds commutation analysis to the loop, with one resynthesis pass of one- and two-qubit runs before the loop"],
            ["3", "As level 2", "Runs two-qubit matrix-based resynthesis inside the loop and keeps the best of several runs"],
          ],
          "Summarised from the Qiskit transpiler documentation opened on 12 December 2026. The page also says the level does not affect the default translation plugins."
        ),
        p("So level 0 shows roughly the circuit you wrote, which helps when reproducing a published gate count, level 1 removes the obvious waste, and levels 2 and 3 add the commutation-aware moves and two-qubit resynthesis that the worked example needed."),
        p("Layout and routing, which also change with the level, interact with simplification. When two qubits that must interact are not neighbours on the chip, routing inserts SWAPs, and each SWAP is three CNOTs by the identity above. Those CNOTs sometimes cancel against gates already in the circuit, which fits the documented order: the optimization stage runs after routing and translation and, from level 1, loops until size and depth stop changing."),
      ],
    },
    {
      id: "zx",
      heading: "A different language: the ZX-calculus",
      blocks: [
        p("Gate-by-gate rewriting has a limit: some simplifications are only visible after a long, non-obvious sequence of moves. The ZX-calculus takes another route. It turns a circuit into a diagram of ‘spiders’ connected by wires, with a small set of rewrite rules, and simplifies the diagram as a graph before turning it back into a circuit."),
        p("Duncan, Kissinger, Perdrix and van de Wetering describe such a method in a 2019 paper. According to their abstract, they simplify ZX-diagrams with two graph operations, local complementation and pivoting, and prove that the result always has a property called generalised flow, which guarantees deterministic extraction of a circuit. For Clifford circuits this gives a new normal form that is asymptotically optimal in size; for Clifford+T circuits it gives smaller circuits than naive cut-and-resynthesise approaches."),
      ],
    },
    {
      id: "why-count",
      heading: "Why fewer two-qubit gates matter: an error budget",
      blocks: [
        p("To price a saved gate, use a published error rate. Google's Willow specification sheet reports, for its error-correction chip, a mean simultaneous single-qubit gate error of 0.035% ± 0.029% and a mean simultaneous two-qubit (CZ) gate error of 0.33% ± 0.18%. These are the maker's reported values. Their ratio, about 9.4, means one two-qubit gate costs roughly as much error as nine single-qubit gates."),
        p("A simple model, good enough for rough budgets, assumes each gate fails independently with probability e. The chance that a circuit runs with no gate error is then the product of (1 − e) over all gates. The model ignores idle errors, crosstalk, leakage and measurement, so it overestimates real success rates, but it shows the scaling."),
        math([
          "P(no gate error) ≈ (1 − e₁)^(n₁) · (1 − e₂)^(n₂)",
          "e₁ = 0.00035,  e₂ = 0.0033  (Willow, reported means)",
          "For large n₂:  (1 − e₂)^(n₂) ≈ exp(−n₂ e₂)",
        ], "n₁ single-qubit gates and n₂ two-qubit gates. Model on this page; error values from Google's specification sheet."),
        example(
          "The 12-gate example before and after",
          "Original: n₁ = 9 single-qubit gates and n₂ = 3 two-qubit gates. P ≈ (0.99965)⁹ × (0.9967)³ = 0.98702, an error of about 1.30%.",
          "Simplified: n₁ = 1 and n₂ = 1. P ≈ 0.99965 × 0.9967 = 0.99635, an error of about 0.36%.",
          "The simplified circuit has roughly 3.6 times less gate error. Most of the gain comes from the two removed CNOTs, not from the seven removed single-qubit gates.",
          "On a device with native CZ, each CNOT is a CZ with single-qubit gates around it, so the two-qubit count is the same; the single-qubit count is approximate."
        ),
        table(
          ["Two-qubit gates n₂", "(1 − 0.0033)^(n₂)", "Rough meaning"],
          [
            ["3", "0.990", "Almost always error-free"],
            ["100", "0.719", "About 7 runs in 10 free of two-qubit gate errors"],
            ["300", "0.371", "Errors in most runs"],
            ["600", "0.138", "About 1 run in 7 clean"],
            ["1,000", "0.037", "About 1 run in 27 clean; exp(−3.3) = 0.037"],
          ],
          "Probability of no two-qubit gate error, using Google's reported mean CZ error of 0.33%. Computed in NumPy 2.5.3; ignores all other error sources."
        ),
        p("Each extra two-qubit gate multiplies the success probability by 0.9967, and the factors compound. Routing adds to the bill: every SWAP inserted to connect distant qubits is three two-qubit gates, a factor of (0.9967)³ = 0.990, roughly a 1% loss. At the reported error ratio of about 9.4, removing one SWAP is worth about as much as removing 28 single-qubit gates."),
        callout("Limits of the model", "The ± figures on the specification sheet show that individual gates vary widely, which is why layout passes look for the best qubits. Some errors also partly cancel while others add coherently. Treat these products as orders of magnitude, not predictions."),
      ],
    },
    {
      id: "practice",
      heading: "Practice: simplify these",
      blocks: [
        p("Each exercise lists gates in time order. Use the catalogue, then check your answer against the worked solution. Every answer below was confirmed by matrix multiplication in NumPy 2.5.3."),
        check(
          [
            "1. Simplify the single-qubit circuit H, X, H, H, Z, H. What single Pauli gate is it equivalent to, and with what phase?",
            "Group the gates as (H, X, H) then (H, Z, H). HXH = Z and HZH = X, so the circuit is Z then X, with matrix X·Z = [[0, −1], [1, 0]] = −iY: a Y gate up to the global phase −i. Six gates become one.",
          ],
          [
            "2. Simplify T, T, T, T on one qubit, and then T applied 11 times.",
            "Four T gates give diag(1, e^(iπ)) = Z. For 11 T gates, only 11 modulo 8 = 3 matters: T³ = diag(1, e^(i3π/4)), which is S followed by T (or T·S, since both are diagonal). So 11 gates become 2.",
          ],
          [
            "3. Simplify RZ(π/3), RZ(π/6), RZ(−π/2) on one qubit.",
            "The angles add: π/3 + π/6 − π/2 = 2π/6 + π/6 − 3π/6 = 0. RZ(0) = I, so all three gates can be deleted. NumPy confirms the product is the identity matrix exactly.",
          ],
          [
            "4. Simplify CNOTₐ→b, Z on b, CNOTₐ→b.",
            "Z on the target does not slide through unchanged. Use the fourth rule: CNOT·(I⊗Z) = (Z⊗Z)·CNOT. Moving the Z past the second CNOT gives CNOT, CNOT, then Z on a and Z on b. The CNOTs cancel, so the answer is Z on both qubits, two single-qubit gates. Check: CNOT·(I⊗Z)·CNOT = Z⊗Z.",
          ],
          [
            "5. Simplify CNOTₐ→b, X on b, CNOTₐ→b.",
            "X on the target commutes with the CNOT, so slide it out: X on b, CNOT, CNOT. The CNOTs cancel and the answer is X on b alone. Check: CNOT·(I⊗X)·CNOT = I⊗X.",
          ],
          [
            "6. Simplify CNOTₐ→b, CNOTb→a, CNOTₐ→b, CNOTb→a.",
            "The first three are a SWAP. Write that SWAP in its other form, CNOTb→a, CNOTₐ→b, CNOTb→a (time order); its last gate then cancels the fourth CNOT. What is left is CNOTb→a followed by CNOTₐ→b: two CNOTs instead of four, confirmed in NumPy. A pure cancellation pass finds nothing here, since no two neighbours are equal; resynthesis does.",
          ],
          [
            "7. Simplify T on a, CZ(a, b), T on a.",
            "All three gates are diagonal, so they commute. Bring the T gates together: T·T = S. The circuit becomes S on a and CZ, in either order. The T-count drops from 2 to 0, since S is a Clifford gate. Check: (T⊗I)·CZ·(T⊗I) = (S⊗I)·CZ.",
          ],
          [
            "8. Simplify CZ with a as control followed by CZ with b as control.",
            "CZ is symmetric, so both gates are the same matrix diag(1, 1, 1, −1). Their product is diag(1, 1, 1, 1) = I, and both gates can be removed. An InverseCancellation pass would catch this once the two gates are recognised as the same gate.",
          ],
          [
            "9. H on b, CNOTₐ→b, H on b, then H on b, CNOTₐ→b, H on b. Simplify without multiplying matrices.",
            "The middle Hadamards cancel, then the two CNOTs, then the outer Hadamards: the six gates are the identity. Equivalently, each three-gate block is a CZ, and CZ·CZ = I.",
          ],
          [
            "10. A single-qubit gate U = RZ(2π) is removed by a compiler because it equals −I. Later the same sub-circuit is placed under a control. Was the removal safe?",
            "Not if the control is added afterwards. On its own −I is a global phase, but controlled-RZ(2π) = diag(1, 1, −1, −1) = Z ⊗ I, a Z on the control. Deleting RZ(2π) first would lose that Z. Add controls first, or replace the phase by an explicit gate on the control.",
          ],
          [
            "11. Simplify the sequence S, H, S, H, S, H on one qubit (time order). Is it the identity?",
            "Its matrix is (H·S)³. Multiplying out gives e^(iπ/4)·I, so the circuit equals the identity up to the global phase e^(iπ/4) ≈ 0.707 + 0.707i. It can be deleted from a finished circuit, but by the previous exercise not from one that will be controlled, where the phase e^(iπ/4) would become a T gate on the control: controlled-(e^(iπ/4)·I) = T ⊗ I, checked in NumPy.",
          ],
          [
            "12. A compiler cuts a circuit from 40 to 28 two-qubit gates. Using the reported Willow mean CZ error of 0.33% and ignoring other errors, how much does the chance of an error-free run change?",
            "Before: (1 − 0.0033)⁴⁰ = 0.876. After: (1 − 0.0033)²⁸ = 0.912. The ratio is 1.040, about 4% more error-free runs, and the error probability falls from 12.4% to 8.8%. For 400 gates cut to 280 the same 30% cut gives a ratio of (0.9967)^(−120) ≈ 1.49. These use the maker's reported mean and a simple independent-error model.",
          ]
        ),
      ],
    },
  ],
  refs: [
    { title: "Transpiler (qiskit.transpiler)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/transpiler", publisher: "IBM Quantum documentation (Qiskit)", note: "Opened 12 December 2026. Checked: optimization_level 0 to 3 as relative optimization effort; level 2 as the default trade-off; level 3 not guaranteed best; the six stages init, layout, routing, translation, optimization, scheduling; what the init and optimization stages do at each level; that the level does not affect the translator and synthesis plugins." },
    { title: "Transpiler passes (qiskit.transpiler.passes)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/transpiler_passes", publisher: "IBM Quantum documentation (Qiskit)", note: "Opened 12 December 2026. Checked the pass categories (layout, routing, basis change, optimizations, scheduling, analysis, synthesis, post layout, additional) and the one-line descriptions of Optimize1qGatesDecomposition, CommutativeCancellation, InverseCancellation, ConsolidateBlocks and RemoveDiagonalGatesBeforeMeasure." },
    { title: "InverseCancellation", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.transpiler.passes.InverseCancellation", publisher: "IBM Quantum documentation (Qiskit)", note: "Opened 12 December 2026. Checked: cancels gates that are inverses when back to back; the default self-inverse list (including CX, CZ, X, Y, Z, H, SWAP, CCX) and default inverse pairs T/Tdg, S/Sdg, SX/SXdg, CS/CSdg." },
    { title: "CommutativeCancellation", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.transpiler.passes.CommutativeCancellation", publisher: "IBM Quantum documentation (Qiskit)", note: "Opened 12 December 2026. Checked: cancels redundant self-adjoint gates using commutation relations; the gate list H, X, Y, Z, CX, CY, CZ; the basis is the intersection of basis_gates and the gates in the circuit. The page does not describe merging rotations." },
    { title: "Optimize1qGatesDecomposition", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.transpiler.passes.Optimize1qGatesDecomposition", publisher: "IBM Quantum documentation (Qiskit)", note: "Opened 12 December 2026. Checked: combines chains of single-qubit gates into one; the three replacement conditions (out of basis, lower error after resynthesis, chain equals identity); chain error computed as a product of individual gate errors." },
    { title: "CZGate", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.CZGate", publisher: "IBM Quantum documentation (Qiskit)", note: "Opened 12 December 2026. Checked the matrix diag(1, 1, 1, −1) and the statement that it is a Clifford and symmetric gate." },
    { title: "Optimal Quantum Circuits for General Two-Qubit Gates", url: "https://arxiv.org/abs/quant-ph/0308006", publisher: "F. Vatan and C. Williams, arXiv:quant-ph/0308006", note: "Opened 12 December 2026. Abstract: a general two-qubit gate needs at most 3 CNOT gates and 15 elementary one-qubit gates; a purely real one at most 2 CNOTs and 12 one-qubit gates; both claimed optimal for the family of CNOT, y-rotation, z-rotation and phase gates." },
    { title: "Graph-theoretic Simplification of Quantum Circuits with the ZX-calculus", url: "https://arxiv.org/abs/1902.03178", publisher: "R. Duncan, A. Kissinger, S. Perdrix, J. van de Wetering, arXiv:1902.03178", note: "Opened 12 December 2026. Abstract: simplification of ZX-diagrams by local complementation and pivoting; the simplified graph has generalised flow, giving deterministic circuit extraction; asymptotically optimal normal form for Clifford circuits; smaller circuits than naive cut-and-resynthesise for Clifford+T." },
    { title: "Efficient Z-Gates for Quantum Computing", url: "https://arxiv.org/abs/1612.00858", publisher: "D. C. McKay et al., arXiv:1612.00858", note: "Opened 12 December 2026. Abstract: zero-duration virtual Z gates generated from the phase of the drives; with two X_{π/2} gates they generate any SU(2) gate; error per Clifford reduced versus finite-duration X and Y gates in randomized benchmarking." },
    { title: "Willow specification sheet", url: "https://quantumai.google/static/site-assets/downloads/willow-spec-sheet.pdf", publisher: "Google Quantum AI", note: "Opened 12 December 2026. Checked, for the error-correction chip: 105 qubits; single-qubit gate error (mean, simultaneous) 0.035% ± 0.029%; two-qubit CZ gate error (mean, simultaneous) 0.33% ± 0.18%. These are the maker's reported values." },
  ],
};
