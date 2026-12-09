import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const spontaneousParametricDownConversion: DictionaryTerm = {
  slug: "spontaneous-parametric-down-conversion",
  term: "Spontaneous Parametric Down-Conversion (SPDC)",
  shortDefinition: "A nonlinear-optical process in which a pump photon inside a crystal occasionally splits into two lower-energy photons, called signal and idler, that share its energy and momentum. It is the most common laboratory source of photon pairs, heralded single photons and entangled photons.",
  category: "Hardware & Errors",
  definition: "Shine a laser into a suitable nonlinear crystal and, very rarely, one pump photon is converted into two new photons. Energy is conserved, so the two frequencies add up to the pump frequency, and momentum is conserved, so the two photons leave in correlated directions. Matching these conditions inside a real crystal, whose refractive index depends on wavelength and polarisation, is called phase matching, and it is achieved by choosing the crystal, its cut angle and its temperature, or by periodically reversing the crystal's orientation (periodic poling). Because the two photons are born together, detecting one of them announces, or heralds, that its twin exists, which turns SPDC into a source of single photons. Arranged suitably, the pair can be entangled in polarisation, time or frequency. SPDC powered most early quantum-optics experiments: the first Hong-Ou-Mandel interference, Bell tests with polarisation-entangled photons, teleportation and many photonic gate demonstrations. Its weakness is that the process is random: the number of pairs per pulse follows a probability distribution, so higher pump power gives more pairs but also more unwanted double pairs. This is why SPDC sources are run at low brightness, and why multi-photon experiments built from them become slow very quickly.",
  technicalDefinition: "Energy and momentum conservation give ω_p = ω_s + ω_i and k_p = k_s + k_i; the mismatch Δk = k_s + k_i − k_p must be near zero over the crystal length for efficient conversion (Couteau 2018). In a birefringent crystal such as BBO, type-I phase matching converts an extraordinary pump photon into two ordinary photons (e → o + o), and type-II into one extraordinary and one ordinary photon (e → e + o). Treating the pump as a strong classical field, the output state is a superposition of vacuum, one pair, two pairs and so on, with one pair with probability proportional to κ² and two pairs with probability of order κ⁴/4, so the pair rate is linear in pump power and multi-pair events grow faster. Couteau notes that only a fraction of order 10⁻⁵ to 10⁻¹² of the pump goes into pairs.",
  analogy: "A rare coin that, when it lands in a slot machine, comes out as two smaller coins whose values add up exactly to the original. Most coins pass straight through. Insert coins faster and you get more pairs per second, but also more moments when two pairs drop out together and you cannot tell which coins belong together.",
  useCases: [
    "Heralded single-photon sources",
    "Polarisation-, time-bin- and frequency-entangled photon pairs for Bell tests and QKD",
    "Squeezed light for Gaussian boson sampling and continuous-variable experiments",
    "Two-photon interference experiments and photonic gate demonstrations",
    "Quantum imaging and metrology with correlated photons",
  ],
  relatedTerms: [
    { slug: "single-photon-source", term: "Single-Photon Source" },
    { slug: "hong-ou-mandel-effect", term: "Hong-Ou-Mandel Effect" },
    { slug: "bell-state", term: "Bell State" },
    { slug: "bell-inequality", term: "Bell Inequality" },
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
    { slug: "photonic-qubit", term: "Photonic Qubit" },
    { slug: "linear-optical-quantum-computing", term: "Linear Optical Quantum Computing" },
  ],
  misconceptions: [
    "SPDC is not an on-demand source. Couteau stresses that pairs appear probabilistically, so a heralded source never fires on every pulse.",
    "Turning up the pump does not give a better single-photon source. It raises the pair rate but raises multi-pair emission faster, which degrades g⁽²⁾ (Couteau 2018).",
    "The two photons do not need the same colour. Energy conservation fixes only their sum; degenerate pairs (both at twice the pump wavelength) are one special case.",
    "SPDC is not 'splitting a photon in a vacuum'. It needs the χ⁽²⁾ nonlinearity of a medium and phase matching inside it.",
  ],
  comparison: [
    "SPDC vs quantum-dot sources: SPDC photons are naturally identical and easy to entangle, but probabilistic; quantum dots emit on demand (Somaschi et al. contrast the two).",
    "SPDC vs second-harmonic generation: the reverse process, two photons combining into one, scales quadratically with input power, whereas SPDC is linear in pump power (Couteau).",
    "Type I vs type II: same-polarisation pairs vs orthogonally polarised pairs; type II in BBO gives the two intersecting cones used for polarisation entanglement.",
    "Bulk BBO cones vs periodically poled crystals: Couteau's heralded-source example uses a PPKTP crystal producing collinear, orthogonally polarised pairs separated by a polarising beam splitter.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "History (Couteau)", value: "Predicted in the 1960s; first demonstrated by Burnham and Weinberg in 1970; practical use from the late 1980s and early 1990s" },
    { label: "Conservation", value: "ω_p = ω_s + ω_i;  k_p = k_s + k_i (phase matching)" },
    { label: "Conversion fraction", value: "≈ 10⁻⁵ to 10⁻¹² of the pump goes into pairs (Couteau)" },
    { label: "BBO type II example", value: "405 nm pump → 810 nm pairs, about 3° between signal and idler cones (Couteau)" },
    { label: "Scale-up (Zhong et al. 2020)", value: "25 PPKTP crystals feeding a 100-mode interferometer; up to 76 output photon clicks in Gaussian boson sampling" },
  ],
  article: [
    {
      h: "Energy, momentum and phase matching",
      p: [
        "Couteau's review describes SPDC as a photon spontaneously splitting into two lower-energy photons inside a nonlinear medium. Two conservation rules decide which pairs can appear. Energy: the pump frequency equals the sum of the signal and idler frequencies. Momentum: the pump wave vector equals the sum of the other two inside the crystal. Because the refractive index depends on wavelength and polarisation, the momentum condition is not automatic; the review calls the two equations together the phase-matching conditions, and shows that the generated field depends on the mismatch Δk through a sinc function of Δk times the crystal length.",
        "In BBO, a common crystal, phase matching works with an extraordinary pump. Type I gives two ordinary-polarised photons; type II gives one extraordinary and one ordinary photon. For type II with a 405 nm pump producing 810 nm photons, the review quotes an angle of about 3° between signal and idler, which leave the crystal on two cones. Where the cones intersect, a photon could have come from either, and Kwiat and co-workers used that region to produce polarisation-entangled pairs.",
      ],
      formula: ["ω_p = ω_s + ω_i", "k_p = k_s + k_i  (Δk = 0)", "1/λ_p = 1/λ_s + 1/λ_i"],
    },
    {
      h: "Statistics: why SPDC is probabilistic",
      p: [
        "Treating the strong pump as a classical field, Couteau writes the output as a sum of vacuum, one pair, two pairs and so on. The one-pair term has a probability proportional to κ², and the two-pair term to κ⁴/4, where κ grows with pump amplitude, crystal nonlinearity and length. Two consequences follow. The pair rate is linear in pump power, unlike second-harmonic generation. And the probability of an unwanted second pair rises as the square of the one-pair probability. A heralded single-photon source built this way therefore has a g⁽²⁾ that gets worse as the pump increases.",
        "The process is also weak: only 10⁻⁵ to 10⁻¹² of the pump goes into pairs, depending on the crystal and geometry. Couteau's conclusion is that SPDC is excellent for proofs of principle but that sources such as quantum dots, NV centres and atoms are preferable where true single photons are needed.",
      ],
    },
    {
      h: "What SPDC made possible",
      p: [
        "The review lists the landmarks: the 1987 Hong-Ou-Mandel experiment, polarisation-entangled pairs for Bell tests, teleportation at Innsbruck in 1997 using two SPDC pairs, quantum key distribution with entangled photons, and the first all-optical controlled-NOT gate in 2003. It also plots the number of entangled photons demonstrated with SPDC against year and notes that, at the linear rate observed, the field would reach 20 entangled photons only around 2037, because each extra pair is so much less likely.",
        "SPDC crystals also produce squeezed light. Zhong et al. (2020) pumped 25 periodically poled KTP crystals to create 50 single-mode squeezed states, sent them through a 100-mode interferometer and detected up to 76 photon clicks with 100 single-photon detectors, reporting a sampling rate 10¹⁴ times faster than their best classical simulation estimate.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Which wavelengths can a pump make?",
      setup: "Use 1/λ_p = 1/λ_s + 1/λ_i. Find the degenerate wavelength for 405 nm and 775 nm pumps, and the idler for a 532 nm pump with an 810 nm signal.",
      steps: [
        "405 nm, degenerate: both at 810 nm.",
        "775 nm, degenerate: both at 1550 nm (telecom band).",
        "532 nm with 810 nm signal: 1/λ_i = 1/532 − 1/810 → λ_i ≈ 1550 nm.",
      ],
      result: "A green pump can make one photon for a silicon detector and its twin for a telecom fibre. QuantumAtlas arithmetic.",
    },
    {
      title: "Pairs from a 1 mW pump",
      setup: "A 1 mW, 405 nm pump carries P·λ/(hc) photons per second. Apply Couteau's 10⁻⁵ to 10⁻¹² conversion range.",
      steps: [
        "Photon flux: 10⁻³ × 405 × 10⁻⁹ / (6.626 × 10⁻³⁴ × 2.998 × 10⁸) = 2.0 × 10¹⁵ per second.",
        "At 10⁻⁵: 2.0 × 10¹⁰ pairs per second.",
        "At 10⁻¹²: 2.0 × 10³ pairs per second.",
      ],
      result: "Seven orders of magnitude separate an efficient waveguide-style source from a weak bulk geometry. QuantumAtlas arithmetic; real collected rates are lower after coupling and detection losses.",
    },
    {
      title: "The double-pair penalty",
      setup: "Using the review's expansion, one pair has probability p ∝ κ² and two pairs about κ⁴/4 = p²/4. Compute the two-pair probability and its ratio to one pair for p = 0.001, 0.01, 0.05 and 0.1.",
      steps: [
        "p = 0.001: 2.5 × 10⁻⁷; ratio 0.00025.",
        "p = 0.01: 2.5 × 10⁻⁵; ratio 0.0025.",
        "p = 0.05: 6.3 × 10⁻⁴; ratio 0.0125.",
        "p = 0.1: 2.5 × 10⁻³; ratio 0.025.",
      ],
      result: "Ten times more pairs per pulse means ten times more double pairs relative to single pairs. QuantumAtlas arithmetic from the leading-order expansion.",
    },
    {
      title: "Why multi-source experiments get slow",
      setup: "Take N independent SPDC sources, each heralding a photon with probability 0.01 per pulse, at an illustrative 76 MHz repetition rate. How often do all N fire together?",
      steps: [
        "N = 1: 7.6 × 10⁵ per second.",
        "N = 2: 7.6 × 10³ per second.",
        "N = 3: 76 per second.",
        "N = 4: 0.76 per second.",
        "N = 6: 7.6 × 10⁻⁵ per second, about one event every 3.7 hours.",
      ],
      result: "Each additional pair costs a factor of 100 in rate, before any detector or loss inefficiency. This is the trend behind the slow growth of entangled-photon records. Illustrative QuantumAtlas calculation.",
    },
  ],
  practice: [
    { q: "A 532 nm pump makes a 1064 nm signal photon. What is the idler wavelength?", a: "1/532 − 1/1064 = 1/1064, so 1064 nm: the degenerate case." },
    { q: "Why does a heralded SPDC source's g⁽²⁾ get worse at high pump power?", a: "The two-pair probability grows as the square of the one-pair probability, so multi-pair events make up a larger fraction of heralds." },
    { q: "What is the difference between type-I and type-II phase matching in BBO?", a: "Type I: e → o + o (same polarisation); type II: e → e + o (orthogonal polarisations)." },
    { q: "Is the SPDC pair rate linear or quadratic in pump power?", a: "Linear (Couteau), unlike second-harmonic generation, which is quadratic." },
    { q: "How did Zhong et al. use SPDC crystals in their 2020 experiment?", a: "25 PPKTP crystals produced 50 single-mode squeezed states for Gaussian boson sampling in a 100-mode interferometer." },
  ],
  tryIt: [
    { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
    { label: "Guide: photon loss and imperfect sources", href: "/boson-sampling-lab/photon-loss-and-imperfect-sources" },
    { label: "Guide: Gaussian boson sampling and the experiments", href: "/boson-sampling-lab/gaussian-boson-sampling-and-the-experiments" },
  ],
  sources: [
    { label: "C. Couteau, “Spontaneous parametric down-conversion”, Contemporary Physics 59, 291 (2018)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of history, phase matching, statistics, conversion fraction, BBO example and applications.", href: "https://arxiv.org/abs/1809.00127" },
    { label: "H.-S. Zhong et al., “Quantum computational advantage using photons”, Science 370, 1460 (2020)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/2012.01625" },
    { label: "N. Somaschi et al., “Near optimal single photon sources in the solid state”, Nature Photonics 10, 340 (2016)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the SPDC brightness trade-off comparison.", href: "https://arxiv.org/abs/1510.06499" },
    { label: "QuantumAtlas calculation", note: "Wavelength sums, photon fluxes, double-pair ratios and multi-source rates computed with NumPy on 9 December 2026." },
  ],
};
