import type { ResearchPaper } from "../researchTypes";

export const grimsleyAdaptVqe2019: ResearchPaper = {
  slug: "grimsley-adapt-vqe-2019",
  title: "An adaptive variational algorithm for exact molecular simulations on a quantum computer",
  authors: "Harper R. Grimsley, Sophia E. Economou, Edwin Barnes, Nicholas J. Mayhall",
  institution: "Department of Chemistry and Department of Physics, Virginia Tech, Blacksburg, Virginia",
  date: "2019 (preprint December 2018)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "This paper introduced ADAPT-VQE, a variational quantum eigensolver whose circuit is not fixed in advance. At each step it measures which operator from a pool would lower the energy fastest, appends that one, and re-optimises every angle. In noiseless simulations of LiH, BeH₂ and a stretched H₆ chain it beat a fixed UCCSD circuit on accuracy with fewer parameters.",
  keyFindings: [
    "The ansatz grows one operator per round; the operator chosen is the pool member with the largest energy gradient, measured as the expectation value of a commutator with the Hamiltonian.",
    "The pool held spin-complemented generalised one- and two-body fermionic operators, and an operator could be chosen again because the pool is never drained.",
    "The loop stops when the L2 norm of the pool gradient vector falls below ε = 10⁻¹, 10⁻² or 10⁻³.",
    "For LiH, every ADAPT run needed fewer than half of UCCSD’s 92 parameters; with ε = 10⁻³ the average error over the curves was 0.0002, 0.0041 and 0.0047 kcal/mol for LiH, BeH₂ and H₆.",
    "The authors state that ADAPT will likely need more measurements than UCCSD-VQE, because each round measures a gradient for the whole pool.",
  ],
  realWorldImpact: "ADAPT-VQE turned ansatz design into a search guided by the Hamiltonian, and most adaptive variational methods since 2019 change one step of its loop: the pool, the selection rule, the optimiser or the measurement scheme. Its results remain small-molecule simulations whose exact answers are computed classically. Hardware runs reported so far, such as a 2025 benzene study on an IBM processor, have not produced chemically accurate energies.",
  technicalAbstract: "Fixed ansätze such as unitary coupled cluster with singles and doubles limit variational quantum eigensolvers to approximate energies, and adding higher excitations is too costly for near-term devices. The authors propose ADAPT-VQE, which builds the ansatz from the molecule itself: starting from Hartree–Fock, it repeatedly measures energy gradients for a pool of fermionic operators, appends the operator with the largest gradient as a new parameterised exponential, and re-optimises all parameters, until the gradient norm drops below a threshold. In classical simulations of LiH, BeH₂ and linear H₆ dissociation, the resulting ansätze use far fewer parameters and shallower circuits than UCCSD while reaching higher accuracy, including for the strongly correlated H₆ case.",
  venue: "Nature Communications 10, 3007 (2019)",
  arxiv: "1812.11173",
  reference: "H. R. Grimsley, S. E. Economou, E. Barnes and N. J. Mayhall (2019). An adaptive variational algorithm for exact molecular simulations on a quantum computer. Nature Communications 10, 3007. DOI: 10.1038/s41467-019-10988-2. arXiv:1812.11173.",
  lastUpdated: "December 29, 2026",
};
