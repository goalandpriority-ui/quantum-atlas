import type { Lesson } from "../lessonTypes";
import { p, h3, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";
import { C } from "../circuits";

export const groverLesson: Lesson = {
  slug: "grovers-algorithm",
  level: 3,
  levelTitle: "Algorithms",
  title: "Grover’s Algorithm",
  seoTitle: "Grover’s Algorithm Explained: Amplitude Amplification, the Geometry and Why √N Is Optimal",
  description:
    "How Grover’s search works and why it gives a quadratic speed-up: the two reflections, the rotation picture, worked N = 4 and N = 8 traces, the iteration count and the overshoot problem, the circuit, multiple solutions, the optimality proofs, and cost estimates for AES key search taken from a published resource count.",
  intro: [
    "Lov Grover posted his search algorithm on arXiv in May 1996. His abstract frames it with a phone directory of N names in random order: a classical algorithm has to look at about half the names to find a given number with probability one half, while the quantum algorithm finds it in O(√N) steps. Montanaro’s survey of quantum algorithms points out how general this is: any problem whose answers can be checked quickly, any NP problem in the survey’s words, can be attacked this way, from satisfiability to key search.",
    "The speed-up is quadratic, not exponential, and it is provably the best possible for this kind of problem. Those two facts together are the honest summary. This lesson shows why the algorithm works with a geometric picture, runs it by hand on four and eight items, shows the way it fails if you run it too long, and then asks what the quadratic gain is worth once you count the cost of real quantum operations, using a published gate count for an attack on AES.",
    "You need the Level 2 lessons on superposition and gates. The superposition lesson already ran the four-item case; here we explain why it worked and generalise. Three later lessons take the ideas further: amplitude amplification (any starting algorithm, not just a uniform guess), quantum counting (how many solutions are there?) and fixed-point search (a search that cannot overshoot).",
  ],
  youWillLearn: [
    "The search problem, the oracle and the role of marked items.",
    "How the oracle and the inversion about the mean combine into a rotation by a fixed angle.",
    "The formula for the success probability after j iterations, and the recommended number of iterations ⌊π/(4θ)⌋.",
    "Worked traces for N = 4 and N = 8, including overshoot, and a two-solution search you can run.",
    "How the circuit is built: phase oracle, Hadamards and a multi-controlled phase.",
    "What to do when the number of solutions is unknown, with links to counting and amplitude amplification.",
    "Why about √N queries are necessary (Bennett, Bernstein, Brassard and Vazirani; Boyer, Brassard, Høyer and Tapp; Zalka).",
    "What the speed-up costs in practice: sequential iterations, limited parallelism, and a published AES-128 resource estimate.",
  ],
  prerequisites: [
    { slug: "superposition", title: "Superposition" },
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "quantum-algorithms", title: "Quantum Algorithms" },
  ],
  next: [
    { slug: "amplitude-amplification", title: "Amplitude Amplification" },
    { slug: "quantum-counting", title: "Quantum Counting" },
    { slug: "fixed-point-quantum-search", title: "Fixed-Point Quantum Search" },
    { slug: "shors-algorithm", title: "Shor’s Algorithm" },
  ],
  checkedOn: "December 19, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every amplitude trace, success probability, iteration count, angle, run-time estimate and circuit result was computed in NumPy 2.5.3, including gate-by-gate simulations of the circuits in Qiskit bit order (q0 rightmost). The circuit widgets are QuantumAtlas simulations. Each reference below was opened on 19 December 2026, and its note says what was checked on that page; claims taken from a paper’s body are only made where the full text was opened.",
  sections: [
    {
      id: "problem",
      heading: "The problem: finding a needle without structure",
      blocks: [
        p("Suppose there are N possible answers, labelled 0 to N − 1, and a function f that returns 1 for the correct answers and 0 for the rest. You can evaluate f on any candidate but you have no other information about where the solutions are. The task is to find an x with f(x) = 1. This is called unstructured search, and the function f is accessed as an oracle."),
        p("Classically the only strategy is to try candidates. With one solution among N items, you need N/2 tries on average and N in the worst case. No cleverness helps, because without structure each evaluation tells you only about the one candidate you tried."),
        p("Many practical problems have this form once you view the checking step as the oracle. Satisfiability asks for an assignment of variables that makes a formula true. A key search asks for an input whose encryption matches a known ciphertext. A scheduling problem asks for a timetable that violates no constraint. In each case checking a proposed answer is easy, and the difficulty is the enormous number of candidates."),
        callout("What Grover gives", "With the same oracle, a quantum computer finds a single solution after about (π/4)√N oracle calls, against the classical N/2 on average. The gain is in the number of oracle calls, and it applies to any problem phrased this way. Grover’s abstract states the step count as O(√N) and says the algorithm is within a small constant factor of the fastest possible quantum algorithm."),
      ],
    },
    {
      id: "two-reflections",
      heading: "The idea: two reflections make a rotation",
      blocks: [
        p("Grover’s algorithm repeats two operations on the uniform superposition |s⟩ = (1/√N) Σₓ |x⟩, which has equal amplitude on every candidate."),
        ol(
          "The oracle flips the sign of the amplitude of every solution. For a single solution |w⟩ its matrix is I − 2|w⟩⟨w|. It is implemented by phase kickback, with the oracle’s output qubit held in |−⟩.",
          "The diffusion operator, also called inversion about the mean, replaces each amplitude a by 2m − a, where m is the average of all the amplitudes. Its matrix is 2|s⟩⟨s| − I, a reflection about the uniform state."
        ),
        p("IBM’s Fundamentals of Quantum Algorithms course writes the same iteration as G = H^⊗n Z_OR H^⊗n Z_f, where Z_f is the phase query gate (−1)^f(x) and Z_OR puts a minus sign on every basis state except |0…0⟩. I checked with matrices for n = 3 that H^⊗n Z_OR H^⊗n equals 2|s⟩⟨s| − I exactly, so the course’s G and the two reflections above are the same operator, with no extra sign."),
        p("The oracle step does not change any probability, because signs vanish when squared. What it does is make the solution’s amplitude different from all the others, a difference stored in a sign. The diffusion step converts the sign difference into a size difference: the one negative amplitude drags the mean slightly below the common value of the non-solutions, so after reflecting around it every non-solution’s amplitude goes down a little and the solution’s amplitude goes up a lot."),
        h3("A two-dimensional picture"),
        p("The whole process lives in a plane. Let |w⟩ be the solution and |w⊥⟩ the uniform superposition of all the non-solutions. The starting state |s⟩ lies in the plane spanned by these two, at a small angle θ to |w⊥⟩, where sin θ = 1/√N. Each Grover iteration, an oracle reflection followed by a diffusion reflection, is a product of two reflections, and a product of two reflections is a rotation. It rotates the state by 2θ towards |w⟩."),
        diagram("grover-geometry", "The state vector lives in a plane. The oracle reflects it across |w⊥⟩, and the diffusion reflects it across |s⟩. Together they rotate the state by 2θ towards the solution |w⟩."),
        math(["P(success after j iterations) = sin²((2j + 1)θ),   sin θ = √(k/N)"], "For k solutions among N items. For one solution, sin θ = 1/√N."),
        p("This is the central formula of the lesson. After j iterations the state makes an angle (2j + 1)θ with |w⊥⟩, so its component along the solution is sin((2j + 1)θ), and the probability of measuring a solution is the square. The probability rises as the state rotates, reaches 1 when (2j + 1)θ = π/2, and falls again if rotation continues. Boyer, Brassard, Høyer and Tapp gave this closed form for any number of solutions in their 1996 analysis; in the full text the amplitude of each solution after j iterations is (1/√k) sin((2j + 1)θ), and the success probability k times its square is sin²((2j + 1)θ)."),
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
          "One iteration is exact only when 3θ = 90°, that is θ = 30° and k/N = 1/4. For a single solution that means N = 4. Boyer, Brassard, Høyer and Tapp state the general version in their Section 3.1: whenever the solutions are exactly a quarter of the items, a single iteration finds one with certainty."
        ),
        example(
          "N = 8, one solution: the whole trace",
          "sin θ = 1/√8 ≈ 0.3536, so θ ≈ 20.705°. Mark item 101 (number 5) as the solution.",
          "Start: all eight amplitudes equal 1/√8 ≈ 0.354.",
          "Iteration 1: the oracle makes the amplitude of item 5 equal to −0.354. The mean is (7 × 0.354 − 0.354)/8 = 0.265. Inversion gives 2 × 0.265 − 0.354 = 0.177 for each of the seven others, and 2 × 0.265 + 0.354 = 0.884 for item 5. Probability of item 5: 0.884² = 0.781.",
          "Iteration 2: the amplitudes become −0.088 for each non-solution and 0.972 for item 5. Probability: 0.972² = 0.945.",
          "Iteration 3: the amplitudes become −0.309 for each non-solution and 0.575 for item 5. Probability: 0.575² = 0.330. The success probability has fallen.",
          "These match sin²(62.1°) = 0.781, sin²(103.5°) = 0.945 and sin²(144.9°) = 0.330, using (2j + 1) × 20.705°. I confirmed the amplitudes by matrix multiplication in NumPy.",
          "The best choice is j = 2 with success probability 0.9453 (exactly 121/128). The missing 5.5% is not noise: for N = 8, no whole number of iterations lands exactly on 90°."
        ),
        p("The N = 8 trace shows the feature that makes Grover’s algorithm different from classical search. Doing more work can make the answer worse. The rotation overshoots the solution and carries the state back towards |w⊥⟩. You must stop at the right moment, and the right moment depends on N and on the number of solutions. The fixed-point search lesson describes methods that remove this overshoot at a modest extra cost."),
      ],
    },
    {
      id: "proof",
      heading: "Proving the rotation: the algebra behind sin((2j + 1)θ)",
      blocks: [
        p("The geometric claim, that one iteration rotates the state by 2θ, can be checked with plane geometry. This section does it so that the formula is not taken on trust."),
        p("Write the uniform state in the basis {|w⟩, |w⊥⟩}, where |w⟩ is the solution and |w⊥⟩ is the uniform superposition of the N − 1 non-solutions. Then"),
        math(["|s⟩ = sin θ |w⟩ + cos θ |w⊥⟩,   sin θ = 1/√N"]),
        p("because the component along |w⟩ is the single amplitude 1/√N, and the rest has the remaining weight. The oracle flips the sign of the |w⟩ component, O = I − 2|w⟩⟨w|. The diffusion operator is D = 2|s⟩⟨s| − I."),
        example(
          "One iteration, step by step",
          "Start from |ψ⟩ = sin α |w⟩ + cos α |w⊥⟩, where α is the current angle from |w⊥⟩. Initially α = θ.",
          "Apply the oracle: O|ψ⟩ = −sin α |w⟩ + cos α |w⊥⟩. This is the reflection of the state across the |w⊥⟩ axis, so the angle becomes −α.",
          "Now apply D = 2|s⟩⟨s| − I. This reflects the vector across the line through |s⟩, which makes angle θ with the |w⊥⟩ axis. A reflection across a line at angle θ sends a vector at angle β to angle 2θ − β.",
          "The vector after the oracle has angle β = −α, so the new angle is 2θ − (−α) = α + 2θ.",
          "Each iteration therefore increases the angle by 2θ. Starting at α = θ, after j iterations the angle is θ + 2jθ = (2j + 1)θ, and the probability of the solution is sin²((2j + 1)θ). ∎",
          "As a numerical check with θ = 0.3 radians, the matrix product D·O applied to (sin θ, cos θ) gives (0.7833, 0.6216), which equals (sin 0.9, cos 0.9) = (sin 3θ, cos 3θ). So the rotation really is by 2θ."
        ),
        p("Two things follow. First, the same argument works for k solutions if |w⟩ is replaced by the uniform superposition over all solutions, with sin θ = √(k/N). Second, the argument does not care how the starting state was prepared, which is the observation behind amplitude amplification: any state whose good component has size sin θ can be rotated towards the good subspace by the same pair of reflections."),
      ],
    },
    {
      id: "iterations",
      heading: "How many iterations? The count and the overshoot",
      blocks: [
        p("The success probability is largest when (2j + 1)θ is closest to π/2, which gives j ≈ π/(4θ) − 1/2. IBM’s course rounds this to the recommended count t = ⌊π/(4θ)⌋ with θ = arcsin√(k/N). For a single solution and large N, θ ≈ 1/√N, so the count is about (π/4)√N. With k solutions it is about (π/4)√(N/k)."),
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
          "For N = 64, sin θ = 1/8 so θ = 7.18°. The peak is at j = 6 = ⌊π/(4θ)⌋. Computed in NumPy."
        ),
        example(
          "A million items",
          "N = 2²⁰ = 1,048,576, one solution. θ = arcsin(1/1,024) ≈ 0.000976563 radians ≈ 0.0560°.",
          "π/(4θ) ≈ 804.25, so the recommended count is 804 iterations. At j = 804 the success probability is 0.99999976.",
          "At j = 805 it is 0.999994, a negligible drop. Near the peak the curve is flat, and the exact count is not critical to within a few iterations.",
          "Far from the peak it matters a lot. At j = 1,608, twice as many, the probability is about 9 × 10⁻¹¹: the state has turned almost half a circle and sits nearly opposite where it started, almost orthogonal to the solution.",
          "Compare the classical cost: 524,288 evaluations on average. The quantum cost is 804 oracle calls, about 650 times fewer."
        ),
        h3("Many solutions, and the danger of guessing k"),
        p("If there are k solutions, each iteration still rotates by 2θ, with sin θ = √(k/N). More solutions means a bigger angle and so fewer iterations. When k = N/4 one iteration suffices, and I confirmed numerically that one iteration gives certainty for k = N/4 with N = 4, 8 and 16."),
        p("Using the wrong k is not a small mistake. IBM’s course works the case where there are four solutions but you use the one-solution count, and calls the effect catastrophic. I recomputed their table: with t = ⌊π/(4θ₁)⌋ chosen for one solution but k = 4 true solutions, the success probability is 0.5 at N = 8, 0.25 at N = 16, 0.0122 at N = 32, 0.0204 at N = 64 and 0.0000473 at N = 65,536. With the correct θ = arcsin√(4/N) the same course gets 0.9613 at N = 64 and 0.99999978 at N = 65,536."),
        callout("When k is unknown", "Two standard ways out are covered in their own lessons. Quantum counting, introduced by Brassard, Høyer and Tapp, estimates k with phase estimation on the Grover iteration. A growing random schedule, given by Boyer, Brassard, Høyer and Tapp, finds a solution without knowing k; their Theorem 3 bounds its expected time by O(√(N/k)) for 1 ≤ k ≤ 3N/4. The amplitude amplification lesson computes the expected cost of that schedule."),
      ],
    },
    {
      id: "circuit",
      heading: "Building the circuit",
      blocks: [
        p("A Grover iteration has two parts, and both are built from gates you already know."),
        diagram("grover-circuit", "One Grover iteration on n qubits: the phase oracle U_f, then the diffusion operator H^⊗n (2|0⟩⟨0| − I) H^⊗n. The iteration is repeated about (π/4)√N times before measuring."),
        h3("The oracle"),
        p("The oracle is a reversible circuit that computes f(x) into an extra qubit. With the extra qubit in |−⟩, phase kickback turns this into a sign: |x⟩ → (−1)^f(x) |x⟩. This is the phase query gate Z_f of IBM’s course, and it uses one query to f. Building the oracle means turning the checking procedure, such as ‘does this assignment satisfy the formula?’, into a reversible circuit with Toffoli gates and helper qubits."),
        h3("The diffusion operator"),
        p("The operator 2|s⟩⟨s| − I is a reflection about the uniform state. Because |s⟩ = H^⊗n|0…0⟩, it equals H^⊗n (2|0⟩⟨0| − I) H^⊗n. The middle factor flips the sign of every basis state except |0…0⟩. In gates, a layer of X gates, an n-qubit controlled-Z and another layer of X flips the sign of |0…0⟩ only, which is −(2|0⟩⟨0| − I); the overall minus sign is a global phase and changes no probability. So the diffusion operator is Hadamards, X gates, a multi-controlled Z, X gates and Hadamards. For three qubits the controlled-controlled-Z is a Toffoli with Hadamards on its target, which is exactly how the widgets below are built."),
        p("The total cost is about (π/4)√N times (oracle size + diffusion size), plus preparation and measurement. For an N = 2ⁿ search this is about 2^(n/2) iterations. The number of qubits is n for the register plus whatever the oracle needs as workspace."),
      ],
    },
    {
      id: "generalisation",
      heading: "Amplitude amplification and the speed-ups built on it",
      blocks: [
        p("The two-reflection argument does not need the starting state to be uniform. Suppose a quantum algorithm A prepares a state in which the ‘good’ outcomes have total probability p. Replace the uniform state by A|0⟩ and the diffusion step by a reflection about it. The same rotation argument shows that about 1/√p repetitions raise the success probability close to 1, where repeating A and checking needs about 1/p tries. This is amplitude amplification, and it has its own lesson with worked numbers for general p."),
        p("Montanaro’s survey of quantum algorithms, whose full text I opened, lists what this buys. Its Section 3 applies Grover’s algorithm to any NP problem, giving roughly O(2^(m/2) poly(m)) time for certificates of length m against O(2^m poly(m)) for brute force. Section 3.1 applies amplitude amplification to a randomised classical algorithm for 3-SAT and gets O((4/3)^(n/2) poly(n)). Section 3.2 lists minimum finding in O(√N) evaluations (Dürr and Høyer), graph connectivity in time O(N^(3/2)) up to logarithmic factors against order N² classically in the worst case, and pattern matching. The survey treats the quadratic speed-up for Markov chain methods separately, in its quantum walks section, as a related but different technique."),
        example(
          "Satisfiability with 80 variables",
          "A formula has n = 80 Boolean variables, so there are N = 2⁸⁰ ≈ 1.2 × 10²⁴ assignments. Brute force checks up to all of them.",
          "Grover on the assignments needs about (π/4) × 2⁴⁰ ≈ 8.6 × 10¹¹ oracle calls.",
          "For 3-SAT, Montanaro’s Section 3.1 bound (4/3)^(n/2) gives (4/3)⁴⁰ ≈ 9.9 × 10⁴ for n = 80, before polynomial factors. Amplifying a good randomised algorithm beats amplifying brute force by about seven orders of magnitude here.",
          "The lesson: the quadratic gain multiplies with the best classical idea you start from. Applied to plain brute force it can lose to a clever classical method that was never brute force in the first place."
        ),
      ],
    },
    {
      id: "oracle-example",
      heading: "A concrete oracle and a complete small search",
      blocks: [
        h3("Marking one item with a controlled-Z"),
        p("The simplest oracle marks a single known bit string. To flip the sign of |101⟩ and no other basis state on three qubits, apply X gates to the qubits where the target string has a 0 (here the middle qubit), then a controlled-controlled-Z (which flips the sign only of |111⟩), then undo the X gates. The X gates turn |101⟩ into |111⟩, so the sign flip lands on the right state, and the second set of X gates restores the labelling. The result is the diagonal matrix with −1 in the position of |101⟩ and +1 elsewhere."),
        p("A real oracle does not know the answer in advance. It computes f(x) with a reversible circuit and then uses phase kickback, but the effect on the amplitudes is the same sign pattern."),
        h3("A small satisfiability instance"),
        p("Take three Boolean variables x₁, x₂, x₃ and the formula (x₁ OR x₂) AND (NOT x₁ OR x₃) AND (NOT x₂ OR NOT x₃). The oracle evaluates the formula on the candidate assignment and flips the sign when the formula is true."),
        example(
          "Solving the formula with Grover",
          "Checking all 8 assignments classically gives the solutions (x₁, x₂, x₃) = (0, 1, 0) and (1, 0, 1). So k = 2 out of N = 8.",
          "sin θ = √(2/8) = 1/2, so θ = 30°. After one iteration the angle is 3θ = 90°, and the success probability is sin²(90°) = 1.",
          "Write each assignment as the bit string x₃x₂x₁ with x₁ on qubit 0. The solutions become 010 and 101, and the oracle only has to flip the signs of those two strings. After the oracle and one diffusion step, my gate-level simulation puts probability ½ on 010 and ½ on 101 and nothing elsewhere.",
          "A second iteration would be a mistake: the angle becomes 150°, giving sin²(150°) = 0.25. The simulation agrees: after two iterations all eight strings have probability 1/8, so the two solutions together have 0.25."
        ),
        circuit({
          title: "Grover with two solutions (010 and 101), one iteration",
          n: 3,
          cols: [
            [g.H(0), g.H(1), g.H(2)],
            [g.X(0), g.X(2)],
            [g.H(2)],
            [g.CCX(0, 1, 2)],
            [g.H(2)],
            [g.X(0), g.X(2)],
            [g.X(1)],
            [g.H(2)],
            [g.CCX(0, 1, 2)],
            [g.H(2)],
            [g.X(1)],
            [g.H(0), g.H(1), g.H(2)],
            [g.X(0), g.X(1), g.X(2)],
            [g.H(2)],
            [g.CCX(0, 1, 2)],
            [g.H(2)],
            [g.X(0), g.X(1), g.X(2)],
            [g.H(0), g.H(1), g.H(2)],
          ],
          shots: 1024,
          predict: "The oracle flips the signs of 010 and 101 (each by X gates around a controlled-controlled-Z), then one diffusion step follows. Two of eight items are marked, so θ = 30°. What do you expect to read?",
          explain: "Only 010 and 101 appear, close to half the shots each, because one iteration turns the state from 30° to exactly 90°. Results show qubit 0 as the rightmost bit, so 010 is x₂ = 1 and 101 is x₁ = x₃ = 1. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "counting",
      heading: "When the number of solutions is unknown: quantum counting",
      blocks: [
        p("The iteration count depends on k, which is usually unknown. One way out is to measure k. The Grover iteration G is a rotation by 2θ in the plane, so its eigenvalues there are e^(±2iθ). Phase estimation applied to G therefore returns an estimate of 2θ, and since sin²θ = k/N, an estimate of k. Brassard, Høyer and Tapp’s 1998 abstract describes this combination of Grover’s and Shor’s ideas for approximate counting as the paper’s main result, and Boyer, Brassard, Høyer and Tapp’s 1996 abstract already introduced a counting technique built the same way. The quantum counting lesson works it through for N = 16; here is a different size."),
        example(
          "Counting 4 solutions among 64",
          "Here sin θ = √(4/64) = 1/4, so θ ≈ 14.48° and 2θ ≈ 28.96°. As a fraction of a full turn, the phase is φ = θ/π ≈ 0.0804.",
          "Use t = 6 counting qubits, so 2ᵗφ ≈ 5.15. The start state is an equal mix of the two eigenvectors with phases φ and 1 − φ, so the outcomes come in mirror pairs: y = 5 and y = 59 each have probability 0.4653, together 0.9306, in my NumPy calculation of the phase-estimation distribution.",
          "Convert to an estimate of k: k ≈ N sin²(πy/2ᵗ) = 64 × sin²(5π/64) ≈ 3.78, and y = 59 gives the same value. Rounding gives 4.",
          "The neighbouring pairs, y = 4 or 60 and y = 6 or 58, give 2.44 and 5.39, with total probabilities 0.016 and 0.028. With 6 counting qubits the estimate is good to about one unit here. More counting qubits give a finer estimate, at the cost of more controlled-G operations."
        ),
        callout("Summary of the three situations", "If you know k, use ⌊π/(4θ)⌋ iterations. If you need k itself, estimate it by quantum counting. If you only need a solution, use a growing random schedule. Boyer, Brassard, Høyer and Tapp bound that schedule’s expected number of iterations by (9/2)·(1/sin 2θ), which they note is less than four times the count needed when k is known, for k much smaller than N."),
      ],
    },
    {
      id: "crypto",
      heading: "Key search: idealised counts, real circuits and parallel machines",
      blocks: [
        p("The best-known application is brute-force key search. A symmetric key of n bits has N = 2ⁿ possibilities, and Grover needs about (π/4)·2^(n/2) iterations, so in this idealised count a 128-bit key behaves like a 64-bit one and a 256-bit key like a 128-bit one. Three things make the real picture much less favourable to the attacker."),
        h3("1. The iterations are sequential"),
        example(
          "An optimistic microsecond per iteration",
          "Searching a 128-bit key needs about (π/4) × 2⁶⁴ ≈ 1.45 × 10¹⁹ Grover iterations.",
          "Each iteration contains a full evaluation of the cipher inside the oracle, as a fault-tolerant circuit. Suppose, very optimistically, that one iteration takes 1 µs.",
          "Total: 1.45 × 10¹⁹ µs ≈ 1.45 × 10¹³ s ≈ 459,000 years on one machine. The iterations cannot be overlapped, because each acts on the state left by the previous one."
        ),
        h3("2. Parallel machines help only by a square root"),
        p("Zalka’s paper ‘Grover’s quantum searching algorithm is optimal’ states in its abstract that quantum search cannot be parallelised better than by giving each independent quantum computer its own part of the search space. Follow that through with arithmetic. With S machines, each searches N/S items and needs (π/4)√(N/S) iterations, so the time falls by a factor √S, not S."),
        example(
          "What splitting buys",
          "Split a 2²⁰ search over S = 16 machines. Each searches 65,536 items and needs ⌊π/(4θ)⌋ = 201 iterations, against 804 for one machine: 4 times faster with 16 times the hardware.",
          "With S = 256, each needs 50 iterations: about 16 times faster with 256 times the hardware.",
          "For the 459,000-year AES-128 example, finishing in one year needs √S ≈ 459,000, so S ≈ 2.1 × 10¹¹ quantum computers.",
          "A classical attacker with S machines divides the work by S. Splitting therefore erodes the quantum advantage: with S machines on each side, the quantum gain over classical brute force falls from about √N to about √(N/S)."
        ),
        h3("3. The oracle is a large circuit"),
        p("Grassl, Langenberg, Roetteler and Steinwandt built AES as reversible Clifford+T circuits and counted the cost of a full Grover attack. I opened the full text; the numbers below are their reported values from Table 5. They use ⌊(π/4)·2⁶⁴⌋ iterations for AES-128 and check the key against r = 3 known plaintext-ciphertext pairs (4 for AES-192, 5 for AES-256), so that a wrong key is very unlikely to match."),
        table(
          ["AES key size", "Grover iterations", "Logical qubits", "T-depth (authors’ value)", "Total T gates (authors’ value)"],
          [
            ["128", "⌊(π/4)·2⁶⁴⌋", "2,953", "1.06 · 2⁸⁰", "1.19 · 2⁸⁶"],
            ["256", "⌊(π/4)·2¹²⁸⌋", "6,681", "1.44 · 2¹⁴⁴", "1.41 · 2¹⁵¹"],
          ],
          "Resource estimates reported by Grassl et al. (arXiv:1512.04965, Section 3.4, Table 5). The paper says its Clifford counts are simplified estimates. AES-192 is omitted here because the paper’s text and table give different T counts for it."
        ),
        example(
          "Turning the T-depth into time",
          "AES-128 T-depth: 1.06 × 2⁸⁰ ≈ 1.28 × 10²⁴ layers of T gates that must run one after another. Dividing by the (π/4)·2⁶⁴ iterations gives about 8.8 × 10⁴ T layers per iteration.",
          "If each T layer took 1 µs, the attack would take 1.28 × 10¹⁸ s ≈ 4.1 × 10¹⁰ years. Even at an assumed 1 ns per T layer it is about 4.1 × 10⁷ years.",
          "The total T count, 1.19 × 2⁸⁶ ≈ 9.2 × 10²⁵, is about 6.4 million T gates per iteration.",
          "These speeds are assumptions I chose to show scale, not hardware figures. The point is that the 1 µs per iteration in the first example was optimistic by a factor of tens of thousands, on the authors’ own circuit."
        ),
        p("So Grover weakens symmetric keys in principle, but a 128-bit key is not in realistic danger from it on these numbers, and 256-bit keys leave a very large margin. The threat to public-key cryptography from Shor’s algorithm is of a different order, which is covered in the Shor lesson."),
        h3("Noise makes it worse"),
        p("Grover’s algorithm needs a long sequence of coherent iterations. Errors in the oracle or diffusion steps push the state away from the ideal rotation, and the success probability decays. A rough model treats each iteration as failing independently with probability δ."),
        example(
          "How noise limits the number of iterations",
          "Take the N = 2²⁰ search with 804 iterations, and suppose each iteration has an overall error probability δ = 0.001.",
          "The chance that no error occurs in any iteration is (1 − 0.001)⁸⁰⁴ ≈ e^(−0.804) ≈ 0.45.",
          "With δ = 0.01 the same estimate gives e^(−8.04) ≈ 3 × 10⁻⁴, so the run essentially never succeeds without error correction.",
          "This crude model treats every error as fatal, which overstates the damage, but the error per iteration must be well below one over the number of iterations, of order 1/√N, so large searches need error correction."
        ),
      ],
    },
    {
      id: "optimal",
      heading: "Why you cannot do better: three lower bounds",
      blocks: [
        p("A natural hope is that a cleverer algorithm could search in time polynomial in log N, which would solve NP-complete problems efficiently. Bennett, Bernstein, Brassard and Vazirani showed in January 1997 that this cannot be done for black-box search. Their abstract states that, relative to an oracle chosen uniformly at random, NP cannot be solved on a quantum Turing machine in time o(2^(n/2)), and that Grover’s algorithm, which accepts NP relative to any oracle in O(2^(n/2)) time, shows the bound is tight. With N = 2ⁿ, this means about √N queries are necessary."),
        h3("The proof idea, from the full text"),
        p("The paper defines the query magnitude of a string y at each time step: the total squared amplitude of the parts of the computation that query y at that step. Summed over all strings and all T steps it is at most T. Its Theorem 3.3 says that if the oracle’s answers are changed only where the total query magnitude is at most ε²/T, the final state moves by at most ε. Corollary 3.4 turns this into a count: there is a set of at most 2T²/ε² strings such that changing the oracle at any single string outside the set moves the final state by at most ε. If T is much smaller than √N, that set is a small fraction of all N strings, so the algorithm cannot notice where a single marked item is hidden for most hiding places."),
        example(
          "Putting numbers into Corollary 3.4",
          "Take N = 2²⁰ = 1,048,576 and an algorithm with T = 50 queries. Choose ε = 0.1.",
          "The protected set has at most 2T²/ε² = 2 × 2,500 / 0.01 = 500,000 strings, fewer than half of N.",
          "So for more than half the possible hiding places, the final state with the marked item there is within 0.1 of the final state with no marked item at all. The paper’s Theorem 3.1 converts a distance ε between states into a difference of at most 4ε in outcome probabilities, here 0.4, which is not enough to find the item reliably.",
          "With Grover’s 804 queries the same bound is 1.3 × 10⁸, more than N, and the argument no longer forbids success, as it should not."
        ),
        h3("Sharper constants"),
        p("Boyer, Brassard, Høyer and Tapp’s Theorem 7 states that any algorithm that finds a unique solution with probability at least 1/2 must make at least ⌊sin(π/8)·√N⌋ oracle queries in expectation; with k solutions, ⌊sin(π/8)·√⌊N/k⌋⌋. Since sin(π/8) ≈ 0.383, for N = 2²⁰ that is at least 391 queries, against Grover’s 804 iterations; they count two table look-ups per iteration and conclude Grover is within a factor 2 of optimal. Zalka’s abstract tightens this further: for near-certain success, about (π/4)√N queries are needed, so Grover’s count cannot be improved in the leading term."),
        table(
          ["N", "Boyer et al. lower bound ⌊sin(π/8)√N⌋", "Grover iterations ⌊π/(4θ)⌋", "Classical average N/2"],
          [
            ["64", "3", "6", "32"],
            ["1,024", "12", "25", "512"],
            ["1,048,576", "391", "804", "524,288"],
          ],
          "Lower bound from Theorem 7 of Boyer et al. (for success probability at least 1/2) against the recommended Grover count, computed in NumPy."
        ),
        callout("What this does and does not prove", "These results show that an algorithm that treats the oracle as a black box cannot beat a quadratic speed-up. They do not show that NP-complete problems lack a faster quantum algorithm that uses the internal structure of the problem. The 3-SAT example above is an instance of using structure: it speeds up a clever classical algorithm, not brute force."),
      ],
    },
    {
      id: "run-it",
      heading: "Run the search in your browser",
      blocks: [
        p("Here are the searches from this lesson, ready to run. The marked item is 101 on three qubits and 11 on two. Predict the probability of the marked item before pressing Run, then compare with the formula sin²((2j + 1)θ) from the proof section. Results follow Qiskit’s bit order, with qubit 0 as the rightmost bit."),
        h3("Two qubits, four items: exact after one iteration"),
        C.grover2q,
        h3("Three qubits, eight items: one iteration, two, three"),
        C.grover1,
        C.grover2,
        C.grover3,
        p("My gate-level NumPy simulation of these three circuits gives P(101) = 0.78125, 0.94531 and 0.33008, matching the formula. The third circuit overshoots, which is not a bug: it is what happens when you keep rotating past the target. The recommended count ⌊π/(4θ)⌋ for eight items is 2."),
        table(
          ["N", "Recommended j = ⌊π/(4θ)⌋", "Success probability at j", "Classical average checks (N/2)"],
          [
            ["4", "1", "1.0000", "2"],
            ["8", "2", "0.9453", "4"],
            ["16", "3", "0.9613", "8"],
            ["32", "4", "0.9992", "16"],
            ["64", "6", "0.9966", "32"],
            ["1,024", "25", "0.9995", "512"],
            ["65,536", "201", "0.99999", "32,768"],
            ["1,048,576", "804", "0.9999998", "524,288"],
          ],
          "One marked item. Computed in NumPy from sin²((2j + 1)θ); the rows for N = 4 to 64 and 65,536 agree with the table in IBM’s course to the digits shown."
        ),
        p("The values are not strictly increasing in N, as IBM’s course remarks (N = 32 beats N = 64). The course also proves that the success probability with one solution is at least 1 − 1/N. I checked that bound for every N from 2 to 4,096 with the recommended count and found no exception."),
        p("The last row is the quadratic speed-up in one line: 804 quantum iterations against roughly half a million classical checks. But an iteration is not a check, and on the AES numbers above one iteration is tens of thousands of T layers deep."),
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
            ["More iterations always means a better answer", "The success probability oscillates. Past the optimum it falls, and at about twice the optimal count it is close to zero."],
            ["Grover gives an exponential speed-up", "It gives a quadratic one, and the lower bounds above show no black-box method does better."],
            ["Grover breaks AES", "In the idealised count it halves the key length. Grassl et al.’s circuit for AES-128 has T-depth about 1.3 × 10²⁴, and AES-256 needs about 2⁶⁴ times more iterations again."],
            ["Ten times more quantum computers make it ten times faster", "Splitting the search over S machines gives only a factor √S, following Zalka’s abstract."],
            ["The oracle is free", "The oracle is the checking procedure built as a reversible circuit, and for a cipher it is millions of T gates per call."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["For N = 16 and one solution, find θ and the best number of iterations.", "sin θ = 1/4, so θ ≈ 14.48°. ⌊π/(4θ)⌋ = ⌊3.12⌋ = 3. P(3) = sin²(7 × 14.48°) = sin²(101.3°) ≈ 0.961."],
          ["For N = 64, what is the success probability after 6 iterations and after 7?", "With θ = 7.18°, the angles are 13θ = 93.3° and 15θ = 107.7°, so P ≈ 0.997 after 6 and 0.907 after 7."],
          ["For N = 8, why does j = 3 give a lower success probability than j = 2?", "(2·3 + 1)θ = 144.9°, past 90°, so sin² has fallen to 0.330. The state has rotated past the solution."],
          ["About how many iterations for N = 10⁶ and one solution?", "(π/4) × 1000 ≈ 785."],
          ["If there are k = 4 solutions among N = 256 items, about how many iterations?", "sin θ = √(4/256) = 1/8, θ ≈ 7.18°, so j ≈ 90°/(2 × 7.18°) − 0.5 ≈ 5.8, and ⌊π/(4θ)⌋ = 6. This equals (π/4)√(N/k) ≈ 6.3 rounded down."],
          ["Why is the diffusion operator called inversion about the mean?", "It maps each amplitude a to 2m − a, where m is the average, which reflects every amplitude about the mean."],
          ["There are 4 solutions among 16 items, but you use the one-solution count of 3 iterations. What is the success probability?", "sin θ = 1/2, θ = 30°, 7θ = 210°, sin²(210°) = 0.25, which matches IBM’s ‘catastrophic’ table. The right count is ⌊π/(4 × 30°)⌋ = ⌊1.5⌋ = 1, which gives 1."],
          ["A 128-bit key search by Grover needs about how many oracle calls?", "(π/4) × 2⁶⁴ ≈ 1.45 × 10¹⁹."],
          ["You split a 2²⁰ search over 64 quantum computers. How many iterations does each need, and what is the speed-up?", "Each searches 2¹⁴ = 16,384 items; θ = arcsin(1/128) and ⌊π/(4θ)⌋ = 100. Against 804 for one machine that is about 8 times faster, which is √64."],
          ["In Bennett et al.’s Corollary 3.4, how large is the protected set for T = 100 queries and ε = 0.2?", "2T²/ε² = 2 × 10,000 / 0.04 = 500,000 strings."],
          ["Using Grassl et al.’s figures, about how many logical qubits does their Grover attack on AES-256 need, and how does that compare with AES-128?", "6,681 against 2,953, a bit more than twice as many. The iteration count grows from about 2⁶⁴ to about 2¹²⁸."]
        ),
      ],
    },
  ],
  refs: [
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "arXiv quant-ph/9605043, L. K. Grover (1996)", note: "Opened 19 December 2026 (abstract page). Checked the submission date (31 May 1996), the phone-directory framing, the classical need to examine at least half the names for a 50% chance, the O(√N) step count, and the statement that the algorithm is within a small constant factor of the fastest possible quantum algorithm." },
    { title: "Strengths and Weaknesses of Quantum Computing (full text)", url: "https://arxiv.org/pdf/quant-ph/9701001", publisher: "arXiv quant-ph/9701001, C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani (1997)", note: "Opened 19 December 2026, abstract page and full-text PDF. Checked the abstract’s o(2^(n/2)) bound relative to a random oracle and its tightness via Grover; in the full text, the definition of query magnitude, Theorem 3.3 (changing answers of total query magnitude ε²/T moves the final state by at most ε), Corollary 3.4 (a set of at most 2T²/ε² strings) and Theorem 3.1 (distance ε gives at most 4ε in outcome probabilities)." },
    { title: "Tight bounds on quantum searching (full text)", url: "https://arxiv.org/pdf/quant-ph/9605034", publisher: "arXiv quant-ph/9605034, M. Boyer, G. Brassard, P. Høyer, A. Tapp (1996)", note: "Opened 19 December 2026, abstract page and full-text PDF. Checked the abstract’s approximate-counting technique that uses ideas from Shor’s algorithm; in the full text, the closed form sin²((2j + 1)θ) with sin²θ = t/N, the Section 3.1 result that t = N/4 needs a single iteration, Theorem 3 (expected time O(√(N/t)) for unknown t, 1 ≤ t ≤ 3N/4, with the (9/2)m₀ bound), and Theorems 7 and 8 (lower bound ⌊sin(π/8)√(N/t)⌋, within a factor 2 of Grover)." },
    { title: "Quantum Counting", url: "https://arxiv.org/abs/quant-ph/9805082", publisher: "arXiv quant-ph/9805082, G. Brassard, P. Høyer, A. Tapp (1998)", note: "Opened 19 December 2026 (abstract page). Checked that the paper combines Grover’s and Shor’s ideas to perform approximate counting, which it describes as amplitude estimation and states as its main result." },
    { title: "Grover’s quantum searching algorithm is optimal", url: "https://arxiv.org/abs/quant-ph/9711070", publisher: "arXiv quant-ph/9711070, C. Zalka (1997)", note: "Opened 19 December 2026 (abstract page). Checked that about (π/4)√N queries are needed for near-certain success, and that quantum search cannot be parallelised better than by giving each independent quantum computer a separate part of the search space. The √S factor in the lesson is my arithmetic from that statement." },
    { title: "Quantum algorithms: an overview (full text)", url: "https://arxiv.org/pdf/1511.04206", publisher: "npj Quantum Information, A. Montanaro (2016), arXiv:1511.04206", note: "Opened 19 December 2026 (full-text PDF). Checked Section 3 (Grover for any NP problem, O(2^(m/2) poly(m))), Section 3.1 (3-SAT in O((4/3)^(n/2) poly(n)) by amplitude amplification), Section 3.2 (minimum finding in O(√N), graph connectivity in O(N^(3/2)) against order N², pattern matching), and that Markov chain speed-ups are treated under quantum walks." },
    { title: "Applying Grover’s algorithm to AES: quantum resource estimates (full text)", url: "https://arxiv.org/pdf/1512.04965", publisher: "arXiv:1512.04965, M. Grassl, B. Langenberg, M. Roetteler, R. Steinwandt (2015)", note: "Opened 19 December 2026, abstract page and full-text PDF. Took from Section 3.4, Table 5: iterations ⌊(π/4)·2⁶⁴⌋ and ⌊(π/4)·2¹²⁸⌋, logical qubits 2,953 and 6,681, T-depth 1.06·2⁸⁰ and 1.44·2¹⁴⁴, T counts 1.19·2⁸⁶ and 1.41·2¹⁵¹; from Section 3.1, r = 3, 4, 5 plaintext-ciphertext pairs. Noted the Section 3.4 remark that the Clifford count is a simplified estimate and the text-table mismatch for AES-192." },
    { title: "Fundamentals of quantum algorithms: Description of Grover’s algorithm", url: "https://quantum.cloud.ibm.com/learning/courses/fundamentals-of-quantum-algorithms/grover-algorithm/grover-algorithm-description", publisher: "IBM Quantum Learning", note: "Opened 19 December 2026. Checked the definitions of the phase query gate Z_f, of Z_OR, and of the Grover operation G = H^⊗n Z_OR H^⊗n Z_f, and the three steps: Hadamards, t applications of G, measurement." },
    { title: "Fundamentals of quantum algorithms: Grover’s algorithm, number of iterations", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/grover-algorithm/number-of-iterations", publisher: "IBM Quantum Learning", note: "Opened 19 December 2026. Checked the recommended count ⌊π/(4θ)⌋, the table of p(N,1) for N = 2 to 65,536, the bound p(N,1) ≥ 1 − 1/N, the ‘catastrophic’ table for four solutions with the one-solution count, the corrected table p(N,4), and the methods for an unknown number of solutions." },
  ],
};
