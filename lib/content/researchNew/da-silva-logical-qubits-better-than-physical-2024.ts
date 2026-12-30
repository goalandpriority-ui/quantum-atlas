import type { ResearchPaper } from "../researchTypes";

export const daSilvaLogicalQubitsBetterThanPhysical2024: ResearchPaper = {
  slug: "da-silva-logical-qubits-better-than-physical-2024",
  title: "Demonstration of logical qubits and repeated error correction with better-than-physical error rates",
  authors: "A. Paetznick, M. P. da Silva, C. Ryan-Anderson and 29 others",
  institution: "Microsoft Azure Quantum; Quantinuum",
  date: "2024 (preprint)",
  category: "error-correction",
  difficulty: 3,
  plainSummary: "Microsoft and Quantinuum researchers encoded qubits in two small error-correcting codes on Quantinuum’s H2 trapped-ion machine and prepared entangled logical Bell pairs. When runs with flagged errors were thrown away, the logical pairs went wrong far less often than the same circuit on bare qubits. They also ran up to three rounds of repeated correction with a 12-qubit code.",
  keyFindings: [
    "Two logical qubits in the [[7,1,3]] Steane code gave a Bell-state error of 0.05% with correction, against 0.50% for bare qubits: a reported gain of 9.8.",
    "Four logical qubits in two blocks of the [[12,2,4]] carbon code, 30 physical qubits in all, gave 0.17% against 0.8%: a reported gain of 4.7.",
    "Adding post-selection left zero errors in 17,389 Steane runs and 15,409 carbon runs, quoted as gains of 500 and 800.",
    "Up to three rounds of carbon-code correction stayed below physical baselines, with a fitted logical error of about 0.3% per round, near two physical CNOTs.",
    "About 30% of runs were discarded by a state-preparation check before correction began.",
  ],
  realWorldImpact: "It was among the first experiments in which entangled logical qubits beat their physical counterparts on the same task, and its 800-fold figure became Microsoft’s headline. The gain depends on discarding flagged runs and on zero observed errors, so the conservative end of the interval computed on this page is nearer 48. Later work moved to 12 logical qubits on H2 and to below-threshold surface-code memories.",
  technicalAbstract: "The authors run fault-tolerant encoding and correction circuits on a shuttling-based trapped-ion processor and compare logical error rates with physical ones. A Bell state of two [[7,1,3]] logical qubits has an error rate 9.8 to 500 times below the physical rate, depending on how much post-selection is used. Two Bell pairs in a [[12,2,4]] code built from Knill’s C4/C6 construction reach 4.7 to 800 times below physical. Repeated correction with the [[12,2,4]] code, using syndrome extraction by one-bit teleportation, keeps logical errors under physical circuit baselines, and the error per round approaches that of two physical CNOTs, though the fit is uncertain.",
  venue: "arXiv preprint 2404.02280 (v3, 17 November 2024); no journal reference listed on arXiv",
  arxiv: "2404.02280",
  reference: "A. Paetznick, M. P. da Silva, C. Ryan-Anderson, J. M. Bello-Rivas, J. P. Campora III, A. Chernoguzov, J. M. Dreiling, C. Foltz and 24 others (2024). Demonstration of logical qubits and repeated error correction with better-than-physical error rates. arXiv:2404.02280. DOI: 10.48550/arXiv.2404.02280.",
  lastUpdated: "December 30, 2026",
};
