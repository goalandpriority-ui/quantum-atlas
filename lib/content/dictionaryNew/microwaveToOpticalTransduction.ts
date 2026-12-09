import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const microwaveToOpticalTransduction: DictionaryTerm = {
  slug: "microwave-to-optical-transduction",
  term: "Microwave-to-Optical Transduction",
  shortDefinition: "Converting a quantum signal between a microwave photon (a few GHz, the language of superconducting qubits) and an optical photon (about 200 THz, the language of optical fibre) without destroying its quantum state. It is the missing link for networking superconducting processors in different refrigerators.",
  category: "Hardware & Errors",
  definition: "Superconducting qubits talk in microwave photons at roughly 5 GHz. Those photons cannot travel through room-temperature cables without being swamped by thermal noise, and they are lost quickly in ordinary wiring. Optical photons near 1550 nm, by contrast, travel through fibre for kilometres and are almost free of thermal noise even at room temperature. A transducer converts one into the other, ideally one photon in, one photon out, keeping the quantum state. The difficulty is the energy gap: an optical photon carries tens of thousands of times more energy than a microwave photon, so the two do not interact directly. Every approach uses an intermediate system that couples to both, such as a vibrating nanomechanical resonator, an electro-optic crystal, an ensemble of atoms or a magnetic material, and a strong pump laser that supplies the missing energy. The figures that matter are how often a photon is converted (efficiency), how many unwanted photons are added (noise) and how fast it works (bandwidth).",
  technicalDefinition: "Lauk et al. (arXiv:1910.04821) describe a transducer as coupling microwave mode b̂ and optical mode â through a mediator; with a coherent pump the interaction becomes an effective beam-splitter Hamiltonian H_eff = ħΩg_eff·âb̂† + h.c. For an opto-electromechanical transducer the steady-state photon conversion efficiency, ignoring internal cavity losses, is ζ = 4C₁C₂/(1 + C₁ + C₂)², with C_i = 4G_i²/(κ_iγ_m) the cooperativities of the microwave and optical cavities; ζ → 1 when C₁ = C₂ ≫ n_m (the mechanical thermal occupation), and the bandwidth is the back-action-damped mechanical linewidth Γ = γ_m(1 + C₁ + C₂). Mirhosseini et al. (arXiv:2004.04838) converted the excitation of a transmon into a telecom photon via a piezoelectric nanomechanical resonator, measuring 0.57 ± 0.2 added noise photons and a total system efficiency of order 10⁻⁵.",
  analogy: "Translating between a whisper and a radio broadcast. The whisper (microwave) carries delicate information but cannot travel far; the broadcast (optical) travels far but works at a completely different frequency. The transducer is a translator who must render every word faithfully, add no words of their own and keep up with the speaker.",
  useCases: [
    "Linking superconducting quantum processors in different cryostats through optical fibre",
    "Distributed quantum computing and quantum repeaters that include superconducting nodes",
    "Reading out superconducting qubits optically, reducing the number of cryogenic microwave cables",
    "Single-photon detection of microwave photons by converting them to the optical domain",
  ],
  relatedTerms: [
    { slug: "modular-quantum-computer", term: "Modular Quantum Computer" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
    { slug: "photonic-qubit", term: "Photonic Qubit" },
    { slug: "quantum-repeater", term: "Quantum Repeater" },
    { slug: "cryogenic-wiring", term: "Cryogenic Wiring" },
    { slug: "dilution-refrigerator", term: "Dilution Refrigerator" },
    { slug: "beam-splitter", term: "Beam Splitter" },
  ],
  misconceptions: [
    "High efficiency is not the only requirement. Lauk et al. stress that for entangling distant qubits, low added noise and indistinguishable output photons can matter more than raw efficiency, as long as efficiency is not too low.",
    "Classical conversion results do not carry over automatically. Lauk et al. note that, at the time of their review, most reported efficiencies were measured with classical signals, and only optomechanical experiments had worked at the few-photon level.",
    "The pump laser is not a side detail. It supplies the energy difference, but Mirhosseini et al. identify optical absorption heating from their readout light as the likely origin of their added noise, giving a trade-off: less noise at the cost of lower phonon-to-photon efficiency.",
    "A transducer does not need to be fast to be useful for every application. Lauk et al. point out that for long-distance links rates are often limited by other factors such as light travel time.",
  ],
  comparison: [
    "Opto-electromechanical: a mechanical resonator couples to both a microwave and an optical cavity; demonstrated at the single-photon level (Lauk et al.; Mirhosseini et al.).",
    "Electro-optic: a χ⁽²⁾ material converts directly; Lauk et al. cite 25(2)% internal efficiency with 0.59 MHz bandwidth and about 3 added noise photons in an on-chip AlN device by Fan et al.",
    "Atomic ensembles: atoms with both microwave and optical transitions mediate the conversion; Lauk et al. review cold-atom and rare-earth approaches.",
    "Transduction vs frequency conversion between optical bands: conversion between two optical frequencies is mature and used in quantum networks; bridging the microwave–optical gap is much harder.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Frequencies (Mirhosseini et al.)", value: "Microwave ~GHz; telecom optical ~200 THz (cavity at 1541.7 nm)" },
    { label: "Efficiency formula (Lauk et al.)", value: "ζ = 4C₁C₂/(1 + C₁ + C₂)²" },
    { label: "Qubit-to-optical photon (Mirhosseini et al.)", value: "0.57 ± 0.2 added noise photons; total system efficiency ~10⁻⁵" },
    { label: "Optomechanical milestone (cited by Lauk et al.)", value: "10% with ~1,700 noise quanta, later 48% with 38 added noise quanta" },
    { label: "Key metrics", value: "Efficiency, added noise, bandwidth, photon indistinguishability" },
  ],
  article: [
    {
      h: "Why a transducer is needed",
      p: [
        "Lauk et al. frame the problem as one of energy scales. Infrared photons carry quantum information over hundreds of kilometres of fibre, while superconducting qubits operate at microwave frequencies. The modes are so far apart in frequency that any direct interaction is far off resonance. Their review describes the common solution: a mediator that couples to both modes, driven by a coherent pump so that the combined system behaves like a beam splitter between a microwave photon and an optical photon.",
        "The thermal side of the problem is just as important. At room temperature a 5 GHz mode holds about a thousand thermal photons, while a telecom mode holds essentially none. That is why superconducting qubits sit at millikelvin temperatures, and why an optical photon is the natural carrier once a signal has to leave the refrigerator.",
      ],
      formula: [
        "H_eff = ħΩ g_eff (â b̂† + â† b̂)",
        "n(T, f) = 1 / [exp(hf / k_B T) − 1]",
      ],
    },
    {
      h: "Opto-electromechanics: the efficiency formula",
      p: [
        "In the opto-electromechanical approach a mechanical resonator is coupled to a microwave resonator (cooperativity C₁) and an optical cavity (cooperativity C₂). Lauk et al. give the conversion efficiency between the two outputs as ζ = 4C₁C₂/(1 + C₁ + C₂)², ignoring internal losses. Efficiency is highest when the two cooperativities are matched and large compared with the mechanical thermal occupation. The bandwidth is the total mechanical damping γ_m(1 + C₁ + C₂).",
        "They summarise the progress of one line of experiments: a first bidirectional transducer, using a silicon nitride membrane as both a mirror of an optical cavity and a capacitor in a superconducting circuit, reached 10% efficiency with about 1,700 noise quanta; a later version from the same group, with better design and operation below 40 mK, reached 48% with 38 added noise quanta.",
      ],
      table: {
        head: ["Approach / experiment (as cited by Lauk et al.)", "Efficiency", "Bandwidth", "Added noise"],
        rows: [
          ["Membrane optomechanics, first version", "10%", "—", "~1,700 quanta"],
          ["Membrane optomechanics, improved", "48%", "—", "38 quanta"],
          ["Electro-optic, AlN on chip (Fan et al.)", "25(2)% internal", "0.59 MHz", "~3 photons"],
          ["Electro-optic, whispering-gallery (Rueda et al.)", "0.1%", "1 MHz", "—"],
        ],
        caption: "Values as quoted in Lauk et al., arXiv:1910.04821; '—' means not quoted in the passage used.",
      },
    },
    {
      h: "From a qubit to a telecom photon",
      p: [
        "Mirhosseini et al. at Caltech converted the excitation of a transmon qubit into an optical photon. Their chain has two steps: a piezoelectric interaction turns the qubit's microwave excitation into a single phonon of a nanomechanical resonator (the chosen mode at 5.159 GHz), and radiation pressure converts that phonon into a photon in an optical cavity at 1541.7 nm. They detected the emitted light with a single-photon detector over optical fibre and recorded the qubit's Rabi oscillations entirely optically.",
        "Using the qubit itself as a single-photon source, they measured 0.57 ± 0.2 added noise photons, below one, which they describe as surpassing the threshold for faithful exchange of quantum information. The total system efficiency was of order 10⁻⁵, and they outline improvements expected to raise it by orders of magnitude.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How big is the energy gap, and why the optical side is quiet",
      setup: "Take Mirhosseini et al.'s mechanical/microwave frequency 5.159 GHz and optical wavelength 1541.7 nm. Compute the optical frequency, the photon-energy ratio, and the thermal occupation of each mode at 10 mK, 50 mK, 4 K and 300 K.",
      steps: [
        "f_opt = c/λ = 194.5 THz. Ratio f_opt/f_mw = 3.77 × 10⁴.",
        "Photon energies: 3.42 × 10⁻²⁴ J (microwave) vs 1.29 × 10⁻¹⁹ J (optical).",
        "Microwave occupation: 1.8 × 10⁻¹¹ at 10 mK; 0.0071 at 50 mK; 15.7 at 4 K; 1,211 at 300 K.",
        "Optical occupation at 300 K: 3 × 10⁻¹⁴.",
      ],
      result: "An optical photon carries about 38,000 times the energy of the microwave photon, and an optical mode at room temperature is quieter than a microwave mode at 10 mK. That contrast is the whole reason to transduce. QuantumAtlas calculation.",
    },
    {
      title: "Why cooperativities must be matched",
      setup: "Evaluate ζ = 4C₁C₂/(1 + C₁ + C₂)² for (C₁, C₂) = (1, 1), (10, 10), (100, 100), (10, 0.1) and (0.1, 0.1).",
      steps: [
        "(1, 1): 4/9 = 0.444.",
        "(10, 10): 400/441 = 0.907.",
        "(100, 100): 0.990.",
        "(10, 0.1): 4/123.2 = 0.032.",
        "(0.1, 0.1): 0.028.",
      ],
      result: "Large, balanced cooperativities approach unit efficiency; a strong microwave side cannot compensate for a weak optical side, and the mismatched case is barely better than both being weak. QuantumAtlas calculation using Lauk et al.'s formula; cooperativity values are illustrative.",
    },
    {
      title: "Why efficiency matters for entangling two fridges",
      setup: "Two superconducting qubits in separate refrigerators are to be entangled by detecting one transduced photon from each (two-photon heralding, success ∝ η²/2). Attempts run at 100 kHz (illustrative). Compare η = 10⁻⁵, 10⁻² and 0.5.",
      steps: [
        "η = 10⁻⁵: single-photon detections 1 per second; two-photon heralds 5 × 10⁻⁶ per second (one every ~2 days).",
        "η = 10⁻²: 1,000 detections/s; 5 heralds/s.",
        "η = 0.5: 50,000 detections/s; 12,500 heralds/s.",
      ],
      result: "A 10⁻⁵ efficiency is enough to demonstrate quantum-level conversion but far too low for a two-node link based on two-photon interference. Detector efficiency and fibre loss would lower these rates further. Illustrative attempt rate and protocol; QuantumAtlas calculation.",
    },
  ],
  practice: [
    { q: "Why is direct coupling between a microwave and an optical photon impractical?", a: "Their frequencies differ by more than four orders of magnitude, so any direct interaction is far off resonance; a mediator and a pump are needed." },
    { q: "Compute ζ for C₁ = C₂ = 3.", a: "4 × 9 / 49 = 0.735." },
    { q: "What did Mirhosseini et al. use as the intermediate between qubit and light?", a: "A nanomechanical resonator: piezoelectric coupling to the qubit, radiation-pressure coupling to the optical cavity." },
    { q: "Why did Mirhosseini et al. emphasise added noise below one photon?", a: "Fewer than one added noise photon per converted photon is the threshold they cite for faithful exchange of quantum information." },
    { q: "Name three figures of merit for a transducer that Lauk et al. discuss.", a: "Conversion efficiency, added noise, conversion bandwidth (and, for entanglement, photon indistinguishability)." },
  ],
  tryIt: [
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Modular Quantum Computer (dictionary)", href: "/dictionary/modular-quantum-computer" },
    { label: "Cryogenic Wiring (dictionary)", href: "/dictionary/cryogenic-wiring" },
  ],
  sources: [
    { label: "N. Lauk et al., “Perspectives on quantum transduction”, arXiv:1910.04821", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the beam-splitter Hamiltonian, the efficiency formula and bandwidth, the optomechanical (10%/1,700 and 48%/38) and electro-optic (25%, 0.59 MHz, ~3 photons; 0.1%, 1 MHz) results it quotes, and the discussion of metrics.", href: "https://arxiv.org/abs/1910.04821" },
    { label: "M. Mirhosseini, A. Sipahigil, M. Kalaee, O. Painter, “Quantum transduction of optical photons from a superconducting qubit”, arXiv:2004.04838", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the qubit–phonon–photon chain, the 5.159 GHz mode, the 1541.7 nm cavity, 0.57 ± 0.2 added noise photons, the ~10⁻⁵ total efficiency and the optical-absorption heating trade-off.", href: "https://arxiv.org/abs/2004.04838" },
    { label: "QuantumAtlas calculation", note: "Photon energies, thermal occupations, efficiency values and heralding rates computed with NumPy on 9 December 2026. Cooperativities, the 100 kHz attempt rate and the two-photon protocol are illustrative." },
  ],
};
