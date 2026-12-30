import type { ResearchPaper } from "../researchTypes";

export const debnathProgrammableAtomicQubits2016: ResearchPaper = {
  slug: "debnath-programmable-atomic-qubits-2016",
  title: "Demonstration of a small programmable quantum computer with atomic qubits",
  authors: "S. Debnath, N. M. Linke, C. Figgatt, K. A. Landsman, K. Wright and C. Monroe",
  institution: "Joint Quantum Institute and Joint Center for Quantum Information and Computer Science, University of Maryland, College Park",
  date: "2016",
  category: "hardware",
  difficulty: 3,
  plainSummary: "The Maryland ion-trap group built a five-qubit machine from a chain of ytterbium ions in which any pair of qubits can be entangled directly, and a software compiler turns ordinary circuits into laser pulses. They ran the Deutsch–Jozsa and Bernstein–Vazirani algorithms and a fully coherent five-qubit quantum Fourier transform without rebuilding the hardware for each task.",
  keyFindings: [
    "Native single-qubit rotations and two-qubit XX gates had a reported mean fidelity of 98%, with no spin echo or dynamical decoupling.",
    "CNOT gates on all 10 qubit pairs scored 95.6% to 98.5% on classical inputs; controlled-phase gates at θ = ±π/2 scored 90.7% to 96.1%.",
    "Deutsch–Jozsa on three input bits: average success 96.7(2)% for the 2 constant functions and 93.2(3)% for 7 of the 70 balanced ones.",
    "Bernstein–Vazirani on all 16 four-bit hidden strings: average single-shot success 90.3(2)%.",
    "A coherent five-qubit QFT of 80 native gates gave 84% average squared statistical overlap for period finding and 61.9(5)% for phase estimation.",
  ],
  realWorldImpact: "The paper set the template for later trapped-ion machines: a fixed chain of ions, individually focused laser beams, a gate compiler and all-to-all connectivity, with circuits chosen in software. The same group used this machine to compare it with a publicly accessible five-qubit superconducting device and to run a complete three-qubit Grover search. All reported success rates are corrected for detection errors.",
  technicalAbstract: "The authors present a quantum computer of five trapped ¹⁷¹Yb⁺ ions whose program is set by software rather than by the layout of the hardware. Single-qubit rotations and Ising-type XX gates between any pair of ions, made with shaped laser pulses that couple through the ions’ shared motion, form the native gate set, with a reported mean fidelity of 98%. A compiler maps standard gates such as CNOT and controlled-phase onto these operations. As tests they run the Deutsch–Jozsa and Bernstein–Vazirani algorithms, with average success of 95% and 90%, and a coherent quantum Fourier transform used for phase estimation and period finding, with average fidelities of 62% and 84%.",
  venue: "Nature, volume 536, pages 63–66 (2016)",
  arxiv: "1603.04512",
  reference: "Debnath, S., Linke, N. M., Figgatt, C., Landsman, K. A., Wright, K., and Monroe, C. (2016). Demonstration of a small programmable quantum computer with atomic qubits. Nature, 536, 63–66. DOI 10.1038/nature18648. arXiv:1603.04512.",
  lastUpdated: "December 30, 2026",
};
