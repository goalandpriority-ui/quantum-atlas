import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const fluxonium: DictionaryTerm = {
  slug: "fluxonium",
  term: "Fluxonium",
  shortDefinition: "A superconducting qubit made of a small Josephson junction shunted by a very large inductance, usually a chain of many larger junctions. It is insensitive to offset charges, has a large anharmonicity, and at half a flux quantum has a low transition frequency and long coherence.",
  category: "Hardware & Errors",
  definition: "The transmon fights charge noise by adding a big capacitor, and pays for it with weak anharmonicity: its second transition is only a couple of hundred megahertz away from the first. The fluxonium takes a different route. It keeps a small junction but connects it in a loop with an enormous inductance, built from a series chain of many larger junctions, sometimes more than a hundred. Every superconducting island is then linked to the rest of the circuit through at least one large junction, which removes the sensitivity to stray offset charges. The large inductance adds a broad parabolic potential to the junction's cosine, and with half a flux quantum threading the loop, the two lowest states sit in two neighbouring wells. Their energy difference can be well below a gigahertz, while the next transition is several gigahertz higher. That combination of strong anharmonicity and protection has given fluxonium very long coherence: a 2021 report described a Ramsey coherence time an order of magnitude beyond the then state of the art. The cost is of a low frequency that is more easily excited thermally and calls for different gate designs.",
  technicalDefinition: "The fluxonium Hamiltonian is H = 4E_C n² − E_J cos(φ − 2πΦ_ext/Φ₀) + ½ E_L φ², where E_C is the charging energy of the small junction plus shunt, E_J its Josephson energy, and E_L = (Φ₀/2π)²/L the inductive energy of the 'superinductance' L. In Krantz et al.'s quasi-1D treatment, a chain of N junctions of energy γE_J contributes −NγE_J cos(φ/N), which for large N reduces to ½ E_L φ² with E_L = (γ/N)E_J. Because the inductor shunts the island, φ is not compact and the spectrum has no offset-charge dependence. At Φ_ext = Φ₀/2 the potential is a symmetric double well, the qubit frequency is at a minimum and first-order insensitive to flux noise, and the 0–1 transition has a small charge matrix element, suppressing dielectric relaxation.",
  analogy: "A marble in a long shallow trough with a ripple in the bottom. The ripple (the junction) makes two neighbouring dips. With the trough tilted just right (half a flux quantum), the two dips are level and the marble's two lowest states are 'left dip' and 'right dip', close in energy, while jumping higher up the trough costs much more. Dust on the trough's surface (stray charge) does not matter, because the marble never has to hop over an isolated island to move.",
  useCases: [
    "Long-coherence qubits for gate-based quantum computing",
    "Qubits needing large anharmonicity to avoid leakage",
    "Studying flux noise and dielectric loss at low frequency",
    "Building blocks for protected-qubit research",
  ],
  relatedTerms: [
    { slug: "flux-qubit", term: "Flux Qubit" },
    { slug: "transmon", term: "Transmon" },
    { slug: "josephson-junction", term: "Josephson Junction" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
    { slug: "coherence-time", term: "Coherence Time" },
    { slug: "leakage-error", term: "Leakage Error" },
  ],
  misconceptions: [
    "More junctions do not have to mean worse coherence. Nguyen et al. report high coherence with over 100 junctions and say this contradicts a common view that junction count must be minimised.",
    "A low qubit frequency is not automatically a defect. It reduces some decay channels, but it means the qubit is thermally excited at typical fridge temperatures and must be actively reset or cooled.",
    "Fluxonium is not a transmon with a different capacitor. Its potential is dominated by the inductance, and its lowest states sit in different wells.",
    "Insensitive to offset charge is not insensitive to everything. Flux noise matters away from half flux, and dielectric loss still sets T₁.",
  ],
  comparison: [
    "Transmon: one junction plus big capacitor; frequency 3–6 GHz; anharmonicity about −E_C (100–300 MHz in magnitude).",
    "Fluxonium: small junction plus superinductance; frequency often below 1 GHz at half flux; anharmonicity of gigahertz.",
    "Flux qubit: three or four junctions in a small loop; similar double-well physics with much smaller loop inductance.",
    "Charge qubit: island with no inductive shunt; offset-charge sensitive, which fluxonium avoids.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Introduced", value: "Manucharyan, Koch, Glazman and Devoret, Science 326, 113 (2009)" },
    { label: "Offset-charge sensitivity", value: "None (every island linked through a large junction)" },
    { label: "Reported T₂ (Nguyen et al. 2019)", value: "Over 100 µs reproducibly, over 300 µs in one device" },
    { label: "Reported T₂* (Somoroff et al. 2021)", value: "1.48 ± 0.13 ms; single-qubit gate fidelity above 0.9999" },
    { label: "Array size", value: "Over 100 junctions in Nguyen et al." },
  ],
  article: [
    {
      h: "Removing offset charges with an inductance",
      p: [
        "Manucharyan and co-authors' 2009 paper starts from the problem of offset charges: random, slowly drifting microscopic charges present in many solid-state systems, which limit circuits based on single Cooper pairs. Their fix was to shunt a small junction with the Josephson kinetic inductance of a series array of large-capacitance tunnel junctions, so that every superconducting island is connected to the circuit by at least one large junction. The resulting artificial atom was, in their words, totally insensitive to offset charges, yet its energy levels kept the anharmonic structure of single-Cooper-pair effects.",
        "The physics behind this is that an inductor lets charge flow freely, so a fixed offset charge on an island can be screened by a small current. Mathematically, the inductive term ½E_L φ² makes φ an extended variable instead of an angle, and the offset charge can be removed from the Hamiltonian by a change of variables.",
      ],
      formula: [
        "H = 4E_C n² − E_J cos(φ − 2πΦ_ext/Φ₀) + ½ E_L φ²",
        "Array limit: −NγE_J cos(φ/N) → ½ (γ/N) E_J φ²",
        "Sweet spot: Φ_ext = Φ₀/2",
      ],
    },
    {
      h: "An illustrative spectrum",
      p: [
        "The numbers below come from diagonalising the Hamiltonian in a harmonic-oscillator basis (80 states) for illustrative parameters E_J/h = 4 GHz, E_C/h = 1 GHz and E_L/h = 0.9 GHz, chosen to sit in the fluxonium regime, not to match a particular device.",
        "At half flux the first transition is 0.500 GHz and the second is 3.430 GHz, so the anharmonicity is about 2.9 GHz, roughly ten times the transmon range. At zero flux the same circuit has f₀₁ = 5.330 GHz and f₁₂ = 4.126 GHz, transmon-like in shape. The charge matrix element |⟨0|n|1⟩| falls from 0.575 at zero flux to 0.138 at half flux. Since dielectric loss couples to charge, its rate scales with the square of that matrix element, which is 17 times smaller at half flux before any frequency dependence of the loss is included. Krantz et al. describe this engineering of transition matrix elements as one of the reasons fluxonium can reach millisecond T₁.",
      ],
      table: {
        head: ["Flux Φ_ext/Φ₀", "f₀₁ (GHz)", "f₁₂ (GHz)", "f₀₂ (GHz)", "|⟨0|n|1⟩|", "|⟨0|φ|1⟩|"],
        rows: [
          ["0.5", "0.500", "3.430", "3.930", "0.138", "2.215"],
          ["0", "5.330", "4.126", "9.456", "0.575", "0.863"],
        ],
        caption: "QuantumAtlas calculation, NumPy, E_J = 4, E_C = 1, E_L = 0.9 GHz (illustrative). At half flux the 0–1 transition is mostly a change of phase (large φ element), not of charge.",
      },
    },
    {
      h: "Coherence results",
      p: [
        "Nguyen et al. (Physical Review X 9, 041041, 2019) report fluxonium qubits whose coherence was largely limited by energy relaxation, reproducibly with T₂ above 100 µs and above 300 µs in one device. They argue that coherence could exceed a millisecond with state-of-the-art surface loss and flux-noise values, and they note that their circuits contain over 100 junctions, against the common view that junction count must be minimised.",
        "Somoroff et al. (arXiv:2103.08578, 2021) report a fluxonium with a Ramsey coherence time T₂* = 1.48 ± 0.13 ms and an average single-qubit gate fidelity above 0.9999. They also measured relaxation on the parity-forbidden transition to the second excited state and, from that, excluded out-of-equilibrium quasiparticles as a limit on coherence in their circuit. These are the authors' reported values; the 2021 arXiv record carries no journal reference.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Thermal population of a 500 MHz qubit",
      setup: "A fluxonium with f₀₁ = 0.5 GHz is in thermal equilibrium at 10, 20 and 50 mK. Using a two-level Boltzmann distribution, find the excited-state population. Compare a 5 GHz transmon at 20 mK.",
      steps: [
        "Ratio hf/kT at 20 mK: 6.626 × 10⁻³⁴ × 5 × 10⁸ / (1.381 × 10⁻²³ × 0.02) = 1.20",
        "p₁ = e^{−1.20} / (1 + e^{−1.20}) = 0.232",
        "At 10 mK: 0.083; at 50 mK: 0.382",
        "Transmon at 5 GHz, 20 mK: hf/kT = 12.0, p₁ ≈ 6.2 × 10⁻⁶",
      ],
      result: "Even at 10 mK, a 500 MHz fluxonium is excited 8% of the time in equilibrium. A fluxonium experiment therefore cannot rely on thermal equilibrium to start in |0⟩; the ground state has to be prepared actively. (Constants exact from CODATA 2022.)",
    },
    {
      title: "Anharmonicity compared with a transmon",
      setup: "From the table, compute the relative anharmonicity (f₁₂ − f₀₁)/f₀₁ at half flux, and compare a transmon with f₀₁ = 5 GHz and α = −0.25 GHz.",
      steps: [
        "Fluxonium: (3.430 − 0.500)/0.500 = 5.86",
        "Transmon: −0.25/5 = −0.05",
      ],
      result: "The fluxonium's second transition is almost seven times its first; the transmon's is 5% below. Leakage out of the qubit space during a drive is far less of a worry for fluxonium.",
    },
    {
      title: "Number of coherent operations in T₂*",
      setup: "Somoroff et al. report T₂* = 1.48 ms. If a single-qubit gate took an illustrative 50 ns, how many sequential gates fit in T₂*?",
      steps: [
        "1.48 × 10⁻³ / 50 × 10⁻⁹ = 29,600",
      ],
      result: "About 30,000 gate durations fit within the Ramsey coherence time. The 50 ns gate time is an assumption for this example; real gate times depend on the drive scheme used for a low-frequency qubit.",
    },
    {
      title: "How large is the array's inductive energy?",
      setup: "In Krantz et al.'s approximation, a chain of N junctions, each γ times larger than the small junction, gives E_L = (γ/N)E_J. Take N = 100 and γ = 20 with E_J/h = 4 GHz.",
      steps: [
        "E_L = (20/100) × 4 GHz = 0.8 GHz",
        "Ratio E_L/E_J = 0.2",
      ],
      result: "E_L = 0.2 E_J means the array's inductance is five times the small junction's Josephson inductance, which is what gives the broad, shallow parabola. The numbers are illustrative.",
    },
  ],
  practice: [
    { q: "What makes fluxonium insensitive to offset charges?", a: "Every superconducting island is connected to the circuit through at least one large junction (the inductive shunt), so offset charges are screened." },
    { q: "Where is the usual operating point, and why?", a: "Half a flux quantum, where the frequency is at a minimum and first-order insensitive to flux noise." },
    { q: "Write the fluxonium Hamiltonian.", a: "H = 4E_C n² − E_J cos(φ − 2πΦ_ext/Φ₀) + ½ E_L φ²." },
    { q: "What T₂ values did Nguyen et al. report?", a: "Over 100 µs reproducibly, and over 300 µs in one device." },
    { q: "Why does a low-frequency qubit need active ground-state preparation?", a: "Its thermal excited-state population is large at fridge temperatures; for 0.5 GHz it is 23% at 20 mK." },
    { q: "Why is the 0–1 charge matrix element small at half flux?", a: "The two states sit in neighbouring wells and differ mainly in phase, so the charge operator connects them weakly." },
    { q: "What did Somoroff et al. report for single-qubit gate fidelity?", a: "An average above 0.9999." },
  ],
  tryIt: [
    { label: "Flux Qubit", href: "/dictionary/flux-qubit" },
    { label: "Transmon", href: "/dictionary/transmon" },
  ],
  sources: [
    { label: "V. E. Manucharyan, J. Koch, L. I. Glazman and M. H. Devoret, “Fluxonium: single Cooper pair circuit free of charge offsets”, Science 326, 113 (2009)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/0906.0831" },
    { label: "L. B. Nguyen et al., “The high-coherence fluxonium qubit”, Phys. Rev. X 9, 041041 (2019)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1810.11006" },
    { label: "A. Somoroff et al., “Millisecond coherence in a superconducting qubit” (arXiv, 2021)", note: "arXiv abstract page opened 9 December 2026. No journal reference on the arXiv record.", href: "https://arxiv.org/abs/2103.08578" },
    { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits”, Appl. Phys. Rev. 6, 021318 (2019)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the array approximation (Eq. 24) and the matrix-element remark.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "QuantumAtlas calculation", note: "NumPy diagonalisation with illustrative parameters and Boltzmann populations using CODATA 2022 exact constants, 9 December 2026." },
  ],
};
