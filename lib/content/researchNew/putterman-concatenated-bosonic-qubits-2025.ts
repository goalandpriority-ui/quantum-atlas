import type { ResearchPaper } from "../researchTypes";

export const puttermanConcatenatedBosonicQubits2025: ResearchPaper = {
  slug: "putterman-concatenated-bosonic-qubits-2025",
  title: "Hardware-efficient quantum error correction via concatenated bosonic qubits",
  authors: "Harald Putterman, Kyungjoo Noh, Connor T. Hann and 118 others (AWS Center for Quantum Computing; last author Oskar Painter)",
  institution: "AWS Center for Quantum Computing, Pasadena; co-affiliations at Caltech, the University of Chicago and the Hebrew University of Jerusalem",
  date: "2025 (preprint September 2024)",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "AWS built a small logical memory from five cat qubits, microwave resonator states whose bit flips are suppressed by the hardware itself, and four transmon helpers that check for phase flips with a distance-5 repetition code. Phase flips were corrected below threshold, bit flips fell as the cats grew, and the best logical error was 1.65% per 2.8 µs cycle.",
  keyFindings: [
    "The memory uses 5 cat qubits, 5 buffer circuits and 4 ancilla transmons; each storage resonator has T₁ above 60 µs.",
    "At mean photon number 2 a single cat showed bit-flip times above 1 ms and phase-flip times of 27 to 33 µs.",
    "A CX gate with the transmon held in |g⟩ and |f⟩ kept bit flips rare while the syndrome was measured.",
    "AWS reports logical phase flips falling from distance 3 to distance 5, so the outer code ran below its threshold.",
    "Best logical error per cycle: 1.75(2)% averaged over the distance-3 sections, 1.65(3)% for distance 5.",
  ],
  realWorldImpact: "This is the first experiment AWS has published that tests its plan of letting the hardware remove one error type so that a cheap one-dimensional code handles the other. Amazon presented the chip as Ocelot in February 2025 and claimed up to 90% lower error-correction overhead; that figure is a company claim, not a result in the paper. The measured logical error is still far above what useful algorithms need.",
  technicalAbstract: "The authors concatenate dissipatively stabilized cat qubits with an outer repetition code of distance 5 on a superconducting chip. Two-photon dissipation passively suppresses bit flips, while ancilla transmons measure the repetition-code stabilizers to correct phase flips. A noise-biased CX gate between each cat and its ancilla keeps the bit-flip suppression intact during syndrome extraction. The logical phase-flip error falls from distance 3 to 5, showing below-threshold operation, and the logical bit-flip error falls as the mean photon number grows. The lowest logical error per cycle is 1.75(2)% on average for the distance-3 sections and 1.65(3)% for distance 5, which the authors offer as evidence for concatenated bosonic codes as a hardware-efficient route to fault tolerance.",
  venue: "Nature 638, 927–934 (2025)",
  arxiv: "2409.13025",
  reference: "Putterman, H., Noh, K., Hann, C. T., MacCabe, G. S., Aghaeimeibodi, S., et al. (121 authors, ending with Painter, O.) (2025). Hardware-efficient quantum error correction via concatenated bosonic qubits. Nature, 638(8052), 927–934. DOI: 10.1038/s41586-025-08642-7. arXiv:2409.13025.",
  lastUpdated: "December 30, 2026",
};
