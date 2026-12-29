import type { ResearchPaper } from "../researchTypes";

export const ambainisElementDistinctness2004: ResearchPaper = {
  slug: "ambainis-element-distinctness-2004",
  title: "Quantum walk algorithm for element distinctness",
  authors: "Andris Ambainis",
  institution: "University of Waterloo (as printed in arXiv version 9)",
  date: "2007 (conference version 2004; preprint 2003)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "Ambainis shows how a quantum computer can find two equal entries in a list of N items while reading the list only about N^(2/3) times, where a classical computer needs about N reads. The method walks through sets of stored entries, changing one entry per step, and its count matches a lower bound proved earlier, so it cannot be beaten.",
  keyFindings: [
    "Element distinctness, finding i ≠ j with x_i = x_j among N items, takes O(N^(2/3)) quantum queries (Theorem 3), down from the O(N^(3/4)) of Buhrman and co-authors (2000).",
    "The count matches Shi’s Ω(N^(2/3)) lower bound, so the quantum query complexity is settled at Θ(N^(2/3)).",
    "Finding k equal items among N takes O(N^(k/(k+1))) queries; the paper leaves open whether this is optimal for k ≥ 3.",
    "With memory for only r stored items the cost is O(max(N/√r, r)) queries, using O(r(log M + log N)) qubits (Theorem 4).",
    "With a hash table and skip list, running time is the query count times a polylogarithmic factor, given quantum random-access memory.",
  ],
  realWorldImpact: "The paper changed how quantum algorithms are designed more than what they compute. Its walk on stored sets became the template that Szegedy generalised to Markov chains and that Magniez, Nayak, Roland and Santha turned into a standard search framework, used for triangle finding and many other problems. Cryptographers use it to price quantum collision attacks, where its heavy need for quantum memory is the main obstacle. It has not been run on hardware at any useful size.",
  technicalAbstract: "The author builds a new quantum algorithm for element distinctness, and for its extension to k equal items, out of a quantum walk. Element distinctness asks for two equal values among N given items. The new algorithm makes O(N^(2/3)) queries, which beats the earlier O(N^(3/4)) algorithm of Buhrman and co-authors and equals Shi’s lower bound, so it is optimal. For the extension, in which k equal items must be found among N, the same approach gives O(N^(k/(k+1))) queries.",
  venue: "SIAM Journal on Computing, volume 37, issue 1, pages 210–239 (2007); conference version in Proceedings of the 45th IEEE Symposium on Foundations of Computer Science (FOCS 2004), pages 22–31",
  arxiv: "quant-ph/0311001",
  reference: "Ambainis, A. (2007). Quantum walk algorithm for element distinctness. SIAM Journal on Computing, 37(1), 210–239. Conference version: Proceedings of the 45th IEEE Symposium on Foundations of Computer Science (FOCS 2004), 22–31. arXiv:quant-ph/0311001.",
  lastUpdated: "December 29, 2026",
};
