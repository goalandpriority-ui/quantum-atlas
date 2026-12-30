import type { ResearchPaper } from "../researchTypes";

export const campbellTerhalVuillotRoadsToFaultTolerance2017: ResearchPaper = {
  slug: "campbell-terhal-vuillot-roads-to-fault-tolerance-2017",
  title: "Roads towards fault-tolerant universal quantum computation",
  authors: "Earl T. Campbell, Barbara M. Terhal and Christophe Vuillot",
  institution: "University of Sheffield; JARA Institute for Quantum Information, RWTH Aachen University",
  date: "2017 (preprint 2016)",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "A review that asks how an error-corrected quantum memory becomes a full processor, given that no code can do every needed gate transversally. It compares magic state distillation on the surface code with colour-code tricks, gauge fixing, concatenation and pieceable gates, and sets out the no-go theorems that tie a code’s spatial dimension to the gates it can do cheaply.",
  keyFindings: [
    "Rates surface-code computation with magic state distillation as the most practical route in 2016, with a T gate priced at C_T d³ space-time, C_T ≈ 160–310 with Bravyi–Haah codes.",
    "Collects distillation protocols by the exponent γ = log_d(n/k), from 2.464 for the 15-to-1 Reed–Muller code down to a limit of 1 for Jones’s multilevel scheme.",
    "Explains how 3D colour codes give a transversal T and how gauge fixing to the 3D gauge colour code supplies the missing Hadamard and single-shot correction.",
    "Uses the Bravyi–König theorem to show why 2D topological codes cannot have a constant-depth non-Clifford gate, and lists thresholds for five codes in one table.",
    "Points to higher-dimensional and LDPC codes in modular, photonically linked hardware as the long-term alternative.",
  ],
  realWorldImpact: "The review became a common map of the non-Clifford problem. Its pricing of T gates framed the next decade of work, which cut that price in three ways: distillation exponents below 1 (2017) and then 0 (2024), a 2D surface-code non-Clifford gate (2019), and magic state cultivation (2024). Code switching, logical distillation and cultivation have since been run on trapped ions, neutral atoms and superconducting chips.",
  technicalAbstract: "The authors note that early experiments are building logical qubits that store information, but that a computer must also apply gates without letting errors spread. They compare the main proposals for turning a protected memory into a universal processor: magic state distillation, colour-code methods including gauge fixing, and other alternatives, with attention to the resources each one needs. They review the no-go results that constrain low-dimensional topological codes, and they describe what high-dimensional quantum LDPC codes might offer if they are used in modular architectures.",
  venue: "Nature, volume 549, page 172",
  arxiv: "1612.07330",
  reference: "Campbell, E. T., Terhal, B. M., & Vuillot, C. (2017). Roads towards fault-tolerant universal quantum computation. Nature, 549, 172. DOI: 10.1038/nature23460. arXiv:1612.07330.",
  lastUpdated: "December 30, 2026",
};
