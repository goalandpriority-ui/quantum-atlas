import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const satelliteQkd: DictionaryTerm = {
  slug: "satellite-qkd",
  term: "Satellite QKD",
  shortDefinition: "Quantum key distribution in which photons travel between a satellite and ground stations through free space instead of optical fibre. Loss in vacuum grows only with beam spreading, not exponentially with distance, so a satellite can link points more than 1,000 km apart. China's Micius satellite demonstrated satellite-to-ground decoy-state QKD over up to 1,200 km in 2017.",
  category: "Cryptography & Communication",
  definition: "In optical fibre, a fixed fraction of photons is lost for every kilometre, so at 0.2 dB/km a 1,000 km link transmits only one photon in 10²⁰. Free space behaves differently. Above the lower atmosphere, a photon travels through near-vacuum with no absorption; what it loses is geometric, because the beam spreads out and the receiving telescope catches only part of it. That loss grows with the square of the distance rather than exponentially. A satellite in low Earth orbit, a few hundred kilometres up, can therefore send single photons to a ground telescope with losses of a few tens of decibels even at a slant distance of 1,200 km. In trusted-relay mode, as Liao et al. describe it, the satellite runs QKD with a station in one city, stores the key, runs QKD with a second station later in its orbit, and uses one-time-pad encoding so the two stations end up sharing a key. Alternatively, a satellite can send entangled photon pairs to two stations at once; Yin et al. describe this as a way to establish keys between distant locations without relying on a trusted relay. The main practical limits are short passes of a few minutes per night, weather, sunlight (Micius operated at night only to avoid it) and the need for very precise pointing and tracking from a fast-moving platform.",
  technicalDefinition: "In the Micius satellite-to-ground experiment (Liao et al., arXiv:1707.00542), a decoy-state BB84 transmitter on a satellite at about 500 km altitude sends polarisation-encoded weak coherent pulses through a 300 mm Cassegrain telescope with a near-diffraction-limited divergence of about 10 μrad to a 1 m Ritchey–Chrétien telescope at the Xinglong ground station. The beam expands to about 10 m at 1,200 km, giving an estimated diffraction loss of 22 dB; atmospheric absorption and turbulence add 3–8 dB, and pointing error under 3 dB. A cascaded acquiring, pointing and tracking (APT) system locks the link from about 15° elevation. Final keys are computed with the decoy-state method, error correction and privacy amplification, with statistical failure probability 10⁻⁹. In entanglement-distribution mode (Yin et al., arXiv:1707.01339), an on-board source of 5.9 million pairs per second sends one photon each to two stations 1,203 km apart, through two downlinks with total attenuation of 64–82 dB.",
  analogy: "Shouting across a city through a maze of walls versus shining a torch from a hilltop. Through the walls, every extra street absorbs most of what is left. From the hilltop, the beam just widens; the far side still sees a fraction of the light, and that fraction falls slowly with distance.",
  useCases: [
    "Linking cities or countries too far apart for fibre QKD",
    "Trusted-relay key exchange between any two ground stations the satellite passes over",
    "Long-distance entanglement distribution for Bell tests and future quantum networks",
    "Ground-to-satellite quantum teleportation experiments",
  ],
  relatedTerms: [
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
    { slug: "decoy-state", term: "Decoy State" },
    { slug: "bb84-protocol", term: "BB84 Protocol" },
    { slug: "entanglement", term: "Entanglement" },
    { slug: "bell-inequality", term: "Bell Inequality" },
    { slug: "quantum-teleportation", term: "Quantum Teleportation" },
    { slug: "twin-field-qkd", term: "Twin-Field QKD" },
  ],
  misconceptions: [
    "Satellite QKD in trusted-relay mode does not give end-to-end security against the satellite. The satellite holds both keys; Liao et al. describe it as a trustful relay.",
    "Free space is not loss-free. At 1,200 km Liao et al. estimate 22 dB of diffraction loss plus 3–8 dB from the atmosphere; the gain is that loss grows slowly with distance.",
    "Satellite QKD does not beat the repeaterless rate–loss limit. Lucamarini et al. point out that outer space offers a low-loss medium but the key rate per unit of loss is unchanged.",
    "A satellite is not available all the time. Micius collected QKD data for 273 s on the pass reported, at night and in good weather.",
  ],
  comparison: [
    "Satellite QKD vs fibre QKD: fibre loss grows exponentially with length; satellite loss grows roughly with distance squared, so satellites win beyond a few hundred kilometres.",
    "Satellite QKD vs twin-field QKD: TF-QKD changes the rate–loss scaling in fibre to √η; satellite QKD keeps point-to-point scaling but at a much lower loss per kilometre.",
    "Trusted relay vs entanglement-based satellite QKD: in relay mode the satellite knows the keys; in entanglement mode it only distributes pairs and need not be trusted, at the cost of two lossy downlinks at once.",
    "Satellite QKD vs post-quantum cryptography: PQC changes the mathematics and runs on existing networks; satellite QKD needs dedicated optical hardware in orbit and on the ground.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Satellite", value: "Micius, low Earth orbit at about 500 km" },
    { label: "QKD distance", value: "645–1,200 km satellite to ground, Liao et al. 2017" },
    { label: "Key from one reported pass", value: "300,939 secure bits in 273 s, about 1.1 kbit/s" },
    { label: "Entanglement distribution", value: "Stations 1,203 km apart, CHSH S = 2.37 ± 0.09, Yin et al. 2017" },
    { label: "Fibre comparison at 1,200 km", value: "About 20 orders of magnitude lower efficiency at 0.2 dB/km" },
  ],
  article: [
    {
      h: "Why space helps",
      p: [
        "Liao et al. (arXiv:1707.00542) state the problem directly: fibre and terrestrial free-space links have been limited to a few hundred kilometres because channel loss reduces the photon rate exponentially. In space the loss and decoherence are negligible, so the remaining loss is mainly geometric.",
        "The geometric loss depends on telescope size. The Micius transmitter used a 300 mm telescope with a beam divergence of about 10 μrad. At 1,200 km the beam is about 10 m across, and a 1 m receiving telescope catches only a small part of it: the estimated diffraction loss is 22 dB. Atmospheric absorption and turbulence add 3–8 dB, and pointing errors add under 3 dB. To keep background light out, the receiver used a 2 ns timing window, a spectral filter and night-time operation only.",
        "The satellite moves at about 7.6 km/s, so the transmitter and receiver must track each other continuously. Liao et al. used cascaded multi-stage acquiring, pointing and tracking systems at both ends. Transmission began at about 15° elevation and ended at 10° on the other side of the pass; the highest angular velocity, about 1° per second near the top of the pass, caused the largest fluctuations in key rate.",
      ],
      table: {
        head: ["Loss contribution at 1,200 km (Liao et al.)", "Estimate"],
        rows: [
          ["Diffraction (300 mm → 1 m telescopes)", "22 dB"],
          ["Atmospheric absorption and turbulence", "3–8 dB"],
          ["Pointing error", "< 3 dB"],
          ["Fibre of the same length at 0.2 dB/km (for comparison)", "240 dB"],
        ],
        caption: "Satellite figures from Liao et al., arXiv:1707.00542. The fibre figure is a QuantumAtlas calculation.",
      },
    },
    {
      h: "What Micius delivered",
      p: [
        "On the orbit of 19 December 2016, with the satellite between 645 and 1,200 km from the station, the ground station collected 3,551,136 detection events and 1,671,072 sifted key bits in 273 s. The sifted key rate fell from about 12 kbit/s at 645 km to about 1 kbit/s at 1,200 km. The average quantum bit error rate was 1.1%. After error correction and privacy amplification, with a statistical failure probability of 10⁻⁹, the final secure key was 300,939 bits, about 1.1 kbit/s.",
        "Over 23 days of experiments, the shortest satellite-to-station distance on a pass ranged from 507.0 km at 85.7° elevation to 1,034.7 km at 25.0°. The sifted key peaked at 40.2 kbit/s at 530 km. QBERs ranged from 1% to 3%, and weather caused visible variation.",
        "The authors compare this with fibre: at 1,200 km the satellite channel was about 20 orders of magnitude more efficient than 0.2 dB/km fibre. Even with a perfect 10 GHz single-photon source and ideal detectors, a 1,200 km fibre would give about one sifted bit in six million years. They also note that their key analysis, like earlier experiments, does not account for possible side channels from imperfect spatial, temporal and spectral overlap of the sources.",
      ],
    },
    {
      h: "Entanglement from orbit",
      p: [
        "Micius also carried an entangled-photon source. Yin et al. (arXiv:1707.01339) report a source emitting 5.9 million pairs per second with a fidelity of 0.907 ± 0.007, measured on board. Photons were sent to Delingha and Lijiang, 1,203 km apart, through two downlinks whose total length ranged from 1,600 km to 2,400 km.",
        "The combined attenuation of both downlinks ranged from 64 dB to 82 dB. The stations observed an average of 1.1 coincidences per second, with a signal-to-noise ratio of about 8:1, during passes lasting about 275 s. A CHSH Bell test gave S = 2.37 ± 0.09, violating the classical limit of 2 by 4 standard deviations, under strict locality conditions.",
        "They compare this with direct transmission of the same pairs through fibre: the satellite link efficiency was 17 orders of magnitude higher than for 0.2 dB/km fibre and 12 orders higher than for the best commercial 0.16 dB/km fibre. Yin et al. note that such entangled pairs can be used for entanglement-based QKD, a way to establish keys between distant locations without relying on a trusted relay.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Fibre at 1,200 km",
      setup: "Check the paper's 'one sifted bit in six million years' comparison. Standard fibre at 0.2 dB/km; a perfect single-photon source at 10 GHz; ideal detectors; BB84 sifting keeps half.",
      steps: [
        "Loss: 1,200 km × 0.2 dB/km = 240 dB, transmittance 10⁻²⁴.",
        "Detected photons per second: 10¹⁰ × 10⁻²⁴ = 10⁻¹⁴.",
        "Sifted bits per second: 5 × 10⁻¹⁵.",
        "Time per sifted bit: 1/(5 × 10⁻¹⁵) = 2 × 10¹⁴ s, or 6.3 million years.",
      ],
      result: "This matches the paper's statement of about one sifted bit in six million years. QuantumAtlas calculation.",
    },
    {
      title: "Estimating the diffraction loss",
      setup: "Beam divergence about 10 μrad, distance 1,200 km, receiving aperture 1 m (Liao et al.). Treat the beam diameter as divergence × distance and the captured fraction as (aperture / beam diameter)².",
      steps: [
        "Beam diameter ≈ 10 × 10⁻⁶ × 1.2 × 10⁶ m = 12 m (the paper says about 10 m).",
        "Captured fraction for a 12 m beam: (1/12)² = 0.69%, a loss of 21.6 dB.",
        "For a 10 m beam: (1/10)² = 1%, a loss of 20 dB.",
        "The paper's estimate is 22 dB, consistent with this rough model.",
        "Doubling the distance quadruples the beam area, adding only 6 dB, whereas doubling a 1,200 km fibre adds 240 dB.",
      ],
      result: "Geometric spreading explains the diffraction loss to within about 1 dB, and shows why satellites scale so much better than fibre. QuantumAtlas calculation.",
    },
    {
      title: "From detections to secure key on one pass",
      setup: "Liao et al.'s pass of 19 December 2016: 3,551,136 detections, 1,671,072 sifted bits, 300,939 final key bits, 273 s.",
      steps: [
        "Detection rate: 3,551,136/273 ≈ 13,000 per second.",
        "Sifted rate: 1,671,072/273 ≈ 6,120 bit/s; sifting kept 47% of detections, close to the 50% expected for BB84.",
        "Final key rate: 300,939/273 ≈ 1,100 bit/s.",
        "Final key as a fraction of sifted key: 300,939/1,671,072 = 18%. The rest went to error correction, privacy amplification and finite-size margins.",
      ],
      result: "One 4.5-minute pass gave about 300 kbit of secure key, enough for about 1,175 keys of 256 bits. QuantumAtlas calculation from published figures.",
    },
  ],
  practice: [
    {
      q: "Yin et al.'s source emitted 5.9 million pairs per second and the stations saw 1.1 coincidences per second. What overall link efficiency does that imply?",
      a: "1.1/5.9 × 10⁶ ≈ 1.9 × 10⁻⁷, about 67 dB, inside the 64–82 dB range they report.",
    },
    {
      q: "Why does free-space loss grow so much more slowly than fibre loss?",
      a: "In vacuum the photons are not absorbed; the loss comes from the beam spreading, so the captured fraction falls as one over distance squared rather than exponentially.",
    },
    {
      q: "In trusted-relay mode, who can learn the key?",
      a: "The satellite, because it shares a key with each ground station. Security depends on trusting it.",
    },
    {
      q: "What was the average QBER on the reported Micius pass?",
      a: "1.1%.",
    },
    {
      q: "What CHSH value did the 1,203 km entanglement experiment report?",
      a: "S = 2.37 ± 0.09, a violation of S ≤ 2 by 4 standard deviations.",
    },
  ],
  tryIt: [
    { label: "BB84 Quantum Key Lab", href: "/bb84-quantum-key-lab" },
    { label: "E91 QKD Lab: practical E91 systems and loopholes", href: "/e91-qkd-lab/practical-e91-systems-and-loopholes" },
    { label: "Dictionary: decoy state", href: "/dictionary/decoy-state" },
  ],
  sources: [
    {
      label: "Liao et al., Satellite-to-ground quantum key distribution, arXiv:1707.00542",
      note: "arXiv abstract page and PDF opened 9 December 2026. Telescopes, divergence, loss budget, APT, pass data, key sizes, 23-day summary, fibre comparison, trusted relay.",
      href: "https://arxiv.org/abs/1707.00542",
    },
    {
      label: "Yin et al., Satellite-based entanglement distribution over 1200 kilometers, arXiv:1707.01339",
      note: "arXiv abstract page and PDF opened 9 December 2026. Source brightness and fidelity, 1,203 km, 64–82 dB, 1.1 Hz, CHSH 2.37 ± 0.09, 17 and 12 orders of magnitude.",
      href: "https://arxiv.org/abs/1707.01339",
    },
    {
      label: "Ren et al., Ground-to-satellite quantum teleportation, arXiv:1707.00934",
      note: "arXiv abstract page and PDF opened 9 December 2026. Teleportation experiment using the same satellite.",
      href: "https://arxiv.org/abs/1707.00934",
    },
    {
      label: "Lucamarini, Yuan, Dynes and Shields, arXiv:1811.06826",
      note: "arXiv abstract page and PDF opened 9 December 2026. Remark that satellites lower loss but keep the key rate per loss unit.",
      href: "https://arxiv.org/abs/1811.06826",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Fibre comparison, diffraction estimate, per-pass rates and link efficiency computed with NumPy on 9 December 2026.",
    },
  ],
};
