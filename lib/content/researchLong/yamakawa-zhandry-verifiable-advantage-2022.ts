import type { ResearchLong } from "../researchTypes";

export const yamakawaZhandryVerifiableAdvantage2022Long: ResearchLong = {
  background: [
    "Every exponential quantum speedup with checkable answers known before 2022 leaned on hidden regularity. Simon’s problem hides an XOR mask inside the oracle, Shor’s algorithm exploits the period of modular exponentiation, and the glued-trees walk relies on a graph built with a special shape. Yamakawa and Zhandry list these, together with Pell’s equation and matrix group membership, as examples that share significant structure. The natural question was whether structure is needed at all: can a quantum computer get an exponential advantage when the oracle is just a random function?",
    "A random oracle is a function that returns an independent fair coin flip, or a random string, for every input. Cryptographers use it as the ideal model of a hash function such as SHA-2: an attacker can only learn values by asking, and each answer tells nothing about the others. Showing a quantum speedup relative to a random oracle is therefore a strong statement, because the oracle offers no pattern for interference to latch onto.",
    "In 2009 Scott Aaronson and Andris Ambainis made a conjecture that seemed to close the door. Their arXiv paper, The Need for Structure in Quantum Speedups, says that if every bounded low-degree polynomial has a highly influential variable, then any quantum algorithm making T queries can be simulated on most inputs by a classical algorithm making poly(T) queries. That would rule out exponential speedups for yes-or-no questions about random oracles. The conjecture was still open when Yamakawa and Zhandry wrote, and Aaronson described it in his 2022 Solvay talk as tied to an unsolved question about influences of low-degree polynomials.",
    "A second line of work wanted classically checkable quantum advantage for practical tests. Brakerski, Christiano, Mahadev, Vazirani and Vidick posted A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device in April 2018: a classical verifier and one quantum device interact, and the test rests on trapdoor claw-free functions built from the learning-with-errors problem. Yamakawa and Zhandry note that this test is private-coin, so only the verifier holding the secret trapdoor can judge the device, and the evidence cannot be checked by others afterwards. Random circuit sampling experiments, by contrast, are public but cannot be checked efficiently at all.",
    "So in early 2022 two gaps were open at once. Nobody had an exponential quantum speedup for an NP search problem relative to an unstructured oracle, and nobody had a proof of quantumness that was both publicly verifiable and needed no back-and-forth. The paper closes both with one construction.",
  ],
  whatTheyDid: [
    "The authors define a search problem from two public ingredients: an error-correcting code C, whose codewords are strings of n symbols from a large alphabet Σ, and a random oracle O that maps each symbol to one bit (in the formal version, each position i has its own bit function H_i). The task is to output a codeword c = (c₁, …, cₙ) such that O(c_i) = 0 at every position. Checking a claimed answer takes n oracle queries plus a test that c is in the code, so the problem is in NP relative to the oracle. Without the code constraint the task would be trivial: pick each symbol separately until it hashes to 0.",
    "For the quantum algorithm they adapt an idea from Oded Regev’s 2005 lattice reduction. The goal state, an equal superposition over all solutions, is the point-by-point product of two easy states: the equal superposition over all codewords, and the product over positions of equal superpositions over the symbols that hash to 0. Each per-position state is made by querying the oracle on a uniform superposition, measuring the answer bit, and starting again on a 1. A quantum Fourier transform turns a point-by-point product into a convolution, which in registers means adding a dual-code codeword d to an error string e. If d can be decoded from d + e, the algorithm can erase d and undo the Fourier transform, leaving the solution superposition.",
    "The error string has a known shape: each symbol is 0 with probability about one half and otherwise roughly uniform over the other symbols. So the dual code must be decodable from random errors in about half of its positions. For the classical lower bound the code itself must be list recoverable: even if a solver knows ℓ good symbol values at every position, only a limited number L of codewords fit those lists at most positions. Lemma 4.2 shows that folded Reed–Solomon codes, with alphabet size 2^(λ^Θ(1)), length n = Θ(λ) and at least 2^(n+λ) codewords, have both properties when the rate k/N lies between 5/6 and 1. Remark 4 says these are the only codes the authors know that work.",
    "The hard technical step is Lemma 5.1. The Fourier convolution identity carries a normalising factor that is exponentially large, so a decoder that fails with tiny probability could in principle wreck the final state. The lemma bounds the damage when the decoder is correct on a set GOOD of register pairs and the remaining weight is small, and the authors use the randomness of the oracle and the structure of the code to show the weight outside GOOD is negligible.",
    "On the cryptographic side, Section 6 packages the problem as a keyless proof of quantumness and proves soundness against classical query algorithms (Theorem 6.1, Lemma 6.9). Section 7 uses it to build counterexamples: a compressing hash family that is collision-resistant against classical attackers but not one-way against quantum ones (Theorem 7.6), a public-key encryption scheme secure in the classical random oracle model but broken in the quantum one (Theorem 7.7), and a similar signature scheme (Theorem 7.8). Section 8 derives certified randomness, assuming the Aaronson–Ambainis conjecture.",
  ],
  results: [
    "The headline is Corollary 1.3: relative to a random oracle there is an NP search problem that quantum polynomial-time machines solve and classical probabilistic polynomial-time machines do not. The classical bound is information-theoretic. It holds for classical algorithms with unlimited computing time, as long as they make polynomially many oracle queries.",
    "Theorem 1.2 gives a non-interactive proof of quantumness. The prover sends one codeword, and anyone with access to the oracle can check it. In the paper’s words the security is unconditional against computationally unbounded classical adversaries that make polynomially many queries. For non-uniform adversaries, who may carry advice computed in advance, a single fixed instance cannot work because the advice could simply contain a solution. The authors instead give a two-message public-coin protocol: the verifier sends a random salt and the prover answers the salted instance, using salting techniques from earlier random-oracle work.",
    "Theorem 1.4 and Section 7 turn the separation into cryptographic counterexamples. A function can be collision-resistant against every classical query attacker and still be efficiently inverted by a quantum one. Public-key encryption can be IND-CCA secure when attackers query the oracle classically and fail even IND-CPA security when they query it in superposition, and signatures behave similarly. The authors say this removes the extra artificial oracles or complexity assumptions that earlier separations by Yang and Zhandry needed. Section 7.4 explains why the same trick does not obviously separate pseudorandom generators.",
    "Theorem 1.5 obtains one- or two-message certifiable randomness protocols, but only under Conjecture 1.1, the Aaronson–Ambainis conjecture. The authors argue their result does not contradict that conjecture, because it is a statement about decision problems and theirs is a search problem whose quantum algorithm samples one of many valid answers.",
    "The paper gives asymptotic statements, not concrete costs. It fixes the code family and parameter formulas in Section 4.3.2 but gives no qubit count, gate count or run time for any security level, and it reports no experiment.",
  ],
  limitations: [
    "The separation is relative to a random oracle. That is a model, not a real function. Replacing the oracle with SHA-2, as the authors suggest, gives what they call plausible Minicrypt instantiations, but no proof says the concrete version is classically hard. They also note that known counterexamples to the random oracle method are quite contrived, which is a reason for confidence, not a proof.",
    "Certified randomness, often the most practical use of a proof of quantumness, depends on the unproven Aaronson–Ambainis conjecture. The authors list as open whether that conjecture is really needed. A 2026 preprint by Khurana, Roberts and Tal removes it only for adversaries with fewer than logarithmically many rounds of adaptive queries.",
    "Nothing in the paper suggests the algorithm suits near-term hardware. It needs Fourier transforms over a huge alphabet and a reversible list decoder for a folded Reed–Solomon code, inside a superposition. Aaronson’s 2022 Solvay talk judged it about as complex as Shor’s algorithm and likely to need a full fault-tolerant quantum computer, and the 2022 Quanta Magazine report said the problem appeared too advanced for existing machines.",
    "The speedup is not about a natural problem. The search problem was defined for this purpose, and Aaronson told Quanta that he had not thought to define it. It does not say that any industrial or scientific search problem gets an exponential speedup.",
  ],
  legacy: [
    "The result was received as a surprise. Quanta Magazine’s July 2022 article quoted Ryan O’Donnell saying it had somewhat overturned beliefs about what kinds of problems quantum computers could be good at. Aaronson’s Solvay talk transcript, posted in September 2022, called it the first exponential quantum speedup for an NP search problem based on a random or unstructured black-box function, while noting that it evades rather than refutes his conjecture with Ambainis.",
    "Its most visible descendant is decoded quantum interferometry. Jordan and eight co-authors, posting in August 2024, describe the Yamakawa–Zhandry problem as essentially max-LINSAT over F_(2^t) with random-oracle truth tables and a folded Reed–Solomon matrix, and call their method different but similar in spirit. Their Remark 5.1 explains that the Yamakawa–Zhandry decoder needs the dual code to survive random errors in half its positions, which the rate-9/10 code in their main example does not allow.",
    "Two lines try to repair the paper’s gaps. Briaud, Dinur, Ghosal, Jain, Lou and Sahai (arXiv, September 2025) keep the dual Reed–Solomon decoding but replace the random oracle with random cubic polynomial equations over F₂, and conjecture that this concrete problem is classically hard. Khurana, Roberts and Tal (arXiv, August 2026) prove the certified-randomness guarantee without the Aaronson–Ambainis conjecture against adversaries with o(log λ) rounds of queries, leaving polynomial depth open.",
    "The journal version appeared in the Journal of the ACM in 2024, after FOCS 2022; the acknowledgments thank reviewers at FOCS 2022, QIP 2023 and the journal. Arxiv version 3, posted in November 2024, adds a footnote that Katz and Sela later proved one of the paper’s conjectures about pseudorandom generators. As of December 2026 no source opened for this page reports a hardware demonstration.",
  ],
  keyNumbers: [
    { label: "First posted", value: "5 April 2022 on arXiv (2204.02063); version 3 on 11 November 2024 (arXiv abstract page)" },
    { label: "Venues", value: "FOCS 2022, pages 69–74; Journal of the ACM 71(3), pages 1–50, online 11 June 2024 (Princeton listing and Crossref record)" },
    { label: "Code rate", value: "k = αN with 5/6 < α < 1, folded Reed–Solomon (paper, Section 4.3.2)" },
    { label: "Alphabet and length", value: "|Σ| = 2^(λ^Θ(1)), n = Θ(λ), at least 2^(n+λ) codewords (paper, Lemma 4.2)" },
    { label: "Dual decoding", value: "Succeeds with probability 1 − 2^(−Ω(λ)) on noise that is 0 with probability 1/2 (paper, Lemma 4.2)" },
    { label: "Messages in proof of quantumness", value: "1 against uniform provers, 2 (public coin) against non-uniform ones (paper, Section 1.1)" },
    { label: "Haystack size at n = λ = 128", value: "At least 2^128 ≈ 3.4 × 10^38 expected solutions, yet random-codeword guessing needs about 2^128 tries; illustration computed for this page" },
    { label: "Toy simulation, 6 positions of 8 symbols", value: "Output is a solution with probability 0.7324, against 0.0149 for a random codeword; computed for this page" },
    { label: "Gap between conjecture and result", value: "13 years, from Aaronson–Ambainis (November 2009) to this paper (April 2022); computed from the two arXiv dates" },
  ],
  howToRead: [
    "Start with Section 1.1 for the list of results and the discussion of the Aaronson–Ambainis conjecture, then read Section 1.3, the technical overview. The overview explains the whole idea: the search problem, the product-to-convolution step, why the dual code must be decodable, and why list recovery stops classical solvers. Many readers can stop there.",
    "The notation to know is light: Σ for the alphabet, C and C⊥ for the code and its dual, λ for the security parameter, CROM and QROM for the classical and quantum random oracle models, where attackers query the oracle classically or in superposition. A (ζ, ℓ, L)-list recoverable code is defined in Section 4.1. Some familiarity with the quantum Fourier transform over a finite group helps.",
    "For the proofs, read Lemma 4.2 for what the code must satisfy, Lemma 5.1 for the error analysis, and Section 6 for the proof of quantumness with its soundness proof. Sections 7 and 8 are for cryptographers interested in the counterexamples and in randomness.",
  ],
  faq: [
    {
      q: "Does this paper prove that quantum computers are faster than classical ones?",
      a: "Only relative to a random oracle. It proves that, when the hash function is modelled as a truly random function that can only be queried, a quantum algorithm solves the search problem with polynomially many queries while every classical algorithm with polynomially many queries fails. For a real hash function such as SHA-2 the separation is a plausible conjecture, not a theorem.",
    },
    {
      q: "What does without structure mean here?",
      a: "It means the oracle has no hidden pattern such as a period or a secret XOR mask. Structure does appear elsewhere: the error-correcting code is a carefully chosen folded Reed–Solomon code, and the quantum algorithm exploits its algebra through decoding. The phrase refers to the oracle, not to the whole problem.",
    },
    {
      q: "Does it disprove the Aaronson–Ambainis conjecture?",
      a: "No. That conjecture is about yes-or-no questions, and this is a search problem where many answers are valid and the quantum algorithm samples one of them. Both the authors and Aaronson describe the result as consistent with the conjecture, which remains open.",
    },
    {
      q: "Why is the answer verifiable when random circuit sampling is not?",
      a: "Here a single answer is a codeword, and checking it takes n oracle calls and a membership test for a public linear code. Random circuit sampling outputs bit strings whose correctness is only statistical and needs an exponential classical computation to score.",
    },
    {
      q: "How is it different from the Brakerski et al. test of quantumness?",
      a: "The 2018 test uses trapdoor claw-free functions from learning with errors, needs back-and-forth interaction, and only the verifier who holds the trapdoor can judge it. Yamakawa and Zhandry need no trapdoor, use one message against uniform provers, and anyone holding the oracle can check the answer. The price is the random oracle model in place of a lattice assumption.",
    },
    {
      q: "Has anyone run it on a quantum computer?",
      a: "No source opened for this page reports a run. Interactive proofs of quantumness of the Brakerski type have been demonstrated on small trapped-ion devices, for example by Zhu and co-authors in 2022 with up to 11 qubits, but the Yamakawa–Zhandry algorithm needs a reversible decoder over a very large alphabet and is generally expected to need fault tolerance.",
    },
    {
      q: "Why does the code need such a high rate?",
      a: "The rate controls both sides. A high-rate code has a low-rate dual, which can be decoded from random errors in about half its positions, as the quantum algorithm requires. The authors use the bound α > 5/6 in the inequality that puts the list decoder’s radius beyond the noise radius.",
    },
    {
      q: "What is it useful for?",
      a: "So far mainly theory: it settles an oracle question, gives clean separations between classical and quantum random oracle security, and inspired decoded quantum interferometry. Publicly verifiable proofs of quantumness and certified randomness are possible uses, the second depending on an unproven conjecture.",
    },
  ],
  relatedAlgorithms: ["yamakawa-zhandry-advantage", "decoded-quantum-interferometry", "certified-randomness", "simons-algorithm"],
  relatedHardware: [],
  relatedTerms: ["oracle-separation", "quantum-oracle", "query-complexity", "quantum-advantage", "bqp"],
  relatedIndustries: ["cybersecurity"],
  lessonLinks: [
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
    { slug: "kinds-of-quantum-speedup", title: "Kinds of Quantum Speed-up" },
    { slug: "simons-algorithm-explained", title: "Simon’s Algorithm: The First Exponential Quantum Speed-Up, Worked Step by Step" },
  ],
  relatedPapers: [
    "brakerski-cryptographic-test-of-quantumness-2018",
    "aaronson-chen-foundations-of-supremacy-2017",
    "simon-power-of-quantum-computation-1994",
    "arute-quantum-supremacy-2019",
    "harrow-montanaro-quantum-computational-supremacy-2017",
  ],
};
