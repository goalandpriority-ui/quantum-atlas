import type { ResearchPaper } from "../researchTypes";

export const aaronsonPostselectionPp2005: ResearchPaper = {
  slug: "aaronson-postselection-pp-2005",
  title: "Quantum Computing, Postselection, and Probabilistic Polynomial-Time",
  authors: "Scott Aaronson",
  institution: "Institute for Advanced Study, Princeton",
  date: "2005 (preprint 2004)",
  category: "theory",
  difficulty: 4,
  plainSummary:
    "Suppose a quantum computer could throw away every run in which a chosen qubit did not read 1, however rare that outcome is. Aaronson proves that such a machine solves exactly the problems in PP, a classical counting class. Because the postselected class is obviously closed under AND, the equality gives a short new proof that PP is closed under intersection.",
  keyFindings: [
    "Defines PostBQP: polynomial-size quantum circuits whose answer is read only on runs where a flag qubit is 1, an event that need only have nonzero probability.",
    "Theorem 4: PostBQP = PP. The proof of PP ⊆ PostBQP tries 2n + 1 ratios β/α = 2^i and checks the overlap of one qubit with |+⟩.",
    "Corollary: PP is closed under intersection and nonadaptive truth-table reductions, results first proved by Beigel–Reingold–Spielman and Fortnow–Reingold.",
    "Linear non-unitary gates, or a |ψ|^p measurement rule with p ≠ 2, would let a quantum computer solve PP-complete problems.",
    "For p = 4, 6, 8, … the modified class equals PP exactly; for every constant p ≠ 2 it lies between PP and PSPACE.",
  ],
  realWorldImpact:
    "Nobody builds a postselecting computer; the theorem is a proof tool. Its practical legacy is in quantum advantage experiments: Bremner, Jozsa and Shepherd, Aaronson and Arkhipov, and Morimae, Fujii and Fitzsimons used PostBQP = PP to argue that classical computers cannot exactly sample IQP, linear-optical or one-clean-qubit circuits unless the polynomial hierarchy collapses. Google’s 2019 experiment ran a sampling task from the same family.",
  technicalAbstract:
    "The paper asks which problems a polynomial-time quantum computer could decide if it were allowed to condition on a measurement outcome of any nonzero probability. It names the class PostBQP and proves it equals PP. It then shows that some small changes to the rules of quantum mechanics, such as allowing linear but non-unitary evolution or changing the exponent in the measurement rule, would make PP-complete problems efficiently solvable. A corollary is a short proof that PP is closed under intersection, first proved by Beigel, Reingold and Spielman, and of an extension due to Fortnow and Reingold, offered as an example of quantum methods simplifying classical complexity theory.",
  venue: "Proceedings of the Royal Society A, volume 461, pages 3473–3482 (2005)",
  arxiv: "quant-ph/0412187",
  reference:
    "S. Aaronson (2005). Quantum computing, postselection, and probabilistic polynomial-time. Proceedings of the Royal Society A: Mathematical, Physical and Engineering Sciences 461, 3473–3482. arXiv:quant-ph/0412187.",
  lastUpdated: "December 30, 2026",
};
