import type { ResearchPaper } from "../researchTypes";

export const gottesmanConstantOverheadFaultTolerance2014: ResearchPaper = {
  slug: "gottesman-constant-overhead-fault-tolerance-2014",
  title: "Fault-Tolerant Quantum Computation with Constant Overhead",
  authors: "Daniel Gottesman",
  institution: "Perimeter Institute for Theoretical Physics and CIFAR Quantum Information Science Program (Waterloo and Toronto)",
  date: "2014 (preprint 2013)",
  category: "error-correction",
  difficulty: 4,
  plainSummary:
    "Standard fault-tolerance schemes need more physical qubits per logical qubit as a computation grows. Gottesman showed that, in a model with long-range gates and instant, error-free classical computing, the ratio can stay at a fixed number for very large circuits, if a suitable family of quantum LDPC codes with constant rate exists.",
  keyFindings: [
    "Theorem 1: a circuit on k logical qubits can be run fault-tolerantly on at most ηk/R physical qubits, for any η > 1, where R is the code family’s rate.",
    "The code family must have checks of bounded weight, rate tending to R, and a decoder that suppresses logical errors under noisy syndrome measurement.",
    "Logical gates use Knill-style teleportation with small ancilla blocks built from concatenated codes, so the gate machinery costs only a vanishing fraction of the qubits.",
    "The price is time: the protocol runs gates largely one after another, giving a time overhead that grows polynomially with circuit size.",
    "The decoder may use exponential classical time; the theorem assumes classical computation is free, instant and error-free.",
  ],
  realWorldImpact:
    "The paper changed the question from “how many qubits does error correction cost?” to “how close to 1/R can it get?”, and made high-rate quantum LDPC codes a serious route to cheaper fault tolerance. Fawzi, Grospellier and Leverrier (2018) supplied codes with an efficient decoder that meet its conditions, and later protocols cut its time overhead. Architecture proposals and small experiments with such codes followed, but no constant-overhead machine exists.",
  technicalAbstract:
    "The paper asks how many physical qubits a large fault-tolerant quantum circuit needs. In a standard model of fault tolerance with local stochastic noise, nonlocal two-qubit gates, fresh ancillas and fast, reliable classical processing, it proves that for sufficiently large circuits the ratio of physical to logical qubits can be held below a constant. The construction stores data in quantum low-density parity-check codes of constant rate, measures syndromes with cat states, and applies gates by teleportation through small encoded ancillas. The asymptotic overhead equals the inverse rate of the chosen code family, which can be close to one.",
  venue: "Quantum Information and Computation, volume 14, issues 15 and 16, pages 1338–1371 (November 2014)",
  arxiv: "1310.2984",
  reference:
    "Gottesman, D. (2014). Fault-tolerant quantum computation with constant overhead. Quantum Information and Computation, 14(15–16), 1338–1371. DOI 10.26421/QIC14.15-16-5. Preprint arXiv:1310.2984 (10 October 2013, revised 22 July 2014).",
  lastUpdated: "December 30, 2026",
};
