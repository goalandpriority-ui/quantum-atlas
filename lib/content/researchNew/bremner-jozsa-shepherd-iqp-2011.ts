import type { ResearchPaper } from "../researchTypes";

export const bremnerJozsaShepherdIqp2011: ResearchPaper = {
  slug: "bremner-jozsa-shepherd-iqp-2011",
  title: "Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy",
  authors: "Michael J. Bremner, Richard Jozsa, Dan J. Shepherd",
  institution: "Leibniz Universität Hannover; DAMTP, University of Cambridge; CESG, Cheltenham",
  date: "2011 (preprint 2010)",
  category: "theory",
  difficulty: 4,
  plainSummary:
    "IQP circuits contain only commuting gates: Hadamards on every line, diagonal gates, Hadamards again. Bremner, Jozsa and Shepherd show that if you may keep only the runs where chosen qubits read 0, these circuits decide every problem in the class PP. So a fast classical sampler for them, even one off by up to 41% in each probability, would collapse the polynomial hierarchy to its third level.",
  keyFindings: [
    "Theorem 1: post-IQP = PostBQP = PP. A Hadamard gadget (one extra qubit, one CZ, one postselected 0) removes each Hadamard from the middle of a circuit.",
    "Theorem 2: classical sampling of IQP outputs within multiplicative error c < √2 would give post-BPP = PP.",
    "Corollary 1: the polynomial hierarchy would then collapse to its third level, PH = Δ₃, using Toda’s theorem and post-BPP ⊆ Δ₃.",
    "Theorem 3: if only O(log n) output lines are measured, exact classical sampling takes polynomial time.",
    "The same argument covers any circuit class that reaches PP with postselection, including constant-depth circuits.",
  ],
  realWorldImpact:
    "The paper gave the first hardness argument for sampling from a restricted, non-universal quantum model and set the template later used for boson sampling and random circuit sampling. Its weak point, multiplicative error, was taken up by Bremner, Montanaro and Shepherd (additive error 1/192 under conjectures, 2016), who also showed in 2017 that constant noise per qubit makes IQP sampling classically easy. Bluvstein and co-authors ran IQP-type circuits on 48 error-detected logical qubits in 2023.",
  technicalAbstract:
    "The authors study IQP circuits, in which every gate is diagonal in the X basis, so all gates commute. They define post-IQP, the languages decided with bounded error by uniform IQP circuit families when the output is conditioned on a postselection register, and prove that post-IQP equals PP. From this they argue that efficient classical sampling of IQP output distributions, even with multiplicative error of up to about 41% in each probability, would make the polynomial hierarchy collapse to its third level. They also show that when the output is read from only O(log n) lines, classical sampling becomes efficient.",
  venue: "Proceedings of the Royal Society A 467 (2126), 459–472 (2011)",
  arxiv: "1005.1407",
  reference:
    "M. J. Bremner, R. Jozsa and D. J. Shepherd (2011), “Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy”, Proceedings of the Royal Society A: Mathematical, Physical and Engineering Sciences 467 (2126), 459–472 (issue of 8 February 2011); arXiv:1005.1407 (submitted 9 May 2010); DOI 10.1098/rspa.2010.0301.",
  lastUpdated: "December 29, 2026",
};
