import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const bqp: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Definition",
      p: [
        "BQP (bounded-error quantum polynomial time) is the class of yes/no problems that a quantum computer can solve in polynomial time with a probability of being right of at least 2/3 on every input. More precisely, there must be a classical procedure that, given the input size n, writes down a quantum circuit of size polynomial in n, and that circuit's measured answer must be correct with probability at least 2/3. It was defined by Bernstein and Vazirani in 1993.",
        "The 2/3 is arbitrary. Any constant above ½ gives the same class, because repeating the circuit and taking a majority vote drives the error down exponentially fast in the number of repetitions.",
      ],
    },
    {
      h: "Where it sits",
      p: [
        "What is known for certain: P ⊆ BPP ⊆ BQP ⊆ PP ⊆ PSPACE. A quantum computer can do anything a classical randomised computer can, and a classical computer can simulate a quantum one with polynomial memory (but possibly exponential time). None of these inclusions is known to be strict, because proving BQP ≠ BPP would imply P ≠ PSPACE, which is itself unproven.",
      ],
      table: {
        head: ["Problem", "Known to be in BQP?", "Believed classically hard?"],
        rows: [
          ["Factoring, discrete logarithms", "Yes (Shor)", "Yes, no efficient classical algorithm known"],
          ["Simulating local quantum dynamics", "Yes", "Yes in general"],
          ["Unstructured search", "Only a quadratic speedup (Grover)", "Not a BQP-vs-P question"],
          ["NP-complete problems (e.g. 3-SAT)", "Not believed to be", "Yes"],
          ["Linear programming, sorting", "Yes (already in P)", "No"],
        ],
      },
    },
    {
      h: "Common misconceptions",
      list: [
        "'Quantum computers solve NP-complete problems efficiently.' There is no evidence for this; most researchers believe NP is not contained in BQP. Grover gives only a square-root speedup for brute-force search.",
        "'BQP is just faster P.' It contains problems such as factoring that are not known to be in P, but there is no proof that BQP is larger than P or BPP.",
        "'Sampling advantage experiments show BQP ≠ BPP.' Random circuit sampling is a sampling task, not a decision problem, and its hardness rests on complexity conjectures rather than proofs.",
      ],
    },
    {
      h: "Evidence from oracles",
      p: [
        "There is strong evidence relative to oracles: Raz and Tal (2018) gave an oracle relative to which BQP is not contained in the polynomial hierarchy. Oracle results show what proof techniques cannot do; they are not proofs about the real world.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Majority vote shrinks the error",
      setup: "A circuit is correct with probability 2/3. Run it n times and take the majority. Find the error for n = 1, 11, 31, 101.",
      steps: [
        "n = 1: 0.333",
        "n = 11: 0.122",
        "n = 31: 0.027",
        "n = 101: 0.00027",
      ],
      result: "The error falls exponentially with n, so the 2/3 threshold is a convention, not a limit.",
    },
    {
      title: "Polynomial versus exponential",
      setup: "Compare a quantum algorithm with n³ gates to a classical one with 2^(n/3) steps, for n = 30 and n = 300.",
      steps: [
        "n = 30: 27,000 versus 1,024",
        "n = 300: 2.7 × 10⁷ versus 2¹⁰⁰ ≈ 1.3 × 10³⁰",
      ],
      result: "At small sizes the 'slower-growing' algorithm can lose. Complexity classes describe growth, not performance at a particular size.",
    },
  ],
  practice: [
    { q: "Is factoring known to be in BQP?", a: "Yes, by Shor's algorithm." },
    { q: "Is factoring known to be outside P?", a: "No. No proof exists either way." },
    { q: "Why can the success threshold be any constant above ½?", a: "Repetition with majority voting reduces the error exponentially." },
    { q: "Does BQP contain NP?", a: "Unknown, but widely believed not to." },
    { q: "What is the best known upper bound on BQP among standard classes listed here?", a: "BQP ⊆ PP (and hence PSPACE)." },
  ],
  tryIt: [
    { label: "Shor's Algorithm Lab: a problem in BQP not known to be in P", href: "/shors-algorithm-lab" },
    { label: "Random Circuit Sampling Lab: why sampling claims are different", href: "/random-circuit-sampling-lab" },
    { label: "Dictionary: quantum speedup", href: "/dictionary/quantum-speedup" },
    { label: "Algorithm: Shor's algorithm", href: "/algorithms/shors-algorithm" },
  ],
  sources: [
    { label: "J. Watrous, “Quantum computational complexity”, arXiv:0804.3401 (2008)", note: "Opened 12 Dec 2026. Section IV.1 defines BQP by circuits that accept yes-instances with probability at least 2/3 and no-instances with probability at most 1/3; Section IV.3 shows BPP ⊆ BQP; Section IV.5 gives BQP ⊆ PP, first proved by Adleman, DeMarrais and Huang and also argued by Fortnow and Rogers.", href: "https://arxiv.org/abs/0804.3401" },
    { label: "E. Bernstein and U. Vazirani, “Quantum complexity theory”, SIAM Journal on Computing 26(5), 1411–1473 (1997), record on ResearchGate", note: "Opened 12 Dec 2026. Studies quantum computation from a complexity-theory viewpoint, builds an efficient universal quantum Turing machine, and gives the first formal evidence that quantum Turing machines violate the modern Church–Turing thesis.", href: "https://www.researchgate.net/publication/2441438_Quantum_Complexity_Theory" },
    { label: "R. Raz and A. Tal, “Oracle separation of BQP and PH”, ECCC report TR18-107 (2018)", note: "Opened 12 Dec 2026. Constructs an oracle relative to which BQP is not contained in the polynomial hierarchy PH.", href: "https://eccc.weizmann.ac.il/report/2018/107/" },
    { label: "S. Aaronson, “BQP and the polynomial hierarchy”, arXiv:0910.4698 (2009)", note: "Opened 12 Dec 2026. Gives an oracle relation problem in BQP but not in PH, and shows that an oracle decision problem separating them would follow from a generalized Linial–Nisan conjecture.", href: "https://arxiv.org/abs/0910.4698" },
    { label: "QuantumAtlas worked-example check", note: "Binomial error probabilities recomputed in Python on 8 December 2026." },
  ],
};
