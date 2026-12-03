import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
import { C } from "../circuits";

export const qmlLesson: Lesson = {
  slug: "quantum-machine-learning-introduction",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Quantum Machine Learning: An Honest Introduction with a Worked One-Qubit Classifier",
  seoTitle: "Quantum Machine Learning Explained: Data Encoding, Quantum Kernels, a Worked One-Qubit Classifier, Data-Loading Limits and Dequantization",
  description:
    "An honest introduction to quantum machine learning (QML): how data enters a quantum circuit, a fully worked one-qubit classifier and quantum kernel with computed numbers, the data-loading bottleneck, and why dequantization results mean many claimed speed-ups do not hold.",
  intro: [
    "Quantum machine learning, or QML, is a broad label for ideas that mix quantum computing with machine learning. Some use quantum circuits as the learning model. Some use quantum computers to speed up pieces of classical learning algorithms. Some use machine learning to help control quantum devices. The headlines often promise dramatic speed-ups, and the honest picture is more mixed.",
    "A useful reference is the 2016 review by Biamonte, Wittek, Pancotti, Rebentrost, Wiebe and Lloyd, whose abstract I opened. It describes how quantum information processing might help find patterns in data and the challenges in doing so. Equally important is a 2018 paper by Ewin Tang, whose abstract I opened, which describes a classical algorithm for the recommendation-systems problem that matches the quantum one up to polynomial factors, so that the quantum algorithm gives no exponential speed-up there.",
    "This lesson builds a tiny quantum model you can verify by hand: one qubit, one data feature and one trainable angle. Then we discuss quantum kernels, the data-loading problem, and what dequantization means. All numbers come from my own simulation. I will keep claims about real-world advantage deliberately modest, because the evidence does not support strong ones.",
  ],
  youWillLearn: [
    "The main ways quantum circuits are used in machine learning.",
    "How a number is encoded into a qubit and read back as a prediction.",
    "How a one-qubit classifier is trained, with computed losses.",
    "What a quantum kernel is, with exact values.",
    "Why loading classical data is a bottleneck.",
    "What dequantization means and why it matters for claims of speed-up.",
  ],
  prerequisites: [
    { slug: "variational-quantum-eigensolver", title: "The Variational Quantum Eigensolver (VQE)" },
    { slug: "quantum-gates", title: "Quantum Gates" },
  ],
  next: [
    { slug: "qaoa-quantum-approximate-optimization", title: "QAOA: Quantum Approximate Optimization" },
    { slug: "quantum-chemistry-introduction", title: "Quantum Chemistry: An Introduction" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the arXiv abstract pages for Biamonte et al. (2016 review), Tang (2018, dequantization of the recommendation-systems algorithm), McClean et al. (barren plateaus), Cerezo et al. (variational algorithms) and Preskill (the NISQ era). Claims attributed to these papers are limited to what the abstracts say. The classifier, the kernel values and the data-size table are my own calculations. I make no claim that any quantum machine-learning method beats classical ones in practice.",
  sections: [
    {
      id: "landscape",
      heading: "What people mean by quantum machine learning",
      blocks: [
        p("Machine learning fits a model to data so it can predict new cases. A model has adjustable numbers, called parameters, and training means adjusting them to reduce an error. QML replaces or accelerates a piece of this process with quantum computation. There are three main flavours."),
        ul(
          "Quantum circuits as models. A circuit with adjustable angles takes data in, and its measurement outcome is the prediction. Training uses a classical optimiser, exactly as in VQE. This is the version we build below.",
          "Quantum kernels. A classical method such as a support vector machine measures similarity between data points. A quantum computer can compute a similarity score from the overlap of two encoded states.",
          "Quantum speed-ups of linear algebra. Some proposed algorithms promise faster solutions to the linear-algebra steps inside learning methods. These are the proposals most affected by the data-loading and dequantization issues below."
        ),
        p("The Biamonte et al. review, per its abstract, surveys such ideas and the challenges, and the field has moved considerably since. I describe the categories in broad terms and did not survey recent results."),
        callout("A guiding question", "For every QML claim, ask three things. How does the data get into the quantum computer? What exactly is read out at the end? And is there a classical method that does just as well? Many claims fail on one of the three."),
      ],
    },
    {
      id: "classifier",
      heading: "A one-qubit classifier, worked through",
      blocks: [
        p("Here is the smallest useful quantum model. We have one number x between 0 and 2π as input, and a label of +1 or −1. Our circuit has two steps. First, encode the data by rotating a qubit starting in |0⟩ about the Y axis by angle x. Then apply a trainable rotation by angle w about the Y axis. Finally measure Z. The average of Z, which is the model output, is cos(x + w)."),
        math([
          "f(x; w)  =  ⟨Z⟩  =  cos( x + w )",
          "prediction  =  sign( f )",
        ], "Output of the one-qubit model. Two Y rotations add their angles, and the measurement gives the cosine of the total."),
        p("To test it I made a toy dataset: 24 points evenly spaced around 0 to 2π, with label +1 when cos(x − 0.7) is positive and −1 otherwise. The best possible model should have w = −0.7, since then f = cos(x − 0.7) matches the labels in sign. I measured the squared error between f and the labels for a few values of w."),
        table(
          ["w", "Mean squared error", "Accuracy"],
          [
            ["0", "0.4870", "0.8333 (20 of 24)"],
            ["−0.7", "0.2244", "1.0 (24 of 24)"],
            ["0.7", "1.2260", "0.5833 (14 of 24)"],
            ["π (3.1416)", "2.5130", "0.1667 (4 of 24)"],
          ],
          "Loss and accuracy of the one-qubit model for four values of the trainable angle on my 24-point toy data. Training should find w near −0.7."),
        p("Minimising the error with the Nelder–Mead method gave w = −0.6545, a loss of 0.2231 and an accuracy of 100%. That is close to the −0.7 I used to generate the labels, but not equal, because the loss measures the squared distance between the smooth cosine and the hard ±1 labels, and its minimum is slightly shifted. The decision boundary is correct for every point, which is what accuracy measures."),
        p("The example is deliberately trivial. A classical model with one parameter does the same, and the quantum circuit adds nothing. The value of the exercise is to see all the parts: encode, transform, measure, compare, adjust."),
        h3("Reading it as a Fourier model"),
        p("The output cos(x + w) is a single sine-like wave in x. A circuit that encodes x several times, interleaved with trainable gates, can produce a sum of several waves with different frequencies. That picture is often used to understand what such circuits can and cannot learn: their expressiveness is tied to how many times the data is encoded. I state this as a common way of describing these models and did not test it here."),
      ],
    },
    {
      id: "kernel",
      heading: "Quantum kernels",
      blocks: [
        p("A kernel is a function that scores how similar two data points are. Many classical methods, such as support vector machines, use only these scores. A quantum kernel encodes each point into a state |φ(x)⟩ and defines similarity as the squared overlap |⟨φ(x)|φ(y)⟩|², which can be estimated by running circuits and counting outcomes."),
        p("For our one-qubit encoding, |φ(x)⟩ = cos(x/2)|0⟩ + sin(x/2)|1⟩, and the overlap works out to cos²((x − y)/2). Some exact values, as a function of the difference d = x − y:"),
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
        p("This kernel is easy to compute classically, because it is a simple formula. The research interest is in encodings where the overlap is believed to be hard to compute classically, and then the question is whether such kernels are also useful for real data. I do not have a verified positive answer to that, so I leave it as an open question."),
      ],
    },
    {
      id: "loading",
      heading: "The data-loading bottleneck",
      blocks: [
        p("Many headline speed-ups assume a state that stores the data in its amplitudes. A register of n qubits has 2ⁿ amplitudes, so 30 qubits can hold about a billion numbers. That sounds like a huge compression. The catch is getting the numbers in. In general, preparing an arbitrary state with 2ⁿ given amplitudes takes on the order of 2ⁿ operations, which cancels the saving. Special structures or a quantum memory can avoid this, but a large-scale quantum memory is not something that exists today."),
        table(
          ["Qubits n", "Amplitudes 2ⁿ"],
          [
            ["10", "1,024"],
            ["20", "1,048,576"],
            ["30", "1,073,741,824"],
            ["40", "1,099,511,627,776"],
          ],
          "Number of amplitudes held by n qubits. Holding them is cheap; loading arbitrary data into them generally is not."),
        p("Reading results out is also limited. A measurement gives one random bit string per run, and learning a quantity precisely needs many repetitions, as the shot-noise table in the VQE lesson showed."),
      ],
    },
    {
      id: "dequant",
      heading: "Dequantization: when classical methods catch up",
      blocks: [
        p("A recommendation system predicts which items a user might like from a large matrix of past preferences. A quantum algorithm for this was proposed with an apparent exponential speed-up. In 2018 Ewin Tang gave a classical algorithm for the same problem. The abstract I opened says the classical algorithm matches the quantum one up to polynomial slowdown, which means the quantum algorithm gave no exponential speed-up there."),
        p("The lesson is not that quantum machine learning is useless. It is that the comparison has to be fair. The quantum algorithm assumed the data could be loaded and sampled in a particular efficient way. When the classical algorithm is allowed the same kind of access, the gap closes. This pattern, called dequantization, has been applied to several proposed speed-ups, and I only opened the one abstract here, so I do not claim a complete list."),
        callout("How to read QML claims", "A claimed speed-up is only as strong as its assumptions about data access and its comparison with the best classical method under the same assumptions."),
        h3("Trainability and noise"),
        p("Quantum circuit models share the training difficulties of VQE. The McClean et al. abstract says gradients can shrink exponentially with the number of qubits for a broad class of circuits, and the Cerezo et al. review lists trainability, accuracy and efficiency as key challenges. Preskill’s abstract says noise limits circuit size on near-term devices. Together these suggest that large, deep quantum models cannot simply be scaled up and expected to train."),
      ],
    },
    {
      id: "encode-theory",
      heading: "How data gets into a circuit: three common encodings",
      blocks: [
        p("Every QML model starts by turning classical numbers into a quantum state. The choice of encoding is the most important design decision, because it fixes what the model can represent and how expensive the circuit is. Three encodings account for most of the literature. I describe them from general knowledge of the field and illustrate each with a small number."),
        h3("Basis encoding"),
        p("Write the number in binary and set the qubits to match. The number 5 on three qubits is |101⟩. This uses n qubits for an n-bit number and the state is a single basis state, with no superposition. It is simple and exact, and it is how classical data enters an oracle, but it does not use the exponential state space for anything."),
        h3("Angle encoding"),
        p("Use the number as a rotation angle, as the one-qubit classifier does: Ry(x)|0⟩ = cos(x/2)|0⟩ + sin(x/2)|1⟩. One feature uses one qubit, and a vector of d features uses d qubits, one rotation each. The state is a product state. The depth is one gate, which suits noisy hardware. The price is that the model has as many qubits as features, which is one reason angle encoding is popular for small experiments."),
        h3("Amplitude encoding"),
        p("Store 2ⁿ numbers as the amplitudes of n qubits, after normalising the vector. Thirty qubits could hold about a billion numbers. As the loading section explains, preparing such a state is generally as expensive as the number of amplitudes unless the data has special structure. Amplitude encoding is where the dramatic speed-up claims come from, and also where most of the caveats arise."),
        table(
          ["Encoding", "Qubits for d numbers", "Circuit depth to load", "Main catch"],
          [
            ["Basis", "d × bits per number", "Shallow", "No use of superposition"],
            ["Angle", "d", "One layer of rotations", "Qubit count grows with features"],
            ["Amplitude", "about log₂ d", "Up to about d in general", "Loading cost can erase any saving"],
          ],
          "Three data encodings compared. The depth entries are the general-case statements from the literature, quoted from general knowledge."),
        p("A fourth approach, data re-uploading, repeats the encoding gate between trainable gates. The next section shows with numbers why this matters."),
      ],
    },
    {
      id: "reupload",
      heading: "Experiment: why re-encoding the data gives a richer model",
      blocks: [
        p("The one-qubit classifier uses one encoding gate, so its output is a single cosine wave in the input x. A classifier with only one wave cannot separate a pattern that alternates twice as fast. To test how much extra structure repeated encoding buys, I built a one-qubit model that alternates an encoding rotation Rx(x) with trainable Ry and Rz rotations, repeated L times. I generated 48 points on the circle and labelled them with the sign of cos(f(x − 0.4)) for frequency f = 1 and f = 2. For each L, I trained with 20 random starting points using the Nelder–Mead method, and kept the run with the lowest squared error. This is my own NumPy simulation."),
        table(
          ["Label frequency", "Encodings L", "Best squared error", "Accuracy"],
          [
            ["1", "1", "0.3154", "0.875"],
            ["1", "2", "0.2259", "1.000"],
            ["1", "3", "0.1601", "0.958"],
            ["1", "4", "0.1189", "1.000"],
            ["2", "1", "1.0000", "0.500"],
            ["2", "2", "0.3931", "0.917"],
            ["2", "3", "0.2231", "1.000"],
            ["2", "4", "0.2231", "1.000"],
          ],
          "One-qubit data re-uploading classifier on 48 points. My own simulation; each entry is the best of 20 random starts."),
        p("The table shows the pattern I expected, and one thing I did not. A single encoding gets the frequency-2 labels no better than chance (accuracy 0.5, error 1.0). Two encodings reach 91.7%, and three reach 100%. That matches the common description of such models as Fourier series whose highest frequency grows with the number of encodings. The surprise is in the frequency-1 rows: L = 1 reached only 87.5% and L = 3 reached 95.8%, so more encodings do not always give a better result on a fixed budget of random starts. The optimiser can get stuck, which is a small version of the trainability problem discussed later. I did not repeat the experiment with more starts to see if L = 3 would reach 100%, so I make no claim about it."),
        callout("What the experiment shows", "The expressive power of a one-qubit model comes from how many times the data is encoded, not from the number of qubits. This is a statement about my toy problem. It is not a proof about all circuits."),
        p("There is a cost. Each extra encoding adds gates and, on a real device, noise. A circuit with four encodings and eight trainable rotations has twelve single-qubit gates, which is small, but the same idea on many qubits quickly produces circuits that today's hardware cannot run accurately."),
      ],
    },
    {
      id: "kernel-more",
      heading: "More on quantum kernels: noise, ridge regression and concentration",
      blocks: [
        h3("A kernel method in action"),
        p("A kernel method uses only the similarity scores between points. I tried kernel ridge regression on the 24-point toy dataset from the classifier section, using the one-qubit kernel cos²((x − y)/2). In each of 200 random splits, 16 points were used for training and 8 for testing, with a small regularisation of 0.01. The mean test accuracy was 93.4%, and the worst split was 75.0%. This is a good result for such a small model, and it also shows variability: a different split can change the outcome by a lot when the test set has only 8 points. The kernel itself is a simple formula that a laptop evaluates instantly, so this experiment says nothing about a quantum advantage. It shows what a kernel method needs and does."),
        h3("Estimating a kernel entry costs shots"),
        p("On a quantum device each kernel entry is a probability estimated from shots, so each entry has a standard error √(k(1 − k)/N). For the kernel values from the table in the kernel section:"),
        table(
          ["Shots N", "Standard error at k = 0.7702", "Standard error at k = 0.2919"],
          [
            ["100", "0.0421", "0.0455"],
            ["1,000", "0.0133", "0.0144"],
            ["10,000", "0.0042", "0.0045"],
            ["100,000", "0.0013", "0.0014"],
          ],
          "Standard error of an estimated kernel value. My own arithmetic."),
        p("A training set of m points needs about m²/2 distinct entries. For m = 1,000 that is roughly 500,000 entries. At 1,000 shots each that is 500 million circuit runs. This is a real cost, and the quantum kernel has to deliver something a classical kernel cannot to justify it."),
        h3("Kernel concentration"),
        p("There is a deeper problem. Take an encoding that uses one qubit per feature and has overlap cos²((xᵢ − yᵢ)/2) on each qubit, so the kernel is the product over qubits. For two random points the average kernel value is (1/2)ⁿ. I checked this by sampling 4,000 random pairs for each n:"),
        table(
          ["Qubits n", "Mean kernel value", "Standard deviation"],
          [
            ["1", "0.49866", "0.35603"],
            ["2", "0.24482", "0.27673"],
            ["4", "0.06437", "0.12826"],
            ["8", "0.00357", "0.0182"],
            ["12", "0.00018", "0.00154"],
            ["16", "0.00001", "0.00015"],
          ],
          "Kernel values between random points for a product encoding. My own sampling experiment, 4,000 pairs per row."),
        p("As n grows, nearly all kernel values collapse toward zero, with a spread of 0.00015 at n = 16. To tell two points apart you must resolve differences of about that size, which needs a standard error of perhaps 0.00002. By √(k/N), with k about 10⁻⁵, that requires about 10⁻⁵ / (2 × 10⁻⁵)² = 25,000 shots for each entry, and more for sharper contrast. This is called exponential concentration. The research literature discusses it as a general obstacle for quantum kernels with highly expressive encodings, but I have not opened a source for that statement in this session, so treat it as my reading of the field. The practical lesson is that an encoding that is too expressive makes every point look equally far from every other, and the kernel stops carrying information."),
      ],
    },
    {
      id: "barren-experiment",
      heading: "Experiment: gradients that vanish as the circuit grows",
      blocks: [
        p("The trainability problem is easier to believe after you see it. I built a layered circuit on n qubits: each layer applies a Ry rotation with a random angle on every qubit, followed by CZ gates between neighbours. The depth was set equal to n layers. For random angles I computed the gradient of two cost functions with the parameter-shift rule, with respect to one fixed parameter, and measured the variance over 100 random draws. The local cost is ⟨Z⟩ on qubit 0. The global cost is the parity ⟨Z⊗Z⊗…⊗Z⟩ over all qubits. This is my own NumPy simulation."),
        table(
          ["Qubits n", "Variance, local cost", "Variance, global cost"],
          [
            ["2", "3.86 × 10⁻¹", "1.99 × 10⁻¹"],
            ["4", "1.96 × 10⁻¹", "5.73 × 10⁻²"],
            ["6", "1.96 × 10⁻¹", "1.55 × 10⁻²"],
            ["8", "1.10 × 10⁻¹", "5.37 × 10⁻³"],
            ["10", "1.19 × 10⁻¹", "1.16 × 10⁻³"],
          ],
          "Variance of one gradient component for random layered circuits (depth = n). My own simulation with 100 samples per entry, so the values carry sampling noise of tens of percent."),
        p("The global cost loses roughly a factor of two for every added qubit. From n = 6 to n = 10 the variance falls by a factor of about 13, . The local cost is almost flat in this range. This matches the picture in the McClean et al. abstract, which says gradients can vanish exponentially with the number of qubits for a broad class of random circuits, and it is also in line with later work on local versus global costs, which I have not opened and mention only as a pointer."),
        p("What does a small gradient variance mean in practice? A gradient of size 10⁻³ must be estimated with an error smaller than 10⁻³ to give the optimiser a direction. Using the shots arithmetic from earlier, a standard error of 10⁻⁴ for a quantity with variance of order 0.25 needs about 0.25/10⁻⁸ = 25 million shots for a single gradient component. At n = 20 the variance would be about 2¹⁰ times smaller than at n = 10 if the trend continued, which would be far worse. I did not run that case."),
        callout("Why the local-cost result matters", "Choosing a cost function that depends on only a few qubits kept the gradients large in my experiment. That is why many practical QML and variational designs avoid global costs. The experiment covers one family of circuits and does not prove that every local cost is safe."),
      ],
    },
    {
      id: "loading-more",
      heading: "More on the data-loading numbers",
      blocks: [
        p("The loading section gave the number of amplitudes. Here is what it means in time. Suppose each amplitude takes one microsecond to load, an optimistic figure that I chose only for illustration:"),
        table(
          ["Qubits n", "Amplitudes", "Loading time at 1 µs each"],
          [
            ["20", "1,048,576", "about 1 second"],
            ["30", "1,073,741,824", "about 18 minutes"],
            ["40", "about 1.1 × 10¹²", "about 12.7 days"],
            ["50", "about 1.1 × 10¹⁵", "about 35 years"],
          ],
          "Time to load 2ⁿ amplitudes one by one at one microsecond each. My own arithmetic."),
        p("A classical algorithm that reads the same data also needs time proportional to the amount of data, so loading is not worse than reading. The issue is the claimed saving. If the quantum step after loading takes only a few seconds but the loading takes minutes or days, the total is dominated by loading, and the 'exponential speed-up' of the middle step does not appear in the end-to-end time. Fair comparisons count the whole pipeline."),
        h3("What would fix it"),
        p("Two things could remove the bottleneck. One is data with structure, so the state can be prepared by a short circuit; for example, a smooth function or a distribution with a known form. The other is a quantum random access memory that can serve queries in superposition. Such a device is a hypothesis, not a built component, and its cost in hardware must also be counted. I did not open a source on the status of this idea for this lesson, so I describe it only as an open engineering question."),
        h3("Readout is the mirror image"),
        p("The output side has a matching limit. A state with 2ⁿ amplitudes cannot be read out in full: each shot gives n bits. To learn all 2ⁿ numbers would need at least about 2ⁿ shots. Quantum algorithms that use amplitude encoding therefore usually return a single number such as an overlap or an expectation value. That is fine when a scalar is what you want, and a restriction when you want the full vector."),
      ],
    },
    {
      id: "claims-checklist",
      heading: "A checklist for judging any QML claim",
      blocks: [
        p("Putting the pieces together gives a set of questions to ask of any paper, press release or product page about quantum machine learning. They follow from the numbers above."),
        ol(
          "Where does the data enter, and what does loading cost? If the claim assumes amplitude encoding, ask for the loading circuit.",
          "What is the classical comparison? It should be the best classical method with the same data access, which is exactly the lesson of dequantization.",
          "How many shots does the result need? Convert the claimed accuracy into shots with N ≈ p(1 − p)/error².",
          "Does the model train at the stated size? Ask whether the cost is global or local, and whether the paper reports gradient sizes.",
          "Is the kernel or feature map so expressive that all points look alike? Concentration is a red flag.",
          "Was the result run on hardware or only on a simulator? A simulator result with ten qubits is a classical computation.",
          "Is the dataset large and real, or a toy? Many published demonstrations use datasets of a few dozen points.",
        ),
        p("These are the questions I used when writing this lesson. They do not say that QML cannot work. They say that, for now, the evidence for a practical advantage on classical data is thin, and that the most careful work states its assumptions openly."),
        h3("Where the field could be heading"),
        p("A common view in the research community is that quantum data, such as the outputs of quantum sensors or simulations, is the most natural target for quantum models, since no loading step is needed. I mention it as a direction that people discuss. I did not verify it against a source here, and I would not rely on it without reading the primary literature."),
      ],
    },
    {
      id: "run-qml",
      heading: "Try the rotation behind the classifier",
      blocks: [
        p("The classifier's encoding gate is a Y rotation. The widget below applies Ry(π/3) to |0⟩ and measures. Predict P(1) with the formula sin²(x/2) before you run it, and compare the result with the kernel and classifier numbers above. Results use Qiskit's bit order, which for one qubit makes no difference."),
        C.ry,
        p("Now think of x = π/3 as one data point. The model with w = −0.6545 gives f = cos(π/3 − 0.6545) = cos(0.3927) = 0.9239, so the prediction is +1 with a clear margin. Changing x to 3.5 gives cos(2.8455) = −0.9565, a confident −1. The widget makes the one-gate encoding visible, and the table of losses earlier in the lesson tells you how good the choice of w is."),
      ],
    },
    {
      id: "classical-baseline",
      heading: "The fair comparison: a classical model with the same shape",
      blocks: [
        p("A result from a quantum model means little until a classical model with the same flexibility is tested on the same data. I did that for the re-uploading experiment. The quantum model's output is a sum of waves in x, so the natural classical rival is a Fourier regression: fit the labels with a constant plus cos(kx) and sin(kx) terms for k up to K, by ordinary least squares. This needs no optimiser and no random starts, because least squares has a closed-form answer. I used the same 48 points and the same labels."),
        table(
          ["Label frequency", "Highest wave K", "Parameters", "Accuracy", "Squared error"],
          [
            ["1", "1", "3", "1.000", "0.1883"],
            ["1", "2", "5", "1.000", "0.1883"],
            ["2", "1", "3", "0.458", "1.0000"],
            ["2", "2", "5", "1.000", "0.1848"],
            ["2", "3", "7", "1.000", "0.1848"],
          ],
          "Classical Fourier least-squares on the same 48 points. My own NumPy calculation."),
        p("The classical model solves every case it has enough waves for, and does so exactly and instantly. Its squared error for the frequency-2 labels with K = 2 is 0.1848, lower than the best quantum value of 0.2231 that I found with three encodings. The quantum model needed twenty random starts per size to get close, and the K = 1 classical model fails on frequency 2 in the same way that the L = 1 quantum model does. The two families have the same structure: the number of waves is the limit, whether you pay for waves with encodings or with extra columns."),
        p("This does not show that quantum models are worse in general. It shows that on a problem of this kind the quantum circuit is a roundabout way to build a Fourier series, and that a result such as 'the quantum classifier reached 100% accuracy' needs the sentence 'and so does least squares' next to it. If a paper reports a quantum model without a baseline like this one, treat the result as incomplete."),
        h3("Where a quantum model might still help"),
        p("A genuine advantage would need a function class that a quantum circuit represents compactly and a classical model does not, for instance functions whose classical Fourier description has exponentially many terms. Proposals of this kind exist in the literature, and I did not verify any here. The test is always the same pair of questions: can a classical model of similar size represent it, and can it be trained as easily?"),
      ],
    },
    {
      id: "faq-more",
      heading: "More questions people ask",
      blocks: [
        h3("Is a quantum neural network the same as a classical neural network on a quantum computer?"),
        p("No. A classical network multiplies matrices and applies non-linear functions such as ReLU. A quantum circuit model applies unitary gates, which are linear on the state, and gets its non-linearity from the measurement and from how the data is encoded. The two families therefore have different strengths, and the comparison above shows that for simple tasks they overlap."),
        h3("Does QML need error correction?"),
        p("Small models run on noisy devices without it, as in the experiments reported by many groups. Their size is limited by noise, so they stay in the range where classical simulation is easy. Claims about large speed-ups usually assume error-corrected machines, which do not exist at scale yet."),
        h3("Which framework would I use to try QML?"),
        p("PennyLane and Qiskit both provide tools for variational and kernel models. I did not install or run either in this session, so I cannot vouch for the details of their current interfaces. The experiments in this lesson use plain NumPy, and that is enough to understand every number."),
        h3("Is the one-qubit classifier worth running on real hardware?"),
        p("It would be a good first test of the whole workflow, since it needs one qubit and a few circuit runs per data point. The result would mainly measure the device's noise, because the model is too small to learn anything a classical model cannot. I did not run it on hardware."),
        h3("What should I read next?"),
        p("The VQE lesson covers the same training loop in the setting of chemistry, with the shot-noise table that this lesson refers to. The algorithm design patterns lesson puts QML in the context of the other families of algorithms."),
      ],
    },
    {
      id: "faq",
      heading: "Frequently asked questions",
      blocks: [
        h3("Is quantum machine learning faster than classical machine learning?"),
        p("There is no established general speed-up. Some specific proposals were shown to be matched by classical algorithms, and for others the data-loading assumptions are demanding."),
        h3("Can I try it myself?"),
        p("Yes, for tiny models. The one-qubit classifier here needs only a simulator. Real hardware adds noise and shot cost, and I did not run it on hardware."),
        h3("Does QML need a lot of qubits?"),
        p("Small circuit models use few qubits. The expensive part is usually not qubits but the number of repeated circuit runs and the optimisation."),
        h3("Is QML useful for studying quantum data?"),
        p("Some researchers argue that the most natural use is on data that is already quantum, such as outputs of quantum experiments. I mention this as a view found in the literature and did not verify it in a source here."),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["In the one-qubit model, what is f(x; w) for x = 0.2 and w = −0.7?", "cos(0.2 − 0.7) = cos(−0.5) = 0.8776, so the prediction is +1."],
          ["Why does the kernel value reach 0 at d = π?", "The two encoded states are |0⟩ and |1⟩ up to rotation, which are orthogonal, so the overlap is 0."],
          ["Why does loading data limit quantum speed-ups?", "Preparing an arbitrary state with 2ⁿ amplitudes generally takes on the order of 2ⁿ operations."],
          ["What does dequantization mean?", "A classical algorithm is found that matches the quantum one up to polynomial factors, removing the claimed exponential speed-up."],
          ["Name two training difficulties shared with VQE.", "Barren plateaus and shot noise."],
        ),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        ul(
          "QML covers circuit models, quantum kernels and proposed speed-ups of linear algebra.",
          "A one-qubit classifier cos(x + w) trained to w = −0.6545 classified all 24 toy points correctly.",
          "Quantum kernels measure state overlap; the one-qubit kernel is cos²(d/2) and is classically trivial.",
          "Data loading and readout are bottlenecks.",
          "Tang’s 2018 result shows why speed-up claims need a fair classical comparison."
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Machine Learning", url: "https://arxiv.org/abs/1611.09347", publisher: "arXiv / Nature (Biamonte et al., 2016)", note: "Opened the abstract. Review of how quantum information processing might help find patterns in data, and the challenges." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271", publisher: "arXiv (E. Tang, 2018)", note: "Opened the abstract. Classical algorithm matching the quantum one up to polynomial slowdown." },
    { title: "Barren plateaus in quantum neural network training landscapes", url: "https://arxiv.org/abs/1803.11173", publisher: "arXiv / Nature Communications (McClean et al., 2018)", note: "Opened the abstract. Gradients decay exponentially with qubit number for a broad class of circuits." },
    { title: "Variational Quantum Algorithms", url: "https://arxiv.org/abs/2012.09265", publisher: "arXiv (Cerezo et al., 2020)", note: "Opened the abstract. Trainability, accuracy and efficiency as challenges." },
    { title: "Quantum Computing in the NISQ era and beyond", url: "https://arxiv.org/abs/1801.00862", publisher: "arXiv / Quantum (J. Preskill, 2018)", note: "Opened the abstract. 50 to 100 qubits, noise-limited." },
  ],
};
