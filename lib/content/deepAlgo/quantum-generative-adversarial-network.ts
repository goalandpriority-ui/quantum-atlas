import type { DeepProfile } from "../deepTypes";

export const quantumGenerativeAdversarialNetwork: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "The proposal",
      body: [
        "Lloyd and Weedbrook's 'Quantum generative adversarial learning' (arXiv 1804.09139, Physical Review Letters 121, 040502, 2018) proposes a quantum version of generative adversarial networks, where a generator tries to produce data that a discriminator cannot tell from real data, and both are implemented on quantum information processors. The framework covers data that is a quantum state and data that is classical.",
        "The abstract says quantum adversarial networks 'may exhibit an exponential advantage over classical adversarial networks', and that this applies when the data consists of samples from measurements made on high-dimensional spaces. The word 'may' matters: it is a possibility the authors identify, not a demonstrated or proven result. The abstract gives no derivation, complexity assumptions or experiments.",
      ],
    },
    {
      heading: "A convergence result",
      body: [
        "Separately, the authors prove that the quantum game's unique fixed point occurs when the generator matches the statistics of the data, and say this proof is simpler than the classical one. That is a statement about where training should end up, not about how fast it gets there or whether it avoids poor local optima in practice.",
        "Later work trains small quantum GANs on hardware and simulators, but this page did not open those papers and does not claim a practical advantage today.",
      ],
      bullets: [
        "Generator and discriminator: both quantum circuits.",
        "Claimed possibility: exponential advantage for high-dimensional measurement data.",
        "Proved: unique fixed point where generator statistics match the data.",
      ],
    },
  ],
  refs: [
    { title: "Quantum generative adversarial learning", url: "https://www.arxiv.org/abs/1804.09139", publisher: "arXiv (S. Lloyd, C. Weedbrook), Phys. Rev. Lett. 121, 040502", note: "Opened. Source for the hedged exponential-advantage statement and the fixed-point proof." },
  ],
};
