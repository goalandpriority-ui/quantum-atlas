// Exact 3-qubit state-vector engine for teleportation and superdense coding.
// Qubit order: q0 is the most significant bit of the basis index. Teleportation: q0 = message, q1 = Alice's half, q2 = Bob's half.
import { mulberry32 } from "./sim";

export type C = { r: number; i: number };
export type State = C[];

const c = (r: number, i = 0): C => ({ r, i });
const add = (a: C, b: C): C => c(a.r + b.r, a.i + b.i);
const mul = (a: C, b: C): C => c(a.r * b.r - a.i * b.i, a.r * b.i + a.i * b.r);
const abs2 = (a: C) => a.r * a.r + a.i * a.i;
const S2 = Math.SQRT1_2;

export type Mat = [C, C, C, C];
export const GATES: Record<string, Mat> = {
  I: [c(1), c(0), c(0), c(1)],
  X: [c(0), c(1), c(1), c(0)],
  Z: [c(1), c(0), c(0), c(-1)],
  H: [c(S2), c(S2), c(S2), c(-S2)],
};

export function zero(n: number): State { const s: State = Array.from({ length: 1 << n }, () => c(0)); s[0] = c(1); return s; }
export function kron(a: State, b: State): State { const out: State = []; for (const x of a) for (const y of b) out.push(mul(x, y)); return out; }

export function apply1(s: State, q: number, n: number, m: Mat): State {
  const out = s.map((x) => ({ ...x })); const bit = 1 << (n - 1 - q);
  for (let k = 0; k < s.length; k++) {
    if (k & bit) continue;
    const a = s[k], b = s[k | bit];
    out[k] = add(mul(m[0], a), mul(m[1], b));
    out[k | bit] = add(mul(m[2], a), mul(m[3], b));
  }
  return out;
}
export function cnot(s: State, ctl: number, tgt: number, n: number): State {
  const out = s.map((x) => ({ ...x })); const cb = 1 << (n - 1 - ctl), tb = 1 << (n - 1 - tgt);
  for (let k = 0; k < s.length; k++) if (k & cb && !(k & tb)) { out[k] = s[k | tb]; out[k | tb] = s[k]; }
  return out;
}

export function message(theta: number, phi: number): State {
  return [c(Math.cos(theta / 2)), c(Math.sin(theta / 2) * Math.cos(phi), Math.sin(theta / 2) * Math.sin(phi))];
}
// Bell state k in 0..3: k = 2a + b gives (|0,b> + (-1)^a |1,~b>)/sqrt2. k = 0 is |Phi+>.
export function bell(k: number): State {
  const a = (k >> 1) & 1, b = k & 1;
  let s = kron(b ? [c(0), c(1)] : [c(1), c(0)], a ? [c(0), c(1)] : [c(1), c(0)]);
  // prepare |a b> then H on first, CNOT: first qubit H gives (|0> + (-1)^a |1>)/sqrt2
  s = [c(0), c(0), c(0), c(0)]; s[(a << 1) | b] = c(1);
  s = apply1(s, 0, 2, GATES.H); s = cnot(s, 0, 1, 2);
  return s;
}

export const BELL_NAMES = ["|Φ+⟩", "|Ψ+⟩", "|Φ−⟩", "|Ψ−⟩"];
// With the preparation above: k=0 -> (|00>+|11>)/√2, k=1 -> (|01>+|10>)/√2, k=2 -> (|00>-|11>)/√2, k=3 -> (|01>-|10>)/√2.

export type Stage = { name: string; state: State };

export type TeleportRun = {
  stages: Stage[];
  outcomes: { m0: number; m1: number; prob: number; bobBefore: State; bobAfter: State; fidBefore: number; fidAfter: number; blochBefore: V3; blochAfter: V3 }[];
};
export type V3 = [number, number, number];

export function bloch1(q: State): V3 {
  const a = q[0], b = q[1];
  const x = 2 * (a.r * b.r + a.i * b.i), y = 2 * (a.r * b.i - a.i * b.r), z = abs2(a) - abs2(b);
  return [x, y, z];
}
export function fidelity1(a: State, b: State): number {
  const r = a[0].r * b[0].r + a[0].i * b[0].i + a[1].r * b[1].r + a[1].i * b[1].i;
  const i = a[0].r * b[0].i - a[0].i * b[0].r + a[1].r * b[1].i - a[1].i * b[1].r;
  return r * r + i * i;
}

