import type { ResearchPaper } from "../researchTypes";

export const kempeKitaevRegevLocalHamiltonian2006: ResearchPaper = {
  slug: "kempe-kitaev-regev-local-hamiltonian-2006",
  title: "The Complexity of the Local Hamiltonian Problem",
  authors: "Julia Kempe, Alexei Kitaev, Oded Regev",
  institution: "CNRS and LRI, Université de Paris-Sud, and UC Berkeley (Kempe); California Institute of Technology (Kitaev); Tel Aviv University (Regev)",
  date: "2006 (conference version 2004)",
  category: "theory",
  difficulty: 4,
  plainSummary:
    "Deciding whether a system of qubits has a low ground-state energy was known to be QMA-complete, the quantum version of NP-complete, when each energy term touches three or more qubits. Kempe, Kitaev and Regev proved the same for terms touching only two qubits, with two independent proofs, and showed that two-body adiabatic computation on qubits is as powerful as the circuit model.",
  keyFindings: [
    "Theorem 1: the 2-local Hamiltonian problem is QMA-complete. Earlier, Kitaev had shown this for 5-local terms and Kempe and Regev for 3-local terms; the 1-local case is in P.",
    "The first proof uses only linear algebra: a projection lemma, a unary clock and a trick that checks controlled-phase gates with clock-only two-qubit terms.",
    "The second proof builds a three-body term from two-body terms with three mediator qubits and third-order perturbation theory, using an energy penalty Δ = δ⁻³.",
    "Each use of the projection lemma costs at most 1/8 in energy; after four uses, no-instances keep ground energy above 1/2 − ε while yes-instances sit below ε.",
    "Theorem 5: adiabatic computation with 2-local Hamiltonians on qubits can efficiently simulate any quantum circuit.",
  ],
  realWorldImpact:
    "The result tells physicists and algorithm designers that no efficient method, classical or quantum, is expected to find ground energies of all two-body qubit Hamiltonians. Its perturbative gadget became a standard tool: Oliveira and Terhal used gadgets for the 2D square lattice (2005), Jordan and Farhi extended them to k-body terms (2008), and annealing proposals use them to build many-body couplings from two-body hardware.",
  technicalAbstract:
    "The k-local Hamiltonian problem asks whether the smallest eigenvalue of a sum of polynomially many Hermitian terms, each acting on at most k qubits, is below a or above b. It is complete for QMA, the class of problems with quantum proofs checkable by an efficient quantum verifier. Completeness was known for k of three or more, and the 1-local case is easy. The authors settle k = 2, showing QMA-completeness in two ways: by elementary linear algebra built on a lemma for Hamiltonians with a large penalty term, and by a perturbation-theory method for sums of two Hamiltonians. As a consequence, adiabatic computation with two-body qubit interactions is equivalent to the circuit model.",
  venue: "SIAM Journal on Computing, volume 35, issue 5, pages 1070–1097 (2006); preliminary version in FSTTCS 2004",
  arxiv: "quant-ph/0406180",
  reference:
    "Kempe, J., Kitaev, A. and Regev, O. (2006). The complexity of the local Hamiltonian problem. SIAM Journal on Computing, 35(5), 1070–1097. DOI 10.1137/S0097539704445226. Preliminary version in Proceedings of the 24th Conference on Foundations of Software Technology and Theoretical Computer Science (FSTTCS 2004). Preprint arXiv:quant-ph/0406180 (24 June 2004, revised 2 October 2005).",
  lastUpdated: "December 30, 2026",
};
