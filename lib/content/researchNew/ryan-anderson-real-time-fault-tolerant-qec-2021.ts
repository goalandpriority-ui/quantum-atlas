import type { ResearchPaper } from "../researchTypes";

export const ryanAndersonRealTimeFaultTolerantQec2021: ResearchPaper = {
  slug: "ryan-anderson-real-time-fault-tolerant-qec-2021",
  title: "Realization of real-time fault-tolerant quantum error correction",
  authors: "C. Ryan-Anderson, J. G. Bohnet, K. Lee and 14 others",
  institution: "Honeywell Quantum Solutions, Broomfield, Colorado (Quantinuum by publication)",
  date: "2021",
  category: "error-correction",
  difficulty: 3,
  plainSummary: "A ten-qubit trapped-ion machine stored one logical qubit in the seven-qubit colour code and checked it for errors up to six times in a row. A classical controller read each round of checks and decided the correction while the qubits stayed coherent. Preparing and reading the logical qubit beat a bare qubit, but each round of checking still added about 2% error.",
  keyFindings: [
    "One logical qubit in the [[7,1,3]] colour code, using all ten ¹⁷¹Yb⁺ qubits: seven data qubits and three ancillas reused by mid-circuit measurement and reset.",
    "Average logical state-preparation-and-measurement error 1.7(6) × 10⁻³, against 2.4(8) × 10⁻³ for the physical qubits.",
    "Up to six rounds of flagged, adaptive syndrome extraction, decoded by a lookup table in real time, with corrections kept in a software Pauli frame.",
    "Each correction cycle added a logical error of about 1.75% to 1.8% per basis on average, or 2.70(6)% for any logical Pauli error.",
    "A logical magic state T|+⟩ was prepared non-fault-tolerantly with 2.2(6)% error, which the authors compare with a 33.5% distillation threshold estimate.",
  ],
  realWorldImpact: "The paper showed the whole loop of repeated, fault-tolerant error correction running live on one machine: measure, decode, decide, continue. It did not show a logical qubit that loses information more slowly than a physical one; the authors’ simulations put the cycle error about nine times above the two-qubit gate error, and they named leakage and dephasing as the main things to fix. Later Quantinuum experiments built on the same code.",
  technicalAbstract: "The authors encode one logical qubit in Steane’s [[7,1,3]] colour code on a ten-qubit trapped-ion computer with a quantum charge-coupled device layout. Prepared in the six eigenstates of three mutually unbiased bases, it shows an average logical preparation-and-measurement error of 1.7(6) × 10⁻³, below the 2.4(8) × 10⁻³ of the physical qubits. They then repeat fault-tolerant syndrome extraction, decode in real time, and apply corrections either as Pauli-frame updates or as physical gates, keeping the logical qubit coherent. They also prepare a logical magic state below the distillation threshold, and use system simulations to identify the hardware changes needed to reach the pseudo-threshold.",
  venue: "Physical Review X 11, 041058 (2021)",
  arxiv: "2107.07505",
  reference: "C. Ryan-Anderson, J. G. Bohnet, K. Lee, D. Gresh, A. Hankin, J. P. Gaebler, D. Francois, A. Chernoguzov, D. Lucchetti, N. C. Brown, T. M. Gatterman, S. K. Halit, K. Gilmore, J. A. Gerber, B. Neyenhuis, D. Hayes and R. P. Stutz (2021). Realization of real-time fault-tolerant quantum error correction. Physical Review X, 11, 041058. DOI: 10.1103/PhysRevX.11.041058. arXiv:2107.07505.",
  lastUpdated: "December 30, 2026",
};
