import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const stabilizerState: DictionaryTerm = {
  slug: "stabilizer-state",
  term: "Stabilizer State",
  shortDefinition: "An n-qubit state that is the unique +1 eigenstate of n independent, commuting Pauli operators; equivalently, any state reachable from |0…0⟩ by Clifford gates. Bell, GHZ, graph and code states are all stabilizer states.",
  category: "Gates & Circuits",
  definition: "Most quantum states need 2ⁿ complex numbers to write down. Stabilizer states are a special family that can be described much more compactly: instead of listing amplitudes, you list n Pauli operators (strings of I, X, Y and Z) that leave the state unchanged. The Bell state (|00⟩ + |11⟩)/√2, for example, is fixed by XX and ZZ, and by nothing else that would single out a different state. Stabilizer states are exactly the states that Clifford circuits produce from |0…0⟩. They include many of the most important entangled states, the code states of most quantum error-correcting codes, and the resource states for measurement-based computing. Because they are so structured, quantum circuits that only use them can be simulated efficiently on a classical computer; universal computing needs something extra, such as magic states.",
  technicalDefinition: "A stabilizer group S is an abelian subgroup of the n-qubit Pauli group that does not contain −I. If S has n independent generators g₁ … g_n, there is a unique state |ψ⟩ with g_i|ψ⟩ = |ψ⟩ for all i; such states are the stabilizer states. Equivalently, |ψ⟩ = C|0…0⟩ for some Clifford C. Every stabilizer state has amplitudes of equal magnitude on an affine subspace of {0,1}ⁿ of size 2^k, with phases in {±1, ±i} given by a quadratic form; it is local-Clifford equivalent to a graph state. The number of n-qubit stabilizer states is 2ⁿ Π_{k=1}^{n} (2^k + 1) (Aaronson and Gottesman, 2004, Proposition 2): 6, 60, 1,080 for n = 1, 2, 3. Measuring a Pauli P on a stabilizer state gives a deterministic outcome if ±P ∈ S, and 50/50 outcomes otherwise. Entanglement entropies across any cut are integers (in bits).",
  analogy: "A stabilizer state is like a crossword puzzle defined by its clues rather than by its filled-in grid. A handful of clues (the stabilizers) pins down the whole grid, and checking any clue against the grid gives a clear yes or a coin flip, never a vague partial answer.",
  useCases: [
    "Describing code states of stabilizer error-correcting codes",
    "Efficient classical simulation of Clifford circuits",
    "Resource states for measurement-based computing and networks",
    "Benchmarking (randomised benchmarking uses random Clifford circuits)",
  ],
  relatedTerms: [
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "pauli-group", term: "Pauli Group" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "graph-state", term: "Graph State" },
    { slug: "gottesman-knill-theorem", term: "Gottesman–Knill Theorem" },
    { slug: "magic-state", term: "Magic State" },
  ],
  misconceptions: [
    "Stabilizer states are not unentangled. GHZ, Bell and cluster states are all stabilizer states.",
    "Being described by Paulis does not mean any Pauli expectation value is possible. On a stabilizer state, every Pauli expectation is +1, −1 or 0.",
    "Not every state with equal-magnitude amplitudes is a stabilizer state. The support size must be a power of two and the phases must follow a quadratic pattern.",
    "The W state is not a stabilizer state, even though it is simple to write down.",
  ],
  comparison: [
    "Stabilizer state versus stabilizer code: a stabilizer state has n generators and is a single state; a code has fewer generators, leaving a subspace that stores logical qubits.",
    "Stabilizer state versus graph state: every graph state is a stabilizer state; every stabilizer state is a graph state up to single-qubit Clifford gates.",
    "Stabilizer state versus magic state: stabilizer states are reachable with Clifford operations; magic states are not and supply the non-Clifford resource.",
    "Stabilizer description versus state vector: n generators of 2n bits each, against 2ⁿ complex amplitudes.",
    "Stabilizer states versus Gaussian states: both are efficiently describable families closed under a restricted set of operations (Clifford gates for qubits, linear optics and squeezing for modes), and both need an extra non-free resource for universality.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Defined by", value: "n commuting, independent Pauli stabilizers" },
    { label: "Counts", value: "6 (1 qubit), 60 (2), 1,080 (3)" },
    { label: "Pauli expectations", value: "Always +1, −1 or 0" },
    { label: "Prepared by", value: "Clifford circuits from |0…0⟩" },
  ],
  article: [
    {
      h: "Reading off a stabilizer state",
      p: [
        "The generators carry all the information. Each generator halves the space of possible states, so n independent generators narrow 2ⁿ dimensions to one. Products of generators are also stabilizers, giving 2ⁿ elements in the group. Any Pauli that commutes with all of them is (up to sign) one of them; any Pauli that anticommutes with at least one has expectation value 0 on the state.",
        "The amplitudes follow a rigid pattern. A stabilizer state is a uniform superposition over 2^k basis states that form an affine subspace (a shifted linear subspace over bits), with phases that are powers of i. This gives a quick test: 0.6|0⟩ + 0.8|1⟩ has unequal magnitudes, and the W state (|001⟩ + |010⟩ + |100⟩)/√3 has a support of 3, not a power of two, so neither can be a stabilizer state.",
      ],
      formula: [
        "g_i|ψ⟩ = |ψ⟩,  [g_i, g_j] = 0,  −I ∉ S",
        "Number of n-qubit stabilizer states: 2ⁿ Π_{k=1}^{n} (2^k + 1)",
        "⟨ψ|P|ψ⟩ ∈ {+1, −1, 0} for any Pauli P",
      ],
    },
    {
      h: "How many stabilizer states?",
      table: {
        head: ["Qubits n", "Stabilizer states"],
        rows: [
          ["1", "6"],
          ["2", "60"],
          ["3", "1,080"],
          ["10", "8.8 × 10¹⁹"],
        ],
        caption: "Finite, unlike the continuum of all states, but growing roughly as 2^{n²/2}.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Finding the stabilizers of (|00⟩ + i|11⟩)/√2",
      setup: "Compute the expectation values of ZZ, XY, YX, XX, YY and Z₁ on this state.",
      steps: [
        "ZZ: +1 (both terms have even parity)",
        "XY: +1; YX: +1",
        "XX: 0; YY: 0; Z₁: 0",
        "Generators: ZZ and XY; their product (XY)(ZZ) = YX is the third non-trivial stabilizer, which is why YX also gives +1",
      ],
      result: "Two generators fix the state. The zeros tell us which measurements are coin flips: measuring Z on either qubit alone gives 50/50, while ZZ is certain. All values are +1, −1 or 0, as they must be for a stabilizer state.",
    },
    {
      title: "Spotting non-stabilizer states",
      setup: "Decide whether each is a stabilizer state: (a) (|00⟩ − |11⟩)/√2, (b) (|0⟩ + i|1⟩)/√2, (c) (|001⟩ + |010⟩ + |100⟩)/√3, (d) 0.6|0⟩ + 0.8|1⟩.",
      steps: [
        "(a) Yes: stabilized by −XX and ZZ",
        "(b) Yes: the +1 eigenstate of Y",
        "(c) No: support of size 3, not a power of two",
        "(d) No: unequal amplitude magnitudes",
      ],
      result: "The amplitude test gives quick 'no' answers. A 'yes' needs a set of stabilizers to be found, which for small cases is easy by inspection.",
    },
    {
      title: "Counting stabilizer states",
      setup: "Use 2ⁿ Π (2^k + 1) to count stabilizer states for n = 1, 2, 3 and 10.",
      steps: [
        "n = 1: 2 × 3 = 6",
        "n = 2: 4 × 3 × 5 = 60",
        "n = 3: 8 × 3 × 5 × 9 = 1,080",
        "n = 10: about 8.8 × 10¹⁹",
      ],
      result: "There are only finitely many stabilizer states, so they form a discrete skeleton inside the continuous space of states. Random Clifford circuits sample them uniformly, which is why stabilizer states appear in benchmarking and in shadow tomography.",
    },
    {
      title: "Entanglement comes in whole bits",
      setup: "For the 3-qubit GHZ state and for (|00⟩ + i|11⟩)/√2 ⊗ |0⟩, compute the entanglement entropy of the first qubit.",
      steps: [
        "GHZ: reduced state of qubit 1 is I/2, entropy 1 bit",
        "Second state: qubit 1 is maximally entangled with qubit 2, entropy 1 bit; qubit 3 has entropy 0",
        "For a stabilizer state, the entropy of any subset A is |A| minus the number of independent stabilizers supported only on A",
      ],
      result: "Stabilizer states never have fractional entanglement entropy. A state such as √0.9|00⟩ + √0.1|11⟩, with entropy 0.469 bits, is therefore not a stabilizer state.",
    },
    {
      "title": "Measuring one half of a Bell pair, stabilizer style",
      "setup": "The Bell state (|00⟩ + |11⟩)/√2 has stabilizers XX and ZZ. Measure Z on qubit 1. Update the stabilizers and find the post-measurement state for each outcome.",
      "steps": [
        "Z₁ commutes with ZZ but anticommutes with XX, so the outcome is random: +1 or −1 with probability 1/2",
        "Replace the anticommuting generator XX by ±Z₁ (sign = outcome) and keep ZZ",
        "Outcome +1: stabilizers Z₁ and Z₁Z₂, the state |00⟩; outcome −1: −Z₁ and Z₁Z₂, the state |11⟩",
        "A state-vector check gives the same two states with probability 0.5 each"
      ],
      "result": "Measurement updates are a swap of one generator, never a recomputation of amplitudes. This is the rule stabilizer simulators apply millions of times per second when modelling syndrome extraction in error-correcting codes."
    },
  ],
  practice: [
    { q: "How many generators define an n-qubit stabilizer state?", a: "n." },
    { q: "Stabilizers of |+⟩?", a: "X." },
    { q: "Possible Pauli expectation values on a stabilizer state?", a: "+1, −1 or 0." },
    { q: "How many 2-qubit stabilizer states are there?", a: "60." },
    { q: "Is the W state a stabilizer state?", a: "No." },
    { q: "Outcome of measuring Z₁ on (|00⟩ + i|11⟩)/√2?", a: "0 or 1 with probability 1/2 each." },
    {"q": "After measuring Z₁ = −1 on the Bell state, what are the stabilizers?", "a": "−Z₁ and Z₁Z₂ (the state |11⟩)."},
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Entanglement Visualizer", href: "/entanglement-visualizer" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: Pauli group", href: "/dictionary/pauli-group" },
    { label: "Dictionary: graph state", href: "/dictionary/graph-state" },
  ],
  sources: [
    { label: "D. Gottesman, “Stabilizer codes and quantum error correction”, arXiv:quant-ph/9705052 (1997)", note: "Opened 12 Dec 2026. Introduces stabilizer codes; Section 2.3 states that correcting t errors needs distance at least 2t + 1, detecting s errors needs distance s + 1, and correcting r errors at known locations needs distance r + 1.", href: "https://arxiv.org/abs/quant-ph/9705052" },
    { label: "S. Aaronson and D. Gottesman, “Improved simulation of stabilizer circuits”, arXiv:quant-ph/0406196 (Physical Review A 70, 052328, 2004)", note: "Opened 13 Dec 2026. Section II, Proposition 2 gives the number of pure n-qubit stabilizer states as a product formula, equal to 2ⁿ Π_{k=1}^{n}(2ᵏ + 1) after reindexing; the paper also gives a tableau simulation without Gaussian elimination.", href: "https://arxiv.org/abs/quant-ph/0406196" },
    { label: "QuantumAtlas worked-example check", note: "Expectation values, counts and entropies computed in NumPy on 9 December 2026." },
  ],
};
