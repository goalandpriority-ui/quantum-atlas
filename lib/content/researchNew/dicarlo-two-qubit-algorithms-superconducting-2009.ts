import type { ResearchPaper } from "../researchTypes";

export const dicarloTwoQubitAlgorithmsSuperconducting2009: ResearchPaper = {
  slug: "dicarlo-two-qubit-algorithms-superconducting-2009",
  title: "Demonstration of two-qubit algorithms with a superconducting quantum processor",
  authors: "L. DiCarlo, J. M. Chow, J. M. Gambetta, Lev S. Bishop, B. R. Johnson, D. I. Schuster, J. Majer, A. Blais, L. Frunzio, S. M. Girvin and R. J. Schoelkopf",
  institution: "Yale University (Departments of Physics and Applied Physics); University of Waterloo; TU Wien; Université de Sherbrooke",
  date: "2009",
  category: "hardware",
  difficulty: 3,
  plainSummary: "The Yale group joined two transmon qubits through a shared microwave cavity, switched their interaction on and off with fast flux pulses, and used the resulting conditional phase gate to run the two-qubit Grover search and Deutsch–Jozsa algorithms. Tomography of the outputs gave the correct answer with probability about 0.80–0.82 for Grover and 0.84–0.93 for Deutsch–Jozsa.",
  keyFindings: [
    "A flux pulse that brings |1,1⟩ close to the non-computational state |0,2⟩ and back gives a conditional phase (c-Phase) gate; the coupling ζ is tunable over about two orders of magnitude.",
    "Bell states made with this gate reached concurrence up to 0.94 and fidelity up to 0.94, against about 0.60 concurrence for earlier engineered solid-state pairs.",
    "The two-qubit Grover search ran in 104 ns; tomography gave the marked state with probability 0.80 to 0.82 for all four oracles.",
    "The Deutsch–Jozsa algorithm gave the correct answer with probability 0.84 to 0.93 for the four one-bit functions.",
    "Readout was ensemble-averaged, not single-shot, so the runs did not beat the 50% classical one-query bound shot by shot.",
  ],
  realWorldImpact: "The paper ran Grover and Deutsch–Jozsa on a superconducting chip when, in the authors’ words, a solid-state version was an outstanding challenge. Kjaergaard and colleagues’ 2020 review lists it as the first adiabatic controlled-phase gate between tunable transmons. Descendants of that gate reached 99.4% fidelity (Barends and colleagues, 2014), and an MIT coupler-based CZ reached 99.76% (Sung and colleagues, 2021).",
  technicalAbstract: "The authors build a two-qubit processor in circuit quantum electrodynamics: two transmons couple through a coplanar-waveguide cavity, and local flux lines tune each qubit on nanosecond timescales. Tuning changes the cavity-mediated qubit–qubit interaction by about two orders of magnitude, which gives a conditional phase gate. With it they prepare entangled states with concurrence up to 94% and run the Grover search and Deutsch–Jozsa algorithms, reading results with a joint dispersive measurement. They note that larger solid-state processors will need longer coherence, better gates and more qubits.",
  venue: "Nature 460, 240–244 (2009)",
  arxiv: "0903.2030",
  reference: "L. DiCarlo, J. M. Chow, J. M. Gambetta, L. S. Bishop, B. R. Johnson, D. I. Schuster, J. Majer, A. Blais, L. Frunzio, S. M. Girvin and R. J. Schoelkopf (2009). Demonstration of two-qubit algorithms with a superconducting quantum processor. Nature, 460, 240–244. DOI: 10.1038/nature08121. arXiv:0903.2030.",
  lastUpdated: "December 30, 2026",
};
