import type { ResearchPaper } from "../researchTypes";

export const barendsSurfaceCodeThresholdSuperconducting2014: ResearchPaper = {
  slug: "barends-surface-code-threshold-superconducting-2014",
  title: "Superconducting quantum circuits at the surface code threshold for fault tolerance",
  authors: "R. Barends, J. Kelly, A. Megrant and 19 others (John M. Martinis’s group)",
  institution: "Department of Physics, University of California, Santa Barbara; Department of Electrical Engineering, University of California, Riverside; Centre for Quantum Computation and Communication Technology, University of Melbourne",
  date: "2014",
  category: "hardware",
  difficulty: 3,
  plainSummary: "John Martinis’s Santa Barbara group built a row of five Xmon superconducting qubits and measured every gate with randomized benchmarking. Single-qubit gates averaged 99.92% fidelity and the controlled-phase (CZ) gates reached 99.00–99.44% depending on the pair. The authors argued that this puts superconducting circuits at, not below, the roughly 99% per-step fidelity the surface code needs.",
  keyFindings: [
    "Five Xmon transmons in a line with nearest-neighbour coupling, single-qubit rotations of 10–20 ns and CZ gates of 38–45 ns, all read out on one shared line.",
    "Clifford and interleaved randomized benchmarking gave 0.9992 average single-qubit gate fidelity over all gates and qubits; qubit Q2 had 0.0011 error per Clifford.",
    "CZ fidelities by pair were 0.9924, 0.9936, 0.9944 and 0.9900; the authors’ budget gives about 55% of CZ error to decoherence, 45% to control error and leakage.",
    "Running neighbouring qubits at the same time added less than 2 × 10⁻⁴ error per Clifford, so the gates held up when operated in parallel.",
    "With the same gate set the team made a Bell state at 99.5% fidelity and a five-qubit GHZ state at 81.7%, above the 50% entanglement witness bound.",
    "A simulation with the chip’s error rates gave the same logical error for 5 × 5, 9 × 9 and 13 × 13 arrays: the authors’ basis for “at threshold”.",
  ],
  realWorldImpact: "The paper turned the surface-code threshold from a theory number into a gate-level target a real chip could be scored against. Its reporting recipe (Clifford, interleaved and simultaneous benchmarking plus an error budget) became the usual way superconducting groups present gates. The same team used this architecture for its 2015 repetition-code experiment, and later Google chips are judged against the margin this paper only reached.",
  technicalAbstract: "Quantum error correction is needed before quantum computers can run long algorithms, and the surface code suits superconducting circuits because it needs only nearest-neighbour coupling on a two-dimensional grid and tolerates per-step errors near 1%. The authors present a five-qubit superconducting processor in a linear array and characterise a universal gate set with randomized benchmarking. The average single-qubit gate fidelity is 99.92% and the two-qubit controlled-phase fidelity reaches 99.4%, which the authors place at the surface-code threshold. As a test of the full gate set they prepare entangled GHZ states on up to five qubits. They conclude that Josephson-junction circuits are ready to explore fault-tolerant multi-qubit computing.",
  venue: "Nature 508 (7497), 500–503 (2014)",
  arxiv: "1402.4848",
  reference: "R. Barends, J. Kelly, A. Megrant, A. Veitia, D. Sank, E. Jeffrey, T. C. White, J. Mutus, A. G. Fowler, B. Campbell, Y. Chen, Z. Chen, B. Chiaro, A. Dunsworth, C. Neill, P. O’Malley, P. Roushan, A. Vainsencher, J. Wenner, A. N. Korotkov, A. N. Cleland and J. M. Martinis (2014). Superconducting quantum circuits at the surface code threshold for fault tolerance. Nature, 508, 500–503. DOI: 10.1038/nature13171. arXiv:1402.4848 (preprint title: Logic gates at the surface code threshold: Superconducting qubits poised for fault-tolerant quantum computing).",
  lastUpdated: "December 30, 2026",
};
