import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const magicState: DictionaryTerm = {
  slug: "magic-state",
  term: "Magic State",
  shortDefinition: "A quantum state that cannot be made with Clifford gates and Pauli measurements alone, and that, when consumed by gate teleportation, lets a Clifford-only machine perform a non-Clifford gate such as T; magic states are the fuel of fault-tolerant universal quantum computing.",
  category: "Gates & Circuits",
  definition: "Error-correcting codes such as the surface code make Clifford gates (H, S, CNOT) relatively easy to protect, but Clifford circuits alone can be simulated efficiently on a classical computer, so they are not enough for quantum advantage. The missing ingredient can be supplied as a state rather than a gate. A magic state, such as |A⟩ = (|0⟩ + e^{iπ/4}|1⟩)/√2, is prepared, often noisily, purified by distillation, and then consumed to apply a T gate through a short injection circuit. The name, from Bravyi and Kitaev's 2005 paper, refers to the fact that these states, together with Clifford operations, unlock universal computation. Geometrically, single-qubit magic states sit outside the octahedron formed by the six stabilizer states on the Bloch sphere. How much 'magic' a state contains can be quantified, and it is a central resource in theories of quantum advantage.",
  technicalDefinition: "Single-qubit stabilizer states are the six Pauli eigenstates; their convex hull is the octahedron |x| + |y| + |z| ≤ 1 in the Bloch ball, and every state inside it is a mixture of stabilizer states. States outside it are magic. Standard choices (Bravyi and Kitaev, 2005) are the H-type state cos(π/8)|0⟩ + sin(π/8)|1⟩, Clifford-equivalent to |A⟩ = T|+⟩ with Bloch vector (1, 1, 0)/√2, and the T-type state with Bloch vector (1, 1, 1)/√3. Multi-qubit magic states include |CCZ⟩ = CCZ|+++⟩, which supplies a Toffoli-class gate in one injection. Measures of magic include stabilizer fidelity (maximum overlap with a stabilizer state), robustness of magic, mana (negativity of the discrete Wigner function, for odd dimensions) and stabilizer Rényi entropies. Stabilizer operations cannot increase these measures, which formalises the idea of magic as a resource.",
  analogy: "Think of a kitchen that can only fry, boil and chop (Clifford operations). Those skills alone cannot make a cake. A cake mix bought in (a magic state) makes the cake possible with the same skills. The mix has to be good quality, which is what distillation ensures.",
  useCases: [
    "Implementing T gates fault-tolerantly by injection",
    "Supplying Toffoli/CCZ gates directly with |CCZ⟩ states",
    "Sizing magic-state factories in resource estimates",
    "Quantifying non-stabilizerness in simulation and complexity theory",
  ],
  relatedTerms: [
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
    { slug: "gate-teleportation", term: "Gate Teleportation" },
    { slug: "t-gate", term: "T Gate" },
    { slug: "stabilizer-state", term: "Stabilizer State" },
    { slug: "gottesman-knill-theorem", term: "Gottesman–Knill Theorem" },
    { slug: "t-count", term: "T-Count" },
  ],
  misconceptions: [
    "A magic state is not mysterious. It is an ordinary quantum state that happens to be outside the set reachable by stabilizer operations.",
    "Any non-stabilizer state is not automatically useful. Heavily noisy magic states fall inside the stabilizer octahedron and lose all their value.",
    "Magic states are not only for T gates. |CCZ⟩ states supply Toffoli-class gates and are used directly in some factory designs.",
    "Magic is not the same as entanglement. Stabilizer states can be highly entangled with no magic at all, and a single unentangled qubit can be magic.",
  ],
  comparison: [
    "Magic state versus stabilizer state: stabilizer states are reachable by Clifford operations and efficiently simulable; magic states are not.",
    "Magic state versus magic-state distillation: the state is the resource; distillation is the procedure that turns many noisy copies into fewer clean ones.",
    "H-type versus T-type magic states: they lie in different directions outside the octahedron; both enable universality, with different distillation protocols.",
    "Magic versus coherence: coherence depends on a chosen basis; magic is defined relative to the whole set of stabilizer states and survives any change of Pauli basis.",
    "Magic-state injection versus code switching or transversal non-Clifford gates: some codes (such as 3D colour codes) allow a transversal T gate, avoiding magic states at the cost of other gates becoming hard.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Named by", value: "Bravyi and Kitaev, 2005" },
    { label: "|A⟩ = T|+⟩ Bloch vector", value: "(0.707, 0.707, 0)" },
    { label: "Stabilizer octahedron", value: "|x| + |y| + |z| ≤ 1" },
    { label: "Max stabilizer fidelity of |A⟩", value: "cos²(π/8) = 0.854" },
  ],
  article: [
    {
      h: "The octahedron picture",
      p: [
        "On the Bloch sphere the six stabilizer states sit at the tips of the x, y and z axes. Mixing them gives every point inside the octahedron that connects those tips. A Clifford-only machine with Pauli measurements can make any of these mixtures but nothing outside. The state |A⟩ = T|+⟩ points along (1, 1, 0)/√2; its value of |x| + |y| + |z| is √2 ≈ 1.414, comfortably outside the octahedron. The T-type state along (1, 1, 1)/√3 reaches √3 ≈ 1.732, the furthest any single-qubit state can be from the octahedron.",
        "Noise shrinks the Bloch vector. Under depolarising noise of strength p the vector becomes (1 − p) times as long, so a state stays magic only while (1 − p) times its |x| + |y| + |z| stays above 1. Once it falls inside, no amount of distillation can recover magic from it, because Clifford operations and measurements cannot leave the stabilizer polytope.",
      ],
      formula: [
        "|A⟩ = (|0⟩ + e^{iπ/4}|1⟩)/√2 = T|+⟩",
        "Stabilizer octahedron: |x| + |y| + |z| ≤ 1",
        "Fidelity with a stabilizer state along n: (1 + r·n)/2",
        "|CCZ⟩ = CCZ|+++⟩",
      ],
    },
    {
      h: "Two single-qubit magic states",
      table: {
        head: ["State", "Bloch direction", "|x|+|y|+|z|", "Best stabilizer fidelity", "Depolarising p to lose magic"],
        rows: [
          ["|A⟩ = T|+⟩ (H-type class)", "(1, 1, 0)/√2", "1.414", "0.854", "0.293"],
          ["T-type", "(1, 1, 1)/√3", "1.732", "0.789", "0.423"],
        ],
        caption: "Computed from the Bloch-vector geometry; the depolarising column is where the state enters the octahedron.",
      },
    },
  ],
  workedExamples: [
    {
      title: "How far is |A⟩ from the stabilizer states?",
      setup: "Compute the fidelity of |A⟩ = T|+⟩ with each of the six single-qubit stabilizer states and take the maximum.",
      steps: [
        "Fidelity with |0⟩ or |1⟩: 0.5",
        "With |+⟩ and |+i⟩: (1 + 0.707)/2 = 0.854; with |−⟩ and |−i⟩: 0.146",
        "Maximum stabilizer fidelity: cos²(π/8) = 0.854",
      ],
      result: "|A⟩ is 85% similar to the nearest stabilizer state, yet that missing 15% is what turns a classically simulable machine into a universal one. Stabilizer fidelity is one of the simplest measures of magic.",
    },
    {
      title: "How much noise destroys magic?",
      setup: "Depolarising noise multiplies a Bloch vector by (1 − p). Find the p at which |A⟩ and the T-type state enter the stabilizer octahedron.",
      steps: [
        "|A⟩: (1 − p) × √2 = 1 → p = 1 − 1/√2 = 0.293",
        "T-type: (1 − p) × √3 = 1 → p = 1 − 1/√3 = 0.423",
        "Below these noise levels the states are still (noisy) magic states; distillation thresholds of practical protocols are lower",
      ],
      result: "Magic is fairly robust as a property, but useful distillation needs much cleaner inputs, typically error rates of a few percent or below. Injection quality therefore matters a great deal for factory size.",
    },
    {
      title: "Building |A⟩ from a noisy rotation",
      setup: "On hardware, |A⟩ is often made by a physical rotation from |+⟩ before encoding. If the T rotation overshoots by 5° (an angle of 50° instead of 45° around z), what is the fidelity with the ideal |A⟩?",
      steps: [
        "Both states lie on the equator; the angle between them is 5° = 0.0873 rad",
        "Fidelity = cos²(0.0873/2) = 0.9981",
        "Infidelity ≈ 1.9 × 10⁻³, comparable to many physical gate errors",
      ],
      result: "Small coherent errors in preparation give injected states with errors around 10⁻³. Fault-tolerant algorithms need T gates with errors of 10⁻¹⁰ or less, which is why the raw injected states must be distilled.",
    },
    {
      title: "The |CCZ⟩ state",
      setup: "Write out |CCZ⟩ = CCZ|+++⟩ and count the signs.",
      steps: [
        "|+++⟩ is the uniform superposition of the 8 basis states with amplitude 1/√8 = 0.354",
        "CCZ flips only the sign of |111⟩",
        "So |CCZ⟩ has seven amplitudes +0.354 and one −0.354",
        "One |CCZ⟩ injection applies a CCZ (and so a Toffoli) with Clifford corrections",
      ],
      result: "A single sign flip is enough to make a state magic. Factories that output |CCZ⟩ states directly avoid converting each Toffoli into separate T gates, which can lower the total cost of arithmetic-heavy algorithms such as factoring.",
    },
  ],
  practice: [
    { q: "Is |+⟩ a magic state?", a: "No; it is a stabilizer state." },
    { q: "Bloch vector of T|+⟩?", a: "(1/√2, 1/√2, 0)." },
    { q: "Max stabilizer fidelity of the T-type state?", a: "(1 + 1/√3)/2 ≈ 0.789." },
    { q: "Does depolarising noise of p = 0.35 leave |A⟩ magic?", a: "No; 0.65 × 1.414 = 0.92 < 1." },
    { q: "Who introduced the term magic state?", a: "Bravyi and Kitaev (2005)." },
    { q: "Can stabilizer operations create magic from stabilizer inputs?", a: "No." },
    {"q": "How many amplitudes of |CCZ⟩ are negative?", "a": "One, on |111⟩."},
    {"q": "Where do mixtures of stabilizer states lie on the Bloch sphere?", "a": "Inside the octahedron |x| + |y| + |z| ≤ 1."},
  ],
  tryIt: [
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Dictionary: magic state distillation", href: "/dictionary/magic-state-distillation" },
    { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" },
  ],
  sources: [
    { label: "S. Bravyi and A. Kitaev, “Universal quantum computation with ideal Clifford gates and noisy ancillas”, arXiv:quant-ph/0403025 (Physical Review A 71, 022316, 2005)", note: "Opened 13 Dec 2026. Defines |H⟩ = cos(π/8)|0⟩ + sin(π/8)|1⟩ and |T⟩ with Bloch vector (1,1,1)/√3, names them magic states, and gives distillation thresholds near 0.927 and 0.910 in fidelity, with output errors about 35ε³ and 5ε².", href: "https://arxiv.org/abs/quant-ph/0403025" },
    { label: "V. Veitch, S. A. H. Mousavian, D. Gottesman and J. Emerson, “The resource theory of stabilizer computation”, arXiv:1307.7171 (New Journal of Physics 16, 013009, 2014)", note: "Opened 13 Dec 2026. Treats magic as a resource, defines two measures of it, and uses them to bound the efficiency of magic-state distillation.", href: "https://arxiv.org/abs/1307.7171" },
    { label: "QuantumAtlas worked-example check", note: "Fidelities, Bloch vectors and noise thresholds computed in NumPy on 9 December 2026." },
  ],
};
