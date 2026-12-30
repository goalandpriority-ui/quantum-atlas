import type { ResearchPaper } from "../researchTypes";

export const paik3dTransmonCoherence2011: ResearchPaper = {
  slug: "paik-3d-transmon-coherence-2011",
  title: "Observation of high coherence in Josephson junction qubits measured in a three-dimensional circuit QED architecture",
  authors: "Hanhee Paik, D. I. Schuster, Lev S. Bishop and 10 others (Robert J. Schoelkopf’s group)",
  institution: "Departments of Physics and Applied Physics, Yale University (with single authors also at the University of Chicago, the University of Maryland and Raytheon BBN Technologies)",
  date: "2011",
  category: "hardware",
  difficulty: 3,
  plainSummary: "The Yale group placed a transmon with millimetre-sized electrodes inside a machined aluminium box that acts as a microwave cavity. Four qubits, measured over six cool-downs, kept their excited state for 20 to 60 microseconds and their phase for 6 to 20 microseconds, roughly ten times longer than planar transmons of the time, and their frequencies drifted by less than a part per million.",
  keyFindings: [
    "Transmons in an 8 GHz aluminium waveguide cavity reached T1 up to 60 µs and Ramsey T2 up to 20 µs; T1 of 25 to 50 µs was reproducible.",
    "The best qubit’s quality factor ω·T1 is about 2.6 million (computed for this page from the reported 6.808 GHz and 60 µs).",
    "Qubit frequency stayed within about 600 Hz over a day; Ramsey and echo decays were exponential, with no sign of 1/f critical-current noise.",
    "T1 fell sharply above about 130 mK in line with thermal-quasiparticle theory; below that it saturated for reasons the authors could not pin down.",
    "With 10 ns gates the authors estimate error rates of a few times 10⁻⁴, near error-correction thresholds.",
  ],
  realWorldImpact: "The paper showed that the Josephson junction itself was not what kept superconducting qubits short-lived, and that moving the electric field away from lossy surfaces mattered more. The 3D transmon became the Yale group’s workhorse for cavity experiments, and the idea of reducing surface participation now guides planar chip design as well, including the tantalum devices that later passed a millisecond.",
  technicalAbstract: "The authors present a circuit QED architecture in which a Josephson junction qubit sits inside a three-dimensional superconducting waveguide resonator. The cavity isolates the qubit from its electromagnetic surroundings while still letting control and readout signals reach it. Transmon-type qubits in this setting show coherence times of about 10 to 20 µs without spin echo. The qubit frequencies are stable and the decays show no evidence of 1/f noise in the junction critical current. From these figures the authors argue that the junction quality would allow gate errors of a few parts in ten thousand, close to the thresholds for fault-tolerant error correction.",
  venue: "Physical Review Letters 107, 240501 (2011)",
  arxiv: "1105.4652",
  reference: "H. Paik, D. I. Schuster, L. S. Bishop, G. Kirchmair, G. Catelani, A. P. Sears, B. R. Johnson, M. J. Reagor, L. Frunzio, L. I. Glazman, S. M. Girvin, M. H. Devoret and R. J. Schoelkopf (2011). Observation of high coherence in Josephson junction qubits measured in a three-dimensional circuit QED architecture. Physical Review Letters, 107, 240501. DOI: 10.1103/PhysRevLett.107.240501. arXiv:1105.4652.",
  lastUpdated: "December 30, 2026",
};
