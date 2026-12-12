import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const syndromeMeasurement: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Measuring a parity without measuring the data",
      p: [
        "A syndrome measurement checks one stabilizer of an error-correcting code, such as Z₁Z₂ ('do these two qubits agree?'), without learning anything about the encoded information. It uses an extra ancilla qubit. For a Z-type check, the ancilla starts in |0⟩, CNOTs run from each data qubit in the check to the ancilla, and the ancilla is measured: 0 means even parity, 1 means odd. For an X-type check, the ancilla is prepared in |+⟩, CNOTs run from the ancilla to the data qubits, and the ancilla is measured in the X basis.",
        "The ancilla records only the parity, so a superposition such as α|00⟩ + β|11⟩ (even parity in both terms) survives untouched. That is the key trick that makes quantum error correction possible.",
      ],
      formula: [
        "Z₁Z₂ check:  ancilla |0⟩, CNOT(q1→a), CNOT(q2→a), measure a in Z",
        "X₁X₂ check:  ancilla |+⟩, CNOT(a→q1), CNOT(a→q2), measure a in X",
      ],
    },
    {
      h: "Repeated rounds and detection events",
      p: [
        "Syndrome measurements can themselves be wrong: the ancilla can flip, or the readout can misreport. So the checks are repeated in rounds, and the decoder looks at changes between rounds rather than raw values. A detection event is a check whose result differs from the previous round. A data error that happens once produces a change that persists. A one-off measurement error produces two detection events in consecutive rounds at the same check: the value flips and flips back.",
        "To tell measurement errors from data errors reliably, a distance-d surface code is usually run for about d rounds before decoding a logical operation. Decoding then happens on a 3D space-time graph of detection events.",
      ],
    },
    {
      h: "Hook errors and flag qubits",
      p: [
        "One fault in a syndrome circuit can spread. An X error on an ancilla halfway through an X-type check propagates through the remaining CNOTs onto several data qubits. In the surface code, the order of the four CNOTs is chosen so that these 'hook' errors line up in a harmless direction. Small codes on limited hardware often add flag qubits: an extra ancilla that signals when such a spread has happened, so the decoder can account for it.",
      ],
    },
    {
      h: "The data stream",
      p: [
        "A surface-code patch of distance d has d² − 1 checks per round. At around one round per microsecond, a single distance-25 patch produces 624 check results per microsecond, about 6 × 10⁸ bits per second. A machine with a thousand logical qubits generates hundreds of gigabits per second of syndrome data that must be decoded in real time. Syndrome extraction is therefore as much a classical engineering problem as a quantum one.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Parity of an encoded superposition",
      setup: "Data qubits in α|00⟩ + β|11⟩ and ancilla in |0⟩. Apply CNOT(q1→a), CNOT(q2→a).",
      steps: [
        "|00⟩|0⟩ → |00⟩|0⟩ (no flips)",
        "|11⟩|0⟩ → |11⟩|1⟩ → |11⟩|0⟩ (two flips)",
        "Result: (α|00⟩ + β|11⟩)|0⟩, ancilla reads 0",
      ],
      result: "The ancilla learned 'even parity' and nothing about α and β; the data superposition is intact.",
    },
    {
      title: "Data error or measurement error?",
      setup: "One check's results over five rounds: 0, 0, 1, 1, 1. Another check's: 0, 1, 0, 0, 0.",
      steps: [
        "First check: changes once, between rounds 2 and 3, and stays: one detection event → a data error around round 3",
        "Second check: flips at round 2 and back at round 3: two detection events at the same place → most likely a measurement error at round 2",
      ],
      result: "Looking at changes over time separates the two cases. A single snapshot could not.",
    },
    {
      title: "Syndrome bandwidth",
      setup: "1,000 distance-25 patches, one round per microsecond.",
      steps: [
        "Checks per patch per round: 25² − 1 = 624",
        "Per second: 624 × 10⁶ ≈ 6.2 × 10⁸ bits per patch",
        "1,000 patches: about 6.2 × 10¹¹ bits per second",
      ],
      result: "Around 600 gigabits per second of syndrome data, all needing real-time decoding.",
    },
  ],
  practice: [
    { q: "Why use an ancilla instead of measuring the data qubits?", a: "Measuring data qubits directly would collapse the encoded superposition." },
    { q: "How is an X-type check different from a Z-type check?", a: "The ancilla starts in |+⟩, CNOTs point from ancilla to data, and the ancilla is measured in the X basis." },
    { q: "What is a detection event?", a: "A change in a check's value from one round to the next." },
    { q: "Why are about d rounds used for a distance-d code?", a: "So that measurement errors can be distinguished from data errors with the same reliability as the code's spatial distance." },
    { q: "What does a flag qubit do?", a: "It signals that a single fault in a syndrome circuit may have spread to several data qubits." },
  ],
  tryIt: [
    { label: "Surface Code Lab: watch checks light up", href: "/surface-code-lab" },
    { label: "Error Correction Lab: syndrome circuits for small codes", href: "/quantum-error-correction-lab" },
    { label: "Readout error correction calculator", href: "/calculators/readout-error-correction-calculator" },
    { label: "Circuit Builder: build a ZZ parity check", href: "/circuit-builder" },
    { label: "Dictionary: decoder", href: "/dictionary/decoder" },
  ],
  sources: [
    { label: "R. Chao and B. W. Reichardt, “Quantum error correction with only two extra qubits”, arXiv:1705.02329 (Physical Review Letters 121, 050502, 2018)", note: "Opened 12 Dec 2026. Adds ‘flag’ qubits that catch faults which could spread into correlated data errors, giving fault-tolerant error correction for distance-three codes with only two ancillas.", href: "https://arxiv.org/abs/1705.02329" },
    { label: "IBM Quantum Learning, Foundations of quantum error correction, “Repetition codes”", note: "Opened 12 Dec 2026. The 3-bit repetition code maps α|0⟩ + β|1⟩ to α|000⟩ + β|111⟩; ancilla parity checks locate a single bit flip without collapsing the state; it does not protect against phase flips, and a Hadamard-basis version protects against phase flips instead; combining them gives Shor's 9-qubit code.", href: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes" },
    { label: "A. G. Fowler et al. (2012)", note: "Syndrome circuits and hook errors in the surface code.", href: "/research/fowler-surface-codes-2012" },
    { label: "E. Dennis et al. (2002)", note: "Space-time decoding of repeated measurements.", href: "/research/dennis-topological-quantum-memory-2002" },
    { label: "QuantumAtlas worked-example check", note: "Circuit outputs and rates recomputed in NumPy on 8 December 2026." },
  ],
};
