// Single-qubit Bloch-sphere engine. A pure state is a unit vector (x, y, z);
// every gate here is a rotation of that vector (up to a global phase that has no physical effect).
import { mulberry32 } from "./sim";

export type V3 = [number, number, number];

export type GateDef = {
  id: string;
  label: string;
  name: string;
  axis: V3;
  angle: number; // radians, right-handed rotation about axis
  note: string;
  param?: boolean;
};

const R = Math.SQRT1_2;
export const GATE_LIST: GateDef[] = [
  { id: "X", label: "X", name: "Pauli-X (NOT)", axis: [1, 0, 0], angle: Math.PI, note: "Half-turn about the x axis." },
  { id: "Y", label: "Y", name: "Pauli-Y", axis: [0, 1, 0], angle: Math.PI, note: "Half-turn about the y axis." },
  { id: "Z", label: "Z", name: "Pauli-Z", axis: [0, 0, 1], angle: Math.PI, note: "Half-turn about the z axis." },
  { id: "H", label: "H", name: "Hadamard", axis: [R, 0, R], angle: Math.PI, note: "Half-turn about the axis halfway between x and z." },
  { id: "S", label: "S", name: "S gate (√Z)", axis: [0, 0, 1], angle: Math.PI / 2, note: "Quarter-turn about z." },
  { id: "SDG", label: "S†", name: "S-dagger", axis: [0, 0, 1], angle: -Math.PI / 2, note: "Quarter-turn about z, the other way." },
  { id: "T", label: "T", name: "T gate (π/8)", axis: [0, 0, 1], angle: Math.PI / 4, note: "Eighth-turn about z." },
  { id: "TDG", label: "T†", name: "T-dagger", axis: [0, 0, 1], angle: -Math.PI / 4, note: "Eighth-turn about z, the other way." },
  { id: "SX", label: "√X", name: "Square root of X", axis: [1, 0, 0], angle: Math.PI / 2, note: "Quarter-turn about x." },
  { id: "RX", label: "Rx", name: "Rotation about x", axis: [1, 0, 0], angle: 0, note: "Rotate by any angle about x.", param: true },
  { id: "RY", label: "Ry", name: "Rotation about y", axis: [0, 1, 0], angle: 0, note: "Rotate by any angle about y.", param: true },
  { id: "RZ", label: "Rz", name: "Rotation about z", axis: [0, 0, 1], angle: 0, note: "Rotate by any angle about z.", param: true },
];

export const gateById = (id: string) => GATE_LIST.find((g) => g.id === id) as GateDef;

export const norm = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// Rodrigues rotation
export function rotate(v: V3, axis: V3, ang: number): V3 {
  const k = norm(axis), c = Math.cos(ang), s = Math.sin(ang);
  const kv = cross(k, v), kd = dot(k, v);
  return [v[0] * c + kv[0] * s + k[0] * kd * (1 - c), v[1] * c + kv[1] * s + k[1] * kd * (1 - c), v[2] * c + kv[2] * s + k[2] * kd * (1 - c)];
}

export function applyGate(v: V3, id: string, angle = 0): V3 {
  const g = gateById(id);
  return rotate(v, g.axis, g.param ? angle : g.angle);
}
export const gateAngle = (id: string, angle = 0) => { const g = gateById(id); return g.param ? angle : g.angle; };

// ---------- angles and amplitudes ----------

export function toAngles(v: V3): { theta: number; phi: number } {
  const z = Math.max(-1, Math.min(1, v[2]));
  const theta = Math.acos(z);
  let phi = Math.atan2(v[1], v[0]);
  if (phi < 0) phi += 2 * Math.PI;
  if (Math.hypot(v[0], v[1]) < 1e-9) phi = 0;
  return { theta, phi };
}
export const fromAngles = (theta: number, phi: number): V3 => [Math.sin(theta) * Math.cos(phi), Math.sin(theta) * Math.sin(phi), Math.cos(theta)];

// |psi> = cos(theta/2)|0> + e^{i phi} sin(theta/2)|1>, global phase chosen so the |0> amplitude is real and >= 0
export function amplitudes(v: V3) {
  const { theta, phi } = toAngles(v);
  const a = Math.cos(theta / 2), bm = Math.sin(theta / 2);
  return { a, bRe: bm * Math.cos(phi), bIm: bm * Math.sin(phi), p0: a * a, p1: bm * bm, theta, phi };
}

export const NAMED: { id: string; label: string; ket: string; v: V3 }[] = [
  { id: "0", label: "|0⟩", ket: "|0⟩", v: [0, 0, 1] },
  { id: "1", label: "|1⟩", ket: "|1⟩", v: [0, 0, -1] },
  { id: "+", label: "|+⟩", ket: "(|0⟩ + |1⟩)/√2", v: [1, 0, 0] },
  { id: "-", label: "|−⟩", ket: "(|0⟩ − |1⟩)/√2", v: [-1, 0, 0] },
  { id: "+i", label: "|+i⟩", ket: "(|0⟩ + i|1⟩)/√2", v: [0, 1, 0] },
  { id: "-i", label: "|−i⟩", ket: "(|0⟩ − i|1⟩)/√2", v: [0, -1, 0] },
];

