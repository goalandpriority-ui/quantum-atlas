import type { ResearchPaper } from "../researchTypes";

export const ambainisQuantumAdversaryLowerBounds2000: ResearchPaper = {
  slug: "ambainis-quantum-adversary-lower-bounds-2000",
  title: "Quantum lower bounds by quantum arguments",
  authors: "Andris Ambainis",
  institution: "Computer Science Division, University of California, Berkeley (work done while visiting Microsoft Research)",
  date: "2002 (conference version and preprint 2000)",
  category: "theory",
  difficulty: 4,
  plainSummary:
    "Ambainis gives a general recipe for proving that a quantum algorithm must look at its input many times. Pick inputs with different answers, pair up the ones that are hard to tell apart, and count. The recipe gave new √N lower bounds for an AND of ORs and for inverting a permutation, and became the adversary method used across quantum query complexity.",
  keyFindings: [
    "Running an algorithm on a superposition of inputs turns a lower bound into a question about how fast queries can entangle the algorithm with the input register.",
    "Theorem 2: with sets X, Y, a relation R and counts m, m′, ℓ, ℓ′, any bounded-error algorithm needs Ω(√(mm′/(ℓℓ′))) queries.",
    "New Ω(√N) bounds for an AND of ORs (√N blocks of √N bits) and for finding the position of 1 in a permutation.",
    "Short uniform proofs of known bounds: search, block sensitivity, approximate median (Ω(1/ε)), and Ω(N) for majority and parity.",
    "The paper names what the method could not do: no bound for the collision problem and no reproof of ordered search.",
  ],
  realWorldImpact:
    "Lower bounds tell algorithm designers when to stop looking. The adversary method made many of them a few lines of counting, and its later negative-weight form turned out to equal quantum query complexity up to a constant factor, so it now also produces algorithms. It says nothing about gate counts, memory or time on real hardware, only about the number of oracle calls.",
  technicalAbstract:
    "The paper introduces a lower-bound technique for quantum query algorithms in which the adversary is itself quantum: the algorithm is run on a superposition of inputs held in a separate register. A correct algorithm must leave its workspace entangled with that register, because inputs with different answers must end up in nearly orthogonal states. A weight built from the off-diagonal entries of the input register’s reduced density matrix starts large, must end small, and changes by a bounded amount per query. Bounding the number of queries needed gives a general theorem in terms of a relation between yes- and no-inputs. Applications include new Ω(√N) bounds for AND of ORs and permutation inversion and simpler proofs of earlier bounds.",
  venue: "Journal of Computer and System Sciences 64, 750 (2002); conference version in Proceedings of the 32nd ACM Symposium on Theory of Computing (STOC 2000)",
  arxiv: "quant-ph/0002066",
  reference:
    "Ambainis, A. (2002). Quantum lower bounds by quantum arguments. Journal of Computer and System Sciences, 64, 750. DOI 10.1006/jcss.2002.1826. Conference version: STOC 2000, DOI 10.1145/335305.335394. arXiv:quant-ph/0002066.",
  lastUpdated: "December 29, 2026",
};
