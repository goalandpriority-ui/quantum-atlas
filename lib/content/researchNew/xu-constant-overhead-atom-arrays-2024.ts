import type { ResearchPaper } from "../researchTypes";

export const xuConstantOverheadAtomArrays2024: ResearchPaper = {
  slug: "xu-constant-overhead-atom-arrays-2024",
  title: "Constant-overhead fault-tolerant quantum computation with reconfigurable atom arrays",
  authors: "Qian Xu, J. Pablo Bonilla Ataides, Christopher A. Pattison and 7 others",
  institution: "University of Chicago, Harvard University, Caltech, University of Arizona and QuEra Computing",
  date: "2024 (preprint 2023)",
  category: "error-correction",
  difficulty: 4,
  plainSummary:
    "High-rate quantum LDPC codes store many logical qubits per block but need checks between distant qubits. Xu and colleagues proposed getting those checks on neutral-atom hardware by moving whole rows and columns of atoms, and showed in simulation that codes run this way need far fewer physical qubits than the surface code at a 10⁻³ error rate.",
  keyFindings: [
    "Hypergraph-product syndrome extraction maps onto parallel row moves then column moves, the motion that crossed acousto-optic deflectors make natively.",
    "One rearrangement layer for a 10,000-qubit code takes about 3 ms in the authors’ model, and a full stabilizer round about 24 ms.",
    "Circuit-level thresholds without idling errors: 0.63% for hypergraph-product and 0.62% for lifted-product codes, with a BP+OSD decoder.",
    "At 10⁻³ physical error, their Table I has lifted-product codes storing 180 logical qubits on 2,670 physical qubits, 16.2 times fewer than the surface code.",
    "Idling during moves grows with code size, so there is no asymptotic threshold, though the authors argue practical sizes are unaffected.",
    "Logical gates come from teleporting into surface-code patches by lattice surgery, with a simulated threshold of about 0.7%.",
  ],
  realWorldImpact:
    "The paper turned an abstract argument about high-rate codes into a concrete hardware plan, with move times, layouts and qubit counts for a platform that already shuttles atoms. It made neutral atoms a leading candidate for qLDPC memories and set numbers that later atom-array architectures compare against. All its savings are simulated projections for a proposed machine, not measurements.",
  technicalAbstract:
    "The authors note that high-rate qLDPC codes promise lower overhead than topological codes but require long-range connectivity. They propose a neutral-atom architecture in which the product structure of hypergraph-product and lifted-product codes lets the non-local syndrome circuits be carried out by parallel atom rearrangement, giving effectively constant overhead in practical regimes. They prove fault tolerance of the protocols and report circuit-level simulations in which the qLDPC memory overtakes the surface code with several hundred physical qubits at 10⁻³ error, and gives more than a tenfold saving with fewer than 3,000 physical qubits. Logical operations use teleportation into topological-code processors.",
  venue: "Nature Physics, volume 20, pages 1084–1090 (July 2024); DOI 10.1038/s41567-024-02479-z",
  arxiv: "2308.08648",
  reference:
    "Xu, Q., Bonilla Ataides, J. P., Pattison, C. A., Raveendran, N., Bluvstein, D., Wurtz, J., Vasić, B., Lukin, M. D., Jiang, L., and Zhou, H. (2024). Constant-overhead fault-tolerant quantum computation with reconfigurable atom arrays. Nature Physics, 20, 1084–1090. DOI 10.1038/s41567-024-02479-z. Preprint arXiv:2308.08648 (16 August 2023).",
  lastUpdated: "December 30, 2026",
};
