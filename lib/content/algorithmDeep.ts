import type { DeepProfile } from "./deepTypes";
import { shorsAlgorithm } from "./deepAlgo/shors-algorithm";
import { groversAlgorithm } from "./deepAlgo/grovers-algorithm";
import { vqe } from "./deepAlgo/vqe";
import { qaoa } from "./deepAlgo/qaoa";
import { hhlAlgorithm } from "./deepAlgo/hhl-algorithm";
import { quantumPhaseEstimation } from "./deepAlgo/quantum-phase-estimation";
import { quantumFourierTransform } from "./deepAlgo/quantum-fourier-transform";
import { deutschJozsa } from "./deepAlgo/deutsch-jozsa";
import { bernsteinVazirani } from "./deepAlgo/bernstein-vazirani";
import { simonsAlgorithm } from "./deepAlgo/simons-algorithm";

// Deep-dive profiles for algorithms. Add a slug here after writing its file in lib/content/deepAlgo/.
export const algorithmDeep: Record<string, DeepProfile> = {
  "shors-algorithm": shorsAlgorithm,
  "grovers-algorithm": groversAlgorithm,
  "vqe": vqe,
  "qaoa": qaoa,
  "hhl-algorithm": hhlAlgorithm,
  "quantum-phase-estimation": quantumPhaseEstimation,
  "quantum-fourier-transform": quantumFourierTransform,
  "deutsch-jozsa": deutschJozsa,
  "bernstein-vazirani": bernsteinVazirani,
  "simons-algorithm": simonsAlgorithm,
};
