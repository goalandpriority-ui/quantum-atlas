import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const npComplete: DictionaryTerm = {
  slug: "np-complete",
  term: "NP-Complete",
  shortDefinition: "A problem is NP-complete if it is in NP (a proposed solution can be checked quickly) and every other NP problem can be translated into it by a fast reduction. 3SAT is the standard example. No efficient classical or quantum algorithm is known for any NP-complete problem, and quantum computers are not expected to solve them in polynomial time.",
  category: "Complexity & Theory",
  definition: "NP is the class of yes/no problems where a 'yes' answer comes with a short certificate that a fast deterministic program can check. Deciding whether a Boolean formula has a satisfying assignment is in NP: if someone hands you the assignment, you check every clause in a moment. A problem is NP-hard if every NP problem can be converted into it by a polynomial-time translation (a Karp reduction), and NP-complete if it is both NP-hard and in NP. NP-complete problems are therefore the hardest problems in NP: a fast algorithm for any one of them would give a fast algorithm for all of NP, which would mean P = NP. Popular accounts sometimes say a quantum computer could try all 2ⁿ candidate answers at once and so solve NP-complete problems. Bennett, Bernstein, Brassard and Vazirani showed in 1997 that this does not work for brute-force search: relative to a random oracle, NP problems need about 2^(n/2) quantum steps, and Grover's algorithm achieves exactly that. So a quantum computer gives at most a square-root speedup for unstructured search, not an exponential one.",
  technicalDefinition: "Following Watrous (arXiv:0804.3401), a promise problem A = (A_yes, A_no) is in NP iff there is a polynomial-bounded p and a polynomial-time deterministic Turing machine M such that for every x ∈ A_yes some y ∈ Σ^p(|x|) makes M accept (x, y), and for every x ∈ A_no M rejects (x, y) for all y. A is NP-hard if every B ∈ NP Karp-reduces to A (there is a polynomial-time f with x ∈ B_yes ⇒ f(x) ∈ A_yes and x ∈ B_no ⇒ f(x) ∈ A_no), and NP-complete if additionally A ∈ NP. Bennett et al. (arXiv:quant-ph/9701001) prove that relative to a uniformly random oracle, with probability 1, NP is not contained in quantum time o(2^(n/2)); Grover's algorithm shows this is tight.",
  analogy: "A jigsaw puzzle: checking a finished puzzle takes seconds, but assembling it from scratch can take hours. NP-complete problems are the puzzles that every other quickly-checkable puzzle can be redrawn as. A quantum computer is like a helper who can test pieces somewhat faster, but cannot see the finished picture without doing most of the work.",
  useCases: [
    "Recognising that a problem proved NP-complete is unlikely to have a fast exact algorithm, classical or quantum",
    "Evaluating claims that a quantum device 'solves NP-complete problems'",
    "Setting realistic expectations for Grover-based speedups: square-root, not exponential",
    "Framing heuristic quantum methods such as quantum annealing or QAOA as heuristics, not guaranteed polynomial-time solvers",
  ],
  relatedTerms: [
    { slug: "bqp", term: "BQP" },
    { slug: "bpp", term: "BPP" },
    { slug: "grovers-algorithm", term: "Grover's Algorithm" },
    { slug: "quantum-oracle", term: "Quantum Oracle" },
    { slug: "qma", term: "QMA" },
    { slug: "oracle-separation", term: "Oracle Separation" },
    { slug: "quantum-annealing", term: "Quantum Annealing" },
  ],
  misconceptions: [
    "Quantum computers do not try all answers and pick the right one. A measurement returns one candidate with probability set by its amplitude; Aaronson stresses that the challenge is arranging for the right answers to have large amplitudes.",
    "Shor's algorithm does not solve an NP-complete problem. Factoring is in NP but is not known to be NP-complete.",
    "Grover's square-root speedup does not make NP-complete problems easy. A 100-variable search still needs about 10¹⁵ quantum steps instead of 10³⁰.",
    "'NP' does not mean 'not polynomial'. It means nondeterministic polynomial time: problems whose yes-answers can be verified in polynomial time.",
  ],
  comparison: [
    "NP vs P: P problems can be solved quickly; NP problems can be verified quickly. Whether P = NP is open; Aaronson notes the standard opinion is P ≠ NP.",
    "NP-complete vs NP-hard: NP-hard problems need not be in NP (they may be harder still); NP-complete problems are NP-hard and in NP.",
    "NP vs QMA: QMA replaces the classical certificate with a quantum state and the checker with a quantum circuit that may err; the local Hamiltonian problem is QMA-complete, a quantum analogue of MAX-k-SAT.",
    "NP vs BQP: neither is known to contain the other. Relative to a random oracle NP ⊄ BQP (Bennett et al.).",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Defining property", value: "In NP, and every NP problem Karp-reduces to it" },
    { label: "Standard example", value: "3SAT: is there an assignment satisfying every 3-literal clause?" },
    { label: "Quantum black-box limit", value: "Relative to a random oracle, NP needs time Ω(2^(n/2)) on a quantum computer (Bennett et al., 1997)" },
    { label: "Matching algorithm", value: "Grover's search achieves O(2^(n/2)) relative to any oracle" },
    { label: "Open question", value: "Whether NP ⊆ BQP; widely believed false, not proved" },
  ],
  article: [
    {
      h: "Certificates, reductions and completeness",
      p: [
        "Watrous's survey defines NP through a verifier: a polynomial-time deterministic machine M that, given the input x and a candidate proof y of polynomial length, accepts if and only if y is a valid proof. Yes-instances have at least one proof that M accepts; no-instances have none. This is equivalent to the older definition using nondeterministic Turing machines, and it is the version that generalises naturally to quantum proofs.",
        "Completeness needs a notion of translation. A Karp reduction (polynomial-time many-to-one reduction) from B to A is a fast function f that maps yes-instances of B to yes-instances of A and no-instances to no-instances. If every NP problem reduces to A, then an efficient algorithm for A would solve everything in NP; if A is also in NP, it is NP-complete. 3SAT is the standard example used throughout Aaronson's survey, which also cites Garey, Graham and Johnson's result that finding a minimum Steiner tree is NP-hard.",
      ],
      formula: ["x ∈ A_yes ⇒ ∃ y, |y| ≤ p(|x|): M(x, y) accepts", "x ∈ A_no ⇒ ∀ y: M(x, y) rejects"],
    },
    {
      h: "What quantum computers can and cannot do here",
      p: [
        "Aaronson's survey 'NP-complete Problems and Physical Reality' points out that the exponential size of a quantum state does not translate into exponential parallel search, because measuring returns only one candidate. Shor showed how to arrange interference for factoring, but for NP-complete problems nobody knows how, and it is not even known whether NP ⊆ BQP would imply some unlikely classical collapse.",
        "What is known is a black-box limit. Bennett, Bernstein, Brassard and Vazirani proved that relative to an oracle chosen uniformly at random, NP cannot be solved by a quantum Turing machine in time o(2^(n/2)). Grover's algorithm solves NP problems relative to any oracle in time O(2^(n/2)), so the bound is tight. Interpreting the 2ⁿ assignments of a formula as a database and the satisfying ones as marked items, any quantum algorithm that does not exploit the formula's structure needs about 2^(n/2) steps. Aaronson notes the result has since been re-proved with the polynomial method of Beals et al. and the adversary method of Ambainis, all exploiting the linearity of quantum mechanics.",
      ],
      table: {
        head: ["Variables n", "Classical brute force 2ⁿ", "Grover ≈ (π/4)·2^(n/2)"],
        rows: [
          ["40", "1.1 × 10¹²", "8.2 × 10⁵"],
          ["60", "1.2 × 10¹⁸", "8.4 × 10⁸"],
          ["100", "1.3 × 10³⁰", "8.8 × 10¹⁴"],
        ],
        caption: "Oracle queries for unstructured search with one satisfying assignment. QuantumAtlas calculation; real solvers exploit structure and do far better than brute force on many instances.",
      },
    },
    {
      h: "Heuristics are not guarantees",
      p: [
        "Aaronson notes that heuristic algorithms for 3SAT, such as backtracking, simulated annealing, GSAT and survey propagation, solve some instances quickly but are stumped by others. The same applies to quantum heuristics. He discusses the quantum adiabatic algorithm: van Dam, Mosca and Vazirani constructed 3SAT instances on which it provably takes exponential time (for a linear interpolation between Hamiltonians), while Reichardt, building on Farhi, Goldstone and Gutmann, constructed instances where it takes polynomial time while simulated annealing takes exponential time; Aaronson adds that those instances are easily solved by other classical algorithms. Neither result says the adiabatic algorithm solves NP-complete problems efficiently in general.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Checking a certificate",
      setup: "A 4-variable 3SAT formula has nine clauses: (¬x3 ∨ x1 ∨ ¬x4), (¬x4 ∨ x3 ∨ x1), (¬x3 ∨ x4 ∨ x2), (x2 ∨ ¬x3 ∨ ¬x4), (x3 ∨ x4 ∨ x2), (x1 ∨ ¬x4 ∨ x3), (¬x2 ∨ ¬x1 ∨ ¬x3), (¬x2 ∨ x4 ∨ x1), (x3 ∨ ¬x4 ∨ ¬x1). Verify the proposed certificate x1 = 1, x2 = 1, x3 = 0, x4 = 0.",
      steps: [
        "With x3 = 0 and x4 = 0, clauses 1, 2, 3, 4, 6, 7 and 9 each contain ¬x3 or ¬x4 and are true.",
        "Clause 5 is true because x2 = 1, and clause 8 because x1 = 1.",
        "All nine clauses hold, so the certificate is valid. The check took one pass over the clauses.",
        "Brute-force enumeration of all 16 assignments shows this is the only satisfying one.",
      ],
      result: "Verification is linear in formula size; finding the assignment without help needed trying assignments. QuantumAtlas enumeration.",
    },
    {
      title: "Grover on the same formula",
      setup: "Treat the 16 assignments as a database with M = 1 marked item. Find the best number of Grover iterations and the success probability.",
      steps: [
        "θ = arcsin(√(1/16)) = 0.2527 rad.",
        "After k iterations the success probability is sin²((2k + 1)θ): k = 1 gives 0.473, k = 2 gives 0.908, k = 3 gives 0.961, k = 4 drops to 0.582.",
        "Optimal k = 3 ≈ (π/4)√16 = 3.14, rounded down.",
      ],
      result: "Three oracle calls find the answer with 96% probability, versus 8.5 classical guesses on average when trying assignments in random order. At 4 variables this is a toy; the speedup is only quadratic. QuantumAtlas calculation.",
    },
    {
      title: "Scale of the quadratic speedup",
      setup: "For a 60-variable instance with one satisfying assignment and no usable structure, compare classical and Grover query counts, assuming 10⁹ queries per second for both (illustrative).",
      steps: [
        "Classical: 2⁶⁰ = 1.15 × 10¹⁸ queries in the worst case, about 36.5 years.",
        "Grover: (π/4)·2³⁰ = 8.4 × 10⁸ queries, under one second.",
        "At n = 100 Grover still needs 8.8 × 10¹⁴ queries, about 10 days, while classical brute force needs 4 × 10¹³ years.",
      ],
      result: "The quadratic speedup is large in absolute terms but the cost still grows exponentially, which is why it does not put NP inside BQP. The query rate ignores error-correction overheads, which make each quantum query far slower in practice. QuantumAtlas calculation.",
    },
  ],
  practice: [
    { q: "What two conditions make a problem NP-complete?", a: "It is in NP, and every problem in NP Karp-reduces to it (NP-hardness)." },
    { q: "Why does a quantum computer not simply 'try all 2ⁿ assignments in parallel'?", a: "Measurement returns one candidate with probability set by its amplitude; without problem structure, amplifying the right answer takes about 2^(n/2) steps." },
    { q: "Is factoring NP-complete?", a: "It is in NP (via its decision version) but is not known to be NP-complete; Shor's algorithm therefore does not imply NP ⊆ BQP." },
    { q: "About how many Grover iterations for one marked item among 2²⁰?", a: "(π/4)·2¹⁰ ≈ 804." },
    { q: "What did Bennett, Bernstein, Brassard and Vazirani prove?", a: "Relative to a random oracle, NP cannot be solved in quantum time o(2^(n/2)), and Grover shows this is tight." },
  ],
  tryIt: [
    { label: "Grover's Algorithm Builder", href: "/grovers-builder" },
    { label: "Grover Attack Lab", href: "/grover-attack-lab" },
  ],
  sources: [
    { label: "J. Watrous, “Quantum Computational Complexity”, arXiv:0804.3401", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the verifier definition of NP and of Karp reductions and completeness for promise problems.", href: "https://arxiv.org/abs/0804.3401" },
    { label: "S. Aaronson, “NP-complete Problems and Physical Reality”, arXiv:quant-ph/0502072", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the measurement argument, the 2^(n/2) interpretation for satisfiability, the heuristics remarks and the adiabatic-algorithm results discussed.", href: "https://arxiv.org/abs/quant-ph/0502072" },
    { label: "C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, “Strengths and Weaknesses of Quantum Computing”, arXiv:quant-ph/9701001", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the random-oracle bound o(2^(n/2)) and its tightness via Grover.", href: "https://arxiv.org/abs/quant-ph/9701001" },
    { label: "QuantumAtlas calculation", note: "3SAT enumeration, Grover success probabilities and query counts computed on 9 December 2026; the formula and query rate are illustrative." },
  ],
};
