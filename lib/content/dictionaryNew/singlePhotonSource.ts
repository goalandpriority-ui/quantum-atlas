import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const singlePhotonSource: DictionaryTerm = {
  slug: "single-photon-source",
  term: "Single-Photon Source",
  shortDefinition: "A device that emits light one photon at a time, ideally exactly one photon each time it is triggered, with every photon identical to the others. It is the basic resource for photonic quantum computing, boson sampling and many quantum-communication protocols.",
  category: "Hardware & Errors",
  definition: "Ordinary light sources, even very dim lasers, emit photons at random: in any short window there may be zero, one or several photons. Quantum technologies based on photons need better than that. A good single-photon source is judged on three numbers. Efficiency, or brightness, is the probability that a trigger produces a photon that actually reaches the user, usually in an optical fibre. Purity is how rarely two or more photons come out at once, measured by the second-order correlation g⁽²⁾(0), which is zero for a perfect source. Indistinguishability is how similar successive photons are in frequency, timing, polarisation and shape, measured by how well two of them interfere on a beam splitter. Two main technologies compete. Spontaneous parametric down-conversion in a nonlinear crystal makes photon pairs at random times, and one photon of the pair heralds the other; it gives very identical photons but must run at low brightness to keep multi-pair events rare. Semiconductor quantum dots behave like artificial atoms, emit one photon per excitation pulse on demand, and, placed in optical cavities and electrically controlled, now combine high purity, high indistinguishability and good efficiency.",
  technicalDefinition: "For a source triggered at rate f, efficiency η gives a photon rate ηf at the output. Multi-photon experiments need N photons at once, with probability ηᴺ for N independent sources or time bins, which is why efficiency dominates scaling. Purity is quantified by g⁽²⁾(0) from a Hanbury Brown–Twiss measurement. Indistinguishability is the mean wave-packet overlap M, estimated from the Hong-Ou-Mandel (HOM) visibility; Tomm et al. (2021) correct the raw visibility for finite multi-photon emission using V ≈ (1 + 2g⁽²⁾(0))·V_raw. In quantum dots, a cavity shortens the radiative lifetime through the Purcell effect and directs emission into one mode, raising extraction efficiency and reducing the time window in which dephasing can act. Charge noise near the dot broadens its line; Somaschi et al. (2016) cancel it with an electrical bias across the device.",
  analogy: "A vending machine that should drop exactly one identical can every time you press the button. Efficiency is how often a can actually reaches the tray; purity is how rarely two cans fall at once; indistinguishability is whether every can is the same brand, size and temperature. Photonic quantum computing needs all three at once, from many machines pressed at the same moment.",
  useCases: [
    "Photonic quantum computing with linear optics and detectors",
    "Boson sampling and other multi-photon interference experiments",
    "Quantum key distribution with true single photons",
    "Heralded entanglement between remote matter qubits",
    "Testing indistinguishability and losses of integrated photonic circuits",
  ],
  relatedTerms: [
    { slug: "photonic-qubit", term: "Photonic Qubit" },
    { slug: "beam-splitter", term: "Beam Splitter" },
    { slug: "single-photon-detector", term: "Single-Photon Detector" },
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
    { slug: "coherent-state", term: "Coherent State" },
  ],
  misconceptions: [
    "An attenuated laser is not a single-photon source. Its photon number is Poissonian, so dimming it reduces two-photon events only together with one-photon events.",
    "High purity does not imply indistinguishability. A source can emit exactly one photon per pulse whose colour or timing varies from pulse to pulse, which ruins interference.",
    "Extraction efficiency is not system efficiency. Somaschi et al. report 65% extraction but 15.4% measured brightness; Tomm et al. define efficiency at the output of the final fibre.",
    "Two photons emitted 1 ns apart interfering well does not prove that photons microseconds apart will. Tomm et al. tested both and found equally high visibility at 1.5 µs separation.",
  ],
  comparison: [
    "Parametric down-conversion: probabilistic pairs, heralded; excellent indistinguishability but multi-pair events force low brightness (Somaschi et al.).",
    "Quantum dots: on-demand; purity and indistinguishability now near unity in the best devices, with efficiency the main frontier.",
    "Attenuated lasers: easy and bright, but their photon number is Poissonian, so they never give exactly one photon per pulse.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Somaschi et al. (2016)", value: "Indistinguishability 0.9956 ± 0.0045, g⁽²⁾(0) = 0.0028 ± 0.0012, extraction 65%, brightness 0.154 ± 0.015" },
    { label: "Ding et al. (2016)", value: "Extraction 66%, purity 99.1%, indistinguishability 98.5%, π-pulse resonant excitation" },
    { label: "Tomm et al. (2021)", value: "57% probability of a photon at the output of the final fibre; g⁽²⁾(0) = 2.1%; HOM visibility 96.7% (corrected)" },
    { label: "Purcell effect (Tomm et al.)", value: "Lifetime 47.5 ps on cavity resonance vs 520 ps far detuned; F_P = 10 quoted" },
    { label: "Scaling", value: "N-photon events scale as ηᴺ, exponential in photon number (Tomm et al.)" },
  ],
  article: [
    {
      h: "Three numbers that define a source",
      p: [
        "Efficiency, purity and indistinguishability each fail in a different way. Low efficiency means most triggers produce nothing at the output, and multi-photon experiments, which need every photon, become exponentially slow. Poor purity means some triggers produce two photons, which counts as an error in protocols that assume one. Poor indistinguishability means photons carry which-path information in their frequency, timing or shape, and two-photon interference, the core operation of photonic quantum computing, weakens.",
        "Somaschi et al. (2016) describe the trade-off that motivated quantum-dot sources: parametric down-conversion sources had the best indistinguishability but intrinsically produce multi-photon events, so they must be run at very low brightness to keep purity high. No source had yet combined near-unity indistinguishability and purity with high brightness.",
      ],
      formula: ["photon rate at output = η · f", "P(N photons in N time bins or sources) = ηᴺ", "V_corrected ≈ (1 + 2g⁽²⁾(0)) · V_raw   (Tomm et al.)"],
    },
    {
      h: "Quantum dots in cavities",
      p: [
        "A quantum dot is a nanoscale island of semiconductor that traps an electron and a hole, giving discrete energy levels like an atom. Driven by a short resonant laser pulse (a π pulse), it is excited once and emits one photon. On its own it would emit in all directions and be broadened by fluctuating charges nearby. Two engineering steps fix this. A microcavity (a micropillar or an open, tunable cavity) shortens the emission lifetime through the Purcell effect and funnels light into one mode, and electrical gating stabilises the charge environment.",
        "Ding et al. (2016) used pulsed resonant excitation of a dot in a micropillar to reach 66% extraction efficiency, 99.1% purity and 98.5% indistinguishability at once. Somaschi et al. (2016) used electrically controlled cavities and showed that an applied bias cancels charge-noise effects, reaching an indistinguishability of 0.9956 ± 0.0045 and g⁽²⁾(0) = 0.0028 ± 0.0012, with 65% extraction and a measured brightness of 0.154 ± 0.015, which they describe as 20 times brighter than any source of equal quality.",
      ],
    },
    {
      h: "Efficiency at the end of the fibre",
      p: [
        "Tomm et al. (2021) used gated quantum dots in an open, tunable microcavity, whose output matches a standard single-mode fibre well. On cavity resonance the dot's decay time was 47.5 ps, against 520 ps far detuned; they quote a Purcell factor of 10 and an 86% probability of emission into the chosen polarised mode. On π-pulse excitation, a photon appeared at the output of the final optical fibre with probability 53 ± 3% for one dot and 57 ± 3% for another, measured from the photon flux at a 76.3 MHz repetition rate.",
        "Their purity was g⁽²⁾(0) = 2.1%, limited by 0.3% of laser light leaking into the detection channel and by double excitation. For two photons emitted 1 ns apart the raw HOM visibility was 91.6%, or 92.5% after correcting for the interferometer; correcting for g⁽²⁾(0) gave a photon overlap of about 96.7%. Photons 1.5 µs apart interfered equally well, showing that strings of thousands of photons stay coherent, and the photon flux was shot-noise limited over an hour.",
      ],
      table: {
        head: ["Source", "Efficiency figure", "Purity", "Indistinguishability"],
        rows: [
          ["Ding et al. (2016)", "66% extraction", "99.1% (g⁽²⁾ ≈ 0.009)", "98.5%"],
          ["Somaschi et al. (2016)", "65% extraction, 15.4% brightness", "g⁽²⁾ = 0.0028", "0.9956"],
          ["Tomm et al. (2021)", "53–57% at fibre output", "g⁽²⁾ = 0.021", "≈ 96.7% (corrected HOM)"],
        ],
        caption: "As reported by each paper. The efficiency figures are defined at different points of the optical path, so they are not directly comparable.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Why efficiency dominates multi-photon experiments",
      setup: "If each of N time bins (or N sources) must deliver a photon, the success probability is ηᴺ. Compare η = 0.57 (Tomm et al., fibre output) and η = 0.154 (Somaschi et al., measured brightness) for N = 2, 5, 10 and 20.",
      steps: [
        "η = 0.57: N = 2 → 0.325; N = 5 → 0.060; N = 10 → 3.6 × 10⁻³; N = 20 → 1.3 × 10⁻⁵.",
        "η = 0.154: N = 2 → 0.024; N = 5 → 8.7 × 10⁻⁵; N = 10 → 7.5 × 10⁻⁹; N = 20 → 5.6 × 10⁻¹⁷.",
        "Ratio at N = 10: 3.6 × 10⁻³ / 7.5 × 10⁻⁹ ≈ 480,000.",
      ],
      result: "A 3.7-fold difference in efficiency becomes a factor of about half a million at ten photons. Detector efficiency multiplies in the same way. QuantumAtlas arithmetic.",
    },
    {
      title: "Photon rate from Tomm et al.'s source",
      setup: "At a 76.3 MHz repetition rate and 57% system efficiency, how many photons per second leave the fibre?",
      steps: [
        "76.3 × 10⁶ × 0.57 = 4.35 × 10⁷ photons per second.",
        "Detector efficiency and dead time then reduce the counted rate further.",
      ],
      result: "About 43 million photons per second from one dot, before detector losses. QuantumAtlas arithmetic.",
    },
    {
      title: "Correcting HOM visibility for multi-photon emission",
      setup: "Using Tomm et al.'s rule V ≈ (1 + 2g⁽²⁾(0))·V_raw, how large is the correction for g⁽²⁾(0) = 0.021 and for Somaschi et al.'s 0.0028?",
      steps: [
        "1 + 2 × 0.021 = 1.042: a 4.2% relative correction.",
        "1 + 2 × 0.0028 = 1.0056: a 0.56% relative correction.",
      ],
      result: "The purer the source, the closer raw visibility is to the true photon overlap. QuantumAtlas arithmetic.",
    },
    {
      title: "How much faster does the cavity make emission?",
      setup: "Tomm et al. measured 47.5 ps on resonance and 520 ps far detuned.",
      steps: [
        "520 / 47.5 = 10.9.",
        "The paper quotes a Purcell factor F_P = 10 for this dot.",
        "A shorter lifetime means each photon is emitted in a narrower time window, which reduces the effect of slow dephasing and allows higher repetition rates.",
      ],
      result: "An emission rate about ten times faster on resonance.",
    },
  ],
  practice: [
    { q: "What does g⁽²⁾(0) = 0 mean?", a: "The source never emits two photons at once; it is perfectly pure." },
    { q: "Why must parametric down-conversion sources run at low brightness?", a: "They generate pairs at random, and the probability of multiple pairs grows with the pump power, so high brightness brings more multi-photon errors." },
    { q: "A source has η = 0.8. What is the probability that 10 independent triggers all deliver a photon?", a: "0.8¹⁰ ≈ 0.107." },
    { q: "Why did Somaschi et al. apply an electrical bias to their devices?", a: "To cancel charge-noise effects from nearby surfaces, which otherwise limit indistinguishability." },
    { q: "Why test interference between photons separated by 1.5 µs, not only 1 ns?", a: "Applications use long strings of photons; slow drifts could make distant photons distinguishable even when neighbouring ones interfere well." },
  ],
  tryIt: [
    { label: "Photonic Qubit Lab", href: "/photonic-lab" },
    { label: "Guide: distinguishability and imperfect photons", href: "/photonic-lab/distinguishability-and-imperfect-photons" },
    { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
  ],
  sources: [
    { label: "N. Somaschi et al., “Near optimal single photon sources in the solid state”, Nature Photonics 10, 340 (2016)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1510.06499" },
    { label: "X. Ding et al., “On-demand single photons with high extraction efficiency and near-unity indistinguishability from a resonantly driven quantum dot in a micropillar”, Phys. Rev. Lett. 116, 020401 (2016)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1601.00284" },
    { label: "N. Tomm et al., “A bright and fast source of coherent single photons” (arXiv:2007.12654)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the 53–57% system efficiency, lifetimes, Purcell factor, β, g⁽²⁾ and HOM values.", href: "https://arxiv.org/abs/2007.12654" },
    { label: "QuantumAtlas calculation", note: "ηᴺ scaling, photon rates and visibility corrections computed with NumPy on 9 December 2026." },
  ],
};
