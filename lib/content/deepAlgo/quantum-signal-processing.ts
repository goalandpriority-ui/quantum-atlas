import type { DeepProfile } from "../deepTypes";

export const quantumSignalProcessing: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Optimal Hamiltonian simulation from simple rotations",
      body: [
        "Guang Hao Low and Isaac Chuang's 'Optimal Hamiltonian Simulation by Quantum Signal Processing' (arXiv 1606.02685, Physical Review Letters 118, 010501) argues that physical intuition can produce optimal simulation algorithms, in contrast to earlier methods that are abstract and hard to interpret. It gives an algorithm for simulating time evolution under a d-sparse Hamiltonian, built from simple single-qubit rotations.",
        "The paper reports that query complexity scales linearly with the evolution time, the sparsity and the maximum entry norm of the Hamiltonian, plus a term that grows logarithmically with the inverse error (divided by the log of the inverse error). The authors claim this matches known lower bounds in all parameters, so the algorithm is optimal.",
      ],
    },
    {
      heading: "The three-step recipe",
      body: [
        "Quantum signal processing has three steps according to the abstract: encode the Hamiltonian's eigenvalues into an ancilla qubit, transform them with an optimal-length sequence of single-qubit rotations, and project the ancilla with nearly unit success probability. The rotation angles define a polynomial applied to the eigenvalues, which is why the method generalises beyond simulation. That generalisation is exactly what the later QSVT paper formalises.",
      ],
      bullets: [
        "Encode: place eigenvalue information on a single ancilla qubit.",
        "Transform: apply a carefully chosen sequence of single-qubit rotations.",
        "Project: measure the ancilla, succeeding with probability close to 1.",
      ],
    },
    {
      heading: "Why it matters for chemistry and materials",
      body: [
        "Simulating how a quantum system evolves in time is the problem Feynman proposed quantum computers for, and it is a key subroutine for phase estimation on molecular Hamiltonians. Better simulation algorithms reduce the gate counts, and so the error-corrected machine size, needed for chemistry. This page did not open resource-estimation papers, so it makes no claim about specific molecules.",
      ],
    },
  ],
  refs: [
    { title: "Optimal Hamiltonian Simulation by Quantum Signal Processing", url: "https://arxiv.org/abs/1606.02685", publisher: "arXiv (G. H. Low, I. L. Chuang)", note: "Opened. Source for the complexity statement, the optimality claim and the three steps." },
    { title: "Quantum singular value transformation and beyond", url: "https://arxiv.org/abs/1806.01838v1", publisher: "arXiv (Gilyen, Su, Low, Wiebe)", note: "Opened. The generalisation of this method." },
  ],
};
