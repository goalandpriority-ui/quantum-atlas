import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const codeDistance: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Definition",
      p: [
        "The distance d of a quantum code is the smallest number of physical qubits an error must touch to change the logical information without being detected. Formally, it is the minimum weight (number of qubits acted on non-trivially) of a logical operator: a Pauli string that commutes with every stabilizer but is not itself a stabilizer. It is the third number in the notation [[n, k, d]].",
      ],
      formula: [
        "d = min weight of a non-trivial logical operator",
        "detects up to d − 1 errors",
        "corrects up to t = ⌊(d − 1)/2⌋ errors",
        "corrects up to d − 1 erasures (errors at known locations)",
      ],
    },
    {
      h: "Why ⌊(d − 1)/2⌋",
      p: [
        "A decoder picks the smallest error that explains the syndrome. If the true error has weight t and t ≤ (d − 1)/2, any other error giving the same syndrome differs from it by a logical operator of weight at least d, so it must have weight at least d − t > t. The decoder's choice is therefore right. Once t reaches d/2, a different error of equal or smaller weight can produce the same syndrome while differing by a logical operator, and the decoder can be fooled.",
        "Erasures are easier. If you know which qubits failed (for example, an atom was lost, or a qubit leaked and was flagged), you only have to work out what happened on those qubits, and up to d − 1 of them can be handled. This is why hardware that converts errors into detectable erasures can get more out of the same code.",
      ],
    },
    {
      h: "Distance against each error type",
      p: [
        "Codes can have different distances against X and Z errors. The three-qubit bit-flip code needs two X errors to fool it, a distance of 3 against X, but a single Z flips its logical phase, a distance of 1 against Z. Its overall distance is the minimum, 1. Codes designed for biased noise deliberately trade distance against the rare error type for more against the common one.",
      ],
      table: {
        head: ["Code", "n", "k", "d", "Corrects"],
        rows: [
          ["Bit-flip repetition (3 qubits)", "3", "1", "1 (3 against X only)", "No general errors"],
          ["Five-qubit code", "5", "1", "3", "1"],
          ["Steane", "7", "1", "3", "1"],
          ["Shor", "9", "1", "3", "1"],
          ["Rotated surface code", "d²", "1", "d", "⌊(d − 1)/2⌋"],
          ["Gross code (bivariate bicycle)", "144", "12", "12", "5"],
        ],
      },
    },
    {
      h: "Distance and the scaling of logical errors",
      p: [
        "If physical errors happen independently with probability p, the most likely way a distance-d code fails is through about (d + 1)/2 errors lined up along a logical operator. So the logical error rate scales roughly as p^((d+1)/2). Increasing the distance by 2 adds one more factor of p/p_th. That is the origin of the suppression factor Λ reported in surface-code experiments, and why distance only helps when p is below threshold.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How many errors can each distance handle?",
      setup: "List correctable errors and detectable errors for d = 3, 5, 7.",
      steps: [
        "d = 3: corrects 1, detects 2",
        "d = 5: corrects 2, detects 4",
        "d = 7: corrects 3, detects 6",
      ],
      result: "Each increase of 2 in distance buys one more correctable error.",
    },
    {
      title: "Finding the distance of the bit-flip code against Z",
      setup: "Look for the lightest Pauli that commutes with Z₁Z₂ and Z₂Z₃ but changes the logical state.",
      steps: [
        "Z₁ commutes with both checks (Z commutes with Z)",
        "Z₁ maps α|000⟩ + β|111⟩ to α|000⟩ − β|111⟩: a logical Z",
        "Weight 1",
      ],
      result: "Distance 1 against phase errors: the code offers no protection from them.",
    },
    {
      title: "Erasures versus unknown errors",
      setup: "A distance-5 code. How many failures can it correct if their locations are unknown? If they are known?",
      steps: [
        "Unknown locations: ⌊4/2⌋ = 2",
        "Known locations (erasures): d − 1 = 4",
      ],
      result: "Knowing where errors happened doubles the number that can be corrected.",
    },
  ],
  practice: [
    { q: "What does the d in [[7, 1, 3]] mean?", a: "The smallest undetectable logical error acts on 3 qubits." },
    { q: "Can a distance-4 code correct 2 errors?", a: "No. It corrects ⌊3/2⌋ = 1 and detects 3." },
    { q: "A distance-2 code is used. What can it do?", a: "Detect any single error, but not correct it." },
    { q: "Why does increasing distance hurt above threshold?", a: "More qubits and more checks add more chances of error than the extra distance removes." },
    { q: "How many erasures can a distance-11 code correct?", a: "10." },
  ],
  tryIt: [
    { label: "Surface Code Lab: build an error chain across the patch", href: "/surface-code-lab" },
    { label: "Surface code overhead calculator: choose d for a target error", href: "/calculators/surface-code-overhead-calculator" },
    { label: "Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: logical error rate", href: "/dictionary/logical-error-rate" },
  ],
  sources: [
    { label: "D. Gottesman, “Stabilizer codes and quantum error correction”, arXiv:quant-ph/9705052 (1997)", note: "Opened 12 Dec 2026. Introduces stabilizer codes; Section 2.3 states that correcting t errors needs distance at least 2t + 1, detecting s errors needs distance s + 1, and correcting r errors at known locations needs distance r + 1.", href: "https://arxiv.org/abs/quant-ph/9705052" },
    { label: "M. Grassl, T. Beth and T. Pellizzari, “Codes for the quantum erasure channel”, arXiv:quant-ph/9610042 (Physical Review A 56, 33, 1997)", note: "Opened 12 Dec 2026. Four qubits are necessary and sufficient to encode one qubit and correct one erasure; a code correcting t errors corrects 2t erasures (Section III.A).", href: "https://arxiv.org/abs/quant-ph/9610042" },
    { label: "D. Gottesman, PhD thesis (1997)", note: "Distance of stabilizer codes.", href: "/research/gottesman-stabilizer-codes-thesis-1997" },
    { label: "A. G. Fowler et al. (2012)", note: "Distance scaling in the surface code.", href: "/research/fowler-surface-codes-2012" },
    { label: "QuantumAtlas worked-example check", note: "Checked in NumPy on 8 December 2026." },
  ],
};
