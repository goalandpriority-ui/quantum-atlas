import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const qubitReset: DictionaryTerm = {
  slug: "qubit-reset",
  term: "Qubit Reset",
  shortDefinition: "Returning a qubit to a known starting state, normally |0⟩, whatever state it was in; it is a non-unitary operation that removes entropy, and its speed and accuracy limit how often circuits can be repeated and whether qubits can be reused mid-circuit.",
  category: "Gates & Circuits",
  definition: "Every circuit assumes its qubits start in |0⟩. Something has to put them there. The simplest method is to wait: an excited qubit eventually relaxes to its ground state by itself, with time constant T1. Waiting five or more T1 times between runs works, but it wastes most of the machine's time. Active reset is faster: either measure the qubit and flip it if the result is 1, or couple it briefly to something cold and lossy that soaks up its energy. Reset is not a gate in the usual sense. Gates are unitary and reversible; reset maps every input to the same output, so it must dump information (entropy) into the environment. That makes it the physical counterpart of erasing a bit, and it is what allows error-correction ancillas to be reused round after round.",
  technicalDefinition: "Ideal reset is the channel R(ρ) = |0⟩⟨0| Tr ρ, with Kraus operators |0⟩⟨0| and |0⟩⟨1|. It is not unital and not invertible. Passive reset follows amplitude damping: the excited population evolves as p₁(t) = p₁(0) e^{−t/T₁} + p_th (1 − e^{−t/T₁}), where p_th is the thermal population at the qubit's effective temperature, p_th = e^{−hf/kT}/(1 + e^{−hf/kT}). Measurement-based reset applies X conditioned on a 1 outcome, so its residual error is bounded below by readout errors. Unconditional (driven) reset transfers the excitation into a strongly damped mode, such as a resonator with decay rate κ, leaving a residual population of roughly e^{−κt} after a transfer of duration t, plus thermal and leakage contributions. Reset quality is quoted as residual excited population (or reset infidelity) and duration; leakage to |2⟩ and above must also be removed for error correction.",
  analogy: "Resetting a qubit is like wiping a whiteboard before the next class. You can wait for the ink to fade by itself, which takes ages, or use a wet cloth, which is fast but has to put the ink somewhere: the cloth (the environment) ends up carrying away what was written.",
  useCases: [
    "Initialising qubits before every shot of a circuit",
    "Reusing ancilla qubits between error-correction rounds",
    "Qubit reuse in dynamic circuits to run wide circuits on few qubits",
    "Removing leakage and heat-induced excitations",
  ],
  relatedTerms: [
    { slug: "mid-circuit-measurement", term: "Mid-Circuit Measurement" },
    { slug: "amplitude-damping", term: "Amplitude Damping" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "thermal-state", term: "Thermal State" },
    { slug: "leakage-error", term: "Leakage Error" },
    { slug: "no-deleting-theorem", term: "No-Deleting Theorem" },
  ],
  misconceptions: [
    "Reset is not a unitary gate. No unitary maps every state to |0⟩, so reset always involves an environment that carries the information away.",
    "Waiting longer does not always reach |0⟩. If the qubit's environment is warm, passive relaxation stops at the thermal population, not at zero.",
    "Measure-and-flip reset is not perfect even with perfect gates. Every readout error turns into a reset error.",
    "Resetting one qubit of an entangled pair does not reset the other. The partner is left in a mixed state.",
  ],
  comparison: [
    "Passive versus active reset: passive reset waits several T1 times and is limited by thermal population; active reset takes about a microsecond and is limited by readout or transfer errors.",
    "Measurement-based versus unconditional reset: measurement-based reset needs readout and feed-forward; unconditional reset needs an extra lossy element and a drive but no decision.",
    "Reset versus initialisation by optical pumping: atoms and ions are reset by optical pumping, which scatters photons until the atom lands in a dark state; superconducting qubits have no equivalent and rely on resonators or measurement.",
    "Reset versus erasure of a classical bit: both remove one bit of entropy at most and are subject to Landauer's bound; quantum reset also destroys any entanglement the qubit had.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Ideal channel", value: "ρ ↦ |0⟩⟨0|" },
    { label: "Passive reset", value: "Wait about 5–7 T1, limited by thermal population" },
    { label: "Active reset", value: "Measure-and-flip, or drive into a lossy mode" },
    { label: "Figure of merit", value: "Residual excited population and duration" },
  ],
  article: [
    {
      h: "Why reset needs an environment",
      p: [
        "A unitary gate preserves the distance between states. Reset sends |0⟩ and |1⟩ (which are perfectly distinguishable) to the same state, so it cannot be unitary. Any physical reset therefore couples the qubit to something else, moves the qubit's state there and throws that something away. In passive reset the environment is the qubit's own lossy surroundings; in measurement-based reset it is the measurement apparatus plus the classical controller; in driven reset it is a deliberately lossy resonator or a second, quickly decaying qubit.",
        "The environment must also be cold. A qubit at 5 GHz in surroundings at an effective 20 mK has a thermal excited population of only about 6 × 10⁻⁶, but at 50 mK it is 0.8% and at 70 mK it is 3%. Stray infrared light, hot attenuators or poor filtering raise the effective temperature, so reset quality is partly a wiring and shielding problem rather than a control problem.",
      ],
      formula: [
        "R(ρ) = |0⟩⟨0|   (Kraus operators |0⟩⟨0|, |0⟩⟨1|)",
        "p₁(t) = p₁(0) e^{−t/T₁} + p_th (1 − e^{−t/T₁})",
        "p_th = e^{−hf/kT} / (1 + e^{−hf/kT})",
        "Driven reset residual ≈ e^{−κt}",
      ],
    },
    {
      h: "Thermal floor for a 5 GHz qubit",
      table: {
        head: ["Effective temperature", "hf/kT", "Thermal excited population"],
        rows: [
          ["20 mK", "12.0", "6.2 × 10⁻⁶"],
          ["50 mK", "4.80", "0.82%"],
          ["70 mK", "3.43", "3.1%"],
        ],
        caption: "Computed from the Boltzmann factor; real devices often show effective temperatures well above the fridge plate temperature.",
      },
    },
  ],
  workedExamples: [
    {
      title: "How long must you wait for passive reset?",
      setup: "A qubit with T1 = 100 µs is left in |1⟩. Ignoring thermal population, how long until the excited population is below 0.1%? What happens if the effective temperature is 50 mK?",
      steps: [
        "Need e^{−t/T₁} < 0.001, so t > T₁ ln 1000 = 691 µs",
        "At 50 mK the thermal floor is 0.82%, so no amount of waiting gets below 0.82%",
        "Passive reset therefore needs both a long wait and a cold enough environment",
      ],
      result: "Almost 7 T1 of waiting for 0.1% residual, and even that is impossible if the qubit is warm. Active reset was developed to beat both limits.",
    },
    {
      title: "Shots per second with passive and active reset",
      setup: "A circuit plus readout takes 10 µs. Compare the repetition rate with a passive reset of 500 µs (5 T1) and an active reset of 2 µs.",
      steps: [
        "Passive: one shot every 510 µs, about 1,960 shots per second",
        "Active: one shot every 12 µs, about 83,000 shots per second",
        "Speed-up: 510 / 12 ≈ 42×",
      ],
      result: "For algorithms that need millions of shots, such as variational methods or benchmarking, reset time can matter more than gate time. A 42× faster repetition rate means a 42× shorter experiment.",
    },
    {
      title: "Unconditional reset through a lossy resonator",
      setup: "A qubit's excitation is swapped into a resonator with decay rate κ/2π = 5 MHz and left there for 200 ns. Estimate the residual excitation (an illustrative calculation, not a specific device).",
      steps: [
        "κ = 2π × 5 MHz = 3.14 × 10⁷ s⁻¹",
        "κt = 3.14 × 10⁷ × 200 × 10⁻⁹ = 6.28",
        "Residual ≈ e^{−6.28} = 0.19%",
      ],
      result: "Driven reset reaches a few tenths of a percent in a fraction of a microsecond, without measuring the qubit or waiting for a decision. The thermal floor of the resonator and of the qubit still adds on top.",
    },
    {
      title: "Resetting half of a Bell pair",
      setup: "Two qubits share (|00⟩ + |11⟩)/√2. Qubit A is reset to |0⟩. What is the state of qubit B afterwards?",
      steps: [
        "Before reset, B's reduced state is already I/2 (purity 0.5)",
        "After reset, the joint state is |0⟩⟨0| ⊗ I/2: A is pure, B is unchanged and maximally mixed",
        "The entanglement (1 ebit) is gone; it has been passed into the environment that took A's information",
      ],
      result: "Reset cannot clean up entanglement on its own: the partner stays mixed. In error correction this is why an ancilla is reset only after its information has been measured or uncomputed; otherwise the reset dephases the data qubits it was entangled with.",
    },
  ],
  practice: [
    { q: "Is reset a unitary operation?", a: "No; it maps all inputs to |0⟩, so it cannot be." },
    { q: "Waiting time for passive reset to 1% residual with T1 = 50 µs (no thermal floor)?", a: "50 × ln 100 ≈ 230 µs." },
    { q: "Thermal excited population of a 5 GHz qubit at 50 mK?", a: "About 0.8%." },
    { q: "What limits measure-and-flip reset?", a: "Readout errors." },
    { q: "Shots per second with a 20 µs circuit and 5 µs reset?", a: "40,000." },
    { q: "Residual after driven reset with κt = 5?", a: "e^{−5} ≈ 0.67%." },
    { q: "After resetting one qubit of a Bell pair, what is the other's purity?", a: "0.5." },
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Dictionary: amplitude damping", href: "/dictionary/amplitude-damping" },
  ],
  sources: [
    { label: "P. Magnard, P. Kurpiers, B. Royer et al., “Fast and unconditional all-microwave reset of a superconducting qubit”, arXiv:1801.07689 (Physical Review Letters 121, 060502, 2018)", note: "Opened 13 Dec 2026. A microwave drive couples the transmon's |f,0⟩ and |g,1⟩ states so the excitation leaks out through a resonator; reset takes about 500 ns and leaves about 0.2% residual excitation, without feedback. The driven-reset worked example on this page is a QuantumAtlas illustration, not this device.", href: "https://arxiv.org/abs/1801.07689" },
    { label: "A. Bérut, A. Petrosyan and S. Ciliberto, “Information and thermodynamics: experimental verification of Landauer's erasure principle”, arXiv:1503.06537 (DOI 10.1088/1742-5468/2015/06/P06015)", note: "Opened 13 Dec 2026. Section 1 states Landauer's bound: a logically irreversible operation dissipates at least k_B T ln 2 per bit; the experiment erases a bit stored by a colloidal particle in a double-well optical trap.", href: "https://arxiv.org/abs/1503.06537" },
    { label: "Y.-Z. You, PHYS 130B lecture notes, “Quantum channels” (section 6.3.3)", note: "Opened 13 Dec 2026. Every physical channel has a Kraus (operator-sum) form, with the completeness relation ensuring trace preservation; amplitude damping has two Kraus operators with decay probability γ = 1 − e^(−t/T₁); phase damping removes coherences and keeps populations; the depolarising channel replaces the state with the maximally mixed state with probability p.", href: "https://everettyou.github.io/teaching/PHYS130B/notes/ch6_quantum-foundations/6-3-3-quantum-channels.html" },
    { label: "QuantumAtlas worked-example check", note: "Thermal populations, waiting times, repetition rates and residuals computed in NumPy on 9 December 2026." },
  ],
};
