import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const twinFieldQkd: DictionaryTerm = {
  slug: "twin-field-qkd",
  term: "Twin-Field QKD",
  shortDefinition: "A quantum key distribution scheme, proposed by Lucamarini, Yuan, Dynes and Shields at Toshiba in 2018, in which Alice and Bob send phase-encoded weak light pulses to an untrusted middle station where they interfere. A single photon from either side can produce a detection, so the key rate scales with the square root of the channel transmittance, the same scaling as a quantum repeater, without needing one.",
  category: "Cryptography & Communication",
  definition: "Point-to-point QKD has a hard ceiling. Pirandola, Laurenza, Ottaviani and Banchi proved that no protocol over a lossy channel of transmittance η can produce more than −log₂(1 − η) secret bits per channel use, about 1.44η when η is small. Since fibre transmittance falls exponentially with distance, so does any point-to-point key rate. Twin-field QKD gets around this by changing what reaches the middle. In MDI-QKD, a successful event needs one photon from Alice and one from Bob to arrive together, so its rate goes as η_A × η_B = η. In twin-field QKD, Alice and Bob each send a dim optical field with a phase that carries their bit, and the fields interfere at Charlie's beam splitter. Which detector clicks reveals only whether the two phases were equal or opposite. One photon from either side is enough to cause a click, so the rate goes as √η: Alice's half of the line has transmittance √η. The middle station can be run by the eavesdropper, as in MDI-QKD. The price is that two lasers hundreds of kilometres apart must keep their optical phases locked well enough to interfere. With that solved, experiments have pushed fibre QKD past 1,000 km and above the repeaterless bound.",
  technicalDefinition: "In Lucamarini et al. (arXiv:1811.06826), Alice and Bob prepare phase-randomised coherent states whose phases carry a bit value (0 or π) plus a shared-class random phase; pulses whose random phases match after announcement are the 'twins'. Charlie interferes them on a beam splitter; a click in one detector indicates equal bits and in the other opposite bits. Decoy states give a lower bound on the single-photon yield y₁ and an upper bound on the single-photon phase error e₁. The key rate has the form R = Q₁[1 − h(e₁)] − f Q h(E), where Q₁ = p₁|μ y₁. Because single-photon interference rather than a two-photon coincidence heralds the event, y₁ scales as √η and so does R. The repeaterless (PLOB) bound for a pure-loss channel is −log₂(1 − η) (Pirandola et al., arXiv:1510.08863). Later variants such as sending-or-not-sending (SNS) TF-QKD, used by Liu et al. (arXiv:2303.15795), keep the √η scaling with different encodings and security proofs.",
  analogy: "Two people on opposite sides of a long valley each shout one of two notes toward a microphone in the middle. The microphone only reports whether the notes formed a chord or a clash. A faint echo from just one shouter is enough to register, so each voice only has to cross half the valley.",
  useCases: [
    "Fibre QKD beyond 500 km without trusted repeaters",
    "Beating the repeaterless PLOB bound with current technology",
    "Intercity links where an untrusted relay sits between two cities",
    "Testing phase-stabilisation techniques that future quantum networks will need",
  ],
  relatedTerms: [
    { slug: "mdi-qkd", term: "MDI-QKD" },
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
    { slug: "decoy-state", term: "Decoy State" },
    { slug: "quantum-repeater", term: "Quantum Repeater" },
    { slug: "quantum-interference", term: "Quantum Interference" },
    { slug: "coherent-state", term: "Coherent State" },
    { slug: "single-photon-detector", term: "Single-Photon Detector" },
  ],
  misconceptions: [
    "Twin-field QKD does not break any fundamental limit. The PLOB bound applies to point-to-point links; TF-QKD has a middle station, so it is not a point-to-point protocol and the bound applies to each half.",
    "TF-QKD is not a quantum repeater. It has no quantum memory and no entanglement swapping; it only shares the √η scaling of a single-node repeater.",
    "Long distance does not mean high rate. At 1,002 km Liu et al. report 9.53 × 10⁻¹² bits per pulse, about 0.0034 bit/s.",
    "The middle station does not need to be trusted. As in MDI-QKD, its announcement reveals only equal or opposite, and cheating shows up as errors.",
  ],
  comparison: [
    "TF-QKD vs MDI-QKD: both use an untrusted middle node; MDI-QKD needs a two-photon coincidence (rate ∝ η), TF-QKD a single-photon interference (rate ∝ √η).",
    "TF-QKD vs decoy-state BB84: BB84 is point-to-point and capped by the PLOB bound; TF-QKD can exceed that bound at long distance.",
    "TF-QKD vs satellite QKD: satellites reduce loss by sending light through vacuum but, as Lucamarini et al. note, keep the same key rate per loss unit; TF-QKD changes the rate–loss scaling itself.",
    "TF-QKD vs trusted-node networks: trusted nodes extend reach but each node sees the key; TF-QKD's relay sees no key.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Proposed", value: "Lucamarini, Yuan, Dynes, Shields (Toshiba), arXiv:1811.06826 (2018)" },
    { label: "Rate scaling", value: "√η, like a single-node quantum repeater" },
    { label: "Repeaterless bound", value: "−log₂(1 − η) ≈ 1.44η, Pirandola et al., arXiv:1510.08863" },
    { label: "Crossover in proposal", value: "Ideal TF-QKD beats the bound after 200 km; realistic parameters after 340 km" },
    { label: "Fibre record cited here", value: "1,002 km, 9.53 × 10⁻¹² bits/pulse, Liu et al., arXiv:2303.15795" },
  ],
  article: [
    {
      h: "The repeaterless bound and why TF-QKD escapes it",
      p: [
        "Pirandola, Laurenza, Ottaviani and Banchi (arXiv:1510.08863) determined the secret-key capacity of a lossy bosonic channel: K = −log₂(1 − η) bits per use, where η is the transmissivity. For small η this is about 1.44η. No point-to-point protocol, with any amount of two-way classical communication, can do better. Lucamarini et al. call this the rate–distance barrier and note that all QKD experiments before theirs had stayed below it.",
        "The bound is for a single channel from Alice to Bob. With a station in the middle, the relevant channels are Alice to Charlie and Bob to Charlie, each with transmittance √η. If one photon through either half is enough to herald an event, the rate can scale as √η. A quantum repeater achieves this with memories and entanglement swapping; TF-QKD achieves it with single-photon interference.",
        "Lucamarini et al. describe the encoding: dim pulses from two sources, phase-encoded with secret bits, interfere at Charlie's beam splitter. From which detector clicks, Charlie infers whether the bits are equal (00 or 11) or different (01 or 10), but not their values. Their abstract states the key rate scales with the square root of the channel transmittance irrespective of who controls the measuring station.",
      ],
      table: {
        head: ["Distance (0.2 dB/km)", "η", "PLOB bound −log₂(1 − η)", "√η"],
        rows: [
          ["100 km", "1.0 × 10⁻²", "1.45 × 10⁻²", "1.0 × 10⁻¹"],
          ["200 km", "1.0 × 10⁻⁴", "1.44 × 10⁻⁴", "1.0 × 10⁻²"],
          ["300 km", "1.0 × 10⁻⁶", "1.44 × 10⁻⁶", "1.0 × 10⁻³"],
          ["400 km", "1.0 × 10⁻⁸", "1.44 × 10⁻⁸", "1.0 × 10⁻⁴"],
          ["500 km", "1.0 × 10⁻¹⁰", "1.44 × 10⁻¹⁰", "1.0 × 10⁻⁵"],
        ],
        caption: "QuantumAtlas calculation. The √η column shows the scaling only; real TF-QKD rates carry a prefactor well below 1.",
      },
    },
    {
      h: "The engineering problem: phase stability",
      p: [
        "Single-photon interference only works if the two fields have a stable relative phase when they meet. Each fibre arm adds a phase that drifts with temperature and vibration. Lucamarini et al. measured the drift in their test set-up as a standard deviation of 2.4 rad/ms at 100 km total distance and 6.0 rad/ms at 550 km, and note that compensating it requires bright reference pulses and active feedback.",
        "In their proposal the authors model both ideal and realistic systems. The ideal TF-QKD curve crosses the repeaterless bounds after 200 km of standard fibre. With realistic parameters it still surpasses the ideal repeaterless bound after 340 km. They describe the noise as manageable even at 550 km.",
        "Later experiments solved the phase problem with narrow-linewidth lasers, phase references interleaved with the signal and careful filtering. Liu et al. (arXiv:2303.15795) used the sending-or-not-sending variant with ultra-low-noise superconducting nanowire detectors, reducing system noise to about 0.02 Hz, with dark counts measured at 0.014 Hz, over ultra-low-loss fibre with average attenuation below 0.157 dB/km.",
      ],
    },
    {
      h: "The 1,002 km experiment in numbers",
      p: [
        "Liu et al. tested total fibre lengths from 202 km to 1,002 km, corresponding to 31.6 dB to 156.5 dB of loss, in a symmetric set-up (500 km and 502 km arms in the longest case). At 1,002 km they sent 1.02 × 10¹⁴ signal pulses and obtained an asymptotic key rate of 9.53 × 10⁻¹² bits per pulse, about 0.0034 bit/s. With finite-size effects included, the longest distance with positive key was 952 km at 8.75 × 10⁻¹² bits per pulse.",
        "Their measured rates exceed the PLOB bound, computed with perfect detection efficiency at Charlie, for every distance of 398 km or more. At 202 km, with parameters optimised for shorter distance, the key rate reached 47.06 kbit/s.",
        "These numbers show both sides of TF-QKD: the scaling advantage is real and measured, but the absolute rate at 1,000 km is about 12 bits per hour (0.0034 bit/s × 3,600 s).",
      ],
      table: {
        head: ["Quantity (Liu et al., 1,002 km)", "Value"],
        rows: [
          ["Total loss", "156.5 dB"],
          ["Signal pulses sent", "1.02 × 10¹⁴"],
          ["Key rate per pulse (asymptotic)", "9.53 × 10⁻¹²"],
          ["Key rate per second", "0.0034 bit/s"],
          ["System noise", "About 0.02 Hz"],
          ["Longest distance with finite-size key", "952 km (8.75 × 10⁻¹² per pulse)"],
        ],
        caption: "From Liu et al., arXiv:2303.15795, abstract and main text.",
      },
    },
  ],
  workedExamples: [
    {
      title: "How far above the PLOB bound is the 1,002 km result?",
      setup: "Liu et al. report 156.5 dB total loss and 9.53 × 10⁻¹² bits per pulse at 1,002 km.",
      steps: [
        "η = 10^{−156.5/10} = 2.24 × 10⁻¹⁶.",
        "PLOB bound: −log₂(1 − η) ≈ 1.44 × 2.24 × 10⁻¹⁶ = 3.20 × 10⁻¹⁶ bits per use.",
        "Ratio of measured rate to bound: 9.53 × 10⁻¹² / 3.20 × 10⁻¹⁶ ≈ 3.0 × 10⁴.",
        "For comparison, √η = 1.50 × 10⁻⁸, so the measured rate is about 6.4 × 10⁻⁴ times √η: the scaling is √η, but the prefactor is small.",
        "The paper's reported 0.0034 bit/s divided by 9.53 × 10⁻¹² gives an effective signal rate of about 3.6 × 10⁸ pulses per second.",
      ],
      result: "The experiment beats the repeaterless limit by a factor of about 30,000 at 1,002 km, even though its absolute rate is tiny. QuantumAtlas calculation from published figures.",
    },
    {
      title: "Where a √η protocol overtakes the bound",
      setup: "Model a TF-QKD rate as R = c√η with an illustrative prefactor c, and the PLOB bound as 1.44η for small η. They cross when c√η = 1.44η, that is √η = c/1.44.",
      steps: [
        "c = 1.44 × 10⁻² (illustrative): crossover at √η = 10⁻², η = 10⁻⁴, 40 dB, 200 km at 0.2 dB/km.",
        "c = 5.7 × 10⁻⁴: crossover at √η = 3.98 × 10⁻⁴, η = 1.58 × 10⁻⁷, 68 dB, 340 km.",
        "These two values of c reproduce the 200 km and 340 km crossovers that Lucamarini et al. give for ideal and realistic systems.",
        "Each factor of 10 lost in c pushes the crossover out by 20 dB, 100 km of standard fibre.",
      ],
      result: "Beating the bound is guaranteed at long enough distance; how soon depends on the protocol's efficiency. QuantumAtlas calculation; the prefactors are back-calculated, not quoted.",
    },
    {
      title: "Rate scaling per 100 km",
      setup: "Compare how much rate each scheme loses for every 100 km of 0.2 dB/km fibre (20 dB).",
      steps: [
        "Point-to-point BB84 or the PLOB bound: rate ∝ η, so each 100 km costs a factor of 100.",
        "MDI-QKD: rate ∝ η_A η_B = η, also a factor of 100.",
        "TF-QKD: rate ∝ √η, so each 100 km costs a factor of 10.",
        "Over 500 km the difference is 10¹⁰ for point-to-point versus 10⁵ for TF-QKD.",
      ],
      result: "Halving the exponent of loss is what moves TF-QKD from hundreds to over a thousand kilometres. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "What is the PLOB bound for η = 10⁻⁶?",
      a: "−log₂(1 − 10⁻⁶) ≈ 1.44 × 10⁻⁶ bits per channel use.",
    },
    {
      q: "Why does TF-QKD scale as √η while MDI-QKD scales as η?",
      a: "MDI-QKD needs a photon from both Alice and Bob to arrive (probability η_A η_B = η). TF-QKD needs one photon from either side to arrive at the middle, through a half-length channel of transmittance √η.",
    },
    {
      q: "What does Charlie learn from a click?",
      a: "Only whether Alice's and Bob's bits are equal or different, not their values.",
    },
    {
      q: "Liu et al. report 31.6 dB for 202 km. What average attenuation does that imply?",
      a: "31.6/202 ≈ 0.156 dB/km, consistent with their ultra-low-loss fibre below 0.157 dB/km.",
    },
    {
      q: "Why is phase stabilisation the main experimental difficulty?",
      a: "The two fields must interfere with a stable relative phase after travelling hundreds of kilometres through separate fibres, which drift by radians per millisecond (2.4 rad/ms at 100 km in Lucamarini et al.'s set-up).",
    },
  ],
  tryIt: [
    { label: "Dictionary: MDI-QKD", href: "/dictionary/mdi-qkd" },
    { label: "Dictionary: quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "BB84 Quantum Key Lab: BB84 in real systems", href: "/bb84-quantum-key-lab/bb84-in-real-systems" },
  ],
  sources: [
    {
      label: "Lucamarini, Yuan, Dynes and Shields, Overcoming the rate-distance barrier of quantum key distribution without using quantum repeaters, arXiv:1811.06826",
      note: "arXiv abstract page and PDF opened 9 December 2026. Scheme, √η scaling, 200 km and 340 km crossovers, 550 km, phase drift figures.",
      href: "https://arxiv.org/abs/1811.06826",
    },
    {
      label: "Pirandola, Laurenza, Ottaviani and Banchi, Fundamental limits of repeaterless quantum communications, arXiv:1510.08863",
      note: "arXiv abstract page and PDF opened 9 December 2026. Secret-key capacity −log₂(1 − η) and 1.44η scaling.",
      href: "https://arxiv.org/abs/1510.08863",
    },
    {
      label: "Liu et al., Experimental twin-field quantum key distribution over 1000 km fiber distance, arXiv:2303.15795",
      note: "arXiv abstract page and PDF opened 9 December 2026. SNS-TF-QKD, 1,002 km, losses, pulses sent, key rates, noise, PLOB comparison.",
      href: "https://arxiv.org/abs/2303.15795",
    },
    {
      label: "Lo, Curty and Qi, Measurement device independent quantum key distribution, arXiv:1109.1473",
      note: "arXiv abstract page and PDF opened 9 December 2026. The MDI architecture TF-QKD builds on.",
      href: "https://arxiv.org/abs/1109.1473",
    },
    {
      label: "QuantumAtlas calculation",
      note: "PLOB and √η table, ratio of the 1,002 km result to the bound, crossover arithmetic, computed with NumPy on 9 December 2026.",
    },
  ],
};
