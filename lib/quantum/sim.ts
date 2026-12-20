// Small, dependency-free quantum circuit simulator used by the Circuit Builder.
// Convention: qubit 0 is the LEFTMOST bit of a basis label, so |q0 q1 q2>.

export type GateId =
  | "H" | "X" | "Y" | "Z" | "S" | "SDG" | "T" | "TDG"
  | "RX" | "RY" | "RZ" | "CX" | "CZ" | "CP" | "SWAP" | "CCX" | "M";

export type Op = { id: GateId; qubits: number[]; angle?: number };
export type Circuit = { n: number; init: number[]; cols: Op[][] };

export const MAX_QUBITS = 5;
export const MAX_COLS = 16;

export const GATE_ARITY: Record<GateId, number> = {
  H: 1, X: 1, Y: 1, Z: 1, S: 1, SDG: 1, T: 1, TDG: 1,
  RX: 1, RY: 1, RZ: 1, CX: 2, CZ: 2, CP: 2, SWAP: 2, CCX: 3, M: 1,
};

export const ROTATIONS: GateId[] = ["RX", "RY", "RZ", "CP"];
export const hasAngle = (id: GateId) => ROTATIONS.includes(id);

type C = [number, number];
type M2 = [C, C, C, C]; // [[a,b],[c,d]] row-major

const R = Math.SQRT1_2;
const c = (re: number, im = 0): C => [re, im];

function unitary(id: GateId, angle = 0): M2 {
  switch (id) {
    case "H": return [c(R), c(R), c(R), c(-R)];
    case "X": case "CX": case "CCX": return [c(0), c(1), c(1), c(0)];
    case "Y": return [c(0), c(0, -1), c(0, 1), c(0)];
    case "Z": case "CZ": return [c(1), c(0), c(0), c(-1)];
    case "S": return [c(1), c(0), c(0), c(0, 1)];
    case "SDG": return [c(1), c(0), c(0), c(0, -1)];
    case "T": return [c(1), c(0), c(0), c(Math.cos(Math.PI / 4), Math.sin(Math.PI / 4))];
    case "TDG": return [c(1), c(0), c(0), c(Math.cos(Math.PI / 4), -Math.sin(Math.PI / 4))];
    case "RX": { const k = Math.cos(angle / 2), s = Math.sin(angle / 2); return [c(k), c(0, -s), c(0, -s), c(k)]; }
    case "RY": { const k = Math.cos(angle / 2), s = Math.sin(angle / 2); return [c(k), c(-s), c(s), c(k)]; }
    case "RZ": return [c(Math.cos(angle / 2), -Math.sin(angle / 2)), c(0), c(0), c(Math.cos(angle / 2), Math.sin(angle / 2))];
    case "CP": return [c(1), c(0), c(0), c(Math.cos(angle), Math.sin(angle))];
    default: return [c(1), c(0), c(0), c(1)];
  }
}

export type State = { re: Float64Array; im: Float64Array };

export function zeroState(n: number, init?: number[]): State {
  const dim = 1 << n;
  const re = new Float64Array(dim);
  const im = new Float64Array(dim);
  let idx = 0;
  for (let q = 0; q < n; q++) if (init && init[q]) idx |= 1 << (n - 1 - q);
  re[idx] = 1;
  return { re, im };
}

const bit = (n: number, q: number) => 1 << (n - 1 - q);

function applyControlled(s: State, n: number, controls: number[], target: number, m: M2) {
  const dim = 1 << n;
  const tb = bit(n, target);
  let cmask = 0;
  for (const q of controls) cmask |= bit(n, q);
  for (let i = 0; i < dim; i++) {
    if (i & tb) continue;
    if ((i & cmask) !== cmask) continue;
    const j = i | tb;
    const ar = s.re[i], ai = s.im[i], br = s.re[j], bi = s.im[j];
    s.re[i] = m[0][0] * ar - m[0][1] * ai + m[1][0] * br - m[1][1] * bi;
    s.im[i] = m[0][0] * ai + m[0][1] * ar + m[1][0] * bi + m[1][1] * br;
    s.re[j] = m[2][0] * ar - m[2][1] * ai + m[3][0] * br - m[3][1] * bi;
    s.im[j] = m[2][0] * ai + m[2][1] * ar + m[3][0] * bi + m[3][1] * br;
  }
}

