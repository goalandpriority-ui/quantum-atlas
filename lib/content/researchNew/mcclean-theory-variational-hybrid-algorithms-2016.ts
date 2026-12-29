import type { ResearchPaper } from "../researchTypes";

export const mccleanTheoryVariationalHybridAlgorithms2016: ResearchPaper = {
  slug: "mcclean-theory-variational-hybrid-algorithms-2016",
  title: "The theory of variational hybrid quantum-classical algorithms",
  authors: "Jarrod R. McClean, Jonathan Romero, Ryan Babbush, Alán Aspuru-Guzik",
  institution: "Lawrence Berkeley National Laboratory; Harvard University; Google",
  date: "2016 (preprint 2015)",
  category: "algorithms",
  difficulty: 3,
  plainSummary: "Two years after the first variational eigensolver experiment, four of the people behind it wrote down the general theory: what the variational loop guarantees, which trial states to use, why it can absorb some hardware errors, how many measurements an energy costs, and which classical optimisers to pair it with. The paper turned one photonic demonstration into a method others could analyse.",
  keyFindings: [
    "Measuring each of M Hamiltonian terms to variance ε²/M needs about M·ΣVar[H_γ]/ε² state preparations (their Eq. 61); grouping commuting terms cut a two-spin example from 10/ε² to 6/ε².",
    "Trotterised unitary coupled cluster with free parameters at every step is treated as a new ansatz rather than an approximation; with enough steps its two-body form can build any two-qubit gate.",
    "An error is “variationally suppressible” if shifted parameters undo it at an energy minimum; errors that break a symmetry of the ansatz, such as particle number, are not.",
    "An optimised adiabatic schedule for one qubit matched a linear schedule about ten times longer.",
    "On a noisy simulated H₂ benchmark, derivative-free TOMLAB solvers needed up to about 1,000 times fewer energy evaluations than Nelder–Mead.",
  ],
  realWorldImpact: "This is the paper most later work cites for the VQE framework itself: the term-by-term energy estimate, the measurement budget, the error-suppression argument and the role of the classical optimiser. Measurement-reduction research (grouping, classical shadows), Trotterised unitary coupled cluster circuits and optimiser studies for noisy objectives all start from questions it posed. It did not show any quantum advantage, and it says so.",
  technicalAbstract: "The authors develop the theory of the hybrid quantum-classical variational eigensolver and suggest practical improvements. They introduce a variational form of adiabatic state preparation, analyse unitary coupled cluster as an ansatz and connect its two-body version to universal gate sets, and define quantum variational error suppression, by which the optimisation itself can compensate some hardware errors. For the energy measurement they propose truncating small Hamiltonian terms and sampling commuting groups together to lower the number of state preparations. They also report that modern derivative-free optimisers can reduce the classical optimisation cost by up to three orders of magnitude compared with the method used before.",
  venue: "New Journal of Physics, volume 18, article 023023 (2016)",
  arxiv: "1509.04279",
  reference: "McClean, J. R., Romero, J., Babbush, R., and Aspuru-Guzik, A. (2016). The theory of variational hybrid quantum-classical algorithms. New Journal of Physics, 18, 023023. DOI 10.1088/1367-2630/18/2/023023. arXiv:1509.04279.",
  lastUpdated: "December 29, 2026",
};
