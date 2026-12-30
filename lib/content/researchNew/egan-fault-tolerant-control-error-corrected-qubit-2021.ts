import type { ResearchPaper } from "../researchTypes";

export const eganFaultTolerantControlErrorCorrectedQubit2021: ResearchPaper = {
  slug: "egan-fault-tolerant-control-error-corrected-qubit-2021",
  title: "Fault-tolerant control of an error-corrected qubit",
  authors: "Laird Egan, Dripto M. Debroy, Crystal Noel and 8 others",
  institution: "University of Maryland (Joint Quantum Institute); Duke University; Georgia Institute of Technology; IonQ",
  date: "2021 (preprint 2020)",
  category: "error-correction",
  difficulty: 3,
  plainSummary: "A team from Maryland and Duke stored one logical qubit in a [[9,1,3]] Bacon–Shor code on 13 trapped ytterbium ions and ran its basic operations in fault-tolerant form: preparing states, rotating, measuring and checking stabilizers. With the errors corrected after the run, the fault-tolerant versions beat non-fault-tolerant versions of the same operations on the same machine.",
  keyFindings: [
    "Fault-tolerant preparation and measurement of four logical basis states had an average error of 0.6% after offline correction, against about 2.4% for non-fault-tolerant encoding.",
    "A transversal logical Clifford rotation had an error of 0.3(1)% per π/2 turn after correction.",
    "In the Z basis the logical qubit’s preparation and measurement error, 0.33(5)%, was lower than one physical ion’s 0.46(2)%.",
    "An encoded magic state reached 97(1)% fidelity after correction, above the 92.4% input level needed for distillation.",
    "Single-ancilla stabilizer circuits with a fault-tolerant gate order kept an injected ancilla fault from becoming a logical error.",
  ],
  realWorldImpact: "The paper showed that the operations around a logical qubit, not only its storage, can be built so that one fault never becomes a logical error, and that this pays off on real hardware. It did not run repeated rounds of correction or a two-qubit logical gate, and its logical memory was shorter-lived than a single ion. Later trapped-ion work by Quantinuum and Innsbruck added real-time correction and logical two-qubit gates.",
  technicalAbstract: "The authors encode one logical qubit in the Bacon–Shor subsystem code using nine data ions and four ancilla ions of a 15-ion chain. They compare fault-tolerant and non-fault-tolerant circuits for logical state preparation, logical rotations, logical measurement and stabilizer measurement, all under the machine’s own noise. Correction is applied afterwards from the final measurements. Fault-tolerant circuits give lower logical errors: an average preparation and measurement error of 0.6% and a Clifford gate error of 0.3%. Encoded magic states exceed the distillation threshold, completing the single-qubit pieces needed for universal fault-tolerant computing. The authors expect better two-qubit gates and mid-circuit measurement to allow a repeatedly stabilized logical qubit.",
  venue: "Nature 598, 281–286 (2021)",
  arxiv: "2009.11482",
  reference: "L. Egan, D. M. Debroy, C. Noel, A. Risinger, D. Zhu, D. Biswas, M. Newman, M. Li, K. R. Brown, M. Cetina and C. Monroe (2021). Fault-tolerant control of an error-corrected qubit. Nature, 598, 281–286. DOI: 10.1038/s41586-021-03928-y. arXiv:2009.11482 (preprint title: Fault-Tolerant Operation of a Quantum Error-Correction Code).",
  lastUpdated: "December 30, 2026",
};
