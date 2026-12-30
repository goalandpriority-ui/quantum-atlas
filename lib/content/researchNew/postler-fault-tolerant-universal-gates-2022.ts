import type { ResearchPaper } from "../researchTypes";

export const postlerFaultTolerantUniversalGates2022: ResearchPaper = {
  slug: "postler-fault-tolerant-universal-gates-2022",
  title: "Demonstration of fault-tolerant universal quantum gate operations",
  authors: "Lukas Postler, Sascha Heußen, Ivan Pogorelov and 10 others",
  institution: "Universität Innsbruck; RWTH Aachen University; Forschungszentrum Jülich; Alpine Quantum Technologies; IQOQI Innsbruck",
  date: "2022 (preprint 2021)",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "On a chain of 16 calcium ions, the Innsbruck and Aachen groups encoded two logical qubits in the seven-qubit colour code and ran a logical CNOT and a logical T-type gate on them. A few extra “flag” ions caught the faults that would have spread into uncorrectable errors, so those runs could be thrown away.",
  keyFindings: [
    "Flag-verified preparation cut the logical infidelity of |0⟩_L from 0.090 to 0.012, keeping 78.9% of runs.",
    "A transversal logical CNOT between two seven-ion code blocks gave a logical Bell state with fidelity 0.754 and an average infidelity of 0.110.",
    "A magic state was prepared fault-tolerantly with infidelity 0.006, but only 13.7% of attempts passed all eight flags.",
    "Teleporting that magic state gave a logical π/4 rotation about Y with mean infidelity 0.10 over four input states.",
    "Every logical number is post-selected, and the logical gates are still worse than the physical two-qubit gate error of about 2.5%.",
  ],
  realWorldImpact: "A logical CNOT plus a T-type gate (with the transversal Clifford gates the code already has) is a gate set that can approximate any quantum circuit, so the paper showed every ingredient of universal fault-tolerant computing on one machine. It did so by discarding flagged runs rather than correcting them, and its logical gates were still noisier than physical ones. Its value is a working blueprint for flag circuits on small codes, not proof that encoding already helps.",
  technicalAbstract: "The authors run a fault-tolerant universal gate set on two logical qubits of a 16-ion trapped-ion processor. Each logical qubit uses the seven-qubit colour code, and fault tolerance comes from flag qubits: a few ancillas whose outcomes reveal when a single fault may have spread into a damaging error. They show a transversal logical CNOT between two code blocks, a fault-tolerant preparation of a logical magic state, and a logical T-type gate made by teleporting the magic state onto a second logical qubit. The fault-tolerant versions beat the non-fault-tolerant ones, and the authors place the work beside earlier repeated error-correction cycles as a step toward error-corrected universal computing.",
  venue: "Nature 605, 675–680 (2022)",
  arxiv: "2111.12654",
  reference: "L. Postler, S. Heußen, I. Pogorelov, M. Rispler, T. Feldker, M. Meth, C. D. Marciniak, R. Stricker, M. Ringbauer, R. Blatt, P. Schindler, M. Müller and T. Monz (2022). Demonstration of fault-tolerant universal quantum gate operations. Nature 605, 675–680. DOI 10.1038/s41586-022-04721-1. arXiv:2111.12654.",
  lastUpdated: "December 30, 2026",
};
