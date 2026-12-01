import type { DeepProfile } from "../deepTypes";

export const quantumKernelEstimation: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The idea behind quantum kernels",
      body: [
        "Kernel methods such as support vector machines classify data by measuring similarity between points in a high-dimensional feature space. They become costly when the feature space is large and the kernel function is expensive to estimate. Havlicek, Corcoles, Temme, Harrow, Kandala, Chow and Gambetta (arXiv 1804.11326) propose encoding the classification problem's feature space into a quantum state, using the large state space of a quantum system to build richer representations.",
        "They propose two techniques: a quantum variational classifier, which uses a parameterised circuit to classify the training data much like a conventional SVM, and a quantum kernel estimator, which estimates the kernel on quantum hardware and then optimises the classifier directly. Both were run on a superconducting processor. The abstract does not state the qubit count, and does not claim a demonstrated speedup or advantage over classical methods.",
      ],
    },
    {
      heading: "How the estimate is obtained",
      body: [
        "For two data points, the circuit prepares the feature state for the first, applies the inverse of the feature-state circuit for the second, and measures the probability of returning to the starting state. That probability is the kernel value. Repeating over all pairs builds the kernel matrix, which a classical SVM then uses. The quantum computer therefore only supplies the similarity numbers.",
      ],
      bullets: [
        "Quantum part: estimate each kernel entry by repeated measurement.",
        "Classical part: train the SVM using the kernel matrix.",
        "Cost: the number of kernel entries grows with the square of the training set, and each needs many shots.",
      ],
    },
    {
      heading: "What is and is not established",
      body: [
        "The paper shows the method works on hardware at small scale. It does not show that quantum kernels beat strong classical models on real datasets. Later research discusses when quantum kernels could be useful and when they would be hard to train or no better than classical ones, but this page did not open those papers, so it makes no claim beyond the original abstract.",
      ],
    },
  ],
  refs: [
    { title: "Supervised learning with quantum enhanced feature spaces", url: "https://arxiv.org/abs/1804.11326v2", publisher: "arXiv (Havlicek et al.)", note: "Opened. Source for the two methods and the no-advantage-claimed statement." },
    { title: "Quantum support vector machine for big data classification", url: "https://arxiv.org/abs/1307.0471v3", publisher: "arXiv (Rebentrost, Mohseni, Lloyd)", note: "Opened. The earlier, matrix-inversion approach." },
  ],
};
