import type { ResearchPaper } from "../researchTypes";

export const manucharyanFluxonium2009: ResearchPaper = {
  slug: "manucharyan-fluxonium-2009",
  title: "Fluxonium: single Cooper pair circuit free of charge offsets",
  authors: "Vladimir E. Manucharyan, Jens Koch, Leonid I. Glazman, Michel H. Devoret",
  institution: "Departments of Physics and Applied Physics, Yale University",
  date: "2009",
  category: "hardware",
  difficulty: 3,
  plainSummary: "The Yale team connected a small Josephson junction in a loop with a chain of 43 larger junctions that acts as a very large inductor. Because every metal island now drains through a big junction, stray charges in the chip no longer shift the energy levels, yet the levels stay strongly uneven, as a qubit needs. The new circuit was named fluxonium.",
  keyFindings: [
    "A series array of 43 large Al/AlOx/Al junctions gave a microwave inductance about 10⁴ times that of a plain 20 µm wire, with a reactance near 20 kΩ at 10 GHz.",
    "The circuit Hamiltonian is unchanged when the offset charge is shifted, so all levels, not only the lowest ones, are insensitive to it.",
    "No charge jumps or drifts were seen in 72 hours of measurements.",
    "Spectroscopy fitted E_J ≈ 8.93 GHz, E_C ≈ 2.39 GHz and E_L ≈ 0.52 GHz and resolved the 0–1, 0–2 and 0–3 transitions.",
    "Coherence was short: lower bounds of 350 ns, 250 ns and 80 ns for the 0–1, 0–2 and 0–3 transitions.",
  ],
  realWorldImpact: "Fluxonium became the main alternative to the transmon among superconducting qubits. Later devices built on the same idea reported T₂ above 100 µs (2019), a Ramsey time of 1.48 ms (2021), single-qubit gate fidelity above 99.99% and two-qubit gates near 99.9%. The junction-array superinductance it introduced was later characterised by the same group as a low-loss component in its own right.",
  technicalAbstract: "Circuits whose dynamics are set by single Cooper pairs crossing tunnel junctions are attractive for metrology and quantum information, but random, slowly drifting offset charges in the substrate shift their levels. The authors shunt a small junction with the kinetic inductance of a series array of large-capacitance junctions, so that every superconducting island is tied to the rest of the circuit through at least one large junction. The resulting artificial atom shows no dependence on offset charge, while its spectrum keeps the strong anharmonicity that comes from single-Cooper-pair charging effects. They present this combination as useful for solid-state quantum computing.",
  venue: "Science 326, 113 (2009)",
  arxiv: "0906.0831",
  reference: "V. E. Manucharyan, J. Koch, L. I. Glazman and M. H. Devoret, “Fluxonium: single Cooper pair circuit free of charge offsets”, Science 326, 113 (2009). DOI 10.1126/science.1175552. arXiv:0906.0831.",
  lastUpdated: "December 30, 2026",
};
