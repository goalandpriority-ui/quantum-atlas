import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const shotNoise: DictionaryTerm = {
  slug: "shot-noise",
  term: "Shot Noise",
  shortDefinition: "The random fluctuation in a light measurement that comes from light arriving as discrete photons. For a laser beam, the number of photons detected in a fixed time follows Poisson statistics, so a mean of N comes with a spread of √N. It limits laser interferometers such as GEO 600 at high frequencies; squeezed light reduced it there by up to 3.5 dB.",
  category: "Applications",
  definition: "Even a perfectly stable laser does not deliver a perfectly steady stream of light. Count the photons reaching a detector in successive microseconds and the counts jump around: 98, 103, 95, 101. For laser light the counts follow a Poisson distribution, whose variance equals its mean. With a mean of 10,000 photons, the typical fluctuation is 100, or 1%. That irreducible graininess is shot noise. It matters whenever a measurement reads a small change in light intensity: an interferometer looking for a tiny phase shift, a camera imaging a faint absorber, a spectrometer measuring weak absorption. The relative noise falls as 1/√N, so more light helps, but slowly: four times the power halves the relative noise. The quantum-optics view explains where the noise comes from. The GEO 600 team describe it as caused by vacuum, or zero-point, fluctuations of the electromagnetic field entering the interferometer. If you could reduce those fluctuations in the quadrature that carries the signal, you could beat shot noise without more power. That is exactly what squeezed light does, and it is now used in gravitational-wave detectors. Light whose photon-number fluctuations are below the Poisson level is called sub-Poissonian and has no classical description.",
  technicalDefinition: "For a coherent state with mean photon number N̄, the photon-number distribution is Poissonian, Var(N) = N̄, so δN/N̄ = 1/√N̄. Splitting such light on a beam splitter gives two beams whose number difference has variance equal to the total mean, which defines the shot-noise level σ = 1 in twin-beam imaging (Brida et al., arXiv:1004.1274). In an interferometer, phase readout with coherent light gives δφ = 1/√N̄, the shot-noise limit, the optical form of the standard quantum limit. Squeezed vacuum injected into the signal output port of an interferometer operated near a dark fringe (as in GEO 600) reduces the noise in one quadrature to a variance V_sqz < 1 (in shot-noise units); optical efficiency η degrades it to ηV_sqz + (1 − η), as in the GEO 600 analysis (arXiv:1109.2295). For ideal photon-pair (twin) beams with balanced transmission η, σ = 1 − η.",
  analogy: "Rain on a tin roof. Even if the rate of rainfall is perfectly steady, the drops land at random moments, so the sound in any second varies. Heavier rain makes the variation smaller relative to the average, but never zero. Shot noise is the patter of photons.",
  useCases: [
    "Setting the high-frequency sensitivity floor of gravitational-wave interferometers",
    "Defining the reference level (σ = 1) for sub-shot-noise imaging and twin-beam experiments",
    "Calibrating photodetectors and checking whether light is classical or nonclassical",
    "Budgeting the photon number needed for a target precision in optical sensors",
  ],
  relatedTerms: [
    { slug: "standard-quantum-limit", term: "Standard Quantum Limit" },
    { slug: "squeezed-state", term: "Squeezed State" },
    { slug: "coherent-state", term: "Coherent State" },
    { slug: "quantum-imaging", term: "Quantum Imaging" },
    { slug: "heisenberg-limit", term: "Heisenberg Limit" },
    { slug: "mach-zehnder-interferometer", term: "Mach–Zehnder Interferometer" },
    { slug: "single-photon-detector", term: "Single-Photon Detector" },
  ],
  misconceptions: [
    "Shot noise is not a detector defect. It is present in the light itself; a perfect detector reveals it rather than causing it.",
    "Shot noise does not grow faster than the signal. Signal grows in proportion to power and noise as its square root, so the signal-to-noise ratio improves as √P (GEO 600 paper).",
    "Beating shot noise does not require more light. Squeezed light improves sensitivity in the shot-noise-limited band independently of circulating power, per the GEO 600 paper.",
    "Squeezing is not easily preserved. GEO 600 injected 10 dB of squeezing but observed 3.5 dB because the overall optical efficiency was 0.62.",
  ],
  comparison: [
    "Shot noise vs projection noise: both are 1/√N statistics of independent quantum events, photons arriving or atoms being projected; shot noise is the optical name.",
    "Shot noise vs radiation-pressure noise: shot noise falls in relative terms as power rises; radiation-pressure noise, the random push of photons on mirrors, rises with power. GEO 600's paper names radiation pressure as one reason power cannot rise indefinitely.",
    "Poissonian vs super- and sub-Poissonian light: thermal light fluctuates more than Poisson (excess noise E > 0 in Brida et al.'s notation); squeezed and twin-beam light can fluctuate less.",
    "Shot noise vs technical noise: laser intensity noise and electronic noise add on top; Brida et al. used about 12,000 photons per pixel so that electronic noise and stray light were negligible next to shot noise.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Statistics", value: "Poisson: variance = mean, so δN = √N̄" },
    { label: "Relative noise", value: "1/√N̄ (1% at 10,000 photons)" },
    { label: "GEO 600 with squeezing", value: "Up to 3.5 dB below shot noise above 700 Hz (arXiv:1109.2295)" },
    { label: "Loss formula", value: "Observed V = ηV_sqz + (1 − η); GEO 600: η = 0.62, 10 dB → 3.5 dB" },
    { label: "Twin-beam shot-noise level", value: "σ = 1 for coherent beams; σ = 0.452 measured with twin beams (Brida et al.)" },
  ],
  article: [
    {
      h: "Counting photons",
      p: [
        "A laser in a coherent state has a well-defined amplitude and phase, but the number of photons it delivers in any interval is uncertain. The distribution is Poissonian: the variance equals the mean. In a NumPy simulation of 200,000 intervals, mean counts of 10, 100 and 10,000 photons gave variances of 10.03, 99.97 and 10,005, and relative spreads of 0.317, 0.100 and 0.0100, following 1/√N.",
        "Now split the beam on a 50:50 beam splitter and subtract the two detector counts. Each photon goes one way or the other at random, so the difference fluctuates with variance equal to the total count. Our simulation gives a ratio of 1.009. Brida et al. define this ratio as σ and call σ = 1 the shot-noise level. Classical light cannot go below it.",
        "Twin beams from down-conversion can. Each photon on one side has a partner on the other, so their difference does not fluctuate at all in the ideal case. With losses η on each side, Brida et al. give σ = 1 − η; our simulation of perfect pairs with η = 0.55 gives σ = 0.451.",
      ],
      formula: [
        "Var(N) = N̄,   δN / N̄ = 1 / √N̄",
        "Interferometer: δφ_shot = 1 / √N̄",
        "Twin beams with transmission η: σ = 1 − η",
      ],
    },
    {
      h: "Shot noise in gravitational-wave detectors",
      p: [
        "Gravitational-wave detectors such as GEO 600, with 600 m arms, are Michelson interferometers that measure tiny changes in mirror separation. The GEO 600 paper explains that above several hundred hertz their sensitivity is limited by the quantum nature of light: photon counting statistics make the output fluctuate, and this shot noise is caused by vacuum fluctuations of the electromagnetic field.",
        "The classical fix is more power. Signals from gravitational waves are proportional to the light power, while shot noise grows only as its square root. But more power deforms optics by heating and increases radiation-pressure noise, which sets a practical limit.",
        "GEO 600 instead injected squeezed vacuum from a dedicated source into the interferometer. The paper reports a broadband noise reduction of up to 3.5 dB above 700 Hz; at 3 kHz the quantum noise fell from 1.0 × 10⁻²¹ to 6.7 × 10⁻²² per √Hz, and the observatory reached its best sensitivity since adopting homodyne detection. The paper converts the amplitude gain of about 1.5 into a factor 1.5³ ≈ 3.4 in detection rate for isotropically distributed sources in that band.",
      ],
      table: {
        head: ["Optical efficiency η", "Observed squeezing (10 dB injected)", "Upper limit (infinite injected)"],
        rows: [
          ["0.62", "3.5 dB", "4.2 dB"],
          ["0.80", "5.5 dB", "7.0 dB"],
          ["0.90", "7.2 dB", "10.0 dB"],
          ["0.95", "8.4 dB", "13.0 dB"],
        ],
        caption: "QuantumAtlas calculation from V = ηV_sqz + (1 − η), the formula used in the GEO 600 paper. Loss, not the squeezer, sets the ceiling.",
      },
    },
    {
      h: "Why loss matters so much",
      p: [
        "A lossy element acts like a beam splitter that replaces part of the squeezed light with ordinary vacuum, which brings back shot-noise fluctuations. If the efficiency is η, the observed noise variance is ηV_sqz + (1 − η). The GEO 600 team traced their η = 0.62 to about 10% loss in the signal-recycling cavity and output mode-cleaner each, plus about 20% from photodiode efficiency, Faraday isolators, auxiliary optics and mode mismatch.",
        "Even infinitely strong squeezing (V_sqz → 0) cannot get below 1 − η. With η = 0.62 that is 0.38, or 4.2 dB. To observe 6 dB with 10 dB injected, our calculation shows η must reach about 0.83. The GEO 600 paper expected up to 6 dB improvement from the GEO-HF upgrade programme through loss reductions.",
        "The same rule governs imaging and sensing with twin beams: σ cannot fall below 1 − η. In every quantum noise-reduction technology, reducing optical loss is as important as making better nonclassical light.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Shot-noise-limited phase readout",
      setup: "QuantumAtlas calculation. A Mach–Zehnder interferometer with coherent light detects N̄ photons per measurement. Target: δφ = 10⁻⁶ rad.",
      steps: [
        "δφ = 1/√N̄, so N̄ = 10¹².",
        "At 1,064 nm a photon carries hc/λ ≈ 1.87 × 10⁻¹⁹ J, so 10¹² photons is 0.187 µJ.",
        "In 1 ms that is 0.187 mW of detected power.",
        "For 10⁻⁸ rad you need 10⁴ times more: about 1.9 W detected for 1 ms.",
      ],
      result: "Each factor of 10 in phase precision costs a factor of 100 in light. QuantumAtlas calculation (wavelength chosen for illustration).",
    },
    {
      title: "Reproducing the GEO 600 squeezing budget",
      setup: "From the GEO 600 paper: injected squeezing 10 dB (V_sqz = 0.1), overall efficiency η = 0.62.",
      steps: [
        "V = 0.62 × 0.1 + 0.38 = 0.442.",
        "In decibels: −10 log₁₀ 0.442 = 3.55 dB, the paper's 3.5 dB.",
        "Amplitude noise factor: 1/√0.442 = 1.50, matching the paper's factor ≈ 1.5 (1.0 × 10⁻²¹ → 6.7 × 10⁻²² is 1.49).",
        "Equivalent laser power increase in the shot-noise band: 1/0.442 ≈ 2.3 times.",
      ],
      result: "The loss formula reproduces the observed 3.5 dB. QuantumAtlas calculation.",
    },
    {
      title: "How efficient must the optics be?",
      setup: "QuantumAtlas calculation. With V = ηV_sqz + (1 − η), find η for a given observed squeezing.",
      steps: [
        "Target 6 dB (V = 0.251) with 10 dB injected: η = (1 − 0.251)/(1 − 0.1) = 0.832.",
        "Target 10 dB with 10 dB injected: impossible unless η = 1.",
        "With unlimited squeezing, the best observable is −10 log₁₀(1 − η): 7.0 dB at η = 0.8, 10 dB at 0.9, 20 dB at 0.99.",
        "Each additional 3 dB near the top roughly halves the allowed loss.",
      ],
      result: "Observed squeezing is capped by optical loss far more than by the squeezer. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "A detector counts on average 400 photons per interval. What is the standard deviation and the relative noise?",
      a: "√400 = 20 photons, 5%.",
    },
    {
      q: "How much more power is needed to cut the relative shot noise by a factor of 3?",
      a: "9 times.",
    },
    {
      q: "Convert a noise-power reduction of 3 dB into a variance ratio.",
      a: "10^(−0.3) ≈ 0.50, half the variance.",
    },
    {
      q: "With η = 0.7 and perfect squeezing, what is the best observable noise reduction?",
      a: "1 − η = 0.3, so −10 log₁₀ 0.3 ≈ 5.2 dB.",
    },
    {
      q: "Brida et al. measured σ = 0.452. Is that light classical?",
      a: "No; σ < 1 is below the shot-noise level and requires quantum correlations.",
    },
  ],
  tryIt: [
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Dictionary: squeezed state", href: "/dictionary/squeezed-state" },
  ],
  sources: [
    {
      label: "LIGO Scientific Collaboration, A gravitational wave observatory operating beyond the quantum shot-noise limit, arXiv:1109.2295",
      note: "arXiv abstract page and PDF opened 9 December 2026. Shot noise from vacuum fluctuations, signal ∝ power, power limits, 3.5 dB above 700 Hz, 3 kHz noise values, η = 0.62 loss budget, 1.5³ ≈ 3.4, 6 dB expectation.",
      href: "https://arxiv.org/abs/1109.2295",
    },
    {
      label: "Brida, Genovese and Ruo Berchera, Experimental realization of sub-shot-noise quantum imaging, arXiv:1004.1274",
      note: "arXiv abstract page and PDF opened 9 December 2026. σ definition, σ = 1 for coherent beams, σ = 1 − η for twin beams, excess noise E, 12,000 photons per pixel.",
      href: "https://arxiv.org/abs/1004.1274",
    },
    {
      label: "Giovannetti, Lloyd and Maccone, Advances in quantum metrology, arXiv:1102.2318",
      note: "arXiv abstract page and PDF opened 9 December 2026. Shot-noise (SQL) scaling 1/√(νN) for coherent light in a Mach–Zehnder interferometer.",
      href: "https://arxiv.org/abs/1102.2318",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Poisson and beam-splitter simulations, twin-beam σ simulation, squeezing-loss table, efficiency requirements and photon budgets, computed with NumPy on 9 December 2026.",
    },
  ],
};
