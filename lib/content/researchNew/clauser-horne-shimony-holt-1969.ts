import type { ResearchPaper } from "../researchTypes";

export const clauserHorneShimonyHolt1969: ResearchPaper = {
  slug: "clauser-horne-shimony-holt-1969",
  title: "Proposed Experiment to Test Local Hidden-Variable Theories",
  authors: "John F. Clauser, Michael A. Horne, Abner Shimony, Richard A. Holt",
  institution: "Columbia University; Boston University; Harvard University",
  date: "1969",
  category: "theory",
  difficulty: 3,
  plainSummary:
    "Bell’s 1964 inequality assumed perfect correlations that no real apparatus gives. Clauser, Horne, Shimony and Holt rewrote it so that it holds for imperfect correlations, expressed it in photon counting rates, and showed that an upgraded version of an existing calcium-cascade experiment could decide between quantum mechanics and every local hidden-variable theory.",
  keyFindings: [
    "Any local hidden-variable model obeys |P(a,b) − P(a,c)| + P(b′,b) + P(b′,c) ≤ 2, without needing a setting pair with perfect correlation.",
    "Quantum mechanics reaches 2√2 ≈ 2.83 on that combination with polarizers at relative angles of 22.5° and 67.5°.",
    "One extra assumption, that detection after a photon leaves a polarizer does not depend on the polarizer’s setting, turns the inequality into ratios of coincidence rates, so poor detectors cancel out.",
    "With perfect correlation (F = 1) a violation needs polarizer transmission above 2/(1 + √2) ≈ 0.83, a bar that rises as the collection cone widens.",
    "Earlier experiments (Wu–Shaknov, Kocher–Commins) could not decide the question; the paper names what to change.",
  ],
  realWorldImpact:
    "The paper gave experimenters a test they could actually run. Freedman and Clauser ran it in 1972 and reported a violation of about six standard deviations; Aspect’s 1982 switching experiment used a closely related form, and the 2015 Delft loophole-free test measured the CHSH quantity directly. The same combination is the check behind device-independent key distribution and certified randomness, and Clauser shared the 2022 Nobel Prize in Physics for this line of work.",
  technicalAbstract:
    "The authors extend Bell’s theorem, which shows that some quantum predictions cannot be reproduced by any local hidden-variable theory, to situations that real laboratories can produce. They drop Bell’s requirement of perfect correlation, derive a four-correlation inequality, and add an assumption about detector behaviour that lets it be written in terms of measured coincidence rates. They then argue that the Kocher–Commins measurement of polarization correlations between two visible photons from an atomic cascade, if extended to intermediate polarizer angles and better polarizers, would decide between quantum mechanics and local hidden-variable theories.",
  venue: "Physical Review Letters 23 (15), 880–884 (13 October 1969)",
  reference:
    "J. F. Clauser, M. A. Horne, A. Shimony and R. A. Holt (1969), “Proposed Experiment to Test Local Hidden-Variable Theories”, Physical Review Letters 23, 880–884. DOI: 10.1103/PhysRevLett.23.880.",
  lastUpdated: "December 29, 2026",
};
