import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const classicalFeedforward: DictionaryTerm = {
  slug: "classical-feedforward",
  term: "Classical Feed-Forward",
  shortDefinition: "Using the result of a measurement, processed by classical electronics, to choose which quantum operations happen next in the same run; it is what turns a fixed circuit into an adaptive (dynamic) one.",
  category: "Gates & Circuits",
  definition: "In a plain quantum circuit every gate is decided before the run starts. Classical feed-forward breaks that rule: a qubit is measured, the bit goes to a controller, and the controller decides on the fly whether to apply a correction, which angle to use next, or whether to repeat a step. Teleportation is the textbook case: Bob's qubit only becomes the teleported state after he applies X and Z corrections chosen by Alice's two measurement bits. Error correction, measurement-based computing, repeat-until-success gates and magic-state injection all depend on the same loop. The quantum part is often easy; the hard part is speed, because the bit must travel through readout electronics, a decision and a pulse generator while the remaining qubits wait and decohere.",
  technicalDefinition: "A feed-forward step maps a measurement record m to a choice of operation U_m (or of later measurement bases) applied to the unmeasured qubits. For a projective measurement {Π_m} the overall map is ρ ↦ Σ_m U_m Π_m ρ Π_m U_m†, which is a valid quantum channel; without feed-forward the same circuit implements Σ_m Π_m ρ Π_m, which discards the information carried by m. When every U_m is a Pauli operator and the rest of the circuit is Clifford, the correction can be postponed by updating a classical Pauli frame and reinterpreting later outcomes, so no real-time gate is needed. Non-Pauli corrections (such as the S correction in T-gate injection or the angle flips in measurement-based computing) must be applied before the next non-Clifford operation, which puts the controller's latency on the critical path. The deferred-measurement principle shows that any feed-forward can be replaced by quantum-controlled gates and final measurement, so feed-forward is a resource-saving device rather than new computational power.",
  analogy: "A satellite-navigation system that recalculates the route each time you miss a turn uses feed-forward: what happens next depends on what was just observed. A paper map printed before the trip cannot do that, which is what a circuit without feed-forward is like.",
  useCases: [
    "Teleportation and entanglement-swapping corrections",
    "Repeat-until-success gate constructions",
    "Choosing adaptive angles in measurement-based quantum computing",
    "Applying S corrections after T-gate (magic-state) injection",
    "Decoding error syndromes and steering a logical computation",
  ],
  relatedTerms: [
    { slug: "mid-circuit-measurement", term: "Mid-Circuit Measurement" },
    { slug: "quantum-teleportation", term: "Quantum Teleportation" },
    { slug: "gate-teleportation", term: "Gate Teleportation" },
    { slug: "measurement-based-quantum-computing", term: "Measurement-Based Quantum Computing" },
    { slug: "syndrome-measurement", term: "Syndrome Measurement" },
    { slug: "qubit-reset", term: "Qubit Reset" },
  ],
  misconceptions: [
    "Feed-forward does not let a quantum computer do things that are impossible without it. By the deferred-measurement principle, the same output statistics can be obtained with quantum-controlled gates; feed-forward saves qubits, gates or coherence time.",
    "Not every correction needs to be applied in real time. Pauli corrections in front of Clifford gates can be tracked in software (a Pauli frame).",
    "Feed-forward is not just a software feature. Its usefulness is set by hardware latency: how long readout, decision and pulse generation take compared with coherence times.",
    "Feed-forward does not send information faster than light in teleportation. The corrections need the classical bits, which travel no faster than light.",
  ],
  comparison: [
    "Feed-forward versus post-selection: post-selection throws away runs with unwanted outcomes; feed-forward repairs them, so no runs are lost.",
    "Feed-forward versus deferred measurement: feed-forward uses classical control in real time; deferred measurement uses quantum-controlled gates and measures at the end, costing coherence time and preventing qubit reuse.",
    "Feed-forward versus feedback control: feedback in control engineering usually means continuously steering a system towards a target; quantum feed-forward usually means discrete, outcome-dependent gate choices inside a circuit.",
    "Real-time correction versus Pauli frame tracking: real-time correction applies the gate physically; frame tracking records it classically and is only possible for Pauli corrections in front of Clifford operations.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Classic example", value: "Teleportation: X^{m₂} Z^{m₁} on Bob's qubit" },
    { label: "Without it", value: "Teleportation fidelity drops to 0.5 on average" },
    { label: "Software shortcut", value: "Pauli frame tracking for Pauli corrections" },
    { label: "Hard limit", value: "Latency compared with coherence time" },
  ],
  article: [
    {
      h: "The loop and its timing",
      p: [
        "A feed-forward step has four stages: the measurement itself, digitising the readout signal into a bit, a classical decision (which may be a simple lookup or a full decoder), and generating the next pulse. On superconducting hardware each stage is measured in hundreds of nanoseconds, so a full loop is often about a microsecond. That is short compared with a person but long compared with a 30–50 ns single-qubit gate. Every waiting qubit pays for it in dephasing, which is why architectures try to keep the decision local (on a field-programmable gate array next to the readout chain) and to avoid real-time corrections when possible.",
        "Which corrections can wait depends on the gates that follow. A Pauli error in front of a Clifford gate turns into another Pauli error after it, so the controller can simply remember that a Pauli correction is owed and flip the meaning of later measurement results. A Pauli in front of a T gate does not stay Pauli: T X T† is proportional to S X, so after T-gate injection the controller must physically apply S before the next T. This is the main reason why the T gate sets the pace of error-corrected computers twice over: magic states are expensive, and each one may need a real-time correction.",
      ],
      formula: [
        "Without feed-forward: ρ ↦ Σ_m Π_m ρ Π_m",
        "With feed-forward: ρ ↦ Σ_m U_m Π_m ρ Π_m U_m†",
        "Teleportation correction: |ψ⟩ = Z^{m₁} X^{m₂} |b_{m₁m₂}⟩",
        "Repeat until success: expected attempts = 1/p",
      ],
    },
    {
      h: "Where feed-forward appears",
      table: {
        head: ["Protocol", "Measured", "Correction", "Can it wait?"],
        rows: [
          ["Teleportation", "2 bits (Bell measurement)", "X and Z on the receiver", "Yes, Pauli frame"],
          ["T-gate injection", "1 bit", "S on the data qubit", "No, before the next T"],
          ["Measurement-based computing", "1 bit per site", "Sign of the next angle", "Only for Pauli measurements"],
          ["Repeat until success", "1 bit", "Undo and retry", "No"],
          ["Surface-code memory", "Syndrome bits each round", "Decoder output", "Yes, frame update"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "How much the teleportation corrections are worth",
      setup: "Teleport random single-qubit states (20,000 Haar-random samples) and compute the average fidelity of Bob's qubit with the input, applying no correction, only the X correction, only the Z correction, or both.",
      steps: [
        "No correction: average fidelity 0.500; Bob's qubit averaged over outcomes is I/2",
        "X correction only: 0.665",
        "Z correction only: 0.668",
        "Both corrections: 1.000",
        "The exact values for one correction are 2/3; the sampled values differ by sampling noise",
      ],
      result: "Without feed-forward Bob holds a maximally mixed state and fidelity is no better than a random guess. Each correction bit restores part of the information, and only both together give the input back. A best classical strategy (measure and resend) reaches 2/3, so a single correction is no better than classical.",
    },
    {
      title: "Repeat until success",
      setup: "A gate construction succeeds with probability p = 0.75 per attempt; on failure, a measurement result tells the controller to undo the damage (a Clifford correction) and try again. How many attempts are needed on average, and how often more than three?",
      steps: [
        "Attempts follow a geometric distribution: mean 1/p = 1.33",
        "More than three attempts: (1 − p)³ = 0.25³ = 1.6%",
        "The circuit depth is therefore random, and the schedule must allow for the tail",
      ],
      result: "Repeat-until-success circuits can implement some rotations with fewer T gates than fixed decompositions, but only because feed-forward lets the controller react. The price is a variable run time, which complicates scheduling in large programs.",
    },
    {
      title: "Data rate of a real-time decoder",
      setup: "A distance-25 surface code measures d² − 1 stabilizers every round, and a round takes 1 µs. What syndrome rate must the decoder keep up with for one logical qubit, and for 100?",
      steps: [
        "Stabilizers per round: 25² − 1 = 624 bits",
        "Rate: 624 bits / 1 µs = 624 million bits per second per logical qubit",
        "100 logical qubits: about 62 billion bits per second",
      ],
      result: "Feed-forward in error correction is a data-processing problem as much as a physics one. If the decoder falls behind, the backlog grows every round, and corrections needed before T gates arrive later and later.",
    },
    {
      title: "Deferred measurement gives the same answer",
      setup: "Compare teleportation done with measurement and classically controlled X and Z, against a version where Alice's qubits stay unmeasured and act as controls of a CNOT and a CZ onto Bob's qubit, with all measurements at the end.",
      steps: [
        "Measured version: fidelity 1.000 for every outcome after corrections",
        "Deferred version: Bob's qubit equals |ψ⟩ exactly before any measurement; Alice's two qubits end in |+⟩|+⟩-type states unentangled with Bob",
        "Difference: the deferred version keeps two extra qubits coherent until the end and needs two-qubit gates across the whole distance",
      ],
      result: "The physics is the same; the resources are not. Across a network, quantum-controlled gates between distant nodes are exactly what teleportation is meant to avoid, so real feed-forward is essential there.",
    },
  ],
  practice: [
    { q: "Which teleportation correction goes with Alice's second bit?", a: "X^{m₂} (with Z^{m₁} for the first bit), in the usual convention." },
    { q: "Average teleportation fidelity with no corrections?", a: "0.5." },
    { q: "Mean number of attempts for a repeat-until-success step with p = 0.5?", a: "Two." },
    { q: "Why can Pauli corrections before Clifford gates be postponed?", a: "Cliffords map Paulis to Paulis, so the correction can be tracked classically in a Pauli frame." },
    { q: "Which correction follows T-gate injection when the outcome is 1?", a: "An S gate, applied before the next T gate." },
    { q: "Does feed-forward add computational power?", a: "No; deferred measurement reproduces the statistics. It saves resources." },
    { q: "Syndrome bits per round for a distance-11 surface code?", a: "11² − 1 = 120." },
  ],
  tryIt: [
    { label: "Quantum Teleportation Lab", href: "/quantum-teleportation-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: mid-circuit measurement", href: "/dictionary/mid-circuit-measurement" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Entanglement in action, “Quantum teleportation”", note: "Opened 11 Dec 2026. Teleportation uses one e-bit (a shared Bell pair) and two bits of classical communication, and the e-bit is used up.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation" },
    { label: "R. de Wolf, “Quantum Computing: Lecture Notes”, arXiv:1907.09415", note: "Opened 13 Dec 2026. Chapter 2, Exercise 6: intermediate measurements in a circuit can be avoided by using one extra qubit for each postponed measurement (the deferred-measurement idea).", href: "https://arxiv.org/abs/1907.09415" },
    { label: "A. Paetznick and K. M. Svore, “Repeat-until-success: non-deterministic decomposition of single-qubit unitaries”, arXiv:1311.1074 (2014)", note: "Opened 13 Dec 2026. Circuits that condition on measurement outcomes and repeat on failure approximate single-qubit unitaries with roughly three times fewer T gates than the state-of-the-art deterministic methods of the time.", href: "https://arxiv.org/abs/1311.1074" },
    { label: "A. D. Córcoles, M. Takita, K. Inoue et al., “Exploiting dynamic quantum circuits in a quantum algorithm with superconducting qubits”, arXiv:2102.01682 (Physical Review Letters 127, 100501, 2021)", note: "Opened 13 Dec 2026. Runs circuits that measure qubits mid-computation and act on the results before the circuit ends, demonstrating an adaptive version of quantum phase estimation on superconducting hardware.", href: "https://arxiv.org/abs/2102.01682" },
    { label: "QuantumAtlas worked-example check", note: "Teleportation fidelities (Monte Carlo over 20,000 Haar-random states) and other numbers computed in NumPy on 9 December 2026." },
  ],
};
