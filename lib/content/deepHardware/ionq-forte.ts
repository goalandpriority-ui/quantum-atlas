import type { DeepProfile } from "../deepTypes";

export const ionqForte: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "The Forte specification, from IonQ's page",
      body: [
        "IonQ's Forte page describes 36 physical qubits, called its largest single-core processor. The page lists a one-qubit gate error of 0.02%, a two-qubit gate error of 0.4% and a state-preparation-and-measurement error of 0.5%, with the note that IonQ's newer barium system is about 0.04%. Coherence figures are given as T1 of 10 to 100 seconds and T2 of about 1 second. The qubits are ytterbium-171 ions.",
        "Forte uses acousto-optic deflectors in the laser system, which make the qubit and gate configuration adjustable in software, and IonQ's in-house Iris ion trap. The page lists #AQ 36 for Forte Enterprise, the rack-mountable on-premises variant, and says the systems are available through IonQ Quantum Cloud.",
      ],
    },
    {
      heading: "What #AQ means and what it does not",
      body: [
        "#AQ, algorithmic qubits, is IonQ's own benchmark. According to IonQ's later blog, each increase of one in #AQ effectively doubles the system's useful computational state space. It is a vendor-defined number, so compare it with other vendors' systems only with care. A two-qubit error of 0.4% is a good but not leading figure; trapped-ion all-to-all connectivity is the main advantage, since any ion can interact with any other without swap overhead.",
      ],
      bullets: [
        "Qubits: 36, ytterbium-171.",
        "Errors (IonQ page): 0.02% one-qubit, 0.4% two-qubit, 0.5% SPAM.",
        "Benchmark: #AQ 36 (Forte Enterprise), a vendor-defined metric.",
        "Access: IonQ Quantum Cloud.",
      ],
    },
  ],
  refs: [
    { title: "IonQ Forte", url: "https://ionq.com/quantum-systems/forte", publisher: "IonQ", note: "Opened. Source for the specification figures above." },
    { title: "IonQ Hits #AQ 64 Milestone Ahead of Schedule", url: "https://ionq.com/blog/ionq-hits-aq-64-milestone-ahead-of-schedule-and-sets-its-sights-even-higher", publisher: "IonQ blog (October 13, 2025)", note: "Opened. Source for the meaning of #AQ." },
  ],
};
