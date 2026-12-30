import type { ResearchPaper } from "../researchTypes";

export const beverlandRequirementsPracticalAdvantage2022: ResearchPaper = {
  slug: "beverland-requirements-practical-advantage-2022",
  title: "Assessing requirements to scale to practical quantum advantage",
  authors: "Michael E. Beverland, Prakash Murali, Matthias Troyer and 7 others",
  institution: "Microsoft Quantum (Redmond and Zürich); ETH Zürich (Department of Computer Science)",
  date: "2022",
  category: "error-correction",
  difficulty: 3,
  plainSummary:
    "A Microsoft team built a layered method for estimating what a fault-tolerant quantum computer needs, from algorithm down to physical qubits, and released it as the Azure Quantum Resource Estimator. Applied to a spin-dynamics simulation, a catalyst energy and 2048-bit factoring on six assumed qubit types, it gives hundreds of thousands to tens of millions of physical qubits and runtimes from under a second to centuries.",
  keyFindings: [
    "The three workloads need 230, 2,740 and 25,481 logical qubits after layout, and 2.4 × 10⁶, 5.4 × 10¹¹ and 1.5 × 10¹⁰ T states, in the authors’ Table I.",
    "On a qubit with 50 ns gates and 10⁻⁴ error, Microsoft’s estimates are 0.68 million qubits for dynamics, 1.9 million and 1.0 month for chemistry, and 8.7 million and 18 hours for factoring.",
    "The same chemistry circuit is estimated at 260 years with 100 µs gates and 10⁻³ error, so qubit speed alone moves runtime by thousands of times.",
    "Magic-state factories take 95% or more of the qubits for the small dynamics job, but only about 1% for factoring.",
    "The authors name size, speed and controllability as the qubit properties that decide whether a machine can reach useful scale.",
  ],
  realWorldImpact:
    "The paper is the reference description of Microsoft’s resource estimator, which later became open source, and its three workloads became common test cases. Its figures are estimates under stated models, not measurements. Later hand-optimised work, such as Gidney’s 2025 estimate of under a million qubits for RSA-2048 against this paper’s 37 million, shows how far the algorithm and layout can move such numbers.",
  technicalAbstract:
    "The authors argue that quantum computers will need to be large to be useful, and that architecture choices should be judged against concrete applications before such machines exist. They describe a resource-estimation framework that separates the stack into layers, from a high-level program through a logical instruction set and an error-correction scheme down to physical qubit parameters, and they implement it in a public tool. Running it on three applications at scale, they find that practical advantage needs hundreds of thousands to millions of physical qubits. They single out qubit size, speed and controllability as critical, and offer the tool so others can study design trade-offs.",
  venue: "arXiv preprint arXiv:2211.07629 (2022); the arXiv page lists no journal reference",
  arxiv: "2211.07629",
  reference:
    "M. E. Beverland, P. Murali, M. Troyer, K. M. Svore, T. Hoefler, V. Kliuchnikov, G. H. Low, M. Soeken, A. Sundaram and A. Vaschillo (2022), “Assessing requirements to scale to practical quantum advantage”, arXiv:2211.07629 [quant-ph], submitted 14 November 2022.",
  lastUpdated: "December 30, 2026",
};
