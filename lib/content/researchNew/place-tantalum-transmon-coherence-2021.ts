import type { ResearchPaper } from "../researchTypes";

export const placeTantalumTransmonCoherence2021: ResearchPaper = {
  slug: "place-tantalum-transmon-coherence-2021",
  title: "New material platform for superconducting transmon qubits with coherence times exceeding 0.3 milliseconds",
  authors: "Alex P. M. Place, Lila V. H. Rodgers, Pranav Mundada and 15 others (corresponding author Andrew A. Houck)",
  institution: "Princeton University",
  date: "2021 (preprint 2020)",
  category: "hardware",
  difficulty: 3,
  plainSummary: "A Princeton team built flat, chip-based transmon qubits whose capacitor pads were made of tantalum instead of niobium or aluminium. The best qubit kept its excited state for 0.36 ms at its peak and about 0.3 ms on average, roughly three times the best planar transmon published before. The authors credit tantalum’s thin, insulating surface oxide and careful cleaning and etching.",
  keyFindings: [
    "The best device reached T1 = 0.36 ± 0.01 ms at its peak, with a time-averaged T1 above 0.3 ms; the paper cites 114 µs as the previous published planar record.",
    "Across the eight devices shown in Figure 2, time-averaged T1 ran from 0.15 to 0.30 ms, with an average of 0.23 ms.",
    "In the best device the echo coherence time T2 was 0.20 ± 0.03 ms and the dynamically decoupled (CPMG) T2 was 0.38 ± 0.11 ms.",
    "Niobium control qubits made in the same lab gave T1 of 23 µs and 79 µs; even an early, unoptimised tantalum qubit gave 98 µs.",
    "Changing to an optimised wet etch mattered: none of ten earlier tantalum devices passed 200 µs, while six of eight made afterwards did.",
  ],
  realWorldImpact: "The paper showed that the choice of metal, not only the layout of the circuit, sets how long a planar transmon lives. Other groups took up tantalum films: a Beijing team reported a tantalum transmon with T1 of 503 µs in 2022, Yale reported millisecond on-chip memories in 2024, and the Princeton group reported tantalum-on-silicon transmons with T1 up to 1.68 ms in a 2025 preprint.",
  technicalAbstract: "The authors argue that transmon lifetimes are set by poorly controlled surfaces, interfaces and contaminants rather than by the bulk properties of the materials, and note that planar transmon lifetimes had barely moved for several years despite designs that reduce surface participation. They replace niobium with tantalum, grown in its alpha phase on sapphire, for the large superconducting parts of the circuit, and report planar transmons whose energy relaxation times and dynamically decoupled coherence times both exceed 0.3 ms. Longer lifetimes appear across many devices, which the authors take as evidence that the gain is reproducible and useful for processors with higher-fidelity gates.",
  venue: "Nature Communications 12, 1779 (2021)",
  arxiv: "2003.00024",
  reference: "A. P. M. Place, L. V. H. Rodgers, P. Mundada, B. M. Smitham, M. Fitzpatrick, Z. Leng, A. Premkumar, J. Bryon, S. Sussman, G. Cheng, T. Madhavan, H. K. Babla, B. Jäck, A. Gyenis, N. Yao, R. J. Cava, N. P. de Leon and A. A. Houck (2021). New material platform for superconducting transmon qubits with coherence times exceeding 0.3 milliseconds. Nature Communications, 12, 1779. DOI: 10.1038/s41467-021-22030-5. arXiv:2003.00024.",
  lastUpdated: "December 30, 2026",
};
