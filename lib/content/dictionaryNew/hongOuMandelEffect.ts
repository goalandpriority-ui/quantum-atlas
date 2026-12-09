import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const hongOuMandelEffect: DictionaryTerm = {
  slug: "hong-ou-mandel-effect",
  term: "Hong-Ou-Mandel Effect",
  shortDefinition: "When two identical photons arrive at the two inputs of a 50:50 beam splitter at the same time, they always leave together through the same output. The drop in 'one photon in each output' events, called the HOM dip, is the standard test of how identical two photons are and the basic interaction behind photonic quantum logic.",
  category: "Hardware & Errors",
  definition: "Send one photon into each input of a balanced beam splitter. Each photon can be transmitted or reflected, so there are four possibilities. Two of them put one photon in each output: both photons transmitted, or both reflected. For identical photons, these two possibilities cannot be told apart even in principle, so their quantum amplitudes add, and they are equal in size and opposite in sign. They cancel. The photons always leave as a pair, either both in one output or both in the other. Experimentally, you place a detector on each output and count coincidences, events where both click together. As you delay one photon relative to the other, the coincidence rate stays at a background level when the photons arrive at different times, then falls towards zero when their wave packets overlap: the HOM dip. Its depth measures how indistinguishable the photons are, and its width reflects how long each photon's wave packet is. The effect was observed by Hong, Ou and Mandel in 1987 and is now used to qualify single-photon sources, to make Bell-state measurements, to entangle remote qubits and for precise timing.",
  technicalDefinition: "For a lossless 50:50 beam splitter and one photon per input, the output is (|2,0⟩ − |0,2⟩)/√2 (Kok et al.). If the two photons have single-photon wave packets with overlap ⟨ψ₁|ψ₂⟩, the coincidence probability is P_c = (1 − |⟨ψ₁|ψ₂⟩|²)/2. Delaying one photon by τ multiplies the overlap by a phase factor integrated over the spectrum; for a Gaussian intensity spectrum of rms angular width σ the overlap falls as exp(−σ²τ²/2), giving P_c(τ) = [1 − exp(−σ²τ²)]/2 for otherwise identical photons. Bouchard et al. define the visibility as V = (C_max − C_min)/C_max, with C_max and C_min the largest and smallest coincidence rates as the delay is scanned. Classical fields cannot give a visibility above 0.5, so V > 0.5 is a signature of two-photon quantum interference.",
  analogy: "Two dancers enter a revolving door from opposite sides. If they are perfectly identical and arrive in perfect step, every way the door could separate them cancels out, and they always exit through the same side together. If one is a fraction late, or wears a different colour, the cancellation breaks and they sometimes exit apart.",
  useCases: [
    "Measuring indistinguishability of single-photon sources",
    "Bell-state measurements for teleportation, entanglement swapping and quantum repeaters",
    "Entangling gates in linear-optical quantum computing",
    "Timing measurements with sub-picosecond and even attosecond precision",
    "Quantum optical coherence tomography",
  ],
  relatedTerms: [
    { slug: "beam-splitter", term: "Beam Splitter" },
    { slug: "single-photon-source", term: "Single-Photon Source" },
    { slug: "linear-optical-quantum-computing", term: "Linear Optical Quantum Computing" },
    { slug: "spontaneous-parametric-down-conversion", term: "Spontaneous Parametric Down-Conversion" },
    { slug: "boson", term: "Boson" },
    { slug: "entanglement-swapping", term: "Entanglement Swapping" },
    { slug: "bell-state", term: "Bell State" },
  ],
  misconceptions: [
    "The photons do not interact at the beam splitter. The effect is pure interference of two-photon amplitudes.",
    "A dip with visibility 0.4 does not prove quantum interference. Classical light can reach 0.5, so only a visibility above 0.5 is a quantum signature (Bouchard et al.).",
    "Perfect timing is not enough. Photons that differ in polarisation, colour, spatial mode or wave-packet shape do not fully cancel.",
    "The effect is not unique to photons. Two-particle interference has been observed with atoms, plasmons and phonons; fermions such as electrons show the opposite, an anti-bunching 'Pauli dip' (Bouchard et al.).",
  ],
  comparison: [
    "Single-photon interference (Mach–Zehnder): depends on path phase; HOM depends on photon indistinguishability and is insensitive to a phase difference between the inputs.",
    "Hanbury Brown–Twiss measurement: one source, one beam splitter, measures g⁽²⁾ (purity); HOM uses two photons and measures indistinguishability.",
    "Bosons vs fermions: identical bosons bunch (coincidences drop); identical fermions anti-bunch.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Original paper", value: "C. K. Hong, Z. Y. Ou and L. Mandel, Phys. Rev. Lett. 59, 2044 (1987), “Measurement of subpicosecond time intervals between two photons by interference” (as cited by Bouchard et al.)" },
    { label: "50:50 output", value: "(|2,0⟩ − |0,2⟩)/√2 for one photon in each input (Kok et al.)" },
    { label: "Visibility", value: "V = (C_max − C_min)/C_max; classical limit 0.5" },
    { label: "Best quantum-dot sources", value: "Indistinguishability 0.9956 ± 0.0045 (Somaschi et al.)" },
    { label: "Timing", value: "6 as accuracy and 16 as precision reported with an HOM interferometer (Lyons et al., as reviewed by Bouchard et al.)" },
  ],
  article: [
    {
      h: "Where it came from",
      p: [
        "Bouchard et al.'s review traces the history. In 1987 several theory papers appeared in quick succession describing a beam splitter quantum mechanically, including work by Prasad, Scully and Martienssen, by Ou, Hong and Mandel, and by Fearn and Loudon. Hong, Ou and Mandel's experiment, published the same year, sent photon pairs from parametric down-conversion onto a beam splitter and observed the dip. The title of their paper shows what they first saw it as: a way to measure sub-picosecond time intervals between two photons, far below the roughly 100 ps resolution of the photodetectors of the time.",
      ],
    },
    {
      h: "The dip and what sets its shape",
      p: [
        "Scan the delay τ between the two photons and record coincidences. Far from zero delay, the photons arrive separately and each splits independently, so coincidences sit at a background C_max. Near zero delay they overlap and coincidences fall to C_min. Bouchard et al. define the visibility as (C_max − C_min)/C_max. Perfectly identical photons on a perfect 50:50 splitter give V = 1.",
        "The width of the dip is set by the photons' coherence time, which is inversely proportional to their bandwidth. A narrowband photon is a long wave packet and gives a wide dip; a broadband photon gives a narrow one. This is why HOM can time photons so precisely: the dip from broadband down-conversion photons is less than a picosecond wide, and its centre can be located far more precisely still. The review describes an experiment that reached 6 attoseconds accuracy and 16 attoseconds precision by optimising the Fisher information, which depends on the coherence time, the visibility and the losses.",
      ],
      formula: ["P_c = (1 − |⟨ψ₁|ψ₂⟩|²) / 2", "V = (C_max − C_min) / C_max", "Gaussian spectrum: P_c(τ) = [1 − e^(−σ²τ²)] / 2,  dip FWHM = 8 ln 2 / Δω_FWHM"],
    },
    {
      h: "The test of a photon source",
      p: [
        "Any application that interferes photons from different emission events or different sources needs them to be identical, and the HOM visibility is the standard measurement. Bouchard et al. list sources tested this way: parametric down-conversion, quantum dots, atomic vapours, nitrogen-vacancy centres, trapped ions, trapped neutral atoms and molecules. Quantum-dot results quoted on this site include Somaschi et al.'s indistinguishability of 0.9956 and Tomm et al.'s raw visibility of 91.6%, which becomes about 96.7% after correcting for the interferometer and for the source's g⁽²⁾(0).",
        "Two corrections matter in practice. An imperfect beam splitter limits the visibility even for identical photons, and multi-photon emission adds coincidences that are not from the ideal two-photon case. Papers usually report a raw value and a corrected value, so both should be checked.",
      ],
    },
    {
      h: "Bell-state measurement and its limit",
      p: [
        "HOM interference is the basis of the simplest Bell-state measurement with linear optics: two photons on a beam splitter, followed by two detectors. Bouchard et al. note that with linear optics alone and no ancillary photons, Bell-state discrimination is bound to a 50% success rate; higher rates need nonlinear optics, entangled ancillas or feed-forward. The same limit appears as the 1/2 success probability of basic fusion gates in linear-optical and fusion-based quantum computing.",
      ],
      table: {
        head: ["System", "Reported visibility", "Source"],
        rows: [
          ["Quantum-dot photons (micropillar)", "0.9956 indistinguishability", "Somaschi et al."],
          ["Quantum-dot photons (open cavity)", "91.6% raw, ≈ 96.7% corrected", "Tomm et al."],
          ["Atoms tunnelling between neighbouring sites", "0.65 ± 0.07", "Bouchard et al., review"],
          ["Plasmons, first on-chip result", "0.43 ± 0.02 (below classical 0.5)", "Bouchard et al., review"],
          ["Plasmons, later experiments", "up to 0.95", "Bouchard et al., review"],
        ],
        caption: "Values as reported. Platforms differ in what is corrected and how.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Width of the dip from the bandwidth",
      setup: "For a Gaussian spectrum, the dip's full width at half maximum in time is 8 ln 2 / Δω, where Δω = 2πcΔλ/λ² is the FWHM angular bandwidth. Compute it for 810 nm photons with Δλ = 1 nm and 3 nm, and 1550 nm photons with Δλ = 1 nm.",
      steps: [
        "810 nm, 1 nm: Δω = 2.87 × 10¹² rad/s; dip FWHM = 1.93 ps, or 0.58 mm of path delay.",
        "810 nm, 3 nm: 0.64 ps, or 0.19 mm.",
        "1550 nm, 1 nm: 7.1 ps, or 2.1 mm.",
      ],
      result: "Nanometre-bandwidth photons give picosecond dips, so the delay stage must be set to a fraction of a millimetre. QuantumAtlas derivation and arithmetic, assuming Gaussian spectra and otherwise identical photons.",
    },
    {
      title: "Coincidences from partly distinguishable photons",
      setup: "On a perfect 50:50 splitter, P_c = (1 − M)/2 with M = |⟨ψ₁|ψ₂⟩|². Find P_c and V for M = 0.99, 0.95, 0.7 and 0.",
      steps: [
        "M = 0.99: P_c = 0.005; V = 0.99.",
        "M = 0.95: P_c = 0.025; V = 0.95.",
        "M = 0.7: P_c = 0.15; V = 0.70.",
        "M = 0 (fully distinguishable): P_c = 0.5; V = 0.",
      ],
      result: "With a perfect splitter and pure single photons, the visibility equals the overlap M. QuantumAtlas arithmetic.",
    },
    {
      title: "Is 0.43 visibility quantum?",
      setup: "The first on-chip plasmon HOM experiment reported V = 0.43 ± 0.02. Compare with the classical limit of 0.5.",
      steps: [
        "0.43 + 2 × 0.02 = 0.47, still below 0.5.",
        "The review describes it as an indication of two-plasmon interference, not a proof; later experiments reached up to 0.95.",
      ],
      result: "A visibility must exceed 0.5 by more than its uncertainty to certify quantum interference.",
    },
    {
      title: "Correcting a raw visibility for g⁽²⁾(0)",
      setup: "Tomm et al. used V ≈ (1 + 2g⁽²⁾(0))·V_raw with V_raw = 92.5% (after the interferometer correction) and g⁽²⁾(0) = 2.1%.",
      steps: [
        "1 + 2 × 0.021 = 1.042.",
        "1.042 × 0.925 = 0.964.",
        "The paper reports about 96.7%, consistent within rounding of the inputs.",
      ],
      result: "Multi-photon events lower the raw visibility by a few per cent here. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "Why do the 'both transmitted' and 'both reflected' amplitudes cancel?", a: "For a 50:50 splitter they are equal in size and opposite in sign, and for identical photons the two possibilities are indistinguishable, so their amplitudes add to zero." },
    { q: "What is the classical limit for HOM visibility?", a: "0.5. A visibility above it is a signature of quantum two-photon interference." },
    { q: "Doubling a photon's bandwidth does what to the dip width?", a: "Halves it, because the coherence time is inversely proportional to bandwidth." },
    { q: "What is the success limit of a linear-optics Bell-state measurement without ancillas?", a: "50%." },
    { q: "Two photons have overlap M = 0.9. What fraction of trials give coincidences on a perfect 50:50 splitter?", a: "(1 − 0.9)/2 = 0.05." },
  ],
  tryIt: [
    { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
    { label: "Guide: Hong–Ou–Mandel and bunching", href: "/boson-sampling-lab/hong-ou-mandel-and-bunching" },
    { label: "Guide: photon interference and the controlled-Z gate", href: "/photonic-lab/photon-interference-and-the-controlled-z-gate" },
  ],
  sources: [
    { label: "F. Bouchard et al., “Two-photon interference: the Hong-Ou-Mandel effect” (arXiv:2006.09335)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of history, visibility definition, classical limit, attosecond timing, Bell-measurement limit and other-platform results.", href: "https://arxiv.org/abs/2006.09335" },
    { label: "P. Kok et al., “Linear optical quantum computing”, Rev. Mod. Phys. 79, 135 (2007)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the two-photon output state.", href: "https://arxiv.org/abs/quant-ph/0512071" },
    { label: "N. Somaschi et al., “Near optimal single photon sources in the solid state”, Nature Photonics 10, 340 (2016)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1510.06499" },
    { label: "N. Tomm et al., “A bright and fast source of coherent single photons” (arXiv:2007.12654)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/2007.12654" },
    { label: "QuantumAtlas calculation", note: "Dip widths (Gaussian-spectrum derivation), coincidence probabilities and corrections computed with NumPy on 9 December 2026." },
  ],
};
