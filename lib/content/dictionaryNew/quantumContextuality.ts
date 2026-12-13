import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumContextuality: DictionaryTerm = {
  slug: "quantum-contextuality",
  term: "Quantum Contextuality",
  shortDefinition: "The fact that quantum measurement results cannot be explained by pre-existing values that do not depend on which other compatible measurements are made alongside; it is a more general cousin of Bell nonlocality and a proposed resource for quantum speed-ups.",
  category: "Core Principles",
  definition: "Contextuality is the finding that quantum outcomes cannot be thought of as values sitting in the system before measurement, waiting to be read off, if those values are required to be the same whatever else is measured at the same time. A set of measurements that can be done together without disturbing each other is called a context. Quantum mechanics predicts, and experiments confirm, that no single table of predetermined answers can match the quantum predictions across all contexts. Unlike Bell nonlocality, contextuality needs only one system, not two separated ones. It has been linked to the power of quantum computation: in some models, magic states that provide a speed-up are exactly those that show contextuality.",
  technicalDefinition: "A non-contextual hidden-variable model assigns to each observable A a value v(A) that does not depend on the context, i.e. the set of commuting observables measured with it, and that respects functional relations within each context: if C = f(A, B) for commuting A, B, then v(C) = f(v(A), v(B)). The Kochen–Specker theorem shows that no such assignment exists in Hilbert spaces of dimension d ≥ 3. State-independent proofs include the Peres–Mermin square in d = 4; state-dependent inequalities include KCBS for a qutrit, Σ_{i=1}^{5} P(i) ≤ 2 non-contextually versus √5 ≈ 2.236 quantumly. In the stabilizer formalism for odd-dimensional qudits, contextuality with respect to Pauli measurements is necessary for universal computation by magic-state injection (Howard, Wallman, Veitch and Emerson, 2014).",
  analogy: "Imagine a quiz where each question's answer is supposedly fixed in advance, and questions come in groups that can be asked together. Every group has a rule, for example that the three answers multiply to +1. Contextuality is the discovery that the rules are set so that no single answer sheet can satisfy all groups at once, yet nature's answers satisfy every group you actually ask.",
  useCases: [
    "Foundations: ruling out a broad class of hidden-variable theories",
    "Identifying resources for quantum computational advantage",
    "Device tests and randomness certification on a single system",
    "Understanding why some magic states enable universal computation",
  ],
  relatedTerms: [
    { slug: "kochen-specker-theorem", term: "Kochen–Specker Theorem" },
    { slug: "local-hidden-variables", term: "Local Hidden Variables" },
    { slug: "bell-inequality", term: "Bell Inequality" },
    { slug: "pauli-group", term: "Pauli Group" },
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
    { slug: "commutator", term: "Commutator" },
  ],
  misconceptions: [
    "Contextuality does not mean measurements disturb each other. The observables in a context commute and can be measured without mutual disturbance; the point is that their values still cannot be pre-assigned consistently across contexts.",
    "Contextuality is not the same as nonlocality. Nonlocality is a special case where the contexts are separated in space; contextuality can be shown on a single qutrit.",
    "A qubit cannot show Kochen–Specker contextuality with projective measurements. The theorem needs dimension 3 or more.",
  ],
  comparison: [
    "Contextuality versus nonlocality: Bell nonlocality uses space-like separation to justify that one party's choice cannot affect the other's value; contextuality assumes non-disturbance between compatible measurements on one system instead.",
    "State-independent versus state-dependent: the Peres–Mermin square shows contextuality for every state of two qubits; KCBS needs a particular qutrit state.",
    "Contextuality versus entanglement: Peres–Mermin works even on product states, so contextuality does not need entanglement.",
    "Contextual versus classical simulability: stabilizer circuits on qubits can still be contextual and yet efficiently simulable, so contextuality alone is necessary for some advantage results but not sufficient in every model.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Requires", value: "Dimension ≥ 3 (Kochen–Specker)" },
    { label: "Peres–Mermin", value: "9 observables, 6 contexts, two qubits" },
    { label: "KCBS (qutrit)", value: "Classical ≤ 2, quantum √5 ≈ 2.236" },
    { label: "Computation link", value: "Necessary for magic-state universality (qudits)" },
  ],
  article: [
    {
      h: "The Peres–Mermin square",
      p: [
        "Arrange nine two-qubit Pauli observables in a 3 × 3 grid so that the three in each row commute and the three in each column commute. With the rows XI, IX, XX / IY, YI, YY / XY, YX, ZZ, the product of each row is +I and the products of the columns are +I, +I and −I. Each observable has values ±1. Suppose a pre-assigned value v(·) existed for each of the nine, independent of whether it is measured as part of its row or its column. Multiplying all row products gives +1; multiplying all column products gives −1. But both are the product of the same nine numbers, each used once. The contradiction shows that no non-contextual assignment exists, for any state of the two qubits.",
        "Experiments have measured the six products and found values above the non-contextual bound: with trapped ions, ⟨χ⟩ between 5.23 and 5.46 against a bound of 4 across ten different states (Kirchmair et al., 2009), and in later tests with photons (Budroni et al. review).",
      ],
      formula: [
        "rows:     (XI)(IX)(XX) = +I,  (IY)(YI)(YY) = +I,  (XY)(YX)(ZZ) = +I",
        "columns:  (XI)(IY)(XY) = +I,  (IX)(YI)(YX) = +I,  (XX)(YY)(ZZ) = −I",
        "non-contextual values:  Π rows = +1  but  Π columns = −1",
        "KCBS:  Σ_{i=1}^{5} ⟨P_i⟩ ≤ 2  (non-contextual),  max quantum √5",
      ],
    },
    {
      h: "Contextuality as a computational resource",
      p: [
        "Fault-tolerant quantum computers often perform only Clifford operations natively and add magic states to reach universality. For qudits of odd prime dimension, the states that are useful as magic states are exactly those that violate a contextuality inequality built from Pauli measurements; non-contextual states can be simulated efficiently with a positive quasi-probability representation. For qubits the picture is more complicated, because stabilizer operations themselves can show contextuality, as the Peres–Mermin square does. Contextuality is therefore best seen as one ingredient of quantum advantage, not a complete explanation.",
      ],
    },
    {
      h: "Main results at a glance",
      table: {
        head: ["Result", "System", "What it shows"],
        rows: [
          ["Kochen–Specker (1967)", "Qutrit, 117 directions", "No non-contextual model in d ≥ 3"],
          ["Peres–Mermin square (1990)", "Two qubits, 9 observables", "State-independent contradiction"],
          ["KCBS (2008)", "One qutrit, 5 projectors", "Inequality 2 vs √5"],
          ["Howard et al. (2014)", "Odd-dimensional qudits", "Contextuality needed for magic-state universality"],
        ],
        caption: "Dates and counts from the papers listed below; KCBS is stated in the original paper as a sum of five probabilities, at most 2 classically and √5 quantum mechanically.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the Peres–Mermin products",
      setup: "Compute the six row and column products of the square XI, IX, XX / IY, YI, YY / XY, YX, ZZ as 4 × 4 matrices.",
      steps: [
        "Row 3: (XY)(YX) = (XY)⊗(YX) = (iZ)⊗(−iZ) = Z⊗Z; times ZZ gives I",
        "Column 3: (XX)(YY)(ZZ) = (XYZ)⊗(XYZ) = (iI)⊗(iI) = −I",
        "All other row and column products are +I (checked numerically)",
        "Sum of exponents: rows contribute +1 three times, columns +1, +1, −1",
      ],
      result: "One minus sign in one column is enough for the contradiction. The algebra is five lines, yet it rules out every non-contextual hidden-variable model for two qubits, independent of the state.",
    },
    {
      title: "The KCBS pentagram reaches √5",
      setup: "Build five unit vectors in 3D, v_j = (cos θ, sin θ cos(4πj/5), sin θ sin(4πj/5)), with cos²θ = cos(π/5)/(1 + cos(π/5)). Use the state (1, 0, 0).",
      steps: [
        "Neighbouring vectors are orthogonal: v_j · v_(j+1) = 0 for all j (checked numerically), so neighbouring projectors are compatible and exclusive",
        "Each probability: P_j = cos²θ = 0.809/1.809 = 0.4472",
        "Sum: 5 × 0.4472 = 2.236 = √5",
        "Non-contextual models: at most two non-neighbouring outcomes can be 1 in a 5-cycle, so the sum is ≤ 2",
      ],
      result: "A single qutrit exceeds the classical bound by about 12%. No second party or spatial separation is needed, which makes such tests natural for single trapped ions or photons with three paths.",
    },
    {
      title: "Why a qubit cannot do this",
      setup: "Try to build a Kochen–Specker contradiction from projective measurements on a single qubit.",
      steps: [
        "Every projective qubit measurement is a pair of opposite Bloch directions {n, −n}",
        "Two different measurements share no projector, so there are no overlapping contexts",
        "Assign 1 to one direction of each pair and 0 to the other, arbitrarily: no rule is ever violated",
      ],
      result: "Contextuality needs contexts that share an observable, which requires dimension at least 3. That is why the Peres–Mermin square uses two qubits (d = 4) and KCBS uses a qutrit.",
    },
  ],
  practice: [
    { q: "What is the product of the three column-3 observables XX, YY, ZZ?", a: "−I." },
    { q: "What dimension is needed for a Kochen–Specker proof?", a: "At least 3." },
    { q: "How many contexts does the Peres–Mermin square have?", a: "6: three rows and three columns." },
    { q: "Does the Peres–Mermin argument depend on the state?", a: "No. It is state-independent." },
    { q: "Classical bound of the KCBS sum?", a: "2." },
    { q: "Is contextuality possible without entanglement?", a: "Yes. A single qutrit shows it." },
  ],
  tryIt: [
    { label: "Bell Inequality Lab", href: "/bell-inequality-lab" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Lesson: quantum interpretations", href: "/learn/quantum-interpretations" },
    { label: "Dictionary: Pauli group", href: "/dictionary/pauli-group" },
    { label: "Dictionary: magic state distillation", href: "/dictionary/magic-state-distillation" },
  ],
  sources: [
    { label: "N. D. Mermin, “Simple unified form for the major no-hidden-variables theorems”, Physical Review Letters 65, 3373 (1990)", note: "Opened 13 Dec 2026. Abstract page: two examples that simplify the Kochen–Specker theorem with far fewer observables and no complicated geometry.", href: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.65.3373" },
    { label: "A. A. Klyachko, M. A. Can, S. Binicioğlu and A. S. Shumovsky, “A simple test for hidden variables in spin-1 system”, arXiv:0706.0126 (Physical Review Letters 101, 020403, 2008)", note: "Opened 13 Dec 2026. Five observables on a pentagram of orthogonal directions in a spin-1 system: the sum of five projector probabilities is at most 2 for hidden-variable models, and reaches √5 ≈ 2.236 quantum mechanically.", href: "https://arxiv.org/abs/0706.0126" },
    { label: "M. Howard, J. Wallman, V. Veitch and J. Emerson, “Contextuality supplies the magic for quantum computation”, arXiv:1401.4174 (Nature 510, 351, 2014)", note: "Opened 13 Dec 2026. For qudits of odd prime dimension, contextuality with respect to stabilizer measurements is a necessary resource for universal quantum computation by magic-state distillation.", href: "https://arxiv.org/abs/1401.4174" },
    { label: "G. Kirchmair, F. Zähringer, R. Gerritsma et al., “State-independent experimental test of quantum contextuality”, arXiv:0904.1655 (Nature, DOI 10.1038/nature08172)", note: "Opened 13 Dec 2026. Trapped-ion test of the Peres–Mermin square: measured the six row and column products, with ⟨χ⟩ from 5.23 to 5.46 across ten states against the non-contextual bound 4.", href: "https://arxiv.org/abs/0904.1655" },
    { label: "C. Budroni, A. Cabello, O. Gühne, M. Kleinmann and J.-Å. Larsson, “Kochen–Specker contextuality”, arXiv:2102.13036 (Reviews of Modern Physics, DOI 10.1103/RevModPhys.94.045007)", note: "Opened 13 Dec 2026. Review: there is no Kochen–Specker set for d = 2 because explicit non-contextual assignments exist for all qubit projectors; the KCBS inequality has non-contextual bound −3 and quantum value 5 − 4√5; describes Peres–Mermin tests with trapped ions and with photons.", href: "https://arxiv.org/abs/2102.13036" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
