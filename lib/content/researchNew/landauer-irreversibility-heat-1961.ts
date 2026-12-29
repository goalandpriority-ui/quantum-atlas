import type { ResearchPaper } from "../researchTypes";

export const landauerIrreversibilityHeat1961: ResearchPaper = {
  slug: "landauer-irreversibility-heat-1961",
  title: "Irreversibility and Heat Generation in the Computing Process",
  authors: "Rolf Landauer",
  institution: "IBM Research",
  date: "1961",
  category: "theory",
  difficulty: 3,
  plainSummary:
    "Rolf Landauer asked whether computing has an unavoidable energy cost. He argued that the only steps that must give off heat are those that throw information away, such as resetting a bit, and that each such step costs heat of the order of kT, which for one random bit is stated today as kT ln 2. Steps that can be undone carry no such fixed cost.",
  keyFindings: [
    "A logic step is logically irreversible when two or more input states lead to the same output, as with AND or with resetting a bit to 0.",
    "Logical irreversibility forces physical irreversibility: merging states must push entropy into the surroundings, usually as heat.",
    "The minimum is of order kT per irreversible function; for one erased random bit the modern figure is kT ln 2, about 2.9 × 10⁻²¹ J at 300 K.",
    "The abstract presents this heat as the price of standardizing signals, so that a device no longer depends on its exact logical history.",
    "Two simple bistable device models relate switching speed to dissipation and estimate errors caused by thermal fluctuations.",
    "Experiments from 2012 to 2016 with colloidal particles and nanomagnets measured slow-erasure costs close to kT ln 2.",
  ],
  realWorldImpact:
    "The paper moved the question of computing’s energy floor from engineering to physics and located the unavoidable cost in forgetting. It led to Bennett’s reversible computing and to the modern thermodynamics of information. Quantum gates are reversible by construction, but quantum computers still reset qubits and discard error syndromes, and those steps are erasures in Landauer’s sense. Today’s chips dissipate far above the bound, so it is a floor, not a forecast.",
  technicalAbstract:
    "Computers contain devices that evaluate logical functions without a single-valued inverse. Landauer argues that this logical irreversibility implies physical irreversibility, so that each irreversible function requires a minimum heat generation per machine cycle, typically of order kT. The dissipation has a job: it standardizes signals, so a device’s state no longer depends on its exact logical history. Two simple but representative models of bistable devices are then studied in more detail, analysing their switching kinetics to relate speed to energy dissipation and estimating the errors that thermal fluctuations cause.",
  venue: "IBM Journal of Research and Development 5(3), 183–191 (July 1961)",
  reference:
    "R. Landauer (1961). Irreversibility and Heat Generation in the Computing Process. IBM Journal of Research and Development 5(3), 183–191. DOI: 10.1147/rd.53.0183.",
  lastUpdated: "December 29, 2026",
};
