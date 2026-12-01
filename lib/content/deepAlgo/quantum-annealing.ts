import type { DeepProfile } from "../deepTypes";

export const quantumAnnealing: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Annealing and the adiabatic idea",
      body: [
        "Quantum annealing is a hardware-oriented relative of adiabatic computation. The adiabatic paper by Farhi, Goldstone, Gutmann and Sipser (arXiv quant-ph/0001106) describes evolving a system from an easy Hamiltonian to one whose ground state encodes the answer, slowly enough that the system tracks the lowest-energy state. Annealers aim to do this on real devices for optimisation problems, usually written as an Ising or QUBO cost function.",
        "The paper's main caveat carries over: the time needed depends on the smallest energy gap, and the authors say they cannot estimate this gap in general. So there is no general guarantee of speed, and real devices also face noise and finite temperature, which can change the behaviour.",
      ],
    },
    {
      heading: "What an annealer can and cannot do",
      body: [
        "An annealer returns low-energy samples for the problem you encode, with no certificate of optimality. It is a heuristic sampler, so the honest comparison is against good classical heuristics such as simulated annealing or tailored solvers, on time to a solution of a given quality. Claims of advantage have been contested in both directions, and this page does not claim a settled answer. A quantum annealer is also not a universal quantum computer, and cannot run Shor's or Grover's algorithms.",
        "Mapping a real problem onto the hardware often costs extra qubits and tuning, because the physical connectivity is limited, and this overhead can erase benefits on small problems. See the D-Wave company page for what that vendor says about its systems.",
      ],
      bullets: [
        "Input: a cost function in Ising or QUBO form.",
        "Output: many low-energy samples, not a proven optimum.",
        "Comparison to make: time to solution of equal quality against strong classical heuristics.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Computation by Adiabatic Evolution", url: "https://arxiv.org/abs/quant-ph/0001106", publisher: "arXiv (Farhi, Goldstone, Gutmann, Sipser)", note: "Opened. Source for the adiabatic principle and the energy-gap caveat." },
    { title: "A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/abs/1411.4028", publisher: "arXiv (Farhi, Goldstone, Gutmann)", note: "Opened. A gate-model, discrete-layer cousin." },
  ],
};
