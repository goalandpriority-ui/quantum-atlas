import type { ResearchPaper } from "../researchTypes";

export const zhouQaoaPerformanceMechanism2020: ResearchPaper = {
  slug: "zhou-qaoa-performance-mechanism-2020",
  title: "Quantum Approximate Optimization Algorithm: Performance, Mechanism, and Implementation on Near-Term Devices",
  authors: "Leo Zhou, Sheng-Tao Wang, Soonwon Choi, Hannes Pichler, Mikhail D. Lukin",
  institution: "Department of Physics, Harvard University; UC Berkeley; ITAMP, Harvard-Smithsonian Center for Astrophysics",
  date: "2020 (preprint December 2018)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "This paper asked how to choose QAOA’s angles when the circuit has many layers. The authors found that good angles follow smooth, annealing-like curves, and used that pattern to seed each depth from the one before. They then showed in simulation that optimised QAOA can find Max-Cut answers on graphs where slow quantum annealing would need an enormous run time.",
  keyFindings: [
    "Two initialisation rules, INTERP and FOURIER, reuse the best angles at depth p to start depth p + 1, and usually reached the best optimum the authors could find.",
    "Random starts needed a number of optimisation runs that grew exponentially with p; fits for 16-vertex graphs gave 0.42 × 2.63^p runs (unweighted) and 0.55 × 4.26^p (weighted).",
    "Optimal γ values tend to rise and β values to fall from layer to layer, which looks like a discretised annealing schedule.",
    "On unweighted 3-regular graphs with up to 22 vertices, the average error 1 − r fell roughly exponentially with p.",
    "On weighted instances with minimum gaps down to about 10⁻⁸, optimised QAOA’s time-to-solution stayed roughly independent of the gap, by using non-adiabatic transitions.",
  ],
  realWorldImpact: "The INTERP and FOURIER rules, and the observation that good QAOA angles look like annealing schedules, became a standard way to start deep QAOA optimisations, and fed later work on fixed angles, parameter transfer and annealing-based starts. The neutral-atom proposal came before the 2022 Rydberg-array optimisation experiment led by the same group. All performance results here are classical simulations of at most 22 qubits; they show no advantage over classical solvers.",
  technicalAbstract: "The authors study QAOA, a hybrid quantum-classical variational method for combinatorial optimisation, on Max-Cut. They develop heuristic initialisations that reuse optimised parameters from lower depth and find quasi-optimal parameters with cost polynomial in the depth p, while random starts need a number of runs exponential in p. Comparing with quantum annealing on instances whose small spectral gaps defeat adiabatic evolution, they show that QAOA can use non-adiabatic mechanisms to avoid the slowdown. They also analyse the resources for an experiment and propose a two-dimensional neutral-atom implementation, using Rydberg blockade gates, for Max-Cut instances with a few hundred vertices.",
  venue: "Physical Review X 10, 021067 (2020)",
  arxiv: "1812.01041",
  reference: "L. Zhou, S.-T. Wang, S. Choi, H. Pichler and M. D. Lukin (2020). Quantum Approximate Optimization Algorithm: Performance, Mechanism, and Implementation on Near-Term Devices. Physical Review X 10, 021067. DOI: 10.1103/PhysRevX.10.021067. arXiv:1812.01041.",
  lastUpdated: "December 29, 2026",
};
