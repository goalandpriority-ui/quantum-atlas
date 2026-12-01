import type { DeepProfile } from "../deepTypes";

export const hhlAlgorithm: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "What HHL promises, and what it does not",
      body: [
        "The HHL algorithm is named for Aram Harrow, Avinatan Hassidim and Seth Lloyd, authors of 'Quantum algorithm for solving linear systems of equations' (arXiv 0811.3171). The problem is to take a matrix A and a vector b and find x such that Ax = b. The crucial detail in the abstract is what the algorithm outputs: not the full solution vector x, but an approximation of the expectation value of some operator associated with x, for example x'Mx.",
        "The abstract states that for a sparse N by N matrix A with condition number kappa, the best classical algorithms can find x and estimate x'Mx in time of order N times the square root of kappa, while the quantum algorithm runs in poly(log N, kappa) time, which the authors describe as an exponential improvement over the best classical algorithm.",
        "Reading this carefully is the key to using the algorithm honestly. The exponential speedup is in the dimension N, it depends on the matrix being sparse and well-conditioned, and the answer is a summary quantity rather than the vector itself. Reading out all N entries of x would cost at least N operations, which erases the gain.",
      ],
    },
    {
      heading: "The fine print that determines whether HHL helps",
      body: [
        "Researchers usually list several conditions that must hold at once. The input vector b has to be loaded into a quantum state efficiently, which is not free for arbitrary classical data. The matrix has to be sparse enough that the evolution it defines can be simulated efficiently. The condition number has to be modest, since the runtime depends on kappa. And the question you ask has to be about a property of x, not x itself. When any one fails, the exponential advantage can disappear.",
        "These caveats do not mean the algorithm is useless. They mean that it is a subroutine whose value depends on the surrounding pipeline, and that fair comparisons need to count the cost of state preparation and read-out. This is a recurring lesson in quantum algorithms for linear algebra.",
      ],
      bullets: [
        "Input: load b as a quantum state (a cost that depends on how b is stored).",
        "Matrix: sparse and efficiently simulable, with a manageable condition number kappa.",
        "Output: an expectation value such as x'Mx, not the whole vector x.",
        "Runtime (as stated in the abstract): poly(log N, kappa) versus order N times the square root of kappa classically.",
      ],
    },
    {
      heading: "How it works at a high level",
      body: [
        "HHL uses quantum phase estimation as its engine. The matrix defines a unitary evolution, and phase estimation reads out the eigenvalues of A in a register while the state of b is expressed in the eigenvector basis. A controlled rotation then applies a factor proportional to the inverse of each eigenvalue, and the phase estimation is undone so that the eigenvalue register is cleared. Measuring a flag qubit tells you whether the inversion succeeded; the process is repeated until it does.",
        "Because the inversion step divides by eigenvalues, small eigenvalues cause large amplification, which is the reason the condition number appears in the runtime.",
      ],
    },
    {
      heading: "The dequantization story: Ewin Tang's result",
      body: [
        "A major development in this area came from Ewin Tang's paper 'A quantum-inspired classical algorithm for recommendation systems' (arXiv 1807.04271). It gives a classical algorithm that outputs an l2-norm sample from a rank-k approximation of an m by n matrix in time O(poly(k) log(mn)), only polynomially slower than the quantum algorithm, so Kerenidis and Prakash's quantum recommendation system does not give an exponential speedup over classical algorithms, under the sampling-access assumptions used.",
        "This result matters for HHL-style algorithms because it showed that some claimed exponential speedups for machine-learning linear algebra came from the data-access model rather than from quantum mechanics alone. When the classical algorithm is given comparable sampling access, the gap shrinks to a polynomial one. It is a good example of why the input model has to be part of any speedup claim. It does not say that HHL itself has been dequantized in every setting; the matrix-inversion problem for general sparse matrices is treated differently, and this page does not claim otherwise.",
      ],
    },
  ],
  refs: [
    { title: "Quantum algorithm for solving linear systems of equations", url: "https://arxiv.org/abs/0811.3171", publisher: "arXiv (Harrow, Hassidim, Lloyd)", note: "Opened. Source for the problem statement, output type and runtime comparison." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271", publisher: "arXiv (E. Tang)", note: "Opened. Source for the O(poly(k) log(mn)) classical running time." },
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/abs/quant-ph/9511026", publisher: "arXiv (A. Yu. Kitaev)", note: "Opened. Background on phase estimation, the engine HHL builds on." },
  ],
};
