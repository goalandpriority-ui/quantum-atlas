import type { CircuitBlock, LessonBlock, LessonDiagramId } from "./lessonTypes";
import type { Op } from "../quantum/sim";

// Small builders that keep lesson files readable.
export const p = (text: string): LessonBlock => ({ t: "p", text });
export const h3 = (text: string): LessonBlock => ({ t: "h3", text });
export const ul = (...items: string[]): LessonBlock => ({ t: "ul", items });
export const ol = (...items: string[]): LessonBlock => ({ t: "ol", items });
export const math = (lines: string[], caption?: string): LessonBlock => ({ t: "math", lines, caption });
export const example = (title: string, ...steps: string[]): LessonBlock => ({ t: "example", title, steps });
export const callout = (title: string, text: string): LessonBlock => ({ t: "callout", title, text });
export const diagram = (id: LessonDiagramId, caption: string): LessonBlock => ({ t: "diagram", id, caption });
export const table = (head: string[], rows: string[][], caption?: string): LessonBlock => ({ t: "table", head, rows, caption });
export const check = (...items: [string, string][]): LessonBlock => ({ t: "check", items: items.map(([q, a]) => ({ q, a })) });

// Interactive circuit widget. Use the gate helpers in `g` to describe columns.
export const circuit = (spec: Omit<CircuitBlock, "t">): LessonBlock => ({ t: "circuit", ...spec });

export const g = {
  H: (q: number): Op => ({ id: "H", qubits: [q] }),
  X: (q: number): Op => ({ id: "X", qubits: [q] }),
  Y: (q: number): Op => ({ id: "Y", qubits: [q] }),
  Z: (q: number): Op => ({ id: "Z", qubits: [q] }),
  S: (q: number): Op => ({ id: "S", qubits: [q] }),
  T: (q: number): Op => ({ id: "T", qubits: [q] }),
  TDG: (q: number): Op => ({ id: "TDG", qubits: [q] }),
  RX: (q: number, angle: number): Op => ({ id: "RX", qubits: [q], angle }),
  RY: (q: number, angle: number): Op => ({ id: "RY", qubits: [q], angle }),
  RZ: (q: number, angle: number): Op => ({ id: "RZ", qubits: [q], angle }),
  CX: (c: number, t: number): Op => ({ id: "CX", qubits: [c, t] }),
  CZ: (a: number, b: number): Op => ({ id: "CZ", qubits: [a, b] }),
  CP: (c: number, t: number, angle: number): Op => ({ id: "CP", qubits: [c, t], angle }),
  SWAP: (a: number, b: number): Op => ({ id: "SWAP", qubits: [a, b] }),
  CCX: (a: number, b: number, t: number): Op => ({ id: "CCX", qubits: [a, b, t] }),
};
