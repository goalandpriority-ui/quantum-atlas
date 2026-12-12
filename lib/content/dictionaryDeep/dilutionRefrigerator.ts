import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026 (physical constants from CODATA).
export const dilutionRefrigerator: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "How it reaches millikelvin",
      p: [
        "A dilution refrigerator cools to around 10 millikelvin continuously, using a mixture of two helium isotopes, helium-3 and helium-4. Below about 0.87 K the mixture separates into two liquid phases: one rich in helium-3 and one dilute phase that is mostly helium-4 with a few percent helium-3. Pumping helium-3 out of the dilute phase pulls more helium-3 across the phase boundary, and that crossing absorbs heat, much like evaporation cools a liquid. Because the dilute phase keeps a finite helium-3 concentration even at the lowest temperatures, the cooling continues all the way down.",
        "Modern 'dry' systems use a pulse-tube cooler for the upper stages instead of a bath of liquid helium. The cold part hangs as a stack of plates, each colder than the one above, inside vacuum cans and radiation shields: the gold-plated 'chandelier' often seen in photos.",
      ],
    },
    {
      h: "The temperature stages",
      table: {
        head: ["Stage", "Typical temperature", "What happens there"],
        rows: [
          ["First pulse-tube stage", "tens of kelvin (35 K in one measured system)", "Radiation shield; heat sinking of cables"],
          ["Second pulse-tube stage", "about 3–4 K", "Amplifiers such as HEMTs; first big attenuators"],
          ["Still", "about 0.9 K", "Helium-3 is evaporated and pumped away"],
          ["Cold plate", "about 0.1 K", "More attenuation and filtering"],
          ["Mixing chamber", "below 10 mK", "Qubit chip, quantum-limited amplifiers, shielding"],
        ],
        caption: "Values follow one measured system (Bluefors XLD400 in Krinner et al., 2019): 35 K, 2.85 K, 882 mK, 82 mK and 6 mK. They vary by model.",
      },
    },
    {
      h: "Why quantum computers need it",
      p: [
        "Superconducting and most spin qubits store energy differences of a few to tens of gigahertz. For the qubit to stay in its ground state, thermal energy kT must be much smaller than hf, and stray thermal photons in the control lines must be negligible. The average number of thermal photons in a mode at frequency f is given by the Bose–Einstein formula. At 4 K a 5 GHz mode holds about 16 photons on average; at 10 mK, about 4 × 10⁻¹¹. Signals sent down from room temperature carry their own thermal noise, so lines are heavily attenuated at each stage to bring that noise down to the base temperature.",
      ],
      formula: [
        "n̄ = 1 / (e^(hf/kT) − 1)",
      ],
    },
    {
      h: "The scaling problem",
      list: [
        "Cooling power at the mixing chamber is tiny: in one measured system, about 19 µW at 20 mK and about 540 µW at 100 mK (Krinner et al., 2019).",
        "Every coaxial line carries heat down, and current machines use several lines per qubit; a million-qubit machine cannot be wired that way.",
        "Proposed answers include multiplexed control, cryogenic CMOS electronics at 4 K, superconducting flex cables, and linking several refrigerators.",
        "Helium-3 is scarce, and cooldown and warm-up cycles take days, which affects how quickly hardware can be iterated.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Thermal photons at different temperatures",
      setup: "A 5 GHz mode. Find n̄ at 4 K, 100 mK, 50 mK and 10 mK.",
      steps: [
        "4 K: n̄ ≈ 16.2",
        "100 mK: n̄ ≈ 0.10",
        "50 mK: n̄ ≈ 0.0083",
        "10 mK: n̄ ≈ 3.8 × 10⁻¹¹",
      ],
      result: "The steep drop between 100 mK and 10 mK is why the qubit sits on the coldest stage.",
    },
    {
      title: "Attenuating room-temperature noise",
      setup: "A line from 300 K carries thermal noise equivalent to 300 K. A 20 dB attenuator at 4 K passes 1% of the incoming noise and adds its own 4 K noise.",
      steps: [
        "Incoming: 300 K × 0.01 = 3 K",
        "Added by the attenuator: about 4 K × 0.99 ≈ 4 K",
        "Effective noise temperature after the stage: about 7 K",
      ],
      result: "One attenuator cannot reach millikelvin. Several stages of attenuation, each at a colder plate, bring the effective noise temperature down step by step.",
    },
    {
      title: "Heat budget per line",
      setup: "Suppose the mixing chamber can absorb 20 µW and each control line leaks 2 nW of heat to it (illustrative values).",
      steps: [
        "20 µW / 2 nW = 10,000 lines",
      ],
      result: "With several lines per qubit, a few thousand qubits would already exhaust the budget under these assumptions. Wiring is a hard limit, not a detail.",
    },
  ],
  practice: [
    { q: "Which two isotopes does a dilution refrigerator use?", a: "Helium-3 and helium-4." },
    { q: "What process provides the cooling at the mixing chamber?", a: "Helium-3 crossing from the concentrated phase into the dilute phase, which absorbs heat." },
    { q: "Why attenuate control lines at several stages?", a: "To remove thermal noise from warmer stages so the noise reaching the qubit matches the base temperature." },
    { q: "Roughly how many thermal photons does a 5 GHz mode hold at 100 mK?", a: "About 0.1." },
    { q: "Name one approach to the wiring problem.", a: "Cryo-CMOS control electronics, multiplexing, or superconducting flex cables." },
  ],
  tryIt: [
    { label: "Dictionary: cryo-CMOS", href: "/dictionary/cryo-cmos" },
    { label: "Dictionary: superconducting qubit", href: "/dictionary/superconducting-qubit" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Hardware: device pages", href: "/hardware" },
  ],
  sources: [
    { label: "S. Krinner, S. Storz, P. Kurpiers et al., “Engineering cryogenic setups for 100-qubit scale superconducting circuit systems”, arXiv:1806.07862 (EPJ Quantum Technology 6, 2, 2019)", note: "Opened 12 Dec 2026. Table 1 (Bluefors XLD400): stages at 35 K, 2.85 K, 882 mK (still), 82 mK (cold plate), 6 mK (mixing chamber); mixing-chamber cooling power 19 µW at 20 mK and about 540 µW at 100 mK in the authors' measurement.", href: "https://arxiv.org/abs/1806.07862" },
    { label: "NIST, CODATA internationally recommended 2022 values of the fundamental physical constants (wallet card)", note: "Opened 11 Dec 2026. Planck constant h = 6.626 070 15 × 10⁻³⁴ J Hz⁻¹ and Boltzmann constant k = 1.380 649 × 10⁻²³ J K⁻¹, both exact defining constants of the SI; Bohr magneton μB = 9.274 010 0657 × 10⁻²⁴ J T⁻¹.", href: "https://pml.nist.gov/cuu/pdf/wallet_2022.pdf" },
    { label: "S. Krinner, S. Storz, P. Kurpiers et al., “Engineering cryogenic setups for 100-qubit scale superconducting circuit systems”, arXiv:1806.07862 (EPJ Quantum Technology 6, 2, 2019)", note: "Opened 12 Dec 2026. Table 1 (Bluefors XLD400): stages at 35 K, 2.85 K, 882 mK (still), 82 mK (cold plate), 6 mK (mixing chamber); mixing-chamber cooling power 19 µW at 20 mK and about 540 µW at 100 mK in the authors' measurement.", href: "https://arxiv.org/abs/1806.07862" },
    { label: "QuantumAtlas worked-example check", note: "Thermal photon numbers recomputed in NumPy on 8 December 2026." },
  ],
};
