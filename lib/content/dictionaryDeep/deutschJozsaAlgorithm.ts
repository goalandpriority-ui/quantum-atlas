import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const deutschJozsaAlgorithm: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "A promise problem answered with one query",
      p: [
        "The Deutsch–Jozsa algorithm decides whether a function f from n bits to one bit is constant (the same output for every input) or balanced (output 0 for exactly half the inputs and 1 for the other half), given the promise that it is one of the two. It uses a single call to a quantum version of f. A deterministic classical algorithm can need 2ⁿ⁻¹ + 1 calls in the worst case, because it might see 2ⁿ⁻¹ identical outputs from a balanced function before the next one reveals it. David Deutsch solved the one-bit case in 1985, and Deutsch and Richard Jozsa extended it to n bits in 1992.",
        "The problem has no practical use. Its importance is historical and conceptual: it was the first clear example of a quantum algorithm beating every deterministic classical algorithm by an exponential margin, and it shows in the smallest possible setting the pattern that later algorithms follow: put the input in superposition, write the function into phases with one oracle call, and use interference to read out a global property.",
        "The QuantumAtlas algorithm page and Qiskit lesson build the circuit. This entry concentrates on why the all-zeros amplitude carries the answer, what the output says about a balanced function, and the important caveat that a randomised classical algorithm almost erases the advantage.",
      ],
      formula: [
        "phase oracle:  |x⟩ → (−1)^f(x) |x⟩  (from an ancilla in |−⟩)",
        "amplitude of |0…0⟩ after the final Hadamards:  2⁻ⁿ Σ_x (−1)^f(x)",
        "constant f:  |amplitude| = 1;  balanced f:  amplitude = 0",
        "general output amplitude:  ⟨z| = 2⁻ⁿ Σ_x (−1)^(f(x) + z·x)",
      ],
    },
    {
      h: "Why one query suffices",
      p: [
        "After the first layer of Hadamards, every input x is present with equal amplitude. The oracle, acting on an ancilla prepared in |−⟩, does not write f(x) into a register but multiplies each amplitude by (−1)^f(x); this is phase kickback. The final Hadamards add up all the amplitudes into the |0…0⟩ outcome. If f is constant, every term has the same sign and they add to ±1, so the outcome is all zeros with certainty. If f is balanced, half the terms are +1 and half −1, they cancel exactly, and all zeros never appears. One measurement decides with no chance of error.",
      ],
    },
    {
      h: "How strong is the separation?",
      table: {
        head: ["Model", "Queries needed (n input bits)", "Error"],
        rows: [
          ["Deterministic classical", "2ⁿ⁻¹ + 1 in the worst case", "None"],
          ["Randomised classical, k random queries", "k (a small constant such as 10)", "At most about 2^(1−k)"],
          ["Quantum (Deutsch–Jozsa)", "1", "None"],
        ],
        caption: "The exponential gap holds only against exact, deterministic classical algorithms. Allowing a tiny error probability, a classical computer needs only a handful of queries.",
      },
    },
    {
      h: "What it led to",
      list: [
        "Bernstein–Vazirani: same circuit, finds a hidden bit string s from f(x) = s·x mod 2 in one query instead of n.",
        "Simon's algorithm: an exponential separation that holds even against randomised classical algorithms; Shor wrote that it inspired his factoring algorithm.",
        "Phase kickback and the Hadamard–oracle–Hadamard sandwich reappear in Grover's algorithm, phase estimation and many oracle problems.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "The parity function on three bits",
      setup: "n = 3 and f(x) = x₁ ⊕ x₂ ⊕ x₃, which is balanced: four inputs have odd parity and four have even parity.",
      steps: [
        "Phases after the oracle: + − − + − + + − on inputs 000 … 111",
        "Amplitude of |000⟩: (4 − 4)/8 = 0, so the function is declared balanced",
        "Full output (checked in NumPy): |111⟩ with probability 1",
      ],
      result: "For f(x) = s·x the output is exactly s. The parity function has s = 111. This is the Bernstein–Vazirani problem hiding inside Deutsch–Jozsa.",
    },
    {
      title: "Deterministic classical worst case",
      setup: "n = 3, so there are 8 inputs and a balanced function has four 0s and four 1s.",
      steps: [
        "An adversary can answer the first four queries with the same value",
        "Only the fifth query can show a different value or confirm constancy",
        "Worst case: 2² + 1 = 5 queries",
      ],
      result: "At n = 30 the deterministic worst case is 2²⁹ + 1, over 500 million queries, while the quantum algorithm still uses one.",
    },
    {
      title: "A randomised classical strategy",
      setup: "n = 3 and f is balanced. Query k distinct random inputs and say “constant” if all answers agree.",
      steps: [
        "k = 2: P(fooled) = 2 × C(4,2)/C(8,2) = 12/28 ≈ 0.43",
        "k = 3: 2 × C(4,3)/C(8,3) = 8/56 ≈ 0.14",
        "k = 4: 2 × C(4,4)/C(8,4) = 2/70 ≈ 0.029",
      ],
      result: "The error falls roughly by half with each query, and for large n it is at most about 2^(1−k). A classical computer that accepts a one-in-a-thousand error needs about 11 queries for any n, which is why Deutsch–Jozsa is a teaching example rather than a useful speedup.",
    },
  ],
  practice: [
    { q: "What result does the algorithm give for a constant function?", a: "All zeros, with certainty." },
    { q: "Why is the ancilla prepared in |−⟩?", a: "So that the oracle writes f(x) as a phase (−1)^f(x) by phase kickback." },
    { q: "How many queries does a deterministic classical algorithm need in the worst case for n = 4?", a: "2³ + 1 = 9." },
    { q: "For a balanced f(x) = s·x with s = 0110, what does the algorithm output?", a: "0110." },
    { q: "Which later algorithm gives an exponential separation even against randomised classical algorithms?", a: "Simon's algorithm." },
  ],
  tryIt: [
    { label: "Algorithm: Deutsch–Jozsa", href: "/algorithms/deutsch-jozsa" },
    { label: "Lesson: Qiskit Deutsch–Jozsa and Bernstein–Vazirani", href: "/learn/qiskit-deutsch-jozsa-bernstein-vazirani" },
    { label: "Oracle Algorithms Lab", href: "/oracle-algorithms-lab" },
    { label: "Lesson: Simon's algorithm explained", href: "/learn/simons-algorithm-explained" },
    { label: "Dictionary: phase kickback", href: "/dictionary/phase-kickback" },
  ],
  sources: [
    { label: "R. Cleve, A. Ekert, C. Macchiavello and M. Mosca, “Quantum algorithms revisited”, arXiv:quant-ph/9708016", note: "Opened 12 Dec 2026. Section 2: Deutsch's problem is solved with one evaluation when the target starts in |0⟩ − |1⟩, because each |x⟩ picks up a phase (−1)^f(x) that is “kicked back”; Section 3 gives the one-evaluation Deutsch–Jozsa algorithm; Sections 5–6 cast phase estimation with the quantum Fourier transform as the core of order finding in Shor's algorithm.", href: "https://arxiv.org/abs/quant-ph/9708016" },
    { label: "E. Bernstein and U. Vazirani, “Quantum complexity theory”, SIAM Journal on Computing 26(5), 1411–1473 (1997), record on ResearchGate", note: "Opened 12 Dec 2026. Studies quantum computation from a complexity-theory viewpoint, builds an efficient universal quantum Turing machine, and gives the first formal evidence that quantum Turing machines violate the modern Church–Turing thesis.", href: "https://www.researchgate.net/publication/2441438_Quantum_Complexity_Theory" },
    { label: "P. W. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer”, arXiv:quant-ph/9508027", note: "Opened 12 Dec 2026. Efficient quantum algorithms for factoring and discrete logarithms; a preliminary version appeared at FOCS in November 1994, and Shor writes that Simon's algorithm inspired the work.", href: "https://arxiv.org/abs/quant-ph/9508027" },
    { label: "D. Deutsch and R. Jozsa, “Rapid solution of problems by quantum computation” (1992)", note: "", href: "/research/deutsch-jozsa-rapid-solution-1992" },
    { label: "QuantumAtlas worked-example check", note: "Output state and classical error probabilities recomputed in NumPy on 8 December 2026." },
  ],
};
