import type { DeepProfile } from "../deepTypes";

export const quantumBeliefPropagation: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Inference on quantum graphical models",
      body: [
        "Belief propagation is a message-passing method for making probabilistic inferences over many variables. Leifer and Poulin's 'Quantum Graphical Models and Belief Propagation' (arXiv 0708.1337, August 2007) extends it from classical graphical models to quantum systems, treating quantum theory as a noncommutative, operator-valued version of classical probability.",
        "The authors characterise quantum conditional independence in new ways and propose quantum versions of several graphical-model types: n-bifactor networks, Markov networks, factor graphs and Bayesian networks. They obtain partial results on the structure of quantum Markov networks, in the spirit of the Hammersley-Clifford theorem.",
      ],
    },
    {
      heading: "The algorithm and its guarantees",
      body: [
        "The paper introduces a quantum belief propagation algorithm, which it proves converges on 1-bifactor networks and on Markov networks whose underlying graph is a tree. For other cases it suggests using the algorithm as a heuristic where convergence is not guaranteed. Suggested applications are decoding quantum error-correcting codes and simulating many-body quantum systems.",
        "The existing data on this site also mentions Hastings's 2007 work on a related quantum belief propagation for quantum many-body systems. This page did not open that paper and makes no claim about it.",
        "A run of this algorithm is mostly a classical computation on quantum-structured data. It is a tool for inference problems, and the abstract makes no claim of a quantum speedup.",
      ],
      bullets: [
        "Proven convergence: 1-bifactor networks and tree-shaped Markov networks.",
        "Elsewhere: heuristic, no guarantee.",
        "Targets: decoding quantum codes and many-body simulation.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Graphical Models and Belief Propagation", url: "https://arxiv.org/abs/0708.1337v1", publisher: "arXiv (M. Leifer, D. Poulin)", note: "Opened. Source for the model definitions, the convergence statements and the suggested applications." },
    { title: "Good quantum error-correcting codes exist", url: "https://arxiv.org/pdf/quant-ph/9512032", publisher: "arXiv (Calderbank, Shor)", note: "Opened. Background on the codes whose decoding this targets." },
  ],
};
