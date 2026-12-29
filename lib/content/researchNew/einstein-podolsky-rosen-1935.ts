import type { ResearchPaper } from "../researchTypes";

export const einsteinPodolskyRosen1935: ResearchPaper = {
  slug: "einstein-podolsky-rosen-1935",
  title: "Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?",
  authors: "A. Einstein, B. Podolsky, N. Rosen",
  institution: "Institute for Advanced Study, Princeton, New Jersey",
  date: "1935",
  category: "theory",
  difficulty: 3,
  plainSummary: "A four-page argument that quantum mechanics leaves something out. Two particles that interacted and then separated can be prepared so that measuring either the position or the momentum of one predicts the same quantity of the other with certainty. The authors argued that both quantities of the untouched particle must therefore be real, which the wavefunction cannot express.",
  keyFindings: [
    "Proposed a sufficient test for reality: if a quantity can be predicted with certainty without disturbing a system, it corresponds to an element of physical reality.",
    "Defined a complete theory as one with a counterpart for every element of reality.",
    "Wrote down a two-particle wavefunction in which x₁ − x₂ and p₁ + p₂ are both sharp, so one particle’s position or momentum fixes the other’s.",
    "Concluded that the wavefunction description is incomplete, while leaving open whether a complete theory exists.",
    "Proposed no experiment; the spin version came from Bohm (1951) and the testable inequality from Bell (1964).",
  ],
  realWorldImpact: "The paper named the correlations now called entanglement as a puzzle. Bell turned its assumptions into an inequality in 1964, experiments by Clauser, Aspect and others violated it, and a 2015 Delft test closed the main loopholes together. The same correlations are the working resource in teleportation, entanglement-based key distribution and continuous-variable quantum optics, so the paper sits at the root of quantum information even though the local picture behind its conclusion did not survive experiment.",
  technicalAbstract: "The authors ask whether the quantum wavefunction gives a complete description of a physical system. They take completeness to mean that every element of reality has a counterpart in the theory, and they offer a sufficient criterion for reality: certain prediction without disturbance. For two operators that do not commute, quantum mechanics cannot give both values at once, so either the description is incomplete or the two quantities are not real together. Using a correlated two-particle state, they show that measuring either quantity on one particle lets one predict the matching quantity on the other, which they argue makes both real, and so the description is incomplete.",
  venue: "Physical Review, volume 47, pages 777–780 (15 May 1935)",
  reference: "Einstein, A., Podolsky, B., and Rosen, N. (1935). Can Quantum-Mechanical Description of Physical Reality Be Considered Complete? Physical Review, 47, 777–780. DOI 10.1103/PhysRev.47.777.",
  lastUpdated: "December 29, 2026",
};
