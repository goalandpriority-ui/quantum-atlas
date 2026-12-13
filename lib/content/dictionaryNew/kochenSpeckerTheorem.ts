import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const kochenSpeckerTheorem: DictionaryTerm = {
  slug: "kochen-specker-theorem",
  term: "Kochen–Specker Theorem",
  shortDefinition: "A 1967 theorem showing that, in any quantum system of dimension 3 or more, it is impossible to assign definite yes/no values to all projective measurements in a way that is independent of context and respects quantum rules for compatible measurements.",
  category: "Core Principles",
  definition: "The Kochen–Specker theorem is a no-go result about hidden variables. It asks whether every quantum measurement could secretly have a predetermined answer, with the answer to each question the same no matter which other compatible questions are asked alongside it. For a qutrit or anything larger, the answer is no. The proof is a geometric puzzle: choose a finite set of directions in three-dimensional space, group them into orthogonal triples, and require exactly one direction in each triple to be marked “yes”. Kochen and Specker found a set of directions for which this is impossible. The theorem is the founding result of quantum contextuality.",
  technicalDefinition: "Let H have dimension d ≥ 3. A Kochen–Specker colouring is a function v from a set S of unit vectors (rays) to {0, 1} such that for every orthonormal basis B ⊆ S, Σ_{u∈B} v(u) = 1, and v(u) = v(u′) = 1 is impossible for orthogonal u, u′. The theorem states that there exist finite sets S for which no such colouring exists. Kochen and Specker's original set in ℝ³ had 117 vectors; later constructions include Peres's 33 vectors in d = 3, and Cabello, Estebaranz and García-Alcaine's 18 vectors forming 9 bases in d = 4, with a simple parity proof. Gleason's theorem (1957) implies the same conclusion for the full continuum of rays, but non-constructively. In d = 2 colourings always exist: there is no Kochen–Specker set, and explicit non-contextual value assignments exist for all qubit projectors.",
  analogy: "Picture a set of light switches wired into overlapping groups of three, with the rule that in every group exactly one switch is on. For some wirings you can set the switches to obey the rule; for the Kochen–Specker wiring you cannot, however long you try. Quantum mechanics behaves as if the switches are only set when you look at one group, and then always obeys the rule.",
  useCases: [
    "Ruling out non-contextual hidden-variable theories",
    "Designing state-independent contextuality tests",
    "Building certified randomness protocols on single systems",
    "Teaching how quantum measurement differs from reading pre-existing values",
  ],
  relatedTerms: [
    { slug: "quantum-contextuality", term: "Quantum Contextuality" },
    { slug: "local-hidden-variables", term: "Local Hidden Variables" },
    { slug: "projector", term: "Projector" },
    { slug: "orthonormal-basis", term: "Orthonormal Basis" },
    { slug: "bell-inequality", term: "Bell Inequality" },
    { slug: "qudit", term: "Qudit" },
  ],
  misconceptions: [
    "The theorem does not rule out every hidden-variable theory. Contextual theories, such as Bohmian mechanics, remain possible; the theorem forbids only non-contextual ones.",
    "It does not apply to a single qubit. In two dimensions a consistent assignment always exists.",
    "It is not an experimental statement by itself. It is a mathematical result about assignments; experiments test related inequalities, which require care with imperfect compatibility.",
  ],
  comparison: [
    "Kochen–Specker versus Bell's theorem: Bell assumes locality and needs two separated systems and an entangled state; Kochen–Specker assumes non-contextuality and works for a single system in any state.",
    "Kochen–Specker versus Gleason's theorem: Gleason shows that any consistent probability assignment to all projectors in d ≥ 3 must come from a density matrix, which already excludes 0/1 assignments; Kochen–Specker gives a finite, explicit set where 0/1 assignments fail.",
    "Original 117-vector proof versus 18-vector parity proof: both show impossibility; the 18-vector proof in d = 4 is short enough to check by counting.",
    "Kochen–Specker sets versus contextuality inequalities: KS sets show logical impossibility; inequalities such as KCBS give a numerical bound that experiments can violate with noisy data.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Dimension", value: "Holds for d ≥ 3, fails for d = 2" },
    { label: "Original proof", value: "117 vectors in ℝ³ (1967)" },
    { label: "Peres set in d = 3", value: "33 vectors" },
    { label: "Parity proof", value: "18 vectors, 9 bases in d = 4" },
  ],
  article: [
    {
      h: "The colouring puzzle",
      p: [
        "A projective measurement in d = 3 corresponds to an orthonormal basis of three directions. Exactly one outcome occurs, so a predetermined value for each direction must mark exactly one of the three as 1 and the others 0. Non-contextuality demands that a direction belonging to two different bases receives the same value in both. The theorem constructs a set of directions, heavily interlinked by shared members, for which every attempt to mark them runs into a basis with zero or two marked directions.",
        "Shared directions are essential. Two bases that share a direction correspond to two measurements that can both include the same projector, the same yes/no question, while differing in the other questions asked. Quantum mechanics says the probability of that shared answer is the same in both contexts, so a hidden-variable model naturally wants its value to be the same too. Kochen and Specker showed that this natural wish cannot be satisfied.",
      ],
    },
    {
      h: "The 18-vector parity proof",
      p: [
        "In four dimensions, Cabello, Estebaranz and García-Alcaine found 18 vectors arranged in 9 orthonormal bases of 4 vectors each, such that every vector appears in exactly two bases. A valid colouring needs exactly one 1 in each basis, so the total count of 1s, summed basis by basis, is 9. But each vector marked 1 is counted twice, once for each basis it belongs to, so the same total must be even. Nine is odd, so no colouring exists. The argument needs nothing beyond counting once the vectors are given (the 18 vectors are listed in Cabello, Estebaranz and García-Alcaine's paper).",
      ],
      formula: [
        "Σ_{u ∈ B} v(u) = 1  for every basis B",
        "Σ_B Σ_{u∈B} v(u) = 9  (one per basis)",
        "= 2 × #{u : v(u) = 1}  (each vector in two bases)  →  even",
        "9 is odd  ⇒  no non-contextual colouring",
      ],
    },
    {
      h: "Known Kochen–Specker sets",
      table: {
        head: ["Construction", "Dimension", "Vectors", "Bases"],
        rows: [
          ["Kochen–Specker (1967)", "3", "117", "Not reproduced here"],
          ["Peres (1991)", "3", "33", "Not reproduced here"],
          ["Cabello–Estebaranz–García-Alcaine (1996)", "4", "18", "9"],
        ],
        caption: "Counts from the Stanford Encyclopedia of Philosophy entry and Cabello et al. In d = 3 many proofs use incomplete bases (pairs and triples of orthogonal vectors).",
      },
    },
  ],
  workedExamples: [
    {
      title: "Counting the parity contradiction",
      setup: "Suppose 9 bases of 4 vectors each are built from 18 vectors, each vector in exactly two bases. Can each basis have exactly one vector valued 1?",
      steps: [
        "Count the slots: 9 bases × 4 = 36 = 18 vectors × 2 appearances",
        "Required number of 1s, counted per basis: 9",
        "If k vectors are valued 1, the per-basis count is 2k",
        "2k = 9 has no integer solution",
      ],
      result: "No assignment can work, whatever the details of the vectors, as long as such an arrangement exists in Hilbert space. Finding vectors that realise the arrangement with true orthogonality is the hard part, and it is only possible in d ≥ 3.",
    },
    {
      title: "The Peres–Mermin square as a Kochen–Specker proof",
      setup: "Use the 9 two-qubit observables XI, IX, XX / IY, YI, YY / XY, YX, ZZ. Each row and column is a context.",
      steps: [
        "Row products are +I, +I, +I; column products are +I, +I, −I (checked numerically)",
        "Pre-assigned ±1 values would make the product of all row products equal the product of all column products",
        "But +1 ≠ −1",
      ],
      result: "This is a state-independent Kochen–Specker contradiction in d = 4 that uses observables instead of rays. Its operator form makes it easy to test on two-qubit hardware: measure each context with commuting Pauli measurements and multiply.",
    },
    {
      title: "A consistent qubit model",
      setup: "A qubit admits a non-contextual hidden-variable model, because no Kochen–Specker set exists in d = 2. A simple model of that kind: the hidden variable is a unit vector λ, chosen uniformly at random; a measurement along direction n gives +1 if (λ + m)·n > 0, where m is the state's Bloch vector.",
      steps: [
        "Each measurement direction n gets a definite answer that depends only on n, λ and the state",
        "For uniform λ, the projection λ·n is uniform on [−1, 1], so P(+1) = P(λ·n > −m·n) = (1 + m·n)/2, the quantum prediction (a 400,000-sample simulation agrees to three decimals)",
        "Opposite directions n and −n always get opposite answers, as a valid assignment needs",
      ],
      result: "For a single qubit a non-contextual hidden-variable model reproduces every projective measurement. The Kochen–Specker obstruction starts only in three dimensions.",
    },
  ],
  practice: [
    { q: "Does the Kochen–Specker theorem rule out Bohmian mechanics?", a: "No. Bohmian mechanics is contextual." },
    { q: "Why does a qubit escape the theorem?", a: "Its bases never share a direction, so no conflicting constraints arise." },
    { q: "In the 18-vector proof, why is the number of 1s required to be even?", a: "Each vector valued 1 appears in two bases and is counted twice." },
    { q: "Which earlier theorem implies Kochen–Specker non-constructively?", a: "Gleason's theorem (1957)." },
    { q: "What does a KS colouring require of each orthonormal basis?", a: "Exactly one vector valued 1." },
  ],
  tryIt: [
    { label: "Bell Inequality Lab", href: "/bell-inequality-lab" },
    { label: "Lesson: quantum interpretations", href: "/learn/quantum-interpretations" },
    { label: "Dictionary: quantum contextuality", href: "/dictionary/quantum-contextuality" },
    { label: "Dictionary: projector", href: "/dictionary/projector" },
    { label: "Dictionary: orthonormal basis", href: "/dictionary/orthonormal-basis" },
  ],
  sources: [
    { label: "C. Held, “The Kochen–Specker theorem”, Stanford Encyclopedia of Philosophy", note: "Opened 13 Dec 2026. The original Kochen–Specker proof (1967) uses 117 observables in three dimensions; Peres's uses 33; Cabello, Estebaranz and García-Alcaine (1996) use 18 rays in four dimensions arranged in 9 bases, each ray appearing twice; the theorem is stated for dimension 3 and above.", href: "https://plato.stanford.edu/entries/kochen-specker/" },
    { label: "A. Cabello, J. M. Estebaranz and G. García-Alcaine, “Bell–Kochen–Specker theorem: a proof with 18 vectors”, arXiv:quant-ph/9706009 (DOI 10.1016/0375-9601(96)00134-X)", note: "Opened 13 Dec 2026. A state-independent proof of the theorem with 18 four-dimensional vectors, a record at the time.", href: "https://arxiv.org/abs/quant-ph/9706009" },
    { label: "C. Budroni, A. Cabello, O. Gühne, M. Kleinmann and J.-Å. Larsson, “Kochen–Specker contextuality”, arXiv:2102.13036 (Reviews of Modern Physics, DOI 10.1103/RevModPhys.94.045007)", note: "Opened 13 Dec 2026. Review: there is no Kochen–Specker set for d = 2 because explicit non-contextual assignments exist for all qubit projectors; the KCBS inequality has non-contextual bound −3 and quantum value 5 − 4√5; describes Peres–Mermin tests with trapped ions and with photons.", href: "https://arxiv.org/abs/2102.13036" },
    { label: "QuantumAtlas worked-example check", note: "Peres–Mermin products recomputed in NumPy on 9 December 2026." },
  ],
};
