import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const repetitionCode: DictionaryTerm = {
  slug: "repetition-code",
  term: "Repetition Code",
  shortDefinition: "The simplest error-correcting code: store a bit (or one basis of a qubit) as d copies and decode by majority vote; it corrects up to (d − 1)/2 errors of one type and is used both as a teaching tool and as a real memory for qubits with strongly biased noise.",
  category: "Error Correction",
  definition: "Say something three times and a listener who mishears once still gets it right. The repetition code formalises that: encode 0 as 00…0 and 1 as 11…1 with d copies, and take the majority. In the quantum version, |0⟩ and |1⟩ become |0…0⟩ and |1…1⟩, and instead of reading the copies (which would destroy superpositions) the code measures neighbouring parities, Z_iZ_{i+1}. A flip shows up as a pair of failed parities around it. The quantum repetition code protects against one type of error only (bit flips, or phase flips in the rotated basis), so it cannot store a general qubit against general noise. Even so, it is important: it is the backbone of the bit-flip, phase-flip and Shor codes; repetition-code experiments were the first to show logical errors falling exponentially with code size; and for cat qubits and other hardware where one error type is very rare, a repetition code against the other type is a serious architecture.",
  technicalDefinition: "The distance-d quantum repetition code against X errors has stabilizers Z_iZ_{i+1} (i = 1 … d − 1), codewords |0…0⟩ and |1…1⟩, logical X̄ = X^⊗d and Z̄ = Z_1 (any single Z). It is a [[d, 1, d]] code against X errors and [[d, 1, 1]] against Z errors. With independent flips at rate p and perfect parity measurements, majority decoding fails with probability P_L = Σ_{k ≥ (d+1)/2} C(d, k) p^k (1 − p)^{d−k}, which decreases with d whenever p < 1/2 (the code-capacity threshold). When parity measurements are themselves faulty, the syndrome is measured over many rounds and decoded in space and time; Google's 2021 experiment ran 50 rounds and cut the logical error per round by more than 100 times going from 5 to 21 qubits. Logical failure for small p scales as C(d, (d+1)/2) p^{(d+1)/2}.",
  analogy: "A courier carrying the same message in five envelopes. If a thief swaps a few envelopes, the recipient trusts the version in the majority. But if the danger is ink fading equally in all envelopes (the other error type), copying does not help at all.",
  useCases: [
    "Teaching syndromes, decoding and thresholds",
    "Benchmarking exponential error suppression on hardware",
    "Memories built from biased-noise qubits (cat qubits)",
    "Classical analogues: storage, communication, voting",
  ],
  relatedTerms: [
    { slug: "bit-flip-code", term: "Bit-Flip Code" },
    { slug: "phase-flip-code", term: "Phase-Flip Code" },
    { slug: "cat-qubit", term: "Cat Qubit" },
    { slug: "decoder", term: "Decoder" },
    { slug: "code-distance", term: "Code Distance" },
    { slug: "concatenated-code", term: "Concatenated Code" },
  ],
  misconceptions: [
    "A quantum repetition code does not copy a quantum state. |ψ⟩ = α|0⟩ + β|1⟩ becomes α|0…0⟩ + β|1…1⟩, an entangled state, not d copies of |ψ⟩.",
    "It does not protect a general qubit. It handles only one error type; the other passes through as a logical error.",
    "Longer is not always better in practice. With faulty checks and time-correlated errors, the gain per extra qubit depends on hardware noise.",
    "Majority vote does not require reading the data. Only parities between neighbours are measured.",
  ],
  comparison: [
    "Repetition code versus surface code: the surface code is like two repetition codes woven together, protecting both error types at the cost of a 2D layout.",
    "Repetition code versus bit-flip code: the three-qubit bit-flip code is the d = 3 repetition code.",
    "Repetition code versus classical repetition: the classical version reads the bits; the quantum version reads only parities to preserve superpositions.",
    "Repetition code versus cat qubit: a cat qubit suppresses bit flips physically; a repetition code of cat qubits handles the remaining phase flips.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Parameters (against one error type)", value: "[[d, 1, d]]" },
    { label: "Checks", value: "Neighbouring parities Z_iZ_{i+1}" },
    { label: "Code-capacity threshold", value: "p < 50%" },
    { label: "Small-p scaling", value: "P_L ≈ C(d, (d+1)/2) p^{(d+1)/2}" },
  ],
  article: [
    {
      h: "Why the threshold is 50% and why that is misleading",
      p: [
        "If each copy is flipped independently with probability p < 1/2, the majority is more likely right than wrong, and adding copies makes it more likely still. At p = 0.1 the failure rate falls from 10% for one copy to 2.8% for three, 0.86% for five and 3.4 × 10⁻⁵ for fifteen. Even at p = 0.3 it falls, just slowly: 30%, 21.6%, 16.3%, down to 5.0% at d = 15. That 50% threshold assumes perfect parity checks.",
        "Real parity checks are noisy. A wrong parity reading looks like a data error that appeared and vanished, so the checks must be repeated over time and the decoder works on a space-time graph. The threshold then falls to a few percent, and the scaling with d depends on both data and measurement errors. Hardware experiments on repetition codes measure exactly this: how much the logical error falls each time d increases by 2.",
      ],
      formula: [
        "|0̄⟩ = |0…0⟩,  |1̄⟩ = |1…1⟩",
        "P_L = Σ_{k ≥ (d+1)/2} C(d, k) p^k (1 − p)^{d−k}",
        "Λ = P_L(d) / P_L(d + 2)   (suppression factor per distance step)",
      ],
    },
    {
      h: "Majority-vote failure with perfect checks",
      table: {
        head: ["d", "p = 10%", "p = 30%"],
        rows: [
          ["1", "1.0 × 10⁻¹", "3.0 × 10⁻¹"],
          ["3", "2.8 × 10⁻²", "2.2 × 10⁻¹"],
          ["5", "8.6 × 10⁻³", "1.6 × 10⁻¹"],
          ["7", "2.7 × 10⁻³", "1.3 × 10⁻¹"],
          ["9", "8.9 × 10⁻⁴", "9.9 × 10⁻²"],
          ["15", "3.4 × 10⁻⁵", "5.0 × 10⁻²"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "How fast does the error fall?",
      setup: "Using the table above, compute the suppression factor Λ = P_L(d)/P_L(d + 2) at p = 10% and p = 30%.",
      steps: [
        "p = 10%: 2.8 × 10⁻² / 8.6 × 10⁻³ ≈ 3.3; 8.6 × 10⁻³ / 2.7 × 10⁻³ ≈ 3.1; 2.7 × 10⁻³ / 8.9 × 10⁻⁴ ≈ 3.1",
        "p = 30%: 0.216 / 0.163 ≈ 1.3, then about 1.3 each step",
        "Both are above 1, so larger codes help, but far less at 30%",
      ],
      result: "Λ is the single most useful number for a code below threshold: it says how much each extra distance step buys. Hardware papers report Λ for exactly this reason.",
    },
    {
      title: "Detecting versus correcting",
      setup: "A d = 2 repetition code (two qubits, one parity check) has flip probability p = 1% per qubit. How often does it detect an error, and how often does an error slip through?",
      steps: [
        "Exactly one flip (detected): 2 × 0.01 × 0.99 = 1.98%",
        "Two flips (undetected, logical error): 0.01² = 0.01%",
        "With post-selection, discarding the detected runs, the error rate drops from 1% to about 0.01%, at the cost of discarding about 2% of runs",
      ],
      result: "Even-distance codes detect but cannot correct the middle case. Error detection with post-selection is useful in small experiments, but it does not scale, because the fraction of discarded runs grows with circuit size.",
    },
    {
      title: "A five-fold classical channel",
      setup: "A bit is sent five times over a channel that flips each transmission with probability 10%, and the receiver takes the majority. What is the error rate, and what is the cost?",
      steps: [
        "Failure needs 3 or more flips: 10 × 0.1³ × 0.9² + 5 × 0.1⁴ × 0.9 + 0.1⁵ = 0.00856",
        "Error falls from 10% to 0.86%",
        "Rate: one useful bit per five transmissions (20%)",
      ],
      result: "Repetition is a poor classical code in terms of rate; Hamming and modern LDPC codes do far better. Its value in the quantum setting is simplicity and the clean way it exposes thresholds and decoding.",
    },
    {
      title: "Small-p approximation",
      setup: "Estimate P_L for d = 7 at p = 10⁻³ using the leading term, and compare with the exact sum.",
      steps: [
        "Leading term: C(7, 4) p⁴ = 35 × 10⁻¹² = 3.5 × 10⁻¹¹",
        "Exact (all terms k ≥ 4): about 3.49 × 10⁻¹¹",
        "The approximation is excellent when p is small",
      ],
      result: "Below threshold, each step d → d + 2 multiplies the error by roughly p times a combinatorial factor. That exponential suppression is the whole point of error correction, seen in its simplest form.",
    },
  ],
  practice: [
    { q: "What are the codewords of the d = 5 repetition code?", a: "|00000⟩ and |11111⟩." },
    { q: "How many errors can d = 7 correct?", a: "Three." },
    { q: "P_L for d = 3 at p = 5%?", a: "3(0.05)² − 2(0.05)³ ≈ 7.3 × 10⁻³." },
    { q: "Does the bit-flip repetition code protect against Z errors?", a: "No; a single Z is a logical error." },
    { q: "What is measured instead of the data?", a: "Neighbouring parities Z_iZ_{i+1}." },
    { q: "Code-capacity threshold with perfect checks?", a: "50%." },
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Learn: quantum error correction", href: "/learn/quantum-error-correction" },
    { label: "Dictionary: cat qubit", href: "/dictionary/cat-qubit" },
    { label: "Dictionary: decoder", href: "/dictionary/decoder" },
  ],
  sources: [
    { label: "Z. Chen, K. J. Satzinger, J. Atalaya et al. (Google Quantum AI), “Exponential suppression of bit or phase flip errors with repetitive error correction”, arXiv:2102.06132 (Nature, DOI 10.1038/s41586-021-03588-y)", note: "Opened 13 Dec 2026. Repetition codes of 5 to 21 superconducting qubits; going from 5 to 21 qubits cuts the logical error per round by more than 100 times, stable over 50 rounds.", href: "https://arxiv.org/abs/2102.06132" },
    { label: "IBM Quantum Learning, Foundations of quantum error correction, “Repetition codes”", note: "Opened 12 Dec 2026. The 3-bit repetition code maps α|0⟩ + β|1⟩ to α|000⟩ + β|111⟩; ancilla parity checks locate a single bit flip without collapsing the state; it does not protect against phase flips, and a Hadamard-basis version protects against phase flips instead; combining them gives Shor's 9-qubit code.", href: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes" },
    { label: "QuantumAtlas worked-example check", note: "Binomial failure probabilities computed in NumPy on 9 December 2026." },
  ],
};
