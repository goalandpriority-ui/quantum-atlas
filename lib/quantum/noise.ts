// Single-qubit noise: exact Bloch-vector evolution, Kraus channels on a 2x2 density matrix,
// simulated T1, Ramsey, echo and Rabi experiments with seeded shot noise, and simple fitting.
// Convention: Bloch z = +1 is |0>, the ground state that relaxation drives towards.
import { mulberry32 } from "./sim";

export type V3 = [number, number, number];
type C = { r: number; i: number };
type Rho = [[C, C], [C, C]];
const c = (r: number, i = 0): C => ({ r, i });
const add = (a: C, b: C): C => c(a.r + b.r, a.i + b.i);
const mul = (a: C, b: C): C => c(a.r * b.r - a.i * b.i, a.r * b.i + a.i * b.r);
const conj = (a: C): C => c(a.r, -a.i);
const scale = (a: C, k: number): C => c(a.r * k, a.i * k);

type Mat = [[C, C], [C, C]];
const mm = (a: Mat, b: Mat): Mat => [[add(mul(a[0][0], b[0][0]), mul(a[0][1], b[1][0])), add(mul(a[0][0], b[0][1]), mul(a[0][1], b[1][1]))], [add(mul(a[1][0], b[0][0]), mul(a[1][1], b[1][0])), add(mul(a[1][0], b[0][1]), mul(a[1][1], b[1][1]))]];
const dag = (a: Mat): Mat => [[conj(a[0][0]), conj(a[1][0])], [conj(a[0][1]), conj(a[1][1])]];
const addM = (a: Mat, b: Mat): Mat => [[add(a[0][0], b[0][0]), add(a[0][1], b[0][1])], [add(a[1][0], b[1][0]), add(a[1][1], b[1][1])]];
const scaleM = (a: Mat, k: number): Mat => [[scale(a[0][0], k), scale(a[0][1], k)], [scale(a[1][0], k), scale(a[1][1], k)]];

export const I2: Mat = [[c(1), c(0)], [c(0), c(1)]];
export const PX: Mat = [[c(0), c(1)], [c(1), c(0)]];
export const PY: Mat = [[c(0), c(0, -1)], [c(0, 1), c(0)]];
export const PZ: Mat = [[c(1), c(0)], [c(0), c(-1)]];

export function rhoFromBloch(v: V3): Rho {
  const [x, y, z] = v;
  return [[c((1 + z) / 2), c(x / 2, -y / 2)], [c(x / 2, y / 2), c((1 - z) / 2)]];
}
// y = 2 Im(rho10) = -2 Im(rho01)
export function bloch(r: Rho): V3 { return [2 * r[0][1].r, 2 * r[1][0].i, r[0][0].r - r[1][1].r]; }

export function applyKraus(r: Rho, ks: Mat[]): Rho {
  let out: Mat = [[c(0), c(0)], [c(0), c(0)]];
  for (const k of ks) out = addM(out, mm(mm(k, r), dag(k)));
  return out;
}

export type ChannelId = "amp" | "phase" | "depol" | "bitflip" | "phaseflip";
export const CHANNELS: { id: ChannelId; name: string; param: string; blurb: string }[] = [
  { id: "amp", name: "Amplitude damping", param: "γ", blurb: "Energy loss: |1⟩ decays to |0⟩. This is the T1 process." },
  { id: "phase", name: "Phase damping", param: "λ", blurb: "Loss of phase information without energy loss. Pure dephasing." },
  { id: "depol", name: "Depolarizing", param: "p", blurb: "With probability p the qubit is hit by a random X, Y or Z error." },
  { id: "bitflip", name: "Bit flip", param: "p", blurb: "With probability p an X error flips |0⟩ and |1⟩." },
  { id: "phaseflip", name: "Phase flip", param: "p", blurb: "With probability p a Z error flips the sign of the |1⟩ amplitude." },
];

export function kraus(id: ChannelId, p: number): Mat[] {
  const s = Math.sqrt;
  switch (id) {
    case "amp": return [[[c(1), c(0)], [c(0), c(s(1 - p))]], [[c(0), c(s(p))], [c(0), c(0)]]];
    case "phase": return [[[c(1), c(0)], [c(0), c(s(1 - p))]], [[c(0), c(0)], [c(0), c(s(p))]]];
    case "depol": return [scaleM(I2, s(1 - p)), scaleM(PX, s(p / 3)), scaleM(PY, s(p / 3)), scaleM(PZ, s(p / 3))];
    case "bitflip": return [scaleM(I2, s(1 - p)), scaleM(PX, s(p))];
    case "phaseflip": return [scaleM(I2, s(1 - p)), scaleM(PZ, s(p))];
  }
}
// Closed-form action on the Bloch vector (checked against the Kraus form in the tests).
export function channelBloch(id: ChannelId, p: number, v: V3): V3 {
  const [x, y, z] = v;
  switch (id) {
    case "amp": return [x * Math.sqrt(1 - p), y * Math.sqrt(1 - p), z * (1 - p) + p];
    case "phase": return [x * Math.sqrt(1 - p), y * Math.sqrt(1 - p), z];
    case "depol": { const k = 1 - (4 * p) / 3; return [x * k, y * k, z * k]; }
    case "bitflip": return [x, y * (1 - 2 * p), z * (1 - 2 * p)];
    case "phaseflip": return [x * (1 - 2 * p), y * (1 - 2 * p), z];
  }
}
// Principal stretch factors (x, y, z) of the Bloch ball under each channel, plus a shift of z for amplitude damping.
export function stretch(id: ChannelId, p: number): { sx: number; sy: number; sz: number; dz: number } {
  const o = channelBloch(id, p, [0, 0, 0]);
  const a = channelBloch(id, p, [1, 1, 1]);
  return { sx: a[0], sy: a[1], sz: a[2] - o[2], dz: o[2] };
}

