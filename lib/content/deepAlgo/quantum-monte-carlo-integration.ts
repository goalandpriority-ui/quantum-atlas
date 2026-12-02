import type { DeepProfile } from "../deepTypes";

export const quantumMonteCarloIntegration: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "A nearly quadratic speedup for averages",
      body: [
        "Ashley Montanaro's 'Quantum speedup of Monte Carlo methods' (arXiv 1504.06987) gives a quantum algorithm for estimating the expected output of a randomised or quantum subroutine. It achieves a nearly quadratic improvement over the best classical method, and it applies when the subroutine has bounded variance, meaning its output fluctuations are limited.",
        "Classical Monte Carlo needs about 1/epsilon^2 samples to reach error epsilon. A quadratic speedup means about 1/epsilon quantum repetitions, which matters when high precision is needed. The word 'nearly' is the paper's own: the improvement is quadratic up to extra factors that the abstract does not spell out.",
      ],
    },
    {
      heading: "Finance and physics uses, and honest limits",
      body: [
        "Option pricing, risk estimates and physical simulations are Monte Carlo workloads, so they are natural targets. The caveats are the same as for amplitude estimation, on which such methods build: the circuit that generates the random process must run coherently, the circuit depth is far beyond today's noisy hardware, and classical Monte Carlo is cheap and highly parallel, so the crossover point is far away. This page makes no claim that a practical advantage exists today.",
      ],
      bullets: [
        "Classical: error epsilon needs about 1/epsilon^2 samples.",
        "Quantum (as claimed): nearly 1/epsilon repetitions, under a bounded-variance condition.",
        "Obstacle: deep coherent circuits and the cost of loading the model.",
      ],
    },
  ],
  refs: [
    { title: "Quantum speedup of Monte Carlo methods", url: "https://arxiv.org/abs/1504.06987", publisher: "arXiv (A. Montanaro)", note: "Opened. Source for the nearly quadratic speedup and the bounded-variance condition." },
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "arXiv (Brassard, Hoyer, Mosca, Tapp)", note: "Opened. The primitive such methods build on." },
  ],
};
