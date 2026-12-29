import type { ResearchPaper } from "../researchTypes";

export const campbellQdriftRandomCompiler2019: ResearchPaper = {
  slug: "campbell-qdrift-random-compiler-2019",
  title: "A random compiler for fast Hamiltonian simulation",
  authors: "Earl Campbell",
  institution: "University of Sheffield (Department of Physics and Astronomy)",
  date: "2019 (preprint 2018)",
  category: "algorithms",
  difficulty: 3,
  plainSummary:
    "Campbell shows that a circuit for e^(iHt) can be built by picking Hamiltonian terms at random, each with probability proportional to its weight, and rotating by the same small angle every time. Averaged over the random choices, about 2λ²t²/ε rotations reach error ε, where λ is the sum of the weights. The number of terms never enters that count.",
  keyFindings: [
    "Rule: draw term j with probability h_j/λ, apply e^(iτH_j) with fixed τ = λt/N, repeat N times.",
    "The averaged channel is within (2λ²t²/N)e^(2λt/N) of the ideal evolution in diamond distance, so N = ⌈2λ²t²/ε⌉ suffices.",
    "Gate count depends on λ, t and ε only; the number of terms L is hidden inside λ ≤ ΛL.",
    "Reported gate counts 306 to 1,006 times below the best of four Suzuki orders for propane, carbon dioxide and ethane at ε = 10⁻³, t = 6,000 (rigorous bounds).",
    "The cost grows as t² and 1/ε, so high-order Trotter formulas win beyond a crossover time the paper puts near t = 10⁷ to 10⁸.",
  ],
  realWorldImpact:
    "The paper moved Hamiltonian-simulation cost estimates for chemistry from counting terms to counting total weight. Later work proved when one random circuit is accurate (Chen and coauthors, 2021), interpolated between qDRIFT and randomized Trotter (Ouyang, White, Campbell, 2020), split large and small terms between methods (Hagan and Wiebe, 2023; Günther and coauthors, 2025) and added higher orders (qSWIFT, 2023). An IBM-led team ran qDRIFT circuits inside a Krylov method on Heron processors in 2025.",
  technicalAbstract:
    "The paper introduces a randomized way to compile time evolution under a Hamiltonian written as a weighted sum of terms. Each gate is chosen at random with probability set by the strength of its term. The resulting circuit size depends on the sum of the term strengths, the ℓ1 norm of the coefficient list, and not on the number of terms or on the largest term. This suits electronic-structure Hamiltonians, which have very many terms of very uneven size. For propane, carbon dioxide and ethane the author reports large reductions against standard Trotter–Suzuki formulas at precision 10⁻³, and similar savings for phase estimation at chemical accuracy.",
  venue: "Physical Review Letters 123, 070503 (2019)",
  arxiv: "1811.08017",
  reference:
    "E. Campbell (2019), “A random compiler for fast Hamiltonian simulation”, Physical Review Letters 123, 070503 (published 14 August 2019); arXiv:1811.08017 (submitted 19 November 2018); DOI 10.1103/PhysRevLett.123.070503.",
  lastUpdated: "December 29, 2026",
};
