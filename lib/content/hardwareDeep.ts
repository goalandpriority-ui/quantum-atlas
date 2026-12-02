import type { DeepProfile } from "./deepTypes";
import { aliceBobCatQubit } from "./deepHardware/alice-bob-cat-qubit";
import { diraqCore1 } from "./deepHardware/diraq-core1";
import { dwaveAdvantage2 } from "./deepHardware/dwave-advantage2";
import { googleSycamore } from "./deepHardware/google-sycamore";
import { googleWillow } from "./deepHardware/google-willow";
import { ibmCondor } from "./deepHardware/ibm-condor";
import { ibmEagle } from "./deepHardware/ibm-eagle";
import { ibmHeron } from "./deepHardware/ibm-heron";
import { ibmOsprey } from "./deepHardware/ibm-osprey";
import { ionqForte } from "./deepHardware/ionq-forte";
import { ionqTempo } from "./deepHardware/ionq-tempo";
import { iqmGarnet } from "./deepHardware/iqm-garnet";
import { nttPhotonic } from "./deepHardware/ntt-photonic";
import { originWukong } from "./deepHardware/origin-wukong";
import { pasqalFresnel } from "./deepHardware/pasqal-fresnel";
import { quantinuumH2 } from "./deepHardware/quantinuum-h2";
import { queraAquila } from "./deepHardware/quera-aquila";
import { rigettiNovera } from "./deepHardware/rigetti-novera";
import { rikenH60 } from "./deepHardware/riken-h60";
import { xanaduBorealis } from "./deepHardware/xanadu-borealis";

// Deep-dive profiles for hardware pages, keyed by processor slug.
export const hardwareDeep: Record<string, DeepProfile> = {
  "alice-bob-cat-qubit": aliceBobCatQubit,
  "diraq-core1": diraqCore1,
  "dwave-advantage2": dwaveAdvantage2,
  "google-sycamore": googleSycamore,
  "google-willow": googleWillow,
  "ibm-condor": ibmCondor,
  "ibm-eagle": ibmEagle,
  "ibm-heron": ibmHeron,
  "ibm-osprey": ibmOsprey,
  "ionq-forte": ionqForte,
  "ionq-tempo": ionqTempo,
  "iqm-garnet": iqmGarnet,
  "ntt-photonic": nttPhotonic,
  "origin-wukong": originWukong,
  "pasqal-fresnel": pasqalFresnel,
  "quantinuum-h2": quantinuumH2,
  "quera-aquila": queraAquila,
  "rigetti-novera": rigettiNovera,
  "riken-h60": rikenH60,
  "xanadu-borealis": xanaduBorealis,
};
