import type { ResearchPaper } from "../researchTypes";

export const harriganQaoaNonPlanarGraphs2021: ResearchPaper = {
  slug: "harrigan-qaoa-non-planar-graphs-2021",
  title: "Quantum approximate optimization of non-planar graph problems on a planar superconducting processor",
  authors: "M. P. Harrigan, K. J. Sung, M. Neeley and 83 others (Google Quantum AI and collaborators, including E. Farhi and R. Babbush)",
  institution: "Google Quantum AI, with collaborators at universities, NASA Ames Research Center and Volkswagen Data:Lab",
  date: "2021 (preprint 2020)",
  category: "hardware",
  difficulty: 3,
  plainSummary: "Google’s team ran the quantum approximate optimization algorithm (QAOA) on up to 23 qubits of its Sycamore chip for three kinds of problem. Problems shaped like the chip’s own grid kept the same quality as they grew. Problems that needed qubits moved around by swap gates, such as all-to-all spin glasses, got worse with size and drifted towards random guessing.",
  keyFindings: [
    "Measured p = 1 energy landscapes matched noiseless simulation for 23-qubit grid problems, 14-qubit 3-regular MaxCut and 11-qubit Sherrington–Kirkpatrick instances.",
    "On hardware-native grid problems the normalised performance ⟨C⟩/C_min levelled off at a value independent of the number of qubits.",
    "For grid problems with more than ten qubits, mean performance over 130 instances rose with depth and peaked at p = 3.",
    "Compiled MaxCut (n = 4 to 22) and Sherrington–Kirkpatrick (n = 3 to 17) performance fell with size but stayed above random guessing.",
    "A fully connected problem took 3n layers of the native SYC gate per cost layer, using a linear swap network.",
  ],
  realWorldImpact: "The paper showed that how well a problem graph fits the chip’s wiring matters as much as gate quality for near-term optimisation runs. It turned QAOA into a whole-device benchmark and gave a clear data point for why routing overhead hurts. It did not show any speed-up: the authors state that no existing quantum processor beat classical optimisation heuristics, and every instance was small enough to solve exactly on a laptop.",
  technicalAbstract: "The authors run QAOA on the Sycamore superconducting processor for three problem families: random ±1 Ising problems on the chip’s planar grid, and two non-planar families, MaxCut on 3-regular graphs and the fully connected Sherrington–Kirkpatrick model, which require heavy compilation. Measured landscapes agree with theory up to 23 qubits. On grid problems the performance does not depend on size and improves with depth; on the compiled problems it decays with size yet beats random guessing for circuits of several thousand gates. They propose QAOA as a holistic benchmark of whole devices.",
  venue: "Nature Physics, volume 17, issue 3, pages 332–336 (2021)",
  arxiv: "2004.04197",
  reference: "Harrigan, M. P., Sung, K. J., Neeley, M., Satzinger, K. J., Arute, F., Arya, K., Atalaya, J., Bardin, J. C., Barends, R., Boixo, S., et al., Neven, H., Bacon, D., Lucero, E., Farhi, E., and Babbush, R. (2021). Quantum approximate optimization of non-planar graph problems on a planar superconducting processor. Nature Physics, 17, 332–336. DOI 10.1038/s41567-020-01105-y. arXiv:2004.04197.",
  lastUpdated: "December 29, 2026",
};
