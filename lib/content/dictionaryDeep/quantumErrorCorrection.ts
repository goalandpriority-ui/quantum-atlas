import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumErrorCorrection: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "The problem it solves",
      p: [
        "Today's best physical qubits fail somewhere around once in a few hundred to once in a few thousand operations. Useful algorithms such as factoring or detailed chemistry simulation need billions of operations or more. No foreseeable improvement in materials alone closes a gap of six or more orders of magnitude. Quantum error correction (QEC) closes it with redundancy: one well-protected logical qubit is stored across many physical qubits, and errors are detected and undone faster than they pile up.",
      ],
    },
    {
      h: "Three reasons it looked impossible",
      list: [
        "No-cloning: you cannot back up an unknown qubit by copying it, as classical codes copy bits.",
        "Continuous errors: a qubit can drift by any small angle, not just flip. There seem to be infinitely many errors to correct.",
        "Measurement disturbs: looking at a qubit to check for errors would collapse the superposition you are trying to protect.",
      ],
    },
    {
      h: "The breakthrough",
      p: [
        "Peter Shor's 1995 nine-qubit code showed all three can be overcome, and Andrew Steane's seven-qubit code followed within months.",
      ],
    },
    {
      h: "How the obstacles are overcome",
      list: [
        "Instead of copying, the state is spread into entanglement: α|0⟩ + β|1⟩ becomes, for example, α|000⟩ + β|111⟩. This is not three copies of the original.",
        "Instead of reading the data, the code measures parities (stabilizers) such as Z₁Z₂: 'do qubits 1 and 2 agree?'. Every valid code state gives the same answer, so the data is not disturbed, but an error changes the answer.",
        "Measuring a parity also digitises errors. A small unwanted rotation is a superposition of 'no error' and 'a Pauli error'; the syndrome measurement collapses it onto one or the other. Correcting X, Y and Z on each qubit is therefore enough to correct every error on that qubit.",
      ],
    },
    {
      h: "The cycle of an error-corrected computer",
      list: [
        "Encode logical qubits into a code (today usually the surface code, with growing interest in quantum LDPC codes).",
        "Repeatedly measure all stabilizers using ancilla qubits; one round is a QEC cycle, typically around a microsecond on superconducting chips.",
        "Stream the results (syndromes) to a classical decoder, which infers the most likely errors.",
        "Track the corrections in software (the Pauli frame) or apply them, and carry out logical gates in ways that do not spread errors.",
      ],
    },
    {
      h: "Where experiments stand",
      p: [
        "Several milestones have been reported. In 2023 Google showed a distance-5 surface code slightly outperforming distance 3. In 2024 Google reported logical error per cycle falling by about 2.14× for each step from distance 3 to 5 to 7, with the distance-7 logical memory outliving the best physical qubit on the chip by about 2.4×. Neutral-atom experiments by a Harvard, QuEra and MIT team ran algorithms on up to 48 encoded qubits using error-detecting codes. These are claims by the research groups, summarised on our research pages; none of them is yet a machine that runs long algorithms on many corrected logical qubits.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A small rotation becomes a rare flip",
      setup: "Noise rotates a qubit by ε = 0.1 rad about x: Rx(ε) = cos(ε/2)·I − i·sin(ε/2)·X. A syndrome measurement follows.",
      steps: [
        "Probability that the syndrome shows 'no error': cos²(0.05) ≈ 0.9975",
        "Probability it shows an X error: sin²(0.05) ≈ 0.0025",
        "In the first case the small rotation is gone; in the second a full X is detected and corrected",
      ],
      result: "Continuous noise is turned into occasional, discrete errors that the code knows how to fix.",
    },
    {
      title: "How much protection is needed?",
      setup: "An algorithm needs 10⁹ logical operations and should succeed with probability about 0.9.",
      steps: [
        "Failure budget ≈ 0.1 spread over 10⁹ operations",
        "Logical error per operation must be around 10⁻¹⁰",
        "Physical error rates today are around 10⁻³",
      ],
      result: "Error correction has to improve error rates by about seven orders of magnitude for such an algorithm.",
    },
    {
      title: "Cost in qubits, roughly",
      setup: "Surface code, physical error 10⁻³, threshold 10⁻², logical error ≈ 0.1·(p/p_th)^((d+1)/2). Find d and qubits per logical qubit for 10⁻¹².",
      steps: [
        "0.1 × 0.1^((d+1)/2) = 10⁻¹² ⇒ (d+1)/2 = 11 ⇒ d = 21",
        "Qubits for one rotated surface-code patch: 2d² − 1 = 881",
      ],
      result: "Roughly a thousand physical qubits per logical qubit at today's error rates, before counting routing space and magic-state factories. Better physical qubits or codes cut this sharply.",
    },
  ],
  practice: [
    { q: "Why can't a qubit be protected by keeping three copies of it?", a: "Copying an unknown state is forbidden by the no-cloning theorem. Codes entangle the qubit with others instead." },
    { q: "Does measuring a stabilizer such as Z₁Z₂ collapse the encoded superposition?", a: "No. Every code state has the same Z₁Z₂ value, so the measurement reveals nothing about α and β." },
    { q: "Why is correcting X, Y and Z enough?", a: "Any single-qubit error is a combination of I, X, Y and Z, and the syndrome measurement collapses it onto one of these." },
    { q: "What is a QEC cycle?", a: "One round of measuring all the code's stabilizers." },
    { q: "Has error correction been shown to make a logical qubit outlive the best physical qubit?", a: "Google reported this in 2024 for a distance-7 surface-code memory (about 2.4× longer), as a claim of the research group." },
  ],
  tryIt: [
    { label: "Error Correction Lab: encode, add errors, decode", href: "/quantum-error-correction-lab" },
    { label: "Surface Code Lab: stabilizers and syndromes on a grid", href: "/surface-code-lab" },
    { label: "Surface code overhead calculator", href: "/calculators/surface-code-overhead-calculator" },
    { label: "Dictionary: bit-flip code", href: "/dictionary/bit-flip-code" },
    { label: "Dictionary: threshold theorem", href: "/dictionary/threshold-theorem" },
  ],
  sources: [
    { label: "P. W. Shor, “Scheme for reducing decoherence in quantum computer memory” (1995)", note: "The nine-qubit code.", href: "/research/shor-error-correcting-code-1995" },
    { label: "A. M. Steane, “Error correcting codes in quantum theory” (1996)", note: "The seven-qubit code.", href: "/research/steane-error-correcting-codes-1996" },
    { label: "Google Quantum AI, “Suppressing quantum errors by scaling a surface code logical qubit” (2023)", note: "Distance 5 versus 3.", href: "/research/google-suppressing-errors-surface-code-2023" },
    { label: "Google Quantum AI, “Quantum error correction below the surface code threshold” (2024)", note: "Λ ≈ 2.14 from distance 3 to 7.", href: "/research/google-below-threshold-2024" },
    { label: "D. Bluvstein et al., “Logical quantum processor based on reconfigurable atom arrays” (2023)", note: "Up to 48 encoded qubits.", href: "/research/bluvstein-logical-quantum-processor-2023" },
    { label: "QuantumAtlas worked-example check", note: "All numbers recomputed in NumPy on 8 December 2026." },
  ],
};
