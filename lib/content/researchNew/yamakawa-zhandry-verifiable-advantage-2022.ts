import type { ResearchPaper } from "../researchTypes";

export const yamakawaZhandryVerifiableAdvantage2022: ResearchPaper = {
  slug: "yamakawa-zhandry-verifiable-advantage-2022",
  title: "Verifiable Quantum Advantage without Structure",
  authors: "Takashi Yamakawa, Mark Zhandry",
  institution: "NTT Social Informatics Laboratories; NTT Research (as printed in arXiv version 3)",
  date: "2024 (conference version 2022; preprint 2022)",
  category: "theory",
  difficulty: 5,
  plainSummary: "Relative to a random oracle, an idealised hash function, Yamakawa and Zhandry define a search problem whose answers anyone can check, which a quantum computer solves in polynomial time and which any classical algorithm making polynomially many queries fails at. The task is to find a codeword of a public error-correcting code whose every symbol the oracle maps to 0. It is an oracle result, not a hardware result.",
  keyFindings: [
    "Relative to a random oracle, an NP search problem is solvable by quantum but not classical polynomial-time algorithms (Corollary 1.3).",
    "The same problem gives a non-interactive proof of quantumness that anyone holding the oracle can verify (Theorem 1.2).",
    "A compressing function is collision-resistant against classical attackers yet not even one-way against quantum ones (Theorem 1.4).",
    "The quantum algorithm adapts Regev’s 2005 Fourier-and-decode reduction; the code is a folded Reed–Solomon code with rate between 5/6 and 1.",
    "Certified randomness follows only if the unproven Aaronson–Ambainis conjecture holds (Theorem 1.5).",
  ],
  realWorldImpact: "The paper answered a question many researchers expected to have the opposite answer: an exponential, checkable quantum speedup with an unstructured oracle. It changed which problems theorists study, fed into decoded quantum interferometry and into attempts to replace the oracle with concrete equations, and sharpened random-oracle security proofs in post-quantum cryptography. It has not been run on any quantum computer, and Scott Aaronson judged in 2022 that it likely needs a fault-tolerant machine.",
  technicalAbstract: "Working relative to a random oracle, the authors separate quantum from classical polynomial time with almost no extra assumptions. They give NP search problems that quantum machines solve and classical probabilistic machines cannot, and functions that are one-way and collision-resistant against classical attackers but quantumly invertible. Similar gaps hold for signatures and CPA-secure public-key encryption. They build publicly verifiable proofs of quantumness, non-interactive against uniform provers and two-message public-coin against non-uniform ones, and certified randomness if the Aaronson–Ambainis conjecture holds. Using SHA-2 in place of the oracle gives plausible concrete versions. Earlier separations of this kind needed structured oracles or algebraic assumptions.",
  venue: "Journal of the ACM, volume 71, issue 3, pages 1–50 (2024); conference version in Proceedings of the 63rd IEEE Symposium on Foundations of Computer Science (FOCS 2022), pages 69–74",
  arxiv: "2204.02063",
  reference: "Yamakawa, T. and Zhandry, M. (2024). Verifiable Quantum Advantage without Structure. Journal of the ACM, 71(3), 1–50. DOI 10.1145/3658665. Conference version: Proceedings of the 2022 IEEE 63rd Annual Symposium on Foundations of Computer Science (FOCS 2022), 69–74, DOI 10.1109/FOCS54457.2022.00014. arXiv:2204.02063.",
  lastUpdated: "December 29, 2026",
};
