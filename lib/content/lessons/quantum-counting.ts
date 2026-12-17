import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

// θ for the running example N = 16, k = 3: sin²θ = 3/16.
const TH = Math.asin(Math.sqrt(3 / 16));
// θ for N = 8, k = 3 (first widget) and N = 64, k = 1 (k = 0 section widget).
const TH8 = Math.asin(Math.sqrt(3 / 8));
const TH64 = Math.asin(1 / 8);

export const quantumCountingLesson: Lesson = {
  slug: "quantum-counting",
  level: 3,
  levelTitle: "Algorithms",
  title: "Quantum Counting",
  seoTitle: "Quantum Counting Explained: Grover Operator Eigenvalues e^(±2iθ), Phase Estimation, Full Worked Distributions for N = 16, Error Bounds and Classical Sampling",
  description:
    "How to estimate the number k of marked items among N with a quantum computer: the Grover operator as a rotation with eigenvalues e^(±2iθ) and sin²θ = k/N, its full spectrum checked for N = 8, phase estimation on it with t counting qubits, complete output distributions for N = 16 and k = 3 with t = 3 to 8, the Brassard–Høyer–Tapp and Brassard–Høyer–Mosca–Tapp error bounds, a table against classical sampling, the k = 0 case, and how the count feeds Grover search. Every number checked in NumPy.",
  intro: [
    "Grover's algorithm finds a marked item among N with about √(N/k) oracle calls, but only if you tell it k, the number of marked items, in advance. Run it with the wrong k and it can rotate straight past the answer. Quantum counting is the procedure that estimates k itself, with the same kind of square-root saving.",
    "The idea fits in one sentence: the Grover operator is a rotation by an angle 2θ that depends only on k/N, a rotation has eigenvalues e^(±2iθ), and phase estimation reads eigenvalues. Brassard, Høyer and Tapp put this together in a paper titled simply Quantum Counting; the later paper by Brassard, Høyer, Mosca and Tapp treats it as a case of amplitude estimation.",
    "This lesson works through every step with small exact numbers: the Grover spectrum for N = 8, complete output distributions for N = 16 and k = 3, the published error bounds, and classical sampling. The amplitude amplification lesson covers the rotation picture for general state preparations, and the amplitude estimation lesson uses other examples (a = 0.5, a = 0.3, and 5 marked items among 1,024); this page does not repeat them.",
  ],
  youWillLearn: [
    "Why the number of marked items matters for Grover search and for deciding whether any marked item exists.",
    "Why the Grover operator acts as a rotation by 2θ, with sin²θ = k/N, and why its relevant eigenvalues are e^(±2iθ).",
    "How phase estimation with t counting qubits turns an outcome y into the estimate k̃ = N sin²(πy/2ᵗ).",
    "The exact output distributions for N = 16, k = 3 with t = 3, 4 and 5, and how the error changes as t grows.",
    "The published error bounds, how the worked numbers sit inside them, and how the cost compares with classical sampling.",
    "Why k = 0 gives the outcome 0 with certainty, and how a sign convention in the Grover operator can flip the estimate to N − k.",
  ],
  prerequisites: [
    { slug: "quantum-phase-estimation", title: "Quantum Phase Estimation" },
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "amplitude-amplification", title: "Amplitude Amplification" },
  ],
  next: [
    { slug: "quantum-amplitude-estimation-explained", title: "Quantum Amplitude Estimation Explained" },
    { slug: "fixed-point-quantum-search", title: "Fixed-Point Quantum Search" },
    { slug: "quantum-monte-carlo-speedups", title: "Quantum Speed-Ups for Monte Carlo" },
  ],
  checkedOn: "December 16, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every matrix, eigenvalue, probability, distribution, bound and query count was checked by direct computation in NumPy 2.5.3, using full state-vector simulation of the counting circuit as well as the closed-form phase-estimation formula. Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 16 December 2026; the note on each says what was checked there.",
  sections: [
    {
      id: "why-count",
      heading: "Why anyone wants the count",
      blocks: [
        p("Take a list of N items and a test that says, for each item, whether it is marked. Let k be the number of marked items. Classically there is one sure way to learn k: run the test on all N items. With a quantum oracle for the test you can estimate k with a number of calls that grows like √N rather than N. Two reasons make that estimate worth having."),
        p("The first is Grover search itself. IBM's Fundamentals of Quantum Algorithms course recommends ⌊π/(4θ)⌋ iterations, where θ = sin⁻¹√(k/N), and its page on the number of iterations states that using the one-solution iteration count when there are actually four solutions is catastrophic. The table below shows the same effect for N = 16 and three marked items, computed exactly from the success formula sin²((2j + 1)θ)."),
        table(
          ["Grover iterations j", "P(measure a marked item), N = 16, k = 3"],
          [
            ["0", "0.1875"],
            ["1", "0.9492"],
            ["2", "0.6160"],
            ["3", "0.0000 (4.6 × 10⁻⁵)"],
            ["4", "0.6028"],
            ["5", "0.9550"],
          ],
          "Success probability after j iterations with θ = sin⁻¹√(3/16) = 0.44783 rad. QuantumAtlas calculation in NumPy.",
        ),
        p("If you wrongly believed k = 1, the recommended count for N = 16 would be ⌊π/(4 × 0.25268)⌋ = ⌊3.108⌋ = 3 iterations, and the search would succeed with probability 0.000046. One iteration, the right choice for k = 3, succeeds with probability 0.9492. The search is not robust to a wrong k, so k has to come from somewhere."),
        p("The second reason is the decision version: is k zero or not? Counting answers that too, because k = 0 produces a distinctive output, as a later section shows."),
        callout("What counting is not", "Quantum counting estimates how many marked items there are. It does not list them, and it does not tell you which ones they are. To get one marked item you still run a search; to get all of them you need roughly k separate searches."),
      ],
    },
    {
      id: "rotation",
      heading: "The Grover operator is a rotation by 2θ",
      blocks: [
        p("Write |s⟩ for the uniform superposition over all N items. Split it into its marked part and its unmarked part, each normalised: |good⟩ is the equal superposition of the k marked items and |bad⟩ the equal superposition of the N − k unmarked ones. Then |s⟩ lies in the plane spanned by these two orthogonal vectors."),
        math([
          "|s⟩ = cos θ |bad⟩ + sin θ |good⟩,      sin²θ = k/N,   0 ≤ θ ≤ π/2",
          "O = phase oracle:  O|x⟩ = −|x⟩ if x is marked, +|x⟩ otherwise",
          "D = 2|s⟩⟨s| − I   (diffusion, reflection about |s⟩)",
          "G = D · O         (one Grover iteration)",
        ], "Definitions used throughout. sin²θ is the probability that measuring |s⟩ gives a marked item."),
        p("O reflects the plane about |bad⟩, flipping the sign of the |good⟩ component. D reflects it about |s⟩. Two reflections about lines at angle θ to each other make a rotation by 2θ. IBM's Grover analysis page derives the same 2 × 2 matrix, using A₀ and A₁ for the sets of non-solutions and solutions, and states that G rotates the state by 2θ within the space they span."),
        math([
          "G restricted to the plane  =  [ cos 2θ   −sin 2θ ]",
          "                              [ sin 2θ    cos 2θ ]",
          "G^j |s⟩ = cos((2j+1)θ) |bad⟩ + sin((2j+1)θ) |good⟩",
        ]),
        diagram("grover-geometry", "The plane spanned by the non-solution vector and the solution vector. The start state |s⟩ sits at angle θ above the non-solution axis; the oracle reflects it below, the diffusion reflects it back above, and one iteration ends at 3θ, a net turn of 2θ. The drawing uses a single solution and exaggerates θ."),
        example(
          "The 2 × 2 block for N = 8 with one, two and three marked items",
          "k = 1: sin²θ = 1/8, θ = 0.36137 rad = 20.705°, 2θ = 41.410°. The block is [[0.75, −0.66144], [0.66144, 0.75]]. Check: cos 2θ = 1 − 2 sin²θ = 1 − 2/8 = 0.75.",
          "k = 2: sin²θ = 2/8 = 1/4, θ = 30° exactly, 2θ = 60°. The block is [[0.5, −0.86603], [0.86603, 0.5]], since cos 60° = 0.5 and sin 60° = √3/2.",
          "k = 3: sin²θ = 3/8, θ = 37.761°, 2θ = 75.522°. cos 2θ = 1 − 6/8 = 0.25 and sin 2θ = √(1 − 0.0625) = 0.96825.",
          "I built each G as an 8 × 8 matrix (marked items {5}, {1, 6} and {0, 3, 6}) and projected it onto |bad⟩ and |good⟩. The blocks match to five decimals and depend only on how many items are marked.",
                  ),
        p("Notice the key fact for counting: the rotation angle 2θ is a function of k/N alone. Measure the angle and you have measured k. Since 2θ is the phase of an eigenvalue, the tool for measuring it is phase estimation."),
        circuit({
          title: "One Grover iteration on a one-qubit stand-in (N = 8, k = 3)",
          n: 1,
          cols: [[g.RY(0, 2 * TH8)], [g.Z(0)], [g.RY(0, -2 * TH8)], [g.Z(0)], [g.RY(0, 2 * TH8)]],
          shots: 1024,
          predict: "The qubit's |1⟩ stands for |good⟩ and |0⟩ for |bad⟩. RY(2θ) with θ = 0.65906 rad (37.761°) prepares cos θ|0⟩ + sin θ|1⟩, so P(1) = 3/8 = 0.375, like picking one of 8 items with 3 marked. Then Z (the oracle, which flips the sign of |good⟩), RY(−2θ), Z (the reflection about |0⟩) and RY(2θ) make one Grover iteration. What is P(1) at the end?",
          explain: "P(1) = 27/32 = 0.84375 = sin²(3θ), the same value the full 8 × 8 Grover operator gives for three marked items. The four gates after the preparation multiply to exactly RY(4θ), which turns the state vector by 2θ in the real plane, because RY(φ) turns it by φ/2. This circuit reproduces the 2 × 2 block of the real Grover operator, not its oracle. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "spectrum",
      heading: "Eigenvalues e^(±2iθ), and the rest of the spectrum",
      blocks: [
        p("A real 2 × 2 rotation by angle 2θ has two complex eigenvectors and eigenvalues on the unit circle at ±2θ. Brassard, Høyer, Mosca and Tapp state this as λ± = e^(±i2θₐ), with sin²(θₐ) = a, where a is the success probability of the starting state; for counting, a = k/N."),
        math([
          "|ψ+⟩ = (|bad⟩ − i|good⟩)/√2,     G|ψ+⟩ = e^(+2iθ)|ψ+⟩",
          "|ψ−⟩ = (|bad⟩ + i|good⟩)/√2,     G|ψ−⟩ = e^(−2iθ)|ψ−⟩",
          "|s⟩ = (e^(iθ)|ψ+⟩ + e^(−iθ)|ψ−⟩)/√2",
          "|⟨ψ+|s⟩|² = |⟨ψ−|s⟩|² = 1/2",
        ], "The eigenvectors in the (|bad⟩, |good⟩) basis. The decomposition of |s⟩ was checked numerically for N = 16, k = 3."),
        p("The last line matters most. The starting state is not an eigenvector, but it is an equal-weight mixture of the two eigenvectors whose phases are +2θ and −2θ. Phase estimation fed with |s⟩ therefore returns an estimate of +2θ half the time and of −2θ, which is the same as 2π − 2θ, the other half. Both give the same k, as the readout formula below shows."),
        h3("The full N × N spectrum"),
        p("G acts on all N dimensions, not just the plane. Outside the plane it is simple. A vector made only of marked items and orthogonal to |good⟩ is flipped by O and, being orthogonal to |s⟩, flipped again by D, so G leaves it alone: eigenvalue +1. A vector made only of unmarked items and orthogonal to |bad⟩ is untouched by O and flipped by D: eigenvalue −1. There are k − 1 independent vectors of the first kind and N − k − 1 of the second."),
        table(
          ["N = 8", "θ", "Eigenvalues from the plane", "+1 (count)", "−1 (count)", "trace(G)"],
          [
            ["k = 1", "20.705°", "e^(±0.72273i), angle ±41.41°", "0", "6", "−4.5"],
            ["k = 2", "30°", "e^(±iπ/3), angle ±60°", "1", "5", "−3.0"],
            ["k = 3", "37.761°", "e^(±1.31812i), angle ±75.52°", "2", "4", "−1.5"],
          ],
          "Full spectra of the 8 × 8 Grover operator, from numpy.linalg.eigvals. The trace matches 2cos 2θ + (k − 1) − (N − k − 1) in every row. QuantumAtlas calculation.",
        ),
        p("The extra +1 and −1 eigenvectors are orthogonal to the plane, so |s⟩ has zero overlap with them. They never contribute to the counting measurement. That is why the analysis can stay inside the two-dimensional picture, and why a simple one-qubit stand-in, used in the widgets below, gives the same statistics as the full operator."),
        callout("Sign conventions can flip your answer", "Brassard, Høyer, Mosca and Tapp define Q = −A S₀ A⁻¹ S_χ, with S₀ flipping the sign of |0⟩. The Qiskit grover_operator page writes Q = A S₀ A† S_f with S₀ = 2|0⟩⟨0| − I and says that by default it builds the negative of that reflection, a global phase that does not matter for search. Both written forms equal D · O, which I checked for N = 8. For counting the sign does matter: once G is controlled, an overall −1 becomes a relative phase of π and every eigenphase shifts by half a turn. For N = 16, k = 3, t = 4 the most likely outcome moves from y = 2 to y = 6, and the naive estimate from 2.3431 to 13.6569 = N − 2.3431."),
      ],
    },
    {
      id: "circuit",
      heading: "Phase estimation on the Grover operator",
      blocks: [
        p("The counting circuit is ordinary phase estimation with U = G and with |s⟩ in place of an eigenvector. Use t counting qubits and write M = 2ᵗ. The steps follow the phase-estimation procedure in IBM's course, which writes an eigenvalue as e^(2πiφ) (the course uses θ for that fraction; here θ is already taken, so the fraction is called φ)."),
        ol(
          "Prepare the work register in |s⟩ with Hadamards (N = 2ⁿ items need n qubits) and put each counting qubit in |+⟩.",
          "Counting qubit j, for j = 0 to t − 1, controls G raised to the power 2ʲ. Together these apply G^x to the work register, where x is the integer held in the counting register.",
          "Apply the inverse quantum Fourier transform to the counting register and measure it, getting an integer y from 0 to M − 1.",
          "Convert: θ̃ = πy/M, and k̃ = N sin²(πy/M).",
        ),
        diagram("qpe-circuit", "The general phase-estimation circuit: counting qubits in |0⟩ go through Hadamards, control successive powers of U on a target register, pass through an inverse QFT and are read out as the bits of the phase. For counting, U is the Grover operator G and the target register holds |s⟩, an equal mix of the two eigenvectors with phases ±2θ."),
        math([
          "eigenphase as a fraction of a turn:   φ+ = 2θ/(2π) = θ/π,    φ− = 1 − θ/π",
          "state before the inverse QFT:   (1/√M) Σₓ |x⟩ ⊗ G^x|s⟩",
          "P(y) = ½ F(y; θ/π) + ½ F(y; 1 − θ/π)",
          "F(y; φ) = |Σₓ e^(2πix(φ − y/M))|² / M² = sin²(πM(φ − y/M)) / (M² sin²(π(φ − y/M)))",
          "estimate:   k̃ = N sin²(πy/M),   and y and M − y give the same k̃",
        ], "The output distribution. F is the usual phase-estimation peak; the two halves come from the two eigenvectors in |s⟩."),
        p("Why does the conversion use πy/M? An outcome y estimates the phase φ as y/M. The phase φ+ = θ/π, so θ ≈ πy/M. If instead y came from the other eigenvector, y/M estimates 1 − θ/π, and sin²(π − θ) = sin²θ gives the same k. This symmetry is why the distributions below come in mirror pairs."),
        p("Counting the cost: the controlled powers use 1 + 2 + 4 + … + 2^(t−1) = M − 1 applications of controlled-G, which is the 2^m − 1 copies of controlled-U that IBM's phase-estimation page gives for m control qubits. Each G contains one oracle call. Brassard, Høyer, Mosca and Tapp count their version as using exactly M evaluations of the oracle; Brassard, Høyer and Tapp's Count(F, P) performs exactly P Grover iterations. The bookkeeping differs by one between write-ups; the scaling does not."),
        callout("I checked two ways", "For N = 16, k = 3, I computed P(y) by full state-vector simulation of Σ |x⟩ ⊗ G^x|s⟩ followed by an inverse QFT, and from the closed form. They agree to machine precision for t = 3, 4 and 5."),
        p("The widget below runs the counting register for N = 16, k = 3 with t = 3. A single target qubit stands in for the 4-qubit work register, using U = RZ(4θ) = diag(e^(−2iθ), e^(2iθ)), which has exactly the eigenvalues of G on the plane, and prepares the target in |+⟩, which, like |s⟩, has weight ½ on each eigenvector. Each controlled-RZ(λ) is built from CP(λ) plus RZ(−λ/2) on the control, an identity I checked up to global phase."),
        circuit({
          title: "Counting register for N = 16, k = 3 with t = 3 (single-qubit stand-in for G)",
          n: 4,
          cols: [
            [g.H(0), g.H(1), g.H(2), g.H(3)],
            [g.CP(0, 3, 4 * TH)],
            [g.CP(1, 3, 8 * TH)],
            [g.CP(2, 3, 16 * TH)],
            [g.RZ(0, -2 * TH), g.RZ(1, -4 * TH), g.RZ(2, -8 * TH)],
            [g.SWAP(0, 2)],
            [g.H(0)],
            [g.CP(0, 1, -Math.PI / 2)],
            [g.H(1)],
            [g.CP(0, 2, -Math.PI / 4)],
            [g.CP(1, 2, -Math.PI / 2)],
            [g.H(2)],
          ],
          measure: [0, 1, 2],
          shots: 1024,
          predict: "q0, q1, q2 are the counting qubits (q0 is the least significant bit of y) and q3 stands in for the work register. Results are shown with q0 as the rightmost bit, so the string reads q2 q1 q0 = y in binary. The true phase θ/π = 0.14255 times M = 8 is 1.14, between grid points 1 and 2. Which outcomes dominate?",
          explain: "Outcomes 001 (y = 1) and 111 (y = 7) each have probability 0.4714. The next are 000 at 0.0152 and 010 and 110 at 0.0146 each; 011 and 101 have 0.0046 each and 100 has 0.0035. This is exactly the distribution of the real 16-item counting circuit with three counting qubits. Both y = 1 and y = 7 give k̃ = 16 sin²(π/8) = 2.3431. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "worked",
      heading: "Worked example: N = 16, k = 3 with three, four and five counting qubits",
      blocks: [
        p("Fix the example: 16 items, with items 2, 9 and 13 marked. Then sin²θ = 3/16, θ = 0.44783 rad = 25.659°, the rotation angle is 2θ = 51.318°, and the eigenvalue is e^(2iθ) = 0.625 + 0.78062i. The fraction of a turn is φ+ = θ/π = 0.14255. I confirmed with numpy.linalg.eigvals that the 16 × 16 operator has eigenphases ±0.14255 of a turn, two at 0, and twelve at one half."),
        example(
          "t = 3 counting qubits (M = 8, 7 controlled-G calls)",
          "Mφ+ = 8 × 0.14255 = 1.1404, so the phase sits 14% of the way from grid point 1 to grid point 2.",
          "The distribution, from y = 0 to 7: 0.0152, 0.4714, 0.0146, 0.0046, 0.0035, 0.0046, 0.0146, 0.4714.",
          "The possible estimates are only N sin²(πy/8) = 0, 2.3431, 8, 13.6569 and 16. Grouping mirror pairs: k̃ = 2.3431 with probability 0.9429, k̃ = 0 with 0.0152, k̃ = 8 with 0.0292, k̃ = 13.6569 with 0.0093, k̃ = 16 with 0.0035.",
          "So 94% of runs report 2.34. The true value 3 is not on this grid at all; the nearest grid value below it is what you get.",
        ),
        example(
          "t = 4 counting qubits (M = 16, 15 controlled-G calls)",
          "Mφ+ = 2.2808. The grid of estimates for y = 0 to 8 is 0, 0.6090, 2.3431, 4.9385, 8, 11.0615, 13.6569, 15.3910, 16.",
          "Probabilities for y = 0 to 8: 0.0124, 0.0220, 0.3855, 0.0603, 0.0119, 0.0057, 0.0038, 0.0031, 0.0029; y = 9 to 15 mirror y = 7 down to 1.",
          "Grouped: k̃ = 2.3431 with 0.7711, k̃ = 4.9385 with 0.1207, k̃ = 0.6090 with 0.0441, k̃ = 0 with 0.0124, and the rest spread thinly.",
          "The grid is finer, but 3 still falls between 2.34 and 4.94, and the probability splits between them in the ratio set by how close Mφ+ = 2.28 is to 2 versus 3.",
        ),
        example(
          "t = 5 counting qubits (M = 32, 31 controlled-G calls)",
          "Mφ+ = 4.5616, now between y = 4 and y = 5, slightly nearer 5.",
          "P(y = 5) = P(y = 27) = 0.2547 and P(y = 4) = P(y = 28) = 0.1557. Neighbours y = 6 and 3 have 0.0244 and 0.0212 on each side.",
          "Estimates: y = 5 gives 16 sin²(5π/32) = 3.5554, y = 4 gives 2.3431, y = 6 gives 4.9385, y = 3 gives 1.3482.",
          "Grouped: k̃ = 3.5554 with 0.5094, k̃ = 2.3431 with 0.3114, k̃ = 4.9385 with 0.0487, k̃ = 1.3482 with 0.0424. The two grid values on either side of 3 carry 82% of the probability between them.",
        ),
        p("Three points come out of these numbers. The grid is uniform in the angle πy/M, not in k. The answer is exact only when k lands on the grid. And adding a counting qubit does not always raise the chance of landing within one unit of the truth: that chance is 0.9429 at t = 3, 0.7711 at t = 4 and 0.8208 at t = 5, because what matters is where Mφ+ falls relative to the grid, not just how fine the grid is."),
      ],
    },
    {
      id: "accuracy",
      heading: "How the error shrinks, and what the papers guarantee",
      blocks: [
        p("Push the same example to t = 8. The last two columns compare the computed distribution with the error bound of Brassard, Høyer, Mosca and Tapp, given below."),
        table(
          ["t", "Controlled-G calls (M − 1)", "Most likely k̃ (probability)", "P(round(k̃) = 3)", "Mean |k̃ − 3|", "Bound (c = 1)", "P(within bound)"],
          [
            ["3", "7", "2.3431 (0.9429)", "0", "0.9549", "7.3722", "0.9872"],
            ["4", "15", "2.3431 (0.7711)", "0", "1.2877", "3.0693", "0.9482"],
            ["5", "31", "3.5554 (0.5094)", "0", "1.1044", "1.3804", "0.8208"],
            ["6", "63", "2.9249 (0.9511)", "0.9511", "0.1406", "0.6517", "0.9700"],
            ["7", "127", "2.9249 (0.8157)", "0.9348", "0.2027", "0.3162", "0.9029"],
            ["8", "255", "2.9249 (0.4172)", "0.9333", "0.2067", "0.1557", "0.8107"],
          ],
          "N = 16, k = 3. For t = 7 and 8 the probability of 2.9249 is shared with nearby grid values that also round to 3. QuantumAtlas calculation in NumPy.",
        ),
        p("At t = 6 the grid finally contains a point, 16 sin²(9π/64) = 2.9249, close enough to 3 that rounding recovers the exact count 95% of the time. That costs 63 controlled-G calls, four times N; for 16 items, testing every item is plainly better. The example is chosen to be checkable by hand, not to show an advantage, which appears only for large N."),
        h3("The bound of Brassard, Høyer and Tapp"),
        p("The original quantum counting paper (Theorem 5 of the arXiv version) analyses Count(F, P), which uses exactly P Grover iterations. Assuming the number of solutions t satisfies t ≤ N/2 and P ≥ 4, it proves that the output t̃ satisfies |t − t̃| < (2π/P)√(tN) + (π²/P²)N with probability at least 8/π² ≈ 0.81. The paper writes t for the count; on this page that is k, and P plays the role of M."),
        p("A corollary in the same paper fixes P = c√N and gets |t − t̃| < (2π/c)√t + π²/c², using exactly c√N evaluations. For a feel of the numbers, take N = 2²⁰ (so √N = 1,024) and c = 8, that is 8,192 evaluations: the bound is 8.0 when t = 100 and 78.7 when t = 10,000. The absolute error grows like √t, so the relative error falls as t grows."),
        h3("The bound of Brassard, Høyer, Mosca and Tapp"),
        p("The amplitude amplification and estimation paper states the counting result as Theorem 13. Count(f, M) outputs an estimate t′ with |t′ − t| ≤ 2πc√(t(N − t))/M + π²c²N/M² with probability at least 8/π² when the integer c equals 1, and with probability greater than 1 − 1/(2(c − 1)) when c ≥ 2. (The paper uses k for this integer; I call it c to keep k for the count.) It adds that if t = 0 the output is exactly 0 with certainty, and if t = N and M is even the output is exactly N."),
        math([
          "|k̃ − k| ≤ 2π√(k(N − k))/M + π²N/M²        with probability ≥ 8/π² ≈ 0.8106",
          "N = 16, k = 3, M = 32:   2π√39/32 + π²·16/1024 = 1.2262 + 0.1542 = 1.3804",
        ], "Theorem 13 with c = 1, and the value for the worked example at t = 5."),
        p("The worked example respects every guarantee. The bound is met with probability 0.9872, 0.9482 and 0.8208 at t = 3, 4 and 5, and 0.9700, 0.9029 and 0.8107 at t = 6, 7 and 8, all at least 0.8106. With c = 2 the bound at t = 5 widens to 3.0693, the guaranteed probability drops to only 0.5, and the actual probability of landing inside is 0.9463. The guarantee is a worst case over all k; a given k usually does better."),
        callout("Why two terms?", "The first term, about 2π√(kN)/M, is the angle resolution 1/M turned into a count: dk/dθ = 2N sin θ cos θ = 2√(k(N − k)), times an angle error of π/M. The second term, about π²N/M², is the curvature correction and only matters when M is small compared with √N. To get an absolute error of order √k you need M of order √N, which is the square-root saving."),
      ],
    },
    {
      id: "classical",
      heading: "Against classical sampling",
      blocks: [
        p("A classical algorithm with random access can estimate k by sampling: pick n items uniformly at random, test each, and report N times the fraction marked. With p = k/N, the fraction has standard deviation √(p(1 − p)/n). To get a relative error ε, meaning |k̃ − k| ≤ εk, with confidence level set by a normal quantile z, you need about n = z²(1 − p)/(pε²) samples. The cost grows as 1/ε² and as 1/p."),
        p("To compare fairly with the quantum guarantee of 8/π² ≈ 0.8106, I used z = 1.3106, the two-sided normal quantile with 81.0% coverage. For the quantum side I solved for the smallest M at which the Theorem 13 bound with c = 1 is at most εk, then rounded up to a power of two to get the number of counting qubits."),
        table(
          ["N", "k", "ε", "Classical samples n (81% conf.)", "Quantum M needed by the bound", "Counting qubits t (M = 2ᵗ)"],
          [
            ["2²⁰ ≈ 1.05 × 10⁶", "1,000", "0.1", "179,939", "2,084", "12 (4,096)"],
            ["2²⁰", "1,000", "0.01", "17,993,923", "20,388", "15 (32,768)"],
            ["2³⁰ ≈ 1.07 × 10⁹", "10,000", "0.1", "18,443,195", "21,092", "15 (32,768)"],
            ["2³⁰", "10,000", "0.01", "1,844,319,476", "206,400", "18 (262,144)"],
            ["2⁴⁰ ≈ 1.10 × 10¹²", "1,000,000", "0.1", "188,859,901", "67,492", "17 (131,072)"],
            ["2⁴⁰", "1,000,000", "0.01", "18,885,990,149", "660,483", "20 (1,048,576)"],
          ],
          "Classical sampling cost from the normal approximation; quantum cost from the worst-case bound of Theorem 13 in Brassard, Høyer, Mosca and Tapp. QuantumAtlas calculation in NumPy.",
        ),
        p("Reading the table: cutting ε by ten multiplies the classical column by a hundred and the quantum column by about ten. The quantum M tracks about 2π√(N/k)/ε; for example 2π × 3,238 = 20,345 against the exact 20,388 in the second row. In the second and fourth rows the classical sample count exceeds N itself (17,993,923 against 1,048,576, and 1.84 × 10⁹ against 1.07 × 10⁹), so a classical algorithm would simply test every item and get k exactly."),
        p("Brassard, Høyer, Mosca and Tapp also give the asymptotic picture. Their Theorem 15 estimates k to relative error ε with probability at least 2/3 using an expected Θ((1/ε)√(N/k)) oracle evaluations, which they describe as optimal for fixed ε but not in general, and they give a refined algorithm with an optimal cost. Their Theorem 17 finds k exactly with probability at least 2/3 using an expected Θ(√((k + 1)(N − k + 1))) evaluations. The earlier Brassard–Høyer–Tapp paper gives an exact counting algorithm that is correct with probability at least 3/4 using an expected Θ(√(kN)) evaluations and, citing a lower bound by Beals and coauthors, calls it optimal. Classical exact counting needs N tests in the worst case."),
        callout("Where the comparison is honest and where it is not", "The quantum column counts calls to a coherent, controllable oracle inside one long circuit; the classical column counts independent tests that can run in parallel. It compares queries, not wall-clock time."),
      ],
    },
    {
      id: "k-zero",
      heading: "Is anything marked at all? k = 0 against k ≥ 1",
      blocks: [
        p("When nothing is marked the oracle does nothing, so G = D, and D leaves |s⟩ alone because it is the reflection about |s⟩. The start state is then an eigenvector of G with eigenvalue +1, phase 0. Every controlled power of G acts as the identity, the counting register stays in its uniform superposition, and the inverse QFT sends that to |00…0⟩. The outcome is y = 0 with certainty. Brassard, Høyer, Mosca and Tapp state this in Theorem 13: if t = 0, the estimate is 0 with certainty."),
        p("Read in reverse, that gives a one-sided test. Any outcome y ≠ 0 proves that k ≥ 1, on an ideal device. The outcome y = 0 proves nothing by itself, because a small k also produces it often. Its probability, from the formula in the circuit section, is P(y = 0) = sin²(Mθ) / (M² sin²θ), the same for both halves of the start state."),
        table(
          ["Counting qubits t", "M", "P(y = 0), N = 1,024, k = 1", "P(y = 0), N = 1,024, k = 4"],
          [
            ["4", "16", "0.9197", "0.7087"],
            ["5", "32", "0.7082", "0.2065"],
            ["6", "64", "0.2066", "0.0360"],
            ["8", "256", "0.0153", "0.0003"],
          ],
          "How often a list with marked items still reads y = 0, the k = 0 answer. θ = sin⁻¹√(k/N). QuantumAtlas calculation in NumPy, checked against full simulation for k = 1.",
        ),
        p("The pattern: y = 0 stays likely until Mθ grows past about 1, that is until M is a few times √(N/k). With one marked item among 1,024 (θ = 0.03126), t = 5 still answers 0 seven times in ten, and t = 8, 255 controlled-G calls, brings that down to 1.5%. Four marked items are found at about half the M, because θ roughly doubles when k grows fourfold."),
        circuit({
          title: "Counting register for N = 64, k = 1 with t = 3 (single-qubit stand-in for G)",
          n: 4,
          cols: [
            [g.H(0), g.H(1), g.H(2), g.H(3)],
            [g.CP(0, 3, 4 * TH64)],
            [g.CP(1, 3, 8 * TH64)],
            [g.CP(2, 3, 16 * TH64)],
            [g.RZ(0, -2 * TH64), g.RZ(1, -4 * TH64), g.RZ(2, -8 * TH64)],
            [g.SWAP(0, 2)],
            [g.H(0)],
            [g.CP(0, 1, -Math.PI / 2)],
            [g.H(1)],
            [g.CP(0, 2, -Math.PI / 4)],
            [g.CP(1, 2, -Math.PI / 2)],
            [g.H(2)],
          ],
          measure: [0, 1, 2],
          shots: 1024,
          predict: "Same construction as the earlier counting widget, now with θ = sin⁻¹(1/8) = 0.12533 rad, the angle for one marked item among 64. Results show q0 as the rightmost bit, so the string is y in binary. If k were 0 the answer would be 000 every time. With k = 1, how often do you still see 000?",
          explain: "000 appears with probability 0.7105, 001 and 111 with 0.1022 each, 010 and 110 with 0.0237 each, 011 and 101 with 0.0133 each and 100 with 0.0113. These match the full 64-item counting circuit with three counting qubits. Here Mθ = 1.003, so one run usually looks like k = 0; three runs all give 000 with probability 0.3586 and ten runs with 0.0328. A nonzero outcome such as 001 (estimate 64 sin²(π/8) = 9.37) is a proof that something is marked, even though the estimate itself is poor. QuantumAtlas simulation.",
        }),
        callout("On real hardware", "The certainty of y = 0 for k = 0 holds for an exact circuit. Gate errors can produce a nonzero outcome even when nothing is marked, so on a noisy device a nonzero y is evidence, not proof, and repeated runs are needed to tell a real signal from noise."),
      ],
    },
    {
      id: "count-to-search",
      heading: "From a count to a search",
      blocks: [
        p("The first section's motivation was choosing the number of Grover iterations. With an estimate k̃ in hand, the natural rule is to set θ̃ = sin⁻¹√(k̃/N), which is simply πy/M, and run j = ⌊π/(4θ̃)⌋ iterations. How well that works depends on which estimate came out. For N = 16 and k = 3 the true best is one iteration."),
        example(
          "Following up each estimate with a Grover run, N = 16, k = 3",
          "k̃ = 3.5554 (y = 5, t = 5): θ̃ = 0.4909, π/(4θ̃) = 1.6, so j = 1. The real success probability is sin²(3θ) = 0.9492.",
          "k̃ = 4.9385 (y = 3, t = 4): θ̃ = 0.5890, π/(4θ̃) = 1.333, so j = 1 again, and success is 0.9492. Overestimating k by two costs nothing here.",
          "k̃ = 2.3431 (y = 1 at t = 3, y = 2 at t = 4): θ̃ = π/8, π/(4θ̃) = 2 exactly, so j = 2, and success drops to sin²(5θ) = 0.6160. The underestimate makes the search overshoot.",
          "Averaging the success probability over the whole counting distribution gives 0.6137 for t = 3, 0.6463 for t = 4 and 0.8013 for t = 5. I computed each by summing P(y) times the success of the j that y prescribes.",
        ),
        p("A rough count beats guessing k = 1, which gave 0.000046 in the first table, but it is not the only route. IBM's page on the number of iterations describes choosing the iteration count uniformly at random from 1 to ⌊π√N/4⌋ when the number of solutions is unknown, which finds a solution with probability greater than 40%, and a refined version that raises the upper limit over time and uses O(√(N/s)) queries for s solutions. Boyer, Brassard, Høyer and Tapp's abstract describes an algorithm for finding a solution when the number of solutions is not known in advance, alongside an early approximate counting technique. Counting earns its cost when the number itself is the answer."),
      ],
    },
    {
      id: "qiskit-limits",
      heading: "Building it in Qiskit, and what it does not give",
      blocks: [
        p("Qiskit has both halves as library functions. The grover_operator page documents Q = A S₀ A† S_f, with S_f flipping the sign of good states and S₀ = 2|0⟩⟨0| − I, takes the state preparation A as a parameter, and warns that by default it builds the negative version of the zero reflection. The phase_estimation function takes the number of evaluation qubits and a unitary, and its page describes the circuit as estimating the phase φ of an eigenvalue e^(2πiφ) of U given a corresponding eigenstate."),
        p("Counting is the composition: a work register prepared with Hadamards (or with A), then phase_estimation with t evaluation qubits and the Grover operator as the unitary. The input is |s⟩, which is not an eigenstate, and that is fine for the reason shown in the spectrum section: it is an equal mix of the two eigenvectors whose phases give the same k. Before trusting the output, check whether your operator is G or −G, and which end of the result string holds the least significant counting bit."),
        ul(
          "It needs the oracle as a reversible quantum circuit, and controlled versions of the whole Grover operator, not just a black-box test you can call on one item at a time.",
          "It returns an estimate on an uneven grid of M values, correct only within the bounds above and only with probability around 81% per run for c = 1; repetition and a median are the usual remedies.",
          "It says how many items are marked, not which. Finding them is a separate search, roughly one per item.",
          "The query counts ignore the cost of building the oracle, which for real data can dominate.",
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        p("Each answer is worked in full, and every number was checked in NumPy 2.5.3."),
        check(
          [
            "N = 32 items, k = 2 marked. Find θ, the rotation angle of G, and its two eigenvalues on the plane.",
            "sin²θ = 2/32 = 1/16, so sin θ = 0.25 and θ = 14.478°. G rotates by 2θ = 28.955°. cos 2θ = 1 − 2/16 = 0.875 and sin 2θ = 0.48412, so the eigenvalues are 0.875 ± 0.48412i = e^(±0.50536i).",
          ],
          [
            "N = 64 and t = 4 counting qubits. Outcomes y = 3 and y = 13 both occur. What estimates do they give?",
            "M = 16. y = 3 gives 64 sin²(3π/16) = 19.754. y = 13 gives 64 sin²(13π/16), and since sin(π − x) = sin x this is also 19.754. Mirror outcomes y and M − y always agree.",
          ],
          [
            "How many controlled-G applications does the counting circuit with t = 6 use, and how many does Brassard, Høyer, Mosca and Tapp's Count(f, M) charge for the same M?",
            "1 + 2 + … + 32 = 63 = M − 1 controlled-G applications. Their Theorem 12 and 13 accounting gives exactly M = 64 evaluations of f. The difference of one is bookkeeping.",
          ],
          [
            "N = 2²⁰, k = 1,000 and M = 4,096. Evaluate the Theorem 13 bound with c = 1 and express it as a relative error.",
            "2π√(1000 × 1,047,576)/4096 = 49.649 and π² × 1,048,576/4096² = 0.617, total 50.27. That is about 5.0% of k, guaranteed with probability at least 8/π² ≈ 0.81.",
          ],
          [
            "Classically, a fraction p = 0.01 of items is marked and you want relative error ε = 0.05 at the same 81% confidence (z = 1.3106). How many random samples does the normal approximation ask for?",
            "n = z²(1 − p)/(pε²) = 1.7177 × 0.99 / (0.01 × 0.0025) = 68,020 samples. Halving ε would quadruple it.",
          ],
          [
            "N = 1,024 and you run counting with t = 5. The output is y = 0. Can you conclude that k = 0? What if the output is y = 2?",
            "No. With k = 1, P(y = 0) = sin²(32θ)/(32² sin²θ) = 0.7082 with θ = 0.03126, so y = 0 is the likely result even when one item is marked. But y = 2 cannot occur when k = 0, since then the output is 0 with certainty, so y = 2 proves k ≥ 1 on an exact device.",
          ],
          [
            "A library builds −G instead of G. For N = 16, k = 3, t = 4 the most likely outcome is y = 6. What went wrong, and what is the corrected estimate?",
            "The extra −1 becomes a relative phase of π once G is controlled, shifting every eigenphase by half a turn, so the distribution moves by M/2 = 8. The naive estimate 16 sin²(6π/16) = 13.657 is N − k̃. Correct it as 16 − 13.657 = 2.343. Equivalently, shift y back by M/2: 6 − 8 = −2, which is 14 modulo 16, the mirror of y = 2, and gives 2.343.",
          ],
          [
            "N = 8, k = 2, t = 3. Why is the result never exactly 2, and what is the most likely estimate?",
            "θ = 30°, so θ/π = 1/6 and Mθ/π = 8/6 = 1.333, which is not an integer. The grid is 0, 1.1716, 4, 6.8284 and 8. y = 1 and y = 7 each have probability 0.3532, giving 8 sin²(π/8) = 1.1716 with total probability 0.7064.",
          ],
          [
            "N = 16, k = 8, t = 2. Find the output distribution.",
            "sin²θ = 1/2, so θ = π/4, and the phases are θ/π = 1/4 and 3/4, exactly on the grid of M = 4. The outcomes are y = 1 and y = 3 with probability 0.5 each, and both give 16 sin²(π/4) = 8 exactly. When Mθ/π is an integer the estimate is exact.",
          ],
        ),
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Counting",
      url: "https://arxiv.org/pdf/quant-ph/9805082",
      publisher: "arXiv (Brassard, Høyer and Tapp), full text",
      note: "Opened 16 December 2026. Read the full text: Theorem 5 (for t ≤ N/2 and P ≥ 4, Count(F, P) gives |t − t̃| < (2π/P)√(tN) + (π²/P²)N with probability at least 8/π²), the statement that Count performs exactly P Grover iterations, Corollary 2 (P = c√N gives error (2π/c)√t + π²/c² with exactly c√N evaluations), Corollary 4 (exact count with probability at least 3/4 in an expected Θ(√(tN)) evaluations), and the optimality remark based on the lower bound of Beals, Buhrman, Cleve, Mosca and de Wolf.",
    },
    {
      title: "Quantum Amplitude Amplification and Estimation",
      url: "https://arxiv.org/pdf/quant-ph/0005055",
      publisher: "arXiv (Brassard, Høyer, Mosca and Tapp), full text",
      note: "Opened 16 December 2026. Read the full text: the operator Q = −A S₀ A⁻¹ S_χ with S₀ changing the sign of the zero state, the eigenvalues λ± = e^(±i2θₐ) with sin²θₐ = a, Theorem 12 (amplitude estimation using exactly M evaluations of f), Theorem 13 (counting bound 2πk√(t(N − t))/M + π²k²N/M², probability 8/π² for k = 1 and greater than 1 − 1/(2(k − 1)) for k ≥ 2, t′ = 0 with certainty when t = 0), Theorem 15 (relative error ε with probability 2/3 in expected Θ((1/ε)√(N/t)) evaluations, optimal for fixed ε but not in general) and Theorem 17 (exact count in expected Θ(√((t + 1)(N − t + 1))) evaluations).",
    },
    {
      title: "Tight bounds on quantum searching",
      url: "https://arxiv.org/abs/quant-ph/9605034",
      publisher: "arXiv (Boyer, Brassard, Høyer and Tapp), abstract page",
      note: "Opened 16 December 2026. Checked the abstract only: it describes an algorithm that finds a solution when the number of solutions is not known in advance, and a technique for approximate quantum counting.",
    },
    {
      title: "Grover's algorithm: Analysis (Fundamentals of Quantum Algorithms)",
      url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/grover-algorithm/analysis",
      publisher: "IBM Quantum Learning",
      note: "Opened 16 December 2026. Checked the definitions of A₀, A₁ and their uniform superpositions, the 2 × 2 matrix of G on that subspace, θ = sin⁻¹√(|A₁|/N), the statement that G rotates the state by 2θ, and the formula for the state after t iterations.",
    },
    {
      title: "Grover's algorithm: Number of iterations (Fundamentals of Quantum Algorithms)",
      url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/grover-algorithm/number-of-iterations",
      publisher: "IBM Quantum Learning",
      note: "Opened 16 December 2026. Checked the recommended count ⌊π/(4θ)⌋, the statement that using the one-solution count when there are four solutions is catastrophic, and the methods for an unknown number of solutions: a random count from 1 to ⌊π√N/4⌋ succeeding with probability greater than 40%, and a refined method using O(√(N/s)) queries.",
    },
    {
      title: "Phase estimation procedure (Fundamentals of Quantum Algorithms)",
      url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure",
      publisher: "IBM Quantum Learning",
      note: "Opened 16 December 2026. Checked that the eigenvalue is written e^(2πiθ) for an eigenvector input, that the straightforward circuit uses 2^m − 1 copies of controlled-U for m control qubits, and the role of the inverse QFT in turning the phase into a readable binary outcome.",
    },
    {
      title: "grover_operator (Qiskit API documentation)",
      url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.grover_operator",
      publisher: "IBM Quantum / Qiskit",
      note: "Opened 16 December 2026. Checked the definition Q = A S₀ A† S_f with S_f flipping good states and S₀ = 2|0⟩⟨0| − I, the state_preparation parameter, and the note that by default the negative version is built, with a global phase that does not matter for Grover's algorithm.",
    },
    {
      title: "phase_estimation (Qiskit API documentation)",
      url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.phase_estimation.md",
      publisher: "IBM Quantum / Qiskit",
      note: "Opened 16 December 2026. Checked the signature phase_estimation(num_evaluation_qubits, unitary, name) and the description of the circuit as estimating the phase φ of an eigenvalue e^(2πiφ) of U given a corresponding eigenstate.",
    },
  ],
};
