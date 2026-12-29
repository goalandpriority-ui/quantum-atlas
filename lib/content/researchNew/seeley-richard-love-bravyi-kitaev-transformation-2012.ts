import type { ResearchPaper } from "../researchTypes";

export const seeleyRichardLoveBravyiKitaevTransformation2012: ResearchPaper = {
  slug: "seeley-richard-love-bravyi-kitaev-transformation-2012",
  title: "The Bravyi-Kitaev transformation for quantum computation of electronic structure",
  authors: "Jacob T. Seeley, Martin J. Richard, Peter J. Love",
  institution: "Department of Physics, Haverford College",
  date: "2012",
  category: "applications",
  difficulty: 3,
  plainSummary: "Seeley, Richard and Love turned the Bravyi–Kitaev encoding of fermions into explicit formulas that chemists could use. They defined the qubit sets each fermion operator touches, wrote molecular Hamiltonian terms in Pauli form, and built the hydrogen molecule’s four-qubit Hamiltonian, which needed 74 gates per Trotter step against 82 under Jordan–Wigner.",
  keyFindings: [
    "Each fermion operator becomes a Pauli string on its update, parity and flip sets, each of size O(log n), instead of Jordan–Wigner’s O(n) string.",
    "Table I sorts molecular Hamiltonian terms into five operator classes; Table II gives a†ᵢaⱼ for ten cases of index parity and set membership.",
    "Minimal-basis H₂ at 1.401 bohr maps to 15 Pauli terms under both encodings, and the two qubit Hamiltonians have the same spectrum.",
    "One first-order Trotter step costs 30 single-qubit gates and 44 CNOTs under Bravyi–Kitaev, against 46 and 36 under Jordan–Wigner.",
    "With an interleaved term order, ±10⁻⁴ hartree took 3 steps (222 gates) under Bravyi–Kitaev and 4 steps (328 gates) under Jordan–Wigner.",
  ],
  realWorldImpact: "This paper is where most quantum chemists first met the Bravyi–Kitaev mapping in usable form. Its four-qubit H₂ Hamiltonian was the starting point of a 2016 superconducting-qubit experiment by O’Malley and colleagues, which dropped two qubits the encoding leaves fixed. Later comparisons over dozens of molecules found the encoding usually at least as cheap as Jordan–Wigner, with gains appearing from a few tens of spin orbitals upward.",
  technicalAbstract: "The authors note that simulating fermions on qubits with the Jordan–Wigner transformation costs O(n) qubit operations for each fermionic operator, and they develop the alternative proposed by Bravyi and Kitaev, which costs O(log n). They give the qubit sets and operator forms needed to apply it to quantum chemistry Hamiltonians, then treat the smallest example, molecular hydrogen in a minimal basis. For one Trotter step, the Bravyi–Kitaev circuit needs fewer gates than the Jordan–Wigner one. Because the asymptotic scaling is also better, they argue that the encoding should be preferred for quantum computations of electronic structure in general.",
  venue: "Journal of Chemical Physics, volume 137, article 224109 (2012)",
  arxiv: "1208.5986",
  reference: "Seeley, J. T., Richard, M. J., and Love, P. J. (2012). The Bravyi-Kitaev transformation for quantum computation of electronic structure. Journal of Chemical Physics, 137, 224109. DOI 10.1063/1.4768229. arXiv:1208.5986.",
  lastUpdated: "December 29, 2026",
};
