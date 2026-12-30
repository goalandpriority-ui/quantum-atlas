import type { ResearchPaper } from "../researchTypes";

export const tillichZemorHypergraphProductCodes2014: ResearchPaper = {
  slug: "tillich-zemor-hypergraph-product-codes-2014",
  title: "Quantum LDPC codes with positive rate and minimum distance proportional to n^{1/2}",
  authors: "Jean-Pierre Tillich, Gilles Zémor",
  institution: "INRIA (Projet Secret, Le Chesnay) and Institut de Mathématiques de Bordeaux, Université Bordeaux 1",
  date: "2014 (preprint 2009; conference version ISIT 2009)",
  category: "error-correction",
  difficulty: 4,
  plainSummary:
    "Tillich and Zémor showed how to turn any two classical parity-check codes into a quantum code whose checks automatically commute. With good sparse classical codes as input, the quantum code keeps a fixed fraction of its qubits as logical qubits, needs only bounded-weight checks, and has distance growing like the square root of its length.",
  keyFindings: [
    "The hypergraph product of two classical codes is a valid CSS code for any choice of parity-check matrices: the X and Z checks always commute.",
    "Its dimension is k₁k₂ + k₁ᵀk₂ᵀ (Proposition 14); a full-rank [n, k, d] code with itself gives n² + (n − k)² qubits and k² logical qubits.",
    "Its distance is at least min(d₁, d₂, d₁ᵀ, d₂ᵀ) (Theorem 15), so the square case keeps the classical distance d.",
    "Check weights are sums of a row weight and a column weight, so sparse classical codes give sparse quantum codes.",
    "The toric code is the special case of two cycle codes; the paper set decoding aside for later work.",
  ],
  realWorldImpact:
    "Before this paper, no quantum LDPC family with fixed rate had a proven distance growing faster than the logarithm of its length. The hypergraph product became the standard first example of a high-rate quantum LDPC code: it underlies the 2015 linear-time quantum expander decoder, the 2018 constant-overhead fault-tolerance result and recent neutral-atom architecture proposals, and later product constructions generalise it.",
  technicalAbstract:
    "The paper notes that the best known lower bound on the minimum distance of fixed-rate quantum LDPC codes was logarithmic in the block length. It gives a construction, a product of the Tanner graphs of two classical codes, that always yields a CSS code, computes its dimension from the dimensions of the two classical codes and their transposes, and bounds its distance below by the smallest of the four classical distances. Feeding in fixed-rate classical LDPC codes with linear distance produces quantum LDPC codes with fixed non-zero rate and minimum distance proportional to the square root of the block length.",
  venue: "IEEE Transactions on Information Theory, volume 60, page 1193 (DOI 10.1109/TIT.2013.2292061)",
  arxiv: "0903.0566",
  reference:
    "Tillich, J.-P., and Zémor, G. (2014). Quantum LDPC codes with positive rate and minimum distance proportional to n^{1/2}. IEEE Transactions on Information Theory, 60, 1193. DOI 10.1109/TIT.2013.2292061. Preprint arXiv:0903.0566 (3 March 2009, revised 11 January 2013); preliminary version in Proceedings of IEEE ISIT 2009.",
  lastUpdated: "December 30, 2026",
};
