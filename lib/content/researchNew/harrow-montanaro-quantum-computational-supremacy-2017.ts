import type { ResearchPaper } from "../researchTypes";

export const harrowMontanaroQuantumComputationalSupremacy2017: ResearchPaper = {
  slug: "harrow-montanaro-quantum-computational-supremacy-2017",
  title: "Quantum computational supremacy",
  authors: "Aram W. Harrow, Ashley Montanaro",
  institution: "Center for Theoretical Physics, MIT; School of Mathematics, University of Bristol",
  date: "2017 (arXiv copy posted 2018)",
  category: "theory",
  difficulty: 3,
  plainSummary: "A short review, written before any supremacy experiment, of how one would show that a quantum device has done something no classical computer can match. It lists what a convincing claim needs, compares the main proposals (factoring, boson sampling, IQP circuits, random circuits, QAOA, annealing and analog simulation) and explains the hardness assumptions, the effect of noise and the verification problem.",
  keyFindings: [
    "A supremacy proposal needs five parts: a defined task, a quantum algorithm for near-term hardware, a stated classical budget, a complexity assumption and, ideally, a way to verify the output.",
    "Its Table 1 rates eight approaches on difficulty, hardness assumption, verifiability and usefulness; only factoring is both easy to verify and useful, and it is the hardest to build.",
    "Hardness of exact sampling follows if the polynomial hierarchy does not collapse, via postselection: PostBQP equals PP, while PostBPP sits inside the hierarchy’s third level.",
    "Hardness up to small total-variation error needs extra average-case and anticoncentration conjectures, which remain unproven for every proposal.",
    "Small constant noise at the end of an IQP circuit makes it classically easy to sample, so experiments may need some error correction even without full fault tolerance.",
  ],
  realWorldImpact: "The review set out the checklist later beyond-classical experiments were judged against: a named task, a stated classical budget, an explicit hardness assumption and an account of verification. Google’s 2019 Sycamore experiment used the random-circuit proposal it describes, and the 2023 Hangleiter–Eisert review still treats random sampling as the leading route. Its warnings about noise, verification and moving classical baselines are the points later disputes turned on.",
  technicalAbstract: "The authors define quantum supremacy as a quantum device solving a task that no classical computer can solve in feasible time, a goal they expect to be reachable before full-scale quantum computing but which raises theoretical questions of its own. They survey the leading proposals, among them boson sampling, commuting (IQP) circuits, random circuits, low-depth circuits, the quantum approximate optimisation algorithm, adiabatic optimisation and analog simulation, and set out the complexity arguments behind them: polynomial-hierarchy collapse through postselection, fine-grained and average-case assumptions, and the strongest “maximal” conjectures. They also discuss physical noise, multiplicative versus additive simulation error, and how a classical observer could check the result.",
  venue: "Nature 549 (7671), 203–209 (2017)",
  arxiv: "1809.07442",
  reference: "Harrow, A. W., & Montanaro, A. (2017). Quantum computational supremacy. Nature, 549(7671), 203–209. DOI 10.1038/nature23458. arXiv:1809.07442.",
  lastUpdated: "December 30, 2026",
};
