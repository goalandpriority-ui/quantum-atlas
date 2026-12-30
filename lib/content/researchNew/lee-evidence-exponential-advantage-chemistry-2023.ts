import type { ResearchPaper } from "../researchTypes";

export const leeEvidenceExponentialAdvantageChemistry2023: ResearchPaper = {
  slug: "lee-evidence-exponential-advantage-chemistry-2023",
  title: "Evaluating the evidence for exponential quantum advantage in ground-state quantum chemistry",
  authors: "Seunghoon Lee, Joonho Lee, Huanchen Zhai, and 15 others (including Ryan Babbush, John Preskill and Garnet Kin-Lic Chan)",
  institution: "California Institute of Technology; Columbia University; UC Berkeley; AWS Center for Quantum Computing; Google Quantum AI; Virginia Tech; Riverlane; and others",
  date: "2023 (preprint 2022)",
  category: "applications",
  difficulty: 3,
  plainSummary: "Eighteen chemists and quantum-algorithm researchers asked whether a quantum computer should be expected to find molecular ground-state energies exponentially faster than classical methods. They tested the quantum side on iron–sulfur clusters and the classical side on molecules and lattice models, found no evidence for such a speedup across chemistry, and left room for smaller, polynomial gains.",
  keyFindings: [
    "Phase estimation repeats about 1/S² times for a starting state with overlap S, so the cost of preparing a good starting state decides whether any speedup survives.",
    "Simple starting states lost weight exponentially with the number of metal centres, down to about 10⁻⁷ for the leading determinant of the nitrogenase FeMo-cofactor.",
    "Adiabatic preparation times for a model [2Fe-2S] cluster varied over eight orders of magnitude depending on the starting Hamiltonian.",
    "Coupled cluster, DMRG, tensor networks and embedding showed no sign of exponential cost growth at fixed error per unit in the systems tested.",
    "The authors conclude that exponential advantage across chemistry is not supported by current evidence; polynomial speedups are not ruled out.",
  ],
  realWorldImpact: "The paper made a point that later resource estimates for molecules such as FeMoco now address directly: a qubit and gate count means little without an argument about the starting state and about the best classical method. Later papers, several by the same authors, built cheaper state preparation for FeMoco and pushed classical calculations on the same model to chemical accuracy.",
  technicalAbstract: "The authors ask whether ground-state energy estimation, the most common task proposed for quantum chemistry on quantum computers, admits an exponential quantum advantage. They frame the question through a cost model in which phase estimation is repeated a number of times set by the overlap of the prepared state with the ground state. They study ansatz and adiabatic state preparation numerically in iron–sulfur clusters, and the empirical cost of classical heuristics in molecules and lattice models. They find no generic evidence for an exponential advantage, suggest that such speedups should not be assumed, and note that quantum computers may still be useful for chemistry through polynomial gains.",
  venue: "Nature Communications, volume 14, article 1952 (2023)",
  arxiv: "2208.02199",
  reference: "Lee, S., Lee, J., Zhai, H., Tong, Y., Dalzell, A. M., Kumar, A., Helms, P., Gray, J., Cui, Z.-H., Liu, W., Kastoryano, M., Babbush, R., Preskill, J., Reichman, D. R., Campbell, E. T., Valeev, E. F., Lin, L., & Chan, G. K.-L. (2023). Evaluating the evidence for exponential quantum advantage in ground-state quantum chemistry. Nature Communications, 14, 1952. DOI 10.1038/s41467-023-37587-6. arXiv:2208.02199.",
  lastUpdated: "December 29, 2026",
};
