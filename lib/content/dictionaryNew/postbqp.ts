import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const postbqp: DictionaryTerm = {
  slug: "postbqp",
  term: "PostBQP",
  shortDefinition: "The class of problems a polynomial-time quantum computer could solve if it were allowed to postselect: to throw away every run in which a chosen measurement did not give a chosen outcome, however unlikely that outcome is. Aaronson proved in 2004 that PostBQP equals the classical class PP, and that equality is the engine behind the hardness arguments for quantum sampling experiments.",
  category: "Complexity & Theory",
  definition: "Postselection means keeping only the runs of an experiment where some event happened and discarding the rest. In a lab this is often reasonable: if a photon detector should click and did not, you drop that shot. As a computational resource it becomes extravagant when the kept event is exponentially rare, because you would have to run the experiment an exponential number of times to see it once. Aaronson defined PostBQP as the problems solvable in polynomial time by a quantum computer that may condition on such an event, provided it has nonzero probability, and proved that PostBQP equals PP, the class of problems where a probabilistic machine only needs to be right with probability strictly more than one half. The result was used in two very different directions. First, it gave a short quantum proof that PP is closed under intersection, a classical theorem that had taken years to prove. Second, because postselected classical computation is much weaker than PP, it underpins the argument that classical computers cannot exactly or near-exactly sample from the outputs of some simple quantum circuits.",
  technicalDefinition: "Aaronson (arXiv:quant-ph/0412187, Definition 1): L ∈ PostBQP iff there is a uniform family of polynomial-size quantum circuits {C_n} such that after C_n acts on |0⋯0⟩|x⟩ the first qubit is |1⟩ with nonzero probability, and conditioned on that, the second qubit is |1⟩ with probability ≥ 2/3 if x ∈ L and ≤ 1/3 if x ∉ L. Main theorem: PostBQP = PP. PostBQP is trivially closed under union, intersection and complement, giving Beigel–Reingold–Spielman's theorem that PP is closed under intersection. Bremner, Jozsa and Shepherd (arXiv:1005.1407) show post-IQP = PostBQP = PP and that weak classical simulation of IQP circuits within multiplicative error c < √2 would give post-BPP = PP and collapse the polynomial hierarchy to its third level.",
  analogy: "A lottery where you are allowed to rewind time whenever your ticket loses. With unlimited rewinds you always win, but the number of rewinds can be astronomical. PostBQP measures what you could compute with such rewinds on a quantum computer; the answer, PP, is a class far larger than anything thought efficiently achievable.",
  useCases: [
    "Proving hardness of classical simulation for quantum sampling tasks (IQP circuits, boson sampling, random circuits)",
    "Giving short quantum proofs of classical complexity results, such as PP being closed under intersection",
    "Explaining why modifying quantum mechanics (nonlinear evolution, a different measurement rule) would give implausible computing power",
    "Placing QMA and related classes, all of which lie inside PP and hence inside PostBQP",
  ],
  relatedTerms: [
    { slug: "bqp", term: "BQP" },
    { slug: "bpp", term: "BPP" },
    { slug: "qma", term: "QMA" },
    { slug: "sampling-complexity", term: "Sampling Complexity" },
    { slug: "random-circuit-sampling", term: "Random Circuit Sampling" },
    { slug: "born-rule", term: "Born Rule" },
    { slug: "quantum-supremacy", term: "Quantum Supremacy" },
  ],
  misconceptions: [
    "Postselection is not an efficient physical operation. If the accepted outcome has probability 2⁻ⁿ, you need about 2ⁿ runs to see it once.",
    "PostBQP is not a proposal for a real computer. Its value is as a proof tool: it converts statements about sampling into statements about well-studied classical classes.",
    "PP is not 'probabilistic polynomial time' in the practical sense. It allows success probability exponentially close to 1/2, so majority voting would need exponentially many repetitions (see the worked example).",
    "PostBQP = PP does not mean quantum computers solve PP problems. It is about postselected computation; for ordinary quantum computers only the containment BQP ⊆ PP is known (Watrous's survey).",
  ],
  comparison: [
    "PostBQP vs BQP: BQP has no postselection; BQP ⊆ PostBQP = PP.",
    "PostBQP vs post-BPP (BPP_path): postselected classical computation lies in the third level of the polynomial hierarchy, as cited by Bremner et al., while PostBQP = PP contains the whole hierarchy under Turing reductions (Toda's theorem, as cited there).",
    "PostBQP vs NQP: NQP asks only for nonzero acceptance probability on yes-instances; Fenner et al. showed NQP = coC₌P (as cited by Aaronson).",
    "Post-IQP vs PostBQP: Bremner, Jozsa and Shepherd show that even commuting (IQP) circuits with postselection reach PP.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Defined by", value: "S. Aaronson, arXiv:quant-ph/0412187 (2004)" },
    { label: "Main theorem", value: "PostBQP = PP" },
    { label: "Classical corollary", value: "PP is closed under intersection (Beigel–Reingold–Spielman), with a short proof" },
    { label: "IQP version", value: "post-IQP = PP (Bremner, Jozsa, Shepherd, arXiv:1005.1407)" },
    { label: "Sampling consequence", value: "Classical IQP sampling within multiplicative error < √2 would collapse PH to its third level" },
  ],
  article: [
    {
      h: "Definition and the main theorem",
      p: [
        "Aaronson's definition uses two designated output qubits. The first is the postselection flag, which must have a nonzero probability of reading 1. The second is the answer, which, conditioned on the flag reading 1, must be right with probability at least 2/3. His introduction gives a classical illustration: to find a satisfying assignment of a Boolean formula, set the variables at random and postselect on the formula being true. Provided a satisfying assignment exists, this always works, however rare such assignments are.",
        "The main result is that PostBQP equals PP, the class of problems decided by a probabilistic polynomial-time machine that accepts with probability at least 1/2 exactly when the answer is yes. A PP-complete example from the paper: given a Boolean formula, decide whether a majority of assignments satisfy it. The direction PostBQP ⊆ PP follows by writing amplitudes as sums of exponentially many contributions and comparing them with a PP machine; PP ⊆ PostBQP uses postselection to amplify an exponentially small bias.",
      ],
      formula: ["Pr[flag = 1] > 0", "Pr[answer = 1 | flag = 1] ≥ 2/3 (x ∈ L),  ≤ 1/3 (x ∉ L)", "PostBQP = PP"],
    },
    {
      h: "Two uses of the theorem",
      p: [
        "Closure properties are easy for PostBQP: to compute the AND of two PostBQP answers, run both computations and postselect on both flags. So PostBQP is closed under intersection, union and complement. Since it equals PP, PP is closed under intersection, the Beigel–Reingold–Spielman theorem, and Aaronson also recovers a generalisation due to Fortnow and Reingold. He presents this as an example of quantum computing giving new and simpler proofs of classical results.",
        "Aaronson also argues that several 'fantasy' changes to quantum mechanics, such as replacing the |ψ|² measurement rule by |ψ|^p with p ≠ 2 or allowing linear but non-unitary evolution, would let one simulate postselection and solve PP-complete problems efficiently. He suggests this helps explain why quantum mechanics is unitary and uses the |ψ|² rule.",
      ],
    },
    {
      h: "From PostBQP to sampling hardness",
      p: [
        "Bremner, Jozsa and Shepherd turned the theorem into evidence that classical computers cannot sample from simple quantum circuits. They considered IQP circuits, built only from commuting gates, and showed that even with these, post-IQP = PostBQP = PP. If a classical algorithm could sample from every IQP circuit's output distribution with each probability correct up to a multiplicative factor c with 1 ≤ c < √2, then the same postselection argument would run on the classical sampler, giving post-BPP = PP. Because post-BPP sits inside the third level of the polynomial hierarchy and, by Toda's theorem as they cite it, PH ⊆ P^PP, the hierarchy would collapse to its third level, which is regarded as almost as implausible as P = NP.",
        "This template, postselected hardness plus a collapse argument, was reused for boson sampling by Aaronson and Arkhipov and for random circuit sampling. The weak point is the multiplicative-error requirement: real devices and real simulators have additive (total variation) errors, and extending hardness to that setting needs extra conjectures.",
      ],
      formula: ["(1/c)·p(x) ≤ q(x) ≤ c·p(x),   1 ≤ c < √2"],
    },
  ],
  workedExamples: [
    {
      title: "The cost of postselecting",
      setup: "A 40-variable formula has exactly one satisfying assignment. Use 'guess at random and postselect on success'. How many runs are needed on average?",
      steps: [
        "Success probability per run: 2⁻⁴⁰ = 9.1 × 10⁻¹³.",
        "Expected runs until the first success: 2⁴⁰ = 1.1 × 10¹².",
        "Postselection hides this cost by conditioning on success, which is why PostBQP is a theoretical tool, not a physical model.",
      ],
      result: "Postselection on a 2⁻⁴⁰ event is equivalent to a trillion repetitions. QuantumAtlas arithmetic.",
    },
    {
      title: "Why PP cannot be amplified like BPP",
      setup: "A PP machine accepts yes-instances with probability 1/2 + 2⁻ⁿ. Using the Hoeffding bound, how many repetitions are needed to decide with error 1%?",
      steps: [
        "Needed repetitions ≈ ln(2/δ)/(2ε²) with ε = 2⁻ⁿ and δ = 0.01.",
        "n = 10: ln(200)/(2 × 2⁻²⁰) = 2.8 × 10⁶ repetitions.",
        "n = 20: 2.9 × 10¹² repetitions.",
        "Each extra bit of n multiplies the work by four.",
      ],
      result: "With exponentially small bias, majority voting needs exponentially many runs. Postselection is what lets PostBQP bridge that gap. QuantumAtlas calculation.",
    },
    {
      title: "What multiplicative error c < √2 allows",
      setup: "An ideal IQP circuit gives an outcome probability p = 10⁻⁶. What range of q must a classical sampler give to satisfy Bremner et al.'s condition at the limit c = √2?",
      steps: [
        "Lower limit p/√2 = 7.07 × 10⁻⁷; upper limit √2·p = 1.414 × 10⁻⁶.",
        "So each probability may be off by up to about 41% (√2 − 1 = 0.414) upward or 29% downward.",
        "This must hold for every outcome, including tiny ones, which is a much stronger demand than small total variation distance.",
      ],
      result: "The '41% multiplicative error' in the abstract is this √2 factor. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "State Aaronson's main theorem about PostBQP.", a: "PostBQP = PP." },
    { q: "Why is PostBQP closed under intersection?", a: "Run both postselected computations and postselect on both flags succeeding; accept only if both accept." },
    { q: "What would follow if IQP circuits could be classically sampled within multiplicative error c < √2?", a: "post-BPP = PP, and the polynomial hierarchy would collapse to its third level." },
    { q: "If a postselection event has probability 2⁻³⁰, about how many runs are needed to observe it once?", a: "About 2³⁰ ≈ 1.07 × 10⁹." },
    { q: "Name one modification of quantum mechanics that Aaronson shows would allow solving PP-complete problems.", a: "Changing the measurement rule to |ψ|^p with p ≠ 2, or allowing linear non-unitary evolution." },
  ],
  tryIt: [
    { label: "Random Circuit Sampling Lab", href: "/random-circuit-sampling-lab" },
    { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
  ],
  sources: [
    { label: "S. Aaronson, “Quantum Computing, Postselection, and Probabilistic Polynomial-Time”, arXiv:quant-ph/0412187", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the definition, PostBQP = PP, closure properties, the Beigel–Reingold–Spielman and Fortnow–Reingold corollaries, the modified-quantum-mechanics consequences, and the NQP and BPP_path remarks.", href: "https://arxiv.org/abs/quant-ph/0412187" },
    { label: "M. J. Bremner, R. Jozsa, D. J. Shepherd, “Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy”, arXiv:1005.1407", note: "arXiv abstract page and PDF opened 9 December 2026. Source of post-IQP = PP, the multiplicative-error definition and the c < √2 collapse theorem, post-BPP ⊆ Δ₃ and the Toda citation.", href: "https://arxiv.org/abs/1005.1407" },
    { label: "J. Watrous, “Quantum Computational Complexity”, arXiv:0804.3401", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the containment BQP ⊆ PP.", href: "https://arxiv.org/abs/0804.3401" },
    { label: "QuantumAtlas calculation", note: "Postselection costs, Hoeffding repetition counts and multiplicative windows computed on 9 December 2026; parameters are illustrative." },
  ],
};
