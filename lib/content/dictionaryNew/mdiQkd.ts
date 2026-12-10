import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const mdiQkd: DictionaryTerm = {
  slug: "mdi-qkd",
  term: "MDI-QKD",
  shortDefinition: "Measurement-device-independent quantum key distribution: Alice and Bob each send weak laser pulses to an untrusted relay in the middle, which performs a Bell-state measurement and announces the result. Because Alice and Bob never measure anything themselves, every attack on detectors is removed from the security analysis. Proposed by Lo, Curty and Qi in 2012.",
  category: "Cryptography & Communication",
  definition: "Most real-world attacks on QKD have targeted the detectors rather than the theory: blinding single-photon detectors with bright light, exploiting their timing, or using their efficiency mismatch. MDI-QKD removes the detectors from what has to be trusted. Alice and Bob both act as senders. Each prepares one of the four BB84 polarisation states at random, using phase-randomised weak laser pulses with decoy intensities, and sends it to a third party, Charlie, who may be the eavesdropper. Charlie interferes the two pulses on a beam splitter and announces whether a Bell-state measurement succeeded and which Bell state he saw. If Alice and Bob used the same basis, that announcement tells each of them how their bits relate, but tells Charlie nothing about the bits themselves. A dishonest Charlie can cause errors or refuse to report, but cannot learn the key without being detected, because the security argument never assumes his measurement is honest. The cost is that both pulses must arrive and interfere, so photons from two independent lasers have to be indistinguishable in time, frequency and polarisation. MDI-QKD has become a standard architecture for long fibre links and for networks in which the central node is shared by many users.",
  technicalDefinition: "In the Lo–Curty–Qi protocol (arXiv:1109.1473), Alice and Bob send phase-randomised weak coherent pulses in BB84 states with decoy intensities. A relay interferes them on a 50:50 beam splitter followed by polarising beam splitters and four detectors; clicks in two detectors of orthogonal polarisation project onto |ψ⁻⟩ = (|HV⟩ − |VH⟩)/√2 or |ψ⁺⟩ = (|HV⟩ + |VH⟩)/√2. This linear-optics setup identifies only two of the four Bell states, which suffices for security. After sifting, one party flips bits except when both used the diagonal basis and the relay reported |ψ⁺⟩. With the rectilinear basis for key and the diagonal basis for testing, the key rate is R = Q^{1,1}_rect [1 − H(e^{1,1}_diag)] − Q_rect f(E_rect) H(E_rect), where Q^{1,1}_rect is the gain when both send single photons, e^{1,1}_diag the single-photon-pair error rate in the diagonal basis (both estimated with decoy states), and Q_rect, E_rect the observed rectilinear gain and error rate.",
  analogy: "Two people each drop a sealed coloured card into a sorting machine run by a stranger. The machine only reports 'same' or 'different'. Knowing your own card and the report, you learn the other person's card; the stranger, who never sees either card, learns nothing, and if the machine lies, test rounds reveal it.",
  useCases: [
    "Long-distance fibre QKD without trusting the detectors",
    "Star-shaped networks where many users connect to a shared, untrusted central relay",
    "Closing detector side channels such as blinding and time-shift attacks in deployed systems",
    "A stepping stone to twin-field QKD, which keeps the untrusted middle node",
  ],
  relatedTerms: [
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
    { slug: "decoy-state", term: "Decoy State" },
    { slug: "bell-state", term: "Bell State" },
    { slug: "bb84-protocol", term: "BB84 Protocol" },
    { slug: "twin-field-qkd", term: "Twin-Field QKD" },
    { slug: "beam-splitter", term: "Beam Splitter" },
    { slug: "single-photon-detector", term: "Single-Photon Detector" },
  ],
  misconceptions: [
    "MDI-QKD is not fully device-independent. Lo, Curty and Qi state that in its simplest form it assumes Alice and Bob prepare their states almost perfectly; only the measurement side is untrusted.",
    "The relay does not need to be honest. It can be run by the eavesdropper; any cheating shows up as errors in the test basis.",
    "The relay does not learn the key. Its announcement says whether bits are equal or opposite, not what they are.",
    "MDI-QKD does not beat the repeaterless rate–loss limit. Its rate still scales with the total transmittance η_A η_B; twin-field QKD, a later variant, is the one that changes the scaling.",
  ],
  comparison: [
    "MDI-QKD vs BB84: BB84 trusts Bob's detectors; MDI-QKD has no trusted measurement, so detector attacks are excluded by design.",
    "MDI-QKD vs device-independent QKD: DI-QKD trusts neither sources nor detectors but needs near-unit detection efficiency; Lo, Curty and Qi cite key rates of order 10⁻¹⁰ bits per pulse for DI-QKD at practical distances, against far higher rates for MDI-QKD.",
    "MDI-QKD vs entanglement-based QKD with a source in the middle: both use a central station, but MDI-QKD reverses the direction, sending light into the middle; its rate is comparable to the entanglement-based bound, per the paper's Figure 2.",
    "MDI-QKD vs twin-field QKD: both use an untrusted middle station; TF-QKD interferes single optical fields so that one photon from either side suffices, giving √η scaling.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Proposed", value: "Lo, Curty and Qi, arXiv:1109.1473 (2012)" },
    { label: "Trust removed", value: "All detector side channels, including ones not yet discovered" },
    { label: "Loss tolerance in the original analysis", value: "More than 40 dB, about 200 km of 0.2 dB/km fibre" },
    { label: "Bell states identified", value: "Two of four (|ψ⁻⟩ and |ψ⁺⟩) with linear optics" },
    { label: "Lab check", value: "HOM dip of 0.534 ± 0.005 between two independent lasers" },
  ],
  article: [
    {
      h: "How the relay's announcement creates a key",
      p: [
        "Take the rectilinear basis first. If Alice sends H and Bob sends V, the joint state |HV⟩ is an equal mix of |ψ⁺⟩ and |ψ⁻⟩, so the relay always reports one of them when both photons arrive. If both send H, the state |HH⟩ has no overlap with either ψ state, and the relay never reports success. So a success in the rectilinear basis means the bits are opposite, and Bob flips his bit to match Alice.",
        "In the diagonal basis the story changes sign. If both send |+⟩, the relay can report only |ψ⁺⟩; if they send |+⟩ and |−⟩, only |ψ⁻⟩. So in the diagonal basis |ψ⁺⟩ means equal bits and |ψ⁻⟩ means opposite bits. This is the source of the paper's rule: flip, except when both used the diagonal basis and the relay reported the triplet |ψ⁺⟩.",
        "The relay learns only equal or opposite. Without knowing either bit, that is no information about the key. If the relay lies about the outcome, Alice and Bob see errors when they compare a sample of the diagonal-basis results, exactly as in BB84.",
      ],
      table: {
        head: ["Alice", "Bob", "P(ψ⁻)", "P(ψ⁺)", "Meaning of success"],
        rows: [
          ["H", "H", "0", "0", "Never succeeds"],
          ["H", "V", "0.5", "0.5", "Bits differ (rectilinear)"],
          ["+", "+", "0", "0.5", "ψ⁺: bits equal (diagonal)"],
          ["+", "−", "0.5", "0", "ψ⁻: bits differ (diagonal)"],
        ],
        caption: "QuantumAtlas calculation: projections of single-photon product states onto ψ⁻ and ψ⁺, computed with NumPy. Matches the flip rule in Lo, Curty and Qi, Table I.",
      },
    },
    {
      h: "Why detectors were the weak point",
      p: [
        "Lo, Curty and Qi open by calling detector side channels a notoriously hard problem and arguably the most critical part of a QKD implementation. They list three earlier responses: characterise the devices fully and account for every side channel, use a teleportation trick, or move to full device-independent QKD. The last needs near-unit detection efficiency and gives extremely low rates.",
        "MDI-QKD takes a middle route. The parties still trust their own sources, which sit in their own shielded labs and can be checked by random sampling, but they give up trusting any measurement. All four detectors sit with Charlie, who can be the eavesdropper. Any attack on those detectors amounts to Charlie misreporting results, and misreporting is already covered by the security proof.",
        "The paper also points out a practical gain: with conventional laser diodes and decoy states, MDI-QKD can double the transmission distance compared with schemes analysed by standard proofs. Its Figure 2, computed with 0.2 dB/km fibre, 1.5% misalignment error, 14.5% relay detection efficiency and a background rate of 6.02 × 10⁻⁶, shows the protocol tolerating more than 40 dB of loss.",
      ],
    },
    {
      h: "The experimental challenge: interfering two independent lasers",
      p: [
        "The Bell-state measurement relies on Hong–Ou–Mandel interference: two identical photons meeting at a 50:50 beam splitter leave together. For this to work, pulses from Alice's and Bob's lasers, generated kilometres apart, must arrive at the same time, with the same spectrum and polarisation. Lo, Curty and Qi identify this as the main experimental question.",
        "They ran a proof-of-principle test with two independent lasers at an average of 0.1 photons per pulse and 2 ns coincidence windows, and report a normalised HOM dip of 0.534 ± 0.005. They compare it with a theory curve for perfect 200 ps Gaussian pulses and describe the two as consistent. They name pulse-shape mismatch and timing jitter as the main error sources.",
        "Deployed MDI-QKD therefore needs active stabilisation of arrival time, wavelength and polarisation on both links. This is the trade-off for removing detector trust.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Single-photon pair yield over 100, 200 and 300 km",
      setup: "Relay in the middle, 0.2 dB/km fibre, relay detection efficiency 14.5% (parameters from Lo–Curty–Qi Figure 2). Single-photon pairs in the rectilinear basis succeed with probability ½ × η_A η_B (half the bit pairs are opposite, and those always project onto ψ±). Illustrative: μ = 0.5 at both sides and a 1 GHz pulse rate.",
      steps: [
        "100 km total, 50 km per arm: η_arm = 10^{−1} × 0.145 = 1.45 × 10⁻², Y₁₁ = ½ × (1.45 × 10⁻²)² = 1.05 × 10⁻⁴.",
        "Probability both pulses contain exactly one photon: (0.5 e^{−0.5})² = 0.25 e^{−1} = 0.0920.",
        "Q₁₁ = 1.05 × 10⁻⁴ × 0.0920 = 9.7 × 10⁻⁶ per pulse, about 9,700 single-photon-pair successes per second at 1 GHz.",
        "200 km: η_arm = 1.45 × 10⁻³, Q₁₁ = 9.7 × 10⁻⁸, about 97 per second.",
        "300 km: Q₁₁ = 9.7 × 10⁻¹⁰, about 1 per second.",
      ],
      result: "Every extra 100 km costs a factor of 100 (20 dB), because the rate depends on the product η_A η_B, which equals the total transmittance. The secret key is a fraction of these counts after error correction and privacy amplification. QuantumAtlas calculation with illustrative μ and pulse rate.",
    },
    {
      title: "The flip rule on a short run",
      setup: "Five successful rounds where Alice and Bob used the same basis. Alice's bits: 0, 1, 1, 0, 1. Bases: R, R, D, D, R. Relay reports: ψ⁻, ψ⁺, ψ⁺, ψ⁻, ψ⁻.",
      steps: [
        "Round 1 (R, ψ⁻): bits differ, so Bob's raw bit is 1; he flips to 0. Matches Alice's 0.",
        "Round 2 (R, ψ⁺): bits differ, Bob's raw bit 0, flipped to 1.",
        "Round 3 (D, ψ⁺): bits equal, Bob's raw bit 1, no flip.",
        "Round 4 (D, ψ⁻): bits differ, Bob's raw bit 1, flipped to 0.",
        "Round 5 (R, ψ⁻): bits differ, Bob's raw bit 0, flipped to 1. Final strings agree: 0, 1, 1, 0, 1.",
      ],
      result: "The relay's reports are 'differ, differ, equal, differ, differ'; without Alice's or Bob's raw bits they reveal nothing about the key. QuantumAtlas example.",
    },
    {
      title: "Loss budget for a 40 dB link",
      setup: "The original analysis shows MDI-QKD tolerating more than 40 dB. Convert to fibre length and per-arm loss.",
      steps: [
        "At 0.2 dB/km, 40 dB corresponds to 200 km of fibre.",
        "With the relay in the middle, each arm is 100 km and loses 20 dB, a transmittance of 10⁻².",
        "The product of the two arm transmittances is 10⁻⁴, the same as one 200 km link: MDI-QKD does not change the overall loss scaling.",
        "What it changes is the trust model and, compared with older security proofs for laser sources, the maximum distance.",
      ],
      result: "MDI-QKD trades no extra loss for a large gain in security. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "Alice sends V and Bob sends V in the rectilinear basis. What does the relay report?",
      a: "Nothing; |VV⟩ has no overlap with |ψ⁻⟩ or |ψ⁺⟩, so no successful Bell-state measurement occurs.",
    },
    {
      q: "In the diagonal basis the relay reports ψ⁺. Should Bob flip his bit?",
      a: "No. In the diagonal basis ψ⁺ means equal bits; this is the one case in the protocol where no flip is applied.",
    },
    {
      q: "Which assumption does MDI-QKD keep that device-independent QKD drops?",
      a: "That Alice's and Bob's sources prepare the intended states (nearly) correctly.",
    },
    {
      q: "If each arm of an MDI link is 75 km of 0.2 dB/km fibre, what is the combined transmittance before detection?",
      a: "Each arm loses 15 dB, transmittance 10^{−1.5} ≈ 0.0316; the product is 10⁻³.",
    },
    {
      q: "Why do decoy states appear in MDI-QKD?",
      a: "Both sources are weak lasers, so multi-photon pulses exist on both sides. Decoy intensities let Alice and Bob estimate the gain and error rate of single-photon pairs, which carry the secure key.",
    },
  ],
  tryIt: [
    { label: "E91 QKD Lab: key rate and device independence", href: "/e91-qkd-lab/key-rate-and-device-independence" },
    { label: "Dictionary: decoy state", href: "/dictionary/decoy-state" },
    { label: "Dictionary: Bell state", href: "/dictionary/bell-state" },
  ],
  sources: [
    {
      label: "Lo, Curty and Qi, Measurement device independent quantum key distribution, arXiv:1109.1473",
      note: "arXiv abstract page and PDF opened 9 December 2026. Protocol, Figure 1 and Table I, key rate formula, simulation parameters, 40 dB tolerance, DI-QKD comparison, HOM experiment (Appendix C).",
      href: "https://arxiv.org/abs/1109.1473",
    },
    {
      label: "Lo, Ma and Chen, Decoy state quantum key distribution, arXiv:quant-ph/0411004",
      note: "arXiv abstract page and PDF opened 9 December 2026. Decoy-state estimation used by MDI-QKD.",
      href: "https://arxiv.org/abs/quant-ph/0411004",
    },
    {
      label: "Lucamarini, Yuan, Dynes and Shields, Overcoming the rate-distance barrier of quantum key distribution without using quantum repeaters, arXiv:1811.06826",
      note: "arXiv abstract page and PDF opened 9 December 2026. Twin-field QKD as an MDI-type scheme with √η scaling.",
      href: "https://arxiv.org/abs/1811.06826",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Bell-state projection probabilities, single-photon pair yields and loss budget computed with NumPy on 9 December 2026.",
    },
  ],
};
