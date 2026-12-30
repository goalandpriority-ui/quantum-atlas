import type { ResearchPaper } from "../researchTypes";

export const aaronsonChenFoundationsOfSupremacy2017: ResearchPaper = {
  slug: "aaronson-chen-foundations-of-supremacy-2017",
  title: "Complexity-Theoretic Foundations of Quantum Supremacy Experiments",
  authors: "Scott Aaronson, Lijie Chen",
  institution: "The University of Texas at Austin; Tsinghua University",
  date: "2017 (preprint 2016)",
  category: "theory",
  difficulty: 4,
  plainSummary: "Aaronson and Chen ask what a 40–50 qubit random-circuit experiment could prove. They define a checkable task, Heavy Output Generation (output mostly strings whose ideal probability is above the median), and show it is classically hard if one plain-looking guessing problem, QUATH, is hard. They also give a new low-memory simulation algorithm and prove that some limits on such hardness proofs are unavoidable.",
  keyFindings: [
    "HOG asks for samples at least 2/3 of which are “heavy” (above the median probability); an ideal device scores about 0.847 under the exponential-probability heuristic.",
    "Theorem 3.5: if QUATH holds (no fast classical way to guess whether 0ⁿ is heavy with a 2⁻ⁿ-sized edge), no fast classical algorithm solves HOG.",
    "A Savitch-style recursion simulates n qubits at depth d in O(n log d) memory and O(n(2d)^(n+1)) time, with a memory-for-time trade-off in between.",
    "Theorem 5.1: an oracle exists where classical and quantum sampling coincide yet the polynomial hierarchy is infinite, so strong sampling theorems must be non-relativizing.",
    "Fourier Sampling needs 1 quantum query but Ω(N) randomized queries, refuting a conjecture of Aaronson and Ambainis.",
  ],
  realWorldImpact: "HOG became the heavy-output test inside IBM’s quantum volume benchmark, and Aaronson and Gunn adapted QUATH to the linear cross-entropy score Google used in 2019. The paper also set the terms of the classical counter-attack: its simulation trade-off is a template for memory-limited simulators. What it does not supply is a proof: QUATH is an assumption, and later spoofing and noisy-circuit algorithms show where its conditions stop matching real experiments.",
  technicalAbstract: "The authors study what complexity theory can say about near-term quantum supremacy experiments with about 40–50 good qubits. They propose an average-case assumption about random circuits under which no efficient classical algorithm passes a statistical test that the quantum device passes, a statement about outputs rather than distributions. They give a polynomial-space simulation of n-qubit, m-gate circuits in m^O(n) time and explain why known algorithms do not break the assumption. They show strong approximate-sampling supremacy theorems cannot relativize, show Fourier Sampling separates constant from linear query complexity, and show that supremacy relative to small-circuit oracles needs some assumption.",
  venue: "32nd Computational Complexity Conference (CCC 2017), Leibniz International Proceedings in Informatics (LIPIcs) volume 79, article 22, pages 22:1–22:67",
  arxiv: "1612.05903",
  reference: "Aaronson, S., & Chen, L. (2017). Complexity-Theoretic Foundations of Quantum Supremacy Experiments. In R. O’Donnell (Ed.), 32nd Computational Complexity Conference (CCC 2017), LIPIcs 79, 22:1–22:67. Schloss Dagstuhl – Leibniz-Zentrum für Informatik. DOI 10.4230/LIPIcs.CCC.2017.22. arXiv:1612.05903.",
  lastUpdated: "December 29, 2026",
};
