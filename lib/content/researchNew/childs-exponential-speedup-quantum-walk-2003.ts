import type { ResearchPaper } from "../researchTypes";

export const childsExponentialSpeedupQuantumWalk2003: ResearchPaper = {
  slug: "childs-exponential-speedup-quantum-walk-2003",
  title: "Exponential algorithmic speedup by quantum walk",
  authors: "Andrew M. Childs, Richard Cleve, Enrico Deotto, Edward Farhi, Sam Gutmann, Daniel A. Spielman",
  institution: "Massachusetts Institute of Technology; University of Calgary; Northeastern University",
  date: "2003 (preprint 2002)",
  category: "algorithms",
  difficulty: 4,
  plainSummary:
    "The authors built a black-box graph problem, crossing two binary trees joined by a random cycle, that a continuous-time quantum walk solves with polynomially many queries. They proved that every classical algorithm with up to 2^(n/6) queries succeeds with probability at most 4 · 2^(−n/6). To the authors’ knowledge it was the first algorithmic speedup from any quantum walk.",
  keyFindings: [
    "An oracle problem on the graph G′ₙ: given the random 2n-bit name of ENTRANCE, output the name of EXIT using queries that reveal neighbours.",
    "A general method to simulate a continuous-time quantum walk on any graph given by an edge-colouring oracle, with polynomially many oracle calls.",
    "Theorem 3: evolving for a random time up to n⁴/(2ε) finds EXIT with probability above (1 − ε)/(2n).",
    "Theorem 9: any classical algorithm making at most 2^(n/6) queries finds EXIT with probability at most 4 · 2^(−n/6).",
    "The lower bound comes from a chain of five games, ending with a random embedding of a binary tree into G′ₙ.",
  ],
  realWorldImpact:
    "The problem is artificial and has no direct use. The paper showed that exponential quantum speedups need not come from the quantum Fourier transform, and its colour-oracle simulation and lower-bound method became standard tools. Later work built on it: Childs’s 2008 proof that quantum walks are universal, tighter classical bounds, the 2026 proof that finding a path is still hard for quantum computers, and Babbush and coauthors’ 2023 oscillator algorithm.",
  technicalAbstract:
    "The paper gives an oracular problem that a quantum computer solves exponentially faster than any classical computer. Unlike earlier exponential speedups, which rest on quantum Fourier transforms, the algorithm is a continuous-time quantum walk. The authors first show how to carry out such a walk efficiently when the graph is available only through a black box. They then use it to traverse a specially built graph quickly, reaching a target vertex from a given start vertex. Finally they prove that no classical algorithm can find that target with high probability in subexponential time, so the separation holds against every classical strategy and not only against classical random walks.",
  venue: "Proceedings of the 35th ACM Symposium on Theory of Computing (STOC 2003)",
  arxiv: "quant-ph/0209131",
  reference:
    "A. M. Childs, R. Cleve, E. Deotto, E. Farhi, S. Gutmann and D. A. Spielman (2003), “Exponential algorithmic speedup by quantum walk”, Proceedings of the 35th ACM Symposium on Theory of Computing (STOC 2003); arXiv:quant-ph/0209131 (submitted 24 September 2002, revised 25 October 2002); DOI 10.1145/780542.780552.",
  lastUpdated: "December 29, 2026",
};
