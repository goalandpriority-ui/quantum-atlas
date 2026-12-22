import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

// Two-qubit widget: x = (1, 2, 4, 2)/5 over |q1 q0⟩ = |00⟩, |01⟩, |10⟩, |11⟩.
const TOP2 = 2 * Math.atan(2); // P(q1 = 0) = 0.2, so cos(TOP2/2) = √0.2
const B0 = Math.PI / 2; // (α0 + α1)/2 with α0 = 2·atan(2), α1 = 2·atan(1/2)
const B1 = Math.atan(0.75); // (α0 − α1)/2

// Three-qubit widget: x = (1, 3, 2, 2, 4, 1, 1, 2)/√40, q2 is the most significant bit.
const TOP3 = 2 * Math.acos(Math.sqrt(18 / 40));
const MID0 = 2 * Math.acos(Math.sqrt(10 / 18));
const MID1 = 2 * Math.acos(Math.sqrt(17 / 22));
const L0 = 2 * Math.atan2(3, 1);
const L1 = 2 * Math.atan2(2, 2);
const L2 = 2 * Math.atan2(1, 4);
const L3 = 2 * Math.atan2(2, 1);
const T0 = (L0 + L1 + L2 + L3) / 4;
const T1 = (L0 - L1 + L2 - L3) / 4;
const T2 = (L0 - L1 - L2 + L3) / 4;
const T3 = (L0 + L1 - L2 - L3) / 4;

