import type { DeepProfile } from "../deepTypes";

export const quantumKMeans: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Clustering with quantum algorithms",
      body: [
        "The paper usually cited for quantum clustering is Lloyd, Mohseni and Rebentrost's 'Quantum algorithms for supervised and unsupervised machine learning' (arXiv 1307.0411, 2013). It presents quantum algorithms for supervised and unsupervised learning, specifically cluster assignment and cluster finding. The abstract states that the running time is logarithmic in both the number of vectors and their dimension, and calls this an exponential speed-up over classical algorithms, which generally scale polynomially in those quantities.",
        "The abstract I opened does not mention k-means by name, and it does not state how the classical data is loaded into a quantum state, so the link to the classic k-means algorithm and the input assumptions have to be checked in the full paper. This page therefore reports the claim as the authors state it and does not extend it.",
      ],
    },
    {
      heading: "Why the exponential claim needs care",
      body: [
        "A logarithmic running time assumes the vectors are available as quantum states, for example through qRAM, and the answer is a cluster assignment for a given vector. Ewin Tang's dequantization results for similar low-rank problems show that classical algorithms with comparable sampling access can run in time polynomial in the logarithm too, with a polynomial, not exponential, gap. Whether that applies to this clustering task depends on its exact assumptions, which this page did not verify.",
      ],
      bullets: [
        "Claimed: running time logarithmic in number of vectors and dimension.",
        "Assumption to check: fast quantum access to the data (qRAM).",
        "Comparison to make: classical algorithms with the same sampling access.",
      ],
    },
  ],
  refs: [
    { title: "Quantum algorithms for supervised and unsupervised machine learning", url: "https://arxiv.org/abs/1307.0411", publisher: "arXiv (Lloyd, Mohseni, Rebentrost)", note: "Opened. Source for the cluster assignment and finding claim; the abstract does not name k-means." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271", publisher: "arXiv (E. Tang)", note: "Opened. Dequantization context." },
    { title: "Quantum random access memory", url: "https://arxiv.org/pdf/0708.1879", publisher: "arXiv (Giovannetti, Lloyd, Maccone)", note: "Opened. The data-access assumption." },
  ],
};
