import type { ResearchPaper } from "../researchTypes";

export const bellEprParadox1964: ResearchPaper = {
  slug: "bell-epr-paradox-1964",
  title: "On the Einstein Podolsky Rosen Paradox",
  authors: "J. S. Bell",
  institution: "Department of Physics, University of Wisconsin, Madison (on leave from SLAC and CERN)",
  date: "1964",
  category: "theory",
  difficulty: 3,
  plainSummary:
    "Bell asked whether the extra “hidden” variables that Einstein, Podolsky and Rosen hoped for could reproduce quantum mechanics if every result depends only on local settings. He proved they cannot: any such local model obeys an inequality on spin correlations that the quantum singlet state breaks, which turned a philosophical dispute into something an experiment can test.",
  keyFindings: [
    "Local hidden-variable models of a spin singlet must satisfy 1 + P(b,c) ≥ |P(a,b) − P(a,c)| for any three measurement directions a, b and c.",
    "The quantum prediction P(a,b) = −a·b breaks that inequality for many choices of directions, so no local model reproduces it exactly.",
    "A local model cannot even approximate the quantum curve arbitrarily well: Bell’s example forces its error terms to satisfy ε + δ ≥ (√2 − 1)/4 ≈ 0.104.",
    "Single-particle spin statistics are easy to reproduce with hidden variables; the clash appears only for correlations between two separated particles.",
    "Bell flagged that only experiments that change the settings while the particles are in flight can test locality properly.",
  ],
  realWorldImpact:
    "The paper is the theoretical root of every Bell test, from Freedman and Clauser in 1972 to the loophole-free tests of 2015 and the 2022 Nobel Prize in Physics. In quantum information, a measured Bell violation is the evidence behind entanglement-based key distribution (Ekert 1991) and device-independent protocols, where security or randomness rests on correlations that no local model can produce.",
  technicalAbstract:
    "Bell writes the locality assumption behind the EPR argument as a model in which a hidden parameter λ, drawn from a distribution ρ(λ), fixes the ±1 outcome at each wing as a function of that wing’s own setting only. For the spin singlet, perfect anticorrelation along equal axes forces the two outcome functions to be opposite. From this he derives an inequality linking correlations along three directions and shows that the quantum correlation −a·b violates it, and that a local model cannot approximate it to arbitrary accuracy. He extends the argument to systems with more than two levels and concludes that any hidden-variable completion reproducing quantum statistics must let a distant setting influence a result instantly.",
  venue: "Physics Physique Fizika 1 (3), 195–200 (1964)",
  reference:
    "J. S. Bell (1964). On the Einstein Podolsky Rosen Paradox. Physics Physique Fizika 1 (3), 195–200. DOI 10.1103/PhysicsPhysiqueFizika.1.195.",
  lastUpdated: "December 29, 2026",
};
