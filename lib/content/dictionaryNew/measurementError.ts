import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy, Stim and PyMatching on 9 Dec 2026.
export const measurementError: DictionaryTerm = {
  slug: "measurement-error",
  term: "Measurement Error (in Error Correction)",
  shortDefinition: "A wrong outcome from a syndrome measurement during error correction: the check reports a problem that is not there, or misses one that is; decoders handle it by repeating measurements and looking at changes over time.",
  category: "Error Correction",
  definition: "Error correction relies on measuring check operators again and again. Those measurements use the same imperfect hardware as everything else, so sometimes a check simply reports the wrong value. If the decoder trusted every report, a single false alarm would trigger a 'correction' that actually puts an error onto a healthy qubit. The standard fix is to repeat the checks every round and look at when a check's value changes, rather than at its value. A real data error makes a check flip and stay flipped. A measurement error makes it flip for one round and then flip back. Decoders treat time as an extra dimension: a defect pair separated in space points to a data error, a pair separated in time at the same check points to a measurement error. This is why surface-code experiments run about d rounds of checks for a distance-d code, and why measurement fidelity is one of the numbers every error-correction paper reports. (Errors in reading out a single qubit at the end of an experiment are covered under readout error.)",
  technicalDefinition: "In a phenomenological or circuit-level noise model, each syndrome bit s_i(t) is reported as s_i(t) ⊕ m_i(t), with m_i(t) = 1 with probability q. The decoder works with detection events D_i(t) = s'_i(t) ⊕ s'_i(t − 1), which are 0 in the absence of faults. A data error at time t creates detection events on the adjacent checks at time t; a measurement error at (i, t) creates detection events at (i, t) and (i, t + 1). Decoding is done on a space-time graph (or hypergraph), and the code's protection against measurement errors is set by the number of rounds: with r rounds, a chain of time-like measurement errors must span the time direction to cause a logical failure, which motivates r ≈ d. Final data-qubit measurements close the space-time volume by providing a last round of syndrome values computed from the data themselves.",
  analogy: "A smoke alarm that occasionally beeps once for no reason. If you evacuated the building at every beep, you would be wrong often. You learn to act only when the alarm keeps sounding: a real fire persists, a glitch does not.",
  useCases: [
    "Designing space-time decoders for surface and repetition codes",
    "Choosing how many syndrome rounds to run",
    "Error budgets that separate measurement, gate and idle errors",
    "Benchmarking mid-circuit measurement quality",
  ],
  relatedTerms: [
    { slug: "syndrome-measurement", term: "Syndrome Measurement" },
    { slug: "readout-error", term: "Readout Error" },
    { slug: "minimum-weight-perfect-matching", term: "Minimum-Weight Perfect Matching" },
    { slug: "circuit-level-noise", term: "Circuit-Level Noise" },
    { slug: "error-budget", term: "Error Budget" },
    { slug: "flag-qubit", term: "Flag Qubit" },
  ],
  misconceptions: [
    "A measurement error does not damage the data directly. The damage comes from acting on a false syndrome.",
    "Majority voting on repeated measurements is not enough. Data errors can happen between the repeats, so the decoder must reason about time and space together.",
    "Perfect final readout is not assumed in good experiments. The final data measurements also carry errors and are included in decoding.",
    "Measurement errors are not always the dominant problem. In circuit-level simulations, gate errors often matter more (see the example below).",
  ],
  comparison: [
    "Measurement error versus readout error: readout error describes single-qubit measurement fidelity in general; measurement error here means a wrong syndrome bit inside an error-correction cycle.",
    "Measurement error versus data error: a data error persists until corrected; a measurement error affects one reported value only.",
    "Phenomenological versus circuit-level models: the phenomenological model adds independent measurement flips; the circuit-level model also includes the gates used to measure.",
    "Time-like versus space-like defect pairs: time-like pairs (same check, consecutive rounds) indicate measurement errors; space-like pairs indicate data errors.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Signature", value: "Detection events at the same check in two consecutive rounds" },
    { label: "Decoder input", value: "Detection events D(t) = s(t) ⊕ s(t − 1)" },
    { label: "Typical rounds", value: "About d rounds for a distance-d code" },
    { label: "Cost in simulation (repetition code, 3%)", value: "About 7–13 times higher failure than with perfect checks" },
  ],
  article: [
    {
      h: "Detection events: looking at changes",
      p: [
        "Suppose a check should read 0 in every round. A measurement error in round 3 makes the record 0, 0, 1, 0, 0. Taking the XOR of each round with the previous one gives detection events in rounds 3 and 4: two events, one above the other in time. A data error in round 3 instead makes the record 0, 0, 1, 1, 1: only one detection event at that check, in round 3, with its partner on a neighbouring check in the same round. The decoder never needs to know which reported values were wrong; it only matches detection events.",
        "With measurement errors, a distance-d code needs about d rounds before a logical decision is made. Fewer rounds would let a short chain of measurement errors near the end be mistaken for data errors, so the code's time-like protection would be weaker than its space-like protection.",
      ],
      formula: [
        "Reported bit: s'_i(t) = s_i(t) ⊕ m_i(t),  P(m = 1) = q",
        "Detection event: D_i(t) = s'_i(t) ⊕ s'_i(t − 1)",
        "Measurement error at (i, t) ⇒ D_i(t) = D_i(t + 1) = 1",
      ],
    },
    {
      h: "Repetition code with and without measurement errors (QuantumAtlas simulation)",
      table: {
        head: ["Error rate p", "Model", "d = 3", "d = 5", "d = 7"],
        rows: [
          ["1%", "Perfect checks", "4.5 × 10⁻⁴", "1.5 × 10⁻⁵", "0 seen"],
          ["1%", "Checks also flip with p", "1.6 × 10⁻³", "9.5 × 10⁻⁵", "0 seen"],
          ["3%", "Perfect checks", "3.7 × 10⁻³", "4.0 × 10⁻⁴", "4.0 × 10⁻⁵"],
          ["3%", "Checks also flip with p", "1.4 × 10⁻²", "3.0 × 10⁻³", "5.2 × 10⁻⁴"],
        ],
        caption: "Logical failure over d rounds; data depolarisation p before each round, measurement flip probability p in the second model. Stim 1.16 + PyMatching 2.4, 200,000 shots per point, seed 2026.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Telling the two errors apart",
      setup: "A check's true value is 0 throughout five rounds. Write the reported record and the detection events for (a) a measurement error in round 3 and (b) a data error just before round 3.",
      steps: [
        "(a) Record 0, 0, 1, 0, 0; XOR with previous round: events in rounds 3 and 4",
        "(b) Record 0, 0, 1, 1, 1; events only in round 3 at this check (the partner event is on the neighbouring check, also in round 3)",
        "A decoder matching events pairs (a) vertically in time and (b) horizontally in space",
      ],
      result: "Looking at changes rather than values turns both kinds of fault into pairs of events, so one matching problem handles them together. No separate 'measurement error detector' is needed.",
    },
    {
      title: "Why not just measure three times?",
      setup: "A single check is measured r times with flip probability q = 1% each time, and the majority is taken. Compute the chance that the vote is wrong.",
      steps: [
        "r = 1: 1%",
        "r = 3: 3q² − 2q³ = 2.98 × 10⁻⁴",
        "r = 5: 9.85 × 10⁻⁶",
        "But if a data error happens between the repeats, the true value changes partway and the vote is meaningless",
      ],
      result: "Voting is fine for a single static measurement. In error correction the data keep changing, so repeats must be decoded jointly with data errors, which is what space-time matching does.",
    },
    {
      title: "What measurement errors cost a repetition code",
      setup: "Using the simulation table above, compare failure rates with perfect checks and with checks that flip as often as data qubits, at p = 3%.",
      steps: [
        "d = 3: 3.7 × 10⁻³ → 1.4 × 10⁻², about 4 times worse",
        "d = 5: 4.0 × 10⁻⁴ → 3.0 × 10⁻³, about 7 times worse",
        "d = 7: 4.0 × 10⁻⁵ → 5.2 × 10⁻⁴, about 13 times worse",
      ],
      result: "Measurement errors give errors a second direction (time) in which to form chains, so they hurt more at larger distance in this regime. Both models still improve with distance at 3%, so the code is below threshold in both.",
    },
    {
      title: "How much do measurement errors matter in a surface code?",
      setup: "Simulate a distance-5 rotated surface code (5 rounds) with every error source at 0.2%: two-qubit and single-qubit gates, measurement, reset and data idling. Then double or remove only the measurement error. (QuantumAtlas simulation, Stim + PyMatching, 1,000,000 shots each.)",
      steps: [
        "Baseline: 2.20 × 10⁻⁴ logical error per round",
        "Measurement error doubled to 0.4%: 2.46 × 10⁻⁴ (+12%)",
        "Measurement error removed: 1.67 × 10⁻⁴ (−24%)",
        "For comparison, doubling gate error gives 8.46 × 10⁻⁴ (+285%)",
      ],
      result: "In this uniform model, measurement errors are a modest part of the budget; gate errors dominate because each check uses four CNOTs. Real devices often have higher measurement error than gate error, which shifts the balance, so the comparison must be repeated with measured rates.",
    },
  ],
  practice: [
    { q: "What does a single measurement error look like in detection events?", a: "Two events at the same check in consecutive rounds." },
    { q: "Why do surface-code experiments run about d rounds?", a: "So the protection against time-like chains of measurement errors matches the spatial distance." },
    { q: "Majority of 3 repeats at q = 2%?", a: "3(0.02)² − 2(0.02)³ ≈ 1.18 × 10⁻³." },
    { q: "Does a measurement error change the data qubits?", a: "No; only acting on the wrong syndrome would." },
    { q: "Record 0, 1, 1, 1: where is the detection event?", a: "In round 2 only (a data error, not a measurement error)." },
    { q: "In the simulated surface code, which matters more: doubling measurement error or gate error?", a: "Gate error (+285% versus +12%)." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: syndrome measurement", href: "/dictionary/syndrome-measurement" },
    { label: "Dictionary: readout error", href: "/dictionary/readout-error" },
  ],
  sources: [
    { label: "E. Dennis, A. Kitaev, A. Landahl and J. Preskill, “Topological quantum memory”, J. Math. Phys. 43, 4452 (2002)", note: "arXiv abstract page opened 9 December 2026. Error recovery with faulty measurements as a three-dimensional problem.", href: "https://arxiv.org/abs/quant-ph/0110143" },
    { label: "C. Gidney, “Stim: a fast stabilizer circuit simulator”, Quantum 5, 497 (2021)", note: "arXiv abstract page opened 9 December 2026. Simulator used for the tables on this page.", href: "https://arxiv.org/abs/2103.02202" },
    { label: "QuantumAtlas simulation", note: "Stim 1.16 and PyMatching 2.4, seed 2026, run 9 December 2026: repetition-code and surface-code memory experiments described above." },
  ],
};
