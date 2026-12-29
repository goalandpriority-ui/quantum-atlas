import type { ResearchPaper } from "../researchTypes";

export const barencoElementaryGates1995: ResearchPaper = {
  slug: "barenco-elementary-gates-1995",
  title: "Elementary gates for quantum computation",
  authors: "Adriano Barenco, Charles H. Bennett, Richard Cleve and 6 others",
  institution: "Oxford University, IBM Research, University of Calgary, MIT, AT&T Bell Labs, New York University, UCLA, University of Innsbruck",
  date: "1995",
  category: "theory",
  difficulty: 3,
  plainSummary: "Nine authors prove that the controlled-NOT gate together with arbitrary one-qubit gates can build every quantum operation on any number of qubits exactly, with no spare qubits. They then count the cost: at most 6 basic gates for any controlled one-qubit gate, at most 16 for a Toffoli, and a number growing like n² for a gate with n − 1 controls.",
  keyFindings: [
    "CNOT plus all one-qubit gates is an exactly universal set: any unitary on n qubits can be written as a finite circuit of them.",
    "Any controlled-U on two qubits needs at most four one-qubit gates and two CNOTs (Corollary 5.3).",
    "Any doubly controlled U, the Toffoli gate included, needs at most eight one-qubit gates and eight CNOTs (Corollary 6.2).",
    "A gate with n − 1 controls can be built with no work qubits in Θ(n²) basic operations, about 48n², and needs at least n − 1.",
    "Counting with arbitrary two-qubit gates instead, the Toffoli takes 5, or 3 if stray signs are allowed; a general n-qubit unitary takes Θ(n³4ⁿ).",
  ],
  realWorldImpact: "Quantum compilers still work toward the target this paper fixed: a circuit of one-qubit gates and one kind of two-qubit entangling gate. Its controlled-U recipe, its square-root trick for doubly controlled gates and its borrowed-qubit tricks for multi-controlled NOTs are standard textbook material and are cited as building blocks by later synthesis papers. Those papers cut its gate counts for general unitaries by large factors, but not the gate set itself.",
  technicalAbstract: "The authors show that a classical two-bit gate, the exclusive-or (controlled-NOT), together with all one-bit unitary gates generates every unitary operation on n bits, so the set is universal in an exact sense. They then study how many of these elementary gates are needed for generalised Deutsch–Toffoli gates, meaning controlled operations with one or more control bits, and for other two- and three-bit gates. Upper and lower bounds are given, the asymptotic cost of n-bit Deutsch–Toffoli gates is pinned down, and a final section discusses what the constructions imply for the cost of arbitrary n-bit unitary operations.",
  venue: "Physical Review A, volume 52, page 3457 (1995)",
  arxiv: "quant-ph/9503016",
  reference: "Barenco, A., Bennett, C. H., Cleve, R., DiVincenzo, D. P., Margolus, N., Shor, P., Sleator, T., Smolin, J., and Weinfurter, H. (1995). Elementary gates for quantum computation. Physical Review A, 52, 3457. DOI 10.1103/PhysRevA.52.3457. arXiv:quant-ph/9503016.",
  lastUpdated: "December 29, 2026",
};
