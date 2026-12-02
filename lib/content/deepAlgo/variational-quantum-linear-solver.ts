import type { DeepProfile } from "../deepTypes";

export const variationalQuantumLinearSolver: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "HHL-style problem, near-term method",
      body: [
        "HHL solves linear systems on a fault-tolerant quantum computer, but needs circuit depths out of reach for current devices. Bravo-Prieto, LaRose, Cerezo, Subasi, Cincio and Coles' 'Variational Quantum Linear Solver' (arXiv 1909.05820) proposes a hybrid quantum-classical alternative. A parameterised quantum circuit prepares a state |x> such that A|x> is proportional to |b>, and a classical optimiser tunes the circuit parameters to minimise a cost function C.",
        "The authors prove that C is at least epsilon squared divided by kappa squared, where epsilon is the desired solution precision and kappa is the condition number of A. So reaching a given cost value certifies a precision guarantee. They also give efficient circuits for estimating C and argue that estimating it classically is likely hard.",
      ],
    },
    {
      heading: "What was run, and what is only heuristic",
      body: [
        "The algorithm was run on Rigetti's quantum computer for problems up to 1024 by 1024. Numerical solutions up to 2^50 by 2^50 were computed, but these are simulations, not hardware runs. For the examples studied, the authors heuristically find that time complexity scales efficiently with epsilon, kappa and system size N. That is an empirical observation, not a proven result.",
        "As with HHL, the output is a quantum state |x>, not the vector itself, and loading the input b and reading out features of x have their own costs. Variational training also inherits the usual difficulties of noisy cost landscapes.",
      ],
      bullets: [
        "Method: variational circuit plus classical optimiser.",
        "Guarantee: cost value certifies precision, C >= epsilon^2 / kappa^2.",
        "Hardware run: up to 1024 x 1024 on Rigetti; larger sizes only simulated.",
        "Scaling claim: heuristic, not proven.",
      ],
    },
  ],
  refs: [
    { title: "Variational Quantum Linear Solver", url: "https://arxiv.org/abs/1909.05820v3", publisher: "arXiv (Bravo-Prieto et al.)", note: "Opened. Source for the cost-function bound, the Rigetti run and the heuristic scaling." },
    { title: "Quantum algorithm for solving linear systems of equations", url: "https://arxiv.org/abs/0811.3171", publisher: "arXiv (Harrow, Hassidim, Lloyd)", note: "Opened. The fault-tolerant algorithm this replaces on near-term devices." },
  ],
};
