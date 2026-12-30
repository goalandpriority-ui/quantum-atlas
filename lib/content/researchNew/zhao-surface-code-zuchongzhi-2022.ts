import type { ResearchPaper } from "../researchTypes";

export const zhaoSurfaceCodeZuchongzhi2022: ResearchPaper = {
  slug: "zhao-surface-code-zuchongzhi-2022",
  title: "Realization of an Error-Correcting Surface Code with Superconducting Qubits",
  authors: "Youwei Zhao, Yangsen Ye, He-Liang Huang and 36 others (including Chao-Yang Lu, Xiaobo Zhu and Jian-Wei Pan)",
  institution: "University of Science and Technology of China (Hefei); CAS Center for Excellence in Quantum Information and Quantum Physics; Shanghai Research Center for Quantum Sciences",
  date: "2022 (preprint 2021)",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "A USTC team ran the smallest surface code that can correct an error, a distance-3 patch of 17 qubits, on its Zuchongzhi 2.1 chip and repeated the check cycle several times. Decoding the check results afterwards lowered the logical error by about a fifth, but the logical qubit still failed more often than a single physical qubit.",
  keyFindings: [
    "17 of the chip’s 66 transmon qubits were used: 9 data qubits and 8 measure qubits, with one check cycle lasting 4.153 μs.",
    "The authors report that matching-based correction cut the logical error by 19% for |0_L⟩ and 21% for |−_L⟩.",
    "With heavy post-selection the |0_L⟩ lifetime was 64.4 μs against 35.9 μs for the best physical qubit; that figure discards many runs.",
    "No ancilla reset was used: stabilizer values came from XOR-ing each measure-qubit result with the previous one.",
    "The team states that the logical error rate was still higher than the physical error rate.",
  ],
  realWorldImpact: "Together with ETH Zurich’s experiment posted three weeks earlier, it showed repeated surface-code correction running on superconducting chips from two groups. It was a memory demonstration below break-even, not a useful logical qubit. USTC’s later chips reached a distance-7 code with an error-suppression factor of 1.40 in 2025, as reported in Physical Review Letters.",
  technicalAbstract: "The authors encode one logical qubit in a distance-3 rotated surface code built from 17 qubits of the Zuchongzhi 2.1 superconducting processor. They prepare logical |0⟩ and |−⟩ states, run several consecutive rounds of X- and Z-stabilizer measurement, and read out the data qubits at the end. Detection events are decoded with minimum-weight perfect matching in post-processing. Applying the inferred corrections lowers the fitted logical error per round by roughly 20% compared with no correction. They present this as repeated surface-code error correction on hardware and as a step towards fault-tolerant machines.",
  venue: "Physical Review Letters, volume 129, article 030501 (2022)",
  arxiv: "2112.13505",
  reference: "Y. Zhao, Y. Ye, H.-L. Huang et al. (2022). Realization of an Error-Correcting Surface Code with Superconducting Qubits. Physical Review Letters, 129, 030501. DOI 10.1103/PhysRevLett.129.030501. arXiv:2112.13505.",
  lastUpdated: "December 30, 2026",
};
