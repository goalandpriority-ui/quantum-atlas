import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const squeezedState: DictionaryTerm = {
  slug: "squeezed-state",
  term: "Squeezed State",
  shortDefinition: "A state of light or of an oscillator whose noise in one quadrature is below the vacuum level, paid for by extra noise in the other; it is used to beat the shot-noise limit in sensing and is the raw resource of continuous-variable quantum computing.",
  category: "Core Principles",
  definition: "The uncertainty principle fixes a minimum for the product of position and momentum spreads, but not how that product is shared. A squeezed state puts less noise in one quadrature and more in the other. If you measure only the quiet quadrature, you see less than vacuum noise. Gravitational-wave detectors inject squeezed light to reduce quantum noise; continuous-variable quantum computers and Gaussian boson sampling use squeezed modes as their basic input; and GKP codes need strong squeezing to work. Squeezing is usually quoted in decibels below vacuum noise. Losses quickly erode it, because every lost photon is replaced by vacuum noise.",
  technicalDefinition: "The squeeze operator S(r) = exp[r(a² − a†²)/2] acting on the vacuum gives the squeezed vacuum, with quadrature variances V_x = ½e^{−2r} and V_p = ½e^{2r} (vacuum variance ½, ħ = 1). Squeezing in dB is −10 log₁₀(e^{−2r}). The mean photon number is sinh²r. The squeezed vacuum contains only even photon numbers: P(2m) = (2m)! tanh^{2m} r / (2^{2m} (m!)² cosh r). Under loss with transmission η, V → ηV + (1 − η)/2, so the squeezing cannot exceed −10 log₁₀(1 − η) dB however strong the source. Two-mode squeezed vacuum, produced by S₂(r) = exp[r(ab − a†b†)], is an entangled state of two modes (the continuous-variable EPR state).",
  analogy: "Picture a round blob of jelly representing quantum noise. You cannot shrink the blob's area, but you can press it into a thin oval. Along the thin direction it is narrower than the original circle; along the long direction it is wider. Measure along the thin direction and you see less noise than you started with.",
  useCases: [
    "Gravitational-wave detection (squeezed-light injection)",
    "Continuous-variable cluster states and measurement-based quantum computing",
    "Gaussian boson sampling",
    "Preparing GKP and other bosonic code states",
  ],
  relatedTerms: [
    { slug: "coherent-state", term: "Coherent State" },
    { slug: "quantum-harmonic-oscillator", term: "Quantum Harmonic Oscillator" },
    { slug: "uncertainty-principle", term: "Uncertainty Principle" },
    { slug: "quantum-sensing", term: "Quantum Sensing" },
    { slug: "gkp-qubit", term: "GKP Qubit" },
    { slug: "photonic-qubit", term: "Photonic Qubit" },
  ],
  misconceptions: [
    "Squeezing does not violate the uncertainty principle. The product of the two variances is still at least the vacuum value.",
    "A squeezed vacuum is not empty. It contains on average sinh²r photons, in pairs.",
    "More squeezing at the source does not always help. With loss, the measured squeezing saturates at −10 log₁₀(1 − η) dB.",
  ],
  comparison: [
    "Squeezed versus coherent state: both are minimum-uncertainty Gaussian states; a coherent state has equal variance in all directions, a squeezed state does not.",
    "Squeezed vacuum versus Fock state: the squeezed vacuum is Gaussian and contains only even photon numbers; a Fock state has a single exact photon number and a non-Gaussian Wigner function.",
    "Single-mode versus two-mode squeezing: single-mode squeezing reduces noise in one quadrature of one mode; two-mode squeezing correlates two modes so that x₁ − x₂ and p₁ + p₂ are quiet, which is entanglement.",
    "Optical squeezing versus spin squeezing: the same idea applied to collective spin components of many atoms, used in atomic clocks and magnetometers.",
    "Quadrature squeezing versus amplitude (number) squeezing: quadrature squeezing reduces noise in x or p; amplitude squeezing reduces photon-number fluctuations below the Poisson level, trading off phase noise instead.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Variances (vacuum = ½)", value: "V_x = ½e^{−2r}, V_p = ½e^{2r}" },
    { label: "In dB", value: "−10 log₁₀(e^{−2r}) = 8.69 r" },
    { label: "Mean photon number", value: "sinh² r" },
    { label: "Loss limit", value: "Squeezing ≤ −10 log₁₀(1 − η) dB" },
  ],
  article: [
    {
      h: "Decibels, r and photons",
      p: [
        "Experimentalists quote squeezing in decibels: the ratio of the quiet quadrature's variance to vacuum, on a log scale. 3 dB means half the vacuum noise; 6 dB a quarter; 10 dB a tenth. The squeezing parameter r is related by dB = 8.69 r. The cost in photons grows quickly: 6 dB needs r = 0.69 and sinh²r = 0.56 photons on average; 15 dB needs r = 1.73 and about 7.4 photons. The anti-squeezed quadrature grows by the same factor.",
        "Squeezed light is made by nonlinear optics: a strong pump in a crystal (parametric down-conversion) creates photons in pairs, and pairs are exactly what the squeeze operator a² − a†² describes. In superconducting circuits, Josephson parametric amplifiers play the same role for microwaves.",
      ],
      formula: [
        "S(r) = exp[r(a² − a†²)/2]",
        "V_x = ½e^{−2r},   V_p = ½e^{2r}",
        "dB = 10 log₁₀(e^{2r}) ≈ 8.69 r",
        "With loss:  V → ηV + (1 − η)·½",
      ],
    },
    {
      h: "Loss eats squeezing",
      table: {
        head: ["Source squeezing", "Transmission η", "Measured squeezing"],
        rows: [
          ["6 dB", "1.0", "6.0 dB"],
          ["6 dB", "0.9", "4.9 dB"],
          ["6 dB", "0.7", "3.2 dB"],
          ["15 dB", "0.9", "8.9 dB"],
          ["15 dB", "0.97", "12.2 dB"],
        ],
        caption: "V_measured = η × 10^(−dB/10) + (1 − η), in vacuum units.",
      },
    },
  ],
  workedExamples: [
    {
      title: "What 6 dB of squeezing means",
      setup: "A squeezed vacuum shows 6 dB of noise reduction. Find the variance factor, r, the anti-squeezing and the mean photon number.",
      steps: [
        "Variance factor: 10^{−0.6} = 0.251 of vacuum",
        "r = −ln(0.251)/2 = 0.691",
        "Anti-squeezed quadrature: e^{2r} = 3.98, i.e. +6 dB",
        "Mean photon number: sinh²(0.691) = 0.558",
      ],
      result: "Halving the noise amplitude (a quarter of the variance) takes about half a photon on average. Pure squeezed states keep the product of variances at the vacuum value; real states usually have more anti-squeezing than this ideal.",
    },
    {
      title: "Only even photon numbers",
      setup: "Using r = 0.691 from the previous example, find the probabilities of 0, 2 and 4 photons.",
      steps: [
        "P(0) = 1/cosh r = 0.801",
        "P(2) = ½ tanh²r / cosh r = 0.143",
        "P(4) = (3/8) tanh⁴r / cosh r = 0.039",
        "P(1) = P(3) = 0: photons are created in pairs",
      ],
      result: "A photon counter on squeezed vacuum never clicks with an odd number, in the ideal case. This pairing is the signature used in Gaussian boson sampling and in heralded state preparation.",
    },
    {
      title: "How loss caps squeezing",
      setup: "A source makes 15 dB of squeezing. The detection path has 10% loss, or 3% loss. What is measured?",
      steps: [
        "15 dB → variance factor 0.0316",
        "η = 0.9: 0.9 × 0.0316 + 0.1 = 0.128 → 8.9 dB",
        "η = 0.97: 0.97 × 0.0316 + 0.03 = 0.061 → 12.2 dB",
        "Upper limit with η = 0.9, infinite source squeezing: −10 log₁₀(0.1) = 10 dB",
      ],
      result: "Ten percent loss throws away 6 dB of a 15 dB source. Strongly squeezed light is valuable only if every optical element, including the detector, is extremely efficient, which is the main engineering challenge in photonic continuous-variable quantum computing.",
    },
    {
      title: "Squeezing in an interferometer",
      setup: "An interferometer uses N = 10⁶ photons. With squeezed vacuum in the unused port, the phase uncertainty becomes e^{−r}/√N. Compare r = 0 and r = 0.691 (6 dB).",
      steps: [
        "r = 0: Δφ = 1/√10⁶ = 1.0 × 10⁻³ rad (shot-noise limit)",
        "r = 0.691: Δφ = e^{−0.691} × 10⁻³ = 5.0 × 10⁻⁴ rad",
        "Same improvement without squeezing would need 4 times as many photons",
      ],
      result: "6 dB of squeezing is worth a factor of 4 in optical power. For detectors limited by how much laser power the mirrors can take, this is the practical reason to use squeezed light.",
    },
    {
      "title": "Two-mode squeezing as entanglement",
      "setup": "A two-mode squeezed vacuum with r = 0.5. Find the variance of (x₁ − x₂)/√2 relative to vacuum, the noise of each mode on its own, and the mean photon number per mode.",
      "steps": [
        "Var[(x₁ − x₂)/√2] = e^{−2r} × vacuum = 0.368 × vacuum, i.e. 4.3 dB below",
        "Each mode alone: variance cosh 2r = 1.54 × vacuum, i.e. a thermal-looking state",
        "Mean photons per mode: sinh² 0.5 = 0.27"
      ],
      "result": "Each mode alone looks like noisy thermal light, but the difference of the two is quieter than vacuum. No pair of independent states can do that, so it certifies entanglement. Two-mode squeezed light is the continuous-variable analogue of a Bell pair and the input of CV teleportation."
    },
  ],
  practice: [
    { q: "Variance factor for 3 dB squeezing?", a: "About 0.5 of vacuum." },
    { q: "Can a squeezed vacuum contain exactly 3 photons?", a: "Not in the ideal single-mode case; only even numbers." },
    { q: "Maximum measurable squeezing with 20% loss?", a: "−10 log₁₀(0.2) ≈ 7 dB." },
    { q: "Relationship between dB and r?", a: "dB ≈ 8.69 r." },
    { q: "What does two-mode squeezing create?", a: "Entanglement between two modes (EPR correlations)." },
    { q: "Mean photon number of squeezed vacuum with r = 1?", a: "sinh²1 ≈ 1.38." },
    {"q": "Each mode of a two-mode squeezed vacuum, viewed alone, looks like what?", "a": "A thermal state."},
  ],
  tryIt: [
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
    { label: "Dictionary: GKP qubit", href: "/dictionary/gkp-qubit" },
    { label: "Dictionary: EPR paradox", href: "/dictionary/epr-paradox" },
  ],
  sources: [
    { label: "U. L. Andersen, T. Gehring, C. Marquardt and G. Leuchs, “30 years of squeezed light generation”, arXiv:1511.03250 (DOI 10.1088/0031-8949/91/5/053001)", note: "Opened 13 Dec 2026. Review of the main experimental platforms for quadrature-squeezed light, from the first experiment in 1985 to application-oriented setups.", href: "https://arxiv.org/abs/1511.03250" },
    { label: "H. Vahlbruch, M. Mehmet, K. Danzmann and R. Schnabel, “Detection of 15 dB squeezed states of light and their application for the absolute calibration of photoelectric quantum efficiency”, arXiv:2411.07379 (Physical Review Letters, DOI 10.1103/PhysRevLett.117.110801)", note: "Opened 13 Dec 2026. Reports direct measurement of 15 dB squeezed vacuum at 1064 nm and uses it to calibrate a photodiode's quantum efficiency at 99.5%.", href: "https://arxiv.org/abs/2411.07379" },
    { label: "The LIGO Scientific Collaboration, “A gravitational wave observatory operating beyond the quantum shot-noise limit: Squeezed light in application”, arXiv:1109.2295 (DOI 10.1038/nphys2083)", note: "Opened 13 Dec 2026. Squeezed light was injected into the GEO600 detector, which then ran at its best sensitivity so far, showing squeezed light as a working tool for gravitational-wave astronomy.", href: "https://arxiv.org/abs/1109.2295" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
