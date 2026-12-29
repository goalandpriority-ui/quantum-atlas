import type { ResearchLong } from "./researchTypes";
import type { DeepProfile } from "./deepTypes";
import { einsteinPodolskyRosen1935Long } from "./researchLong/einstein-podolsky-rosen-1935";
import { einsteinPodolskyRosen1935Deep } from "./deepResearch/einstein-podolsky-rosen-1935";
import { bellEprParadox1964Long } from "./researchLong/bell-epr-paradox-1964";
import { bellEprParadox1964Deep } from "./deepResearch/bell-epr-paradox-1964";
import { clauserHorneShimonyHolt1969Long } from "./researchLong/clauser-horne-shimony-holt-1969";
import { clauserHorneShimonyHolt1969Deep } from "./deepResearch/clauser-horne-shimony-holt-1969";
import { aspectBellTimeVaryingAnalyzers1982Long } from "./researchLong/aspect-bell-time-varying-analyzers-1982";
import { aspectBellTimeVaryingAnalyzers1982Deep } from "./deepResearch/aspect-bell-time-varying-analyzers-1982";
import { landauerIrreversibilityHeat1961Long } from "./researchLong/landauer-irreversibility-heat-1961";
import { landauerIrreversibilityHeat1961Deep } from "./deepResearch/landauer-irreversibility-heat-1961";
import { bennettLogicalReversibility1973Long } from "./researchLong/bennett-logical-reversibility-1973";
import { bennettLogicalReversibility1973Deep } from "./deepResearch/bennett-logical-reversibility-1973";
import { benioffQuantumTuringMachine1980Long } from "./researchLong/benioff-quantum-turing-machine-1980";
import { benioffQuantumTuringMachine1980Deep } from "./deepResearch/benioff-quantum-turing-machine-1980";
import { woottersZurekNoCloning1982Long } from "./researchLong/wootters-zurek-no-cloning-1982";
import { woottersZurekNoCloning1982Deep } from "./deepResearch/wootters-zurek-no-cloning-1982";
import { bennettWiesnerSuperdenseCoding1992Long } from "./researchLong/bennett-wiesner-superdense-coding-1992";
import { bennettWiesnerSuperdenseCoding1992Deep } from "./deepResearch/bennett-wiesner-superdense-coding-1992";
import { barencoElementaryGates1995Long } from "./researchLong/barenco-elementary-gates-1995";
import { barencoElementaryGates1995Deep } from "./deepResearch/barenco-elementary-gates-1995";
import { cleveEkertMacchiavelloMoscaAlgorithmsRevisited1998Long } from "./researchLong/cleve-ekert-macchiavello-mosca-algorithms-revisited-1998";
import { cleveEkertMacchiavelloMoscaAlgorithmsRevisited1998Deep } from "./deepResearch/cleve-ekert-macchiavello-mosca-algorithms-revisited-1998";
import { bennettBernsteinBrassardVaziraniStrengthsWeaknesses1997Long } from "./researchLong/bennett-bernstein-brassard-vazirani-strengths-weaknesses-1997";
import { bennettBernsteinBrassardVaziraniStrengthsWeaknesses1997Deep } from "./deepResearch/bennett-bernstein-brassard-vazirani-strengths-weaknesses-1997";
import { bealsLowerBoundsByPolynomials1998Long } from "./researchLong/beals-lower-bounds-by-polynomials-1998";
import { bealsLowerBoundsByPolynomials1998Deep } from "./deepResearch/beals-lower-bounds-by-polynomials-1998";
import { ambainisQuantumAdversaryLowerBounds2000Long } from "./researchLong/ambainis-quantum-adversary-lower-bounds-2000";
import { ambainisQuantumAdversaryLowerBounds2000Deep } from "./deepResearch/ambainis-quantum-adversary-lower-bounds-2000";
import { farhiGutmannDecisionTrees1998Long } from "./researchLong/farhi-gutmann-decision-trees-1998";
import { farhiGutmannDecisionTrees1998Deep } from "./deepResearch/farhi-gutmann-decision-trees-1998";
import { childsExponentialSpeedupQuantumWalk2003Long } from "./researchLong/childs-exponential-speedup-quantum-walk-2003";
import { childsExponentialSpeedupQuantumWalk2003Deep } from "./deepResearch/childs-exponential-speedup-quantum-walk-2003";
import { ambainisElementDistinctness2004Long } from "./researchLong/ambainis-element-distinctness-2004";
import { ambainisElementDistinctness2004Deep } from "./deepResearch/ambainis-element-distinctness-2004";
import { szegedyQuantumMarkovChainSpeedup2004Long } from "./researchLong/szegedy-quantum-markov-chain-speedup-2004";
import { szegedyQuantumMarkovChainSpeedup2004Deep } from "./deepResearch/szegedy-quantum-markov-chain-speedup-2004";
import { farhiGoldstoneGutmannNandTree2007Long } from "./researchLong/farhi-goldstone-gutmann-nand-tree-2007";
import { farhiGoldstoneGutmannNandTree2007Deep } from "./deepResearch/farhi-goldstone-gutmann-nand-tree-2007";
import { kuperbergDihedralHiddenSubgroup2003Long } from "./researchLong/kuperberg-dihedral-hidden-subgroup-2003";
import { kuperbergDihedralHiddenSubgroup2003Deep } from "./deepResearch/kuperberg-dihedral-hidden-subgroup-2003";
// REGISTER-IMPORTS

