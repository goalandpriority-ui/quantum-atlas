import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const bitFlipCode: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The simplest quantum code",
      p: [
        "The three-qubit bit-flip code protects one qubit against a single X (bit-flip) error. It encodes α|0⟩ + β|1⟩ as α|000⟩ + β|111⟩ using two CNOTs from the data qubit onto two fresh qubits in |0⟩. It is the quantum version of the classical repetition code, with one essential difference: the encoded state is an entangled superposition, not three copies of the original state.",
      ],
      formula: [
        "|0_L⟩ = |000⟩,   |1_L⟩ = |111⟩",
        "α|0⟩ + β|1⟩  →  α|000⟩ + β|111⟩",
        "stabilizers:  Z₁Z₂,  Z₂Z₃",
      ],
    },
    {
      h: "Reading the syndrome",
      p: [
        "Two parity checks are measured with ancilla qubits: does qubit 1 agree with qubit 2 (Z₁Z₂), and does qubit 2 agree with qubit 3 (Z₂Z₃)? Each check returns 0 (agree) or 1 (disagree). Because both |000⟩ and |111⟩ have all qubits agreeing, the checks never reveal α or β. A single flip shows up as a unique pattern.",
      ],
      table: {
        head: ["Error", "Z₁Z₂", "Z₂Z₃", "Correction"],
        rows: [
          ["None", "0", "0", "None"],
          ["X on qubit 1", "1", "0", "X₁"],
          ["X on qubit 2", "1", "1", "X₂"],
          ["X on qubit 3", "0", "1", "X₃"],
        ],
      },
    },
    {
      h: "When the code helps",
      p: [
        "If each qubit independently flips with probability p, the code fails only when two or three qubits flip. The logical error probability is 3p² − 2p³. For small p this is about 3p², much smaller than p. The code helps for every p below 0.5; above that, majority voting picks the wrong answer more often than not.",
      ],
      formula: [
        "p_L = 3p²(1 − p) + p³ = 3p² − 2p³",
      ],
      table: {
        head: ["Physical flip probability p", "Logical failure p_L", "Improvement"],
        rows: [["0.1", "0.028", "3.6×"], ["0.03", "0.00265", "11×"], ["0.01", "0.000298", "34×"], ["0.001", "0.000003", "333×"]],
      },
    },
    {
      h: "Its blind spot, and the fix",
      p: [
        "The bit-flip code does nothing against phase errors. A Z on any one qubit turns α|000⟩ + β|111⟩ into α|000⟩ − β|111⟩, which is a valid code state, so the checks see nothing and the logical qubit has silently suffered a logical Z. Real qubits suffer both kinds of error.",
        "Swapping the roles of X and Z gives the phase-flip code: encode in |+++⟩ and |−−−⟩ and check X₁X₂ and X₂X₃. Nesting the two, a phase-flip code whose three qubits are each a bit-flip code, gives Shor's nine-qubit code, the first code to correct an arbitrary single-qubit error.",
        "Repetition codes remain useful in experiments: they are an easy first test of a device's error-correction machinery, and on hardware with strongly biased noise (for example cat qubits, where bit flips are made extremely rare) a repetition code against the remaining error type can be the main protection.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Correct an error on qubit 2",
      setup: "Encode 0.6|0⟩ + 0.8|1⟩. Qubit 2 flips.",
      steps: [
        "Encoded: 0.6|000⟩ + 0.8|111⟩",
        "After X₂: 0.6|010⟩ + 0.8|101⟩",
        "Z₁Z₂ = 1 (disagree), Z₂Z₃ = 1 (disagree): syndrome 11",
        "Apply X₂: back to 0.6|000⟩ + 0.8|111⟩",
      ],
      result: "The amplitudes 0.6 and 0.8 were never measured, yet the error was found and removed.",
    },
    {
      title: "When majority vote fails",
      setup: "Qubits 1 and 2 both flip on α|000⟩ + β|111⟩.",
      steps: [
        "State becomes α|110⟩ + β|001⟩",
        "Z₁Z₂ = 0, Z₂Z₃ = 1: the syndrome says 'qubit 3 flipped'",
        "Applying X₃ gives α|111⟩ + β|000⟩",
      ],
      result: "A logical X error. Two errors look like one error elsewhere. This is why a distance-3 code corrects only one error.",
    },
    {
      title: "Is three qubits worth it?",
      setup: "Each qubit flips with p = 0.03 during one cycle.",
      steps: [
        "Unencoded failure: 0.03",
        "Encoded failure: 3(0.03)² − 2(0.03)³ ≈ 0.00265",
      ],
      result: "About 11 times better, but only for bit flips. In practice the encoding and checking gates also add errors, which reduces the benefit.",
    },
    {
      title: "The phase-flip version at work",
      setup: "Encode α|0⟩ + β|1⟩ in the phase-flip code: α|+++⟩ + β|−−−⟩. A Z error hits qubit 1. Checks are X₁X₂ and X₂X₃.",
      steps: [
        "Z turns |+⟩ into |−⟩ and |−⟩ into |+⟩ on qubit 1: α|−++⟩ + β|+−−⟩",
        "X₁X₂: qubits 1 and 2 now differ in the X basis in both terms → −1",
        "X₂X₃: qubits 2 and 3 still agree → +1",
        "Syndrome (−1, +1) points to qubit 1; apply Z₁ to undo it",
      ],
      result: "The same logic as the bit-flip code, written in the X basis. Neither code alone handles both error types; Shor's code combines them.",
    },
  ],
  practice: [
    { q: "Which checks does the phase-flip code measure?", a: "X₁X₂ and X₂X₃, the X-basis versions of the bit-flip code's checks." },
    { q: "Write the syndrome for an X error on qubit 3.", a: "Z₁Z₂ = 0, Z₂Z₃ = 1." },
    { q: "Does the code correct a Z error on qubit 1?", a: "No. The state stays in the code space with a flipped relative sign: a logical Z error." },
    { q: "With p = 0.2, what is p_L?", a: "3(0.04) − 2(0.008) = 0.104, better than 0.2." },
    { q: "How many CNOTs are needed to encode?", a: "Two: from the data qubit to each of the other two." },
    { q: "Is α|000⟩ + β|111⟩ three copies of α|0⟩ + β|1⟩?", a: "No. Three copies would be (α|0⟩ + β|1⟩)⊗³, which has eight terms." },
  ],
  tryIt: [
    { label: "Error Correction Lab: run the three-qubit code with random flips", href: "/quantum-error-correction-lab" },
    { label: "Circuit Builder: build the encoder and syndrome circuit", href: "/circuit-builder" },
    { label: "Dictionary: syndrome measurement", href: "/dictionary/syndrome-measurement" },
    { label: "Dictionary: stabilizer code", href: "/dictionary/stabilizer-code" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Foundations of quantum error correction, “Repetition codes”", note: "Opened 12 Dec 2026. The 3-bit repetition code maps α|0⟩ + β|1⟩ to α|000⟩ + β|111⟩; ancilla parity checks locate a single bit flip without collapsing the state; it does not protect against phase flips, and a Hadamard-basis version protects against phase flips instead; combining them gives Shor's 9-qubit code.", href: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes" },
    { label: "P. W. Shor, “Scheme for reducing decoherence in quantum computer memory” (1995)", note: "Nine-qubit code built from bit- and phase-flip codes.", href: "/research/shor-error-correcting-code-1995" },
    { label: "QuantumAtlas worked-example check", note: "Syndromes and probabilities recomputed in NumPy on 8 December 2026." },
  ],
};
