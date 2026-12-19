import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check, circuit, g } from "../lessonBuild";

export const qaeLesson: Lesson = {
  slug: "quantum-amplitude-estimation-explained",
  level: 3,
  levelTitle: "Algorithms",
  title: "Quantum Amplitude Estimation: Measuring a Probability With Quadratically Fewer Samples",
  seoTitle: "Quantum Amplitude Estimation Explained: Grover Operator as a Rotation, Phase Estimation Readout, Worked Examples, Accuracy vs Classical Sampling and Counting",
  description:
    "A complete lesson on quantum amplitude estimation: the sampling problem, the Grover operator as a rotation by 2θ, reading the angle with phase estimation, three worked examples, computed accuracy against classical Monte Carlo, the heavy-tail caveat, counting marked items and honest limits.",
  intro: [
    "Many useful numbers are probabilities in disguise. How likely is a financial portfolio to lose more than a set amount? What fraction of the items in a huge database satisfy a condition? How large is the expected value of some noisy quantity? A standard way to estimate such numbers on a classical computer is Monte Carlo sampling: run the random process many times and count how often the event happens. The accuracy improves slowly. To make the error ten times smaller you need a hundred times more samples.",
    "Quantum amplitude estimation, often shortened to QAE, estimates the same kind of number with a different scaling. In terms of how many times you must run the underlying process, the error shrinks in proportion to one over the number of runs instead of one over the square root. That is a quadratic improvement, the same kind as Grover’s search offers over classical search. In fact QAE is built from Grover’s machinery and phase estimation, and it is the main reason those two ideas matter beyond searching.",
    "This lesson builds QAE from the ground up. We start with the sampling problem and its classical error, then see that the Grover operator is just a rotation by a known angle, then use phase estimation to read the angle. We work three examples with exact probabilities, measure the accuracy against classical sampling over a range of unknown probabilities, and discover a subtle point about heavy tails. We then build a small amplitude-estimation circuit you can run, check the results against the error bound proved by Brassard, Høyer, Mosca and Tapp, apply the method to counting, look at the published variants that avoid phase estimation, and finish with the limits.",
    "Every number here was computed for this site in NumPy 2.5.3, and the two circuit widgets are QuantumAtlas simulations that I checked gate by gate against the same NumPy model. The short program in the lesson was run exactly as printed. Theorems, error bounds and resource figures are attributed in the text to the paper or course page they come from, and each of those pages is listed in the references with a note on what was checked there.",
  ],
  youWillLearn: [
    "What amplitude estimation computes and why classical sampling is slow.",
    "How the Grover operator acts as a rotation by 2θ, where the unknown probability is sin²θ.",
    "How phase estimation turns that angle into a binary number, and how to convert the result back into a probability.",
    "Three worked examples, including one where the answer is exact and one where it is not.",
    "How the accuracy compares with classical sampling, with a computed table, and why the average squared error hides the speed-up.",
    "How to build a three-qubit amplitude-estimation circuit and read its output.",
    "What the error bound of Brassard, Høyer, Mosca and Tapp guarantees, and how to count marked items with it.",
    "Which published variants avoid phase estimation, and what a useful application is estimated to need.",
  ],
  prerequisites: [
    { slug: "quantum-phase-estimation", title: "Quantum Phase Estimation" },
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "amplitude-amplification", title: "Amplitude Amplification" },
  ],
  next: [
    { slug: "quantum-counting", title: "Quantum Counting" },
    { slug: "quantum-monte-carlo-speedups", title: "Quantum Speed-Ups for Monte Carlo" },
    { slug: "hhl-algorithm-explained", title: "The HHL Algorithm for Linear Systems" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
  ],
  checkedOn: "December 19, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every probability, error table, sampling simulation and circuit result was computed in NumPy 2.5.3, including gate-by-gate simulations of the circuits in Qiskit bit order (q0 rightmost), and the short program was run as printed. The circuit widgets are QuantumAtlas simulations. Each reference below was opened on 19 December 2026, and its note says what was checked on that page; claims from a paper’s body are only made where the full text was opened.",
  sections: [
    {
      id: "problem",
      heading: "The problem: estimating an unknown probability",
      blocks: [
        p("Suppose you have a process that, each time you run it, either succeeds or fails, and you do not know the probability of success. Call this unknown probability a. It could be the chance that a random trade loses money, the fraction of items in a list that pass a test, or the chance that a random sample of a simulation lands in some region. Your job is to estimate a to a chosen accuracy while running the process as few times as possible."),
        p("The classical method is straightforward. Run the process M times and count the successes. If you saw s successes, the estimate is s/M. Because each run is an independent coin flip with success probability a, the number of successes has a spread of √(M·a·(1−a)), so the estimate s/M has a typical error, called the standard error, of √(a(1−a)/M). To halve the error you need four times as many runs. To reduce it by a factor of 100 you need ten thousand times as many."),
        table(
          ["Runs M", "Standard error when a = 0.3", "Runs needed for error 0.01", "Runs needed for error 0.001"],
          [
            ["100", "0.0458", "2,100", "210,000"],
            ["1,000", "0.0145", "—", "—"],
            ["10,000", "0.0046", "—", "—"],
            ["1,000,000", "0.00046", "—", "—"],
          ],
          "Classical sampling for a = 0.3. The standard error is √(0.21/M). To reach error 0.01 takes 0.21/0.0001 = 2,100 runs; for error 0.001 it takes 0.21/0.000001 = 210,000."
        ),
        h3("What makes the quantum version possible"),
        p("The quantum version assumes that the process is given as a quantum operation, which we call A. Starting from the all-zeros state, A prepares a state in which some outcomes are labelled good and the rest bad. The probability of measuring a good outcome is a. In symbols, A|0⟩ = √a |good⟩ + √(1−a) |bad⟩. Here |good⟩ and |bad⟩ stand for normalised superpositions of all good and all bad basis states."),
        p("The classical method treats A as a random sampler and just runs it repeatedly. The quantum method uses A and its inverse as building blocks in a larger circuit, so the amplitudes of different runs interfere. The measurable result of that interference is a number that depends on a with much finer resolution per use of A."),
        callout("The assumption you must not forget", "QAE needs the process to be available as a quantum circuit A that you can run forwards and, for the Grover operator, also backwards. If your process is a black-box random number generator on a classical machine, you cannot plug it in. This is a real restriction, and it comes back in the limits section."),
      ],
    },
    {
      id: "rotation",
      heading: "The Grover operator is a rotation by 2θ",
      blocks: [
        p("Because the probability a is between 0 and 1, we can write it as a = sin²θ for an angle θ between 0 and π/2. Then A|0⟩ = sin θ |good⟩ + cos θ |bad⟩. The state lives in a two-dimensional plane spanned by |good⟩ and |bad⟩, and θ is the angle between the state and the |bad⟩ axis."),
        p("Grover’s algorithm uses two reflections. The first, S_χ, flips the sign of the good component. The second reflects the state about A|0⟩ itself, which is done by applying A†, flipping the sign of the all-zeros state, and applying A again. The combination of two reflections is a rotation. The Grover operator Q, defined as Q = −A S₀ A† S_χ, rotates the state in the good-bad plane by the angle 2θ. Each application of Q moves the state 2θ further toward |good⟩."),
        p("That definition is Equation 1 of Brassard, Høyer, Mosca and Tapp’s paper, where S₀ flips the sign of the all-zeros state and nothing else. Qiskit’s grover_operator documentation writes Q = A S₀ A† S_f with no minus sign, but it defines S₀ as 2|0⟩⟨0| − I, which is minus the S₀ above, so the two formulas describe the same operator. I checked this in the one-qubit model used below, where A = Ry(2θ): both formulas give the same 2 × 2 matrix, and that matrix is the rotation Ry(4θ), which turns a state by 2θ in the good-bad plane."),
        p("That gives the familiar formula: after k applications of Q, the probability of measuring a good outcome is sin²((2k + 1)θ). I checked this numerically for a = 0.3, so θ = 0.57964 radians. The first four values match the formula to five decimal places:"),
        table(
          ["Applications k", "P(good) from the circuit matrices", "sin²((2k+1)θ)"],
          [
            ["0", "0.3", "0.3"],
            ["1", "0.972", "0.972"],
            ["2", "0.05808", "0.05808"],
            ["3", "0.62901", "0.62901"],
            ["4", "0.76646", "0.76646"],
          ],
          "Check of the rotation picture for a = 0.3, using a one-qubit model with A = Ry(2θ), S_χ = Z and S₀ flipping the sign of |0⟩. The probability oscillates as the state rotates around the plane."
        ),
        h3("Eigenphases of Q"),
        p("A rotation by 2θ in a plane, viewed as a matrix acting on two-dimensional vectors, has two eigenvalues, e^(+2iθ) and e^(−2iθ). In phase-estimation language, an eigenvalue e^(2πiφ) has phase φ, so these two eigenvalues have phases φ = θ/π and φ = 1 − θ/π. I checked numerically that for a = 0.3 the eigenphases of Q are +0.18450506 and −0.18450506, in turns, and that θ/π = 0.18450506. Both agree."),
        p("The full text of Brassard, Høyer, Mosca and Tapp writes out the two eigenvectors and shows that the starting state A|0⟩ is a combination of them with coefficients of size 1/√2. In the one-qubit model I decomposed A|0⟩ into the two eigenvectors of Q numerically and found weights 0.5 and 0.5, as the formula says. This equal split is what makes the mirror outcomes in the next section appear with equal probability."),
        math([
          "a = sin²θ     Q rotates by 2θ     eigenvalues of Q:  e^(+2iθ), e^(−2iθ)",
          "phases:  φ = θ/π   and   1 − θ/π",
          "so  a = sin²(π·φ)",
        ], "The chain of identities that makes amplitude estimation work: if you can find φ, you can compute a."),
        p("This is the whole idea. The unknown probability is hiding in the eigenphase of Q. Phase estimation, from the previous lesson, is a tool for reading eigenphases. So we run phase estimation on Q."),
      ],
    },
    {
      id: "algorithm",
      heading: "The algorithm: phase estimation on the Grover operator",
      blocks: [
        ol(
          "Choose m, the number of counting qubits, and set M = 2ᵐ. This will decide the accuracy.",
          "Prepare the counting register in an equal superposition with Hadamard gates, and apply A to the working register, so the working register holds A|0⟩.",
          "Apply controlled powers of Q: counting qubit j controls Q raised to the power 2ʲ. In total this uses Q a number of times equal to 1 + 2 + … + 2^(m−1) = M − 1.",
          "Apply the inverse quantum Fourier transform to the counting register.",
          "Measure the counting register and read an integer y between 0 and M − 1.",
          "Convert: the estimate of the probability is ã = sin²(π·y/M)."
        ),
        p("Why does this work when the working register is not in an eigenstate of Q? Because A|0⟩ lies in the good-bad plane, and it is an equal-weight combination of the two eigenstates of Q, those with eigenvalues e^(+2iθ) and e^(−2iθ). Phase estimation on a superposition of eigenstates returns the phase of one of them at random. So y is near M·θ/π with probability about one half, and near M·(1 − θ/π) with probability about one half. The two outcomes, y and M − y, give the same estimate, because sin²(π(M − y)/M) = sin²(π − πy/M) = sin²(πy/M). The mirror image is harmless."),
        callout("Cost in units of A", "Each application of Q uses A once and A† once. The whole circuit uses Q a total of M − 1 times, so about 2(M − 1) + 1 uses of A or its inverse. For a rough comparison with classical sampling, we treat these as the M queries of the algorithm, up to a constant factor of about 2. Brassard, Høyer, Mosca and Tapp state the cost of their estimation routine as exactly M evaluations of f, the function that marks the good outcomes. Either way, the cost grows in proportion to M."),
      ],
    },
    {
      id: "examples",
      heading: "Three worked examples",
      blocks: [
        h3("Example 1: a = 0.5 with 3 counting qubits (exact)"),
        p("For a = 0.5 we get sin²θ = 0.5, so θ = π/4, and the phase is φ = θ/π = 1/4. With m = 3 counting qubits, M = 8, and φ = 1/4 = 2/8 is exactly representable. My simulation of the phase-estimation distribution gave probability 0.5 on y = 2 and 0.5 on y = 6, nothing else. The estimate from either is sin²(π·2/8) = sin²(π/4) = 0.5. It is exact."),
        h3("Example 2: a chosen to fit 4 counting qubits (exact)"),
        p("Take m = 4, so M = 16, and choose a = sin²(3π/16) = 0.30866. Then θ = 3π/16 and φ = 3/16, which is exactly three sixteenths. The simulation gave probability 0.5 on y = 3 and 0.5 on y = 13 (the mirror 16 − 3), and the estimate is sin²(3π/16) = 0.30866, exact again. So whenever the true phase is a multiple of 1/M, amplitude estimation returns the probability without error."),
        h3("Example 3: a = 0.3 with 4 counting qubits (not exact)"),
        p("Now a = 0.3, which gives θ = 0.5796 and φ = 0.18451. Then M·φ = 16 × 0.18451 = 2.952, very close to the integer 3 but not equal. The distribution is therefore concentrated on y = 3 and its mirror y = 13, with a little leakage elsewhere."),
        table(
          ["Outcome y", "Probability", "Estimate sin²(πy/16)"],
          [
            ["3", "0.4963", "0.30866"],
            ["13", "0.4963", "0.30866"],
            ["2", "0.0013", "0.14645"],
            ["14", "0.0013", "0.14645"],
            ["4", "0.0011", "0.5"],
            ["12", "0.0011", "0.5"],
          ],
          "Most likely outcomes for a = 0.3 and m = 4, from my calculation. The two mirror outcomes y = 3 and y = 13 give the same estimate, 0.30866, with total probability 0.9926."
        ),
        p("The estimate 0.30866 is within 0.0087 of the true 0.3. With probability 0.9926 the algorithm returns this value; the remaining 0.74% is spread over other outcomes. Note that 16 counting levels cannot represent 0.3 exactly, so the answer is the nearest available value."),
        p("This example is a little lucky, because M·φ = 2.952 happens to be so close to an integer. In general the probability of the best outcome is lower, as we saw in the phase-estimation lesson, where the best-outcome probability for a non-fitting phase stayed near 0.68. IBM’s phase-estimation course page proves a floor for it: an outcome within half a grid step of the true phase comes out with probability at least 4/π² ≈ 0.405. To see the typical accuracy we need to average over many values of a, which we do next."),
      ],
    },
    {
      id: "circuit",
      heading: "Build it: amplitude estimation on three and four qubits",
      blocks: [
        p("The smallest honest test of the whole algorithm uses one working qubit. Let A = Ry(2θ), so A|0⟩ = cos θ |0⟩ + sin θ |1⟩, and call |1⟩ the good outcome, so a = sin²θ. As shown above, Q is then the single-qubit rotation Ry(4θ), and the controlled power Q^(2ʲ) is a controlled Ry(4θ · 2ʲ). The circuit widget has no controlled-Ry gate, so each one is built from two CNOTs: Ry(α/2) on the working qubit, CNOT from the counting qubit, Ry(−α/2), CNOT again. When the counting qubit is 0 the two half-rotations cancel; when it is 1 the CNOTs flip the sign of the middle rotation, and the two halves add up to Ry(α)."),
        p("The counting qubits are q0 and q1 (and q2 in the second circuit); the working qubit is the highest-numbered one. After the controlled rotations comes the inverse quantum Fourier transform on the counting qubits, written out with Hadamards, controlled-phase gates with negative angles and a swap, as in the Fourier transform lesson. Only the counting qubits are measured, and the result is read with q0 as the rightmost bit."),
        circuit({
          title: "Amplitude estimation for a = 0.5 with two counting qubits",
          n: 3,
          cols: [
            [g.RY(2, Math.PI / 2), g.H(0), g.H(1)],
            [g.RY(2, Math.PI / 2)],
            [g.CX(0, 2)],
            [g.RY(2, -Math.PI / 2)],
            [g.CX(0, 2)],
            [g.RY(2, Math.PI)],
            [g.CX(1, 2)],
            [g.RY(2, -Math.PI)],
            [g.CX(1, 2)],
            [g.SWAP(0, 1)],
            [g.H(0)],
            [g.CP(0, 1, -Math.PI / 2)],
            [g.H(1)],
          ],
          measure: [0, 1],
          shots: 1024,
          predict: "A = Ry(π/2) makes a = 0.5, so θ = π/4 and the phase θ/π = 1/4 fits a two-bit grid exactly. q0 controls Q = Ry(π) and q1 controls Q² = Ry(2π). Which counting outcomes do you expect?",
          explain: "Only 01 and 11 appear, about half the shots each. They are y = 1 and its mirror y = 3 = 4 − 1, and both give the estimate sin²(π/4) = sin²(3π/4) = 0.5, which is exact. My NumPy simulation of these gates gives probability 0.5 on each and 0 elsewhere. Results show q0 as the rightmost bit. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Amplitude estimation for a = 0.3 with three counting qubits",
          n: 4,
          cols: [
            [g.RY(3, 2 * Math.asin(Math.sqrt(0.3))), g.H(0), g.H(1), g.H(2)],
            [g.RY(3, 2 * Math.asin(Math.sqrt(0.3)))],
            [g.CX(0, 3)],
            [g.RY(3, -2 * Math.asin(Math.sqrt(0.3)))],
            [g.CX(0, 3)],
            [g.RY(3, 4 * Math.asin(Math.sqrt(0.3)))],
            [g.CX(1, 3)],
            [g.RY(3, -4 * Math.asin(Math.sqrt(0.3)))],
            [g.CX(1, 3)],
            [g.RY(3, 8 * Math.asin(Math.sqrt(0.3)))],
            [g.CX(2, 3)],
            [g.RY(3, -8 * Math.asin(Math.sqrt(0.3)))],
            [g.CX(2, 3)],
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
          predict: "Now a = 0.3, so θ = 0.5796 and 8 · θ/π = 1.476, halfway between grid points 1 and 2. The eight possible estimates are sin²(πy/8): 0, 0.146, 0.5, 0.854 and 1. What will the histogram look like?",
          explain: "The weight splits over the two nearest grid points and their mirrors: 001 and 111 at about 0.236 each (estimate 0.146), 010 and 110 at about 0.194 each (estimate 0.5), then 000 at 0.052, 011 and 101 at 0.033 each and 100 at 0.022. No outcome gives 0.3, because three bits cannot represent it. My NumPy gate-by-gate simulation and the closed-form distribution agree to five decimals. Results show q0 as the rightmost bit. QuantumAtlas simulation.",
        }),
        p("The second circuit shows the cost of a coarse grid. The true value 0.3 sits between the available estimates 0.146 and 0.5, and the two together take 0.4726 + 0.3884 = 0.861 of the probability. Adding counting qubits refines the grid, which is what the accuracy tables below measure. In a real application the controlled powers of Q would not collapse to single rotations: each would be a controlled copy of the whole circuit A and its inverse, repeated 2ʲ times."),
      ],
    },
    {
      id: "accuracy",
      heading: "How accurate is it? A computed comparison with classical sampling",
      blocks: [
        p("A single example does not show the typical accuracy, because the error depends on how well the unknown phase fits the grid of 1/M. So I averaged over many values. I took 181 evenly spaced values of the true probability a from 0.05 to 0.95 and, for each, computed the exact probability distribution of the algorithm’s outcomes. From each distribution I extracted the median error, meaning the error that half of the runs fall below, and the 90th-percentile error. I then averaged these over the 181 values of a."),
        p("For classical sampling with M runs I used the standard error √(a(1−a)/M), averaged over the same values of a, and converted to a median and 90th percentile with the usual normal approximation (median about 0.6745 times the standard error, 90th percentile about 1.645 times). To compare fairly I used the same number M = 2ᵐ for both, remembering that the quantum circuit uses A about twice per unit of M, so the real quantum cost is up to about twice higher."),
        table(
          ["Counting qubits m", "M = 2ᵐ", "Quantum median error", "Classical median error (about)", "Quantum 90th-percentile error", "Classical 90th-percentile error (about)"],
          [
            ["4", "16", "0.0426", "0.0706", "0.1338", "0.1723"],
            ["6", "64", "0.0106", "0.0353", "0.0369", "0.0861"],
            ["8", "256", "0.00264", "0.0177", "0.00919", "0.0431"],
            ["10", "1,024", "0.00064", "0.0088", "0.0021", "0.0215"],
          ],
          "Computed accuracy, averaged over 181 values of a between 0.05 and 0.95. Each step of two extra counting qubits (a factor of 4 in M) cuts the quantum median error by about 4, but the classical one only by about 2."
        ),
        p("Look at the quantum median column: 0.0426, 0.0106, 0.00264, 0.00064. Each entry is about a quarter of the one before, while M grows by a factor of four. So the median error is proportional to 1/M. The classical column falls by half each time, which is the 1/√M law. At M = 1,024, the quantum median error is 0.00064 and the classical one is 0.0088, about fourteen times larger."),
        h3("The same comparison as a cost"),
        p("Turn the comparison around: for a target accuracy, how many runs does each method need? I took the quantum 90th-percentile error for each m, and computed how many classical runs give the same 90th-percentile error, averaged over a."),
        table(
          ["m", "Q applications M − 1", "Quantum 90th-percentile error", "Classical runs for the same error", "Classical ÷ quantum"],
          [
            ["4", "15", "0.1338", "27", "1.8"],
            ["6", "63", "0.0369", "362", "5.7"],
            ["8", "255", "0.0092", "5,829", "22.9"],
            ["10", "1,023", "0.0021", "111,605", "109.1"],
            ["11", "2,047", "0.0012", "355,128", "173.5"],
          ],
          "Cost comparison from my calculation. The ratio grows roughly in proportion to M. Because each Q uses A twice, the realistic gain in uses of A is about half the ratio shown."
        ),
        p("With very few counting qubits the quantum method has almost no advantage (a ratio of 1.8 at m = 4, which is about 1 after allowing for the factor of two in uses of A). The advantage appears when you want high accuracy: at 1,023 applications of Q the quantum method matches the accuracy that needs over a hundred thousand classical runs. The ratio jumps unevenly between rows (37 at m = 9, not shown, then 109 at m = 10) because the 90th percentile moves between grid points, but it grows roughly in proportion to M."),
        callout("A word on what this does and does not show", "This is a comparison of the number of uses of the underlying process, assuming that process is available as a quantum circuit. It says nothing about the time one use takes on real hardware, nor about the noise that the long circuit would accumulate."),
      ],
    },
    {
      id: "heavy-tail",
      heading: "A subtle point: the root-mean-square error hides the advantage",
      blocks: [
        p("In statistics, the standard way to summarise error is the root-mean-square error, the square root of the average squared error. When I computed it for the quantum algorithm, I found something that surprised me at first: it showed almost no advantage."),
        table(
          ["m", "M", "Quantum root-mean-square error", "Classical standard error"],
          [
            ["3", "8", "0.1556", "0.1481"],
            ["4", "16", "0.1145", "0.1047"],
            ["6", "64", "0.0563", "0.0524"],
            ["8", "256", "0.0285", "0.0262"],
            ["10", "1,024", "0.0137", "0.0131"],
          ],
          "Root-mean-square error of the quantum estimate versus the classical standard error, both averaged over a. The quantum value is not smaller; it is slightly larger and falls only like 1/√M."
        ),
        p("The reason is the shape of the outcome distribution. The probability of an outcome y far from the true value decays only like one over the square of the distance, which is a heavy tail. A rare outcome that is far off contributes a big squared error. Squaring weights these rare large errors strongly, and since the tail falls off slowly, the average squared error is dominated by them. The median and percentile errors, which ignore how far off the rare outcomes are, show the 1/M behaviour clearly."),
        p("This is a real feature of the basic algorithm, not a bug in my calculation: the same exact distribution gives a median error that scales as 1/M and a root-mean-square error that scales as 1/√M. It tells you how to state the claim honestly. The correct statement is that, with high probability, the error is of order 1/M. It is not that the average squared error is of order 1/M. When people say that QAE gives a quadratic speed-up, they mean the former, and that is how Brassard, Høyer, Mosca and Tapp state their result."),
        h3("The published guarantee"),
        p("Theorem 12 in the full text of Brassard, Høyer, Mosca and Tapp bounds the error of the estimate, using M evaluations of f, as follows."),
        math([
          "|ã − a|  ≤  2πk √(a(1 − a)) / M  +  k²π² / M²",
          "with probability at least 8/π² ≈ 0.811 for k = 1, and greater than 1 − 1/(2(k − 1)) for k ≥ 2",
        ], "The error bound of amplitude estimation (Theorem 12 of Brassard, Høyer, Mosca and Tapp). The leading term falls like 1/M."),
        p("This is a statement about how often the error is small, not about the average squared error, which fits what the tables above show. I tested it against the exact distributions. For each m in the table I scanned 499 values of a from 0.001 to 0.999 and recorded the smallest probability, over all those a, that the estimate lands within the bound."),
        table(
          ["m", "M", "Smallest P(within bound), k = 1", "Guaranteed (k = 1)", "Smallest P(within bound), k = 2", "Guaranteed (k = 2)"],
          [
            ["3", "8", "0.8710", "0.8106", "0.9571", "0.5"],
            ["4", "16", "0.8214", "0.8106", "0.9239", "0.5"],
            ["6", "64", "0.8113", "0.8106", "0.9020", "0.5"],
            ["8", "256", "0.8108", "0.8106", "0.9008", "0.5"],
            ["10", "1,024", "0.8106", "0.8106", "0.9006", "0.5"],
          ],
          "Exact check of Theorem 12, computed in NumPy. The bound is never violated. For k = 1 the worst case comes down to 8/π² as M grows, so in these tests the guarantee is close to tight; for k = 2 it is loose."
        ),
        example(
          "The bound for a = 0.3",
          "With m = 4 (M = 16) the k = 1 bound is 2π√0.21/16 + π²/256 = 0.1800 + 0.0386 = 0.2185. The estimate 0.30866 from Example 3 is well inside it, and the outcomes inside the bound carry probability 0.9975.",
          "With m = 8 (M = 256) the bound shrinks to 0.0114, and the probability of landing inside it is 0.9105.",
          "A value of M sixteen times larger made the bound about 19 times smaller, because the second term, π²/M², fades away and the first term falls like 1/M."
        ),
        callout("Why the distinction matters", "If you build a system that needs a guaranteed bound on the mean squared error, the basic algorithm as analysed here does not give the quadratic gain. Theorem 12 controls how often the error is large, not how large the rare errors are, and the mean squared error needs the second kind of information. Repeating the run and taking the median, covered below, shrinks the chance of a large error quickly."),
      ],
    },
    {
      id: "program",
      heading: "A short program for the outcome distribution",
      blocks: [
        p("The program below computes the exact distribution of the measurement outcomes of amplitude estimation for a chosen a and m. It does not simulate every gate; it uses the fact that the working register is an equal mixture of the two eigenstates of Q with phases θ/π and 1 − θ/π, and that phase estimation on an eigenstate with phase φ has a known outcome distribution. I ran exactly this listing for a = 0.3 and m = 4, and it printed the four rows shown in the comment, with total probability 1.0."),
        math([
          "import numpy as np",
          "",
          "def qae_distribution(a, m):",
          "    M = 2 ** m",
          "    theta = np.arcsin(np.sqrt(a))",
          "    phi = theta / np.pi",
          "    y = np.arange(M)",
          "    k = np.arange(M)",
          "",
          "    def phase_estimation(ph):            # outcome probabilities for a pure eigenphase",
          "        amp = np.exp(2j * np.pi * np.outer(ph - y / M, k)).sum(axis=1) / M",
          "        return np.abs(amp) ** 2",
          "",
          "    P = 0.5 * phase_estimation(phi) + 0.5 * phase_estimation(1 - phi)",
          "    estimate = np.sin(np.pi * y / M) ** 2",
          "    return P, estimate",
          "",
          "P, est = qae_distribution(0.3, 4)",
          "for i in np.argsort(-P)[:4]:",
          "    print(int(i), round(float(P[i]), 4), round(float(est[i]), 5))",
          "# prints:  3 0.4963 0.30866 / 13 0.4963 0.30866 / 14 0.0013 0.14645 / 2 0.0013 0.14645",
        ], "Exact outcome distribution of amplitude estimation. Output matches the worked Example 3."),
        p("The circuit widgets earlier in the lesson are the gate-level version of the same calculation. For a = 0.3 with three counting qubits, the gate-by-gate simulation and this formula give the same eight probabilities to five decimal places. For a real problem you would build A, S_χ and S₀ from gates for the actual process, and the controlled powers of Q would no longer reduce to single rotations."),
      ],
    },
    {
      id: "counting",
      heading: "Application: approximate counting",
      blocks: [
        p("One of the most natural uses is counting. Suppose a list has N items, an unknown number k of which are marked, and you can test membership with a quantum oracle. A uniform superposition over all items gives a marked item with probability a = k/N. Amplitude estimation then estimates a, and N times that estimate approximates k. Brassard, Høyer and Tapp’s 1998 abstract on quantum counting calls this its main result, built from Grover’s and Shor’s ideas, and says it can be seen as an amplitude estimation process. The later full paper by Brassard, Høyer, Mosca and Tapp states it as Theorem 13: with M evaluations of the marking function, the estimate t′ of the number of marked items t satisfies |t′ − t| ≤ 2π√(t(N − t))/M + π²N/M² with probability at least 8/π². The quantum counting lesson on this site works the same idea through with the Grover operator for N = 16 and N = 64."),
        example(
          "Counting k = 5 marked items among N = 1,024 with 8 counting qubits",
          "Here a = 5/1024 = 0.00488, θ = arcsin√a = 0.0699, and the estimate of k is N sin²(πy/256).",
          "In my calculation, the two mirror outcomes with the highest probability both give the estimate k̂ = 5.542, with total probability 0.7354. The next outcome gives 3.85 with total probability 0.1372, and the next gives 7.538 with probability 0.0398.",
          "So with probability about 0.74 the estimate is within 1 of the true count 5, and the possible estimates (3.85, 5.54, 7.54) form a coarse grid, so the exact value 5 is never returned.",
          "Theorem 13 with k = 1 gives the bound 2π√(5 × 1,019)/256 + π² × 1,024/65,536 = 1.752 + 0.154 ≈ 1.91. The estimates within 1.91 of 5 are 5.54 and 3.85, with total probability 0.8726, above the guaranteed 8/π² ≈ 0.811.",
          "The number of applications of Q is M − 1 = 255."
        ),
        p("For this small N the example is not impressive: scanning 1,024 items classically gives the exact count with 1,024 checks. Quantum counting becomes interesting when N is so large that scanning is infeasible and when a marked-item test is available as a fast quantum circuit. In such regimes the 1/M scaling of the estimate matters. The outcome distribution depends only on the ratio k/N and on M, not on how the oracle is built, so the numbers above carry over to any list with the same ratio; what changes with N is the cost of each oracle call."),
        h3("Estimating expectations: Monte Carlo"),
        p("The same trick estimates an average value of a random quantity, not just a probability. Montanaro’s 2015 paper gives a quantum algorithm that estimates the expected output of a subroutine with bounded variance and achieves a near-quadratic speed-up over the best possible classical algorithm. The abstract also says that, combined with quantum walks, the method speeds up the fastest known classical algorithms with rigorous guarantees for computing partition functions, and that it can estimate the total variation distance between probability distributions. The bounded-variance condition is part of the stated result, so the speed-up claim applies to subroutines whose output variance is bounded. The Monte Carlo lesson on this site follows this line further, with a worked option-pricing example and the resource estimates published for it."),
      ],
    },
    {
      id: "choose-m",
      heading: "Choosing m and repeating runs",
      blocks: [
        p("The cost table in the accuracy section already says how many counting qubits a target needs: m = 6 puts nine runs in ten within about 0.04 of the truth, m = 8 within about 0.01 and m = 10 within about 0.002, on average over a. Each extra counting qubit roughly halves the typical error and doubles the number of applications of Q, so the gain over classical sampling is largest where you want small errors."),
        p("When you use the algorithm, you also have to decide what to do with the result. A single run gives one value on a grid. To be safe you can repeat the whole algorithm a few times and take the median of the estimates, a standard trick for turning a result that is right with probability above one half into one that is right with very high probability. IBM’s phase-estimation course page makes the same point for phase estimation: repeating the procedure and taking the most common outcome makes a large error increasingly unlikely as runs are added. I simulated the median of r independent runs for a = 0.3, with 100,000 simulated repetitions of each experiment, so the last digit is uncertain."),
        table(
          ["Runs r", "m = 6: P(error ≤ 0.0474)", "m = 6: P(error > 0.1)", "m = 8: P(error ≤ 0.0114)", "m = 8: P(error > 0.1)"],
          [
            ["1", "0.935", "0.032", "0.911", "0.0097"],
            ["3", "0.993", "0.0015", "0.988", "0.0001"],
            ["5", "0.999", "0.0001", "0.998", "0 in 100,000"],
            ["9", "1.000", "0 in 100,000", "1.000", "0 in 100,000"],
          ],
          "Median of r runs for a = 0.3, simulated in NumPy. The thresholds 0.0474 and 0.0114 are the Theorem 12 bounds for M = 64 and M = 256. Each extra run costs another 2ᵐ − 1 applications of Q."
        ),
        p("The median removes the heavy tail fast. With m = 6, a single run misses by more than 0.1 about 3% of the time; the median of three runs does so about 0.15% of the time, for three times the cost. That is far cheaper than adding counting qubits to push the tail down, because two extra counting qubits multiply the cost by four."),
      ],
    },
    {
      id: "limits",
      heading: "Limits and honest caveats",
      blocks: [
        ul(
          "The process must be a quantum circuit. QAE needs A, and for the Grover operator also A†, as circuits. A classical simulator that you can only sample from cannot be used. Preparing the right state for a financial or physical model can itself be expensive; the Monte Carlo lesson on this site covers the loading step and what is published about its cost.",
          "The circuit is deep. The largest controlled power of Q is Q^(M/2), so the circuit length grows in proportion to the accuracy you want. A run with M = 1,024 uses 1,023 applications of Q in total, each containing A and A†, plus controls. This is far beyond what noisy hardware can do reliably. Preskill’s 2018 paper on the NISQ era describes near-term machines of roughly 50 to 100 qubits whose gate noise limits the size of circuit that can be run reliably, and that limit applies here.",
          "The advantage is quadratic, not exponential. Reaching accuracy ε needs about 1/ε uses of A, against about 1/ε² classically. For a modest quadratic gain on a quantum computer whose operations are slower and more expensive than classical ones, the break-even point can be far away. Chakrabarti and co-authors estimated it for derivative pricing: their abstract reports 8k logical qubits and a T-depth of 54 million for their benchmark problems, and says quantum advantage would need that program to run in about a second. That is about 18.5 nanoseconds per sequential layer of T gates, by my arithmetic.",
          "The error statement needs care. As shown in the heavy-tail section, the guarantee is about the typical error, not about the mean squared error.",
          "The classical baseline here is plain sampling. Classical variance-reduction methods lower the number of samples a classical estimate needs for many Monte Carlo problems, which moves the baseline; the comparison tables on this page do not include them.",
          "My tables are for a one-parameter problem. The accuracy figures average over the single unknown a and use an ideal noiseless model."
        ),
      ],
    },
    {
      id: "pitfalls",
      heading: "Common mistakes",
      blocks: [
        ul(
          "Forgetting the mirror outcome. The outcomes y and M − y give the same estimate; counting only one of them halves your apparent probability.",
          "Using sin²(y/M) instead of sin²(πy/M). The factor π comes from φ = θ/π.",
          "Treating the output as exact. Unless the true phase is a multiple of 1/M, the estimate is on a grid and has a distribution around the truth.",
          "Confusing amplitude estimation with amplitude amplification. Amplification boosts the probability of a good outcome by repeating Q; estimation measures what that probability was. Brassard, Høyer, Mosca and Tapp treat them as separate results: their amplification theorems (Theorems 2 to 4) find a good outcome, and Theorem 12 estimates its probability."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Frequently asked questions",
      blocks: [
        h3("Do I need to know a in advance?"),
        p("No, that is the point. The algorithm estimates an unknown a. For finding a good outcome without knowing a, Brassard, Høyer, Mosca and Tapp’s Theorem 3 gives a search that uses an expected Θ(1/√a) applications of A and its inverse when a > 0; for measuring a itself, Theorem 12 is the tool."),
        h3("What if a is very small?"),
        p("The angle θ is then about √a, so the phase φ = θ/π is small, and resolving it requires M large compared with 1/√a. In my counting example, a = 0.00488 and 8 counting qubits gave estimates on a grid of spacing about 1.7 in k. The first term of the Theorem 12 bound, 2π√(a(1 − a))/M, explains the pattern: the absolute error shrinks with √a, but the error relative to a grows like 1/(M√a). I computed median errors for two small values. For a = 0.01 (θ/π = 0.0319) the median error is 0.00039 with m = 6 and with m = 8, because both grids happen to have the point 0.00961 nearby, and 0.00022 with m = 10, about 2% of a. For a = 0.001 (θ/π = 0.0101) the median error is 0.00141 with m = 6, larger than a itself, 0.00035 with m = 8 and 0.00006 with m = 10, about 6% of a. So a rare event needs M well above 1/√a, here about 32 and 100, before the relative error is small."),
        h3("Can this run on today’s hardware?"),
        p("Only in tiny demonstrations. A run with 1,023 applications of Q is far too deep for current noisy devices, which is why people also study methods that use shorter circuits at the cost of more repetitions. Suzuki, Uno, Raymond, Tanaka, Onodera and Yamamoto proposed amplitude estimation without phase estimation: run circuits with different numbers of amplification steps, with no controlled Grover operators and no Fourier transform, and combine the measurement counts by maximum likelihood; their abstract reports simulations that reach nearly the optimal quantum speed-up. Grinko, Gacon, Zoufal and Woerner’s iterative amplitude estimation also uses only Grover iterations; their abstract states a rigorous quadratic speed-up over classical Monte Carlo up to a double-logarithmic factor, and an empirical study in which it needs fewer samples than other variants without phase estimation. The Monte Carlo lesson on this site compares these variants."),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["A phase estimation run on the Grover operator with m = 3 returns y = 2. What probability estimate does it give?", "ã = sin²(π · 2/8) = sin²(π/4) = 0.5."],
          ["Why do outcomes y and M − y give the same estimate?", "sin²(π(M − y)/M) = sin²(π − πy/M) = sin²(πy/M), because sin(π − x) = sin x."],
          ["How many applications of Q does a run with m = 6 use?", "2⁶ − 1 = 63."],
          ["For a = 0.3 and m = 4, what is the total probability of the estimate 0.30866?", "0.4963 + 0.4963 = 0.9926, from y = 3 and y = 13."],
          ["A classical sampler needs about how many runs for a standard error of 0.01 when a = 0.3?", "0.21 / 0.01² = 2,100 runs."],
          ["Why does the root-mean-square error of the quantum estimate fail to show a quadratic advantage?", "The outcome distribution has a heavy tail, so rare far-off outcomes dominate the average squared error, even though the median error scales as 1/M."],
          ["Evaluate the Theorem 12 bound (k = 1) for a = 0.5 and M = 64. How often is the estimate guaranteed to be within it?", "2π × 0.5/64 + π²/4096 = 0.0491 + 0.0024 = 0.0515. The theorem guarantees probability at least 8/π² ≈ 0.811."],
          ["In the three-qubit circuit for a = 0.5, why do only 01 and 11 appear?", "The phase θ/π = 1/4 fits the two-bit grid exactly, so the eigenvector with phase 1/4 gives y = 1 (01) and the one with phase 3/4 gives y = 3 (11), each with probability 0.5. Both give sin²(π/4) = 0.5."],
          ["In the four-qubit circuit for a = 0.3, what is the probability of the estimate 0.146, and why is 0.3 never returned?", "Outcomes 001 and 111 give 0.146, with 0.2363 each, so 0.4726 in total. With three counting qubits the only possible estimates are sin²(πy/8) = 0, 0.146, 0.5, 0.854 and 1, and 0.3 is not among them."],
          ["Why does Qiskit’s grover_operator formula Q = A S₀ A† S_f have no minus sign, while Brassard et al. write Q = −A S₀ A⁻¹ S_χ?", "Qiskit defines S₀ = 2|0⟩⟨0| − I, which is minus the S₀ of Brassard et al. (which flips the sign of |0⟩ only). The two minus signs cancel, and the operators are equal."],
          ["Counting k = 5 marked items among N = 1,024 with M = 256: what does the Theorem 13 bound give, and does the computed distribution respect it?", "2π√(5 × 1,019)/256 + π² × 1,024/65,536 ≈ 1.75 + 0.15 = 1.91. The estimates within 1.91 of 5 have total probability 0.8726, above 8/π² ≈ 0.811."],
          ["Chakrabarti et al. report a T-depth of 54 million that would have to run in about a second. How long can each layer of T gates take?", "1 s / 54,000,000 ≈ 1.85 × 10⁻⁸ s, about 18.5 nanoseconds per layer."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Amplitude Amplification and Estimation (full text)", url: "https://arxiv.org/pdf/quant-ph/0005055", publisher: "arXiv quant-ph/0005055, G. Brassard, P. Høyer, M. Mosca, A. Tapp (2000)", note: "Opened 19 December 2026 (full-text PDF). Checked the definition Q = −A S₀ A⁻¹ S_χ (Equation 1) with S₀ flipping only the zero state; the eigenvalues e^(±2iθ_a) with sin²θ_a = a, the eigenvectors and the decomposition of A|0⟩ with coefficients of size 1/√2; Theorems 2 to 4 on amplification with known and unknown a (expected Θ(1/√a) for QSearch); Theorem 12 (error bound 2πk√(a(1−a))/M + k²π²/M², probability at least 8/π² for k = 1 and above 1 − 1/(2(k−1)) for k ≥ 2, exactly M evaluations of f); and Theorem 13 (counting error 2πk√(t(N−t))/M + π²k²N/M²)." },
    { title: "Quantum Counting", url: "https://arxiv.org/abs/quant-ph/9805082", publisher: "arXiv quant-ph/9805082, G. Brassard, P. Høyer, A. Tapp (1998)", note: "Opened 19 December 2026 (abstract page). Checked that the main result combines ideas from Grover’s and Shor’s algorithms to perform approximate counting, and that the abstract says it can be seen as an amplitude estimation process." },
    { title: "Quantum speedup of Monte Carlo methods", url: "https://arxiv.org/abs/1504.06987", publisher: "arXiv:1504.06987, A. Montanaro (2015), Proc. R. Soc. A (DOI 10.1098/rspa.2015.0301)", note: "Opened 19 December 2026 (abstract page). Checked that the algorithm estimates the expected output of any randomised or quantum subroutine with bounded variance with a near-quadratic speed-up over the best possible classical algorithm, the application to partition functions together with quantum walks, and the estimation of total variation distance." },
    { title: "Amplitude estimation without phase estimation", url: "https://arxiv.org/abs/1904.10246", publisher: "arXiv:1904.10246, Y. Suzuki, S. Uno, R. Raymond, T. Tanaka, T. Onodera, N. Yamamoto (2019)", note: "Opened 19 December 2026 (abstract page). Checked that the method avoids controlled amplification operations and the Fourier transform, combines circuits with different numbers of amplification steps by maximum likelihood estimation, and that simulations reportedly reach nearly the optimal quantum speed-up." },
    { title: "Iterative Quantum Amplitude Estimation", url: "https://arxiv.org/abs/1912.05559", publisher: "arXiv:1912.05559, D. Grinko, J. Gacon, C. Zoufal, S. Woerner (2019)", note: "Opened 19 December 2026 (abstract page). Checked that the method uses only Grover iterations without phase estimation, the rigorous quadratic speed-up up to a double-logarithmic factor, and the empirical comparison with other variants that avoid phase estimation." },
    { title: "A Threshold for Quantum Advantage in Derivative Pricing", url: "https://arxiv.org/abs/2012.03819", publisher: "arXiv:2012.03819, S. Chakrabarti, R. Krishnakumar, G. Mazzola, N. Stamatopoulos, S. Woerner, W. J. Zeng (2020)", note: "Opened 19 December 2026 (abstract page). Checked the reported resources for the benchmark problems: 8k logical qubits, T-depth of 54 million, and the statement that advantage would need the program to run in about a second. The nanoseconds-per-layer figure is my arithmetic." },
    { title: "Quantum Computing in the NISQ era and beyond", url: "https://arxiv.org/abs/1801.00862", publisher: "arXiv:1801.00862, J. Preskill (2018), Quantum 2, 79", note: "Opened 19 December 2026 (abstract page). Checked the description of near-term devices with roughly 50 to 100 qubits and the statement that gate noise limits the size of circuits that can be run reliably." },
    { title: "Fundamentals of quantum algorithms: Phase estimation procedure", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure", publisher: "IBM Quantum Learning", note: "Opened 19 December 2026. Checked the outcome probability formula for phase estimation, the bound of at least 4/π² ≈ 0.405 for the best approximation, the use of 2^m − 1 controlled-U operations, and the remark that repeating and taking the most common outcome makes large errors increasingly unlikely." },
    { title: "grover_operator", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.grover_operator", publisher: "Qiskit API documentation, IBM Quantum", note: "Opened 19 December 2026. Checked the definition Q = A S₀ A† S_f with S₀ = 2|0⟩⟨0| − I and S_f the phase oracle, the note that the default implementation uses the negative of S₀ as a harmless global phase, and the citation of Brassard, Høyer, Mosca and Tapp for general A." },
  ],
};
