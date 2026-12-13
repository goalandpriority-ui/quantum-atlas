import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const shorCode: DictionaryTerm = {
  slug: "shor-code",
  term: "Shor Code",
  shortDefinition: "The first quantum error-correcting code (Peter Shor, 1995): nine physical qubits store one logical qubit by nesting a three-qubit phase-flip code around three three-qubit bit-flip codes, so that any error on any single qubit can be corrected.",
  category: "Error Correction",
  definition: "Before 1995 many physicists doubted that quantum information could be protected at all: copying is forbidden, measurement destroys superpositions, and errors are continuous rather than simple bit flips. Shor's nine-qubit code answered all three objections at once. It protects against bit flips by repeating each qubit three times inside a block, and against phase flips by repeating the blocks three times in the rotated (X) basis. Parity checks reveal where an error happened without revealing the stored state, and because any single-qubit error is a combination of X, Z and Y, correcting those three discrete errors corrects every single-qubit error, including small continuous rotations. The code is too costly to be used directly in modern hardware, but it introduced the ideas that every later code builds on: syndromes, stabilizers, discretisation of errors and degeneracy.",
  technicalDefinition: "The Shor code is a [[9, 1, 3]] CSS stabilizer code. Codewords: |0̄⟩ = ((|000⟩ + |111⟩)/√2)^⊗3 and |1̄⟩ = ((|000⟩ − |111⟩)/√2)^⊗3. Stabilizer generators: six weight-2 Z checks (Z₁Z₂, Z₂Z₃, Z₄Z₅, Z₅Z₆, Z₇Z₈, Z₈Z₉) that detect bit flips inside each block, and two weight-6 X checks (X₁…X₆ and X₄…X₉) that compare the signs of neighbouring blocks. Logical operators of minimum weight 3 include X̄ = Z₁Z₄Z₇ (one Z per block flips every block's sign) and Z̄ = X₁X₂X₃. The code is highly degenerate: Z₁ and Z₂ differ by the stabilizer Z₁Z₂ and act identically on the code space, so a decoder that confuses them still succeeds. It is the concatenation of the three-qubit phase-flip code (outer) with the three-qubit bit-flip code (inner).",
  analogy: "Think of storing a number in three safes, each holding three copies on slips of paper. A smudged slip is outvoted inside its own safe; a whole safe whose contents were swapped is outvoted by the other two safes. Two layers of majority voting protect against two kinds of damage.",
  useCases: [
    "Teaching the core ideas of quantum error correction",
    "Historical proof that quantum information can be protected",
    "Starting point for Bacon–Shor subsystem codes",
    "Small demonstrations of error correction on early hardware",
  ],
  relatedTerms: [
    { slug: "bit-flip-code", term: "Bit-Flip Code" },
    { slug: "phase-flip-code", term: "Phase-Flip Code" },
    { slug: "concatenated-code", term: "Concatenated Code" },
    { slug: "bacon-shor-code", term: "Bacon–Shor Code" },
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "css-code", term: "CSS Code" },
  ],
  misconceptions: [
    "The Shor code does not need to correct infinitely many different errors. Correcting X, Y and Z on each qubit is enough, because any single-qubit error is a combination of these.",
    "Nine qubits is not the minimum for a distance-3 code. The five-qubit code does the same job with five, and the Steane code with seven.",
    "The code does not protect bit flips and phase flips equally. Bit flips are handled inside small blocks, phase flips across blocks, and their failure rates differ.",
    "Measuring the checks does not collapse the logical state. Every check gives the same value on |0̄⟩ and |1̄⟩.",
  ],
  comparison: [
    "Shor code versus Steane code: both are CSS codes of distance 3; Steane uses 7 qubits and has transversal Clifford gates, Shor uses 9 and has simpler weight-2 bit-flip checks.",
    "Shor code versus five-qubit code: the five-qubit code is the smallest distance-3 code but is not CSS and has no simple transversal gates.",
    "Shor code versus surface code: both have weight-limited checks, but the surface code's checks are all weight 4 and local on a grid, and its distance can grow.",
    "Shor code versus Bacon–Shor code: Bacon–Shor keeps Shor's layout but treats some degrees of freedom as gauge, so syndromes come from weight-2 measurements.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Parameters", value: "[[9, 1, 3]]" },
    { label: "Proposed", value: "P. W. Shor, 1995" },
    { label: "Checks", value: "Six weight-2 Z checks, two weight-6 X checks" },
    { label: "Minimum-weight logicals", value: "X̄ = Z₁Z₄Z₇, Z̄ = X₁X₂X₃" },
  ],
  article: [
    {
      h: "Two layers of repetition",
      p: [
        "Inside each block of three, the code is the bit-flip repetition code: |0⟩ → |000⟩, |1⟩ → |111⟩, with checks Z₁Z₂ and Z₂Z₃. A bit flip on one qubit changes the parities, and majority voting undoes it. Each block is put into the superposition (|000⟩ ± |111⟩)/√2, so a phase flip anywhere in a block changes the block's sign from + to −. The outer layer repeats this sign across three blocks and compares neighbouring blocks with the X-type checks X₁…X₆ and X₄…X₉. A wrong sign in one block is outvoted by the other two.",
        "Because a Y error is X and Z together, it trips both layers, and both corrections are applied. A small unwanted rotation, such as e^{−iεX} on one qubit, is a superposition of 'no error' and 'X error'; measuring the checks collapses it to one or the other, and either outcome is then handled. This discretisation is why a finite set of corrections suffices.",
      ],
      formula: [
        "|0̄⟩ = ((|000⟩ + |111⟩)/√2)^⊗3,   |1̄⟩ = ((|000⟩ − |111⟩)/√2)^⊗3",
        "Z checks: Z₁Z₂, Z₂Z₃, Z₄Z₅, Z₅Z₆, Z₇Z₈, Z₈Z₉",
        "X checks: X₁X₂X₃X₄X₅X₆,  X₄X₅X₆X₇X₈X₉",
        "Block phase-flip parity: q = (1 − (1 − 2p)³)/2",
      ],
    },
    {
      h: "Logical failure under one-sided noise (optimal majority decoding, perfect checks)",
      table: {
        head: ["Physical error p", "Only Z errors", "Only X errors"],
        rows: [
          ["1%", "2.5 × 10⁻³", "8.9 × 10⁻⁴"],
          ["3%", "2.0 × 10⁻²", "7.9 × 10⁻³"],
        ],
        caption: "Computed exactly from the code structure in NumPy; real circuits add errors from the check measurements themselves.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Degeneracy: correcting the wrong qubit still works",
      setup: "A Z error hits qubit 1 of the encoded state. The X checks show that block 1 has the wrong sign but cannot tell which of qubits 1, 2 or 3 was hit. The decoder applies Z to qubit 2. Is the state correct?",
      steps: [
        "Net operator: Z₂ Z₁ = Z₁Z₂",
        "Z₁Z₂ is one of the stabilizers, so it acts as the identity on every codeword",
        "The logical state is restored exactly",
      ],
      result: "In the Shor code, phase errors inside a block do not need to be located, only counted modulo 2. This degeneracy is why the code fails on fewer two-qubit errors than a non-degenerate code of the same size would.",
    },
    {
      title: "Bit flips are easier than phase flips here",
      setup: "Compare the logical failure probability when each qubit suffers only Z errors with probability p, and when it suffers only X errors with probability p. Take p = 1% and assume perfect checks.",
      steps: [
        "Z errors: a block's sign flips when it has an odd number of Z errors, q = (1 − (1 − 2p)³)/2 = 0.0294; the outer code fails when two or more blocks flip: 3q² − 2q³ = 2.5 × 10⁻³",
        "X errors: a block fails when it has two or more flips, 3p² − 2p³ = 2.98 × 10⁻⁴; the code fails if any of the three blocks fails: 1 − (1 − 2.98 × 10⁻⁴)³ = 8.9 × 10⁻⁴",
        "Ratio: phase-flip failures are about 2.8 times more likely",
      ],
      result: "The two layers are not symmetric: each block 'collects' three chances for a phase flip. If a device's noise is mostly dephasing, swapping the roles of the layers (bit-flip code outside, phase-flip code inside) would be the better choice.",
    },
    {
      title: "Counting the cost of one syndrome round",
      setup: "Count the two-qubit gates needed to measure all eight checks once with one ancilla per check, and compare with the five-qubit and Steane codes measured the same way.",
      steps: [
        "Shor: six weight-2 checks (12 CNOTs) plus two weight-6 checks (12 CNOTs) = 24",
        "Five-qubit code: four weight-4 checks = 16",
        "Steane code: six weight-4 checks = 24",
      ],
      result: "Despite using more qubits, the Shor code's syndrome cost is similar to the Steane code's. Its larger weight-6 checks are the harder part to make fault tolerant, which motivated the Bacon–Shor variant that measures only weight-2 operators.",
    },
    {
      title: "A small rotation becomes a correctable error",
      setup: "Qubit 5 suffers a small unwanted rotation e^{−i 0.1 X}. What happens when the Z checks are measured?",
      steps: [
        "e^{−i 0.1 X} = cos(0.1) I − i sin(0.1) X",
        "With probability cos²(0.1) = 0.990 the checks show no error and the state is projected back to the code",
        "With probability sin²(0.1) = 0.0100 the checks Z₄Z₅ and Z₅Z₆ both fire, pointing to qubit 5, and X₅ is applied",
        "Either way the logical state is restored",
      ],
      result: "The measurement turns a continuous error into a discrete one, and the code handles both outcomes. This is the reason quantum error correction does not need infinitely precise corrections.",
    },
  ],
  practice: [
    { q: "How many physical qubits does the Shor code use?", a: "Nine." },
    { q: "Which checks detect bit flips?", a: "The six weight-2 Z checks inside the blocks." },
    { q: "What is the code distance?", a: "3." },
    { q: "Why does applying Z₂ fix a Z₁ error?", a: "Z₁Z₂ is a stabilizer, so the two errors are equivalent." },
    { q: "Give a weight-3 logical X.", a: "Z₁Z₄Z₇." },
    { q: "Probability that a block flips sign at p = 2% phase-flip rate?", a: "(1 − 0.96³)/2 ≈ 0.0577." },
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Learn: quantum error correction", href: "/learn/quantum-error-correction" },
    { label: "Dictionary: bit-flip code", href: "/dictionary/bit-flip-code" },
    { label: "Dictionary: phase-flip code", href: "/dictionary/phase-flip-code" },
  ],
  sources: [
    { label: "P. W. Shor, “Scheme for reducing decoherence in quantum computer memory”, Physical Review A 52, R2493 (1995)", note: "Opened 13 Dec 2026. Abstract page: published 1 October 1995; reduces decoherence of stored qubits, assuming it acts independently on each qubit, with a quantum analogue of error-correcting codes.", href: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.52.R2493" },
    { label: "QuantumAtlas Quantum Error Correction Lab guide “Phase flips and the Shor code”", note: "Site's own simulation; gives the 117-of-324 two-qubit failure count not repeated here." },
    { label: "QuantumAtlas worked-example check", note: "Code space, failure probabilities and gate counts computed in NumPy on 9 December 2026." },
  ],
};
