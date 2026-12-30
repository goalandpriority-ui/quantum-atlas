import type { ResearchLong } from "../researchTypes";

export const jiMipStarEqualsRe2020Long: ResearchLong = {
  background: [
    "An interactive proof is a conversation between a verifier with limited computing power and one or more provers with unlimited power. The verifier sends random questions, reads the answers, and accepts or rejects. A good protocol has two properties: if the claim is true, honest provers convince the verifier (completeness), and if it is false, no strategy convinces it with more than some fixed probability (soundness). With two provers who are kept apart, the verifier can play them against each other, much as police question two suspects in separate rooms. Babai, Fortnow and Lund’s 1991 theorem, cited in the paper, showed that classical provers kept apart this way can convince a polynomial-time verifier of exactly the problems in NEXP, nondeterministic exponential time.",
    "Quantum mechanics adds a twist. Two provers who cannot talk may still share entangled particles. Entanglement does not let them send messages, but it lets their answers be correlated in ways no shared classical plan can match, which is what a Bell test measures. Cleve, Høyer, Toner and Watrous wrote in 2004 that entanglement can change the soundness of two-prover proof systems, and the MIP* = RE paper credits them with introducing MIP*, the class of problems a verifier can check with entangled provers. Entanglement cuts both ways: it might let cheating provers fool a protocol that is sound against classical provers, or it might let honest provers prove more.",
    "For years the question was which effect wins. Ito and Vidick showed in 2012 that NEXP still sits inside MIP*, so entanglement does not destroy the classical protocols. In April 2019 Natarajan and Wright posted a proof that MIP* contains NEEXP, problems solvable in nondeterministic doubly exponential time, which is strictly larger than NEXP. Fitzsimons, Ji, Vidick and Yuen had introduced a recursive compression method (cited in the paper as STOC 2019) that suggested the climb might not stop. The only upper bound was the trivial one: searching over finite-dimensional strategies places MIP* inside RE, the recursively enumerable problems.",
    "Two older questions sat next to this one. Tsirelson’s problem asks whether two ways of modelling separated quantum systems, as a tensor product of two spaces or as commuting operators on one shared space, give the same set of correlations, at least after taking limits. Connes’ embedding conjecture, from Alain Connes’ 1976 paper on injective factors, asks whether every finite von Neumann algebra can be approximated by matrices in a precise sense. Work by Fritz and by Junge and co-authors, completed by Ozawa, showed that a positive answer to Connes’ question would give a positive answer to Tsirelson’s, and that the two are equivalent. In 2016 Slofstra answered the exact version of Tsirelson’s question negatively, but the approximate version, the one equivalent to Connes’ conjecture, stayed open.",
  ],
  whatTheyDid: [
    "The authors proved RE ⊆ MIP*, the reverse of the easy inclusion. Their target was the halting problem: given a Turing machine M, decide whether it eventually stops. Since the halting problem is complete for RE, it was enough to show that a verifier can check, with two entangled provers and one round, the claim that M halts. Concretely, they built from M a nonlocal game G_M whose entangled value, the best winning probability over all finite-dimensional entangled strategies, is 1 if M halts and at most 1/2 if it does not.",
    "The engine is a compression theorem, stated informally as Theorem 2.1 and formally as Theorem 12.1 in the full text. It takes a verifier that runs in time polynomial in N = 2ⁿ and produces a new verifier that runs in time polynomial in n, exponentially faster, such that value 1 stays value 1 and value at most 1/2 stays at most 1/2. It also guarantees that any strategy for the compressed game that wins with probability above 1/2 needs entanglement of dimension at least 2^(2^Ω(n)). Compression has three stages, each with its own section: question reduction, where the provers generate their own long questions from a short seed by measuring shared qubits (the paper calls these introspection games); answer reduction, where long answers are replaced by short checkable proofs; and an anchored form of parallel repetition, which restores the 1 versus 1/2 gap.",
    "Making the provers honest about their own questions needs tests that certify their quantum behaviour from the classical answers alone. The full text has a whole section on classical and quantum low-degree tests, with subsections on the magic square game and on a Pauli basis test whose analysis fills Appendix A. These tests force the provers to behave, up to small errors, as if they hold many EPR pairs and measure Pauli observables, so a short seed can be expanded into long questions they cannot cheat on.",
    "The halting game comes from a fixed point. The authors define a verifier whose decision procedure, on input size n, first runs M for n steps and accepts if M has halted; if not, it runs the compressed version of itself and returns that verdict. Kleene’s recursion theorem, a standard tool from computability theory, guarantees that a program can refer to its own compressed description in this way. The final game is the fixed point of this self-reference.",
  ],
  results: [
    "The main theorem is MIP* = RE. The paper focuses on MIP*(2,1), two provers and one round, and notes that the general class collapses to it, so two entangled provers answering one question each are as strong as any number of provers and rounds. In the reduction, if M halts after T steps then the game has entangled value 1 at every level from T upward, and an induction carries value 1 down to every level. If M never halts, every compression step demands more entanglement and the requirements compound, so no finite-dimensional strategy beats 1/2.",
    "The undecidability statement is sharp. For any fixed ε between 0 and 1, the paper states that deciding whether a nonlocal game has entangled value 1 or at most 1 − ε is undecidable, even under the promise that one of the two holds. Before 2020 it was known, from Slofstra’s work, that computing the exact value can be undecidable; the new result says that even a crude approximation cannot be computed.",
    "The consequences for physics follow from comparing upper bounds. Semidefinite programming hierarchies, by Navascués, Pironio and Acín and by Doherty, Liang, Toner and Wehner, converge from above to the commuting-operator value, which puts MIPco, the commuting-operator version of the class, inside coRE. If the tensor-product and commuting-operator values always agreed, MIP* would sit in both RE and coRE and every MIP* problem would be decidable, contradicting MIP* = RE. So the two models differ: the paper gives an explicit game separating the closure of tensor-product correlations from the commuting-operator correlations, a negative answer to Tsirelson’s problem.",
    "Through a chain of known equivalences, laid out in Isaac Goldbring’s 2021 guided tour, the negative answer to Tsirelson’s problem gives a negative answer to Connes’ embedding problem. Neither the paper nor the tour names a specific von Neumann algebra that fails to embed: the refutation shows that one must exist.",
  ],
  limitations: [
    "The provers in MIP* are all-powerful, and the honest strategy for a halting machine may need an enormous amount of entanglement. The proof says nothing about provers limited to quantum computers of realistic size, and it does not give a practical way to verify anything. It is a statement about the limits of verification and the structure of entanglement, not a protocol anyone would run.",
    "The result concerns the tensor-product model with finite-dimensional strategies. The commuting-operator class MIPco is left open in the paper: the authors call MIPco = coRE plausible but do not prove it. In October 2025 Junqiao Lin posted a preprint claiming MIPco = coRE; as of this page’s check it is a single-version arXiv preprint with no journal reference, so it should be treated as the author’s claim until it is checked by others.",
    "The paper is very long and was not published in full in a journal in any source we opened. The full text’s table of contents runs past page 229, and the only journal version we found is the eight-page research highlight in Communications of the ACM (2021), which describes rather than proves the result. The arXiv listing shows version 2 dated 30 September 2020 and version 4 dated 19 October 2026, so the proof has been revised over six years.",
    "One of those revisions was not cosmetic: in 2020 a supporting low-degree-test result turned out to contain a bug, and the authors replaced it with a new soundness proof (the deep profile below gives the details). The episode shows how much of the proof rests on long technical lemmas that only a few groups can check.",
  ],
  legacy: [
    "The result ended the line of work it belonged to. In Kevin Hartnett’s Quanta Magazine article of 4 March 2020, Miguel Navascués called it a complete surprise, and Natarajan said that the story of this research line was at an end; since MIP* ⊆ RE was already known, no larger lower bound is possible. Complexity theorists now study variants instead: restricted provers, commuting-operator provers and the entanglement needed for near-optimal play.",
    "The techniques travelled. Bowen, Chapman, Lubotzky and Vidick posted in July 2024 a refutation of the Aldous–Lyons conjecture about invariant random subgroups of free groups. Their abstract says they compose a correspondence between nonlocal games and subgroup tests with a stronger form of the MIP* = RE reduction, proved in a companion paper, to show that approximating a certain value is as hard as the halting problem.",
    "In operator algebras the refutation of Connes’ conjecture changed what researchers may assume. Goldbring’s tour lists questions that survive it, such as whether every group is hyperlinear, which remains open even though the general embedding statement is false. Slofstra’s 2020 Journal of the American Mathematical Society paper, which had settled the exact version of Tsirelson’s question, now reads as the first half of a two-step answer.",
  ],
  keyNumbers: [
    { label: "Completeness versus soundness in the halting reduction", value: "Entangled value 1 if the machine halts, at most 1/2 if it does not (paper)" },
    { label: "Provers and rounds needed", value: "2 provers, 1 round: MIP* = MIP*(2,1) (paper)" },
    { label: "Verifier time before and after one compression step", value: "poly(N) with N = 2ⁿ, reduced to poly(n) (paper, Theorem 2.1)" },
    { label: "Entanglement forced by a compressed game won above 1/2", value: "Dimension at least 2^(2^Ω(n)) (paper, Theorem 2.1)" },
    { label: "Length of the full text", value: "12 sections plus an appendix; contents run past page 229 (current arXiv full text)" },
    { label: "arXiv versions", value: "v1 14 January 2020; v2 30 September 2020; v4 19 October 2026 (arXiv listing)" },
    { label: "Journal appearance found", value: "Communications of the ACM 64 (11), 131–138, published 25 October 2021, a short research highlight (Caltech record)" },
    { label: "Magic square game, best classical versus quantum", value: "8/9 ≈ 0.8889 versus 1, with 144 of 4,096 deterministic strategy pairs reaching 8/9 (computed for this page)" },
    { label: "Noise a two-Bell-pair magic square strategy tolerates", value: "Average win stays above 8/9 for Werner visibility v > 0.849 (computed for this page)" },
    { label: "Magic square experiment, Xu et al. 2022", value: "Average win 0.9384(2) over 1,075,930 rounds (authors’ reported value)" },
  ],
  howToRead: [
    "Start with the introduction and Section 2, the proof overview, which together give the statement, the history and an informal version of the compression theorem with the fixed-point argument for the halting problem. The Communications of the ACM version is a gentler first pass if the arXiv introduction feels dense. Then read Section 5 for the formal definitions of nonlocal games, strategies and the classes MIP* and MIPco.",
    "The notation to know: val*(G) is the entangled value, the supremum over finite-dimensional strategies; val^co(G) is the commuting-operator value; a normal form verifier is a pair of a sampler, which produces questions, and a decider, which judges answers. Sections 7 to 11 are the technical heart: low-degree tests and the Pauli basis test, introspection, oracularization, answer reduction and parallel repetition. Section 12 assembles them into the gap-preserving compression theorem.",
  ],
  faq: [
    {
      q: "What does MIP* = RE mean in plain words?",
      a: "MIP* is the set of problems a fast classical verifier can check by questioning two or more powerful provers who share entanglement but cannot communicate. RE is the set of problems where a yes-answer can eventually be confirmed by running a program, the halting problem being the standard example. The paper shows the two sets are equal.",
    },
    {
      q: "Does this mean quantum computers can solve the halting problem?",
      a: "No. The provers in the model are mathematically all-powerful and may need unbounded entanglement. The verifier does not solve the halting problem; it checks a claim that a machine halts, with the provers doing the impossible work. Nothing in the paper changes what a quantum computer can compute.",
    },
    {
      q: "How does this disprove Connes’ embedding conjecture?",
      a: "Known results showed that a yes-answer to Connes’ conjecture would make the tensor-product and commuting-operator values of every nonlocal game agree in the limit. Then those values could be approximated from above and below, so every MIP* problem would be decidable. MIP* = RE contains the undecidable halting problem, so Connes’ conjecture must be false.",
    },
    {
      q: "What is Tsirelson’s problem and what is its answer now?",
      a: "It asks whether correlations from commuting-operator models of two separated systems equal the limits of correlations from tensor-product models. Slofstra answered the exact version no in 2016. MIP* = RE answers the approximate version no as well: some commuting-operator correlations cannot be approximated arbitrarily well by tensor-product strategies, and the paper gives an explicit example.",
    },
    {
      q: "Was there a mistake in the proof?",
      a: "Yes, in a supporting result. Lance Fortnow reported in October 2020 that the original version relied on a 2016 paper of Vidick that had a bug. The authors replaced it with a new proof that the classical low individual degree test is sound against entangled provers (arXiv 2009.12982), and version 2 of the paper uses that.",
    },
    {
      q: "Was MIP* = RE published in a journal?",
      a: "In the sources opened for this page, the full proof appears only on arXiv, with version 4 dated 19 October 2026. A short research-highlight version appeared in Communications of the ACM, volume 64, issue 11, pages 131–138, in 2021.",
    },
    {
      q: "Where does the magic square game come in?",
      a: "The full text has a subsection on the magic square game inside its section on low-degree tests, next to the Pauli basis test used to certify that provers measure Pauli observables on shared EPR pairs. Entangled players win it with certainty while classical players are limited to 8/9; the deep profile below works through it.",
    },
  ],
  relatedAlgorithms: ["device-independent-qkd", "certified-randomness", "blind-quantum-computation"],
  relatedHardware: [],
  relatedTerms: ["quantum-nonlocality", "bell-inequality", "local-hidden-variables", "pauli-group", "tensor-product"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
    { slug: "bells-theorem", title: "Bell’s Theorem" },
    { slug: "bell-states-and-the-chsh-test", title: "Bell States and the CHSH Test" },
  ],
  relatedPapers: ["mahadev-classical-verification-2018", "clauser-horne-shimony-holt-1969", "bell-epr-paradox-1964", "watrous-zero-knowledge-quantum-attacks-2009", "kempe-kitaev-regev-local-hamiltonian-2006"],
};
