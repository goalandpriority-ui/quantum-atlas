import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const chargeQubit: DictionaryTerm = {
  slug: "charge-qubit",
  term: "Charge Qubit (Cooper Pair Box)",
  shortDefinition: "A superconducting qubit made from a small superconducting island connected to a reservoir through a Josephson junction, whose two states differ by one Cooper pair (charge 2e) on the island. It was the first superconducting circuit to show coherent quantum control in time.",
  category: "Hardware & Errors",
  definition: "Take a tiny piece of superconductor, an island, and connect it to a larger superconducting reservoir through a Josephson junction. Cooper pairs can tunnel on and off the island one at a time. Because the island is small, adding a pair costs a noticeable amount of electrostatic energy, so only a couple of charge states matter at low temperature: for example zero or one extra pair. A gate electrode nearby shifts the relative energy of those states. When the gate is set so that the two states have the same energy, tunnelling mixes them, and the two resulting energy levels form a qubit. In 1999 Nakamura, Pashkin and Tsai used this device, the single-Cooper-pair box, to observe coherent oscillations between the two charge states in the time domain, a landmark for solid-state qubits. Its weakness is that the levels depend strongly on stray charges in the surroundings, which drift and fluctuate. The transmon was designed as a modified Cooper pair box that keeps the same circuit but is almost immune to that charge noise.",
  technicalDefinition: "The Cooper pair box Hamiltonian is H = 4E_C (n − n_g)² − E_J cos φ, where n is the number of excess Cooper pairs on the island, n_g = C_g V_g / 2e the gate charge in units of 2e, E_C = e²/2C_Σ the charging energy and E_J the Josephson energy. In the charge regime E_J ≲ E_C, restricting to the two charge states n = 0, 1 near n_g = 1/2 gives the two-level Hamiltonian H = −(4E_C(1 − 2n_g)/2) σ_z − (E_J/2) σ_x, with transition energy √((4E_C(1 − 2n_g))² + E_J²). At the charge-degeneracy point n_g = 1/2 the splitting is E_J and the first derivative with respect to n_g vanishes, a 'sweet spot' where charge noise enters only at second order. Away from it, charge noise shifts the frequency at first order. Raising E_J/E_C flattens the levels exponentially (the transmon regime), at the cost of anharmonicity.",
  analogy: "A seesaw with a child on each end, one representing 'no extra pair' and the other 'one extra pair'. The gate voltage slides the pivot. When the seesaw is perfectly balanced, a light push makes it rock between the two ends, and that rocking is the qubit. But any breeze (stray charge) tips the balance, and in this device the breeze never stops.",
  useCases: [
    "First demonstration of coherent control of a superconducting qubit",
    "Studying charge noise and quasiparticle tunnelling",
    "Teaching the two-level approximation of a circuit Hamiltonian",
    "Starting point for the transmon design",
  ],
  relatedTerms: [
    { slug: "transmon", term: "Transmon" },
    { slug: "josephson-junction", term: "Josephson Junction" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
    { slug: "flux-qubit", term: "Flux Qubit" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "hamiltonian", term: "Hamiltonian" },
  ],
  misconceptions: [
    "The two states are not 'one electron versus none'. They differ by one Cooper pair, a charge of 2e.",
    "A charge qubit is not a different circuit from a transmon. The transmon is the same island-plus-junction circuit with a large shunt capacitance that raises E_J/E_C.",
    "Operating at the sweet spot does not remove charge noise. It removes the first-order effect; large or slow charge jumps can still push the device away from the sweet spot.",
    "The 'macroscopic' island contains many electrons, but the qubit lives in one collective degree of freedom, the number of excess pairs, which is why it can behave quantum mechanically.",
  ],
  comparison: [
    "Charge qubit: E_J/E_C of order 1 or less, large anharmonicity, strong charge sensitivity.",
    "Transmon: E_J/E_C of tens or more, exponentially weak charge sensitivity, small negative anharmonicity.",
    "Flux qubit: states are circulating currents in a loop; insensitive to background charges, sensitive to flux noise.",
    "Fluxonium: small junction shunted by a junction array; insensitive to offset charges, large anharmonicity.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "First time-domain coherent control", value: "Nakamura, Pashkin and Tsai, Nature (1999)" },
    { label: "Qubit states", value: "Charge states differing by 2e, mixed by Cooper-pair tunnelling" },
    { label: "Sweet spot", value: "n_g = 1/2, splitting equal to E_J" },
    { label: "Operating regime", value: "E_J ≲ E_C" },
    { label: "Successor", value: "Transmon (Koch et al., Phys. Rev. A 76, 042319, 2007)" },
  ],
  article: [
    {
      h: "The device and its first experiment",
      p: [
        "Nakamura, Pashkin and Tsai described their single-Cooper-pair box as a small superconducting electrode connected to a reservoir via a Josephson junction, forming an artificial two-level system in which two charge states that differ by 2e are coupled by Cooper-pair tunnelling. To show that the system really behaved as a qubit, they applied a short voltage pulse that changed the energies of the two levels suddenly (non-adiabatically), letting the state evolve coherently during the pulse, and then read the result through the tunnelling current in an additional probe junction. Their abstract calls this coherent operation and measurement of a quantum state of a single two-level system in a solid-state electronic device.",
        "The mechanism is easy to picture with the two-level model. Away from degeneracy, the ground state is almost a pure charge state. A pulse that moves the gate charge suddenly to n_g = 1/2 leaves the state unchanged at first, but now it is an equal superposition of the two eigenstates split by E_J, so the charge oscillates between the two values with period h/E_J. Stopping the pulse at different durations freezes the oscillation at different points, and the probe junction reads out the charge.",
      ],
      formula: [
        "H = 4E_C (n − n_g)² − E_J cos φ",
        "Two-level: ΔE(n_g) = √( [4E_C(1 − 2n_g)]² + E_J² )",
        "Sweet spot n_g = 1/2: ΔE = E_J, ∂ΔE/∂n_g = 0",
      ],
    },
    {
      h: "How good is the two-level picture?",
      p: [
        "The two-level formula keeps only the charge states 0 and 1. The table compares it with exact diagonalisation of the full Hamiltonian (41 charge states) for E_C/h = 0.25 GHz at two ratios. At E_J/E_C = 0.2, deep in the charge regime, the two agree to within 0.2 MHz everywhere. At E_J/E_C = 1 they still agree to within a few MHz near the sweet spot but drift apart by about 6 MHz at n_g = 0, where the states n = −1 and 2 start to matter. At larger ratios the two-level picture fails altogether, and the device becomes a transmon.",
      ],
      table: {
        head: ["n_g", "E_J/E_C = 0.2: exact (GHz)", "two-level (GHz)", "E_J/E_C = 1: exact (GHz)", "two-level (GHz)"],
        rows: [
          ["0.50", "0.0500", "0.0500", "0.2490", "0.2500"],
          ["0.49", "0.0538", "0.0539", "0.2498", "0.2508"],
          ["0.45", "0.1118", "0.1118", "0.2686", "0.2693"],
          ["0.40", "0.2062", "0.2062", "0.3203", "0.3202"],
          ["0.25", "0.5027", "0.5025", "0.5621", "0.5590"],
          ["0", "1.0010", "1.0012", "1.0252", "1.0308"],
        ],
        caption: "QuantumAtlas calculation, NumPy exact diagonalisation in the charge basis with E_C/h = 0.25 GHz (illustrative). The 0→1 transition frequency changes by a factor of 20 across the gate range at E_J/E_C = 0.2.",
      },
    },
    {
      h: "Sweet spots, and why they were not enough",
      p: [
        "Koch et al., in the paper that introduced the transmon, describe the charge sweet spot this way: biasing the Cooper pair box at the charge-degeneracy point n_g = 1/2, where the dispersion has no slope, so linear noise contributions cannot change the transition frequency. They note that this approach, from Vion et al. (2002), could raise T₂ from the nanosecond to the microsecond range, but that the long-time stability at the sweet spot still suffered from large fluctuations that pushed the device off it and required the gate voltage to be reset.",
        "Their solution was to increase E_J/E_C. The paper's abstract states the key scaling: the charge dispersion decreases exponentially with E_J/E_C, while the loss of anharmonicity follows only a weak power law. Krantz et al.'s engineering guide sums up the outcome: devices with E_J ≤ E_C are highly sensitive to charge noise, which has proven harder to mitigate than flux noise, so the field converged on designs with E_J much larger than E_C. The Cooper pair box remains the clearest example of a circuit where the qubit is literally a difference in charge.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Splitting at and near the sweet spot",
      setup: "A Cooper pair box has E_C/h = 0.25 GHz and E_J/h = 0.25 GHz. Use the two-level model to find the qubit frequency at n_g = 0.5 and n_g = 0.4.",
      steps: [
        "n_g = 0.5: 4E_C(1 − 2n_g) = 0, so f = E_J/h = 0.250 GHz",
        "n_g = 0.4: 4 × 0.25 × 0.2 = 0.2 GHz",
        "f = √(0.2² + 0.25²) = √0.1025 = 0.320 GHz",
      ],
      result: "Moving the gate charge by just 0.1 of a Cooper pair raises the frequency by 70 MHz (28%). Exact diagonalisation gives 0.249 and 0.320 GHz, so the two-level model is good here.",
    },
    {
      title: "First order versus second order",
      setup: "Same device. A charge fluctuation of δn_g = 0.01 occurs. Compare the frequency shift at n_g = 0.5 with the slope at n_g = 0.4 (exact diagonalisation).",
      steps: [
        "At n_g = 0.5 → 0.51: shift = +0.81 MHz (second order: ∝ δn_g²)",
        "At n_g = 0.4: slope ≈ −12.7 MHz per 0.01 of n_g",
        "Ratio: about 16 times larger off the sweet spot",
      ],
      result: "A hundredth of a Cooper pair costs 0.8 MHz at the sweet spot and 12.7 MHz away from it. Even the smaller number dephases a qubit within about 200 ns (1/(2π × 0.8 MHz)), which is why charge qubits had short coherence times.",
    },
    {
      title: "Period of the coherent oscillation",
      setup: "In a Nakamura-style experiment, a pulse brings the box suddenly to n_g = 1/2, where the splitting is E_J. With E_J/h = 0.25 GHz, what is the period of the charge oscillation, and what pulse length gives a full transfer from 0 to 1 pair?",
      steps: [
        "Oscillation frequency = E_J/h = 0.25 GHz",
        "Period = 1/0.25 GHz = 4 ns",
        "Full transfer (half period) = 2 ns",
      ],
      result: "Control pulses in the nanosecond range are needed. The parameter values are illustrative; the original experiment's exact values are not reproduced here.",
    },
    {
      title: "Checking Koch et al.'s asymptotic formula",
      setup: "Koch et al. give ε_m ≈ (−1)^m E_C (2^{4m+5}/m!) √(2/π) (E_J/2E_C)^{m/2+3/4} e^{−√(8E_J/E_C)} for the peak-to-peak charge dispersion of level m, valid for E_J/E_C ≫ 1. Compare |ε₁ − ε₀| with exact diagonalisation at E_J/E_C = 1, 20 and 50 (E_C/h = 0.25 GHz).",
      steps: [
        "E_J/E_C = 1: formula 2.76 GHz, exact 0.776 GHz",
        "E_J/E_C = 20: formula 5.95 MHz, exact 4.35 MHz",
        "E_J/E_C = 50: formula 11.9 kHz, exact 9.9 kHz",
      ],
      result: "The formula is wrong by a factor of 3.6 in the charge regime, where it was never meant to apply, and approaches the exact value as the ratio grows (37% high at 20, 20% high at 50). It captures the exponential trend that motivated the transmon.",
    },
  ],
  practice: [
    { q: "By how much charge do the two states of a Cooper pair box differ?", a: "2e, one Cooper pair." },
    { q: "What is the qubit splitting at n_g = 1/2 in the two-level model?", a: "E_J." },
    { q: "With E_C/h = 0.3 GHz and E_J/h = 0.1 GHz, what is the two-level frequency at n_g = 0.45?", a: "4 × 0.3 × 0.1 = 0.12 GHz; √(0.12² + 0.1²) ≈ 0.156 GHz." },
    { q: "Why is n_g = 1/2 called a sweet spot?", a: "The first derivative of the splitting with respect to n_g vanishes there, so small charge fluctuations shift the frequency only at second order." },
    { q: "How did Nakamura et al. read out the state?", a: "Through the tunnelling current in an additional probe junction." },
    { q: "What changes between a Cooper pair box and a transmon?", a: "The ratio E_J/E_C is made much larger, usually by adding a large shunt capacitance, so charge dispersion becomes exponentially small." },
    { q: "Why does the two-level model fail at large E_J/E_C?", a: "Many charge states mix, so the eigenstates are no longer close to n = 0 and 1." },
  ],
  tryIt: [
    { label: "Transmon", href: "/dictionary/transmon" },
    { label: "Josephson Junction", href: "/dictionary/josephson-junction" },
  ],
  sources: [
    { label: "Y. Nakamura, Yu. A. Pashkin and J. S. Tsai, “Coherent control of macroscopic quantum states in a single-Cooper-pair box”, Nature (1999), DOI 10.1038/19718", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/cond-mat/9904003" },
    { label: "J. Koch et al., “Charge insensitive qubit design derived from the Cooper pair box”, Phys. Rev. A 76, 042319 (2007)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the sweet-spot discussion and Eq. (2.5).", href: "https://arxiv.org/abs/cond-mat/0703002" },
    { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits”, Appl. Phys. Rev. 6, 021318 (2019)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "QuantumAtlas calculation", note: "Exact diagonalisation and two-level model with NumPy, illustrative parameters, 9 December 2026." },
  ],
};
