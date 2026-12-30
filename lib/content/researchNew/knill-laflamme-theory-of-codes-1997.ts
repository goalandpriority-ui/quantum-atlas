import type { ResearchPaper } from "../researchTypes";

export const knillLaflammeTheoryOfCodes1997: ResearchPaper = {
  slug: "knill-laflamme-theory-of-codes-1997",
  title: "Theory of quantum error-correcting codes",
  authors: "Emanuel Knill, Raymond Laflamme",
  institution: "Los Alamos National Laboratory (groups CIC-3 and T-6)",
  date: "1997 (preprint 1996)",
  category: "error-correction",
  difficulty: 4,
  plainSummary:
    "Knill and Laflamme asked when a quantum code can undo a known kind of noise, whatever recovery method is used. They proved a test that looks only at the code words and the error operators: every pair of errors must act on every code word in the same way and never mix different code words. The paper also defined fidelity for imperfect recovery and bounded how many qubits a code needs.",
  keyFindings: [
    "Theorem 3.2: a code corrects errors A_a exactly when ⟨i_L|A_a†A_b|j_L⟩ = 0 for i ≠ j and ⟨i_L|A_a†A_b|i_L⟩ is the same for every code word i.",
    "The test is shown equivalent to four other definitions: a left inverse of the noise, a syndrome decomposition, perfect recovery of an entangled state, and an entropy identity.",
    "Theorem 5.1: r qubits correcting e arbitrary errors on K code words need r ≥ 4e + ⌈log₂K⌉, so five qubits for one logical qubit and one error.",
    "Theorem 5.3: if pure-state fidelity is 1 − ε, entangled-state fidelity is at least 1 − 3ε/2, and the bound can be reached.",
    "Theorem 5.5: with identity-dominated independent noise of strength p, an e-error-correcting code fails with at most the classical binomial tail probability.",
  ],
  realWorldImpact:
    "The two conditions became the standard first test for any proposed code, from stabilizer codes to codes in a single microwave cavity, because they need only the code words and a list of errors. Approximate versions, starting with Leung and coauthors in 1997 and made general by Bény and Oreshkov in 2010, judge codes that fix the main error exactly and the rest only to leading order.",
  technicalAbstract:
    "The authors build a framework in which quantum states are encoded into a larger Hilbert space that then suffers a known interaction, written in Kraus form. They derive necessary and sufficient conditions for perfect recovery that refer only to the encoded basis states, and use them to define error-correcting codes without naming a recovery operator. This definition is shown equivalent to four others. Two fidelity measures for imperfect recovery are introduced, for pure and for entangled inputs, and the entangled error is bounded linearly by the pure one. For qubits with independent interactions they prove a lower bound on the qubits needed to correct e errors and show that the classical failure-probability bound carries over.",
  venue: "Physical Review A, volume 55, issue 2, pages 900–911 (February 1997)",
  arxiv: "quant-ph/9604034",
  reference:
    "E. Knill and R. Laflamme (1997), “Theory of quantum error-correcting codes”, Physical Review A 55, 900–911; DOI 10.1103/PhysRevA.55.900; preprint arXiv:quant-ph/9604034, “A Theory of Quantum Error-Correcting Codes”, submitted 26 April 1996.",
  lastUpdated: "December 30, 2026",
};
