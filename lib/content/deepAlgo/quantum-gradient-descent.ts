import type { DeepProfile } from "../deepTypes";

export const quantumGradientDescent: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Gradients in superposition",
      body: [
        "Gilyen, Arunachalam and Wiebe's 'Optimizing quantum optimization algorithms via faster quantum gradient computation' (arXiv 1711.00465) estimates the gradient of a multivariate real function in d dimensions by evaluating the function at only a logarithmic number of points, doing so in superposition. It improves on Stephen Jordan's earlier quantum gradient algorithm, with quadratically better dependence on the accuracy of the function evaluations for an important class of smooth functions.",
        "For low-degree multivariate polynomials, the authors report exponential speedups in d over Jordan's algorithm, and in a continuous phase-query model they claim near-optimal query complexity, up to polylogarithmic factors, for a class of smooth functions. The abstract does not state a classical query complexity, so this page does not claim a speedup over classical gradient methods; the natural comparison is that a classical method needs about d evaluations to get a gradient.",
      ],
    },
    {
      heading: "Applications and the catch",
      body: [
        "The authors say most objective functions in quantum optimisation satisfy the smoothness conditions, and using their tools they reduce runtimes for training quantum autoencoders, VQE and QAOA. They also supply subroutines that convert between probability oracles and phase oracles with only logarithmic overhead. The catch is that these are fault-tolerant, query-model results: they assume the function can be evaluated coherently as a quantum circuit, which is far from what noisy devices can do today.",
      ],
      bullets: [
        "Core idea: evaluate the function at few points in superposition, read out all d gradient components.",
        "Improves on Jordan's gradient algorithm for smooth functions.",
        "Targets: VQE, QAOA and quantum autoencoder training.",
        "Requires coherent function evaluation, so fault-tolerant hardware.",
      ],
    },
  ],
  refs: [
    { title: "Optimizing quantum optimization algorithms via faster quantum gradient computation", url: "https://arxiv.org/abs/1711.00465", publisher: "arXiv (Gilyen, Arunachalam, Wiebe)", note: "Opened. Source for the speedups over Jordan's algorithm and the VQE/QAOA applications." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (Peruzzo et al.)", note: "Opened. An algorithm whose training this targets." },
  ],
};
