import type { DeepProfile } from "../deepTypes";

export const quantumDigitalSignatures: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A signature that many parties can check",
      body: [
        "Gottesman and Chuang's 'Quantum Digital Signatures' (arXiv quant-ph/0105032, May 2001) describes a scheme where a sender, Alice, signs a message so that many recipients can verify it, and all of them agree either that the message came from Alice or that it was altered. The authors claim unconditional security grounded in quantum physics, and show the scheme is secure with one particular method of distributing the quantum keys.",
        "The model is a quantum counterpart of classical public-key signatures: Alice's public key is a set of quantum states whose exact identity only she knows.",
      ],
    },
    {
      heading: "Why it is not a drop-in replacement",
      body: [
        "Quantum public keys are harder to handle than classical ones. Each recipient needs a copy of the key, only a limited number of copies can circulate before the scheme becomes insecure, and sending an m-bit message uses order m qubits per recipient. These costs are why quantum signatures remain a research topic, mostly studied through simplified experimental versions, while real systems migrate to post-quantum classical signature schemes. This page did not open the later experimental papers.",
      ],
      bullets: [
        "Public key: quantum states, copies limited.",
        "Cost: order m qubits per recipient for an m-bit message.",
        "Security: unconditional (as claimed), physics-based.",
        "Practicality: research stage; compare with post-quantum classical signatures.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Digital Signatures", url: "https://arxiv.org/abs/quant-ph/0105032", publisher: "arXiv (D. Gottesman, I. Chuang)", note: "Opened. Source for the scheme, the quantum public keys and the O(m) qubits per recipient cost." },
    { title: "Quantum cryptography: Public key distribution and coin tossing", url: "https://arxiv.org/abs/2003.06557", publisher: "arXiv (Bennett, Brassard)", note: "Opened. Related quantum-cryptography background." },
  ],
};
