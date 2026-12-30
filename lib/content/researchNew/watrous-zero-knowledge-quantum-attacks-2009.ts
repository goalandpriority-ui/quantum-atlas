import type { ResearchPaper } from "../researchTypes";

export const watrousZeroKnowledgeQuantumAttacks2009: ResearchPaper = {
  slug: "watrous-zero-knowledge-quantum-attacks-2009",
  title: "Zero-Knowledge against Quantum Attacks",
  authors: "John Watrous",
  institution: "Institute for Quantum Computing and School of Computer Science, University of Waterloo (as printed in the journal version)",
  date: "2009 (preprint 2005, conference version 2006)",
  category: "theory",
  difficulty: 4,
  plainSummary:
    "Classical zero-knowledge proofs are shown secure by a simulator that rewinds the verifier and tries again. A quantum verifier cannot be copied or reset, so that argument breaks. Watrous found a quantum way to rewind and used it to prove that graph isomorphism, graph 3-colouring (given suitable commitments) and a complete problem for honest-verifier QSZK stay zero-knowledge against quantum verifiers.",
  keyFindings: [
    "The quantum rewinding lemma: if a simulation attempt succeeds with the same probability p for every verifier input state, failed attempts can be repaired without copying that state.",
    "For the Goldreich–Micali–Wigderson graph isomorphism protocol p is exactly 1/2, and the simulation is exact after zero or one rewinding steps.",
    "A perturbed version of the lemma tolerates p varying slightly with the input, which is what the 3-colouring and QSZK results need.",
    "Honest-verifier and general quantum statistical zero-knowledge coincide: QSZK = QSZK_HV.",
    "Every NP language has a zero-knowledge proof secure against quantum verifiers, assuming quantum computationally concealing commitment schemes.",
  ],
  realWorldImpact:
    "The paper is a proof technique, not a device or a deployed protocol. Post-quantum cryptography needs security proofs that survive quantum adversaries, and rewinding sits inside many classical proofs. Watrous’s lemma became the standard tool for one kind of quantum rewinding, and later papers either reuse it or explain why their setting needs something stronger.",
  technicalAbstract:
    "The paper proves that several interactive proof systems remain zero-knowledge against polynomial-time quantum verifiers with quantum auxiliary input. Covered cases are the Goldreich–Micali–Wigderson protocols for graph isomorphism and, assuming quantum computationally concealing commitments, graph 3-colouring, which gives zero-knowledge proofs for all of NP. It also gives a three-message protocol for a problem complete for honest-verifier quantum statistical zero-knowledge, so QSZK equals its honest-verifier version. Earlier non-trivial results needed restricted models such as honest verifiers or a common reference string. The central tool is a quantum rewinding procedure that amplifies a simulator’s success probability when that probability does not depend on the verifier’s input state.",
  venue: "SIAM Journal on Computing, volume 39, issue 1, pages 25–58 (2009); conference version in STOC 2006, pages 296–305",
  arxiv: "quant-ph/0511020",
  reference:
    "Watrous, J. (2009). Zero-knowledge against quantum attacks. SIAM Journal on Computing, 39(1), 25–58. DOI 10.1137/060670997. Preliminary version in Proceedings of the 38th Annual ACM Symposium on Theory of Computing (STOC 2006), 296–305, DOI 10.1145/1132516.1132560. Preprint arXiv:quant-ph/0511020 (2005).",
  lastUpdated: "December 30, 2026",
};
