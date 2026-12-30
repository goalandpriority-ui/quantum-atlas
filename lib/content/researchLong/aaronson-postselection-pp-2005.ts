import type { ResearchLong } from "../researchTypes";

export const aaronsonPostselectionPp2005Long: ResearchLong = {
  background: [
    "By 2004 the basic map of quantum complexity was drawn. BQP, the problems a quantum computer solves in polynomial time with error at most 1/3, was known to contain BPP, its classical randomized counterpart, and to sit inside PP. PP is the class of problems a randomized polynomial-time machine decides by being right with probability strictly above one half, where the margin may be as small as 2^(−poly(n)). Such a tiny margin cannot be detected by repeating the machine a reasonable number of times, so PP behaves less like a model of practical computing and more like a counting class: a typical PP-complete question, given in the paper, is whether at least half of all assignments satisfy a Boolean formula.",
    "PP had a famous awkward property. Its definition looks symmetric under complement, but whether it is closed under intersection, meaning that if two languages are in PP then so is the set of inputs in both, stayed open for years. The question goes back to Gill’s founding paper on probabilistic Turing machines, as Beigel, Reingold and Spielman note in their abstract. They settled it, proving that PP is closed under intersection and under a range of truth-table reductions, with techniques that also gave results about threshold circuits. Fortnow and Reingold then extended the closure to all polynomial-time truth-table reductions, using rational approximations of the sign function. Both proofs are real work, and Aaronson notes that Fortnow, Fenner and Kurtz had tried a strategy similar to his own around 1990 without completing it.",
    "Scott Aaronson, then at the Institute for Advanced Study in Princeton, came at the topic from physics. He wanted to understand why quantum mechanics has the form it does, unitary evolution and the |ψ|² rule, by asking what computational power nearby theories would have. Abrams and Lloyd had shown in 1998 that small nonlinearities in quantum evolution would let a quantum computer solve NP-complete and #P problems in polynomial time. Aaronson’s second motivation was a thought experiment he calls anthropic computing: arranging matters so that the only outcome you ever observe is the one where the computer succeeded. Both lead to the same mathematical device, postselection, which means conditioning on an event and discarding every run in which it did not happen, however rare the event. The question was what a quantum computer could do with this ability for free.",
  ],
  whatTheyDid: [
    "Definition 1 makes the idea precise. A language L is in PostBQP if a uniform family of polynomial-size quantum circuits, run on |0…0⟩ together with the input x, leaves a first qubit, the postselection flag, with nonzero probability of reading 1, and, conditioned on that flag, gives a second qubit that reads 1 with probability at least 2/3 when x is in L and at most 1/3 when it is not. No lower bound is put on the flag’s probability: 2^(−1000) is allowed. The paper notes at once that NP ⊆ PostBQP, by the guess-and-postselect argument, and BQP ⊆ PostBQP trivially.",
    "The upper bound, Proposition 2, shows PostBQP ⊆ PP. Aaronson uses Shi’s result that Hadamard and Toffoli gates are enough for universal quantum computation, so every final amplitude is a sum of exponentially many terms, each a fixed power of 1/√2 with a sign computable in polynomial time. A conditional probability is a ratio of sums of squared amplitudes, and deciding which of two such sums is larger is a comparison of signed counts, which a PP machine can do by putting positive and negative terms on opposite sides of a ledger. The paper also shows that postselecting in the middle of a computation adds nothing, and that the 1/3 error can be driven down exponentially by running many copies and postselecting on all of their flags.",
    "The lower bound, PP ⊆ PostBQP, is the heart of the paper. Take an efficiently computable Boolean function f on n bits with s satisfying inputs, and decide whether s < 2^(n−1) or s ≥ 2^(n−1). A Hadamard transform and one postselection, a step borrowed from Abrams and Lloyd, give a one-qubit state proportional to (2ⁿ − s)|0⟩ + s|1⟩. Aaronson then prepares α|0⟩|ψ⟩ + β|1⟩H|ψ⟩ and postselects the second qubit on |1⟩, leaving the first qubit in a state proportional to αs|0⟩ + β(2ⁿ − 2s)/√2 |1⟩. The sign of the second coefficient is exactly the answer: positive when s is below half, zero or negative otherwise. To read a sign that may be attached to an exponentially small number, he tries every ratio β/α = 2^i for integers i from −n to n and measures the overlap with |+⟩.",
    "The second half applies the theorem to modified physics: BQP_nu, where gates may be any invertible linear maps and the state is renormalized before measurement, and BQP_p, where an outcome’s probability is proportional to |amplitude|^p rather than |amplitude|².",
  ],
  results: [
    "Theorem 4 states PostBQP = PP. In the case s < 2^(n−1), the ratio (2ⁿ − 2s)/(√2 s) lies between about 2^(−n) and 2ⁿ, so some power of two brings the first qubit to within a fixed angle of |+⟩, with overlap at least (1 + √2)/√6 ≈ 0.986. In the case s ≥ 2^(n−1), the state never enters the quadrant containing |+⟩, so the overlap is at most 1/√2 ≈ 0.707 for every i. Repeating the procedure n times for each of the 2n + 1 values of i, n(2n + 1) runs in all, separates the cases with exponentially small error. A footnote observes that the first postselection is not really needed, since that outcome has constant probability; the essential postselection is the second.",
    "Proposition 3 shows that PostBQP is closed under union, intersection and complement, and under polynomially many nonadaptive classical queries. The proof is a few lines: amplify each computation until its error is below 1/(10p(n)) for p(n) queries, run all of them, postselect on every flag, and combine the answers; the union bound keeps the total error near 1/10. Since PostBQP = PP, the corollary is that PP is closed under intersection and under BQP truth-table reductions, which recovers Beigel–Reingold–Spielman and the Fortnow–Reingold generalisation. The paper also notes that the argument breaks for adaptive queries.",
    "Proposition 5 gives BQP_nu = PP. A single non-unitary one-qubit gate, diag(2^(−q(n)), 1), shrinks the amplitude of the unwanted branch so that renormalization performs the postselection. Theorem 6 gives PP ⊆ BQP_p ⊆ PSPACE for every constant p ≠ 2, with BQP_p = PP when p is 4, 6, 8 or any even integer above 2. The trick is to apply Hadamards to a block of fresh qubits on one branch only. Under the |ψ|² rule this changes nothing, but under the |ψ|^p rule it multiplies that branch’s weight by 2^(K(1 − p/2)) for K new qubits, so with p ≠ 2 a polynomial number of qubits can boost or suppress a branch by an exponential factor.",
    "The related-work section places the result among neighbouring classes: NQP, which Fenner and coauthors had shown equals coC₌P; QMA and QCMA, which lie in PP; and BPP_path, classical randomized computation with postselection, which lies between MA and PP.",
  ],
  limitations: [
    "Postselection is not a physical resource. If the flag reads 1 with probability 2^(−100), an honest experiment needs about 2^100 runs to see one success, so PostBQP says nothing about what a real quantum computer can do efficiently. For ordinary quantum computers only BQP ⊆ PP is known, and nobody expects BQP to contain PP, since PP contains NP. Popular summaries that say quantum computers can solve PP problems misread the theorem.",
    "The new proof of PP’s closure is short because the hard work is packed into the equality. The direction PostBQP ⊆ PP still needs the classical path-counting argument, and the closure properties of PostBQP are easy only because postselection is so powerful. Aaronson describes his proof as simpler, and it is shorter on the page, but it does not replace the threshold-circuit results that came with the original Beigel–Reingold–Spielman proof, which the quantum argument does not reproduce.",
    "The fantasy-physics results assume that the modified gates or the |ψ|^p rule are applied exactly. Aaronson’s footnote on Abrams and Lloyd raises the matching worry for nonlinear evolution, that such models may not tolerate noise. The results are an argument about why quantum mechanics takes its standard form, not evidence that nature is otherwise, and Theorem 6 leaves BQP_p unresolved for non-even values of p, where only the bounds PP ⊆ BQP_p ⊆ PSPACE are proved.",
    "Later sampling-hardness arguments built on the theorem need the classical sampler to reproduce every output probability within a small multiplicative factor. Real experiments are judged by total variation distance, and extending hardness to that setting needs extra conjectures that this paper does not address.",
  ],
  legacy: [
    "The paper’s influence came from an unexpected direction. In May 2010 Bremner, Jozsa and Shepherd showed that IQP circuits, built only from commuting gates, reach PP when postselection is allowed, and that a classical sampler for them with up to 41% multiplicative error would collapse the polynomial hierarchy to its third level. Six months later Aaronson and Arkhipov used PostBQP = PP, together with a postselected version of Knill, Laflamme and Milburn’s linear-optics construction, for the exact case of boson sampling, writing that this second proof was inspired by the independent work of Bremner, Jozsa and Shepherd.",
    "The same template spread to other weak models. Morimae, Fujii and Fitzsimons applied it in 2014 to the one-clean-qubit model DQC1, showing that measuring three or more output qubits cannot be classically simulated within multiplicative error below √2 unless the hierarchy collapses. Kuperberg used PostBQP = PP to show that value-dependent approximations of the Jones polynomial at non-lattice roots of unity are #P-hard. Lijie Chen’s 2016 paper used postselected query algorithms to give a new proof that P^NP is not contained in PP relative to an oracle.",
    "Random circuit sampling, the task behind Google’s 2019 experiment, is the best-known member of the family of sampling problems that these arguments opened up. Arute and coauthors reported sampling one 53-qubit circuit instance a million times in about 200 seconds and estimated about 10,000 years for the equivalent classical task on a state-of-the-art supercomputer, a figure that is the authors’ own benchmark estimate, not a proven bound. Hangleiter and Eisert’s 2023 review in Reviews of Modern Physics covers the complexity theory, verification, experiments and classical simulation of quantum random sampling, which it calls the leading proposal for demonstrating a quantum computational advantage.",
  ],
  keyNumbers: [
    { label: "Paper length", value: "8 pages, 34 references (arXiv full text)" },
    { label: "arXiv posting", value: "23 December 2004, single version" },
    { label: "Main theorem", value: "PostBQP = PP (Theorem 4)" },
    { label: "Ratios tried in the proof", value: "2n + 1 values β/α = 2^i, i from −n to n" },
    { label: "Overlap with |+⟩, minority case", value: "at least (1 + √2)/√6 ≈ 0.9856 for some i (paper; value computed for this page)" },
    { label: "Overlap with |+⟩, majority case", value: "at most 1/√2 ≈ 0.7071 for every i (paper)" },
    { label: "Runs used to decide", value: "n(2n + 1): 210 for n = 10 (computed for this page)" },
    { label: "Second postselection at n = 20, s = 2¹⁹ − 1", value: "about 1.1 × 10⁻¹¹ at the best ratio (computed for this page)" },
    { label: "Modified measurement rule", value: "PP ⊆ BQP_p ⊆ PSPACE for p ≠ 2; BQP_p = PP for p = 4, 6, 8, … (Theorem 6)" },
  ],
  howToRead: [
    "The paper is short and can be read in one sitting. Start with section 3: Definition 1, then Theorem 4, whose proof is about a page and is the part every later paper cites. Draw the first qubit’s state as a vector in the plane, with |+⟩ on the diagonal, and the quadrant argument becomes obvious. Then read Propositions 2 and 3; the second is where the closure corollary comes from.",
    "Notation to know: PP, BQP and the uniform circuit model; f for the Boolean function and s for the number of its satisfying inputs; H for the Hadamard gate; |+⟩ = (|0⟩ + |1⟩)/√2. Proposition 2 uses Shi’s Hadamard–Toffoli universality and a counting trick; if you have seen the proof that BQP ⊆ PP via signed path counts, it is the same idea applied to a ratio.",
    "Section 4 on fantasy quantum mechanics can be read separately. Theorem 6 is easiest to follow by checking the 2^(K(1 − p/2)) factor for one value of p, as done further down this page.",
  ],
  faq: [
    {
      q: "What does PostBQP = PP actually mean?",
      a: "That a polynomial-time quantum computer allowed to condition on any nonzero-probability measurement outcome decides exactly the problems in PP, the classical class where the right answer only has to be more likely than not, even by an exponentially small margin. Neither class is believed to be efficiently computable in practice.",
    },
    {
      q: "Can a real quantum computer postselect?",
      a: "Only by repetition. To condition on an outcome of probability p you need on average 1/p runs, which is exponential when p is exponentially small. In the proof of PP ⊆ PostBQP the essential postselection succeeds with probability around 10⁻¹¹ for a 20-bit borderline instance, by the calculation on this page.",
    },
    {
      q: "Does this mean quantum computers can solve PP-complete problems?",
      a: "No. The equality is about postselected quantum computers. For ordinary ones the known result is BQP ⊆ PP, and since PP contains NP, nobody expects BQP to contain PP.",
    },
    {
      q: "Why is PP closed under intersection, according to this paper?",
      a: "Because PostBQP clearly is: to decide whether x is in both L₁ and L₂, run both postselected computations, postselect on both flags, and accept only if both accept. Since PostBQP = PP, the same closure holds for PP. Beigel, Reingold and Spielman had proved it earlier by different, longer methods.",
    },
    {
      q: "What is the connection to quantum supremacy experiments?",
      a: "If a classical computer could sample a quantum circuit’s output exactly, it could also run the postselection argument, which would make classical postselected computation (BPP_path) equal to PP. That would collapse the polynomial hierarchy. Bremner, Jozsa and Shepherd, and Aaronson and Arkhipov, built the first hardness arguments for IQP and boson sampling this way.",
    },
    {
      q: "What are the “fantasy” versions of quantum mechanics in the paper?",
      a: "Linear but non-unitary evolution with renormalization, and a measurement rule where probability is |amplitude|^p for some p ≠ 2. Aaronson shows both would let a computer solve PP-complete problems, which he offers as one reason to expect quantum mechanics to be exactly unitary with the |ψ|² rule.",
    },
    {
      q: "How is PostBQP different from BPP_path?",
      a: "BPP_path, defined by Han, Hemaspaandra and Thierauf, is the classical analogue: a randomized machine that may postselect. The paper places it between MA and PP, and Aaronson and Arkhipov write it as PostBPP. It is believed to be much weaker than PP, and that gap is exactly what the later sampling-hardness arguments rely on.",
    },
  ],
  relatedAlgorithms: ["iqp-sampling", "boson-sampling", "quantum-supremacy-sampling", "jones-polynomial-approximation"],
  relatedHardware: ["google-sycamore"],
  relatedTerms: ["postbqp", "bqp", "bpp", "sampling-complexity", "born-rule"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
    { slug: "the-wavefunction-and-the-born-rule", title: "The Wavefunction and the Born Rule" },
    { slug: "quantum-advantage-vs-supremacy", title: "Quantum Advantage vs Quantum Supremacy" },
    { slug: "judging-quantum-advantage-claims", title: "Judging Quantum Advantage Claims" },
  ],
  relatedPapers: [
    "bremner-jozsa-shepherd-iqp-2011",
    "aaronson-arkhipov-boson-sampling-2011",
    "arute-quantum-supremacy-2019",
    "harrow-montanaro-quantum-computational-supremacy-2017",
    "kempe-kitaev-regev-local-hamiltonian-2006",
  ],
};