// Post-measurement state of q2 (given q0 = m0, q1 = m1), plus the probability.
function collapse(s: State, m0: number, m1: number): { prob: number; bob: State } {
  const base = (m0 << 2) | (m1 << 1);
  const a = s[base], b = s[base | 1];
  const p = abs2(a) + abs2(b);
  const k = p > 1e-15 ? 1 / Math.sqrt(p) : 0;
  return { prob: p, bob: [c(a.r * k, a.i * k), c(b.r * k, b.i * k)] };
}
function correct(q: State, m0: number, m1: number): State {
  let s = q;
  if (m1) s = [s[1], s[0]];                 // X
  if (m0) s = [s[0], c(-s[1].r, -s[1].i)];   // Z
  return s;
}

export function teleport(msg: State, pair: State = bell(0)): TeleportRun {
  const s0 = kron(msg, pair);
  const s1 = cnot(s0, 0, 1, 3);
  const s2 = apply1(s1, 0, 3, GATES.H);
  const outcomes = [];
  for (let m0 = 0; m0 < 2; m0++) for (let m1 = 0; m1 < 2; m1++) {
    const { prob, bob } = collapse(s2, m0, m1);
    const after = correct(bob, m0, m1);
    outcomes.push({ m0, m1, prob, bobBefore: bob, bobAfter: after, fidBefore: fidelity1(bob, msg), fidAfter: fidelity1(after, msg), blochBefore: bloch1(bob), blochAfter: bloch1(after) });
  }
  return { stages: [{ name: "Start: message ⊗ shared pair", state: s0 }, { name: "After CNOT (q0 → q1)", state: s1 }, { name: "After H on q0", state: s2 }], outcomes };
}

export function pickOutcome(run: TeleportRun, seed: number) {
  const r = mulberry32(seed)(); let acc = 0;
  for (const o of run.outcomes) { acc += o.prob; if (r < acc) return o; }
  return run.outcomes[3];
}

// Average teleportation fidelity (with the standard corrections) when the shared pair is a Werner state of visibility v:
// v|Phi+><Phi+| + (1-v) I/4. Computed by averaging over the four Bell states with their weights and over the outcomes.
export function bellWeights(v: number): number[] { return [0, 1, 2, 3].map((k) => (k === 0 ? v : 0) + (1 - v) / 4); }
export function teleportFidelity(theta: number, phi: number, v: number): number {
  const w = bellWeights(v); const msg = message(theta, phi); let f = 0;
  for (let k = 0; k < 4; k++) { const run = teleport(msg, bell(k)); for (const o of run.outcomes) f += w[k] * o.prob * o.fidAfter; }
  return f;
}
export const teleportAvgFormula = (v: number) => (1 + v) / 2;
export const CLASSICAL_FIDELITY = 2 / 3;

// ---------- superdense coding ----------
export function superdense(bits: [number, number], pair: State = bell(0)) {
  // Alice holds q0 of the pair. Message 'ab': apply X if b, then Z if a.
  const [a, b] = bits;
  const gates: string[] = []; let s = pair;
  if (b) { s = apply1(s, 0, 2, GATES.X); gates.push("X"); }
  if (a) { s = apply1(s, 0, 2, GATES.Z); gates.push("Z"); }
  const sent = s;
  let t = cnot(s, 0, 1, 2); t = apply1(t, 0, 2, GATES.H);
  const probs = t.map(abs2);
  const idx = probs.indexOf(Math.max(...probs));
  return { gates: gates.length ? gates.join("·") : "I", sent, probs, decoded: [(idx >> 1) & 1, idx & 1] as [number, number], pDecode: probs[(a << 1) | b] };
}
export function superdenseSuccess(v: number): number {
  const w = bellWeights(v); let p = 0;
  for (let k = 0; k < 4; k++) for (const m of [0, 1, 2, 3]) p += w[k] * superdense([(m >> 1) & 1, m & 1], bell(k)).pDecode / 4;
  return p;
}
export const superdenseFormula = (v: number) => (1 + 3 * v) / 4;

export function stateLabel(s: State, n: number, eps = 1e-9) {
  const rows: { ket: string; re: number; im: number; p: number }[] = [];
  s.forEach((x, k) => { const p = abs2(x); if (p > eps) rows.push({ ket: k.toString(2).padStart(n, "0"), re: x.r, im: x.i, p }); });
  return rows;
}
