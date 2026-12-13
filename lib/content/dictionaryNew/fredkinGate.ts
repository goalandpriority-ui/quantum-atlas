import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const fredkinGate: DictionaryTerm = {
  slug: "fredkin-gate",
  term: "Fredkin Gate (Controlled-SWAP)",
  shortDefinition: "A three-qubit gate that swaps two target qubits if and only if the control qubit is 1; it is reversible, conserves the number of 1s, is universal for classical reversible logic, and is the core of the quantum swap test.",
  category: "Gates & Circuits",
  definition: "The Fredkin gate, credited to Edward Fredkin and Tommaso Toffoli's 1982 paper on conservative logic, is a controlled-SWAP. When the control is 0, the two targets pass through unchanged; when it is 1, they swap. Because it only rearranges bits, it never changes how many 1s there are, which made it a model for computing without losing information or energy. With some inputs fixed, it can compute AND, OR and NOT, so it is universal for reversible classical logic. In quantum computing it matters mainly through the swap test, a short circuit that estimates how similar two unknown quantum states are, used in quantum machine learning proposals, fingerprinting and some state-verification protocols.",
  technicalDefinition: "On basis states, CSWAP|c, a, b⟩ = |c, a, b⟩ if c = 0 and |c, b, a⟩ if c = 1. As a matrix it is the 8 × 8 identity with the rows for |101⟩ and |110⟩ exchanged. It is self-inverse, conserves Hamming weight, and is not a Clifford gate. Decomposition: CSWAP = CNOT_{b→a} · Toffoli(c, a → b) · CNOT_{b→a} (up to the choice of which target is which), so its cost is one Toffoli plus two CNOTs: with the 6-CNOT Toffoli circuit (CNOT-optimal, Shende and Markov) and its 7 T gates (Amy et al.), 8 CNOTs and 7 T gates. In the swap test, an ancilla in |+⟩ controls a CSWAP of |ψ⟩ and |φ⟩, followed by H and a measurement: P(0) = (1 + |⟨ψ|φ⟩|²)/2.",
  analogy: "Think of a railway junction with two parallel tracks and a lever. With the lever down, both trains stay on their own tracks; with the lever up, they cross over and exchange tracks. No train is ever created or destroyed, only rerouted, which is why the number of trains (1s) is conserved.",
  useCases: [
    "Swap test: estimating overlaps between quantum states",
    "Reversible classical logic and conservative computing models",
    "Controlled permutations in quantum algorithms and state preparation",
    "Quantum fingerprinting and some quantum machine-learning kernels",
  ],
  relatedTerms: [
    { slug: "toffoli-gate", term: "Toffoli Gate" },
    { slug: "swap-gate", term: "SWAP Gate" },
    { slug: "cnot-gate", term: "CNOT Gate" },
    { slug: "inner-product", term: "Inner Product" },
    { slug: "universal-gate-set", term: "Universal Gate Set" },
    { slug: "t-gate", term: "T Gate" },
  ],
  misconceptions: [
    "Fredkin alone is not quantum-universal. It maps basis states to basis states, so it needs gates such as Hadamard to create superpositions.",
    "The swap test does not reveal the states. It only estimates |⟨ψ|φ⟩|², and it needs many repetitions to do so accurately.",
    "Fredkin is not cheap in hardware. It needs a Toffoli inside, so its T count and CNOT count are significant.",
  ],
  comparison: [
    "Fredkin versus Toffoli: both are reversible-universal three-bit gates; Toffoli flips a target conditioned on two controls, Fredkin swaps two targets conditioned on one control and conserves the number of 1s.",
    "Fredkin versus SWAP: SWAP always exchanges; Fredkin exchanges only when the control is 1.",
    "Swap test versus direct overlap estimation: the swap test needs both states at once and one ancilla; alternatives (destructive swap tests, classical shadows) can reduce depth or reuse measurements.",
    "Classical versus quantum use: classically Fredkin is a logic primitive; quantum mechanically its main role is in comparing states coherently.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Action", value: "|1, a, b⟩ → |1, b, a⟩; |0, a, b⟩ unchanged" },
    { label: "Decomposition", value: "CNOT · Toffoli · CNOT" },
    { label: "Swap test", value: "P(0) = (1 + |⟨ψ|φ⟩|²)/2" },
    { label: "Introduced", value: "E. Fredkin and T. Toffoli, 1982" },
  ],
  article: [
    {
      h: "Conservative and reversible",
      p: [
        "Fredkin's gate was designed for a model of computing in which information is never erased, so that, in principle, no minimum heat is dissipated. Its truth table only ever reroutes bits, so the number of 1s in and out is equal. Fixing inputs gives familiar logic: with the third input set to 0, the third output is c AND a; with appropriate constants it also gives NOT and fan-out. Since AND and NOT together are universal, any classical circuit can be made reversible using Fredkin gates and some extra constant bits.",
        "In quantum circuits the same gate acts on superpositions. A control in |+⟩ makes the swap happen “in superposition”, and interference on the control afterwards reveals how much swapping the targets changes them. If the two target states are identical, swapping does nothing and the control always ends in |0⟩; if they are orthogonal, the control is equally likely to give 0 or 1.",
      ],
      formula: [
        "CSWAP = |0⟩⟨0| ⊗ I ⊗ I + |1⟩⟨1| ⊗ SWAP",
        "CSWAP = CNOT_{b→a} · Toffoli(c, a → b) · CNOT_{b→a}",
        "Swap test:  P(0) = (1 + |⟨ψ|φ⟩|²)/2",
      ],
    },
    {
      h: "Swap-test outcomes",
      table: {
        head: ["|⟨ψ|φ⟩|²", "P(ancilla = 0)", "Example pair"],
        rows: [
          ["1", "1", "Identical states"],
          ["0.5", "0.75", "|0⟩ and |+⟩"],
          ["0.25", "0.625", "|0⟩ and R_y(120°)|0⟩"],
          ["0", "0.5", "|0⟩ and |1⟩"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the decomposition",
      setup: "Verify that CNOT (control b, target a) · Toffoli (controls c, a; target b) · CNOT (control b, target a) equals CSWAP, with c as the control.",
      steps: [
        "If c = 0, the Toffoli does nothing and the two CNOTs cancel",
        "If c = 1, the Toffoli acts as a CNOT from a to b, and CNOT–CNOT–CNOT with alternating direction is a SWAP",
        "Full 8 × 8 matrix comparison in NumPy: equal",
      ],
      result: "Fredkin costs one Toffoli plus two CNOTs. Because the Toffoli is the expensive part, compilers sometimes find cheaper CSWAP circuits directly, but the T count of 7 for an exact decomposition remains typical.",
    },
    {
      title: "A swap test with overlap ¼",
      setup: "Compare |ψ⟩ = |0⟩ and |φ⟩ = R_y(120°)|0⟩ = cos 60°|0⟩ + sin 60°|1⟩ with the swap test.",
      steps: [
        "|⟨ψ|φ⟩|² = cos²60° = 0.25",
        "P(0) = (1 + 0.25)/2 = 0.625",
        "Estimate of overlap: 2P̂(0) − 1",
      ],
      result: "The ancilla gives 0 in 62.5% of runs. The signal is the 12.5% excess over the 50% expected for orthogonal states, which is why the swap test needs many runs to resolve small differences.",
    },
    {
      title: "How many shots does a swap test need?",
      setup: "For the pair above (P(0) = 0.625), how many runs are needed to estimate the overlap to ±0.05 (one standard deviation)?",
      steps: [
        "Overlap estimate = 2P̂ − 1, with standard deviation 2√(P(1 − P)/N)",
        "Set 2√(0.625 × 0.375 / N) = 0.05",
        "N = 4 × 0.234 / 0.0025 = 375 runs",
      ],
      result: "Halving the error needs four times as many runs. For high-precision overlaps of large states, this sampling cost is often the real bottleneck of swap-test-based algorithms.",
    },
    {
      title: "Fredkin as an AND gate",
      setup: "Feed (c, a, b) = (c, a, 0) into a Fredkin gate. What is the third output for all four values of c and a?",
      steps: [
        "c = 0: no swap, output (0, a, 0): third bit 0",
        "c = 1: swap, output (1, 0, a): third bit a",
        "So the third output is c AND a; the second output is (NOT c) AND a",
        "Number of 1s: in = c + a, out = c + a in every case",
      ],
      result: "Reversible logic gets AND by keeping extra outputs (garbage bits) rather than throwing information away. Quantum algorithms do the same and then uncompute the garbage so that it does not spoil interference.",
    },
    {
      "title": "Which inputs actually change?",
      "setup": "List the eight three-bit inputs (c, a, b) and mark those that Fredkin changes.",
      "steps": [
        "c = 0: all four inputs pass unchanged",
        "c = 1, a = b: (1,0,0) and (1,1,1) also unchanged, since swapping equal bits does nothing",
        "Only (1,0,1) ↔ (1,1,0) change"
      ],
      "result": "Six of eight inputs are fixed points, which is why the Fredkin matrix is the identity with just two rows swapped. In a quantum circuit the action on superpositions is much richer, because those two components can interfere with the rest."
    },
  ],
  practice: [
    { q: "Fredkin applied to |1, 0, 1⟩?", a: "|1, 1, 0⟩." },
    { q: "Does Fredkin conserve the number of 1s?", a: "Yes." },
    { q: "Swap-test P(0) for orthogonal states?", a: "0.5." },
    { q: "Is Fredkin a Clifford gate?", a: "No." },
    { q: "Name one way to build Fredkin from other gates.", a: "CNOT · Toffoli · CNOT." },
    { q: "Swap-test P(0) = 0.9. What is the overlap?", a: "2 × 0.9 − 1 = 0.8." },
    {"q": "How many of the 8 basis inputs does Fredkin leave unchanged?", "a": "Six."},
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Lesson: quantum gates", href: "/learn/quantum-gates" },
    { label: "Lesson: reading a quantum circuit diagram", href: "/learn/reading-a-quantum-circuit-diagram" },
    { label: "Dictionary: Toffoli gate", href: "/dictionary/toffoli-gate" },
    { label: "Dictionary: inner product", href: "/dictionary/inner-product" },
  ],
  sources: [
    { label: "E. Fredkin and T. Toffoli, “Conservative logic”, International Journal of Theoretical Physics 21, 219–253 (1982)", note: "Opened 13 Dec 2026. Publisher's page: a model of computation based on reversible dynamics and conservation of additive quantities, including a billiard-ball model.", href: "https://link.springer.com/article/10.1007/BF01857727" },
    { label: "B. J. MacLennan, Lecture notes on unconventional computing, section II.C (University of Tennessee)", note: "Opened 13 Dec 2026. Shows the Fredkin gate (CSWAP) with credit to Fredkin and Toffoli (1982), and states that it is reversible, conservative and a universal Boolean primitive for conservative logic.", href: "https://web.eecs.utk.edu/~bmaclenn/Classes/494-594-UC-F14/handouts/LNUC-II.C.3-9.pdf" },
    { label: "H. Buhrman, R. Cleve, J. Watrous and R. de Wolf, “Quantum fingerprinting”, arXiv:quant-ph/0102001", note: "Opened 13 Dec 2026. The test (H ⊗ I)(c-SWAP)(H ⊗ I) on |0⟩|φ⟩|ψ⟩ gives outcome 1 with probability ½ − ½|⟨φ|ψ⟩|², which is the swap test.", href: "https://arxiv.org/abs/quant-ph/0102001" },
    { label: "V. V. Shende and I. L. Markov, “On the CNOT-cost of TOFFOLI gates”, arXiv:0803.2316 (2008)", note: "Opened 11 Dec 2026. Proves the standard six-CNOT Toffoli decomposition is CNOT-optimal, and that the n-qubit Toffoli needs at least 2n CNOTs.", href: "https://arxiv.org/abs/0803.2316" },
    { label: "M. Amy, D. Maslov, M. Mosca and M. Roetteler, “A meet-in-the-middle algorithm for fast synthesis of depth-optimal quantum circuits”, arXiv:1206.0758", note: "Opened 13 Dec 2026. Gives a T-depth 3 Toffoli and notes that the Toffoli appears to need a minimum of 7 T gates; lists a Fredkin circuit with T-depth 4.", href: "https://arxiv.org/abs/1206.0758" },
    { label: "QuantumAtlas worked-example check", note: "Decomposition and swap-test numbers checked in NumPy on 9 December 2026." },
  ],
};
