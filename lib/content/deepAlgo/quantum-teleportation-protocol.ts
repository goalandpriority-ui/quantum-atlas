import type { DeepProfile } from "../deepTypes";

export const quantumTeleportationProtocol: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The original proposal",
      body: [
        "Quantum teleportation was proposed in the Physical Review Letters paper 'Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels', published in March 1993 (volume 70, page 1895). The record opened for this page did not list the author names, so check them in the journal before citing.",
        "The summary describes the scheme: Alice and Bob first share a pair of entangled particles. Alice performs a joint measurement on her half of that pair together with the unknown system, which destroys the original state. She sends Bob the measurement result over an ordinary classical channel, and using that result Bob adjusts his particle until it matches the original state.",
      ],
    },
    {
      heading: "What actually travels",
      body: [
        "Only classical information, the two-bit measurement outcome, is sent through a normal channel, and it carries no information about the state itself. The entangled pair provides the non-classical correlation that lets Bob reconstruct the state. Because the classical message is required, teleportation cannot transmit information faster than light, and because the original is destroyed, it does not copy the state, which would be forbidden by the no-cloning theorem.",
        "Nothing material moves. What is transferred is the state, the information needed to describe the system, not the particle itself.",
      ],
      bullets: [
        "Resource 1: a shared entangled pair.",
        "Resource 2: two classical bits per transferred qubit.",
        "Result: Bob holds the original state; Alice's copy is destroyed by measurement.",
      ],
    },
    {
      heading: "Why it is useful",
      body: [
        "Teleportation is a building block for quantum networks, quantum repeaters and gate teleportation inside fault-tolerant computers, where it can move quantum information between modules without sending a fragile qubit through a noisy channel. Its performance depends on entanglement quality: noisy entanglement gives an imperfect output, which is why entanglement distillation is studied alongside it.",
      ],
    },
  ],
  refs: [
    { title: "Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels", url: "https://ui.adsabs.harvard.edu/abs/10.1103/PhysRevLett.70.1895/abstract", publisher: "Physical Review Letters 70, 1895 (via ADS)", note: "Opened. Source for the scheme description; the record did not list authors." },
  ],
};
