import type { ResearchPaper } from "../researchTypes";

export const pinoQccdArchitecture2021: ResearchPaper = {
  slug: "pino-qccd-architecture-2021",
  title: "Demonstration of the trapped-ion quantum CCD computer architecture",
  authors: "J. M. Pino, J. M. Dreiling, C. Figgatt, and 9 others",
  institution: "Honeywell Quantum Solutions, Broomfield, Colorado",
  date: "2021 (preprint 2020)",
  category: "hardware",
  difficulty: 3,
  plainSummary: "Honeywell’s team built the first working version of the quantum charge-coupled device idea proposed in 2002: ytterbium ion qubits, each paired with a barium coolant ion, carried between zones of a cryogenic chip trap so that any two can meet. With up to six qubits they teleported a CNOT gate using mid-circuit measurement and passed a quantum volume test at 64.",
  keyFindings: [
    "All the QCCD ingredients worked together in one programmable machine: a 198-electrode surface trap at 12.6 K, two parallel gate zones, fast transport and sympathetic cooling.",
    "Reported errors: about 1.1 × 10⁻⁴ per single-qubit gate, 8.0 × 10⁻³ per two-qubit gate (simultaneous benchmarking) and 3 × 10⁻³ for state preparation and measurement.",
    "A CNOT between two qubits that never interacted directly, built from mid-circuit measurements and conditional gates, had an average fidelity of at least 0.899.",
    "Six-qubit quantum volume circuits gave 72.96% heavy outputs, passing at 2⁶ = 64; the first preprint version had reported 2⁴ = 16 with four qubits.",
    "The authors identify re-cooling after transport as the runtime bottleneck and voltage noise on the electrodes as the largest two-qubit error source.",
  ],
  realWorldImpact: "The paper turned an architecture sketch into a working computer and became the template for Honeywell’s and later Quantinuum’s H1, H2 and Helios machines. Mid-circuit measurement with real-time conditional gates, shown here on a small scale, is what later trapped-ion error-correction experiments relied on.",
  technicalAbstract: "The quantum charge-coupled device design for trapped ions keeps small ion crystals in many zones of a two-dimensional trap and moves ions between them, so every qubit can reach every other. Although proposed nearly twenty years earlier, it had not been built in full. The authors combine its parts on a Honeywell cryogenic surface trap, including parallel delivery of laser beams to separate zones and fast ion transport, and benchmark the result with four- and six-qubit circuits. They measure the fidelity of a CNOT gate applied by teleportation with mid-circuit measurement, and a quantum volume of 2⁶ = 64. They argue that the design offers a route to larger machines and to near-term goals such as error correction.",
  venue: "Nature, volume 592, issue 7853, pages 209–213 (April 2021)",
  arxiv: "2003.01293",
  reference: "Pino, J. M., Dreiling, J. M., Figgatt, C., Gaebler, J. P., Moses, S. A., Allman, M. S., Baldwin, C. H., Foss-Feig, M., Hayes, D., Mayer, K., Ryan-Anderson, C., & Neyenhuis, B. (2021). Demonstration of the trapped-ion quantum CCD computer architecture. Nature, 592, 209–213. DOI 10.1038/s41586-021-03318-4. arXiv:2003.01293.",
  lastUpdated: "December 30, 2026",
};
