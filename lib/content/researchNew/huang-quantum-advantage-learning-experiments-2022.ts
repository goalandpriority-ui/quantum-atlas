import type { ResearchPaper } from "../researchTypes";

export const huangQuantumAdvantageLearningExperiments2022: ResearchPaper = {
  slug: "huang-quantum-advantage-learning-experiments-2022",
  title: "Quantum advantage in learning from experiments",
  authors: "Hsin-Yuan Huang, Michael Broughton, Jordan Cotler, and 8 others",
  institution: "Caltech; Google Quantum AI; Harvard University; UC Berkeley; Microsoft Research; Johannes Kepler University Linz",
  date: "2022 (preprint 2021)",
  category: "hardware",
  difficulty: 4,
  plainSummary: "The paper asks whether a lab that can store quantum states and process them on a quantum computer learns more from each experiment than a lab that measures every copy straight away. For three tasks it proves the gap is exponential, and on Google’s Sycamore processor, with up to 40 qubits, it shows a two-copy learner beating a single-copy learner by a wide margin.",
  keyFindings: [
    "For predicting magnitudes of Pauli expectation values, learners that measure copies one at a time need order 2ⁿ experiments; a learner holding two copies needs a constant number.",
    "For a property of a noisy state’s principal component, the conventional bound is order 2^(n/2) experiments against a constant number with quantum memory.",
    "For learning an approximate model of a polynomial-time process, conventional learners need order 2ⁿ experiments; quantum-enhanced learners need polynomially many.",
    "On Sycamore, random-Pauli measurements could not reach 70 percent accuracy for n ≥ 10 within 5,000 experiments; the two-copy Bell-measurement learner ran up to n = 20.",
    "Unsupervised kernel PCA on two-copy data separated time-reversal-symmetric circuits from general ones on up to 40 qubits; single-copy data showed no separation.",
  ],
  realWorldImpact: "The paper moved the most defensible quantum learning advantage from speeding up classical data analysis to collecting quantum data. It gave the first hardware test of the learning-with-quantum-memory separations, and it set the pattern later followed by a 2025 photonic experiment. Its own authors call the demonstration proof-of-principle: the states were made on the chip, not captured from a real sensor.",
  technicalAbstract: "The authors compare two ways of learning about a physical system. In the conventional way, each experiment measures the system and only classical records are kept. In the quantum-enhanced way, copies are kept in quantum memory and processed jointly on a quantum computer. They prove exponential separations in the number of experiments for predicting observables, for principal component analysis of noisy states and for learning approximate models of dynamics, in one case using only two copies at a time to learn about many non-commuting observables. Experiments on up to 40 superconducting qubits with about 1,300 gates show the advantage survives the noise of current processors.",
  venue: "Science 376 (6598), 1182–1186 (2022)",
  arxiv: "2112.00778",
  reference: "Huang, H.-Y., Broughton, M., Cotler, J., Chen, S., Li, J., Mohseni, M., Neven, H., Babbush, R., Kueng, R., Preskill, J., & McClean, J. R. (2022). Quantum advantage in learning from experiments. Science, 376(6598), 1182–1186. DOI 10.1126/science.abn7293.",
  lastUpdated: "December 30, 2026",
};
