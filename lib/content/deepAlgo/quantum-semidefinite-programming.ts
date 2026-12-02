import type { DeepProfile } from "../deepTypes";

export const quantumSemidefiniteProgramming: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A square-root speedup in size and constraints",
      body: [
        "Brandao and Svore's 'Quantum Speed-ups for Semidefinite Programming' (arXiv 1609.05537, published at FOCS 2017) presents a quantum algorithm for semidefinite programs (SDPs) whose running time scales roughly as the square root of the matrix dimension n times the square root of the number of constraints m. The authors describe this as a square-root unconditional speed-up over any classical method for solving SDPs, both in n and m. They also prove a quantum lower bound of order sqrt(n) + sqrt(m), which suggests the dependence on n and m cannot be substantially improved.",
        "The algorithm combines quantum Gibbs sampling with the multiplicative weights method, adapting a classical SDP algorithm by Arora and Kale and removing the need to solve an inner linear program.",
      ],
    },
    {
      heading: "Reading the fine print",
      body: [
        "The speedup is in n and m only. The running time still grows with the square of the row-sparsity s, and with polynomial and logarithmic factors in the bounds R and r on the optimal primal and dual solutions and in 1/delta, the precision. The lower bound holds only for constant s, R, r and delta, so it does not show that those other dependencies are optimal. The result is a worst-case running-time bound, not a demonstrated practical advantage, and the abstract does not describe the input-access model in detail. Check that model before comparing to classical solvers.",
        "SDPs matter because many optimisation problems, including relaxations of combinatorial problems like MaxCut, can be written as SDPs.",
      ],
      bullets: [
        "Quantum runtime: about sqrt(n) x sqrt(m), with other parameter dependencies.",
        "Lower bound: of order sqrt(n) + sqrt(m), for constant other parameters.",
        "Engine: quantum Gibbs sampling plus multiplicative weights.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Speed-ups for Semidefinite Programming", url: "https://www.arxiv.org/abs/1609.05537", publisher: "arXiv (Brandao, Svore)", note: "Opened. Source for the square-root speedup, the lower bound and the caveats." },
    { title: "Quantum algorithms for Gibbs sampling and hitting-time estimation", url: "https://arxiv.org/abs/1603.02940v1", publisher: "arXiv (Chowdhury, Somma)", note: "Opened. The Gibbs-sampling tool the SDP solver uses." },
  ],
};
