import type { ResearchPaper } from "../researchTypes";

export const kuperbergDihedralHiddenSubgroup2003: ResearchPaper = {
  slug: "kuperberg-dihedral-hidden-subgroup-2003",
  title: "A subexponential-time quantum algorithm for the dihedral hidden subgroup problem",
  authors: "Greg Kuperberg",
  institution: "Department of Mathematics, University of California, Davis",
  date: "2005 (preprint 2003)",
  category: "algorithms",
  difficulty: 4,
  plainSummary:
    "Kuperberg gave the first quantum algorithm that finds a hidden reflection in the dihedral group D_N faster than exponential time: 2^{O(√log N)} queries and steps. It works by pairing single-qubit samples so that their labels cancel bit by bit. The method also solves hidden shift problems, which later made it the standard quantum attack on CSIDH-style isogeny cryptography.",
  keyFindings: [
    "Theorem 1.1: a hidden reflection in D_N is found with time and query complexity 2^{O(√log N)}, against order √N queries for classical algorithms.",
    "For N = 2^n, Algorithm 1 uses O(8^{√n}) queries and Õ(8^{√n}) time (Theorem 3.1), with m = ⌈√(n−1)⌉ pairing stages per bit of the answer.",
    "The core step: a CNOT on two phase qubits with labels k and ℓ leaves one qubit with label k + ℓ or k − ℓ, each with probability 1/2.",
    "A greedy variant needs Õ(3^{√(2 log₃ N)}) queries (Theorem 5.1), and the method extends to hidden shifts in any finitely generated abelian group.",
    "The algorithm also needs 2^{O(√log N)} quantum memory, a cost later removed by Regev (2004) and by Kuperberg’s own 2011 sieve.",
  ],
  realWorldImpact:
    "No device has run the sieve. Its influence is on paper: Childs, Jao and Soukharev used it in 2010 for subexponential quantum isogeny construction, and the quantum security estimates for the CSIDH key exchange by Bonnetain and Schrottenloher and by Peikert (both Eurocrypt 2020) build on its descendants. Because Regev tied a polynomial-time dihedral algorithm to lattice problems, the sieve being only subexponential matters for lattice schemes too.",
  technicalAbstract:
    "The paper studies the dihedral hidden subgroup problem: an oracle evaluates a function on D_N that is invariant under one unknown reflection, and the task is to find it. Classical algorithms need about √N queries. The quantum algorithm starts like other hidden subgroup algorithms, with a character (Fourier) transform on the group, which yields two-dimensional representations labelled by random integers. It then tensors pairs of these representations and extracts summands until it reaches target representations whose measurement reveals the reflection bit by bit. Time and query complexity are exp(C√log N). The same method solves the hidden shift problem for every finitely generated abelian group.",
  venue: "SIAM Journal on Computing, volume 35, issue 1, pages 170–188",
  arxiv: "quant-ph/0302112",
  reference:
    "Kuperberg, G. (2005). A subexponential-time quantum algorithm for the dihedral hidden subgroup problem. SIAM Journal on Computing, 35(1), 170–188. DOI 10.1137/S0097539703436345. Preprint arXiv:quant-ph/0302112 (submitted 14 February 2003, revised 20 December 2004).",
  lastUpdated: "December 29, 2026",
};
