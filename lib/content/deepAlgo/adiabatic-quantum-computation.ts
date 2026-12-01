import type { DeepProfile } from "../deepTypes";

export const adiabaticQuantumComputation: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The original adiabatic algorithm",
      body: [
        "Farhi, Goldstone, Gutmann and Sipser introduced the approach in 'Quantum Computation by Adiabatic Evolution' (arXiv quant-ph/0001106, January 2000). It solves satisfiability instances by slowly evolving a quantum system whose Hamiltonian shifts from a starting one, whose ground state is easy to prepare, to a final one whose ground state encodes a satisfying assignment. If the change is slow enough, the system stays in its lowest-energy state and ends in the answer.",
        "How slow is slow enough depends on the smallest energy gap between the two lowest states along the way. The authors write that they are unable to estimate this gap in general, so efficiency is unproven for arbitrary instances. For certain symmetric SAT cases the symmetry lets them estimate the gap, and in those cases the algorithm runs in polynomial time.",
      ],
    },
    {
      heading: "What this means for claims about speed",
      body: [
        "The key point is that the running time is controlled by the gap, and the gap can become exponentially small for hard instances. So adiabatic computation is not known to solve NP-hard problems quickly. Its value is partly theoretical: it is a model of quantum computation, and it is known to be equivalent in power to the circuit model, though that result is not in the paper opened for this page.",
        "In practice, annealing hardware implements a noisy, restricted version, and QAOA can be seen as a digitised adiabatic schedule. These links are why this page sits close to the quantum annealing and QAOA pages.",
      ],
      bullets: [
        "Start: Hamiltonian with an easy ground state.",
        "End: Hamiltonian whose ground state is the answer.",
        "Condition: change slowly relative to the minimum energy gap.",
        "Risk: tiny gaps make the required time very long.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Computation by Adiabatic Evolution", url: "https://arxiv.org/abs/quant-ph/0001106", publisher: "arXiv (Farhi, Goldstone, Gutmann, Sipser)", note: "Opened. Source for the algorithm description and the gap caveat." },
    { title: "A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/abs/1411.4028", publisher: "arXiv (Farhi, Goldstone, Gutmann)", note: "Opened. The related discrete-layer approach." },
  ],
};
