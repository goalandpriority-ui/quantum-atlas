import type { ResearchPaper } from "../researchTypes";

export const vonBurgQuantumCatalysis2021: ResearchPaper = {
  slug: "von-burg-quantum-catalysis-2021",
  title: "Quantum computing enhanced computational catalysis",
  authors: "Vera von Burg, Guang Hao Low, Thomas Häner, Damian S. Steiger, Markus Reiher, Martin Roetteler, Matthias Troyer",
  institution: "ETH Zürich (Laboratory of Physical Chemistry); Microsoft Quantum (Redmond and Zürich)",
  date: "2021 (preprint 2020)",
  category: "applications",
  difficulty: 4,
  plainSummary:
    "The authors costed a fault-tolerant quantum computation of energies along the reaction cycle of a ruthenium catalyst that turns CO₂ into methanol. A new way of compressing the electron-repulsion integrals, double factorization, cut the Toffoli gate count for the standard FeMoco benchmark by about ten times against earlier qubitization methods, to about 10¹⁰ gates on a few thousand logical qubits.",
  keyFindings: [
    "Eight catalyst structures with 52 to 65 active orbitals need about 3,400 to 8,900 logical qubits and 1.1 × 10¹⁰ to 4.6 × 10¹⁰ Toffoli gates at 1 mHartree, the authors report.",
    "For FeMoco (54 orbitals) double factorization needs 2.3 × 10¹⁰ Toffolis at a 1 mHartree truncation, against 2.3 × 10¹¹ and 1.2 × 10¹² for the earlier qubitization variants they compare.",
    "At an assumed 10 µs per logical Toffoli, 10¹⁰ Toffolis take about 28 hours; the authors call 100 ns logical gates a long-term goal.",
    "Three density functionals disagree by more than 50 kJ/mol on some relative energies, which is the classical uncertainty the quantum computation would remove.",
    "Toffoli cost grows roughly as N^3.25 with the number of active orbitals N, so larger active spaces for dynamical correlation remain costly.",
  ],
  realWorldImpact:
    "The paper moved fault-tolerant chemistry estimates from the lone FeMoco benchmark to a full catalytic cycle chosen by chemists, and its double-factorized walk became a standard baseline. Lee and co-authors (2021) re-costed it beside tensor hypercontraction, Goings and co-authors (2022) compared it for cytochrome P450, and Beverland and co-authors (2022) used a ruthenium structure labelled XVIII as the chemistry test of Microsoft’s resource estimator. No such computation has been run on hardware.",
  technicalAbstract:
    "Quantum computers could, in principle, find electronic energies of strongly correlated molecules without the exponential cost that limits exact classical methods. The authors estimate the resources for computing energies of intermediates and transition states in a ruthenium catalyst’s cycle that binds and activates CO₂ and converts it to methanol. They give new circuits for qubitized phase estimation with double-factorized four-index integrals that lower the cost by more than an order of magnitude compared with earlier methods. They also discuss how hard it is to enlarge the active space enough to capture dynamical correlation, and they outline what hardware and further research would be needed.",
  venue: "Physical Review Research 3, 033055 (2021)",
  arxiv: "2007.14460",
  reference:
    "V. von Burg, G. H. Low, T. Häner, D. S. Steiger, M. Reiher, M. Roetteler and M. Troyer (2021), “Quantum computing enhanced computational catalysis”, Physical Review Research 3, 033055. DOI 10.1103/PhysRevResearch.3.033055. arXiv:2007.14460.",
  lastUpdated: "December 29, 2026",
};
