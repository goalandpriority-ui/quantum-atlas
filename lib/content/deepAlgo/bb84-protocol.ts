import type { DeepProfile } from "../deepTypes";

export const bb84Protocol: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "What Bennett and Brassard proposed",
      body: [
        "BB84 comes from the paper 'Quantum cryptography: Public key distribution and coin tossing' by Charles H. Bennett and Gilles Brassard. The version this page opened is the arXiv posting 2003.06557, submitted in March 2020; the page does not itself name the original 1984 venue, so the date and venue should be checked in the original conference record if you cite them.",
        "The abstract says that using quantum systems such as polarised photons to send digital information gives security that classical channels cannot provide, because eavesdropping on a quantum channel disturbs the signal in a way the users can detect. The authors combine this with an ordinary public channel to distribute a random secret key between two parties who start with no shared secret. They also describe a coin-tossing protocol, which resists conventional cheating even by an opponent with unlimited computing power, but can be defeated using the Einstein-Podolsky-Rosen paradox.",
      ],
    },
    {
      heading: "How a BB84 run proceeds",
      body: [
        "Alice sends single photons, each prepared in one of two bases (for example rectilinear or diagonal polarisation) chosen at random, encoding a random bit. Bob measures each photon in a randomly chosen basis. Afterwards they use the public channel to announce which basis each used, never the bit values, and keep only the positions where the bases matched. If nobody interfered, those bits agree. They then sacrifice a sample and compare it: an unusually high error rate reveals that someone measured the photons, because measuring in the wrong basis randomises the result.",
        "Real systems add error correction to fix honest transmission errors and privacy amplification to shrink the key so that any partial information an eavesdropper might hold becomes negligible. Both steps run over the public channel and need an authenticated classical link.",
      ],
      bullets: [
        "Quantum stage: send photons in random bases, measure in random bases.",
        "Sifting: keep only matching-basis positions.",
        "Error check: compare a sample; a high error rate signals eavesdropping.",
        "Post-processing: error correction and privacy amplification.",
      ],
    },
    {
      heading: "What BB84 does and does not guarantee",
      body: [
        "BB84 protects the key exchange against future computing advances, including quantum computers, because its security rests on physics rather than on a hard maths problem. It does not encrypt your data by itself, it needs an authenticated classical channel, and real devices have flaws such as imperfect single-photon sources and detector side channels. These implementation gaps, not the protocol, are where practical attacks have been found. For most organisations post-quantum cryptography is the lower-cost route; QKD suits specific high-security links.",
      ],
    },
  ],
  refs: [
    { title: "Quantum cryptography: Public key distribution and coin tossing", url: "https://arxiv.org/abs/2003.06557", publisher: "arXiv (C. H. Bennett, G. Brassard)", note: "Opened. Source for the abstract's claims on eavesdropping detection and coin tossing." },
  ],
};
