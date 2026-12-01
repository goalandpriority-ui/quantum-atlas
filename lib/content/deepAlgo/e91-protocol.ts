import type { DeepProfile } from "../deepTypes";

export const e91Protocol: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Security from Bell's theorem",
      body: [
        "Artur Ekert's 1991 protocol builds key distribution on entanglement. A Physics World article on his work, opened for this page, explains the lineage: the Einstein-Podolsky-Rosen paradox of 1935, John Bell's 1964 framework that tests whether entangled states can be described by classical hidden variables, and Bell tests since the 1970s showing that quantum correlations cannot be explained that way.",
        "The article states Ekert realised in 1991 that a Bell test could reveal whether an eavesdropper had intercepted entangled photons, since interception would destroy the entanglement and leave only classical correlations. So E91 uses a violation of a Bell inequality as the security check, rather than checking disturbance of prepared states as BB84 does.",
      ],
    },
    {
      heading: "How a run works",
      body: [
        "A source distributes entangled pairs, one particle to each party. Each party measures in one of several randomly chosen bases. They announce the bases publicly. Where the bases agree, the results are correlated and become raw key bits. Where the bases differ, the results are used to compute a Bell-inequality statistic. If that statistic shows the expected violation, the pairs were genuinely entangled and not tapped; if it falls toward the classical limit, the key is discarded.",
      ],
      bullets: [
        "Source: entangled pairs sent to Alice and Bob.",
        "Matching bases: key bits.",
        "Non-matching bases: Bell test used to detect an eavesdropper.",
      ],
    },
    {
      heading: "Loopholes and device independence",
      body: [
        "The Physics World article says quantum protocols can be proven unbreakable only if implemented properly, and that closing Bell loopholes, where classical effects could mimic quantum results, is important for security. This idea leads to device-independent QKD, where security is argued from the observed Bell violation without trusting the internal workings of the devices. That is a stronger guarantee but demands very high-quality experiments, so practical systems remain far simpler.",
      ],
    },
  ],
  refs: [
    { title: "How Albert Einstein and John Bell inspired Artur Ekert's breakthrough in quantum cryptography", url: "https://physicsworld.com/a/how-albert-einstein-and-john-bell-inspired-artur-ekerts-breakthrough-in-quantum-cryptography/", publisher: "Physics World", note: "Opened. Source for the 1991 date, the Bell-test security idea and the loophole caveat. I did not open Ekert's original 1991 paper." },
    { title: "Quantum cryptography: Public key distribution and coin tossing", url: "https://arxiv.org/abs/2003.06557", publisher: "arXiv (C. H. Bennett, G. Brassard)", note: "Opened. For comparison with the prepare-and-measure approach." },
  ],
};
