import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check } from "../lessonBuild";

export const hhlLesson: Lesson = {
  slug: "hhl-algorithm-explained",
  level: 3,
  levelTitle: "Algorithms",
  title: "The HHL Algorithm: Solving Linear Systems on a Quantum Computer, and the Fine Print",
  seoTitle: "HHL Algorithm Explained: Quantum Linear Systems, Worked 2×2 Example with Full Circuit Simulation, Condition Number, Success Probability and the Four Caveats",
  description:
    "A complete lesson on the HHL quantum algorithm for linear systems: what it solves, a fully worked 2×2 example with exact numbers from a circuit-level simulation, the role of eigenvalues and the condition number, success probability, resource scaling, and the four caveats that decide when the speed-up is real.",
  intro: [
    "Solving a system of linear equations is one of the most common tasks in science and engineering. Given a matrix A and a vector b, find the vector x such that A x = b. Many numerical methods end by solving a large linear system. In November 2008 Aram Harrow, Avinatan Hassidim and Seth Lloyd posted a quantum algorithm for this task, now called HHL after their initials, with a startling claim: its running time depends only on the logarithm of the size of the matrix.",
    "That claim made HHL famous, and it is also easy to misread. The algorithm does not output the solution vector x. It outputs a quantum state whose amplitudes are proportional to x, and reading that state out in full would cost as much as the classical computation. The honest picture is a precise, conditional statement about a precise, narrow task. In this lesson we build that picture step by step.",
    "We start with what a linear system and its condition number are, using computed examples. Then we explain the algorithm in four steps, work a 2×2 example by hand, and check it against a circuit-level simulation I wrote, which reproduces the hand calculation exactly, including a success probability of 0.625. We then see what happens when the eigenvalues do not fit the clock, look at the resource scaling and at the four caveats raised in Scott Aaronson’s article, and finish with the later algorithms that improved HHL and the classical dequantization results that limit it.",
    "As in earlier lessons, no Qiskit was available to me, so all numbers come from my own NumPy calculations. I describe exactly what each computation did. Where I use a claim from a paper I say which paper and I limit it to what I read.",
  ],
  youWillLearn: [
    "What a linear system is, and what the condition number measures, with a computed example of a badly conditioned system.",
    "The four steps of HHL: encode b, estimate eigenvalues, rotate an ancilla, and undo the estimation.",
    "A 2×2 example worked by hand and checked by simulation, with the success probability.",
    "Why the algorithm outputs a state and not a list of numbers, and what that means in practice.",
    "How the condition number and the precision affect the cost.",
    "How the output degrades when the eigenvalues do not fit the clock, from a circuit-level simulation.",
    "The four caveats that decide whether HHL gives an exponential speed-up.",
    "Which later papers improved the dependence on κ and on precision, and where classical sampling algorithms match the quantum ones.",
  ],
  prerequisites: [
    { slug: "quantum-phase-estimation", title: "Quantum Phase Estimation" },
    { slug: "linear-algebra-for-quantum-computing", title: "Linear Algebra for Quantum Computing" },
  ],
  next: [
    { slug: "quantum-singular-value-transformation", title: "Quantum Singular Value Transformation" },
    { slug: "linear-combination-of-unitaries", title: "Linear Combination of Unitaries" },
    { slug: "quantum-machine-learning-introduction", title: "Quantum Machine Learning: An Introduction" },
  ],
  checkedOn: "December 19, 2026",
  refsNote:
    "The explanations, examples and numbers in this lesson were written and computed for this site: the 2×2 examples, the condition-number example, the tables and the circuit-level HHL simulations were all computed in NumPy 2.5.3. Each reference below was opened on 19 December 2026, and its note says what was checked on the page; for the HHL paper and the Gilyén, Lloyd and Tang paper I read the full text, for the other arXiv papers the abstract page.",
  sections: [
    {
      id: "problem",
      heading: "The problem: Ax = b",
      blocks: [
        p("A linear system is a set of equations in which each unknown appears only to the first power, for example 1.5x₁ + 0.5x₂ = 1 and 0.5x₁ + 1.5x₂ = 0. Written compactly, A x = b, where A is a square table of numbers called a matrix, x is the list of unknowns and b is the list of right-hand sides. Solving the system means finding x. For a matrix with N rows and N columns, the textbook method, Gaussian elimination, removes one unknown at a time. Clearing column k below the diagonal updates (N − k) rows of (N − k + 1) entries each, so the forward pass costs the sum of (N − k)(N − k + 1) over k = 1 to N − 1 multiply-add pairs. I evaluated that sum: 41,650 for N = 50, close to N³/3 = 41,667. For a million unknowns, N³/3 is about 3.3 × 10¹⁷, which is why people use smarter methods for special matrices."),
        p("The abstract of the HHL paper gives the classical comparison it uses: for a sparse N×N matrix, meaning one where each row has only a few non-zero entries, with condition number κ, the best classical algorithms take time of order N√κ. The full text, Section III, names the method behind that figure, the conjugate gradient method, and gives O(Ns√κ log(1/ε)) for a positive definite matrix with s non-zero entries per row, with √κ replaced by κ when the matrix is not positive definite. We will define κ in a moment. The point is that classical methods have to touch all N entries of the answer, so their cost grows at least linearly with N."),
        h3("A small system worked by hand"),
        p("Take the matrix A with rows (1.5, 0.5) and (0.5, 1.5), and the vector b = (1, 0). Solving by elimination gives x = (0.75, −0.25). Check: 1.5 × 0.75 + 0.5 × (−0.25) = 1.125 − 0.125 = 1, and 0.5 × 0.75 + 1.5 × (−0.25) = 0.375 − 0.375 = 0. Both equations hold. This is the example we will follow through the whole lesson."),
        h3("Eigenvalues and the condition number"),
        p("Matrices like this one have special directions, called eigenvectors, along which the matrix acts by simple stretching: A v = λ v, where λ is the eigenvalue. For our A the eigenvalues are λ₁ = 1 and λ₂ = 2, with eigenvectors v₁ = (1, −1)/√2 and v₂ = (1, 1)/√2. I confirmed these with a numerical eigenvalue routine. The condition number κ is the ratio of the largest to the smallest eigenvalue size, here 2/1 = 2. It measures how lopsided the stretching is."),
        p("Why do we care? Because solving Ax = b means undoing the stretching, which divides each component of b by the matching eigenvalue. A tiny eigenvalue means a huge division, so small changes in b can cause large changes in x. This is the meaning of an ill-conditioned system, and it matters for HHL because the algorithm’s cost grows with κ."),
        example(
          "A badly conditioned system, computed",
          "Take A with rows (1, 0.99) and (0.99, 1). Its eigenvalues are 0.01 and 1.99, so κ = 199. I computed this with a numerical routine.",
          "For b = (1, 1) the solution is x = (0.50251, 0.50251). Now change the second entry of b by 0.01 to get (1, 1.01), a change of 0.71% in the length of b. The new solution is (0.00503, 1.00503). The solution changed by 99.5% of its length.",
          "For b = (1, −1) the solution is x = (100, −100), a hundredfold amplification. Changing the second entry to −0.99 gives (99.50, −99.50), a change of only about 0.5%.",
          "The difference is direction. The vector (1, 1) is an eigenvector with the large eigenvalue 1.99, so its solution is small (0.5), and the small change in b, which has a component along the small-eigenvalue direction, is amplified a hundredfold relative to it. The vector (1, −1) already lies along the small-eigenvalue direction, so its solution is already huge, and the same small change barely matters in relative terms.",
          "The lesson: when κ is large, whether the answer is stable depends on the direction of b, and in the worst direction a 0.7% error in the input can change the output by nearly 100%."
        ),
        callout("Remember this number", "The condition number κ appears twice in the story of HHL: it controls how hard the classical problem is, and it controls how much the quantum algorithm costs. A quantum algorithm cannot make a badly conditioned problem easy."),
      ],
    },
    {
      id: "idea",
      heading: "The idea behind HHL in four steps",
      blocks: [
        p("HHL treats the vector b as a quantum state, which we write |b⟩ and which has the entries of b, normalised, as its amplitudes. With n qubits you can store N = 2ⁿ numbers as amplitudes, so a million-entry vector needs only 20 qubits and a billion-entry vector needs 30. The algorithm’s output is the state |x⟩, proportional to the solution vector. I call this the state encoding. Whether you can prepare |b⟩ cheaply is one of the caveats we will return to."),
        p("The algorithm exploits the fact that A is easy to understand in its eigenbasis. Write b as a combination of eigenvectors: b = Σⱼ βⱼ vⱼ. Then the solution is x = Σⱼ (βⱼ / λⱼ) vⱼ. Each component is just divided by its eigenvalue. HHL performs these divisions in superposition, on all components at once. There are four steps."),
        ol(
          "Prepare |b⟩ in the main register. In the eigenbasis this state is Σⱼ βⱼ |vⱼ⟩.",
          "Run phase estimation using the evolution operator e^(iAt) for some time t. This is the same circuit as in the phase estimation lesson, with U = e^(iAt) and the eigenvectors of A as its eigenstates. It writes an estimate of each eigenvalue λⱼ into a clock register, so the state becomes Σⱼ βⱼ |vⱼ⟩|λ̃ⱼ⟩.",
          "Add an ancilla qubit and rotate it, controlled on the clock value, so that its amplitude of |1⟩ equals C/λ̃ⱼ, where C is a constant chosen no larger than the smallest eigenvalue. The state becomes Σⱼ βⱼ |vⱼ⟩|λ̃ⱼ⟩ (√(1 − C²/λⱼ²)|0⟩ + (C/λⱼ)|1⟩).",
          "Undo the phase estimation so the clock register returns to |0⟩, then measure the ancilla. If it reads 1, the main register is in the state proportional to Σⱼ (βⱼ/λⱼ) |vⱼ⟩, which is |x⟩. If it reads 0, discard and start again."
        ),
        p("Two conventions from the HHL full text make this concrete. Section I scales A so that its singular values lie between 1/κ and 1, and Section II takes C = O(1/κ), so that C/λ never exceeds 1 for eigenvalues of at least 1/κ. Step 3 is where the actual division happens, encoded in the amplitude of the ancilla. Step 4’s measurement keeps only the part of the state where the ancilla is 1; that selects the 1/λ amplitudes and throws away the rest, which is why the result is a state proportional to the solution. The probability of seeing 1 is not 1, and we will compute it."),
        math([
          "|b⟩  →  Σⱼ βⱼ |vⱼ⟩                                  (step 1)",
          "     →  Σⱼ βⱼ |vⱼ⟩ |λ̃ⱼ⟩                            (step 2: phase estimation)",
          "     →  Σⱼ βⱼ |vⱼ⟩ |λ̃ⱼ⟩ (… |0⟩ + (C/λⱼ) |1⟩)       (step 3: controlled rotation)",
          "     →  after undoing step 2 and measuring the ancilla as 1:   |x⟩ ∝ Σⱼ (βⱼ/λⱼ) |vⱼ⟩",
        ], "The four steps of HHL on the eigenbasis components. The factor 1/λⱼ enters through the ancilla rotation."),
        p("The abstract of the original paper says the algorithm estimates the expectation value of an operator associated with x, such as x†Mx, rather than finding the whole solution vector x. That is the same point: the output is a state, and you extract limited information from it by measuring."),
      ],
    },
    {
      id: "worked",
      heading: "The 2×2 example, by hand and by simulation",
      blocks: [
        p("Let us run the algorithm on A with rows (1.5, 0.5) and (0.5, 1.5) and b = (1, 0). From the eigendecomposition, b = (v₁ + v₂)/√2, since v₁ = (1, −1)/√2 and v₂ = (1, 1)/√2 add to (2, 0)/√2 = (√2, 0), and dividing by √2 gives (1, 0). So the components are β₁ = β₂ = 1/√2 = 0.7071."),
        h3("Step by step"),
        ul(
          "Step 1: the main register holds |b⟩ = (|v₁⟩ + |v₂⟩)/√2.",
          "Step 2: choose the evolution time t₀ = 2π/4, so the eigenvalue 1 gives a phase of 1/4 and the eigenvalue 2 gives a phase of 2/4. With two clock qubits (four levels) these are exactly representable. The clock register then holds |01⟩ for v₁ and |10⟩ for v₂. My simulation gave clock probabilities 0, 0.5, 0.5, 0 for the values 0, 1, 2, 3, as expected.",
          "Step 3: set C = 1, the smallest eigenvalue. The ancilla amplitudes for |1⟩ are C/λ₁ = 1 for the first component and C/λ₂ = 0.5 for the second.",
          "Step 4: after undoing the phase estimation, the part of the state with the ancilla in |1⟩ is (1/√2)(1·|v₁⟩ + 0.5·|v₂⟩). Its squared length is (1/2)(1 + 0.25) = 0.625. That is the probability of reading 1."
        ),
        p("The normalised output is therefore proportional to |v₁⟩ + 0.5|v₂⟩. Expressed in the ordinary basis, with v₁ = (1, −1)/√2 and v₂ = (1, 1)/√2, that is (1, −1)/√2 + 0.5(1, 1)/√2 = (1.5, −0.5)/√2, which is proportional to (0.75, −0.25), the classical solution. After normalising, the state is (0.94868, −0.31623)."),
        table(
          ["Quantity", "Hand calculation", "Circuit-level simulation"],
          [
            ["Success probability P(ancilla = 1)", "(1/2)(1 + 1/4) = 0.625", "0.625"],
            ["Output state (normalised)", "(0.94868, −0.31623)", "(0.94868, −0.31623)"],
            ["Exact solution direction x/‖x‖", "(0.94868, −0.31623)", "(0.94868, −0.31623)"],
            ["Overlap squared with the exact direction", "1", "1.0 (to 8 decimals)"],
            ["Clock distribution before rotation", "0.5 on |01⟩, 0.5 on |10⟩", "0, 0.5, 0.5, 0"],
          ],
          "Results of the 2×2 example. The simulation is my own four-qubit matrix simulation: two clock qubits, one data qubit and one ancilla, with exact phase estimation because the eigenvalues fit the clock."),
        p("I also wrote a matrix-level simulation of the full four-qubit circuit: Hadamards on the clock, controlled powers of e^(iAt₀), the inverse quantum Fourier transform, the controlled ancilla rotations, and then the inverse of all those steps. It gave a success probability of 0.625 and an output identical to the exact solution direction to eight decimal places, matching the hand calculation, which uses only the eigen-decomposition."),
        p("The example has one convenient feature: its eigenvalues were chosen so that two clock qubits represent them exactly. The next section removes that convenience."),
      ],
    },
    {
      id: "inexact",
      heading: "When the eigenvalues do not fit the clock",
      blocks: [
        p("Take A with rows (1.7, 0.7) and (0.7, 1.7) and the same b = (1, 0). Its eigenvalues are 1 and 2.4, with the same eigenvectors as before, and the exact solution is x = (17/24, −7/24) = (0.70833, −0.29167), whose normalised direction is (0.92468, −0.38075). Check: 1.7 × 17/24 − 0.7 × 7/24 = (28.9 − 4.9)/24 = 1. With the same evolution time t₀ = 2π/4, the eigenvalue 1 gives phase 0.25, which any clock of two or more qubits holds exactly, but 2.4 gives phase 0.6, which no binary fraction equals. The ideal output with C = 1 has success probability 0.5 + 0.5/2.4² = 0.58681."),
        p("I ran the same circuit-level simulation with t clock qubits for t = 2 to 7: Hadamards on the clock, controlled powers of e^(iAt₀), an inverse Fourier transform, an ancilla rotation by min(1, C/λ̃) where λ̃ = 4y/2ᵗ is the eigenvalue that clock value y stands for (no rotation for y = 0), and then the inverse of the phase estimation. I then kept the runs where the ancilla reads 1 and compared the data qubit with the exact solution direction, tracing out the clock."),
        table(
          ["Clock qubits t", "P(ancilla = 1)", "Fidelity with exact direction", "Infidelity", "Clock back in |0…0⟩"],
          [
            ["2", "0.62484", "0.97198", "2.8 × 10⁻²", "0.96852"],
            ["3", "0.58802", "0.99495", "5.1 × 10⁻³", "0.99409"],
            ["4", "0.59459", "0.99368", "6.3 × 10⁻³", "0.99263"],
            ["5", "0.59007", "0.99879", "1.2 × 10⁻³", "0.99861"],
            ["6", "0.58977", "0.99842", "1.6 × 10⁻³", "0.99816"],
            ["7", "0.58695", "0.99970", "3.0 × 10⁻⁴", "0.99964"],
          ],
          "My circuit-level simulation of HHL for eigenvalues 1 and 2.4. Fidelity is ⟨x|ρ|x⟩ for the normalised exact solution x and the data qubit’s state ρ after post-selection. The last column is the probability, given success, that the clock has returned exactly to all zeros."
        ),
        p("Three things are visible. The error does not vanish for any clock size, because the phase 0.6 is never exact. It falls overall, by about a factor of 90 from t = 2 to t = 7, but not at every step: t = 4 is slightly worse than t = 3, because the nearest clock values to 0.6 happen to land less favourably. And the clock does not fully return to zero, because the rotation angle differs between the clock values that share the smeared-out estimate, so uncomputing leaves a little of the clock entangled with the data. The success probability also wobbles around the ideal 0.58681."),
        p("The HHL full text treats this error analytically. Its stated running time, Õ(log(N) s² κ²/ε) in Section II, carries a factor 1/ε for precision ε, which is the cost of running phase estimation long enough. Childs, Kothari and Somma’s abstract describes exactly this phase-estimation dependence as the bottleneck that their later algorithm removes, as the section on later improvements explains."),
      ],
    },
    {
      id: "probability",
      heading: "The success probability and the choice of C",
      blocks: [
        p("The ancilla reads 1 with a probability that depends on the eigenvalues, on how b is split among them, and on the constant C. In general, the probability is the sum over components of |βⱼ|² times (C/λⱼ)². In words: each eigencomponent contributes its weight times the square of its ancilla amplitude."),
        math([
          "P(success)  =  C²  ·  Σⱼ  |βⱼ|² / λⱼ²",
        ], "Success probability of one run of HHL. The constant C must be no larger than the smallest eigenvalue, so that C/λⱼ never exceeds 1."),
        p("For our example, with β₁² = β₂² = 0.5 and eigenvalues 1 and 2, the sum is 0.5/1 + 0.5/4 = 0.625, and with C = 1 the success probability is 0.625, as the simulation found. The constant C is a design choice that must be at most the smallest eigenvalue, or else the amplitude C/λ for the smallest eigenvalue would exceed 1, which is not allowed for an amplitude. Making C larger helps, so you choose it as large as is allowed. Making it smaller makes the success probability drop with its square:"),
        table(
          ["Choice of C", "Success probability (my calculation)", "Expected repetitions per success"],
          [
            ["1.0 (equal to the smallest eigenvalue)", "0.625", "1.6"],
            ["0.5", "0.15625", "6.4"],
            ["0.25", "0.03906", "25.6"],
          ],
          "Effect of C in the 2×2 example. The success probability is C² × 0.625, so halving C divides the probability by four. The expected number of repetitions is one over the probability. The QSVT lesson reaches the C = 0.5 row by another road: it divides this A by 2 and applies a polynomial approximating δ/(2x) with δ = 0.5, which acts like C/λ with C = 0.5, and finds a flag probability of 0.15603 against the exact 0.15625."),
        p("Each failed run costs a full run of the circuit, so a low success probability multiplies the cost. The abstract of Brassard, Høyer, Mosca and Tapp’s paper says that amplitude amplification finds a good element with about 1/√a applications of the algorithm and its inverse, where a is the success probability, instead of about 1/a plain repetitions. The HHL full text uses exactly this: Section II says that with amplitude amplification O(κ) repetitions suffice, and Appendix A refines it to at most 4κ repetitions for a constant success probability. In the scaled setting the success probability can be as small as about 1/κ², so this is the step from κ² plain repetitions down to order κ."),
        h3("Why the condition number drives the cost"),
        p("In a real problem the matrix is scaled so that its largest eigenvalue is at most 1, which makes the smallest eigenvalue about 1/κ. Then C must be about 1/κ, the success probability involves 1/κ², and the phase estimation must resolve eigenvalues as small as 1/κ. I derive here only the resolution part, from the counting rule in the phase estimation lesson: to tell apart eigenvalues near 1/κ to a relative precision δ, the clock must resolve phases of about δ/κ, so it needs about log₂(κ/δ) qubits, and the evolution operator must be applied about κ/δ times in total."),
        table(
          ["Condition number κ", "Relative precision δ", "Clock qubits t ≈ ⌈log₂(κ/δ)⌉", "Applications of e^(iAt₀) about 2ᵗ − 1"],
          [
            ["10", "0.1", "7", "127"],
            ["100", "0.1", "10", "1,023"],
            ["1,000", "0.1", "14", "16,383"],
          ],
          "A rough estimate of the phase-estimation cost, from my own application of the 2ᵗ − 1 counting rule. These are not figures from the HHL paper, and the full algorithm has other factors I did not include."),
        p("The pattern is that the number of evolution steps grows in proportion to κ. Combine that with the order-κ repetitions from amplitude amplification and you get the κ² in the HHL paper’s stated running time, Õ(log(N) s² κ²/ε). Ambainis later reduced the κ dependence to nearly linear, and Aaronson’s article describes the running time as growing nearly linearly with κ. Since the HHL paper reports the classical baseline as N√κ, both methods depend on κ, and the relative advantage is about the factor N versus log N."),
      ],
    },
    {
      id: "other-b",
      heading: "How the right-hand side changes the success probability",
      blocks: [
        p("The success probability depends on the direction of b, because b decides how much weight falls on each eigenvector, and the small-eigenvalue components contribute more. I ran the ideal output for several choices of b in the same 2×2 system, always with C = 1, and compared the output with the exact normalised solution."),
        table(
          ["b (normalised)", "Weights on v₁ (λ = 1) and v₂ (λ = 2)", "Success probability", "Output state", "Matches exact solution?"],
          [
            ["(1, 0)", "0.5 and 0.5", "0.625", "(0.94868, −0.31623)", "Yes"],
            ["(0, 1)", "0.5 and 0.5", "0.625", "(−0.31623, 0.94868)", "Yes"],
            ["(0.7071, 0.7071)", "0 and 1", "0.25", "(0.70711, 0.70711)", "Yes"],
            ["(0.7071, −0.7071)", "1 and 0", "1.0", "(0.70711, −0.70711)", "Yes"],
            ["(0.6, 0.8)", "0.02 and 0.98", "0.265", "(0.48564, 0.87416)", "Yes"],
            ["(0.8, 0.6)", "0.02 and 0.98", "0.265", "(0.87416, 0.48564)", "Yes"],
          ],
          "Ideal HHL output for six right-hand sides, computed by me with the eigen-decomposition listing. The output always points along the exact solution; only the success probability changes."),
        p("Three patterns are visible. First, the output is always the exact solution direction, which is the whole point of the algorithm. Second, when b lies entirely along the eigenvector with the smaller eigenvalue, v₁, the success probability is 1, because the ancilla amplitude C/λ₁ equals 1. When b lies entirely along v₂, the probability is (1/2)² = 0.25. Third, a b that is mostly along the large-eigenvalue direction, like (0.6, 0.8), has low success probability, 0.265. The right-hand sides whose solution is large are the ones that succeed most often, which makes sense: success means the solution component survived the scaling by C, and a large solution survives better."),
        callout("A useful mental model", "The probability of success is the squared size of the unnormalised solution when A is scaled so its smallest eigenvalue is C. A right-hand side that produces a short solution gives a low success probability, and the algorithm must be repeated more often."),
        p("In the 2×2 case the repetitions needed are 1.6 on average for the first row and 4 for the third row. For a large system with a bad direction of b, the number can grow large, and this effect adds to the cost from the condition number."),
      ],
    },
    {
      id: "scale",
      heading: "What the logarithm means in numbers",
      blocks: [
        p("To get a feeling for the claim that the dependence on N is logarithmic, look at how many qubits the state |b⟩ needs and compare with the classical baseline of order N√κ from the abstract."),
        table(
          ["Qubits n for |b⟩", "Matrix dimension N = 2ⁿ"],
          [
            ["10", "1,024"],
            ["20", "1,048,576"],
            ["30", "1,073,741,824"],
            ["40", "1,099,511,627,776"],
            ["50", "1,125,899,906,842,624"],
          ],
          "Number of amplitudes stored by n qubits. The exponential growth of N in n is the source of the logarithmic dependence."
        ),
        table(
          ["N", "Condition number κ", "Classical baseline N√κ (order of magnitude)"],
          [
            ["1,000,000", "10", "about 3.2 million"],
            ["1,000,000", "100", "10 million"],
            ["1,000,000,000", "100", "10 billion"],
          ],
          "The classical baseline from the abstract, evaluated for three cases. These are scale estimates for the cost expression N√κ and are not run times."
        ),
        p("A billion unknowns corresponds to 30 qubits for |b⟩. That is a small register, and it is the reason the algorithm is so striking on paper. But the table must be read with the caveats. To use the 30-qubit register, you must be able to load a billion-entry vector into it quickly, apply the matrix evolution efficiently, keep κ small, and be content with a global property of the answer. If any of those conditions fails, the advantage can vanish, as Aaronson’s article argues."),
        p("There is also a comparison that is easy to forget. The classical baseline in the abstract is for finding the whole solution vector, N numbers. The quantum algorithm gives one global quantity. These are different tasks, and comparing their costs directly is the kind of apples-to-oranges comparison that the fine-print article warns about. A fair comparison asks how fast a classical algorithm could compute the same global quantity, given the same kind of access to the data."),
      ],
    },
    {
      id: "caveats",
      heading: "The fine print: four caveats",
      blocks: [
        p("The abstract of the HHL paper describes the quantum runtime as polynomial in log N and κ, an exponential improvement over the best classical algorithm. Scott Aaronson’s article “Quantum machine learning algorithms: read the fine print” lists four caveats to this headline. I summarise them in my own words."),
        ol(
          "Input. The vector b must be loaded into a quantum state |b⟩ quickly. In general that takes a quantum random-access memory and a fairly uniform b. If preparing |b⟩ takes a number of steps that grows as a power of N, then, in the article’s words, the exponential speed-up of HHL vanishes in the very first step.",
          "Applying the evolution. The quantum computer must apply e^(−iAt) efficiently. That is feasible for a sparse matrix with a suitable quantum memory, but if it takes a power of N in time, the speed-up disappears.",
          "The condition number. The matrix must be well-conditioned. The runtime grows nearly linearly with κ, so if κ grows like a power of N, the speed-up is gone.",
          "The output. HHL outputs a quantum state, not the solution vector. Measuring reveals only limited statistics, such as an inner product. Learning one particular entry of x generally takes about N repetitions, which again eliminates the speed-up."
        ),
        p("Each caveat can be seen in our computed examples. The input caveat corresponds to step 1 of the algorithm, which my simulations simply assumed. The evolution caveat corresponds to step 2, where I built the matrix e^(iAt₀) by exponentiating the 2×2 matrix, which is trivial at this size but is the expensive part in general. The condition number caveat is the 199-versus-2 example, where the stability of the answer depends on the direction of b. The output caveat is visible in the fact that our final answer was a state, and to see its two numbers (0.94868 and −0.31623) we would need many measurements."),
        table(
          ["Caveat", "What must hold for the exponential speed-up", "What happens if it fails"],
          [
            ["Input", "|b⟩ can be prepared in time polylogarithmic in N", "The preparation step costs a power of N and the speed-up vanishes at the start"],
            ["Evolution", "e^(−iAt) can be applied efficiently, for example for sparse A", "The cost of step 2 becomes a power of N"],
            ["Condition number", "κ grows at most polylogarithmically with N", "The runtime, nearly linear in κ, grows as a power of N"],
            ["Output", "You need only a global property of x, such as an inner product", "Reading individual entries needs about N repetitions"],
          ],
          "The four caveats, summarised from Aaronson’s article. The conditions are about the problem you want to solve, not about the circuit."
        ),
        callout("What the speed-up really is", "HHL is an exponential speed-up for a specific kind of task: sampling a global quantity from the solution of a sparse, well-conditioned system whose right-hand side is easy to prepare. It is not an exponentially faster way to solve linear systems in general, and Aaronson’s article is explicit about this."),
      ],
    },
    {
      id: "dequantization",
      heading: "Dequantization and what it means for HHL-style claims",
      blocks: [
        p("The caveats are about what the algorithm needs. A second line of work asks whether a classical algorithm could do just as well under the same assumptions. Tang’s 2018 paper started it. Its abstract describes a classical algorithm that, given a matrix in a data structure supporting certain sampling operations, samples from a low-rank approximation in time polynomial in the rank and logarithmic in the matrix size. That is only polynomially slower than the quantum recommendation algorithm of Kerenidis and Prakash, so that quantum algorithm gives no exponential speed-up."),
        p("Gilyén, Lloyd and Tang then turned the same idea on matrix inversion itself. Their paper, which I read in full, describes a classical analogue of HHL for low-rank matrices: with length-square sampling access to the data, it finds an approximate singular value decomposition by subsampling and inverts the singular values. For a matrix of rank k with ‖A‖ ≤ 1 and ‖A⁺‖ ≤ κ, their Theorem 2 gives a cost of Õ(κ¹⁶ k⁶ ‖A‖_F⁶ / ε⁶), polylogarithmic in the dimensions. The polynomial is enormous, but the dependence on N is logarithmic, as for HHL. Their introduction argues that exponential quantum speed-ups are tightly tied to problems where high-rank matrices play a crucial role, naming Hamiltonian simulation and the Fourier transform."),
        table(
          ["Setting", "Quantum (HHL family)", "Classical with sampling access"],
          [
            ["Low-rank A, data in a sampling structure", "Polylogarithmic in N", "Also polylogarithmic in N (Gilyén, Lloyd and Tang), with a large polynomial in κ, k and 1/ε"],
            ["Sparse, full-rank, well-conditioned A", "Polylogarithmic in N under the four caveats", "Not covered by that paper; the conjugate gradient baseline is of order N√κ"],
          ],
          "Where dequantization bites, as stated in the papers named. The second row is the setting where HHL’s exponential claim still stands, provided all four caveats are met."
        ),
        p("The practical message is a test. When an exponential claim depends on a specific way of accessing the data, check whether a classical algorithm is allowed the same kind of access. If it is, the gap may be much smaller than advertised."),
      ],
    },
    {
      id: "improvements",
      heading: "Later improvements to HHL",
      blocks: [
        p("HHL is built from three expensive parts: applying e^(iAt), phase estimation, and repeating until the ancilla reads 1. Each has been improved by later work, and several of those improvements are the subject of neighbouring lessons."),
        h3("Applying e^(iAt) for a sparse matrix"),
        p("The HHL full text, Section II, takes this step from Berry, Ahokas, Cleve and Sanders and quotes a cost of Õ(log(N) s² t) for an s-sparse matrix. The abstract of that 2005 paper describes simulating a sparse Hamiltonian through a procedure that computes its matrix entries, with O((log* n) t^(1+1/(2k))) accesses for any positive integer k, and argues that sublinear scaling in time is not possible. Newer ways to build e^(−iHt) from a description of the matrix are covered in the linear combination of unitaries and qubitization lessons."),
        h3("The dependence on κ"),
        p("Ambainis’s 2010 paper on variable time amplitude amplification starts from the observation that the HHL branches for different eigenvalues finish at different times: small eigenvalues need long phase estimation, large ones short. Its abstract states that the HHL running time is O(κ² log N) and that the new algorithm runs in O(κ log³ κ log N), nearly linear in κ."),
        h3("The dependence on precision"),
        p("Childs, Kothari and Somma’s abstract notes that HHL’s running time is polynomial in 1/ε, because of phase estimation, and gives an algorithm polynomial in log(1/ε) instead, with essentially the same dependence on the other parameters. It works by implementing operators that have suitable Fourier or Chebyshev series representations, bypassing phase estimation altogether. The quantum singular value transformation lesson shows the polynomial version of this idea on the matrix from this lesson divided by 2."),
        table(
          ["Paper (as stated in its abstract or full text)", "κ dependence", "Precision dependence", "Main idea"],
          [
            ["Harrow, Hassidim and Lloyd, 2008", "κ²", "1/ε", "Phase estimation, controlled rotation, amplitude amplification"],
            ["Ambainis, 2010", "κ log³ κ", "not the focus of the abstract", "Variable time amplitude amplification"],
            ["Childs, Kothari and Somma, 2015", "essentially unchanged", "polynomial in log(1/ε)", "Fourier or Chebyshev series, no phase estimation"],
          ],
          "Three milestones for quantum linear-system solvers, each with log N dependence on the dimension. Factors in s are left out."
        ),
        example(
          "What the κ improvement is worth",
          "Take κ = 1,000 and ignore the shared log N factor and all constants.",
          "HHL: κ² = 1,000,000.",
          "Ambainis: κ log₂³ κ = 1,000 × (9.966)³ ≈ 1,000 × 989.7 ≈ 989,700. At κ = 1,000 the logarithmic factor almost cancels the gain.",
          "At κ = 10⁶: κ² = 10¹², while κ log₂³ κ = 10⁶ × (19.93)³ ≈ 7.9 × 10⁹, about 126 times smaller.",
          "The base of the logarithm and the hidden constants change these figures, so they show only how the two expressions grow, not real costs."
        ),
      ],
    },
    {
      id: "program",
      heading: "A short program to check the 2×2 example",
      blocks: [
        p("The listing below reproduces the hand calculation using the eigen-decomposition directly. It computes the eigenvalues, expresses b in the eigenbasis, divides each component by its eigenvalue after scaling by C, and reports the success probability and the normalised output. I ran this exact listing. The printed output is the eigenvalues [1. 2.], the success probability 0.625 and the output [0.94868, −0.31623]."),
        math([
          "import numpy as np",
          "",
          "A = np.array([[1.5, 0.5], [0.5, 1.5]])",
          "b = np.array([1.0, 0.0])",
          "",
          "w, V = np.linalg.eigh(A)           # eigenvalues and eigenvectors",
          "bt = V.T @ b                       # components of b in the eigenbasis",
          "C = w.min()                        # as large as allowed",
          "out = V @ (bt * C / w)             # amplitudes after the ancilla rotation",
          "P = np.sum((bt * C / w) ** 2)      # probability that the ancilla reads 1",
          "out = out / np.linalg.norm(out)",
          "print(w, round(P, 5), np.round(out, 5))",
          "# prints: [1. 2.] 0.625 [ 0.94868 -0.31623]",
        ], "A classical emulation of the ideal HHL output for a 2×2 system. It does not simulate the circuit; it computes what an ideal run would produce."),
        p("This listing takes shortcuts a quantum computer cannot take. It computes the eigendecomposition directly, which is the thing the quantum algorithm estimates by phase estimation. Its value is as a reference: if you ever implement HHL on a simulator, you can compare your circuit’s output with these numbers."),
      ],
    },
    {
      id: "uses",
      heading: "Where HHL fits in the bigger picture",
      blocks: [
        p("HHL is rarely used on its own. It is a subroutine inside larger algorithms, for tasks where linear systems appear and where only a global property of the solution is needed. Because of the caveats above, whether a real application meets all four conditions has to be checked case by case; this lesson does not survey applications. Aaronson’s article is explicitly about the caveats for quantum machine learning algorithms built on this kind of linear-algebra subroutine."),
        p("From a teaching point of view, HHL is valuable because it combines most of the tools you have met so far in the algorithms level: state encoding in amplitudes, phase estimation, controlled rotations and post-selection. If you can follow the four steps and the 2×2 example, you have understood a good part of how quantum algorithms are put together."),
        table(
          ["Tool", "Where it appeared before", "Role in HHL"],
          [
            ["Phase estimation", "Quantum phase estimation lesson", "Writes the eigenvalues of A into a clock register"],
            ["Quantum Fourier transform", "QFT lesson", "The inverse transform inside phase estimation"],
            ["Controlled rotations", "Quantum gates lesson", "Put the factor C/λ into the ancilla amplitude"],
            ["Post-selection / amplification", "Grover and amplitude estimation lessons", "Keep the successful branch; amplification can cut the repetitions"],
            ["Amplitude encoding", "Multi-qubit systems lesson", "Stores b and x in the amplitudes of n qubits"],
          ],
          "How earlier lessons feed into HHL."
        ),
      ],
    },
    {
      id: "pitfalls",
      heading: "Common mistakes and misunderstandings",
      blocks: [
        ul(
          "Saying HHL solves Ax = b in logarithmic time. It prepares a state proportional to x under conditions; it does not output the vector, and the logarithmic dependence is only on N, not on κ or the precision.",
          "Forgetting the ancilla measurement. Without post-selecting on 1, the main register holds a mixture that is not |x⟩.",
          "Choosing C larger than the smallest eigenvalue. The ancilla amplitude C/λ would exceed 1, which is not a valid amplitude.",
          "Ignoring κ. In the badly conditioned example above, a 0.7% change in b changed the solution by 99.5%.",
          "Assuming exact eigenvalue estimates. With eigenvalue 2.4 and two clock qubits, my simulation’s fidelity was only 0.972.",
          "Assuming the speed-up survives any input. The four caveats exist exactly because it does not."
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["For A with rows (1.5, 0.5) and (0.5, 1.5), what is the condition number?", "The eigenvalues are 1 and 2, so κ = 2/1 = 2."],
          ["Solve Ax = b for b = (1, 0) with the same A.", "x = (0.75, −0.25). Check: 1.5(0.75) + 0.5(−0.25) = 1 and 0.5(0.75) + 1.5(−0.25) = 0."],
          ["In the 2×2 example with C = 1, what is the success probability?", "C² × Σ βⱼ²/λⱼ² = 0.5/1 + 0.5/4 = 0.625."],
          ["If we halve C to 0.5, what is the new success probability?", "0.625 × 0.25 = 0.15625."],
          ["Why must C be no larger than the smallest eigenvalue?", "The ancilla amplitude C/λ must not exceed 1, and it is largest for the smallest λ."],
          ["Name the four caveats in one word each.", "Input, evolution, condition number, output."],
          ["For κ = 1,000 and δ = 0.1, roughly how many clock qubits does my rule give?", "⌈log₂(10,000)⌉ = 14."],
          ["A has rows (1.7, 0.7) and (0.7, 1.7) and b = (1, 0). Find x and the ideal success probability with C = 1.", "x = (17/24, −7/24) = (0.70833, −0.29167). b has weight 0.5 on each eigenvector, with eigenvalues 1 and 2.4, so P = 0.5/1 + 0.5/2.4² = 0.5 + 0.08681 = 0.58681."],
          ["With t₀ = 2π/4, which eigenvalues of that matrix are held exactly by a two-qubit clock?", "Phase = λ t₀/(2π) = λ/4. λ = 1 gives 0.25 = 1/4, exact. λ = 2.4 gives 0.6, which is not a fraction with denominator 4 (or any power of 2), so it is never exact."],
          ["The HHL paper states a running time of Õ(log(N) s² κ²/ε). Name the step responsible for each of s², one factor of κ, and the other factor of κ together with 1/ε.", "s²: sparse Hamiltonian simulation of e^(iAt). One κ: the order-κ repetitions of amplitude amplification. The remaining κ/ε: dividing the stated running time by the κ repetitions leaves the evolution time that phase estimation needs to resolve eigenvalues near 1/κ to precision ε."],
          ["Why does amplitude amplification help so much when the success probability is about 1/κ²?", "Plain repetition needs about 1/P = κ² runs. Amplitude amplification needs about 1/√P = κ applications, as Brassard and coauthors’ abstract states for success probability a."],
          ["Gilyén, Lloyd and Tang’s classical algorithm also depends only polylogarithmically on N. What assumption does it make that HHL does not need?", "That A has low rank k (k much smaller than the dimensions) and that the data sit in a structure allowing length-square sampling. HHL instead needs sparsity and an efficient e^(iAt), and it works for full-rank matrices."],
        ),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        ul(
          "HHL prepares a quantum state proportional to the solution of Ax = b, using phase estimation to read eigenvalues, a controlled rotation to apply 1/λ, and post-selection.",
          "In my 2×2 example, a hand calculation and a four-qubit matrix simulation both give success probability 0.625 and the output (0.94868, −0.31623).",
          "The cost depends on the condition number κ; a badly conditioned example (κ = 199) turned a 0.7% input change into a 99.5% output change.",
          "When an eigenvalue does not fit the clock (2.4 with t₀ = 2π/4), the output fidelity in my simulation was 0.972 with two clock qubits and 0.9997 with seven.",
          "The headline exponential speed-up comes with four caveats about input, evolution, conditioning and output, as set out in Aaronson’s article; for low-rank matrices with sampling access, classical algorithms also reach logarithmic dependence on N.",
          "Later work cut the κ dependence from κ² to nearly linear (Ambainis) and the precision dependence from 1/ε to log(1/ε) (Childs, Kothari and Somma).",
          "HHL is best understood as a subroutine and a teaching example of how quantum algorithms combine phase estimation, rotations and post-selection."
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum algorithm for solving linear systems of equations", url: "https://arxiv.org/abs/0811.3171", publisher: "A. W. Harrow, A. Hassidim, S. Lloyd, arXiv:0811.3171 (submitted 19 November 2008), DOI 10.1103/PhysRevLett.103.150502", note: "Opened 19 December 2026 (abstract page). Checked: the task is estimating an expectation value such as x†Mx rather than x itself; classical baseline of order N√κ for sparse N×N A; quantum running time polynomial in log N and κ, described as an exponential improvement." },
    { title: "Quantum algorithm for solving linear systems of equations (full text)", url: "https://arxiv.org/pdf/0811.3171", publisher: "A. W. Harrow, A. Hassidim, S. Lloyd, arXiv:0811.3171", note: "Opened 19 December 2026 (full-text PDF). Checked Section I (singular values scaled into [1/κ, 1]), Section II (C = O(1/κ); e^(iAt) for s-sparse A in Õ(log(N) s² t) via Berry, Ahokas, Cleve and Sanders; O(κ) repetitions with amplitude amplification; stated running time Õ(log(N) s² κ²/ε)), Section III (conjugate gradient O(Ns√κ log(1/ε)) for positive definite A, κ otherwise) and Appendix A (at most 4κ repetitions)." },
    { title: "Quantum machine learning algorithms: read the fine print", url: "https://scottaaronson.com/papers/qml.pdf", publisher: "Scott Aaronson (author’s copy; the PDF shows no venue line)", note: "Opened 19 December 2026 (full text). Checked the four caveats on the HHL speed-up: preparing |b⟩ quickly (speed-up vanishing in the very first step otherwise, quantum RAM), applying e^(−iAt) efficiently for sparse A, running time growing nearly linearly with κ, and the output being a state, with a specific entry needing roughly n repetitions." },
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "G. Brassard, P. Høyer, M. Mosca, A. Tapp, arXiv:quant-ph/0005055 (2000)", note: "Opened 19 December 2026 (abstract page). Checked that amplitude amplification finds a good element with about 1/√a applications of the algorithm and its inverse, against about 1/a plain repetitions, for success probability a." },
    { title: "Efficient quantum algorithms for simulating sparse Hamiltonians", url: "https://www.arxiv.org/abs/quant-ph/0508139", publisher: "D. W. Berry, G. Ahokas, R. Cleve, B. C. Sanders, arXiv:quant-ph/0508139 (2005), Commun. Math. Phys. 270, 359 (2007)", note: "Opened 19 December 2026 (abstract page). Checked: simulation of a sparse Hamiltonian through a procedure computing its matrix entries, O((log* n) t^(1+1/(2k))) accesses for any positive integer k, and the statement that sublinear time scaling is not possible." },
    { title: "Variable time amplitude amplification and a faster quantum algorithm for solving systems of linear equations", url: "https://arxiv.org/abs/1010.4458", publisher: "A. Ambainis, arXiv:1010.4458 (2010)", note: "Opened 19 December 2026 (abstract page). Checked: amplitude amplification generalised to branches that stop at different times, and the linear-systems running time improved from O(κ² log N) for HHL to O(κ log³ κ log N)." },
    { title: "Quantum algorithm for systems of linear equations with exponentially improved dependence on precision", url: "https://arxiv.org/abs/1511.02306", publisher: "A. M. Childs, R. Kothari, R. D. Somma, arXiv:1511.02306 (2015)", note: "Opened 19 December 2026 (abstract page). Checked: HHL is polynomial in 1/ε; the new algorithm is polynomial in log(1/ε) with essentially the same dependence on other parameters, by implementing operators with Fourier or Chebyshev series representations and bypassing phase estimation." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271", publisher: "E. Tang, arXiv:1807.04271 (2018)", note: "Opened 19 December 2026 (abstract page). Checked: with a sampling data structure, a classical algorithm samples from a low-rank approximation in time polynomial in the rank and logarithmic in the dimension, only polynomially slower than the Kerenidis–Prakash quantum algorithm, so that algorithm gives no exponential speed-up." },
    { title: "Quantum-inspired low-rank stochastic regression with logarithmic dependence on the dimension", url: "https://arxiv.org/pdf/1811.04909", publisher: "A. Gilyén, S. Lloyd, E. Tang, arXiv:1811.04909 (2018)", note: "Opened 19 December 2026 (full-text PDF). Checked the abstract and introduction: a classical analogue of HHL for low-rank matrices using length-square sampling access; rank k, ‖A‖ ≤ 1, ‖A⁺‖ ≤ κ; Theorem 2 cost Õ(κ¹⁶ k⁶ ‖A‖_F⁶/ε⁶), polylogarithmic in the dimensions; and the remark tying exponential quantum speed-ups to high-rank problems such as Hamiltonian simulation and the Fourier transform." },
  ],
};
