import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const quantumNeuralNetwork: DictionaryTerm = {
  slug: "quantum-neural-network",
  term: "Quantum Neural Network (QNN)",
  shortDefinition: "A parameterised quantum circuit trained like a neural network: data are encoded into a quantum state, a sequence of gates with adjustable angles transforms it, and a measured expectation value serves as the output. Parameters are tuned by a classical optimiser to fit labelled data. QNNs can be trained on small problems, but for many circuit choices the gradients shrink exponentially with the number of qubits (barren plateaus), which is a central obstacle.",
  category: "Algorithms",
  definition: "Farhi and Neven introduced the term in 2018 for a circuit made of a sequence of parameter-dependent unitaries acting on an input state, with a single Pauli operator measured on a designated readout qubit; the measured value predicts a binary label. The parameters are trained by supervised learning on labelled data, either classical bit strings loaded as basis states or quantum states. In their simulated example, a 17-qubit QNN (16 data qubits from 4 × 4 downsampled MNIST images plus one readout qubit) with 96 parameters learned to tell 3s from 6s with about 2% error. Since then 'QNN' has broadly come to mean a variational quantum circuit used as a machine-learning model: an encoding stage (angle encoding, feature maps or data re-uploading), trainable layers, and measurement. Training relies on estimating gradients from measurements, for example with the parameter-shift rule. The biggest known obstacle is the barren plateau found by McClean and co-authors: for circuits random enough to form approximate 2-designs, the variance of every gradient component falls exponentially with qubit number, so the number of shots needed to see any slope grows exponentially. Abbas and co-authors argued, using the effective dimension, that some QNNs can be more expressive and better conditioned than comparable classical networks, but whether QNNs give a practical learning advantage remains open.",
  technicalDefinition: "Model: f_θ(x) = ⟨ψ(x)|U†(θ) M U(θ)|ψ(x)⟩ with encoding |ψ(x)⟩, trainable U(θ) = Π_l U_l(θ_l), observable M (Farhi and Neven: Y on the readout qubit, label prediction from its sign). Loss example: 1 − l(z)⟨Y_{n+1}⟩. Gradient by parameter shift for Pauli-rotation gates: ∂f/∂θ_k = ½[f(θ_k + π/2) − f(θ_k − π/2)]. Barren plateau (McClean et al.): if the circuit parts before or after parameter θ_k form unitary 2-designs, then E[∂_kE] = 0 and Var[∂_kE] decays exponentially in n; Chebyshev's inequality then bounds the probability of a gradient larger than ε by Var/ε². Effective dimension (Abbas et al.): a capacity measure built from the Fisher information spectrum, used to derive a generalisation bound.",
  analogy: "A row of adjustable mirrors in a light path, with a detector at the end. You shine in a pattern (the data), and tune the mirrors until the detector lights up for one class and stays dark for the other. With many mirrors set randomly, though, small adjustments barely change the detector reading, so you cannot tell which way to turn them: that is the barren plateau.",
  useCases: [
    "Binary and multiclass classification of small classical or quantum datasets",
    "Learning properties of quantum states produced by other quantum devices",
    "Testbed for trainability questions such as barren plateaus and initialisation",
    "Components inside hybrid quantum–classical models",
  ],
  relatedTerms: [
    { slug: "barren-plateau", term: "Barren Plateau" },
    { slug: "parameter-shift-rule", term: "Parameter-Shift Rule" },
    { slug: "variational-quantum-algorithm", term: "Variational Quantum Algorithm" },
    { slug: "data-re-uploading", term: "Data Re-uploading" },
    { slug: "feature-map", term: "Feature Map" },
    { slug: "angle-encoding", term: "Angle Encoding" },
    { slug: "quantum-machine-learning", term: "Quantum Machine Learning" },
  ],
  misconceptions: [
    "A QNN is not a neural network running on qubits neuron by neuron. It is a parameterised unitary circuit; there are no non-linear activation functions inside, and non-linearity comes from encoding and measurement.",
    "More qubits and deeper random circuits do not automatically help. McClean et al. showed that sufficiently random circuits produce exponentially vanishing gradients.",
    "Training on hardware is not cheap. Each gradient component needs repeated circuit runs, and each run needs many shots.",
    "A good result on simulated small data is not a quantum advantage. Farhi and Neven themselves note their digits task is easily handled by classical networks.",
  ],
  comparison: [
    "QNN vs classical neural network: a QNN's layers are unitary and linear on the state; a classical network has non-linear activations between layers.",
    "QNN vs quantum kernel method: a QNN trains circuit parameters; a kernel method fixes the feature map and trains a classical SVM on estimated overlaps.",
    "Random vs structured initial circuits: McClean et al. conclude that random circuits, though simple and hardware-efficient, are unsuitable as starting points beyond a few qubits, and that alternatives need to be studied.",
    "QNN vs data re-uploading classifier: a re-uploading model repeats the encoding between trainable layers, which widens the set of functions it can represent (Schuld, Sweke and Meyer; Pérez-Salinas et al.).",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Introduced", value: "Farhi and Neven, 2018: readout qubit, Pauli measurement as label predictor" },
    { label: "Their MNIST test", value: "17 qubits, 96 parameters, 3 vs 6, about 2% error (simulation)" },
    { label: "Barren plateau", value: "Gradient variance falls exponentially in n for 2-design-like circuits (McClean et al.)" },
    { label: "Our simulation", value: "Var[∂E] ≈ 0.091 at n = 2 → 0.00039 at n = 10, about 2^−n" },
    { label: "Capacity measure", value: "Effective dimension from the Fisher information (Abbas et al.)" },
  ],
  article: [
    {
      h: "Farhi and Neven's design",
      p: [
        "In the original proposal, an n-bit string z is loaded as the basis state |z⟩ on n qubits, with one extra readout qubit. A sequence of unitaries, each acting on a few qubits and depending on one angle θ, transforms the state, and Y is measured on the readout qubit. The average of that measurement predicts the label, and training lowers a loss that compares it with the true label.",
        "They showed that any Boolean label function can be represented with two-qubit gates, though for some functions the circuit must be exponentially long, so real learning depends on the data having structure. They also showed in simulation that adding 10% label noise did not stop learning.",
        "For real data they used MNIST images downsampled to 4 × 4 pixels, keeping only 3s and 6s. After removing 197 bit strings that appeared under both labels, the training set had 6,031 samples. A 17-qubit QNN with three layers of ZX and three of XX gates (96 parameters) reached about 2% classification error. A small classical network with 174 weights also had no trouble, and the authors say plainly that the task is easy classically: the point was to show that a QNN can learn real data.",
      ],
    },
    {
      h: "Barren plateaus, reproduced",
      p: [
        "McClean et al. studied random parameterised circuits: a layer of R_y(π/4) gates, then many layers of single-qubit rotations about a randomly chosen axis (X, Y or Z) with random angles, each followed by a ladder of CZ gates, with cost E = ⟨Z₁Z₂⟩. If the circuit is random enough to behave like a unitary 2-design, the average gradient is zero and its variance shrinks exponentially with the number of qubits.",
        "We reproduced this setup in NumPy with 100 layers and computed the gradient of ⟨Z₁Z₂⟩ with respect to one randomly chosen parameter, using the parameter-shift rule, for 200 random circuits at each size. The variance fell from 0.0914 (n = 2) to 0.0279 (4), 0.0062 (6), 0.0015 (8) and 0.00039 (10). A straight-line fit of log₂(variance) against n gave slope −1.00: the variance halves with each extra qubit.",
        "Extrapolating that fit to n = 50 (our extrapolation, not a simulation) gives variance about 3.5 × 10⁻¹⁶, a typical gradient of about 2 × 10⁻⁸. Resolving that from shot noise would need on the order of 1/variance ≈ 3 × 10¹⁵ shots per gradient component. This is why random, deep, global circuits are considered untrainable at scale.",
      ],
      table: {
        head: ["Qubits n", "Var[∂E/∂θ]", "Ratio to previous", "Shots ~ 1/Var"],
        rows: [
          ["2", "0.0914", "—", "11"],
          ["4", "0.0279", "3.3", "36"],
          ["6", "0.0062", "4.5", "161"],
          ["8", "0.0015", "4.2", "678"],
          ["10", "0.00039", "3.8", "2,582"],
        ],
        caption: "QuantumAtlas NumPy simulation of McClean et al.'s random-circuit setup (R_y(π/4) start, random-axis rotations, CZ ladder, 100 layers, cost Z₁Z₂), 200 circuits per size, 10 December 2026.",
      },
    },
    {
      h: "Capacity and the open question",
      p: [
        "Abbas et al. approached QNNs from the other side: how expressive are they, and how well do they generalise? They used the effective dimension, a capacity measure based on the Fisher information, proved a generalisation bound with it, and reported that certain QNNs achieve a higher effective dimension than comparable classical networks, with a more evenly spread Fisher information spectrum that suggests better trainability for those models.",
        "These results do not contradict barren plateaus; they concern particular, carefully chosen architectures. Taken together, these papers point to design choices that matter: how data are encoded (see data re-uploading) and how deep and how random the trainable circuit is.",
        "What has not been shown is a practical learning task where a QNN on real hardware beats the best classical method. That remains the field's main open question.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Parameter-shift gradient",
      setup: "A QNN output is f(θ) = cos θ (one R_y gate, measuring Z). Compute ∂f/∂θ at θ = 0.4 by parameter shift.",
      steps: [
        "f(0.4 + π/2) = cos(1.9708) = −0.3894.",
        "f(0.4 − π/2) = cos(−1.1708) = 0.3894.",
        "½(−0.3894 − 0.3894) = −0.3894 = −sin 0.4.",
      ],
      result: "−0.3894, exactly the analytic derivative. On hardware each of the two values is estimated from shots.",
    },
    {
      title: "Chebyshev bound on a flat landscape",
      setup: "At n = 10 our gradient variance was 3.9 × 10⁻⁴. Bound the probability that a gradient component exceeds 0.1 in magnitude.",
      steps: [
        "Chebyshev: P(|∂E| ≥ ε) ≤ Var/ε².",
        "3.9 × 10⁻⁴ / 0.01 = 0.039.",
      ],
      result: "At most about 4%. McClean et al. use this argument to show that most random initialisations land on a plateau.",
    },
    {
      title: "Parameters in Farhi and Neven's MNIST QNN",
      setup: "Each full layer of ZX or XX gates couples the readout qubit with each of the 16 data qubits, one angle each. How many parameters for 3 ZX + 3 XX layers?",
      steps: [
        "16 angles per layer.",
        "6 layers × 16 = 96.",
      ],
      result: "96 parameters, compared with 174 weights in their small classical baseline network.",
    },
  ],
  practice: [
    { q: "What is measured to read out a label in Farhi and Neven's QNN?", a: "A single Pauli operator (Y) on a designated readout qubit." },
    { q: "What happens to gradient variance in a barren plateau?", a: "It decays exponentially with the number of qubits." },
    { q: "Which circuit property did McClean et al. link to barren plateaus?", a: "Being (approximately) a unitary 2-design." },
    { q: "How many qubits did the MNIST QNN simulation use?", a: "17: 16 data qubits and one readout qubit." },
    { q: "Why did McClean et al. call random circuits unsuitable as starting points?", a: "Beyond a few qubits, almost all random initialisations sit on a plateau where gradients are exponentially small and cannot be resolved with a reasonable number of shots." },
  ],
  tryIt: [
    { label: "Barren plateau", href: "/dictionary/barren-plateau" },
    { label: "Parameter-shift rule", href: "/dictionary/parameter-shift-rule" },
    { label: "Data re-uploading", href: "/dictionary/data-re-uploading" },
  ],
  sources: [
    {
      label: "Farhi and Neven, Classification with Quantum Neural Networks on Near Term Processors, arXiv:1802.06002",
      note: "arXiv abstract page and PDF opened 10 December 2026. QNN definition, readout qubit, Boolean-function representation, 10% label noise, MNIST 3 vs 6 setup (17 qubits, 6,031 samples, 96 parameters, about 2% error), classical baseline.",
      href: "https://arxiv.org/abs/1802.06002",
    },
    {
      label: "McClean, Boixo, Smelyanskiy, Babbush and Neven, Barren plateaus in quantum neural network training landscapes, arXiv:1803.11173",
      note: "arXiv abstract page and PDF opened 10 December 2026. 2-design argument, exponential decay of gradient variance, Z₁Z₂ numerical example.",
      href: "https://arxiv.org/abs/1803.11173",
    },
    {
      label: "Abbas et al., The power of quantum neural networks, arXiv:2011.00027",
      note: "arXiv abstract page and PDF opened 10 December 2026. Effective dimension, Fisher information spectrum, generalisation bound.",
      href: "https://arxiv.org/abs/2011.00027",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Barren-plateau simulation (n = 2–10, 100 layers, 200 circuits each), log-linear fit and n = 50 extrapolation, parameter-shift example, computed with NumPy on 10 December 2026. Simulation, not hardware.",
    },
  ],
};
