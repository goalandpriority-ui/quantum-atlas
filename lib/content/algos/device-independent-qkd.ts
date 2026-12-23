import type { Algorithm } from "../algorithmTypes";

export const deviceIndependentQkdAlgorithm: Algorithm = {
  slug: "device-independent-qkd",
  name: "Device-Independent Quantum Key Distribution",
  year: "1998 (self-testing idea); 2007 (DIQKD security)",
  inventor: "Dominic Mayers and Andrew Yao (device-independent concept); Antonio Acín, Nicolas Brunner, Nicolas Gisin, Serge Massar, Stefano Pironio, and Valerio Scarani",
  category: "cryptography",
  speedupType: "none-proven",
  difficulty: 5,
  summary: "A quantum key distribution approach whose security can be guaranteed without trusting the internal workings of the devices used, relying only on observed Bell inequality violations.",
  problem: "Establishing secure communication even when the quantum hardware itself might be compromised, manufactured by an untrusted party, or contain hidden flaws.",
  howItWorks: "Bases security entirely on statistical violations of Bell inequalities observed in the measurement outcomes, rather than assumptions about how the underlying devices work internally.",
  realWorldImpact: "Represents the strongest known security model for quantum cryptography, though current implementations require very high-quality entanglement sources, limiting practical deployment so far.",
  lastUpdated: "September 30, 2026",
  overview: [
    "Ordinary quantum key distribution is secure only if the devices behave as the theory assumes. If a manufacturer built a hidden flaw into the source or the detectors, an attacker could read the key without the users noticing. Device-independent QKD, or DIQKD, removes that assumption. Alice and Bob treat their devices as black boxes, and they certify security from a statistical test: the outcomes must violate a Bell inequality.",
    "A Bell violation can happen only if the outputs are genuinely random and cannot have been predetermined by anyone, including a malicious device maker. So passing the test proves that the key is secret, whatever is inside the boxes. This is the strongest security model in quantum cryptography, and the price is demanding hardware.",
  ],
  history: [
    "The seed of the idea is a 1998 paper by Mayers and Yao on cryptography with imperfect apparatus, which introduced self-testing: using the statistics of measurements to deduce that a device does what it should. Barrett, Hardy, and Kent showed in 2005 that no-signaling correlations alone can give key security, and Acín, Brunner, Gisin, Massar, Pironio, and Scarani gave the first DIQKD security proof against collective attacks in Physical Review Letters in 2007.",
    "Vazirani and Vidick proved security against general attacks in 2014, and Arnon-Friedman, Dupuis, Fawzi, Renner, and Vidick used the entropy accumulation theorem in 2018 to give finite-key bounds. Experiments were long out of reach because a loophole-free Bell test is required. In 2022, groups at the University of Oxford and at LMU Munich, with a third effort at USTC in China, reported the first DIQKD experiments with trapped ions and atoms over short distances, and a photonic loophole-free Bell test toward DIQKD, with very low key rates.",
  ],
  intuition: [
    "A Bell test works like this. Alice and Bob each have a box with two buttons and a binary output. They press buttons at random and record outputs. If the boxes follow classical rules, a particular combination of the correlations, the CHSH value S, cannot exceed 2. Quantum mechanics allows up to about 2.83 if the boxes share entangled particles and measure them appropriately.",
    "If S is much greater than 2, then the outputs cannot be determined in advance by any hidden variable. Since the outputs are not predetermined, no eavesdropper could have known them beforehand, and the amount of randomness in the outputs can be bounded quantitatively as a function of S. The higher S, the more secret key can be extracted.",
    "So the security logic is entirely about statistics. Alice and Bob use some rounds to measure S and the others to build the key, then apply error correction and privacy amplification with the key length determined by the observed S and the error rate.",
  ],
  steps: [
    "Alice and Bob each hold a device. A source, possibly untrusted, distributes entangled pairs to them.",
    "In each round, each party chooses an input at random and records the device's binary output. A subset of rounds uses the settings that generate the key, and the rest are used for Bell testing.",
    "After many rounds, they announce the inputs and the outputs from the test rounds over an authenticated channel.",
    "They compute the CHSH value S and the error rate in the key rounds. If S is too low, they abort.",
    "They apply error correction to the key rounds so that their strings agree.",
    "They apply privacy amplification, shortening the key by an amount calculated from S, which yields a final secret key.",
  ],
  workedExample: [
    "Suppose the devices share noisy entangled states and the CHSH test gives S equal to 2.6, with an error rate of 3 percent in the key rounds. The lower bound on the secret key fraction per round is positive, so a key can be extracted, and the formula depends on both numbers through binary entropy functions.",
    "If instead S falls to 2.1, close to the classical bound, the extractable key fraction is almost zero, so nothing is gained and the run is discarded. In realistic experiments, the detection efficiency must also be high, since lost rounds can hide a classical strategy, so the loophole must be closed by high-efficiency detectors or heralding.",
  ],
  complexity: [
    { label: "Security basis", value: "Bell inequality violation, with no assumptions about the internal workings of the devices" },
    { label: "Noise tolerance", value: "Positive key rate up to about 7 percent noise in standard CHSH-based analysis" },
    { label: "Detection efficiency", value: "High, often above about 90 percent for standard protocols, so that the detection loophole is closed" },
    { label: "Key rate", value: "Much lower than BB84, for example a small fraction of a bit per entangled pair" },
    { label: "Distance achieved", value: "Meters to hundreds of meters in 2022 experiments" },
  ],
  hardwareNeeds: [
    "A source of high-fidelity entangled pairs that can be distributed with low loss.",
    "Near-perfect detection efficiency or heralded entanglement, to close the detection loophole.",
    "Fast random number generators for the inputs, and a spacelike separation or shielding to ensure the devices cannot communicate.",
  ],
  applications: [
    "Highest-assurance key distribution for governments and critical infrastructure, in principle.",
    "Certified randomness generation, which is closely related and has less demanding hardware requirements.",
    "Foundational tests of quantum mechanics, since the same experiments are loophole-free Bell tests.",
  ],
  limitations: [
    "Key rates are extremely low, and distances so far are short.",
    "Hardware requirements, especially detection efficiency, are demanding.",
    "The devices still need to be isolated from the adversary, and the random inputs must be trustworthy.",
    "For most real deployments, measurement-device-independent QKD is a more practical compromise.",
  ],
  misconceptions: [
    "DIQKD does not require no assumptions at all. It requires that the devices do not leak information to the adversary and that the input choices are random.",
    "It is not currently practical for communication. Experiments are proofs of principle.",
    "A Bell violation alone does not give a key. Error correction and privacy amplification are still needed.",
  ],
  howItCompares: [
    "BB84 and decoy-state QKD need trusted devices but achieve much higher rates and longer distances.",
    "Measurement-device-independent QKD removes detector side channels, with the source still trusted.",
    "E91 uses the same entanglement and Bell test but assumes ideal devices in its original analysis.",
  ],
  whyItMatters: [
    "DIQKD sets the ceiling for what security can be achieved with quantum mechanics, and the experiments of 2022 were remarkable demonstrations that a Bell test can protect a key in practice.",
    "It also illustrates a deep link between fundamental physics and cryptography: the same inequality that shows nature is non-classical certifies that a key is private.",
  ],
  faq: [
    { q: "What is device-independent QKD?", a: "A quantum key distribution approach in which security is certified by a Bell inequality violation and does not depend on how the devices work internally." },
    { q: "Has it been demonstrated?", a: "Yes. In 2022 groups in Oxford and Munich reported first experiments over meters to hundreds of meters, with very low key rates." },
    { q: "Why are the key rates so low?", a: "The protocol needs very high detection efficiency and entanglement fidelity, and it uses many rounds for Bell testing." },
    { q: "What is the detection loophole?", a: "Undetected events can let a classical device mimic quantum correlations. It is closed by high detection efficiency or by heralding." },
    { q: "What is measurement-device-independent QKD?", a: "A related, more practical protocol in which Alice and Bob send states to an untrusted middle node that performs the measurement, removing all detector side channels." },
  ],
  related: [
    "e91-protocol",
    "bb84-protocol",
    "kitaev-six-state-protocol",
    "quantum-digital-signatures",
  ],
};
