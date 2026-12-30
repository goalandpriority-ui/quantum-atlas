import type { ResearchPaper } from "../researchTypes";

export const morvanPhaseTransitionsRandomCircuitSampling2024: ResearchPaper = {
  slug: "morvan-phase-transitions-random-circuit-sampling-2024",
  title: "Phase transitions in random circuit sampling",
  authors: "A. Morvan, B. Villalonga, X. Mi and 182 others (Google Quantum AI and collaborators)",
  institution: "Google Quantum AI, with co-authors from NASA Ames Research Center and several universities",
  date: "2024 (preprint 2023)",
  category: "hardware",
  difficulty: 4,
  plainSummary: "Google Quantum AI asks when a noisy random-circuit experiment still behaves like one large quantum system. It reports two sharp changes in the cross-entropy score: one as circuits get deeper, and one as the error per cycle rises. Below a critical error per cycle the score tracks fidelity and cannot be cheaply faked; Google’s 67-qubit, 32-cycle run sits on that side, it says.",
  keyFindings: [
    "A noise-driven transition: once errors per cycle pass a critical value, the chip behaves like separate small pieces and the XEB score stops tracking fidelity.",
    "A solvable “weak link” model predicts the critical point at εn ≈ (4/T) ln 2 for two halves joined every T cycles; experiments at T = 8, 12 and 18 follow the trend.",
    "Two-dimensional simulations give a lower bound of 0.47 errors per cycle for the critical value.",
    "A depth-driven transition: XEB curves for different qubit counts cross at a size-independent number of cycles, linked to anti-concentration.",
    "A 67-qubit, 32-cycle run with 880 two-qubit gates reached an estimated fidelity of about 0.1 to 0.15 percent; a 70-qubit, 24-cycle run is also reported.",
  ],
  realWorldImpact: "The paper gives a test for whether a random-circuit-sampling claim is in the hard regime: count errors per cycle and compare with the critical value. That reframed the debate opened by polynomial-time algorithms for noisy circuits. Google’s Frontier cost estimates for the 67- and 70-qubit runs are Google’s claims and were later recomputed lower by the Zuchongzhi 3.0 team; the 2024 Willow benchmark built on the same framework.",
  technicalAbstract: "Random circuit sampling is used to compare quantum processors with classical computers, but noise limits it. The authors map noisy random circuits to a statistical model and use cross-entropy benchmarking to see two phase transitions. One is dynamical in the number of cycles and extends the noiseless anti-concentration point. The other is a quantum phase transition set by the error per cycle; a weak-link model that tunes the balance between noise and coherent evolution locates it, and experiments confirm it. Below the critical error rate, global correlations dominate and the experiment uses the full Hilbert space. A 67-qubit, 32-cycle experiment is reported, with a classical cost the authors argue exceeds existing supercomputers.",
  venue: "Nature, volume 634, issue 8033, pages 328–333 (2024)",
  arxiv: "2304.11119",
  reference: "Morvan, A., Villalonga, B., Mi, X., et al. (2024). Phase transitions in random circuit sampling. Nature, 634, 328–333. DOI 10.1038/s41586-024-07998-6. arXiv:2304.11119.",
  lastUpdated: "December 29, 2026",
};
