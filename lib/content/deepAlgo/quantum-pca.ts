import type { DeepProfile } from "../deepTypes";

export const quantumPca: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "What the paper proposes",
      body: [
        "'Quantum principal component analysis' by Seth Lloyd, Masoud Mohseni and Patrick Rebentrost (arXiv 1307.0401, 2013) proposes a way to find the eigenvectors with the largest eigenvalues of an unknown quantum state. The authors say it does this exponentially faster than any existing algorithm. The abstract does not give an exact complexity, so this page does not quote one.",
        "The method needs several copies of a quantum system in the unknown state, described by a density matrix rho, and assumes you can apply the unitary e^(-i rho t) to those copies. It uses that unitary to create coherence among the copies, so the state helps analyse itself rather than being measured statistically.",
      ],
    },
    {
      heading: "Reading the claim carefully",
      body: [
        "The speedup is relative to methods that must reconstruct the state by measurement, and it assumes the data already exists as a quantum state with copies available. If your data starts as a classical table, loading it costs time that can erase the gain. This is the same input-model caveat that applies to HHL, and Ewin Tang's dequantization work showed that some machine-learning speedups shrink when classical methods get comparable sampling access. Whether quantum PCA survives that scrutiny depends on the data-access model, and this page does not claim a settled answer.",
      ],
      bullets: [
        "Input: many copies of an unknown quantum state rho.",
        "Resource: the ability to apply e^(-i rho t).",
        "Output: the dominant eigenvectors and eigenvalues, as quantum information.",
        "Caveat: loading classical data and reading out results are separate costs.",
      ],
    },
  ],
  refs: [
    { title: "Quantum principal component analysis", url: "https://arxiv.org/abs/1307.0401", publisher: "arXiv (Lloyd, Mohseni, Rebentrost)", note: "Opened. Source for the exponential-speedup claim and the stated conditions." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271", publisher: "arXiv (E. Tang)", note: "Opened. Context on dequantization of machine-learning speedups." },
  ],
};
