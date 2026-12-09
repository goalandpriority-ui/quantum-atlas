import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const nmrQuantumComputing: DictionaryTerm = {
  slug: "nmr-quantum-computing",
  term: "NMR Quantum Computing",
  shortDefinition: "Quantum computing with the nuclear spins of molecules in a liquid, controlled by radio-frequency pulses in a nuclear magnetic resonance (NMR) spectrometer. It ran many of the first quantum algorithms, including Shor's algorithm factoring 15 on seven qubits in 2001, but its signal shrinks exponentially with qubit number, so it does not scale.",
  category: "Hardware & Errors",
  definition: "In NMR, a sample of molecules dissolved in a liquid sits in a strong, uniform magnetic field. Each spin-½ nucleus in a molecule, such as hydrogen, carbon-13 or fluorine-19, precesses at a frequency set by its type and its chemical surroundings. Radio-frequency pulses at those frequencies rotate individual spins, and the magnetic coupling between nuclei through the molecule's electrons (the J-coupling) lets one spin's rotation depend on another's state. That is everything needed for a quantum computer: qubits, single-qubit gates and a two-qubit interaction. In 1997 Cory, Price and Havel showed how to compute with such an ensemble, and NMR became the workhorse for early demonstrations, with up to seven qubits. Its fundamental limitation is temperature. At room temperature the energy difference between spin up and spin down is tiny compared with thermal energy, so the spins are almost completely random, and the computation is done on a small deviation from randomness called a pseudo-pure state. The size of that deviation falls roughly as n/2ⁿ with n qubits, so each added qubit halves the usable signal.",
  technicalDefinition: "Each spin's Hamiltonian is H₀ = −Σᵢ ħωᵢ I_zᵢ, with Larmor frequencies ωᵢ/2π of a few hundred megahertz at 5–15 T; spins of one nuclear species are told apart by chemical shifts of order 10 ppm (¹H) to 200 ppm (¹⁹F, ¹³C) (Vandersypen and Chuang). Spins interact through H_J = Σᵢ<ⱼ 2πħJᵢⱼ I_zᵢ I_zⱼ, with J typically below 300 Hz. Thermal equilibrium is ρ_th = e^(−H₀/k_BT)/Z with k_BT ≫ ħωᵢ, so ρ_th ≈ (I − Σ εᵢZᵢ)/2ⁿ with polarisation εᵢ ≈ ħωᵢ/(2k_BT). Pseudo-pure states (Cory et al.) of the form (1 − α)I/2ⁿ + α|0⟩⟨0| behave like pure states under unitary evolution, because the identity part is invisible to the measured signal. Since unitary operations and averaging cannot raise the largest eigenvalue of ρ, α is at most about nε/2ⁿ.",
  analogy: "An enormous choir, each singing a random note, with only a few in a hundred thousand slightly favouring the right one. You can still hear the tune if you listen to the whole choir at once and subtract the noise. Add more parts to the song and the favouring fraction for each full chord drops by half per part, until the tune is lost in the noise.",
  useCases: [
    "Early demonstrations of quantum algorithms (Deutsch–Jozsa, Grover, Shor)",
    "Developing pulse-control techniques: composite pulses, shaped pulses, refocusing",
    "Testing decoherence models and quantum error-correction circuits",
    "Teaching quantum control with real hardware",
  ],
  relatedTerms: [
    { slug: "nuclear-spin-qubit", term: "Nuclear Spin Qubit" },
    { slug: "spin-echo", term: "Spin Echo" },
    { slug: "shors-algorithm", term: "Shor's Algorithm" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "dynamical-decoupling", term: "Dynamical Decoupling" },
    { slug: "rabi-oscillation", term: "Rabi Oscillation" },
  ],
  misconceptions: [
    "Factoring 15 by NMR did not show that NMR could factor large numbers. Vandersypen et al. state that their method is in principle scalable but that 'such scalability is not implied by the present work'.",
    "An NMR computer does not prepare one pure quantum state. It manipulates a nearly random mixed state whose small deviation behaves like a pure state.",
    "NMR readout is not a projective measurement of one molecule. The signal is an ensemble average over an astronomical number of molecules (Cory et al.).",
    "The techniques were not wasted. Vandersypen and Chuang argue that NMR control methods are useful in many other quantum systems.",
  ],
  comparison: [
    "Liquid-state NMR vs single-donor nuclear spins: ensemble average vs single-shot readout of one nucleus.",
    "NMR vs trapped ions or superconducting qubits: excellent control and long T₂ (about a second or more in solution), but no scalable way to start from a pure state.",
    "Liquid vs liquid-crystal vs solid samples: Vandersypen and Chuang list NMR quantum-information demonstrations in all three, with liquids the most common.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Shor's algorithm (Vandersypen et al. 2001)", value: "Factored 15 with seven spin-½ nuclei (five ¹⁹F, two ¹³C) in a custom molecule, about 300 RF pulses for a = 7" },
    { label: "Spectrometer", value: "11.7 T (500 MHz) at IBM Almaden" },
    { label: "Larmor frequencies at 11.74 T", value: "¹H 500, ²H 77, ¹³C 126, ¹⁵N −51, ¹⁹F 470, ³¹P 202 MHz (Vandersypen and Chuang)" },
    { label: "Couplings", value: "J typically below 300 Hz; RF drive strength up to ≈ 50 kHz" },
    { label: "Coherence", value: "T₂ in solution easily of order one second or more" },
  ],
  article: [
    {
      h: "Spins, pulses and couplings",
      p: [
        "Vandersypen and Chuang's review describes the system. In a field B₀ of 5–15 T each spin-½ nucleus precesses at a few hundred megahertz. Different nuclear species, such as ¹H, ¹³C and ¹⁹F, differ by tens to hundreds of megahertz and are trivially distinguished. Nuclei of the same species in different chemical environments differ by their chemical shift, of order 10 ppm for hydrogen and 200 ppm for carbon and fluorine, which is a few to tens of kilohertz at 10 T. A radio-frequency pulse tuned to one spin's frequency rotates it while leaving others nearly untouched.",
        "Two-qubit logic comes from the J-coupling, an interaction between nuclei transmitted through the bonding electrons, typically below 300 Hz. Because it acts all the time, NMR quantum computing relies heavily on refocusing: echo pulses that cancel unwanted couplings and leave only the desired ones. The review notes that NMR spectroscopists routinely apply thousands of precisely timed and phase-controlled pulses to molecules with hundreds of spins.",
      ],
      formula: ["H₀ = −Σ ħωᵢ I_zᵢ", "H_J = Σ 2πħ Jᵢⱼ I_zᵢ I_zⱼ", "ε ≈ tanh(hν / 2k_BT)"],
    },
    {
      h: "Pseudo-pure states",
      p: [
        "At room temperature, thermal energy is far larger than the spin splitting, so the spins are almost randomly oriented. Cory, Price and Havel showed that one can still prepare 'pseudo-pure' states: mixed states whose observable signal transforms exactly as a pure state would. Their paper calls the result an ensemble quantum computer, in which the measured quantity is an ensemble average over an astronomical number of molecules.",
        "Vandersypen et al. made a seven-spin effective pure state for their factoring experiment by temporal averaging: they ran 36 experiments, each with different CNOT and NOT gates in the preparation, and summed the results. The preparation sequences were kept to about 200 ms by exploiting the molecule's couplings.",
      ],
    },
    {
      h: "Factoring 15",
      p: [
        "Vandersypen et al. (2001) implemented the simplest instance of Shor's algorithm. A custom-synthesised molecule provided five ¹⁹F and two ¹³C spins as seven qubits. They ran two cases, a = 11 (easy) and a = 7 (difficult), with the a = 7 circuit realised as about 300 spin-selective RF pulses of 0.22 to about 2 ms each, separated by periods of free evolution. The measured spectra showed periods of 2 and 4, from which the factors 3 and 5 follow.",
        "The paper's other contribution was a parameter-free decoherence model, using only each spin's T₁ and T₂, that predicted the observed spectral distortions. It describes the experiment as the first NMR quantum computation in which decoherence was the dominant source of error.",
      ],
      table: {
        head: ["Item", "Value (Vandersypen et al. 2001)"],
        rows: [
          ["Qubits", "7 (five ¹⁹F, two ¹³C)"],
          ["Field", "11.7 T (500 MHz)"],
          ["Pulses for a = 7", "≈ 300 spin-selective RF pulses"],
          ["Pulse duration", "0.22 to ≈ 2 ms"],
          ["Effective pure state", "Sum of 4 × 9 = 36 experiments, ≈ 200 ms preparation"],
          ["Result", "Periods 2 (a = 11) and 4 (a = 7) → factors 3 and 5"],
        ],
        caption: "As reported in arXiv:quant-ph/0112176.",
      },
    },
  ],
  workedExamples: [
    {
      title: "How polarised are the spins?",
      setup: "Compute ε = tanh(hν/2k_BT) for protons at 500 MHz and 300 K, for fluorine (470 MHz) and carbon-13 (126 MHz) at 300 K, and for protons at 4 K.",
      steps: [
        "¹H, 500 MHz, 300 K: ε = 4.0 × 10⁻⁵.",
        "¹⁹F, 470 MHz, 300 K: 3.8 × 10⁻⁵.",
        "¹³C, 126 MHz, 300 K: 1.0 × 10⁻⁵.",
        "¹H, 500 MHz, 4 K: 3.0 × 10⁻³.",
      ],
      result: "At room temperature only about 4 in 100,000 proton spins are 'extra' in the lower state. Even at 4 K it is 3 in 1,000. QuantumAtlas arithmetic.",
    },
    {
      title: "Why the signal shrinks with qubit number",
      setup: "The largest eigenvalue of ρ_th is about (1 + nε)/2ⁿ. Unitaries and averaging cannot increase it, and a pseudo-pure state (1 − α)I/2ⁿ + α|0⟩⟨0| has largest eigenvalue ≈ 1/2ⁿ + α. So α ≲ nε/2ⁿ. Evaluate for ε = 4.0 × 10⁻⁵.",
      steps: [
        "n = 2: α ≈ 2.0 × 10⁻⁵.",
        "n = 7: α ≈ 2.2 × 10⁻⁶.",
        "n = 10: α ≈ 3.9 × 10⁻⁷.",
        "n = 20: α ≈ 7.6 × 10⁻¹⁰.",
        "n = 50: α ≈ 1.8 × 10⁻¹⁸.",
      ],
      result: "Each additional qubit roughly halves the usable signal, which is one reason room-temperature liquid-state demonstrations stayed at a handful of qubits (up to seven, per Vandersypen and Chuang). QuantumAtlas derivation and arithmetic (an upper-bound estimate).",
    },
    {
      title: "How long is a CNOT?",
      setup: "A controlled-phase gate from J-coupling needs a free-evolution time of about 1/(2J). Evaluate for illustrative J = 50, 200 and 300 Hz.",
      steps: [
        "J = 50 Hz: 10 ms.",
        "J = 200 Hz: 2.5 ms.",
        "J = 300 Hz: 1.7 ms.",
        "With T₂ around one second, that allows a few hundred two-qubit gates, consistent with the ≈ 300-pulse factoring circuit.",
      ],
      result: "Millisecond gates against second-scale coherence. Illustrative J values; QuantumAtlas arithmetic.",
    },
    {
      title: "Selectivity: chemical shift in hertz",
      setup: "Convert typical chemical-shift ranges at 11.74 T: 10 ppm of 500 MHz (¹H) and 200 ppm of 470 MHz (¹⁹F).",
      steps: [
        "¹H: 10 × 10⁻⁶ × 500 MHz = 5 kHz.",
        "¹⁹F: 200 × 10⁻⁶ × 470 MHz = 94 kHz.",
        "A selective pulse must be narrow in frequency compared with these spacings, which is why the factoring pulses lasted up to 2 ms.",
      ],
      result: "Kilohertz spacings force millisecond selective pulses. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "What provides two-qubit interactions in liquid-state NMR?", a: "The J-coupling between nuclear spins, transmitted through the molecule's bonding electrons." },
    { q: "What is a pseudo-pure state?", a: "A mixed state (1 − α)I/2ⁿ + α|ψ⟩⟨ψ| whose measurable part transforms exactly like the pure state |ψ⟩." },
    { q: "Using α ≈ nε/2ⁿ, by what factor does the signal drop going from 7 to 8 qubits?", a: "(8/2⁸)/(7/2⁷) = 8/14 ≈ 0.57." },
    { q: "Which nuclei were the seven qubits in the 2001 factoring experiment?", a: "Five fluorine-19 and two carbon-13 nuclei." },
    { q: "Did the 2001 experiment show NMR is scalable?", a: "No; the authors say scalability is not implied by their work." },
  ],
  tryIt: [
    { label: "Shor's Algorithm Lab", href: "/shors-algorithm-lab" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
  ],
  sources: [
    { label: "L. M. K. Vandersypen et al., “Experimental realization of Shor's quantum factoring algorithm using nuclear magnetic resonance”, Nature 414, 883 (2001)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/quant-ph/0112176" },
    { label: "L. M. K. Vandersypen and I. L. Chuang, “NMR techniques for quantum control and computation” (arXiv:quant-ph/0404064)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of fields, Larmor frequencies, chemical shifts, couplings and T₂.", href: "https://arxiv.org/abs/quant-ph/0404064" },
    { label: "D. G. Cory, M. D. Price and T. F. Havel, “Nuclear magnetic resonance spectroscopy: an experimentally accessible paradigm for quantum computing” (arXiv:quant-ph/9709001)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of pseudo-pure states and the ensemble-computer framing.", href: "https://arxiv.org/abs/quant-ph/9709001" },
    { label: "QuantumAtlas calculation", note: "Polarisations, the pseudo-pure signal bound (derivation on this page), gate times with illustrative J and chemical-shift conversions computed with NumPy on 9 December 2026." },
  ],
};
