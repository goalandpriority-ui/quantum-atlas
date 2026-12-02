import type { DeepProfile } from "../deepTypes";

export const quantumMeanEstimation: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Estimating an average when you have the code",
      body: [
        "Kothari and O'Donnell's 'Mean estimation when you have the source code; or, quantum Monte Carlo methods' (arXiv 2208.07544, August 2022) takes a real random variable y and access to the code that generates it, as a randomised or quantum circuit, and asks for an estimate of its mean. The goal is an error of at most sigma/n, where sigma is the standard deviation of y.",
        "The quantum procedure runs the code O(n) times and reaches error sigma/n with high probability. The paper says this dependence on n is optimal for quantum algorithms. Classical algorithms can reach only sigma/sqrt(n), which is quadratically worse. Its central subroutine is essentially Grover's algorithm modified to use complex phases.",
      ],
    },
    {
      heading: "What is new compared with earlier work",
      body: [
        "The abstract says earlier approaches either required extra assumptions about y, required the algorithm to know an a priori bound on sigma, or used logarithmic factors beyond O(n). The new method avoids those limitations. The page I opened did not mention Montanaro's earlier work by name, so how the two papers compare in detail should be read in the paper. On the Monte Carlo page, the earlier bounded-variance result is described.",
        "The caveats for finance and physics applications remain: the circuit that generates y must run coherently and the depth needed is beyond today's noisy hardware.",
      ],
      bullets: [
        "Classical error with n samples: about sigma/sqrt(n).",
        "Quantum error with n runs: about sigma/n, claimed optimal.",
        "Method: Grover-style iteration with complex phases.",
      ],
    },
  ],
  refs: [
    { title: "Mean estimation when you have the source code; or, quantum Monte Carlo methods", url: "https://arxiv.org/abs/2208.07544", publisher: "arXiv (R. Kothari, R. O'Donnell)", note: "Opened. Source for the sigma/n error, the optimality claim and the Grover-with-phases subroutine." },
    { title: "Quantum speedup of Monte Carlo methods", url: "https://arxiv.org/abs/1504.06987", publisher: "arXiv (A. Montanaro)", note: "Opened. The earlier related result." },
  ],
};
