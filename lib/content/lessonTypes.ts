import type { DeepRef } from "./deepTypes";
import type { Op } from "../quantum/sim";

export type LessonDiagramId =
  | "complex-plane"
  | "phase-circle"
  | "basis-plane"
  | "reflection-h"
  | "unitary-vs-not"
  | "measure-projection"
  | "bloch-axes"
  | "bloch-cardinal"
  | "state-growth"
  | "kronecker-layout"
  | "basis-tree"
  | "bell-vs-product"
  | "bloch-shrink"
  | "ghz-w"
  | "qc-timeline"
  | "amplitude-interference"
  | "qc-stack"
  | "error-threshold"
  | "energy-levels"
  | "t1-decay"
  | "no-cloning"
  | "bit-qubit-space"
  | "holevo"
  | "superdense"
  | "mz-interferometer"
  | "pure-vs-mixed"
  | "grover-4"
  | "bell-circuit"
  | "chsh-setup"
  | "chsh-bound"
  | "correlation-curve"
  | "cnot-truth"
  | "universality-ladder"
  | "qft-circuit"
  | "qpe-circuit"
  | "algo-landscape"
  | "shor-flow"
  | "period-peaks"
  | "modexp-cycle"
  | "grover-geometry"
  | "grover-curve"
  | "grover-circuit"
  | "rep-code"
  | "surface-patch"
  | "lambda-scaling"
  | "thermal-occupation"
  | "fidelity-budget"
  | "complexity-map"
  | "bloch-channels"
  | "trotter-error"
  | "adiabatic-levels"
  | "adiabatic-success"
  | "repeater-chain"
  | "link-loss"
  | "ft-ladder"
  | "qldpc-compare"
  | "bit-order"
  | "circuit-anatomy"
  | "transpile-flow"
  | "hw-workflow"
  | "gate-symbols"
  | "framework-stack"
  | "teleport-circuit"
  | "teleport-fidelity"
  | "qkd-rate"
  | "amp-curve"
  | "fringe-buildup"
  | "tunnel-barrier"
  | "spin-chain";

// An interactive circuit the reader can run in the browser (see LessonCircuit).
// Qubit numbering: q0 is the first wire. Results are shown Qiskit-style, with q0 as the RIGHTMOST digit.
export type CircuitBlock = {
  t: "circuit";
  title: string;
  n: number;
  init?: number[];
  cols: Op[][];
  measure?: number[]; // qubits to read out (default: all)
  shots?: number; // default 1024
  predict: string; // shown before running
  explain: string; // shown after running (brief)
};

export type LessonBlock =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "math"; lines: string[]; caption?: string }
  | { t: "example"; title: string; steps: string[] }
  | { t: "callout"; title: string; text: string }
  | { t: "diagram"; id: LessonDiagramId; caption: string }
  | { t: "table"; head: string[]; rows: string[][]; caption?: string }
  | { t: "check"; items: { q: string; a: string }[] }
  | CircuitBlock;

export type LessonSection = {
  id: string;
  heading: string;
  blocks: LessonBlock[];
};

export type Lesson = {
  slug: string;
  level: number;
  levelTitle: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string[];
  youWillLearn: string[];
  prerequisites: { slug: string; title: string }[];
  next: { slug: string; title: string }[];
  sections: LessonSection[];
  refs: DeepRef[];
  checkedOn: string;
  refsNote?: string;
};
