import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quasiparticlePoisoning: DictionaryTerm = {
  slug: "quasiparticle-poisoning",
  term: "Quasiparticle Poisoning",
  shortDefinition: "Errors in superconducting qubits caused by quasiparticles, the broken halves of Cooper pairs, tunnelling across Josephson junctions. Each tunnelling event can flip the qubit, shift its frequency or change its charge parity, and bursts of quasiparticles from radiation can disable a whole chip for milliseconds.",
  category: "Hardware & Errors",
  definition: "In a superconductor, electrons pair up into Cooper pairs, and it costs a definite amount of energy, the superconducting gap, to break a pair. At the millikelvin temperatures of a quantum computer, thermal energy should break almost none. Yet experiments consistently find far more broken pairs, called quasiparticles, than thermal equilibrium predicts. When a quasiparticle tunnels across a qubit's Josephson junction, it can take energy from the qubit (relaxation), give energy to it (spurious excitation), or change the number of electrons on an island by one, which flips the charge parity and shifts the frequency of charge-sensitive qubits. Several sources have been identified: stray infrared light, radioactive materials near the device and cosmic-ray muons. The last two do something especially harmful: one particle hit deposits energy in the chip substrate, the energy spreads as phonons, breaks pairs across the whole chip at once, and raises error rates on many qubits simultaneously for tens of milliseconds. Correlated bursts like these are a serious problem for error correction, which assumes errors are rare and independent.",
  technicalDefinition: "Quasiparticles (QPs) are fermionic excitations of a superconductor with energy at least the gap Δ. Their density x_qp (normalised to the Cooper-pair density) in qubits is observed to be orders of magnitude above the BCS thermal-equilibrium value. QP tunnelling across a junction couples to the qubit's phase and causes transitions |1⟩→|0⟩ and, for 'hot' QPs with energy above Δ + hf_q, |0⟩→|1⟩; in offset-charge-sensitive transmons it also switches the island's charge parity, shifting f_q by the charge dispersion. Ionizing radiation (gamma rays from environmental radioactivity, cosmic-ray muons) deposits energy in the substrate as high-energy phonons, which break Cooper pairs throughout the chip, producing a burst of QPs and a chip-wide, temporally correlated increase in T₁ errors that decays on a millisecond timescale. Mitigations studied in the sources below include radiation shielding and operation in a deep-underground, lead-shielded cryostat; McEwen et al. stress that mitigation is necessary for quantum computing to scale.",
  analogy: "A dance floor of couples moving in perfect step, which is the superconductor. A few people who have lost their partners wander around and bump into things; those are quasiparticles. Normally there should be almost none. But every so often someone drops a tray of glasses at the edge of the room (a cosmic ray), and for a while half the couples break apart and stumble into everyone else.",
  useCases: [
    "Explaining residual excited-state population and T₁ limits",
    "Diagnosing chip-wide correlated error bursts",
    "Motivating radiation shielding and underground test facilities",
    "Planning error-correction experiments around rare, chip-wide events",
  ],
  relatedTerms: [
    { slug: "correlated-errors", term: "Correlated Errors" },
    { slug: "charge-noise", term: "Charge Noise" },
    { slug: "transmon", term: "Transmon" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "josephson-junction", term: "Josephson Junction" },
    { slug: "surface-code", term: "Surface Code" },
  ],
  misconceptions: [
    "Quasiparticles are not thermal leftovers that colder fridges remove. Their observed density is far above the thermal-equilibrium value, so they come from non-equilibrium sources.",
    "Quasiparticle errors are not always independent. Radiation-induced bursts affect most of a chip at once.",
    "Quasiparticles do not only cause decay. Hot quasiparticles can excite the qubit, and tunnelling changes the charge parity.",
    "Radiation is not a distant future concern only. It has been measured to limit coherence at the millisecond level and to cause chip-wide failures in current processors.",
  ],
  comparison: [
    "Quasiparticle errors versus dielectric (TLS) loss: QPs act through the junction and can be bursty and chip-wide; TLS loss is local and frequency-specific.",
    "Infrared-generated versus radiation-generated QPs: infrared raises a steady background; radiation produces sudden, correlated bursts.",
    "Charge-parity switching versus offset-charge drift: parity switches are jumps of one electron charge on an island; offset drift comes from the environment's charges.",
    "Reducing the rate versus reducing the impact: shielding and underground operation lower how often bursts happen; how much each burst damages a computation depends on device and architecture design.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Ristè et al. 2013", value: "First real-time observation of QP tunnelling in a transmon; contributions in the millisecond range" },
    { label: "Serniak et al. 2018", value: "QP-induced excitation dominates residual excited population; QPs alone would limit T₁ to ≈ 200 µs" },
    { label: "Vepsäläinen et al. 2020", value: "Ionizing radiation would limit such qubits to millisecond coherence" },
    { label: "Cardani et al. 2021", value: "Underground, lead-shielded: burst rate down by a factor of 50" },
    { label: "McEwen et al. 2022", value: "Radiation bursts saturate a 26-qubit patch; recovery time constant ≈ 25 ms" },
  ],
  article: [
    {
      h: "More quasiparticles than there should be",
      p: [
        "Vepsäläinen et al. (Nature 584, 551, 2020) open with the central puzzle: the density of broken Cooper pairs in superconducting qubits is empirically orders of magnitude greater than the BCS thermal-equilibrium prediction. Earlier work had shown that infrared photons raise the density, but even well-isolated systems remained above expectations. They provide evidence that ionizing radiation from environmental radioactive materials and cosmic rays contributes to the excess, at a level that would ultimately limit qubits of the type they measured to coherence times in the millisecond regime, and that radiation shielding correlates with longer coherence.",
        "Two earlier experiments set the scale for steady quasiparticle effects in transmons. Ristè et al. (Nature Communications 4, 1913, 2013) made the first real-time observation of quasiparticle tunnelling in a transmon and found contributions to relaxation and pure dephasing in the millisecond range, concluding that tunnelling would not limit coherence for at least another order of magnitude beyond the 100 µs state of the art at the time. Serniak et al. (PRL 121, 157701, 2018) correlated qubit transitions with charge-parity switches in an offset-charge-sensitive transmon. Quasiparticle-induced excitation events were the dominant cause of the residual excited-state population in their samples; the observed quasiparticles alone would limit T₁ to about 200 µs, and excitations outnumbered relaxations, meaning the quasiparticles were hotter than their density would suggest.",
      ],
    },
    {
      h: "Bursts from radiation",
      p: [
        "McEwen et al. (Nature Physics 18, 107, 2022) describe the mechanism in a large processor: an impinging particle ionizes the substrate, which radiates high-energy phonons, which create a burst of quasiparticles that destroy qubit coherence throughout the device. Using 26 qubits of a Google Sycamore processor in a rapid repeated preparation–idle–measurement experiment (1 µs idle, one cycle every 100 µs), they saw the number of simultaneous decay errors jump from a baseline of about 4 to about 24, effectively saturating the chip, then return to baseline with a time constant of about 25 ms, much longer than a 1 µs error-correction round.",
        "Wilen et al. (Nature 594, 369, 2021) found that charge fluctuations on a multiqubit chip were correlated over more than 600 µm and that discrete charge jumps came with strong, chip-wide transient drops in T₁. They explained both by the charging and phonon-mediated quasiparticle poisoning that follow absorption of gamma rays and cosmic-ray muons in the substrate. Cardani et al. (Nature Communications 12, 2733, 2021) moved superconducting resonators into a deep-underground, lead-shielded cryostat and found the quasiparticle burst rate fell by a factor of fifty and dissipation by up to a factor of four.",
      ],
      table: {
        head: ["Study", "System", "Key reported result"],
        rows: [
          ["Ristè et al. 2013", "Transmon, real-time parity tracking", "QP effects on T₁ and T_φ in the millisecond range"],
          ["Serniak et al. 2018", "Offset-charge-sensitive transmon", "QP excitation dominates residual |1⟩ population; T₁ limit ≈ 200 µs"],
          ["Vepsäläinen et al. 2020", "Transmons with radiation source and shielding", "Radiation limits coherence to milliseconds"],
          ["Wilen et al. 2021", "Multiqubit chip", "Charge noise correlated over > 600 µm; chip-wide T₁ drops"],
          ["Cardani et al. 2021", "Resonators underground", "Burst rate ÷ 50; dissipation ÷ up to 4"],
          ["McEwen et al. 2022", "26 qubits of a Sycamore chip", "Bursts saturate the patch; ≈ 25 ms recovery"],
        ],
        caption: "Results as stated in each paper's abstract (and, for McEwen et al., the Fig. 1 caption), opened 9 December 2026.",
      },
    },
    {
      h: "Why error correction cares",
      p: [
        "A surface code tolerates a few scattered errors per round. A burst that raises the error rate on most of a patch at once, and keeps it high for many milliseconds, breaks the independence assumption that makes logical error rates fall exponentially with distance. McEwen et al. state this directly: energetic impacts violate both the 'small' and the 'uncorrelated' assumptions. The worked examples below put the timescales in error-correction units.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How many QEC rounds does one burst spoil?",
      setup: "A burst decays with a time constant of 25 ms (McEwen et al.). A surface code runs rounds every 1.1 µs. How many rounds pass in one time constant, and in three?",
      steps: [
        "25 ms / 1.1 µs ≈ 22,700 rounds",
        "Three time constants (excess reduced to about 5%): ≈ 68,000 rounds",
      ],
      result: "One particle hit affects tens of thousands of consecutive rounds. A decoder cannot correct a chip-wide error rate that high for that long, so the rate of such events, and their reach, have to be reduced.",
    },
    {
      title: "Fraction of qubits in error during a burst",
      setup: "In McEwen et al.'s 26-qubit experiment, the number of simultaneous errors rose from about 4 to about 24. What fraction of qubits is that, before and during the burst?",
      steps: [
        "Baseline: 4/26 = 15% (with 1 µs idle and readout errors included)",
        "Peak: 24/26 = 92%",
      ],
      result: "At its peak a burst puts almost every qubit in error in the same cycle. The baseline 15% reflects the experiment's sensitive design (it counts decay plus readout errors), not a typical gate error rate.",
    },
    {
      title: "Effect of shielding on event rate",
      setup: "Cardani et al. report a fifty-fold reduction in burst rate underground with lead shielding. If a device saw one burst every 10 s at the surface (an illustrative rate, not a quoted one), how often would it see one underground?",
      steps: [
        "10 s × 50 = 500 s",
        "Fraction of time within one 25 ms time constant of a burst: 0.025/10 = 0.25% at the surface, 0.005% underground",
      ],
      result: "Shielding does not remove bursts, but it makes them rare enough that a long computation might fit between them. The illustrative surface rate is only to show the arithmetic.",
    },
    {
      title: "How long until the excess decays?",
      setup: "If the excess error count after a burst falls exponentially with τ = 25 ms, how long until an excess of 20 errors falls to 1?",
      steps: [
        "20 e^{−t/τ} = 1",
        "t = τ ln 20 = 25 ms × 3.0 = 75 ms",
      ],
      result: "About 75 ms, or roughly 68,000 rounds at 1.1 µs, before the chip is back near its baseline.",
    },
  ],
  practice: [
    { q: "What is a quasiparticle in a superconductor?", a: "An excitation formed when a Cooper pair is broken; it costs at least the superconducting gap energy." },
    { q: "Name three sources of excess quasiparticles.", a: "Stray infrared radiation, environmental radioactivity (gamma rays) and cosmic-ray muons." },
    { q: "What did Serniak et al. find caused the residual excited-state population?", a: "Quasiparticle-induced excitation events." },
    { q: "What recovery time constant did McEwen et al. observe after a burst?", a: "About 25 ms." },
    { q: "By what factor did underground, lead-shielded operation reduce the burst rate in Cardani et al.?", a: "Fifty." },
    { q: "Why are radiation bursts worse for error correction than the same number of independent errors?", a: "They hit many qubits at once for many rounds, violating the assumption of independent errors that gives exponential suppression with distance." },
    { q: "Over what distance were charge fluctuations correlated in Wilen et al.?", a: "More than 600 µm." },
  ],
  tryIt: [
    { label: "Correlated Errors", href: "/dictionary/correlated-errors" },
    { label: "Charge Noise", href: "/dictionary/charge-noise" },
  ],
  sources: [
    { label: "A. Vepsäläinen et al., “Impact of ionizing radiation on superconducting qubit coherence”, Nature 584, 551 (2020)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2001.09190" },
    { label: "M. McEwen et al., “Resolving catastrophic error bursts from cosmic rays in large arrays of superconducting qubits”, Nature Physics 18, 107 (2022)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the 26-qubit, 4 → 24 errors and 25 ms figures (Fig. 1 caption).", href: "https://arxiv.org/abs/2104.05219" },
    { label: "C. D. Wilen et al., “Correlated charge noise and relaxation errors in superconducting qubits”, Nature 594, 369 (2021)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2012.06029" },
    { label: "L. Cardani et al., “Reducing the impact of radioactivity on quantum circuits in a deep-underground facility”, Nat. Commun. 12, 2733 (2021)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2005.02286" },
    { label: "K. Serniak et al., “Hot non-equilibrium quasiparticles in transmon qubits”, Phys. Rev. Lett. 121, 157701 (2018)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1803.00476" },
    { label: "D. Ristè et al., “Millisecond charge-parity fluctuations and induced decoherence in a superconducting qubit”, Nat. Commun. 4, 1913 (2013)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1212.5459" },
    { label: "QuantumAtlas calculation", note: "Timescale conversions computed on 9 December 2026; the surface burst rate in one example is illustrative." },
  ],
};
