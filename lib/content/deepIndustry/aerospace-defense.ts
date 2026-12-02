import type { DeepProfile } from "../deepTypes";

export const aerospaceDefense: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "DARPA's Quantum Benchmarking Initiative",
      body: [
        "DARPA's Quantum Benchmarking Initiative asks whether any quantum computing approach can reach utility-scale operation by 2033, meaning its computational value exceeds its cost. Stage B, announced as of November 6, 2025, selected 11 companies: Atom Computing, Diraq, IBM, IonQ, Nord Quantique, Photonic Inc., Quantinuum, Quantum Motion, QuEra Computing, Silicon Quantum Computing and Xanadu. Stage B is a yearlong review of R&D plans, risks and the prototypes needed.",
        "On October 7, 2026 DARPA said four more teams entered Stage C: Atom Computing, Diraq, IBM and IonQ. DARPA also said Microsoft and PsiQuantum had advanced to Stage C after taking part in the US2QC precursor. In DARPA's words, Stage C is where it begins moving from plans to proof, with a government team verifying that proposed systems can be built and run as designed. Stage entry is not a performance result.",
      ],
    },
    {
      heading: "Quantum sensing for navigation",
      body: [
        "The Defense Innovation Unit's Transition of Quantum Sensing program, announced March 12, 2025, aims to show military utility of quantum sensors for positioning, navigation and timing and for anomaly detection. Sensor types include atom-interferometer inertial sensors, quantum gravimeters and magnetometers. Planned tests cover air and sea platforms, with an initial phase of about 12 months and more than 10 field tests. Named vendors include Honeywell, Lockheed Martin, Northrop Grumman, Q-CTRL and Vector Atomic. The announcement states plans, not test results.",
        "Airbus's challenge also named the University of Hamburg for pairing quantum and classical computing to solve equations aimed at reducing aircraft noise and improving aerodynamic efficiency.",
      ],
    },
  ],
  refs: [
    {"title": "DARPA Quantum Benchmarking Initiative, Stage B selection", "url": "https://www.darpa.mil/research/programs/quantum-benchmarking-initiative/stage-b-selection", "publisher": "DARPA", "note": "Opened. Source for the Stage B list."},
    {"title": "Four more teams enter the Quantum Benchmarking Initiative final stage", "url": "https://www.darpa.mil/news/2026/four-more-teams-enter-quantum-benchmarking-initiative-final-stage", "publisher": "DARPA (October 7, 2026)", "note": "Opened. Source for Stage C."},
    {"title": "DIU's Transition of Quantum Sensing field testing to begin", "url": "https://www.diu.mil/latest/dius-transition-of-quantum-sensing-tqs-field-testing-to-begin-across-five", "publisher": "Defense Innovation Unit (March 12, 2025)", "note": "Opened. Source for the sensing program."},
    {"title": "Quantum leaps: winners of Airbus and BMW Group's Quantum Computing Challenge", "url": "https://www.airbus.com/en/newsroom/press-releases/2024-12-quantum-leaps-winners-of-airbus-and-bmw-groups-quantum-computing", "publisher": "Airbus (December 2024)", "note": "Opened. Source for the Hamburg winner."},
  ],
};
