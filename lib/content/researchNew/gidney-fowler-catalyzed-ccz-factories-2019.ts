import type { ResearchPaper } from "../researchTypes";

export const gidneyFowlerCatalyzedCczFactories2019: ResearchPaper = {
  slug: "gidney-fowler-catalyzed-ccz-factories-2019",
  title: "Efficient magic state factories with a catalyzed |CCZ⟩ to 2|T⟩ transformation",
  authors: "Craig Gidney and Austin G. Fowler",
  institution: "Google Inc., Santa Barbara, California",
  date: "2019 (preprint 2018)",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "Gidney and Fowler laid out, patch by patch in the surface code, a factory that makes |CCZ⟩ states, each of which performs a whole Toffoli gate. They then showed that one spare |T⟩ state, reused over and over, lets each |CCZ⟩ be turned exactly into two |T⟩ states, giving a faster T factory as well.",
  keyFindings: [
    "The CCZ factory occupies 12d × 6d of surface and outputs one |CCZ⟩ every 5.5d code cycles, where d is the code distance.",
    "With one catalyst |T⟩ that is never consumed, each |CCZ⟩ is turned into exactly two |T⟩ states.",
    "The resulting T factory is 25% smaller than Fowler and Gidney’s 12d × 8d × 6.5d design and makes T states twice as fast.",
    "At 10⁻³ physical error the CCZ factory gives about 10¹⁰ states per failure; about 20% more footprint gives about 10¹².",
    "The trick extends to any angle; for √T it makes two states from one T gate plus one AND computation.",
  ],
  realWorldImpact: "Factoring and chemistry algorithms are mostly Toffoli gates, so supplying a whole Toffoli per factory output instead of four T states made them about five times faster in the authors’ estimates. The CCZ factory became the magic-state supply in Gidney and Ekerå’s 2019 RSA-2048 estimate. Its numbers are designs and calculations, not measurements: no factory of this kind has been built, and cultivation now competes with it.",
  technicalAbstract: "The authors build two surface-code factories with lattice surgery. The first applies the construction methods of Fowler and Gidney’s earlier lattice-surgery paper to an error-detecting Toffoli circuit, giving an 8-T-to-CCZ factory with a 12d × 6d footprint and a period of 5.5d cycles. The second uses each |CCZ⟩ and a reusable catalyst |T⟩ to make two |T⟩ states exactly, beating the earlier 15-to-1 lattice-surgery T factory in both footprint and rate. They generalise the catalysis to arbitrary phase angles, single out the √T case, and estimate speed-ups and failure rates for Shor’s algorithm and the Babbush et al. chemistry algorithm at a physical error rate of 10⁻³.",
  venue: "Quantum 3, 135 (2019)",
  arxiv: "1812.01238",
  reference: "C. Gidney and A. G. Fowler (2019). Efficient magic state factories with a catalyzed |CCZ⟩ to 2|T⟩ transformation. Quantum 3, 135. DOI 10.22331/q-2019-04-30-135. arXiv:1812.01238.",
  lastUpdated: "December 30, 2026",
};
