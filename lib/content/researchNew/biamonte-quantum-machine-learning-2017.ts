import type { ResearchPaper } from "../researchTypes";

export const biamonteQuantumMachineLearning2017: ResearchPaper = {
  slug: "biamonte-quantum-machine-learning-2017",
  title: "Quantum machine learning",
  authors: "Jacob Biamonte, Peter Wittek, Nicola Pancotti, Patrick Rebentrost, Nathan Wiebe, Seth Lloyd",
  institution: "Skolkovo Institute of Science and Technology; University of Waterloo; ICFO Barcelona; Max Planck Institute of Quantum Optics; MIT; Microsoft Research",
  date: "2017 (preprint 2016)",
  category: "algorithms",
  difficulty: 3,
  plainSummary: "A six-author review in Nature that gathered the quantum machine learning proposals that existed by 2016. Its table lists eight methods with claimed speedups, from square-root gains to logarithmic running times, and the text names four problems that could erase them: loading the data, reading out the answer, counting the real gate cost and benchmarking against good classical methods.",
  keyFindings: [
    "Box 1 lists eight methods: four with O(√N) speedups from amplitude amplification and four marked O(log N) with an asterisk for caveats.",
    "The four logarithmic rows (least squares, quantum Boltzmann machine, quantum PCA, quantum SVM) depend on fast state loading, qRAM or matrix-inversion conditions.",
    "It names the input, output, costing and benchmarking problems as the open obstacles, and ties its asterisk to Aaronson’s 2015 “Read the fine print”.",
    "It presents quantum annealers with about 2,000 qubits as a practical route for training Boltzmann machines.",
    "It argues that quantum data, states produced by quantum experiments, may avoid the input and output problems.",
  ],
  realWorldImpact: "The review became a common entry point to the field, and its speedup table a common target. From 2018 Ewin Tang and co-authors gave classical sampling algorithms that match the logarithmic rows up to polynomial factors for low-rank data, and Huang and co-workers moved the strongest proven advantages to learning from quantum experiments. The four problems the review named remain a useful checklist for any new claim.",
  technicalAbstract: "The authors start from the observation that machine learning finds patterns in data and that quantum systems produce statistics believed to be hard for classical computers to reproduce. From this they ask whether quantum computers could learn faster or better than classical ones. They survey quantum versions of linear-algebra methods, kernel methods and principal component analysis, Boltzmann machines trained on annealers, and learning applied to data that is already quantum. They conclude that real software and hardware obstacles remain, and point to recent work that may address some of them.",
  venue: "Nature 549, 195–202 (2017)",
  arxiv: "1611.09347",
  reference: "Biamonte, J., Wittek, P., Pancotti, N., Rebentrost, P., Wiebe, N., & Lloyd, S. (2017). Quantum machine learning. Nature, 549(7671), 195–202. DOI 10.1038/nature23474.",
  lastUpdated: "December 30, 2026",
};
