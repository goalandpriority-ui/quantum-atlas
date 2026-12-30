import type { ResearchPaper } from "../researchTypes";

export const bravyiGossetKoenigShallowCircuits2018: ResearchPaper = {
  slug: "bravyi-gosset-koenig-shallow-circuits-2018",
  title: "Quantum advantage with shallow circuits",
  authors: "Sergey Bravyi, David Gosset, Robert König",
  institution: "IBM T. J. Watson Research Center; Technische Universität München",
  date: "2018 (preprint 2017)",
  category: "theory",
  difficulty: 4,
  plainSummary: "Bravyi, Gosset and König give a problem that a quantum circuit with a fixed number of layers of local gates on a 2D grid always solves, while any classical circuit built from gates that each read a bounded number of bits needs a number of layers that grows with the problem size. The proof uses no unproven conjecture, but ordinary classical computers still solve the problem in polynomial time.",
  keyFindings: [
    "The 2D Hidden Linear Function problem: from a quadratic form written down on an N × N grid, output any linear function that matches the form on a special subspace.",
    "A constant-depth quantum circuit of one- and two-qubit nearest-neighbour gates solves every instance with certainty.",
    "Any bounded fan-in classical circuit, even with free random bits, that succeeds with probability above 7/8 on every instance needs depth at least (1/8)·log N / log K.",
    "The separation rests on no complexity conjecture; the hardness comes from GHZ-style correlations that shallow classical circuits cannot reproduce.",
    "It is not a speed-up in running time: the quantum circuit uses only Clifford gates, so a classical computer simulates it efficiently.",
  ],
  realWorldImpact: "The paper settled, without assumptions, that shallow quantum circuits can do something shallow classical circuits cannot. It started a line of results that strengthened the classical opponent (unbounded fan-in AC⁰ circuits, interactive tasks), added noise tolerance, and built certified randomness on depth limits. Trapped-ion and superconducting experiments have tested small instances, but none has beaten a proven shallow-circuit bound at a size where the theorem applies.",
  technicalAbstract: "The authors show that constant-depth circuits are strictly more powerful in the quantum setting than in the classical one. They define the 2D Hidden Linear Function problem, an oracle-free relative of the Bernstein–Vazirani problem: a quadratic form maps n-bit strings to integers mod 4, and the task is to find a linear Boolean function that describes the form on a certain subset of strings. They prove that every probabilistic classical circuit of bounded fan-in gates that solves this problem with high probability must have depth logarithmic in n, whereas a constant-depth quantum circuit of one- and two-qubit gates acting locally on a two-dimensional grid solves it with certainty.",
  venue: "Science 362, issue 6412, 308 (2018)",
  arxiv: "1704.00690",
  reference: "S. Bravyi, D. Gosset and R. König (2018). Quantum advantage with shallow circuits. Science, 362(6412), 308. DOI: 10.1126/science.aar3106. arXiv:1704.00690.",
  lastUpdated: "December 29, 2026",
};
