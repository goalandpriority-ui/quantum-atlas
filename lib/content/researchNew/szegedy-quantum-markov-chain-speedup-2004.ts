import type { ResearchPaper } from "../researchTypes";

export const szegedyQuantumMarkovChainSpeedup2004: ResearchPaper = {
  slug: "szegedy-quantum-markov-chain-speedup-2004",
  title: "Quantum speed-up of Markov chain based algorithms",
  authors: "Mario Szegedy",
  institution: "Rutgers University",
  date: "2004 (arXiv preprint January 2004, titled “Spectra of quantized walks and a √(δε) rule”)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "Szegedy shows how to turn any symmetric classical Markov chain into a quantum walk built from two reflections, and proves that the walk’s eigenphases are fixed by the chain’s eigenvalues. Using that, a search that classically costs about 1/(δε) walk steps, for spectral gap δ and marked fraction ε, needs only about 1/√(δε) quantum steps to detect a marked element.",
  keyFindings: [
    "Quantized walk: two registers, a reflection about the chain’s rows on each, and their product µ as one double step.",
    "Theorem 1: each eigenvalue λ = cos θ of the chain’s discriminant matrix gives walk eigenvalues e^(±2iθ).",
    "Detection of marked elements costs O(℘₀ + (℘₁ + ℘₂)/√(δε)) quantumly against ℘₀ + 1000(℘₁ + ℘₂)/(δε) for the classical walk.",
    "The algorithm never errs when nothing is marked and says “marked” with probability at least 1/1000 otherwise.",
    "Grover’s search and Ambainis’s element distinctness walk both fall out as special cases.",
  ],
  realWorldImpact: "The paper gave quantum algorithm designers a recipe: write a classical random-walk search, read off its gap and marked fraction, and quote the square-root quantum cost. Its walk operator, now called the Szegedy walk, is the starting point of the MNRS search framework, of quantum walk versions of Metropolis and Gibbs sampling, and of quantum PageRank. Its guarantee is for detecting, not finding, and for query or step counts, not wall-clock speed on hardware.",
  technicalAbstract: "The paper defines quantized bipartite walks, computes their spectra and uses them to generalise the search algorithms of Grover and Ambainis, which it reads as quantum walks with memory. The setting is a symmetric Markov chain on n elements where either nothing is marked or at least εn elements are, and the task is to tell the two cases apart. A black box offers three operations with costs: a uniform sample (℘₀), a step to a random neighbour (℘₁) and a marked test (℘₂). With δ the eigenvalue gap, a classical walk costs O(℘₀ + (℘₁ + ℘₂)/(δε)); the quantized walk costs O(℘₀ + (℘₁ + ℘₂)/√(δε)). The key tool is a formula for the spectrum of a product of two reflections.",
  venue: "Proceedings of the 45th Annual IEEE Symposium on Foundations of Computer Science (FOCS 2004), pages 32–41",
  arxiv: "quant-ph/0401053",
  reference: "Szegedy, M. (2004). Quantum speed-up of Markov chain based algorithms. In Proceedings of the 45th IEEE Symposium on Foundations of Computer Science, pages 32–41. IEEE Computer Society. Preprint: Spectra of quantized walks and a √(δε) rule, arXiv:quant-ph/0401053.",
  lastUpdated: "December 29, 2026",
};
