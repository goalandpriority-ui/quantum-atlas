import type { ResearchPaper } from "../researchTypes";

export const kerenidisPrakashRecommendationSystems2017: ResearchPaper = {
  slug: "kerenidis-prakash-recommendation-systems-2017",
  title: "Quantum Recommendation Systems",
  authors: "Iordanis Kerenidis, Anupam Prakash",
  institution: "CNRS, IRIF, Université Paris Diderot; Centre for Quantum Technologies, National University of Singapore; Nanyang Technological University",
  date: "2017 (preprint 2016)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "Kerenidis and Prakash give a quantum algorithm that recommends a product to a user by sampling from a low-rank approximation of a users-by-products preference matrix, without rebuilding the matrix. With the data kept in a binary tree of squared entries that a quantum computer can query, one recommendation costs time polynomial in the rank and polylogarithmic in the matrix size.",
  keyFindings: [
    "A tree of partial sums of squared entries per row lets a quantum computer prepare any stored row as a quantum state in polylog(mn) time.",
    "Quantum singular value estimation writes each singular value to precision ε‖A‖_F in O(polylog(mn)/ε) time, using A/‖A‖_F = PᵗQ and phase estimation.",
    "Projecting a user’s row onto the large-singular-value subspace and measuring gives a recommendation in O(poly(k) polylog(mn)) expected time for most users.",
    "The running time does not depend on the matrix’s sparsity or condition number, and the output is a classical product index.",
    "Tang showed in 2018 that a classical algorithm with sampling access to the same tree is only polynomially slower.",
  ],
  realWorldImpact: "From 2016 to 2018 the paper was a standard example of an exponential quantum speedup for a practical machine-learning task. Its tree data structure and its singular value estimation routine were reused in later quantum algorithms for least squares and regression. The speedup claim did not survive Tang’s 2018 classical algorithm, and the paper is now read mainly as the origin of the data-structure input model and of dequantization.",
  technicalAbstract: "Recommendation systems start from an m × n matrix of past purchases or ratings that is assumed to be close to a matrix of small rank k. Known classical methods reconstruct an approximation of that matrix, which takes time polynomial in m and n. The authors instead sample a product from an approximation of the user’s row, using a quantum routine that projects a vector onto the row space spanned by the large singular values. With the data stored in a quantum-accessible tree, the total cost is O(poly(k) polylog(mn)). They describe it as the first recommendation algorithm with polylogarithmic dependence on the dimensions.",
  venue: "8th Innovations in Theoretical Computer Science Conference (ITCS 2017), LIPIcs volume 67, article 49, pages 49:1–49:21",
  arxiv: "1603.08675",
  reference: "Kerenidis, I., and Prakash, A. (2017). Quantum Recommendation Systems. In 8th Innovations in Theoretical Computer Science Conference (ITCS 2017), Leibniz International Proceedings in Informatics (LIPIcs) 67, 49:1–49:21. DOI 10.4230/LIPIcs.ITCS.2017.49. arXiv:1603.08675.",
  lastUpdated: "December 30, 2026",
};