export function applyOp(s: State, n: number, op: Op) {
  const q = op.qubits;
  switch (op.id) {
    case "M": return;
    case "SWAP": {
      const ba = bit(n, q[0]), bb = bit(n, q[1]);
      const dim = 1 << n;
      for (let i = 0; i < dim; i++) {
        if ((i & ba) && !(i & bb)) {
          const j = (i & ~ba) | bb;
          [s.re[i], s.re[j]] = [s.re[j], s.re[i]];
          [s.im[i], s.im[j]] = [s.im[j], s.im[i]];
        }
      }
      return;
    }
    case "CX": case "CZ": case "CP":
      applyControlled(s, n, [q[0]], q[1], unitary(op.id, op.angle));
      return;
    case "CCX":
      applyControlled(s, n, [q[0], q[1]], q[2], unitary("CCX"));
      return;
    default:
      applyControlled(s, n, [], q[0], unitary(op.id, op.angle));
  }
}

export function simulate(circ: Circuit, upTo?: number): State {
  const s = zeroState(circ.n, circ.init);
  const end = upTo === undefined ? circ.cols.length : Math.min(upTo, circ.cols.length);
  for (let k = 0; k < end; k++) for (const op of circ.cols[k]) applyOp(s, circ.n, op);
  return s;
}

export function probabilities(s: State): number[] {
  const out: number[] = [];
  for (let i = 0; i < s.re.length; i++) out.push(s.re[i] ** 2 + s.im[i] ** 2);
  return out;
}

export const label = (i: number, n: number) => i.toString(2).padStart(n, "0");

export function bloch(s: State, n: number, q: number) {
  const b = bit(n, q);
  let r00 = 0, r11 = 0, r01r = 0, r01i = 0;
  for (let i = 0; i < s.re.length; i++) {
    if (i & b) continue;
    const j = i | b;
    r00 += s.re[i] ** 2 + s.im[i] ** 2;
    r11 += s.re[j] ** 2 + s.im[j] ** 2;
    // a0 * conj(a1)
    r01r += s.re[i] * s.re[j] + s.im[i] * s.im[j];
    r01i += s.im[i] * s.re[j] - s.re[i] * s.im[j];
  }
  const x = 2 * r01r;
  const y = -2 * r01i;
  const z = r00 - r11;
  const len = Math.sqrt(x * x + y * y + z * z);
  return { x, y, z, len, entangled: len < 0.999 };
}

export function fidelity(s: State, target: C[]): number {
  let re = 0, im = 0;
  for (let i = 0; i < target.length; i++) {
    // <target|s>
    re += target[i][0] * s.re[i] + target[i][1] * s.im[i];
    im += target[i][0] * s.im[i] - target[i][1] * s.re[i];
  }
  return re * re + im * im;
}

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function measuredQubits(circ: Circuit): number[] {
  const set = new Set<number>();
  for (const col of circ.cols) for (const op of col) if (op.id === "M") set.add(op.qubits[0]);
  return set.size ? [...set].sort((a, b) => a - b) : Array.from({ length: circ.n }, (_, i) => i);
}

function sampleIndex(p: number[], r: number): number {
  let acc = 0;
  for (let i = 0; i < p.length; i++) {
    acc += p[i];
    if (r < acc) return i;
  }
  return p.length - 1;
}

export type Shots = { counts: Record<string, number>; shots: number; measured: number[] };

export function runShots(
  circ: Circuit,
  shots: number,
  seed: number,
  gateError = 0,
  readoutError = 0
): Shots {
  const rnd = mulberry32(seed);
  const measured = measuredQubits(circ);
  const counts: Record<string, number> = {};
  const n = circ.n;

  const ideal = gateError === 0 ? probabilities(simulate(circ)) : null;
  const paulis: Op["id"][] = ["X", "Y", "Z"];

  for (let k = 0; k < shots; k++) {
    let idx: number;
    if (ideal) {
      idx = sampleIndex(ideal, rnd());
    } else {
      const s = zeroState(n, circ.init);
      for (const col of circ.cols) {
        for (const op of col) {
          if (op.id === "M") continue;
          applyOp(s, n, op);
          for (const q of op.qubits) {
            if (rnd() < gateError) {
              const pid = paulis[Math.floor(rnd() * 3)];
              applyOp(s, n, { id: pid, qubits: [q] });
            }
          }
        }
      }
      idx = sampleIndex(probabilities(s), rnd());
    }
    let key = "";
    for (const q of measured) {
      let b = (idx >> (n - 1 - q)) & 1;
      if (readoutError > 0 && rnd() < readoutError) b ^= 1;
      key += b;
    }
    counts[key] = (counts[key] || 0) + 1;
  }
  return { counts, shots, measured };
}