export const qramAndDataLoadingLesson: Lesson = {
  slug: "qram-and-data-loading",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "QRAM and Data Loading",
  seoTitle: "QRAM and Data Loading Explained: Basis, Angle and Amplitude Encoding, Rotation-Tree State Preparation Worked in NumPy, Bucket-Brigade QRAM, QROM and Select-Swap T-Counts, and the Dequantization Catch",
  description:
    "How classical numbers get into a quantum computer and what it costs: why loading N arbitrary numbers takes order N work, basis, angle and amplitude encoding compared for N = 8 and N = 1,024, the rotation-tree (Grover–Rudolph and Möttönen) construction worked for 4- and 8-entry vectors with runnable circuits, CNOT counts and lower bounds for general state preparation, the QRAM map Σ|i⟩|0⟩ → Σ|i⟩|xᵢ⟩, bucket-brigade routing and its noise resilience, QROM and select-swap T-counts, Aaronson’s fine print and Tang’s dequantization. Every number checked in NumPy.",
  intro: [
    "Many quantum algorithms for linear algebra and machine learning begin with a line such as ‘assume the vector x is stored as the state Σ xᵢ|i⟩’. That line hides the hardest engineering question in the field. A register of 20 qubits has about a million amplitudes, but someone has to put a million numbers into them, and a quantum computer has no disk it can read in superposition unless one is built.",
    "This lesson treats loading as a computation with a cost. It starts with an argument that loading N arbitrary numbers needs order N work, compares the three common encodings, and then builds amplitude-encoding circuits by hand: a binary tree of rotations whose angles come from partial sums of squares. It then turns to quantum random access memory (QRAM), the hypothetical device that would answer address queries in superposition, and to its circuit-based cousins, QROM and select-swap, whose T-gate costs are published.",
    "The last part is the fine print. Aaronson’s article on quantum machine learning, Tang’s classical algorithm for recommendation systems and Jaques and Rattew’s survey all argue, from different directions, that a fast quantum algorithm is only as fast as its data access, and that the same data structure that makes quantum loading cheap often makes classical sampling cheap too. The quantum machine learning and HHL lessons introduced the encodings and the caveats; this page works the circuits, hardware and numbers.",
  ],
  youWillLearn: [
    "Why preparing a state that holds N arbitrary numbers needs order N gates, and what the published CNOT counts and lower bounds are.",
    "How basis, angle and amplitude encoding compare in qubits and gates for N = 8 and N = 1,024.",
    "How to compute the angles of a rotation tree from partial sums of squares, and how a uniformly controlled rotation becomes CNOTs and RY gates.",
    "What QRAM is supposed to do, Σ|i⟩|0⟩ → Σ|i⟩|xᵢ⟩, and how the bucket-brigade design activates only log₂ N routers per query out of N − 1.",
    "How QROM and select-swap circuits trade T gates for qubits, with the formulas from Babbush et al. and Low, Kliuchnikov and Schaeffer worked for real sizes.",
    "Why sample-and-query access lets classical algorithms match some quantum speed-ups, and what Jaques and Rattew conclude about active and passive QRAM.",
  ],
  prerequisites: [
    { slug: "quantum-machine-learning-introduction", title: "Quantum Machine Learning: An Introduction" },
    { slug: "qubitization-and-hamiltonian-simulation", title: "Qubitization and Hamiltonian Simulation" },
  ],
  next: [
    { slug: "variational-circuit-expressivity", title: "Variational Circuit Expressivity" },
    { slug: "resource-estimation", title: "Resource Estimation" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every rotation angle, amplitude, probability, gate count, router count, T-count, partial-sum tree and noise-bound illustration was checked by direct computation in NumPy 2.5.3, including state-vector simulation of both rotation-tree circuits with q0 as the least significant bit. Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 22 December 2026, and the note on each says what was checked there. Gate counts and error bounds quoted from papers are the authors’ reported values at the date of the source; numbers labelled as illustrations use parameters chosen for this page.",
  sections: [
    {
      id: "input-problem",
      heading: "The input problem: why loading costs order N",
      blocks: [
        p("Suppose an algorithm needs the vector x = (x₀, …, x_{N−1}) with N = 2ⁿ, stored as the n-qubit state |x⟩ = Σᵢ (xᵢ/‖x‖)|i⟩. Holding the state takes n qubits, which is the exponential compression people quote. Creating it is another matter, and two simple arguments show that for arbitrary data it costs at least order N."),
        p("The first is about information. If the numbers are arbitrary, each can change the target state, so whatever builds the circuit has to read all N of them at least once: N steps of classical work before any qubit moves."),
        p("The second argument counts parameters in the circuit itself. An n-qubit state with complex amplitudes has 2ⁿ⁺¹ − 2 free real parameters: 2ⁿ complex numbers, minus one for normalisation and one for the global phase. Plesch and Brukner count that a circuit with k CNOTs and arbitrary one-qubit gates around them carries at most 4k + 2n free parameters, which gives a lower bound on k."),
        math([
          "parameters needed:  2ⁿ⁺¹ − 2",
          "parameters in a circuit with k CNOTs:  4k + 2n",
          "so  k ≥ (2ⁿ⁺¹ − 2 − 2n)/4  ≈ ½ · 2ⁿ for large n",
          "n = 4: k ≥ 5.5 → 6     n = 5: k ≥ 13     n = 6: k ≥ 28.5 → 29",
        ], "The parameter-counting bound. The three small cases match the values 6, 13 and 29 that Plesch and Brukner state; I recomputed them in NumPy."),
        p("Möttönen, Vartiainen, Bergholm and Salomaa give a bound of the same order for transforming one state into another: at least ⌈¼(2ⁿ⁺¹ − 3n − 2)⌉ CNOTs and at least 2ⁿ⁺¹ − 2 one-qubit rotations. Plesch and Brukner add a depth lower bound of 2ⁿ/n. For n = 20, that is still 52,429 layers of gates for a million amplitudes, even with perfect parallelism."),
        callout("What the bound does not say", "The order-N cost is for arbitrary data. Data with structure, such as a smooth probability distribution or a vector that factorises into a product, can be loaded with far fewer gates. A later section works two such cases. The bound also says nothing against loading the data once and reusing the state many times, except that a quantum state cannot be copied, so ‘reuse’ means re-running the loading circuit."),
        p("A classical algorithm that reads the same N numbers also spends order N time, so loading is no worse than reading. The trouble is for algorithms advertised as running in time like log N: their total cannot beat the loading time unless loading was paid for in advance, which is what a QRAM is for."),
      ],
    },
    {
      id: "encodings",
      heading: "Three encodings, counted for N = 8 and N = 1,024",
      blocks: [
        p("The quantum machine learning lesson describes basis, angle and amplitude encoding in words. Here they are side by side with counts, for 8 numbers and for 1,024 numbers, each number stored to b = 8 bits where bits matter. The counts are for the plain textbook circuits; cleverer constructions in later sections change some of them."),
        ul(
          "Basis encoding writes each number in binary on its own qubits. All N numbers at once need N·b qubits and at most N·b X gates. A superposition over addresses, Σ|i⟩|xᵢ⟩, needs only log₂ N + b qubits, but producing it is exactly the QRAM problem.",
          "Angle encoding puts number xᵢ into the angle of a rotation RY(xᵢ) on qubit i. It needs N qubits and N one-qubit gates in a single layer, and no entangling gates. The state is a product state.",
          "Amplitude encoding stores xᵢ/‖x‖ as the amplitude of |i⟩. It needs only log₂ N qubits. For real non-negative entries the rotation tree below uses 2ⁿ − 1 RY gates and 2ⁿ − 2 CNOTs; for general complex entries Möttönen and colleagues’ circuit needs about twice as many.",
        ),
        table(
          ["Encoding", "Qubits, N = 8", "Gates, N = 8", "Qubits, N = 1,024", "Gates, N = 1,024"],
          [
            ["Basis, all values (b = 8)", "64", "≤ 64 X", "8,192", "≤ 8,192 X"],
            ["Basis, address superposition Σ|i⟩|xᵢ⟩", "3 + 8 = 11", "needs a QRAM or QROM", "10 + 8 = 18", "needs a QRAM or QROM"],
            ["Angle", "8", "8 RY, depth 1, 0 CNOT", "1,024", "1,024 RY, depth 1, 0 CNOT"],
            ["Amplitude, real non-negative (rotation tree)", "3", "7 RY + 6 CNOT", "10", "1,023 RY + 1,022 CNOT"],
            ["Amplitude, complex (Möttönen et al., from |0⟩)", "3", "about 8 CNOT", "10", "about 2,026 CNOT"],
          ],
          "Qubit and gate counts. The rotation-tree counts are my own, from the rule that a uniformly controlled rotation with k controls costs 2ᵏ CNOTs, summed for k = 1 to n − 1. The last row is half of Möttönen et al.’s state-to-state count 2ⁿ⁺² − 4n − 4, which their paper says suffices when one end is a basis state. QuantumAtlas calculation.",
        ),
        p("Read the table as a trade between width and depth. Angle encoding is shallow but spends a qubit per number; amplitude encoding needs ten qubits for 1,024 numbers but about 2,000 gates. One pays in qubits, the other in gates. Basis encoding in superposition is the only form that most fault-tolerant algorithms actually want, because arithmetic acts on bits, and it leads straight to the QRAM question."),
      ],
    },
    {
      id: "rotation-tree",
      heading: "Amplitude encoding with a rotation tree",
      blocks: [
        p("The standard construction for amplitude encoding splits the index range in half again and again, like a binary search. Grover and Rudolph described it for probability distributions: at each stage add one qubit, and rotate it so that the probability of the left half of each region equals the share of the distribution that lies there. Their angle is θᵢ = arccos √f(i), where f(i) is the probability that x lies in the left half of region i given that it lies in region i. In gate language that is an RY rotation by 2θᵢ, because RY(2θ)|0⟩ = cos θ|0⟩ + sin θ|1⟩."),
        p("For a stored vector instead of a formula, f(i) comes from partial sums of squares. Build a binary tree whose leaves are the squared entries xᵢ² and whose every internal node holds the sum of its two children. The root is ‖x‖². Each rotation angle is a ratio of a left child to its parent."),
        diagram("basis-tree", "A three-level binary tree: the first branch point splits on one qubit’s value, the next on a second qubit, and the eight leaves are the basis states |000⟩ to |111⟩. In the rotation tree, each branch point carries a rotation that shares the parent’s weight between its two children; in a bucket-brigade QRAM the branch points are routers. The drawing labels the top split q₀, whereas the circuits on this page put the top split on the most significant qubit."),
        math([
          "S(node) = sum of xᵢ² over the leaves below the node",
          "cos²(α/2) = S(left child)/S(node)    →    α = 2 arccos √(S(left)/S(node))",
          "bottom level (two leaves a, b, real):    α = 2 atan2(b, a)",
          "signs of real entries:  atan2 handles them at the bottom level; complex phases need an extra RZ tree",
        ], "Rotation angles from the partial-sum tree. Using atan2 at the bottom level lets negative entries through without a separate phase stage."),
        example(
          "The tree for x = (1, 3, 2, 2, 4, 1, 1, 2)",
          "Leaves (squares): 1, 9, 4, 4, 16, 1, 1, 4. Level above: 10, 8, 17, 5. Level above that: 18, 22. Root: 40, so ‖x‖ = √40 and the target probabilities are 0.025, 0.225, 0.1, 0.1, 0.4, 0.025, 0.025, 0.1.",
          "Top rotation, on the most significant qubit q2: P(q2 = 0) = 18/40 = 0.45, so α = 2 arccos √0.45 = 1.67096 rad.",
          "Middle rotations, on q1, one for each value of q2: if q2 = 0, P(q1 = 0) = 10/18 = 0.5556 and α = 1.45946; if q2 = 1, P(q1 = 0) = 17/22 = 0.7727 and α = 0.99386.",
          "Bottom rotations, on q0, one for each value of (q2, q1): the pairs (1, 3), (2, 2), (4, 1), (1, 2) give α = 2 atan2(3, 1) = 2.49809, 2 atan2(2, 2) = π/2 = 1.57080, 2 atan2(1, 4) = 0.48996 and 2 atan2(2, 1) = 2.21430.",
          "Seven angles, one per internal node: the 2ⁿ − 1 = 7 of the encoding table. The full circuit, built as in the next section, reproduces x/√40 to machine precision in my simulation.",
        ),
        p("Möttönen and colleagues write the same angles with explicit sums: their α^y_{j,k} is 2 arcsin of the square root of a ratio of two sums of squared magnitudes, one over half a block and one over the whole block. For complex amplitudes they add a second tree of RZ rotations whose angles are averages of phase differences, which is where the doubled gate count comes from."),
        callout("The order of qubits matters", "In this lesson the index i is read with q0 as the least significant bit, as in Qiskit, so the first split, between i < 4 and i ≥ 4, is decided by q2. The circuit widgets print results with q0 as the rightmost digit, so the printed string is simply the binary index i."),
      ],
    },
    {
      id: "ucr",
      heading: "From controlled rotations to CNOTs and RY gates",
      blocks: [
        p("The middle and bottom levels of the tree apply a different rotation to the target qubit for each value of the qubits above it. Möttönen and colleagues call this a uniformly controlled rotation. With k control qubits it holds 2ᵏ angles, and their paper shows it can be built from 2ᵏ CNOTs and 2ᵏ plain one-qubit rotations, without any multi-controlled gates."),
        p("The trick works because conjugating RY(β) by X flips the sign of the angle: X·RY(β)·X = RY(−β). Interleave rotations with CNOTs whose controls are the control qubits, and each control pattern sees each rotation with a sign that depends on how many of its CNOTs fired. The angles θ to apply are a fixed linear mix of the wanted angles α."),
        math([
          "one control (k = 1), wanted α₀ (control 0) and α₁ (control 1):",
          "RY(β₀) · CX · RY(β₁) · CX,    β₀ = (α₀ + α₁)/2,   β₁ = (α₀ − α₁)/2",
          "control 0:  RY(β₀ + β₁) = RY(α₀)        control 1:  RY(β₀ − β₁) = RY(α₁)",
          "general k:  θ = M α,   M_ij = 2⁻ᵏ (−1)^(bⱼ · gᵢ)",
        ], "bⱼ is the binary form of j and gᵢ is the i-th word of the binary reflected Gray code; bⱼ · gᵢ counts the positions where both have a 1. Möttönen et al. give this matrix; the CNOT after rotation i is controlled by the bit that changes between gᵢ and gᵢ₊₁."),
        p("Here is the smallest case worth running: the vector (1, 2, 4, 2)/5 on two qubits. Its probabilities are 0.04, 0.16, 0.64 and 0.16. The angles come out unusually clean, because 2 arctan 2 and 2 arctan ½ add up to exactly π."),
        example(
          "Angles for x = (1, 2, 4, 2)/5",
          "Top rotation on q1: P(q1 = 0) = (1 + 4)/25 = 0.2, so α = 2 arccos √0.2 = 2 arctan 2 = 2.21430 rad.",
          "Bottom rotations on q0: if q1 = 0 the pair is (1, 2), α₀ = 2 arctan 2 = 2.21430; if q1 = 1 the pair is (4, 2), α₁ = 2 arctan ½ = 0.92730.",
          "Mix: β₀ = (2.21430 + 0.92730)/2 = 1.57080 = π/2 exactly, and β₁ = (2.21430 − 0.92730)/2 = 0.64350 = arctan ¾.",
          "Circuit: RY(2.21430) on q1, RY(π/2) on q0, CX from q1 to q0, RY(0.64350) on q0, CX from q1 to q0. Simulated amplitudes: 0.2, 0.4, 0.8, 0.4, exactly x.",
        ),
        circuit({
          title: "Amplitude-encode (1, 2, 4, 2)/5 on two qubits",
          n: 2,
          cols: [[g.RY(1, TOP2), g.RY(0, B0)], [g.CX(1, 0)], [g.RY(0, B1)], [g.CX(1, 0)]],
          shots: 1024,
          predict: "RY(2.2143) on q1 sets P(q1 = 1) = 0.8. Then RY(π/2), CX, RY(0.6435), CX on q0 act as RY(2.2143) when q1 = 0 and RY(0.9273) when q1 = 1. Results print q1 q0, with q0 rightmost, so the string is the binary index. Which outcome is most likely, and how often?",
          explain: "The exact probabilities are 00: 0.04, 01: 0.16, 10: 0.64, 11: 0.16, the squares of (1, 2, 4, 2)/5, so about 655 of 1,024 shots read 10 (index 2, the entry 4). Two CNOTs and three rotations load four numbers; the measurement gives back only one index per shot, sampled with probability xᵢ²/‖x‖². QuantumAtlas simulation.",
        }),
        p("The three-qubit tree for (1, 3, 2, 2, 4, 1, 1, 2) needs one uniformly controlled rotation with one control (2 CNOTs) and one with two controls (4 CNOTs). For the two-control stage the Gray code 00, 01, 11, 10 tells you which control fires each CNOT: q1, then q2, then q1, then q2. The mixed angles are θ = (1.69329, −0.19926, 0.66291, 0.34116), from the four bottom angles and the matrix M with entries ±¼."),
        circuit({
          title: "Amplitude-encode (1, 3, 2, 2, 4, 1, 1, 2)/√40 with a rotation tree",
          n: 3,
          cols: [
            [g.RY(2, TOP3), g.RY(1, (MID0 + MID1) / 2)],
            [g.CX(2, 1)],
            [g.RY(1, (MID0 - MID1) / 2)],
            [g.CX(2, 1)],
            [g.RY(0, T0)],
            [g.CX(1, 0)],
            [g.RY(0, T1)],
            [g.CX(2, 0)],
            [g.RY(0, T2)],
            [g.CX(1, 0)],
            [g.RY(0, T3)],
            [g.CX(2, 0)],
          ],
          shots: 1024,
          predict: "Seven RY rotations and six CNOTs, with q2 deciding the first split. The target probabilities are xᵢ²/40 for i = 0 to 7. Results print q2 q1 q0, so the string is the index in binary. Which string should appear most, and which three should be rare?",
          explain: "The exact probabilities are 000: 0.025, 001: 0.225, 010: 0.1, 011: 0.1, 100: 0.4, 101: 0.025, 110: 0.025, 111: 0.1. String 100 (the entry 4) appears in about 410 of 1,024 shots, and 000, 101 and 110 (the entries 1) in about 26 each. The gate count, 2ⁿ − 1 rotations and 2ⁿ − 2 CNOTs for n = 3, is what grows like N. QuantumAtlas simulation.",
        }),
        callout("When the CNOTs disappear", "A tempting first example, (1, 2, 2, 4)/5, needs no CNOT at all. It equals (1, 2)/√5 ⊗ (1, 2)/√5, a product state, so both bottom angles are the same, β₁ = 0, and the two CNOTs cancel. Two RY(2.21430) gates, one per qubit, give probabilities 0.04, 0.16, 0.16, 0.64. Entanglement in the target is what forces CNOTs, and an arbitrary vector is almost always entangled across its index bits."),
      ],
    },
    {
      id: "cnot-counts",
      heading: "How many CNOTs does a general state need?",
      blocks: [
        p("The rotation tree is simple but not the cheapest. Several papers have pushed the CNOT count for an arbitrary n-qubit state towards the parameter-counting bound of about ½·2ⁿ. The numbers below are from the papers I opened; the lower-bound column is the parameter count from the first section."),
        table(
          ["n (qubits)", "Möttönen et al., from |0⟩ (half of 2ⁿ⁺² − 4n − 4)", "Earlier best quoted by Plesch and Brukner", "Plesch and Brukner", "Parameter lower bound"],
          [
            ["4", "22", "11", "9", "6"],
            ["5", "52", "26", "26", "13"],
            ["6", "114", "57", "46", "29"],
            ["10", "2,026", "about 1,024 (leading order 2ⁿ)", "below 981 (23/24 · 2ⁿ, even n)", "507"],
            ["20", "2,097,110", "about 1,048,576", "below 1,004,886", "524,278"],
          ],
          "CNOT counts for preparing an arbitrary n-qubit state from |0…0⟩. The Plesch–Brukner figures for n = 4, 5 and 6 and the earlier-best figures are as stated in their paper; the n = 10 and 20 rows are the leading-order formulas evaluated in NumPy. For odd n Plesch and Brukner give 115/96 · 2ⁿ instead.",
        ),
        p("Plesch and Brukner’s abstract summarises the gain: the CNOT count falls from 2ⁿ to 23/24 · 2ⁿ in leading order for an even number of qubits, the depth roughly halves, and for four qubits the circuit drops from 11 CNOTs and depth 11 to 9 CNOTs and depth 5. Their construction splits the qubits into two halves, prepares the Schmidt coefficients first and then applies general unitaries to each half, which is why even and odd n behave differently."),
        p("Every row grows like 2ⁿ = N. Better constructions change the constant, from about 2 towards ½, but none can beat the parameter count for arbitrary data: a million amplitudes cost at least about half a million CNOTs per copy."),
      ],
    },
    {
      id: "structured",
      heading: "When loading is cheap: data with a formula",
      blocks: [
        p("The order-N bound assumed nothing about the data. Grover and Rudolph’s paper is about the opposite case: a probability density p(x) whose integral over any interval can be computed efficiently by a classical algorithm. Then the ratio f(i) for every region can be computed on the fly, inside the quantum computer, by reversible arithmetic on the region’s index, instead of being looked up in a table of 2ᵏ stored angles."),
        p("Their procedure adds one qubit per stage, so n stages produce 2ⁿ points. At each stage the circuit computes θᵢ = arccos √f(i) into an ancilla register, uses those bits to control a rotation of the new qubit, and then uncomputes the ancilla. Their paper puts the efficiency plainly: if that evolution is possible, it is efficient. It also says, just as plainly, that the authors have not solved the general problem of when such a state can be created efficiently."),
        example(
          "A standard normal distribution on 8 points (illustration)",
          "Cut the interval [−4, 4] into 8 bins of width 1 and use the normal cumulative distribution Φ to get each bin’s probability. After renormalising to the interval, the bins carry 0.00132, 0.02140, 0.13591, 0.34137, 0.34137, 0.13591, 0.02140, 0.00132.",
          "Stage 1 (top split at 0): by symmetry f = 0.5, θ = arccos √0.5 = π/4, so the first qubit gets RY(π/2).",
          "Stage 2: in the left region [−4, 0], the share of [−4, −2] is f = (Φ(−2) − Φ(−4))/(Φ(0) − Φ(−4)) = 0.04544, so θ = 1.35598; in the right region [0, 4], f = 0.95456 and θ = 0.21481.",
          "Stage 3: the four ratios are 0.05802, 0.28477, 0.71523 and 0.94198.",
          "Every ratio is a formula in the region’s endpoints, so coherent arithmetic for Φ costs a number of gates set by the precision and n, not by the 2ⁿ bins. These values are my NumPy calculation with math.erf, not the paper’s.",
        ),
        p("Product vectors such as (1, 2, 2, 4)/5 and the uniform vector, where every ratio is one half, are the simplest structured cases: one rotation per qubit and no CNOTs."),
        callout("Cheap for quantum often means cheap for classical", "A distribution whose interval probabilities are quick to compute is also quick to sample classically, by walking down the same tree with the same ratios. The fine-print section returns to this with numbers."),
      ],
    },
    {
      id: "qram-definition",
      heading: "What a QRAM is supposed to do",
      blocks: [
        p("Giovannetti, Lloyd and Maccone defined a quantum random access memory as a device that uses n qubits to address any quantum superposition of N = 2ⁿ memory cells. Their equation is short: an address register in superposition goes in, and the address register comes out correlated with a data register holding the content of each addressed cell."),
        math([
          "Σⱼ ψⱼ |j⟩_address |0⟩_data   →   Σⱼ ψⱼ |j⟩_address |Dⱼ⟩_data",
          "classical data, b bits per cell:   Σᵢ |i⟩|0…0⟩ → Σᵢ |i⟩|xᵢ⟩   (one query)",
          "QROM in Babbush et al.:   Σ_ℓ α_ℓ |ℓ⟩|0⟩ → Σ_ℓ α_ℓ |ℓ⟩|d_ℓ⟩   for a list d of L words",
        ], "The QRAM map from Giovannetti, Lloyd and Maccone, and the same map as Babbush et al. define it for a read-only classical table."),
        p("Notice what this map is not. It does not produce the amplitude-encoded state |x⟩; it produces an entangled state in which every address carries its own copy of xᵢ in binary. That is basis encoding in superposition, which is what oracles such as the PREPARE step of the qubitization lesson consume. Jaques and Rattew’s survey describes QRAM as access to classical or quantum data using addresses that are quantum states."),
        h3("From QRAM queries to amplitude encoding"),
        p("Amplitude encoding can be built from QRAM queries plus the rotation tree. Store the tree of partial sums, one memory per level. At stage k, query level k with the first k − 1 qubits as the address, which writes the needed angle into an ancilla register; rotate the next qubit controlled by that register; query again to erase the angle. Each stage costs two queries and a controlled rotation, so the whole state costs 2n queries."),
        example(
          "Stage 2 for x = (1, 3, 2, 2, 4, 1, 1, 2), as QRAM queries",
          "After stage 1, the top qubit is √0.45|0⟩ + √0.55|1⟩, a superposition of two addresses.",
          "The level-2 memory stores the angle for each address: cell 0 holds 2 arccos √(10/18) = 1.45946, cell 1 holds 2 arccos √(17/22) = 0.99386.",
          "One query gives √0.45|0⟩|1.45946⟩ + √0.55|1⟩|0.99386⟩, with the angles written in binary in the data register.",
          "A rotation of the second qubit controlled by the bits of the data register applies the right angle in each branch; a second query erases the data register. The state now holds the four level-2 weights 10/40, 8/40, 17/40, 5/40, which are 0.25, 0.2, 0.425 and 0.125.",
        ),
        p("Aaronson’s article states the condition behind this construction directly: loading |b⟩ quickly needs either a vector that is relatively uniform, with no few entries vastly larger than the rest, or a quantum RAM that stores partial sums of the squared entries, or pointers to the large entries, rather than just the entries themselves. Tang’s paper names the same tree structure, a binary search tree per row, as the data structure Kerenidis and Prakash use to prepare arbitrary quantum states."),
      ],
    },
    {
      id: "bucket-brigade",
      heading: "Routing in a tree: fanout versus bucket brigade",
      blocks: [
        p("Picture the memory as a binary tree: N cells at the leaves and a router at each of the N − 1 internal nodes. A query travels from the root to one leaf, turning according to one address bit per level. The two designs below differ in which routers become entangled with the address."),
        p("In the conventional fanout design, each address bit controls every switch on its level. Giovannetti, Lloyd and Maccone point out that an exponential number of switches is activated per call, entangling a superposed address with O(N) switches. If one gate out of the N decoheres, they note, the average fidelity halves, so the design needs costly error correction whenever the error rate exceeds 2⁻ⁿ."),
        p("The bucket-brigade design replaces each switch with a three-level element whose states they call wait, left and right. All routers start in wait. Address qubits are sent into the tree one after another. A router in wait absorbs the first qubit that reaches it and becomes left or right according to its value; later qubits are routed past it. After n address qubits, exactly one path of n routers is set. A bus qubit then follows that path to the leaf, picks up the data, returns, and the routers are reset by running the steps in reverse."),
        example(
          "A bucket-brigade query for address 101 in an 8-cell memory (my walk-through of the scheme)",
          "The tree has 7 routers on 3 levels. All start in wait.",
          "First address bit, 1: it reaches the root, which is in wait, so the root becomes right.",
          "Second bit, 0: the root sends it right; the right child is in wait, so it becomes left.",
          "Third bit, 1: it goes right at the root, left at the second router, and sets the third-level router it reaches to right.",
          "The bus follows right, left, right to cell 5 (binary 101), copies its bit, and comes back. Three routers took part; the other four stayed in wait throughout.",
          "With the address in superposition, each branch sets its own path. Giovannetti, Lloyd and Maccone say only log N trits take part in a call, and r superposed addresses entangle O(r log N).",
        ),
        table(
          ["Memory cells N", "Routers in the tree (N − 1)", "Routers on one query path (log₂ N)", "Switches entangled with the address, fanout"],
          [
            ["8", "7", "3", "7"],
            ["1,024", "1,023", "10", "1,023"],
            ["2²⁰ = 1,048,576", "1,048,575", "20", "1,048,575"],
            ["2³⁰ ≈ 1.07 × 10⁹", "1,073,741,823", "30", "1,073,741,823"],
          ],
          "Router counts for a binary tree. The hardware is order N in both designs; what differs is how much of it each query branch touches. QuantumAtlas calculation.",
        ),
        diagram("state-growth", "The number of amplitudes doubles with each added qubit: the bars run from 2 at one qubit to 1,024 at ten, with labels for 2³⁰ and about 1.1 × 10¹⁵. For a QRAM the same doubling applies to the number of routers in the tree, while the number on one path grows only by one per added address qubit."),
        callout("Order N hardware, order log N time", "A bucket-brigade QRAM moves the order-N cost into hardware built in advance: a million cells need about a million routers. The promise is that each query then costs time and error growing like log N."),
      ],
    },
    {
      id: "noise",
      heading: "How the bucket brigade behaves under noise",
      blocks: [
        p("Giovannetti, Lloyd and Maccone’s original estimate was that if a fraction ε of the gates decohere, with ε log N < 1, the fidelity of the bucket-brigade query is on average about 1 − ε log N. Later work questioned whether routers sitting in wait could really be treated as noise-free. Hann, Lee, Girvin and Jiang dropped that assumption: in their model every router, active or not, suffers an error with probability ε at every time step."),
        p("Their abstract’s headline is that the query infidelity of the bucket brigade still scales only polylogarithmically with memory size, for arbitrary error channels, and they attribute this to the limited entanglement among the memory’s components. Their proven bound for mixed-unitary noise is below, valid when εT log N ≤ ¼, where T is the query depth, itself of order log N."),
        math([
          "1 − F ≤ 4 ε T log N        (Hann et al., Eq. 28, when ε T log N ≤ ¼)",
          "with T = O(log N):   1 − F ~ ε log² N",
          "fanout QRAM (their comparison):   1 − F ~ ε N T",
          "QROM circuit (their comparison):   1 − F ~ ε N log² N",
        ], "Scalings as stated by Hann, Lee, Girvin and Jiang. Their Table I also gives log³ N for a variant with two-level routers."),
        p("The paper leaves the constant in T = O(log N) open, so the table below picks T = log₂ N and takes ε = 10⁻⁴, the error rate used in the paper’s numerical checks. These are my illustrative numbers, plugged into the scalings above; they are not results reported by the authors."),
        table(
          ["N", "Bucket-brigade bound 4εT log₂ N", "Condition εT log₂ N ≤ ¼?", "Fanout scaling εNT"],
          [
            ["2¹⁰", "0.04", "0.01, yes", "1.02"],
            ["2²⁰", "0.16", "0.04, yes", "2,097"],
            ["2³⁰", "0.36", "0.09, yes", "3,221,225"],
          ],
          "Illustration with ε = 10⁻⁴ and T = log₂ N (my choice of constant). A fanout value above 1 means the scaling estimate has broken down and the query fidelity is essentially lost. QuantumAtlas calculation.",
        ),
        p("For 2²⁰ cells the bucket-brigade bound stays below 0.2 at ε = 10⁻⁴, while fanout would need ε below about 1/(NT) = 4.8 × 10⁻⁸, the near-unit-fidelity condition Hann and colleagues give for it. The intuition, in my words: each branch of the superposition depends only on the log N routers along its own path, so an error in a far-off router that sits in wait spoils little; the expected number of errors across the whole tree grows like N, as the paper notes, but most of them land where the query is not."),
        p("With error correction, the authors say the same bound holds with the logical error rate in place of ε and the benefits persist, though routing must itself be fault tolerant, which may temper them. And 0.16 per query is far too much for an algorithm making millions of queries: resilience slows the growth of error, it does not remove it."),
      ],
    },
    {
      id: "qrom",
      heading: "QROM and select-swap: loading with ordinary gates",
      blocks: [
        p("A fault-tolerant computer without special memory hardware can still implement the QRAM map as a circuit. Such a circuit reads a classical table that is fixed when the circuit is compiled, so it is usually called quantum read-only memory, QROM. Its cost is counted in T gates, because those are the expensive gates in error-corrected machines."),
        h3("Unary iteration: 4L − 4 T gates"),
        p("Babbush and colleagues built QROM on a technique they call unary iteration. A tree of AND operations walks through all L index values with only log L ancillas, switching on a control line exactly when the address equals ℓ. The data bits are then written by CNOTs from that line: the classical table is encoded in the presence or absence of CNOTs on the data qubits. Each AND costs 4 T gates and there are L − 1 of them, so unary iteration costs 4L − 4 T gates, and the paper notes that the T cost does not depend on the number of bits per entry."),
        p("That is linear in L per query, which matches the order-N lower bound: QROM does the full amount of work every time it is called, but in a form that error-corrected hardware can run today in principle. Babbush et al. also use it inside state preparation by alias sampling, with a T count that scales as 4L + O(log(1/ε))."),
        h3("Select-swap: trading T gates for qubits"),
        p("Low, Kliuchnikov and Schaeffer split the table into blocks of λ entries. A unary-iteration select over ⌈N/λ⌉ blocks loads a whole block, λ words of b bits, into λb ancilla qubits; a network of controlled swaps then moves the wanted word to the output, which costs T gates in proportion to λb rather than N. Their Table II gives the costs below."),
        math([
          "Select (unary iteration):   T ≤ 4N + O(log N),        qubits b + 2⌈log₂ N⌉",
          "SWAP network alone:         T ≤ 8bN + O(log N),       qubits bN + ⌈log₂ N⌉",
          "SelSwap, clean ancillas:    T ≤ 4⌈N/λ⌉ + 8bλ,         qubits bλ + 2⌈log₂ N⌉",
          "SelSwap, dirty ancillas:    T ≤ 8⌈N/λ⌉ + 32bλ,        qubits b(λ + 1) + 2⌈log₂ N⌉",
          "best λ ≈ √(N/(2b)),   giving   T ≈ 8√(2bN)",
        ], "Costs of a data-lookup oracle for N entries of b bits from Low, Kliuchnikov and Schaeffer’s Table II and Fig. 1. The last line is my minimisation of 4N/λ + 8bλ."),
        table(
          ["λ (words per block)", "T-count bound 4⌈N/λ⌉ + 8bλ", "Qubits bλ + 2⌈log₂ N⌉", "Dirty-ancilla T bound"],
          [
            ["1", "4,224", "36", "8,704"],
            ["2", "2,304", "52", "5,120"],
            ["4", "1,536", "84", "4,096"],
            ["8", "1,536", "148", "5,120"],
            ["16", "2,304", "276", "8,704"],
            ["32", "4,224", "532", "16,640"],
            ["1,024 (swap only)", "131,076", "16,404", "524,296"],
          ],
          "Select-swap costs for a table of N = 1,024 entries of b = 16 bits, from the formulas above. The continuous optimum is λ = 5.66 with T ≈ 1,448. QuantumAtlas calculation.",
        ),
        p("For this table, λ = 4 brings the T-count to 1,536, about 2.7 times fewer than the 4,092 of plain unary iteration, at the price of 84 qubits instead of the 36 that the select-only row needs. Push λ further and the swap network starts to dominate."),
        p("The same paper applies the trade-off to state preparation: an arbitrary N-dimensional state with a T-count of O(N/λ + λ log²(N/ε)), minimised at about √N up to logarithmic factors, which the abstract describes as optimal up to such factors. Counting Clifford gates, the circuit still has order N gates; only the expensive ones drop to about √N."),
        callout("QROM is not QRAM", "QROM is a circuit and costs order N operations per query; a bucket-brigade QRAM is a device that would cost order N hardware once and order log N time per query. Hann and colleagues’ comparison makes the difference visible in errors too: QROM infidelity scales like εN log² N per query unless the gates are error-corrected."),
      ],
    },
    {
      id: "fine-print",
      heading: "The fine print: passive memory and dequantization",
      blocks: [
        p("Aaronson’s article on quantum machine learning, discussed in the HHL lesson, puts the loading caveat sharply: if preparing |b⟩ takes a number of steps that grows polynomially with the dimension, the exponential speed-up vanishes in the very first step. Its footnote adds a condition on the memory itself: the quantum RAM must be passive, and must not need a separate parallel processing element for each number it stores, because with that many processors a classical parallel computer could solve the same problem in polylogarithmic time."),
        p("Jaques and Rattew turn that footnote into a survey. They separate active QRAM, which needs external control for every query, from passive QRAM, which needs none once a query starts. For active designs, including error-corrected circuit models, they argue that the control hardware could instead run a highly parallel classical algorithm, so most asymptotic advantage in quantum linear algebra disappears, with some dependence on architectural assumptions. Of passive proposals they conclude that cheap, asymptotically scalable passive QRAM is unlikely with existing proposals, while not claiming it is impossible."),
        h3("Sample-and-query access"),
        p("Tang’s 2018 paper attacks from the classical side. Her algorithm assumes the data sit in a structure that supports reading and updating an entry in O(log n) time, returning ‖v‖² in O(1) time, and sampling index i with probability vᵢ²/‖v‖² in O(log n) time. That structure is the partial-sum tree from this lesson, which Tang identifies with the one Kerenidis and Prakash use for quantum state preparation. With it, her abstract reports an ℓ²-norm sample from a rank-k approximation in time O(poly(k) log(mn)), only polynomially slower than the quantum algorithm."),
        example(
          "The same tree, used classically",
          "Take the tree for x = (1, 3, 2, 2, 4, 1, 1, 2) again: root 40, then 18 and 22, then 10, 8, 17, 5.",
          "Walk down with a random number at each node: go right with probability 22/40, then left with probability 17/22, then left with probability 16/17.",
          "The chance of reaching index 4 is 22/40 × 17/22 × 16/17 = 16/40 = 0.4, exactly the probability that measuring |x⟩ gives 4. Index 1 comes out with 18/40 × 10/18 × 9/10 = 0.225.",
          "Three lookups per sample for 8 entries, log₂ N in general: the classical walk costs what the quantum loading costs, and it reproduces the measurement statistics of |x⟩ without any qubits.",
        ),
        table(
          ["Way to use N = 2²⁰ numbers (b = 16)", "Cost per use", "Hardware"],
          [
            ["Rotation tree, real entries", "1,048,575 RY + 1,048,574 CNOT per copy", "20 qubits"],
            ["Plesch–Brukner, complex entries", "below about 1,004,886 CNOT per copy", "20 qubits"],
            ["QROM by unary iteration", "4N − 4 = 4,194,300 T per query", "about 40 qubits"],
            ["Select-swap, λ = 128", "49,152 T per query", "2,088 qubits"],
            ["Bucket-brigade QRAM", "20 routers per branch, order log N time", "1,048,575 routers, not yet built"],
            ["Classical partial-sum tree", "20 lookups per sample", "ordinary memory"],
          ],
          "One data set, six access costs, from the formulas and papers on this page. None of the sources opened here reports a working QRAM of this size. QuantumAtlas calculation.",
        ),
        callout("How to read a loading claim", "Ask three questions. How is the data loaded, and what does that cost per query? Is the memory active or passive? And if a classical algorithm had the same sampling access, how fast would it be? A speed-up that survives all three is worth taking seriously."),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          [
            "Use the parameter-counting bound k ≥ (2ⁿ⁺¹ − 2 − 2n)/4 to find the minimum CNOT count for an arbitrary 8-qubit state.",
            "2⁹ − 2 − 16 = 494, and 494/4 = 123.5, so at least 124 CNOTs. Möttönen et al.’s formula ⌈¼(2ⁿ⁺¹ − 3n − 2)⌉ gives ⌈121.5⌉ = 122, slightly weaker. Both are about ½ · 2⁸ = 128.",
          ],
          [
            "Which single rotation loads (3, 4)/5 on one qubit, and what is P(1)?",
            "RY(α) with α = 2 atan2(4, 3) = 1.85459 rad gives cos(α/2)|0⟩ + sin(α/2)|1⟩ = 0.6|0⟩ + 0.8|1⟩, so P(1) = 0.64.",
          ],
          [
            "Find the two-qubit circuit angles for x = (2, 1, 2, 4)/5, with q1 the most significant bit.",
            "P(q1 = 0) = (4 + 1)/25 = 0.2, so the top angle is 2 arccos √0.2 = 2.21430. Bottom angles: α₀ = 2 atan2(1, 2) = 0.92730 and α₁ = 2 atan2(4, 2) = 2.21430. Then β₀ = (α₀ + α₁)/2 = π/2 and β₁ = (α₀ − α₁)/2 = −0.64350. Simulating RY, RY, CX, RY, CX gives amplitudes 0.4, 0.2, 0.4, 0.8, which is x.",
          ],
          [
            "How many CNOTs does the uniform state on 5 qubits need?",
            "None. Every ratio in the tree is one half, so every angle is π/2, all uniformly controlled rotations reduce to plain RY(π/2) gates, and the CNOTs cancel. The state is a product of five |+⟩ states.",
          ],
          [
            "A bucket-brigade memory has N = 4,096 cells. How many routers does it have, and how many lie on one query path?",
            "4,095 routers (N − 1) and 12 on one path (log₂ 4,096). A fanout memory of the same size would entangle the address with all 4,095 switches.",
          ],
          [
            "Evaluate the Hann et al. bound 4εT log₂ N for N = 2¹⁶ and ε = 10⁻⁵, taking T = log₂ N as an illustration. Is the bound valid, and what does the fanout scaling εNT give?",
            "4 × 10⁻⁵ × 16 × 16 = 0.01024, so fidelity of at least about 0.99. The condition εT log₂ N = 0.00256 ≤ ¼ holds. The fanout scaling is 10⁻⁵ × 65,536 × 16 = 10.5, far above 1, so the fanout query would be ruined.",
          ],
          [
            "For a table of N = 4,096 entries of b = 8 bits, choose λ for select-swap and compare its T-count with unary iteration.",
            "λ = √(N/(2b)) = √256 = 16. Then 4⌈4,096/16⌉ + 8 × 8 × 16 = 1,024 + 1,024 = 2,048 T gates with 8 × 16 + 24 = 152 qubits. Unary iteration costs 4N − 4 = 16,380, about 8 times more.",
          ],
          [
            "In the classical tree for x = (1, 3, 2, 2, 4, 1, 1, 2), what is the probability of reaching index 6?",
            "Right at the root (22/40), right at level 2 (5/22), left at the bottom (1/5): 22/40 × 5/22 × 1/5 = 1/40 = 0.025, equal to x₆²/40.",
          ],
          [
            "Why does Aaronson insist that the QRAM store partial sums, not just the entries?",
            "The rotation tree needs, at each stage, the weight of the left half of the current block relative to the whole block. Without stored partial sums those weights must be added up from the entries, which takes order N work per stage for a skewed vector, and the speed-up is lost before the algorithm starts.",
          ],
          [
            "Why is QROM, with 4N T gates per query, still useful if it does not beat the order-N bound?",
            "It runs on standard error-corrected hardware with only about log N extra qubits, and its cost is known exactly. For algorithms that make few queries, or whose other steps cost more than N, such as the chemistry state preparation in Babbush et al., a linear-cost lookup is affordable and needs no special memory device.",
          ],
        ),
      ],
    },
  ],
  refs: [
    {
      title: "Quantum random access memory",
      url: "https://arxiv.org/pdf/0708.1879",
      publisher: "arXiv (V. Giovannetti, S. Lloyd, L. Maccone), arXiv:0708.1879, full text",
      note: "Opened 22 December 2026. Read the full text: the definition of qRAM as n qubits addressing a superposition of N memory cells and Eq. (1) mapping Σⱼ ψⱼ|j⟩ to Σⱼ ψⱼ|j⟩|Dⱼ⟩; the fanout architecture with an exponential number of switches activated per call and the address entangled with O(N) switches; the statement that one decohered gate out of N halves the average fidelity and that error correction is needed when the error rate exceeds 2⁻ⁿ; the bucket-brigade qutrits with states wait, left and right; only log N trits involved per call and O(r log N) for r superposed cells; and fidelity O(1 − ε log N) when ε log N < 1.",
    },
    {
      title: "Resilience of quantum random access memory to generic noise",
      url: "https://arxiv.org/pdf/2012.05340",
      publisher: "arXiv (C. T. Hann, G. Lee, S. M. Girvin, L. Jiang), arXiv:2012.05340v2, full text",
      note: "Opened 22 December 2026. Read the main text: the abstract’s claim that bucket-brigade infidelity scales only polylogarithmically with memory size for arbitrary error channels, attributed to limited entanglement; the model in which every router, including inactive ones, errs with probability ε per time step; the bound 1 − F ≤ 4εT log N for εT log N ≤ 1/4 (Eq. 28) with T = O(log N); Table I scalings (log² N for three-level and log³ N for two-level routers); the comparisons εNT for fanout and εN log² N for QROM; the numerical checks at ε = 10⁻⁴; and the remarks on error correction and fault-tolerant routing.",
    },
    {
      title: "Trading T gates for dirty qubits in state preparation and unitary synthesis",
      url: "https://arxiv.org/pdf/1812.00954",
      publisher: "arXiv (G. H. Low, V. Kliuchnikov, L. Schaeffer), arXiv:1812.00954, full text",
      note: "Opened 22 December 2026. Read the full text: Table II data-lookup costs (Select T ≤ 4N + O(log N) with b + 2⌈log₂ N⌉ qubits; SWAP T ≤ 8bN + O(log N) with bN + ⌈log₂ N⌉ qubits; SelSwap T ≤ 4⌈N/λ⌉ + 8bλ with bλ + 2⌈log₂ N⌉ qubits), the dirty-qubit version in Fig. 1 (T ≤ 8⌈N/λ⌉ + 32bλ with b(λ + 1) + 2⌈log₂ N⌉ qubits), b as bits per entry, and the state-preparation T-count O(N/λ + λ log²(N/ε)) minimised near √N up to logarithmic factors.",
    },
    {
      title: "Encoding electronic spectra in quantum circuits with linear T complexity",
      url: "https://arxiv.org/pdf/1805.03662",
      publisher: "arXiv (R. Babbush, C. Gidney, D. W. Berry, N. Wiebe, J. McClean, A. Paler, A. Fowler, H. Neven), arXiv:1805.03662, full text",
      note: "Opened 22 December 2026. Read Sections III and IV of the full text and the abstract page’s author list: unary iteration with T-count 4L − 4 from L − 1 AND operations of 4 T gates each, using log L ancillas; the QROM definition in Eq. (31), with data written as the presence or absence of CNOTs and a T cost independent of word length (4L T gates); and state preparation by coherent alias sampling with T count scaling as 4L + O(log(1/ε)).",
    },
    {
      title: "QRAM: A survey and critique",
      url: "https://arxiv.org/abs/2305.10310",
      publisher: "arXiv (S. Jaques, A. G. Rattew), arXiv:2305.10310v2; DOI 10.22331/q-2025-12-02-1922, abstract page",
      note: "Opened 22 December 2026. Checked the abstract only: QRAM as access to classical or quantum data with quantum-state addresses; the split into active QRAM (external control per query) and passive QRAM; the argument that for active QRAM the control hardware could run a highly parallel classical algorithm, so most asymptotic advantage in quantum linear algebra disappears, depending on architecture; and the conclusion that cheap, asymptotically scalable passive QRAM is unlikely with existing proposals.",
    },
    {
      title: "Transformation of quantum states using uniformly controlled rotations",
      url: "https://arxiv.org/pdf/quant-ph/0407010",
      publisher: "arXiv (M. Möttönen, J. J. Vartiainen, V. Bergholm, M. M. Salomaa), arXiv:quant-ph/0407010, full text",
      note: "Opened 22 December 2026. Read the full text: 2ⁿ⁺² − 4n − 4 CNOTs and 2ⁿ⁺² − 5 one-qubit rotations for a general state-to-state transformation, half as many when one state is a basis vector; the lower bounds of 2ⁿ⁺¹ − 2 rotations and ⌈¼(2ⁿ⁺¹ − 3n − 2)⌉ CNOTs; the y-rotation angles as 2 arcsin of a square root of a ratio of sums of squared magnitudes and z-rotation angles from phase differences; and the uniformly controlled rotation with 2ᵏ CNOTs and 2ᵏ rotations, angles from M with entries 2⁻ᵏ(−1)^(b·g) using the binary reflected Gray code.",
    },
    {
      title: "Quantum-state preparation with universal gate decompositions",
      url: "https://arxiv.org/pdf/1003.5760",
      publisher: "arXiv (M. Plesch, Č. Brukner), arXiv:1003.5760, full text",
      note: "Opened 22 December 2026. Read the full text: CNOT count below 23/24 · 2ⁿ for even n and 115/96 · 2ⁿ for odd n against the previous leading order 2ⁿ; 9 CNOTs and depth 5 for four qubits against 11 and 11 before, 26 for five qubits, 46 for six against 57; the parameter count 4k + 2n giving lower bounds of 6, 13 and 29 CNOTs for four, five and six qubits and ½ · 2ⁿ in leading order; and the depth lower bound 2ⁿ/n.",
    },
    {
      title: "Creating superpositions that correspond to efficiently integrable probability distributions",
      url: "https://arxiv.org/pdf/quant-ph/0208112",
      publisher: "arXiv (L. Grover, T. Rudolph), arXiv:quant-ph/0208112, full text",
      note: "Opened 22 December 2026. Read the full text: the stage-by-stage procedure that adds one qubit per stage, f(i) as the probability of the left half of region i given region i, the angle θᵢ = arccos √f(i) computed into an ancilla and uncomputed, the condition that interval probabilities be efficiently computable classically, the statement that such an evolution is clearly efficient, and the remark that the general problem of efficient state creation is not solved.",
    },
    {
      title: "Quantum machine learning algorithms: read the fine print",
      url: "https://scottaaronson.com/papers/qml.pdf",
      publisher: "Scott Aaronson (author’s copy)",
      note: "Opened 22 December 2026. Read the full text: the need to load b quickly to prepare |b⟩, possibly with a quantum RAM; the statement that if preparation takes polynomially many steps the exponential speed-up vanishes in the very first step; the condition that b be relatively uniform or that the QRAM store partial sums of squared entries or pointers to large entries; footnote 2 requiring a passive QRAM with no separate processing element per stored number; and the output caveat.",
    },
    {
      title: "A quantum-inspired classical algorithm for recommendation systems",
      url: "https://arxiv.org/pdf/1807.04271",
      publisher: "arXiv (E. Tang), arXiv:1807.04271, full text",
      note: "Opened 22 December 2026. Read the abstract and Sections 1 to 3: an ℓ²-norm sample from a rank-k approximation in time O(poly(k) log(mn)), only polynomially slower than the quantum algorithm; the sampling distribution D_x(i) = xᵢ²/‖x‖²; Lemma 3.1 (read and update in O(log n), ‖v‖² in O(1), sampling in O(log n)) and Proposition 3.2 for matrices; and the statement that this binary-tree structure is the one Kerenidis and Prakash use to prepare quantum states.",
    },
  ],
};
