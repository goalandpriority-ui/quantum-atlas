import type { DeepProfile } from "../deepTypes";

export const quantumNaturalGradient: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Gradient descent that respects quantum geometry",
      body: [
        "Stokes, Izaac, Killoran and Carleo's 'Quantum Natural Gradient' (arXiv 1909.02108) adapts natural gradient descent to quantum systems and proposes it as a general optimiser for variational quantum circuits. Ordinary gradient descent treats the circuit's parameters as flat coordinates. The natural gradient instead follows the steepest descent direction under a geometry defined by the quantum states, which comes from the real part of the quantum geometric tensor, also called the Fubini-Study metric.",
        "The authors present an efficient algorithm that computes a block-diagonal approximation of the Fubini-Study metric tensor for parametrised quantum circuits, and note the technique may be useful beyond the optimiser itself.",
      ],
    },
    {
      heading: "Why it helps training",
      body: [
        "Different parameters can change the quantum state by very different amounts, so equal steps in parameter space are not equal steps in state space. Rescaling by the metric can make training more stable. The cost is extra circuit evaluations to estimate the metric on every step. The abstract does not quantify the improvement on specific problems, so this page does not either; results depend on circuit design and noise, and the method does not remove barren plateaus.",
      ],
      bullets: [
        "Metric: Fubini-Study metric (real part of the quantum geometric tensor).",
        "Approximation: block-diagonal, to keep cost manageable.",
        "Use: optimiser for VQE and QAOA-style circuits.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Natural Gradient", url: "https://arxiv.org/abs/1909.02108v3", publisher: "arXiv (Stokes, Izaac, Killoran, Carleo)", note: "Opened. Source for the metric and the block-diagonal approximation." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (Peruzzo et al.)", note: "Opened. The kind of variational loop being optimised." },
  ],
};
