import type { ResearchPaper } from "../researchTypes";

export const farhiGutmannDecisionTrees1998: ResearchPaper = {
  slug: "farhi-gutmann-decision-trees-1998",
  title: "Quantum computation and decision trees",
  authors: "Edward Farhi, Sam Gutmann",
  institution: "Center for Theoretical Physics, MIT; Department of Mathematics, Northeastern University",
  date: "1998 (preprint 1997)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "Farhi and Gutmann turn a search through a decision tree into a physics problem: a quantum state starts at the root and evolves under a Hamiltonian built from the tree’s connections. Later papers cite this as the origin of the continuous-time quantum walk. They prove it reaches the bottom whenever a classical random walk does, and find trees where only the quantum walk gets through quickly.",
  keyFindings: [
    "The classical random walk and the quantum evolution use the same matrix: rate γ per edge off the diagonal, γ times the node’s degree on it.",
    "Theorem: if a classical walk reaches depth n in polynomial time, the quantum walk on a closely related tree does too.",
    "On a perfect binary tree with one surviving bottom node, the quantum walk does no better than the classical one: transmission probability near E = 3 is of order 2⁻ⁿ.",
    "Trimming every odd-height side branch by one layer lets waves near E = 3 pass almost fully, while the classical walk stays exponentially slow.",
    "The authors state that their fast examples can also be solved quickly by other classical algorithms, so no real speedup is claimed.",
  ],
  realWorldImpact: "The paper gave quantum algorithms a second design route besides Fourier sampling and amplitude amplification: write a graph as a Hamiltonian and let the state spread. That route led to the 2001 glued-trees example, the 2003 exponential oracle speedup, spatial search, the NAND-tree formula algorithm and the 2009 proof that quantum walks are universal. It is a theory paper with no experiment and no practical speedup.",
  technicalAbstract: "Many hard problems can be cast as asking whether a pruned binary tree still has a node at depth n; a classical algorithm can answer by random walking from the root. The authors define a quantum analogue: unitary evolution from the root under the tree’s Laplacian-type Hamiltonian. They prove that whenever the classical walk penetrates to depth n in polynomial time, so does the quantum evolution. They then construct tree families that the classical walk cannot penetrate in polynomial time but the quantum evolution can, while noting that these particular families also yield to other fast classical methods. They sketch an implementation with qubits and the Trotter formula.",
  venue: "Physical Review A 58, 915 (1998)",
  arxiv: "quant-ph/9706062",
  reference: "Farhi, E. and Gutmann, S. (1998). Quantum computation and decision trees. Physical Review A, 58, 915. DOI 10.1103/PhysRevA.58.915. arXiv:quant-ph/9706062.",
  lastUpdated: "December 29, 2026",
};
