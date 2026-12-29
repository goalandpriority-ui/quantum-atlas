import type { ResearchPaper } from "../researchTypes";

export const aspectBellTimeVaryingAnalyzers1982: ResearchPaper = {
  slug: "aspect-bell-time-varying-analyzers-1982",
  title: "Experimental Test of Bell’s Inequalities Using Time-Varying Analyzers",
  authors: "Alain Aspect, Jean Dalibard, Gérard Roger",
  institution: "Institut d’Optique Théorique et Appliquée, Orsay, France",
  date: "1982",
  category: "theory",
  difficulty: 3,
  plainSummary:
    "The first Bell test in which each side’s measurement setting changed while the photons were already in flight. Fast optical switches sent each photon to one of two polarisers, changing about every 10 ns, so neither setting could reach the other side in time at light speed. The correlations still broke the local bound, by 5 standard deviations.",
  keyFindings: [
    "Each analyser was an acousto-optical switch, an ultrasonic standing wave in water, followed by two polarisers; the switch changed channel about every 10 ns.",
    "The switches stood 6 m from the source; the paper compares the switching time and the 5 ns cascade lifetime with L/c = 40 ns.",
    "Measured S = 0.101 ± 0.020 against a local-realist bound of S ≤ 0: a violation by 5 standard deviations.",
    "The quantum prediction for the real optics, 0.112, sits about half a standard deviation from the measured value.",
    "The authors state that the switching was quasi-periodic, not random, and incomplete, so a fully conclusive test still needed random, complete switching.",
  ],
  realWorldImpact:
    "Bell had argued that only settings chosen during the particles’ flight could test locality. This was the first experiment to try it, and it set the design that Innsbruck made rigorous in 1998 and the 2015 loophole-free tests completed. Those tests underpin device-independent key distribution and certified randomness, where a Bell violation is the evidence that a device is genuinely quantum.",
  technicalAbstract:
    "The authors measure correlations between the linear polarisations of photon pairs from an atomic cascade, using analysers whose orientation changes with time. On each side an acousto-optical switch, with the two sides running at slightly different frequencies near 50 MHz, routes light to one of two linear polarisers. Each analyser therefore acts as a polariser that jumps between two orientations in a time short compared with the photons’ travel time through the apparatus. The data agree with quantum mechanics and violate a Bell inequality by 5 standard deviations.",
  venue: "Physical Review Letters, volume 49, issue 25, pages 1804–1807 (20 December 1982)",
  reference:
    "Aspect, A., Dalibard, J., & Roger, G. (1982). Experimental Test of Bell’s Inequalities Using Time-Varying Analyzers. Physical Review Letters, 49(25), 1804–1807. DOI: 10.1103/PhysRevLett.49.1804",
  lastUpdated: "December 29, 2026",
};
