import type { ResearchPaper } from "../researchTypes";

export const bravyiGossetCliffordDominatedSimulation2016: ResearchPaper = {
  slug: "bravyi-gosset-clifford-dominated-simulation-2016",
  title: "Improved classical simulation of quantum circuits dominated by Clifford gates",
  authors: "Sergey Bravyi, David Gosset",
  institution: "IBM T.J. Watson Research Center; Caltech (Walter Burke Institute for Theoretical Physics and Institute for Quantum Information and Matter)",
  date: "2016",
  category: "theory",
  difficulty: 4,
  plainSummary:
    "Circuits built only from Clifford gates are easy for an ordinary computer, but adding T gates makes them universal. Bravyi and Gosset gave classical algorithms whose cost grows exponentially only in the number of T gates, not in the number of qubits, and used one to simulate a 40-qubit hidden shift circuit with up to 48 T gates on a laptop.",
  keyFindings: [
    "Each T gate is swapped for a magic state |A⟩ plus Clifford steps, so the hard part becomes writing t copies of |A⟩ as a sum of stabilizer states.",
    "Two copies of |A⟩ are an exact sum of two stabilizer states, which already gives at most 2^(t/2) terms for t T gates.",
    "Allowing a small error, about 2^(0.228t) terms suffice, where 0.228 = −2 log₂ cos(π/8); this drives the sampling algorithm.",
    "A norm-estimation trick using random stabilizer states costs time linear, not quadratic, in the number of terms.",
    "A 40-qubit hidden shift circuit with 40 and 48 T gates was simulated on a laptop in several hours, recovering the hidden bits.",
  ],
  realWorldImpact:
    "The paper turned the T count into a practical yardstick: a circuit with a few dozen T gates can be checked classically, however many qubits it uses. Its ideas, refined in 2019, became the extended stabilizer method in IBM’s Qiskit Aer simulator, and the question of how many stabilizer terms t magic states need is now a research topic of its own.",
  technicalAbstract:
    "The authors extend the Gottesman–Knill theorem to Clifford+T circuits on n qubits with t T gates. They give one classical algorithm that estimates the probability of a chosen output string and another that samples outputs from a distribution close to the true one. Both run in time polynomial in n and in the number of Clifford gates, times a factor exponential in t only: about 2^(0.5t) for probabilities and about 2^(0.23t) for sampling. The methods rest on decompositions of tensor powers of a magic state into stabilizer states. The authors suggest the tools can verify medium-sized Clifford-dominated computations, and they report simulating a hidden shift algorithm on 40 qubits with a few hundred Clifford gates and close to 50 T gates.",
  venue: "Physical Review Letters 116, 250501 (2016)",
  arxiv: "1601.07601",
  reference:
    "S. Bravyi and D. Gosset (2016). Improved classical simulation of quantum circuits dominated by Clifford gates. Physical Review Letters 116, 250501. DOI: 10.1103/PhysRevLett.116.250501. arXiv:1601.07601.",
  lastUpdated: "December 30, 2026",
};
