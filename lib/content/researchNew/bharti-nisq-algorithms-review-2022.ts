import type { ResearchPaper } from "../researchTypes";

export const bhartiNisqAlgorithmsReview2022: ResearchPaper = {
  slug: "bharti-nisq-algorithms-review-2022",
  title: "Noisy intermediate-scale quantum algorithms",
  authors: "Kishor Bharti, Alba Cervera-Lierta, Thi Ha Kyaw and 11 others",
  institution: "Centre for Quantum Technologies (National University of Singapore); University of Toronto; Imperial College London; Harvard University; MIT; Nanyang Technological University; Vector Institute",
  date: "2022 (preprint 2021)",
  category: "theory",
  difficulty: 3,
  plainSummary: "A 14-author review that maps what can be computed on quantum machines with no error correction. It explains the parts every variational algorithm is built from, covers non-variational routes such as annealing and boson sampling, and then surveys error mitigation, compilation, software, applications and benchmarking.",
  keyFindings: [
    "Defines NISQ as a statement about hardware (no error correction), and separates it from “near-term”, which is a statement about time.",
    "Splits every variational algorithm into four parts: objective function, parameterised circuit, measurement strategy and classical optimiser.",
    "Gives annealing, Gaussian boson sampling, analog and digital-analog simulation their own chapter; the parallel Cerezo review’s abstract does not list them.",
    "Treats barren plateaus, expressibility, reachability and QAOA guarantees as the main open theory problems.",
    "Its applications chapter is the longest part, 23 of 62 main-text pages in the accepted manuscript.",
  ],
  realWorldImpact: "The review became a standard map of the NISQ field and a source list for newcomers. Its central bet, that useful results might come from noisy machines through clever algorithms and error mitigation, was tested after publication: IBM’s 2023 utility experiment pushed mitigated circuits to 127 qubits, while classical simulations and 2024 bounds on mitigation showed how quickly the costs rise.",
  technicalAbstract: "The authors survey algorithms and computing paradigms meant for quantum processors with hundreds of noisy qubits and no error correction, a regime they treat as a step towards fault-tolerant machines that would need millions of qubits. They describe the structure of these algorithms, what limits them and where they may help, with examples from many-body physics, quantum chemistry, machine learning and combinatorial optimisation. The review also covers methods for reducing the effect of noise, compiling circuits for real devices, benchmarking hardware and the software used to program and test it, and closes with goals for the NISQ period and the path to fault tolerance.",
  venue: "Reviews of Modern Physics 94, 015004 (2022)",
  arxiv: "2101.08448",
  reference: "Bharti, K., Cervera-Lierta, A., Kyaw, T. H., Haug, T., Alperin-Lea, S., Anand, A., Degroote, M., Heimonen, H., Kottmann, J. S., Menke, T., Mok, W.-K., Sim, S., Kwek, L.-C., & Aspuru-Guzik, A. (2022). Noisy intermediate-scale quantum algorithms. Reviews of Modern Physics, 94, 015004. DOI 10.1103/RevModPhys.94.015004.",
  lastUpdated: "December 29, 2026",
};
