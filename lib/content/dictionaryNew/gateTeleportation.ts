import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const gateTeleportation: DictionaryTerm = {
  slug: "gate-teleportation",
  term: "Gate Teleportation",
  shortDefinition: "Applying a gate to a qubit by teleporting the qubit through a specially prepared resource state that already has the gate built in; the hard part of the gate is moved offline into state preparation, and only measurements and simple corrections happen online.",
  category: "Gates & Circuits",
  definition: "Ordinary teleportation moves a qubit's state through a Bell pair using two measurements and a Pauli correction. Gottesman and Chuang noticed in 1999 that if a gate is applied to the Bell pair before the teleportation, the teleported qubit comes out with that gate already applied, apart from a correction. For many important gates the correction is simpler than the gate itself. This lets a computer prepare difficult resource states in advance, check or purify them, and then 'spend' them to apply gates. The most important example is magic-state injection: a T gate is performed by consuming a T-type magic state, a CNOT and a measurement, with an S correction half the time. Gate teleportation also underlies measurement-based computing, linear-optics schemes and gates between distant modules of a networked machine.",
  technicalDefinition: "For a gate U, teleporting through (I ⊗ U)|Φ⁺⟩ yields U P|ψ⟩ = (U P U†) U|ψ⟩ for a Pauli P set by the measurement outcomes, so the required correction is U P U†. If U is in the Clifford group, U P U† is a Pauli and the correction can be tracked in a Pauli frame. If U is in the third level of the Clifford hierarchy (for example T, CCZ or Toffoli), U P U† is a Clifford, which can be applied fault-tolerantly. For the T gate a reduced one-qubit version is used: with data |ψ⟩ and ancilla |A⟩ = T|+⟩, apply CNOT from data to ancilla and measure the ancilla in the Z basis; outcome 0 leaves T|ψ⟩ on the data qubit, outcome 1 leaves T†|ψ⟩ up to phase, fixed by applying S. The same circuit with the state diag(1, e^{iφ})|+⟩ applies the phase gate diag(1, e^{iφ}) or its inverse, with correction diag(1, e^{2iφ}).",
  analogy: "Gate teleportation is like a restaurant that prepares sauces in the morning. During service, a dish only needs to be combined with a ready sauce and given a quick final touch, rather than having the sauce cooked from scratch while the customer waits.",
  useCases: [
    "Applying T gates in surface-code computers via magic-state injection",
    "Gates between separate modules or network nodes",
    "Linear-optical quantum computing, where deterministic gates are not available",
    "Moving error-prone gate preparation offline where it can be checked or purified",
  ],
  relatedTerms: [
    { slug: "quantum-teleportation", term: "Quantum Teleportation" },
    { slug: "magic-state", term: "Magic State" },
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "classical-feedforward", term: "Classical Feed-Forward" },
    { slug: "t-gate", term: "T Gate" },
  ],
  misconceptions: [
    "Gate teleportation does not make every gate easy. It works neatly only when the correction U P U† is simpler than U; for gates high in the Clifford hierarchy the corrections become non-Clifford.",
    "The resource state is not free. Its quality sets the gate quality, which is why magic states are distilled before use.",
    "Gate teleportation does not avoid feed-forward. Corrections depend on measurement outcomes and, for T gates, must be applied before the next non-Clifford gate.",
  ],
  comparison: [
    "Gate teleportation versus state teleportation: state teleportation moves a state unchanged; gate teleportation moves it and applies a gate on the way.",
    "Magic-state injection versus direct T gates: on uncorrected hardware T is just a rotation; on surface-code hardware a fault-tolerant T must come from injection.",
    "Gate teleportation versus measurement-based computing: MBQC can be seen as a long chain of small gate teleportations through a cluster state.",
    "Gottesman–Chuang CNOT teleportation versus a direct CNOT: the teleported version needs a 4-qubit resource and Pauli corrections, but lets two distant modules share a CNOT without a direct link.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Proposed by", value: "Gottesman and Chuang, 1999" },
    { label: "Correction rule", value: "U P U† for Pauli P" },
    { label: "T-gate injection", value: "1 magic state, 1 CNOT, 1 measurement, S half the time" },
    { label: "Works best for", value: "Clifford hierarchy level 3 (T, CCZ, Toffoli)" },
  ],
  article: [
    {
      h: "Why the correction is simpler than the gate",
      p: [
        "After ordinary teleportation, the receiver holds P|ψ⟩ for some Pauli P. If the gate U had been applied to the receiver's half of the Bell pair beforehand, the receiver holds U P|ψ⟩ instead. Rewriting U P = (U P U†) U shows that the receiver has U|ψ⟩ with the extra operator U P U† in front. That operator is the correction to undo.",
        "For Clifford gates the correction is a Pauli, which costs nothing because it can be tracked classically. For T, the correction is T X T† = e^{−iπ/4} S X: a Clifford, which is cheap in a surface code. For gates further up the hierarchy, such as √T, the correction is itself non-Clifford (a T gate), so a second injection may be needed. This ladder is why the T gate, the simplest non-Clifford gate with a Clifford correction, is the standard currency of fault-tolerant computing.",
      ],
      formula: [
        "U P|ψ⟩ = (U P U†) U|ψ⟩",
        "T X T† = e^{−iπ/4} S X",
        "Injection of diag(1, e^{iφ}): correction diag(1, e^{2iφ}) on outcome 1",
        "√T → T → S: each step's correction is the square of the gate",
      ],
    },
    {
      h: "Corrections for teleported gates",
      table: {
        head: ["Gate U", "Correction U P U†", "Cost of correction"],
        rows: [
          ["H, S, CNOT (Clifford)", "A Pauli", "Free (Pauli frame)"],
          ["T", "S times a Pauli", "Cheap Clifford"],
          ["CCZ, Toffoli", "CZ / CNOT-type Cliffords", "Cheap Cliffords"],
          ["√T", "T times a Pauli", "Another magic state"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Injecting a T gate into 0.6|0⟩ + 0.8|1⟩",
      setup: "Data |ψ⟩ = 0.6|0⟩ + 0.8|1⟩, ancilla |A⟩ = T|+⟩. Apply CNOT (data control, ancilla target), measure the ancilla in the Z basis, and apply S to the data if the outcome is 1. Compare with T|ψ⟩.",
      steps: [
        "Outcome probabilities: 0.5 and 0.5, independent of |ψ⟩",
        "Outcome 0: data is T|ψ⟩, fidelity 1.000",
        "Outcome 1 without correction: data is T†|ψ⟩, fidelity with T|ψ⟩ only 0.539",
        "Outcome 1 with S: S T† = T, fidelity 1.000",
      ],
      result: "Half the time the injection works directly, and half the time it needs an S. Skipping the correction would leave a gate error of almost 50% for this input, which is why the S must be applied, not ignored.",
    },
    {
      title: "Checking that the T correction is Clifford",
      setup: "Compute T X T† and compare with S X.",
      steps: [
        "T X T† = [[0, e^{−iπ/4}], [e^{iπ/4}, 0]]",
        "S X = [[0, 1], [i, 0]]",
        "T X T† = e^{−iπ/4} · S X exactly (NumPy check)",
      ],
      result: "The X part of a teleportation error turns into S X after the T gate: a Clifford plus a Pauli. That is the algebraic reason T injection needs only cheap corrections.",
    },
    {
      title: "A gate whose correction needs another injection",
      setup: "Use the same circuit with the resource diag(1, e^{iπ/8})|+⟩ to apply √T to 0.6|0⟩ + 0.8|1⟩. What correction does outcome 1 need, and how many magic states are used on average?",
      steps: [
        "Outcome 1 leaves √T†|ψ⟩; fidelity with √T|ψ⟩ is 0.865 without correction",
        "Correction: T = (√T)², restoring fidelity 1.000",
        "T is itself injected with a T state, which needs an S correction half the time",
        "Average magic states: 1 (√T state) + 0.5 (T state) = 1.5",
      ],
      result: "Finer rotations can be injected, but each level down the ladder adds expected extra injections. Most fault-tolerant schemes therefore stop at T and build other rotations from Clifford+T sequences.",
    },
    {
      title: "How many corrections in a large algorithm?",
      setup: "An algorithm uses 10⁶ T gates, all applied by injection. How many S corrections are expected, and how many must happen in real time?",
      steps: [
        "Each injection needs S with probability 0.5: about 5 × 10⁵ S gates",
        "S is not a Pauli, so it cannot be absorbed into the Pauli frame; it must be applied (or the following circuit adjusted) before the next T on that qubit",
        "So the controller makes about 10⁶ real-time decisions, one per injection",
      ],
      result: "Gate teleportation turns the T-gate cost into two parts: magic-state production (offline) and correction latency (online). Both appear in serious resource estimates of fault-tolerant algorithms.",
    },
  ],
  practice: [
    { q: "Correction needed for a teleported Clifford gate?", a: "A Pauli, which can be tracked classically." },
    { q: "Probability that T injection needs an S correction?", a: "0.5." },
    { q: "What is T X T† up to phase?", a: "S X." },
    { q: "Correction for injecting diag(1, e^{iφ})?", a: "diag(1, e^{2iφ})." },
    { q: "Who proposed gate teleportation?", a: "Gottesman and Chuang (1999)." },
    { q: "Why is T, not √T, the standard injected gate?", a: "Its correction (S) is Clifford; √T's correction (T) is not." },
    {"q": "Is the T injection outcome probability dependent on the input state?", "a": "No, it is 0.5 for each outcome."},
  ],
  tryIt: [
    { label: "Quantum Teleportation Lab", href: "/quantum-teleportation-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Dictionary: magic state distillation", href: "/dictionary/magic-state-distillation" },
    { label: "Dictionary: T gate", href: "/dictionary/t-gate" },
  ],
  sources: [
    { label: "D. Gottesman and I. L. Chuang, “Quantum teleportation is a universal computational primitive”, arXiv:quant-ph/9908010 (Nature 402, 390–393, 1999)", note: "Opened 13 Dec 2026. Teleporting qubits through special entangled states performs useful gates, so a quantum computer can be built from single-qubit operations, Bell measurements and GHZ states; gives constructions for fault-tolerant gates.", href: "https://arxiv.org/abs/quant-ph/9908010" },
    { label: "X. Zhou, D. W. Leung and I. L. Chuang, “Methodology for quantum logic gate constructions”, arXiv:quant-ph/0002039 (DOI 10.1103/PhysRevA.62.052316)", note: "Opened 13 Dec 2026. A teleportation-based building block gives a systematic way to construct encoded gates such as the π/8 and Toffoli gates.", href: "https://arxiv.org/abs/quant-ph/0002039" },
    { label: "IBM Quantum Learning, Basics of quantum information: Entanglement in action, “Quantum teleportation”", note: "Opened 11 Dec 2026. Teleportation uses one e-bit (a shared Bell pair) and two bits of classical communication, and the e-bit is used up.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation" },
    { label: "QuantumAtlas worked-example check", note: "Injection circuits for T and √T simulated in NumPy on 9 December 2026." },
  ],
};
