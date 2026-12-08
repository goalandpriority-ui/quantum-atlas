import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumOracle: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "A black box with quantum inputs",
      p: [
        "A quantum oracle is a unitary that evaluates a classical function f on a quantum register. Because it is unitary, it can be applied to a superposition of inputs. Algorithms are often analysed in the query model: count how many times the oracle is called and ignore what happens inside it. Most of the cleanest quantum speedups (Deutsch–Jozsa, Bernstein–Vazirani, Simon, Grover) are proven in this model.",
      ],
      formula: [
        "bit (standard) oracle:  O_f |x⟩|y⟩ = |x⟩|y ⊕ f(x)⟩",
        "phase oracle:  O_f |x⟩ = (−1)^f(x) |x⟩",
        "bit oracle + output qubit in |−⟩  =  phase oracle (by phase kickback)",
      ],
    },
    {
      h: "Two kinds of oracle",
      p: [
        "The bit oracle writes f(x) into an output qubit with XOR, keeping the input, so it is reversible even when f is not. The phase oracle multiplies each basis state by ±1 according to f. They are interchangeable: feed a bit oracle an output qubit in |−⟩ and it behaves as a phase oracle. Grover's algorithm uses the phase form to mark the solutions; arithmetic subroutines in Shor's algorithm use the bit form.",
      ],
    },
    {
      h: "The oracle is not free",
      p: [
        "In a real computation someone has to build the oracle as a circuit. For a search problem it checks a candidate (for example, whether an assignment satisfies a formula), using reversible logic: Toffoli gates, CNOTs and ancilla qubits, followed by uncomputation of the scratch work so that no garbage remains entangled with the input. The query count says how many times this circuit runs; the total cost is query count × oracle cost. A quadratic saving in queries can disappear if each query is thousands of error-corrected gates.",
        "There is also a modelling caveat. An oracle separation ('quantum needs fewer queries than classical') does not automatically mean a speedup for any concrete function, because a concrete function might have structure a classical algorithm can exploit without queries.",
      ],
    },
    {
      h: "Query lower bounds",
      p: [
        "Oracles also make it possible to prove limits. Bennett, Bernstein, Brassard and Vazirani showed in 1997 that any quantum algorithm needs on the order of √N queries to find one marked item among N, so Grover's algorithm is optimal and quantum computers cannot solve unstructured search exponentially faster. The polynomial and adversary methods give similar lower bounds for many other problems.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Bernstein–Vazirani with s = 101",
      setup: "f(x) = s·x mod 2 for a hidden 3-bit string s = 101. Classically, 3 queries (inputs 100, 010, 001) reveal s. Quantum: apply H to all inputs, one phase-oracle call, H again.",
      steps: [
        "After H⊗3: uniform superposition of all 8 inputs",
        "Phase oracle: (−1)^(s·x) on each |x⟩",
        "H⊗3 again maps this pattern exactly to |s⟩ = |101⟩",
      ],
      result: "One query instead of three; for n bits, one instead of n.",
    },
    {
      title: "Turning a bit oracle into a phase oracle",
      setup: "f(x) = 1 only for x = 11 on two input bits. Apply the bit oracle to (inputs in uniform superposition) ⊗ |−⟩.",
      steps: [
        "For x ≠ 11 nothing happens",
        "For x = 11, the output |−⟩ becomes −|−⟩",
        "Input register: ½(|00⟩ + |01⟩ + |10⟩ − |11⟩), output still |−⟩",
      ],
      result: "The marked input carries a minus sign, ready for Grover's diffusion step.",
    },
    {
      title: "Queries versus gates",
      setup: "A search over N = 2²⁰ items. Grover needs about (π/4)√N queries. Each oracle call costs 500 logical gates.",
      steps: [
        "(π/4) × 1024 ≈ 804 queries",
        "Gates: 804 × 500 ≈ 4 × 10⁵ logical gates",
        "Classically, about N/2 ≈ 5.2 × 10⁵ checks on average",
      ],
      result: "Query count is 650 times lower, but once each check costs hundreds of slow error-corrected gates, the wall-clock advantage at this size can vanish.",
    },
  ],
  practice: [
    { q: "Why does a bit oracle XOR the result into y instead of overwriting y?", a: "XOR keeps the map reversible, so it can be unitary for any f." },
    { q: "What does a phase oracle do to an unmarked basis state?", a: "Nothing; only states with f(x) = 1 get a −1." },
    { q: "Does a lower query count always mean a faster algorithm?", a: "No. Total cost is queries times the cost of each oracle call." },
    { q: "What is the minimum number of queries for unstructured search over N items?", a: "On the order of √N (Bennett, Bernstein, Brassard, Vazirani)." },
    { q: "Why must an oracle uncompute its scratch qubits?", a: "Leftover garbage entangled with the input would destroy the interference the algorithm relies on." },
  ],
  tryIt: [
    { label: "Oracle Algorithms Lab: Bernstein–Vazirani and Deutsch–Jozsa", href: "/oracle-algorithms-lab" },
    { label: "Grover's Algorithm Lab: build a marking oracle", href: "/grovers-builder" },
    { label: "Quadratic speedup breakeven calculator", href: "/calculators/quadratic-speedup-breakeven-calculator" },
    { label: "Algorithm: Bernstein–Vazirani", href: "/algorithms/bernstein-vazirani" },
    { label: "Dictionary: phase kickback", href: "/dictionary/phase-kickback" },
  ],
  sources: [
    { label: "E. Bernstein and U. Vazirani, “Quantum complexity theory” (1993/1997)", note: "Cited from memory." },
    { label: "C. H. Bennett, E. Bernstein, G. Brassard and U. Vazirani, “Strengths and weaknesses of quantum computing,” SIAM Journal on Computing 26 (1997)", note: "√N lower bound. Cited from memory." },
    { label: "R. Beals, H. Buhrman, R. Cleve, M. Mosca and R. de Wolf, “Quantum lower bounds by polynomials” (1998)", note: "Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "States recomputed in NumPy on 8 December 2026." },
  ],
};
