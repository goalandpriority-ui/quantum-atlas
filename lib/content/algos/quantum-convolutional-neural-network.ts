import type { Algorithm } from "../algorithmTypes";

export const quantumConvolutionalNeuralNetworkAlgorithm: Algorithm = {
  slug: "quantum-convolutional-neural-network",
  name: "Quantum Convolutional Neural Network (QCNN)",
  year: "2018 (arXiv 1810.03787); published in Nature Physics in 2019",
  inventor: "Iris Cong, Soonwon Choi and Mikhail D. Lukin",
  category: "machine-learning",
  speedupType: "none-proven",
  difficulty: 4,
  summary: "A layered quantum circuit for classifying quantum states: translation-invariant two-qubit gates (convolution) alternate with layers that measure some qubits and use the outcomes to rotate their neighbours (pooling), so the register halves or thirds at each layer and a single qubit is read at the end. Its parameter count grows as log N for N input qubits, and no speed-up over classical methods has been proved.",
  problem: "The input is an unknown quantum state of N qubits, usually the output of an experiment or of a quantum simulation, and the task is to assign it a label: for example, whether a spin chain’s ground state lies in a symmetry-protected topological (SPT) phase or in an ordinary paramagnetic phase. A full description needs about 2^N numbers, and measuring one hand-chosen observable may need many repetitions near a phase boundary. Cong, Choi and Lukin asked how to build a trainable circuit that reads such states with few parameters and few measurements.",
  howItWorks: "A convolution layer applies the same two- or three-qubit unitary across the whole register in a brick pattern. A pooling layer then measures a fixed fraction of the qubits (two of every three in the original paper, one of every two in most later ones) and applies a single-qubit rotation to each surviving neighbour, chosen by the measured bit. This repeats until a few qubits remain, a final unitary acts on them, and one qubit is measured; its outcome probability is the classifier’s output. The unitaries are trained by minimising a loss over labelled example states. Because every layer reuses one set of parameters and the register shrinks geometrically, the total number of parameters is proportional to the number of layers, which is about log N.",
  realWorldImpact: "Its main demonstrated use is recognising phases of matter in small simulated or prepared spin chains. One hardware experiment is documented in the sources checked: Herrmann and co-authors (ETH Zurich, Nature Communications 2022) ran a fixed, untrained one-layer QCNN on seven superconducting qubits and found that it identified the SPT phase more reliably than measuring the string order parameter directly. A 2024 analysis by Bermejo and co-authors argues that QCNNs on the standard benchmarks can be simulated classically from measurement data, so no practical advantage has been shown.",
  lastUpdated: "December 27, 2026",
  overview: [
    "A quantum convolutional neural network (QCNN) is a quantum circuit shaped like the feature-extraction stack of a classical convolutional network. It takes a quantum state in, applies alternating convolution and pooling layers that shrink the register, and returns a measured bit whose probability is the prediction. Iris Cong, Soonwon Choi and Mikhail Lukin of Harvard proposed it in an arXiv preprint in October 2018, published in Nature Physics in 2019.",
    "The design was aimed at quantum data. Its first test was recognising whether a spin chain’s ground state lies in a symmetry-protected topological phase, a kind of order that no single local measurement detects. Cong and co-authors showed that a hand-built QCNN for this task acts like the multiscale entanglement renormalisation ansatz (MERA) run in reverse, and that its measurements can be read as rounds of error-correction syndrome extraction.",
    "Two later results shape how the model is seen. Pesah and co-authors proved in 2021 that randomly initialised QCNNs do not suffer from barren plateaus: their gradients shrink at most polynomially with the number of qubits. Bermejo and co-authors argued in 2024 that the same structure lets a classical computer reproduce what QCNNs do on the usual benchmarks, given classical shadows of the input states, and simulated QCNN workflows on up to 1,024 qubits. This page explains both and works an original eight-qubit example.",
  ],
  history: [
    "Classical convolutional networks, which share one small filter across all positions of an image and downsample between layers, were the starting point. Cong, Choi and Lukin’s 2018 preprint carried that template into circuits: a translation-invariant quasi-local unitary in place of the filter, and measurement-controlled corrections in place of max-pooling.",
    "Pesah, Cerezo, Wang, Volkoff, Sornborger and Coles posted their trainability analysis in November 2020; it appeared in Physical Review X in 2021. Caro and co-authors (posted November 2021) bounded the generalisation error of models with T trainable gates by roughly √(T/N) for N training points and used QCNN phase classification as an example where very few training states suffice.",
    "Herrmann and colleagues at ETH Zurich and FAU Erlangen-Nürnberg (posted September 2021, Nature Communications 2022) gave the first hardware realisation in the sources checked here, on a seven-transmon processor. Cerezo and co-authors (December 2023) asked whether provable absence of barren plateaus implies classical simulability, and Bermejo, Braccia, Rudolph, Holmes, Cincio and Cerezo (August 2024, revised February 2026) applied that question to QCNNs directly.",
  ],
  intuition: [
    "Think of a phase of matter as a pattern that survives coarse-graining. A classical image classifier repeatedly summarises small patches and throws away detail; a QCNN does the same to a quantum state. Each convolution makes nearby qubits share information, and each pooling step measures some of them, keeping the outcome as a classical bit that steers a correction on the qubit that stays.",
    "For the SPT phase of a cluster-state chain, the relevant pattern is a string order: the product Z X X … X Z along a segment has expectation close to +1 inside the phase and decays outside. Cong and co-authors showed that their exact QCNN effectively measures a weighted sum of exponentially many such strings at all length scales at once, and that pooling corrects sparse local errors on the way. That is why one output qubit can carry a sharper signal than any single string.",
    "Pooling halves (or thirds) the register at each step, so a chain of N qubits needs only about log₂ N layers, and measurement supplies a cheap non-linearity.",
  ],
  steps: [
    "Input: N qubits holding the state to be classified. Classical data must first be encoded by a feature map.",
    "Convolution: apply one parameterised two-qubit unitary to neighbouring pairs in a brick pattern, the same unitary everywhere in the layer.",
    "Pooling: measure one qubit of each pair (or two of each triple) and apply a parameterised single-qubit rotation V₀ or V₁ to its kept neighbour, depending on the outcome. Equivalently, apply a controlled rotation and discard the control.",
    "Repeat convolution and pooling on the surviving qubits until one or a few remain; optionally apply a final fully connected unitary to them.",
    "Measure the output qubit in the Z basis many times. The estimate of ⟨Z⟩, or of the probability of 0, is the classifier’s score; its sign or a threshold gives the label.",
    "Training: for labelled example states, compute a loss (mean squared error or cross-entropy) from the scores and adjust the parameters with a classical optimiser, using finite differences, the parameter-shift rule or a gradient-free method.",
  ],
  workedExample: [
    "For this page we built an eight-qubit QCNN with three convolution–pooling layers (8 → 4 → 2 → 1 qubits), each sharing one general two-qubit unitary (15 parameters) and one pooling unit (two single-qubit rotations of 3 parameters each): 21 parameters per layer, 63 in total. The inputs are exact ground states of the cluster-Ising chain H = −Σ (Zᵢ₋₁XᵢZᵢ₊₁ + h₁Xᵢ + h₂XᵢXᵢ₊₁), in the open-boundary convention of Herrmann and co-authors. We trained on 20 states on the line h₂ = 0 (h₁ = 0, 0.1, …, 2.0, without 1.0), labelled SPT for h₁ < 1.",
    "All eight random starts classified the training states correctly. The best network’s score ⟨Z⟩ falls from +0.820 at h₁ = 0 to −0.272 at h₁ = 1.1, and on an unseen line (h₁ = 0.5, h₂ from −0.2 to 0.8) it labelled all 11 states correctly against the boundary h₂ = 0.423 that Cong and co-authors report, crossing zero at h₂ = 0.440. A threshold on one string order parameter missed one of the 11. Run as a dynamic circuit on Qiskit Aer, the network reproduced the exact scores within shot noise. The deep sections give every table.",
  ],
  complexity: [
    { label: "Layers", value: "⌈log₂ N⌉ convolution–pooling pairs with 2-to-1 pooling (log₃ N with the original 3-to-1 pooling); 3 layers for N = 8, 10 for N = 1,024" },
    { label: "Parameters, shared weights", value: "A constant c per layer, so c · log₂ N; with this page’s c = 21, that is 63 at N = 8 and 210 at N = 1,024 (counted for this page)" },
    { label: "Parameters, unshared", value: "One set per gate: (2N − 2 − log₂ N) convolution gates and N − 1 pooling units for a brick-pattern QCNN with N a power of 2; 207 parameters at N = 8 and 36,678 at N = 1,024 with this page’s gate choice" },
    { label: "Circuit depth", value: "O(log N) layers of constant depth, assuming gates between surviving qubits; nearest-neighbour hardware adds routing" },
    { label: "Measurements per prediction", value: "About z²(1 − m²)/m² shots to resolve the sign of an output with mean m at confidence z; 35 shots at m = 0.313 but 296 at m = 0.113 for z = 1.96 (our worked example)" },
    { label: "Gradient variance at random start", value: "Vanishes no faster than polynomially in N (Pesah and co-authors, 2021, for QCNNs with independent random blocks), in contrast to the exponential decay of a barren plateau" },
    { label: "Classical simulation", value: "Bermejo and co-authors (2024) report shadow-based classical surrogates for QCNNs on up to 1,024 qubits on standard phase-classification benchmarks; this is an average-case, heuristic result, not a worst-case simulation" },
  ],
  hardwareNeeds: [
    "Mid-circuit measurement with fast feed-forward is the natural way to implement pooling. Without it, controlled rotations (extra two-qubit gates) or end-of-circuit measurement with classical post-processing, as Herrmann and co-authors used, do the same job.",
    "Later layers act on qubits that were originally far apart (distance 2, then 4, and so on), so on a line or grid with nearest-neighbour coupling the circuit needs SWAP routing or a qubit layout matched to the hierarchy.",
    "The input state has to be prepared on the device, and that usually costs more than the QCNN itself; Herrmann and co-authors used a 19-angle variational circuit to reach over 90% fidelity with seven-qubit ground states.",
  ],
  applications: [
    "Quantum phase recognition: telling SPT, paramagnetic and other phases apart in one-dimensional spin chains, the task in both the original paper and the ETH Zurich experiment.",
    "Learning error-correcting codes: Cong and co-authors optimised a nine-qubit, two-layer QCNN as an encoder and decoder for one logical qubit and report a lower logical error than known codes under anisotropic and correlated noise models.",
    "Classifying classical data after encoding, such as small images in the Qiskit Machine Learning tutorial (eight-pixel images of horizontal and vertical lines). Here the encoding dominates and no advantage has been shown.",
    "Testbeds for trainability, generalisation and classical-simulability theory.",
  ],
  limitations: [
    "No proven speed-up. The original paper reports fewer samples than string order parameters near a phase transition, but that is a comparison with one measurement strategy, not with the best classical method.",
    "Classical simulability: Bermejo and co-authors show that randomly initialised QCNNs mostly use low-weight (few-body) information in the input, and that the standard datasets can be classified from that information alone, which a classical surrogate can do from classical shadows.",
    "Data must already be quantum, or be loaded by an encoding circuit whose cost and expressivity limit the model.",
    "Hardware results are small: one experiment on seven qubits with a fixed, untrained depth-1 circuit in the sources checked here.",
  ],
  misconceptions: [
    "“A QCNN processes images faster than a classical CNN.” No such result exists; the design targets quantum states.",
    "“No barren plateau means a quantum advantage.” The same locality that keeps gradients large is what lets classical surrogates reproduce QCNN behaviour on the standard benchmarks.",
    "“Pooling requires mid-circuit measurement.” By the deferred-measurement principle, a measure-then-rotate step equals a controlled rotation followed by ignoring the control qubit; our Qiskit run checks this numerically.",
    "“log N parameters means a log N-sized circuit.” The parameter count is logarithmic only because weights are shared; the number of gates still grows roughly as 2N.",
  ],
  howItCompares: [
    "Against a classical CNN: both share weights and downsample, but a QCNN acts linearly on amplitudes between measurements, takes a quantum state rather than an array as input, and gets its non-linearity from measurement and from the input encoding.",
    "Against other quantum classifiers on this site: the variational quantum classifier uses an unstructured layered ansatz, and quantum kernel estimation and the quantum support vector machine compute state overlaps for a classical learner. The QCNN’s distinguishing feature is its shrinking, hierarchical structure, which is what gives the trainability guarantee. The quantum autoencoder also discards qubits, but to compress states rather than to classify them.",
    "Against a measured order parameter: in our example one string order threshold matched the QCNN on the training line and missed one test point. Training methods such as quantum natural gradient apply to QCNNs as to any parameterised circuit.",
  ],
  whyItMatters: [
    "The QCNN is the clearest example of a quantum neural network whose structure comes from physics (renormalisation and error correction) rather than from hardware convenience, and it is one of the few with a proof that random initialisation does not lead to a barren plateau.",
    "It is also the main case study for a tension in current quantum machine learning: the properties that make a circuit trainable tend to make it classically simulable. Whether some QCNN-like model can be both trainable and hard to simulate on a useful task is an open question.",
  ],
  faq: [
    {
      q: "Is a quantum convolutional neural network faster than a classical CNN?",
      a: "No speed-up has been proved or demonstrated. The QCNN was proposed for classifying quantum states, where the comparison is with measuring order parameters or with classical surrogates, and Bermejo and co-authors (2024) report that classical shadow-based surrogates reproduce QCNN performance on the standard phase benchmarks at up to 1,024 qubits.",
    },
    {
      q: "Why do QCNNs not have barren plateaus?",
      a: "Pesah and co-authors (Physical Review X, 2021) proved that for QCNNs with independently random blocks the gradient variance vanishes no faster than polynomially in the number of qubits. In our 4-, 8- and 16-qubit simulation the QCNN gradient variance fell by a factor of about 320, against about 120,000 for a brick-wall circuit of depth N.",
    },
    {
      q: "How many parameters does a QCNN have?",
      a: "With one shared set of gates per layer, a constant number per layer times about log₂ N layers. Our eight-qubit network has 21 parameters per layer and 63 in total; the same design at 1,024 qubits would have 210.",
    },
    {
      q: "What is the pooling layer in a QCNN?",
      a: "Pooling measures some qubits and applies a rotation to each neighbouring kept qubit depending on the outcome, so the register shrinks by a factor of two or three. The same layer can be built from controlled rotations without measurement. Our Qiskit Aer run of a two-qubit case gave ⟨Z⟩ = 0.4462 from one million shots with mid-circuit measurement, against 0.4449 exact for the controlled version.",
    },
    {
      q: "Has a QCNN been run on a real quantum computer?",
      a: "Yes, at small scale. Herrmann and co-authors (Nature Communications, 2022) ran a one-layer QCNN with fixed gates on seven superconducting qubits at ETH Zurich. They report an average deviation from the ideal output of 0.23 for the QCNN against 0.34 for the directly measured string order parameter, and a threefold reduction in the number of required measurements.",
    },
    {
      q: "Can a QCNN classify MNIST or other images?",
      a: "It can be trained on images after a feature map encodes them, as in the Qiskit Machine Learning tutorial with eight-pixel line images (reported 88.57% training and 93.33% test accuracy). Bermejo and co-authors report that on MNIST, Fashion-MNIST and similar data with simulable encodings no quantum resources are needed at all.",
    },
    {
      q: "Why is the cluster state the standard test case?",
      a: "The one-dimensional cluster state is the exact ground state of the ZXZ Hamiltonian and the reference point of an SPT phase protected by a Z₂ × Z₂ symmetry. It has no local order parameter, only a string order, and Cong and co-authors built an exact QCNN that recognises it.",
    },
  ],
  related: ["variational-quantum-classifier", "quantum-autoencoder", "quantum-kernel-estimation", "quantum-support-vector-machine", "quantum-natural-gradient", "quantum-generative-adversarial-network"],
  relatedLearnSlug: "quantum-machine-learning-introduction",
  lessonLinks: [
    { slug: "quantum-machine-learning-introduction", title: "Quantum Machine Learning: An Honest Introduction with a Worked One-Qubit Classifier" },
    { slug: "variational-circuit-expressivity", title: "Variational Circuit Expressivity" },
    { slug: "tensor-networks", title: "Tensor Networks" },
    { slug: "the-nisq-era", title: "The NISQ Era" },
  ],
  termLinks: [
    { slug: "quantum-neural-network", title: "Quantum Neural Network" },
    { slug: "barren-plateau", title: "Barren Plateau" },
    { slug: "cluster-state", title: "Cluster State" },
    { slug: "mid-circuit-measurement", title: "Mid-Circuit Measurement" },
    { slug: "quantum-machine-learning", title: "Quantum Machine Learning" },
  ],
};
