import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const josephsonParametricAmplifier: DictionaryTerm = {
  slug: "josephson-parametric-amplifier",
  term: "Josephson Parametric Amplifier (JPA)",
  shortDefinition: "A microwave amplifier built from Josephson junctions and pumped by a strong tone, which boosts the tiny readout signal of a superconducting qubit while adding almost no noise beyond the minimum quantum mechanics allows. Travelling-wave versions (TWPAs) give broad bandwidth for reading many qubits at once.",
  category: "Hardware & Errors",
  definition: "A qubit's readout signal leaves the chip as a microwave pulse carrying only a few photons' worth of energy. Every amplifier adds noise, and the first amplifier in the chain matters most, because its noise is amplified by everything after it. Conventional cryogenic transistor amplifiers add considerably more noise than the quantum limit, which forces longer averaging. A Josephson parametric amplifier works differently. Its gain comes from a strong pump tone that periodically modulates the nonlinear inductance of Josephson junctions; energy from the pump is transferred into the weak signal. Because the junctions are superconducting and nearly lossless, the added noise can approach the quantum limit: half a photon for an amplifier that treats both quadratures of the signal equally, and potentially less in one quadrature for a phase-sensitive amplifier that boosts one quadrature and squeezes the other. Placing such an amplifier first in the readout chain makes single-shot readout fast enough for error correction. Resonant JPAs have a limited bandwidth because of a gain–bandwidth trade-off; travelling-wave parametric amplifiers spread the nonlinearity along a transmission line and reach gigahertz bandwidths.",
  technicalDefinition: "A parametric amplifier is a driven nonlinear system whose effective quadratic Hamiltonian couples a signal mode at ω_s to an idler at ω_i via a pump at ω_p (ω_s + ω_i = 2ω_p for four-wave mixing in a Kerr nonlinearity, or ω_s + ω_i = ω_p for three-wave mixing). In phase-preserving (non-degenerate) operation, a_out = √G a_in + √(G − 1) b_in†, where b_in is the idler input; with a zero-temperature idler port and G ≫ 1, the added noise is a half photon at the signal frequency, referred to the input, which preserves the commutator [a_out, a_out†] = [a_in, a_in†] (Roy and Devoret, C. R. Physique 17, 740, 2016). In phase-sensitive (degenerate) operation, G_∥G_⊥ = 1: one quadrature is amplified and the other de-amplified, so vacuum fluctuations can be squeezed below the standard quantum limit. Resonant JPAs obey a gain–bandwidth trade-off; travelling-wave designs (JTWPAs) use distributed junctions and phase matching for broadband gain.",
  analogy: "A child on a swing being pushed by a parent. The parent (the pump) pushes at just the right rhythm, and even a tiny initial wobble (the signal) grows into a large swing. Because nothing rubs or scrapes, the swing adds almost no extra jiggle of its own, only the unavoidable quantum tremor that every swing has.",
  useCases: [
    "First-stage amplification for single-shot qubit readout",
    "Multiplexed readout of many qubits through a broadband TWPA",
    "Generating squeezed microwave states",
    "Quantum-limited detection of weak microwave signals",
  ],
  relatedTerms: [
    { slug: "dispersive-readout", term: "Dispersive Readout" },
    { slug: "josephson-junction", term: "Josephson Junction" },
    { slug: "squid", term: "SQUID" },
    { slug: "squeezed-state", term: "Squeezed State" },
    { slug: "readout-resonator", term: "Readout Resonator" },
    { slug: "dilution-refrigerator", term: "Dilution Refrigerator" },
  ],
  misconceptions: [
    "A quantum-limited amplifier is not noiseless. A phase-preserving amplifier must add at least half a photon of noise, referred to the input.",
    "Gain alone is not the goal. What matters is the system noise after the whole chain; enough gain in the first stage makes the later stages' noise irrelevant.",
    "More pump power is not always better. Too much and the amplifier saturates or becomes unstable, compressing large signals.",
    "A JPA is not a qubit. It uses the same junctions but is operated as a driven, open, nearly linear system.",
  ],
  comparison: [
    "Resonant JPA: high gain over a narrow band (gain–bandwidth trade-off); simple, compact.",
    "Travelling-wave parametric amplifier (TWPA): gain over gigahertz bandwidths, higher saturation power; more complex fabrication and phase matching.",
    "Phase-preserving versus phase-sensitive: half a photon of added noise in both quadratures versus amplification of one quadrature with possible squeezing of the other.",
    "JPA versus HEMT: the HEMT transistor amplifier adds considerably more noise; in the readout chain Krantz et al. describe, the signal is amplified first by a parametric amplifier and then by a low-noise HEMT.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Minimum added noise, phase-preserving", value: "Half a photon (referred to input, G ≫ 1)" },
    { label: "Castellanos-Beltran et al. 2008", value: "Tunable over 4–8 GHz; squeezes quantum fluctuations by 10 dB" },
    { label: "O'Brien et al. 2014 (TWPA)", value: "20 dB gain, 3 GHz instantaneous bandwidth, −98 dBm saturation" },
    { label: "Half-photon noise temperature at 6 GHz", value: "hf/2k ≈ 0.144 K" },
    { label: "Phase-sensitive gains", value: "G_∥ G_⊥ = 1" },
  ],
  article: [
    {
      h: "Where the half photon comes from",
      p: [
        "Roy and Devoret's introduction to Josephson parametric amplification explains the quantum limit through the amplifier's input–output relation. In phase-preserving mode the output contains the amplified signal plus a contribution from the idler port, a_out = √G a_in + √(G − 1) b_in†. Even if the idler port is cold, its vacuum fluctuations enter, and in the high-gain limit they amount to half a photon at the signal frequency, referred to the input. The authors present this as the price of preserving the commutation relation, and equivalently as a consequence of the uncertainty principle: an amplifier that processes both non-commuting quadratures equally cannot reveal both precisely.",
        "In phase-sensitive mode, the scattering matrix forces G_∥G_⊥ = 1, so one quadrature is amplified and the other de-amplified. Fed with vacuum, the device squeezes one quadrature below the standard quantum limit. Castellanos-Beltran et al. demonstrated this in 2008 with a tunable Josephson metamaterial operating between 4 and 8 GHz, which amplified quantum noise above the added noise of commercial amplifiers and squeezed quantum fluctuations by 10 dB.",
      ],
      formula: [
        "a_out = √G a_in + √(G − 1) b_in†",
        "Added noise (G ≫ 1, cold idler) = ½ photon",
        "Noise temperature of n photons: T = n hf / k",
      ],
    },
    {
      h: "Why the first amplifier dominates",
      p: [
        "In a chain of amplifiers, each stage's added noise is divided by the gain before it when referred to the input. The table assumes a JPA at the quantum limit (0.5 photon) followed by a transistor amplifier with an illustrative noise temperature of 4 K, which at 6 GHz is 13.9 photons. With no JPA gain, the system noise is about 14.4 photons. With 20 dB of JPA gain it is 0.64 photons, and with 30 dB, 0.51. The time needed to reach a given SNR scales with the system noise, so the 20 dB JPA makes the same measurement about 22 times faster.",
      ],
      table: {
        head: ["JPA gain", "Second-stage noise referred to input (photons)", "System noise (photons)", "Speed-up versus no JPA"],
        rows: [
          ["0 dB (no JPA)", "13.9", "14.4", "1×"],
          ["10 dB", "1.39", "1.89", "7.6×"],
          ["20 dB", "0.139", "0.639", "22.5×"],
          ["30 dB", "0.0139", "0.514", "28.0×"],
        ],
        caption: "Computed for this page with NumPy using CODATA 2022 exact h and k at 6 GHz. The 4 K second-stage noise temperature is illustrative, not a quoted specification.",
      },
    },
    {
      h: "Bandwidth: from resonant JPAs to TWPAs",
      p: [
        "A resonant JPA stores the signal in a resonator while it is amplified, so high gain comes with a narrow band. Roy and Devoret list the gain–bandwidth compromise and instability near the onset of parametric oscillation among the limitations that newer designs try to avoid. That matters for readout, where many resonators at different frequencies share one output line.",
        "Travelling-wave amplifiers avoid the resonator: the signal and pump travel together along a transmission line loaded with many junctions, and gain builds up along the line. The challenge is phase matching, because the nonlinearity shifts the pump's phase velocity. O'Brien, Macklin, Siddiqi and Zhang introduced 'resonant phase matching', adding subwavelength resonant inclusions to the line, and reported simultaneous 20 dB gain, 3 GHz instantaneous bandwidth and −98 dBm saturation power, which they describe as suited to multiplexed readout. Esposito et al.'s 2021 perspective reviews the families of parametric amplifiers, TWPA achievements and open challenges, and new directions such as multimode entanglement and single-photon detection.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "The quantum limit as a temperature",
      setup: "What noise temperature corresponds to half a photon at 6 GHz? Compare a 4 K-equivalent amplifier.",
      steps: [
        "T = hf/(2k) = 6.626 × 10⁻³⁴ × 6 × 10⁹ / (2 × 1.381 × 10⁻²³) = 0.144 K",
        "4 K amplifier: kT/hf = 1.381 × 10⁻²³ × 4 / (6.626 × 10⁻³⁴ × 6 × 10⁹) = 13.9 photons",
      ],
      result: "A quantum-limited amplifier at 6 GHz is equivalent to a 144 mK noise source, about 28 times quieter than a 4 K-equivalent amplifier.",
    },
    {
      title: "How many qubits can one TWPA serve?",
      setup: "O'Brien et al. report a saturation power of −98 dBm. Each readout resonator emits about n̄κ photons per second; take n̄ = 2.5 and κ/2π = 5 MHz at 6 GHz (illustrative). How many such signals fit below saturation?",
      steps: [
        "−98 dBm = 10^(−9.8) mW = 1.58 × 10⁻¹³ W",
        "Photon rate at saturation: 1.58 × 10⁻¹³ / (6.626 × 10⁻³⁴ × 6 × 10⁹) = 4.0 × 10¹⁰ s⁻¹",
        "Per resonator: 2.5 × 2π × 5 × 10⁶ = 7.9 × 10⁷ s⁻¹",
        "Ratio ≈ 500",
      ],
      result: "Several hundred simultaneous readout signals before reaching the quoted saturation point, ignoring the margin real designs keep below compression. Saturation power is why TWPAs suit multiplexing better than single resonant JPAs.",
    },
    {
      title: "Squeezing in numbers",
      setup: "Castellanos-Beltran et al. squeeze quantum fluctuations by 10 dB. What is the variance of the squeezed quadrature relative to vacuum, and of the other quadrature for an ideal phase-sensitive amplifier with G_∥G_⊥ = 1?",
      steps: [
        "10 dB = factor 10 in power (variance)",
        "Squeezed quadrature: 0.1 × vacuum variance",
        "Ideal anti-squeezed quadrature: 10 × vacuum variance",
      ],
      result: "The product stays at the vacuum level, as the uncertainty principle requires. Losses in real devices raise the squeezed variance above this ideal.",
    },
    {
      title: "Gain in decibels",
      setup: "The TWPA reports 20 dB gain. By how much does it multiply power and amplitude?",
      steps: [
        "Power: 10^(20/10) = 100",
        "Amplitude: √100 = 10",
      ],
      result: "A hundredfold power gain at the first stage already reduces a 13.9-photon second stage to 0.14 photons at the input, which is why 20 dB of first-stage gain already makes the later stages nearly irrelevant.",
    },
  ],
  practice: [
    { q: "What is the minimum added noise of a phase-preserving amplifier at high gain?", a: "Half a photon at the signal frequency, referred to the input." },
    { q: "What relation do the two quadrature gains of a phase-sensitive amplifier satisfy?", a: "G_∥G_⊥ = 1." },
    { q: "With 20 dB of first-stage gain and a 13.9-photon second stage, what is the second stage's contribution referred to the input?", a: "0.139 photons." },
    { q: "What gain, bandwidth and saturation power did O'Brien et al. report?", a: "20 dB, 3 GHz instantaneous bandwidth and −98 dBm." },
    { q: "What limits the bandwidth of a resonant JPA?", a: "The gain–bandwidth trade-off of a resonant amplifier." },
    { q: "Why is a JPA placed first in the readout chain?", a: "The first stage's noise is not divided by any gain, while later stages' noise is divided by the first stage's gain." },
    { q: "How much did Castellanos-Beltran et al. squeeze quantum fluctuations?", a: "By 10 dB." },
  ],
  tryIt: [
    { label: "Dispersive Readout", href: "/dictionary/dispersive-readout" },
    { label: "Squeezed State", href: "/dictionary/squeezed-state" },
  ],
  sources: [
    { label: "A. Roy and M. Devoret, “Introduction to quantum-limited parametric amplification of quantum signals with Josephson circuits”, C. R. Physique 17, 740 (2016)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the input–output relations, the half-photon limit and G_∥G_⊥ = 1.", href: "https://arxiv.org/abs/1605.00539" },
    { label: "M. A. Castellanos-Beltran, K. D. Irwin, G. C. Hilton, L. R. Vale and K. W. Lehnert, “Amplification and squeezing of quantum noise with a tunable Josephson metamaterial”, Nature Physics 4, 929 (2008)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/0806.0659" },
    { label: "K. O'Brien, C. Macklin, I. Siddiqi and X. Zhang, “Resonantly phase-matched Josephson junction traveling wave parametric amplifier”, Phys. Rev. Lett. 113, 157001 (2014)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1406.2346" },
    { label: "M. Esposito, A. Ranadive, L. Planat and N. Roch, “Perspective on traveling wave microwave parametric amplifiers”, Appl. Phys. Lett. 119, 120501 (2021)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2107.13033" },
    { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits”, Appl. Phys. Rev. 6, 021318 (2019)", note: "arXiv abstract page and PDF opened 9 December 2026. Readout chain with a parametric amplifier followed by a HEMT.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "CODATA 2022 (Mohr, Newell, Taylor, Tiesinga)", note: "arXiv abstract page and PDF opened 9 December 2026. Exact h and k.", href: "https://arxiv.org/abs/2409.03787" },
    { label: "QuantumAtlas calculation", note: "Noise-chain and photon-rate estimates with NumPy, illustrative parameters, 9 December 2026." },
  ],
};
