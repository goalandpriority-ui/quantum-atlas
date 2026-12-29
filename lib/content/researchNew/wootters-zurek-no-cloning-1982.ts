import type { ResearchPaper } from "../researchTypes";

export const woottersZurekNoCloning1982: ResearchPaper = {
  slug: "wootters-zurek-no-cloning-1982",
  title: "A single quantum cannot be cloned",
  authors: "W. K. Wootters and W. H. Zurek",
  institution: "Williams College (Wootters) and Los Alamos National Laboratory (Zurek), as listed in their 2009 retrospective",
  date: "1982",
  category: "theory",
  difficulty: 2,
  plainSummary: "A two-page letter asking whether any device, such as a laser amplifier, could turn one photon of unknown polarization into several identical copies. Wootters and Zurek show that the linearity of quantum mechanics forbids it for every quantum system, which also sank a 1982 proposal for faster-than-light signalling.",
  keyFindings: [
    "A machine that copies vertical and horizontal polarization must, by linearity, turn a diagonal photon into an entangled or mixed pair, never two diagonal photons.",
    "The argument uses nothing about photons beyond linearity, so it applies to every quantum system.",
    "If copying were possible, many copies would reveal an unknown state exactly, for example by measuring their Stokes parameters.",
    "Perfect copying would make Nick Herbert’s 1982 FLASH signalling scheme work, so the letter also shows why that scheme fails.",
    "Imperfect copying is allowed; later work found the best single-qubit copier reaches fidelity 5/6, the value an ideal stimulated-emission amplifier gives.",
  ],
  realWorldImpact: "The no-cloning theorem is why an eavesdropper on quantum key distribution cannot copy photons and wait, why quantum error correction spreads information instead of backing it up, and why teleportation must destroy the original. Optimal approximate cloning, which grew out of the letter, became a standard tool for analysing attacks on quantum cryptography.",
  technicalAbstract: "Stimulated emission can produce a second photon with the same polarization as an incoming one. The authors ask whether this or any other process could amplify an arbitrary quantum state into several systems each in that same state; if so, the state of a single photon could be learned by measuring the copies. They argue that the linearity of quantum mechanics rules this out. A device that copies two orthogonal polarizations produces, for a superposition of them, a two-photon state that is not the product of two copies. The conclusion holds for any quantum system.",
  venue: "Nature, volume 299, pages 802–803 (1982)",
  reference: "Wootters, W. K., & Zurek, W. H. (1982). A single quantum cannot be cloned. Nature, 299, 802–803. DOI: 10.1038/299802a0.",
  lastUpdated: "December 29, 2026",
};
