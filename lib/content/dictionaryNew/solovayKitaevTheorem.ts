import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const solovayKitaevTheorem: DictionaryTerm = {
  slug: "solovay-kitaev-theorem",
  term: "Solovay–Kitaev Theorem",
  shortDefinition: "The result that a finite gate set which generates a dense set of single-qubit (or n-qubit) operations can approximate any gate to accuracy ε using only polylogarithmically many gates, O(log^c(1/ε)), so discrete gate sets cost little more than continuous ones.",
  category: "Gates & Circuits",
  definition: "Error-corrected quantum computers can only perform a small, discrete menu of logical gates, typically Clifford gates plus T. Algorithms, however, are full of arbitrary rotations. The Solovay–Kitaev theorem guarantees that this mismatch is cheap: any single-qubit gate can be approximated to accuracy ε by a sequence of length roughly log^c(1/ε), with c close to 4 in the original algorithm. Going from accuracy 10⁻³ to 10⁻⁶ therefore costs only a modest constant factor more gates, not a thousand times more. The theorem was announced by Robert Solovay in 1995 and proved independently by Alexei Kitaev in 1997; Dawson and Nielsen wrote the widely used pedagogical version. In practice, specialised number-theoretic methods for Clifford+T now do much better than the general algorithm, reaching about 3 log₂(1/ε) T gates per rotation.",
  technicalDefinition: "Let G ⊂ SU(2) be a finite set closed under inverses whose generated group is dense in SU(2). For every U ∈ SU(2) and ε > 0 there is a word in G of length O(log^c(1/ε)) within distance ε of U; the Dawson–Nielsen algorithm achieves c = log 5 / log(3/2) ≈ 3.97, and the compiling algorithm itself runs in polylogarithmic time. The algorithm recursively improves an approximation U_{n−1} by expressing the residual Δ = U U_{n−1}† as a group commutator V W V† W† of two smaller rotations, each approximated at the previous level. The result extends to SU(d). For Clifford+T specifically, exact synthesis (Kliuchnikov, Maslov, Mosca) and gridsynth (Ross and Selinger) give asymptotically optimal T counts of about 3 log₂(1/ε) + O(log log(1/ε)) for z-rotations (Ross and Selinger give this T-count for the typical case).",
  analogy: "Imagine a car that can only drive straight ahead or turn by fixed angles. It can still reach any spot in a city, and the theorem says the route does not have to be absurdly long: if you want to park twice as precisely, you need only a few more turns, not twice as many.",
  useCases: [
    "Compiling arbitrary rotations into Clifford+T for fault-tolerant machines",
    "Justifying discrete universal gate sets in complexity theory",
    "Estimating T counts of algorithms with many small rotations",
    "Benchmarking synthesis tools against theoretical bounds",
  ],
  relatedTerms: [
    { slug: "universal-gate-set", term: "Universal Gate Set" },
    { slug: "t-gate", term: "T Gate" },
    { slug: "t-count", term: "T-Count" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "euler-angle-decomposition", term: "Euler Angle Decomposition" },
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
  ],
  misconceptions: [
    "The theorem does not give optimal sequences. Its exponent (about 4) is far above what specialised methods achieve for Clifford+T.",
    "It is not only about single qubits, but the practical use is mostly single-qubit rotations; multi-qubit gates are first decomposed into CNOTs and rotations.",
    "Approximation does not mean the result is noisy. It is a deterministic gate sequence with a small, known error that adds to hardware noise.",
  ],
  comparison: [
    "Solovay–Kitaev versus gridsynth: Solovay–Kitaev works for any dense gate set with length O(log^3.97(1/ε)); gridsynth works for Clifford+T z-rotations with T count about 3 log₂(1/ε).",
    "Solovay–Kitaev versus brute-force search: brute force finds the best sequence of a given length but its cost grows exponentially with length; Solovay–Kitaev is efficient but not optimal.",
    "Approximate versus exact synthesis: gates whose matrix entries lie in the ring ℤ[1/√2, i] can be built exactly from Clifford+T; generic rotations cannot.",
    "Single-qubit synthesis versus repeat-until-success circuits: RUS circuits use measurements and ancillas to reach lower expected T counts for some rotations.",
    "Solovay–Kitaev versus number-theoretic synthesis: the former works for any universal set; the latter works only for Clifford+T-type sets but reaches the optimal T-count of about 3 log₂(1/ε).",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Length bound", value: "O(log^c(1/ε)), c ≈ 3.97 (Dawson–Nielsen)" },
    { label: "Attributed to", value: "R. Solovay (1995), A. Kitaev (1997)" },
    { label: "Clifford+T optimum", value: "≈ 3 log₂(1/ε) T gates per z-rotation" },
    { label: "Key trick", value: "Residual written as a group commutator" },
  ],
  article: [
    {
      h: "How the recursion works",
      p: [
        "Start with a crude approximation from a lookup table of short sequences. The remaining error Δ is a small rotation. Any small rotation can be written as a group commutator V W V† W† of two rotations whose angles are only about the square root of Δ's angle. Approximate V and W at the previous level of the recursion, build the commutator, and the error drops from ε to roughly ε^{3/2}. Each level multiplies the sequence length by 5 (V, W, their inverses and the previous approximation) while raising the accuracy exponent by 3/2, which is where c = log 5 / log 1.5 comes from.",
        "For fault-tolerant cost estimates, what matters is the number of T gates. With modern Clifford+T synthesis, each arbitrary z-rotation at accuracy ε costs about 3 log₂(1/ε) T gates: about 30 at ε = 10⁻³, 60 at 10⁻⁶ and 100 at 10⁻¹⁰. Algorithms with millions of rotations are therefore dominated by rotation synthesis.",
      ],
      formula: [
        "ℓ(ε) = O(log^c(1/ε)),   c = ln 5 / ln 1.5 ≈ 3.97",
        "Δ = V W V† W†,   ‖V − I‖, ‖W − I‖ ~ √‖Δ − I‖",
        "Clifford+T:  T-count ≈ 3 log₂(1/ε)",
      ],
    },
    {
      h: "Brute-force search over H and T sequences (computed)",
      table: {
        head: ["Max sequence length", "Distinct unitaries found", "Best error", "T gates in best"],
        rows: [
          ["4", "19", "0.324", "2"],
          ["12", "575", "0.081", "7"],
          ["24", "15,448", "0.029", "13"],
          ["32", "126,105", "0.0060", "18"],
        ],
        caption: "Target R_z(0.3)R_y(1.1)R_z(0.7); error = √(1 − |Tr(U†V)|/2), which ignores global phase. Sequences with HH removed and duplicates (up to phase) discarded.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Approximating a generic rotation by search",
      setup: "Search all H/T words up to length 32 for the best approximation to U = R_z(0.3) R_y(1.1) R_z(0.7).",
      steps: [
        "Length ≤ 12: best error 0.081 with 7 T gates",
        "Length ≤ 24: 0.029 with 13 T gates",
        "Length ≤ 32: 0.0060 with 18 T gates; 126,105 distinct unitaries examined",
        "Compare 3 log₂(1/0.006) ≈ 22: the brute-force result is in the same range as the asymptotic Clifford+T rule",
      ],
      result: "The error falls roughly by half for every 4 extra gates, while the number of candidates grows about threefold per 4 gates. Brute force quickly becomes impractical, which is why recursive (Solovay–Kitaev) and number-theoretic (gridsynth) methods are used for high accuracy.",
    },
    {
      title: "How the Solovay–Kitaev exponent arises",
      setup: "Each recursion level multiplies length by 5 and turns error ε into about ε^{1.5}. Starting from ε₀ = 0.1 with a length-10 base sequence, estimate the length and error after 3 levels.",
      steps: [
        "Errors: 0.1 → 0.1^{1.5} = 0.032 → 0.0056 → 4.2 × 10⁻⁴ (ignoring constants)",
        "Lengths: 10 → 50 → 250 → 1,250",
      ],
      result: "Three levels improve the error by more than two orders of magnitude for a 125-fold increase in length. That is polylogarithmic in theory but large in practice, which is why the general algorithm is mainly a proof of principle today.",
    },
    {
      title: "Rotation cost at different accuracies",
      setup: "Use the Clifford+T estimate T ≈ 3 log₂(1/ε) to find the T cost of one z-rotation at ε = 10⁻³, 10⁻⁶ and 10⁻¹⁰.",
      steps: [
        "ε = 10⁻³: 3 × 9.97 ≈ 30 T gates",
        "ε = 10⁻⁶: ≈ 60",
        "ε = 10⁻¹⁰: ≈ 100",
      ],
      result: "Each extra factor of 1,000 in accuracy costs about 30 T gates. Because algorithm errors add up over all rotations, ε per rotation is usually chosen as the total error budget divided by the number of rotations.",
    },
    {
      title: "Choosing ε for a whole algorithm",
      setup: "An algorithm uses 10⁶ arbitrary rotations and can tolerate a total synthesis error of 10⁻². What per-rotation accuracy and total T count does this imply?",
      steps: [
        "Errors add at most linearly: ε per rotation = 10⁻² / 10⁶ = 10⁻⁸",
        "T per rotation ≈ 3 log₂(10⁸) ≈ 80",
        "Total ≈ 8 × 10⁷ T gates from rotations alone",
      ],
      result: "Rotation synthesis can dominate an algorithm's T budget. Reducing the number of arbitrary rotations, or using cheaper constructions such as phase gradients, is often a bigger saving than better synthesis.",
    },
  ],
  practice: [
    { q: "What does the Solovay–Kitaev theorem guarantee?", a: "Any gate can be approximated to accuracy ε with O(log^c(1/ε)) gates from a dense finite set." },
    { q: "Approximate exponent c in the Dawson–Nielsen version?", a: "About 3.97." },
    { q: "T gates needed for a z-rotation at ε = 10⁻⁴ (Clifford+T estimate)?", a: "About 40." },
    { q: "Is the Solovay–Kitaev sequence optimal?", a: "No; specialised methods do better for Clifford+T." },
    { q: "What algebraic trick does the recursion use?", a: "Writing a small residual rotation as a group commutator." },
    { q: "Why does brute force fail at high accuracy?", a: "The number of candidate sequences grows exponentially with length." },
    {"q": "Does Solovay–Kitaev require the gate set to contain inverses?", "a": "The standard version does: the set must be closed under inverses (or contain them up to phase)."},
  ],
  tryIt: [
    { label: "Lesson: quantum gates", href: "/learn/quantum-gates" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Dictionary: universal gate set", href: "/dictionary/universal-gate-set" },
    { label: "Dictionary: T gate", href: "/dictionary/t-gate" },
  ],
  sources: [
    { label: "C. M. Dawson and M. A. Nielsen, “The Solovay–Kitaev algorithm”, arXiv:quant-ph/0505030 (2005)", note: "Opened 11 Dec 2026. Compiles any one-qubit gate into gates from a fixed finite set to accuracy ε, with a sequence of O(log^3.97(1/ε)) gates found in O(log^2.71(1/ε)) time.", href: "https://arxiv.org/abs/quant-ph/0505030" },
    { label: "V. Kliuchnikov, D. Maslov and M. Mosca, “Fast and efficient exact synthesis of single qubit unitaries generated by Clifford and T gates”, arXiv:1206.5236 (2013)", note: "Opened 13 Dec 2026. Single-qubit unitaries buildable from Clifford and T gates are exactly those over the ring Z[1/√2, i], and an efficient algorithm synthesises them with an optimal number of Hadamard and T gates.", href: "https://arxiv.org/abs/1206.5236" },
    { label: "N. J. Ross and P. Selinger, “Optimal ancilla-free Clifford+T approximation of z-rotations”, arXiv:1403.2975 (2014)", note: "Opened 11 Dec 2026. In the typical case the approximating circuits have T-count 3·log₂(1/ε) + O(log(log(1/ε))).", href: "https://arxiv.org/abs/1403.2975" },
    { label: "C. M. Dawson and M. A. Nielsen, “The Solovay–Kitaev algorithm”, arXiv:quant-ph/0505030", note: "Opened for the quantum-gates lesson on this site; exponent 3.97 taken from there." },
    { label: "QuantumAtlas worked-example check", note: "Brute-force H/T search computed in NumPy on 9 December 2026." },
  ],
};
