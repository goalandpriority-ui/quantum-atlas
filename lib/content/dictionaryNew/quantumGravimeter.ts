import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumGravimeter: DictionaryTerm = {
  slug: "quantum-gravimeter",
  term: "Quantum Gravimeter",
  shortDefinition: "An instrument that measures the local acceleration of gravity g by dropping laser-cooled atoms and reading their fall with matter-wave interference. It has no moving mechanical parts, so it can run continuously. A transportable unit reported long-term stability below 10 nm/s² (1 µGal, about 10⁻⁹ g) during a month-long field campaign.",
  category: "Applications",
  definition: "Gravity is not the same everywhere. Ménoret et al. note that g varies between about 9.78 and 9.83 m/s² over the Earth, and the daily tides change it by about 10⁻⁷ g. Geophysicists look for smaller changes still: water moving underground, magma under a volcano, a hidden cavity. That needs measurements at the level of one part per billion. A quantum gravimeter uses a cloud of rubidium atoms as the falling test mass. After cooling, the atoms are released and hit with three laser pulses. The first splits each atom's wavefunction into two parts moving at slightly different speeds, the second swaps them, and the third recombines them. The two paths pick up different phases depending on how far the atoms fell, and the final population of the two internal states reveals that phase, which is proportional to g. The atoms fall freely in vacuum with nothing touching them, so there is no friction or wear, and the measurement can be repeated about twice a second for months. Classical absolute gravimeters drop a mirror instead, which wears its mechanism and is hard to run continuously.",
  technicalDefinition: "In the Raman-pulse gravimeter described by Ménoret et al. (arXiv:1809.04908), three counter-propagating two-photon Raman pulses in a π/2 − π − π/2 sequence, separated by an interrogation time T, act on ⁸⁷Rb atoms. The fraction in F = 2 is P = ½(1 − C cos Φ), with fringe contrast C and phase Φ = (k_eff g − 2πα) T², where k_eff = 4π/λ ≈ 1.6 × 10⁷ m⁻¹ and α is a frequency chirp that compensates the Doppler shift. A servo keeps Φ = 0, so g = 2πα/k_eff. At mid-fringe the single-shot sensitivity is δg/g = 1/(k_eff g T² SNR), with SNR the effective signal-to-noise ratio. Gradiometers stack two such interferometers on the same laser beam and measure the difference, expressed in eötvös (1 E = 10⁻⁹ s⁻²).",
  analogy: "Timing a dropped ball with a ruler made of light. The atoms fall through a set of laser 'rulers' whose spacing is half a wavelength of light, and the interference pattern counts how many ruler marks they passed. Because the marks are a fraction of a micrometre apart, a tiny change in how fast the atoms fall shows up as a shift in the count.",
  useCases: [
    "Monitoring volcanoes: an AQG ran near the summit craters of Mt Etna from August 2020 (Antoni-Micollier et al.)",
    "Hydrology and subsidence studies that need gravity changes at the 10 nm/s² level over days to years",
    "Detecting underground cavities and dense structures, especially with gradiometers",
    "Calibrating relative gravimeters and long-term observatory measurements, as at the Larzac plateau",
  ],
  relatedTerms: [
    { slug: "quantum-sensing", term: "Quantum Sensing" },
    { slug: "atomic-clock", term: "Atomic Clock" },
    { slug: "quantum-magnetometer", term: "Quantum Magnetometer" },
    { slug: "laser-cooling", term: "Laser Cooling" },
    { slug: "magneto-optical-trap", term: "Magneto-Optical Trap" },
    { slug: "quantum-interference", term: "Quantum Interference" },
    { slug: "ramsey-interferometry", term: "Ramsey Interferometry" },
  ],
  misconceptions: [
    "A quantum gravimeter does not measure gravity directly in the atoms' rest frame. Like a classical absolute gravimeter, it measures the acceleration of a free-falling test mass relative to the local ground frame, here a reference mirror (Ménoret et al.).",
    "It is not limited to the lab. Ménoret et al. report a sensor head of about 30 kg, set up in under 20 minutes with about an hour of warm-up, and a month of continuous measurement at the Larzac observatory.",
    "The single-shot sensitivity is not the final precision. Ménoret et al. compute a single-shot floor of δg/g ≈ 3 × 10⁻⁸, and reach about 10⁻⁹ by averaging at a 2 Hz repetition rate.",
    "Quantum gravimeters do not use entanglement. The atoms are independent; the 'quantum' part is matter-wave interference, and the gradiometer's differential measurement is limited by quantum projection noise (Antoni-Micollier et al.).",
  ],
  comparison: [
    "Atom vs falling-corner-cube gravimeter: both are absolute instruments; the classical one tracks a dropped mirror by laser interferometry and has moving mechanical parts that make long continuous runs difficult (Ménoret et al.).",
    "Absolute vs relative gravimeters: Ménoret et al. explain that absolute gravimeters give an accurate value of g and are needed to calibrate relative instruments and measure their drift.",
    "Gravimeter vs gradiometer: a gradiometer measures the difference in g between two heights; vibrations act on both clouds in common and cancel, which Antoni-Micollier et al. report makes the gradient signal insensitive to ground vibration.",
    "Lab vs field instruments: Bidel et al. note lab atom gravimeters reached about 10 µGal/√Hz and 5 µGal accuracy; their compact field unit reached 42 µGal/√Hz and 25 µGal accuracy.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "First atom gravimeter", value: "Kasevich and Chu, 1992 (as cited in Antoni-Micollier et al.)" },
    { label: "Transportable AQG (2018)", value: "500 nm/s²/√Hz, long-term stability below 10 nm/s², T = 60 ms, 2 Hz (Ménoret et al.)" },
    { label: "Production units", value: "16 AQG units with µGal-level performance (Antoni-Micollier et al. 2024)" },
    { label: "Gradiometer (DQG)", value: "Long-term stability 0.15 E = 1.5 × 10⁻¹⁰ s⁻² (Antoni-Micollier et al.)" },
    { label: "Free-air gradient measured in a lift", value: "3086 ± 4 E above ground, 2626 ± 16 E below (Bidel et al. 2013)" },
  ],
  article: [
    {
      h: "How falling atoms measure g",
      p: [
        "The atoms are laser-cooled and then released to fall freely. Two laser beams of slightly different frequency, one going up and one reflected down from a mirror, drive a two-photon Raman transition. Each transition switches the atom's hyperfine state and gives it a momentum kick ħk_eff, where k_eff = 4π/λ because the two photons come from opposite directions.",
        "The first pulse (π/2) puts each atom into a superposition of kicked and unkicked. After time T the π pulse swaps the two, and after another T the final π/2 pulse recombines them. Each laser pulse imprints the laser phase at the atom's position at that moment. Because the atom is accelerating under gravity, the three positions are not equally spaced, and the leftover phase is k_eff g T².",
        "The Doppler shift of the falling atoms is compensated by chirping the laser frequency at a rate α. Ménoret et al. servo α so that k_eff g − 2πα = 0, so g is read from α and k_eff alone. With λ ≈ 780 nm and g ≈ 9.8 m/s², our calculation gives α ≈ 25.1 MHz/s, matching the ≈ 25 MHz/s they report.",
      ],
      formula: [
        "P = ½ (1 − C cos Φ)",
        "Φ = (k_eff g − 2πα) T²,   k_eff = 4π/λ",
        "δg / g = 1 / (k_eff g T² · SNR)   (mid-fringe, single shot)",
      ],
    },
    {
      h: "Field instruments",
      p: [
        "Bidel et al. (arXiv:1302.1518) built a compact cold-atom gravimeter at ONERA with T = 48 ms and report a sensitivity of 42 µGal/√Hz and an accuracy of 25 µGal, where 1 µGal = 10⁻⁸ m/s². To show it worked outside a laboratory, they carried it through a 14-level building in a lift, measuring gravity at each floor for 250 s. Above ground they found a vertical gradient of 3086 ± 4 E, in agreement with the free-air value, and below ground 2626 ± 16 E, lower because of the soil above. They also measured during a moving descent by shortening T to 1 ms.",
        "Ménoret et al. (arXiv:1809.04908) describe the Absolute Quantum Gravimeter (AQG) from Muquans, designed for non-specialists. With T = 60 ms, a contrast of 40% and a detection signal-to-noise ratio of 150, they compute a single-shot floor of δg/g ≈ 3 × 10⁻⁸. The instrument runs at about 2 Hz with a sensitivity of 500 nm/s²/√Hz and long-term stability below 10 nm/s², and ran for a month at the Larzac observatory in 2017.",
        "Antoni-Micollier et al. (arXiv:2405.10844), from Exail, report µGal-level performance on all 16 AQG units built so far, an AQG operating near the summit of Mt Etna through volcanic tremor and power cuts, and a Differential Quantum Gravimeter that stacks two interferometers 240 ms long and reaches a gradient stability of 0.15 E. These figures come from the instrument maker's own paper.",
      ],
      table: {
        head: ["Instrument", "T", "Reported sensitivity", "Long-term figure", "Source"],
        rows: [
          ["ONERA compact gravimeter", "48 ms", "42 µGal/√Hz (420 nm/s²/√Hz)", "Accuracy 25 µGal", "Bidel et al. 2013"],
          ["Muquans AQG", "60 ms", "500 nm/s²/√Hz", "Stability < 10 nm/s²", "Ménoret et al. 2018"],
          ["Exail AQG (best site)", "120 ms", "300 nm/s²/√τ", "µGal level, 16 units", "Antoni-Micollier et al. 2024"],
          ["Exail DQG (gradient)", "240 ms", "—", "0.15 E", "Antoni-Micollier et al. 2024"],
        ],
        caption: "Values as reported in arXiv:1302.1518, arXiv:1809.04908 and arXiv:2405.10844. The last two papers are by the instruments' manufacturers; their figures are the makers' own measurements.",
      },
    },
    {
      h: "What limits a quantum gravimeter",
      p: [
        "The scale factor k_eff T² grows with the square of the interrogation time, so longer drops give larger phases per unit of g. But longer drops need a taller vacuum chamber and give fewer measurements per second. QuantumAtlas reading: this trade-off is one reason the field instruments above use T between 48 and 120 ms (240 ms in the gradiometer).",
        "Ground vibration moves the reference mirror and adds phase noise that looks just like a change in g. Bidel et al. used a vibration isolation table. Ménoret et al. instead attach a classical accelerometer next to the reflector and apply a real-time phase correction; at their Talence lab the uncorrected seismic noise was 2.3 rad rms, enough to blur the fringes completely. In a gradiometer, both clouds see the same mirror, so vibration cancels in the difference.",
        "Systematic effects set the accuracy. Bidel et al. list contributions including the Coriolis effect from the atoms' horizontal velocity and Earth's rotation, wavefront curvature of the Raman beam, laser wavelength uncertainty and alignment to vertical. The Exail gradiometer adds a tip-tilt platform that rotates the mirror against Earth's rotation to cancel the Coriolis effect.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "The phase from gravity in one drop",
      setup: "QuantumAtlas calculation with Ménoret et al.'s parameters: λ = 780 nm, T = 60 ms, g = 9.80 m/s², effective SNR = 0.4 × 150 = 60.",
      steps: [
        "k_eff = 4π/λ = 1.611 × 10⁷ m⁻¹.",
        "k_eff g T² = 1.611 × 10⁷ × 9.80 × 0.0036 = 5.68 × 10⁵ rad.",
        "δg/g = 1/(5.68 × 10⁵ × 60) = 2.93 × 10⁻⁸, matching the paper's ≈ 3 × 10⁻⁸. A Monte Carlo of mid-fringe detection noise gives the same 2.93 × 10⁻⁸.",
        "In absolute terms: 2.93 × 10⁻⁸ × 9.80 ≈ 290 nm/s² per shot.",
      ],
      result: "One drop gives g to about 3 parts in 10⁸; averaging does the rest. QuantumAtlas calculation.",
    },
    {
      title: "How long to reach 1 µGal?",
      setup: "QuantumAtlas calculation, assuming white noise so that the uncertainty falls as 1/√τ. Target: 10 nm/s².",
      steps: [
        "AQG at 500 nm/s²/√Hz: τ = (500/10)² = 2,500 s, about 42 minutes.",
        "Exail AQG at its best site, 300 nm/s²/√τ: τ = 900 s, 15 minutes.",
        "ONERA gravimeter at 420 nm/s²/√Hz: τ = 1,764 s, about 29 minutes.",
        "Real data stop improving at some point because of drifts; Ménoret et al. report long-term stability below 10 nm/s².",
      ],
      result: "Tens of minutes of averaging take these instruments to the 1 µGal level. QuantumAtlas calculation.",
    },
    {
      title: "Gravity changes with height",
      setup: "Use Bidel et al.'s measured free-air gradient, 3086 E = 3.086 × 10⁻⁶ s⁻².",
      steps: [
        "Lifting the instrument 1 m lowers g by 3.086 × 10⁻⁶ m/s² = 3,086 nm/s², about 309 µGal.",
        "A change of 10 nm/s² (1 µGal) corresponds to a height change of 10 / 3086 m ≈ 3.2 mm.",
        "Tides, at about 10⁻⁷ g (Ménoret et al.), change g by about 980 nm/s², as much as raising the instrument by about 32 cm.",
        "So a 1 µGal gravimeter must know its own height to a few millimetres, and tide models must be subtracted.",
      ],
      result: "One microgal equals about 3 mm of height. QuantumAtlas calculation from the measured gradient.",
    },
  ],
  practice: [
    {
      q: "If T is doubled from 60 to 120 ms, by what factor does the single-shot sensitivity improve?",
      a: "The phase scales as T², so by a factor of 4, if the SNR is unchanged.",
    },
    {
      q: "Convert 42 µGal into nm/s².",
      a: "1 µGal = 10 nm/s², so 420 nm/s².",
    },
    {
      q: "Why does a gradiometer reject ground vibration?",
      a: "Both atom clouds are measured with the same laser and reference mirror, so mirror motion shifts both phases equally and cancels in the difference.",
    },
    {
      q: "The underground gradient Bidel et al. measured was 2626 E, against 3086 E above ground. What is the difference, and what did they attribute it to?",
      a: "460 E. They attribute it to the mass of soil above the measurement point.",
    },
    {
      q: "What chirp rate α would a gravimeter at g = 9.78 m/s² need with λ = 780 nm?",
      a: "α = k_eff g / 2π = 1.611 × 10⁷ × 9.78 / 6.283 ≈ 25.08 MHz/s. QuantumAtlas calculation.",
    },
  ],
  tryIt: [
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Neutral Atom Lab", href: "/neutral-atom-lab" },
    { label: "Dictionary: laser cooling", href: "/dictionary/laser-cooling" },
  ],
  sources: [
    {
      label: "Ménoret et al., Gravity measurements below 10⁻⁹ g with a transportable absolute quantum gravimeter, arXiv:1809.04908",
      note: "arXiv abstract page and PDF opened 9 December 2026. Range of g, tides, measurement principle, k_eff, α, sensitivity formula, 3 × 10⁻⁸ floor, 500 nm/s²/√Hz, 30 kg, Larzac campaign.",
      href: "https://arxiv.org/abs/1809.04908",
    },
    {
      label: "Antoni-Micollier et al., Absolute quantum gravimeters and gradiometers for field measurements, arXiv:2405.10844",
      note: "arXiv abstract page and PDF opened 9 December 2026. Manufacturer's paper: 16 units, Mt Etna, 300 and 770 nm/s²/√τ, DQG with 240 ms and 0.15 E, Coriolis tip-tilt platform, 1992 first atom gravimeter.",
      href: "https://arxiv.org/abs/2405.10844",
    },
    {
      label: "Bidel et al., Compact cold atom gravimeter for field applications, arXiv:1302.1518",
      note: "arXiv abstract page and PDF opened 9 December 2026. 42 µGal/√Hz, 25 µGal accuracy, T = 48 ms, lift measurements, 3086 and 2626 E gradients, systematic error budget.",
      href: "https://arxiv.org/abs/1302.1518",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Interferometer phase, single-shot sensitivity and its Monte Carlo check, chirp rate, averaging times and height equivalents, computed with NumPy on 9 December 2026.",
    },
  ],
};
