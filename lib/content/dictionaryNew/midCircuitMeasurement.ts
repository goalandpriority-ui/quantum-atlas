import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const midCircuitMeasurement: DictionaryTerm = {
  slug: "mid-circuit-measurement",
  term: "Mid-Circuit Measurement",
  shortDefinition: "Measuring some qubits partway through a circuit while others keep evolving, usually so that later operations can depend on the results (feed-forward); it is essential for error correction, qubit reuse, teleportation and dynamic circuits.",
  category: "Gates & Circuits",
  definition: "Early cloud quantum computers only allowed measurement at the very end of a circuit. Many important tasks need more: error correction measures ancilla qubits again and again to extract syndromes without stopping the computation; teleportation and measurement-based computing need corrections conditioned on outcomes; and resetting and reusing qubits lets a small device run a larger circuit. Mid-circuit measurement means reading out some qubits while the rest stay coherent, and often feeding the result into later gates (dynamic circuits). It is technically demanding because readout is slow compared with gates and can disturb neighbouring qubits, so its speed and crosstalk are now standard hardware specifications.",
  technicalDefinition: "A mid-circuit measurement is a projective (or more generally POVM) measurement on a subset of qubits at an intermediate time, with the outcome stored in a classical register. The post-measurement state of the rest is the normalised conditional state; feed-forward applies gates conditioned on the register. The deferred-measurement principle says that measurements followed by classically controlled gates can be replaced by quantum-controlled gates with all measurements at the end, giving the same output statistics, at the cost of keeping qubits alive longer and losing the ability to reuse them. Performance metrics include measurement fidelity, duration, the dephasing or error it induces on spectator qubits, and the latency of classical feed-forward relative to coherence times.",
  analogy: "Think of a cook tasting the sauce halfway through and adjusting the seasoning, rather than only tasting the finished dish. The tasting has to be quick and must not spoil the other pots on the stove.",
  useCases: [
    "Syndrome extraction in quantum error correction",
    "Teleportation, entanglement swapping and gate teleportation",
    "Qubit reset and reuse to run wide circuits on fewer qubits",
    "Iterative phase estimation and adaptive algorithms",
  ],
  relatedTerms: [
    { slug: "syndrome-measurement", term: "Syndrome Measurement" },
    { slug: "readout-error", term: "Readout Error" },
    { slug: "quantum-teleportation", term: "Quantum Teleportation" },
    { slug: "measurement-based-quantum-computing", term: "Measurement-Based Quantum Computing" },
    { slug: "quantum-non-demolition-measurement", term: "Quantum Non-Demolition Measurement" },
    { slug: "crosstalk", term: "Crosstalk" },
  ],
  misconceptions: [
    "Mid-circuit measurement is not just an end-of-circuit measurement moved earlier. It must leave other qubits undisturbed, which is much harder.",
    "Feed-forward is not always needed. Deferred measurement can replace it, but at the cost of more qubits or longer coherence.",
    "Measurement plus conditional flip is not a perfect reset. Readout errors and thermal excitation leave a residual excited population.",
  ],
  comparison: [
    "Mid-circuit versus final measurement: final measurement ends the computation; mid-circuit measurement must preserve the other qubits' coherence.",
    "Feed-forward versus deferred measurement: feed-forward uses classical control in real time; deferred measurement uses quantum-controlled gates and measures at the end.",
    "Measurement-based reset versus unconditional reset: unconditional reset (driving into a lossy mode) needs no readout; measurement-based reset is simpler to implement but inherits readout errors.",
    "Mid-circuit measurement versus weak measurement: mid-circuit measurements are usually strong projective measurements; weak measurements extract partial information with little disturbance.",
    "Mid-circuit measurement versus leakage detection: a leakage check asks whether the qubit left the {|0⟩, |1⟩} subspace, not which basis state it is in, and is used to trigger a reset.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Key uses", value: "Error correction, teleportation, qubit reuse" },
    { label: "Main risks", value: "Spectator dephasing, crosstalk, latency" },
    { label: "Alternative", value: "Deferred measurement (quantum control, measure at end)" },
    { label: "Dynamic circuits", value: "Gates conditioned on mid-circuit results" },
  ],
  article: [
    {
      h: "Why it is hard",
      p: [
        "Readout of a superconducting qubit typically takes hundreds of nanoseconds, many times a gate duration, and involves driving a resonator with microwave photons. Those photons can dephase nearby qubits, and the readout drive can cause transitions to higher levels. Meanwhile, the other qubits idle and decohere. Trapped-ion and neutral-atom systems face different problems: scattered light from fluorescence detection can be absorbed by neighbouring ions or atoms, so qubits are often shuttled away or shelved into protected states before measurement.",
        "Feed-forward adds a classical latency: the result must be digitised, processed and turned into a control signal before it is useful. For error correction, the decoder must keep up with the stream of syndromes; for teleportation-style corrections, Pauli frame tracking can defer corrections in software instead of applying them immediately.",
      ],
      formula: [
        "ρ → Π_m ρ Π_m / p(m),   p(m) = Tr(Π_m ρ)",
        "Idle error during readout ≈ 1 − e^{−t_meas/T2}",
        "Majority of 3 readouts: error ≈ 3e²(1 − e) + e³",
      ],
    },
    {
      h: "Error budget during a 500 ns mid-circuit readout",
      table: {
        head: ["Quantity", "Value", "How computed"],
        rows: [
          ["Spectator dephasing (T2 = 100 µs)", "0.50%", "1 − e^{−0.5/100}"],
          ["Residual excitation after measure-and-flip reset (1% readout error)", "≈ 1%", "Readout error carried into the reset"],
          ["Error after majority vote of 3 readouts (2% each)", "0.12%", "3e²(1 − e) + e³"],
        ],
        caption: "Illustrative numbers chosen for the calculation, not a specific device.",
      },
    },
  ],
  workedExamples: [
    {
      title: "What idling costs during a measurement",
      setup: "A 500 ns readout is performed on one qubit while 20 others wait with T2 = 100 µs. Estimate the dephasing error per spectator and the chance that at least one spectator suffers an error.",
      steps: [
        "Per spectator: 1 − e^{−0.5/100} = 0.50%",
        "At least one of 20: 1 − (1 − 0.005)²⁰ ≈ 9.5%",
        "Dynamical decoupling during readout reduces the slow-noise part",
      ],
      result: "Slow readout makes every other qubit pay. That is why mid-circuit measurement time, not just fidelity, is a key specification, and why decoupling pulses are often inserted on idle qubits during readout.",
    },
    {
      title: "Reset by measurement and conditional flip",
      setup: "A qubit is in an equal mixture of |0⟩ and |1⟩. It is measured and flipped if the result is 1. Readout error is 1% in each direction. What excited population remains?",
      steps: [
        "Truly |1⟩ (prob 0.5), read as 0 (1%): not flipped, stays |1⟩: 0.005",
        "Truly |0⟩ (0.5), read as 1 (1%): wrongly flipped to |1⟩: 0.005",
        "Residual excited population ≈ 1%",
      ],
      result: "Measurement-based reset is only as good as the readout. Repeating the measure-and-flip step, or combining it with an unconditional reset drive, lowers the residual further.",
    },
    {
      title: "Repeating a measurement to beat readout error",
      setup: "A quantum non-demolition readout has 2% error. If it is repeated three times and the majority is taken, what is the error (assuming independent errors and no state change)?",
      steps: [
        "Wrong majority needs at least 2 of 3 wrong: 3 × 0.02² × 0.98 + 0.02³",
        "= 0.001176 + 0.000008 = 0.00118",
      ],
      result: "Three repetitions cut the error from 2% to 0.12%, if the measurement really is non-demolition and the qubit does not decay in between. In practice T1 decay between readouts limits the gain.",
    },
    {
      title: "Running a wide circuit on two qubits",
      setup: "The Bernstein–Vazirani algorithm on an n-bit secret normally uses n + 1 qubits. How can mid-circuit measurement and reset run it on 2 qubits?",
      steps: [
        "Keep one target qubit in |−⟩ throughout",
        "For each bit i: put a fresh qubit in |+⟩, apply CNOT to the target if s_i = 1, apply H and measure, giving s_i; then reset and reuse the qubit",
        "n rounds recover all n bits with 2 physical qubits",
      ],
      result: "Qubit reuse trades width for depth. It works whenever qubits interact with the rest of the circuit only for a limited time, and it is a common use of dynamic-circuit features on current cloud devices.",
    },
    {
      "title": "Phase estimation with one ancilla",
      "setup": "Textbook phase estimation reads an 8-bit phase with 8 ancilla qubits and an inverse QFT. Iterative phase estimation uses one ancilla, measured and reset 8 times. Compare the resources.",
      "steps": [
        "Textbook: 8 ancillas + the system register, 28 controlled rotations in the inverse QFT",
        "Iterative: 1 ancilla, 8 rounds; round k applies controlled-U^{2^{(8−k)}} and a phase correction set by earlier results",
        "Each correction is a single Rz whose angle is computed classically from the bits measured so far"
      ],
      "result": "Mid-circuit measurement, reset and feed-forward replace 7 ancillas and the whole inverse QFT. The price is a classical computation between rounds, which has to be fast compared with the coherence time of the system register."
    },
  ],
  practice: [
    { q: "Name two tasks that need mid-circuit measurement.", a: "Error-correction syndrome extraction and teleportation (also qubit reuse)." },
    { q: "What principle lets you move measurements to the end?", a: "The deferred-measurement principle." },
    { q: "Spectator dephasing for a 1 µs readout with T2 = 200 µs?", a: "About 0.5%." },
    { q: "Majority-of-3 error for 1% single-readout error?", a: "About 0.03%." },
    { q: "Why can't measurement-based reset be perfect?", a: "Readout errors cause wrong or missing flips." },
    { q: "What is a dynamic circuit?", a: "A circuit whose later gates depend on mid-circuit measurement results." },
    {"q": "How many ancillas does iterative phase estimation need?", "a": "One."},
    {"q": "Dephasing for 20 rounds of 1 µs feed-forward at T2 = 100 µs?", "a": "About 18%."},
    {"q": "Name one way to reduce spectator dephasing during readout.", "a": "Dynamical decoupling pulses on the idle qubits, or a faster readout."},
    {"q": "Why does Pauli frame tracking help feed-forward?", "a": "Pauli corrections are recorded in software and applied by reinterpreting later results, so no real-time gate is needed."},
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Quantum Teleportation Lab", href: "/quantum-teleportation-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Dictionary: syndrome measurement", href: "/dictionary/syndrome-measurement" },
  ],
  sources: [
    { label: "R. de Wolf, “Quantum Computing: Lecture Notes”, arXiv:1907.09415", note: "Opened 13 Dec 2026. Chapter 2, Exercise 6: intermediate measurements in a circuit can be avoided by using one extra qubit for each postponed measurement (the deferred-measurement idea).", href: "https://arxiv.org/abs/1907.09415" },
    { label: "A. D. Córcoles, M. Takita, K. Inoue et al., “Exploiting dynamic quantum circuits in a quantum algorithm with superconducting qubits”, arXiv:2102.01682 (Physical Review Letters 127, 100501, 2021)", note: "Opened 13 Dec 2026. Runs circuits that measure qubits mid-computation and act on the results before the circuit ends, demonstrating an adaptive version of quantum phase estimation on superconducting hardware.", href: "https://arxiv.org/abs/2102.01682" },
    { label: "QuantumAtlas worked-example check", note: "Error-budget numbers computed in NumPy on 9 December 2026; the device numbers are illustrative." },
  ],
};
