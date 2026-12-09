import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumFrequencyConversion: DictionaryTerm = {
  slug: "quantum-frequency-conversion",
  term: "Quantum Frequency Conversion",
  shortDefinition: "Changing the colour (wavelength) of a single photon while keeping its quantum state, using a strong pump laser in a nonlinear crystal. It lets atoms, ions and quantum dots that emit visible or near-infrared light talk over telecom fibre. Van Leent et al. used it to convert 780 nm photons from rubidium atoms to 1517 nm and entangle two atoms over 33 km of fibre.",
  category: "Cryptography & Communication",
  definition: "Many of the best quantum memories and single-photon emitters work at wavelengths that fibre absorbs strongly. Rubidium atoms emit at 780 nm; van Leent et al. note that such photons lose a factor of 10 in intensity after only 2.5 km of fibre, while in the telecom S band the same factor takes about 50 km. Quantum frequency conversion (QFC) bridges this gap. A single photon and a bright pump laser are sent together into a nonlinear optical crystal, usually a periodically poled lithium niobate (PPLN) waveguide. The crystal mediates difference-frequency generation: the photon's energy minus a pump photon's energy gives a new photon at the target wavelength. Because the pump is a strong classical field, the process acts on the single photon like a beam splitter between two colours, with no measurement and no added information. Polarisation, timing, coherence and entanglement can all survive. The two practical problems are efficiency, since some photons are lost in coupling and filtering, and noise, since the strong pump creates stray photons by Raman scattering that land near the converted wavelength.",
  technicalDefinition: "For a strong pump at angular frequency ω_p, a signal mode ω_s and a converted mode ω_c = ω_s − ω_p, Ikuta et al. (arXiv:1106.1758) write the interaction as H = iħ(ξ* a_c† a_s − ξ a_s† a_c), where ξ is proportional to the pump amplitude. The output modes are a_c,out = e^{−iφ} sin(|ξ|τ) a_s + cos(|ξ|τ) a_c and a_s,out = cos(|ξ|τ) a_s − e^{iφ} sin(|ξ|τ) a_c: a beam splitter in frequency with transmittance cos²(|ξ|τ). Complete conversion requires |ξ|τ = π/2. Energy conservation fixes the wavelengths: 1/λ_in − 1/λ_p = 1/λ_out. In a waveguide the conversion efficiency follows η_QFC(P_p) ∝ sin²(√(η_nor P_p) L), with η_nor the normalised efficiency and L the waveguide length (Zaske et al., arXiv:1204.6253). Because the pump is far stronger than the signal, anti-Stokes Raman scattering of the pump adds background photons; choosing a pump at longer wavelength than the output, and narrow filtering, reduces it.",
  analogy: "A currency exchange booth that changes one rupee coin into one euro coin without looking at which side was facing up. The booth takes a cut (some coins are lost), and occasionally a stray coin falls out of the booth by itself (noise), but the coins that come through keep whatever face they had.",
  useCases: [
    "Converting photons from atom, ion and quantum-dot memories to telecom wavelengths for long fibre links",
    "Keeping photons from separate nodes at identical frequencies for a Bell-state measurement; van Leent et al. distribute the pump light over the fibre network for this",
    "Up-conversion of telecom photons to visible light where silicon detectors are efficient",
    "Connecting quantum network nodes over existing telecom fibre, as in the 33 km atom–atom link of van Leent et al.",
  ],
  relatedTerms: [
    { slug: "entanglement-distribution", term: "Entanglement Distribution" },
    { slug: "heralded-entanglement", term: "Heralded Entanglement" },
    { slug: "quantum-memory", term: "Quantum Memory" },
    { slug: "single-photon-source", term: "Single-Photon Source" },
    { slug: "beam-splitter", term: "Beam Splitter" },
    { slug: "quantum-repeater", term: "Quantum Repeater" },
    { slug: "quantum-internet", term: "Quantum Internet" },
  ],
  misconceptions: [
    "Frequency conversion is not detection and re-emission. Measuring a photon and sending a new one would destroy its quantum state; QFC is a coherent process that never learns the photon's state, which is why entanglement survives.",
    "It does not amplify the photon. One input photon gives at most one output photon; the extra or missing energy goes to or comes from the pump field.",
    "High conversion efficiency is not enough. Raman photons from the pump land in the same band as the converted photon; Ikuta et al. found the fidelity of their converted entangled pairs was 0.75, rising to 0.95 when about 0.2 Hz of background was subtracted.",
    "Polarisation qubits need a converter designed for them. Van Leent et al. describe their devices specifically as polarisation-preserving, with the PPLN waveguide placed inside a Sagnac interferometer.",
  ],
  comparison: [
    "QFC vs staying at the native wavelength: Zaske et al. note that the most efficient quantum memories operate around 800 nm, while long-haul networks need telecom photons; QFC lets the two meet at the cost of conversion loss and noise.",
    "Down-conversion vs up-conversion: down-conversion moves visible photons into the telecom band for transmission; up-conversion moves telecom photons to visible for detection or for interfacing with visible memories. Zaske et al. note that most early QFC experiments were up-conversion.",
    "χ(2) waveguides vs atomic four-wave mixing: Ikuta et al. contrast PPLN-based difference-frequency generation, which works over wide bandwidths at many wavelengths, with conversion in dense atomic clouds, which is limited to wavelengths near atomic resonances.",
    "Internal vs overall efficiency: Zaske et al. report an internal efficiency of at least 0.64 inside the waveguide but η_QFC ≈ 0.32 overall, once coupling and filtering losses are counted. Quoted efficiencies are only comparable when they count the same losses.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Energy rule", value: "1/λ_in − 1/λ_pump = 1/λ_out (difference-frequency generation)" },
    { label: "Quantum dot to O band", value: "711 nm → 1,313 nm, pump 1,550 nm, η_QFC ≈ 0.32, SNR > 20:1 (Zaske et al. 2012)" },
    { label: "Entanglement survives", value: "780 nm → 1,522 nm, fidelity 0.75 ± 0.06 (0.95 after background subtraction) (Ikuta et al. 2011)" },
    { label: "Rb atoms over telecom fibre", value: "780 nm → 1,517 nm, pump 1,607 nm, 57% external efficiency, up to 33 km (van Leent et al. 2021)" },
    { label: "Fibre loss quoted", value: "780 nm: ×0.1 after 2.5 km; telecom S band: ×0.1 after about 50 km (van Leent et al.)" },
  ],
  article: [
    {
      h: "A beam splitter between two colours",
      p: [
        "The cleanest way to see QFC is the model Ikuta et al. write down. A strong pump turns a weak three-wave interaction into a linear coupling between two modes, the input colour and the output colour. The coupling strength ξ is set by the pump amplitude and the crystal. After a time τ in the crystal, the input photon has been transferred to the new colour with probability sin²(|ξ|τ), and stays with probability cos²(|ξ|τ).",
        "This is mathematically identical to a beam splitter, with colour playing the role of path. Like a beam splitter, it is unitary: it adds no information and makes no measurement. A photon in a superposition of polarisations, or entangled with an atom, keeps that structure if both polarisations are converted equally. At |ξ|τ = π/2 all photons are converted, in the ideal case.",
        "In a waveguide, the pump power plays the role of time. Zaske et al. fit their data with η_QFC ∝ sin²(√(η_nor P_p) L), using η_nor = 115 %/(W cm²) and L = 4 cm. By our calculation that curve peaks at P_p ≈ 134 mW; the paper reports the maximum at 150 mW. Beyond the peak, more pump power reduces the efficiency, as photons are converted back.",
      ],
      formula: [
        "1/λ_in − 1/λ_p = 1/λ_out",
        "a_c,out = e^{−iφ} sin(|ξ|τ) a_s + cos(|ξ|τ) a_c",
        "η_QFC(P_p) ∝ sin²(√(η_nor P_p) · L)",
      ],
    },
    {
      h: "What the experiments show",
      p: [
        "Ikuta et al. (2011) converted 780 nm photons to 1522 nm with a 1600 nm pump in a PPLN waveguide. With classical pulses they reached a maximum internal conversion efficiency of about 0.62 at 700 mW pump power and about 0.39 overall, into fibre. They then converted one photon of a polarisation-entangled pair whose initial fidelity was 0.95 ± 0.01. After conversion the fidelity was 0.75 ± 0.06, above the 1/√2 ≈ 0.707 that implies a CHSH violation, and 0.95 when background noise of about 0.2 Hz per basis was subtracted. The authors conclude the loss of fidelity came mainly from noise generated in the PPLN.",
        "Zaske et al. (2012) converted single photons from an InP/GaInP quantum dot, at 711 nm, to 1,313 nm with a 1,550 nm pump. They report η_QFC ≈ 0.32 with signal-to-noise ratio above 20:1. The photon coherence time was 42 ± 17 ps before and 49 ± 13 ps after conversion, and the second-order correlation g⁽²⁾(0) was 0.39 before and 0.24 after: still clearly single photons. They chose a pump at longer wavelength than the output to minimise Raman noise.",
        "Van Leent et al. (2021) put QFC into a working network link. Each rubidium atom emits a 780 nm photon whose polarisation is entangled with the atom's spin. Polarisation-preserving converters mix it with a 1,607 nm pump to make 1,517 nm, with 57% external efficiency, and narrow filtering, including a 27 MHz filter cavity, suppresses Raman background. The photons travel up to 16.5 km each to a middle station, where a Bell-state measurement swaps the entanglement onto the atoms.",
      ],
      table: {
        head: ["Experiment", "Input → output", "Pump", "Efficiency reported", "Quantum property checked"],
        rows: [
          ["Ikuta et al. 2011", "780 → 1522 nm", "1600 nm", "≈ 0.39 overall", "Polarisation entanglement, F = 0.75"],
          ["Zaske et al. 2012", "711 → 1,313 nm", "1,550 nm", "≈ 0.32", "Coherence time, antibunching"],
          ["van Leent et al. 2021", "780 → 1,517 nm", "1,607 nm", "57% external", "Atom–atom entanglement over 33 km"],
        ],
        caption: "Values as reported in each paper (arXiv:1106.1758, arXiv:1204.6253, arXiv:2111.15526).",
      },
    },
    {
      h: "Noise is the hard part",
      p: [
        "A watt-level pump next to a single photon is a recipe for background. Part of the pump light is Raman-scattered to other wavelengths, and some of it lands at the converted wavelength, where no filter can remove it without removing the signal too. Every Raman photon that reaches the detector can be mistaken for a converted photon.",
        "Experiments reduce this in three ways reported in the papers above: putting the pump at a longer wavelength than the output, which Zaske et al. chose to minimise Raman noise (QuantumAtlas note: the background then comes from anti-Stokes scattering, which van Leent et al. name as their background source); filtering very narrowly around the converted photon; and choosing the pump–signal pair with the least Raman background. Van Leent et al. moved from a 1600 nm–1522 nm combination to 1607 nm–1517 nm, which they report increased the signal-to-background ratio by a factor of 4 and allowed a converter in the second node too.",
        "The van Leent link shows what is still limiting. At 33 km the paper reports a repetition rate of 9.7 kHz, a success probability of 1.22 × 10⁻⁶ and one entanglement event every 208 seconds, with fidelity lower bounds falling from 0.830(10) at 6 km to 0.622(15) at 33 km.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Checking the wavelengths with energy conservation",
      setup: "QuantumAtlas calculation. Use 1/λ_out = 1/λ_in − 1/λ_p for the three experiments in the table.",
      steps: [
        "Zaske: 1/711 − 1/1550 → λ_out = 1,313.5 nm. Paper: 1,313 nm.",
        "Ikuta: 1/780 − 1/1600 → λ_out = 1,522.0 nm. Paper: 1522 nm.",
        "van Leent, with the Rb D2 line at 780.24 nm: 1/780.24 − 1/1607 → λ_out = 1,516.6 nm. Paper: 1,517 nm.",
        "Photon energies (van Leent case): 2.547 × 10⁻¹⁹ J at 780 nm minus 1.236 × 10⁻¹⁹ J at 1,607 nm = 1.311 × 10⁻¹⁹ J, which matches 1.309 × 10⁻¹⁹ J at 1,517 nm to rounding of the quoted wavelengths.",
      ],
      result: "All three reported output wavelengths follow from energy conservation. QuantumAtlas calculation.",
    },
    {
      title: "Is conversion worth 43% loss?",
      setup: "QuantumAtlas calculation using van Leent et al.'s figures: 780 nm light falls by ×10 every 2.5 km (4 dB/km); telecom light by ×10 every 50 km (0.2 dB/km); conversion efficiency 0.57. Compare transmission over one 16.5 km arm.",
      steps: [
        "Unconverted 780 nm: 4 × 16.5 = 66 dB, transmission 2.5 × 10⁻⁷.",
        "Converted: 0.57 × 10^(−0.2 × 16.5/10) = 0.57 × 0.468 = 0.267.",
        "Ratio ≈ 1.1 × 10⁶ in favour of conversion.",
        "Break-even: at 2.5 km the unconverted photon keeps 0.10 and the converted photon 0.51, so conversion already wins by a factor of 5 at that distance.",
      ],
      result: "Over 16.5 km conversion turns a hopeless link into a usable one. QuantumAtlas calculation from figures quoted in the paper.",
    },
    {
      title: "Finding the pump power for full conversion",
      setup: "Zaske et al. report η_nor = 115 %/(W cm²) = 1.15 W⁻¹ cm⁻² and L = 4 cm. Find the pump power that maximises sin²(√(η_nor P) L).",
      steps: [
        "Maximum when √(η_nor P) L = π/2.",
        "√(1.15 P) = π/8 = 0.393, so 1.15 P = 0.154 and P ≈ 0.134 W.",
        "At P = 0.1 W the factor is sin²(1.36) = 0.955; at 0.3 W it falls to 0.507.",
        "The paper reports the maximum at 150 mW, with η_QFC ≈ 0.32 overall because of coupling and filter losses outside the conversion itself.",
      ],
      result: "Peak near 134 mW by the fitted model, close to the 150 mW reported. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "A photon at 850 nm is converted with a 2,000 nm pump. What is the output wavelength?",
      a: "1/850 − 1/2000 → λ_out ≈ 1,478 nm. QuantumAtlas calculation.",
    },
    {
      q: "In the beam-splitter model, what value of |ξ|τ gives 50% conversion?",
      a: "sin²(|ξ|τ) = 0.5 at |ξ|τ = π/4.",
    },
    {
      q: "Why did Ikuta et al. see fidelity drop from 0.95 to 0.75 after conversion?",
      a: "Mainly background noise photons from the PPLN; subtracting about 0.2 Hz of background brought the fidelity back to 0.95.",
    },
    {
      q: "Why is the pump usually placed at a longer wavelength than the converted photon?",
      a: "Zaske et al. chose long-wavelength pumping to minimise Raman-scattering noise around the output wavelength.",
    },
    {
      q: "What did van Leent et al. gain by switching from a 1600 nm to a 1607 nm pump?",
      a: "A factor of 4 in signal-to-background ratio, enough to add a converter in the second node.",
    },
  ],
  tryIt: [
    { label: "Dictionary: beam splitter", href: "/dictionary/beam-splitter" },
    { label: "Dictionary: heralded entanglement", href: "/dictionary/heralded-entanglement" },
    { label: "Photonic Lab", href: "/photonic-lab" },
  ],
  sources: [
    {
      label: "Ikuta et al., Wide-band quantum interface for visible-to-telecommunication wavelength conversion, arXiv:1106.1758",
      note: "arXiv abstract page and PDF opened 9 December 2026. Beam-splitter Hamiltonian, 780 → 1522 nm with 1600 nm pump, efficiencies, entanglement fidelity 0.75 and 0.95.",
      href: "https://arxiv.org/abs/1106.1758",
    },
    {
      label: "Zaske et al., Visible-to-telecom quantum frequency conversion of light from a single quantum emitter, arXiv:1204.6253",
      note: "arXiv abstract page and PDF opened 9 December 2026. 711 → 1,313 nm, η_QFC ≈ 0.32, SNR > 20:1, coherence times, g⁽²⁾(0) values, waveguide efficiency formula.",
      href: "https://arxiv.org/abs/1204.6253",
    },
    {
      label: "van Leent et al., Entangling single atoms over 33 km telecom fibre, arXiv:2111.15526",
      note: "arXiv abstract page and PDF opened 9 December 2026. 780 → 1,517 nm, 1,607 nm pump, 57% efficiency, fibre-loss figures, factor-4 SBR gain, 33 km rates and fidelities.",
      href: "https://arxiv.org/abs/2111.15526",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Energy-conservation checks, fibre transmission comparison and pump-power optimum, computed with NumPy on 9 December 2026.",
    },
  ],
};
