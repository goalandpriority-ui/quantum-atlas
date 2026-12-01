import type { DeepProfile } from "../deepTypes";

export const quantumSupportVectorMachine: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The original claim",
      body: [
        "Rebentrost, Mohseni and Lloyd's 'Quantum support vector machine for big data classification' (arXiv 1307.0471, Physical Review Letters 113, 130503) claims a quantum version of the support vector machine whose complexity is logarithmic in the size of the vectors and the number of training examples. They claim an exponential speedup over classical sampling methods in cases where those methods need polynomial time. The approach relies on a matrix-inversion step applied to the kernel matrix of the training data, using a technique for exponentiating non-sparse matrices.",
        "This is the authors' claim as stated in the abstract. This page did not verify it against the full paper, and it should be read together with the caveats below.",
      ],
    },
    {
      heading: "A second, different idea: quantum kernels on today's hardware",
      body: [
        "Do not confuse this with the later approach by Havlicek and colleagues (arXiv 1804.11326, Nature 2019), which does not rely on matrix inversion. They encode data into a quantum state, then propose a quantum variational classifier and a quantum kernel estimator, both run on a superconducting processor. Their abstract does not claim a demonstrated speedup over classical methods and presents the methods as tools for applying NISQ-era computers to machine learning. See the Quantum Kernel Estimation page for more.",
      ],
      bullets: [
        "Rebentrost et al. (2013): theoretical, matrix-inversion based, fault-tolerant style, claims logarithmic scaling.",
        "Havlicek et al. (2018/2019): experimental, kernel estimation and variational classifier, no advantage claimed.",
      ],
    },
    {
      heading: "Caveats that apply to the 2013 result",
      body: [
        "Like HHL, the logarithmic scaling assumes the data can be loaded into quantum states efficiently and that the answer is a classification outcome rather than the full model. Dequantization results for related machine-learning tasks (Tang, arXiv 1807.04271) show that classical algorithms with comparable access can close much of the gap, so claims need to be checked per problem.",
      ],
    },
  ],
  refs: [
    { title: "Quantum support vector machine for big data classification", url: "https://arxiv.org/abs/1307.0471v3", publisher: "arXiv (Rebentrost, Mohseni, Lloyd)", note: "Opened. Source for the logarithmic-scaling claim as stated in the abstract." },
    { title: "Supervised learning with quantum enhanced feature spaces", url: "https://arxiv.org/abs/1804.11326v2", publisher: "arXiv (Havlicek et al.)", note: "Opened. Source for the variational classifier and kernel estimator on a superconducting processor." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271", publisher: "arXiv (E. Tang)", note: "Opened. Dequantization context." },
  ],
};
