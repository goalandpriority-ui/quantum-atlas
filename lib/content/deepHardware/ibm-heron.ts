import type { DeepProfile } from "../deepTypes";

export const ibmHeron: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What IBM says Heron changed",
      body: [
        "IBM's roadmap blog describes Heron as a processor with 133 fixed-frequency qubits and tunable couplers, first introduced on the ibm_torino system. IBM reports a three-to-five-times improvement in device performance over the 127-qubit Eagle, says it virtually eliminates crosstalk, and says it forms the foundation of IBM's future hardware roadmap.",
        "The tunable couplers are the key design change. In earlier fixed-coupling chips such as Eagle and Osprey, neighbouring qubits are always coupled, which causes unwanted interactions. A tunable coupler can switch the interaction on for a gate and off otherwise.",
        "The site's hardware table lists a 156-qubit Heron revision, with a median two-qubit error near 0.3% after 2024 updates. This page did not open a primary IBM document for those figures, so check IBM's current device pages.",
      ],
    },
    {
      heading: "From Heron to Nighthawk and Loon",
      body: [
        "IBM's November 12, 2025 announcement describes the next steps. Nighthawk has 120 qubits linked by 218 next-generation tunable couplers in a square lattice, over 20% more couplers than Heron, and supports circuits about 30% more complex, up to 5,000 two-qubit gates, with later targets of 7,500 gates by the end of 2026 and 10,000 in 2027. Loon is an experimental processor demonstrating the components needed for fault tolerance, including c-couplers linking distant qubits and real-time decoding of qLDPC codes in under 480 nanoseconds. The release mentions Heron only as the baseline for the coupler comparison.",
      ],
      bullets: [
        "Heron (IBM, roadmap blog): 133 qubits, tunable couplers, 3-5x better than Eagle.",
        "Nighthawk (announced Nov 2025): 120 qubits, 218 couplers, up to 5,000 two-qubit gates.",
        "Loon (experimental): fault-tolerance components, real-time qLDPC decoding in under 480 ns.",
      ],
    },
  ],
  refs: [
    { title: "IBM's quantum roadmap to 2033", url: "https://www.ibm.com/quantum/blog/quantum-roadmap-2033", publisher: "IBM Quantum blog", note: "Opened. Source for the 133-qubit, tunable-coupler and 3-5x statements." },
    { title: "IBM Delivers New Quantum Processors, Software, and Algorithm Breakthroughs on Path to Advantage and Fault Tolerance", url: "https://newsroom.ibm.com/2025-11-12-ibm-delivers-new-quantum-processors,-software,-and-algorithm-breakthroughs-on-path-to-advantage-and-fault-tolerance", publisher: "IBM Newsroom (November 12, 2025)", note: "Opened. Source for Nighthawk and Loon." },
  ],
};
