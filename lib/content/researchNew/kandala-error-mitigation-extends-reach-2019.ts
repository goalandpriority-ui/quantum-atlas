import type { ResearchPaper } from "../researchTypes";

export const kandalaErrorMitigationExtendsReach2019: ResearchPaper = {
  slug: "kandala-error-mitigation-extends-reach-2019",
  title: "Error mitigation extends the computational reach of a noisy quantum processor",
  authors: "Abhinav Kandala, Kristan Temme, Antonio D. Córcoles, Antonio Mezzacapo, Jerry M. Chow, Jay M. Gambetta",
  institution: "IBM T. J. Watson Research Center, Yorktown Heights, New York",
  date: "2019 (preprint 2018)",
  category: "hardware",
  difficulty: 3,
  plainSummary: "IBM researchers made their own qubits deliberately noisier by slowing every control pulse, measured the same quantity at each slowdown, and extrapolated back to zero noise. On a five-qubit superconducting chip this cleaned up simple test circuits and let variational calculations for H₂, LiH and a four-qubit magnet keep improving at circuit depths where raw results had stopped improving.",
  keyFindings: [
    "First hardware demonstration of Temme, Bravyi and Gambetta’s zero-noise extrapolation, using pulses stretched by factors between 1 and 4 and recalibrated at each factor.",
    "Single-qubit Clifford sequences were extrapolated to first, second and third order; higher orders tracked the ideal curve more closely but magnified sampling noise.",
    "For a four-qubit Heisenberg model, raw energies stopped improving beyond ansatz depth 2, while mitigated energies kept improving up to depth 5.",
    "H₂ on two qubits and LiH on four qubits gave energy curves the authors describe as far more accurate than earlier runs on a similar device.",
    "The method corrects expectation values only and assumes noise that does not change in time; drift and readout errors limited the results.",
  ],
  realWorldImpact: "This experiment turned zero-noise extrapolation from a proposal into a working tool and set the pattern the field still uses: amplify noise by a known factor, measure, extrapolate. Digital folding in the Mitiq library and IBM’s 127-qubit experiment of 2023 descend from it. It made small calculations more accurate; it did not show a quantum speed-up, and later theory shows that the sampling cost of such methods grows exponentially with circuit size.",
  technicalAbstract: "The authors start from the fact that full quantum error correction needs very low error rates and many extra qubits, which present devices lack. They implement an error-mitigation protocol that estimates noise-free expectation values by extrapolating from experiments run at deliberately increased noise, with no change to the hardware. They test it on one- and two-qubit benchmark circuits on a superconducting processor, then use it inside variational optimisations of chemistry and magnetism Hamiltonians. Suppressing the effect of incoherent errors, they report, lets the processor reach variational accuracies it could not otherwise reach, and they argue that such methods will matter for near-term hardware.",
  venue: "Nature, volume 567, pages 491–495 (2019)",
  arxiv: "1805.04492",
  reference: "Kandala, A., Temme, K., Córcoles, A. D., Mezzacapo, A., Chow, J. M., Gambetta, J. M. (2019). Error mitigation extends the computational reach of a noisy quantum processor. Nature, 567, 491–495. DOI 10.1038/s41586-019-1040-7. Preprint arXiv:1805.04492 (May 2018), titled “Extending the computational reach of a noisy superconducting quantum processor”.",
  lastUpdated: "December 29, 2026",
};
