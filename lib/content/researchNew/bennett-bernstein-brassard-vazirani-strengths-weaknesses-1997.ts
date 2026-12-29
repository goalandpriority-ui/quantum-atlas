import type { ResearchPaper } from "../researchTypes";

export const bennettBernsteinBrassardVaziraniStrengthsWeaknesses1997: ResearchPaper = {
  slug: "bennett-bernstein-brassard-vazirani-strengths-weaknesses-1997",
  title: "Strengths and Weaknesses of Quantum Computing",
  authors: "Charles H. Bennett, Ethan Bernstein, Gilles Brassard, Umesh Vazirani",
  institution: "IBM T. J. Watson Research Laboratory; Microsoft Corporation; Université de Montréal; University of California, Berkeley",
  date: "1997 (preprint dated December 1996)",
  category: "theory",
  difficulty: 4,
  plainSummary:
    "After Shor’s factoring algorithm, people asked whether quantum computers could solve every NP problem quickly. This paper proved that, if the problem is only available as a black box, they cannot: searching 2ⁿ possibilities needs on the order of 2^(n/2) queries, and Grover’s algorithm already reaches that limit.",
  keyFindings: [
    "Relative to a random oracle, with probability 1, NP is not contained in quantum time o(2^(n/2)) (Theorem 3.5).",
    "The bound is tight: Grover’s algorithm accepts NP relative to any oracle in O(2^(n/2)) time.",
    "The proof introduces query magnitude and a hybrid argument: each query can move the machine’s state only a little.",
    "Relative to a random permutation oracle, NP ∩ coNP is not in quantum time o(2^(n/3)), giving a quantum one-way permutation relative to that oracle.",
    "Bounded-error quantum machines can be made clean enough to call as subroutines, so BQP^BQP = BQP (Corollary 4.15).",
  ],
  realWorldImpact:
    "The paper sets the ceiling for brute-force quantum search: a square-root gain, no more, for any method that treats the problem as a black box. It is the standard answer to claims that quantum computers solve NP-complete problems by trying all answers at once. Its hybrid argument became the first quantum query lower-bound technique, later sharpened by Zalka and joined by the polynomial and adversary methods.",
  technicalAbstract:
    "Shor’s results raised the question of whether quantum computers can efficiently solve all of NP. The authors work with oracle quantum Turing machines and prove that, for an oracle chosen uniformly at random, NP is not contained in quantum time o(2^(n/2)) with probability 1. For a random permutation oracle they prove the weaker statement that NP ∩ coNP is not contained in quantum time o(2^(n/3)). Grover’s algorithm, which solves NP relative to any oracle in O(2^(n/2)) time, shows the first bound is tight. A second part shows that a bounded-error quantum machine can be boosted and cleaned so that it works as a subroutine, which gives BQP^BQP = BQP.",
  venue: "SIAM Journal on Computing 26(5), 1510–1523 (October 1997)",
  arxiv: "quant-ph/9701001",
  reference:
    "C. H. Bennett, E. Bernstein, G. Brassard and U. Vazirani (1997). Strengths and Weaknesses of Quantum Computing. SIAM Journal on Computing 26(5), 1510–1523. DOI: 10.1137/S0097539796300933. arXiv:quant-ph/9701001.",
  lastUpdated: "December 29, 2026",
};
