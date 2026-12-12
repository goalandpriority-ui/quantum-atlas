import type { DictionaryTerm } from "../dictionary";

// Results checked by hand and with NumPy on 8 Dec 2026.
export const ancillaQubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Helper qubits",
      p: [
        "An ancilla qubit (from the Latin for “servant”) is an extra qubit used to help a computation without holding part of its input or final output. Ancillas collect information about other qubits without disturbing them, store temporary results, make some gates cheaper, or catch errors. They usually start in a known state, |0⟩ or |+⟩, and at the end are either measured or returned to their starting state so they can be reused.",
        "The word covers several quite different jobs, listed below. What they share is that the computation would be impossible, more expensive or less reliable without the extra qubit.",
      ],
    },
    {
      h: "What ancillas are used for",
      table: {
        head: ["Use", "What the ancilla does", "Example"],
        rows: [
          ["Syndrome measurement", "Collects a parity of data qubits and is measured", "Every check in the surface code"],
          ["Phase kickback and the Hadamard test", "Picks up a phase that reveals a property of a unitary", "Phase estimation, overlap estimation"],
          ["Scratch space for reversible logic", "Holds intermediate values, later uncomputed", "Adders, oracles in Grover's algorithm"],
          ["Cheaper multi-controlled gates", "Stores partial ANDs of controls", "n-controlled X from Toffolis"],
          ["Gate teleportation", "Carries a prepared resource state", "Magic-state injection for T gates"],
          ["Flag qubits", "Detects dangerous error propagation during syndrome circuits", "Fault-tolerant checks with few qubits"],
        ],
      },
    },
    {
      h: "Clean, dirty and reused ancillas",
      list: [
        "Clean ancilla: starts in a known state, usually |0⟩, and must be returned to it.",
        "Dirty (borrowed) ancilla: starts in an unknown state, perhaps holding another part of the computation, and must be returned to that same state. Some constructions work with dirty ancillas, which saves qubits.",
        "Mid-circuit measurement and reset let one physical qubit serve as many ancillas in turn, trading width for time.",
      ],
    },
    {
      h: "Why uncomputation matters",
      p: [
        "If an ancilla holds a value computed from data in superposition and is left as it is, it stays entangled with the data. That entanglement destroys the interference that quantum algorithms rely on: the data qubits now look partly measured. Bennett's 1973 trick for reversible computing fixes this: compute the value, copy out what is needed, then run the computation backwards to reset the ancilla. The extra gates are the price of clean interference.",
      ],
      formula: [
        "Hadamard test:  P(ancilla = 0) = (1 + Re⟨ψ|U|ψ⟩)/2",
        "compute–copy–uncompute:  |x⟩|0⟩|0⟩ → |x⟩|f(x)⟩|0⟩ → |x⟩|f(x)⟩|f(x)⟩ → |x⟩|0⟩|f(x)⟩",
      ],
    },
  ],
  workedExamples: [
    {
      title: "A Hadamard test",
      setup: "Ancilla in |0⟩, apply H, controlled-U with U = Z on a target |ψ⟩, H again, measure the ancilla.",
      steps: [
        "|ψ⟩ = |0⟩: ⟨0|Z|0⟩ = 1, so P(0) = (1 + 1)/2 = 1",
        "|ψ⟩ = |1⟩: ⟨1|Z|1⟩ = −1, so P(0) = 0",
        "|ψ⟩ = |+⟩: ⟨+|Z|+⟩ = 0, so P(0) = 0.5",
      ],
      result: "The ancilla's statistics reveal ⟨ψ|U|ψ⟩ without measuring the target directly. Adding an S† on the ancilla gives the imaginary part.",
    },
    {
      title: "Garbage left in an ancilla",
      setup: "A data qubit is in (|0⟩ + |1⟩)/√2. A CNOT copies its value into an ancilla, which is then forgotten.",
      steps: [
        "Joint state: (|00⟩ + |11⟩)/√2",
        "Data qubit alone (trace out the ancilla): ρ = ½(|0⟩⟨0| + |1⟩⟨1|)",
        "The off-diagonal term, ½ before the CNOT, is now 0",
      ],
      result: "The superposition has become a classical mixture, so a final Hadamard no longer returns |0⟩ with certainty. Uncomputing the ancilla (a second CNOT) restores the coherence.",
    },
    {
      title: "Multi-controlled X with ancillas",
      setup: "Build an X gate controlled on 5 qubits using Toffoli gates and clean ancillas (the standard construction with clean ancillas; see Barenco et al., 1995).",
      steps: [
        "Use n − 2 = 3 ancillas to hold partial ANDs",
        "Compute the ANDs: 3 Toffolis; final Toffoli onto the target: 1; uncompute: 3",
        "Total 2n − 3 = 7 Toffolis",
      ],
      result: "With ancillas the cost grows linearly in n. Without them, constructions exist but use more gates, so qubits and gates are traded against each other.",
    },
  ],
  practice: [
    { q: "What does 'ancilla' mean?", a: "A helper qubit used during a computation but not part of its input or output." },
    { q: "Why must ancillas be uncomputed in many algorithms?", a: "Leftover values stay entangled with the data and destroy interference." },
    { q: "In a Hadamard test with U = Z and |ψ⟩ = |0⟩, what is P(ancilla = 0)?", a: "1." },
    { q: "What is a dirty ancilla?", a: "One that starts in an unknown state and must be returned to that same state." },
    { q: "How many syndrome ancillas does a distance-3 rotated surface code use?", a: "3² − 1 = 8." },
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    { label: "Dictionary: syndrome measurement", href: "/dictionary/syndrome-measurement" },
    { label: "Dictionary: phase kickback", href: "/dictionary/phase-kickback" },
  ],
  sources: [
    { label: "C. H. Bennett, “Logical reversibility of computation”, IBM Journal of Research and Development 17, 525–532 (1973)", note: "Opened 12 Dec 2026. A reversible machine saves its intermediate results, copies the output, then retraces its steps backward to dispose of the intermediate results.", href: "https://www.cs.princeton.edu/courses/archive/fall06/cos576/papers/bennett73.html" },
    { label: "A. Barenco, C. H. Bennett, R. Cleve et al., “Elementary gates for quantum computation”, arXiv:quant-ph/9503016 (Physical Review A 52, 3457, 1995)", note: "Opened 11 Dec 2026. One-qubit gates together with the two-qubit XOR (CNOT) can build any unitary on any number of qubits; the paper counts the gates needed for Toffoli-type and other controlled gates.", href: "https://arxiv.org/abs/quant-ph/9503016" },
    { label: "R. Chao and B. W. Reichardt, “Quantum error correction with only two extra qubits”, arXiv:1705.02329 (Physical Review Letters 121, 050502, 2018)", note: "Opened 12 Dec 2026. Adds ‘flag’ qubits that catch faults which could spread into correlated data errors, giving fault-tolerant error correction for distance-three codes with only two ancillas.", href: "https://arxiv.org/abs/1705.02329" },
    { label: "D. Gottesman and I. L. Chuang, gate teleportation (1999)", note: "", href: "/research/gottesman-chuang-teleportation-gates-1999" },
    { label: "QuantumAtlas worked-example check", note: "Results checked on 8 December 2026." },
  ],
};
