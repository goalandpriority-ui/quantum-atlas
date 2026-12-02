import type { DeepProfile } from "../deepTypes";

export const ibmCondor: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "The 1,121-qubit chip",
      body: [
        "Condor is IBM's 1,121-qubit superconducting processor. IBM's roadmap blog describes it as built on cross-resonance gate technology, with a 50% increase in qubit density, advances in qubit fabrication and laminate size, and more than a mile of high-density cryogenic flex wiring fitted into a single dilution refrigerator. IBM says its performance is comparable to Osprey's and calls it an innovation milestone that solves scale and informs future hardware design.",
        "An IEEE Spectrum article from December 2022, before the chip existed, described Condor as scheduled for 2023 and as the world's first universal quantum computer with more than 1,000 qubits, using a fixed-coupling architecture, in contrast to Heron's tunable couplers.",
      ],
    },
    {
      heading: "Why Condor was a milestone and a dead end at once",
      body: [
        "Condor proved that a chip with over a thousand qubits and its wiring could be built, packaged and cooled. IBM's own statement that the performance is comparable to Osprey shows the limit: more qubits of the same design did not give a better computer. IBM presented Heron as the qubit and gate technology it is confident in going forward, and Condor as the test of scale and yield.",
        "For users, the practical lesson is that qubit count alone is a weak guide to capability. Error rates, connectivity and how many gates can be run before noise dominates matter more.",
      ],
      bullets: [
        "Qubits: 1,121.",
        "Wiring: over a mile of cryogenic flex wiring in one dilution refrigerator (IBM).",
        "Performance: comparable to the 433-qubit Osprey (IBM).",
        "Role: scale-and-yield test that informed later hardware.",
      ],
    },
  ],
  refs: [
    { title: "IBM's quantum roadmap to 2033", url: "https://www.ibm.com/quantum/blog/quantum-roadmap-2033", publisher: "IBM Quantum blog", note: "Opened. Source for the qubit density, wiring and performance statements." },
    { title: "An IBM Quantum Computer Will Soon Pass the 1,000-Qubit Mark", url: "https://spectrum.ieee.org/ibm-condor", publisher: "IEEE Spectrum (December 2022)", note: "Opened. Source for the pre-launch description and the fixed-coupling contrast." },
  ],
};
