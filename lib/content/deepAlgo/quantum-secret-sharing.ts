import type { DeepProfile } from "../deepTypes";

export const quantumSecretSharing: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Splitting a secret across several parties",
      body: [
        "Hillery, Buzek and Berthiaume's 'Quantum secret sharing' (arXiv quant-ph/9806063, 1998) uses GHZ states, which are multiparticle entangled states, to divide a message among parties. A classical message is split into pieces so that no proper subset of holders can recover it, but all the pieces together can. The paper also covers splitting a single qubit into two parts, where both are needed to reconstruct it. In the quantum protocol an eavesdropper necessarily introduces detectable errors.",
        "The abstract does not give a fixed number of parties, so the exact thresholds for larger groups should be checked in the paper and in later threshold-scheme work.",
      ],
    },
    {
      heading: "Compared with classical secret sharing and with QKD",
      body: [
        "Classical secret sharing splits a secret using mathematics, and its security comes from information-theoretic properties of the shares. The quantum version adds eavesdropper detection, as in BB84 and E91, by using entangled states for distribution. It is a research topic and small demonstrations have been done, but it is not widely deployed, and it shares the practical difficulties of QKD such as distance limits and device imperfections.",
      ],
      bullets: [
        "Resource: GHZ states shared among the parties.",
        "Guarantee: no incomplete group can recover the message; an eavesdropper causes detectable errors.",
        "Status: research-stage; not mainstream infrastructure.",
      ],
    },
  ],
  refs: [
    { title: "Quantum secret sharing", url: "https://arxiv.org/abs/quant-ph/9806063", publisher: "arXiv (Hillery, Buzek, Berthiaume)", note: "Opened. Source for the GHZ-state scheme and the eavesdropper-detection statement." },
    { title: "Quantum cryptography: Public key distribution and coin tossing", url: "https://arxiv.org/abs/2003.06557", publisher: "arXiv (Bennett, Brassard)", note: "Opened. The related key-distribution idea." },
  ],
};