// ---------- measurement ----------

export type Basis = "X" | "Y" | "Z";
export const BASIS_AXIS: Record<Basis, V3> = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] };
export const probPlus = (v: V3, b: Basis) => (1 + dot(v, BASIS_AXIS[b])) / 2;

export function measureOnce(v: V3, b: Basis, rnd: () => number): { outcome: 0 | 1; after: V3 } {
  const p = probPlus(v, b);
  const m = BASIS_AXIS[b];
  return rnd() < p ? { outcome: 0, after: [...m] as V3 } : { outcome: 1, after: [-m[0], -m[1], -m[2]] as V3 };
}
export function shots(v: V3, b: Basis, n: number, seed: number) {
  const rnd = mulberry32(seed);
  const p = probPlus(v, b);
  let plus = 0;
  for (let i = 0; i < n; i++) if (rnd() < p) plus++;
  return { plus, minus: n - plus, p };
}

// ---------- paths and sequences ----------

export function pathPoints(v: V3, id: string, angle = 0, steps = 24): V3[] {
  const g = gateById(id), ang = gateAngle(id, angle);
  return Array.from({ length: steps + 1 }, (_, i) => rotate(v, g.axis, (ang * i) / steps));
}

export type Step = { id: string; angle?: number };
export function runSequence(v0: V3, seq: Step[]): V3 {
  return seq.reduce((v, s) => applyGate(v, s.id, s.angle ?? 0), v0);
}
export function sequenceName(seq: Step[]): string {
  return seq.map((s) => gateById(s.id).label + (s.angle !== undefined && gateById(s.id).param ? `(${fmtAngle(s.angle)})` : "")).join(" → ") || "(nothing yet)";
}
export function fmtAngle(a: number): string {
  const m = a / Math.PI;
  const t: [number, string][] = [[0, "0"], [1, "π"], [-1, "−π"], [0.5, "π/2"], [-0.5, "−π/2"], [0.25, "π/4"], [-0.25, "−π/4"], [1 / 3, "π/3"], [2 / 3, "2π/3"], [0.75, "3π/4"], [0.125, "π/8"]];
  for (const [x, s] of t) if (Math.abs(m - x) < 1e-6) return s;
  return `${m.toFixed(3)}π`;
}

// ---------- shortest gate sequences (breadth-first search) ----------

const SEARCH_GATES = ["H", "S", "SDG", "T", "TDG", "X", "Y", "Z"];
const keyOf = (v: V3) => v.map((x) => Math.round(x * 2000)).join(",");

export function shortest(start: V3, target: V3, maxDepth = 8): string[] | null {
  const tk = keyOf(target);
  if (keyOf(start) === tk) return [];
  let frontier: { v: V3; path: string[] }[] = [{ v: start, path: [] }];
  const seen = new Set<string>([keyOf(start)]);
  for (let d = 1; d <= maxDepth; d++) {
    const next: { v: V3; path: string[] }[] = [];
    for (const f of frontier) for (const g of SEARCH_GATES) {
      const nv = applyGate(f.v, g);
      const k = keyOf(nv);
      if (seen.has(k)) continue;
      seen.add(k);
      const path = [...f.path, g];
      if (k === tk) return path;
      next.push({ v: nv, path });
    }
    frontier = next;
    if (frontier.length > 40000) break;
  }
  return null;
}

export type Challenge = { id: string; title: string; hint: string; target: V3; recipe: string[] };
const seqTarget = (ids: string[]) => ids.reduce((v, g) => applyGate(v, g), [0, 0, 1] as V3);
export const CHALLENGES: Challenge[] = [
  { id: "flip", title: "Flip to |1⟩", hint: "The quantum NOT.", recipe: ["X"], target: [0, 0, -1] },
  { id: "plus", title: "Reach |+⟩", hint: "One gate puts the vector on the equator.", recipe: ["H"], target: [1, 0, 0] },
  { id: "minus", title: "Reach |−⟩", hint: "Equator, then the opposite side.", recipe: ["H", "Z"], target: [-1, 0, 0] },
  { id: "plusi", title: "Reach |+i⟩", hint: "From |+⟩ a quarter-turn about z moves to the y axis.", recipe: ["H", "S"], target: [0, 1, 0] },
  { id: "minusi", title: "Reach |−i⟩", hint: "Same idea, other direction.", recipe: ["H", "SDG"], target: [0, -1, 0] },
  { id: "eighth", title: "Half-way between +x and +y", hint: "An eighth-turn about z from |+⟩.", recipe: ["H", "T"], target: seqTarget(["H", "T"]) },
  { id: "tilt", title: "Tilt |0⟩ by 45° towards −y", hint: "Sandwich a z-rotation between two Hadamards.", recipe: ["H", "T", "H"], target: seqTarget(["H", "T", "H"]) },
  { id: "far", title: "A longer one", hint: "Alternate H and T.", recipe: ["H", "T", "H", "T"], target: seqTarget(["H", "T", "H", "T"]) },
];

export const fidelity = (a: V3, b: V3) => (1 + dot(a, b)) / 2;
