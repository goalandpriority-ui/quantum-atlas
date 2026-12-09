import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const magicStateCultivation: DictionaryTerm = {
  slug: "magic-state-cultivation",
  term: "Magic State Cultivation",
  shortDefinition: "A method, introduced by Gidney, Shutty and Jones in 2024, for preparing high-quality T states inside a single surface-code patch by gradually growing one state in size and reliability, instead of distilling many noisy copies in a large factory.",
  category: "Error Correction",
  definition: "Surface codes make Clifford gates cheap, but a universal quantum computer also needs a non-Clifford gate, usually the T gate. The standard route is to prepare special 'magic' T states and consume them. Making those states good enough has traditionally been expensive: magic-state distillation takes many noisy copies and combines them in a dedicated factory, which can occupy a large fraction of a machine's qubits. Magic state cultivation takes a different approach. In the words of its authors, it gradually grows the size and reliability of one state, starting from an injected T state and ending with a state protected at full surface-code distance. Its authors estimate that cultivation fits inside one surface-code patch and costs about as many physical gates as a lattice-surgery CNOT of similar reliability. They also suggest that, with good enough hardware, further distillation might not be needed. These are estimates from a 2024 preprint based on simulations, not yet demonstrated results.",
  technicalDefinition: "Cultivation targets the state |T⟩ = T|+⟩. A useful fact behind all T-state checking is that |T⟩ is the +1 eigenstate of the Clifford operator (X + Y)/√2, so its correctness can be tested with Clifford operations, which surface codes perform fault-tolerantly. The authors (Gidney, Shutty, Jones, arXiv:2409.17595) describe it as refining ideas from Knill (1996), Jones (2016), Chamberland (2020), Gidney (2023, 2024), Bombin (2024) and Hirano (2024). They estimate the infidelity from injection to idling at distance 15 with a mix of state-vector simulation, stabilizer simulation, error enumeration and Monte Carlo sampling, and report that cultivation reaches logical error rates as low as 2 × 10⁻⁹ at 10⁻³ uniform depolarising circuit noise, or 4 × 10⁻¹¹ at 5 × 10⁻⁴, using an order of magnitude fewer qubit-rounds than prior work.",
  analogy: "Instead of growing a hundred seedlings and keeping the healthiest one (distillation), you grow a single plant, checking it as it goes and moving it into a bigger pot as it gets stronger, until it is ready for the field.",
  useCases: [
    "Producing T states for fault-tolerant algorithms with fewer qubits",
    "Reducing or replacing magic-state distillation factories",
    "Resource estimates for factoring and chemistry algorithms",
    "Designing surface-code layouts where every patch can make its own T states",
  ],
  relatedTerms: [
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
    { slug: "magic-state", term: "Magic State" },
    { slug: "t-gate", term: "T Gate" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "lattice-surgery", term: "Lattice Surgery" },
    { slug: "eastin-knill-theorem", term: "Eastin–Knill Theorem" },
  ],
  misconceptions: [
    "Cultivation is not yet a demonstrated technology. The numbers are simulation-based estimates in a 2024 preprint.",
    "It is not a free lunch for every noise level. The reported figures assume uniform depolarising circuit noise of 10⁻³ or 5 × 10⁻⁴; real devices with other noise need their own analysis.",
    "It does not make T gates free. The authors compare its cost to a lattice-surgery CNOT, which is cheap but not zero.",
    "It does not remove the need for low physical error. Its output quality improves strongly as circuit noise falls, and degrades as it rises.",
  ],
  comparison: [
    "Cultivation versus distillation: distillation combines many noisy states into fewer good ones in a factory; cultivation grows and checks a single state in one patch.",
    "Cultivation versus injection: injection alone gives a T state only as good as the physical operations; cultivation adds checks and growth to suppress errors.",
    "Cultivation versus transversal T: transversal T needs a code like the 15-qubit Reed–Muller code; cultivation works within surface-code architectures.",
    "Cultivation versus code switching: both aim to avoid large factories; cultivation stays within a surface-code patch.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Introduced", value: "Gidney, Shutty, Jones, arXiv September 2024" },
    { label: "Reported logical error", value: "2 × 10⁻⁹ at 10⁻³ circuit noise; 4 × 10⁻¹¹ at 5 × 10⁻⁴" },
    { label: "Claimed footprint", value: "Fits inside one surface-code patch" },
    { label: "Claimed cost", value: "About the gates of a lattice-surgery CNOT; ~10× fewer qubit-rounds than prior work" },
  ],
  article: [
    {
      h: "Checking a non-Clifford state with Clifford operations",
      p: [
        "The key mathematical fact is simple. The T state T|+⟩ is an eigenstate of the operator (X + Y)/√2, which is itself a Clifford operation: conjugating by it swaps X and Y and flips the sign of Z. So a circuit made only of Clifford gates, which the code can do fault-tolerantly, can test whether a supposed T state really is one. If the test fails, the state is thrown away. Because a single error tends to fail the test, surviving states have error rates far below the physical error rate.",
        "Cultivation, as its abstract describes, grows one state in size and reliability until it is idling in a surface-code patch; the paper's estimates run from injection to idling at distance 15. The paper reports that halving the circuit noise from 10⁻³ to 5 × 10⁻⁴ improves the achievable logical error from 2 × 10⁻⁹ to 4 × 10⁻¹¹, a factor of 50, which its authors call a strong response to improvements in physical noise.",
      ],
      formula: [
        "|T⟩ = T|+⟩ = (|0⟩ + e^{iπ/4}|1⟩)/√2",
        "(X + Y)/√2 · |T⟩ = |T⟩",
        "(X + Y)/√2:  X → Y,  Y → X,  Z → −Z  (a Clifford operation)",
      ],
    },
    {
      h: "Reported performance (Gidney, Shutty, Jones 2024)",
      table: {
        head: ["Uniform depolarising circuit noise", "Reported T-state logical error", "Notes"],
        rows: [
          ["10⁻³", "As low as 2 × 10⁻⁹", "Order of magnitude fewer qubit-rounds than prior work"],
          ["5 × 10⁻⁴", "4 × 10⁻¹¹", "Halving noise improves output by a factor of 50"],
        ],
        caption: "Figures quoted from the arXiv abstract; estimates combine several simulation methods and are not experimental results.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Verifying the Clifford check",
      setup: "Show numerically that T|+⟩ is a +1 eigenstate of A = (X + Y)/√2, and that A maps Paulis to Paulis.",
      steps: [
        "A · T|+⟩ = T|+⟩ (checked with 2 × 2 matrices)",
        "A X A† = Y, A Y A† = X, A Z A† = −Z",
        "So A is a Clifford operation, and measuring it needs only Clifford gates",
      ],
      result: "A non-Clifford state can be tested with Clifford tools. This is the property that lets checking happen inside a code where Clifford operations are fault tolerant, and it underlies both distillation and cultivation.",
    },
    {
      title: "How many T gates can an algorithm afford?",
      setup: "Using the reported error per T state, estimate the expected number of faulty T states for algorithms needing 10⁶, 10⁸ and 10¹⁰ T gates.",
      steps: [
        "At 2 × 10⁻⁹: 0.002, 0.2 and 20 expected faults",
        "At 4 × 10⁻¹¹: 0.00004, 0.004 and 0.4 expected faults",
        "An algorithm with 10⁸ T gates is comfortable at 5 × 10⁻⁴ noise but marginal at 10⁻³",
      ],
      result: "The physical error rate decides which algorithms cultivation alone can support. For the largest algorithms, either lower physical noise or extra distillation on top would be needed.",
    },
    {
      title: "How steeply output improves with noise",
      setup: "The reported error falls from 2 × 10⁻⁹ to 4 × 10⁻¹¹ when circuit noise halves. Find the effective exponent k in ε_out ∝ p^k.",
      steps: [
        "Ratio: 2 × 10⁻⁹ / 4 × 10⁻¹¹ = 50",
        "k = log₂ 50 ≈ 5.6",
        "For comparison, a distance-11 surface-code memory has leading behaviour ∝ p⁶",
      ],
      result: "Output quality scales roughly like the sixth power of physical noise between these two points, so modest hardware improvements pay off heavily. (The exponent is our arithmetic from two reported points, not a claim of the paper.)",
    },
    {
      title: "Footprint in qubits",
      setup: "The paper's estimates run to a distance-15 surface-code patch. How many physical qubits is a rotated distance-15 patch, including measurement qubits?",
      steps: [
        "Data qubits: 15² = 225",
        "Measurement qubits: 15² − 1 = 224",
        "Total: 2 × 15² − 1 = 449",
      ],
      result: "If cultivation fits inside one such patch, as the paper states, each T-state source needs only a few hundred qubits rather than a dedicated multi-patch factory. How many T states per second each patch can supply is a separate question that the space estimate does not answer.",
    },
  ],
  practice: [
    { q: "Who introduced magic state cultivation, and when?", a: "Craig Gidney, Noah Shutty and Cody Jones, arXiv September 2024." },
    { q: "Of which Clifford operator is T|+⟩ an eigenstate?", a: "(X + Y)/√2." },
    { q: "Reported T-state error at 10⁻³ uniform circuit noise?", a: "As low as 2 × 10⁻⁹." },
    { q: "How does cultivation differ from distillation?", a: "It grows and checks a single state in one patch instead of combining many noisy states in a factory." },
    { q: "Expected faulty T states for 10⁸ T gates at 2 × 10⁻⁹ each?", a: "0.2." },
    { q: "Is cultivation an experimental result?", a: "No; the figures are simulation-based estimates from a preprint." },
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Dictionary: magic state distillation", href: "/dictionary/magic-state-distillation" },
    { label: "Dictionary: T gate", href: "/dictionary/t-gate" },
  ],
  sources: [
    { label: "C. Gidney, N. Shutty and C. Jones, “Magic state cultivation: growing T states as cheap as CNOT gates”, arXiv:2409.17595 (2024)", note: "arXiv abstract page opened 9 December 2026. All performance figures on this page are quoted from the abstract.", href: "https://arxiv.org/abs/2409.17595" },
    { label: "S. Bravyi and A. Kitaev, “Universal quantum computation with ideal Clifford gates and noisy ancillas”, Phys. Rev. A 71, 022316 (2005)", note: "arXiv abstract page opened 9 December 2026. Magic states and purification.", href: "https://arxiv.org/abs/quant-ph/0403025" },
    { label: "QuantumAtlas worked-example check", note: "Eigenstate and Clifford checks, T-count arithmetic and patch sizes computed in NumPy on 9 December 2026." },
  ],
};
