import type { DeepProfile } from "../deepTypes";

export const ibmOsprey: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A bigger chip, not a better one",
      body: [
        "Osprey is IBM's 433-qubit superconducting processor, unveiled in 2022. An IEEE Spectrum article from December 2022 describes Osprey as having 433 qubits, and compares it with the planned 1,121-qubit Condor, about 2.6 times as many. In IBM's later roadmap blog, Osprey appears as the 'previous 433-qubit' processor whose performance IBM says is comparable to Condor's.",
        "That sentence is the most useful fact about Osprey: scaling the qubit count by about three times did not by itself improve device performance. IBM's response was to change the architecture. The 133-qubit Heron, which uses tunable couplers, is described by IBM as a three-to-five-times improvement in device performance over the 127-qubit Eagle, and as virtually eliminating crosstalk.",
      ],
    },
    {
      heading: "What Osprey was for",
      body: [
        "Osprey tested how far the fixed-frequency, fixed-coupling design could be scaled, including the layering strategy that separates readout and control wiring onto their own layers, which began with Eagle. The IEEE article explains that this separation is how IBM believed it could protect qubits and fit in more of them. Osprey's own two-qubit error figures are in the site's hardware table (roughly 1% median in early calibrations); this page did not open a primary document for them.",
      ],
      bullets: [
        "Qubits: 433.",
        "Architecture: fixed-frequency transmons with fixed couplings.",
        "Lesson (IBM): scale alone did not raise performance; Heron's tunable couplers did.",
      ],
    },
  ],
  refs: [
    { title: "IBM's quantum roadmap to 2033", url: "https://www.ibm.com/quantum/blog/quantum-roadmap-2033", publisher: "IBM Quantum blog", note: "Opened. Source for 'previous 433-qubit Osprey' comparable to Condor and the Heron 3-5x claim." },
    { title: "An IBM Quantum Computer Will Soon Pass the 1,000-Qubit Mark", url: "https://spectrum.ieee.org/ibm-condor", publisher: "IEEE Spectrum (December 2022)", note: "Opened. Source for 433 qubits, 2.6x comparison and the wiring-layer strategy." },
  ],
};
