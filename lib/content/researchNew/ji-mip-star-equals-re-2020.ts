import type { ResearchPaper } from "../researchTypes";

export const jiMipStarEqualsRe2020: ResearchPaper = {
  slug: "ji-mip-star-equals-re-2020",
  title: "MIP* = RE",
  authors: "Zhengfeng Ji, Anand Natarajan, Thomas Vidick, John Wright, Henry Yuen",
  institution: "Tsinghua University; MIT; EPFL; UC Berkeley; Columbia University (affiliations as printed in the current arXiv version)",
  date: "2020 (arXiv preprint; short version in Communications of the ACM, 2021)",
  category: "theory",
  difficulty: 5,
  plainSummary:
    "A classical referee who questions two cooperating players that share entanglement, but cannot talk, can check claims about any problem whose yes-answers can be confirmed by search, including whether a program halts. The proof also shows that no algorithm can even approximate the best winning chance in such games, which settles Tsirelson’s problem in physics and refutes Connes’ embedding conjecture in operator algebras.",
  keyFindings: [
    "MIP*, interactive proofs with entangled provers, equals RE, the class of problems whose yes-instances a program can eventually confirm; the halting problem is in it.",
    "Two provers and one round of questions suffice; a halting machine gives a game of entangled value 1, a non-halting one a game of value at most 1/2.",
    "Deciding whether a two-player game’s entangled value is 1 or at most 1/2 is therefore undecidable, even with that promise.",
    "The core tool is a compression theorem that shrinks a verifier’s running time from poly(2ⁿ) to poly(n) while keeping value 1 and value ≤ 1/2 apart.",
    "Consequences: tensor-product and commuting-operator models of entanglement give different correlation sets, and Connes’ 1976 embedding conjecture is false.",
  ],
  realWorldImpact:
    "Nothing here speeds up a quantum computer or changes a laboratory Bell test. The result matters for how entanglement is modelled mathematically: finite-dimensional approximations cannot always reach what infinite-dimensional commuting models allow. It closed a line of complexity theory that began in 2004, answered questions in physics and operator algebras open for decades, and its reduction has been reused, for example against the Aldous–Lyons conjecture in 2024.",
  technicalAbstract:
    "The authors show that the languages decided by a classical polynomial-time verifier interacting with several all-powerful quantum provers that share entanglement are exactly the recursively enumerable languages. The proof combines the quantum low-degree test of Natarajan and Vidick, the classical low-individual-degree test, work of Natarajan and Wright, and the recursive compression framework of Fitzsimons, Ji, Vidick and Yuen. It yields an efficient reduction from the halting problem to deciding whether a two-player nonlocal game has entangled value 1 or at most 1/2. Since that value is uncomputable, Tsirelson’s problem has a negative answer, and, building on Fritz and on Junge and co-authors, Connes’ embedding conjecture is refuted.",
  venue: "arXiv preprint 2001.04383 (v1 14 January 2020; v4 dated 19 October 2026); short research-highlight version in Communications of the ACM 64 (11), 131–138 (2021)",
  arxiv: "2001.04383",
  reference:
    "Z. Ji, A. Natarajan, T. Vidick, J. Wright and H. Yuen (2020), “MIP* = RE”, arXiv:2001.04383 [quant-ph, cs.CC, math.OA]. Short version: Communications of the ACM 64 (11), 131–138 (2021), DOI: 10.1145/3485628.",
  lastUpdated: "December 30, 2026",
};
