import type { ResearchPaper } from "../researchTypes";

export const chenExponentialSuppressionRepetitionCode2021: ResearchPaper = {
  slug: "chen-exponential-suppression-repetition-code-2021",
  title: "Exponential suppression of bit or phase errors with cyclic error correction",
  authors: "Google Quantum AI (Zijun Chen, Kevin J. Satzinger, Juan Atalaya and 88 others on the arXiv author list)",
  institution: "Google Quantum AI",
  date: "2021 (preprint February 2021)",
  category: "error-correction",
  difficulty: 3,
  plainSummary: "Google Quantum AI ran repetition codes of 5 to 21 superconducting qubits on a Sycamore processor for up to 50 rounds of parity checks. Each step up in code size cut the logical error per round by a factor of about 3, so the 21-qubit code erred more than 100 times less often than the 5-qubit one. The code guards against one error type only.",
  keyFindings: [
    "Google reports a suppression factor Λ = 3.18 ± 0.08 for the phase-flip code and 2.99 ± 0.09 for the bit-flip code, per increase of the distance by two.",
    "Logical error per round fell from 8.7 × 10⁻³ at 5 qubits (distance 3) to 6.7 × 10⁻⁵ at 21 qubits (distance 11), and the rate stayed steady over 50 rounds.",
    "Resetting the measure qubits every round removed leakage, and a correlation analysis of detection events showed errors were mostly local, with excess correlations near 3 × 10⁻³.",
    "High-energy impact events spoiled about 0.5% of the data; those stretches were removed before computing logical errors.",
    "A seven-qubit distance-2 surface code detected errors in both bases; after discarding runs with any detection, its logical error was about 2 × 10⁻³ per round.",
  ],
  realWorldImpact: "Google describes this as the first measurement of the suppression factor Λ over many rounds of repeated checks, and the paper set the vocabulary later papers use: detection events, error-edge probabilities and error budgets for 1/Λ. Google’s own follow-ups reported a surface code that improved from distance 3 to 5 in 2023, and in 2024 a distance-7 surface code with Λ = 2.14 and repetition codes with Λ = 8.4.",
  technicalAbstract: "The authors run one-dimensional repetition codes embedded in the two-dimensional grid of a 54-qubit Sycamore transmon processor, using up to 21 qubits, and measure the logical error per round as the code grows from 5 to 21 qubits. They find exponential suppression by more than a factor of 100 across that range, steady over 50 rounds of correction. They check that the errors are local by estimating pairwise correlations of detection events, and find that a simple depolarizing error model accounts for most of the observed performance. They also run a small two-dimensional surface code that detects errors and show its behaviour agrees with the same model, which they present as groundwork for a scalable fault-tolerant machine.",
  venue: "Nature 595, 383–387 (2021)",
  arxiv: "2102.06132",
  reference: "Google Quantum AI (Z. Chen, K. J. Satzinger, J. Atalaya et al.) (2021). Exponential suppression of bit or phase errors with cyclic error correction. Nature, 595, 383–387. DOI: 10.1038/s41586-021-03588-y. arXiv:2102.06132 (preprint title: Exponential suppression of bit or phase flip errors with repetitive error correction).",
  lastUpdated: "December 30, 2026",
};