export function stats(circ: Circuit) {
  let gates = 0, twoQ = 0, tCount = 0, depth = 0;
  for (const col of circ.cols) {
    const real = col.filter((o) => o.id !== "M");
    if (real.length) depth++;
    for (const o of real) {
      gates++;
      if (o.qubits.length >= 2) twoQ++;
      if (o.id === "T" || o.id === "TDG") tCount++;
    }
  }
  return { gates, twoQ, tCount, depth };
}

export function describe(s: State, n: number): string[] {
  const out: string[] = [];
  const p = probabilities(s);
  const nz = p.map((v, i) => ({ v, i })).filter((x) => x.v > 1e-6);
  if (nz.length === 1) {
    out.push(`All the probability sits on |${label(nz[0].i, n)}⟩. The register is in a definite classical state.`);
  } else {
    const first = nz[0].v;
    const equal = nz.every((x) => Math.abs(x.v - first) < 1e-6);
    out.push(
      equal
        ? `Equal superposition of ${nz.length} basis states, each with probability ${(first * 100).toFixed(1)}%.`
        : `Superposition of ${nz.length} basis states with unequal probabilities.`
    );
    // relative phases
    const phases = nz.map((x) => Math.atan2(s.im[x.i], s.re[x.i]));
    const same = phases.every((ph) => Math.abs(Math.cos(ph - phases[0]) - 1) < 1e-6);
    if (!same) out.push("The amplitudes carry different phases. Probabilities do not show them, but later gates can turn phase differences into measurable differences (interference).");
  }
  const ent: number[] = [];
  for (let q = 0; q < n; q++) if (n > 1 && bloch(s, n, q).entangled) ent.push(q);
  if (ent.length >= 2) out.push(`Qubits ${ent.map((q) => "q" + q).join(", ")} are entangled with each other (their individual states are mixed).`);
  else if (n > 1 && ent.length === 0) out.push("No qubit is entangled with the rest: the state is a product of single-qubit states.");
  return out;
}

// ---------- export ----------

const PI = Math.PI;

export function fmtAngle(a: number): string {
  const r = a / PI;
  for (const d of [1, 2, 3, 4, 6, 8]) {
    const k = Math.round(r * d);
    if (Math.abs(r * d - k) < 1e-9) {
      if (k === 0) return "0";
      const num = k === 1 ? "pi" : k === -1 ? "-pi" : `${k}*pi`;
      return d === 1 ? num : `${num}/${d}`;
    }
  }
  return a.toFixed(6);
}

const QASM_NAME: Record<GateId, string> = {
  H: "h", X: "x", Y: "y", Z: "z", S: "s", SDG: "sdg", T: "t", TDG: "tdg",
  RX: "rx", RY: "ry", RZ: "rz", CX: "cx", CZ: "cz", CP: "cu1", SWAP: "swap", CCX: "ccx", M: "measure",
};

export function toQasm(circ: Circuit): string {
  const meas = measuredQubits(circ);
  const lines = ["OPENQASM 2.0;", 'include "qelib1.inc";'];
  // qelib1.inc has no swap gate, so define it when the circuit uses one
  if (circ.cols.some((col) => col.some((o) => o.id === "SWAP"))) lines.push("gate swap a, b { cx a, b; cx b, a; cx a, b; }");
  lines.push(`qreg q[${circ.n}];`, `creg c[${meas.length}];`);
  circ.init.forEach((v, q) => { if (v && q < circ.n) lines.push(`x q[${q}];`); });
  for (const col of circ.cols) {
    for (const op of col) {
      if (op.id === "M") continue;
      const args = op.qubits.map((q) => `q[${q}]`).join(",");
      const nm = QASM_NAME[op.id];
      lines.push(hasAngle(op.id) ? `${nm}(${fmtAngle(op.angle ?? 0)}) ${args};` : `${nm} ${args};`);
    }
  }
  meas.forEach((q, k) => lines.push(`measure q[${q}] -> c[${k}];`));
  return lines.join("\n");
}

const QISKIT_NAME: Record<GateId, string> = {
  H: "h", X: "x", Y: "y", Z: "z", S: "s", SDG: "sdg", T: "t", TDG: "tdg",
  RX: "rx", RY: "ry", RZ: "rz", CX: "cx", CZ: "cz", CP: "cp", SWAP: "swap", CCX: "ccx", M: "measure",
};

