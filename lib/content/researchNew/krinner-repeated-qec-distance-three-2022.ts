import type { ResearchPaper } from "../researchTypes";

export const krinnerRepeatedQecDistanceThree2022: ResearchPaper = {
  slug: "krinner-repeated-qec-distance-three-2022",
  title: "Realizing repeated quantum error correction in a distance-three surface code",
  authors: "Sebastian Krinner, Nathan Lacroix, Ants Remm and 13 others (last author Andreas Wallraff)",
  institution: "ETH Zurich; Université de Sherbrooke; RWTH Aachen University; Forschungszentrum Jülich",
  date: "2022 (preprint 2021)",
  category: "error-correction",
  difficulty: 3,
  plainSummary: "The ETH Zurich team ran a distance-three surface code on 17 superconducting qubits and repeated its error-correction cycle, 1.1 μs long, up to 16 times. After decoding, and after throwing away runs in which a qubit had leaked out of its two working levels, the logical qubit lost about 3% of its information per cycle.",
  keyFindings: [
    "Nine data qubits and eight auxiliary qubits measured four Z-type and four X-type checks every 1.1 μs, using 24 CZ gates per cycle.",
    "With leakage-flagged runs rejected, the authors report a logical error of 0.032 per cycle in the Z basis and 0.029 in the X basis.",
    "The logical lifetimes were T1,L = 16.4 μs and T2,L = 18.2 μs, about 15 cycles, below the physical qubits’ average coherence times.",
    "About 8% of the data was rejected per cycle for detected leakage, so only about a quarter of runs survive 16 cycles.",
    "A simulation with the device’s measured parameters gave about 2% per cycle, falling roughly as 1/x² when all physical errors shrink by a factor x.",
  ],
  realWorldImpact: "Together with a 17-qubit experiment from USTC posted about three weeks later, this was among the first runs of a full distance-three surface code that corrects both bit and phase errors over many rounds. It set a concrete baseline, about 3% per cycle, against which later superconducting surface-code and leakage-reduction work at ETH and Google can be compared. It did not reach break-even or show that a larger code does better.",
  technicalAbstract: "The authors encode one logical qubit in a 17-transmon surface code of distance three and repeat stabilizer cycles of about 1.1 μs. They show that the four cardinal logical states (the two eigenstates each of the logical Z and X operators) are kept over repeated cycles. Bit-flip and phase-flip syndromes are decoded with minimum-weight perfect matching, and corrections are applied in post-processing. When runs with detected leakage are rejected, the logical error per cycle is about 3%. A numerical model built from the measured device parameters reproduces the observed behaviour, which the authors take as support for the feasibility of fault-tolerant computing with superconducting circuits.",
  venue: "Nature 605, 669–674 (May 2022); arXiv:2112.03708 (posted 7 December 2021)",
  arxiv: "2112.03708",
  reference: "Krinner, S., Lacroix, N., Remm, A., Di Paolo, A., Genois, E., Leroux, C., Hellings, C., Lazar, S., Swiadek, F., Herrmann, J., Norris, G. J., Andersen, C. K., Müller, M., Blais, A., Eichler, C., & Wallraff, A. (2022). Realizing repeated quantum error correction in a distance-three surface code. Nature, 605, 669–674. DOI 10.1038/s41586-022-04566-8.",
  lastUpdated: "December 30, 2026",
};
