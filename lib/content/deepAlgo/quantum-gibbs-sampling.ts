import type { DeepProfile } from "../deepTypes";

export const quantumGibbsSampling: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Preparing thermal states",
      body: [
        "A Gibbs (thermal) state describes a quantum system in equilibrium at a given temperature. Chowdhury and Somma's 'Quantum algorithms for Gibbs sampling and hitting-time estimation' (arXiv 1603.02940, March 2016) gives a first algorithm that prepares the thermal state at a chosen inverse temperature beta. Its runtime grows roughly with the square root of N times beta divided by Z, where N is the Hilbert-space dimension and Z is the partition function. The dependence on target precision is only polylogarithmic. Compared with earlier quantum methods, the authors say it improves the precision dependence exponentially and the inverse-temperature dependence quadratically.",
        "A second algorithm in the same paper estimates the expected hitting time of a Markov chain defined by a sparse stochastic matrix P, with runtime nearly linear in 1/(epsilon x Delta^(3/2)), and a quadratic improvement over the analogous classical algorithm in both epsilon and Delta. Both algorithms use Hamiltonian simulation, spectral gap amplification and quantum linear-systems solvers.",
      ],
    },
    {
      heading: "Why Gibbs sampling matters",
      body: [
        "Thermal states are the input to quantum statistical mechanics, to quantum machine-learning models such as Boltzmann machines, and to semidefinite-programming algorithms that use Gibbs sampling as an engine. The sqrt(N) factor in the runtime means the method is not efficient for large systems in general; it is a quadratic improvement on naive approaches. The abstract does not claim efficiency for every Hamiltonian, and this page does not either.",
      ],
      bullets: [
        "Cost (as stated): about sqrt(N x beta / Z), polylog in precision.",
        "Tools: Hamiltonian simulation, spectral gap amplification, linear-system solvers.",
        "Related: Quantum Metropolis sampling takes a different route to thermal states.",
      ],
    },
  ],
  refs: [
    { title: "Quantum algorithms for Gibbs sampling and hitting-time estimation", url: "https://arxiv.org/abs/1603.02940v1", publisher: "arXiv (Chowdhury, Somma)", note: "Opened. Source for the runtime statements and the hitting-time result." },
    { title: "Quantum Metropolis Sampling", url: "https://arxiv.org/abs/0911.3635", publisher: "arXiv (Temme et al.)", note: "Opened. A different approach to the same goal." },
  ],
};
