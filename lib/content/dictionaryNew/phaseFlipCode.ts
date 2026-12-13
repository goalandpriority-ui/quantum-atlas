import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const phaseFlipCode: DictionaryTerm = {
  slug: "phase-flip-code",
  term: "Phase-Flip Code",
  shortDefinition: "The three-qubit repetition code written in the X basis: a logical qubit is stored as α|+++⟩ + β|−−−⟩, the checks X₁X₂ and X₂X₃ locate any single Z (phase-flip) error, and bit flips are not protected at all.",
  category: "Error Correction",
  definition: "Classical repetition copies a bit three times and takes a majority vote. The quantum bit-flip code does the same for X errors. But qubits also suffer phase flips (Z errors), which the bit-flip code cannot see. Since a Hadamard turns Z into X, the fix is to run the repetition code in the rotated basis: encode |0⟩ as |+++⟩ and |1⟩ as |−−−⟩. A phase flip on one qubit turns its |+⟩ into |−⟩ or vice versa, which the parity checks X₁X₂ and X₂X₃ detect without revealing the logical state. The code corrects any single phase flip but is completely exposed to bit flips: an X on any one qubit acts as a logical Z. On its own it is useful for qubits whose noise is dominated by dephasing, and together with the bit-flip code it forms Shor's nine-qubit code. Today, repetition codes against the dominant error are used with biased-noise qubits such as cat qubits.",
  technicalDefinition: "Code space: span{|+++⟩, |−−−⟩}, with stabilizers X₁X₂ and X₂X₃, logical operators X̄ = Z₁Z₂Z₃ (Z flips |+⟩ ↔ |−⟩, so all three must act to map |+++⟩ to |−−−⟩) and Z̄ = X₁ (equivalently X₂ or X₃). Encoding: CNOT₁₂, CNOT₁₃ on α|0⟩ + β|1⟩, then H on all three qubits. Syndromes (X₁X₂, X₂X₃) = (−1, +1), (−1, −1), (+1, −1) identify Z errors on qubits 1, 2, 3. With independent phase-flip probability p per qubit, the logical failure rate is 3p² − 2p³, which is below p for p < 0.5. A single X error commutes with both stabilizers, so it is not detected, and X_i acts as the logical Z̄. The code has distance 3 against Z errors and distance 1 against X errors.",
  analogy: "A message written three times in invisible ink that only shows under ultraviolet light. Smudges visible under UV can be outvoted, but someone who changes the paper's colour in normal light is not caught at all, because you never look in normal light.",
  useCases: [
    "Teaching how quantum codes handle phase errors",
    "Protecting dephasing-limited qubits for short storage times",
    "The outer layer of Shor's nine-qubit code",
    "Repetition codes for biased-noise qubits (such as cat qubits)",
  ],
  relatedTerms: [
    { slug: "bit-flip-code", term: "Bit-Flip Code" },
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "syndrome-measurement", term: "Syndrome Measurement" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "cat-qubit", term: "Cat Qubit" },
    { slug: "hadamard-gate", term: "Hadamard Gate" },
  ],
  misconceptions: [
    "The phase-flip code is not a full quantum code. It protects only against Z errors; a single X error causes a logical error.",
    "Measuring the checks does not reveal the logical state. X₁X₂ and X₂X₃ are the same for |+++⟩ and |−−−⟩.",
    "It is not a different code from the bit-flip code in any deep sense. It is the same code conjugated by Hadamards.",
    "It is not obsolete. Repetition codes against the dominant error are a serious strategy for qubits with strongly biased noise.",
  ],
  comparison: [
    "Phase-flip code versus bit-flip code: identical structure in the X basis instead of the Z basis; each corrects one error type and is blind to the other.",
    "Phase-flip code versus Shor code: Shor's code nests a phase-flip code around three bit-flip codes, correcting any single-qubit error with 9 qubits.",
    "Phase-flip code versus surface code: the surface code corrects both error types; its rotated variant with very elongated shape behaves like a repetition code for biased noise.",
    "Three-qubit versus five-qubit repetition: five qubits correct two phase flips; at p = 1% the logical rate falls from 3.0 × 10⁻⁴ to 9.9 × 10⁻⁶.",
    "Phase-flip code versus decoherence-free subspaces: a DFS hides from correlated (collective) dephasing without measurement; the phase-flip code handles independent dephasing by measuring syndromes.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Codewords", value: "|0̄⟩ = |+++⟩, |1̄⟩ = |−−−⟩" },
    { label: "Stabilizers", value: "X₁X₂, X₂X₃" },
    { label: "Logical error (phase flips only)", value: "3p² − 2p³" },
    { label: "Blind to", value: "X errors (each acts as logical Z)" },
  ],
  article: [
    {
      h: "From bit flips to phase flips",
      p: [
        "The Hadamard gate swaps the X and Z axes. Apply it to every qubit of the bit-flip code, and its codewords |000⟩ and |111⟩ become |+++⟩ and |−−−⟩, its checks Z₁Z₂ and Z₂Z₃ become X₁X₂ and X₂X₃, and the X errors it corrected become Z errors. Everything else, including the syndrome table and the majority-vote logic, carries over unchanged.",
        "The cost of that swap is symmetric. A Z error on one qubit is now caught, but an X error on one qubit maps |+⟩ to |+⟩ and |−⟩ to −|−⟩. On the codewords that is |+++⟩ → |+++⟩ and |−−−⟩ → −|−−−⟩: a logical phase flip, and the checks do not notice it. The code has traded protection against one error type for complete exposure to the other, which is fine only if the other is rare.",
      ],
      formula: [
        "|0̄⟩ = |+++⟩,  |1̄⟩ = |−−−⟩",
        "Encoder: CNOT₁₂ · CNOT₁₃, then H⊗H⊗H",
        "p_L(3 qubits) = 3p² − 2p³;  p_L(5 qubits) = Σ_{k≥3} C(5,k) p^k (1 − p)^{5−k}",
        "Phase-flip probability from dephasing over t: p = (1 − e^{−t/T₂})/2",
      ],
    },
    {
      h: "Syndrome table",
      table: {
        head: ["Error", "X₁X₂", "X₂X₃", "Correction"],
        rows: [
          ["None", "+1", "+1", "None"],
          ["Z₁", "−1", "+1", "Z₁"],
          ["Z₂", "−1", "−1", "Z₂"],
          ["Z₃", "+1", "−1", "Z₃"],
          ["X on any qubit", "+1", "+1", "None (undetected logical Z)"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the encoder",
      setup: "Start with (0.6|0⟩ + 0.8|1⟩)|00⟩, apply CNOT₁₂ and CNOT₁₃, then H on all three qubits. Compare with 0.6|+++⟩ + 0.8|−−−⟩.",
      steps: [
        "After the CNOTs: 0.6|000⟩ + 0.8|111⟩",
        "After the Hadamards: 0.6|+++⟩ + 0.8|−−−⟩",
        "NumPy check: equal",
      ],
      result: "The phase-flip encoder is the bit-flip encoder followed by a layer of Hadamards. No new gates are needed, which is why the two codes are usually taught together.",
    },
    {
      title: "Protecting a dephasing-limited qubit",
      setup: "A qubit has T₂ = 100 µs and negligible bit flips. Correction rounds run every 1 µs. Compare the per-round error of an unprotected qubit with the phase-flip-encoded one.",
      steps: [
        "Per-qubit phase-flip probability per round: p = (1 − e^{−1/100})/2 = 0.00498",
        "Encoded logical error per round: 3p² − 2p³ = 7.4 × 10⁻⁵",
        "Improvement: about 67 times per round, if the checks themselves are perfect",
      ],
      result: "Against pure dephasing the code stretches the effective coherence substantially. In practice the gates and measurements that extract the syndrome add their own errors, which sets the real break-even point.",
    },
    {
      title: "One bit flip is fatal",
      setup: "The logical state 0.6|0̄⟩ + 0.8|1̄⟩ suffers an X error on qubit 1. What happens?",
      steps: [
        "X|+⟩ = |+⟩ and X|−⟩ = −|−⟩",
        "So the state becomes 0.6|+++⟩ − 0.8|−−−⟩ (NumPy check)",
        "Both checks still read +1, so no correction is made",
        "The logical qubit has suffered a Z̄ error",
      ],
      result: "A single bit flip passes straight through as a logical error. The code is only worth using when bit flips are much rarer than phase flips.",
    },
    {
      title: "Biased noise",
      setup: "A qubit has phase-flip probability 1% and bit-flip probability 10⁻⁵ per round (a bias of 1,000). Estimate the logical error of the three-qubit phase-flip code.",
      steps: [
        "From phase flips: 3 × (0.01)² ≈ 3.0 × 10⁻⁴",
        "From bit flips: any one of three qubits, 3 × 10⁻⁵",
        "Total ≈ 3.3 × 10⁻⁴, against 10⁻² unprotected",
      ],
      result: "With strongly biased noise, a simple repetition code against the dominant error gives most of the benefit. This is the idea behind cat-qubit architectures, where bit flips are suppressed physically and a repetition code handles the phase flips.",
    },
    {
      title: "Three versus five qubits",
      setup: "Compare the logical phase-flip error rates of 3-qubit and 5-qubit repetition codes at p = 1% and p = 0.5%.",
      steps: [
        "p = 1%: 3 qubits 3.0 × 10⁻⁴; 5 qubits 9.9 × 10⁻⁶",
        "p = 0.5%: 3 qubits 7.5 × 10⁻⁵; 5 qubits 1.2 × 10⁻⁶",
        "Each step from d to d + 2 multiplies the suppression by roughly another factor of p",
      ],
      result: "Longer repetition codes suppress the dominant error exponentially in their length, as long as the physical rate is below threshold and the other error type stays negligible.",
    },
  ],
  practice: [
    { q: "What are the phase-flip codewords?", a: "|+++⟩ and |−−−⟩." },
    { q: "Which checks are measured?", a: "X₁X₂ and X₂X₃." },
    { q: "Syndrome for a Z error on qubit 3?", a: "(+1, −1)." },
    { q: "Logical error at p = 2% (phase flips only)?", a: "3(0.02)² − 2(0.02)³ ≈ 1.18 × 10⁻³." },
    { q: "What does a single X error do?", a: "It acts as a logical Z and is not detected." },
    { q: "How is the encoder built?", a: "The bit-flip encoder followed by Hadamards on all three qubits." },
    {"q": "Logical operator Z̄ of the phase-flip code?", "a": "X on any one qubit, for example X₁."},
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Dictionary: bit-flip code", href: "/dictionary/bit-flip-code" },
    { label: "Dictionary: cat qubit", href: "/dictionary/cat-qubit" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Foundations of quantum error correction, “Repetition codes”", note: "Opened 12 Dec 2026. The 3-bit repetition code maps α|0⟩ + β|1⟩ to α|000⟩ + β|111⟩; ancilla parity checks locate a single bit flip without collapsing the state; it does not protect against phase flips, and a Hadamard-basis version protects against phase flips instead; combining them gives Shor's 9-qubit code.", href: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes" },
    { label: "IBM Quantum Learning, Foundations of quantum error correction, “The 9-qubit Shor code”", note: "Opened 13 Dec 2026. The Shor code applies the phase-flip version of the 3-bit repetition code as the outer code and the ordinary bit-flip repetition code to each of its three qubits as the inner code, and corrects any Pauli error on a single qubit.", href: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/shor-code" },
    { label: "QuantumAtlas worked-example check", note: "Encoder, error action and logical error rates computed in NumPy on 9 December 2026." },
  ],
};
