import type { ResearchPaper } from "../researchTypes";

export const fowlerGidneyLowOverheadLatticeSurgery2018: ResearchPaper = {
  slug: "fowler-gidney-low-overhead-lattice-surgery-2018",
  title: "Low overhead quantum computation using lattice surgery",
  authors: "Austin G. Fowler and Craig Gidney",
  institution: "Google Inc., Santa Barbara",
  date: "2018 (arXiv preprint; last revised 2019)",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "Fowler and Gidney rebuilt a full surface-code computer out of lattice surgery instead of moving holes (defects) around each other. Counting storage, magic-state factories and gates, they estimate that a computation with 10⁸ T gates needs about 3.7 × 10⁵ physical qubits at 0.1 percent gate error, against 1.8 × 10⁶ in their group’s earlier defect-based estimate.",
  keyFindings: [
    "Storing a logical qubit costs about 3d² physical qubits with lattice surgery, against 12.5d² for a regularly packed double-defect qubit: better than a factor of 4.",
    "Rewriting 15-to-1 magic-state distillation as multi-qubit lattice-surgery measurements cuts distillation overhead by nearly a factor of 5, by the authors’ count.",
    "For 10⁸ T gates on 100 logical qubits at p ≈ 10⁻³ and a 1 µs cycle, the authors report 5.4 hours on 3.7 × 10⁵ qubits.",
    "The paper gives explicit patch layouts for injection, S, T, Hadamard, CNOT, CZ, SWAP and a half-distance patch rotation.",
    "The authors conclude that defects and braids should be deprecated in favour of lattice surgery.",
  ],
  realWorldImpact: "With Litinski’s A Game of Surface Codes from the same month, this paper moved surface-code resource estimates from defect braiding to lattice surgery. Its 12d × 8d × 6.5d T factory was the baseline that Gidney and Fowler’s catalysed CCZ factory beat a few months later, and patch layouts of this kind sit under later Google estimates such as Gidney’s 2025 RSA-2048 count.",
  technicalAbstract: "The authors argue that lattice surgery, the merging and splitting of planar surface-code patches, is cheaper than defect braiding for fault-tolerant computation. Rotated patches in a layout with a shared workspace bring the storage cost per logical qubit down by more than four times, and rewriting 15-to-1 distillation as multi-body lattice-surgery measurements brings the factory cost down by close to five times. With a physical gate error of about 10⁻³, they estimate that algorithms needing 10⁸ T gates fit on roughly 3.7 × 10⁵ physical qubits, and they recommend dropping defects and braids.",
  venue: "arXiv preprint 1808.06709 (version 4, 30 August 2019); no journal version listed on the arXiv page",
  arxiv: "1808.06709",
  reference: "Fowler, A. G., & Gidney, C. (2018). Low overhead quantum computation using lattice surgery. arXiv:1808.06709 [quant-ph], version 4 of 30 August 2019.",
  lastUpdated: "December 30, 2026",
};
