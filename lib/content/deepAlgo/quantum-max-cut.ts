import type { DeepProfile } from "../deepTypes";

export const quantumMaxCut: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Two problems with the same name",
      body: [
        "Classical Max-Cut asks you to split a graph's vertices into two groups to maximise the edges between them, and it is the standard example for QAOA. 'Quantum Max-Cut' is a different problem: the quantum generalisation based on the quantum Heisenberg model, where the interacting particles are quantum spins. Gharibian and Parekh's paper 'Almost optimal classical approximation algorithms for a quantum generalization of Max-Cut' (arXiv 1909.08846, September 2019) studies it. The authors say this quantum version is very hard to solve exactly, even on bipartite graphs, unlike classical Max-Cut.",
      ],
    },
    {
      heading: "What classical algorithms can do, and the limit",
      body: [
        "The paper gives efficient classical algorithms that work on any interaction graph and use product states, meaning states with no entanglement between sites. They achieve approximation ratios of about 0.649 for the anti-ferromagnetic XY model and 0.498 for the anti-ferromagnetic XYZ Heisenberg model. The authors also show that no product-state algorithm can do better than ratios of 2/3 for the XY model and 1/2 for the XYZ model, so their algorithms come close to the best possible for this class of methods.",
        "This is an important result for the question of quantum advantage: it shows how well entanglement-free classical strategies can do, which sets the bar that a quantum algorithm must clear using entangled states. It does not show that quantum algorithms beat classical ones in general, and this page does not claim that.",
      ],
      bullets: [
        "Classical Max-Cut: split vertices to maximise cut edges (QAOA benchmark).",
        "Quantum Max-Cut: find the best-energy state of a Heisenberg-type Hamiltonian on a graph.",
        "Product-state ratios achieved: about 0.649 (XY) and 0.498 (XYZ).",
        "Product-state ceilings proved: 2/3 (XY) and 1/2 (XYZ).",
      ],
    },
  ],
  refs: [
    { title: "Almost optimal classical approximation algorithms for a quantum generalization of Max-Cut", url: "https://arxiv.org/abs/1909.08846v1", publisher: "arXiv (S. Gharibian, O. Parekh)", note: "Opened. Source for the ratios 0.649 and 0.498 and the product-state limits." },
    { title: "A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/abs/1411.4028", publisher: "arXiv (Farhi, Goldstone, Gutmann)", note: "Opened. The classical Max-Cut benchmark for QAOA." },
  ],
};
