import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check, circuit, g } from "../lessonBuild";
import { C } from "../circuits";

export const qmlLesson: Lesson = {
  slug: "quantum-machine-learning-introduction",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Quantum Machine Learning: An Honest Introduction with a Worked One-Qubit Classifier",
  seoTitle: "Quantum Machine Learning Explained: Data Encoding, Quantum Kernels, a Worked One-Qubit Classifier, Data-Loading Limits and Dequantization",
  description:
    "An honest introduction to quantum machine learning (QML): how data enters a quantum circuit, a fully worked one-qubit classifier with a closed-form optimum, quantum kernels with exact values and their shot cost, kernel concentration, a fair classical baseline, and why dequantization results mean many claimed speed-ups do not hold.",
  intro: [
    "Quantum machine learning, or QML, is a label for ideas that mix quantum computing with machine learning. Some use quantum circuits as the learning model. Some use quantum computers to speed up pieces of classical learning algorithms. Some point quantum processors at data that is already quantum. Headlines often promise dramatic speed-ups; the evidence is more mixed, and this lesson tries to show exactly where the difficulties sit.",
    "Two papers frame the topic. The 2016 review by Biamonte, Wittek, Pancotti, Rebentrost, Wiebe and Lloyd argues in its abstract that quantum systems might find patterns in data that classical systems cannot produce efficiently, while saying the hardware and software challenges remain considerable. Ewin Tang’s 2018 paper, per its abstract, gives a classical algorithm for the recommendation-systems problem that is only polynomially slower than the quantum algorithm of Kerenidis and Prakash, which removes the claimed exponential speed-up there.",
    "The lesson builds a tiny quantum model you can verify by hand: one qubit, one data feature and one trainable angle, with its optimum derived in closed form. Then it works through quantum kernels, their shot cost and concentration, a classical model of the same shape, the data-loading problem and dequantization. Every number was computed for this page in NumPy. Claims about real-world advantage are kept deliberately modest, because the opened sources do not support strong ones.",
  ],
  youWillLearn: [
    "The main ways quantum circuits are used in machine learning.",
    "How a number is encoded into a qubit and read back as a prediction, and how many shots a confident prediction needs.",
    "How a one-qubit classifier is trained, with its optimal angle derived exactly and found again by gradient descent.",
    "Why re-encoding data gives a richer model, and why a classical Fourier fit of the same size matches it.",
    "What a quantum kernel is, how a kernel method uses it, and what estimating one costs in shots.",
    "Why kernel values concentrate as qubits are added, with exact means and spreads.",
    "Why loading classical data is a bottleneck, and what dequantization means for claims of speed-up.",
  ],
  prerequisites: [
    { slug: "variational-quantum-eigensolver", title: "The Variational Quantum Eigensolver (VQE)" },
    { slug: "variational-circuit-expressivity", title: "Variational Circuit Expressivity" },
  ],
  next: [
    { slug: "qram-and-data-loading", title: "QRAM and Data Loading" },
    { slug: "error-mitigation-methods", title: "Error Mitigation Methods" },
    { slug: "qaoa-quantum-approximate-optimization", title: "QAOA: Quantum Approximate Optimization" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "Explanations, worked examples and numbers in this lesson were written and computed for QuantumAtlas (NumPy 2.5.3; the circuit widgets are QuantumAtlas simulations). Each reference below was opened on 22 December 2026, and its note says what was checked there; for arXiv abstract pages that means the abstract only. Hardware figures are the authors’ reported values at the date of the source. No claim is made that any quantum machine-learning method beats classical methods in practice.",
  sections: [
    {
      id: "landscape",
      heading: "What people mean by quantum machine learning",
      blocks: [
        p("Machine learning fits a model to data so it can predict new cases. A model has adjustable numbers, called parameters, and training means adjusting them to reduce an error. QML replaces or accelerates a piece of this process with quantum computation. Four flavours appear in the papers cited here."),
        ul(
          "Quantum circuits as models. A circuit with adjustable angles takes data in, and its measured average is the prediction. A classical optimiser tunes the angles, exactly as in VQE. Havlíček and colleagues at IBM describe such a quantum variational classifier in their abstract. This is the version built below.",
          "Quantum kernels. A classical method such as a support vector machine needs only a similarity score between data points. The same Havlíček abstract describes a second method, a quantum kernel estimator, that computes this score on the quantum device; according to the abstract, both methods were run on a superconducting processor.",
          "Quantum speed-ups of linear algebra. Proposed algorithms promise faster solutions of the linear-algebra steps inside learning methods. The Kerenidis–Prakash recommendation algorithm, described in Tang’s abstract as one of the strongest candidates for an exponential speed-up in QML, is the best-known example. These proposals are the ones most affected by data loading and dequantization.",
          "Learning from quantum data. Here the input is a quantum state produced by an experiment, so nothing classical has to be loaded. The 2021 paper by Huang and colleagues, discussed near the end, is an example."
        ),
        callout("A guiding question", "For every QML claim, ask three things. How does the data get into the quantum computer? What exactly is read out at the end? And is there a classical method that does just as well under the same assumptions? The rest of this lesson turns each question into numbers."),
      ],
    },
    {
      id: "classifier",
      heading: "A one-qubit classifier, worked through",
      blocks: [
        p("Here is the smallest useful quantum model. The input is one number x between 0 and 2π, and the label is +1 or −1. The circuit has two steps. First, encode the data by rotating a qubit that starts in |0⟩ about the Y axis by angle x. Then apply a trainable rotation by angle w about the same axis. Finally measure Z. Two Y rotations add their angles, so the state is Ry(x + w)|0⟩ and the average of Z is cos(x + w)."),
        math([
          "Ry(θ)|0⟩  =  cos(θ/2)|0⟩ + sin(θ/2)|1⟩",
          "f(x; w)  =  ⟨Z⟩  =  cos²((x + w)/2) − sin²((x + w)/2)  =  cos( x + w )",
          "prediction  =  sign( f )",
        ], "Output of the one-qubit model."),
        p("For a test set I made 24 points evenly spaced on [0, 2π), xₖ = 2πk/24, labelled +1 when cos(x − 0.7) is positive and −1 otherwise. A model with w = −0.7 reproduces the labels in sign. The loss is the mean squared error between f and the ±1 labels."),
        table(
          ["w", "Mean squared error", "Accuracy"],
          [
            ["0", "0.4870", "0.8333 (20 of 24)"],
            ["−0.7", "0.2244", "1.0 (24 of 24)"],
            ["0.7", "1.2260", "0.5833 (14 of 24)"],
            ["π (3.1416)", "2.5130", "0.1667 (4 of 24)"],
          ],
          "Loss and accuracy of the one-qubit model for four values of the trainable angle on the 24-point toy data. Computed in NumPy."),
        h3("The optimum in closed form"),
        p("This model is small enough to minimise exactly. Expand the squared error: the mean of f² plus the mean of y² minus twice the mean of y·f. The labels are ±1, so the mean of y² is 1. For 24 evenly spaced points, cos²(x + w) = (1 + cos(2x + 2w))/2 averages to exactly 1/2 for every w, because a frequency-2 cosine sums to zero over 24 equal steps. Only the cross term depends on w."),
        math([
          "A  =  mean( y cos x )  =  0.5065        B  =  mean( y sin x )  =  0.3887",
          "mean( y cos(x + w) )  =  A cos w − B sin w  =  R cos(w + φ)",
          "R  =  √(A² + B²)  =  0.6384        φ  =  atan2(B, A)  =  0.6545",
          "L(w)  =  3/2 − 2R cos(w + φ)",
        ], "Exact loss of the one-qubit classifier on the evenly spaced data. All values computed in NumPy."),
        p("The loss is a single cosine in w. Its minimum is at w = −φ = −0.6545 with value 3/2 − 2R = 0.2231, and its maximum is at w = π − 0.6545. Plugging in w = π gives 3/2 + 2R cos(0.6545) = 2.5130, matching the table. The optimum is close to the −0.7 used to make the labels but not equal to it: the loss compares a smooth cosine with hard ±1 labels, and the best compromise is pulled slightly by where the grid points sit. Accuracy is 100% at the optimum, so the decision boundary is right for every point."),
        example("Training it by gradient descent",
          "The derivative of L(w) = 3/2 − 2R cos(w + φ) is dL/dw = 2R sin(w + φ). At w = 0 it equals 2 × 0.6384 × sin(0.6545) = 0.7773.",
          "Take steps w ← w − 0.5 × dL/dw from w = 0. The iterates are 0, −0.3887, −0.5564, −0.6189, −0.6416, −0.6498.",
          "The losses along the way are 0.4870, 0.2680, 0.2293, 0.2239, 0.2232, 0.2231. After five steps the loss agrees with the exact minimum to four decimals.",
          "On hardware the gradient itself would be estimated from shots, for example with the parameter-shift rule worked through in the Variational Circuit Expressivity lesson. Each step then costs circuit runs, and the estimate carries noise."
        ),
        p("The example is deliberately trivial. A classical model with one angle does the same, and the quantum circuit adds nothing. The value of the exercise is that every part is visible: encode, transform, measure, compare, adjust."),
      ],
    },
    {
      id: "shots-margin",
      heading: "How many shots does one prediction need?",
      blocks: [
        p("A simulator returns ⟨Z⟩ exactly. A device returns +1 or −1 on each shot, with probability (1 + m)/2 of +1 when the true average is m. The prediction is the sign of the shot average, so a point close to the decision boundary, where m is small, can come out with the wrong sign. I computed the exact chance of a wrong sign from the binomial distribution, counting a tie as half wrong."),
        table(
          ["True ⟨Z⟩ = m", "N = 10 shots", "N = 100 shots", "N = 1,000 shots"],
          [
            ["0.05", "0.4387", "0.3089", "0.0569"],
            ["0.2", "0.2666", "0.0219", "below 0.0001"],
            ["0.5", "0.0489", "below 0.0001", "below 0.0001"],
          ],
          "Probability that the sign of the shot average is wrong, for three true margins. Exact binomial sums computed in NumPy."),
        p("A quick rule comes from the standard error of the shot average, √((1 − m²)/N). Asking the margin to be two standard errors gives N ≈ 4(1 − m²)/m². That is 12 shots for m = 0.5, 96 for m = 0.2 and 1,596 for m = 0.05. Points near the boundary are expensive, and every test point needs its own batch of shots. A classical model evaluates the same cosine once, with no sampling error at all."),
        example("Three predictions from the trained model",
          "Take w = −0.6545 and x = π/3 = 1.0472. Then x + w = 0.3927 and f = cos(0.3927) = 0.9239, a confident +1. The rule gives 4(1 − 0.8536)/0.8536 ≈ 0.7, so a handful of shots settles it.",
          "Take x = 3.5. Then x + w = 2.8455 and f = −0.9565, a confident −1.",
          "A point near x = 2.2253, where x + w = π/2, has f near 0 and would need thousands of shots before its sign could be trusted."
        ),
      ],
    },
    {
      id: "encode-theory",
      heading: "How data gets into a circuit: three encodings",
      blocks: [
        p("Every QML model starts by turning classical numbers into a quantum state. The encoding fixes what the model can represent and how deep the circuit is. Three encodings are worth knowing; the QRAM and Data Loading lesson treats them, and the circuits that prepare them, in depth."),
        ul(
          "Basis encoding. Write the number in binary and set the qubits to match: 5 on three qubits is |101⟩. It is exact and uses no superposition.",
          "Angle encoding. Use each feature as a rotation angle, as the classifier above does. A vector of d features needs d qubits and one layer of rotations.",
          "Amplitude encoding. Store 2ⁿ numbers, normalised, as the amplitudes of n qubits. Thirty qubits hold 2³⁰ = 1,073,741,824 amplitudes. This is where the dramatic speed-up claims come from."
        ),
        p("A counting argument shows why amplitude encoding cannot be cheap in general. A real unit vector with 2ⁿ entries has 2ⁿ − 1 free parameters, because the normalisation removes one. A circuit with fewer than 2ⁿ − 1 adjustable angles is described by fewer numbers than the set of targets, so it cannot reach every vector. A general loader therefore needs at least 2ⁿ − 1 angles: 1,023 for n = 10 and 1,073,741,823 for n = 30. For complex amplitudes the count is 2ⁿ⁺¹ − 2, after removing the norm and the global phase."),
        table(
          ["Encoding", "Qubits for d numbers", "Adjustable angles to load", "Main catch"],
          [
            ["Basis", "d × bits per number", "None (only X gates)", "No use of superposition"],
            ["Angle", "d", "d", "Qubit count grows with features"],
            ["Amplitude (real)", "log₂ d", "at least d − 1 in general", "Loading cost can erase any saving"],
          ],
          "Three encodings compared. The amplitude row follows from the parameter count derived above."),
        p("The widget shows angle encoding in action: Ry(π/3) applied to |0⟩. With x = π/3, the classifier’s encoding state has P(1) = sin²(x/2) = 0.25. Predict the split before you run it."),
        C.ry,
      ],
    },
    {
      id: "reupload",
      heading: "Experiment: why re-encoding the data gives a richer model",
      blocks: [
        p("Schuld, Sweke and Meyer show, per their abstract, that a quantum model of this kind can be written as a partial Fourier series in the input, with the available frequencies set by the data-encoding gates, and that repeating simple encoding gates enlarges the set of frequencies. Pérez-Salinas and colleagues argue in their abstract that a single qubit with data re-uploading, alternating data and processing units, is enough for a universal classifier. I tested the simplest version of this idea."),
        p("The model alternates an encoding rotation Rx(x) with trainable rotations Ry(aₗ) then Rz(bₗ), repeated L times, starting from |0⟩ and measuring Z, so it has 2L parameters. The data are 48 points xₖ = 2πk/48 labelled with the sign of cos(F(x − 0.4)) for frequency F = 1 and F = 2. For each L, I ran my own NumPy Nelder–Mead minimiser from 20 random starting points and kept the lowest squared error."),
        table(
          ["Label frequency F", "Encodings L", "Best squared error", "Accuracy"],
          [
            ["1", "1", "0.3573", "0.875 (42 of 48)"],
            ["1", "2", "0.2259", "1.000"],
            ["1", "3", "0.1743", "0.958 (46 of 48)"],
            ["1", "4", "0.1189", "1.000"],
            ["2", "1", "1.0000", "0.521 (25 of 48)"],
            ["2", "2", "0.4263", "0.917 (44 of 48)"],
            ["2", "3", "0.2231", "1.000"],
            ["2", "4", "0.2231", "1.000"],
          ],
          "One-qubit data re-uploading classifier on 48 points. My own NumPy simulation; each entry is the best of 20 random starts."),
        p("The L = 1 rows can be explained exactly. After Rx(x) the Bloch vector is (0, −sin x, cos x). A rotation Ry(a) moves the z component to cos a · cos x, and the final Rz does not change z, so the output is ⟨Z⟩ = cos a · cos x. It can scale the wave but cannot shift it sideways. The best it can do for the F = 1 labels is a = 0, giving cos x, which changes sign at π/2 and 3π/2 while the labels change sign 0.4 later. Three grid points fall inside each 0.4-wide gap and are misclassified, hence 42 of 48, and the squared error is exactly 0.3573. For F = 2 labels the best single wave is no better than chance."),
        p("With two encodings the F = 2 labels reach 91.7%, and with three they reach 100%, in line with the Fourier picture. One row is a reminder that optimisation is not guaranteed: L = 3 on the F = 1 labels reached only 95.8% although L = 2 already reached 100%. A model with more layers contains the smaller one (set the extra angles to zero), so this is the optimiser falling short within 20 starts, a small taste of the trainability issues discussed later."),
        callout("What the experiment shows", "In a one-qubit model, expressive power comes from how many times the data is encoded. This is a statement about a toy problem, consistent with the Fourier result in the Schuld, Sweke and Meyer abstract; it is not a proof about all circuits."),
      ],
    },
    {
      id: "classical-baseline",
      heading: "The fair comparison: a classical model with the same shape",
      blocks: [
        p("A result from a quantum model means little until a classical model with the same flexibility is tested on the same data. The re-uploading model’s output is a sum of waves in x, so the natural classical rival is a Fourier regression: fit the labels with a constant plus cos(kx) and sin(kx) terms for k up to K, by ordinary least squares. It needs no optimiser and no random starts, because least squares has a closed-form answer."),
        table(
          ["Label frequency F", "Highest wave K", "Parameters", "Accuracy", "Squared error"],
          [
            ["1", "1", "3", "1.000", "0.1883"],
            ["1", "2", "5", "1.000", "0.1883"],
            ["1", "3", "7", "1.000", "0.0970"],
            ["2", "1", "3", "no signal (all fitted coefficients are 0)", "1.0000"],
            ["2", "2", "5", "1.000", "0.1848"],
            ["2", "3", "7", "1.000", "0.1848"],
          ],
          "Classical Fourier least squares on the same 48 points. My own NumPy calculation."),
        p("The pattern has a clean explanation. Labels of the form sign(cos(x − 0.4)) are a square wave, and a square wave contains only odd harmonics: 1, 3, 5 and so on. Adding the k = 2 wave therefore changes nothing (its fitted coefficients come out as zero), while adding k = 3 drops the error from 0.1883 to 0.0970. For F = 2 the labels contain only frequencies 2, 6, 10 and so on, so K = 1 finds nothing at all and K = 3 adds nothing over K = 2."),
        p("Compare with the quantum table. For F = 2, the classical K = 2 fit with 5 parameters reaches error 0.1848, lower than the best quantum value of 0.2231 with 6 parameters. For F = 1, the classical K = 3 fit reaches 0.0970 with 7 parameters, lower than the quantum 0.1189 with 8. The classical fits are exact and instant; the quantum ones needed 20 random starts per size. On this kind of problem the quantum circuit is a roundabout way to build a Fourier series, and a report that a quantum classifier reached 100% accuracy needs the sentence “and so does least squares” beside it."),
        p("A genuine advantage would need a function class that a quantum circuit represents compactly and a classical model of similar size does not, and it would need to be trainable. The test is always the same pair of questions: can a classical model of similar size represent it, and can it be trained as easily?"),
      ],
    },
    {
      id: "kernel",
      heading: "Quantum kernels",
      blocks: [
        p("A kernel scores how similar two data points are. Methods such as support vector machines and kernel ridge regression use only these scores. A quantum kernel encodes each point into a state |φ(x)⟩ and defines similarity as the squared overlap k(x, y) = |⟨φ(x)|φ(y)⟩|², which a device can estimate by counting outcomes."),
        p("For the one-qubit encoding, |φ(x)⟩ = cos(x/2)|0⟩ + sin(x/2)|1⟩, and the overlap is cos(x/2)cos(y/2) + sin(x/2)sin(y/2) = cos((x − y)/2), so k = cos²(d/2) with d = x − y."),
        table(
          ["Difference d", "Kernel value cos²(d/2)"],
          [
            ["0", "1.0"],
            ["0.5", "0.9388"],
            ["1", "0.7702"],
            ["2", "0.2919"],
            ["π (3.1416)", "0.0"],
            ["2π (6.2832)", "1.0"],
          ],
          "Quantum kernel for the one-qubit Y-rotation encoding. Points close together score near 1; points half a turn apart score 0; the score repeats after a full turn."),
        h3("This kernel is secretly three classical numbers"),
        p("Use cos²(d/2) = (1 + cos d)/2 and cos(x − y) = cos x cos y + sin x sin y. Then k(x, y) = ½(1 + cos x cos y + sin x sin y), which is the ordinary dot product of the classical feature vectors (1, cos x, sin x)/√2. A kernel that is a dot product of three-component vectors can never produce a kernel matrix of rank above 3, however many points you use. The research interest is in encodings whose overlaps are believed hard to compute classically; whether such kernels also help on real data is the open question this lesson keeps returning to."),
      ],
    },
    {
      id: "kernel-methods",
      heading: "A kernel method worked by hand",
      blocks: [
        example("Kernel ridge regression on four points",
          "Training points 0.3 and 1.2 with label +1, and 3.4 and 4.6 with label −1. Each kernel entry is cos²((xᵢ − xⱼ)/2).",
          "Kernel matrix rows: (1, 0.8108, 0.0004, 0.2996), (0.8108, 1, 0.2057, 0.0166), (0.0004, 0.2057, 1, 0.6812), (0.2996, 0.0166, 0.6812, 1).",
          "Its eigenvalues are 2.0167, 1.4783, 0.5050 and 0 to rounding. The zero is the rank-3 limit from the previous section showing up in a four-point example.",
          "Solve (K + 0.01 I)α = y for the weights: α = (4.1339, −2.6509, 1.8593, −3.4267). The small 0.01 term keeps the system solvable despite the zero eigenvalue.",
          "Predict a new point by summing αᵢ k(x, xᵢ). At x = 0.8 the score is +1.1095, a clear +1. At x = 4.0 it is −1.1932, a clear −1. At x = 2.4 it is −0.0554, a weak −1 close to the boundary."
        ),
        p("On a device, every one of those sixteen entries, and the four entries for each new point, would be estimated from shots. That is the shape of the quantum kernel estimator that Havlíček and colleagues describe: the device supplies the matrix, and a classical solver does the rest. Because the solver part is a convex problem, the weights are the best possible for the given matrix, which is one reason kernels are attractive."),
        p("I also ran kernel ridge regression on the 24-point dataset from the classifier section, with the same kernel and regularisation 0.01. In each of 200 random splits, 16 points trained the model and 8 tested it. The mean test accuracy was 94.1%, the worst split scored 75.0%, and 60% of splits were perfect. With only 8 test points, one split can swing the result a lot. The kernel is a simple formula a laptop evaluates instantly, so this says nothing about a quantum advantage; it shows what a kernel method needs and does."),
      ],
    },
    {
      id: "kernel-circuit",
      heading: "Estimating a two-qubit kernel with a circuit",
      blocks: [
        p("The standard way to estimate an overlap on a device is compute–uncompute: prepare U(y)|00⟩, apply U(x)†, and measure. The probability of reading 00 is |⟨00|U(x)†U(y)|00⟩|² = k(x, y). For a two-feature encoding I chose U(x) = [Ry(x₀) ⊗ Ry(x₁)] · CZ · [Ry(x₀) ⊗ Ry(x₁)], which encodes each feature twice with an entangling gate in between. Its inverse is the same pattern with negated angles, because CZ is its own inverse."),
        p("Take x = (0.4, 1.1) and y = (0.9, 0.2). I simulated the exact circuit below in NumPy. The kernel is k = 0.3731. For comparison, one layer of rotations with no CZ would give the product kernel cos²(0.25) × cos²(0.45) = 0.7612, so the extra layer and the entangling gate change the similarity a lot."),
        circuit({
          title: "Compute–uncompute kernel estimate for two 2-feature points",
          n: 2,
          cols: [
            [g.RY(0, 0.9), g.RY(1, 0.2)],
            [g.CZ(0, 1)],
            [g.RY(0, 0.9), g.RY(1, 0.2)],
            [g.RY(0, -0.4), g.RY(1, -1.1)],
            [g.CZ(0, 1)],
            [g.RY(0, -0.4), g.RY(1, -1.1)],
          ],
          shots: 1024,
          predict: "The first three columns encode y = (0.9, 0.2); the last three undo the encoding of x = (0.4, 1.1). If x and y were equal you would always read 00. They differ, so how often do you expect 00?",
          explain: "Exact probabilities, with q0 the rightmost bit: 00 is 0.3731, 01 is 0.2798, 10 is 0.3418 and 11 is 0.0054. The fraction of 00 shots estimates the kernel k(x, y) = 0.3731, with standard error √(k(1 − k)/N) ≈ 0.015 at 1,024 shots. Change the last three columns to −0.9 and −0.2 and the circuit becomes the identity, so every shot reads 00 and the kernel is 1. QuantumAtlas simulation.",
        }),
        p("Two qubits are a four-entry vector, so this kernel is still classically easy. The widget shows the procedure: one kernel entry costs one circuit, run many times."),
      ],
    },
    {
      id: "kernel-cost",
      heading: "What kernels cost: shots, matrix size and concentration",
      blocks: [
        p("Each estimated kernel entry has standard error √(k(1 − k)/N) after N shots. For two values from the kernel table:"),
        table(
          ["Shots N", "Standard error at k = 0.7702", "Standard error at k = 0.2919"],
          [
            ["100", "0.0421", "0.0455"],
            ["1,000", "0.0133", "0.0144"],
            ["10,000", "0.0042", "0.0045"],
            ["100,000", "0.0013", "0.0014"],
          ],
          "Standard error of an estimated kernel value. My own arithmetic."),
        p("A training set of m points needs m(m − 1)/2 distinct off-diagonal entries. For m = 1,000 that is 499,500 entries, and at 1,000 shots each, 499.5 million circuit runs, before any test points."),
        h3("Kernel concentration"),
        p("There is a deeper problem. Take a product encoding with one qubit per feature and overlap cos²((xᵢ − yᵢ)/2) on each qubit, so the kernel is the product over n qubits. If each difference is uniform over a full turn, one factor has mean 1/2 and mean square 3/8. Independence then gives exact moments: mean (1/2)ⁿ and variance (3/8)ⁿ − (1/4)ⁿ. I checked these against 4,000 random pairs per row, and added the shots needed to estimate a typical entry, of size (1/2)ⁿ, to 10% relative error, which from the standard error formula is N = (1 − k)/(0.01 k)."),
        table(
          ["Qubits n", "Sampled mean", "Exact mean (1/2)ⁿ", "Exact standard deviation", "Shots for 10% relative error"],
          [
            ["1", "0.50215", "0.5", "0.35355", "100"],
            ["2", "0.25354", "0.25", "0.27951", "300"],
            ["4", "0.06064", "0.0625", "0.12597", "1,500"],
            ["8", "0.00414", "0.00391", "0.01939", "25,500"],
            ["12", "0.00019", "0.00024", "0.00277", "409,500"],
            ["16", "0.00001", "0.0000153", "0.00039", "6,553,500"],
          ],
          "Kernel values between random points for a product encoding: sampled (4,000 pairs) and exact moments, plus the shot cost of resolving a typical entry. My own NumPy calculation."),
        p("The mean halves with every qubit, so the shot cost of seeing a typical entry at all grows as 2ⁿ. The median is even more striking: in a separate sample of 4,000 pairs at n = 16, the median kernel value was about 5.7 × 10⁻¹⁰. Almost every pair of points looks orthogonal, and with any affordable number of shots almost every entry reads as zero. A kernel matrix that is nearly the identity carries no information about which points are alike."),
        p("Thanasilp, Wang, Cerezo and Holmes study this effect in general. Their abstract says quantum kernel values can concentrate exponentially in the number of qubits toward a fixed value, so that a polynomial number of measurements cannot resolve them and the trained model’s predictions do not depend on the input. It names four sources: expressivity of the embedding, global measurements, entanglement and noise. The toy table above is an instance of the first."),
        callout("The practical lesson", "An encoding that is too expressive makes every point look equally far from every other point. Shots can only fix this at a cost that grows exponentially with the number of qubits."),
      ],
    },
    {
      id: "loading",
      heading: "Loading and readout, in brief",
      blocks: [
        p("The headline QML speed-ups usually assume amplitude encoding, and the encodings section showed that a general loader needs at least 2ⁿ − 1 angles. The QRAM and Data Loading lesson works through the rotation-tree circuits, their gate counts, structured data that loads cheaply, and the QRAM proposals. Here is only what the cost means for a QML pipeline, using one microsecond per amplitude, an illustrative figure I chose:"),
        table(
          ["Qubits n", "Amplitudes 2ⁿ", "Loading time at 1 µs each"],
          [
            ["20", "1,048,576", "about 1.05 seconds"],
            ["30", "1,073,741,824", "about 17.9 minutes"],
            ["40", "about 1.10 × 10¹²", "about 12.7 days"],
            ["50", "about 1.13 × 10¹⁵", "about 35.7 years"],
          ],
          "Time to load 2ⁿ amplitudes one at a time at one microsecond each. My own arithmetic; the per-amplitude time is an illustration."),
        p("A classical algorithm that reads the same data also needs time proportional to its size, so loading is not worse than reading. The issue is the claimed saving: if the quantum step after loading takes seconds but loading takes days, the end-to-end time is dominated by loading. Fair comparisons count the whole pipeline."),
        p("Readout is the mirror image. Each shot of an n-qubit register returns n bits, so learning all 2ⁿ amplitudes needs at least about 2ⁿ shots. Algorithms built on amplitude encoding therefore return one number, such as an overlap or expectation value, which is fine when a scalar is what you want."),
      ],
    },
    {
      id: "dequant",
      heading: "Dequantization: when classical methods catch up",
      blocks: [
        p("A recommendation system predicts which items a user might like from a large matrix of past preferences. Kerenidis and Prakash proposed a quantum algorithm for this task with an apparent exponential speed-up. Tang’s abstract reports a classical algorithm that samples from a low-rank approximation of the matrix only polynomially slower than the quantum one, under strong input assumptions, and describes its key idea as replacing quantum superpositions with simple operations on sampling distributions."),
        p("The fair-comparison point is the assumption about data access. The quantum algorithm assumes the data can be loaded and sampled in a particular efficient way. Give a classical algorithm matching access, the ability to sample an index i with probability proportional to the squared entry, and much of the gap can close. The simplest instance of that trick estimates an inner product."),
        math([
          "sample i with probability  pᵢ = uᵢ² / |u|²",
          "estimator  Ê  =  |u|² vᵢ / uᵢ        mean of Ê  =  Σ pᵢ |u|² vᵢ / uᵢ  =  Σ uᵢ vᵢ  =  u·v",
          "variance of one sample  =  |u|²|v|² − (u·v)²   ≤   |u|²|v|²",
        ], "Length-squared sampling estimate of an inner product. The derivation is two lines of algebra."),
        p("I tested it on two random vectors of length 100,000 with decaying entries, an illustration of my own: |u| = 31.22, |v| = 37.85, u·v = 16.35, so |u||v| ≈ 1,181. Averaging S samples and repeating 1,000 times:"),
        table(
          ["Samples S", "Mean of the estimates", "Spread of the estimates", "Formula √((|u|²|v|² − (u·v)²)/S)"],
          [
            ["100", "15.04", "117.6", "118.1"],
            ["1,000", "16.83", "36.8", "37.4"],
            ["10,000", "16.30", "12.0", "11.8"],
          ],
          "Length-squared sampling estimates of u·v = 16.35. My own NumPy simulation."),
        p("Two things stand out. The cost does not depend on the vector length of 100,000: only S entries are touched. And the error is additive on the scale of |u||v|: at S = 10,000 it is about 1% of 1,181, which is large compared with the small inner product 16.35. A quantum overlap estimate behaves the same way, since its standard error √(k(1 − k)/N) is also additive. When both sides get the same kind of access and accept the same kind of additive error, the exponential gap can disappear, which is the pattern Tang’s result made famous."),
        p("Huang, Broughton, Mohseni, Babbush, Boixo, Neven and McClean add a related point in their abstract on the power of data: classical models trained on data can predict some problems that are hard for classical computers to solve directly, which explains earlier numerical results where classical learners stayed competitive with quantum models. They report a projected quantum model with a prediction advantage over some classical models on engineered datasets, in numerical tests with up to 30 qubits."),
        callout("How to read QML claims", "A claimed speed-up is only as strong as its assumptions about data access and its comparison with the best classical method under the same assumptions, including classical models that are allowed to learn from data."),
      ],
    },
    {
      id: "trainability",
      heading: "Trainability and noise, in brief",
      blocks: [
        p("Circuit models share the training difficulties of VQE. McClean and colleagues state in their abstract that for a broad class of random parameterised circuits, the probability that a gradient is non-zero to fixed precision is exponentially small in the number of qubits: the barren plateau. The review of variational algorithms by Cerezo and colleagues lists trainability, accuracy and efficiency as the open challenges. The Variational Circuit Expressivity lesson computes gradient variances, contrasts global and local costs, and covers noise-induced plateaus, so this lesson only connects the idea to the numbers above."),
        p("The connection is direct. A vanishing gradient is the same problem as a concentrated kernel: a quantity you must estimate from shots shrinks exponentially, so the shot count needed to resolve it grows exponentially. The shot rule N ≈ k(1 − k)/error² from the kernel section applies to gradients too."),
      ],
    },
    {
      id: "quantum-data",
      heading: "Where quantum models have a clearer case: quantum data",
      blocks: [
        p("Most of the difficulties above come from classical data: loading it, competing with classical learners, and comparing fairly. Data that is already quantum avoids the first problem. Huang and colleagues, in a 2021 paper with Preskill and McClean among the authors, compare measuring a physical system and processing the results classically with transferring its state into a quantum memory and processing it on a quantum computer. Their abstract states that for certain tasks, such as predicting properties of physical systems, principal component analysis on noisy states and learning approximate models of dynamics, the quantum approach can learn from exponentially fewer experiments."),
        p("The same abstract reports experiments on up to 40 superconducting qubits with about 1,300 gates, and a substantial advantage on current noisy processors. These are the authors’ reported results at the date of the paper. The advantage is in the number of experiments needed to learn about a quantum system, which is a different resource from the running time on classical data that most QML headlines discuss."),
      ],
    },
    {
      id: "claims-checklist",
      heading: "A checklist for judging any QML claim",
      blocks: [
        p("The numbers in this lesson turn into a set of questions to ask of any paper, press release or product page about quantum machine learning."),
        ol(
          "Where does the data enter, and what does loading cost? If the claim assumes amplitude encoding, ask for the loading circuit and count its angles.",
          "What is the classical comparison? It should be the best classical method with the same data access, including classical learners trained on data.",
          "How many shots does the result need? Convert the claimed accuracy into shots with N ≈ p(1 − p)/error², and remember that points near a decision boundary cost the most.",
          "Does the model train at the stated size? Ask whether the cost is global or local, and whether gradient sizes are reported.",
          "Is the kernel or feature map so expressive that all points look alike? Concentration is a red flag.",
          "Was the result run on hardware or only on a simulator? A simulator result on a handful of qubits is a classical computation.",
          "Is the input classical or quantum? Claims about quantum data and claims about classical data need different evidence.",
        ),
        p("These questions do not say that QML cannot work. They say that, in the sources opened for this lesson, the clearest advantages are for quantum data or for engineered tasks, and that the most careful work states its assumptions openly."),
      ],
    },
    {
      id: "faq",
      heading: "Frequently asked questions",
      blocks: [
        h3("Is quantum machine learning faster than classical machine learning?"),
        p("There is no established general speed-up on classical data. The recommendation-systems proposal was matched up to polynomial factors by Tang’s classical algorithm, and other proposals depend on loading assumptions that are demanding."),
        h3("Is a quantum neural network the same as a classical neural network on a quantum computer?"),
        p("No. A classical network multiplies matrices and applies non-linear functions such as ReLU. A circuit model applies unitary gates, which are linear on the state, and gets its non-linear dependence on x from how the data is encoded, for example the cos(x + w) of the classifier. The baseline section shows the two families overlap on simple tasks."),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["In the one-qubit model, what is f(x; w) for x = 0.2 and w = −0.7, and what is the prediction?", "f = cos(0.2 − 0.7) = cos(−0.5) = 0.8776, so the prediction is +1."],
          ["Using L(w) = 3/2 − 2R cos(w + φ) with R = 0.6384 and φ = 0.6545, what is the loss at w = 0, and what is the minimum loss?", "At w = 0: 2R cos(0.6545) = 1.2769 × 0.7934 = 1.0130, so L = 1.5 − 1.0130 = 0.4870. The minimum, at w = −0.6545, is 1.5 − 2 × 0.6384 = 0.2231."],
          ["Why does the mean of cos²(x + w) over the 24 evenly spaced points not depend on w?", "cos²(x + w) = (1 + cos(2x + 2w))/2. Summing cos(2x + 2w) over 24 equally spaced angles gives zero because the frequency 2 is below 24, so the mean is exactly 1/2 for every w."],
          ["A test point has true ⟨Z⟩ = 0.2. Roughly how many shots make the margin two standard errors, and what is the exact chance of a wrong sign at 100 shots?", "N ≈ 4(1 − 0.04)/0.04 = 96 shots. The exact binomial chance of a wrong sign at 100 shots is 0.0219."],
          ["Show that the one-qubit kernel cos²((x − y)/2) is a dot product of three classical features.", "cos²(d/2) = (1 + cos d)/2 and cos(x − y) = cos x cos y + sin x sin y, so k = ½(1 + cos x cos y + sin x sin y) = a(x)·a(y) with a(x) = (1, cos x, sin x)/√2. Any kernel matrix it produces has rank at most 3."],
          ["In the four-point kernel example, why does the kernel matrix have a zero eigenvalue, and what does the 0.01 regulariser do?", "The kernel is a dot product of 3-component vectors, so a 4 × 4 kernel matrix has rank at most 3 and one eigenvalue is zero. Adding 0.01 I makes K + 0.01 I invertible so the weights α can be solved for."],
          ["For a 1,000-point training set and 1,000 shots per entry, how many circuit runs does the kernel matrix need?", "1,000 × 999 / 2 = 499,500 off-diagonal entries, times 1,000 shots = 499.5 million runs."],
          ["For the product encoding on n = 12 qubits, what is the mean kernel value, and how many shots give 10% relative error on a typical entry?", "Mean (1/2)¹² = 0.000244. N = (1 − k)/(0.01k) = 100 × (4096 − 1) = 409,500 shots."],
          ["Why can the L = 1 re-uploading model not fit the labels sign(cos(x − 0.4)) perfectly?", "After Rx(x), Ry(a) and Rz(b), the output is ⟨Z⟩ = cos a · cos x. It can scale the wave but not shift it, so its sign changes stay at π/2 and 3π/2. The three grid points in each 0.4-wide gap before the labels change sign are misclassified: 42 of 48 correct."],
          ["Why does adding the k = 2 Fourier wave not help the F = 1 labels, while k = 3 does?", "sign(cos(x − 0.4)) is a square wave, which contains only odd harmonics. Its k = 2 coefficients are zero, so the error stays 0.1883; k = 3 is present and lowers the error to 0.0970."],
          ["In length-squared sampling, what is the mean of the estimator Ê = |u|² vᵢ / uᵢ, and why does its cost not depend on the vector length?", "The mean is Σ (uᵢ²/|u|²) |u|² vᵢ/uᵢ = Σ uᵢvᵢ = u·v. Each sample touches only one index, so S samples cost S lookups, given the ability to sample by squared entries, whatever the length."],
          ["What does dequantization mean, and why is data access central to it?", "A classical algorithm is found that matches a quantum one up to polynomial factors, removing a claimed exponential speed-up. The quantum algorithm assumes efficient loading and sampling of the data; when the classical algorithm is given matching sampling access, the gap can close, as in Tang’s recommendation-systems result."],
        ),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        ul(
          "QML covers circuit models, quantum kernels, proposed speed-ups of linear algebra and learning from quantum data.",
          "The one-qubit classifier has loss L(w) = 3/2 − 2R cos(w + φ) on evenly spaced data; its optimum w = −0.6545 classifies all 24 toy points correctly, and gradient descent finds it in about five steps.",
          "Predictions near the boundary cost many shots: about 4(1 − m²)/m² for a two-standard-error margin.",
          "Re-encoding data adds Fourier frequencies, and a classical Fourier fit of similar size matched or beat the quantum model on every case tested.",
          "The one-qubit kernel is a three-feature classical dot product; product kernels concentrate as (1/2)ⁿ, so resolving them costs shots growing as 2ⁿ.",
          "Loading needs at least 2ⁿ − 1 angles in general, and Tang’s result shows why speed-up claims need a fair classical comparison with the same data access."
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Machine Learning", url: "https://arxiv.org/abs/1611.09347", publisher: "arXiv (Biamonte, Wittek, Pancotti, Rebentrost, Wiebe and Lloyd, 2016)", note: "Opened 22 December 2026. Abstract page: checked the author list and that the abstract argues quantum systems may produce patterns classical systems cannot produce efficiently, while saying the hardware and software challenges remain considerable." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271", publisher: "arXiv (E. Tang, 2018)", note: "Opened 22 December 2026. Abstract page: checked that it gives a classical counterpart to the Kerenidis–Prakash quantum recommendation algorithm, sampling from a low-rank approximation only polynomially slower, under strong input assumptions, using operations on sampling distributions." },
    { title: "Supervised learning with quantum enhanced feature spaces", url: "https://arxiv.org/abs/1804.11326v2", publisher: "arXiv / Nature 567, 209 (Havlíček et al., IBM, 2019)", note: "Opened 22 December 2026. Abstract page: checked the two methods (quantum variational classifier and quantum kernel estimator), that both were implemented on a superconducting processor, and the Nature journal reference. The abstract gives no qubit count or accuracy figure, and none is quoted here." },
    { title: "The effect of data encoding on the expressive power of variational quantum machine learning models", url: "https://arxiv.org/abs/2008.08605v2", publisher: "arXiv (Schuld, Sweke and Meyer, 2020; DOI 10.1103/PhysRevA.103.032430)", note: "Opened 22 December 2026. Abstract page: checked that such models can be written as partial Fourier series whose frequencies are set by the encoding gates, and that repeating simple encoding gates enlarges the frequency spectrum." },
    { title: "Data re-uploading for a universal quantum classifier", url: "https://arxiv.org/abs/1907.02085v2", publisher: "arXiv (Pérez-Salinas, Cervera-Lierta, Gil-Fuster and Latorre, 2019; DOI 10.22331/q-2020-02-06-226)", note: "Opened 22 December 2026. Abstract page: checked the claim that a single qubit with data re-uploading, alternating data re-uploading and processing units, suffices for a universal classifier." },
    { title: "Exponential concentration in quantum kernel methods", url: "https://arxiv.org/abs/2208.11060v2", publisher: "arXiv (Thanasilp, Wang, Cerezo and Holmes, 2022)", note: "Opened 22 December 2026. Abstract page: checked that kernel values can concentrate exponentially toward a fixed value, that polynomially many measurements then give input-independent predictions, and the four named sources (embedding expressivity, global measurements, entanglement, noise)." },
    { title: "Power of data in quantum machine learning", url: "https://arxiv.org/abs/2011.01938v2", publisher: "arXiv (Huang et al., 2020; DOI 10.1038/s41467-021-22539-9)", note: "Opened 22 December 2026. Abstract page: checked that classical models trained on data can predict some classically hard problems, and the reported projected quantum model advantage over some classical models on engineered datasets in tests with up to 30 qubits." },
    { title: "Quantum advantage in learning from experiments", url: "https://arxiv.org/abs/2112.00778v1", publisher: "arXiv (Huang et al., 2021; DOI 10.1126/science.abn7293)", note: "Opened 22 December 2026. Abstract page: checked the author list, the claim of exponentially fewer experiments for certain tasks (property prediction, principal component analysis on noisy states, learning dynamics) and the reported experiments on up to 40 superconducting qubits with about 1,300 gates." },
    { title: "Barren plateaus in quantum neural network training landscapes", url: "https://arxiv.org/abs/1803.11173", publisher: "arXiv (McClean, Boixo, Smelyanskiy, Babbush and Neven, 2018)", note: "Opened 22 December 2026. Abstract page: checked that for a broad class of random parameterised circuits the probability of a non-zero gradient to fixed precision is exponentially small in the number of qubits." },
    { title: "Variational Quantum Algorithms", url: "https://arxiv.org/abs/2012.09265", publisher: "arXiv / Nature Reviews Physics 3, 625 (Cerezo et al., 2021)", note: "Opened 22 December 2026. Abstract page: checked the description of variational algorithms as classically optimised parameterised circuits and the listed challenges of trainability, accuracy and efficiency." },
  ],
};
