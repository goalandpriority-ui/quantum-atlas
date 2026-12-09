import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy, Stim and PyMatching on 9 Dec 2026.
export const circuitLevelNoise: DictionaryTerm = {
  slug: "circuit-level-noise",
  term: "Circuit-Level Noise",
  shortDefinition: "A noise model for simulating error correction in which every operation of the actual syndrome-extraction circuit (gates, resets, measurements and idling) can fail, so that errors can spread through the circuit as they would on real hardware.",
  category: "Error Correction",
  definition: "To predict how well an error-correcting code works, you need a model of the errors. The simplest, called code capacity, lets data qubits fail but assumes the checks are measured perfectly. A step up, the phenomenological model, also lets measurement results be wrong. The most realistic common model is circuit-level noise: you write down the exact circuit that measures the checks, with every CNOT, reset, measurement and idle step, and let each one fail with some probability. This captures effects the simpler models miss, especially how a single faulty two-qubit gate can damage two qubits, or how an error on a measurement qubit can be copied onto several data qubits. Thresholds and logical error rates drop substantially when moving from code capacity to circuit level, so circuit-level numbers are the ones that matter for hardware planning. Fast simulators such as Stim make circuit-level studies of large codes routine.",
  technicalDefinition: "A circuit-level noise model attaches a Pauli channel to each location of a circuit: after each single-qubit gate a single-qubit depolarising channel with probability p₁, after each two-qubit gate a two-qubit depolarising channel with probability p₂ (each of the 15 non-identity two-qubit Paulis with probability p₂/15), a flip of each reset with probability p_r, a flip of each measurement result with probability p_m, and idle noise on qubits waiting during a layer. A uniform model sets all of these to one value p. The resulting detector error model lists, for each elementary fault, which detectors (parity checks on measurement results) and logical observables it flips; decoders such as matching run on it. Compared with code capacity and phenomenological models, the circuit-level model includes error propagation through CNOTs ('hook' errors), correlated two-qubit faults and the different weights of different fault types. Wang et al. reported toric-code matching thresholds of 15.5% with ideal syndrome extraction and 0.78% with faulty extraction in their model, illustrating how strongly the noise model matters.",
  analogy: "Testing a car's brakes on a lab bench versus on a real road. The bench (code capacity) tells you the brake pads work. Only the road test (circuit level), with the engine, steering and driver all making their own small mistakes, tells you whether the car stops in time.",
  useCases: [
    "Realistic threshold and logical-error estimates",
    "Comparing syndrome-extraction circuits and CNOT orderings",
    "Building error budgets from measured component error rates",
    "Generating training data and graphs for decoders",
  ],
  relatedTerms: [
    { slug: "measurement-error", term: "Measurement Error" },
    { slug: "error-budget", term: "Error Budget" },
    { slug: "pseudo-threshold", term: "Pseudo-Threshold" },
    { slug: "flag-qubit", term: "Flag Qubit" },
    { slug: "correlated-errors", term: "Correlated Errors" },
    { slug: "depolarizing-channel", term: "Depolarizing Channel" },
  ],
  misconceptions: [
    "Circuit-level noise is not the same as 'real' noise. It is still a model, usually Pauli and independent, and misses leakage, crosstalk and rare bursts unless they are added.",
    "A circuit-level threshold is not a property of the code alone. It depends on the exact circuit, CNOT order and decoder.",
    "'p = 0.1%' is ambiguous. It must say which operations fail with that probability and how idle noise is modelled.",
    "Code-capacity thresholds are not wrong, just optimistic. They measure the code's structure, not the circuit that runs it.",
  ],
  comparison: [
    "Code capacity: only data errors, perfect checks; highest thresholds.",
    "Phenomenological: data errors plus independent measurement flips; checks are still single operations.",
    "Circuit level: every gate, reset, measurement and idle can fail; errors propagate through the circuit; lowest and most realistic thresholds.",
    "Circuit-level versus device-specific noise: device models use measured rates per qubit and gate and may add leakage and crosstalk.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Fault locations", value: "Every gate, reset, measurement and idle step" },
    { label: "Two-qubit depolarising", value: "15 Paulis, each with probability p/15" },
    { label: "Repetition-code threshold (simulated)", value: "Above 12% code capacity; 5–8% circuit level" },
    { label: "Simulation scale (Stim)", value: "Distance-100 surface code circuit analysed in 15 s (reported)" },
  ],
  article: [
    {
      h: "Three noise models, one code",
      p: [
        "The table below runs the same repetition-code memory experiment under the three standard models, all with error rate p. With code capacity noise, failure falls with distance at every rate tested up to 12%. With phenomenological noise (adding measurement flips), the codes still improve with distance at 8%, but only barely at 12%. With circuit-level noise, the improvement is marginal at 5% and reversed by 8%, where larger codes are worse. The threshold has moved from above 12% to somewhere between 5% and 8%, and that is for the simplest code there is.",
        "The reason is error propagation. Each check uses CNOTs, and a fault on a CNOT can leave errors on both of its qubits, or an error on a measurement qubit can be copied to data. Circuit-level models capture this automatically, because they simulate the actual circuit. Tools like Stim make this practical: its paper reports analysing a distance-100 surface code circuit with 20 thousand qubits, 8 million gates and 1 million measurements in 15 seconds, then sampling shots at 1 kHz.",
      ],
      formula: [
        "Two-qubit depolarising: ρ → (1 − p)ρ + (p/15) Σ_{P≠II} P ρ P",
        "Detector: parity of measurement results that is deterministic without noise",
        "Expected faults per round ≈ p × (number of locations)",
      ],
    },
    {
      h: "Repetition-code memory under three noise models (QuantumAtlas simulation)",
      table: {
        head: ["p", "Model", "d = 3", "d = 5", "d = 7"],
        rows: [
          ["3%", "Code capacity", "3.7 × 10⁻³", "4.0 × 10⁻⁴", "4.0 × 10⁻⁵"],
          ["3%", "Phenomenological", "1.4 × 10⁻²", "3.0 × 10⁻³", "5.2 × 10⁻⁴"],
          ["3%", "Circuit level", "5.3 × 10⁻²", "3.4 × 10⁻²", "2.2 × 10⁻²"],
          ["5%", "Circuit level", "0.123", "0.116", "0.109"],
          ["8%", "Circuit level", "0.233", "0.270", "0.299"],
          ["12%", "Phenomenological", "0.160", "0.138", "0.126"],
        ],
        caption: "Logical failure over d rounds. Stim 1.16 generated circuits with data depolarisation, measurement flips, gate depolarisation and reset flips as appropriate; PyMatching 2.4; 200,000 shots per point; seed 2026.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Counting fault locations in one round",
      setup: "One round of a distance-3 rotated surface code (17 qubits) uses 24 CNOTs, 8 Hadamards on X-type measurement qubits, 8 measure-and-reset operations and leaves 9 data qubits exposed to idle noise. Count the locations and the expected number of faults at p = 10⁻³.",
      steps: [
        "Locations: 24 + 8 + 8 (measurements) + 8 (resets) + 9 (data idles) = 57",
        "Expected faults per round: 57 × 10⁻³ ≈ 0.057",
        "So about one round in 18 contains at least one fault, which the code must handle",
      ],
      result: "Even a small code has dozens of places to fail each round. The CNOTs are the largest group and the most dangerous, since each can create two-qubit errors.",
    },
    {
      title: "How much the model changes the answer",
      setup: "Using the table, compare the distance-7 repetition code at p = 3% under code capacity and circuit-level noise.",
      steps: [
        "Code capacity: 4.0 × 10⁻⁵",
        "Circuit level: 2.2 × 10⁻²",
        "Ratio: about 550",
      ],
      result: "The same code at the same nominal error rate looks 550 times better if you ignore the circuit. Any claim about a code's performance needs to state the noise model.",
    },
    {
      title: "Surface code below threshold at circuit level",
      setup: "Simulate rotated surface codes with uniform circuit-level noise p = 0.1% and p = 0.5%, d = 3, 5, 7, and compute the suppression factor Λ between consecutive distances. (QuantumAtlas simulation, Stim + PyMatching.)",
      steps: [
        "p = 0.1%: logical error per round 2.5 × 10⁻⁴, 2.6 × 10⁻⁵, 2.9 × 10⁻⁶, so Λ ≈ 9.8 and 8.7",
        "p = 0.5%: 5.7 × 10⁻³, 2.9 × 10⁻³, 1.5 × 10⁻³, so Λ ≈ 2.0",
        "Five times more physical noise reduces Λ from about 9 to about 2",
      ],
      result: "Under circuit-level noise, Λ depends steeply on how far below threshold the hardware is. Experiments reporting Λ near 2 are operating in the regime where each improvement in physical error rate pays off strongly.",
    },
    {
      title: "Why two-qubit faults are special",
      setup: "A CNOT fails with two-qubit depolarising probability p. What fraction of its faults affect both qubits?",
      steps: [
        "15 non-identity two-qubit Paulis, each with probability p/15",
        "Paulis acting non-trivially on both qubits: 3 × 3 = 9",
        "Fraction: 9/15 = 60% of CNOT faults are two-qubit errors",
      ],
      result: "Most CNOT faults are correlated two-qubit errors. Code-capacity models, which only have independent single-qubit errors, cannot represent this, which is a large part of why circuit-level thresholds are lower.",
    },
  ],
  practice: [
    { q: "Name the three standard noise models from simplest to most realistic.", a: "Code capacity, phenomenological, circuit level." },
    { q: "Probability of each non-identity Pauli in two-qubit depolarising noise?", a: "p/15." },
    { q: "Fraction of two-qubit depolarising faults that hit both qubits?", a: "9/15 = 60%." },
    { q: "Approximate simulated circuit-level threshold of the repetition code?", a: "Between 5% and 8% in this simulation." },
    { q: "What does a detector error model list?", a: "Each elementary fault and the detectors and observables it flips." },
    { q: "Expected faults per round with 57 locations at p = 2 × 10⁻³?", a: "About 0.11." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: depolarizing channel", href: "/dictionary/depolarizing-channel" },
  ],
  sources: [
    { label: "C. Gidney, “Stim: a fast stabilizer circuit simulator”, Quantum 5, 497 (2021)", note: "arXiv abstract page opened 9 December 2026. Source of the distance-100 benchmark figures.", href: "https://arxiv.org/abs/2103.02202" },
    { label: "D. S. Wang, A. G. Fowler, A. M. Stephens and L. C. L. Hollenberg, “Threshold error rates for the toric and surface codes”, Quant. Inf. Comput. 10, 456 (2010)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/0905.0531" },
    { label: "A. G. Fowler, M. Mariantoni, J. M. Martinis and A. N. Cleland, “Surface codes: Towards practical large-scale quantum computation”, Phys. Rev. A 86, 032324 (2012)", note: "arXiv abstract page opened 9 December 2026. Introduction to surface-code circuits.", href: "https://arxiv.org/abs/1208.0928" },
    { label: "QuantumAtlas simulation", note: "Stim 1.16 and PyMatching 2.4, repetition and rotated surface code memory experiments, seed 2026, run 9 December 2026." },
  ],
};
