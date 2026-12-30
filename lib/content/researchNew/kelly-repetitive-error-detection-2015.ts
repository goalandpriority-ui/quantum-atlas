import type { ResearchPaper } from "../researchTypes";

export const kellyRepetitiveErrorDetection2015: ResearchPaper = {
  slug: "kelly-repetitive-error-detection-2015",
  title: "State preservation by repetitive error detection in a superconducting quantum circuit",
  authors: "J. Kelly, R. Barends, A. G. Fowler and 19 others (John M. Martinis’s group)",
  institution: "Department of Physics, University of California, Santa Barbara; Google Inc. (present address of several authors); University of Melbourne",
  date: "2015 (preprint 2014)",
  category: "error-correction",
  difficulty: 3,
  plainSummary: "The Santa Barbara team put nine superconducting qubits in a line, five holding a bit and four checking neighbouring pairs, and repeated the checks for up to eight cycles. A matching decoder then recovered the stored 0 or 1. The nine-qubit chain lost the bit 8.5 times less often than a single idle qubit and the five-qubit chain 2.7 times less, so the bigger code did better.",
  keyFindings: [
    "Five data and four measure Xmon qubits in a 1D chain ran up to eight rounds of ZZ parity checks without resetting the measure qubits between rounds.",
    "After eight cycles the failure to recover |0…0⟩ or |1…1⟩ fell 2.7 times (five qubits) and 8.5 times (nine qubits) below one physical qubit idling as long.",
    "The authors derived an error-suppression factor Λ = 3.2 from the five- and nine-qubit results and read it as evidence of operation below the repetition-code threshold.",
    "Only bit flips are caught: a three-qubit GHZ state kept 78% fidelity after two cycles with no detection events, but its phase is not protected.",
    "Better decoding cut the nine-qubit, eight-cycle logical error from 3.35% to 2.30%; leakage to |2⟩ made detection events grow with cycle number.",
  ],
  realWorldImpact: "The paper showed protection that grows with the number of qubits over repeated cycles, which the authors describe as a requirement not met until then. Its recipe of detection events, space-time matching and a Λ factor became Google’s standard yardstick: the 2021 repetition code (21 qubits, 50 rounds) and the 2023 and 2024 surface codes are reported in the same terms.",
  technicalAbstract: "The authors store classical logical states in a one-dimensional repetition code on nine superconducting qubits and protect them from environmental bit flips. Projective, non-demolition parity measurements are repeated cycle after cycle, and the history of their outcomes is used to infer where errors happened. Compared with a single physical qubit, the probability of failing to recover the input after eight cycles falls by a factor of 2.7 with five qubits and 8.5 with nine. They also check by tomography that a GHZ state is preserved. The authors present the growing suppression with system size as a basic requirement for fault-tolerant quantum computing that had not been shown before.",
  venue: "Nature 519, 66–69 (2015)",
  arxiv: "1411.7403",
  reference: "J. Kelly, R. Barends, A. G. Fowler, A. Megrant, E. Jeffrey, T. C. White, D. Sank, J. Y. Mutus, B. Campbell, Yu Chen, Z. Chen, B. Chiaro, A. Dunsworth, I.-C. Hoi, C. Neill, P. J. J. O’Malley, C. Quintana, P. Roushan, A. Vainsencher, J. Wenner, A. N. Cleland and J. M. Martinis (2015). State preservation by repetitive error detection in a superconducting quantum circuit. Nature, 519, 66–69. DOI: 10.1038/nature14270. arXiv:1411.7403.",
  lastUpdated: "December 30, 2026",
};
