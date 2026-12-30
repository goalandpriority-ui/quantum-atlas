import type { ResearchPaper } from "../researchTypes";

export const terhalQecForQuantumMemories2015: ResearchPaper = {
  slug: "terhal-qec-for-quantum-memories-2015",
  title: "Quantum Error Correction for Quantum Memories",
  authors: "Barbara M. Terhal",
  institution: "JARA Institute for Quantum Information, RWTH Aachen University",
  date: "2015 (preprint 2013)",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "A long review that asks one practical question: how can a quantum state be stored reliably for a long time? Terhal explains stabilizer and subsystem codes, fault tolerance and thresholds, codes inside harmonic oscillators, the surface code with its decoders, and whether a material could protect quantum information by itself, the way a magnet protects a classical bit.",
  keyFindings: [
    "Treats the quantum memory, not the full computer, as the first target: repeated parity checks, classical decoding and corrections that move entropy into discarded ancilla qubits.",
    "Gives the threshold argument for concatenated codes (error Cp² per level, so p_c = 1/C) and contrasts thresholds near 10⁻⁵ for local concatenated schemes with about 1% for the 2D surface code.",
    "Covers small codes matched to physical noise, including a four-qubit amplitude-damping code with O(κ²) residual error, cat codes and Gottesman–Kitaev–Preskill grid codes.",
    "Explains why topological codes such as the surface code lead: local checks on a grid, a high threshold, and syndrome errors handled by repeating measurements rather than adding qubits.",
    "Reviews self-correction: 2D stabilizer Hamiltonians have a bounded energy barrier, so passive protection needs higher dimensions or other loopholes.",
  ],
  realWorldImpact: "Written when no experiment had shown an encoded qubit that improves as the code grows, the review set out the yardstick later experiments were judged by. Google reported in 2024 a distance-7 surface code that outlived its best physical qubit by a factor of 2.4, and bosonic codes passed break-even in 2016 and 2023. Self-correcting memories in two or three dimensions remain unrealised.",
  technicalAbstract: "The review argues that active error correction with qubit stabilizer codes is a leading route to protecting quantum information in a memory. It sets out the formalism of stabilizer and subsystem stabilizer codes, the error-correction conditions, example codes for realistic noise, fault tolerance and noise thresholds, and the place of Clifford gates and magic states on the way to universal computation. A large part treats two-dimensional topological codes, above all the surface code: logical operations, lattice surgery, alternative 2D codes, decoding and parity-check measurement. It ends with the complexity of decoding and with passive, self-correcting memories based on topological order.",
  venue: "Reviews of Modern Physics 87, 307 (2015)",
  arxiv: "1302.3428",
  reference: "B. M. Terhal (2015). Quantum error correction for quantum memories. Reviews of Modern Physics, 87, 307. DOI: 10.1103/RevModPhys.87.307. arXiv:1302.3428.",
  lastUpdated: "December 30, 2026",
};
