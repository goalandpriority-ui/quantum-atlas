import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const decoherence: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "What actually happens",
      p: [
        "A qubit is never perfectly isolated. It couples, weakly, to stray electromagnetic fields, defects in materials, vibrations, nuclear spins, other qubits and the control lines. Each interaction leaves a little information about the qubit in its surroundings. Once the environment 'knows' whether the qubit is 0 or 1, the two parts of a superposition can no longer interfere, and the qubit behaves like a classical random bit.",
        "In the density matrix this shows up as decay of the off-diagonal entries, the coherences. The diagonal entries, the probabilities of 0 and 1, may stay put (pure dephasing) or drift toward the ground state (energy relaxation). Nothing has to be measured on purpose for this to happen; the information leaking out is enough.",
      ],
      formula: [
        "ρ = [[ρ₀₀, ρ₀₁], [ρ₁₀, ρ₁₁]]",
        "dephasing:  ρ₀₁(t) = ρ₀₁(0) · e^(−t/T2)",
        "relaxation:  ρ₁₁(t) = ρ₁₁(0) · e^(−t/T1)",
      ],
    },
    {
      h: "The two main channels and their timescales",
      table: {
        head: ["Process", "What it does", "Timescale", "Bloch-sphere picture"],
        rows: [
          ["Energy relaxation (amplitude damping)", "|1⟩ decays to |0⟩ by giving energy to the environment", "T1", "Vector pulled toward the north pole"],
          ["Pure dephasing", "Random phase kicks scramble the relative phase; populations unchanged", "Tφ", "x and y shrink toward the z axis"],
          ["Total phase coherence", "Both effects together", "T2, with 1/T2 = 1/(2T1) + 1/Tφ", "x and y shrink; z relaxes toward +1"],
        ],
      },
      p: [
        "Because relaxation also destroys phase, T2 can never exceed 2·T1. Many devices are dephasing-limited, with T2 well below that bound, because slow noise such as flux noise in superconducting circuits or magnetic field drift for spins changes the qubit frequency from shot to shot.",
      ],
    },
    {
      h: "Fighting decoherence",
      list: [
        "Materials and design: cleaner interfaces, fewer two-level defects, better shielding and filtering. The transmon was designed to be far less sensitive to charge noise, which was the main problem of its predecessor, the Cooper pair box.",
        "Cooling: superconducting qubits run at about 10–20 millikelvin in dilution refrigerators so that thermal excitations are rare.",
        "Dynamical decoupling: sequences of π pulses (spin echo, CPMG, XY-4) reverse slow phase drifts. The echo time T2E is usually longer than the free-decay time T2*.",
        "Decoherence-free subspaces: encode information in combinations of qubits that a shared noise source affects equally.",
        "Faster gates: more operations fit inside the coherence time.",
        "Quantum error correction: the only method that, in principle, lets a computation run arbitrarily long, by detecting and correcting errors faster than they accumulate.",
      ],
    },
    {
      h: "Bigger superpositions decohere faster",
      p: [
        "If each of N qubits dephases independently, a GHZ state (|0…0⟩ + |1…1⟩)/√2 loses coherence N times as fast as one qubit, because its relative phase is the sum of N independent phases. This is one reason Schrödinger's cat is never seen in a superposition: a macroscopic object has an enormous number of degrees of freedom coupled to the environment, and its coherence time is unimaginably short.",
        "The same scaling is why entanglement-enhanced sensing is delicate: GHZ states give a sensitivity gain proportional to N, but their decoherence also grows like N, and with realistic noise the advantage can shrink or vanish. The Quantum Metrology Lab shows this trade-off.",
      ],
    },
    {
      h: "Decoherence and the classical world",
      p: [
        "Decoherence explains why everyday objects look classical: interference between macroscopically different states is destroyed almost instantly, and only certain robust states, the 'pointer states', survive interaction with the environment. It does not by itself explain why one particular measurement outcome occurs; that question, the measurement problem, is separate. Serge Haroche and David Wineland shared the 2012 Nobel Prize in Physics for experiments that measured and controlled single quantum systems, including watching decoherence happen step by step.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How much phase is left after 20 µs",
      setup: "A qubit is prepared in |+⟩ on a device with T2 = 50 µs (an illustrative value). It waits 20 µs.",
      steps: [
        "Coherence factor = e^(−20/50) = e^(−0.4) ≈ 0.670",
        "Bloch vector: x drops from 1 to about 0.670",
        "Apply H and measure: P(0) = (1 + 0.670)/2 ≈ 0.835 instead of 1",
      ],
      result: "After 40% of T2, the 'certain' outcome is wrong about one time in six.",
    },
    {
      title: "GHZ states lose coherence N times faster",
      setup: "Same qubits (T2 = 50 µs, independent dephasing), but now a 10-qubit GHZ state waits 20 µs.",
      steps: [
        "Each qubit contributes a factor e^(−20/50); ten independent factors multiply",
        "GHZ coherence = e^(−10 × 20/50) = e^(−4) ≈ 0.018",
        "Compare one qubit: ≈ 0.670",
      ],
      result: "The 10-qubit superposition is almost completely gone in a time where a single qubit keeps two-thirds of its coherence.",
    },
    {
      title: "Relaxation of an excited qubit",
      setup: "A qubit starts in |1⟩ with T1 = 100 µs. What is P(1) after one T1?",
      steps: [
        "P(1) = e^(−t/T1) = e^(−1) ≈ 0.368",
        "After 2·T1: e^(−2) ≈ 0.135",
      ],
      result: "T1 is the time for the excited population to fall to about 37%, not the time for the qubit to 'die'.",
    },
    {
      title: "A rough error per gate from coherence",
      setup: "Gate time 50 ns, T1 = 100 µs, T2 = 80 µs. Use the standard formula for the average fidelity of a qubit left idle for time t: F = (3 + e^(−t/T1) + 2·e^(−t/T2))/6.",
      steps: [
        "t/T1 = 0.0005, t/T2 = 0.000625",
        "F = (3 + 0.99950 + 2 × 0.99938)/6 ≈ 0.99971",
        "Error from decoherence alone ≈ 2.9 × 10⁻⁴",
      ],
      result: "This is a floor: a gate cannot be better than its coherence limit, and real gates add control errors on top.",
    },
  ],
  practice: [
    { q: "Which matrix entries does pure dephasing change?", a: "Only the off-diagonal entries (coherences). The diagonal populations are unchanged." },
    { q: "A device reports T1 = 120 µs and T2 = 300 µs. What is wrong?", a: "T2 cannot exceed 2·T1 = 240 µs. Either the numbers are from different qubits or times, or one was mismeasured." },
    { q: "Is decoherence the same as measurement collapse?", a: "No. Decoherence is uncontrolled leakage of information to the environment that removes interference. Collapse is the update after a known measurement result." },
    { q: "Why does spin echo increase the measured coherence time?", a: "A π pulse halfway through reverses the phase built up from slow, static frequency offsets, so they cancel at the end. It cannot undo fast fluctuations or energy relaxation." },
    { q: "A 5-qubit GHZ state, T2 = 100 µs per qubit, independent dephasing. Coherence after 10 µs?", a: "e^(−5 × 10/100) = e^(−0.5) ≈ 0.61." },
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab: inversion recovery, Ramsey and echo", href: "/decoherence-t1-t2-lab" },
    { label: "Noise and Decoherence Lab: noise channels and gate budgets", href: "/quantum-noise-lab" },
    { label: "Coherence and gate error calculator", href: "/calculators/coherence-gate-error-calculator" },
    { label: "Quantum Metrology Lab: GHZ advantage versus dephasing", href: "/quantum-metrology-lab" },
    { label: "Quantum Channels Lab: amplitude damping and dephasing on the Bloch ball", href: "/quantum-channels-lab" },
  ],
  sources: [
    { label: "W. H. Zurek, “Decoherence, einselection, and the quantum origins of the classical”, arXiv:quant-ph/0105127 (Reviews of Modern Physics 75, 715, 2003)", note: "Opened 11 Dec 2026. The environment monitors certain observables of a system and destroys interference between their pointer states (einselection); in a measurement this turns system–apparatus entanglement into classical correlation.", href: "https://arxiv.org/abs/quant-ph/0105127" },
    { label: "Nobel Prize in Physics 2012, press release", note: "Opened 11 Dec 2026. Haroche and Wineland, “for ground-breaking experimental methods that enable measuring and manipulation of individual quantum systems”; the release explains that single particles lose their quantum properties when they interact with their surroundings.", href: "https://www.nobelprize.org/prizes/physics/2012/press-release/" },
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section III.B.2 defines Γ1 = 1/T1 and Γ2 = 1/T2 = Γ1/2 + Γφ, explains T2* from Ramsey experiments and T2E from the Hahn echo, and notes T2 can never exceed 2T1; Section III.D.2 covers CPMG sequences; qubits run at dilution-refrigerator temperatures of about 10–20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "J. Koch, T. M. Yu, J. Gambetta et al., “Charge insensitive qubit design derived from the Cooper pair box”, arXiv:cond-mat/0703002 (Physical Review A 76, 042319, 2007)", note: "Opened 11 Dec 2026. Introduces the transmon: at large EJ/EC charge dispersion falls exponentially while anharmonicity falls only as a weak power law, giving a large drop in charge-noise sensitivity.", href: "https://arxiv.org/abs/cond-mat/0703002" },
    { label: "QuantumAtlas worked-example check", note: "All numbers on this page were recomputed in NumPy on 8 December 2026, including a Monte Carlo check of the idle-fidelity formula." },
  ],
};
