import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const entanglementEntropy: DictionaryTerm = {
  slug: "entanglement-entropy",
  term: "Entanglement Entropy",
  shortDefinition: "The von Neumann entropy of one part of a pure state, S(A) = −Tr ρ_A log₂ ρ_A; it measures how entangled that part is with the rest, and how it scales with region size (area law or volume law) decides whether a system is easy to simulate classically.",
  category: "Core Principles",
  definition: "Entanglement entropy measures how much one part of a quantum system is entangled with the rest, when the whole system is in a pure state. Split the system into two parts, A and B, throw away B, and compute the entropy of what is left. If A and B are unentangled, A on its own is in a pure state and the entropy is zero. The more entangled they are, the more mixed A looks and the higher the entropy, up to one bit per qubit of the smaller part. In many-body physics and quantum computing, the key question is how this entropy grows as region A gets bigger: slowly (an area law) for typical ground states, which classical tensor-network methods can handle, or in proportion to the region's size (a volume law) for random states, which they cannot.",
  technicalDefinition: "For a pure state |ψ⟩_AB, S_A = S(ρ_A) = −Tr(ρ_A log₂ ρ_A) with ρ_A = Tr_B |ψ⟩⟨ψ|. It equals S_B and the Shannon entropy of the squared Schmidt coefficients. Bounds: 0 ≤ S_A ≤ min(n_A, n_B) bits for qubit registers. Rényi entropies S_α = (1 − α)⁻¹ log₂ Tr ρ_A^α are often used; S₂ = −log₂ Tr ρ_A² is accessible via randomized measurements. Area law: ground states of gapped local Hamiltonians in 1D have S_A bounded by a constant independent of |A| (Hastings, 2007); critical 1D systems show logarithmic growth, S ≈ (c/3) log₂ ℓ (for a block in an infinite chain, with c the central charge). Haar-random states obey the Page result: for d_A ≤ d_B, ⟨S_A⟩ ≈ ln d_A − d_A/(2d_B) nats. For mixed global states, S_A no longer measures entanglement alone.",
  analogy: "Picture a long necklace where some beads are tied by invisible threads to beads elsewhere. Cut the necklace in two and count the threads you cut. In an area-law state, only threads near the cut cross it, so the count stays small however long the pieces. In a volume-law state, beads everywhere are tied across the cut, and the count grows with the length of the piece.",
  useCases: [
    "Deciding whether tensor-network simulation of a circuit or material will be cheap",
    "Characterising phases of matter and quantum critical points",
    "Tracking entanglement growth after a quench or in random circuits",
    "Measuring entanglement in experiments via Rényi-2 entropy",
  ],
  relatedTerms: [
    { slug: "von-neumann-entropy", term: "Von Neumann Entropy" },
    { slug: "schmidt-decomposition", term: "Schmidt Decomposition" },
    { slug: "partial-trace", term: "Partial Trace" },
    { slug: "concurrence", term: "Concurrence" },
    { slug: "w-state", term: "W State" },
    { slug: "random-circuit-sampling", term: "Random Circuit Sampling" },
  ],
  misconceptions: [
    "Entanglement entropy is not a property of a state alone; it depends on how the system is split. A GHZ state has 1 bit across every cut; a W state has different values for different cuts.",
    "For a mixed global state, S_A is not an entanglement measure. Two independent maximally mixed qubits give S_A = 1 with no entanglement at all.",
    "A volume law does not mean the state is useful. Random states have near-maximal entanglement entropy but are not good resources for most algorithms.",
  ],
  comparison: [
    "Entanglement entropy versus von Neumann entropy: the formula is the same; entanglement entropy is the special case of von Neumann entropy applied to a subsystem of a pure state.",
    "Von Neumann versus Rényi-2 entanglement entropy: S₂ ≤ S₁, and S₂ needs only Tr ρ_A², which can be measured with randomized measurements or two copies. S₁ has the operational meaning of distillable entanglement.",
    "Area law versus volume law: area-law states can be stored efficiently as matrix product states with bounded bond dimension; volume-law states need bond dimension exponential in the cut size.",
    "Entanglement entropy versus concurrence: concurrence is specific to two qubits and works for mixed states; entanglement entropy works for any split of any pure state.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Definition", value: "S_A = −Tr ρ_A log₂ ρ_A, pure global state" },
    { label: "Maximum (qubits)", value: "min(n_A, n_B) bits" },
    { label: "Page value, 10 qubits split 5|5", value: "≈ 4.28 bits" },
    { label: "Matrix product state bond dimension", value: "χ ≥ 2^(S_A) roughly" },
  ],
  article: [
    {
      h: "Entropy across a cut",
      p: [
        "Entanglement entropy depends on where the cut is made. For a GHZ state (|00…0⟩ + |11…1⟩)/√2, any cut gives exactly 1 bit: the two branches are distinguished by every subsystem, and nothing more. For a W state of four qubits, cutting one qubit off gives 0.811 bits, while cutting in the middle gives 1 bit. For a one-dimensional cluster state, every cut between neighbours gives 1 bit, because only the bond across the cut carries entanglement. These differences are the fingerprint of different kinds of multi-qubit entanglement.",
        "For simulation the important number is the entropy, and more precisely the spectrum of Schmidt coefficients, across every cut of a chosen ordering. A matrix product state can represent the state exactly with bond dimension equal to the Schmidt rank; if the entropy is S, a bond dimension of a few times 2^S usually captures it well. Random circuits quickly push S towards the maximum, n/2 bits at the middle cut, which is why their classical simulation cost grows exponentially with depth until saturation.",
      ],
      formula: [
        "S_A = −Tr ρ_A log₂ ρ_A = −Σ_k λ_k² log₂ λ_k²",
        "S_α = (1 − α)⁻¹ log₂ Tr ρ_A^α,   S₂ = −log₂ Tr ρ_A²",
        "area law (1D gapped):  S_A ≤ const",
        "Page:  ⟨S_A⟩ ≈ ln d_A − d_A/(2 d_B)  nats  (d_A ≤ d_B)",
      ],
    },
    {
      h: "Measuring it in the lab",
      p: [
        "Von Neumann entropy needs the full spectrum of ρ_A, which needs tomography of region A. The Rényi-2 entropy needs only Tr ρ_A², the purity, and can be measured by preparing two copies of the state and interfering them, or by applying random single-qubit rotations and analysing bit-string correlations. Experiments with cold atoms in optical lattices (two-copy interference) and trapped ions (randomized measurements) have measured Rényi entropies of subsystems (Islam et al., 2015; Brydges et al.). Because S₂ ≤ S₁, a measured S₂ is a lower bound on the von Neumann entanglement entropy.",
      ],
    },
    {
      h: "Entanglement entropy of standard states",
      table: {
        head: ["State", "Cut", "Entropy (bits)"],
        rows: [
          ["Product state", "Any", "0"],
          ["Bell pair", "1 | 1", "1"],
          ["GHZ, any n", "Any", "1"],
          ["4-qubit W state", "1 | 3", "0.811"],
          ["4-qubit W state", "2 | 2", "1"],
          ["4-qubit linear cluster", "Any cut between neighbours", "1"],
          ["Random 10-qubit state", "5 | 5", "≈ 4.28 (maximum 5)"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "How entangled is a random state?",
      setup: "Draw 50 Haar-random 10-qubit states and compute the entanglement entropy across the middle (5 | 5) cut. Compare with Page's formula.",
      steps: [
        "Reshape each 1,024-amplitude vector into a 32 × 32 matrix C and compute ρ_A = CC†",
        "Average entropy over 50 samples: 4.276 bits",
        "Page: (ln 32 − 32/64)/ln 2 = (3.466 − 0.5)/0.693 = 4.279 bits",
        "Maximum possible: 5 bits",
      ],
      result: "Random states sit within about 0.72 bits of the maximum, and the deficit stays roughly constant as n grows. Circuits that look random therefore saturate entanglement quickly, which is what makes them expensive for tensor-network simulators.",
    },
    {
      title: "W state: the cut matters",
      setup: "|W₄⟩ = (|0001⟩ + |0010⟩ + |0100⟩ + |1000⟩)/2. Compute the entropy for the 1 | 3 and 2 | 2 cuts.",
      steps: [
        "1 | 3: the first qubit is |1⟩ with probability ¼, so S = h(¼) = 0.811 bits",
        "2 | 2: ρ_A has weight ½ on |00⟩ and ½ on (|01⟩ + |10⟩)/√2, so S = 1 bit",
        "GHZ₄ gives 1 bit for both cuts",
      ],
      result: "The W state spreads its entanglement more evenly, which is also why it is more robust: losing one qubit of a W state leaves the rest entangled, while losing one qubit of a GHZ state leaves the rest classically correlated only.",
    },
    {
      title: "Von Neumann versus Rényi-2",
      setup: "A subsystem has eigenvalues (0.7, 0.2, 0.1). Compute S₁ and S₂.",
      steps: [
        "S₁ = −(0.7 log₂ 0.7 + 0.2 log₂ 0.2 + 0.1 log₂ 0.1) = 1.157 bits",
        "Tr ρ² = 0.49 + 0.04 + 0.01 = 0.54",
        "S₂ = −log₂ 0.54 = 0.889 bits",
      ],
      result: "S₂ is lower, as it always is. An experiment that measures S₂ = 0.889 has proved at least that much entanglement entropy, but the true von Neumann value may be noticeably higher.",
    },
  ],
  practice: [
    { q: "Entanglement entropy of a 6-qubit GHZ state across a 3 | 3 cut?", a: "1 bit." },
    { q: "Maximum entanglement entropy for a 4 | 8 qubit cut?", a: "4 bits." },
    { q: "Is S_A = S_B for a pure global state?", a: "Yes." },
    { q: "Which is larger, S₁ or S₂?", a: "S₁ (or equal, for a flat spectrum)." },
    { q: "What does an area law mean in one dimension?", a: "Entropy of a block stays bounded as the block grows." },
  ],
  tryIt: [
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Random Circuit Sampling Lab", href: "/random-circuit-sampling-lab" },
    { label: "Lesson: multi-qubit systems and tensor products", href: "/learn/multi-qubit-systems-tensor-products" },
    { label: "Dictionary: von Neumann entropy", href: "/dictionary/von-neumann-entropy" },
    { label: "Dictionary: W state", href: "/dictionary/w-state" },
  ],
  sources: [
    { label: "D. N. Page, “Average entropy of a subsystem”, arXiv:gr-qc/9305007 (Physical Review Letters, DOI 10.1103/PhysRevLett.71.1291)", note: "Opened 13 Dec 2026. For a random pure state of dimension mn, the average entropy of the smaller subsystem is approximately ln m − m/(2n) for 1 ≪ m ≤ n.", href: "https://arxiv.org/abs/gr-qc/9305007" },
    { label: "M. B. Hastings, “An area law for one dimensional quantum systems”, arXiv:0705.2024 (J. Stat. Mech. P08024, 2007)", note: "Opened 13 Dec 2026. Proves that ground states of gapped, local one-dimensional systems obey an area law and can be approximated by matrix product states.", href: "https://arxiv.org/abs/0705.2024" },
    { label: "R. Islam, R. Ma, P. M. Preiss, M. E. Tai, A. Lukin, M. Rispoli and M. Greiner, “Measuring entanglement entropy through the interference of quantum many-body twins”, arXiv:1509.01160 (Nature 528, 77, 2015)", note: "Opened 13 Dec 2026. Interferes two identical copies of a many-body state of ultracold atoms in an optical lattice to measure purity, Rényi entanglement entropy and mutual information.", href: "https://arxiv.org/abs/1509.01160" },
    { label: "T. Brydges, A. Elben, P. Jurcevic et al., “Probing entanglement entropy via randomized measurements”, arXiv:1806.05747 (Science, DOI 10.1126/science.aau4963)", note: "Opened 13 Dec 2026. Measures the entropy of different parts of a quantum system from statistical correlations between randomised measurements, an approach usable for up to several tens of qubits.", href: "https://arxiv.org/abs/1806.05747" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
