import type { DeepProfile } from "../deepTypes";

export const kitaevSixStateProtocol: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A note on the name of this page",
      body: [
        "The page URL contains 'kitaev', but the protocol is analysed under the name of Dagmar Bruss, and the page title on this site reflects that. This page did not find a source attributing the six-state protocol to Alexei Kitaev, so the URL name should not be read as a claim about its inventor. The papers opened are credited below.",
      ],
    },
    {
      heading: "BB84 with three bases",
      body: [
        "Bruss's 'Optimal eavesdropping in quantum cryptography with six states' (arXiv quant-ph/9805019, May 1998) generalises the Bennett-Brassard protocol from two conjugate bases to three, giving six states. The author calculates the optimal mutual information between the sender and an eavesdropper and concludes that the six-state scheme is safer against eavesdropping on single qubits than the one based on two conjugate bases.",
        "The intuition is that with more bases, any measurement the eavesdropper makes is more likely to disturb the state in a detectable way. The cost is efficiency: Alice and Bob agree on a basis only one time in three, instead of one in two, so more raw key is discarded. The abstract does not state error-rate thresholds, so this page does not give numbers; check the full paper or later security analyses.",
      ],
      bullets: [
        "BB84: two bases, four states, bases match half the time.",
        "Six-state: three bases, six states, bases match one third of the time (standard consequence of the extra basis).",
        "Benefit: better security against attacks on single qubits (as concluded by the paper).",
      ],
    },
  ],
  refs: [
    { title: "Optimal eavesdropping in quantum cryptography with six states", url: "https://arxiv.org/abs/quant-ph/9805019", publisher: "arXiv (D. Bruss)", note: "Opened. Source for the three-basis generalisation and the security conclusion; no error thresholds in the abstract." },
    { title: "Quantum cryptography: Public key distribution and coin tossing", url: "https://arxiv.org/abs/2003.06557", publisher: "arXiv (Bennett, Brassard)", note: "Opened. The BB84 baseline." },
  ],
};
