import type { DeepProfile } from "../deepTypes";

export const quantumMetropolisSampling: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "A quantum version of a classical workhorse",
      body: [
        "The Metropolis algorithm is a classical way to sample from equilibrium distributions. 'Quantum Metropolis Sampling' by Temme, Osborne, Vollbrecht, Poulin and Verstraete (arXiv 0911.3635) describes a quantum version that samples directly from the eigenstates of a Hamiltonian, useful for preparing ground and Gibbs states, the equilibrium states that Lloyd's earlier work on simulating time evolution did not address. The abstract says a small-scale implementation is already feasible with current technology.",
        "Classical simulations of interacting quantum particles run into the sign problem, and the abstract says the proposed method evades the sign problem present in classical simulations.",
      ],
    },
    {
      heading: "What the abstract does not settle",
      body: [
        "The abstract does not state what the run time depends on. In practice, thermal-state preparation methods can be slow when the system has a small energy gap or strong frustration, and quantum Metropolis is no exception in principle, but the abstract page does not say, so check the full paper for the specifics. Avoiding the sign problem is not the same as being efficient for every system.",
      ],
      bullets: [
        "Goal: prepare ground and Gibbs (thermal) states of quantum Hamiltonians.",
        "Claim: avoids the sign problem that limits classical Monte Carlo.",
        "Open question in the abstract: run-time scaling is not stated.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Metropolis Sampling", url: "https://arxiv.org/abs/0911.3635", publisher: "arXiv (Temme, Osborne, Vollbrecht, Poulin, Verstraete)", note: "Opened. Source for the sampling method and the sign-problem claim." },
    { title: "Determining eigenstates and thermal states on a quantum computer using quantum imaginary time evolution", url: "https://www.arxiv.org/abs/1901.07653", publisher: "arXiv (Motta et al.)", note: "Opened. An alternative route to thermal averages." },
  ],
};
