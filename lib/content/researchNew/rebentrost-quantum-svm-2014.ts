import type { ResearchPaper } from "../researchTypes";

export const rebentrostQuantumSvm2014: ResearchPaper = {
  slug: "rebentrost-quantum-svm-2014",
  title: "Quantum support vector machine for big data classification",
  authors: "Patrick Rebentrost, Masoud Mohseni, Seth Lloyd",
  institution: "Research Laboratory of Electronics and Department of Mechanical Engineering, Massachusetts Institute of Technology; Google Research, Venice, California",
  date: "2014 (preprint 2013)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "The authors rewrite support vector machine training as one linear system, the least-squares form, and solve it with quantum matrix inversion. The kernel matrix is loaded as a density matrix and exponentiated with copies of itself, so the stated cost grows with the logarithm of the number and size of training vectors, provided a quantum memory supplies the data and a few large eigenvalues dominate the kernel.",
  keyFindings: [
    "Training reduces to F(b, α) = (0, y), an (M + 1) × (M + 1) system with the kernel K plus γ⁻¹I in its lower block.",
    "Tracing out the feature register of one training state leaves the normalised kernel K/tr K as a density matrix.",
    "Stated training cost O(κ_eff³ ε⁻³ log MN), against O(M³) quoted for the classical least-squares SVM.",
    "Without an eigenvalue cutoff ε_K the smallest eigenvalue is O(1/M), so the speed-up needs a kernel with a few large eigenvalues.",
    "A new point is classified by one interference test with outcome probability P = ½(1 − ⟨ũ|x̃⟩).",
    "No experiment or gate count: the paper is a proposal, and its input model assumes a quantum RAM.",
  ],
  realWorldImpact: "This letter made the support vector machine the standard example of an exponential quantum machine-learning speed-up and drew the first critiques of that idea. A four-qubit NMR run in 2015 followed its steps on two training images. In 2019 Ding, Bao and Huang gave a classical sampling algorithm with matching logarithmic scaling for low-rank, well-conditioned data, and near-term work moved to circuit-estimated kernels instead.",
  technicalAbstract: "Supervised learning sorts new data using labelled examples. The authors show that a support vector machine, an optimised binary classifier, can run on a quantum computer in time logarithmic in both the dimension of the feature vectors and the number of training examples. When classical sampling methods need polynomial time for the same task, the gain is exponential. The central tool is a way to exponentiate a dense, non-sparse matrix, which lets the algorithm invert the kernel matrix of training-data inner products.",
  venue: "Physical Review Letters, volume 113, article 130503 (2014)",
  arxiv: "1307.0471",
  reference: "Rebentrost, P., Mohseni, M., and Lloyd, S. (2014). Quantum support vector machine for big data classification. Physical Review Letters, 113, 130503. DOI 10.1103/PhysRevLett.113.130503. arXiv:1307.0471.",
  lastUpdated: "December 30, 2026",
};
