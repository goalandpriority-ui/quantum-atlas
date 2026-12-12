import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const photonicQubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Encoding a qubit in light",
      p: [
        "A photonic qubit stores information in a single photon, or in a mode of light. Photons barely interact with their surroundings, so they keep their quantum state over long distances at room temperature, which makes them the natural carrier for quantum communication. The same weak interaction is the central difficulty for computing: two photons do not naturally affect each other, so entangling gates have to be made some other way.",
      ],
      table: {
        head: ["Encoding", "|0⟩ and |1⟩", "Notes"],
        rows: [
          ["Polarisation", "Horizontal and vertical polarisation", "Easy to manipulate with wave plates; disturbed by fibre birefringence"],
          ["Dual-rail (path)", "Photon in waveguide A or waveguide B", "Natural on integrated photonic chips"],
          ["Time-bin", "Photon early or late", "Robust in long fibres"],
          ["Frequency", "Two colours", "Multiplexing-friendly"],
          ["Continuous-variable (squeezed light, GKP states)", "Field quadratures rather than single photons", "Deterministic entanglement of many modes; needs high squeezing for error correction"],
        ],
      },
    },
    {
      h: "Making photons interact",
      p: [
        "Knill, Laflamme and Milburn showed in 2001 that measurement can stand in for the missing interaction: with beam splitters, extra photons and detectors, a gate succeeds with some probability and the detectors announce whether it did. The basic sign-shift element works with probability one quarter. Modern architectures build on this with fusion-based quantum computing: many small entangled resource states are produced, and two-photon 'fusion' measurements between them stitch together a large error-correcting structure. Failed fusions are known, so they can be treated as erasures.",
      ],
    },
    {
      h: "Loss is the main error",
      p: [
        "A lost photon is the dominant error in photonic systems. Every component (sources, waveguides, switches, fibre, detectors) loses some fraction of the light, and multi-photon operations multiply these losses. Even a current low-loss telecom fibre is specified at up to 0.18 dB per kilometre at 1,550 nm, so direct transmission over hundreds of kilometres becomes impractically weak, and losses cannot be fixed by amplifying the signal because of the no-cloning theorem. Quantum repeaters and error-correcting codes designed for loss are the proposed answers.",
      ],
      formula: [
        "transmission  T = 10^(−loss in dB / 10)",
        "all n photons survive:  ηⁿ",
      ],
    },
    {
      h: "Hardware notes",
      list: [
        "Photons travel at room temperature, but the best single-photon detectors (superconducting nanowires) and some sources need cryogenic cooling.",
        "Single-photon sources are either probabilistic (heralded pairs from non-linear crystals) or quantum-dot sources that emit on demand.",
        "Integrated photonic chips put interferometers, phase shifters and sometimes sources and detectors on silicon or silicon nitride.",
        "Photonic sampling experiments (Jiuzhang 2020, Borealis 2022) reported quantum advantage claims in boson sampling, a task that is not a general computation.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Fibre loss over distance",
      setup: "Fibre loss 0.2 dB/km. Find the transmitted fraction over 50, 100 and 200 km.",
      steps: [
        "50 km: 10 dB → 10%",
        "100 km: 20 dB → 1%",
        "200 km: 40 dB → 0.01%",
      ],
      result: "Every extra 50 km cuts the rate by another factor of 10. With a 1 GHz photon source, only about 100,000 photons per second would arrive after 200 km, before detector inefficiency.",
    },
    {
      title: "Multi-photon success",
      setup: "An experiment needs all 20 photons to survive. Each has overall efficiency η = 0.9, or η = 0.99.",
      steps: [
        "η = 0.9: 0.9²⁰ ≈ 0.12",
        "η = 0.99: 0.99²⁰ ≈ 0.82",
      ],
      result: "Small per-photon losses compound fast. Scaling photonics depends on pushing component efficiency very close to 1.",
    },
    {
      title: "Probabilistic gates add up",
      setup: "A circuit needs 10 entangling operations, each succeeding with probability 1/4, and no feed-forward or repeat-until-success.",
      steps: [
        "(1/4)¹⁰ ≈ 9.5 × 10⁻⁷",
      ],
      result: "About one success in a million attempts, which is why practical schemes use heralding, multiplexing and fusion networks designed to tolerate failures.",
    },
    {
      title: "Multiplexing probabilistic sources",
      setup: "A heralded photon source fires in a given time slot with probability 0.1. Ten such sources are switched into one output, so any one that fires can be used.",
      steps: [
        "Chance that none fires: 0.9¹⁰ ≈ 0.349",
        "Chance that at least one fires: 1 − 0.349 ≈ 0.651",
      ],
      result: "Multiplexing raises the usable rate from 10% to about 65%, but every switch adds loss, so the gain depends on switch quality.",
    },
  ],
  practice: [
    { q: "With 20 multiplexed sources at 10% each, what is the chance at least one fires?", a: "1 − 0.9²⁰ ≈ 0.88." },
    { q: "Why are photons good for communication?", a: "They interact weakly with their environment and travel fast over fibre or free space." },
    { q: "Why is that same property a problem for computing?", a: "Photons barely interact with each other, so entangling gates are hard." },
    { q: "How does the KLM scheme get around it?", a: "It uses extra photons and measurements to make probabilistic, heralded gates." },
    { q: "Why can't a weak quantum signal simply be amplified?", a: "Amplification would copy the unknown state, which the no-cloning theorem forbids without adding noise." },
    { q: "What is the transmission of 30 dB of loss?", a: "10⁻³ = 0.1%." },
  ],
  tryIt: [
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Photon loss budget calculator", href: "/calculators/photon-loss-budget-calculator" },
    { label: "QKD key rate vs distance calculator", href: "/calculators/qkd-key-rate-distance-calculator" },
    { label: "Dictionary: quantum repeater", href: "/dictionary/quantum-repeater" },
  ],
  sources: [
    { label: "Corning, SMF-28 Ultra optical fiber, product information sheet PI-1424 (July 2025)", note: "Opened 12 Dec 2026. Maximum attenuation 0.18 dB/km at 1,550 nm.", href: "https://www.corning.com/media/worldwide/coc/documents/Fiber/product-information-sheets/PI-1424-AEN.pdf" },
    { label: "E. Knill, R. Laflamme and G. J. Milburn, “A scheme for efficient quantum computation with linear optics” (2001)", note: "KLM.", href: "/research/knill-laflamme-milburn-linear-optics-2001" },
    { label: "S. Bartolucci et al., “Fusion-based quantum computation” (2023)", note: "Fusion networks.", href: "/research/bartolucci-fusion-based-quantum-computation-2023" },
    { label: "H.-S. Zhong et al., Jiuzhang (2020)", note: "Boson sampling claim.", href: "/research/zhong-jiuzhang-photonic-advantage-2020" },
    { label: "L. S. Madsen et al., Borealis (2022)", note: "Gaussian boson sampling claim.", href: "/research/madsen-borealis-photonic-advantage-2022" },
    { label: "QuantumAtlas worked-example check", note: "Loss figures recomputed in NumPy on 8 December 2026." },
  ],
};
