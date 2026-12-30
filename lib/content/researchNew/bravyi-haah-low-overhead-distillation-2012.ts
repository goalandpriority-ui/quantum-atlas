import type { ResearchPaper } from "../researchTypes";

export const bravyiHaahLowOverheadDistillation2012: ResearchPaper = {
  slug: "bravyi-haah-low-overhead-distillation-2012",
  title: "Magic state distillation with low overhead",
  authors: "Sergey Bravyi and Jeongwan Haah",
  institution: "IBM Watson Research Center (Yorktown Heights) and Institute for Quantum Information and Matter, Caltech",
  date: "2012",
  category: "error-correction",
  difficulty: 4,
  plainSummary:
    "Bravyi and Haah found a family of small error-detecting codes, built from “triorthogonal” binary matrices, that turn 3k + 8 noisy T-type magic states into k cleaner ones. Because many outputs come out of each round, the number of raw states needed per good state grows more slowly with the target accuracy than with the older 15-to-1 protocol.",
  keyFindings: [
    "A binary matrix whose row pairs and row triples all overlap evenly gives a stabilizer code on which applying T to every qubit acts as a logical T, up to Clifford fixes.",
    "The [[3k + 8, k, 2]] family distils k magic states at once, with output error (1 + 3k)p² per state for input error p.",
    "Cost grows as log^γ(1/ε) with γ = log₂((3k + 8)/k), approaching log₂3 ≈ 1.585, against about 2.46 for 15-to-1.",
    "With raw error 1% and perfect Cliffords, the authors’ optimised chains need 187.9 raw states per output at 10⁻¹², against 418.0 using only older protocols.",
    "A computer search found a [[49, 1, 5]] code with output error 1411p⁵, and the authors conjectured that γ can never fall below 1.",
  ],
  realWorldImpact:
    "Triorthogonal codes became a standard tool in factory design. Litinski’s 2019 factories use the 20-to-4 member as their second level, and a review by Campbell, Terhal and Vuillot credits Bravyi–Haah codes with about three times lower space-time cost than 15-to-1. The paper’s γ ≥ 1 conjecture was later disproved, and newer methods such as cultivation now compete with distillation.",
  technicalAbstract:
    "The authors define triorthogonal matrices, binary matrices in which every pair and every triple of rows has even overlap, and show that each one yields a CSS stabilizer code with a transversal T gate on all its logical qubits. Using one family of such codes, with encoding rate tending to 1/3, they distil the magic state T|+⟩ from noisy copies with Clifford gates and Pauli measurements only. The number of raw states per output scales as a power γ of log(1/ε), with γ tending to log₂3. They also give a linear-algebra method for finding new triorthogonal matrices and report roughly a halving of the overhead at output error 10⁻¹² compared with the best earlier protocols.",
  venue: "Physical Review A, volume 86, article 052329 (2012)",
  arxiv: "1209.2426",
  reference:
    "Bravyi, S., & Haah, J. (2012). Magic state distillation with low overhead. Physical Review A, 86, 052329. DOI 10.1103/PhysRevA.86.052329. Preprint arXiv:1209.2426 (11 September 2012).",
  lastUpdated: "December 30, 2026",
};
