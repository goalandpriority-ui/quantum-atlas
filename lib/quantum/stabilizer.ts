// Stabilizer (Clifford) simulation with the Aaronson-Gottesman tableau.
// A state of n qubits is stored as 2n + 1 rows of bits: n destabilizers, n stabilizer generators and one scratch row.
// Row i holds a Pauli operator (-1)^r X^x Z^z, where x = z = 1 means Y. The state is the +1 eigenstate of every stabilizer row.
// Gates H, S and CNOT cost O(n) bit operations, measurement O(n^2). That is the Gottesman-Knill theorem in practice.
export type Tab = { n: number; x: Uint8Array; z: Uint8Array; r: Uint8Array };

export function newTab(n: number): Tab {
  const t: Tab = { n, x: new Uint8Array((2 * n + 1) * n), z: new Uint8Array((2 * n + 1) * n), r: new Uint8Array(2 * n + 1) };
  for (let i = 0; i < n; i++) { t.x[i * n + i] = 1; t.z[(n + i) * n + i] = 1; }
  return t;
}
export function cloneTab(t: Tab): Tab { return { n: t.n, x: t.x.slice(), z: t.z.slice(), r: t.r.slice() }; }

export function h(t: Tab, a: number) {
  const n = t.n;
  for (let i = 0; i < 2 * n; i++) {
    const k = i * n + a;
    t.r[i] ^= t.x[k] & t.z[k];
    const tmp = t.x[k]; t.x[k] = t.z[k]; t.z[k] = tmp;
  }
}
export function s(t: Tab, a: number) {
  const n = t.n;
  for (let i = 0; i < 2 * n; i++) {
    const k = i * n + a;
    t.r[i] ^= t.x[k] & t.z[k];
    t.z[k] ^= t.x[k];
  }
}
export function cx(t: Tab, a: number, b: number) {
  const n = t.n;
  for (let i = 0; i < 2 * n; i++) {
    const ka = i * n + a, kb = i * n + b;
    t.r[i] ^= t.x[ka] & t.z[kb] & (t.x[kb] ^ t.z[ka] ^ 1);
    t.x[kb] ^= t.x[ka];
    t.z[ka] ^= t.z[kb];
  }
}
export const sdg = (t: Tab, a: number) => { s(t, a); s(t, a); s(t, a); };
export const zGate = (t: Tab, a: number) => { s(t, a); s(t, a); };
export const xGate = (t: Tab, a: number) => { h(t, a); zGate(t, a); h(t, a); };
export const yGate = (t: Tab, a: number) => { zGate(t, a); xGate(t, a); };
export const cz = (t: Tab, a: number, b: number) => { h(t, b); cx(t, a, b); h(t, b); };
export const swap = (t: Tab, a: number, b: number) => { cx(t, a, b); cx(t, b, a); cx(t, a, b); };

// Exponent of i picked up when multiplying Pauli (x1, z1) into (x2, z2).
function g(x1: number, z1: number, x2: number, z2: number): number {
  if (!x1 && !z1) return 0;
  if (x1 && z1) return z2 - x2;
  if (x1) return z2 * (2 * x2 - 1);
  return x2 * (1 - 2 * z2);
}

// Row h becomes row i times row h.
function rowsum(t: Tab, hh: number, i: number) {
  const n = t.n;
  let e = 2 * t.r[hh] + 2 * t.r[i];
  for (let j = 0; j < n; j++) {
    const a = i * n + j, b = hh * n + j;
    e += g(t.x[a], t.z[a], t.x[b], t.z[b]);
    t.x[b] ^= t.x[a]; t.z[b] ^= t.z[a];
  }
  t.r[hh] = (((e % 4) + 4) % 4) === 0 ? 0 : 1;
}

export type Measurement = { outcome: 0 | 1; random: boolean };

// Measure qubit a in the Z basis. If some stabilizer anticommutes with Z_a the outcome is a fair coin from rng, else it is fixed.
export function measureZ(t: Tab, a: number, rng: () => number): Measurement {
  const n = t.n;
  let p = -1;
  for (let i = n; i < 2 * n; i++) if (t.x[i * n + a]) { p = i; break; }
  if (p >= 0) {
    for (let i = 0; i < 2 * n; i++) if (i !== p && t.x[i * n + a]) rowsum(t, i, p);
    for (let j = 0; j < n; j++) { t.x[(p - n) * n + j] = t.x[p * n + j]; t.z[(p - n) * n + j] = t.z[p * n + j]; }
    t.r[p - n] = t.r[p];
    for (let j = 0; j < n; j++) { t.x[p * n + j] = 0; t.z[p * n + j] = 0; }
    const out = rng() < 0.5 ? 0 : 1;
    t.r[p] = out;
    t.z[p * n + a] = 1;
    return { outcome: out, random: true };
  }
  const sc = 2 * n;
  for (let j = 0; j < n; j++) { t.x[sc * n + j] = 0; t.z[sc * n + j] = 0; }
  t.r[sc] = 0;
  for (let i = 0; i < n; i++) if (t.x[i * n + a]) rowsum(t, sc, i + n);
  return { outcome: t.r[sc] as 0 | 1, random: false };
}
export const measureX = (t: Tab, a: number, rng: () => number) => { h(t, a); const m = measureZ(t, a, rng); h(t, a); return m; };

