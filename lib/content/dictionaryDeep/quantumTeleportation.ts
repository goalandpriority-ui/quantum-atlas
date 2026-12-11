import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumTeleportation: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "What is moved and what is not",
      p: [
        "Quantum teleportation transfers an unknown qubit state from one place to another without sending the qubit itself. Alice and Bob share one Bell pair in advance. Alice makes a joint measurement on her unknown qubit and her half of the pair, gets two classical bits, and sends them to Bob by any ordinary channel. Bob applies one of four corrections, and his qubit ends up in the state Alice's qubit started in.",
        "Nothing travels faster than light: until the two bits arrive, Bob's qubit is maximally mixed and carries no information. Nothing is copied: Alice's measurement destroys her original. And no matter or energy is transported, only the state. The resource cost is exact: one Bell pair plus two classical bits per qubit.",
      ],
      formula: [
        "1 Bell pair + 2 classical bits  →  1 qubit state transferred",
        "Bob's correction:  Z^(m₁) X^(m₂)",
      ],
    },
    {
      h: "The protocol step by step",
      list: [
        "Start: Alice holds |ψ⟩ = α|0⟩ + β|1⟩ on qubit 0. Qubits 1 (Alice) and 2 (Bob) are in (|00⟩ + |11⟩)/√2.",
        "Alice applies CNOT from qubit 0 to qubit 1, then H to qubit 0.",
        "Alice measures qubits 0 and 1, getting bits m₁ and m₂. Each of the four outcomes has probability ¼, whatever |ψ⟩ is.",
        "Bob's qubit is now |ψ⟩, X|ψ⟩, Z|ψ⟩ or XZ|ψ⟩ depending on the bits.",
        "Alice sends m₁ m₂. Bob applies X if m₂ = 1, then Z if m₁ = 1.",
      ],
    },
    {
      h: "Why it matters",
      list: [
        "Quantum networks: teleportation sends qubits over links where the photons themselves would be lost, once entanglement has been distributed, and entanglement swapping (teleporting entanglement) is the core of quantum repeaters.",
        "Modular quantum computers: gates between separate modules can be carried out by teleportation, using shared Bell pairs between the modules.",
        "Fault tolerance: magic-state injection is a form of gate teleportation, and lattice surgery in the surface code can be viewed as teleporting logical information.",
        "Measurement-based computing: one-way quantum computing can be understood as a long chain of teleportations with rotated measurements.",
      ],
    },
    {
      h: "History",
      p: [
        "The protocol was proposed in 1993 by Bennett, Brassard, Crépeau, Jozsa, Peres and Wootters. The first experiments with photons were reported in 1997 by groups in Innsbruck and Rome. It has since been demonstrated over long distances, including a 2017 experiment that teleported photon qubits from a ground station in Ngari, Tibet, to the Micius satellite, up to 1,400 km away.",
      ],
    },
    {
      h: "Imperfect resources",
      p: [
        "If the shared pair is not a perfect Bell state, the teleported state is noisy. For a pair with fidelity F to the ideal Bell state, the best average teleportation fidelity is (2F + 1)/3. The best a classical strategy can do (measure the qubit, send the result, rebuild a guess) is 2/3. So any pair with F > ½ beats classical communication, which is the usual benchmark for claiming genuine quantum teleportation.",
      ],
      formula: [
        "F_teleport = (2F + 1)/3",
        "classical limit = 2/3",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Teleport 0.6|0⟩ + 0.8|1⟩",
      setup: "Run the protocol on |ψ⟩ = 0.6|0⟩ + 0.8|1⟩ and list what Bob holds for each outcome before correction.",
      steps: [
        "m₁m₂ = 00: Bob has 0.6|0⟩ + 0.8|1⟩, no correction",
        "m₁m₂ = 01: Bob has 0.8|0⟩ + 0.6|1⟩, apply X",
        "m₁m₂ = 10: Bob has 0.6|0⟩ − 0.8|1⟩, apply Z",
        "m₁m₂ = 11: Bob has −0.8|0⟩ + 0.6|1⟩, apply X then Z",
        "Each outcome has probability 0.25",
      ],
      result: "After the correction Bob holds 0.6|0⟩ + 0.8|1⟩ in all four cases. The outcome probabilities are ¼ regardless of α and β, so Alice learns nothing about the state.",
    },
    {
      title: "Why Bob cannot read anything early",
      setup: "Average Bob's four possible states with equal weight before the bits arrive.",
      steps: [
        "The four states are ψ, Xψ, Zψ, XZψ with probability ¼ each",
        "Averaging a state over all four Paulis gives I/2 for any input",
      ],
      result: "Bob's qubit is completely random until the classical message arrives. No faster-than-light signalling.",
    },
    {
      title: "Teleporting with a noisy pair",
      setup: "The shared pair has fidelity 0.925 with the Bell state. Estimate the average teleportation fidelity.",
      steps: [
        "F_teleport = (2 × 0.925 + 1)/3 = 0.95",
        "Classical limit 0.667",
      ],
      result: "Clearly quantum. A pair with F = 0.5 would give exactly 0.667, no better than classical.",
    },
  ],
  practice: [
    { q: "How many classical bits does teleporting one qubit need?", a: "Two." },
    { q: "Does teleportation copy the state?", a: "No. Alice's measurement destroys the original, so no-cloning is respected." },
    { q: "If Alice gets 01, what does Bob apply?", a: "X." },
    { q: "Can Bob learn α and β from his teleported qubit?", a: "No more than from the original: a single copy of an unknown state cannot be read out." },
    { q: "A pair has fidelity 0.7. What is the best average teleportation fidelity?", a: "(1.4 + 1)/3 = 0.8." },
  ],
  tryIt: [
    { label: "Teleportation Lab: run the protocol and choose the corrections", href: "/quantum-teleportation-lab" },
    { label: "Teleportation fidelity calculator", href: "/calculators/teleportation-fidelity-calculator" },
    { label: "Circuit Builder: the three-qubit teleportation circuit", href: "/circuit-builder" },
    { label: "Dictionary: entanglement swapping", href: "/dictionary/entanglement-swapping" },
    { label: "Dictionary: Bell state", href: "/dictionary/bell-state" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Entanglement in action, “Quantum teleportation”", note: "Opened 11 Dec 2026. Teleportation uses one e-bit (a shared Bell pair) and two bits of classical communication, and the e-bit is used up.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation" },
    { label: "R. Liss and T. Mor, “Quantum communication: celebrating the silver jubilee of teleportation”, Entropy 22, 628 (2020), editorial", note: "Opened 11 Dec 2026. In 1993 Bennett, Brassard, Crépeau, Jozsa, Peres and Wootters published the teleportation paper (Physical Review Letters, 29 March 1993); teleportation was demonstrated in 1997–1998 by three research groups, including the 1997 experiment at Sapienza University in Rome.", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7517162" },
    { label: "D. Bouwmeester, J.-W. Pan, K. Mattle, M. Eibl, H. Weinfurter and A. Zeilinger, “Experimental quantum teleportation”, arXiv:1901.11004 (arXiv posting of the 1997 paper)", note: "Opened 11 Dec 2026. The photonic teleportation experiment carried out at the Institut für Experimentalphysik, Universität Innsbruck, dated 11 December 1997.", href: "https://arxiv.org/abs/1901.11004" },
    { label: "M. Horodecki, P. Horodecki and R. Horodecki, “General teleportation channel, singlet fraction and quasi-distillation”, arXiv:quant-ph/9807091 (1998)", note: "Opened 11 Dec 2026. For a state on C^d ⊗ C^d the optimal teleportation fidelity is f = (F·d + 1)/(d + 1), where F is the best reachable singlet fraction; d = 2 gives (2F + 1)/3 (QuantumAtlas substitution).", href: "https://arxiv.org/abs/quant-ph/9807091" },
    { label: "J.-G. Ren et al., “Ground-to-satellite quantum teleportation”, arXiv:1707.00934 (Nature 549, 2017)", note: "Opened 11 Dec 2026. Teleports independent single-photon qubits from a ground observatory in Ngari, Tibet, to the Micius satellite in low Earth orbit, over distances up to 1,400 km, with average fidelity 0.80 ± 0.01, above the classical limit.", href: "https://arxiv.org/abs/1707.00934" },
    { label: "QuantumAtlas worked-example check", note: "All four outcome branches simulated in NumPy on 8 December 2026." },
  ],
};