// ---------- T1 and T2 ----------
export const T2_MAX_FACTOR = 2; // T2 <= 2 T1
export function clampT2(t1: number, t2: number) { return Math.min(t2, T2_MAX_FACTOR * t1); }
export function pureDephasingTime(t1: number, t2: number): number { const r = 1 / t2 - 1 / (2 * t1); return r <= 1e-12 ? Infinity : 1 / r; }

export function relax(v: V3, t: number, t1: number, t2: number): V3 {
  const e2 = Math.exp(-t / t2);
  return [v[0] * e2, v[1] * e2, 1 + (v[2] - 1) * Math.exp(-t / t1)];
}
export function relaxChannel(v: V3, t: number, t1: number, t2: number): V3 {
  // The same evolution built from the Kraus channels: amplitude damping then extra pure dephasing.
  const gamma = 1 - Math.exp(-t / t1);
  let r = applyKraus(rhoFromBloch(v), kraus("amp", gamma));
  const tphi = pureDephasingTime(t1, t2);
  const lam = tphi === Infinity ? 0 : 1 - Math.exp(-2 * t / tphi);
  r = applyKraus(r, kraus("phase", lam));
  return bloch(r);
}
export const purity = (v: V3) => (1 + v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) / 2;
export const len = (v: V3) => Math.hypot(v[0], v[1], v[2]);
export const pZero = (v: V3) => (1 + v[2]) / 2;

// ---------- experiments ----------
export type Experiment = "t1" | "ramsey" | "echo" | "rabi";
export type ExpParams = { t1: number; t2: number; detuning: number; rabi: number; shots: number; points: number; tmax: number; seed: number };

// Probability of reading |1> after waiting a time t in each experiment.
export function pOne(exp: Experiment, t: number, q: ExpParams): number {
  switch (exp) {
    case "t1": return Math.exp(-t / q.t1);
    case "ramsey": return 0.5 * (1 - Math.exp(-t / q.t2) * Math.cos(q.detuning * t));
    case "echo": return 0.5 * (1 - Math.exp(-t / q.t2));
    case "rabi": return 0.5 * (1 - Math.exp(-t / q.t2) * Math.cos(q.rabi * t));
  }
}
export type Point = { t: number; p: number; est: number };
export function runExperiment(exp: Experiment, q: ExpParams): Point[] {
  const rnd = mulberry32(q.seed); const out: Point[] = [];
  for (let k = 0; k < q.points; k++) {
    const t = ((k + 0.5) / q.points) * q.tmax; const p = pOne(exp, t, q);
    let n1 = 0; for (let s = 0; s < q.shots; s++) if (rnd() < p) n1++;
    out.push({ t, p, est: n1 / q.shots });
  }
  return out;
}
// Grid-search least squares for the decay time that the experiment is sensitive to.
export function fitDecay(exp: Experiment, pts: Point[], q: ExpParams): { value: number; sse: number } {
  let best = { value: q.tmax, sse: Infinity };
  for (let i = 0; i <= 600; i++) {
    const v = q.tmax * 0.02 * Math.pow(1000, i / 600);
    const trial: ExpParams = { ...q, t1: v, t2: v };
    let sse = 0; for (const pt of pts) { const d = pt.est - pOne(exp, pt.t, trial); sse += d * d; }
    if (sse < best.sse) best = { value: v, sse };
  }
  return best;
}

// ---------- gate budgets ----------
export function depolFidelityAfter(pGate: number, n: number): number {
  // Pure state under n depolarizing gates: Bloch length shrinks by (1-4p/3) each, fidelity = (1+length)/2 for a pure target.
  return (1 + Math.pow(1 - (4 * pGate) / 3, n)) / 2;
}
export function gatesUntil(pGate: number, target: number): number {
  const k = 1 - (4 * pGate) / 3; if (k <= 0 || k >= 1) return Infinity;
  const need = 2 * target - 1; if (need <= 0) return Infinity;
  return Math.floor(Math.log(need) / Math.log(k));
}
export function coherenceAfter(gateTime: number, t2: number, n: number) { return Math.exp((-n * gateTime) / t2); }
export function gatesUntilCoherence(gateTime: number, t2: number, level: number) { return Math.floor((t2 * -Math.log(level)) / gateTime); }
