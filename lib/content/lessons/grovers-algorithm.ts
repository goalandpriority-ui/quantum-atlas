import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
import { C } from "../circuits";

export const groverLesson: Lesson = {
  slug: "grovers-algorithm",
  level: 3,
  levelTitle: "Algorithms",
  title: "Grover’s Algorithm",
  seoTitle: "Grover’s Algorithm Explained: Amplitude Amplification, the Geometry and Why √N Is Optimal",
  description:
    "How Grover’s search works and why it gives a quadratic speed-up: the two reflections, the rotation picture, worked N = 4 and N = 8 traces, the iteration count and the overshoot problem, the circuit, multiple solutions, the BBBV optimality proof, and honest cost estimates for AES key search.",
  intro: [
    "Grover’s algorithm, published by Lov Grover in 1996, searches an unstructured collection of N items in about √N steps, where any classical algorithm needs about N. It is the second great quantum algorithm after Shor’s, and in some ways the more general one: any problem where you can check a candidate answer quickly, from scheduling to satisfiability to key search, can in principle be sped up by it.",
    "The speed-up is quadratic, not exponential, and it is provably the best possible for this kind of problem. Those two facts together are the honest summary. This lesson shows why the algorithm works with a clean geometric picture, runs it by hand on four and eight items, shows the surprising way it fails if you run it too long, and then asks what the quadratic gain is actually worth once you count the cost of real quantum operations.",
    "You need the Level 2 lessons on superposition and gates. The earlier superposition lesson already ran the four-item case; here we explain why it worked and generalise.",
  ],
  youWillLearn: [
    "The search problem, the oracle and the role of marked items.",
    "How the oracle and the inversion about the mean combine into a rotation by a fixed angle.",
    "The formula for the success probability after j iterations, and the optimal number of iterations.",
    "Worked traces for N = 4 and N = 8, including overshoot.",
    "How the circuit is built: phase oracle, Hadamards and a multi-controlled phase.",
    "What to do when the number of solutions is unknown, and the generalisation to amplitude amplification.",
    "Why √N is optimal (the BBBV result) and what the speed-up costs in practice.",
  ],
  prerequisites: [
    { slug: "superposition", title: "Superposition" },
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "quantum-algorithms", title: "Quantum Algorithms" },
  ],
  next: [
    { slug: "shors-algorithm", title: "Shor’s Algorithm" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "The explanations and every numerical example (success probabilities, amplitude traces, iteration counts, run-time estimates) are written for this site and were computed directly. I opened the arXiv abstracts of Bennett–Bernstein–Brassard–Vazirani (optimality) and Montanaro’s survey (stated speed-ups). Grover’s paper was checked for title and author only. The statements about quantum counting, amplitude amplification, parallel Grover and the cost of an AES oracle come from the standard literature and were not opened here.",
  sections: [
    {
      id: "problem",
      heading: "The problem: finding a needle without structure",
      blocks: [
        p("Suppose there are N possible answers, labelled 0 to N − 1, and a function f that returns 1 for the correct answers and 0 for the rest. You can evaluate f on any candidate but you have no other information about where the solutions are. The task is to find an x with f(x) = 1. Computer scientists call this unstructured search, and the function f is accessed as an oracle."),
        p("Classically the only strategy is to try candidates. With one solution among N items, you need N/2 tries on average and N in the worst case. No cleverness helps, because without structure, each evaluation tells you only about the one candidate you tried."),
        p("Many practical problems have exactly this form, once you view the checking step as the oracle. Satisfiability asks for an assignment of variables that makes a formula true. A password or key search asks for an input whose hash or encryption matches. A scheduling problem asks for a timetable that violates no constraint. In each case checking a proposed answer is easy, and the difficulty is the enormous number of candidates."),
        callout("What Grover gives", "With the same oracle, a quantum computer finds a solution after about (π/4)√N calls when one solution exists. That is a quadratic improvement over the classical N/2. It is a speed-up on the number of oracle calls, and it applies to any problem phrased this way."),
      ],
    },
    {
      id: "two-reflections",
      heading: "The idea: two reflections make a rotation",
      blocks: [
        p("Grover’s algorithm repeats two simple operations on the uniform superposition |s⟩ = (1/√N) Σₓ |x⟩, which has equal amplitude on every candidate."),
        ol(
          "The oracle flips the sign of the amplitude of every solution. In matrix form it is the reflection I − 2|w⟩⟨w| for a single solution |w⟩. It is implemented by phase kickback, with the oracle’s output qubit held in |−⟩.",
          "The diffusion operator, also called inversion about the mean, replaces each amplitude a by 2m − a, where m is the average of all the amplitudes. In matrix form it is 2|s⟩⟨s| − I, a reflection about the uniform state."
        ),
        p("The oracle step does not change any probability, because signs vanish when squared. What it does is create a difference between the solution’s amplitude and all the others, a difference stored in a sign. The diffusion step converts the sign difference into a size difference: the mean is dragged slightly below the common value of the non-solutions by the one negative amplitude, so after reflecting around it every non-solution’s amplitude goes down by a little, and the solution’s amplitude goes up by a lot."),
        h3("A two-dimensional picture"),
        p("The entire process lives in a plane. Let |w⟩ be the solution and |w⊥⟩ the uniform superposition of all the non-solutions. The starting state |s⟩ lies in the plane spanned by these two, at a small angle θ to |w⊥⟩, where sin θ = 1/√N. Each Grover iteration, an oracle reflection followed by a diffusion reflection, is a product of two reflections, and a product of two reflections is a rotation. It rotates the state by 2θ towards |w⟩."),
        diagram("grover-geometry", "The state vector lives in a plane. The oracle reflects it across |w⊥⟩, and the diffusion reflects it across |s⟩. Together they rotate the state by 2θ towards the solution |w⟩."),
        math(["P(success after j iterations) = sin²((2j + 1)θ),   sin θ = √(k/N)"], "For k solutions among N items. For one solution, sin θ = 1/√N."),
        p("This is the central formula of the lesson. After j iterations the state makes an angle (2j + 1)θ with |w⊥⟩, so its component along the solution is sin((2j + 1)θ), and the probability of measuring a solution is the square. The probability rises as the state rotates, reaches 1 when (2j + 1)θ = π/2, and then falls again if rotation continues."),
      ],
    },
    {
      id: "worked",
      heading: "Worked examples: N = 4 and N = 8",
      blocks: [
        example(
          "N = 4, one solution",
          "sin θ = 1/√4 = 1/2, so θ = 30°.",
          "After j = 1 iteration the angle is (2·1 + 1)θ = 90°, so P = sin²(90°) = 1. One iteration gives certainty, as the amplitude trace in the superposition lesson showed: (½, ½, ½, ½) → (½, ½, ½, −½) → (0, 0, 0, 1).",
          "This case is special. Because 90° is exactly three times 30°, it is the only single-solution case where one iteration is exactly perfect. (Whenever the solutions make up exactly a quarter of the items, one iteration is also perfect.)"
        ),
        example(
          "N = 8, one solution: the whole trace",
          "sin θ = 1/√8 ≈ 0.3536, so θ ≈ 20.705°. Mark item 101 (number 5) as the solution.",
          "Start: all eight amplitudes equal 1/√8 ≈ 0.354.",
          "Iteration 1: the oracle makes the amplitude of item 5 equal to −0.354. The mean is (7 × 0.354 − 0.354)/8 = 0.265. Inversion gives 2 × 0.265 − 0.354 = 0.177 for each of the seven others, and 2 × 0.265 + 0.354 = 0.884 for item 5. Probability of item 5: 0.884² = 0.781.",
          "Iteration 2: the amplitudes become −0.088 for each non-solution and 0.972 for item 5. Probability: 0.972² = 0.945.",
          "Iteration 3: the amplitudes become −0.309 for each non-solution and 0.575 for item 5. Probability: 0.575² = 0.330. The success probability has fallen.",
          "These match sin²(62.1°) = 0.781, sin²(103.5°) = 0.945 and sin²(144.9°) = 0.330, using (2j + 1) × 20.705°. I confirmed the amplitudes by matrix multiplication.",
          "The best choice is j = 2 with success probability about 94.5%. The residual 5.5% is not ‘noise’: for N = 8, no integer number of iterations hits exactly 90°."
        ),
        p("The N = 8 trace shows the feature that makes Grover’s algorithm different from classical search. Doing more work can make the answer worse. The rotation overshoots the solution and carries the state back towards |w⊥⟩. You must stop at the right moment, and the right moment depends on N and on the number of solutions."),
      ],
    },
    {
      id: "proof",
      heading: "Proving the rotation: the algebra behind sin((2j + 1)θ)",
      blocks: [
        p("The geometric claim, that one iteration rotates the state by 2θ, can be checked with two trigonometric identities. This section does it so that the formula is not taken on trust."),
        p("Write the uniform state in the basis {|w⟩, |w⊥⟩}, where |w⟩ is the solution and |w⊥⟩ is the uniform superposition of the N − 1 non-solutions. Then"),
        math(["|s⟩ = sin θ |w⟩ + cos θ |w⊥⟩,   sin θ = 1/√N"]),
        p("because the component along |w⟩ is the single amplitude 1/√N, and the rest has the remaining weight. The two operations act in this plane as follows. The oracle flips the sign of the |w⟩ component, O = I − 2|w⟩⟨w|. The diffusion operator is D = 2|s⟩⟨s| − I."),
        example(
          "One iteration, step by step",
          "Start from |ψ⟩ = sin α |w⟩ + cos α |w⊥⟩, where α is the current angle from |w⊥⟩. Initially α = θ.",
          "Apply the oracle: O|ψ⟩ = −sin α |w⟩ + cos α |w⊥⟩. This is the reflection of the state across the |w⊥⟩ axis, so the angle becomes −α.",
          "Now apply D = 2|s⟩⟨s| − I. This reflects the vector across the line through |s⟩, which makes angle θ with the |w⊥⟩ axis. A reflection across a line at angle θ sends a vector at angle β to angle 2θ − β.",
          "The vector after the oracle has angle β = −α, so the new angle is 2θ − (−α) = α + 2θ.",
          "Each iteration therefore increases the angle by 2θ. Starting at α = θ, after j iterations the angle is θ + 2jθ = (2j + 1)θ, and the probability of the solution is sin²((2j + 1)θ). ∎",
          "As a numerical check with θ = 0.3 radians, the matrix product D·O applied to (sin θ, cos θ) gives (0.7833, 0.6216), which equals (sin 3θ, cos 3θ). So the rotation really is by 2θ."
        ),
        p("Two things follow immediately. First, the same argument works for k solutions if |w⟩ is replaced by the uniform superposition over all solutions, with sin θ = √(k/N). Second, the argument is independent of how the starting state was prepared, which is the observation behind amplitude amplification: any state whose good component has size sin θ can be rotated towards the good subspace by the same pair of reflections."),
      ],
    },
    {
      id: "iterations",
      heading: "How many iterations? The count and the overshoot",
      blocks: [
        p("The success probability is largest when (2j + 1)θ is closest to π/2. Solving for j gives j ≈ π/(4θ) − 1/2. For a single solution and large N, θ ≈ 1/√N, so the best number of iterations is about (π/4)√N. With k solutions, sin θ = √(k/N) and the count becomes about (π/4)√(N/k)."),
        diagram("grover-curve", "Success probability against the number of iterations for N = 64 and one solution. It peaks at j = 6 and then falls, reaching almost 0 again at about j = 12."),
        table(
          ["j", "Angle (2j + 1)θ", "P(success), N = 64"],
          [
            ["0", "7.2°", "0.016"],
            ["1", "21.5°", "0.135"],
            ["2", "35.9°", "0.344"],
            ["3", "50.3°", "0.591"],
            ["4", "64.6°", "0.816"],
            ["5", "79.0°", "0.964"],
            ["6", "93.3°", "0.997"],
            ["7", "107.7°", "0.907"],
            ["8", "122.1°", "0.718"],
            ["9", "136.4°", "0.475"],
          ],
          "For N = 64, sin θ = 1/8 so θ = 7.18°. The peak is at j = 6, close to (π/4) × 8 = 6.28."
        ),
        example(
          "A million items",
          "N = 2²⁰ = 1,048,576, one solution. θ ≈ 1/1,024 radians ≈ 0.0559°.",
          "The optimal count is about (π/4) × 1,024 ≈ 804 iterations. At j = 804 the success probability is 0.9999998.",
          "At j = 805 it is 0.999994, a negligible drop. So near the peak the curve is flat, and the exact count is not critical to within a few iterations.",
          "Far from the peak it matters a lot. At j = 1,608 (twice as many, a full 360° turn) the probability is about 10⁻¹⁰: the state has rotated all the way past the solution and back to where it started, almost orthogonal to it.",
          "Compare the classical cost: about 524,000 evaluations on average. The quantum cost is about 804 oracle calls, roughly 650 times fewer."
        ),
        h3("Many solutions"),
        p("If there are k solutions, each iteration still rotates by 2θ, with sin θ = √(k/N). More solutions means a bigger angle and so fewer iterations. When k = N/4 one iteration suffices, as in the N = 4 case, and I verified numerically that one iteration gives certainty for k = N/4 with N = 4, 8 and 16."),
        callout("The practical difficulty", "To stop at the right time you need to know roughly how many solutions there are. If k is unknown, you can estimate it with quantum counting, which is built from phase estimation applied to the Grover iteration, or you can use a randomised schedule of iteration counts that finds a solution in about √(N/k) oracle calls on average without knowing k. These refinements are standard in the literature, but I have not opened the original papers for this lesson."),
      ],
    },
    {
      id: "circuit",
      heading: "Building the circuit",
      blocks: [
        p("A Grover iteration has two parts, and both are built from gates you already know."),
        diagram("grover-circuit", "One Grover iteration on n qubits: the phase oracle U_f, then the diffusion operator H^⊗n (2|0⟩⟨0| − I) H^⊗n. The iteration is repeated about (π/4)√N times before measuring."),
        h3("The oracle"),
        p("The oracle is a reversible circuit that computes f(x) into an extra qubit. With the extra qubit in |−⟩, phase kickback turns this into a sign: |x⟩ → (−1)^f(x) |x⟩. This is the same trick used in the Deutsch algorithm. Building the oracle means turning the checking procedure, such as ‘does this assignment satisfy the formula?’, into a reversible quantum circuit, using Toffoli gates and helper qubits. Its size is the cost of one classical evaluation of f, up to a modest factor."),
        h3("The diffusion operator"),
        p("The operator 2|s⟩⟨s| − I is a reflection about the uniform state. Because |s⟩ = H^⊗n|0…0⟩, it equals H^⊗n (2|0⟩⟨0| − I) H^⊗n. The middle factor flips the sign of every basis state except |0…0⟩, which is a multi-controlled Z gate sandwiched between layers of X gates (up to a global sign). So the diffusion operator is a layer of Hadamards, a layer of X gates, an n-qubit controlled-Z, another layer of X, and a final layer of Hadamards. The n-qubit controlled-Z can be built from O(n) Toffoli gates with helper qubits."),
        example(
          "Checking the diffusion formula on four items",
          "For N = 4, the uniform state is |s⟩ = ½(1, 1, 1, 1). The operator 2|s⟩⟨s| − I has every entry equal to ½ off the diagonal and −½ on the diagonal: its first row is (−½, ½, ½, ½).",
          "Apply it to the state after the oracle, (½, ½, ½, −½). The first component is −¼ + ¼ + ¼ − ¼ = 0. The last component is ¼ + ¼ + ¼ + ¼ = 1 (the diagonal entry −½ times −½ is +¼).",
          "The result is (0, 0, 0, 1). This agrees with the ‘2m − a’ rule used earlier.",
          "The cost of the diffusion operator is independent of the oracle and grows only linearly with the number of qubits, so for large N the oracle dominates."
        ),
        p("The total cost of the algorithm is therefore about (π/4)√N times (oracle size + O(n) gates), plus the cost of preparation and measurement. For an N = 2ⁿ search this is about 2^(n/2) iterations. The number of qubits needed is n for the register plus whatever the oracle needs as workspace."),
      ],
    },
    {
      id: "generalisation",
      heading: "Amplitude amplification: the general principle",
      blocks: [
        p("The two-reflection argument does not need the starting state to be uniform. Suppose any quantum algorithm A prepares a state in which the ‘good’ outcomes have total probability p. Replace the uniform state by A|0⟩ and the diffusion step by a reflection about it. The same rotation argument shows that about 1/√p repetitions of the combined operation raise the success probability to nearly 1. Compare the classical approach of repeating A and checking, which needs about 1/p tries. This is called amplitude amplification, and it is a quadratic speed-up for any randomised search procedure."),
        p("This is why Montanaro’s survey lists, among quadratic speed-ups, the following: Grover search and amplitude amplification (from O(N) to O(√N) evaluations), search for NP certificates and 3-SAT with a quadratic gain, finding the minimum of a list (a method due to Dürr and Høyer), graph connectivity in O(N^(3/2)) against classical O(N²), and speed-ups for Markov chain algorithms. In each case, it is amplitude amplification, or a close relative, doing the work."),
        example(
          "Applying it to satisfiability",
          "A formula has m = 80 Boolean variables, so there are N = 2⁸⁰ assignments. A classical brute-force search takes up to 2⁸⁰ ≈ 1.2 × 10²⁴ checks.",
          "Grover needs about (π/4) × 2⁴⁰ ≈ 8.6 × 10¹¹ oracle calls, where each call checks one assignment in superposition.",
          "That reduces a hopeless 10²⁴ to a large but conceivable 10¹². But classical SAT solvers do not use brute force, and for most practical formulas they find solutions or prove none exist using clever search, nowhere near 2⁸⁰ steps.",
          "So the fair statement is that Grover gives a quadratic gain over brute force, and that a competitive quantum SAT solver would have to beat the best classical heuristics, which the quadratic gain alone does not guarantee."
        ),
      ],
    },
    {
      id: "oracle-example",
      heading: "A concrete oracle and a complete small search",
      blocks: [
        h3("Marking one item with a controlled-Z"),
        p("The simplest oracle marks a single known bit string. To flip the sign of |101⟩ and no other basis state on three qubits, apply X gates to the qubits where the target string has a 0 (here the middle qubit), then a controlled-controlled-Z (which flips the sign only of |111⟩), then undo the X gates. The X gates turn |101⟩ into |111⟩, so the sign flip lands on the right state, and the second set of X gates restores the labelling. The result is the diagonal matrix with −1 in the position of |101⟩ and +1 elsewhere."),
        p("A real oracle does not know the answer in advance, of course. It computes f(x) by a reversible circuit and then uses phase kickback, but the effect on the amplitudes is the same sign pattern."),
        h3("A small satisfiability instance"),
        p("Consider three Boolean variables x₁, x₂, x₃ and the formula (x₁ OR x₂) AND (NOT x₁ OR x₃) AND (NOT x₂ OR NOT x₃). The oracle is a circuit that evaluates this formula on the candidate assignment and flips the sign if the formula is true."),
        example(
          "Solving the formula with Grover",
          "Check all 8 assignments classically to find the solutions: (x₁, x₂, x₃) = (0, 1, 0) and (1, 0, 1). So k = 2 out of N = 8.",
          "sin θ = √(2/8) = 1/2, so θ = 30°. After one iteration the angle is 3θ = 90°, and the success probability is sin²(90°) = 1.",
          "Simulating the circuit confirms this: after the oracle and the diffusion step, the amplitudes sit entirely on the two solutions (probability ½ each), and a measurement returns 010 or 101 with certainty.",
          "A second iteration would be a mistake: the angle becomes 150°, giving probability sin²(150°) = 0.25, which I also confirmed. Stopping at the right time matters.",
          "Here the classical search is trivial, with eight cases. The example is useful because it shows all the parts: oracle from a formula, count of solutions determines the iteration number, and one well-chosen iteration is enough."
        ),
      ],
    },
    {
      id: "counting",
      heading: "When the number of solutions is unknown: quantum counting",
      blocks: [
        p("The iteration count depends on k, which is usually unknown. One way out is to measure k. The Grover iteration G, one oracle reflection followed by one diffusion reflection, is a rotation by 2θ in the plane, so its eigenvalues are e^(±2iθ). Phase estimation applied to G therefore returns an estimate of 2θ, and since sin²θ = k/N, an estimate of k. This is called quantum counting."),
        example(
          "Counting 4 solutions among 64",
          "Here sin θ = √(4/64) = 1/4, so θ ≈ 14.48° and 2θ ≈ 28.96°. As a fraction of a full turn, the phase is φ = 2θ/360° ≈ 0.0804.",
          "Use t = 6 counting qubits, so 2ᵗφ ≈ 5.15. The measurement outcome is the integer y = 5 with probability about 0.93, according to my simulation of the phase-estimation distribution.",
          "Convert the outcome to an estimate of k: k ≈ N·sin²(π·y/2ᵗ) = 64 × sin²(5π/64) ≈ 3.78. Rounding to the nearest integer gives 4. ✓",
          "The adjacent outcomes y = 4 and y = 6 would give 2.4 and 5.4, so with only 6 counting qubits the estimate is accurate to about one unit here. More counting qubits give a finer estimate, at the cost of more controlled-G operations (the cost grows as √(N/k) to resolve k to a few units)."
        ),
        p("Counting adds its own cost, but only about as much as a single Grover search, so the total remains of order √N. Another approach, which avoids counting entirely, runs the algorithm with a randomly chosen number of iterations from a growing range, and finds a solution after about √(N/k) oracle calls on average without ever knowing k. I have not opened the original papers for either technique, so treat the cost statements as the standard ones."),
        callout("Summary of the three situations", "If you know k, use (π/4)√(N/k) iterations. If you can afford it, estimate k first by quantum counting. If neither, use the randomised schedule. In all three the cost stays proportional to √(N/k)."),
      ],
    },
    {
      id: "crypto",
      heading: "What Grover means for encryption and for real hardware",
      blocks: [
        p("The best-known application is brute-force key search. A symmetric key of n bits has N = 2ⁿ possibilities, and Grover needs about (π/4)·2^(n/2) iterations, so the effective security halves: a 128-bit key behaves like a 64-bit one against this attack, and a 256-bit key like a 128-bit one. This is why the usual advice is to use 256-bit keys for long-term symmetric security, not to abandon symmetric ciphers."),
        example(
          "How long would 2⁶⁴ iterations take?",
          "Searching a 128-bit key needs about 2⁶⁴ ≈ 1.8 × 10¹⁹ Grover iterations (ignoring the π/4 factor).",
          "Each iteration contains a full evaluation of the cipher inside the oracle, as a fault-tolerant circuit. Suppose, optimistically, one iteration takes 1 µs.",
          "Total time: 1.8 × 10¹⁹ × 10⁻⁶ s ≈ 1.8 × 10¹³ s ≈ 585,000 years on one machine.",
          "The iterations are inherently sequential, because each one uses the output of the last. To finish in a year, you would need the work split across hundreds of thousands of machines.",
          "Splitting does not help as much as it would classically. The known result, as I recall from Zalka’s work (I have not reopened it), is that S parallel quantum machines speed Grover up by only a factor of √S, not S. So 585,000 machines would cut the time by about 765, not 585,000, leaving roughly 765 years."
        ),
        p("The 1 µs per iteration is also generous: a cipher oracle needs many logical gates, and fault-tolerant gates are slower than one microsecond. So the practical picture is that Grover weakens symmetric keys in principle, but a 128-bit key is not in realistic danger from it, and 256-bit keys leave a very large margin. The quadratic speed-up is real, but it is a square root of a very large number, which is still large."),
      ],
    },
    {
      id: "optimal",
      heading: "Why you cannot do better: the BBBV theorem",
      blocks: [
        p("A natural hope is that a cleverer algorithm could search in time polynomial in log N, which would solve NP-complete problems efficiently. In 1997 Bennett, Bernstein, Brassard and Vazirani showed this cannot be done for black-box search. Their paper’s abstract states that relative to an oracle chosen uniformly at random, NP cannot be solved on a quantum computer in time o(2^(n/2)) with probability 1. Since the search space has size N = 2ⁿ, this means that any quantum algorithm needs on the order of √N queries, and Grover’s algorithm, which accepts NP relative to any oracle in O(2^(n/2)) time, shows that the bound is tight."),
        p("The intuition for why √N is a floor comes from the geometry above. Each oracle query can rotate the state by only a limited angle towards the solution, because the oracle’s effect on the amplitude of a single unknown item is bounded. To rotate from the uniform state, which has overlap 1/√N with the solution, to the solution itself, you need roughly √N such rotations. The formal proof makes this precise with a hybrid argument that tracks how much any algorithm’s state can change when the oracle is altered at one position."),
        callout("What this does and does not prove", "It proves that any algorithm that treats the oracle as a black box cannot beat a quadratic speed-up. It does not prove that all NP-complete problems lack a faster quantum algorithm that uses the internal structure of the problem. It is strong evidence, and the standard belief is that quantum computers will not solve NP-complete problems in polynomial time."),
      ],
    },
    {
      id: "cost",
      heading: "What a quadratic speed-up is worth in practice",
      blocks: [
        p("A speed-up from N to √N sounds enormous when N is 2¹²⁸. The honest accounting has to include the speed of the machine and the cost of the oracle."),
        example(
          "Searching a 128-bit key",
          "A brute-force search of a 128-bit key space has N = 2¹²⁸ ≈ 3.4 × 10³⁸ candidates. Grover reduces the oracle calls to about (π/4) × 2⁶⁴ ≈ 1.4 × 10¹⁹.",
          "Suppose, generously, that each Grover iteration took one microsecond (for a fault-tolerant machine, with the cipher’s encryption circuit in the oracle, this is very optimistic). The iterations are sequential, since each depends on the previous. The total is 1.4 × 10¹⁹ µs ≈ 1.4 × 10¹³ s, which is about 460,000 years.",
          "Running k machines does not help in proportion. A known analysis finds that splitting a Grover search across k independent machines speeds it up by only about √k, not k, so reducing 460,000 years to one year would take on the order of 10¹¹ machines. I have not opened the source for this result, so treat it as a standard but unverified-here statement.",
          "Against this, an attacker with classical parallel hardware can divide a classical search by k directly. The comparison is therefore far less favourable to the quantum attacker than the headline suggests."
        ),
        p("For these reasons, the widely used recommendation is to treat Grover’s algorithm as roughly halving the effective bit-length of a symmetric key, and to answer it by using 256-bit keys where long-term security is needed, which leaves a margin of about 128 bits. The practical threat to symmetric cryptography is much smaller than the threat Shor’s algorithm poses to public-key cryptography. The cost of implementing the encryption function as a reversible quantum circuit is itself large, and published estimates of the resources for attacking AES exist, but I did not open them, so I do not quote figures."),
        h3("Noise makes it worse"),
        p("Grover’s algorithm needs a long sequence of coherent iterations. Errors in the oracle or diffusion steps push the state away from the ideal rotation, and the success probability decays. A rough estimate treats each iteration as failing independently with probability δ."),
        example(
          "How noise limits the number of iterations",
          "Take the N = 2²⁰ search with 804 iterations, and suppose each iteration (oracle plus diffusion) has an overall error of δ = 0.001.",
          "The chance that no error occurs in any iteration is about (1 − 0.001)⁸⁰⁴ ≈ e^(−0.804) ≈ 0.45.",
          "With δ = 0.01, the same estimate gives e^(−8.04) ≈ 3 × 10⁻⁴, so the algorithm essentially never succeeds without error correction.",
          "This crude model treats every error as fatal, which overstates the damage, but it shows the scale of the requirement: the error per iteration must be well below 1/√N. A fault-tolerant machine is therefore needed for large searches, and this is where the cost of error correction enters the speed-up."
        ),
        p("The summary is that Grover’s quadratic advantage is real and provably optimal. Whether it becomes a practical advantage depends on the ratio of quantum to classical operation costs, and for many problems that ratio is large enough to erase the gain until quantum hardware becomes much faster and cheaper per operation."),
      ],
    },
    {
      id: "run-it",
      heading: "Run the search in your browser",
      blocks: [
        p("Here are the searches from this lesson, ready to run. The marked item is 101 on three qubits and 11 on two. Predict the probability of the marked item before pressing Run, then compare with the formula sin²((2k + 1)θ) from the proof section. Results follow Qiskit's bit order."),
        h3("Two qubits, four items: exact after one iteration"),
        C.grover2q,
        h3("Three qubits, eight items: one iteration, two, three"),
        C.grover1,
        C.grover2,
        C.grover3,
        p("The three-qubit probabilities are 0.78125, 0.9453 and 0.3301, and they match the formula. The third circuit overshoots, which is not a bug. It is what happens if you keep rotating past the target. The number of iterations to use is the floor of (π/4)√N minus a half, rounded, and for eight items that is two."),
        table(
          ["N", "Optimal k", "Success probability at k", "Classical average checks (N/2)"],
          [
            ["4", "1", "1.0000", "2"],
            ["8", "2", "0.9453", "4"],
            ["16", "3", "0.9613", "8"],
            ["64", "6", "0.9966", "32"],
            ["1,024", "25", "0.9995", "512"],
            ["1,048,576", "804", "1.0000", "524,288"],
          ],
          "Optimal iteration count and success probability for one marked item, from sin²((2k + 1)θ). My own calculation. The classical column is the average number of checks for a random search without repeats."),
        p("The last row is the quadratic speed-up in one line: about 804 quantum iterations against roughly half a million classical checks. But remember from the cost section that an iteration is not a check, and on error-corrected hardware it may be thousands of times slower."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["Grover checks all items at once and returns the right one", "The oracle marks the solution with a sign, and repeated reflections rotate the state towards it. Measuring early returns a random item."],
            ["More iterations always means a better answer", "The success probability oscillates. Past the optimum it falls, and after a full turn it returns almost to zero."],
            ["Grover gives an exponential speed-up", "It gives a quadratic one, provably the best possible for unstructured search."],
            ["Grover breaks AES", "It reduces the effective key length by about half in an idealised count. AES-256 keeps a large margin, and the practical overheads are heavy."],
            ["You can solve NP-complete problems quickly with it", "Only a quadratic improvement over brute force. Better classical heuristics often do far better in practice."],
            ["The oracle is free", "Building the oracle costs about one classical evaluation of f, and for a cipher that is a large circuit."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["For N = 16 and one solution, find θ and the best number of iterations.", "sin θ = 1/4, so θ ≈ 14.48°. The best j satisfies (2j + 1)θ ≈ 90°, so j ≈ 2.6, which rounds to 3. P(3) = sin²(7 × 14.48°) = sin²(101.3°) ≈ 0.961."],
          ["For N = 64, what is the success probability after 6 iterations and after 7?", "About 0.997 after 6 and 0.907 after 7, since (2j + 1)θ = 93.6° and 108°."],
          ["For N = 8, why does j = 3 give a lower success probability than j = 2?", "(2·3 + 1)θ = 144.9°, past 90°, so sin² has fallen to 0.33. The state has rotated past the solution."],
          ["How many iterations for N = 10⁶ and one solution?", "(π/4) × 1000 ≈ 785."],
          ["If there are k = 4 solutions among N = 256 items, about how many iterations?", "sin θ = √(4/256) = 1/8, θ ≈ 7.18°, so j ≈ 90°/(2 × 7.18°) − 0.5 ≈ 5.8, i.e. about 6. This equals (π/4)√(N/k) = (π/4) × 8 ≈ 6.3."],
          ["Why is the diffusion operator called inversion about the mean?", "It maps each amplitude a to 2m − a, where m is the average, which is a reflection of every amplitude about the mean."],
          ["A 128-bit key search by Grover needs about how many oracle calls?", "(π/4) × 2⁶⁴ ≈ 1.4 × 10¹⁹."],
          ["What does the BBBV theorem imply for the number of queries needed in unstructured search?", "On the order of √N queries are necessary, so Grover’s algorithm is optimal for black-box search."],
          ["Per-iteration error is 0.002 and the algorithm needs 500 iterations. Estimate the chance of no error.", "e^(−0.002 × 500) = e^(−1) ≈ 0.37."]
        ),
      ],
    },
  ],
  refs: [
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "arXiv quant-ph/9605043, L. K. Grover", note: "The original algorithm. Title and author checked; full text not re-read." },
    { title: "Strengths and Weaknesses of Quantum Computing", url: "https://arxiv.org/abs/quant-ph/9701001", publisher: "arXiv quant-ph/9701001, C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani", note: "Opened. Relative to a random oracle NP needs time at least about 2^(n/2); Grover is tight." },
    { title: "Quantum algorithms: an overview", url: "https://arxiv.org/abs/1511.04206", publisher: "npj Quantum Information, A. Montanaro, 2016", note: "Opened. The list of quadratic speed-ups from amplitude amplification." },
    { title: "What Makes Quantum Computing So Hard to Explain?", url: "https://quantamagazine.org/why-is-quantum-computing-so-hard-to-explain-20210608", publisher: "Quanta Magazine, Scott Aaronson, June 8, 2021", note: "Why interference, not parallelism, is the mechanism." },
    { title: "Meet Willow, our state-of-the-art quantum chip", url: "https://blog.google/technology/research/google-willow-quantum-chip/", publisher: "Google, December 2024", note: "Context on the error rates and scale of current hardware." },
    { title: "Announcing Approval of Three Federal Information Processing Standards (FIPS) for Post-Quantum Cryptography", url: "https://www.nist.gov/news-events/news/2024/08/announcing-approval-three-federal-information-processing-standards-fips", publisher: "NIST, August 13, 2024", note: "Opened. Context for cryptographic migration; the page does not discuss Grover or key sizes." },
    { title: "Physics 219 Quantum Computation: lecture notes", url: "https://preskill.caltech.edu/ph219/", publisher: "John Preskill, Caltech", note: "Free notes on Grover search and amplitude amplification." },
  ],
};
