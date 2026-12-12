import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumKeyDistribution: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "What QKD does and does not do",
      p: [
        "Quantum key distribution lets two parties, usually called Alice and Bob, build a shared secret key using quantum signals (normally single photons or weak laser pulses) plus an authenticated classical channel. Its security rests on physics: measuring an unknown quantum state disturbs it, so an eavesdropper who gathers information raises the error rate that Alice and Bob observe. If the error rate is low enough, they can distil a key about which the eavesdropper knows essentially nothing; if it is too high, they discard it.",
        "QKD only distributes keys. The key is then used with an ordinary cipher, ideally a one-time pad or, in practice, AES. QKD also needs an authenticated classical channel, which in turn needs a short pre-shared key or classical signatures, so it does not remove the need for classical cryptography altogether.",
      ],
    },
    {
      h: "Protocol families",
      table: {
        head: ["Family", "Idea", "Examples"],
        rows: [
          ["Prepare-and-measure", "Alice sends states in randomly chosen bases; Bob measures in random bases", "BB84 (1984), decoy-state BB84, B92"],
          ["Entanglement-based", "A source sends entangled pairs; correlations are checked with a Bell-type test", "E91 (1991), BBM92"],
          ["Measurement-device-independent", "Alice and Bob both send to an untrusted middle node that does a Bell measurement", "MDI-QKD (2012); removes detector side channels"],
          ["Twin-field", "Single-photon interference at a middle node", "Beats the direct-transmission rate bound at long distance"],
          ["Continuous-variable", "Encodes in the amplitude and phase of coherent light", "Uses standard telecom receivers; shorter range"],
          ["Device-independent", "Security certified by a CHSH violation alone", "Demonstrated in labs; very low rates"],
        ],
      },
    },
    {
      h: "The distance problem",
      p: [
        "Loss limits QKD over fibre. Without a repeater, no protocol can beat the Pirandola–Laurenza–Ottaviani–Banchi (PLOB) bound of −log₂(1 − η) secret bits per channel use, where η is the transmission. For small η this is about 1.44η, so the key rate falls exponentially with distance. Practical fibre links reach a few hundred kilometres. Longer distances use trusted nodes, satellites (China's Micius satellite demonstrated satellite QKD from 2017) or, eventually, quantum repeaters.",
      ],
      formula: [
        "η = 10^(−α L / 10),  α ≈ 0.2 dB/km",
        "repeaterless bound:  R ≤ −log₂(1 − η) ≈ 1.44 η",
        "BB84 secret fraction (one-way, asymptotic):  r = 1 − 2h(Q)",
      ],
    },
    {
      h: "Practical security",
      p: [
        "Security proofs assume ideal devices. Real devices have side channels: Lydersen and colleagues showed in 2010 that tailored bright light can blind the single-photon detectors of commercial systems and take control of their output. Decoy states fix the multi-photon problem of weak laser pulses, and measurement-device-independent protocols remove detector attacks entirely. Some national security agencies prefer post-quantum cryptography: the UK's NCSC, for example, will not support QKD for government or military use, noting that QKD provides no authentication and needs specialised hardware.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Rate bound versus distance",
      setup: "Fibre with α = 0.2 dB/km. Find η and the PLOB bound per channel use at 50, 100, 200 and 300 km.",
      steps: [
        "50 km: η = 0.1, bound ≈ 0.152",
        "100 km: η = 0.01, bound ≈ 0.0145",
        "200 km: η = 10⁻⁴, bound ≈ 1.44 × 10⁻⁴",
        "300 km: η = 10⁻⁶, bound ≈ 1.44 × 10⁻⁶",
      ],
      result: "At a 1 GHz pulse rate, the bound at 300 km is about 1,400 secret bits per second, before detector inefficiency and error correction losses.",
    },
    {
      title: "How much key survives errors?",
      setup: "BB84 with one-way post-processing keeps a fraction 1 − 2h(Q) of the sifted key, where h is the binary entropy and Q the error rate.",
      steps: [
        "Q = 1%: 1 − 2h(0.01) ≈ 0.84",
        "Q = 3%: ≈ 0.61",
        "Q = 5%: ≈ 0.43",
        "Q = 11%: ≈ 0",
      ],
      result: "Above about 11% error no secret key can be extracted this way, which is the Shor–Preskill threshold.",
    },
    {
      title: "What an intercept-resend attack costs the attacker",
      setup: "Eve measures every BB84 photon in a random basis and resends what she saw.",
      steps: [
        "She picks the wrong basis half the time",
        "When she does, Bob's result (in the right basis) is random, wrong half the time",
        "Error rate on the sifted key: ½ × ½ = 25%",
      ],
      result: "Far above 11%, so the attack is detected and the key is discarded.",
    },
  ],
  practice: [
    { q: "Does QKD encrypt data?", a: "No. It distributes a key, which is then used by a cipher." },
    { q: "Why does QKD need an authenticated classical channel?", a: "Otherwise an attacker could impersonate Bob to Alice and Alice to Bob (a man-in-the-middle attack)." },
    { q: "Why can't QKD signals be amplified to go further?", a: "Amplifying an unknown quantum state would copy it, which the no-cloning theorem forbids without adding noise." },
    { q: "What error rate does an intercept-resend attack cause in BB84?", a: "25%." },
    { q: "What does measurement-device-independent QKD protect against?", a: "Attacks on the detectors, because detection happens at an untrusted middle node." },
  ],
  tryIt: [
    { label: "BB84 Quantum Key Lab", href: "/bb84-quantum-key-lab" },
    { label: "E91 Key Distribution Lab", href: "/e91-qkd-lab" },
    { label: "QKD key rate vs distance calculator", href: "/calculators/qkd-key-rate-distance-calculator" },
    { label: "Protocol: BB84", href: "/algorithms/bb84-protocol" },
    { label: "Dictionary: trusted node", href: "/dictionary/trusted-node" },
  ],
  sources: [
    { label: "C. H. Bennett and G. Brassard, “Quantum cryptography: Public key distribution and coin tossing”, arXiv:2003.06557 (scan of the 1984 Bangalore paper; reprinted in Theoretical Computer Science 560, 2014)", note: "Opened 12 Dec 2026. The original BB84 paper.", href: "https://arxiv.org/abs/2003.06557" },
    { label: "S. Pirandola, R. Laurenza, C. Ottaviani and L. Banchi, “Fundamental limits of repeaterless quantum communications”, arXiv:1510.08863 (Nature Communications, 2017)", note: "Opened 12 Dec 2026. For the lossy channel the secret-key capacity is −log₂(1 − η); at high loss this is about 1.44η secret bits per channel use.", href: "https://arxiv.org/abs/1510.08863" },
    { label: "L. Lydersen, C. Wiechers, C. Wittmann, D. Elser, J. Skaar and V. Makarov, “Hacking commercial quantum cryptography systems by tailored bright illumination”, arXiv:1008.4593 (Nature Photonics, 2010)", note: "Opened 12 Dec 2026. The detectors of two commercial QKD systems were fully remote-controlled with bright light, allowing the key to be taken without a trace.", href: "https://arxiv.org/abs/1008.4593" },
    { label: "UK National Cyber Security Centre, “Quantum security technologies” (white paper)", note: "Opened 12 Dec 2026. The NCSC will not support QKD for government or military use and recommends post-quantum cryptography as the primary mitigation; it notes that QKD provides no authentication and needs specialised hardware.", href: "https://www.ncsc.gov.uk/whitepaper/quantum-security-technologies" },
    { label: "A. K. Ekert, “Quantum cryptography based on Bell's theorem” (1991)", note: "E91.", href: "/research/ekert-quantum-cryptography-bell-1991" },
    { label: "P. W. Shor and J. Preskill, “Simple proof of security of the BB84 quantum key distribution protocol” (2000)", note: "11% threshold.", href: "/research/shor-preskill-bb84-security-proof-2000" },
    { label: "QuantumAtlas worked-example check", note: "Rates and fractions recomputed in NumPy on 8 December 2026." },
  ],
};