// ---------------------------------------------------------------- display and canonical form

export function rowString(t: Tab, i: number): string {
  const n = t.n;
  let out = t.r[i] ? "-" : "+";
  for (let j = 0; j < n; j++) {
    const xx = t.x[i * n + j], zz = t.z[i * n + j];
    out += xx ? (zz ? "Y" : "X") : zz ? "Z" : "I";
  }
  return out;
}
export const stabStrings = (t: Tab) => Array.from({ length: t.n }, (_, i) => rowString(t, t.n + i));
export const destabStrings = (t: Tab) => Array.from({ length: t.n }, (_, i) => rowString(t, i));

function swapRows(t: Tab, a: number, b: number) {
  if (a === b) return;
  const n = t.n;
  for (let j = 0; j < n; j++) {
    let tmp = t.x[a * n + j]; t.x[a * n + j] = t.x[b * n + j]; t.x[b * n + j] = tmp;
    tmp = t.z[a * n + j]; t.z[a * n + j] = t.z[b * n + j]; t.z[b * n + j] = tmp;
  }
  const tr = t.r[a]; t.r[a] = t.r[b]; t.r[b] = tr;
}

// Reduced row echelon form of the stabilizer group. Two tableaus describe the same state exactly when their canonical forms agree.
export function canonical(t0: Tab): string[] {
  const t = cloneTab(t0);
  const n = t.n;
  let k = n;
  for (const part of ["x", "z"] as const) {
    const arr = part === "x" ? t.x : t.z;
    for (let col = 0; col < n && k < 2 * n; col++) {
      let piv = -1;
      for (let i = k; i < 2 * n; i++) if (arr[i * n + col]) { piv = i; break; }
      if (piv < 0) continue;
      swapRows(t, piv, k);
      for (let m = n; m < 2 * n; m++) if (m !== k && arr[m * n + col]) rowsum(t, m, k);
      k++;
    }
  }
  return stabStrings(t);
}

// Entropy of a set A of qubits, in bits: rank of the stabilizer matrix restricted to A, minus |A|.
export function entropy(t: Tab, A: number[]): number {
  const n = t.n;
  const bits = 2 * A.length;
  const rows: Uint8Array[] = [];
  for (let i = n; i < 2 * n; i++) {
    const v = new Uint8Array(bits);
    A.forEach((q, c) => {
      if (t.x[i * n + q]) v[2 * c] = 1;
      if (t.z[i * n + q]) v[2 * c + 1] = 1;
    });
    rows.push(v);
  }
  let rank = 0;
  for (let b = 0; b < bits; b++) {
    let piv = -1;
    for (let i = rank; i < rows.length; i++) if (rows[i][b]) { piv = i; break; }
    if (piv < 0) continue;
    const tmp = rows[rank]; rows[rank] = rows[piv]; rows[piv] = tmp;
    for (let i = 0; i < rows.length; i++) {
      if (i !== rank && rows[i][b]) for (let j = 0; j < bits; j++) rows[i][j] ^= rows[rank][j];
    }
    rank++;
  }
  return rank - A.length;
}

// ---------------------------------------------------------------- circuits

export type Gate =
  | { g: "H" | "S" | "Sdg" | "X" | "Y" | "Z"; a: number }
  | { g: "CX" | "CZ" | "SWAP"; a: number; b: number }
  | { g: "MZ" | "MX"; a: number };

export type RunResult = { tab: Tab; log: { step: number; gate: Gate; m?: Measurement }[] };

export function applyGate(t: Tab, gate: Gate, rng: () => number): Measurement | undefined {
  switch (gate.g) {
    case "H": h(t, gate.a); return;
    case "S": s(t, gate.a); return;
    case "Sdg": sdg(t, gate.a); return;
    case "X": xGate(t, gate.a); return;
    case "Y": yGate(t, gate.a); return;
    case "Z": zGate(t, gate.a); return;
    case "CX": cx(t, gate.a, gate.b); return;
    case "CZ": cz(t, gate.a, gate.b); return;
    case "SWAP": swap(t, gate.a, gate.b); return;
    case "MZ": return measureZ(t, gate.a, rng);
    case "MX": return measureX(t, gate.a, rng);
  }
}
export function runCircuit(n: number, gates: Gate[], rng: () => number): RunResult {
  const t = newTab(n);
  const log: RunResult["log"] = [];
  gates.forEach((gate, step) => { const m = applyGate(t, gate, rng); log.push({ step, gate, m }); });
  return { tab: t, log };
}
export const gateText = (gate: Gate) =>
  "b" in gate ? `${gate.g} ${gate.a},${gate.b}` : `${gate.g} ${gate.a}`;

