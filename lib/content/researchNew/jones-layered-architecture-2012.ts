import type { ResearchPaper } from "../researchTypes";

export const jonesLayeredArchitecture2012: ResearchPaper = {
  slug: "jones-layered-architecture-2012",
  title: "Layered architecture for quantum computing",
  authors: "N. Cody Jones, Rodney Van Meter, Austin G. Fowler, Peter L. McMahon, Jungsang Kim, Thaddeus D. Ladd, Yoshihisa Yamamoto",
  institution: "Ginzton Laboratory, Stanford University; Keio University; University of Melbourne; Duke University; National Institute of Informatics, Tokyo",
  date: "2012 (preprint 2010)",
  category: "hardware",
  difficulty: 4,
  plainSummary: "Jones and six colleagues split the design of a whole quantum computer into five layers, from laser pulses on single electron spins up to Shor’s algorithm, and sized every layer for one concrete machine built from quantum dots in an optical cavity. Their estimate: about 454 million dots, roughly 4.5 cm² of chip, could factor a 1024-bit number in about 1.8 days.",
  keyFindings: [
    "Five layers (physical, virtual, error correction, logical, application) each hide their own errors and timing from the layer above.",
    "Clock periods grow from 8 ns for a laser pulse to 32 ns, 256 ns and 30 µs, then 930 µs for one Toffoli gate.",
    "A distance-31 surface code with 6,240 dots per logical qubit gives 2.6 × 10⁻²⁰ error per cycle at a virtual gate error of 0.1%.",
    "Magic-state factories take 66,564 of the 72,708 logical qubits in the 1024-bit Shor estimate, over 90% of the machine.",
    "A ground-state simulation of alanine is estimated at 140 million dots and 13.7 days.",
  ],
  realWorldImpact: "The paper became a template for full-stack resource estimates: fix gate times and a physical error rate, choose a code distance against a failure budget, size magic-state factories for the algorithm’s demand, then multiply out qubits and days. Gidney and Ekerå’s 2019 factoring paper names it as one of three earlier estimates built on the same basic cost model as theirs, and its lesson that factories, not data, set the size held for years.",
  technicalAbstract: "The authors propose organising a quantum computer as a stack of layers, so that each design problem can be treated on its own. They review circuit-model techniques with emphasis on surface-code error correction, and introduce QuDOS, a design based on electron spins in self-assembled quantum dots inside a planar optical microcavity, driven by ultrafast laser pulses. Dynamical decoupling and pulse compensation make virtual qubits; the surface code makes logical qubits; distilled ancillas complete a universal gate set. For integer factoring and molecular simulation, they estimate that such a machine could run fault-tolerant versions of these algorithms in a matter of days.",
  venue: "Physical Review X 2, 031007 (2012)",
  arxiv: "1010.5022",
  reference: "N. C. Jones, R. Van Meter, A. G. Fowler, P. L. McMahon, J. Kim, T. D. Ladd and Y. Yamamoto (2012). Layered architecture for quantum computing. Physical Review X, 2, 031007. DOI: 10.1103/PhysRevX.2.031007. arXiv:1010.5022.",
  lastUpdated: "December 30, 2026",
};
