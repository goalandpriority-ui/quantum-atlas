import type { ResearchPaper } from "../researchTypes";

export const kjaergaardSuperconductingQubitsStateOfPlay2020: ResearchPaper = {
  slug: "kjaergaard-superconducting-qubits-state-of-play-2020",
  title: "Superconducting Qubits: Current State of Play",
  authors: "Morten Kjaergaard, Mollie E. Schwartz, Jochen Braumüller, Philip Krantz, Joel I-Jan Wang, Simon Gustavsson, William D. Oliver",
  institution: "MIT Research Laboratory of Electronics, MIT Lincoln Laboratory, MIT Department of Physics; Chalmers University of Technology",
  date: "2020 (preprint May 2019)",
  category: "hardware",
  difficulty: 3,
  plainSummary: "A 28-page review, written mainly at MIT, of where superconducting qubits stood in 2019–2020: the circuits, the two-qubit gates, readout, the first noisy intermediate-scale experiments and the early error-correction tests. Its table of two-qubit gates and its two-track picture, near-term machines beside fault-tolerant ones, became a common reference point for the field.",
  keyFindings: [
    "Transmons, run at E_J/E_C of about 50 or more, had coherence times of about 50–100 µs, anharmonicity near −200 MHz and frequencies near 5 GHz.",
    "Table 1 lists the best two-qubit gates: a CZ between tunable transmons at 99.7% in 60 ns, cross-resonance at 99.1% in 160 ns, and about ten other entries.",
    "Single-qubit gates routinely exceeded 99% fidelity, with DRAG pulses against leakage and Z rotations done in software.",
    "Error correction had reached a nine-qubit repetition code, weight-four parity checks near 0.78 fidelity and a bosonic logical qubit beyond break-even.",
    "The authors judged that current methods might reach about 1,000 qubits, and that larger machines would need cryogenic control electronics and fast decoders.",
  ],
  realWorldImpact: "The review is a dated snapshot that later work can be measured against. Since it appeared, a 2025 report by Bland and colleagues put transmon lifetimes above 1 ms, two-qubit gates from a team including several of its authors passed 99.9%, and Google reported in 2024 a distance-7 surface code below threshold. Its warning that scale beyond about 1,000 qubits needs new wiring and decoding still frames hardware plans.",
  technicalAbstract: "The authors survey superconducting qubits as a platform both for noisy intermediate-scale devices and for later error-corrected machines. They describe the main circuit families built on Josephson junctions, from the Cooper-pair box to the transmon, flux qubits and fluxonium, and bosonic qubits stored in resonators. They compare ways of making single- and two-qubit gates and explain dispersive readout and parametric amplification. They review early demonstrations of quantum simulation, small algorithms, quantum annealing and the 53-qubit sampling claim, then the experiments on parity measurements, small codes and bosonic error correction. They close with the challenges they expect on the way to larger fault-tolerant processors.",
  venue: "Annual Review of Condensed Matter Physics 11, 369–395 (2020)",
  arxiv: "1905.13641",
  reference: "Kjaergaard, M., Schwartz, M. E., Braumüller, J., Krantz, P., Wang, J. I.-J., Gustavsson, S., & Oliver, W. D. (2020). Superconducting Qubits: Current State of Play. Annual Review of Condensed Matter Physics, 11, 369–395. DOI: 10.1146/annurev-conmatphys-031119-050605. arXiv:1905.13641.",
  lastUpdated: "December 30, 2026",
};
