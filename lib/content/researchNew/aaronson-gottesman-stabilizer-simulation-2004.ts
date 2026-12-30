import type { ResearchPaper } from "../researchTypes";

export const aaronsonGottesmanStabilizerSimulation2004: ResearchPaper = {
  slug: "aaronson-gottesman-stabilizer-simulation-2004",
  title: "Improved Simulation of Stabilizer Circuits",
  authors: "Scott Aaronson, Daniel Gottesman",
  institution: "MIT; Perimeter Institute for Theoretical Physics",
  date: "2004",
  category: "theory",
  difficulty: 3,
  plainSummary: "Circuits made only of CNOT, Hadamard and phase gates can be simulated on an ordinary computer. Aaronson and Gottesman made that simulation much faster by storing a partner row, a destabilizer, next to each stabilizer, so a measurement needs about n² steps instead of n³. They also proved that the simulation problem is complete for the class ⊕L, and released the program CHP.",
  keyFindings: [
    "A tableau of 2n Pauli rows, n destabilizers and n stabilizers, takes about 4n² bits and turns every measurement into O(n²) work with no Gaussian elimination.",
    "Each gate costs O(n): a few bit operations on one or two columns of the tableau, with one sign bit per row.",
    "The CHP program ran circuits on thousands of qubits on a 650 MHz Pentium III with 256 MB of memory.",
    "Deciding a measurement outcome of a stabilizer circuit is ⊕L-complete, so these circuits are probably not even universal for classical computation.",
    "Every stabilizer circuit has an equivalent 11-round canonical form with O(n²/log n) gates; the paper also gives inner products and extensions beyond stabilizer circuits.",
  ],
  realWorldImpact: "The destabilizer tableau became the standard data structure for stabilizer simulation. A 2023 survey of simulators describes Cirq’s Clifford simulator as built on it, and Gidney’s Stim (2021) starts from it, adding an inverse tableau and Pauli-frame sampling. Because error-correction circuits are mostly Clifford gates with Pauli noise, this line of simulators is how code thresholds and decoders are studied at scale.",
  technicalAbstract: "The Gottesman–Knill theorem states that circuits of CNOT, Hadamard and phase gates, applied to computational basis states and followed by measurements, can be simulated efficiently on a classical computer. The authors strengthen it in four ways. Storing destabilizers removes Gaussian elimination from measurements at the price of doubling the bits per state, and the method is implemented in the free program CHP. Simulating stabilizer circuits is shown to be complete for ⊕L. Efficient algorithms are given for inner products between stabilizer states and for an O(n²/log n)-gate canonical form. The simulation is extended to mixed states, to a few non-stabilizer gates, and to product initial states with few measurements.",
  venue: "Physical Review A 70, 052328 (2004)",
  arxiv: "quant-ph/0406196",
  reference: "S. Aaronson and D. Gottesman (2004). Improved simulation of stabilizer circuits. Physical Review A, 70, 052328. DOI: 10.1103/PhysRevA.70.052328. arXiv:quant-ph/0406196.",
  lastUpdated: "December 30, 2026",
};
