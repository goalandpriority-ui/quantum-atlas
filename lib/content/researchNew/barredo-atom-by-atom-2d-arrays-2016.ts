import type { ResearchPaper } from "../researchTypes";

export const barredoAtomByAtom2dArrays2016: ResearchPaper = {
  slug: "barredo-atom-by-atom-2d-arrays-2016",
  title: "An atom-by-atom assembler of defect-free arbitrary two-dimensional atomic arrays",
  authors: "Daniel Barredo, Sylvain de Léséleuc, Vincent Lienhard, Thierry Lahaye and Antoine Browaeys",
  institution: "Laboratoire Charles Fabry, Institut d’Optique Graduate School, CNRS, Université Paris-Saclay (Palaiseau, France)",
  date: "2016",
  category: "hardware",
  difficulty: 3,
  plainSummary:
    "Single rubidium atoms drop into laser traps at random, so a grid of traps is only about half full. The Paris team photographed which traps held an atom, computed a list of moves in under a millisecond, and used a second steerable laser beam to carry atoms one at a time into a chosen two-dimensional pattern of up to about 50 sites, filled 96–98% on average.",
  keyFindings: [
    "Up to 100 traps made with a spatial light modulator, spaced more than 3 µm apart, each loaded with one ⁸⁷Rb atom with probability about 0.5.",
    "A moving tweezer steered by a two-axis acousto-optic deflector transferred an atom between traps with 99.3% success per move, without measurable heating.",
    "A simple shortest-move-first rule fills N target sites with about N/2 moves; a full sort of about 50 atoms took roughly 50 ms.",
    "For a 5×5 target the mean filling was 96% and about 40% of runs were defect-free, against 2⁻²⁵ ≈ 3 × 10⁻⁸ for random loading.",
    "Square, triangular, honeycomb and kagome lattices, ladders and chains were all built with the same hardware, only the target list changing.",
    "The authors estimate that background-gas loss caps this version near N ≈ 100 atoms.",
  ],
  realWorldImpact:
    "Together with the one-dimensional Harvard paper in the same issue, this work made defect-free, freely shaped atom arrays a routine starting point. The Paris group later pushed its sorting past 100 atoms (Schymik and colleagues, 2020), and other teams scaled the same load, image and move cycle to 441 defect-free atoms (Pause and colleagues, 2024) and to more than 6,100 trapped atoms (Manetsch and colleagues, 2025). The paper itself demonstrated assembly only, with no qubit gates.",
  technicalAbstract:
    "The authors note that arrays of microscopic optical traps each holding one cold atom suit quantum engineering, but loading is stochastic, so arrays are only partly filled. They prepare two-dimensional arrays of up to about 50 traps, each with exactly one atom, in arbitrary user-chosen geometries. They start from a larger array that is roughly half loaded, image it, and run a real-time feedback loop that drives a moving optical tweezer to rearrange the atoms into the target pattern. Filling fractions reach 98%. They argue that this gives a versatile route to engineering many-body systems of neutral atoms in tunable geometries.",
  venue: "Science, volume 354, issue 6315, pages 1021–1023 (25 November 2016); DOI 10.1126/science.aah3778",
  arxiv: "1607.03042",
  reference:
    "Barredo, D., de Léséleuc, S., Lienhard, V., Lahaye, T., and Browaeys, A. (2016). An atom-by-atom assembler of defect-free arbitrary two-dimensional atomic arrays. Science, 354(6315), 1021–1023. DOI 10.1126/science.aah3778. Preprint arXiv:1607.03042 (11 July 2016), titled with “2d” in place of “two-dimensional”.",
  lastUpdated: "December 30, 2026",
};
