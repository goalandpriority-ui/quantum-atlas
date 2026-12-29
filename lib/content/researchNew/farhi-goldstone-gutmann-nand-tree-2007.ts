import type { ResearchPaper } from "../researchTypes";

export const farhiGoldstoneGutmannNandTree2007: ResearchPaper = {
  slug: "farhi-goldstone-gutmann-nand-tree-2007",
  title: "A Quantum Algorithm for the Hamiltonian NAND Tree",
  authors: "Edward Farhi, Jeffrey Goldstone, Sam Gutmann",
  institution: "Center for Theoretical Physics, MIT; Department of Mathematics, Northeastern University",
  date: "2008 (preprint 2007)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "The paper evaluates a balanced tree of NAND gates with N leaves by sending a quantum wave down a line of sites into the tree. If the root value is 1 the wave passes through, and if it is 0 the wave bounces back. The run takes time proportional to √N, below the classical N^0.753, and the authors prove no algorithm in their model can do better than order √N.",
  keyFindings: [
    "A continuous-time quantum walk on the tree plus an attached line, the runway, reads the root value as transmission (1) or reflection (0) of a wave packet near energy zero.",
    "The packet has length γ√N and runs for time γ√N/2; the error is O(1/√γ), independent of N.",
    "The key estimate: for |E| < 1/(16√N) the transmission stays within 8√N·|E| of its zero-energy value.",
    "A matching lower bound: any algorithm in the Hamiltonian oracle model needs time of order √N, shown by embedding parity of √N bits.",
    "Within weeks, others turned it into N^(1/2+o(1)) algorithms in the standard query model, closing a long-open gap for game trees.",
  ],
  realWorldImpact: "The paper answered a query-complexity question: whether quantum computers beat the classical N^0.753 cost of evaluating binary game trees. It did, in a continuous-time model, and the discrete versions that followed within months led to span-program algorithms and to the proof that the general adversary bound gives quantum query complexity for every Boolean function. No practical game-solving use exists; the only hardware run reported is a four-input photonic chip.",
  technicalAbstract: "The authors study the binary NAND tree with N leaves in the Hamiltonian oracle model, where the input is given as a sum of Hamiltonian terms whose form depends on each bit. Their algorithm is a continuous-time quantum walk on the tree joined to a long line: a packet of energy near zero is sent toward the tree, and after time of order √N the particle is found on the far side of the line exactly when the tree evaluates to 1, up to a small error. They also prove that every algorithm in this model needs time Ω(√N), so the run time is optimal up to a constant.",
  venue: "Theory of Computing, volume 4, article 8, pages 169–190 (2008)",
  arxiv: "quant-ph/0702144",
  reference: "E. Farhi, J. Goldstone and S. Gutmann, “A Quantum Algorithm for the Hamiltonian NAND Tree”, Theory of Computing 4, 169–190 (2008). DOI: 10.4086/toc.2008.v004a008. Preprint arXiv:quant-ph/0702144 (2007).",
  lastUpdated: "December 29, 2026",
};
