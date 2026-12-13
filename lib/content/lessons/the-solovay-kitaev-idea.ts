import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const solovayKitaevLesson: Lesson = {
  slug: "the-solovay-kitaev-idea",
  level: 2,
  levelTitle: "Core Principles",
  title: "The Solovay-Kitaev Idea",
  seoTitle: "The Solovay-Kitaev Idea: Approximating Any Qubit Gate with H and T, Group Commutators, a Brute-Force ε-Net in NumPy, and T-Counts from 10⁻² to 10⁻¹⁰",
  description:
    "How a finite gate set such as {H, T} can stand in for every single-qubit rotation: the operator-norm distance with worked numbers, a volume-counting argument for why about 3·log₂(1/ε) gates are needed, the Solovay-Kitaev theorem and the Dawson–Nielsen algorithm (length O(log^3.97(1/ε))), why group commutators shrink errors from ε to ε^1.5, a brute-force H/T net and a two-level Solovay-Kitaev run measured in NumPy, Ross–Selinger's ~3·log₂(1/ε) T-count, Qiskit's SolovayKitaev pass, and T-count tables for fault-tolerant cost.",
  intro: [
    "An error-corrected quantum computer will not offer a dial for every rotation angle. It will offer a short, fixed list of operations that the error-correcting code can protect, typically Clifford gates plus the T gate. An algorithm, on the other hand, asks for rotations by arbitrary angles: 0.8 radians in one place, π/1024 in another. Something has to translate a continuous request into a finite vocabulary, and the translation can only be approximate, because a finite list of gates can be combined in only countably many ways while the rotations form a continuum.",
    "The Solovay-Kitaev theorem says this translation is cheap. If the gate set can get arbitrarily close to every rotation at all, then reaching accuracy ε needs only a number of gates that grows like a power of log(1/ε), and Dawson and Nielsen turned the proof into an algorithm that finds the sequence quickly. The key trick is a group commutator, V·W·V†·W†, which turns two moderately accurate approximations into one much more accurate correction.",
    "This lesson builds the idea from the ground up with numbers. It defines how distance between gates is measured, proves by counting that about 3·log₂(1/ε) gates are unavoidable, measures commutator error shrinking in NumPy, builds a small ε-net from H and T by brute force, runs two levels of the recursion on real targets, and ends with what modern number-theoretic methods achieve and what that means for the cost of fault-tolerant algorithms. The previous lesson, Gate Decomposition, covered the exact case where any rotation angle is allowed.",
  ],
  youWillLearn: [
    "Why a finite gate set can only approximate most rotations, and how the error is measured with the operator norm.",
    "How errors add along a circuit and bound the error in measured probabilities.",
    "A counting argument that any method needs about 3·log₂(1/ε) gates from a two-gate set.",
    "What the Solovay-Kitaev theorem and the Dawson–Nielsen algorithm guarantee, and where the exponents 3.97 and 2.71 come from.",
    "Why the group commutator V·W·V†·W† turns errors of size ε into errors of size about ε^1.5, shown numerically.",
    "What a brute-force H/T ε-net looks like, and how one and two levels of recursion improve it in practice.",
    "What modern Clifford+T synthesis achieves (about 3·log₂(1/ε) T gates) and how to turn accuracy targets into T-counts.",
  ],
  prerequisites: [
    { slug: "universal-gate-sets", title: "Universal Gate Sets" },
    { slug: "the-clifford-group", title: "The Clifford Group" },
    { slug: "rotation-gates", title: "Rotation Gates" },
    { slug: "gate-decomposition", title: "Gate Decomposition" },
  ],
  next: [
    { slug: "circuit-identities-and-simplification", title: "Circuit Identities and Simplification" },
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
    { slug: "path-to-fault-tolerance", title: "Path to Fault Tolerance" },
  ],
  checkedOn: "December 12, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Distances, volume fractions, commutator errors, the brute-force H/T net and the two-level Solovay-Kitaev run were all computed in NumPy 2.5.3 (QuantumAtlas calculation); they depend on our choices of net size and test targets and are not quoted from any paper. Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 12 December 2026, and its note says what was checked there. For the arXiv papers only the abstract page was opened.",
  sections: [
    {
      id: "problem",
      heading: "The problem: a finite menu and a continuous target",
      blocks: [
        p("Fix a finite set of single-qubit gates, for example G = {H, T}, together with their inverses if needed. A word is any product of gates from G, such as H·T·H or T·T·H·T. The compiling problem is this: given a target U in SU(2) and an accuracy ε, find a word W with distance d(U, W) ≤ ε, and make the word as short as possible."),
        p("Two facts frame the problem. First, it is solvable only if the words get arbitrarily close to every target, which the Qiskit documentation for its SolovayKitaev pass expresses as the gate set generating a dense subset of SU(2). The set {H, T} has this property; the set {H, S} does not, because H and S generate only the 24 single-qubit Clifford operations up to phase, a finite group that never gets closer to a generic rotation. Second, exact hits are rare. There are only countably many words, while there are uncountably many rotation angles, so almost every target can only be approximated."),
        diagram("universality-ladder", "Exact decomposition needs continuous rotations. With a finite gate set the goal changes to approximation within ε, and the question becomes how many gates that costs."),
        table(
          ["Gate set", "What words can reach", "Useful for compiling arbitrary rotations?"],
          [
            ["{H, S}", "24 Clifford operations (up to phase)", "No: a finite group"],
            ["{T} alone", "8 z-rotations by multiples of π/4", "No: never leaves the z axis"],
            ["{H, T}", "A dense subset of SU(2)", "Yes: any target within any ε"],
            ["{H, T, T†}", "The same dense subset, with shorter words", "Yes; Qiskit's default basis"],
          ],
          "Which finite sets can approximate every single-qubit gate. The count of 24 Clifford operations is the standard size of the single-qubit Clifford group."
        ),
        callout("Why not just allow any angle?", "On error-corrected hardware, a gate is cheap only if the code can apply it fault-tolerantly. Clifford gates usually can; small rotations cannot, and the T gate is the usual extra non-Clifford gate made available at extra cost. So the menu is finite by necessity, and every rotation in an algorithm must be rebuilt from it."),
      ],
    },
    {
      id: "distance",
      heading: "Measuring how close: the operator norm distance",
      blocks: [
        p("To say a word is ‘close’ to a target we need a distance between matrices. The standard choice is the operator norm, the largest factor by which a matrix can stretch a unit vector: ‖A‖ = max ‖A|v⟩‖ over unit vectors |v⟩. For two gates, d(U, V) = ‖U − V‖ measures the worst-case difference in the output state, over all inputs."),
        p("Two gates that differ only by a global phase do the same thing, so compilers use a phase-free version: the minimum of ‖U − e^(iα)V‖ over all phases α. For single-qubit gates it has a closed form. If the two eigenvalues of U†V are e^(ia) and e^(ib), and Δ = |a − b| (taken between 0 and π), then the phase-free distance is 2·sin(Δ/4). For a rotation by angle θ compared with the identity, Δ = θ and the distance is 2·sin(θ/4), roughly θ/2 for small angles."),
        math([
          "‖A‖ = max over unit |v⟩ of ‖A|v⟩‖",
          "d(U, V) = min over α of ‖U − e^(iα)·V‖ = 2·sin(Δ/4)",
          "d(Rz(θ), I) = 2·sin(θ/4) ≈ θ/2",
        ], "Δ is the gap between the two eigenphases of U†V. The closed form was checked against a direct search over 2,000 phases."),
        example(
          "How far is T from doing nothing?",
          "Raw distance: T − I = diag(0, e^(iπ/4) − 1), so ‖T − I‖ = |e^(iπ/4) − 1| = 2·sin(π/8) = 0.7654.",
          "But T = e^(iπ/8)·Rz(π/4), and the phase e^(iπ/8) is invisible. The eigenphases of T are 0 and π/4, so Δ = π/4 and the phase-free distance is 2·sin(π/16) = 0.3902, about half the raw value.",
          "A search over 2,000 global phases in NumPy finds the same minimum, 0.3902. QuantumAtlas calculation.",
          "Lesson: always remove the global phase before judging an approximation, or a perfect answer can look like a bad one.",
        ),
        example(
          "How good is H·T·H as a stand-in for Rx(0.8)?",
          "H·T·H = e^(iπ/8)·Rx(π/4), because conjugating by H turns the z-rotation inside T into an x-rotation. So up to phase it is Rx(0.7854).",
          "The target is Rx(0.8000). Both rotate about x, so U†V is an x-rotation by 0.8 − π/4 = 0.0146 and Δ = 0.0146.",
          "d = 2·sin(0.0146/4) = 0.0073. A three-gate word is already within 0.0073 of this particular target because 0.8 happens to sit close to π/4.",
        ),
        h3("Why this distance is the right one"),
        p("Two properties make the operator norm useful for compiling. First, it bounds the change in any measured probability. If |a⟩ = U|ψ⟩ and |b⟩ = V|ψ⟩, and P is a projector for some outcome, then the probabilities differ by |⟨a|P|a⟩ − ⟨b|P|b⟩| = |⟨a − b|P|a⟩ + ⟨b|P|a − b⟩| ≤ 2‖a − b‖ ≤ 2·d(U, V). Second, errors along a circuit add at most linearly: writing U₂U₁ − V₂V₁ = U₂(U₁ − V₁) + (U₂ − V₂)V₁ and using the fact that unitaries do not stretch vectors gives ‖U₂U₁ − V₂V₁‖ ≤ ‖U₁ − V₁‖ + ‖U₂ − V₂‖."),
        table(
          ["Check (20,000 random cases each)", "Bound", "Largest ratio seen"],
          [
            ["|p_U − p_V| divided by ‖U − V‖", "2", "0.9986"],
            ["‖U₂U₁ − V₂V₁‖ divided by (‖U₁ − V₁‖ + ‖U₂ − V₂‖)", "1", "0.99998"],
          ],
          "Random Haar gates with small random perturbations; QuantumAtlas calculation. Neither bound was ever exceeded."
        ),
        p("The second property is what makes compiling an algorithm possible piece by piece. A circuit with 100 approximated rotations, each within 10⁻⁴ of its target, is within 100 × 10⁻⁴ = 0.01 of the ideal circuit, and every outcome probability is off by at most 0.02. To hit a total budget, divide it among the rotations."),
        circuit({
          title: "The target: Rx(0.8) on |0⟩",
          n: 1,
          cols: [[g.RX(0, 0.8)]],
          shots: 1024,
          predict: "Rx(θ)|0⟩ gives outcome 1 with probability sin²(θ/2). With θ = 0.8, what fraction of shots should read 1?",
          explain: "About 15.2% read 1, since sin²(0.4) = 0.1516. QuantumAtlas simulation.",
        }),
        circuit({
          title: "The approximation: H·T·H on |0⟩",
          n: 1,
          cols: [[g.H(0)], [g.T(0)], [g.H(0)]],
          shots: 1024,
          predict: "H·T·H acts as Rx(π/4) up to phase. Will the fraction of 1s be distinguishable from the previous circuit with 1,024 shots?",
          explain: "About 14.6% read 1, since sin²(π/8) = 0.1464. The exact gap is 0.0052, well inside the bound 2 × 0.0073 = 0.0146, and smaller than the shot noise of about 1.1 percentage points at 1,024 shots, so the two runs usually look the same. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "counting",
      heading: "How many gates are unavoidable? A counting argument",
      blocks: [
        p("Before looking at any algorithm, we can ask how long the words must be, whatever method finds them. The argument compares two numbers: how many distinct words of length L exist, and how many points are needed so that every target in SU(2) has one within ε."),
        p("Rotations of a qubit up to phase form a three-dimensional space. For a uniformly random (Haar) gate, the rotation angle θ between 0 and π has probability density (1 − cos θ)/π, which favours large angles. A gate is within phase-free distance ε of the identity when 2·sin(θ/4) < ε, that is θ < θ_ε = 4·arcsin(ε/2). Integrating the density gives the fraction of all gates inside that ball, and by symmetry every ball of radius ε has the same fraction."),
        math([
          "f(ε) = (θ_ε − sin θ_ε)/π,   θ_ε = 4·arcsin(ε/2)",
          "f(ε) ≈ θ_ε³/(6π) ≈ 4ε³/(3π)   for small ε",
          "N(ε) ≥ 1/f(ε) ≈ 3π/(4ε³) = 2.356/ε³",
        ], "N(ε) balls of radius ε are needed to cover SU(2) up to phase. A Monte Carlo check with 200,000 Haar gates at ε = 0.3 gave a fraction of 0.01133 against the formula's 0.01138."),
        p("Now suppose a method chooses each gate from g options. Then there are at most about g^L words of length L, and they must supply at least N(ε) distinct points. So g^L ≥ 2.356/ε³, which gives L ≥ (3·log₂(1/ε) + 1.24)/log₂ g. The length must grow at least like log(1/ε), and with two choices per position the constant in front is 3."),
        table(
          ["Accuracy ε", "Balls needed N(ε)", "Minimum length, 2 choices per gate", "Minimum length, 4 choices per gate"],
          [
            ["10⁻¹", "2.36 × 10³", "11.2", "5.6"],
            ["10⁻²", "2.36 × 10⁶", "21.2", "10.6"],
            ["10⁻³", "2.36 × 10⁹", "31.1", "15.6"],
            ["10⁻⁴", "2.36 × 10¹²", "41.1", "20.5"],
            ["10⁻⁶", "2.36 × 10¹⁸", "61.0", "30.5"],
            ["10⁻⁸", "2.36 × 10²⁴", "81.0", "40.5"],
            ["10⁻¹⁰", "2.36 × 10³⁰", "100.9", "50.4"],
          ],
          "Lower bounds from volume counting, L ≥ log_g N(ε); QuantumAtlas calculation. Real gate sets have relations (for example H·H = I), which only make the true minimum longer."
        ),
        p("Harrow, Recht and Chuang made this precise in ‘Efficient discrete approximations of quantum gates’. Their abstract states that for certain base gate sets the required length is linear in log(1/ε), and that this matches the lower bound from counting volume up to a constant factor. So log(1/ε) scaling is both necessary and achievable; the Solovay-Kitaev theorem gives a slightly worse power of the logarithm but with a fast, general construction."),
      ],
    },
    {
      id: "theorem",
      heading: "The Solovay-Kitaev theorem and the Dawson–Nielsen algorithm",
      blocks: [
        p("The Solovay-Kitaev theorem, in its single-qubit form, says: let G be a finite set of SU(2) gates, closed under inverses, whose words are dense in SU(2). Then every U can be approximated within ε by a word of length O(log^c(1/ε)) for some constant c. The point is that the cost is polynomial in the number of digits of accuracy, not in 1/ε itself."),
        p("Dawson and Nielsen's 2005 review, ‘The Solovay-Kitaev algorithm’, presents the proof as an efficient classical algorithm. Their abstract states that it runs in O(log^2.71(1/ε)) time and produces a sequence of O(log^3.97(1/ε)) gates. It gives, as an example, compiling Shor's algorithm into a fault-tolerant form built from Hadamard, controlled-NOT and π/8 (T) gates, and notes that the method extends to multi-qubit gates and to SU(d). Qiskit's SolovayKitaev pass states that it is based on this paper."),
        table(
          ["Result", "Gates needed for accuracy ε", "Source"],
          [
            ["Volume counting (any method)", "at least about 3·log₂(1/ε) for two choices per gate", "Counting argument above"],
            ["Harrow–Recht–Chuang", "O(log(1/ε)) for certain gate sets", "Abstract, quant-ph/0111031"],
            ["Solovay–Kitaev, Dawson–Nielsen version", "O(log^3.97(1/ε)), found in O(log^2.71(1/ε)) time", "Abstract, quant-ph/0505030"],
            ["Kliuchnikov–Maslov–Mosca", "O(log(1/ε)) Clifford and T gates with up to two ancillas", "Abstract, 1212.0822"],
            ["Ross–Selinger, z-rotations", "T-count about 3·log₂(1/ε) plus lower-order terms, no ancillas", "Abstract, 1403.2975"],
          ],
          "How the main results compare. The Kliuchnikov–Maslov–Mosca abstract describes Solovay–Kitaev as needing O(log^(3+δ)(1/ε)) gates."
        ),
        callout("Why the theorem matters even after better methods", "Number-theoretic methods beat Solovay-Kitaev for Clifford+T, but they rely on the arithmetic of that specific gate set. The Solovay-Kitaev construction works for any dense finite gate set, in any dimension, which is why it remains the standard proof that a universal finite gate set costs only polylogarithmic overhead."),
      ],
    },
    {
      id: "recursion",
      heading: "The recursive idea: approximate, then correct with a commutator",
      blocks: [
        p("The algorithm has two ingredients. The base case is a lookup table: all words up to some length L₀, stored as matrices, from which we take the nearest one to the target. That gives some fixed accuracy ε₀, say 0.07. The recursive step improves any approximation by a correction built from a group commutator."),
        ol(
          "Level 0: return the nearest table entry U₀ to the target U.",
          "Level n: first compute U_(n−1), the level n − 1 approximation of U.",
          "Form the leftover error Δ = U·U_(n−1)†. It is close to the identity, within ε_(n−1).",
          "Find two gates V and W, each a rotation by about the square root of Δ's size, with V·W·V†·W† = Δ exactly. This is called a balanced group commutator.",
          "Approximate V and W at level n − 1, giving V_(n−1) and W_(n−1).",
          "Return V_(n−1)·W_(n−1)·V_(n−1)†·W_(n−1)†·U_(n−1).",
        ),
        p("Each level calls itself three times (for U, V and W) and outputs five level n − 1 words (U, V, W and the inverses of V and W), so lengths grow as l_n = 5·l_(n−1). The magic is in the error. The next section shows that the commutator of the approximations differs from Δ by roughly c·ε_(n−1)^(3/2), so ε_n ≈ c·ε_(n−1)^(3/2). Iterating, ε_n shrinks double-exponentially in n, while the length grows only exponentially in n."),
        math([
          "l_n = 5ⁿ·l₀,     ε_n ≈ c·ε_(n−1)^(3/2)",
          "n ≈ log(log(1/ε)) / log(3/2)  levels for accuracy ε",
          "length ≈ 5ⁿ = log(1/ε)^(ln 5 / ln 1.5) = log(1/ε)^3.97",
          "time ≈ 3ⁿ = log(1/ε)^(ln 3 / ln 1.5) = log(1/ε)^2.71",
        ], "ln 5 / ln 1.5 = 3.969 and ln 3 / ln 1.5 = 2.710, matching the exponents in the Dawson–Nielsen abstract. QuantumAtlas arithmetic."),
        p("The derivation shows exactly where the exponents come from. The ‘5’ is the number of pieces in the corrected word, the ‘3’ the number of recursive calls, and the ‘3/2’ the power by which each level sharpens the error. Any improvement to the commutator step, for example a correction that sharpens the error faster, lowers both exponents."),
      ],
    },
    {
      id: "commutators",
      heading: "Why commutators shrink errors",
      blocks: [
        p("Take two small rotations V = Rx(a) and W = Ry(a). Each is about a/2 away from the identity. Their group commutator C = V·W·V†·W† would be exactly the identity if V and W commuted. They do not, and to lowest order the commutator is a z-rotation by a², which is only about a²/2 away from the identity. Two first-order effects combine into a second-order one."),
        math([
          "V = Rx(a),  W = Ry(a),  d(V, I) ≈ a/2",
          "C = V·W·V†·W† ≈ Rz(a²),  d(C, I) ≈ a²/2 ≈ 2·d(V, I)²",
        ], "The constant 2 and the z axis come from the NumPy results below."),
        table(
          ["a (radians)", "d(V, I)", "d(C, I)", "d(C, I) / d(V, I)²", "d(C, Rz(a²))"],
          [
            ["0.4", "0.19967", "0.07894", "1.980", "2.2 × 10⁻²"],
            ["0.2", "0.09996", "0.01993", "1.995", "2.8 × 10⁻³"],
            ["0.1", "0.04999", "0.00500", "1.999", "3.5 × 10⁻⁴"],
            ["0.05", "0.02500", "0.00125", "2.000", "4.4 × 10⁻⁵"],
            ["0.01", "0.00500", "0.000050", "2.000", "3.5 × 10⁻⁷"],
          ],
          "Halving a cuts the commutator's distance from the identity by 4. QuantumAtlas calculation in NumPy."
        ),
        p("Read in reverse, this is the useful direction. To build a small correction Δ at distance ε from the identity, choose V and W at distance about √(ε/2). They are much larger than Δ, which matters because a lookup table can only resolve gates to some coarse accuracy. For Δ = Rz(0.3), which is 0.1499 from the identity, the balanced commutator in our code chooses V and W as rotations by 0.5545 radians, each 0.2764 from the identity, close to √(0.1499/2) = 0.2737. Their commutator reproduces Δ to 1.2 × 10⁻¹⁵."),
        h3("Errors in V and W are damped"),
        p("The second half of the argument is the one that makes the recursion work. Suppose we can only approximate V and W within δ. How far is the commutator of the approximations from the commutator of the exact gates? We perturbed V and W by random rotations of size δ and measured the change, 200 trials each."),
        table(
          ["Size a of V and W", "δ", "Mean commutator error", "Largest error", "Largest / δ"],
          [
            ["0.3", "10⁻³", "3.3 × 10⁻⁴", "5.7 × 10⁻⁴", "0.57"],
            ["0.3", "10⁻⁴", "3.2 × 10⁻⁵", "5.5 × 10⁻⁵", "0.55"],
            ["0.1", "10⁻³", "1.1 × 10⁻⁴", "1.9 × 10⁻⁴", "0.19"],
            ["0.1", "10⁻⁴", "1.1 × 10⁻⁵", "1.9 × 10⁻⁵", "0.19"],
            ["0.03", "10⁻³", "3.3 × 10⁻⁵", "5.3 × 10⁻⁵", "0.05"],
            ["0.03", "10⁻⁴", "3.3 × 10⁻⁶", "5.6 × 10⁻⁶", "0.06"],
          ],
          "The error in the commutator is about 1.9·a·δ at worst: proportional to δ and damped by the size of V and W. QuantumAtlas calculation."
        ),
        p("This is the heart of the method. The error δ enters the commutator only in combination with the size of V and W, because if V were exactly the identity, any error in W would cancel between W and W†. At level n, δ ≈ ε_(n−1) and the size of V and W is about √ε_(n−1), so the new error is about ε_(n−1)·√ε_(n−1) = ε_(n−1)^(3/2). That is the 3/2 power in the recursion."),
        circuit({
          title: "Commutator of two 1-radian rotations",
          n: 1,
          cols: [[g.H(0)], [g.RX(0, 1)], [g.RY(0, 1)], [g.RX(0, -1)], [g.RY(0, -1)], [g.H(0)]],
          shots: 1024,
          predict: "The middle four gates form Ry(−1)·Rx(−1)·Ry(1)·Rx(1), a commutator close to a z-rotation by about a² = 1. The H gates turn a z-rotation into a visible flip. Roughly what fraction of shots read 1?",
          explain: "About 16.3% read 1 (exact value 0.1628). The commutator is 0.460 from the identity, almost as large as each 1-radian rotation, because a = 1 is not small. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Same commutator with half the angle",
          n: 1,
          cols: [[g.H(0)], [g.RX(0, 0.5)], [g.RY(0, 0.5)], [g.RX(0, -0.5)], [g.RY(0, -0.5)], [g.H(0)]],
          shots: 1024,
          predict: "Halving a should shrink the commutator's rotation angle by about 4 and the flip probability by about 16. Predict the fraction of 1s.",
          explain: "About 1.4% read 1 (exact value 0.0141), a factor 11.6 below the previous circuit; the ratio approaches 16 as the angles get smaller. The commutator is now 0.122 from the identity. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "net",
      heading: "A brute-force ε-net from H and T",
      blocks: [
        p("The base case needs a table of short words. We built one in NumPy by breadth-first search: start from the identity, append H or T in every possible way, and keep only matrices not seen before (comparing up to global phase). Because H·H = I and T⁸ = I, many words repeat, so the number of distinct gates grows much more slowly than 2^L."),
        table(
          ["Maximum word length", "Distinct gates", "Mean distance to nearest (300 random targets)", "Worst distance found"],
          [
            ["4", "19", "0.4989", "0.9723"],
            ["8", "128", "0.2407", "0.5682"],
            ["12", "494", "0.1423", "0.2705"],
            ["16", "1,525", "0.0952", "0.1724"],
            ["20", "4,428", "0.0704", "0.1382"],
            ["24", "12,629", "0.0508", "0.1003"],
          ],
          "Words over {H, T} only (T† is written as T⁷). Targets are 300 Haar-random gates; distances are phase-free operator norms. QuantumAtlas calculation."
        ),
        p("Two features match the theory. First, the number of new gates per extra letter settles near a factor of 1.30 (2,906 new gates at length 24 against 2,242 at length 23), far below the factor 2 that would hold without relations. Second, the typical distance shrinks like (number of gates)^(−1/3), as the three-dimensional volume argument predicts: going from 128 to 12,629 gates multiplies the count by 98.7, whose cube root is 4.62, and the mean distance fell by a factor of 0.2407/0.0508 = 4.74."),
        example(
          "Nearest words for three targets",
          "Rx(0.8): the best word at any length up to 24 is H·T·H, at distance 0.0073, as computed earlier. A lucky target.",
          "Rz(0.3): up to length 16, nothing beats doing nothing; the identity is 0.1499 away. The best word up to length 24 has 19 letters, 11 of them T (time order H T H T H T T T H T H T T T H T H T H), and reaches 0.0705.",
          "Ry(1.0): an 8-letter word, T T H T H T T H in time order, reaches 0.1073; the best within 24 letters has 19 letters and reaches 0.0711.",
          "So halving the error of a typical target took more than doubling the word length and 30 times more stored gates. Brute force alone is hopeless for ε = 10⁻⁶, which by the counting bound needs more than 61 letters from a two-letter alphabet.",
        ),
        callout("What Qiskit stores", "Qiskit's SolovayKitaev documentation says its default table is generated from words in H, T and T† up to depth 16, and can be replaced by a precomputed file or dictionary of SO(3) matrices. That is exactly this kind of net, with T† added to shorten words."),
      ],
    },
    {
      id: "run",
      heading: "Two levels of recursion, measured",
      blocks: [
        p("With the net as base case and the balanced commutator from the previous section, we ran the recursion on 40 Haar-random targets. Word length counts H, T and T† as one gate each, since inverting a word turns T into T†."),
        table(
          ["Base net (max length)", "Recursion depth", "Mean distance", "Worst distance", "Mean word length"],
          [
            ["20", "0", "0.0735", "0.1127", "16.3"],
            ["20", "1", "0.0295", "0.0573", "86.2"],
            ["20", "2", "0.0078", "0.0203", "421"],
            ["16", "0", "0.1020", "0.1648", "11.8"],
            ["16", "1", "0.0738", "0.1151", "58.1"],
            ["16", "2", "0.0301", "0.0755", "293"],
          ],
          "A minimal Solovay-Kitaev run on 40 random targets; QuantumAtlas calculation in NumPy."
        ),
        example(
          "Checking the 3/2 law against the measurements",
          "With the length-20 net, ε₀ = 0.0735 on average. If ε₁ ≈ c·ε₀^(3/2), then c ≈ 0.0295 / 0.0735^1.5 = 1.48.",
          "One level later: c ≈ 0.0078 / 0.0295^1.5 = 1.54. The two estimates agree, so the measured errors follow the ε^(3/2) law with c about 1.5.",
          "Lengths grow by 86.2/16.3 = 5.3 and then 421/86.2 = 4.9, close to the predicted factor of 5.",
          "With the coarser length-16 net, level 1 barely helped (0.1020 to 0.0738). The recursion only contracts when c·ε₀^(1/2) < 1, which with c ≈ 1.5 needs ε₀ below about 0.44 on average and much less for the worst targets. A good base net is not optional.",
        ),
        p("These runs also show why Solovay-Kitaev is not used for production T-counts. To reach 0.0078 the recursion produced words of about 421 gates. The counting bound says about 3·log₂(1/0.0078) + 1.24 ≈ 22 gates from a two-letter alphabet could suffice in principle, so the recursion is wasteful by more than an order of magnitude at this accuracy, and the gap widens as ε shrinks because 3.97 is larger than 1."),
      ],
    },
    {
      id: "modern",
      heading: "Number-theoretic synthesis: about 3·log₂(1/ε) T gates",
      blocks: [
        p("For the Clifford+T gate set there is a much sharper tool. Gates built from H, S, CNOT and T have matrix entries in a particular ring of algebraic numbers, and questions about short words become questions in number theory. Kliuchnikov, Maslov and Mosca's 2012 abstract reports circuits with O(log(1/ε)) Clifford and T gates using up to two ancilla qubits, which they call asymptotically optimal, found with an average of O(log²(1/ε)·log log(1/ε)) operations."),
        p("Ross and Selinger's paper ‘Optimal ancilla-free Clifford+T approximation of z-rotations’ removes the ancillas for z-rotations. Their abstract describes a probabilistic algorithm that is optimal if a factoring oracle is available, and otherwise near-optimal under a mild number-theoretic hypothesis, with T-count within an additive logarithmic term of the second-best solution. It reports that typical results have a T-count of about 3·log₂(1/ε) plus a lower-order term, and that the method is fast in practice, with expected runtime polylogarithmic in 1/ε under that hypothesis."),
        p("The leading constant matches the counting bound from earlier. With two choices per gate the bound was 3·log₂(1/ε) + 1.24 letters; here 3·log₂(1/ε) counts T gates. The match in the coefficient is suggestive rather than a proof, since the two count different things, but it shows how close to the volume limit the number-theoretic method is."),
        table(
          ["Accuracy ε", "T-count ≈ 3·log₂(1/ε), one z-rotation", "Three z-rotations (general gate by Euler angles)", "Solovay-Kitaev length growth relative to ε = 10⁻²"],
          [
            ["10⁻²", "19.9", "59.8", "1.0×"],
            ["10⁻³", "29.9", "89.7", "5.0×"],
            ["10⁻⁴", "39.9", "119.6", "15.7×"],
            ["10⁻⁵", "49.8", "149.5", "38.0×"],
            ["10⁻⁶", "59.8", "179.4", "78.4×"],
            ["10⁻⁷", "69.8", "209.3", "144.5×"],
            ["10⁻⁸", "79.7", "239.2", "245.6×"],
            ["10⁻⁹", "89.7", "269.1", "392.0×"],
            ["10⁻¹⁰", "99.7", "299.0", "595.5×"],
          ],
          "Second column: the Ross–Selinger leading term, ignoring lower-order terms. Third: three times that, for a general gate written as three z-rotations with Cliffords in between. Fourth: (log(1/ε)/log 100)^3.97, the growth of the Dawson–Nielsen bound with constants ignored. QuantumAtlas arithmetic."
        ),
        p("The contrast in the last two columns is the practical lesson. Going from ε = 10⁻² to 10⁻¹⁰ multiplies the number-theoretic T-count by exactly 5, the ratio of the logarithms. The Solovay-Kitaev bound grows by a factor of about 595 over the same range. Both are ‘efficient’ in the theorist's sense, but only one is cheap enough to plan a fault-tolerant machine around."),
      ],
    },
    {
      id: "qiskit",
      heading: "Solovay-Kitaev in Qiskit",
      blocks: [
        p("Qiskit ships the algorithm as a transpiler pass, SolovayKitaev, described in its documentation as approximately decomposing single-qubit gates into a discrete basis. Its options mirror the pieces of this lesson."),
        ul(
          "basis_gates: the finite gate set, defaulting to h, t and tdg.",
          "depth: the maximum word length for the base table; the default table uses words up to depth 16.",
          "basic_approximations: a precomputed table to use instead, given as a file or a dictionary of SO(3) matrices.",
          "recursion_degree: the number of recursion levels; the documentation notes that a larger value increases both the accuracy and the length of the result.",
        ),
        example(
          "The documentation's own example, rechecked",
          "The example decomposes rx(0.8) with recursion_degree = 2 and gets the circuit H, T, H with a global phase of 7π/8. Our brute-force net found the same word as the nearest short approximation.",
          "The page says the result has an L2 error of approximately 0.01. Our phase-aligned Frobenius (L2) distance between Rx(0.8) and H·T·H is 0.0103, which agrees. The phase-free operator-norm distance is 0.0073.",
          "The example also prints an error of 2.828408279166474. We reproduce exactly this number as the Frobenius distance between Rx(0.8) and e^(7iπ/8)·H·T·H. That matrix equals −Rx(π/4): the same physical gate, but with the opposite overall sign. So the printed value reflects a sign difference, not a bad approximation. QuantumAtlas calculation.",
          "Practical rule: compare a compiled gate with its target only after removing the global phase, or use a phase-free distance.",
        ),
        callout("Code on this page", "The Qiskit behaviour described here comes from its documentation, which was opened; the Qiskit example itself was not run for this lesson. The numbers in the example above were recomputed independently in NumPy."),
      ],
    },
    {
      id: "cost",
      heading: "Why this matters for fault-tolerant cost",
      blocks: [
        p("On an error-corrected machine, T gates are the expensive part of most algorithms, as the Quantum Gates lesson explains. Every arbitrary-angle rotation in an algorithm becomes a run of T gates whose length is set by the accuracy demanded of it. Two rules from this lesson turn an accuracy budget into a T-count: errors add, so a total budget ε_total spread over M rotations gives each one ε_total/M; and each z-rotation then costs about 3·log₂(M/ε_total) T gates."),
        example(
          "A thousand rotations",
          "An algorithm has M = 1,000 z-rotations and may tolerate a total compilation error of 10⁻³ in operator norm, so at most about 2 × 10⁻³ in any outcome probability.",
          "Each rotation gets ε = 10⁻³ / 1,000 = 10⁻⁶.",
          "Each costs about 3·log₂(10⁶) = 59.8, so roughly 60 T gates. All 1,000 cost about 59,800 T gates.",
          "For comparison, an exact Toffoli gate has a T-count of 7. One 10⁻⁶ rotation costs as many T gates as about 8.5 Toffolis. Rotation synthesis can dominate the T budget of an algorithm that looks Toffoli-heavy on paper.",
        ),
        example(
          "Tightening the budget",
          "Suppose the same algorithm needs a total error of 10⁻⁵ instead. Each rotation now gets 10⁻⁸ and costs about 3·log₂(10⁸) = 79.7 T gates.",
          "The total rises from about 59,800 to about 79,700, an increase of 33% for 100 times more accuracy.",
          "With a Solovay-Kitaev compiler the same tightening would multiply each rotation's length by about (8/6)^3.97 = 3.1, by the scaling law. QuantumAtlas arithmetic.",
        ),
        example(
          "Doubling the digits of accuracy",
          "Going from ε = 10⁻³ to ε = 10⁻⁶ doubles log(1/ε), whatever the base of the logarithm.",
          "With the Solovay-Kitaev scaling O(log^3.97(1/ε)), the sequence for each rotation becomes about 2^3.97 ≈ 15.7 times longer.",
          "With the number-theoretic estimate of about 3·log₂(1/ε) T gates, it goes from about 30 to about 60 T gates, only twice as long.",
          "Both are polynomial in log(1/ε), and both are vastly better than an unstructured search, whose word count grows exponentially with length. The difference between them is the reason modern compilers use number-theoretic methods for z-rotations when the gate set is Clifford+T. QuantumAtlas arithmetic from the scaling laws quoted above.",
        ),
        p("This is why compiler research cares about the constant in front of log₂(1/ε) and why algorithm designers count rotations carefully. Amy, Maslov, Mosca and Roetteler's meet-in-the-middle search, for example, found a Toffoli decomposition over Clifford+T with T-depth 3, which their abstract reports as a 40% reduction from the best previously known. Savings like these, together with near-optimal rotation synthesis, decide how many logical qubits and how much time a fault-tolerant algorithm needs."),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["Compute the raw and the phase-free distance between S and the identity.", "Raw: ‖S − I‖ = |i − 1| = √2 = 1.414. Phase-free: S = e^(iπ/4)·Rz(π/2), so the eigenphases of S are 0 and π/2, Δ = π/2, and d = 2·sin(π/8) = 0.7654."],
          ["Why does the set {H, S} not suffice for compiling arbitrary rotations, while {H, T} does?", "H and S generate the single-qubit Clifford group, which has only 24 elements up to phase, so words can reach only those 24 gates. {H, T} generates a dense subset of SU(2), so words get arbitrarily close to any target."],
          ["A circuit has 500 approximated rotations, each within 2 × 10⁻⁵. Bound the error of the whole circuit and of any outcome probability.", "Errors add: 500 × 2 × 10⁻⁵ = 0.01 in operator norm. Probabilities change by at most twice that, 0.02."],
          ["Using N(ε) ≈ 2.356/ε³, estimate the minimum word length from a two-letter alphabet for ε = 10⁻⁵.", "log₂(2.356) + 3·log₂(10⁵) = 1.24 + 49.83 = 51.1 letters, so at least about 51."],
          ["In the recursion, why do lengths grow by a factor of 5 per level?", "The level-n word is V_(n−1)·W_(n−1)·V_(n−1)†·W_(n−1)†·U_(n−1): five level-(n−1) words, since inverting a word does not change its length."],
          ["Derive the exponent 3.97 from l_n = 5ⁿ·l₀ and ε_n ≈ c·ε_(n−1)^(3/2).", "Ignoring c, log(1/ε_n) ≈ (3/2)ⁿ·log(1/ε₀), so n ≈ log(log(1/ε))/log 1.5 for target ε. Then 5ⁿ = exp(n·ln 5) = log(1/ε)^(ln 5/ln 1.5) = log(1/ε)^3.97."],
          ["For V = Rx(0.2) and W = Ry(0.2), predict d(V·W·V†·W†, I) without a computer.", "d ≈ a²/2 = 0.04/2 = 0.02. The NumPy value is 0.01993."],
          ["Why does an error δ in W hardly matter if V is very close to the identity?", "If V = I exactly, the commutator is W·W†·... = I whatever W is, so errors in W cancel. In general the commutator error is proportional to δ times the size of V and W; our measurements gave about 1.9·a·δ at worst."],
          ["Our brute-force table grew from 128 to 12,629 gates. By what factor should the typical nearest distance shrink, and what did we observe?", "In three dimensions distance scales like (count)^(−1/3): (12,629/128)^(1/3) = 4.62. Observed: 0.2407/0.0508 = 4.74."],
          ["Using the Ross–Selinger leading term, how many T gates does a z-rotation to accuracy 10⁻⁹ need, and how many for a general single-qubit gate via three z-rotations?", "3·log₂(10⁹) = 89.7, so about 90 T gates; three rotations need about 269."],
          ["An algorithm has 10,000 rotations and a total budget of 10⁻². Estimate its rotation T-count.", "Each rotation gets 10⁻⁶, costing about 59.8 T gates, so the total is about 598,000 T gates."],
          ["Qiskit's example output carries a global phase 7π/8 and a printed error of 2.83, yet the page says the error is about 0.01. Explain.", "e^(7iπ/8)·H·T·H = −Rx(π/4), the right rotation with the opposite sign. The Frobenius distance to Rx(0.8) without fixing the sign is 2.828; after aligning the phase it is 0.0103. The approximation is good; the large number is a phase artefact."]
        ),
      ],
    },
  ],
  refs: [
    { title: "The Solovay-Kitaev algorithm", url: "https://arxiv.org/abs/quant-ph/0505030", publisher: "C. M. Dawson, M. A. Nielsen, arXiv:quant-ph/0505030 (2005)", note: "Opened 12 December 2026 (abstract). Checked: a pedagogical review presenting the proof as an efficient classical algorithm; runtime O(log^2.71(1/ε)); output sequence O(log^3.97(1/ε)) gates; the example of compiling Shor's algorithm with Hadamard, controlled-NOT and π/8 gates; extension to multi-qubit gates and SU(d)." },
    { title: "Efficient discrete approximations of quantum gates", url: "https://arxiv.org/abs/quant-ph/0111031", publisher: "A. W. Harrow, B. Recht, I. L. Chuang, J. Math. Phys. (2002), arXiv:quant-ph/0111031", note: "Opened 12 December 2026 (abstract). Checked: for certain base gate sets the required string length is linear in log(1/ε), matching the lower bound from counting volume up to a constant factor." },
    { title: "Asymptotically optimal approximation of single qubit unitaries by Clifford and T circuits using a constant number of ancillary qubits", url: "https://arxiv.org/abs/1212.0822", publisher: "V. Kliuchnikov, D. Maslov, M. Mosca, Phys. Rev. Lett. 110, 190502 (2013), arXiv:1212.0822", note: "Opened 12 December 2026 (abstract). Checked: O(log(1/ε)) Clifford and T gates with up to two ancillas, described as asymptotically optimal; average O(log²(1/ε)·log log(1/ε)) operations; Solovay–Kitaev described as O(log^(3+δ)(1/ε))." },
    { title: "Optimal ancilla-free Clifford+T approximation of z-rotations", url: "https://arxiv.org/abs/1403.2975", publisher: "N. J. Ross, P. Selinger, arXiv:1403.2975", note: "Opened 12 December 2026 (abstract). Checked: probabilistic algorithm for z-rotations; optimal with a factoring oracle, otherwise near-optimal under a number-theoretic hypothesis; typical T-count about 3·log₂(1/ε) plus a lower-order term; expected runtime polylogarithmic in 1/ε." },
    { title: "SolovayKitaev (transpiler pass)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.transpiler.passes.SolovayKitaev", publisher: "IBM Quantum, Qiskit API documentation", note: "Opened 12 December 2026. Checked: description of the pass; dense-subset statement of the theorem; default basis h, t, tdg; default table from words up to depth 16; parameters recursion_degree, basic_approximations, basis_gates, depth; the rx(0.8) example output H, T, H with global phase 7π/8, the stated L2 error of about 0.01 and the printed error 2.828408279166474; basis on Dawson and Nielsen." },
    { title: "TGate", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.TGate", publisher: "IBM Quantum, Qiskit API documentation", note: "Opened 12 December 2026. Checked the matrix diag(1, e^(iπ/4)), its description as a π/4 rotation about Z, and that it is a non-Clifford gate and a fourth root of Pauli Z." },
    { title: "A meet-in-the-middle algorithm for fast synthesis of depth-optimal quantum circuits", url: "https://arxiv.org/abs/1206.0758", publisher: "M. Amy, D. Maslov, M. Mosca, M. Roetteler, IEEE Trans. CAD 32(6), 818–830 (2013), arXiv:1206.0758", note: "Opened 12 December 2026 (abstract). Checked: depth-optimal synthesis by meet-in-the-middle search; a Clifford+T Toffoli with T-depth 3, reported as a 40% reduction from the best previously known." },
  ],
};
