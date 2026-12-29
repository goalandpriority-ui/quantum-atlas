import type { ResearchPaper } from "../researchTypes";

export const babbushLinearTComplexitySpectra2018: ResearchPaper = {
  slug: "babbush-linear-t-complexity-spectra-2018",
  title: "Encoding Electronic Spectra in Quantum Circuits with Linear T Complexity",
  authors: "Ryan Babbush, Craig Gidney, Dominic W. Berry, Nathan Wiebe, Jarrod McClean, Alexandru Paler, Austin Fowler, Hartmut Neven",
  institution: "Google (Venice and Santa Barbara, California); Macquarie University; Microsoft Research; Linz Institute of Technology",
  date: "2018",
  category: "algorithms",
  difficulty: 4,
  plainSummary:
    "The authors build PREPARE and SELECT circuits for the Hubbard model and for electrons in a plane-wave basis whose T-gate cost per call grows only linearly with the number of orbitals. Running phase estimation directly on the qubitized walk made from these circuits, they estimate that classically hard instances need about a million physical qubits and hours of run time at a 10⁻³ error rate.",
  keyFindings: [
    "Unary iteration steps an index register through L values with L − 1 AND gates, 4L − 4 T gates, and about log L ancillas.",
    "The same trick gives a QROM data lookup costing 4L − 4 T gates whatever the word length.",
    "SELECT costs 10N + O(log N) T gates for the Hubbard model and 12N + O(log N) for plane-wave electronic structure.",
    "Phase estimation on the walk needs of order λ/ΔE queries, with no Trotter or Taylor truncation error.",
    "Reported logical T counts: 9.3 × 10⁷ for a 6×6 Hubbard lattice and 1.8 × 10⁷ for 54-orbital jellium.",
  ],
  realWorldImpact:
    "The paper set the template that most later fault-tolerant chemistry estimates follow: phase estimation on a qubitized walk, with PREPARE and SELECT built from unary iteration and QROM lookups. Later work by the same group cut costs further for molecules in arbitrary bases, and Trotter-based studies showed cheaper Hubbard estimates at relative precision. No quantum computer has run these circuits at useful size; the numbers are resource estimates.",
  technicalAbstract:
    "The paper gives circuits that encode the spectra of correlated-electron Hamiltonians exactly, up to the error of synthesising rotations. Used as oracles for qubitization, they let phase estimation sample eigenstates with O(λ/ε) queries, where λ is the sum of the absolute values of the Hamiltonian’s coefficients and ε the target precision. For the Hubbard model and for electronic structure in a basis that makes the Coulomb operator diagonal, the T-gate cost per query is O(N + log(1/ε)) for N orbitals. The authors compare this with earlier methods in asymptotic and absolute terms, then compile the circuits to the surface code at a 10⁻³ gate error rate and estimate that classically hard instances need about a million superconducting qubits and hours of run time.",
  venue: "Physical Review X 8, 041015 (2018)",
  arxiv: "1805.03662",
  reference:
    "R. Babbush, C. Gidney, D. W. Berry, N. Wiebe, J. McClean, A. Paler, A. Fowler and H. Neven (2018), “Encoding Electronic Spectra in Quantum Circuits with Linear T Complexity”, Physical Review X 8, 041015; arXiv:1805.03662 (submitted 9 May 2018, version 2 of 19 September 2018); DOI 10.1103/PhysRevX.8.041015.",
  lastUpdated: "December 29, 2026",
};