// Server-only: imported by components/ResearchPaperPage.tsx, never by a client component.
export const researchLong: Record<string, { long: ResearchLong; deep: DeepProfile }> = {
  "einstein-podolsky-rosen-1935": { long: einsteinPodolskyRosen1935Long, deep: einsteinPodolskyRosen1935Deep },
  "bell-epr-paradox-1964": { long: bellEprParadox1964Long, deep: bellEprParadox1964Deep },
  "clauser-horne-shimony-holt-1969": { long: clauserHorneShimonyHolt1969Long, deep: clauserHorneShimonyHolt1969Deep },
  "aspect-bell-time-varying-analyzers-1982": { long: aspectBellTimeVaryingAnalyzers1982Long, deep: aspectBellTimeVaryingAnalyzers1982Deep },
  "landauer-irreversibility-heat-1961": { long: landauerIrreversibilityHeat1961Long, deep: landauerIrreversibilityHeat1961Deep },
  "bennett-logical-reversibility-1973": { long: bennettLogicalReversibility1973Long, deep: bennettLogicalReversibility1973Deep },
  "benioff-quantum-turing-machine-1980": { long: benioffQuantumTuringMachine1980Long, deep: benioffQuantumTuringMachine1980Deep },
  "wootters-zurek-no-cloning-1982": { long: woottersZurekNoCloning1982Long, deep: woottersZurekNoCloning1982Deep },
  "bennett-wiesner-superdense-coding-1992": { long: bennettWiesnerSuperdenseCoding1992Long, deep: bennettWiesnerSuperdenseCoding1992Deep },
  "barenco-elementary-gates-1995": { long: barencoElementaryGates1995Long, deep: barencoElementaryGates1995Deep },
  "cleve-ekert-macchiavello-mosca-algorithms-revisited-1998": { long: cleveEkertMacchiavelloMoscaAlgorithmsRevisited1998Long, deep: cleveEkertMacchiavelloMoscaAlgorithmsRevisited1998Deep },
  "bennett-bernstein-brassard-vazirani-strengths-weaknesses-1997": { long: bennettBernsteinBrassardVaziraniStrengthsWeaknesses1997Long, deep: bennettBernsteinBrassardVaziraniStrengthsWeaknesses1997Deep },
  "beals-lower-bounds-by-polynomials-1998": { long: bealsLowerBoundsByPolynomials1998Long, deep: bealsLowerBoundsByPolynomials1998Deep },
  "ambainis-quantum-adversary-lower-bounds-2000": { long: ambainisQuantumAdversaryLowerBounds2000Long, deep: ambainisQuantumAdversaryLowerBounds2000Deep },
  "farhi-gutmann-decision-trees-1998": { long: farhiGutmannDecisionTrees1998Long, deep: farhiGutmannDecisionTrees1998Deep },
  "childs-exponential-speedup-quantum-walk-2003": { long: childsExponentialSpeedupQuantumWalk2003Long, deep: childsExponentialSpeedupQuantumWalk2003Deep },
  "ambainis-element-distinctness-2004": { long: ambainisElementDistinctness2004Long, deep: ambainisElementDistinctness2004Deep },
  "szegedy-quantum-markov-chain-speedup-2004": { long: szegedyQuantumMarkovChainSpeedup2004Long, deep: szegedyQuantumMarkovChainSpeedup2004Deep },
  "farhi-goldstone-gutmann-nand-tree-2007": { long: farhiGoldstoneGutmannNandTree2007Long, deep: farhiGoldstoneGutmannNandTree2007Deep },
  "kuperberg-dihedral-hidden-subgroup-2003": { long: kuperbergDihedralHiddenSubgroup2003Long, deep: kuperbergDihedralHiddenSubgroup2003Deep },
  // REGISTER-LIST
};
