import type { ResearchPaper } from "../researchTypes";

export const bennettWiesnerSuperdenseCoding1992: ResearchPaper = {
  slug: "bennett-wiesner-superdense-coding-1992",
  title: "Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states",
  authors: "Charles H. Bennett and Stephen J. Wiesner",
  institution: "IBM Research Division, T. J. Watson Research Center, Yorktown Heights, New York; Brookline, Massachusetts (Wiesner)",
  date: "1992",
  category: "theory",
  difficulty: 3,
  plainSummary: "Bennett and Wiesner asked which joint states of an entangled pair can be produced by acting on only one of its two particles. The answer gave the first scheme, now called superdense coding, in which one spin-½ particle carries two classical bits because its entangled partner is already at the receiving end.",
  keyFindings: [
    "Acting on one particle of a singlet pair reaches exactly those pair states in which the untouched particle still looks completely random.",
    "Four of those reachable states are mutually orthogonal, and the identity plus 180° rotations about z, x and y produce them.",
    "Alice sends one particle to Bob, Bob applies one of the four operations and returns it, and Alice’s joint measurement reads two bits.",
    "The scheme saves no particles or transmissions overall; its gain is that half the traffic can be sent before the message exists.",
    "The apparent privacy fails against an active intermediary, so public checks like those of quantum key distribution are still needed.",
  ],
  realWorldImpact: "The letter fixed the exchange rate “one qubit plus one shared entangled pair carries two classical bits”, which teleportation reversed a year later and which later became the superdense-coding lower bound on entanglement-assisted channel capacity. Experiments since 1996 with photons and trapped ions have reported between 1.13 and 2.09 bits per transmitted system. It is a teaching and resource-counting tool, not a deployed service.",
  technicalAbstract: "Operations on one member of an Einstein-Podolsky-Rosen pair cannot alter the measurement statistics of the other member. The authors work out which two-particle states are reachable from a singlet by operations on one particle alone, with or without an auxiliary system, and find that this set contains four orthogonal states. Hence two bits can be encoded reliably in one spin-½ particle: Alice prepares a pair and sends one particle to Bob, who applies one of four unitary operations and returns it, after which Alice’s joint measurement of both particles identifies Bob’s choice. They extend the count to higher-dimensional particles and sketch an optical version.",
  venue: "Physical Review Letters, volume 69, issue 20, pages 2881–2884 (16 November 1992)",
  reference: "Bennett, C. H., & Wiesner, S. J. (1992). Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states. Physical Review Letters, 69(20), 2881–2884. DOI 10.1103/PhysRevLett.69.2881",
  lastUpdated: "December 29, 2026",
};
