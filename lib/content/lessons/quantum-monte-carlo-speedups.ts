import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, table, check, circuit, g } from "../lessonBuild";

// Loading angle for q0: RY(PHI)|0⟩ = √0.3|0⟩ + √0.7|1⟩.
const PHI = 2 * Math.asin(Math.sqrt(0.7));
const Q4 = Math.PI / 4;

// A = distribution loading on q1, q0, then the payoff rotation onto q2.
// The first RY on q2 shares the first column because it acts on a different qubit.
const loadAndPay = [
  [g.RY(1, Math.PI / 2), g.RY(0, PHI), g.RY(2, Q4)],
  [g.CX(1, 0)],
  [g.CX(1, 2)],
  [g.RY(2, -Q4)],
  [g.CX(1, 2)],
  [g.RY(2, Q4)],
  [g.CCX(0, 1, 2)],
  [g.RY(2, -Q4)],
  [g.CCX(0, 1, 2)],
];

// A† = the same columns in reverse order with every angle negated.
const loadAndPayInverse = [
  [g.CCX(0, 1, 2)],
  [g.RY(2, Q4)],
  [g.CCX(0, 1, 2)],
  [g.RY(2, -Q4)],
  [g.CX(1, 2)],
  [g.RY(2, Q4)],
  [g.CX(1, 2)],
  [g.CX(1, 0)],
  [g.RY(1, -Math.PI / 2), g.RY(0, -PHI), g.RY(2, -Q4)],
];

// S₀ = I − 2|000⟩⟨000|, built as X on all, a doubly controlled Z (H CCX H), X on all.
const reflectZero = [
  [g.X(0), g.X(1), g.X(2)],
  [g.H(2)],
  [g.CCX(0, 1, 2)],
  [g.H(2)],
  [g.X(0), g.X(1), g.X(2)],
];

