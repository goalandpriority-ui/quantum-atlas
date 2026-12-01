import type { DeepProfile } from "../deepTypes";

export const quantumAmplitudeEstimation: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "What amplitude estimation adds",
      body: [
        "Amplitude amplification increases the chance of seeing a good result. Amplitude estimation measures how large that chance is. The paper by Brassard, Hoyer, Mosca and Tapp (arXiv quant-ph/0005055) describes it as the main contribution, combining Grover's and Shor's techniques: Grover's iteration supplies a rotation, and phase estimation (the tool behind Shor's algorithm) reads out the rotation angle, from which the probability a is computed.",
        "Applied to approximate counting, meaning estimating how many elements are good, the abstract says it yields optimal quantum algorithms in several settings. The abstract does not give one specific speedup figure for estimation. The commonly taught result is a quadratic improvement in the estimation error compared with classical sampling, but if you need a precise statement for a given setting, read the theorems in the paper.",
      ],
    },
    {
      heading: "Monte Carlo and finance",
      body: [
        "Classical Monte Carlo error falls as 1/sqrt(M) with M samples. The usual argument is that amplitude estimation lets error fall roughly as 1/M with M quantum queries, which would be a quadratic gain. This is why finance (option pricing, risk) and other Monte Carlo-heavy fields are often cited as early beneficiaries. Two honest cautions: the circuit that loads a probability distribution and evaluates a payoff must itself be efficient, and the required depth is far beyond today's noisy devices. Research on versions that use less depth is active, and this page does not claim any practical advantage today.",
      ],
      bullets: [
        "Core steps: Grover iteration as a rotation, phase estimation to read the angle.",
        "Typical use: estimate an expectation value or a probability with fewer samples.",
        "Main obstacle: deep coherent circuits and state-loading cost.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "arXiv (Brassard, Hoyer, Mosca, Tapp)", note: "Opened. Source for the amplitude estimation construction and counting." },
    { title: "Quantum Algorithms Revisited", url: "https://arxiv.org/abs/quant-ph/9708016", publisher: "arXiv (Cleve, Ekert, Macchiavello, Mosca)", note: "Opened. Background on phase estimation." },
  ],
};
