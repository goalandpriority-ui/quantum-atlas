import type { DeepProfile } from "../deepTypes";

export const trotterSuzukiDecomposition: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Why Trotterization exists",
      body: [
        "To simulate a quantum system you need to apply e^(-iHt), where the Hamiltonian H is a sum of many terms that do not commute, so the exponential cannot be split exactly. Product formulas, also called Trotter-Suzuki decompositions, approximate it by applying the exponential of each term in turn, in short time steps, and repeating. Higher-order versions use symmetric orderings to cancel more error terms. The accuracy depends on how much the terms fail to commute, which is why the details of the Hamiltonian decide the cost.",
      ],
    },
    {
      heading: "A modern error theory",
      body: [
        "Childs, Su, Tran, Wiebe and Zhu's paper on Trotter error (arXiv 1912.08854; the version I opened is titled 'A Theory of Trotter Error', published in Physical Review X in 2021 as 'Theory of Trotter Error with Commutator Scaling') builds a general theory of product-formula error that does not rely on truncating the Baker-Campbell-Hausdorff expansion, which limited earlier analyses. Its bounds use the commutativity of the Hamiltonian's summands, for both real-time and imaginary-time evolution, and apply to general Hamiltonians, not only those with geometric locality or Lie-algebraic structure.",
        "It reproduces known tight bounds for first- and second-order formulas. For higher-order formulas, the bound overestimates the cost of simulating a 1D Heisenberg model with even-odd term ordering by only about a factor of 5, and it is close to tight for power-law interactions and other orderings, suggesting it captures both scaling and constant prefactors.",
      ],
      bullets: [
        "Improved applications: second-quantised plane-wave electronic structure, k-local Hamiltonians, power-law interactions, clustered Hamiltonians, the transverse-field Ising model and quantum ferromagnets.",
        "Locality: for power-law systems, local observables can be simulated at a cost independent of system size.",
        "Trade-off: product formulas are simple and need few ancillas, compared with QSP or QSVT methods that have better asymptotic scaling in precision.",
      ],
    },
  ],
  refs: [
    { title: "A Theory of Trotter Error (published as Theory of Trotter Error with Commutator Scaling)", url: "https://arxiv.org/abs/1912.08854v2", publisher: "arXiv (Childs, Su, Tran, Wiebe, Zhu); Phys. Rev. X 11, 011020", note: "Opened. Source for the commutator-scaling theory, the factor-of-5 comparison and the application list." },
    { title: "Optimal Hamiltonian Simulation by Quantum Signal Processing", url: "https://arxiv.org/abs/1606.02685", publisher: "arXiv (Low, Chuang)", note: "Opened. The alternative with better precision scaling." },
  ],
};
