import type { DeepProfile } from "./deepTypes";
import { ibm } from "./deep/ibm";
import { google } from "./deep/google";
import { ionq } from "./deep/ionq";
import { quantinuum } from "./deep/quantinuum";
import { rigetti } from "./deep/rigetti";
import { dWave } from "./deep/d-wave";
import { microsoft } from "./deep/microsoft";
import { quera } from "./deep/quera";
import { pasqal } from "./deep/pasqal";
import { xanadu } from "./deep/xanadu";
import { iqm } from "./deep/iqm";
import { aliceBob } from "./deep/alice-bob";
import { classiq } from "./deep/classiq";
import { multiverseComputing } from "./deep/multiverse-computing";
import { originQuantum } from "./deep/origin-quantum";
import { phasecraft } from "./deep/phasecraft";
import { qCtrl } from "./deep/q-ctrl";
import { quantumComputingInc } from "./deep/quantum-computing-inc";
import { strangeworks } from "./deep/strangeworks";
import { zapataAi } from "./deep/zapata-ai";

export const companyDeep: Record<string, DeepProfile> = {
  ibm,
  google,
  ionq,
  quantinuum,
  rigetti,
  "d-wave": dWave,
  microsoft,
  quera,
  pasqal,
  xanadu,
  iqm,
  "alice-bob": aliceBob,
  classiq,
  "multiverse-computing": multiverseComputing,
  "origin-quantum": originQuantum,
  phasecraft,
  "q-ctrl": qCtrl,
  "quantum-computing-inc": quantumComputingInc,
  strangeworks,
  "zapata-ai": zapataAi,
};
