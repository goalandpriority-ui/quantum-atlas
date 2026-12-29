import type { ResearchPaper } from "../researchTypes";

export const endoBenjaminLiPracticalErrorMitigation2018: ResearchPaper = {
  slug: "endo-benjamin-li-practical-error-mitigation-2018",
  title: "Practical Quantum Error Mitigation for Near-Future Applications",
  authors: "Suguru Endo, Simon C. Benjamin, Ying Li",
  institution: "Department of Materials, University of Oxford; Graduate School of China Academy of Engineering Physics, Beijing",
  date: "2018 (preprint 2017)",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "Two ways of cancelling noise in averages had been proposed in 2016, but both assumed the noise was already known. Endo, Benjamin and Li showed how to measure the noise with gate set tomography, how to cancel any local Markovian noise using only single-qubit Clifford gates and measurements, and how an exponential version of extrapolation beats the linear one, testing both in simulations of up to 19 qubits.",
  keyFindings: [
    "Sixteen single-qubit operations built from measurement, Hadamard and phase gates are linearly independent, so any local Markovian noise can be cancelled with them by quasi-probability sampling.",
    "Gate set tomography supplies the noise model; its unavoidable ambiguity does not bias the mitigated averages.",
    "The sampling cost grows as a product over gates, roughly e^(4Nε) for N gates with error rate ε; the authors suggest Nε ≈ 2 as a practical ceiling.",
    "Exponential extrapolation from two error rates, E(0) ≈ E(ε)²/E(2ε), removed most of the bias that linear extrapolation left.",
    "In a simulated 19-qubit SWAP test with ideal value 0.5, the raw mean was 0.1961 and the quasi-probability mean 0.5011, as the authors report.",
  ],
  realWorldImpact: "This paper turned probabilistic error cancellation from a recipe for known noise into a protocol an experimenter could run: learn the noise, decompose its inverse, sample. Superconducting and trapped-ion groups demonstrated it within two years, and IBM’s 2023 work on learned sparse noise models follows the same plan at larger scale. Its exponential extrapolation was used, for example, in IBM’s 127-qubit experiment of 2023. It did not remove the exponential sampling cost, which later theory shows is unavoidable in general.",
  technicalAbstract: "The authors ask how near-future devices, too small for fault tolerance, can still return accurate expectation values. They take two known mitigation schemes, extrapolation to zero error and quasi-probability decomposition, and study them when the error model is only partly known. They describe a procedure, based on gate set tomography, for measuring the effect of errors and then building efficient mitigation circuits. They show that localised Markovian errors can be removed completely by inserting or swapping in single-qubit Clifford gates and measurements. They also introduce an exponential form of extrapolation and compare the methods numerically on SWAP-test circuits of up to 19 qubits, reporting large error reductions without extra qubits.",
  venue: "Physical Review X, volume 8, article 031027 (2018)",
  arxiv: "1712.09271",
  reference: "Endo, S., Benjamin, S. C., Li, Y. (2018). Practical Quantum Error Mitigation for Near-Future Applications. Physical Review X, 8, 031027. DOI 10.1103/PhysRevX.8.031027. Preprint arXiv:1712.09271 (submitted 26 December 2017; version 2, 27 May 2018).",
  lastUpdated: "December 29, 2026",
};
