import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumNonDemolitionMeasurement: DictionaryTerm = {
  slug: "quantum-non-demolition-measurement",
  term: "Quantum Non-Demolition Measurement",
  shortDefinition: "A measurement that leaves the measured observable unchanged, so repeating it gives the same answer; qubit readout, syndrome extraction and photon counting in cavities are designed to be QND.",
  category: "Core Principles",
  definition: "A quantum non-demolition (QND) measurement is a measurement that can be repeated and give the same result every time. It still disturbs the system, since any measurement disturbs observables that do not commute with the one being measured, but it does not disturb the measured quantity itself. A photon detector that absorbs the photon is not QND: the photon is gone. A readout that tells whether a qubit is in |0⟩ or |1⟩ and leaves it there is QND. The property matters because quantum error correction measures the same checks over and over, and because repeated QND readouts can be combined to beat the error of any single readout.",
  technicalDefinition: "A measurement of observable A is QND if the post-measurement state is an eigenstate of A with the observed eigenvalue, and A is a constant of motion under the measurement interaction. A sufficient condition is that the system–meter Hamiltonian commutes with A: [H_int, A] = 0 (together with [H_sys, A] = 0 between measurements). Dispersive qubit readout, H = χ σ_z a†a, commutes with σ_z and is therefore QND in the ideal model. Experimentally, QND-ness is quantified by the probability that two consecutive measurements agree, after correcting for readout assignment errors, or by the probability that the state is unchanged by the measurement. Real readouts are only approximately QND, because of relaxation during readout and measurement-induced transitions at high drive power.",
  analogy: "Weighing a parcel on a scale is a non-demolition measurement of its weight: you can weigh it again and get the same reading. Checking whether it contains glass by shaking it until something breaks is a demolition measurement: the second check will not agree with the first.",
  useCases: [
    "Qubit readout that can be repeated or followed by more operations",
    "Repeated stabilizer measurements in quantum error correction",
    "Counting photons in a cavity without absorbing them",
    "Mid-circuit measurement and feed-forward in dynamic circuits",
  ],
  relatedTerms: [
    { slug: "measurement-collapse", term: "Measurement Collapse" },
    { slug: "syndrome-measurement", term: "Syndrome Measurement" },
    { slug: "readout-error", term: "Readout Error" },
    { slug: "weak-measurement", term: "Weak Measurement" },
    { slug: "commutator", term: "Commutator" },
    { slug: "transmon", term: "Transmon" },
  ],
  misconceptions: [
    "QND does not mean the measurement leaves the state alone. A Z measurement on |+⟩ still collapses it; what QND guarantees is that a second Z measurement repeats the first answer.",
    "A high readout fidelity does not prove QND-ness. A readout can report the correct answer and then flip the qubit afterwards.",
    "QND is defined relative to an observable. A Z readout can be QND for Z and still completely randomise X.",
  ],
  comparison: [
    "QND versus destructive measurement: destructive photodetection absorbs the photon; QND photon counting leaves it in the cavity. Most qubit readouts are designed to be QND; some, such as certain photonic and spin-to-charge readouts, are not.",
    "QND versus weak measurement: weakness is about the information per run; QND-ness is about whether the measured quantity survives. A strong measurement can be QND, and a weak one can be non-QND.",
    "QND-ness versus readout fidelity: fidelity asks “was the reported answer right?”; QND-ness asks “is the qubit still in that state afterwards?”. Both matter for error correction, which reuses measured qubits.",
    "QND for a stabilizer versus for a qubit: syndrome extraction is QND for the stabilizer (it can be repeated) but does not measure individual data qubits, so the encoded information survives.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Defining property", value: "Repeating the measurement gives the same result" },
    { label: "Sufficient condition", value: "[H_int, A] = 0" },
    { label: "Classic example", value: "Dispersive readout, H = χ σ_z a†a" },
    { label: "How quantified", value: "Agreement of consecutive measurements" },
  ],
  article: [
    {
      h: "Why commuting couplings give QND measurements",
      p: [
        "A measurement works by letting the system interact with a meter. If the interaction Hamiltonian commutes with the observable A, then A is conserved during the interaction: its eigenstates are not mixed with each other, only labelled with different meter responses. In dispersive readout, the qubit shifts the frequency of a resonator by ±χ depending on σ_z. The resonator's response reveals σ_z, but the coupling χ σ_z a†a cannot change σ_z because it commutes with it.",
        "A coupling of the form σ_x(a + a†), by contrast, does not commute with σ_z. It exchanges energy between the qubit and the resonator, so measuring through it would change the very quantity being read. In real circuits the dispersive Hamiltonian is an approximation to such an exchange coupling, valid when the qubit and resonator are far detuned and the resonator holds few photons. Pushing readout power too high breaks the approximation and causes measurement-induced transitions, which is one reason readout cannot simply be made arbitrarily fast by increasing power.",
      ],
      formula: [
        "QND condition:  [H_int, A] = 0",
        "dispersive readout:  H = χ σ_z a†a,   [H, σ_z] = 0",
        "exchange coupling:  H = g σ_x (a + a†),   [H, σ_z] ≠ 0",
        "majority of 3 readouts, accuracy f:  f³ + 3f²(1 − f)",
      ],
    },
    {
      h: "QND measurements and error correction",
      p: [
        "Surface-code experiments measure every stabilizer once per cycle, over many cycles. A detection event is defined as a change in a stabilizer's value between consecutive rounds. This only makes sense if the measurement is QND for the stabilizer: if measuring a stabilizer randomly changed it, every round would produce spurious detection events. In practice, ancilla qubits are measured and reset each cycle, and the stabilizer, which lives on the data qubits, is what must survive. Leakage and measurement-induced transitions on ancillas show up as detection events and are counted in the error budget.",
      ],
    },
    {
      h: "Examples across platforms",
      table: {
        head: ["Platform", "Measurement", "QND?"],
        rows: [
          ["Superconducting qubits", "Dispersive readout through a resonator", "Approximately, at moderate power"],
          ["Trapped ions", "State-dependent fluorescence", "For the dark state; the bright state is pumped but usually returns to the same level"],
          ["Microwave cavity photons", "Atoms or qubits sensing the photon number", "Yes, for photon number"],
          ["Photonic qubits", "Absorbing single-photon detectors", "No: the photon is destroyed"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Three readouts beat one",
      setup: "A QND readout reports the right answer 97% of the time, with independent errors. Measure three times and take the majority.",
      steps: [
        "Majority correct if all three right, or exactly two right",
        "P = 0.97³ + 3 × 0.97² × 0.03 = 0.9127 + 0.0847 = 0.9974",
        "Error falls from 3% to 0.26%",
      ],
      result: "Repetition helps only because the measurement is QND: each readout looks at the same unchanged state. If each readout also had a chance of flipping the qubit, later readouts would be looking at a different state and the majority vote would be worse.",
    },
    {
      title: "Detecting non-QND behaviour from repeated readouts",
      setup: "A readout has assignment fidelity 0.98. Compare the probability that two consecutive readouts agree when the readout is perfectly QND and when it flips the qubit with probability 1%.",
      steps: [
        "Perfect QND: P(agree) = 0.98² + 0.02² = 0.9608",
        "1% flip: P(agree) = 0.99 × 0.9608 + 0.01 × (2 × 0.98 × 0.02) = 0.9516",
        "The 1% demolition lowers agreement by about 0.9 percentage points",
      ],
      result: "Comparing consecutive readouts separates QND-ness from assignment fidelity. Characterisation experiments report both, often with a dedicated “QND fidelity” figure.",
    },
    {
      title: "Checking the commutator",
      setup: "Model a qubit coupled to a resonator (5 levels) by H₁ = σ_z ⊗ a†a and by H₂ = σ_x ⊗ (a + a†). Test whether each commutes with σ_z ⊗ I.",
      steps: [
        "For H₁: the largest entry of [σ_z ⊗ I, H₁] is 0, so H₁ conserves σ_z",
        "For H₂: the largest entry of the commutator is 4, so H₂ does not",
        "Only H₁ allows a QND measurement of σ_z",
      ],
      result: "A one-line numerical check of the commutator tells whether a coupling can give a QND readout. Real devices use H₁ as an effective model valid in the dispersive regime.",
    },
  ],
  practice: [
    { q: "Is absorbing a photon in a photodiode a QND measurement of photon number?", a: "No: the photon is destroyed, so a second measurement finds zero." },
    { q: "A Z readout is QND. What does a second Z readout give after the first gave 1?", a: "1, apart from readout errors and relaxation between readouts." },
    { q: "Does QND readout of Z preserve X information?", a: "No. It collapses superpositions in the Z basis." },
    { q: "With 10 readouts that each flip the qubit with probability 1%, what is the chance of no flip at all?", a: "0.99¹⁰ = 0.904." },
    { q: "Why does surface-code error detection need QND stabilizer measurements?", a: "Detection events are changes between rounds; a non-QND measurement would create changes by itself." },
  ],
  tryIt: [
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Trapped Ion Lab", href: "/trapped-ion-lab" },
    { label: "Dictionary: syndrome measurement", href: "/dictionary/syndrome-measurement" },
    { label: "Dictionary: readout error", href: "/dictionary/readout-error" },
  ],
  sources: [
    { label: "S. Gleyzes, S. Kuhr, C. Guerlin et al. (incl. S. Haroche), “Quantum jumps of light recording the birth and death of a photon in a cavity”, arXiv:quant-ph/0612031 (Nature, DOI 10.1038/nature05589)", note: "Opened 13 Dec 2026. Atoms crossing a superconducting cavity read out whether a photon is present without absorbing it, so the same photon is detected again and again and its arrival and loss appear as quantum jumps.", href: "https://arxiv.org/abs/quant-ph/0612031" },
    { label: "A. G. Fowler et al., “Surface codes: Towards practical large-scale quantum computation” (2012)", note: "", href: "/research/fowler-surface-codes-2012" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
