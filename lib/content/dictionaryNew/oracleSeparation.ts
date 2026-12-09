import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const oracleSeparation: DictionaryTerm = {
  slug: "oracle-separation",
  term: "Oracle Separation",
  shortDefinition: "A proof that two complexity classes differ when both are given access to the same black-box function (an oracle). Since unconditional separations such as P ≠ NP or BPP ≠ BQP are out of reach, oracle separations are the main rigorous evidence that quantum computers are more powerful than classical ones; Raz and Tal's oracle putting BQP outside the polynomial hierarchy is the strongest such result.",
  category: "Complexity & Theory",
  definition: "Complexity classes are hard to separate. Nobody can prove P ≠ NP, and Watrous points out that proving BPP ≠ BQP would require ruling out collapses such as NC = PP or P = PSPACE that are themselves unproved. A relativised or oracle result changes the question: give every machine free access to the same black box A and ask whether class C with A can do something class D with A cannot. Aaronson suggests reading such results as lower bounds in the query model: an oracle A with C^A ⊄ D^A means there is a problem C-machines solve with superpolynomially fewer queries than D-machines. Quantum computing was built on such results. Bernstein–Vazirani and Simon gave oracles where quantum machines beat classical randomised ones, Simon's exponentially, and Shor's algorithm has a period-finding oracle algorithm at its core. In the other direction, Bennett, Bernstein, Brassard and Vazirani showed that relative to a random oracle NP is not in BQP. The longstanding question of an oracle placing BQP outside the polynomial hierarchy PH was resolved by Raz and Tal.",
  technicalDefinition: "For an oracle (language) A, C^A denotes class C with unit-cost queries to A; quantum classes query A coherently. Known results: (i) there is A with BQP^A ⊄ MA^A, hence BPP^A ⊊ BQP^A, since BPP ⊆ BQP relativises (listed in Watrous, arXiv:0804.3401); (ii) relative to a random oracle, with probability 1, NP ⊄ quantum time o(2^{n/2}) (Bennett et al., arXiv:quant-ph/9701001), so NP^A ⊄ BQP^A; (iii) there is an oracle relation problem in BQP but not PH (Aaronson, arXiv:0910.4698, Fourier Checking); (iv) Raz and Tal give A with BQP^A ⊄ PH^A, by exhibiting a distribution D that a quantum algorithm distinguishes from uniform with advantage Ω(1/log N) while every AC⁰ circuit has advantage at most polylog(N)/√N (as summarised by Wu, arXiv:2007.02431).",
  analogy: "Comparing two detectives by giving both the same locked filing cabinet and counting how many drawers each must open to solve a case. If one always needs exponentially fewer drawers, you have learned something real about their methods, even though in a real investigation the second detective might find a shortcut that does not involve drawers at all.",
  useCases: [
    "Giving rigorous evidence that quantum computers outperform classical ones, where unconditional proofs are unavailable",
    "Ruling out 'black-box' quantum algorithms for NP-complete problems",
    "Guiding which problems might give quantum advantage (period finding, Forrelation-type problems)",
    "Motivating circuit lower bounds: PH oracle separations are equivalent to AC⁰ circuit lower bounds",
  ],
  relatedTerms: [
    { slug: "query-complexity", term: "Query Complexity" },
    { slug: "quantum-oracle", term: "Quantum Oracle" },
    { slug: "bqp", term: "BQP" },
    { slug: "bpp", term: "BPP" },
    { slug: "np-complete", term: "NP-Complete" },
    { slug: "hidden-subgroup-problem", term: "Hidden Subgroup Problem" },
    { slug: "sampling-complexity", term: "Sampling Complexity" },
  ],
  misconceptions: [
    "An oracle separation does not prove the unrelativised separation. Aaronson notes that non-relativising results such as IP = PSPACE exist, so C ⊆ D can hold for other reasons.",
    "BQP^A ⊄ PH^A does not mean quantum computers solve problems beyond PH in the real world. It shows that no PH-style method can match them on that black-box problem.",
    "Oracle results do not all favour quantum computing. NP^A ⊄ BQP^A relative to a random oracle is an oracle result against brute-force quantum search for NP-complete problems.",
    "An oracle is not a physical device. It is a mathematical black box; in algorithms it stands for a subroutine whose internals the algorithm does not exploit.",
  ],
  comparison: [
    "Oracle separation vs unconditional separation: the first is proved for black-box access; the second (e.g. BPP ≠ BQP) would apply to all algorithms and is open.",
    "Oracle separation vs query lower bound: Aaronson describes them as the same thing seen at different scales; scaling down, a BQP vs PH oracle separation is a BQLOGTIME vs AC⁰ separation.",
    "Simon vs Raz–Tal: Simon separates BQP from BPP relative to an oracle; Raz–Tal separate BQP from the entire polynomial hierarchy.",
    "Relation vs decision problems: Aaronson's 2009 result separated BQP from PH for a relation problem (many valid outputs); Raz–Tal achieved it for a decision problem.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Meaning", value: "C^A ⊄ D^A: a problem C-machines solve with superpolynomially fewer queries to A" },
    { label: "Quantum beats randomised", value: "Oracle A with BQP^A ⊄ MA^A, so BPP^A ⊊ BQP^A" },
    { label: "Quantum vs NP", value: "Random oracle: NP ⊄ quantum time o(2^{n/2}) (BBBV, 1997)" },
    { label: "BQP vs PH", value: "Raz and Tal: oracle with BQP^A ⊄ PH^A" },
    { label: "Why it is hard to do better", value: "BPP ≠ BQP unprovable while NC = PP or P = PSPACE remain open (Watrous)" },
  ],
  article: [
    {
      h: "What an oracle result says",
      p: [
        "Watrous explains that separations between quantum classes are hard for the same reasons classical ones are, and that one cannot hope to prove BPP ≠ BQP while major collapses like NC = PP or P = PSPACE are not disproved. Relativised separations are possible: give all machines a cleverly chosen oracle and prove one class can do something the other cannot. His survey lists several, including an oracle relative to which BQP is not in MA, so quantum polynomial time strictly contains classical randomised polynomial time relative to that oracle, and an oracle relative to which NP is not in BQP.",
        "Aaronson's 'In Defense of Oracles' gives the cleanest reading: an oracle separation C^A ⊄ D^A means a problem C machines can solve with superpolynomially fewer queries than D machines. C has 'cleared the first possible obstacle' to being more powerful than D. He adds that oracle results played a decisive role in quantum computing: the first evidence for quantum power came from Bernstein–Vazirani and Simon, and Shor's algorithm contains a period-finding oracle algorithm at its core.",
      ],
    },
    {
      h: "BQP and the polynomial hierarchy",
      p: [
        "The polynomial hierarchy PH stacks NP, NP with an NP oracle, and so on (Aaronson writes PH = NP ∪ NP^NP ∪ …). Whether BQP lies inside PH was open from the early days of quantum computing. Aaronson's 2009 paper proved an oracle separation for relation problems through Fourier Checking, and showed that a decision-problem separation would follow from a conjecture he called the Generalized Linial–Nisan Conjecture. Proving query lower bounds against PH is essentially equivalent to proving size lower bounds against AC⁰ circuits, constant-depth circuits of unbounded fan-in AND and OR gates.",
        "Raz and Tal settled the decision version. As summarised by Wu, it suffices to find a distribution D over N-bit strings such that every AC⁰ circuit's acceptance probability differs between D and uniform by at most polylog(N)/√N, while some quantum algorithm achieves a difference of Ω(1/log N). Raz and Tal used a truncated Gaussian distribution; Wu describes a simplified proof using Brownian motion.",
      ],
      formula: ["|E[f(D)] − E[f(U_N)]| ≤ polylog(N)/√N  for all AC⁰ f", "|E[Q(D)] − E[Q(U_N)]| ≥ Ω(1/log N)  for some quantum Q"],
    },
    {
      h: "Oracle results against quantum computers",
      p: [
        "Bennett, Bernstein, Brassard and Vazirani proved that relative to an oracle chosen uniformly at random, NP cannot be solved by a quantum Turing machine in time o(2^{n/2}), and relative to a random permutation oracle NP ∩ coNP cannot be solved in time o(2^{n/3}). Grover's algorithm shows the first bound is tight. Aaronson interprets this as saying there is no brute-force quantum algorithm for NP-complete problems, just as there is no brute-force classical one: any efficient algorithm would have to exploit the structure of the problem.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Simon's separation at n = 40",
      setup: "Simon's problem on n-bit strings: classical algorithms need on the order of √(2ⁿ) queries (birthday argument, as in Childs and van Dam), quantum needs O(n). Compare at n = 40 and n = 100.",
      steps: [
        "n = 40: √(2⁴⁰) = 2²⁰ ≈ 1.05 × 10⁶ classical queries vs a few tens quantum.",
        "n = 100: 2⁵⁰ ≈ 1.1 × 10¹⁵ classical vs a few hundred quantum.",
        "The gap grows exponentially in n, which is what makes it an oracle separation of BQP from BPP.",
      ],
      result: "Exponential query separation for a promise problem. QuantumAtlas arithmetic; the exact quantum count depends on the success probability wanted (see the hidden subgroup entry).",
    },
    {
      title: "The Raz–Tal gap at N = 2²⁰",
      setup: "Ignoring constants and polylog factors (illustrative), compare the AC⁰ advantage bound ~1/√N with the quantum advantage ~1/log N for N = 2²⁰.",
      steps: [
        "√N = 1,024, so AC⁰ advantage ≲ 1/1,024 ≈ 0.001 (times polylog factors).",
        "log₂N = 20, so quantum advantage ≳ 1/20 = 0.05.",
        "To detect an advantage ε reliably needs about 1/ε² samples: ~400 for the quantum algorithm vs ~10⁶ for AC⁰ (before polylog factors).",
      ],
      result: "The quantum distinguisher wins by a factor growing like √N/log N; the toy numbers only illustrate the scaling. QuantumAtlas calculation.",
    },
    {
      title: "BBBV in numbers",
      setup: "For an NP search over n = 100 bits relative to a random oracle, compare the BBBV lower bound scale with classical brute force.",
      steps: [
        "Quantum lower bound scale: 2⁵⁰ ≈ 1.1 × 10¹⁵ queries (Grover achieves about (π/4)·2⁵⁰ = 8.8 × 10¹⁴).",
        "Classical: 2¹⁰⁰ ≈ 1.3 × 10³⁰.",
        "Both are exponential; the quantum computer only halves the exponent.",
      ],
      result: "Relative to a random oracle, quantum computers do not make NP easy. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "What does C^A ⊄ D^A mean in query terms?", a: "There is a problem C-machines with oracle A can solve using superpolynomially fewer queries than any D-machine." },
    { q: "Why does BQP^A ⊄ MA^A imply BPP^A ⊊ BQP^A?", a: "BPP ⊆ MA (Arthur can ignore Merlin's message) relative to every oracle, so BQP^A ⊄ MA^A gives BQP^A ⊄ BPP^A; with BPP^A ⊆ BQP^A the containment is strict." },
    { q: "What did Raz and Tal prove?", a: "There is an oracle A with BQP^A ⊄ PH^A." },
    { q: "Give an example of a non-relativising result mentioned by Aaronson.", a: "IP = PSPACE." },
    { q: "What does the BBBV random-oracle result say about NP?", a: "Relative to a random oracle, NP needs quantum time Ω(2^{n/2}); Grover matches it." },
  ],
  tryIt: [
    { label: "Grover's Algorithm Builder", href: "/grovers-builder" },
    { label: "Shor's Algorithm Lab", href: "/shors-algorithm-lab" },
  ],
  sources: [
    { label: "J. Watrous, “Quantum Computational Complexity”, arXiv:0804.3401", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the NC = PP / P = PSPACE remark and the list of oracle results including BQP^A ⊄ MA^A and NP^A ⊄ BQP^A.", href: "https://arxiv.org/abs/0804.3401" },
    { label: "S. Aaronson, “BQP and the Polynomial Hierarchy”, arXiv:0910.4698", note: "arXiv abstract page and PDF opened 9 December 2026. Source of 'In Defense of Oracles', the relation-problem separation, Fourier Checking, the Generalized Linial–Nisan Conjecture and the PH–AC⁰ link.", href: "https://arxiv.org/abs/0910.4698" },
    { label: "C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, “Strengths and Weaknesses of Quantum Computing”, arXiv:quant-ph/9701001", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the random-oracle and permutation-oracle bounds.", href: "https://arxiv.org/abs/quant-ph/9701001" },
    { label: "X. Wu, “A stochastic calculus approach to the oracle separation of BQP and PH”, arXiv:2007.02431", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the summary of Raz and Tal's result and its AC⁰ formulation. Raz and Tal's own paper (ECCC) was not reachable from our network, so it is described here as summarised by Wu.", href: "https://arxiv.org/abs/2007.02431" },
    { label: "S. Aaronson, “NP-complete Problems and Physical Reality”, arXiv:quant-ph/0502072", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the 'no brute-force quantum algorithm' interpretation.", href: "https://arxiv.org/abs/quant-ph/0502072" },
    { label: "QuantumAtlas calculation", note: "Query and sample counts computed on 9 December 2026; constants and polylog factors are ignored where stated." },
  ],
};