// Random Clifford circuit: layers of random single-qubit Cliffords and CNOTs on random pairs.
export function randomClifford(n: number, depth: number, rng: () => number): Gate[] {
  const out: Gate[] = [];
  for (let d = 0; d < depth; d++) {
    for (let q = 0; q < n; q++) {
      const k = Math.floor(rng() * 3);
      if (k === 0) out.push({ g: "H", a: q }); else if (k === 1) out.push({ g: "S", a: q });
    }
    if (n >= 2) {
      const a = Math.floor(rng() * n);
      let b = Math.floor(rng() * (n - 1)); if (b >= a) b++;
      out.push({ g: "CX", a, b });
    }
  }
  return out;
}

export const presets: Record<string, (n: number) => Gate[]> = {
  bell: () => [{ g: "H", a: 0 }, { g: "CX", a: 0, b: 1 }],
  ghz: (n) => [{ g: "H", a: 0 }, ...Array.from({ length: n - 1 }, (_, i) => ({ g: "CX", a: i, b: i + 1 } as Gate))],
  cluster: (n) => [
    ...Array.from({ length: n }, (_, i) => ({ g: "H", a: i } as Gate)),
    ...Array.from({ length: n - 1 }, (_, i) => ({ g: "CZ", a: i, b: i + 1 } as Gate)),
  ],
  plus: (n) => Array.from({ length: n }, (_, i) => ({ g: "H", a: i } as Gate)),
};

// ---------------------------------------------------------------- counting

// Number of stabilizer states on n qubits, from the closed form 2^n * prod_{k=1..n} (2^k + 1).
export function stabilizerStateCount(n: number): number {
  let c = Math.pow(2, n);
  for (let k = 1; k <= n; k++) c *= Math.pow(2, k) + 1;
  return c;
}
// Order of the Clifford group modulo global phase: 2^(n^2 + 2n) * prod_{j=1..n} (4^j - 1).
export function cliffordGroupSize(n: number): number {
  let c = Math.pow(2, n * n + 2 * n);
  for (let j = 1; j <= n; j++) c *= Math.pow(4, j) - 1;
  return c;
}
// Count by search: every stabilizer state reachable from |0...0> with H, S and CNOT, identified by canonical form.
export function enumerateStabilizerStates(n: number): number {
  const seen = new Set<string>();
  const start = newTab(n);
  seen.add(canonical(start).join("|"));
  let frontier = [start];
  const gates: Gate[] = [];
  for (let a = 0; a < n; a++) { gates.push({ g: "H", a }); gates.push({ g: "S", a }); }
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b) gates.push({ g: "CX", a, b });
  const rng = () => 0;
  while (frontier.length) {
    const next: Tab[] = [];
    for (const t of frontier) for (const gate of gates) {
      const u = cloneTab(t);
      applyGate(u, gate, rng);
      const key = canonical(u).join("|");
      if (!seen.has(key)) { seen.add(key); next.push(u); }
    }
    frontier = next;
  }
  return seen.size;
}

// Count Clifford operations (modulo global phase) by search: each one is identified by its full tableau, destabilizers included.
export function enumerateCliffords(n: number): number {
  const key = (t: Tab) => { let k = ""; for (let i = 0; i < 2 * n; i++) { for (let j = 0; j < n; j++) k += t.x[i * n + j] * 2 + t.z[i * n + j]; k += t.r[i]; } return k; };
  const start = newTab(n);
  const seen = new Set<string>([key(start)]);
  let frontier = [start];
  const gates: Gate[] = [];
  for (let a = 0; a < n; a++) { gates.push({ g: "H", a }); gates.push({ g: "S", a }); }
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b) gates.push({ g: "CX", a, b });
  while (frontier.length) {
    const next: Tab[] = [];
    for (const t of frontier) for (const gate of gates) {
      const u = cloneTab(t);
      applyGate(u, gate, () => 0);
      const k = key(u);
      if (!seen.has(k)) { seen.add(k); next.push(u); }
    }
    frontier = next;
  }
  return seen.size;
}

// ---------------------------------------------------------------- cost accounting

export const tableauBits = (n: number) => (2 * n + 1) * (2 * n + 1);
export const stateVectorBytes = (n: number) => Math.pow(2, n) * 16; // one complex double per amplitude
export const gateBitOps = (n: number) => 2 * n * 3; // H, S and CNOT each touch at most 3 bit columns of 2n rows
export const measureBitOpsWorst = (n: number) => 2 * n * n;
