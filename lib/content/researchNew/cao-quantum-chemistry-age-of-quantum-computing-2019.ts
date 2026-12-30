import type { ResearchPaper } from "../researchTypes";

export const caoQuantumChemistryAgeOfQuantumComputing2019: ResearchPaper = {
  slug: "cao-quantum-chemistry-age-of-quantum-computing-2019",
  title: "Quantum Chemistry in the Age of Quantum Computing",
  authors: "Yudong Cao, Jonathan Romero, Jonathan P. Olson and 10 others (with Alán Aspuru-Guzik as corresponding author)",
  institution: "Harvard University, Zapata Computing, University of Toronto, with Macquarie, Waterloo, MIT, Intel Labs and the J. Heyrovský Institute (Prague)",
  date: "2019 (preprint 2018)",
  category: "applications",
  difficulty: 3,
  plainSummary: "A long review, written for chemists and quantum computing researchers at once, of how quantum computers might solve chemistry problems that classical methods find hard. It covers what classical methods can and cannot do, the complexity theory of electronic structure and of vibronic spectra, phase estimation for fault-tolerant machines, variational methods for noisy ones, and dynamics.",
  keyFindings: [
    "It collects the worst-case complexity results: Hartree–Fock is NP-complete, N-representability and the exact density functional are QMA-complete, and time evolution is in BQP.",
    "It points out that these worst-case results do not say how hard typical molecules are in practice.",
    "It links molecular vibronic spectra to matrix permanents and boson sampling, while noting it is unclear whether chemical instances are hard.",
    "It treats dynamics as a natural quantum target: Trotter simulation costs grow polynomially with qubit count and avoid the dynamical sign problem.",
    "It gives 10,000 physical qubits per logical qubit as a rough, conservative error-correction overhead.",
  ],
  realWorldImpact: "The review became a standard entry point for chemists moving into quantum computing, and its two-track layout (fault-tolerant phase estimation against near-term variational methods) shaped how the field was taught. Later work sharpened its cautions: classical algorithms now handle the vibronic sampling it highlighted, and Lee and colleagues argued in 2023 that exponential advantage for ground states is not established in general.",
  technicalAbstract: "The authors start from the difficulty of simulating quantum systems on classical computers and the possibility that quantum devices, using superposition and entanglement, could give accurate answers efficiently for problems such as molecular electronic structure. Noting two decades of progress in quantum algorithms and hardware, they survey the algorithms and results that bear on quantum chemistry. The review is pitched so that quantum chemists and quantum computing researchers can each follow the other field’s side of the argument.",
  venue: "Chemical Reviews, volume 119, issue 19, pages 10856–10915 (2019)",
  arxiv: "1812.09976",
  reference: "Cao, Y., Romero, J., Olson, J. P., Degroote, M., Johnson, P. D., Kieferová, M., Kivlichan, I. D., Menke, T., Peropadre, B., Sawaya, N. P. D., Sim, S., Veis, L., and Aspuru-Guzik, A. (2019). Quantum Chemistry in the Age of Quantum Computing. Chemical Reviews, 119(19), 10856–10915. DOI 10.1021/acs.chemrev.8b00803. arXiv:1812.09976.",
  lastUpdated: "December 29, 2026",
};