export const quantumMonteCarloSpeedupsLesson: Lesson = {
  slug: "quantum-monte-carlo-speedups",
  level: 3,
  levelTitle: "Algorithms",
  title: "Quantum Speed-Ups for Monte Carlo",
  seoTitle: "Quantum Speed-Ups for Monte Carlo: The σ/√M Law, Montanaro's Near-Quadratic Algorithm, a Three-Qubit Option Payoff Circuit, MLAE and IQAE, and the Real Costs in Finance",
  description:
    "How a quantum computer can estimate an average with about 1/ε uses of a sampling circuit instead of about 1/ε² classical samples: the σ/√M law worked through for π and for a call-option payoff, the load-rotate-estimate recipe, Montanaro's theorems for bounded outputs and bounded variance, a three-qubit circuit that loads four prices and writes a payoff onto an ancilla, one Grover step that lifts its probability from 0.325 to 0.939, sample counts for ε = 10⁻², 10⁻³ and 10⁻⁴, amplitude estimation without phase estimation (MLAE and IQAE), and what Woerner and Egger, Stamatopoulos et al. and Chakrabarti et al. report. Every number computed in NumPy.",
  intro: [
    "A Monte Carlo calculation answers a question about an average by drawing random samples and averaging them. Banks price options this way, physicists integrate in many dimensions this way, and engineers estimate failure rates this way. The method is simple and robust, and it has one stubborn cost: to make the error ten times smaller you need a hundred times more samples.",
    "Quantum computers can change that exponent. Ashley Montanaro showed in 2015 that, if the random process can be run as a quantum circuit, its mean can be estimated with a number of runs that grows like 1/ε instead of 1/ε², up to logarithmic factors, and that this holds for any process whose variance is bounded, not only for yes/no outcomes. The engine underneath is amplitude estimation, which the lessons on amplitude amplification and on quantum amplitude estimation build in detail.",
    "This lesson takes the engine as given and looks at the application. It starts with the classical error law in numbers, then builds a three-qubit circuit that loads a four-point price distribution and writes an option payoff onto an ancilla, runs one amplification step on it, counts samples at three accuracy targets, and ends with what the finance papers report and what the quadratic speed-up leaves out. All the numbers on this page were computed for it; the sources are named where their claims are used.",
  ],
  youWillLearn: [
    "Why classical Monte Carlo error falls like σ/√M, and how many samples that means for ε = 10⁻², 10⁻³ and 10⁻⁴.",
    "The quantum recipe: a circuit A that loads the distribution, a rotation that writes f(x) as the probability of an ancilla reading 1, and amplitude estimation to read the mean.",
    "How to build a three-qubit circuit that loads four prices with RY and CX gates and encodes a call-option payoff, with every amplitude computed exactly.",
    "What one Grover step does to the payoff qubit, and why that is the building block of the estimate.",
    "What Montanaro's theorems promise for outputs in [0, 1], for bounded variance and for relative error, and what the classical baseline is.",
    "How maximum-likelihood and iterative amplitude estimation avoid the phase-estimation circuit, with the bounds their authors prove.",
    "What the risk-analysis, option-pricing and resource-estimate papers report, labelled as the authors' numbers.",
    "The costs the quadratic speed-up does not count: loading the distribution, the price of one quantum query, fault-tolerant overheads and constants.",
  ],
  prerequisites: [
    { slug: "quantum-amplitude-estimation-explained", title: "Quantum Amplitude Estimation: Measuring a Probability With Quadratically Fewer Samples" },
    { slug: "amplitude-amplification", title: "Amplitude Amplification" },
    { slug: "probability-and-random-variables-for-quantum-computing", title: "Probability and Random Variables for Quantum Computing" },
  ],
  next: [
    { slug: "quantum-counting", title: "Quantum Counting" },
    { slug: "hhl-algorithm-explained", title: "The HHL Algorithm: Solving Linear Systems on a Quantum Computer, and the Fine Print" },
  ],
  checkedOn: "December 16, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every amplitude, probability, angle, sample count and error figure was checked by direct computation in NumPy 2.5.3; circuit widgets are QuantumAtlas simulations. Figures from papers are labelled as the authors' reported values or estimates. Each reference below was opened on 16 December 2026, and its note says what was checked there.",
  sections: [
    {
      id: "classical-law",
      heading: "What Monte Carlo estimates, and the σ/√M law",
      blocks: [
        p("Suppose a random variable V has mean μ and standard deviation σ, and you can draw independent samples of it. The Monte Carlo estimate is the sample average of M draws. Its expected value is μ, and its standard deviation, the standard error, is σ/√M. The central limit theorem says that for large M the average is close to normally distributed, so a 95% confidence interval has half-width about 1.96·σ/√M. Everything about the cost of Monte Carlo follows from that square root."),
        math([
          "μ̂ = (V₁ + V₂ + … + V_M) / M",
          "standard error of μ̂ = σ / √M",
          "95% half-width ≈ 1.96 σ / √M      ⇒      M ≈ (1.96 σ / ε)² samples for half-width ε",
        ], "The classical law. Halving the error costs four times the samples; one more decimal digit costs a hundred times."),
        h3("Worked example: π from random points"),
        p("Throw points uniformly into the unit square and count the fraction that land inside the quarter circle x² + y² ≤ 1. That fraction has mean π/4 = 0.785398, so four times it estimates π. Each point gives an indicator variable with variance p(1 − p), where p = π/4, so its standard deviation is 0.410546, and the standard deviation of four times the indicator is 1.642183."),
        table(
          ["Points M", "Standard error of the π estimate", "95% half-width", "My run (seed 2026)", "Actual error of that run"],
          [
            ["100", "0.1642", "0.3219", "3.48", "+0.3384"],
            ["10,000", "0.01642", "0.03219", "3.1376", "−0.0040"],
            ["1,000,000", "0.001642", "0.003219", "3.14112", "−0.00047"],
            ["100,000,000", "0.0001642", "0.0003219", "not run", "—"],
          ],
          "Computed in NumPy with numpy.random.default_rng(2026). Each factor of 100 in M divides the error by 10. The run with 100 points happened to fall just outside its 95% interval, which is expected to happen about once in twenty runs."
        ),
        p("The method has two virtues that are easy to overlook. The error bar does not depend on the dimension of the problem: estimating a 50-dimensional integral costs the same number of samples as a 2-dimensional one with the same σ. And the error bar can be computed from the samples themselves. The price is the slow square-root convergence, and that is the one thing a quantum computer can improve."),
      ],
    },
    {
      id: "sample-counts",
      heading: "Samples needed for ε = 10⁻², 10⁻³ and 10⁻⁴",
      blocks: [
        p("Turn the law around. For a target half-width ε at 95% confidence, M ≈ (1.96σ/ε)². Two examples follow: the π estimate above (σ = 1.642), and the expected payoff of the toy option that the circuits later on this page use, measured as a fraction of its maximum payoff (σ = 0.3631, derived in the toy-circuit section)."),
        table(
          ["Target ε", "π estimate, σ = 1.642", "Toy payoff fraction, σ = 0.3631"],
          [
            ["10⁻²", "103,595", "5,066"],
            ["10⁻³", "10,359,516", "506,592"],
            ["10⁻⁴", "1,035,951,636", "50,659,238"],
          ],
          "Classical samples for a 95% half-width ε, M = (1.96σ/ε)², computed in NumPy. Each extra digit multiplies the count by 100."
        ),
        example(
          "From a dollar target to a sample count",
          "The toy option pays at most 20 units of money, so an error ε in the payoff fraction is an error of 20ε in money.",
          "A target of 0.01 units of money means ε = 0.01/20 = 0.0005 on the fraction.",
          "Classically that needs (1.96 × 0.3631/0.0005)² ≈ 2.03 million samples at 95% confidence.",
          "If σ were twice as large, the count would be four times larger, about 8.1 million: the cost scales with σ², which is why classical practitioners spend so much effort on variance reduction."
        ),
        callout("Variance reduction is the classical competitor", "Control variates, antithetic sampling, importance sampling and quasi-random sequences all reduce the effective σ or improve the convergence for smooth problems. A fair quantum comparison is against the best classical method for the problem, not against plain sampling. The counts in this lesson compare with plain sampling and say so."),
      ],
    },
    {
      id: "recipe",
      heading: "The quantum recipe: load, rotate, estimate",
      blocks: [
        p("The quantum approach needs the random process as a unitary circuit. Montanaro's paper sets it up in three steps, and every application paper since follows the same pattern. First, a circuit A prepares a superposition whose measurement probabilities are the probabilities of the random outcomes: A|0⟩ = Σₓ √p(x) |x⟩, possibly with junk qubits attached. Second, an operator, which Montanaro calls W, adds one ancilla qubit and rotates it by an amount that depends on x, so that the ancilla's probability of reading 1, given x, equals the output value φ(x) ∈ [0, 1]. Third, amplitude estimation estimates the total probability that the ancilla reads 1."),
        math([
          "A|0ⁿ⟩ = Σₓ √p(x) |x⟩",
          "W |x⟩|0⟩ = |x⟩ ( √(1 − φ(x)) |0⟩ + √φ(x) |1⟩ )",
          "Pr[ancilla = 1] = Σₓ p(x) · φ(x) = E[φ(X)]",
        ], "The mean of the output becomes the probability of one qubit, which is exactly what amplitude estimation measures."),
        p("Montanaro implements W as a controlled single-qubit rotation whose angle depends on x. If the rotation is RY(θₓ) with θₓ = 2·arcsin(√φ(x)), then RY(θₓ)|0⟩ = cos(θₓ/2)|0⟩ + sin(θₓ/2)|1⟩ has exactly √φ(x) on |1⟩. Call the whole state-preparation-plus-rotation circuit A again; then the good state is ancilla = 1 and the good probability a is the mean you want."),
        p("From here, the lessons on amplitude amplification and amplitude estimation take over. The Grover operator Q built from A rotates the state by 2θ in a two-dimensional plane, where sin²θ = a, and amplitude estimation reads θ. Brassard, Høyer, Mosca and Tapp, in the paper that introduced amplitude estimation, describe it as combining ideas from Grover's and Shor's algorithms. As restated by Woerner and Egger, the error after M applications of Q is at most 2π√(a(1 − a))/M + π²/M² with probability at least 8/π² ≈ 0.81. The leading term falls like 1/M, against 1/√M classically."),
        callout("Two ways a quantum query differs from a classical sample", "A classical sample runs the random process once, forwards. A quantum query runs A or its inverse A†, coherently, with no measurement in between. So the process must be reversible and must run on the quantum computer itself, including any random-number generation and the payoff arithmetic. That requirement, not the amplitude estimation, is usually the expensive part."),
      ],
    },
    {
      id: "toy-circuit",
      heading: "A three-qubit toy: four prices and a call-like payoff",
      blocks: [
        p("Here is the smallest complete instance. Let a price S take four values, 80, 90, 100 and 110, encoded by two qubits as the index i = 2·q1 + q0, with probabilities 0.15, 0.35, 0.35 and 0.15. Take a call-style payoff with strike 90: max(S − 90, 0) = 0, 0, 10, 20. Divide by the largest payoff, 20, to get φ(i) = 0, 0, 0.5, 1, which lies in [0, 1] as the recipe needs. The distribution and the strike are invented for the example; they are not a market model."),
        example(
          "The exact classical answer",
          "Expected payoff: 0.15·0 + 0.35·0 + 0.35·10 + 0.15·20 = 3.5 + 3 = 6.5.",
          "Expected fraction: a = 6.5/20 = 0.325.",
          "Second moment of the payoff: 0.35·100 + 0.15·400 = 95, so the variance is 95 − 6.5² = 52.75 and σ = 7.263.",
          "As a fraction, σ_φ = 7.263/20 = 0.3631 and the variance is 0.131875. This is the σ used in the classical sample table above.",
          "If you instead sampled the ancilla bit, which reads 1 with probability 0.325, its variance would be 0.325 × 0.675 = 0.219, larger than 0.132. The bit throws away information that the payoff value carries, which matters when comparing with classical sampling."
        ),
        h3("Loading the distribution with RY and CX"),
        p("Load the high bit first. q1 must read 1 with probability 0.35 + 0.15 = 0.5, so RY(π/2) on q1. Given q1 = 0, the low bit q0 must read 1 with probability 0.35/0.5 = 0.7; given q1 = 1 it must read 1 with probability 0.15/0.5 = 0.3. Because 0.3 = 1 − 0.7, one rotation and one CNOT do it: RY(φ₀) on q0 with sin²(φ₀/2) = 0.7, that is φ₀ = 2·arcsin(√0.7) = 1.98231 rad, followed by CX from q1 to q0, which swaps the two amplitudes of q0 whenever q1 = 1."),
        math([
          "RY(π/2)|0⟩ on q1 = (|0⟩ + |1⟩)/√2,   RY(1.98231)|0⟩ on q0 = √0.3|0⟩ + √0.7|1⟩",
          "after CX(q1 → q0):  q1 = 0 branch keeps √0.3|0⟩ + √0.7|1⟩,  q1 = 1 branch becomes √0.7|0⟩ + √0.3|1⟩",
          "probabilities of i = 0, 1, 2, 3:  0.5·0.3, 0.5·0.7, 0.5·0.7, 0.5·0.3 = 0.15, 0.35, 0.35, 0.15",
        ], "Two rotations and one CNOT load the four-point distribution exactly. I checked the resulting state vector in NumPy."),
        h3("Writing the payoff onto an ancilla"),
        p("The payoff needs rotation angles θᵢ = 2·arcsin(√φ(i)) on the ancilla q2: 0, 0, π/2 and π. That pattern is π/2 whenever q1 = 1, plus another π/2 when q1 and q0 are both 1. So the payoff operator is a controlled-RY(π/2) from q1 followed by a doubly controlled RY(π/2) from q0 and q1. The widget offers no controlled-RY, but it can be built: RY(π/4), CX, RY(−π/4), CX gives RY(π/2) on the target when the control is 1 (because X·RY(α)·X = RY(−α), the two halves add) and the identity when the control is 0 (the halves cancel). The same trick with a Toffoli gives the doubly controlled version. I checked the decomposition as an 8×8 matrix in NumPy."),
        table(
          ["Index i (q1 q0)", "Price", "Probability", "φ(i)", "Ancilla angle", "Final amplitudes on |q2 q1 q0⟩"],
          [
            ["0 (00)", "80", "0.15", "0", "0", "0.3873 on |000⟩"],
            ["1 (01)", "90", "0.35", "0", "0", "0.5916 on |001⟩"],
            ["2 (10)", "100", "0.35", "0.5", "π/2", "0.4183 on |010⟩ and 0.4183 on |110⟩"],
            ["3 (11)", "110", "0.15", "1", "π", "0.3873 on |111⟩"],
          ],
          "The state A|000⟩, computed exactly in NumPy. Squaring and adding the amplitudes with q2 = 1 gives 0.175 + 0.15 = 0.325, the expected payoff fraction."
        ),
        circuit({
          title: "Load four prices and write the payoff onto q2",
          n: 3,
          cols: loadAndPay,
          shots: 1024,
          predict: "q1 and q0 hold the price index and q2 is the payoff qubit. Results are shown with q0 as the rightmost bit, so a bitstring reads q2 q1 q0. Which five outcomes should appear, and what fraction of shots should have q2 = 1?",
          explain: "The exact probabilities are 000: 0.15, 001: 0.35, 010: 0.175, 110: 0.175 and 111: 0.15, so about 333 of 1,024 shots have q2 = 1, matching a = 0.325. Index 2 (q1 = 1, q0 = 0) splits evenly between q2 = 0 and 1 because its payoff fraction is 0.5. QuantumAtlas simulation.",
        }),
        p("Measuring this circuit and averaging q2 is just classical Monte Carlo on the bit, with variance 0.219 per shot. The quantum gain only appears when the circuit is used coherently, through the Grover operator, which is the next step."),
      ],
    },
    {
      id: "grover-step",
      heading: "One Grover step on the payoff qubit",
      blocks: [
        p("The Grover operator for this A is Q = A S₀ A† S_χ. S_χ flips the sign of every basis state with q2 = 1, which is a single Z gate on q2. S₀ = I − 2|000⟩⟨000| flips the sign of |000⟩ alone. Brassard, Høyer, Mosca and Tapp define Q with an extra overall minus sign; a global sign has no effect on probabilities, so the circuit below drops it. The amplitude amplification lesson derives why Q rotates by 2θ; here it is enough to apply it once and check the prediction."),
        math([
          "sin²θ = a = 0.325   ⇒   θ = 0.60661 rad (0.19309 π)",
          "after one Q:  Pr[q2 = 1] = sin²(3θ) = 0.93925",
          "after two Q:  Pr[q2 = 1] = sin²(5θ) = 0.01173",
        ], "Predictions for the toy payoff, from my NumPy calculation. One step lifts the good probability from 0.325 to 0.939; a second step overshoots almost to zero."),
        p("I built Q both ways in NumPy, as the matrix product A·S₀·Aᵀ·S_χ and as the gate sequence used in the widget (A, then Z on q2, then the reversed and negated A, then X gates, a Toffoli between Hadamards, X gates, then A again), and both give Pr[q2 = 1] = 0.93925. The final state has probabilities 0.0135, 0.0315, 0.01575, 0.50575 and 0.4335 on |000⟩, |001⟩, |010⟩, |110⟩ and |111⟩. Notice that the price register is no longer distributed as 0.15, 0.35, 0.35, 0.15: amplification reshapes the whole state, which is why you cannot read the price distribution from an amplified circuit."),
        circuit({
          title: "One Grover step on the payoff probability",
          n: 3,
          cols: [...loadAndPay, [g.Z(2)], ...loadAndPayInverse, ...reflectZero, ...loadAndPay],
          measure: [2],
          shots: 1024,
          predict: "The circuit applies A, then Z on q2 (the sign flip on good states), then A†, then the reflection about |000⟩, then A again. Only q2 is measured. Without the middle part q2 read 1 about 32.5% of the time. What should it read now?",
          explain: "q2 reads 1 with probability sin²(3θ) = 0.93925, about 962 of 1,024 shots, against 0.325 before. The angle θ = 0.60661 rad was tripled by one Grover step. QuantumAtlas simulation; only q2 is measured.",
        }),
        p("This is the whole quantum ingredient. Amplitude estimation, in any of its versions, runs circuits like this with different numbers of Grover steps and infers θ from how the probability of q2 = 1 oscillates. Each Grover step costs one A and one A†, plus the two cheap reflections. Note that the circuit above already has 33 columns for a two-qubit distribution; real distributions need many more qubits and the payoff needs real arithmetic."),
        callout("Why the oscillation carries more information than the bit", "With k Grover steps the probability is sin²((2k + 1)θ). A small change δ in θ changes that by an amount proportional to (2k + 1)δ. Deep circuits magnify the unknown angle, so each shot from a deep circuit pins θ down more tightly than a shot of the plain circuit. That magnification is the source of the 1/M scaling."),
      ],
    },
    {
      id: "montanaro",
      heading: "What Montanaro proved",
      blocks: [
        p("Estimating the probability of a single good outcome was already solved by amplitude estimation in 2000. Montanaro's contribution, in Quantum speedup of Monte Carlo methods, is to handle the mean of a general random output. The abstract describes a near-quadratic speed-up over classical methods for estimating the expected output of a randomized or quantum subroutine with bounded variance. The full text gives three main algorithms, which I summarise from their theorem statements."),
        table(
          ["Setting (Montanaro's section)", "Assumption on the output v(A)", "Uses of the Grover-type operator", "Classical baseline stated in the paper"],
          [
            ["Bounded output (Theorem 3)", "0 ≤ v(A) ≤ 1", "O(1/ε) for additive error ε; O(log 1/δ) repetitions for success 1 − δ", "O(1/ε²) samples"],
            ["Bounded variance (Theorem 5)", "Var ≤ σ², σ known, ε < 4σ", "O((σ/ε) log^(3/2)(σ/ε) log log(σ/ε)), success at least 2/3", "O(σ²/ε²) samples"],
            ["Relative error (Theorem 6)", "v ≥ 0, Var/E² ≤ B", "O((B/ε) log^(3/2)(B/ε) log log(B/ε))", "O(B/ε²) samples"],
          ],
          "Summary of the theorem statements in Montanaro's full text. Each use of the operator costs one use of A and one of A⁻¹."
        ),
        p("The bounded-output case is the recipe above: rotate the output onto an ancilla and run amplitude estimation. Montanaro boosts the basic success probability of 8/π² to 1 − δ by repeating O(log 1/δ) times and taking the median. The bounded-variance case is the one that makes the result a general Monte Carlo speed-up, because real outputs such as option payoffs or energies are not confined to [0, 1] and can have long tails. The cost then scales as σ/ε up to logarithmic factors, the square root of the classical σ²/ε²."),
        p("The paper also argues that this is essentially the best possible. It cites a lower bound of Nayak and Wu: any quantum algorithm that estimates the mean of a 0/1 function to error ε needs Ω(1/ε) queries in the worst case. And it notes that the classical σ²/ε² cannot be beaten asymptotically without extra information about the distribution, apart from constant factors. So the quadratic gap is real in the query model, in both directions."),
        example(
          "Reading the bounded-variance theorem for the toy option",
          "In money, the toy payoff has σ = 7.263. For an error of ε = 0.01 units of money, σ/ε = 726.3.",
          "Classically, the sample count scales as (σ/ε)² = 527,512 times a constant (with 1.96² for 95% confidence, about 2.03 million, matching the earlier example).",
          "Quantumly, Theorem 5 gives about 726 uses of the operator times logarithmic factors and an unstated constant.",
          "The theorem does not give the constant, so the honest conclusion is the ratio of the leading terms, roughly 726 to 1 at this accuracy, not a promised wall-clock gain."
        ),
        callout("What the theorems do not say", "The bounds count uses of A and A⁻¹. They say nothing about how many gates A needs, how the distribution is loaded, or how fast one use runs. Montanaro's paper treats A as a given subroutine, and so does every complexity claim on this page."),
      ],
    },
    {
      id: "counts",
      heading: "Classical against quantum for ε = 10⁻², 10⁻³ and 10⁻⁴",
      blocks: [
        p("To put numbers on the comparison, take the toy payoff fraction, a = 0.325, and ask for error ε on a. For the quantum side, the bound restated by Woerner and Egger, 2π√(a(1 − a))/M + π²/M² ≤ ε, holds with probability at least 8/π² = 0.8106. For a fair classical comparison I used the same confidence: a two-sided normal interval at 81.06% has z = 1.3123, so M = (1.3123 σ/ε)² with σ = 0.3631 for sampling the payoff directly."),
        table(
          ["Target ε on a", "Classical samples (z = 1.3123)", "Quantum M from the bound", "Uses of A, about 2M + 1", "Ratio, classical ÷ uses of A"],
          [
            ["10⁻²", "2,271", "298", "597", "3.8"],
            ["10⁻³", "227,094", "2,947", "5,895", "38.5"],
            ["10⁻⁴", "22,709,416", "29,433", "58,867", "386"],
          ],
          "Computed in NumPy for a = 0.325. M is the smallest integer satisfying the error bound; with a = 0.5 (the worst case) it would be 318, 3,145 and 31,420. The ratio grows by 10 for each extra digit."
        ),
        p("Two things stand out. At ε = 10⁻² the gain is under a factor of 4, which a single classical variance-reduction trick can erase. And the ratio grows by ten per digit, so the case for a quantum method rests entirely on high-accuracy targets. The bound is also a worst-case guarantee at about 81% confidence; the amplitude estimation lesson shows the typical error is smaller, and pushing the confidence to 99% costs a logarithmic number of repetitions on the quantum side against a larger z on the classical side."),
        h3("The same comparison with the iterative method at 95%"),
        p("Grinko, Gacon, Zoufal and Woerner prove a bound for iterative amplitude estimation that includes all constants. With Clopper-Pearson intervals at 95% confidence, their Theorem 2 gives fewer than (14/ε)·log((2/α)·log₂(π/(4ε))) oracle calls, with α = 0.05, and their empirical worst case over many values of a was about (1.4/ε)·log(…) and the average about (0.8/ε)·log(…). I evaluated these with the natural logarithm; the paper writes log without a base, so treat the absolute values as my reading."),
        table(
          ["Target ε", "Classical 95%, σ = 0.3631", "IQAE proven bound (14/ε)·L", "IQAE empirical worst (1.4/ε)·L", "IQAE empirical average (0.8/ε)·L"],
          [
            ["10⁻²", "5,066", "7,740", "774", "442"],
            ["10⁻³", "506,592", "83,334", "8,333", "4,762"],
            ["10⁻⁴", "50,659,238", "874,880", "87,488", "49,993"],
          ],
          "L = log((2/α)·log₂(π/(4ε))) with α = 0.05 is 5.53, 5.95 and 6.25 for the three targets. The proven bound loses to plain sampling at ε = 10⁻²; the empirical constants win at every target. Computed in NumPy from the constants stated by Grinko et al."
        ),
      ],
    },
    {
      id: "without-qpe",
      heading: "Amplitude estimation without phase estimation",
      blocks: [
        p("The original amplitude estimation runs phase estimation on Q, which needs controlled powers of Q and an inverse Fourier transform. Suzuki, Uno, Raymond, Tanaka, Onodera and Yamamoto proposed in 2019 to drop both. Their maximum-likelihood amplitude estimation (MLAE) runs separate circuits Q^(m_k) A|0⟩ for a schedule of Grover powers m_k, measures each N_shot times, and picks the θ that best explains all the counts at once. Circuit k returns a good outcome with probability sin²((2m_k + 1)θ), so the likelihood is a product of binomial terms."),
        math([
          "L(θ) = ∏ₖ [sin²((2mₖ + 1)θ)]^(hₖ) · [cos²((2mₖ + 1)θ)]^(Nₖ − hₖ)",
          "N_q = Σₖ Nₖ (2mₖ + 1)          (queries to A, the +1 being the initial A)",
          "Fisher information I(a) = Σₖ Nₖ (2mₖ + 1)² / (a(1 − a)),   error ≳ 1/√I(a) ≥ √(a(1 − a)) / N_q",
        ], "The MLAE likelihood, query count and Cramér–Rao bound, as defined by Suzuki et al. (their Equations 4, 10 and 11)."),
        p("Suzuki et al. compare two schedules. With m_k = 0, 1, 2, …, M (linear) the error falls like N_q^(−3/4). With m_0 = 0 and m_k = 2^(k−1) (exponential) it falls like N_q^(−1), which they call asymptotically optimal; their numerical fits for a = 1/48 gave slopes of −0.76 and −0.95 against −0.50 for classical sampling."),
        example(
          "An exponential schedule for the toy payoff",
          "Take m = 0, 1, 2, 4, 8 with N_shot = 100 each. For a = 0.325 the good-outcome probabilities are 0.325, 0.939, 0.0117, 0.538 and 0.602. The same θ produces very different hit rates at different depths, which is what lets the likelihood pin it down.",
          "Queries: N_q = 100 × (1 + 3 + 5 + 9 + 17) = 3,500.",
          "Fisher information: 100 × (1 + 9 + 25 + 81 + 289)/0.219375 = 184,615, so the Cramér–Rao error is 1/√184,615 = 0.00233.",
          "Plain sampling of the same bit with 3,500 shots has standard error √(0.219375/3,500) = 0.00792, about 3.4 times larger.",
          "I simulated 2,000 runs of this schedule in NumPy (binomial counts, likelihood maximised on a grid of 200,001 angles). The root-mean-square error was 0.00232, matching the Cramér–Rao value, the median absolute error was 0.00155, and no run was off by more than 0.01."
        ),
        p("Grinko, Gacon, Zoufal and Woerner's iterative amplitude estimation (IQAE) also uses only Grover powers and single-qubit measurements, but chooses the next power adaptively. It keeps a confidence interval [θ_l, θ_u] and picks the largest k such that (4k + 2) times the interval still lies within one half of the circle, so that the measured probability can be inverted to a unique angle. It stops when the interval is narrower than 2ε. The authors prove a quadratic speed-up over Monte Carlo up to a double-logarithmic factor, and in their simulations it needed fewer queries than MLAE and the phase-estimation version at the same accuracy. Both methods are easier for near-term hardware than phase estimation, but they still need deep circuits at high accuracy: reaching ε = 10⁻⁴ means Grover powers in the thousands."),
      ],
    },
    {
      id: "finance",
      heading: "What the finance papers report",
      blocks: [
        p("Finance is the most studied application because option pricing and risk are expectations under a model distribution, and banks already spend large compute budgets on Monte Carlo. Three papers mark the path from first demonstration to resource estimate. The numbers below are the authors' reported values or estimates."),
        h3("Woerner and Egger, Quantum Risk Analysis (2018)"),
        p("Woerner and Egger use amplitude estimation for expected values, value at risk (VaR) and conditional value at risk. For VaR they use a comparator that marks outcomes below a threshold l, so amplitude estimation returns Pr[X ≤ l], and a bisection over l finds the quantile in at most n steps for an n-qubit price register. A comparator needs only O(n) gates. For smooth payoffs they approximate the function by a polynomial of order 2u + 1 and report a convergence rate of O(M^(−(2u+2)/(2u+3))): M^(−2/3) for u = 0, approaching M^(−1) as u grows, so circuit depth can be traded against the rate. Their hardware demonstration used a single qubit for the uncertainty in a Treasury-bill example, where the quantity estimated was a 30% probability, on the five-qubit IBM Q 5 Yorktown with 8,192 shots per circuit."),
        h3("Stamatopoulos et al., Option Pricing using Quantum Computers (2019)"),
        p("Stamatopoulos and co-authors price single options, portfolios of options and path-dependent options such as barrier options. Their payoff rotation is the controlled-RY idea from this lesson, with a twist: they rescale the payoff to f̃ in [−1, 1] and rotate by c·f̃ + π/4 so that the good probability is sin²(c·f̃ + π/4) ≈ 1/2 + c·f̃. This avoids computing arcsin on the quantum computer, at the cost of an approximation error of order c³, which they say lowers the convergence rate to O(M^(−2/3)) unless higher orders are used."),
        table(
          ["Scale c", "f̃ = 1: exact sin²(c + π/4)", "Approximation 1/2 + c", "Error"],
          [
            ["0.05", "0.549917", "0.55", "−0.000083"],
            ["0.1", "0.599335", "0.6", "−0.000665"],
            ["0.25", "0.739713", "0.75", "−0.010287"],
            ["0.5", "0.920735", "1.0", "−0.079265"],
          ],
          "The linear approximation used by Stamatopoulos et al., computed in NumPy. The error is (sin 2c − 2c)/2, so halving c cuts it by about 8. Their hardware run used c = 0.25."
        ),
        p("Their hardware experiment on the 20-qubit IBM Q Tokyo used three qubits, two for the price and one for the payoff, with a two-qubit log-normal distribution on the values 1.21, 1.74, 2.28 and 2.81 with probabilities 0.1%, 55.4%, 42.5% and 1.9% and strike 1.74. From those rounded figures I get an expected payoff of 0.425 × 0.54 + 0.019 × 1.07 = 0.250. The authors report that error mitigation by CNOT folding and Richardson extrapolation reduced the average pricing error from 62% to 21%. That is a proof of principle, not an advantage."),
        h3("Chakrabarti et al., A Threshold for Quantum Advantage in Derivative Pricing (2020)"),
        p("Chakrabarti, Krishnakumar, Mazzola, Stamatopoulos, Woerner and Zeng estimated the fault-tolerant resources to beat classical pricing for an autocallable and a target accrual redemption forward, using IQAE. Their abstract states that the benchmark cases require 8k logical qubits and a T-depth of 54 million. In their discussion, a 1-second pricing target would need T gates at about 10 MHz, while current estimates target logical clock rates around 10 kHz. They also report that classical pricing can take five to ten seconds with at least forty thousand paths, and that Grover–Rudolph loading is not applicable in practice for these cases."),
        example(
          "What a T-depth of 54 million means in time",
          "At 10 kHz, one T layer per 0.1 ms: 5.4 × 10⁷ × 10⁻⁴ s = 5,400 s, or 90 minutes per price.",
          "At 10 MHz: 5.4 × 10⁷ × 10⁻⁷ s = 5.4 s.",
          "My straight division at 10 MHz gives 5.4 s rather than the paper's 1 s, so the authors' accounting includes something beyond this simple estimate; their figures, not mine, are the ones to quote.",
          "Either way, the gap between the needed clock rate and the 10 kHz the authors cite is about a factor of 1,000."
        ),
      ],
    },
    {
      id: "caveats",
      heading: "What the speed-up does not include",
      blocks: [
        ul(
          "Loading the distribution. A must prepare Σ √p(x)|x⟩. Grover and Rudolph showed how to do this for densities that can be efficiently integrated, log-concave ones being their example, but Chakrabarti et al. found that approach not applicable in practice for their benchmarks and used pre-trained variational loaders whose training cost is excluded from their estimates. Stamatopoulos et al. note that loading an arbitrary state needs exponentially many gates.",
          "The payoff arithmetic. The rotation W must compute the payoff reversibly on the price register. For path-dependent products this is a full simulation of the model on the quantum computer.",
          "The price of one query. A classical sample is a short computation on conventional hardware. One coherent use of A on an error-corrected machine is a long sequence of logical operations, at logical clock rates that Chakrabarti et al. cite as around 10 kHz.",
          "Constants and confidence. The asymptotic bounds hide constants (14/ε·L in the IQAE theorem) and the confidence boosting, and at low accuracy the proven quantum bound can need more queries than plain sampling.",
          "Classical improvements. Variance reduction and quasi-Monte Carlo can improve the classical side substantially for smooth problems; the quadratic comparison is with plain sampling.",
          "Output. Classically, one set of sampled paths can feed many estimates at once. Amplitude estimation targets one expectation per run, so ten prices or sensitivities mean ten separate runs.",
        ),
        p("A simple way to combine the query cost with the scaling: suppose one quantum query costs as much as r classical samples. Using the toy σ = 0.3631 at 95% confidence and the IQAE empirical worst-case constant, I solved for the accuracy where the two total costs are equal."),
        table(
          ["Assumed cost ratio r", "Break-even ε", "Classical samples there", "Quantum queries there"],
          [
            ["100", "6.0 × 10⁻⁴", "1.41 million", "14,066"],
            ["1,000", "5.7 × 10⁻⁵", "154 million", "154,212"],
            ["10,000", "5.5 × 10⁻⁶", "16.5 billion", "1.65 million"],
          ],
          "Hypothetical cost ratios, not measured ones. Computed in NumPy with classical M = (1.96σ/ε)² and quantum (1.4/ε)·log((2/α)·log₂(π/(4ε))). Each factor of 10 in r pushes the break-even accuracy about 10 times finer, because the classical cost grows like 1/ε² and the quantum like 1/ε."
        ),
        p("The pattern is general: a quantum query that costs r times more than a sample needs an accuracy target roughly r times finer before it pays off. That is why the serious proposals target problems where each classical sample is itself expensive and the accuracy target is tight, and why the honest answer today is that the speed-up is proven in query count and not yet realised in time."),
      ],
    },
    {
      id: "practice",
      heading: "Practice",
      blocks: [
        check(
          ["A payoff has σ = 2. How many classical samples give a 95% half-width of 0.01? And of 0.005?", "M = (1.96 × 2/0.01)² = 392² ≈ 153,658. Halving the target to 0.005 multiplies this by 4, giving about 614,633. A quantum method in the bounded-variance setting would need about twice as many operator uses for the halved target, not four times as many."],
          ["The payoff fraction for one price is φ = 0.8. What RY angle on the ancilla encodes it, and what is the ancilla's probability of reading 1 for that price?", "θ = 2·arcsin(√0.8) = 2 × 1.10715 = 2.21430 rad. Then RY(θ)|0⟩ = cos(1.10715)|0⟩ + sin(1.10715)|1⟩ = 0.4472|0⟩ + 0.8944|1⟩, and the probability of 1 is 0.8944² = 0.8, as required."],
          ["Load the distribution 0.4, 0.1, 0.1, 0.4 on indices i = 2·q1 + q0 with one RY on each qubit and one CNOT.", "q1 reads 1 with probability 0.1 + 0.4 = 0.5, so RY(π/2) on q1. Given q1 = 0, q0 reads 1 with probability 0.1/0.5 = 0.2; given q1 = 1, with probability 0.4/0.5 = 0.8 = 1 − 0.2. So RY(2·arcsin(√0.2)) = RY(0.92730) on q0, then CX from q1 to q0. The products are 0.5·0.8, 0.5·0.2, 0.5·0.2, 0.5·0.8 = 0.4, 0.1, 0.1, 0.4."],
          ["If the payoff fraction were a = 0.5 exactly, what would one Grover step do to the ancilla probability? Does that make amplitude estimation fail?", "θ = π/4, so sin²(3θ) = sin²(3π/4) = 0.5: no change. Estimation does not fail, because it does not rely on one step. Phase estimation reads the rotation angle 2θ = π/2 directly, and MLAE and IQAE combine several depths. Five steps also give sin²(11π/4) = 0.5, but nearby angles drift away from 0.5 at a rate proportional to 2k + 1, so the likelihood over all depths is still sharply peaked at θ = π/4."],
          ["For a = 0.1, compute θ and the good probability after one and two Grover steps.", "θ = arcsin(√0.1) = 0.32175 rad. One step: sin²(3θ) = 0.676. Two steps: sin²(5θ) = 0.99856. Two steps nearly reach certainty, unlike the toy payoff (a = 0.325), where two steps overshoot down to 0.0117."],
          ["After one Grover step the toy circuit has probabilities 0.0135, 0.0315, 0.01575, 0.50575, 0.4335 on |000⟩, |001⟩, |010⟩, |110⟩, |111⟩. What is the distribution of the price index now, and why does this not matter?", "Add over q2: index 0 gets 0.0135, index 1 gets 0.0315, index 2 gets 0.01575 + 0.50575 = 0.5215, index 3 gets 0.4335. That is no longer 0.15, 0.35, 0.35, 0.15, because amplification boosts the branches that carry payoff. It does not matter because the algorithm never reads the price register; it infers θ from the q2 statistics, and θ encodes the mean."],
          ["Using the bound 2π√(a(1 − a))/M + π²/M², what error is guaranteed (with probability at least 8/π²) for a = 0.5 and M = 100?", "2π × 0.5/100 + π²/10,000 = 0.031416 + 0.000987 = 0.0324. A classical estimate of a fair bit with 100 samples has standard error 0.05, and at the same 81% confidence a half-width of about 1.3123 × 0.05 = 0.066. At M = 100 the quantum guarantee is about twice as tight, and the gap grows with M."],
          ["An MLAE run uses Grover powers 0, 1, 2, 4 with 100 shots each, and the true a is 0.325. Compute N_q, the Fisher information and the Cramér–Rao error, and compare with plain sampling at the same N_q.", "N_q = 100 × (1 + 3 + 5 + 9) = 1,800. Fisher information = 100 × (1 + 9 + 25 + 81)/0.219375 = 52,877, so the error bound is 1/√52,877 = 0.00435. Plain sampling with 1,800 shots gives √(0.219375/1,800) = 0.01104, about 2.5 times larger. Adding the power-8 circuit (the example in the lesson) raised the ratio to 3.4, because a deep circuit adds (2m + 1)² to the information but only (2m + 1) to the cost."],
          ["Stamatopoulos et al. use sin²(c·f̃ + π/4) ≈ 1/2 + c·f̃. With c = 0.1 and f̃ = −0.5, find the exact value, the approximation and the error.", "x = −0.05. Exact: sin²(−0.05 + π/4) = (1 + sin(−0.1))/2 = (1 − 0.099833)/2 = 0.450083. Approximation: 0.45. Error: +0.000083. It equals the error for c = 0.05, f̃ = −1, since only the product c·f̃ enters."],
          ["A payoff can be as large as 1,000 but has σ = 7. You want an error of 0.01 in money. Compare the leading costs of the bounded-output recipe (divide by the maximum), the bounded-variance algorithm and plain classical sampling.", "Dividing by 1,000 means the fraction must be estimated to 0.01/1,000 = 10⁻⁵, so the bounded-output recipe needs on the order of 1/10⁻⁵ = 100,000 queries. The bounded-variance algorithm scales with σ/ε = 7/0.01 = 700, times logarithmic factors. Classical sampling scales with (σ/ε)² = 490,000. Naive rescaling throws most of the quantum advantage away, which is why Montanaro's bounded-variance theorem matters for payoffs with long tails."],
          ["Suppose one quantum query costs r classical samples, classical cost is C/ε² and quantum cost is r·K/ε. At what ε do they break even, and what happens if r grows tenfold?", "Setting C/ε² = rK/ε gives ε = C/(rK). The quantum method wins only below that accuracy. A tenfold increase in r makes the break-even accuracy ten times finer and the classical sample count there a hundred times larger, the pattern in the break-even table (1.41 million, 154 million and 16.5 billion samples for r = 100, 1,000 and 10,000)."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum speedup of Monte Carlo methods", url: "https://arxiv.org/abs/1504.06987", publisher: "A. Montanaro, arXiv:1504.06987 (DOI 10.1098/rspa.2015.0301)", note: "Opened 16 December 2026. Abstract page and full text (arxiv.org/pdf/1504.06987v3) both opened. Abstract: near-quadratic speed-up for the expected output of a randomized or quantum subroutine with bounded variance, and application to partition functions. Full text: the operator W mapping |x⟩|0⟩ to |x⟩(√(1 − φ(x))|0⟩ + √φ(x)|1⟩) via a controlled rotation; Theorem 3 (output in [0, 1], O(1/ε) uses for additive error, base success 8/π² boosted by the median of O(log 1/δ) runs); Theorem 5 (variance at most σ², O((σ/ε) log^(3/2)(σ/ε) log log(σ/ε)) uses, success at least 2/3); Theorem 6 (relative error, Õ(B/ε)); the classical O(σ²/ε²) baseline and the cited Nayak–Wu Ω(1/ε) lower bound." },
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "G. Brassard, P. Høyer, M. Mosca, A. Tapp, arXiv:quant-ph/0005055", note: "Opened 16 December 2026. Abstract page. Checked that amplitude amplification needs about 1/√a applications of the algorithm and its inverse against about 1/a classical repetitions, and that amplitude estimation combines ideas from Grover's and Shor's algorithms and is applied to approximate counting." },
    { title: "Quantum Risk Analysis", url: "https://arxiv.org/abs/1806.06893", publisher: "S. Woerner, D. J. Egger, arXiv:1806.06893 (DOI 10.1038/s41534-019-0130-6)", note: "Opened 16 December 2026. Abstract page and full text (arxiv.org/pdf/1806.06893) both opened. Checked the error bound |a − ã| ≤ 2π√(a(1 − a))/M + π²/M² with probability at least 8/π², the contrast with O(M^(−1/2)) for Monte Carlo, VaR by a comparator and bisection in at most n steps with O(n) gates, the convergence rate O(M^(−(2u+2)/(2u+3))) for polynomial payoff approximations, and the Treasury-bill demonstration on IBM Q 5 Yorktown with one uncertainty qubit, p = 30% and 8,192 shots." },
    { title: "Option Pricing using Quantum Computers", url: "https://arxiv.org/abs/1905.02666", publisher: "N. Stamatopoulos, D. J. Egger, Y. Sun, C. Zoufal, R. Iten, N. Shen, S. Woerner, arXiv:1905.02666 (DOI 10.22331/q-2020-07-06-291)", note: "Opened 16 December 2026. Abstract page and full text (arxiv.org/pdf/1905.02666) both opened. Checked the controlled Y-rotation payoff encoding, the approximation sin²(c·f̃ + π/4) ≈ c·f̃ + 1/2 with error O(c³), the O(M^(−2/3)) rate with the first-order approximation, the statement that arbitrary state loading needs exponentially many gates, and the IBM Q Tokyo experiment: three qubits, a two-qubit distribution on 1.21, 1.74, 2.28, 2.81 with probabilities 0.1%, 55.4%, 42.5%, 1.9%, strike 1.74, c = 0.25, and average error reduced from 62% to 21% by mitigation." },
    { title: "A Threshold for Quantum Advantage in Derivative Pricing", url: "https://arxiv.org/abs/2012.03819", publisher: "S. Chakrabarti, R. Krishnakumar, G. Mazzola, N. Stamatopoulos, S. Woerner, W. J. Zeng, arXiv:2012.03819, Quantum 5, 463 (2021)", note: "Opened 16 December 2026. Abstract page and full text (arxiv.org/pdf/2012.03819) both opened. Checked the abstract's 8k logical qubits and T-depth of 54 million; the use of iterative amplitude estimation; the discussion's 1-second target needing T gates at about 10 MHz against current logical clock-rate estimates around 10 kHz; classical pricing taking five to ten seconds with at least forty thousand paths; and that Grover–Rudolph loading is described as not applicable in practice, with pre-trained variational loaders whose training cost is excluded." },
    { title: "Amplitude estimation without phase estimation", url: "https://arxiv.org/abs/1904.10246", publisher: "Y. Suzuki, S. Uno, R. Raymond, T. Tanaka, T. Onodera, N. Yamamoto, arXiv:1904.10246 (DOI 10.1007/s11128-019-2565-2)", note: "Opened 16 December 2026. Abstract page and full text (arxiv.org/pdf/1904.10246) both opened. Checked the likelihood as a product of sin² and cos² terms over circuits with m_k Grover steps, N_q = Σ N_k(2m_k + 1), the Fisher information Σ N_k(2m_k + 1)²/(a(1 − a)), the linear schedule giving N_q^(−3/4) and the exponential schedule m_k = 2^(k−1) giving N_q^(−1), and the fitted slopes −0.76, −0.95 and −0.50 for a = 1/48." },
    { title: "Iterative Quantum Amplitude Estimation", url: "https://arxiv.org/abs/1912.05559", publisher: "D. Grinko, J. Gacon, C. Zoufal, S. Woerner, arXiv:1912.05559 (DOI 10.1038/s41534-021-00379-1)", note: "Opened 16 December 2026. Abstract page and full text (arxiv.org/pdf/1912.05559) both opened. Checked that IQAE uses only Grover powers without phase estimation, the rule of choosing the largest K = 4k + 2 that keeps the scaled interval in one half-plane, the stopping width 2ε, Theorem 1's bound N_oracle < (50/ε)·log((2/α)·log₂(π/(4ε))), Theorem 2's Clopper–Pearson bound with constant 14 at 95% confidence, and the empirical constants (about 0.8 average and 1.4 worst case with Clopper–Pearson)." },
    { title: "Creating superpositions that correspond to efficiently integrable probability distributions", url: "https://arxiv.org/abs/quant-ph/0208112", publisher: "L. Grover, T. Rudolph, arXiv:quant-ph/0208112", note: "Opened 16 December 2026. Abstract page. Checked that the method prepares a superposition approximating a probability density that can be efficiently integrated, with log-concave densities given as the example; the abstract states no gate counts." },
  ],
};
