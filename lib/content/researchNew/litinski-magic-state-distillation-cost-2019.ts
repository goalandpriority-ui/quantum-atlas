import type { ResearchPaper } from "../researchTypes";

export const litinskiMagicStateDistillationCost2019: ResearchPaper = {
  slug: "litinski-magic-state-distillation-cost-2019",
  title: "Magic State Distillation: Not as Costly as You Think",
  authors: "Daniel Litinski",
  institution: "Dahlem Center for Complex Quantum Systems, Freie Universität Berlin",
  date: "2019",
  category: "error-correction",
  difficulty: 4,
  plainSummary:
    "Litinski redesigned surface-code magic state factories so that each qubit gets only the code distance its role needs. Qubits whose errors the protocol detects can sit in very small patches; only the output needs strong protection. At circuit noise 10⁻⁴, a 15-to-1 factory of about 1,150 physical qubits makes one state with error 9.3 × 10⁻¹⁰ every 18.1 code cycles, by his estimate.",
  keyFindings: [
    "A 15-to-1 factory uses three code distances: d_X for the output and for X errors, a smaller d_Z for the four checking qubits, and d_m for lattice surgery.",
    "The paper gives a footprint of 2(d_X + 4d_Z)·3d_X + 4d_m physical qubits and a time of 6d_m/(1 − p_fail) code cycles per 15-to-1 output.",
    "Table 1 lists 20 factories; at 10⁻³ noise a two-level design reaches 4.5 × 10⁻²⁰ per state for 9.37 million qubit-cycles.",
    "Against earlier designs with similar output error, the space-time cost falls by about 90%, the paper’s summary figure.",
    "Counted in d³ units, some factories cost less than the 3d³ of a full-distance lattice-surgery CNOT.",
  ],
  realWorldImpact:
    "The Table 1 factories became a common input for resource estimates, and a 2026 comparison of T-state preparation methods still takes its distillation data from that table. The paper also shifted the argument: it says surface-code overhead comes mainly from the code’s low encoding rate, not from distillation. Cultivation, proposed in 2024 and tested on hardware in 2025, now competes with these factories at moderate target errors.",
  technicalAbstract:
    "The paper argues that magic state distillation is not the dominant cost of surface-code quantum computing. Distillation circuits are written as sequences of π/8 Pauli product rotations and laid out so that qubits able to detect errors are kept apart from qubits that cannot. The detecting qubits can then be encoded with very small code distances, which lowers both the qubit count and the space-time volume. Protocols are analysed for 15-to-1, 20-to-4 and 8-to-CCZ distillation, alone and as two-level factories, under circuit-level noise of 10⁻⁴ and 10⁻³. In extreme cases one magic state costs less space-time than a logical Clifford gate on full-distance qubits.",
  venue: "Quantum, volume 3, page 205 (published 2 December 2019)",
  arxiv: "1905.06903",
  reference:
    "D. Litinski (2019), “Magic State Distillation: Not as Costly as You Think”, Quantum 3, 205; DOI 10.22331/q-2019-12-02-205; preprint arXiv:1905.06903 (v1 16 May 2019, v3 6 November 2019).",
  lastUpdated: "December 30, 2026",
};
