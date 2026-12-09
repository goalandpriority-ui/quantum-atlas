import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const knillLaflammeConditions: DictionaryTerm = {
  slug: "knill-laflamme-conditions",
  term: "Knill–Laflamme Conditions",
  shortDefinition: "The necessary and sufficient conditions for a quantum code to correct a given set of errors: for every pair of errors E_a, E_b, the code projector must satisfy P E_a† E_b P = c_ab P, meaning the errors look identical on every codeword.",
  category: "Error Correction",
  definition: "When can a quantum code undo a set of errors? Intuition from classical codes says the errors must lead to distinguishable outcomes. Quantum mechanics adds a twist: the act of learning which error happened must not reveal anything about the encoded state, or the measurement itself would damage superpositions. Emanuel Knill and Raymond Laflamme turned this into a precise test in 1996. Take any two errors from the set. Look at how much the first error's image of a codeword overlaps with the second's. For the code to work, that overlap must be the same number for every codeword, and the images of different codewords must not overlap at all. If this holds for all pairs, a recovery operation exists; if it fails for any pair, none does. The condition depends only on the codewords and the errors, not on how recovery is carried out, which makes it the standard way to check new codes, including bosonic and approximate ones.",
  technicalDefinition: "Let P be the projector onto the code space C and {E_a} a set of error operators (Kraus operators or a basis spanning them). C can correct {E_a} if and only if P E_a† E_b P = c_ab P for all a, b, with c_ab the entries of a Hermitian matrix independent of the codeword. Equivalently, ⟨ī|E_a† E_b|j̄⟩ = c_ab δ_ij for an orthonormal codeword basis. The condition implies correction of every linear combination of the E_a, which is why correcting X, Y and Z on a qubit suffices to correct every single-qubit error. If c is full rank, the code is non-degenerate: different errors take the code space to orthogonal subspaces. If c is rank-deficient, the code is degenerate: some distinct errors act identically on the code space and need not be distinguished. Detection of a set {E} is the weaker condition P E P = c_E P. Knill and Laflamme's 1996 paper obtained necessary and sufficient conditions for perfect recovery that depend only on the behaviour of the logical states; Kribs, Laflamme and Poulin later showed the condition is necessary for all known methods of quantum error correction, including subsystem codes.",
  analogy: "A witness who saw a burglary must be able to say which window the burglar used without being able to say what was in the safe. If the window used depended on what was in the safe, describing the window would leak the secret.",
  useCases: [
    "Checking whether a proposed code corrects a given noise model",
    "Designing bosonic codes (cat, binomial, GKP) against photon loss",
    "Identifying degeneracy, where distinct errors need not be told apart",
    "Defining approximate error correction when the conditions hold only nearly",
  ],
  relatedTerms: [
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "quantum-hamming-bound", term: "Quantum Hamming Bound" },
    { slug: "subsystem-code", term: "Subsystem Code" },
    { slug: "bosonic-code", term: "Bosonic Code" },
    { slug: "shor-code", term: "Shor Code" },
    { slug: "erasure-error", term: "Erasure Error" },
  ],
  misconceptions: [
    "The errors do not have to be distinguishable. Degenerate codes correct errors that act identically on the code space without telling them apart.",
    "Correcting X, Y and Z separately is enough for all single-qubit errors. Any single-qubit operator is a linear combination of I, X, Y, Z, and the conditions are linear.",
    "The conditions are not only for stabilizer codes. They apply to any subspace code, including bosonic codes.",
    "Satisfying them for single-qubit errors does not handle every noise. Errors on two qubits at once need separate checking.",
  ],
  comparison: [
    "Knill–Laflamme versus classical decoding condition: classical codes need errors to give different syndromes; quantum codes can also succeed with identical action on codewords.",
    "Correction versus detection: correction needs P E_a† E_b P ∝ P for all pairs; detection needs P E P ∝ P for each error.",
    "Exact versus approximate: approximate error correction allows small violations and bounds the resulting infidelity.",
    "Subspace versus subsystem codes: subsystem codes use a generalised condition that tolerates changes to gauge degrees of freedom.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Condition", value: "P E_a† E_b P = c_ab P" },
    { label: "Introduced", value: "Knill and Laflamme, arXiv April 1996" },
    { label: "Degenerate code", value: "Matrix c is rank-deficient" },
    { label: "Detection only", value: "P E P = c_E P" },
  ],
  article: [
    {
      h: "Two parts of one equation",
      p: [
        "Writing the condition in a codeword basis splits it into two requirements. Off-diagonal: ⟨0̄|E_a† E_b|1̄⟩ = 0, so an error never makes one codeword look like another. Diagonal: ⟨0̄|E_a† E_b|0̄⟩ = ⟨1̄|E_a† E_b|1̄⟩, so the overlap does not depend on which codeword was stored. The second requirement is the quantum one. If it failed, measuring which error occurred would also partly measure the logical state, collapsing superpositions.",
        "The matrix c_ab carries useful information. Diagonalising it gives a new set of errors F_k that map the code space to mutually orthogonal subspaces, one per nonzero eigenvalue. Recovery then measures which subspace the state is in and rotates it back. Zero eigenvalues correspond to combinations of errors that act trivially on the code; their number measures the code's degeneracy.",
      ],
      formula: [
        "P E_a† E_b P = c_ab P   for all a, b",
        "⟨ī| E_a† E_b |j̄⟩ = c_ab δ_ij",
        "Detection: P E P = c_E P",
      ],
    },
    {
      h: "Checking common codes against single-qubit errors (computed in NumPy)",
      table: {
        head: ["Code", "Error set", "Conditions hold?", "Rank of c"],
        rows: [
          ["Bit-flip [[3,1]]", "I, X₁, X₂, X₃", "Yes", "4 (non-degenerate)"],
          ["Bit-flip [[3,1]]", "I, X₁, Z₁", "No: ⟨0̄|Z₁|0̄⟩ = +1, ⟨1̄|Z₁|1̄⟩ = −1", "—"],
          ["Five-qubit [[5,1,3]]", "I + 15 single-qubit Paulis", "Yes", "16 (non-degenerate)"],
          ["Shor [[9,1,3]]", "I + 27 single-qubit Paulis", "Yes", "22 of 28 (degenerate)"],
          ["[[4,2,2]]", "I + 12 single-qubit Paulis", "No (detection only)", "—"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Why the bit-flip code fails against phase flips",
      setup: "Codewords |0̄⟩ = |000⟩ and |1̄⟩ = |111⟩. Test the pair (I, Z₁).",
      steps: [
        "E_a† E_b = Z₁",
        "⟨0̄|Z₁|0̄⟩ = +1, ⟨1̄|Z₁|1̄⟩ = −1",
        "The diagonal entries differ, so the conditions fail",
        "Physically: Z₁ acts on the code space as logical Z̄, an undetectable logical error",
      ],
      result: "The test pinpoints the problem in one line: the error's effect depends on the codeword, so it carries logical information. Against X errors alone the same code passes with c = identity.",
    },
    {
      title: "Spotting degeneracy in the Shor code",
      setup: "Compute the 28 × 28 matrix c for the Shor code with errors I and all 27 single-qubit Paulis.",
      steps: [
        "The conditions hold for every pair",
        "Rank of c: 22, not 28",
        "Nine pairs give nonzero off-diagonal entries, for example (Z₁, Z₂): Z₁Z₂ is a stabilizer, so Z₁ and Z₂ act identically on the code",
        "Within each block of three, the Z errors are interchangeable: 3 blocks × 2 redundant directions = 6 missing ranks",
      ],
      result: "The Shor code corrects all single-qubit errors without distinguishing Z₁ from Z₂. The rank deficit counts exactly how much it relies on degeneracy, something a syndrome table alone would not show.",
    },
    {
      title: "Detection without correction: the [[4,2,2]] code",
      setup: "Stabilizers XXXX and ZZZZ, two logical qubits. Test detection (P E P ∝ P) and correction for all single-qubit Paulis.",
      steps: [
        "Every single-qubit Pauli anticommutes with XXXX or ZZZZ, so P E P = 0: detection holds",
        "Correction fails: for example X₁ and X₂ give E_a† E_b = X₁X₂, a logical operator, so P X₁X₂ P is not a multiple of P",
        "Restricting to errors on one known qubit (I, X₁, Y₁, Z₁) the conditions hold with rank 4",
      ],
      result: "A distance-2 code detects any single error and corrects any single erasure, but cannot correct an unknown single error. The Knill–Laflamme test makes all three statements checkable in a few lines.",
    },
    {
      title: "From conditions to recovery",
      setup: "For the bit-flip code with errors {I, X₁, X₂, X₃}, c is the 4 × 4 identity. Describe the recovery the conditions guarantee.",
      steps: [
        "c diagonal and full rank: the four errors map the code space to four orthogonal 2-dimensional subspaces",
        "Together they fill the 8-dimensional space: 4 × 2 = 8",
        "Recovery: project onto the subspace (the syndrome measurement), then apply the inverse of the corresponding error",
      ],
      result: "The conditions do more than say yes or no: diagonalising c tells you the syndrome subspaces and the corrections. For non-degenerate codes the subspaces are just the images of the code under each error.",
    },
  ],
  practice: [
    { q: "State the Knill–Laflamme condition.", a: "P E_a† E_b P = c_ab P for all errors a, b in the set." },
    { q: "Why must ⟨0̄|E†E|0̄⟩ equal ⟨1̄|E†E|1̄⟩?", a: "Otherwise learning about the error would reveal information about the logical state." },
    { q: "What does a rank-deficient c indicate?", a: "A degenerate code." },
    { q: "Rank of c for the Shor code with all single-qubit errors?", a: "22 out of 28." },
    { q: "Why is correcting X, Y, Z enough for any single-qubit error?", a: "The conditions are linear and any single-qubit operator is a combination of I, X, Y, Z." },
    { q: "Does [[4,2,2]] correct one erasure?", a: "Yes; the conditions hold for errors on a single known qubit." },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: Shor code", href: "/dictionary/shor-code" },
    { label: "Dictionary: bosonic code", href: "/dictionary/bosonic-code" },
  ],
  sources: [
    { label: "E. Knill and R. Laflamme, “A theory of quantum error-correcting codes”, arXiv:quant-ph/9604034 (1996)", note: "arXiv abstract page opened 9 December 2026. The page's journal-reference field points to a 2000 PRL, which may be a later related paper, so only the arXiv record is cited here.", href: "https://arxiv.org/abs/quant-ph/9604034" },
    { label: "D. Kribs, R. Laflamme and D. Poulin, “A unified and generalized approach to quantum error correction”, Phys. Rev. Lett. 94, 180501 (2005)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/quant-ph/0412076" },
    { label: "QuantumAtlas worked-example check", note: "Knill–Laflamme matrices for the bit-flip, five-qubit, Shor and [[4,2,2]] codes computed in NumPy on 9 December 2026." },
  ],
};
