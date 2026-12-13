import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const reversibleComputing: DictionaryTerm = {
  slug: "reversible-computing",
  term: "Reversible Computing",
  shortDefinition: "Computation in which every step is a one-to-one mapping, so the input can always be recovered from the output; quantum circuits are reversible by nature, and classical functions must be rewritten in reversible form before a quantum computer can evaluate them.",
  category: "Gates & Circuits",
  definition: "An ordinary AND gate takes two bits and outputs one: from the output 0 you cannot tell whether the input was 00, 01 or 10. Information has been destroyed. Rolf Landauer argued in 1961 that destroying information has an unavoidable energy cost, and Charles Bennett showed in 1973 that any computation can be done without destroying information, by keeping enough extra bits to make every step reversible. Quantum mechanics enforces reversibility: unitary gates are invertible, so a quantum computer cannot run an AND gate directly. To evaluate a classical function inside a quantum algorithm (an oracle, an adder, a modular exponentiation), the function is turned into a reversible circuit, usually built from NOT, CNOT and Toffoli gates, with extra ancilla bits to hold the results. Making this conversion cheap in gates and ancillas is a large part of quantum compilation.",
  technicalDefinition: "A reversible circuit on n bits implements a permutation of {0,1}ⁿ. The standard embedding of an arbitrary function f : {0,1}ⁿ → {0,1}ᵐ is U_f|x⟩|y⟩ = |x⟩|y ⊕ f(x)⟩, which is a permutation of n + m bits for any f. The Toffoli gate is universal for reversible classical computation given ancilla bits. Bennett's construction computes f, copies the output with CNOTs into a fresh register, then runs the computation backwards to erase the intermediate garbage, at about twice the gate count; pebble-game variants trade time for space. Landauer's principle bounds the heat released by erasing one bit at temperature T by kT ln 2 (Bérut et al.), so a logically reversible process has no such lower bound in principle. In quantum circuits, reversibility is required not for energy reasons but because the dynamics is unitary and garbage left entangled with the data destroys interference.",
  analogy: "Reversible computing is like doing arithmetic in pen and never crossing anything out: every line keeps enough information to work back to the start. Irreversible computing is like using a pencil and rubbing out intermediate results, and Landauer's point is that the rubbing out is what costs energy.",
  useCases: [
    "Building quantum oracles and arithmetic circuits",
    "Studying the thermodynamic limits of computation",
    "Low-power adiabatic and reversible logic research",
    "Synthesising permutations and lookup tables for quantum algorithms",
  ],
  relatedTerms: [
    { slug: "toffoli-gate", term: "Toffoli Gate" },
    { slug: "uncomputation", term: "Uncomputation" },
    { slug: "quantum-oracle", term: "Quantum Oracle" },
    { slug: "unitary-operator", term: "Unitary Operator" },
    { slug: "fredkin-gate", term: "Fredkin Gate" },
    { slug: "no-deleting-theorem", term: "No-Deleting Theorem" },
  ],
  misconceptions: [
    "Reversible computing is not the same as quantum computing. Reversible classical circuits are permutations of bit strings; quantum circuits add superposition and interference.",
    "Reversible does not mean free of energy cost in practice. Landauer's bound removes a lower limit, but real switches still dissipate energy, far above kT ln 2 in today's chips.",
    "Not every function needs extra output bits in reversible form. Functions that are already bijections (such as x ↦ x + 1 mod 2ⁿ) can be computed in place.",
    "Garbage is not harmless in quantum circuits. Leftover intermediate bits entangle with the data and destroy interference unless they are uncomputed.",
  ],
  comparison: [
    "Reversible versus irreversible logic: AND, OR and NAND lose information; NOT, CNOT, Toffoli and Fredkin do not.",
    "Toffoli versus Fredkin as universal reversible gates: both are universal with ancillas; Fredkin also conserves the number of 1s, which suits some physical implementations.",
    "In-place versus out-of-place computation: in-place overwrites x with f(x) and only works for bijections; out-of-place writes f(x) into a new register and works for any f.",
    "Logical reversibility versus thermodynamic reversibility: the first is about information; the second is about running a physical process slowly enough to avoid entropy production.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Landauer bound at 300 K", value: "kT ln 2 ≈ 2.9 × 10⁻²¹ J per erased bit" },
    { label: "Standard embedding", value: "|x⟩|y⟩ ↦ |x⟩|y ⊕ f(x)⟩" },
    { label: "Universal reversible gate", value: "Toffoli (with ancillas)" },
    { label: "Reversible maps on 3 bits", value: "8! = 40,320 permutations" },
  ],
  article: [
    {
      h: "From any function to a reversible circuit",
      p: [
        "The out-of-place embedding |x⟩|y⟩ ↦ |x⟩|y ⊕ f(x)⟩ is always reversible because applying it twice gives back |y⟩: (y ⊕ f(x)) ⊕ f(x) = y. So every Boolean function, however lossy, has a reversible version on n + m bits. The cost is in building it from small gates. Each AND inside f becomes a Toffoli writing into an ancilla, each XOR becomes a CNOT, and each intermediate result needs a fresh ancilla.",
        "Those ancillas are the catch. After f(x) is computed, they hold intermediate values that depend on x. In a classical reversible computer they would simply be thrown away (at a Landauer cost). In a quantum computer they must be returned to |0⟩ by running the circuit backwards after copying out the answer, or they will spoil interference. This compute–copy–uncompute pattern, due to Bennett, roughly doubles the gate count and is the reason reversible circuits are about twice as long as their irreversible counterparts.",
      ],
      formula: [
        "U_f |x⟩|y⟩ = |x⟩|y ⊕ f(x)⟩,   U_f² = I",
        "E_min = kT ln 2 per erased bit",
        "Toffoli: |a, b, c⟩ ↦ |a, b, c ⊕ ab⟩",
        "Bennett: compute (G gates) + copy (m CNOTs) + uncompute (G gates)",
      ],
    },
    {
      h: "Counting functions on 3 bits",
      table: {
        head: ["Kind of map {0,1}³ → {0,1}³", "Number", "Share"],
        rows: [
          ["All functions", "8⁸ = 16,777,216", "100%"],
          ["Reversible (permutations)", "8! = 40,320", "0.24%"],
        ],
        caption: "Reversible maps are a tiny fraction of all maps, which is why most functions need extra output bits to become reversible.",
      },
    },
  ],
  workedExamples: [
    {
      title: "The Landauer bound against a real processor",
      setup: "A processor erases about 10¹⁸ bits per second at room temperature (300 K). What is the Landauer minimum power, and how does it compare with a 100 W chip?",
      steps: [
        "kT ln 2 at 300 K = 1.381 × 10⁻²³ × 300 × 0.693 = 2.87 × 10⁻²¹ J",
        "Minimum power: 2.87 × 10⁻²¹ J × 10¹⁸ s⁻¹ = 2.9 mW",
        "Ratio to 100 W: about 35,000 times above the bound",
      ],
      result: "Today's chips are nowhere near the Landauer limit, so reversible logic is not yet needed for energy reasons in classical computing. For quantum computers the motivation is different: unitarity demands reversibility outright.",
    },
    {
      title: "How much garbage does x² mod 8 need?",
      setup: "The function f(x) = x² mod 8 on 3-bit inputs is not one-to-one. Find its outputs, the largest number of inputs sharing an output, and the minimum number of extra bits needed to make it reversible in place.",
      steps: [
        "Outputs for x = 0 … 7: 0, 1, 4, 1, 0, 1, 4, 1",
        "Image: {0, 1, 4}; output 1 is hit by four inputs (1, 3, 5, 7)",
        "To tell four inputs apart, at least log₂ 4 = 2 extra garbage bits must be kept alongside the output",
        "The generic out-of-place form uses 3 extra bits (|x⟩|0⟩ ↦ |x⟩|x² mod 8⟩) and keeps x itself",
      ],
      result: "The number of extra bits is set by how many inputs collide. Squaring modulo a power of two is very lossy, so its reversible form must remember a lot about x.",
    },
    {
      title: "A reversible half adder",
      setup: "Build a circuit that maps |a, b, 0⟩ to |a, a ⊕ b, ab⟩ (sum and carry) using one Toffoli and one CNOT, and check all four inputs.",
      steps: [
        "Toffoli on (a, b → c): c = ab",
        "CNOT on (a → b): b becomes a ⊕ b",
        "Inputs 00, 01, 10, 11 give (sum, carry) = (0,0), (1,0), (1,0), (0,1)",
        "Order matters: the Toffoli must come first, while b still holds the original bit",
      ],
      result: "Two gates and no garbage beyond the carry bit: a half adder is naturally reversible once a is kept. Full adders and ripple-carry adders are built from this pattern, and their Toffoli counts set the T-counts of quantum arithmetic.",
    },
    {
      title: "Compute, copy, uncompute",
      setup: "A function is computed by 40 gates that leave 5 garbage ancillas. Using Bennett's method with a 2-bit output, count gates and ancillas at the end.",
      steps: [
        "Compute: 40 gates; copy the 2 output bits into a fresh register: 2 CNOTs",
        "Uncompute: run the 40 gates backwards",
        "Total: 82 gates; the 5 garbage ancillas and the original output register end in 0",
      ],
      result: "Reversibility costs about a factor of two in gates. In return, the only lasting change is |x⟩|0⟩ ↦ |x⟩|f(x)⟩, which is exactly what a quantum oracle needs.",
    },
  ],
  practice: [
    { q: "Landauer energy per bit at 4 K?", a: "1.381 × 10⁻²³ × 4 × 0.693 ≈ 3.8 × 10⁻²³ J." },
    { q: "Is AND reversible?", a: "No; three inputs give output 0." },
    { q: "How many reversible maps on 2 bits?", a: "4! = 24." },
    { q: "What does applying U_f twice do?", a: "It gives the identity." },
    { q: "Which gate makes AND reversible?", a: "The Toffoli, writing ab into an ancilla." },
    { q: "Why must garbage be uncomputed in a quantum circuit?", a: "It stays entangled with the data and destroys interference." },
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: Toffoli gate", href: "/dictionary/toffoli-gate" },
    { label: "Dictionary: Fredkin gate", href: "/dictionary/fredkin-gate" },
    { label: "Dictionary: quantum oracle", href: "/dictionary/quantum-oracle" },
    { label: "Learn: quantum gates", href: "/learn/quantum-gates" },
  ],
  sources: [
    { label: "A. Bérut, A. Petrosyan and S. Ciliberto, “Information and thermodynamics: experimental verification of Landauer's erasure principle”, arXiv:1503.06537 (DOI 10.1088/1742-5468/2015/06/P06015)", note: "Opened 13 Dec 2026. States that Landauer's principle was introduced by Rolf Landauer in 1961 (IBM J. Res. Dev. 5, 183) and gives the bound k_B T ln 2 per erased bit; tests it with a colloidal particle in a double-well trap.", href: "https://arxiv.org/abs/1503.06537" },
    { label: "C. H. Bennett, “Logical reversibility of computation”, IBM Journal of Research and Development 17, 525–532 (1973)", note: "Opened 12 Dec 2026. A reversible machine saves its intermediate results, copies the output, then retraces its steps backward to dispose of the intermediate results.", href: "https://www.cs.princeton.edu/courses/archive/fall06/cos576/papers/bennett73.html" },
    { label: "S. Aaronson, D. Grier and L. Schaeffer, “The classification of reversible bit operations”, arXiv:1504.05155", note: "Opened 13 Dec 2026. With swaps and ancilla bits free, the Toffoli gate generates all reversible transformations of n-bit strings, and the Fredkin gate generates all those that preserve Hamming weight.", href: "https://arxiv.org/abs/1504.05155" },
    { label: "QuantumAtlas worked-example check", note: "Landauer numbers, function counts and truth tables computed in NumPy on 9 December 2026." },
  ],
};
