import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const singlePhotonDetector: DictionaryTerm = {
  slug: "single-photon-detector",
  term: "Single-Photon Detector",
  shortDefinition: "A detector sensitive enough to register a single photon as an electrical pulse. Photonic quantum computers, quantum key distribution and boson-sampling experiments all read out their results with these devices, and their efficiency, dark counts, timing jitter and recovery time limit what those systems can do.",
  category: "Hardware & Errors",
  definition: "A single photon at a telecom wavelength of 1550 nm carries about 0.8 eV, far too little energy for an ordinary photodiode to turn into a measurable current. Single-photon detectors amplify that tiny event into a pulse. Semiconductor avalanche photodiodes (SPADs) do this with an avalanche of charge carriers; superconducting nanowire single-photon detectors (SNSPDs) do it by using the photon to break superconductivity in a thin, narrow wire for a moment. Four numbers describe a detector. System detection efficiency is the probability that a photon arriving in the input fibre produces a click. Dark count rate is how often it clicks with no photon. Timing jitter is the spread in the delay between photon arrival and the electrical pulse. Recovery (reset) time is how long the detector needs before it can register the next photon, which sets its maximum count rate. Because quantum-photonic experiments usually need every photon in a multi-photon event to be detected, efficiency enters as a power of the photon number, and SNSPDs, with system efficiencies above 90%, have become the standard choice in research systems.",
  technicalDefinition: "In an SNSPD a nanowire about 100 nm wide and 5–10 nm thick is cooled well below its critical temperature and biased with a current close to, but below, its switching current. An absorbed photon breaks many Cooper pairs and forms a hotspot; the current is pushed around it, exceeds the switching current, and a resistive section forms across the wire. The current is diverted into a 50 Ω readout, giving a voltage pulse, and the wire then cools and returns to the superconducting state (You, 2020). The pulse rises with time constant τ₁ = L_k/(Z₀ + R_n) and decays with τ₂ = L_k/Z₀, where L_k is the kinetic inductance of the wire, R_n its resistance while normal and Z₀ = 50 Ω; You gives the count rate as roughly 1/(τ₁ + τ₂). Longer wires collect light over a larger area but have higher L_k and so recover more slowly.",
  analogy: "A tightrope held just below its breaking tension. A single grain of sand landing on it is enough to make one strand snap for an instant, and the jolt travels down the rope to a bell. The rope then re-tensions itself, and the time that takes is the recovery time. Hold it too close to breaking and stray vibrations ring the bell too: those are dark counts.",
  useCases: [
    "Reading out photonic qubits and multi-photon interference experiments",
    "Quantum key distribution receivers, where efficiency and dark counts set the key rate and distance",
    "Characterising single-photon sources (g⁽²⁾ and Hong-Ou-Mandel measurements)",
    "Heralding: detecting one photon of a pair to announce the other",
    "Time-resolved measurements that need picosecond timing",
  ],
  relatedTerms: [
    { slug: "single-photon-source", term: "Single-Photon Source" },
    { slug: "photonic-qubit", term: "Photonic Qubit" },
    { slug: "beam-splitter", term: "Beam Splitter" },
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
    { slug: "quantum-repeater", term: "Quantum Repeater" },
  ],
  misconceptions: [
    "A click does not tell you how many photons arrived. Most SNSPDs and SPADs are threshold detectors: one photon and three photons give the same pulse.",
    "Device dark counts and system dark counts differ. Marsili et al. measured about 0.01 counts per second for the shielded device but about 1,000 per second for the fibre-coupled system, dominated by room-temperature blackbody light reaching it through the fibre.",
    "Higher bias current does not only raise efficiency; near the switching current it also raises the dark count rate, so the operating point is a trade-off.",
    "A detector's recovery time is not its timing jitter. Jitter is picoseconds of uncertainty in when a click happens; recovery is nanoseconds of dead time after it.",
  ],
  comparison: [
    "SNSPD: above 90% system efficiency at 1550 nm in several materials (WSi, NbN, MoSi), very low dark counts, picosecond jitter; needs cryogenic cooling, typically below 0.5 T_c (You, 2020).",
    "Silicon SPAD: above 70% efficiency for visible light in commercial devices, but silicon does not absorb telecom wavelengths (You, 2020).",
    "InGaAs/InP SPAD: works at telecom wavelengths, but efficiency is usually 30% or below and dark counts are several 10⁴ per second (You, 2020).",
    "Frequency up-conversion detectors: convert telecom photons to visible for a silicon SPAD; above 40% reported (You, 2020).",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "System efficiency (Marsili et al.)", value: "93% at 1550 nm, above 90% over 1520–1610 nm; WSi nanowire, fibre coupled" },
    { label: "Dark counts (Marsili et al.)", value: "≈ 0.01 cps device; ~1 kcps system, from blackbody light in the fibre" },
    { label: "Timing jitter", value: "≈ 150 ps FWHM (Marsili et al.); 2.7 ps at 400 nm and 4.6 ps at 1550 nm (Korzh et al.)" },
    { label: "Reset time (Marsili et al.)", value: "40 ns" },
    { label: "Operating temperature (Marsili et al.)", value: "Characterised at 120 mK – 2 K; T_c = 3.7 K; SDE ≈ 90% with dark counts < 10 cps up to 2 K" },
  ],
  article: [
    {
      h: "How a superconducting nanowire detects one photon",
      p: [
        "You (2020) gives a back-of-envelope reason the method works. A Cooper pair in niobium nitride is bound by an energy of order millielectronvolts (the review quotes a gap of 3.2 meV), while a 1550 nm photon carries 0.8 eV. So a single photon can break more than a hundred pairs: the review's figure is 125. Those broken pairs make a small non-superconducting hotspot.",
        "The wire is biased near its switching current, the largest current it can carry while still superconducting, typically at about 0.9 of it. Current flowing around the hotspot crowds into the remaining superconducting parts, pushes them over the limit, and a resistive section of several hundred ohms forms across the wire. That section grows by Joule heating, the current is forced out into the readout circuit and produces a pulse. As the current in the wire falls and heat flows into the substrate, the wire becomes superconducting again and is ready for the next photon.",
      ],
      formula: ["E_photon = hc/λ ≈ 0.80 eV at 1550 nm", "τ₁ = L_k / (Z₀ + R_n)   (rise)", "τ₂ = L_k / Z₀   (decay; Z₀ = 50 Ω)", "count rate ≈ 1 / (τ₁ + τ₂)   (You, 2020)"],
    },
    {
      h: "The 93% detector",
      p: [
        "Marsili et al. set out what an ideal single-photon detector would offer: efficiency above 90%, fewer than 1 dark count per second, jitter below 100 ps and reset time below 100 ns. Using a tungsten silicide (WSi) nanowire 4.5 nm thick and 120 nm wide, placed in an optical stack designed to enhance absorption at 1550 nm and coupled to fibre, they reached a system detection efficiency of 93% at 1550 nm and above 90% from 1520 to 1610 nm.",
        "Their device dark count rate was about 0.01 counts per second, but the fibre-coupled system recorded about 1,000 per second, which they traced to blackbody photons from room temperature travelling down the fibre. Jitter was about 150 ps FWHM and reset time 40 ns. Because the WSi film had a critical temperature of 3.7 K, they also tested warmer operation: efficiency stayed near 90% with device dark counts below 10 per second up to 2 K, which matters because, as they note, most readily accessible closed-cycle refrigerators do not reach below 1 K.",
      ],
    },
    {
      h: "Timing jitter and the picosecond frontier",
      p: [
        "Jitter matters when photons are sorted into time bins, when distances are measured by time of flight, and when several detectors must agree on coincidences. Korzh et al. kept their NbN devices short to remove geometric jitter and used a low-noise cryogenic amplifier, and measured 2.7 ± 0.2 ps jitter at 400 nm and 4.6 ± 0.2 ps at 1550 nm, compared with earlier SNSPD results of under 15 ps.",
        "There is a trade-off. You (2020) notes that a long nanowire adds a large geometric contribution to jitter, and by the τ₂ = L_k/Z₀ formula its larger kinetic inductance also slows recovery. A long wire, however, is what covers a fibre core and absorbs most of the light. Choosing a detector means choosing where to sit on that trade-off for a given experiment.",
      ],
      table: {
        head: ["Detector type", "Efficiency (as quoted)", "Dark counts (as quoted)", "Source"],
        rows: [
          ["WSi SNSPD, fibre coupled", "93% at 1550 nm", "≈ 0.01 cps device, ~1 kcps system", "Marsili et al."],
          ["MoSi SNSPD", "98% (conference report)", "not given", "You (2020), citing Reddy et al."],
          ["Si SPAD (visible)", "> 70%", "not given", "You (2020)"],
          ["InGaAs/InP SPAD (telecom)", "≤ 30% typically", "several 10⁴ cps", "You (2020)"],
          ["Up-conversion + Si SPAD", "> 40%", "not given", "You (2020)"],
        ],
        caption: "Figures as reported in the sources. They come from different devices and conditions and are not a ranking.",
      },
    },
    {
      h: "Why efficiency matters so much",
      p: [
        "You (2020) gives two applications where detector efficiency compounds. In quantum key distribution the secure key rate scales in proportion to detector efficiency η, so better detectors give faster keys and allow longer fibres. In boson sampling with n photons, every photon must be detected, so the coincidence rate scales as ηⁿ; the review notes that moving from η = 0.3 to η = 0.8 at 1550 nm with 50 photons raises the coincidence rate by about 21 orders of magnitude.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Checking the 21 orders of magnitude",
      setup: "Coincidence rate scales as ηⁿ. Compare η = 0.3 and η = 0.8 for n = 50, and add η = 0.93 and 0.98.",
      steps: [
        "(0.8/0.3)⁵⁰ = 10²¹·³, which matches the review's '21 orders of magnitude'.",
        "η¹⁰: 0.3 → 5.9 × 10⁻⁶; 0.8 → 0.107; 0.93 → 0.484; 0.98 → 0.817.",
        "η⁵⁰: 0.3 → 7.2 × 10⁻²⁷; 0.8 → 1.4 × 10⁻⁵; 0.93 → 0.027; 0.98 → 0.364.",
      ],
      result: "Moving from 93% to 98% raises the 50-photon rate about 14-fold. Detector efficiency stacks with source efficiency and circuit loss. QuantumAtlas arithmetic.",
    },
    {
      title: "How many Cooper pairs does one photon break?",
      setup: "Use E = hc/λ for 1550 nm and the review's gap Δ = 3.2 meV for NbN, so a pair costs 2Δ = 6.4 meV.",
      steps: [
        "E = (4.1357 × 10⁻¹⁵ eV·s)(2.998 × 10⁸ m/s) / (1550 × 10⁻⁹ m) = 0.800 eV.",
        "0.800 / 0.0064 = 125 pairs, the review's figure.",
        "The BCS rule 2Δ = 3.528 k_B T_c with T_c = 16 K gives 2Δ = 4.86 meV instead, or about 164 pairs. Either way the answer is order one hundred.",
      ],
      result: "A single photon carries over a hundred times the energy needed to break a pair, which is why one photon can switch a superconducting wire. QuantumAtlas arithmetic.",
    },
    {
      title: "Dark counts per detection window",
      setup: "A dark count matters only if it lands in the time window where a photon is expected. Compare three cases.",
      steps: [
        "0.01 cps device dark counts with a 100 ps window: 0.01 × 10⁻¹⁰ = 10⁻¹² per window.",
        "1,000 cps system dark counts with a 1 ns window: 10³ × 10⁻⁹ = 10⁻⁶ per window.",
        "3 × 10⁴ cps (InGaAs SPAD order) with a 1 ns window: 3 × 10⁻⁵ per window.",
      ],
      result: "Short windows suppress dark counts as much as low dark-count rates do, which is one reason timing jitter matters. QuantumAtlas arithmetic.",
    },
    {
      title: "Recovery time from kinetic inductance (illustrative)",
      setup: "Take R_n = 5 kΩ and L_k = 0.5, 1 and 2 µH. These are illustrative values, not from a specific device. Use You's formulas with Z₀ = 50 Ω.",
      steps: [
        "L_k = 0.5 µH: τ₁ = 0.099 ns, τ₂ = 10 ns, count rate ≈ 99 MHz.",
        "L_k = 1 µH: τ₁ = 0.20 ns, τ₂ = 20 ns, count rate ≈ 49.5 MHz.",
        "L_k = 2 µH: τ₁ = 0.40 ns, τ₂ = 40 ns, count rate ≈ 24.8 MHz.",
      ],
      result: "Doubling the wire length roughly doubles L_k and halves the count rate. Illustrative QuantumAtlas calculation.",
    },
    {
      title: "Jitter as a distance",
      setup: "Light travels c × Δt in the jitter time. Compare 150 ps (Marsili et al.) with 2.7 ps and 4.6 ps (Korzh et al.).",
      steps: [
        "150 ps → 4.5 cm.",
        "4.6 ps → 1.4 mm.",
        "2.7 ps → 0.81 mm.",
      ],
      result: "Picosecond jitter means time-of-flight measurements resolve distances below a millimetre in vacuum. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "What four numbers describe a single-photon detector?", a: "System detection efficiency, dark count rate, timing jitter and recovery (reset) time." },
    { q: "Why was Marsili et al.'s system dark count rate much higher than the device's?", a: "Room-temperature blackbody photons travelled down the optical fibre to the detector." },
    { q: "Why is the SNSPD biased just below its switching current?", a: "So that the small hotspot from one photon is enough to push the surrounding current over the switching current and form a resistive section." },
    { q: "Ten photons must all be detected. Efficiency 0.93 versus 0.8: what is the ratio of success rates?", a: "(0.93/0.8)¹⁰ ≈ 4.5." },
    { q: "Why can a threshold detector cause errors in a photon-counting experiment?", a: "It gives the same click for one or several photons, so two photons in one mode look like one." },
  ],
  tryIt: [
    { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
    { label: "Guide: photon loss and imperfect sources", href: "/boson-sampling-lab/photon-loss-and-imperfect-sources" },
    { label: "Photonic Qubit Lab", href: "/photonic-lab" },
  ],
  sources: [
    { label: "F. Marsili et al., “Detecting single infrared photons with 93% system efficiency” (arXiv:1209.5774)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of efficiency, dark counts, jitter, reset time, nanowire dimensions and temperature tests.", href: "https://arxiv.org/abs/1209.5774" },
    { label: "B. A. Korzh et al., “Demonstrating sub-3 ps temporal resolution in a superconducting nanowire single-photon detector” (arXiv:1804.06839)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1804.06839" },
    { label: "L. You, “Superconducting nanowire single-photon detectors for quantum information” (arXiv:2006.00411)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the detection mechanism, τ₁/τ₂ formulas, technology comparison, QKD and boson-sampling scaling.", href: "https://arxiv.org/abs/2006.00411" },
    { label: "C. M. Natarajan, M. G. Tanner and R. H. Hadfield, “Superconducting nanowire single-photon detectors: physics and applications”, Supercond. Sci. Technol. 25, 063001 (2012)", note: "arXiv abstract page and PDF opened 9 December 2026. Background review.", href: "https://arxiv.org/abs/1204.5560" },
    { label: "QuantumAtlas calculation", note: "ηⁿ scaling, photon energy, dark counts per window, recovery times (illustrative L_k and R_n) and jitter distances computed with NumPy on 9 December 2026." },
  ],
};
