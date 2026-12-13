import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const concatenatedCode: DictionaryTerm = {
  slug: "concatenated-code",
  term: "Concatenated Code",
  shortDefinition: "A code built by encoding each physical qubit of one code in another code (or the same code again), level after level; if one level squares the error rate, L levels drive it down doubly exponentially, which is how the first threshold theorems were proved.",
  category: "Error Correction",
  definition: "Suppose a code reduces an error rate p to about c·p². Encode every qubit of that code again in the same code, and the error falls to about c·(c·p²)², and so on. Each level multiplies the number of qubits by the code size (7 for the Steane code, 5 for the five-qubit code) but squares the error. As long as c·p < 1, the error vanishes extremely fast, which is the content of the threshold theorem in its original, concatenated form. Shor's nine-qubit code is itself a concatenation: a phase-flip code whose qubits are bit-flip codes. Today's leading architectures mostly use topological codes such as the surface code instead, but concatenation remains important: bosonic codes are concatenated with qubit codes, small codes are used as inner layers of qLDPC or surface codes, and concatenated schemes can be very efficient when physical errors are already low.",
  technicalDefinition: "Given an outer code C_out = [[n₁, k₁, d₁]] and an inner code C_in = [[n₂, 1, d₂]], encoding each qubit of C_out in C_in gives an [[n₁n₂, k₁, ≥ d₁d₂]] code. Repeating the same [[n, 1, d]] code L times gives [[n^L, 1, d^L]]. With a distance-3 code and fault-tolerant gadgets, the logical error at level L obeys p_L ≈ p_th (p/p_th)^{2^L}, where p_th = 1/c is the threshold set by the number of fault locations in each gadget (Aharonov and Ben-Or, 1996; Knill, Laflamme and Zurek, 1997; Aliferis, Gottesman and Preskill, 2005). Overhead to reach a target ε grows polylogarithmically: qubits scale as (log 1/ε)^{log₂ n}. Decoding is naturally hierarchical: each level's decoder passes corrected values (or soft information) to the level above.",
  analogy: "Packing fragile glass: wrap each glass in bubble wrap, put several wrapped glasses in a box with padding, then put several boxes in a crate with more padding. Each layer catches what the one inside missed, and the chance of a breakage reaching the glass drops sharply with each layer, but the shipment gets much bigger.",
  useCases: [
    "Original proofs of the threshold theorem",
    "Concatenating bosonic codes with qubit codes",
    "Low-overhead fault tolerance when physical errors are very small",
    "Building larger codes from small ones (Shor's code, code families)",
  ],
  relatedTerms: [
    { slug: "threshold-theorem", term: "Threshold Theorem" },
    { slug: "steane-code", term: "Steane Code" },
    { slug: "shor-code", term: "Shor Code" },
    { slug: "repetition-code", term: "Repetition Code" },
    { slug: "bosonic-code", term: "Bosonic Code" },
    { slug: "surface-code", term: "Surface Code" },
  ],
  misconceptions: [
    "Concatenation does not help above threshold. If c·p ≥ 1, each level makes things worse.",
    "Distance multiplies, but correctable errors do not simply multiply. A concatenated decoder that decodes level by level can fail on some error patterns that the full distance would allow it to fix.",
    "Concatenated codes are not obsolete. They are less common for the outermost layer today, but they appear in many hybrid schemes.",
    "Concatenated qubit counts do not grow smoothly. They jump by a factor n at each level, which can overshoot a target badly.",
  ],
  comparison: [
    "Concatenated versus topological codes: concatenation grows the code by fixed factors with non-local structure; topological codes grow distance smoothly with local checks.",
    "Concatenated Steane versus surface code at similar distance: Steane level 3 gives distance 27 in 343 qubits; a rotated surface code at d = 27 needs 729 data qubits, but with only local, weight-4 checks.",
    "Same-code versus mixed concatenation: mixing codes (for example a bosonic inner code and a repetition outer code) lets each level target a different error.",
    "Hard versus soft decoding: passing only corrected bits between levels is simpler; passing probabilities raises performance noticeably.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Parameters (L levels of [[n,1,d]])", value: "[[n^L, 1, d^L]]" },
    { label: "Error recursion", value: "p_{L} ≈ p_th (p/p_th)^{2^L}" },
    { label: "Steane, 3 levels", value: "343 qubits, distance 27" },
    { label: "Threshold proofs", value: "1996–1997 (Aharonov and Ben-Or; Knill, Laflamme and Zurek)" },
  ],
  article: [
    {
      h: "Doubly exponential suppression",
      p: [
        "If one level turns error p into c·p², define p_th = 1/c. Then the error after one level is p_th (p/p_th)², after two levels p_th (p/p_th)⁴, and after L levels p_th (p/p_th)^{2^L}. The exponent doubles at every level, so once p is a fixed fraction below threshold the error falls unimaginably fast: with p/p_th = 0.1, four levels already give 10⁻¹⁸ relative to p_th. The qubit count, by contrast, grows only as n^L. That combination, doubly exponential suppression for exponential cost in L, means the overhead grows only polylogarithmically with the target accuracy.",
        "The constant c is where the engineering lives. It counts how many ways two faults inside one level's gadgets (encoding, syndrome extraction, gates) can combine into a logical error. Careful gadget design, flag qubits and good ancilla preparation reduce c and raise the threshold. Rigorous lower bounds are small: 2.73 × 10⁻⁵ for concatenated distance-3 codes (Aliferis, Gottesman and Preskill) and 1.94 × 10⁻⁴ with the Bacon–Shor code (Aliferis and Cross), both for adversarial stochastic noise.",
      ],
      formula: [
        "p_{ℓ+1} = c p_ℓ²   ⇒   p_L = p_th (p/p_th)^{2^L},  p_th = 1/c",
        "[[n₁, k₁, d₁]] ∘ [[n₂, 1, d₂]] = [[n₁n₂, k₁, ≥ d₁d₂]]",
        "Qubits for L levels: n^L",
      ],
    },
    {
      h: "Concatenating the three-qubit repetition code (bit flips only, p = 10%)",
      table: {
        head: ["Level", "Qubits", "Logical error"],
        rows: [
          ["0", "1", "1.0 × 10⁻¹"],
          ["1", "3", "2.8 × 10⁻²"],
          ["2", "9", "2.3 × 10⁻³"],
          ["3", "27", "1.6 × 10⁻⁵"],
          ["4", "81", "7.6 × 10⁻¹⁰"],
        ],
        caption: "Exact recursion p → 3p² − 2p³ with perfect checks, computed in NumPy.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Watching the recursion work",
      setup: "Iterate p → 3p² − 2p³ (the three-qubit repetition code with perfect checks) starting from p = 10%.",
      steps: [
        "Level 1: 0.028; level 2: 2.3 × 10⁻³; level 3: 1.6 × 10⁻⁵; level 4: 7.6 × 10⁻¹⁰",
        "The number of correct digits roughly doubles each level",
        "The fixed point p = 0.5 is the threshold: start above it and the recursion runs to 0.5 instead of 0",
      ],
      result: "This is the cleanest picture of concatenation: squaring at each level. Real codes have larger constants and must protect both error types, but the shape of the curve is the same.",
    },
    {
      title: "How many levels for a target?",
      setup: "With p/p_th = 0.1 and p_th = 10⁻², how many levels of a 7-qubit code are needed for a logical error below 10⁻¹⁵, and how many qubits per logical qubit is that?",
      steps: [
        "p_L = 10⁻² × 0.1^{2^L}: L = 3 gives 10⁻¹⁰, L = 4 gives 10⁻¹⁸",
        "So L = 4 is needed",
        "Qubits: 7⁴ = 2,401 per logical qubit (before ancillas)",
      ],
      result: "The jump from level 3 to level 4 overshoots the target by eight orders of magnitude and costs seven times the qubits. This coarse granularity is one practical reason topological codes, whose distance can grow in steps of 2, displaced concatenation as the outer layer.",
    },
    {
      title: "Distance per qubit: concatenated Steane versus surface code",
      setup: "Compare a three-level concatenated Steane code with a rotated surface code of the same distance.",
      steps: [
        "Concatenated Steane: 7³ = 343 qubits, distance 3³ = 27",
        "Rotated surface code d = 27: 27² = 729 data qubits (1,457 with ancillas)",
        "Concatenation reaches the same distance with fewer data qubits",
      ],
      result: "On paper concatenation is more qubit-efficient for a given distance, but its checks are non-local and its thresholds lower. The surface code's local weight-4 checks matter more on 2D chips, which is why it won for superconducting hardware.",
    },
    {
      title: "Mixing codes: a cat-qubit stack",
      setup: "An inner bosonic cat code reduces bit flips to about 10⁻⁷ per cycle while leaving phase flips at 1%. An outer repetition code of length d corrects phase flips. Estimate the logical phase-flip rate for d = 11 at p = 1% with perfect checks.",
      steps: [
        "Majority failure needs at least 6 of 11 phase flips: leading term C(11, 6) × 0.01⁶ × 0.99⁵ ≈ 4.4 × 10⁻¹⁰ (the full sum is also 4.4 × 10⁻¹⁰)",
        "Bit flips across 11 cat qubits: about 11 × 10⁻⁷ = 1.1 × 10⁻⁶, now the dominant error",
        "Making the cats larger lowers the bit-flip rate further, at the cost of more phase flips",
      ],
      result: "Mixed concatenation assigns each error type to the layer best suited to it. The bottleneck shifts between layers as parameters change, so stacks are tuned as a whole.",
    },
  ],
  practice: [
    { q: "Parameters of two levels of the five-qubit code?", a: "[[25, 1, 9]]." },
    { q: "Logical error after 2 levels with p/p_th = 0.2 and p_th = 1%?", a: "10⁻² × 0.2⁴ = 1.6 × 10⁻⁵." },
    { q: "Which famous code is itself a concatenation?", a: "Shor's nine-qubit code." },
    { q: "What happens if p is above threshold?", a: "Each extra level makes the logical error worse." },
    { q: "Qubits for 3 levels of the Steane code?", a: "343." },
    { q: "Why do qubit counts jump so much?", a: "They multiply by n at every level." },
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Learn: quantum error correction", href: "/learn/quantum-error-correction" },
    { label: "Dictionary: threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Dictionary: Steane code", href: "/dictionary/steane-code" },
  ],
  sources: [
    { label: "D. Aharonov and M. Ben-Or, “Fault-tolerant quantum computation with constant error”, arXiv:quant-ph/9611025", note: "Opened 13 Dec 2026. Fault-tolerant computation with a constant error threshold using concatenated codes, with polylogarithmic overhead; threshold about 10⁻⁶ for their code families.", href: "https://arxiv.org/abs/quant-ph/9611025" },
    { label: "E. Knill, R. Laflamme and W. H. Zurek, “Resilient quantum computation: error models and thresholds”, arXiv:quant-ph/9702058 (DOI 10.1098/rspa.1998.0166)", note: "Opened 13 Dec 2026. Arbitrarily accurate computation is possible when the error per operation is below a threshold, by combining error correction, fault-tolerant recovery and concatenation.", href: "https://arxiv.org/abs/quant-ph/9702058" },
    { label: "P. Aliferis, D. Gottesman and J. Preskill, “Quantum accuracy threshold for concatenated distance-3 codes”, arXiv:quant-ph/0504218", note: "Opened 13 Dec 2026. Threshold theorem for concatenated distance-3 codes, with a rigorous lower bound of 2.73 × 10⁻⁵ for adversarial independent stochastic noise.", href: "https://arxiv.org/abs/quant-ph/0504218" },
    { label: "P. Aliferis and A. W. Cross, “Subsystem fault tolerance with the Bacon–Shor code”, arXiv:quant-ph/0610063 (Physical Review Letters 98, 220502, 2007)", note: "Opened 13 Dec 2026. Fault-tolerant error correction for the Bacon–Shor code needs no entangled ancillas and uses nearest-neighbour two-qubit measurements; proves a threshold lower bound of 1.94 × 10⁻⁴ for adversarial stochastic noise.", href: "https://arxiv.org/abs/quant-ph/0610063" },
    { label: "QuantumAtlas worked-example check", note: "Recursions, level counts and qubit numbers computed in NumPy on 9 December 2026." },
  ],
};
