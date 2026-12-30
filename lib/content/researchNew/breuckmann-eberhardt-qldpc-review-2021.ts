import type { ResearchPaper } from "../researchTypes";

export const breuckmannEberhardtQldpcReview2021: ResearchPaper = {
  slug: "breuckmann-eberhardt-qldpc-review-2021",
  title: "Quantum Low-Density Parity-Check Codes",
  authors: "Nikolas P. Breuckmann and Jens Niklas Eberhardt",
  institution: "University College London; University of Bonn",
  date: "2021",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "A perspective article that maps the known families of quantum low-density parity-check (qLDPC) codes, codes whose checks each touch only a few qubits, as alternatives to the surface code. It explains the geometric and product constructions, the bounds that limit them, and the problems that stood between them and practical use, chief among them whether codes with constant rate and linear distance exist.",
  keyFindings: [
    "Sorts qLDPC codes into geometric constructions (hyperbolic, Freedman–Meyer–Luo, Haah’s cubic code) and product constructions (hypergraph, fiber bundle, lifted and balanced products).",
    "Reports the distance records of 2020: about N to the 3/5 for fiber bundle and balanced product codes, and almost linear for Panteleev and Kalachev’s lifted products.",
    "Explains why local codes in flat 2D space are capped by kd² = O(n), so high-rate codes need long-range connections or curved geometry.",
    "Sets out eleven labelled open problems, on code distances, decoders, Gottesman’s theorem and measurement schedules, beside the central question of whether good qLDPC codes exist.",
    "Links qLDPC codes to Gottesman’s constant-overhead fault tolerance and to the NLTS conjecture in complexity theory.",
  ],
  realWorldImpact: "The review became a standard entry point to qLDPC codes just before the field moved fast. Eleven days after its final arXiv version, Panteleev and Kalachev posted asymptotically good qLDPC codes, and in 2024 IBM published a simulated bivariate bicycle memory keeping 12 logical qubits on 288 physical qubits. The practical gaps the review names (decoders, logical gates, non-planar wiring) were still the topics of IBM’s and Zhejiang University’s 2025 papers.",
  technicalAbstract: "The authors argue that fault-tolerant quantum computing needs error correction with lower overhead than the surface code offers, and they present low-density parity-check stabilizer codes as the main candidates. They review the code families known in 2021, describe CSS codes through chain complexes, Tanner graphs and cell complexes, and explain the product constructions that had recently pushed distances beyond the square root of the block length. They close by discussing decoding, logical operations, hardware layout, uses outside error correction, and open problems.",
  venue: "PRX Quantum, volume 2, article 040101",
  arxiv: "2103.06309",
  reference: "Breuckmann, N. P., & Eberhardt, J. N. (2021). Quantum low-density parity-check codes. PRX Quantum, 2, 040101. DOI: 10.1103/PRXQuantum.2.040101. arXiv:2103.06309.",
  lastUpdated: "December 30, 2026",
};
