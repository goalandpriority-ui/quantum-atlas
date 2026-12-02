import type { DeepProfile } from "../deepTypes";

export const quantumRejectionSampling: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Changing the amplitudes of a superposition",
      body: [
        "Ozols, Roetteler and Roland's 'Quantum rejection sampling' (arXiv 1103.2774, 2011) defines a quantum version of rejection sampling. Given a black box that produces a superposition of possibly unknown quantum states with certain amplitudes, the goal is to produce a superposition of those same states with different target amplitudes.",
        "The authors give a tight characterisation of the query complexity of this task. They present an algorithm and analyse its cost with semidefinite programming, and they prove a matching lower bound using the automorphism principle, which symmetrises any algorithm over the problem's automorphism group. A key technical contribution is extending the principle to continuous groups, needed because the oracle may encode unknown quantum states.",
      ],
    },
    {
      heading: "Where it is used",
      body: [
        "The paper shows quantum rejection sampling is a building block in three places. It is implicitly used in the Harrow-Hassidim-Lloyd algorithm for linear systems of equations. It can speed up the main step of the quantum Metropolis sampling algorithm of Temme et al. And it yields a new algorithm for the hidden shift problem on arbitrary Boolean functions, whose query complexity is related to a 'water-filling' of the Fourier spectrum.",
        "The abstract does not give a single cost formula, so this page does not quote one. The costs depend on the ratio between the starting and target amplitude distributions and are given in the paper.",
      ],
      bullets: [
        "Input: a black box preparing a superposition with amplitudes you do not want.",
        "Output: the same states with target amplitudes.",
        "Cost: tight query complexity, with matching lower bound.",
        "Used in: HHL, quantum Metropolis sampling, hidden shift.",
      ],
    },
  ],
  refs: [
    { title: "Quantum rejection sampling", url: "https://arxiv.org/abs/1103.2774v3", publisher: "arXiv (Ozols, Roetteler, Roland)", note: "Opened. Source for the problem definition, the tight bound and the three applications." },
    { title: "Quantum Metropolis Sampling", url: "https://arxiv.org/abs/0911.3635", publisher: "arXiv (Temme et al.)", note: "Opened. One of the applications." },
    { title: "Quantum algorithm for solving linear systems of equations", url: "https://arxiv.org/abs/0811.3171", publisher: "arXiv (Harrow, Hassidim, Lloyd)", note: "Opened. Another application." },
  ],
};
