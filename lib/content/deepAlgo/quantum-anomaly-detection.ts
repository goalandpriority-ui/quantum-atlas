import type { DeepProfile } from "../deepTypes";

export const quantumAnomalyDetection: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Anomaly detection on quantum data",
      body: [
        "Liu and Rebentrost's 'Quantum machine learning for quantum anomaly detection' (arXiv 1710.07405) studies anomaly detection on quantum data, meaning quantum states and not classical datasets. The goal is to flag states that deviate from a normal pattern. The paper gives quantum versions of two classical anomaly-detection algorithms: kernel principal component analysis and one-class support vector machines.",
        "The authors claim the resources scale logarithmically with the dimension of the quantum states, and for pure states can also scale logarithmically with the number of training states. They suggest this could make the methods practical for large quantum datasets, but describe it as potential, not as something demonstrated.",
      ],
    },
    {
      heading: "Quantum data versus classical data",
      body: [
        "The setting matters. If your data is already quantum, for example states produced by a quantum sensor or simulator, you avoid the loading cost that undermines many quantum machine-learning speedups for classical data. The price is that you need many copies of the states and fault-tolerant hardware to run the subroutines. For classical anomaly detection on tabular data, the caveats from the quantum PCA and quantum SVM pages apply, and this paper does not claim otherwise.",
      ],
      bullets: [
        "Input: quantum states, not classical tables.",
        "Methods: quantum kernel PCA and quantum one-class SVM.",
        "Claim: logarithmic scaling in state dimension (and in training-set size for pure states), described as potential.",
      ],
    },
  ],
  refs: [
    { title: "Quantum machine learning for quantum anomaly detection", url: "https://arxiv.org/abs/1710.07405", publisher: "arXiv (N. Liu, P. Rebentrost)", note: "Opened. Source for the methods and the logarithmic-scaling claim." },
    { title: "Quantum principal component analysis", url: "https://arxiv.org/abs/1307.0401", publisher: "arXiv (Lloyd, Mohseni, Rebentrost)", note: "Opened. The technique the kernel-PCA method builds on." },
  ],
};