export function toQiskit(circ: Circuit): string {
  const meas = measuredQubits(circ);
  const lines = [
    "from qiskit import QuantumCircuit",
    "from math import pi",
    "",
    `qc = QuantumCircuit(${circ.n}, ${meas.length})`,
  ];
  circ.init.forEach((v, q) => { if (v && q < circ.n) lines.push(`qc.x(${q})`); });
  for (const col of circ.cols) {
    for (const op of col) {
      if (op.id === "M") continue;
      const args = op.qubits.join(", ");
      const nm = QISKIT_NAME[op.id];
      lines.push(hasAngle(op.id) ? `qc.${nm}(${fmtAngle(op.angle ?? 0)}, ${args})` : `qc.${nm}(${args})`);
    }
    if (col.some((o) => o.id !== "M")) lines.push("qc.barrier()");
  }
  meas.forEach((q, k) => lines.push(`qc.measure(${q}, ${k})`));
  lines.push("", "# Qiskit prints bit strings with qubit 0 on the RIGHT; this site writes qubit 0 on the LEFT.");
  return lines.join("\n");
}

// ---------- validation and sharing ----------

const IDS = new Set<string>(Object.keys(GATE_ARITY));

export function validate(raw: unknown): Circuit | null {
  try {
    const o = raw as { n?: unknown; init?: unknown; cols?: unknown };
    const n = Number(o.n);
    if (!Number.isInteger(n) || n < 1 || n > MAX_QUBITS) return null;
    if (!Array.isArray(o.cols) || o.cols.length < 1 || o.cols.length > MAX_COLS) return null;
    const init = Array.isArray(o.init) ? o.init.slice(0, n).map((v) => (v ? 1 : 0)) : [];
    while (init.length < n) init.push(0);
    const cols: Op[][] = [];
    for (const col of o.cols as unknown[]) {
      if (!Array.isArray(col)) return null;
      const used = new Set<number>();
      const ops: Op[] = [];
      for (const item of col as unknown[]) {
        const t = item as { id?: unknown; qubits?: unknown; angle?: unknown };
        if (typeof t.id !== "string" || !IDS.has(t.id)) return null;
        const id = t.id as GateId;
        if (!Array.isArray(t.qubits) || t.qubits.length !== GATE_ARITY[id]) return null;
        const qs = t.qubits.map(Number);
        for (const q of qs) {
          if (!Number.isInteger(q) || q < 0 || q >= n || used.has(q)) return null;
        }
        if (new Set(qs).size !== qs.length) return null;
        qs.forEach((q) => used.add(q));
        const op: Op = { id, qubits: qs };
        if (hasAngle(id)) {
          const a = Number(t.angle);
          op.angle = Number.isFinite(a) ? a : 0;
        }
        ops.push(op);
      }
      cols.push(ops);
    }
    return { n, init, cols };
  } catch {
    return null;
  }
}

export function encodeCircuit(circ: Circuit): string {
  const compact = {
    n: circ.n,
    init: circ.init,
    cols: circ.cols.map((col) => col.map((o) => (hasAngle(o.id) ? { id: o.id, qubits: o.qubits, angle: Math.round((o.angle ?? 0) * 1e6) / 1e6 } : { id: o.id, qubits: o.qubits }))),
  };
  const json = JSON.stringify(compact);
  const b64 = btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeCircuit(code: string): Circuit | null {
  try {
    const b64 = code.replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64 + "===".slice((b64.length + 3) % 4);
    const json = decodeURIComponent(escape(atob(pad)));
    return validate(JSON.parse(json));
  } catch {
    return null;
  }
}

// ---------- builders for presets ----------

export const H = (q: number): Op => ({ id: "H", qubits: [q] });
export const X = (q: number): Op => ({ id: "X", qubits: [q] });
export const Y = (q: number): Op => ({ id: "Y", qubits: [q] });
export const Z = (q: number): Op => ({ id: "Z", qubits: [q] });
export const S = (q: number): Op => ({ id: "S", qubits: [q] });
export const T = (q: number): Op => ({ id: "T", qubits: [q] });
export const RY = (q: number, angle: number): Op => ({ id: "RY", qubits: [q], angle });
export const RX = (q: number, angle: number): Op => ({ id: "RX", qubits: [q], angle });
export const CX = (a: number, b: number): Op => ({ id: "CX", qubits: [a, b] });
export const CZ = (a: number, b: number): Op => ({ id: "CZ", qubits: [a, b] });
export const CP = (a: number, b: number, angle: number): Op => ({ id: "CP", qubits: [a, b], angle });
export const SW = (a: number, b: number): Op => ({ id: "SWAP", qubits: [a, b] });
export const CCX = (a: number, b: number, c2: number): Op => ({ id: "CCX", qubits: [a, b, c2] });
export const M = (q: number): Op => ({ id: "M", qubits: [q] });

export function circuit(n: number, cols: Op[][], init?: number[]): Circuit {
  const i = init ? [...init] : [];
  while (i.length < n) i.push(0);
  return { n, init: i, cols };
}
