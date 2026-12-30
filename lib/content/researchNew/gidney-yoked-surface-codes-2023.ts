import type { ResearchPaper } from "../researchTypes";

export const gidneyYokedSurfaceCodes2023: ResearchPaper = {
  slug: "gidney-yoked-surface-codes-2023",
  title: "Yoked surface codes",
  authors: "Craig Gidney, Michael Newman, Peter Brooks, Cody Jones",
  institution: "Google Quantum AI, Santa Barbara; Google, Sunnyvale",
  date: "2025 (preprint 2023)",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "Ordinary surface codes spend over a thousand physical qubits on each well-protected logical qubit. This Google paper groups surface-code patches into rows, and optionally columns, and adds a few extra parity checks across each group, called yokes. In simulations at a 0.1% physical error rate, idle logical qubits stored this way need as few as about one third as many physical qubits.",
  keyFindings: [
    "A row of n surface-code patches with one X-type and one Z-type yoke forms an [[n, n−2, 2]] outer code; rows plus columns give a distance-4 outer code such as [[64, 34, 4]].",
    "Using each patch decoder’s confidence (a complementary gap), the outer code roughly doubles (1D) or quadruples (2D) the effective distance.",
    "Fitted error suppression per unit of patch diameter is about 3 for plain patches, 8 for 1D yokes and 50 for 2D yokes, short of the ideal 9 and 81.",
    "In the teraquop regime the authors estimate nearly 3× more logical qubits per physical qubit for 2D cold storage and nearly 2× for 1D hot storage.",
    "Yokes are measured with lattice surgery on a nearest-neighbour square grid; no long-range couplers are needed.",
  ],
  realWorldImpact: "The paper gave planners a way to shrink the memory part of a surface-code machine without new hardware connectivity. Gidney’s 2025 estimate for factoring 2048-bit RSA with under a million noisy qubits credits yoked storage of idle qubits as one of its three savings. Later work extends the idea to several levels and to denser twist-defect layouts. All of it is simulation and extrapolation; no hardware has run a yoked code at scale.",
  technicalAbstract: "Reaching logical error rates useful for large algorithms with surface codes at a physical error rate of 10⁻³ can take more than a thousand physical qubits per logical qubit. The authors concatenate surface-code patches into high-density parity check codes: patches sit in a rectangular grid and multi-patch parity checks, the yokes, are measured along every row and, optionally, every column using lattice surgery. Only nearest-neighbour coupling on a square grid is assumed. With soft information from the patch decoders, simulated under a superconducting-style noise model and extrapolated, yoked surface codes use as few as about one third the physical qubits per logical qubit of standard surface codes at algorithmically relevant error rates.",
  venue: "Nature Communications 16, 4498 (2025), published 14 May 2025; arXiv:2312.04522 (posted 7 December 2023)",
  arxiv: "2312.04522",
  reference: "Gidney, C., Newman, M., Brooks, P., & Jones, C. (2025). Yoked surface codes. Nature Communications, 16, 4498. DOI 10.1038/s41467-025-59714-1. Preprint arXiv:2312.04522 (2023).",
  lastUpdated: "December 30, 2026",
};
