import type { ResearchPaper } from "../researchTypes";

export const mosesRaceTrackTrappedIonProcessor2023: ResearchPaper = {
  slug: "moses-race-track-trapped-ion-processor-2023",
  title: "A Race Track Trapped-Ion Quantum Processor",
  authors: "S. A. Moses, C. H. Baldwin, M. S. Allman and 93 others (Quantinuum)",
  institution: "Quantinuum (Broomfield, Colorado; Golden Valley and Plymouth, Minnesota) and Honeywell Aerospace",
  date: "2023",
  category: "hardware",
  difficulty: 3,
  plainSummary: "Quantinuum describes H2, its second trapped-ion computer: 32 ytterbium qubits that travel around an oval, race-track-shaped trap so that any two can meet for a gate. The paper measures each basic operation, runs whole-machine tests and small applications on all 32 qubits, and checks how well the component errors predict the whole-machine results.",
  keyFindings: [
    "32 ¹⁷¹Yb⁺ qubits, each paired with a ¹³⁸Ba⁺ coolant ion, in a looped surface trap with 376 electrodes driven by 268 voltage sources.",
    "Reported average errors: two-qubit gate 1.83(5) × 10⁻³, single-qubit gate 2.5(3) × 10⁻⁵, state preparation and measurement 1.6(1) × 10⁻³.",
    "Quantum volume 2¹⁶ = 65,536 on 16-qubit circuits, with heavy-output probability 68.2% over 200 circuits.",
    "Mirror benchmarking on 32 qubits gave an effective two-qubit error of 2.6(2) × 10⁻³, not growing with qubit number.",
    "A 32-qubit GHZ state with fidelity 0.82(1), and 32-qubit random circuit sampling that the authors say is still classically simulable.",
    "Transport and ion cooling take most of each shot; quantum operations use 1% to 2% of circuit time.",
  ],
  realWorldImpact: "The paper set out a second-generation QCCD machine with its component errors, whole-machine benchmarks and time budget in one place, so readers can check how the parts add up. That made H2 a reference point for later Quantinuum and partner work, including logical-qubit experiments and a 56-qubit upgrade. Its benchmark figures are Quantinuum’s own measurements, and the 32-qubit machine could still be simulated classically.",
  technicalAbstract: "The authors present a quantum charge-coupled device computer built on a linear surface trap closed into a loop, so that ions can be moved in either direction around it. They report component benchmarks for single- and two-qubit gates, state preparation and measurement, transport-induced memory error, leakage, and crosstalk from mid-circuit measurement and reset. System-level tests on up to 32 qubits include mirror benchmarking, quantum volume, linear cross-entropy benchmarking of random circuits and GHZ-state preparation, followed by application circuits for spin dynamics, QAOA, repetition codes and holographic dynamics. They compare component-based error predictions with the system-level results and describe planned upgrades in qubit number and gate zones.",
  venue: "Physical Review X 13, 041052 (2023)",
  arxiv: "2305.03828",
  reference: "S. A. Moses, C. H. Baldwin, M. S. Allman et al. (96 authors), “A Race Track Trapped-Ion Quantum Processor,” Physical Review X 13, 041052 (2023). DOI 10.1103/PhysRevX.13.041052. arXiv:2305.03828.",
  lastUpdated: "December 30, 2026",
};
