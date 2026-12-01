import type { DeepProfile } from "../deepTypes";

export const quantumSingularValueTransformation: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "A unifying framework",
      body: [
        "Gilyen, Su, Low and Wiebe's 'Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics' (arXiv 1806.01838, 2018) introduces a quantum algorithm that applies polynomial transformations to the singular values of a block of a unitary matrix. It extends the optimal Hamiltonian-simulation method of Low and Chuang. The circuits are structurally simple, often give optimal algorithms with favourable constant factors, and typically need only a constant number of ancilla qubits.",
        "The paper's central message is unification. According to its abstract, this one framework recovers and generalises optimal Hamiltonian simulation, Moore-Penrose pseudoinverse computation with exponential precision, fixed-point amplitude amplification, robust oblivious amplitude amplification, fast QMA amplification and a fast quantum OR lemma, certain quantum-walk results and several quantum machine-learning algorithms.",
      ],
    },
    {
      heading: "Why researchers call it a grand unification",
      body: [
        "Before QSVT, each of these tasks had its own circuit and analysis. With QSVT, you choose a polynomial that approximates the function you want applied to the singular values, find the phases that implement it, and run a standard alternating circuit. Matrix inversion, as in HHL, corresponds to a polynomial approximating 1/x, and amplitude amplification corresponds to a different polynomial. The authors also prove a lower bound on the efficiency of singular value transformation, which often shows their algorithms are optimal.",
      ],
      bullets: [
        "Input: a block-encoding of a matrix inside a larger unitary.",
        "Choice: a polynomial that approximates the function you want of the singular values.",
        "Output: the transformed matrix, block-encoded, with few extra qubits.",
        "Outcome: HHL-style inversion, Hamiltonian simulation and amplification become special cases.",
      ],
    },
    {
      heading: "Practical note",
      body: [
        "QSVT is a framework for fault-tolerant algorithms, and it inherits the data-loading and read-out caveats of the tasks it covers. Finding the phase angles for a given polynomial is a classical computation that is itself a research topic. This page makes no claim of near-term hardware use.",
      ],
    },
  ],
  refs: [
    { title: "Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics", url: "https://arxiv.org/abs/1806.01838v1", publisher: "arXiv (Gilyen, Su, Low, Wiebe)", note: "Opened. Source for the unification list and the lower-bound statement." },
    { title: "Optimal Hamiltonian Simulation by Quantum Signal Processing", url: "https://arxiv.org/abs/1606.02685", publisher: "arXiv (G. H. Low, I. L. Chuang)", note: "Opened. The method QSVT extends." },
    { title: "Quantum algorithm for solving linear systems of equations", url: "https://arxiv.org/abs/0811.3171", publisher: "arXiv (Harrow, Hassidim, Lloyd)", note: "Opened. A special case QSVT recovers." },
  ],
};
