import type { Algorithm } from "../algorithmTypes";

export const quantumKernelEstimationAlgorithm: Algorithm = {
  slug: "quantum-kernel-estimation",
  name: "Quantum Kernel Estimation",
  year: "2018 (Schuld and Killoran; Havlíček and coauthors, arXiv); 2019 (published)",
  inventor: "Vojtěch Havlíček, Antonio Córcoles, Kristan Temme, Aram Harrow, Abhinav Kandala, Jerry Chow, and Jay Gambetta; Maria Schuld and Nathan Killoran",
  category: "machine-learning",
  speedupType: "none-proven",
  difficulty: 4,
  summary: "Uses quantum circuits to compute inner products between quantum feature maps, potentially enabling support vector machines to classify data that is hard to separate classically.",
  problem: "Classical kernel methods struggle with high-dimensional feature spaces. Quantum feature maps can create exponentially large feature spaces that may be classically hard to compute.",
  howItWorks: "Encodes classical data into quantum states using a parameterized circuit (feature map). Computes the kernel (inner product) between data points by running the circuits on a quantum processor and measuring overlap.",
  realWorldImpact: "Active research area for quantum ML advantage — some datasets with quantum structure show separation from classical kernels, though finding practical datasets remains an open problem.",
  lastUpdated: "September 30, 2026",
  overview: [
    "A kernel is a function that measures how similar two data points are, and many machine learning methods, including support vector machines, use kernels to separate data that is not linearly separable in its original form. Quantum kernel estimation uses a quantum computer to compute a kernel by mapping each data point into a quantum state and measuring the overlap between the states for two points.",
    "The hope is that quantum states live in a space so large and so structured that kernels built from them capture patterns classical kernels cannot. The challenge, as the field has found, is that this larger space is also harder to use, and no quantum kernel has yet outperformed good classical methods on real data.",
  ],
  history: [
    "Havlíček and colleagues at IBM and Schuld and Killoran at Xanadu proposed the idea in 2018, and both papers appeared in 2019, the first in Nature under the title Supervised Learning with Quantum-Enhanced Feature Spaces and the second in Physical Review Letters. Havlíček's team implemented the method on a two-qubit superconducting processor and classified small artificial datasets.",
    "Theory developed quickly. Schuld showed in 2021 that many quantum machine learning models can be understood as kernel methods. Liu, Arunachalam, and Temme proved a rigorous quantum advantage for a classification task based on the discrete logarithm problem in 2021. Huang and coauthors showed in the same year that classical models given training data can compete with quantum ones on many tasks. Thanasilp, Wang, Cerezo, and Holmes described exponential concentration of quantum kernels in 2022, which explains why many natural quantum kernels fail to be useful as the number of qubits grows.",
  ],
  intuition: [
    "A kernel method never works with the data in its raw form. It works with the matrix of pairwise similarities between all training points. If the similarity function corresponds to an inner product in some feature space, then the learning algorithm effectively operates in that space, without ever writing down the features.",
    "A quantum feature map is a circuit U of x that prepares a quantum state from a data point x. The kernel between two points is the squared overlap between their states. To estimate it, you run the circuit for x, then the inverse of the circuit for z, and measure the probability of returning to the all-zeros state. That probability equals the squared overlap.",
    "The Havlíček feature map applies Hadamard gates, then phase rotations that depend on the data, then Hadamard gates and a second round of data-dependent phases. Circuits of this kind are related to IQP circuits, which are believed hard to simulate classically. If the useful structure in the data lines up with what such a feature map highlights, the quantum kernel could in principle be useful.",
  ],
  steps: [
    "Choose a feature map circuit U of x that encodes a classical data point x into an n-qubit state.",
    "For each pair of training points x and z, run the circuit U of x followed by the inverse of U of z on the zero state, and measure all qubits in the computational basis.",
    "Estimate the kernel entry as the fraction of measurements that give the all-zeros string, using many shots per pair.",
    "Assemble the estimates into a kernel matrix for all pairs of training points, with the number of pairs growing as the square of the data set size.",
    "Train a classical kernel machine, such as an SVM, on this kernel matrix to find the decision boundary.",
    "To classify a new point, compute its kernel values against the support vectors with the same circuits and apply the trained classifier.",
  ],
  workedExample: [
    "For a data set of 100 training points, the kernel matrix has 100 times 99 over 2, about 4,950 independent entries. If each entry needs 1,000 shots to reach a standard error of about 1.5 percent, the total is about five million circuit executions. That is feasible on a cloud device, but it grows quadratically with the training set size.",
    "In the original IBM demonstration, two-dimensional data points were encoded on two qubits, and the classifier achieved high accuracy on a synthetic data set designed to match the feature map. The result showed that the pipeline works, but a classical kernel could also separate that data easily.",
  ],
  complexity: [
    { label: "Circuit evaluations for training", value: "O(N squared) kernel entries for N training points, each with 1 over epsilon squared shots" },
    { label: "Classical processing", value: "Training an SVM on an N by N kernel matrix costs about N squared to N cubed" },
    { label: "Prediction", value: "One circuit evaluation per support vector for each new point" },
    { label: "Concentration", value: "Kernel values can concentrate exponentially around a constant as qubits increase, requiring exponentially many shots" },
    { label: "Proven advantage", value: "Exists for specially constructed tasks, such as those based on the discrete logarithm" },
  ],
  hardwareNeeds: [
    "A quantum processor with enough qubits and fidelity to run the feature-map circuits and their inverses.",
    "Large numbers of shots, with fast execution, since the number of kernel entries grows quadratically.",
    "A classical computer to train the kernel machine.",
  ],
  applications: [
    "Classification and regression with kernel methods, in research studies on synthetic and small real data sets.",
    "Particle physics event classification and materials property prediction in exploratory projects.",
    "Studying quantum advantage in learning with specially structured data.",
    "Quantum data classification, where the inputs are already quantum states.",
  ],
  limitations: [
    "No quantum kernel has beaten strong classical methods on practical data.",
    "Exponential concentration makes many natural feature maps untrainable at scale.",
    "The quadratic number of circuit evaluations is costly.",
    "Noise reduces the contrast of the kernel and degrades performance.",
  ],
  misconceptions: [
    "Using a quantum computer to compute a kernel does not guarantee a better classifier.",
    "A larger feature space is not automatically more useful. It must match the structure of the data.",
    "The quantum part only computes the kernel. Training and prediction are classical.",
  ],
  howItCompares: [
    "The quantum support vector machine of Rebentrost and coauthors uses quantum linear algebra to train the SVM, rather than quantum circuits to compute the kernel.",
    "Classical kernels such as the radial basis function are cheap and effective.",
    "Variational quantum classifiers train a circuit directly instead of using a fixed feature map.",
  ],
  whyItMatters: [
    "Quantum kernels gave quantum machine learning a clear and rigorous framework. They pose the central question of the field: is there data for which quantum feature spaces help? The provable separations and the concentration results are the main guides to answering it.",
    "They also show how a model can be tested without waiting for large hardware, because the kernel matrix is a well-defined object that can be compared with classical alternatives.",
  ],
  faq: [
    { q: "What is a quantum kernel?", a: "A similarity function between data points computed from the overlap of quantum states that encode them using a circuit called a feature map." },
    { q: "How is it estimated?", a: "By running the feature map for one point and the inverse of the feature map for another, and measuring the probability of the all-zeros outcome." },
    { q: "Do quantum kernels beat classical ones?", a: "Not on practical data so far. There are proofs of advantage only for contrived tasks." },
    { q: "What is exponential concentration?", a: "A phenomenon in which kernel values for different data points become nearly identical as the number of qubits grows, making them hard to distinguish." },
    { q: "Can I try it?", a: "Yes. Libraries such as Qiskit Machine Learning and PennyLane include quantum kernels that run on simulators and cloud hardware." },
  ],
  related: [
    "quantum-support-vector-machine",
    "swap-test",
    "quantum-anomaly-detection",
    "quantum-generative-adversarial-network",
  ],
};
