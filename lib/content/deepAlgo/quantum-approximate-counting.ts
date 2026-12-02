import type { DeepProfile } from "../deepTypes";

export const quantumApproximateCounting: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "From Grover search to counting",
      body: [
        "Brassard, Hoyer and Tapp's 'Quantum Counting' (arXiv quant-ph/9805082) extends Grover's search, which finds one input satisfying a Boolean function, to counting how many inputs satisfy it. The approach combines Grover's iteration with the quantum Fourier transform from Shor's factoring algorithm, and the authors frame the result as a special case of the more general amplitude estimation. The number of solutions shows up in how the amplitudes oscillate with the number of Grover iterations, and a Fourier transform estimates the period of that oscillation.",
      ],
    },
    {
      heading: "What it costs",
      body: [
        "Accuracy is tunable: a parameter P sets both the precision and the number of function evaluations. With about c times sqrt(N) evaluations, the algorithm gives an estimate with bounded absolute error, succeeding with probability at least 8/pi^2. Exact counting takes an expected order sqrt(t N) evaluations, where t is the number of solutions, and the authors argue this is optimal because a known lower bound matches it. A variant targeting relative error takes order (c + log log N) sqrt(N/t) evaluations.",
        "So counting is feasible quantumly at a cost that scales with the square root of the search space, and needs far fewer evaluations when solutions are plentiful. As with all Grover-type results, this is a quadratic gain in an oracle model, and each evaluation must run coherently.",
      ],
      bullets: [
        "Approximate count, bounded absolute error: about c x sqrt(N) evaluations.",
        "Exact count: expected order sqrt(t x N) evaluations (argued optimal).",
        "Relative error: order (c + log log N) x sqrt(N/t).",
      ],
    },
  ],
  refs: [
    { title: "Quantum Counting", url: "https://arxiv.org/pdf/quant-ph/9805082", publisher: "arXiv (Brassard, Hoyer, Tapp)", note: "Opened. Source for the evaluation counts and the optimality argument." },
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "arXiv (Brassard, Hoyer, Mosca, Tapp)", note: "Opened. The general framework." },
  ],
};
