import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const decoder: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The job",
      p: [
        "A decoder is the classical algorithm that reads syndrome data from an error-correcting code and decides which correction to apply. It never sees the errors themselves, only the pattern of checks that fired. Many different error patterns give the same syndrome, so the decoder has to pick the most likely explanation, or more precisely the most likely class of explanations that lead to the same logical outcome. A wrong guess that differs from the truth by a logical operator causes a logical error even though the hardware did nothing more unusual.",
      ],
    },
    {
      h: "Main families",
      table: {
        head: ["Decoder", "Idea", "Strengths and limits"],
        rows: [
          ["Minimum-weight perfect matching (MWPM)", "Pair up detection events with the lightest set of error chains, using Edmonds' blossom algorithm", "Standard for the surface code; near-optimal for independent noise; ignores some correlations"],
          ["Union-find", "Grow clusters around detection events until each can be neutralised, then peel off a correction", "Almost linear time; slightly lower threshold than matching"],
          ["Belief propagation + ordered statistics (BP+OSD)", "Pass probability messages on the code's check graph, then fix up with a small linear-algebra step", "Used for quantum LDPC codes"],
          ["Tensor-network / maximum-likelihood", "Sum over error classes exactly or approximately", "Most accurate; too slow for real time on large codes"],
          ["Neural networks", "Learn the device's real noise, including correlations, from data", "Can beat matching on real data (AlphaQubit, 2024); speed and training cost are open questions"],
        ],
      },
    },
    {
      h: "Speed matters as much as accuracy",
      p: [
        "Syndrome data keeps arriving, roughly every microsecond on superconducting chips. If the decoder processes a round more slowly than rounds are produced, an ever-growing backlog builds up, and any operation that needs the decoded result (such as a T gate whose correction depends on earlier errors) waits longer and longer. Decoders therefore run on fast classical hardware, often FPGAs or ASICs close to the quantum chip, and are split into parallel windows that overlap in time.",
      ],
      formula: [
        "backlog grows if  decode time per round > round time",
        "added delay after N rounds ≈ N × (t_decode − t_round)",
      ],
    },
    {
      h: "Accuracy shows up as Λ",
      p: [
        "A better decoder lowers the logical error rate at the same physical error rate, which appears as a higher threshold and a larger suppression factor Λ. On real Sycamore data, Google DeepMind reported that their AlphaQubit neural decoder made fewer errors than tensor-network decoders and substantially fewer than matching variants for distances 3 and 5 (a claim of the research group, as summarised on our research page).",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Matching on a repetition code",
      setup: "Five-qubit bit-flip repetition code with checks s₁…s₄ (sᵢ compares qubits i and i+1). Qubits 2 and 3 flip.",
      steps: [
        "s₁ = q₁⊕q₂ = 1, s₂ = q₂⊕q₃ = 0, s₃ = q₃⊕q₄ = 1, s₄ = 0",
        "Option A: one chain between s₁ and s₃, flipping q₂, q₃ (weight 2)",
        "Option B: s₁ to the left edge (flip q₁) and s₃ to the right edge (flip q₄, q₅), weight 3",
        "Matching picks option A",
      ],
      result: "The correction exactly undoes the errors.",
    },
    {
      title: "When too many errors fool it",
      setup: "Same code, but qubits 1, 2 and 3 flip (three errors; distance 5 corrects only two).",
      steps: [
        "Syndrome: s₁ = 0, s₂ = 0, s₃ = 1, s₄ = 0",
        "Lightest explanation: flip q₄ and q₅ (weight 2), rather than q₁, q₂, q₃ (weight 3)",
        "After correction all five qubits are flipped: a logical X",
      ],
      result: "The decoder did its job correctly and still caused a logical error. This is the failure mode distance protects against.",
    },
    {
      title: "Backlog",
      setup: "Rounds arrive every 1 µs and the decoder needs 1.5 µs per round. How far behind is it after one second?",
      steps: [
        "Rounds in one second: 10⁶",
        "Lag grows 0.5 µs per round: 10⁶ × 0.5 µs = 0.5 s",
      ],
      result: "Half a second behind after one second, and the lag keeps growing. Decoders must be faster than the rounds, not just accurate.",
    },
  ],
  practice: [
    { q: "What input does a decoder receive?", a: "Syndrome (or detection-event) data, never the errors themselves." },
    { q: "Why is minimum weight not always the right choice?", a: "If noise is correlated or biased, a heavier but more probable error may be the better explanation. Weights can be set from error probabilities to account for this." },
    { q: "Which decoder family is common for quantum LDPC codes?", a: "Belief propagation with ordered statistics decoding (BP+OSD)." },
    { q: "What happens if the decoder is slower than the syndrome rate?", a: "A backlog builds up and grows without limit, delaying operations that need decoded results." },
    { q: "Can a perfect decoder fix any number of errors?", a: "No. With too many errors, the most likely explanation can differ from the truth by a logical operator." },
  ],
  tryIt: [
    { label: "Surface Code Lab: try decoding by hand", href: "/surface-code-lab" },
    { label: "Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: syndrome measurement", href: "/dictionary/syndrome-measurement" },
    { label: "Dictionary: surface code", href: "/dictionary/surface-code" },
  ],
  sources: [
    { label: "N. Delfosse and N. H. Nickerson, “Almost-linear time decoding algorithm for topological codes”, arXiv:1709.06218 (Quantum 5, 595, 2021)", note: "Opened 12 Dec 2026. Near-linear worst-case complexity; optimal for errors up to (d−1)/2 and erasures up to d−1; about 9.9% threshold for the 2D toric code with perfect measurements.", href: "https://arxiv.org/abs/1709.06218" },
    { label: "O. Higgott, “PyMatching: a Python package for decoding quantum codes with minimum-weight perfect matching”, arXiv:2105.13082", note: "Opened 12 Dec 2026. Open-source matching decoder with a faster local-matching variant.", href: "https://arxiv.org/abs/2105.13082" },
    { label: "O. Higgott and C. Gidney, “Sparse Blossom: correcting a million errors per core second with minimum-weight matching”, arXiv:2303.15933", note: "Opened 12 Dec 2026. Under one microsecond per syndrome round on one core for distance-17 surface code circuits at 0.1% noise; released in PyMatching version 2.", href: "https://arxiv.org/abs/2303.15933" },
    { label: "P. Panteleev and G. Kalachev, “Degenerate quantum LDPC codes with good finite length performance”, arXiv:1904.02703 (Quantum, 2021)", note: "Opened 12 Dec 2026. OSD-like post-processing improves belief propagation on many quantum LDPC codes by orders of magnitude.", href: "https://arxiv.org/abs/1904.02703" },
    { label: "J. Roffe, D. R. White, S. Burton and E. T. Campbell, “Decoding across the quantum LDPC code landscape”, arXiv:2005.07016 (Physical Review Research 2, 043423, 2020)", note: "Opened 12 Dec 2026. BP+OSD as a general decoder for hypergraph-product codes; toric-code threshold 9.9 ± 0.2%.", href: "https://arxiv.org/abs/2005.07016" },
    { label: "B. M. Terhal, “Quantum error correction for quantum memories”, arXiv:1302.3428 (Reviews of Modern Physics 87, 307, 2015)", note: "Opened 12 Dec 2026. Review of stabilizer codes, fault tolerance, the surface code and the complexity of decoding.", href: "https://arxiv.org/abs/1302.3428" },
    { label: "E. Dennis, A. Kitaev, A. Landahl and J. Preskill (2002)", note: "Matching decoders for topological codes.", href: "/research/dennis-topological-quantum-memory-2002" },
    { label: "J. Bausch et al., “Learning high-accuracy error decoding for quantum processors” (2024)", note: "AlphaQubit.", href: "/research/bausch-alphaqubit-decoder-2024" },
    { label: "QuantumAtlas worked-example check", note: "Syndromes recomputed in NumPy on 8 December 2026." },
  ],
};
