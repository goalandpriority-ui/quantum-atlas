import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const queryComplexity: DictionaryTerm = {
  slug: "query-complexity",
  term: "Query Complexity",
  shortDefinition: "The number of times an algorithm must look at its input through a black box (an oracle) to compute an answer. It is the setting where quantum speedups can be proved outright: Grover search needs about √N quantum queries against N classical ones, and lower-bound methods such as the polynomial method and the adversary method show where no quantum speedup is possible.",
  category: "Complexity & Theory",
  definition: "Most questions in complexity theory, such as whether P differs from NP, are far beyond current proof techniques. Query complexity simplifies the model so that real theorems become possible. The input is a long string X = (x₀, …, x_{N−1}) hidden in a black box; the algorithm can ask for any xᵢ, and the only cost counted is the number of such questions. A quantum algorithm may ask in superposition. In this model one can prove both upper bounds (an algorithm that uses few queries) and lower bounds (no algorithm can do better). Grover's algorithm computes the OR of N bits with about √N quantum queries, and Bennett, Bernstein, Brassard and Vazirani proved no quantum algorithm can do fundamentally better. Beals, Buhrman, Cleve, Mosca and de Wolf showed that for total functions, defined on every input, quantum speedups in this model are at most polynomial: a bounded-error quantum algorithm with T queries can always be replaced by an exact classical one with O(T⁶) queries. Exponential speedups, as in Simon's and Shor's algorithms, need a promise on the input.",
  technicalDefinition: "For f: {0,1}ᴺ → {0,1}, D(f) is the deterministic query complexity, and Q_E(f), Q₀(f), Q₂(f) the quantum query complexities in the exact, zero-error and bounded-error settings. Beals et al. (arXiv:quant-ph/9802049) show that the acceptance probability of a T-query quantum algorithm is a multilinear polynomial in the xᵢ of degree at most 2T, so Q_E(f) ≥ deg(f)/2 and Q₂(f) ≥ deg̃(f)/2 (approximate degree). They prove D(f) = O(Q₂(f)⁶) for total f, and for OR and AND Q_E = Q₀ = N, Q₂ = Θ(√N); for PARITY all three equal N/2; for MAJORITY all are Θ(N). Ambainis (arXiv:quant-ph/0002066) gives the quantum adversary method, proving Ω(√N) bounds for inverting a permutation and for AND of ORs.",
  analogy: "Twenty Questions with a long hidden list. You are scored only on how many questions you ask, not on how long you think between them. Some properties of the list, such as whether it contains any 1, can be found with far fewer clever quantum questions; others, such as whether the number of 1s is odd, need you to ask about essentially half the list no matter how clever you are.",
  useCases: [
    "Proving that Grover's algorithm is optimal for unstructured search",
    "Showing that exponential quantum speedups need structure or a promise on the input",
    "Giving oracle separations between complexity classes, which are query lower bounds in disguise",
    "Estimating how many oracle calls an attack on a cryptographic primitive needs",
  ],
  relatedTerms: [
    { slug: "quantum-oracle", term: "Quantum Oracle" },
    { slug: "grovers-algorithm", term: "Grover's Algorithm" },
    { slug: "deutsch-jozsa-algorithm", term: "Deutsch-Jozsa Algorithm" },
    { slug: "oracle-separation", term: "Oracle Separation" },
    { slug: "hidden-subgroup-problem", term: "Hidden Subgroup Problem" },
    { slug: "np-complete", term: "NP-Complete" },
    { slug: "amplitude-amplification", term: "Amplitude Amplification" },
  ],
  misconceptions: [
    "A small query count does not mean a fast algorithm. Ettinger, Høyer and Knill find any hidden subgroup with polynomially many queries but exponential time.",
    "A query lower bound is not a proof of hardness in the real world. It shows that any faster algorithm must look inside the box, that is, use the problem's structure.",
    "Quantum computers do not speed up every function. For PARITY of N bits the quantum and classical exact costs are N/2 and N, only a factor of two.",
    "Exponential query separations exist (Simon's problem), but only for partial functions with a promise; for total functions the gap is at most polynomial.",
  ],
  comparison: [
    "Query vs time complexity: query complexity counts oracle calls only; time complexity counts all gates. Lower bounds are provable in the first, rarely in the second.",
    "Polynomial method vs adversary method: the first bounds the degree of the acceptance polynomial; the second (Ambainis) bounds how fast entanglement with a superposition of inputs can grow per query.",
    "Exact vs bounded-error: exact algorithms must always be right; bounded-error ones may fail with probability up to 1/3. OR needs N exact queries but only Θ(√N) with bounded error.",
    "Total vs partial functions: total functions allow at most a polynomial (degree 6 in Beals et al.'s bound) quantum advantage; partial functions with a promise allow exponential advantage.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "OR / search", value: "Classical Θ(N); quantum bounded-error Θ(√N); exact quantum N" },
    { label: "PARITY", value: "Quantum N/2 in exact, zero-error and bounded-error settings" },
    { label: "Total functions", value: "D(f) = O(Q₂(f)⁶) (Beals et al., 1998)" },
    { label: "Polynomial method", value: "T queries give an acceptance polynomial of degree ≤ 2T" },
    { label: "Adversary method", value: "Ambainis 2000: Ω(√N) for inverting a permutation and AND of ORs" },
  ],
  article: [
    {
      h: "The black-box model",
      p: [
        "Beals et al. describe the model as a box containing N Boolean variables that outputs xᵢ on input i. A classical algorithm asks for one xᵢ at a time; a quantum algorithm applies the oracle to a superposition of indices. The goal is to compute some property f(X) using as few queries as possible. Three error settings are standard: exact (always correct), zero-error (may say 'don't know' with probability up to 1/2, but is never wrong) and bounded-error (wrong with probability at most 1/3).",
        "They point out why the model matters beyond itself. Upper bounds in the black-box model give upper bounds for circuits, since queries can be implemented. Lower bounds do not directly give circuit lower bounds, but they indicate what an algorithm would have to do differently: for satisfiability, no circuit algorithm is known that does significantly better than using the circuit only to make queries.",
      ],
    },
    {
      h: "The polynomial method",
      p: [
        "The key lemma of Beals et al. is that after T queries every amplitude of the quantum state is a polynomial of degree at most T in the input bits, so the acceptance probability is a polynomial of degree at most 2T. An exact algorithm must have acceptance probability equal to f(X), so it needs T ≥ deg(f)/2; a bounded-error one needs a polynomial that approximates f, so T ≥ deg̃(f)/2. OR has degree N, because 1 − (1 − x₀)(1 − x₁)⋯(1 − x_{N−1}) is the unique multilinear polynomial representing it, which gives the exact lower bound.",
        "The same paper gives tight results for all symmetric functions and the table below for specific ones. Its headline consequence is that the exponential speedups of Deutsch–Jozsa and Simon cannot occur for total functions: a bounded-error quantum algorithm with T queries implies a classical deterministic one with O(T⁶) queries.",
      ],
      table: {
        head: ["Function", "Q_E (exact)", "Q₀ (zero-error)", "Q₂ (bounded-error)"],
        rows: [
          ["OR, AND", "N", "N", "Θ(√N)"],
          ["PARITY", "N/2", "N/2", "N/2"],
          ["MAJORITY", "Θ(N)", "Θ(N)", "Θ(N)"],
        ],
        caption: "Quantum query complexities from Table 1 of Beals et al., arXiv:quant-ph/9802049. Classical deterministic algorithms need all N queries for each of these functions (QuantumAtlas note: an adversary can keep the answer open until the last bit).",
      },
    },
    {
      h: "The adversary method",
      p: [
        "Ambainis proposed a different approach. Instead of a classical adversary that runs the algorithm on one input and then changes it, use a quantum adversary that runs the algorithm on a superposition of inputs. A correct algorithm must end up entangled with that superposition, and each query can increase the entanglement only a little, so many queries are needed. With this method he proved Ω(√N) lower bounds for computing an AND of ORs and for inverting a permutation, and gave more uniform proofs of earlier lower bounds such as the Ω(√N) bound for unordered search.",
      ],
      formula: ["Query lower bound ⇐ (entanglement needed at the end) / (maximum entanglement gained per query)"],
    },
  ],
  workedExamples: [
    {
      title: "Search over a million entries",
      setup: "Compare queries needed to find one marked item among N = 10⁶: classical worst case, classical average with random order, Grover.",
      steps: [
        "Classical worst case: N = 1,000,000 queries.",
        "Classical average: (N + 1)/2 ≈ 500,000.",
        "Grover: about (π/4)√N = 785 queries.",
        "By the BBBV bound and Ambainis's method, no quantum algorithm can use fewer than order √N.",
      ],
      result: "A 637-fold reduction in average queries, and provably no exponential gain. QuantumAtlas calculation.",
    },
    {
      title: "Parity with half the queries",
      setup: "Compute the parity of 2 bits using one quantum query, and check against the N/2 bound.",
      steps: [
        "Prepare (|0⟩ + |1⟩)/√2 on the index register and |−⟩ on the output register.",
        "One phase oracle query gives ((−1)^{x₀}|0⟩ + (−1)^{x₁}|1⟩)/√2.",
        "A Hadamard maps this to |0⟩ (up to sign) if x₀ = x₁ and to |1⟩ if x₀ ≠ x₁. Measuring gives x₀ ⊕ x₁ exactly.",
        "So one query suffices for N = 2, matching Q_E(PARITY) = N/2 = 1, against 2 classical queries.",
      ],
      result: "This is Deutsch's problem; Beals et al. show that the factor of 2 is all one gets for parity at any N. QuantumAtlas derivation.",
    },
    {
      title: "Polynomial degree of OR for N = 2",
      setup: "Write OR(x₀, x₁) as a multilinear polynomial and read off the exact-query lower bound.",
      steps: [
        "OR = 1 − (1 − x₀)(1 − x₁) = x₀ + x₁ − x₀x₁.",
        "Check: (0,0) → 0; (1,0) → 1; (0,1) → 1; (1,1) → 1 + 1 − 1 = 1.",
        "Degree 2, so an exact quantum algorithm needs T ≥ 2/2 = 1. In fact Q_E(OR) = N = 2 by Beals et al.'s result.",
        "For bounded error, OR on N bits can be approximated by a polynomial of degree about √N, matching Grover.",
      ],
      result: "The degree bound is a lower bound, sometimes not tight; for exact OR the true answer is N. QuantumAtlas derivation using Beals et al.'s results.",
    },
  ],
  practice: [
    { q: "What does the polynomial method say about a T-query quantum algorithm?", a: "Its acceptance probability is a multilinear polynomial in the input bits of degree at most 2T." },
    { q: "Quantum bounded-error query complexity of OR on N bits?", a: "Θ(√N), achieved by Grover's algorithm." },
    { q: "Why can't total functions show exponential quantum query speedups?", a: "Beals et al. show D(f) = O(Q₂(f)⁶) for every total Boolean function." },
    { q: "What two problems did Ambainis's adversary method give new Ω(√N) bounds for?", a: "Inverting a permutation and computing an AND of ORs." },
    { q: "Quantum exact query complexity of PARITY on 10 bits?", a: "5 (N/2)." },
  ],
  tryIt: [
    { label: "Grover's Algorithm Builder", href: "/grovers-builder" },
    { label: "Grover Attack Lab", href: "/grover-attack-lab" },
  ],
  sources: [
    { label: "R. Beals, H. Buhrman, R. Cleve, M. Mosca, R. de Wolf, “Quantum Lower Bounds by Polynomials”, arXiv:quant-ph/9802049", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the model and error settings, the degree-2T lemma, D(f) = O(T⁶), the OR polynomial and Table 1.", href: "https://arxiv.org/abs/quant-ph/9802049" },
    { label: "A. Ambainis, “Quantum lower bounds by quantum arguments”, arXiv:quant-ph/0002066", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the quantum adversary method and its Ω(√N) bounds.", href: "https://arxiv.org/abs/quant-ph/0002066" },
    { label: "C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, “Strengths and Weaknesses of Quantum Computing”, arXiv:quant-ph/9701001", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the √N search lower bound.", href: "https://arxiv.org/abs/quant-ph/9701001" },
    { label: "M. Ettinger, P. Høyer, E. Knill, “The quantum query complexity of the hidden subgroup problem is polynomial”, arXiv:quant-ph/0401083", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the polynomial-query, exponential-time example.", href: "https://arxiv.org/abs/quant-ph/0401083" },
    { label: "QuantumAtlas calculation", note: "Query counts, the two-bit parity derivation and the OR polynomial check done on 9 December 2026." },
  ],
};
