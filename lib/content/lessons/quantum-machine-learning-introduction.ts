import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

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
