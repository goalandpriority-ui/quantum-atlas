import type { ResearchPaper } from "../researchTypes";

export const wuZuchongzhiStrongAdvantage2021: ResearchPaper = {
  slug: "wu-zuchongzhi-strong-advantage-2021",
  title: "Strong Quantum Computational Advantage Using a Superconducting Quantum Processor",
  authors: "Yulin Wu, Wan-Su Bao, Sirui Cao and 51 others, with Chao-Yang Lu, Cheng-Zhi Peng, Xiaobo Zhu and Jian-Wei Pan",
  institution: "University of Science and Technology of China (Hefei and Shanghai); Shanghai Research Center for Quantum Sciences; Henan Key Laboratory of Quantum Information and Cryptography; QuantumCTek; Shanghai Institute of Technical Physics",
  date: "2021 (preprint June 2021)",
  category: "hardware",
  difficulty: 3,
  plainSummary: "A team at USTC built Zuchongzhi, a superconducting chip with 66 working qubits, and ran random circuits on 56 of them for 20 cycles, collecting about 19 million samples per circuit in roughly 1.2 hours. The team estimated that the Summit supercomputer would need about 8 years to match the result. Later classical methods cut that estimate to days or minutes.",
  keyFindings: [
    "Zuchongzhi has 66 transmon qubits and 110 tunable couplers on an 11 × 6 grid; the benchmark used 56 qubits.",
    "Simultaneous Pauli errors on the 56 qubits averaged 0.14% for single-qubit gates, 0.59% for two-qubit gates and 4.52% for readout.",
    "Linear cross-entropy fidelity at 56 qubits and 20 cycles was (6.62 ± 0.72) × 10⁻⁴ over ten circuits, about 9 standard errors above zero.",
    "The team estimated a tensor-network cost of 2.08 × 10²⁴ FLOP, about 8.2 years on Summit, roughly 190 times the cost it computed for Sycamore’s 2019 task.",
    "Patch and elided circuits, which a classical computer can check, tracked the full-circuit fidelity to within about 5% and 10%.",
  ],
  realWorldImpact: "The paper showed a second group, on a second chip design, reaching the random-circuit regime Google entered in 2019, with a task the team estimated to be 2 to 3 orders of magnitude harder. Its 8-year estimate did not last: in 2022 Kalachev and colleagues projected about 4 days on 4,480 GPUs for a million samples, and Google’s 2023 table put the task near 20 minutes on Frontier. The task itself has no practical use.",
  technicalAbstract: "The authors describe Zuchongzhi, a two-dimensional programmable superconducting processor with 66 functional qubits joined by tunable couplers. They benchmark it with random quantum circuit sampling on up to 56 qubits and 20 cycles, using linear cross-entropy benchmarking to estimate fidelity and simplified patch and elided circuits to check the estimate. They argue that the classical cost of simulating the largest task is 2 to 3 orders of magnitude higher than for the 53-qubit Sycamore experiment. The device completes the sampling in about 1.2 hours, while the authors estimate that the most powerful supercomputer would need at least 8 years.",
  venue: "Physical Review Letters 127, 180501 (2021)",
  arxiv: "2106.14734",
  reference: "Y. Wu, W.-S. Bao, S. Cao et al., C.-Y. Lu, C.-Z. Peng, X. Zhu and J.-W. Pan (2021). Strong Quantum Computational Advantage Using a Superconducting Quantum Processor. Physical Review Letters 127, 180501 (published 29 October 2021). DOI: 10.1103/PhysRevLett.127.180501. arXiv:2106.14734.",
  lastUpdated: "December 29, 2026",
};
