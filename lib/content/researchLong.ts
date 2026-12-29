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
  // REGISTER-LIST
};
