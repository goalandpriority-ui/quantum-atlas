import type { ResearchPaper } from "../researchTypes";

export const berryTruncatedTaylorSeries2015: ResearchPaper = {
  slug: "berry-truncated-taylor-series-2015",
  title: "Simulating Hamiltonian dynamics with a truncated Taylor series",
  authors: "Dominic W. Berry, Andrew M. Childs, Richard Cleve, Robin Kothari, Rolando D. Somma",
  institution: "Macquarie University; University of Waterloo; University of Maryland; MIT; Los Alamos National Laboratory",
  date: "2015 (preprint 2014)",
  category: "algorithms",
  difficulty: 4,
  plainSummary:
    "The authors show how to apply e^(−iHt) on a quantum computer by cutting its Taylor series off after K terms and applying that polynomial with a linear combination of unitaries. Time is split into segments of a fixed size, and one round of oblivious amplitude amplification makes each segment succeed almost surely. The cost grows only logarithmically as the target error shrinks.",
  keyFindings: [
    "Input: H = Σ α_ℓ H_ℓ with unitary H_ℓ and α_ℓ > 0; the cost is set by T = (Σ α_ℓ)t.",
    "Segments are chosen so that T/r = ln 2, which makes the weights of each truncated series sum to almost exactly 2.",
    "A robust oblivious amplitude amplification lemma (Eqs. 12 to 16) turns success amplitude 1/2 into near-certainty with error O(δ) per segment.",
    "Truncation order K = O(log(T/ε)/log log(T/ε)), so the total is O(T log(T/ε)/log log(T/ε)) uses of select(H).",
    "For d-sparse Hamiltonians it matches the query and gate costs of the authors’ 2013 fractional-query algorithm with a much shorter argument.",
  ],
  realWorldImpact:
    "The paper made logarithmic precision cost easy to teach and to build. Babbush and coauthors used it in 2015 for second-quantized chemistry algorithms, Novo and Berry improved it in 2016, and its block-encoding and amplification ideas fed qubitization and the interaction-picture method. Qubitization later beat its proven cost, and a 2017 benchmark found it needed more qubits than its rivals. Small hardware tests exist; none shows an advantage.",
  technicalAbstract:
    "The paper gives a simple and efficient way to simulate Hamiltonian dynamics on a quantum computer by approximating the evolution operator with its truncated Taylor series. It covers a wide range of physical systems. As in another recent algorithm by the same authors, the cost depends only logarithmically on the inverse of the required precision, and this dependence is optimal. The simplification comes from applying the truncated series directly, using a technique for implementing linear combinations of unitary operations, which shortens both the algorithm and its analysis.",
  venue: "Physical Review Letters 114, 090502 (2015)",
  arxiv: "1412.4687",
  reference:
    "D. W. Berry, A. M. Childs, R. Cleve, R. Kothari and R. D. Somma (2015), “Simulating Hamiltonian dynamics with a truncated Taylor series”, Physical Review Letters 114, 090502; arXiv:1412.4687 (submitted 15 December 2014); DOI 10.1103/PhysRevLett.114.090502.",
  lastUpdated: "December 29, 2026",
};
