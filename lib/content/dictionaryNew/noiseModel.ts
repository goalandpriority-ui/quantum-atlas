import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy and Qiskit Aer 0.18.4 on 9 Dec 2026.
export const noiseModel: DictionaryTerm = {
  slug: "noise-model",
  term: "Noise Model",
  shortDefinition: "A mathematical description, usually a set of quantum channels attached to gates, idle periods and measurements, of how a real quantum computer deviates from ideal operation. Simulators use noise models to predict hardware results; a common recipe combines depolarizing gate errors, readout bit flips, and T1/T2 relaxation and dephasing, with rates taken from the device's calibration data.",
  category: "Software & Tools",
  definition: "Ideal circuits apply perfect unitaries and perfect measurements. Real devices do not: gates are slightly wrong, qubits lose energy (T1) and phase coherence (T2) while they wait, and readout sometimes reports 1 for 0. A noise model captures these effects as quantum channels, typically written with Kraus operators, inserted into the circuit after the operations they affect. Georgopoulos, Emary and Zuliani describe a model of this kind built from three error groups: a depolarizing channel for gate infidelities (X, Y or Z errors with equal probability), a state-preparation-and-measurement (SPAM) channel that flips the recorded bit with some probability, and a thermal relaxation and dephasing channel computed from each qubit's T1, T2 and the gate duration. They implemented it in Qiskit, fed it IBM calibration data, and compared its predictions with an IBM quantum computer running quantum-walk circuits; after tuning parameters with a genetic algorithm, the model's output distributions came up to 84% closer to the hardware's. Noise models are only approximations. They usually assume errors act independently on each gate and qubit, and they miss effects such as crosstalk or drift unless those are added explicitly.",
  technicalDefinition: "Group 1 (gate infidelity): D(ρ) = (1 − p₁)ρ + (p₁/3)(XρX + YρY + ZρZ), with Kraus operators √(1 − p₁) I and √(p₁/3) X, Y, Z. Group 2 (SPAM): Kraus operators √(1 − p₂) I and √p₂ X applied before measurement. Group 3 (relaxation and dephasing for gate time T_g): p_{T1} = e^{−T_g/T1}, p_{T2} = e^{−T_g/T2}, p_reset = 1 − p_{T1}; for T2 ≤ T1, a phase flip occurs with p_Z = (1 − p_reset)(1 − p_{T2}/p_{T1})/2, a reset to |0⟩ with p_reset, and nothing with p_I = 1 − p_Z − p_reset, giving Kraus operators √p_I I, √p_Z Z, √p_reset |0⟩⟨0| (and |0⟩⟨1|). The weight for reset to |1⟩ rather than |0⟩ is w_e = 1/(1 + e^{2hf/k_BΘ}), negligible at Θ ≈ 15 mK. The channel reproduces excited-state decay e^{−T_g/T1} and coherence decay e^{−T_g/T2}. Simulators apply such channels by density-matrix evolution or by sampling Kraus operators along state-vector trajectories.",
  analogy: "A weather model for a quantum computer. It cannot say exactly which gate will fail on a given run, but given the device's measured 'climate' (error rates, T1, T2), it predicts how often things go wrong and what the results will look like on average.",
  useCases: [
    "Predicting how a circuit will perform on a specific device before spending hardware time",
    "Testing error-mitigation and error-correction methods under realistic error rates",
    "Comparing hardware results with simulation to spot unexpected noise sources",
    "Estimating thresholds and logical error rates in error-correction research",
  ],
  relatedTerms: [
    { slug: "depolarizing-channel", term: "Depolarizing Channel" },
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "amplitude-damping", term: "Amplitude Damping" },
    { slug: "readout-error", term: "Readout Error" },
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "circuit-level-noise", term: "Circuit-Level Noise" },
  ],
  misconceptions: [
    "A noise model is not the device. Georgopoulos et al. found their tuned parameters differed from the calibrated ones, meaning some operations behaved better or worse than calibration data suggested.",
    "Depolarizing noise is not the only kind. Relaxation (T1) is non-unital: it pushes qubits towards |0⟩ rather than towards the maximally mixed state.",
    "Readout error is not a gate error. A perfect state can still be reported wrongly; in our run, 2% readout error alone produced 3.9% wrong-parity outcomes from a perfect Bell state.",
    "Calibrated error rates are not fixed. They are snapshots; T1, T2 and gate fidelities drift between calibrations.",
  ],
  comparison: [
    "Depolarizing vs relaxation channel: depolarizing shrinks the Bloch vector towards the centre; relaxation pulls it towards |0⟩.",
    "Gate-level vs circuit-level noise models: gate-level attaches channels to each gate; circuit-level also includes idle errors, measurement and reset, as used in error-correction studies.",
    "Pauli vs general noise: Pauli channels can be simulated with stabilizer methods; amplitude damping cannot be written as a Pauli channel.",
    "Calibrated vs fitted parameters: calibrated rates come from device characterisation; fitted rates are tuned to match observed output, as Georgopoulos et al. did with a genetic algorithm.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Three error groups (Georgopoulos et al.)", value: "Depolarizing gate errors, SPAM bit flips, thermal relaxation and dephasing" },
    { label: "Relaxation inputs", value: "T1, T2 and gate time T_g per qubit; p_reset = 1 − e^{−T_g/T1}" },
    { label: "Thermal excitation weight", value: "≈ 1.45 × 10⁻¹⁴ at 15 mK and 4.98 GHz, so neglected" },
    { label: "Reported improvement", value: "Up to 84% better approximation of an IBM device after parameter optimisation" },
    { label: "Physical constraint", value: "T2 ≤ 2T1" },
  ],
  article: [
    {
      h: "Building a model from three channels",
      p: [
        "Georgopoulos, Emary and Zuliani group the main noise sources into three channels. Gate infidelity is modelled as depolarizing noise: with probability p₁ the qubit suffers an X, Y or Z error, each equally likely. Measurement error is modelled as an X applied just before readout with probability p₂. Relaxation and dephasing are modelled per qubit from T1, T2 and the duration of each gate.",
        "For the third channel they first check whether thermal excitation matters. With their weight formula w_e = 1/(1 + e^{2hf/k_BΘ}), a qubit at 4.98 GHz in a 15 mK refrigerator has w_e ≈ 1.45 × 10⁻¹⁴; our recomputation gives 1.446 × 10⁻¹⁴. So they model relaxation as reset to |0⟩ only.",
        "We checked the resulting channel numerically with illustrative values T1 = 100 µs, T2 = 80 µs and T_g = 50 ns. It gives p_reset = 5.0 × 10⁻⁴, p_Z = 6.2 × 10⁻⁵, and it reproduces exactly the expected decays: |1⟩ population falls by e^{−T_g/T1} = 0.99950 and |+⟩ coherence by e^{−T_g/T2} = 0.99938.",
      ],
      formula: [
        "D(ρ) = (1 − p₁)ρ + (p₁/3)(XρX + YρY + ZρZ)",
        "p_reset = 1 − e^{−T_g/T1},  p_Z = (1 − p_reset)(1 − e^{−T_g/T2}/e^{−T_g/T1})/2",
        "w_e = 1/(1 + e^{2hf/k_BΘ})",
      ],
    },
    {
      h: "What noise does to a Bell state",
      p: [
        "A perfect Bell circuit, H then CNOT then measure both qubits, gives 00 or 11 every time. We simulated it with Qiskit Aer (version 0.18.4), 200,000 shots, adding noise one piece at a time.",
        "With a two-qubit depolarizing error of parameter 0.02 on the CNOT, 1.02% of shots had odd parity (01 or 10), consistent with p/2 = 1%: when the state is replaced by the maximally mixed state, half the outcomes have odd parity. With 2% readout error on each qubit and no gate error, 3.94% had odd parity, against 2r(1 − r) = 3.92%. With both, 4.85%, against 4.84% from combining the two.",
        "Readout error, though small per qubit, dominated here because it applies to every qubit and flips parity whenever exactly one bit is misread. This is why readout-error mitigation is often the first correction applied to hardware data.",
      ],
      table: {
        head: ["Noise added", "Odd-parity fraction (Aer)", "Formula"],
        rows: [
          ["None", "0.0000", "0"],
          ["CNOT depolarizing 0.02", "0.0102", "p/2 = 0.0100"],
          ["Readout 0.02 per qubit", "0.0394", "2r(1 − r) = 0.0392"],
          ["Both", "0.0485", "0.0484"],
        ],
        caption: "QuantumAtlas run with Qiskit Aer 0.18.4, 200,000 shots, seed 11, 9 December 2026.",
      },
    },
    {
      h: "Testing a model against hardware",
      p: [
        "A noise model is only useful if it predicts real behaviour. Georgopoulos et al. ran discrete-time quantum-walk circuits on IBM's 15-qubit Melbourne device and in simulation, comparing output distributions with the Hellinger distance. Their combined model approximated the hardware better than the other models they compared, and tuning its parameters with a genetic algorithm brought it closer still, by up to 84%.",
        "The tuned parameters themselves were informative: according to the model, some operations were more erroneous, and some less, than the calibration data indicated. A noise model can therefore act as a diagnostic, not just a predictor.",
        "Limits remain. Their model assumes relaxation and dephasing act on each qubit independently. Correlated errors, crosstalk between neighbouring qubits, leakage out of the qubit subspace and slow drift all need further terms.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How depolarizing noise accumulates",
      setup: "QuantumAtlas calculation: a qubit in |0⟩ passes through 100 depolarizing channels with p₁ = 0.01 (Georgopoulos et al.'s parametrisation).",
      steps: [
        "Each channel multiplies the Bloch vector length by 1 − 4p₁/3 = 0.98667.",
        "After 100 channels: 0.98667¹⁰⁰ = 0.261.",
        "Our NumPy density-matrix iteration gives the same 0.2612.",
        "Probability of measuring 0: (1 + 0.261)/2 = 0.63, down from 1.",
      ],
      result: "A 1% error per gate leaves only a quarter of the signal after 100 gates. QuantumAtlas calculation.",
    },
    {
      title: "Relaxation during a single gate",
      setup: "QuantumAtlas calculation with illustrative values T1 = 100 µs, T2 = 80 µs, T_g = 50 ns.",
      steps: [
        "p_{T1} = e^{−0.0005} = 0.999500; p_reset = 5.0 × 10⁻⁴.",
        "p_{T2} = e^{−0.000625} = 0.999375.",
        "p_Z = (0.999500)(1 − 0.999375/0.999500)/2 = 6.2 × 10⁻⁵; p_I = 0.999438.",
        "Total probability that something happens: about 5.6 × 10⁻⁴ per gate.",
      ],
      result: "With these values, relaxation errors during a gate are about 18 times smaller than a 1% gate error, but they add up over long circuits. QuantumAtlas calculation with illustrative inputs.",
    },
    {
      title: "Readout error on n qubits",
      setup: "QuantumAtlas calculation: each of n qubits is misread independently with probability r = 0.02.",
      steps: [
        "Probability that all n bits are read correctly: 0.98ⁿ.",
        "n = 2: 0.960; n = 10: 0.817; n = 50: 0.364.",
        "So even a perfect 50-qubit computation returns the exact correct bit string only 36% of the time.",
        "This is why noise models include SPAM separately from gate errors.",
      ],
      result: "Readout error alone limits wide circuits unless it is mitigated. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "Write the Kraus operators of Georgopoulos et al.'s measurement-error channel.",
      a: "√(1 − p₂) I and √p₂ X.",
    },
    {
      q: "With T1 = 50 µs and a 100 ns gate, what is p_reset?",
      a: "1 − e^{−0.002} ≈ 0.0020.",
    },
    {
      q: "Why can thermal excitation be neglected at 15 mK for a 5 GHz qubit?",
      a: "The weight 1/(1 + e^{2hf/k_BΘ}) is about 10⁻¹⁴, so reset almost always goes to |0⟩.",
    },
    {
      q: "In our Aer run, which hurt the Bell-state parity more: 2% CNOT depolarizing or 2% readout error?",
      a: "Readout error: 3.9% odd parity versus 1.0%.",
    },
    {
      q: "Is relaxation a unital channel?",
      a: "No. It sends the maximally mixed state towards |0⟩, so it does not preserve the identity.",
    },
  ],
  tryIt: [
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
  ],
  sources: [
    {
      label: "Georgopoulos, Emary and Zuliani, Modelling and Simulating the Noisy Behaviour of Near-term Quantum Computers, arXiv:2101.02109",
      note: "arXiv abstract page and PDF opened 9 December 2026. Three error groups and their Kraus operators, relaxation formulas, excitation weight and Melbourne example, quantum-walk comparison, genetic-algorithm tuning, 84% figure.",
      href: "https://arxiv.org/abs/2101.02109",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Channel checks in NumPy and noisy Bell-state simulations with Qiskit Aer 0.18.4 on 9 December 2026. T1, T2, gate time and readout values are illustrative.",
    },
  ],
};
