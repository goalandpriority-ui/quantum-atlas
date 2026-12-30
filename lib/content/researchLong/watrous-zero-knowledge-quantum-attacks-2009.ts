import type { ResearchLong } from "../researchTypes";

export const watrousZeroKnowledgeQuantumAttacks2009Long: ResearchLong = {
  background: [
    "An interactive proof is a conversation in which a prover tries to convince a verifier that a statement is true, for example that two graphs are isomorphic (the same graph with the vertices renamed). It is zero-knowledge if the verifier learns nothing beyond the fact that the statement is true. The formal test is a simulator: an efficient procedure that, without any help from the prover, produces output indistinguishable from what the verifier would hold after a real conversation. If such a simulator exists for every efficient verifier, including dishonest ones that ask unusual questions, then whatever a verifier could compute after talking to the prover it could have computed alone.",
    "Classical simulators are usually built by rewinding. In the Goldreich–Micali–Wigderson (GMW) protocol for graph isomorphism, the prover sends a randomly relabelled copy H of one of the two graphs, the verifier asks for a map from G₀ or G₁ to H, and the prover answers. The simulator does not know an isomorphism, so it guesses the challenge bit b, prepares H from G_b, and runs the verifier. If the verifier asks for b, the simulator can answer; if not, it resets the verifier to the moment before the question and guesses again. Watrous’s introduction describes exactly this “backs up and tries again” step, and notes that the guess is right with probability exactly 1/2.",
    "Resetting is easy when the verifier is a classical program: copy its memory before the question and restore the copy after a failure. A quantum verifier breaks each part of that. Its state cannot be copied (the no-cloning theorem), its own computation may include measurements that cannot be undone, and checking whether the simulation succeeded is itself a measurement that disturbs the state. Worse, the verifier may start with a quantum auxiliary input entangled with a system the simulator never touches, so a simulator that disturbs the verifier’s state also damages correlations with that outside system.",
    "Before this paper the problem was known but unsolved. Watrous cites van de Graaf’s 1997 work, which observed that natural quantum definitions of zero-knowledge seemed too strict for any non-trivial protocol to meet. Damgård, Fehr and Salvail (BRICS report, 2004) obtained quantum zero-knowledge in the common reference string model, where a trusted random string is available, and a weaker notion they called non-oblivious verifier zero-knowledge in the plain model. Results on honest-verifier quantum statistical zero-knowledge, by Watrous in 2002 and Kobayashi in 2003, assumed a verifier that follows the protocol. No non-trivial protocol was known to be zero-knowledge against an arbitrary efficient quantum verifier.",
  ],
  whatTheyDid: [
    "Watrous first fixed definitions. A cheating verifier is any polynomial-time quantum computation that takes an auxiliary quantum state, possibly entangled with qubits nobody else can access, and outputs some qubits. The real interaction then defines a quantum channel Φ from auxiliary input to output, and the simulator defines another channel Ψ. Statistical zero-knowledge asks that Φ and Ψ be close in the diamond norm, the distance that captures how well the two channels can be told apart even when the input is entangled with an outside reference. Computational zero-knowledge asks only that no polynomial-size quantum circuit, also given auxiliary states, can tell them apart.",
    "The central technical step is a procedure that the journal version presents as the quantum rewinding lemma (Section 4). Take a circuit Q that maps the verifier’s input |ψ⟩ and some fresh qubits to an output in which one qubit B says whether the simulation attempt succeeded. Let p(ψ) be the probability that B reads 0 (success). Lemma 8 assumes that p is the same number for every input state and lies strictly between 0 and 1. The procedure applies Q and measures B. On failure it applies the inverse Q†, flips the sign of every basis state in which the fresh qubits are not all zero (the reflection 2Δ − 1), and applies Q again; then it measures once more. Because p does not depend on ψ, Watrous shows the state after this repair has success amplitude 2√(p(1 − p)) and that the successful branch is the same state the first attempt would have produced.",
    "Applied to the GMW protocol, the circuit Q prepares a superposition over guesses b and relabellings π of the graph π(G_b), runs the verifier’s unitary controlled on that graph, and checks whether the verifier’s challenge equals b. Since H looks the same whatever b is, no verifier strategy can correlate its challenge with the guess, and the success probability is exactly 1/2 for every auxiliary state. With p = 1/2 the repair step succeeds with probability 4 × 1/2 × 1/2 = 1, so the paper concludes that the simulation “works perfectly after either zero or one iterations of the loop” and produces exactly the channel of the real interaction.",
    "For cases where p is only close to a constant, Watrous proved Lemma 9, a version with small perturbations. He then used it twice. For quantum statistical zero-knowledge he gave a three-message protocol for the problem he calls ε-Close Quantum States, which is complete for the honest-verifier class, and applied Lemma 9 with p₀ = 1/4 and q = 1/2. For graph 3-colouring he analysed the GMW protocol with commitments that are quantum computationally concealing, where the simulator’s guess of the challenged edge succeeds with probability only negligibly far from 1/m for a graph with m edges, and the protocol repeats its basic round m² times sequentially.",
  ],
  results: [
    "Graph isomorphism: the GMW protocol is a perfect zero-knowledge proof against polynomial-time quantum verifiers with quantum auxiliary input. The simulator uses the verifier circuit at most three times per round (Q, then Q† and Q once more) and needs no copy of the verifier’s state.",
    "The rewinding lemma itself (Lemma 8, exact case): for every ε > 0 there is a circuit R of size O(log(1/ε) · size(Q) / (p(1 − p))) whose output is the desired successful state with fidelity at least 1 − ε. The procedure stops after at most ⌈log(1/ε) / (4p(1 − p))⌉ repair steps, and the paper states that the chance of success within t steps is 1 − (1 − p)(1 − 2p)²ᵗ. Lemma 9 relaxes the exact constancy: if |p(ψ) − q| < ε for all inputs, with p₀ ≤ p(ψ) and p₀(1 − p₀) ≤ q(1 − q), the output fidelity is at least 1 − 16ε log²(1/ε) / (p₀²(1 − p₀)²).",
    "Quantum statistical zero-knowledge: Theorem 13 shows QSZK = QSZK_HV. Every problem that has a quantum statistical zero-knowledge proof against an honest verifier also has one against any efficient quantum verifier. The classical counterpart, SZK = SZK_HV, was proved by Goldreich, Sahai and Vadhan, and the paper notes its own proof is quite different and that the resulting protocol has a very simple three-message shape.",
    "NP: the GMW 3-colouring protocol is quantum computational zero-knowledge if quantum computationally concealing, unconditionally binding commitment schemes exist. Because 3-colouring is NP-complete, every NP language then has such a proof. Watrous points to Adcock and Cleve, who showed that quantum one-way permutations give such commitments, so the assumption reduces to the existence of functions that are easy to compute and hard to invert even for quantum computers.",
    "The paper also changed between versions, which matters when reading citations. The 2005 arXiv preprint (21 pages) uses a lemma taken from Marriott and Watrous’s work on QMA error reduction, handles graph isomorphism exactly, and announces a quadratic residuosity result for the final version. The journal version, dated 24 April 2008 with minor corrections on 14 April 2009, states the general rewinding lemma in its exact and perturbed forms and builds the QSZK and 3-colouring results on it.",
  ],
  limitations: [
    "The lemma needs the success probability to be (almost) the same for every verifier input. That holds when the simulator’s guess is hidden from the verifier, as in protocols whose first message looks identical whatever the guess was. It is a property of the protocol, not of rewinding in general, and protocols without it are outside the theorem.",
    "The rewinding is oblivious: after a failure the procedure throws away what happened in the failed branch. That suffices for zero-knowledge, where the simulator only needs one good transcript, but not for proofs of knowledge, where an extractor must combine answers to two different challenges. Unruh’s 2012 paper on quantum proofs of knowledge makes this point explicitly and needed a new technique and an extra protocol property, strict soundness, to extract.",
    "The results cover sequential repetition only. The paper notes in Section 2.1 that parallel repetition generally loses the zero-knowledge property, so the protocols need many rounds: k rounds for soundness 2⁻ᵏ in graph isomorphism and m² rounds for 3-colouring. Constant-round post-quantum zero-knowledge for NP came only in 2019, from Bitansky and Shmueli, by a different, non-black-box method.",
    "The NP result is conditional. It assumes commitment schemes that remain concealing against quantum computers, which in turn need quantum one-way permutations or similar objects; the paper’s conclusion asks for good candidates. Several questions were left open, including whether every SZK problem has a classical protocol that is zero-knowledge against quantum verifiers and whether the results extend to concurrent and resettable zero-knowledge.",
    "Nothing here was run on hardware or deployed. The protocols are proof systems used as building blocks in theory, and their security statements are asymptotic.",
  ],
  legacy: [
    "The lemma became the default answer to the question of whether a classical zero-knowledge proof survives quantum verifiers. Unruh’s Eurocrypt 2012 paper used Watrous’s results to prove the zero-knowledge half of its quantum proofs of knowledge for NP. Broadbent, Ji, Song and Watrous (posted 2016) built zero-knowledge proofs for all of QMA and used Watrous’s 3-colouring result as the classical sub-protocol inside their construction.",
    "Later work also mapped where rewinding fails. Ambainis, Rosmanis and Unruh (FOCS 2014) showed, relative to an oracle, that some classically secure sigma-protocols, the Fiat–Shamir construction and Fischlin’s proof system can be broken by quantum attackers, and that computationally binding commitments give almost no guarantee. Their point is that the difficulty is not only a missing proof technique.",
    "Newer techniques went past the lemma’s limits. Bitansky and Shmueli (2019) gave constant-round zero-knowledge arguments for NP secure against quantum attacks, assuming quantum fully homomorphic encryption, by a no-cloning non-black-box simulation. Chiesa, Ma, Spooner and Zhandry (2021) proved Kilian’s succinct argument secure against quantum provers with a rewinding procedure that can obtain as many accepting transcripts as needed, where earlier techniques were limited to a constant number.",
    "The idea is now textbook material. Vidick and Watrous’s 2016 survey Quantum Proofs devotes Section 5.2 of its chapter on quantum zero-knowledge to quantum rewinding, and the paper is the usual starting point in post-quantum cryptography courses for why classical security proofs must be rechecked.",
  ],
  keyNumbers: [
    { label: "Simulator success per attempt, graph isomorphism", value: "Exactly 1/2 for every verifier auxiliary state (the paper, Section 5.1)" },
    { label: "Repair steps needed for graph isomorphism", value: "At most one; the simulation is exact (the paper)" },
    { label: "Success after one repair step, general p", value: "4p(1 − p); failure probability within t steps (1 − p)(1 − 2p)²ᵗ (the paper, Section 4.1)" },
    { label: "Iteration cap in the rewinding procedure", value: "⌈log(1/ε) / (4p(1 − p))⌉ (the paper, Figure 3)" },
    { label: "Circuit size of the rewinding procedure", value: "O(log(1/ε) · size(Q) / (p(1 − p))) (Lemma 8)" },
    { label: "Fidelity bound with perturbations", value: "At least 1 − 16ε log²(1/ε) / (p₀²(1 − p₀)²) (Lemma 9)" },
    { label: "3-colouring protocol", value: "m² sequential rounds for m edges, each with soundness error roughly 1 − 1/m (the paper, Section 6.2)" },
    { label: "Journal timeline", value: "Received 28 September 2006, accepted 18 June 2007, online 28 May 2009, pages 25–58 (SIAM page)" },
    { label: "Toy eight-qubit simulator, distance from real interaction", value: "About 10⁻¹⁶ with Watrous’s repair; 0.06 to 0.25 with naive restart (computed for this page)" },
  ],
  howToRead: [
    "Read the journal version rather than the 2005 preprint: it contains the general rewinding lemma and the 3-colouring analysis, while the preprint does not. Start with the introduction for the four reasons classical rewinding fails, then go straight to Section 4. The exact case (Section 4.1) is two pages of linear algebra, and Figure 3 lists the procedure in five lines. Figure 4 shows the two-dimensional picture in which the repair is a rotation by twice the angle θ = sin⁻¹(√p).",
    "Then read Section 5.1 on graph isomorphism, which applies the lemma with p = 1/2 and is the cleanest use. Section 3 holds the definitions; skim it first and return when needed. You need Dirac notation, projections, the trace and the idea of a quantum channel (the paper calls them admissible maps); the diamond norm is used only to state closeness of channels.",
    "Section 4.2 (Lemma 9) and Sections 5.2 and 6 are heavier. Read them if you want the QSZK = QSZK_HV proof or the 3-colouring result. Section 4.1.1, on the resemblance to Grover’s algorithm, is short and worth reading for the remark that the procedure gives up the quadratic speed-up because a simulator does not need it.",
  ],
  faq: [
    {
      q: "What is the quantum rewinding lemma in one sentence?",
      a: "If a simulation attempt on an unknown quantum input succeeds with a probability p that does not depend on that input, then after a failure you can undo the attempt with Q†, reflect about the fresh-ancilla subspace and redo it, and the new attempt succeeds with probability 4p(1 − p) while giving the same successful output.",
    },
    {
      q: "Why can’t a simulator just save the verifier’s quantum state and restore it?",
      a: "Saving means copying, and the no-cloning theorem rules out copying an unknown quantum state. The simulator also cannot measure the state to learn it without disturbing it, and the verifier’s auxiliary input may be entangled with an outside system, so any disturbance shows up in the final output.",
    },
    {
      q: "Does this mean every classical zero-knowledge proof is secure against quantum computers?",
      a: "No. The paper covers specific protocols whose simulators have a success probability independent of the verifier’s state. Ambainis, Rosmanis and Unruh later showed, relative to an oracle, classically secure proof systems that quantum attackers break. Each protocol still needs its own argument.",
    },
    {
      q: "Why does graph isomorphism work so neatly?",
      a: "The prover’s first message is a uniformly random relabelling of G₀ or G₁, and it has the same distribution in both cases because the graphs are isomorphic. The verifier therefore cannot tell which graph the simulator started from, its challenge matches the simulator’s guess with probability exactly 1/2, and with p = 1/2 one repair step always succeeds.",
    },
    {
      q: "Is this related to Grover’s algorithm?",
      a: "Yes, loosely. Both rotate a state inside a two-dimensional plane using reflections. Watrous notes the difference in Section 4.1.1: his procedure works on an unknown input state, which standard amplitude amplification does not consider, and it keeps the measurements, so it gives up the quadratic speed-up.",
    },
    {
      q: "What does QSZK = QSZK_HV mean?",
      a: "QSZK is the class of problems with quantum statistical zero-knowledge proofs against any efficient verifier; QSZK_HV only requires zero-knowledge against a verifier that follows the protocol. The paper shows the two classes are equal, the quantum analogue of the classical result SZK = SZK_HV.",
    },
    {
      q: "Can Watrous’s rewinding be used to extract a witness from a quantum prover?",
      a: "Not directly. It is oblivious: it discards the failed branch. Extraction needs answers to two different challenges from the same prover state. Unruh’s 2012 paper on quantum proofs of knowledge developed a different rewinding argument for that, using an extra protocol property called strict soundness.",
    },
    {
      q: "Has any of this been implemented?",
      a: "Not as such. The paper is a theoretical security proof. Its influence is on how later post-quantum protocols are proved secure, not on a specific device or product.",
    },
  ],
  relatedAlgorithms: ["quantum-amplitude-amplification", "grovers-algorithm", "quantum-walk-graph-isomorphism", "quantum-oblivious-transfer"],
  relatedHardware: [],
  relatedTerms: ["no-cloning-theorem", "measurement-collapse", "qma", "post-quantum-cryptography", "amplitude-amplification"],
  relatedIndustries: ["cybersecurity"],
  lessonLinks: [
    { slug: "no-cloning-theorem", title: "The No-Cloning Theorem" },
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
    { slug: "amplitude-amplification", title: "Amplitude Amplification" },
    { slug: "quantum-cryptography-lesson", title: "Quantum Cryptography" },
  ],
  relatedPapers: ["mahadev-classical-verification-2018", "aharonov-ta-shma-adiabatic-state-generation-2003", "brakerski-cryptographic-test-of-quantumness-2018", "ji-mip-star-equals-re-2020", "grover-database-search-1996"],
};
