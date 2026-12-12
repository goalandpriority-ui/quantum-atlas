import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed in Python on 8 Dec 2026. Counts in the examples are illustrative.
export const bb84Protocol: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The first quantum key distribution protocol",
      p: [
        "BB84 lets two parties, Alice and Bob, build a shared secret key over an insecure channel, with security that rests on quantum mechanics rather than on a hard mathematical problem. Charles Bennett and Gilles Brassard published it in 1984. Alice sends single quantum states, each prepared in one of two bases chosen at random; Bob measures each in a basis he chooses at random; they then announce their bases (not their bits) over a public but authenticated channel and keep only the positions where the bases matched. An eavesdropper who measures the states in transit must guess the basis and, when wrong, disturbs the state, which shows up as errors when Alice and Bob compare a sample of their key.",
        "BB84 remains the protocol that most commercial and research QKD systems implement, usually with practical additions. The QuantumAtlas algorithm page, BB84 lab and QKD entry walk through sifting and the intercept-resend attack. This entry concentrates on the parts that turn the textbook protocol into a working system: the post-processing chain, the key-rate formula, finite sample sizes, and the weak-laser problem that decoy states solve.",
      ],
      formula: [
        "states:  Z basis {|0⟩, |1⟩},  X basis {|+⟩, |−⟩}",
        "sifting (unbiased bases):  about ½ of detected signals kept",
        "asymptotic secret fraction (Shor–Preskill):  r = 1 − 2h(Q)",
        "binary entropy:  h(Q) = −Q log₂ Q − (1 − Q) log₂(1 − Q)",
        "r = 0 at Q ≈ 11%",
      ],
    },
    {
      h: "From raw detections to a secret key",
      list: [
        "Transmission: Alice sends many states; most are lost in fibre or not detected.",
        "Sifting: they announce bases and discard positions where the bases differ.",
        "Parameter estimation: they reveal a random sample of sifted bits to estimate the quantum bit error rate Q, then discard that sample.",
        "Error correction: they exchange parity information (for example with Cascade or LDPC codes) so that Bob's key matches Alice's. The information leaked is counted.",
        "Privacy amplification: they compress the corrected key with a randomly chosen hash function so that Eve's partial knowledge becomes negligible.",
        "Authentication: every public message is authenticated with a short pre-shared key, otherwise a man-in-the-middle could impersonate either party.",
      ],
    },
    {
      h: "Real devices",
      table: {
        head: ["Issue", "What goes wrong", "Standard fix"],
        rows: [
          ["Weak laser pulses instead of single photons", "Some pulses contain two or more photons; Eve can split one off and keep it (photon-number splitting)", "Decoy states: vary the pulse intensity to bound how much multi-photon pulses contribute"],
          ["Detector side channels", "Tailored bright light has remotely controlled the detectors of commercial systems (Lydersen et al., 2010)", "Measurement-device-independent QKD, careful monitoring"],
          ["Finite key length", "Q is estimated from a limited sample, so a statistical margin must be added", "Finite-key security proofs; larger blocks"],
          ["Loss", "Rates fall exponentially with fibre length", "Trusted nodes, satellite links, and in future quantum repeaters"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "How much key survives",
      setup: "Bob registers 10⁶ detections. Bases are chosen uniformly, 10% of the sifted bits are sacrificed to estimate Q, and the measured Q is 2%. Use the asymptotic formula r = 1 − 2h(Q).",
      steps: [
        "Sifted: 10⁶ × ½ = 500,000",
        "After the estimation sample: 450,000",
        "h(0.02) ≈ 0.141, so r = 1 − 2 × 0.141 ≈ 0.717",
        "Secret key: about 450,000 × 0.717 ≈ 323,000 bits",
      ],
      result: "Fewer than a third of the detections become secret key even with a low error rate. Error correction and privacy amplification each take a share that grows with Q, and r reaches zero near 11%.",
    },
    {
      title: "Biasing the basis choice",
      setup: "Instead of choosing Z and X with probability ½ each, Alice and Bob both choose Z with probability 0.9 and X with 0.1 (the efficient BB84 variant).",
      steps: [
        "Probability the bases match: 0.9² + 0.1² = 0.82",
        "Sifting efficiency rises from 50% to 82%",
        "The X-basis positions, though rarer, are still used to detect Eve",
      ],
      result: "A simple change gives about 64% more sifted key. The cost is that the X-basis error estimate rests on fewer samples, so the bias cannot be pushed to the extreme for short keys.",
    },
    {
      title: "Statistical margin on the error rate",
      setup: "A sample of 1,000 sifted bits contains 20 errors.",
      steps: [
        "Q̂ = 20 / 1,000 = 2%",
        "Standard error: √(0.02 × 0.98 / 1,000) ≈ 0.44 percentage points",
        "A cautious bound of about three standard errors gives Q ≈ 3.3% for the key-rate calculation",
      ],
      result: "Using 3.3% instead of 2% lowers r from about 0.72 to about 0.58. Small samples cost key, which is why finite-key analysis matters for short links and fast-changing conditions.",
    },
    {
      title: "Multi-photon pulses from a weak laser",
      setup: "A laser pulse has a Poisson photon number with mean μ = 0.5.",
      steps: [
        "P(0) = e^(−0.5) ≈ 0.607; P(1) ≈ 0.303; P(≥2) ≈ 0.090",
        "Among non-empty pulses, the multi-photon share is 0.090 / 0.393 ≈ 23%",
      ],
      result: "Almost a quarter of the pulses that carry anything are open to photon-number splitting. Decoy-state methods (Lo, Ma and Chen, 2005) let Alice and Bob bound this leak instead of assuming single photons.",
    },
  ],
  practice: [
    { q: "What do Alice and Bob announce publicly during sifting?", a: "Their bases, not their bit values." },
    { q: "What is the secret fraction 1 − 2h(Q) at Q = 0?", a: "1." },
    { q: "Why must the public channel be authenticated?", a: "Otherwise an attacker could impersonate Alice or Bob in the classical discussion." },
    { q: "If both parties pick Z with probability 0.8, what fraction of signals is sifted?", a: "0.8² + 0.2² = 0.68." },
    { q: "What attack do decoy states defend against?", a: "Photon-number splitting on multi-photon pulses." },
  ],
  tryIt: [
    { label: "Algorithm: BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "BB84 Quantum Key Lab", href: "/bb84-quantum-key-lab" },
    { label: "QKD key rate and distance calculator", href: "/calculators/qkd-key-rate-distance-calculator" },
    { label: "Lesson: quantum cryptography", href: "/learn/quantum-cryptography-lesson" },
    { label: "Dictionary: quantum key distribution", href: "/dictionary/quantum-key-distribution" },
  ],
  sources: [
    { label: "H.-K. Lo, H. F. Chau and M. Ardehali, “Efficient quantum key distribution scheme and proof of its unconditional security”, arXiv:quant-ph/0011056", note: "Opened 12 Dec 2026. Unequal basis probabilities roughly double BB84's efficiency, with error rates estimated separately per basis.", href: "https://arxiv.org/abs/quant-ph/0011056" },
    { label: "L. Lydersen, C. Wiechers, C. Wittmann, D. Elser, J. Skaar and V. Makarov, “Hacking commercial quantum cryptography systems by tailored bright illumination”, arXiv:1008.4593 (Nature Photonics, 2010)", note: "Opened 12 Dec 2026. The detectors of two commercial QKD systems were fully remote-controlled with bright light, allowing the key to be taken without a trace.", href: "https://arxiv.org/abs/1008.4593" },
    { label: "C. H. Bennett and G. Brassard, “Quantum cryptography: public key distribution and coin tossing” (1984)", note: "", href: "/research/bennett-brassard-bb84-1984" },
    { label: "P. W. Shor and J. Preskill, “Simple proof of security of the BB84 quantum key distribution protocol” (2000)", note: "", href: "/research/shor-preskill-bb84-security-proof-2000" },
    { label: "H.-K. Lo, X. Ma and K. Chen, “Decoy state quantum key distribution” (2005)", note: "", href: "/research/lo-ma-chen-decoy-state-qkd-2005" },
    { label: "QuantumAtlas worked-example check", note: "Key fractions, Poisson probabilities and error bars recomputed in Python on 8 December 2026." },
  ],
};
