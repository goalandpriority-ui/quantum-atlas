import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const entanglementDistribution: DictionaryTerm = {
  slug: "entanglement-distribution",
  term: "Entanglement Distribution",
  shortDefinition: "Getting the two halves of an entangled state to two distant places, so that the parties there share entanglement. In practice one or both photons of an entangled pair travel through fibre or free space. Loss grows exponentially with fibre length, which is why record distances use satellites (1,203 km, Yin et al. 2017) or will need quantum repeaters.",
  category: "Cryptography & Communication",
  definition: "Most uses of entanglement in a network, such as entanglement-based QKD, teleportation and distributed sensing, start with the same step: two distant parties must share an entangled pair. The usual way is to make polarisation-entangled photon pairs in a nonlinear crystal and send the photons in different directions. Each photon can be lost along the way, and the pair is useful only if both arrive. In optical fibre, transmission falls exponentially with length, so the rate of shared pairs falls exponentially too. Quality also suffers: dark counts in detectors, stray light and polarisation drift in the fibre all reduce the visibility of the correlations. Three routes are used to go further. Low-loss telecom fibre, with photons near 1550 nm, reaches around 100 km in field tests such as the 96 km Malta–Sicily submarine link. Satellites, whose losses come mostly from the lowest layer of the atmosphere rather than from distance, reached 1,203 km between ground stations. And heralded entanglement between quantum memories, combined with swapping and distillation, is the route to quantum repeaters that beat the exponential loss.",
  technicalDefinition: "A typical source creates |Φ+⟩ = (|HH⟩ + |VV⟩)/√2 by spontaneous parametric down-conversion; the photons enter channels with transmissions η_A and η_B, and coincidences are counted within a time window. The coincidence rate scales as R·η_A·η_B, with R the pair rate, while accidental coincidences from dark counts and multi-pair emission scale differently, so the signal-to-noise ratio falls as the link lengthens. The quality of the distributed state is usually reported as a polarisation visibility V or a CHSH value S. For a Werner-type state with visibility V, S = 2√2·V, the QBER of BBM92-type QKD is (1 − V)/2, and the fidelity with |Φ+⟩ is (1 + 3V)/4. A violation requires V > 1/√2 ≈ 0.707.",
  analogy: "Mailing matching halves of torn banknotes to two cities so the recipients can later prove they hold a pair. The post loses most envelopes, more for longer routes, and you only count a pair when both halves arrive. Sending them by plane over the sea (a satellite) loses far fewer than by a long road, because most losses happen near the ground.",
  useCases: [
    "Entanglement-based QKD (E91, BBM92) between two sites, as in the 96 km Malta–Sicily link",
    "Bell tests over long distances, including space-like separated tests",
    "Supplying entangled pairs for teleportation and entanglement swapping in network experiments",
    "Distributing entanglement between quantum memories as elementary links of a future quantum repeater",
  ],
  relatedTerms: [
    { slug: "heralded-entanglement", term: "Heralded Entanglement" },
    { slug: "entanglement-swapping", term: "Entanglement Swapping" },
    { slug: "entanglement-distillation", term: "Entanglement Distillation" },
    { slug: "quantum-frequency-conversion", term: "Quantum Frequency Conversion" },
    { slug: "satellite-qkd", term: "Satellite QKD" },
    { slug: "quantum-repeater", term: "Quantum Repeater" },
    { slug: "bell-inequality", term: "Bell Inequality" },
  ],
  misconceptions: [
    "Entanglement distribution does not send information faster than light. Each party's results look random on their own; the correlations only show when results are compared over a classical channel.",
    "Amplifiers cannot be used to boost the photons. Amplifying an unknown quantum state would let you copy it; the Malta–Sicily link contained neither repeaters nor amplifiers.",
    "Satellites do not avoid loss. Yin et al. measured 64 to 82 dB total attenuation over the two downlinks, but this was still far lower than fibre over the same distance.",
    "Seeing correlations is not the same as useful entanglement. The distributed state must have high enough visibility: our calculation shows a Werner-type state violates CHSH only for V > 0.707, and the Malta–Sicily link reached about 0.90.",
  ],
  comparison: [
    "Fibre vs satellite: fibre loss grows with every kilometre (about 22 dB over the 96 km submarine cable); satellite downlinks lose mainly in the lower atmosphere, so total loss grows slowly with distance. Yin et al. state their link efficiency at 1,200 km was over 12 orders of magnitude higher than for direct fibre at 0.16 dB/km.",
    "Prepare-and-send vs heralded: SPDC-based distribution does not tell you a pair has arrived until both photons are detected, which destroys them; heralded schemes store entanglement in memories and announce success, which repeaters require.",
    "Entanglement distribution vs prepare-and-measure QKD: BB84 sends single states from one party to the other; entanglement-based schemes place the source in the middle, so each photon travels only part of the distance.",
    "Polarisation vs time-bin encoding: Wengerowsky et al. note that time-bin qubits are used more often in fibre and conventionally regarded as more suitable, but argue polarisation works well because depolarisation is insignificant over ~100 km and polarisation changes are unitary and can be undone.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Fibre field test", value: "96 km submarine cable, Malta–Sicily, ~22 dB loss, 257 pairs/s (Wengerowsky et al. 2018)" },
    { label: "Fibre test quality", value: "CHSH S = 2.421 ± 0.008, QBER 5% ± 0.5%" },
    { label: "Satellite record", value: "1,203 km between ground stations, 1.1 pairs/s, S = 2.37 ± 0.09 (Yin et al. 2017)" },
    { label: "Satellite source", value: "5.9 million pairs/s on board, fidelity 0.907 ± 0.007" },
    { label: "Memory-to-memory", value: "Two Rb atoms over 33 km of fibre, fidelity ≥ 0.622 (van Leent et al. 2021)" },
  ],
  article: [
    {
      h: "Why loss is the central problem",
      p: [
        "Fibre attenuation is quoted in decibels per kilometre. A loss of α dB/km over L km leaves a fraction 10^(−αL/10) of the photons. Because the exponent grows with L, doubling the distance squares the transmission. For a pair whose two photons travel in opposite directions, the coincidence rate falls with the product of both transmissions.",
        "Yin et al. give the stark example: a source producing 10 million pairs per second, sent through two 600 km fibres at 0.2 dB/km, would yield about 10⁻¹⁷ coincidences per second. Our calculation reproduces this: 10⁷ × 10^(−0.2 × 1200/10) = 10⁻¹⁷. At that rate the photons are swamped by detector dark counts long before a pair is seen.",
        "Loss also hurts quality. Dark counts and accidental coincidences stay roughly constant while the true coincidence rate falls, so the visibility, and with it the CHSH value and QKD key rate, drops with distance.",
      ],
      formula: [
        "T = 10^(−α L / 10)",
        "R_coinc ≈ R_pairs · T_A · T_B",
        "S = 2√2 · V,   QBER = (1 − V)/2,   F = (1 + 3V)/4   (Werner-type state)",
      ],
    },
    {
      h: "Two field records",
      p: [
        "Wengerowsky et al. (arXiv:1803.00583) used a 96 km submarine telecom cable between Malta and Sicily. A 775 nm continuous-wave laser pumped a PPLN crystal to produce polarisation-entangled photons near 1550 nm, separated into ITU DWDM channels. One photon was measured locally in Malta and the other sent through a dark fibre of the cable, alongside fibres carrying live classical traffic. The cable introduced about 22 dB of loss and contained no repeaters or amplifiers.",
        "They observed up to 257 ± 4 coincidences per second, visibilities of 86.8% and 94.1% in two bases, and a directly measured CHSH value of 2.421 ± 0.008. The QBER was 5% ± 0.5%, which they compare with the 11% requirement, and they estimate a secure key rate of about 30 bits per second.",
        "Yin et al. (arXiv:1707.01339) put the source on the Micius satellite at about 500 km altitude. It produced 5.9 million pairs per second with fidelity 0.907 ± 0.007 and sent one photon each to Delingha and Lijiang, 1,203 km apart. Total two-downlink attenuation varied from 64 to 82 dB during a pass. They observed an average of 1.1 pairs per second with signal-to-noise ratio about 8:1, a state fidelity of 0.869 ± 0.085, and a CHSH value of 2.37 ± 0.09 under strict Einstein locality conditions. Each night the satellite was in view of both stations for about 275 seconds.",
      ],
      table: {
        head: ["Link", "Distance", "Loss", "Pair rate", "CHSH S"],
        rows: [
          ["Submarine fibre (2018)", "96 km fibre", "~22 dB (one photon)", "257 /s", "2.421 ± 0.008"],
          ["Satellite downlinks (2017)", "1,203 km on ground", "64–82 dB (both photons)", "1.1 /s average", "2.37 ± 0.09"],
          ["Direct fibre, hypothetical", "2 × 600 km at 0.2 dB/km", "240 dB", "10⁻¹⁷ /s", "—"],
        ],
        caption: "First two rows as reported in arXiv:1803.00583 and arXiv:1707.01339; third row is Yin et al.'s example, checked by QuantumAtlas calculation.",
      },
    },
    {
      h: "From photon pairs to memories",
      p: [
        "Distributing photon pairs is enough for entanglement-based QKD, because the parties measure immediately. A network that teleports or computes needs the entanglement to wait, which means it must end up in matter qubits. That is the heralded scheme: each node entangles a memory with a photon, the photons meet in the middle, and a Bell-state measurement swaps the entanglement onto the memories.",
        "Van Leent et al. (arXiv:2111.15526) did this with two rubidium atoms, converting their 780 nm photons to 1,517 nm and sending them through up to 16.5 km of fibre each. They report fidelity lower bounds of 0.830, 0.799, 0.719 and 0.622 for total lengths of 6, 11, 23 and 33 km, and one event every 208 seconds at 33 km.",
        "Beyond a few tens of kilometres, this direct approach also hits the exponential wall. Quantum repeaters split the link into segments, distribute heralded entanglement on each, store it, purify it by distillation and join segments by swapping.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Reproducing the 10⁻¹⁷ per second figure",
      setup: "Yin et al.'s example: source of 10⁷ pairs/s, two fibres of 600 km each at 0.2 dB/km.",
      steps: [
        "Loss per arm: 0.2 × 600 = 120 dB. Both arms together: 240 dB.",
        "Transmission of both photons: 10^(−24).",
        "Coincidence rate: 10⁷ × 10⁻²⁴ = 10⁻¹⁷ per second.",
        "That is about one pair every 3 × 10⁹ years. Even at 0.16 dB/km, our calculation with the satellite's 5.9 × 10⁶ pairs/s gives about 2 × 10⁻³² per second over 1,200 km of fibre each way.",
      ],
      result: "Direct fibre distribution over 1,200 km is hopeless. QuantumAtlas calculation reproducing the paper's figure.",
    },
    {
      title: "What the satellite's attenuation means",
      setup: "QuantumAtlas calculation. Source 5.9 × 10⁶ pairs/s (Yin et al.). Two-downlink attenuation 64 dB at best, 82 dB at worst.",
      steps: [
        "64 dB: 10^(−6.4) × 5.9 × 10⁶ ≈ 2.3 pairs/s.",
        "73 dB (middle): ≈ 0.30 pairs/s.",
        "82 dB: ≈ 0.037 pairs/s.",
        "The paper reports an average of 1.1 pairs/s, within this range. Over a 275-second pass that is roughly 300 pairs.",
      ],
      result: "Even with 64–82 dB of loss, about 300 entangled pairs per night arrive 1,203 km apart. QuantumAtlas calculation from the paper's figures.",
    },
    {
      title: "From visibility to CHSH and QBER",
      setup: "QuantumAtlas calculation for a Werner-type state with visibility V, checked by a NumPy density-matrix simulation of the CHSH settings.",
      steps: [
        "V = 0.9: S = 2√2 × 0.9 = 2.546 (simulation gives the same), QBER = 0.05, F = 0.925.",
        "Malta–Sicily reported QBER 5%, consistent with V ≈ 0.90.",
        "Their best-fit CHSH value 2.534 corresponds to V ≈ 0.896; the directly measured 2.421 to V ≈ 0.856.",
        "At V = 1/√2 ≈ 0.707 the simulation gives S = 2.000: the boundary of a CHSH violation.",
      ],
      result: "One number, the visibility, predicts S, QBER and fidelity for this noise model. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "A fibre has 0.2 dB/km loss. What fraction of photons survive 50 km?",
      a: "10 dB loss, so 10%.",
    },
    {
      q: "The 96 km cable had about 22 dB of loss. What is that per kilometre?",
      a: "22 / 96 ≈ 0.23 dB/km. QuantumAtlas calculation.",
    },
    {
      q: "If the visibility is 0.95, what CHSH value and QBER do you expect for a Werner-type state?",
      a: "S = 2√2 × 0.95 ≈ 2.69; QBER = 0.025.",
    },
    {
      q: "Why can't an optical amplifier be used on an entangled photon in transit?",
      a: "It would amount to copying an unknown quantum state, which the no-cloning theorem forbids; the amplifier adds noise that destroys the entanglement.",
    },
    {
      q: "Why does a satellite help even though the total path is longer than a fibre?",
      a: "Most of the loss happens in the lowest ~10 km of atmosphere, per Yin et al.; the rest of the path is vacuum, so loss grows mainly with beam spreading rather than exponentially with distance.",
    },
  ],
  tryIt: [
    { label: "E91 QKD Lab", href: "/e91-qkd-lab" },
    { label: "Dictionary: satellite QKD", href: "/dictionary/satellite-qkd" },
    { label: "Dictionary: Bell inequality", href: "/dictionary/bell-inequality" },
  ],
  sources: [
    {
      label: "Wengerowsky et al., In-field entanglement distribution over a 96 km-long submarine optical fibre, arXiv:1803.00583",
      note: "arXiv abstract page and PDF opened 9 December 2026. 775 nm pump, ~22 dB loss, no amplifiers, 257 pairs/s, visibilities, CHSH 2.421 and 2.534, QBER 5%, ~30 bit/s key estimate.",
      href: "https://arxiv.org/abs/1803.00583",
    },
    {
      label: "Yin et al., Satellite-based entanglement distribution over 1200 kilometers, arXiv:1707.01339",
      note: "arXiv abstract page and PDF opened 9 December 2026. 1,203 km, 5.9 MHz source, fidelity 0.907 and 0.869, 64–82 dB, 1.1 Hz, S = 2.37, 275 s passes, 10⁻¹⁷/s fibre example, lower-atmosphere loss.",
      href: "https://arxiv.org/abs/1707.01339",
    },
    {
      label: "van Leent et al., Entangling single atoms over 33 km telecom fibre, arXiv:2111.15526",
      note: "arXiv abstract page and PDF opened 9 December 2026. Atom–atom fidelities at 6–33 km and event rate at 33 km.",
      href: "https://arxiv.org/abs/2111.15526",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Fibre transmission figures, satellite pair-rate range, CHSH/QBER/fidelity relations and the density-matrix CHSH check, computed with NumPy on 9 December 2026.",
    },
  ],
};
