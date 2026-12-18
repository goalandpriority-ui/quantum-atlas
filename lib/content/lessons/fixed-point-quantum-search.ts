import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const fixedPointQuantumSearchLesson: Lesson = {
  slug: "fixed-point-quantum-search",
  level: 3,
  levelTitle: "Algorithms",
  title: "Fixed-Point Quantum Search",
  seoTitle: "Fixed-Point Quantum Search: Grover's Overshoot, the π/3 Algorithm (ε → ε³), Yoder–Low–Chuang Chebyshev Phases, Query Tables and Circuits Checked in NumPy",
  description:
    "Why standard Grover search can overshoot when the marked fraction λ is unknown, what a fixed-point search promises, how Grover's π/3 phase search turns failure ε into ε³ but costs O(1/λ) queries, and how Yoder, Low and Chuang's Chebyshev phase sequences keep success above 1 − δ² for every λ ≥ w with O(log(2/δ)/√w) queries. Includes the generalised (α, β) Grover iterate as a 2×2 matrix, computed phase sequences for L = 5, 7 and 13, success curves against standard Grover, query-count tables, a comparison with randomised exponential search, and four circuit widgets.",
  intro: [
    "Grover's algorithm has an awkward property: it needs to know roughly how many answers exist before it starts. The state rotates by a fixed angle on every iteration, and the angle depends on the fraction of marked items. Stop too early and the answer has not built up yet; keep going and the state rotates past the answer and the success probability falls again. If the number of marked items is unknown, the iteration count you picked can land anywhere on that wave.",
    "A fixed-point search removes the wave. You supply only a lower bound w on the marked fraction, and the algorithm promises a success probability of at least 1 − δ² for every fraction above that bound, however large. Grover proposed the first version in 2005 by replacing the two sign flips with phase shifts of π/3. It never overshoots, but it gives up the square-root speed-up. In 2014 Yoder, Low and Chuang found phase sequences built from Chebyshev polynomials that keep the fixed-point behaviour and recover the square-root scaling.",
    "This lesson builds both methods from the 2×2 picture of the Grover lesson: the overshoot for unknown fractions, the ε → ε³ rule derived by hand, the Yoder–Low–Chuang phases for short sequences, success curves and query counts against standard Grover and the randomised method of Boyer, Brassard, Høyer and Tapp, and four small circuits. Every number was checked in NumPy.",
  ],
  youWillLearn: [
    "Why standard Grover search overshoots when the marked fraction λ is unknown, with a table of success probabilities for one fixed iteration count across many λ.",
    "What a fixed-point search promises: success at least 1 − δ² for every λ ≥ w, with no upper limit on λ.",
    "How the generalised Grover iterate G(α, β) looks as a 2×2 matrix, and how α = β = π recovers the ordinary rotation by 2θ.",
    "How Grover's π/3 step turns a failure probability ε into ε³, derived in a few lines, and why the recursion costs O(1/λ) queries.",
    "How Yoder, Low and Chuang choose phases from Chebyshev polynomials so that P(λ) = 1 − δ²·T_L(T_{1/L}(1/δ)·√(1−λ))², with worked numbers for L = 5.",
    "How query counts of the π/3 method, the Chebyshev method, standard Grover and classical sampling compare for λ from 0.25 down to 10⁻⁴.",
    "When randomised exponential search is the better tool, and when a coherent fixed-point state is needed instead.",
    "How fixed-point search is a special case of quantum signal processing and the quantum singular value transformation.",
  ],
  prerequisites: [
    { slug: "grovers-algorithm", title: "Grover's Algorithm" },
    { slug: "amplitude-amplification", title: "Amplitude Amplification" },
  ],
  next: [
    { slug: "quantum-counting", title: "Quantum Counting" },
    { slug: "quantum-singular-value-transformation", title: "Quantum Singular Value Transformation (QSVT)" },
  ],
  checkedOn: "December 16, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Success probabilities, matrices, phase sequences, widths, query counts, averages and the randomised-search expectations were computed in NumPy 2.5.3 (QuantumAtlas calculation), and every circuit's predict and explain text was checked against an exact NumPy simulation of the same gates with q0 as the rightmost bit. Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 16 December 2026, and its note says what was checked there; where the full text was opened as well as the abstract, the note says so.",
  sections: [
    {
      id: "overshoot",
      heading: "The overshoot problem when λ is unknown",
      blocks: [
        p("Start from the amplitude-amplification setting. A preparation circuit A makes a state |s⟩ = A|0⟩, and a measurement of |s⟩ lands on a marked (good) item with probability λ. For plain database search A is a layer of Hadamards and λ = M/N for M marked items out of N. Write λ = sin²θ. Each Grover iteration rotates the state by 2θ inside the plane spanned by the marked part and the unmarked part, so after k iterations the success probability is"),
        math(["P_k(λ) = sin²((2k + 1)·θ),   sin²θ = λ"], "Success after k standard Grover iterations. Boyer, Brassard, Høyer and Tapp give this closed form for t solutions among N; the IBM Quantum Learning course writes it as sin²((2t + 1)θ)."),
        p("If λ is known, choose k close to π/(4θ) − 1/2 and P is close to 1. The trouble is that P_k is a sine wave in the angle. For a fixed k, a change in λ moves (2k + 1)θ along the wave, and the success probability can be anywhere between 0 and 1. Grover's 2005 paper opens with the comparison to baking a soufflé, and Yoder, Low and Chuang name it the soufflé problem: iterate too little and the state is undercooked, iterate too much and it is overcooked."),
        diagram("grover-curve", "Standard Grover success probability against the number of iterations j for N = 64 and one marked item. It peaks at 0.997 after 6 iterations and then falls again as the state rotates past the answer."),
        p("The table shows what happens when k is tuned for one value of λ and the true value is different. I took k = 7, which is the best whole number for λ = 0.01 (the formula gives 7.34), and also k = 2 and k = 6 for comparison."),
        table(
          ["True λ", "k = 2", "k = 6", "k = 7 (tuned for λ = 0.01)"],
          [
            ["0.005", "0.120", "0.633", "0.762"],
            ["0.01", "0.231", "0.930", "0.995"],
            ["0.02", "0.424", "0.927", "0.720"],
            ["0.03", "0.585", "0.593", "0.256"],
            ["0.05", "0.816", "0.043", "0.057"],
            ["0.1", "0.999", "0.745", "0.987"],
            ["0.2", "0.538", "0.064", "0.387"],
            ["0.3", "0.058", "0.902", "0.445"],
            ["0.5", "0.500", "0.500", "0.500"],
          ],
          "sin²((2k + 1)θ) with sin²θ = λ, computed in NumPy. Doubling or tripling λ can drop success from 0.995 to 0.256 or 0.057."
        ),
        p("Two features stand out. First, more marked items is not always better: with k = 7, λ = 0.05 gives success 0.057 while λ = 0.01 gives 0.995. Second, at λ = 0.5 every row gives exactly 0.5, because θ = π/4 and (2k + 1)π/4 always lands on an angle whose sine squared is 1/2. A search tuned for a rare answer can therefore fail badly when answers turn out to be common, which is the opposite of what intuition from classical search suggests."),
        example(
          "A database of N = 1024 items with an unknown number of marked items M",
          "Suppose you assume M = 1. Then λ = 1/1024, θ = arcsin(1/32), and the best whole k is 25 (the formula gives 24.63). With M = 1 the success probability after 25 iterations is 0.9995.",
          "Now suppose M is actually 4. Then λ = 4/1024 = 0.0039, the best k would have been about 12, and 25 iterations give success 0.0023.",
          "With M = 16 (λ = 0.0156) the same 25 iterations give 0.0117. With M = 64 (λ = 0.0625) they give 0.0991.",
          "So one fixed iteration count, chosen for the rarest case, fails almost every time for three of these four values of M. All four numbers were computed from sin²(51·θ) in NumPy."
        ),
        callout("What the standard fix costs", "The usual remedies are to estimate λ first with quantum counting, or to try random iteration counts and check each measured answer (Boyer, Brassard, Høyer and Tapp). Both need measurements and classical decisions in the middle. A fixed-point method uses one circuit, chosen in advance, that produces a good state for every λ above a bound."),
      ],
    },
    {
      id: "goal",
      heading: "What a fixed-point search promises",
      blocks: [
        p("The target property can be written in one line. Fix a lower bound w on the marked fraction and an error parameter δ. A fixed-point search is a circuit, chosen without knowing λ, whose output state has success probability"),
        math(["P(λ) ≥ 1 − δ²   for every λ in [w, 1]"], "The fixed-point promise, in the notation of Yoder, Low and Chuang (δ is the error, w the width)."),
        p("Three things make this different from tuning Grover's iteration count. First, the promise holds for every λ above w, including λ close to 1, so there is no overcooking. Second, it needs only a lower bound on λ, which is often easy to know (for example, at least one marked item among N gives w = 1/N). Third, the output is a quantum state, not a measured answer, so it can feed a larger coherent algorithm."),
        p("The name comes from Grover's 2005 description: the π/3 algorithm has a fixed point, the target state, that it moves towards from any starting overlap, whereas the original algorithm moves uniformly round a circle and passes through the target. In the newer Chebyshev method the success probability does not literally converge as more queries are added, but the error bound is guaranteed across the whole range, and the range widens as the sequence gets longer, so the same guarantee holds."),
        h3("Notation used in this lesson"),
        ul(
          "λ: the probability that measuring A|0⟩ gives a marked item. In database search λ = M/N.",
          "θ: the angle with sin²θ = λ.",
          "δ: the error parameter; the success target is 1 − δ². I mostly use δ² = 0.1 (90% success) and δ² = 0.01 (99%).",
          "w: the width, the smallest λ for which the guarantee holds.",
          "l: the number of generalised Grover iterates, each with one call to the oracle reflection. Yoder, Low and Chuang count L − 1 = 2l queries because each iterate uses the preparation unitary twice; L = 2l + 1 is the degree of their polynomial.",
        ),
      ],
    },
    {
      id: "generalised-iterate",
      heading: "The generalised Grover iterate as a 2×2 matrix",
      blocks: [
        p("Both fixed-point methods replace the two sign flips of Grover's iterate with phase shifts. Yoder, Low and Chuang write the reflections with free angles:"),
        math([
          "S_s(α) = I − (1 − e^(−iα))·|s⟩⟨s|",
          "S_t(β) = I − (1 − e^(iβ))·|t⟩⟨t|",
          "G(α, β) = −S_s(α)·S_t(β)",
        ], "The generalised iterate. |t⟩ is the normalised marked component of |s⟩; S_t(β) multiplies the marked part by e^(iβ) and S_s(α) multiplies |s⟩ by e^(−iα)."),
        p("With α = β = π both operators become the usual reflections (I − 2|t⟩⟨t| and I − 2|s⟩⟨s|), and G is the ordinary Grover iterate. Everything happens in the two-dimensional plane spanned by |t⟩ and its unmarked partner |t̄⟩, with |s⟩ = √λ·|t⟩ + √(1−λ)·|t̄⟩. Multiplying out the definitions in that basis gives a closed form, which I checked against the matrix product in NumPy to about 10⁻¹⁶:"),
        math([
          "Write c = 1 − e^(−iα),  a = √λ,  b = √(1−λ).",
          "G(α, β) = [ −e^(iβ)·(1 − c·λ)     c·a·b ]",
          "          [  e^(iβ)·c·a·b         −(1 − c·(1−λ)) ]",
          "det G(α, β) = e^(i(β − α))",
        ], "Rows and columns are ordered (|t⟩, |t̄⟩)."),
        p("The determinant shows that G is a unitary matrix with a global phase e^(i(β−α)/2) times an element of SU(2). Dividing that phase out leaves a matrix V of the standard form [[u, v], [−v*, u*]] with |u|² + |v|² = 1. I checked this numerically for α = 0.7, β = −1.3, λ = 0.1: V = [[−0.9138 + 0.3501i, −0.1245 + 0.1638i], [0.1245 + 0.1638i, −0.9138 − 0.3501i]], determinant 1, and the two symmetry relations hold. This matters later: a product of SU(2) matrices whose only free knobs are phases is exactly the object studied in quantum signal processing."),
        example(
          "α = β = π at λ = 0.25 gives the ordinary rotation",
          "λ = 0.25 means θ = 30°, so 2θ = 60°, cos 2θ = 0.5 and sin 2θ = 0.866.",
          "With α = β = π, c = 1 − e^(−iπ) = 2 and e^(iβ) = −1. The top-left entry is −(−1)(1 − 2·0.25) = 0.5. The top-right is 2·0.5·0.866 = 0.866. The bottom-left is (−1)·0.866 = −0.866. The bottom-right is −(1 − 2·0.75) = 0.5.",
          "So G = [[0.5, 0.866], [−0.866, 0.5]], a real rotation by 60°, determinant 1. NumPy gives the same matrix.",
          "Applied to |s⟩ = (0.5, 0.866) it gives (0.5·0.5 + 0.866·0.866, ...) = (1.0, 0): one iteration finds the marked item with certainty, as sin²(3·30°) = 1 says."
        ),
        example(
          "α = −π/3, β = π/3 at λ = 0.25: one π/3 step",
          "Now c = 1 − e^(iπ/3) = 0.5 − 0.866i and e^(iβ) = 0.5 + 0.866i.",
          "NumPy gives G = [[−0.25 − 0.866i, 0.2165 − 0.375i], [0.433, −0.625 − 0.6495i]], with determinant e^(i2π/3).",
          "Applied to |s⟩ = (0.5, 0.866) the marked amplitude is 0.0625 − 0.7578i, whose squared magnitude is 0.578125. Starting from 0.25, one step raised the success probability to 0.578125 = 1 − 0.75³. The next section explains the cube."
        ),
      ],
    },
    {
      id: "pi-over-3",
      heading: "Grover's π/3 search: failure ε becomes ε³",
      blocks: [
        p("Grover's 2005 paper, titled A different kind of quantum search, keeps the structure of amplitude amplification but changes the phase. Let U be any unitary that maps a source state |s₀⟩ to a state whose target overlap is |U_ts|² = 1 − ε. Let R_s multiply |s₀⟩ by ω = e^(iπ/3) and R_t multiply the target by ω, leaving everything else alone. The new operator is"),
        math(["U₁ = U·R_s·U†·R_t·U"], "Read right to left: run U, phase the target, undo U, phase the source, run U again. With π in place of π/3 this is one round of amplitude amplification."),
        p("Grover states that the deviation falls from ε to ε³. The derivation fits in a few lines. Write |a⟩ = U|s₀⟩ and u = ⟨t|a⟩, so |u|² = 1 − ε. Because U·R_s·U† = I + (ω − 1)|a⟩⟨a| and R_t = I + (ω − 1)|t⟩⟨t|, the target amplitude of U₁|s₀⟩ works out as follows."),
        math([
          "⟨t|U₁|s₀⟩ = u·[ ω + (ω − 1) + (ω − 1)²·|u|² ]",
          "ω − 1 = e^(iπ/3) − 1 = −1/2 + i·√3/2 = e^(i2π/3)",
          "bracket = e^(i4π/3)·(1 − ε) + i·√3 = −(1 − ε)/2 + i·(√3/2)·(1 + ε)",
          "|bracket|² = (1 − ε)²/4 + 3(1 + ε)²/4 = 1 + ε + ε²",
          "P₁ = (1 − ε)·(1 + ε + ε²) = 1 − ε³",
        ], "The π/3 identity. I checked |bracket|² = 1 + ε + ε² numerically for ε = 0.25, 0.75 and 0.9."),
        p("The result does not depend on the phase of u or on anything else about U, which is why the method is robust. It also never overshoots: 1 − ε³ is larger than 1 − ε for every ε strictly between 0 and 1, so the step always moves towards the target. Compare the standard step: with π phases the same construction gives sin²(3θ), which falls to 0 when λ = 0.75."),
        table(
          ["Starting λ = 1 − ε", "After one π/3 step, 1 − ε³", "After one standard Grover step, sin²(3θ)"],
          [
            ["0.10", "0.2710", "0.6760"],
            ["0.25", "0.5781", "1.0000"],
            ["0.50", "0.8750", "0.5000"],
            ["0.75", "0.9844", "0.0000"],
          ],
          "Each step uses one oracle call. Computed in NumPy; the π/3 column matches the 2×2 product G(−π/3, π/3) applied to |s⟩."
        ),
        p("The standard step is far better at small λ (0.676 against 0.271 at λ = 0.1) and far worse at large λ. The π/3 step trades speed for a guarantee. The two circuits below show the extreme case, three marked items out of four, where λ = 0.75 and θ = 60°, so three times θ is exactly 180°."),
        circuit({
          title: "Standard Grover step with three of four items marked",
          n: 2,
          cols: [[g.H(0), g.H(1)], [g.X(0), g.X(1)], [g.CZ(0, 1)], [g.X(0), g.X(1)], [g.H(0), g.H(1)], [g.X(0), g.X(1)], [g.CZ(0, 1)], [g.X(0), g.X(1)], [g.H(0), g.H(1)]],
          shots: 1024,
          predict: "The oracle (X, CZ, X) flips the sign of |00⟩, which up to a global sign is the same as flipping 01, 10 and 11, the three marked items. The next block is the usual diffusion. Before the step a measurement would find a marked item 75% of the time. What happens after one Grover iteration?",
          explain: "Every shot reads 00, the only unmarked item. With λ = 0.75 the angle θ is 60°, and one iteration moves the state to (2·1 + 1)·60° = 180°, landing exactly on the unmarked direction. This is overshoot in its purest form. The pattern is symmetric in the two qubits, so bit order does not matter here. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Grover's π/3 step with three of four items marked",
          n: 2,
          cols: [[g.H(0), g.H(1)], [g.X(0), g.X(1)], [g.CP(0, 1, -Math.PI / 3)], [g.X(0), g.X(1)], [g.H(0), g.H(1)], [g.X(0), g.X(1)], [g.CP(0, 1, Math.PI / 3)], [g.X(0), g.X(1)], [g.H(0), g.H(1)]],
          shots: 1024,
          predict: "U = H⊗H prepares |s⟩. The first X, CP(−π/3), X block multiplies |00⟩ by e^(−iπ/3), which up to a global phase multiplies the three marked items by e^(iπ/3): that is R_t. Then U† = H⊗H, then R_s puts e^(iπ/3) on |00⟩, then U again. The starting failure is ε = 0.25. What should the failure be now?",
          explain: "The marked outcomes 01, 10 and 11 each appear about 32.8% of the time and 00 about 1.6% of the time. The exact values are 0.328125 for each marked item and 0.015625 = 0.25³ for 00, so the failure went from ε = 0.25 to ε³. Same oracle call count as the standard step, no overshoot. QuantumAtlas simulation.",
        }),
        p("With one marked item out of four the comparison flips. The standard step finds |11⟩ with certainty (λ = 0.25, three times 30° is 90°). The π/3 step with the same oracle replaced by CP(π/3) on |11⟩ gives 0.578125 on 11 and 0.140625 on each of the others, which is 1 − 0.75³. Both were simulated in NumPy. This is the price of not overshooting."),
        h3("Recursion"),
        p("Grover applies the same construction to U₁ to get U₂, and so on: U_(m+1) = U_m·R_s·U_m†·R_t·U_m. Each level cubes the failure, so after m levels the failure is ε^(3^m). Each level uses U_m three times plus one new oracle call, so the oracle count q obeys q_(m+1) = 3q_m + 1, giving q_m = (3^m − 1)/2. Grover writes the result as failure ε^(2q+1) after q queries. Yoder, Low and Chuang count uses of the preparation unitary instead, which is 3^m − 1 by their convention."),
        table(
          ["Level m", "Oracle calls (3^m − 1)/2", "P at λ = 0.25", "P at λ = 0.1", "P at λ = 0.03"],
          [
            ["0", "0", "0.2500", "0.1000", "0.0300"],
            ["1", "1", "0.5781", "0.2710", "0.0873"],
            ["2", "4", "0.9249", "0.6126", "0.2398"],
            ["3", "13", "0.9996", "0.9419", "0.5606"],
            ["4", "40", "1.0000", "0.9998", "0.9152"],
          ],
          "Computed by building U_m as a 2×2 matrix in NumPy and checked against 1 − (1 − λ)^(3^m)."
        ),
        callout("A practical example from Grover's paper", "Grover illustrates the method with a marked fraction f known only to lie between 75% and 100%, and compares it with a classical strategy that makes two random picks and with an earlier one-query quantum scheme by Younes and co-workers; his paper reports that the π/3 failure is roughly a quarter of both. I computed the averages for that case myself, with f uniform in the range. With no query the average failure is 12.5%. The classical strategy (check one random sample; if it is wrong, output a fresh unchecked sample) fails with probability (1 − f)², averaging 2.08%. One π/3 step gives (1 − f)³, averaging 0.39%, with a worst case of 1.56%. One standard Grover iteration averages 68.75% failure, because the range includes f = 0.75 where it fails completely."),
      ],
    },
    {
      id: "pi3-cost",
      heading: "Why the π/3 recursion is not fast",
      blocks: [
        p("The cube rule is excellent when ε is already small, and poor when ε is close to 1, which is exactly the case of searching for rare items. If λ is small, ε = 1 − λ is close to 1, and ε^(3^m) only drops below δ² once 3^m is about ln(1/δ²)/λ. The oracle count is then about ln(1/δ²)/(2λ): linear in 1/λ, the same order as classical sampling."),
        example(
          "λ₀ = 0.001 and a 90% target (δ² = 0.1)",
          "Need (0.999)^(3^m) ≤ 0.1, so 3^m ≥ ln(10)/(−ln 0.999) = 2301.4.",
          "3^7 = 2187 is just short, so m = 8 and 3^8 = 6561. The oracle count is (6561 − 1)/2 = 3280.",
          "Classical random sampling needs (0.999)^q ≤ 0.1, so q = 2302 samples.",
          "Because the recursion can only stop at q = 0, 1, 4, 13, 40, 121, 364, 1093, 3280, it overshoots its own budget here and uses more queries than classical sampling. Standard Grover with λ known would need about 24 iterations."
        ),
        p("Yoder, Low and Chuang state the scaling plainly: the π/3 algorithm's cost grows as O(1/λ), and note, citing earlier work, that the π/3 algorithm was shown to be optimal in time. Their Figure 1 inset plots query count against λ and shows the π/3 method scaling as L ~ 1/λ while their own method and non-fixed-point Grover scale as L ~ 1/√λ. Grover's own paper does not claim to beat the original algorithm for exhaustive search; it argues for the new method where the marked fraction is uncertain."),
        callout("Where the π/3 idea still earns its place", "When λ is known to be large, for example a state that is already 90% correct and needs to be made 99.9% correct, one π/3 step takes failure from 0.1 to 0.001. That is the regime Grover had in mind when he connected the method to error correction and to robust operations whose parameters drift."),
      ],
    },
    {
      id: "chebyshev",
      heading: "Yoder, Low and Chuang: phases from Chebyshev polynomials",
      blocks: [
        p("The π/3 method uses the same phase at every level. Yoder, Low and Chuang asked a different question: if each of the l generalised iterates G(α_j, β_j) may have its own pair of phases, which choice keeps the success probability high over the widest range of λ for a given number of queries? Their answer is a closed form. Write L = 2l + 1 and let T_L be the Chebyshev polynomial of the first kind, T_L(cos x) = cos(Lx), which for arguments above 1 becomes T_L(cosh x) = cosh(Lx). Their sequence gives"),
        math([
          "P_L(λ) = 1 − δ²·T_L( T_{1/L}(1/δ)·√(1 − λ) )²",
          "γ = 1 / T_{1/L}(1/δ),    w = 1 − γ²",
          "α_j = −β_(l−j+1) = 2·cot⁻¹( tan(2πj/L)·√(1 − γ²) ),   j = 1, …, l",
        ], "Success probability, width and phases as stated in the full text of Yoder, Low and Chuang (Phys. Rev. Lett. 113, 210501). The iterates are applied in the order G(α₁, β₁) first and G(α_l, β_l) last."),
        p("The formula explains the fixed-point behaviour. For λ ≥ w the argument x = √(1 − λ)/γ lies between 0 and 1, where |T_L(x)| ≤ 1, so the failure δ²·T_L(x)² is at most δ². At λ = w the argument is exactly 1, T_L(1) = 1, and the success is exactly 1 − δ². For λ below w the argument exceeds 1, T_L grows like cosh, and the guarantee is lost. Chebyshev polynomials are the polynomials that stay inside [−1, 1] on that interval while rising as fast as possible outside it, which is why the paper can claim the widest range for a given number of queries."),
        p("Setting the bound w ≤ λ and using the approximation w ≈ (log(2/δ)/L)² from the paper gives the query count: L ≥ log(2/δ)/√λ, so L = O(log(2/δ)/√λ). The 1/√λ is Grover's square root; the log(2/δ) is the price of the guarantee. Queries are counted as uses of the preparation unitary U: each G(α, β) contains S_s(α) = U·S₀(α)·U†, so l iterates make L − 1 = 2l uses."),
        example(
          "Computing the L = 5 sequence for a 90% target (δ² = 0.1)",
          "1/δ = 3.16228. For arguments above 1, T_{1/5}(y) = cosh(arccosh(y)/5). arccosh(3.16228) = 1.81845, divided by 5 is 0.36369, and cosh(0.36369) = 1.06687. So γ = 1/1.06687 = 0.93732 and √(1 − γ²) = 0.34846.",
          "The width is w = 1 − 0.93732² = 0.12142. The paper's approximation (ln(2/δ)/L)² gives 0.13608, slightly pessimistic.",
          "j = 1: tan(2π/5) = 3.07768, times 0.34846 gives 1.07245, and 2·cot⁻¹(1.07245) = 1.50091 rad = 85.996°. So α₁ = 1.5009 and β₂ = −1.5009.",
          "j = 2: tan(4π/5) = −0.72654, times 0.34846 gives −0.25317, and 2·cot⁻¹(−0.25317) = −2.64567 rad = −151.586°, taking cot⁻¹ in (−π/2, π/2]. So α₂ = −2.6457 and β₁ = 2.6457.",
          "Check at λ = 0.25: x = 1.06687·√0.75 = 0.92393, T₅(x) = 16x⁵ − 20x³ + 5x = −0.38203, and P = 1 − 0.1·0.14594 = 0.98541. Multiplying the two 2×2 iterates in NumPy gives the same value to 10⁻¹⁵. Four uses of U, success above 98.5%."
        ),
        table(
          ["L (uses of U)", "Width w", "α₁ … α_l (radians)", "β₁ … β_l (radians)"],
          [
            ["3 (2)", "0.2931", "−1.6350", "1.6350"],
            ["5 (4)", "0.1214", "1.5009, −2.6457", "2.6457, −1.5009"],
            ["7 (6)", "0.0646", "2.5247, −1.4637, −2.8981", "2.8981, 1.4637, −2.5247"],
            ["13 (12)", "0.0193", "2.9960, 2.7442, 1.4362, −2.4391, −2.8966, −3.0731", "3.0731, 2.8966, 2.4391, −1.4362, −2.7442, −2.9960"],
          ],
          "Phases for δ² = 0.1 from the Yoder–Low–Chuang formula, computed in NumPy. In every row the β list is the α list reversed with signs flipped. For each L the product of iterates matches P_L(λ) to better than 10⁻¹³ over 500 values of λ, and the minimum of P over λ ≥ w is 0.9000."
        ),
        p("Two checks show the formula is not arbitrary. With δ = 1 every phase becomes ±π, the generalised iterates become ordinary Grover iterates, and P_L(λ) = 1 − T_L(cos θ)² = sin²(Lθ), the standard Grover curve with l = (L − 1)/2 iterations; I checked this at λ = 0.1, 0.3 and 0.7. And the order matters: applying the L = 5 iterates in reverse gives 0.9157 at λ = 0.25 instead of 0.9854, so a compiler must keep the sequence as published."),
      ],
    },
    {
      id: "curves",
      heading: "Success curves: fixed-point against standard Grover",
      blocks: [
        p("The fair comparison is at equal cost. Standard Grover with l iterations and the fixed-point sequence with L = 2l + 1 make the same number of oracle calls and the same number of uses of U. The table compares l = 2 (four uses of U) across the whole range of λ."),
        table(
          ["λ", "Fixed-point, L = 5, δ² = 0.1", "Standard Grover, 2 iterations"],
          [
            ["0.05", "0.5316", "0.8161"],
            ["0.10", "0.8263", "0.9986"],
            ["0.15", "0.9620", "0.8354"],
            ["0.20", "0.9997", "0.5379"],
            ["0.25", "0.9854", "0.2500"],
            ["0.30", "0.9518", "0.0581"],
            ["0.40", "0.9023", "0.0774"],
            ["0.50", "0.9180", "0.5000"],
            ["0.75", "0.9896", "0.7500"],
            ["0.90", "0.9022", "0.0014"],
            ["1.00", "1.0000", "1.0000"],
          ],
          "Both columns computed from the 2×2 iterates in NumPy. The fixed-point column stays at or above 0.9 for every λ ≥ w = 0.1214."
        ),
        p("Below the width the fixed-point sequence is worse than Grover: at λ = 0.1 it gives 0.826 where Grover, which happens to be tuned near λ = 0.1, gives 0.999. Above the width it never drops below 0.9, while Grover drops to 0.0014 at λ = 0.9. That is the trade in one table: a little peak performance for a floor across the range."),
        p("Over λ from 0.02 to 1 I compared L = 13 (12 uses of U, w = 0.0193) with 6 Grover iterations. The fixed-point success has minimum 0.9000 and mean 0.9500. Grover's has minimum 0.0000 and mean 0.4944, and 80% of the λ values in that range give Grover less than 0.9. Doubling the length to L = 21 changes neither average much; it widens the range to w = 0.0075."),
        example(
          "Back to N = 1024 with an unknown number of marked items",
          "In the first section, 25 Grover iterations tuned for M = 1 gave 0.9995, 0.0023, 0.0117 and 0.0991 for M = 1, 4, 16 and 64.",
          "For w = 1/1024 and δ² = 0.1 the smallest odd L with w(L) ≤ 1/1024 is L = 59, so l = 29 iterates and 58 uses of U, against 50 uses for 25 Grover iterations.",
          "The fixed-point success for M = 1, 4, 16 and 64 is 0.9092, 0.9005, 0.9599 and 0.9622.",
          "So 16% more queries buy a guarantee that the overshoot table could not give. For δ² = 0.01 the same width needs L = 97, or 96 uses of U."
        ),
        h3("Query counts across λ"),
        p("The next table puts the four methods side by side for a 90% target. Each entry is the number of uses of the preparation unitary U, the convention of Yoder, Low and Chuang. Classical sampling runs U once per sample and checks the result. The π/3 column is 3^m − 1 for the smallest level m that reaches the target. Standard Grover is shown with λ known exactly, 2k uses for k iterations, and gives no guarantee for any other λ."),
        table(
          ["Lower bound λ₀", "Classical samples", "π/3 recursion", "Fixed-point (L − 1)", "Fixed-point, δ² = 0.01", "Grover, λ known"],
          [
            ["0.25", "9", "8", "4", "6", "2"],
            ["0.1", "22", "26", "6", "10", "4"],
            ["0.03", "76", "80", "10", "18", "8"],
            ["0.01", "230", "242", "18", "30", "14"],
            ["0.001", "2,302", "6,560", "58", "94", "48"],
            ["0.0001", "23,025", "59,048", "182", "300", "156"],
          ],
          "Uses of U needed for success at least 0.9 for every λ ≥ λ₀ (0.99 in the fifth column), computed in NumPy. The Grover column is tuned to λ₀ alone."
        ),
        p("The first two columns grow like 1/λ₀ and the fixed-point columns like 1/√λ₀. At λ₀ = 10⁻⁴ the fixed-point sequence costs 182 uses against 156 for Grover that already knows λ: a factor of 1.17 for a guarantee over the whole range. Yoder, Low and Chuang's Figure 1 makes the same point at λ₀ = 0.25, with 4 queries for their method against 8 for the π/3 algorithm. At λ₀ = 0.03 their figure quotes 12 against 80; the 10 in my table is the shortest sequence the width formula allows (w = 0.0268)."),
      ],
    },
    {
      id: "one-qubit-widgets",
      heading: "The L = 5 sequence on one qubit",
      blocks: [
        p("Because the whole algorithm lives in a two-dimensional plane, one qubit can stand in for it. Let U = RY(φ), so U|0⟩ = cos(φ/2)|0⟩ + sin(φ/2)|1⟩ and the marked state is |1⟩ with λ = sin²(φ/2). Up to a global phase, RZ(β) is S_t(β), because it multiplies |1⟩ by e^(iβ) relative to |0⟩, and RY(φ)·RZ(α)·RY(−φ) is S_s(α); I checked both identities numerically. One generalised iterate is therefore RZ(β), RY(−φ), RZ(α), RY(φ) in time order. The widgets below use the L = 5, δ² = 0.1 phases from the table, rounded to four decimals, which changes the probabilities by less than 10⁻⁵."),
        circuit({
          title: "Fixed-point sequence L = 5 at λ = 0.25",
          n: 1,
          cols: [[g.RY(0, Math.PI / 3)], [g.RZ(0, 2.6457)], [g.RY(0, -Math.PI / 3)], [g.RZ(0, 1.5009)], [g.RY(0, Math.PI / 3)], [g.RZ(0, -1.5009)], [g.RY(0, -Math.PI / 3)], [g.RZ(0, -2.6457)], [g.RY(0, Math.PI / 3)]],
          shots: 1024,
          predict: "φ = π/3 gives λ = sin²(π/6) = 0.25, so the starting state finds |1⟩ a quarter of the time. Two standard Grover iterations (all phases π) would rotate by 5θ = 150° and give 0.25 again. What does the fixed-point sequence give?",
          explain: "About 98.5% of shots read 1. The exact value is 0.98540, matching 1 − 0.1·T₅(0.92393)² from the worked example. With the same four RY uses but all phases set to π, the result would be 0.25. QuantumAtlas simulation.",
        }),
        circuit({
          title: "The same sequence when λ = 0.9",
          n: 1,
          cols: [[g.RY(0, 2.4981)], [g.RZ(0, 2.6457)], [g.RY(0, -2.4981)], [g.RZ(0, 1.5009)], [g.RY(0, 2.4981)], [g.RZ(0, -1.5009)], [g.RY(0, -2.4981)], [g.RZ(0, -2.6457)], [g.RY(0, 2.4981)]],
          shots: 1024,
          predict: "Now φ = 2.4981 rad, so λ = sin²(1.24905) = 0.9: the marked item is already very likely. The phases are unchanged, because the algorithm does not know λ. Standard Grover with two iterations would give only 0.0014 here. What does the fixed-point sequence do?",
          explain: "About 90% of shots read 1; the exact value is 0.90224, just above the 1 − δ² = 0.9 floor. The sequence left the success almost where it started, 0.9 before and 0.902 after, but it did not overshoot to near zero as the standard iteration does. QuantumAtlas simulation.",
        }),
        p("The second widget is the honest one: the method does not improve every input. What it guarantees is that the output is never worse than 1 − δ² for any λ ≥ w, which is what an algorithm that must work without knowing λ needs."),
      ],
    },
    {
      id: "qsp",
      heading: "Fixed-point search as quantum signal processing",
      blocks: [
        p("Look again at what the method controls. Each iterate is a fixed 2×2 rotation set by λ, interleaved with phase rotations whose angles are free. The final amplitude on the unmarked state is a polynomial in x = √(1 − λ), and choosing phases amounts to choosing that polynomial. Yoder, Low and Chuang note that their construction is similar to concatenation in the composite-pulse literature, where sequences of rotations with chosen phases are designed to tolerate an unknown parameter."),
        p("Two years later Low and Chuang turned this into a general method. Their abstract on optimal Hamiltonian simulation describes quantum signal processing as moving the eigenvalues of an operator onto a single ancilla qubit, transforming them with an optimal-length sequence of single-qubit rotations, and projecting the ancilla. Gilyén, Su, Low and Wiebe then extended the idea to polynomial transformations of the singular values of a block of a unitary, the quantum singular value transformation, and their abstract lists fixed-point amplitude amplification among the algorithms it covers. The tutorial by Martyn, Rossi, Tan and Chuang builds search, phase estimation and Hamiltonian simulation inside the same framework."),
        p("In that language, fixed-point search is a choice of polynomial: a scaled Chebyshev polynomial whose magnitude stays below δ on the interval that corresponds to λ ≥ w. Other polynomials give other behaviours, such as a sharp threshold on λ or exact success at one known value. The quantum singular value transformation lesson develops the general machinery; the point to carry from here is that the phases are not tricks but the coefficients of a designed polynomial."),
      ],
    },
    {
      id: "practice-meaning",
      heading: "When to use it, and what it does not give",
      blocks: [
        p("The main competitor is not the π/3 method but the randomised schedule of Boyer, Brassard, Høyer and Tapp: pick a random iteration count from a slowly growing range, measure, check, repeat. The amplitude amplification lesson analyses its cost in detail. At λ = 0.001, without the √N cap, I computed an expected 36.9 Grover iterations spread over 14.5 measured runs, or 88.4 uses of U, and the run ends with a checked answer. The fixed-point sequence with δ² = 0.01 needs 94 uses of U in one coherent run, and δ² = 0.1 needs 58."),
        table(
          ["Property", "Randomised schedule (Boyer et al.)", "Fixed-point (Yoder et al.)"],
          [
            ["Needs a bound on λ?", "No (time-out if nothing is marked)", "Yes, a lower bound w"],
            ["Measurements in the middle", "Many, with classical checks", "None"],
            ["Output", "A verified classical answer", "A quantum state with success ≥ 1 − δ²"],
            ["Uses of U at λ = 0.001", "88.4 on average, with a long tail", "58 (δ² = 0.1) or 94 (δ² = 0.01), fixed"],
            ["Can sit inside a larger coherent algorithm?", "No", "Yes"],
          ],
          "Expected cost of the randomised schedule computed in NumPy with growth factor 6/5 and no √N cap; fixed-point counts from the width formula."
        ),
        p("So the fixed-point sequence is the better tool when the search is a subroutine whose output must stay quantum, when mid-circuit measurement and classical feedback are expensive, or when a fixed, predictable circuit depth matters. When the goal is simply to find and verify one marked item, the randomised schedule is simpler and needs no bound on λ."),
        ul(
          "It needs a lower bound w. Below w there is no promise: the L = 5 sequence gives 0.53 at λ = 0.05.",
          "It does not beat Grover. With λ known, plain Grover needs fewer queries; the fixed-point premium in the query table is 17% at δ² = 0.1 and about 92% at δ² = 0.01 for λ₀ = 10⁻⁴.",
          "It needs phase reflections with arbitrary angles. S₀(α) is a multi-controlled phase gate on all n qubits, like the CP gates in the two-qubit widgets; on a large register it must be decomposed into many two-qubit gates, just as a multi-controlled Z must.",
          "It still needs oracle access and a preparation unitary U. Loading data into U, and building the oracle, are not addressed.",
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice",
      blocks: [
        check(
          [
            "Grover search is tuned with k = 7 iterations for λ = 0.01, but the true λ is 0.05. What is the success probability?",
            "θ = arcsin(√0.05) = 12.92°, so (2k + 1)θ = 15 × 12.92° = 193.8°. sin²(193.8°) = 0.057. Five times as many marked items made the search fail 94% of the time.",
          ],
          [
            "Starting from λ = 0.5, compare one π/3 step with one standard Grover iteration.",
            "π/3: failure ε = 0.5 becomes ε³ = 0.125, so success 0.875. Standard: θ = 45°, sin²(3 × 45°) = 0.5, no gain at all.",
          ],
          [
            "How many π/3 levels, oracle calls and uses of U are needed for success ≥ 0.9 at every λ ≥ 0.1?",
            "Need 0.9^(3^m) ≤ 0.1, so 3^m ≥ ln 10 / (−ln 0.9) = 21.85, giving m = 3 (3³ = 27). Oracle calls (3³ − 1)/2 = 13, uses of U 3³ − 1 = 26. The fixed-point sequence needs 6.",
          ],
          [
            "Find γ and the width w for L = 3 and δ² = 0.1.",
            "T_{1/3}(1/δ) = cosh(arccosh(3.16228)/3) = cosh(0.60615) = 1.18940, so γ = 0.84076 and w = 1 − γ² = 0.2931. Three-step sequences (two uses of U) guarantee 90% only for λ ≥ 0.2931.",
          ],
          [
            "The L = 5, δ² = 0.1 sequence gives 0.8263 at λ = 0.1. Does that break the fixed-point promise?",
            "No. The width is 0.1214, so λ = 0.1 lies below it. There x = 1.06687·√0.9 = 1.01212 > 1, T₅(x) = cosh(5·arccosh x) = 1.3179, and P = 1 − 0.1 × 1.3179² = 0.8263. The promise covers only λ ≥ w.",
          ],
          [
            "Show that δ = 1 turns the Yoder–Low–Chuang formula into standard Grover.",
            "T_{1/L}(1) = 1, so x = √(1 − λ) = cos θ and P = 1 − T_L(cos θ)² = 1 − cos²(Lθ) = sin²(Lθ), which is Grover's success after l = (L − 1)/2 iterations. All phases become ±π.",
          ],
          [
            "In the two-qubit π/3 widget with three marked items, why is P(00) = 0.015625?",
            "λ = 0.75, so the starting failure is ε = 0.25. One π/3 step gives failure ε³ = 0.015625, all on the single unmarked item 00. The three marked items share the rest equally: 0.328125 each.",
          ],
          [
            "What is det G(α, β) for Grover's π/3 step, and why does it not matter for measurement?",
            "det G = e^(i(β − α)) = e^(i2π/3) with α = −π/3, β = π/3. It is a global phase times an SU(2) matrix, and a global phase changes no measured probability.",
          ],
          [
            "A search is a subroutine whose output feeds a phase estimation. Use the randomised schedule or a fixed-point sequence?",
            "Fixed-point. The randomised schedule measures and checks in the middle, which destroys the superposition the next stage needs. The fixed-point sequence is one fixed unitary circuit with success ≥ 1 − δ² for every λ ≥ w.",
          ],
        ),
      ],
    },
  ],
  refs: [
    { title: "Fixed-point quantum search with an optimal number of queries", url: "https://arxiv.org/abs/1409.3305", publisher: "T. J. Yoder, G. H. Low, I. L. Chuang, arXiv:1409.3305, Phys. Rev. Lett. 113, 210501 (2014)", note: "Opened 16 December 2026. Abstract page and full text (arxiv.org/pdf/1409.3305) both opened. Checked in the full text: the soufflé-problem wording; S_s(α), S_t(β) and G(α, β) = −S_s(α)S_t(β); P_L = 1 − δ²T_L(T_{1/L}(1/δ)√(1 − λ))²; the phase formula α_j = −β_(l−j+1) = 2cot⁻¹(tan(2πj/L)√(1 − γ²)) and the product order with G(α₁, β₁) first; w = 1 − T_{1/L}(1/δ)⁻² and w ≈ (log(2/δ)/L)²; L = O(log(2/δ)/√λ); L − 1 = 2l counted as uses of U; the statements that the π/3 algorithm scales as O(1/λ) and was shown optimal in time; Figure 1 (4 against 8 queries at λ₀ = 0.25, 12 against 80 at λ₀ = 0.03, and the inset scalings); and the remark on composite-pulse concatenation." },
    { title: "A different kind of quantum search", url: "https://arxiv.org/abs/quant-ph/0503205", publisher: "L. K. Grover, arXiv:quant-ph/0503205, Phys. Rev. Lett. 95, 150501 (2005)", note: "Opened 16 December 2026. Abstract page and full text (arxiv.org/pdf/quant-ph/0503205) both opened. Checked the selective phase shifts of π/3 and the fixed point described in the abstract; in the full text, the opening soufflé quotation, the operator U R_s U† R_t U, the statement that the error falls from ε to ε³, the recursion U_(m+1) = U_m R_s U_m† R_t U_m with failure ε^(2q+1) after q queries, the example with the marked fraction between 75% and 100% compared with two classical picks and a scheme by Younes and co-workers, the remark that the original algorithm is best possible for exhaustive search, and the error-correction discussion limited to systematic or slowly varying errors." },
    { title: "Tight bounds on quantum searching", url: "https://arxiv.org/abs/quant-ph/9605034", publisher: "M. Boyer, G. Brassard, P. Høyer, A. Tapp, arXiv:quant-ph/9605034", note: "Opened 16 December 2026. Abstract page and full text (arxiv.org/pdf/quant-ph/9605034) both opened. Checked the closed form sin²((2j + 1)θ) with sin²θ = t/N, the unknown-t algorithm with λ = 6/5 (any value strictly between 1 and 4/3), j chosen uniformly below m and m ← min(λm, √N), Lemma 2 for the averaged success probability, and Theorem 3 with expected time O(√(N/t)) and the (9/2)m₀ bound." },
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "G. Brassard, P. Høyer, M. Mosca, A. Tapp, arXiv:quant-ph/0005055", note: "Opened 16 December 2026. Abstract page. Checked that amplitude amplification finds a good element with about 1/√a applications of the algorithm and its inverse against about 1/a classical repetitions, that it generalises Grover search, and that it works whether or not a is known in advance." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "L. K. Grover, arXiv:quant-ph/9605043 (1996)", note: "Opened 16 December 2026. Abstract page. Checked the claim of finding a marked entry among N unsorted entries in O(√N) steps, against at least N/2 classical checks for a 50% chance." },
    { title: "Fundamentals of quantum algorithms: Grover's algorithm, number of iterations", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/grover-algorithm/number-of-iterations", publisher: "IBM Quantum Learning", note: "Opened 16 December 2026. Checked the success probability sin²((2t + 1)θ) with θ = sin⁻¹(√(s/N)), the choice of t nearest π/(4θ) − 1/2, the example where the one-solution choice of t gives success going to 0 with four solutions, and the unknown-s methods (T ← ⌈5T/4⌉ works, doubling does not, O(√(N/s)) queries)." },
    { title: "Optimal Hamiltonian Simulation by Quantum Signal Processing", url: "https://arxiv.org/abs/1606.02685", publisher: "G. H. Low, I. L. Chuang, arXiv:1606.02685, Phys. Rev. Lett. 118, 010501", note: "Opened 16 December 2026. Abstract page. Checked the three-step description of quantum signal processing: transduce eigenvalues onto one ancilla qubit, transform them with an optimal-length sequence of single-qubit rotations, project the ancilla." },
    { title: "Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics", url: "https://arxiv.org/abs/1806.01838", publisher: "A. Gilyén, Y. Su, G. H. Low, N. Wiebe, arXiv:1806.01838", note: "Opened 16 December 2026. Abstract page. Checked that the method applies polynomial transformations to the singular values of a block of a unitary and that the abstract lists fixed-point amplitude amplification among the algorithms it unifies." },
    { title: "A Grand Unification of Quantum Algorithms", url: "https://arxiv.org/abs/2105.02859", publisher: "J. M. Martyn, Z. M. Rossi, A. K. Tan, I. L. Chuang, arXiv:2105.02859, PRX Quantum 2, 040203 (2021)", note: "Opened 16 December 2026. Abstract page. Checked that the tutorial starts from quantum signal processing, reaches QSVT through the quantum eigenvalue transform, and constructs search, phase estimation and Hamiltonian simulation in that framework." },
  ],
};
