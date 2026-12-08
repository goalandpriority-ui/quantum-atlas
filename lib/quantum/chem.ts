/* Quantum chemistry lab engine: H2 in a minimal STO-3G basis, computed from first principles.
   ES2017, plain numbers, no BigInt. Atomic units (bohr, hartree). */

export const ZETA = 1.0; // the tabulated STO-3G exponents for hydrogen already include the Slater exponent 1.24
const EXP0 = [3.42525091, 0.62391373, 0.1688554];
const COEF0 = [0.15432897, 0.53532814, 0.44463454];
const ALPHA = EXP0.map((a) => a * ZETA * ZETA);
const NORM = ALPHA.map((a) => Math.pow((2 * a) / Math.PI, 0.75));
export const HARTREE_PER_KCAL = 1 / 627.5095;

/** Boys function F0(t). */
export function boys0(t: number): number {
  if (t < 1e-10) return 1 - t / 3;
  if (t > 40) return 0.5 * Math.sqrt(Math.PI / t);
  let term = 1, sum = 1;
  for (let k = 1; k < 400; k++) { term *= (2 * t) / (2 * k + 1); sum += term; if (term < 1e-17 * sum) break; }
  return Math.exp(-t) * sum;
}

type Prim = { a: number; c: number; z: number };
function contraction(z: number): Prim[] { return ALPHA.map((a, i) => ({ a, c: COEF0[i] * NORM[i], z })); }

const d2 = (za: number, zb: number) => (za - zb) * (za - zb);
function sPrim(p: Prim, q: Prim) { const s = p.a + q.a; return Math.pow(Math.PI / s, 1.5) * Math.exp(-((p.a * q.a) / s) * d2(p.z, q.z)); }
function tPrim(p: Prim, q: Prim) { const s = p.a + q.a, r = (p.a * q.a) / s; return r * (3 - 2 * r * d2(p.z, q.z)) * sPrim(p, q); }
function vPrim(p: Prim, q: Prim, zc: number, charge: number) {
  const s = p.a + q.a, zp = (p.a * p.z + q.a * q.z) / s;
  return -charge * ((2 * Math.PI) / s) * Math.exp(-((p.a * q.a) / s) * d2(p.z, q.z)) * boys0(s * d2(zp, zc));
}
function gPrim(p: Prim, q: Prim, r: Prim, u: Prim) {
  const s1 = p.a + q.a, s2 = r.a + u.a, zp = (p.a * p.z + q.a * q.z) / s1, zq = (r.a * r.z + u.a * u.z) / s2;
  const pre = (2 * Math.pow(Math.PI, 2.5)) / (s1 * s2 * Math.sqrt(s1 + s2));
  return pre * Math.exp(-((p.a * q.a) / s1) * d2(p.z, q.z)) * Math.exp(-((r.a * u.a) / s2) * d2(r.z, u.z)) * boys0(((s1 * s2) / (s1 + s2)) * d2(zp, zq));
}

export type AO = { S: number[][]; h: number[][]; g: number[][][][]; enuc: number };
export function aoIntegrals(R: number): AO {
  const fns = [contraction(0), contraction(R)], nuc = [0, R];
  const S = [[0, 0], [0, 0]], h = [[0, 0], [0, 0]];
  const g: number[][][][] = [0, 1].map(() => [0, 1].map(() => [0, 1].map(() => [0, 0])));
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    for (const p of fns[i]) for (const q of fns[j]) {
      const w = p.c * q.c;
      S[i][j] += w * sPrim(p, q);
      h[i][j] += w * tPrim(p, q);
      for (const zc of nuc) h[i][j] += w * vPrim(p, q, zc, 1);
    }
  }
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) for (let l = 0; l < 2; l++) {
    let v = 0;
    for (const p of fns[i]) for (const q of fns[j]) for (const r of fns[k]) for (const u of fns[l]) v += p.c * q.c * r.c * u.c * gPrim(p, q, r, u);
    g[i][j][k][l] = v;
  }
  return { S, h, g, enuc: 1 / R };
}

export type MO = { hmo: number[][]; eri: number[][][][]; enuc: number; S12: number };
/** Bonding (g) and antibonding (u) molecular orbitals fixed by symmetry. Index 0 = g, 1 = u. */
export function moIntegrals(R: number): MO {
  const ao = aoIntegrals(R), s = ao.S[0][1];
  const C = [[1 / Math.sqrt(2 * (1 + s)), 1 / Math.sqrt(2 * (1 - s))], [1 / Math.sqrt(2 * (1 + s)), -1 / Math.sqrt(2 * (1 - s))]]; // C[ao][mo]
  const hmo = [[0, 0], [0, 0]];
  for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) hmo[a][b] += C[i][a] * C[j][b] * ao.h[i][j];
  const eri: number[][][][] = [0, 1].map(() => [0, 1].map(() => [0, 1].map(() => [0, 0])));
  for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) for (let d = 0; d < 2; d++) {
    let v = 0;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) for (let l = 0; l < 2; l++) v += C[i][a] * C[j][b] * C[k][c] * C[l][d] * ao.g[i][j][k][l];
    eri[a][b][c][d] = v;
  }
  return { hmo, eri, enuc: ao.enuc, S12: s };
}

export type Energies = { R: number; hf: number; fci: number; corr: number; e1: number; e2: number; ci: [number, number]; h11: number; h22: number; h12: number; enuc: number; mo: MO };
export function energies(R: number): Energies {
  const mo = moIntegrals(R), { hmo, eri, enuc } = mo;
  const h11 = 2 * hmo[0][0] + eri[0][0][0][0] + enuc, h22 = 2 * hmo[1][1] + eri[1][1][1][1] + enuc, h12 = eri[0][1][0][1];
  const mean = (h11 + h22) / 2, half = (h11 - h22) / 2, r = Math.sqrt(half * half + h12 * h12);
  const e1 = mean - r, e2 = mean + r;
  // ground eigenvector of [[h11,h12],[h12,h22]]
  let c0 = h12, c1 = e1 - h11;
  if (Math.abs(c0) + Math.abs(c1) < 1e-14) { c0 = 1; c1 = 0; }
  const n = Math.sqrt(c0 * c0 + c1 * c1);
  return { R, hf: h11, fci: e1, corr: e1 - h11, e1, e2, ci: [c0 / n, c1 / n], h11, h22, h12, enuc, mo };
}

/* ---------- second quantisation on four qubits (Jordan-Wigner) ---------- */
type Mat = number[][];
const zeros = (n: number): Mat => { const m: Mat = []; for (let i = 0; i < n; i++) m.push(new Array(n).fill(0)); return m; };
const kron = (A: Mat, B: Mat): Mat => { const n = A.length, m = B.length, out = zeros(n * m); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = A[i][j]; if (a === 0) continue; for (let k = 0; k < m; k++) for (let l = 0; l < m; l++) out[i * m + k][j * m + l] = a * B[k][l]; } return out; };
const matmul = (A: Mat, B: Mat): Mat => { const n = A.length, out = zeros(n); for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { const a = A[i][k]; if (a === 0) continue; for (let j = 0; j < n; j++) out[i][j] += a * B[k][j]; } return out; };
const transpose = (A: Mat): Mat => A[0].map((_, j) => A.map((r) => r[j]));
const add = (A: Mat, B: Mat, s = 1): Mat => A.map((r, i) => r.map((v, j) => v + s * B[i][j]));
const I2: Mat = [[1, 0], [0, 1]], PX: Mat = [[0, 1], [1, 0]], PZ: Mat = [[1, 0], [0, -1]], PK: Mat = [[0, -1], [1, 0]], LOW: Mat = [[0, 1], [0, 0]];

/** Annihilation operators for n spin orbitals. */
export function annihilators(n: number): Mat[] {
  const ops: Mat[] = [];
  for (let j = 0; j < n; j++) {
    let m: Mat = [[1]];
    for (let q = 0; q < n; q++) m = kron(m, q < j ? PZ : q === j ? LOW : I2);
    ops.push(m);
  }
  return ops;
}

/** The 16 x 16 Hamiltonian of H2 on four spin orbitals (g up, g down, u up, u down). */
export function spinHamiltonian(R: number): Mat {
  const { hmo, eri, enuc } = moIntegrals(R), a = annihilators(4), ad = a.map(transpose);
  const spatial = [0, 0, 1, 1], spin = [0, 1, 0, 1];
  let H = zeros(16);
  for (let p = 0; p < 4; p++) for (let q = 0; q < 4; q++) if (spin[p] === spin[q]) H = add(H, matmul(ad[p], a[q]), hmo[spatial[p]][spatial[q]]);
  for (let p = 0; p < 4; p++) for (let q = 0; q < 4; q++) for (let r = 0; r < 4; r++) for (let s = 0; s < 4; s++) {
    if (spin[p] !== spin[r] || spin[q] !== spin[s]) continue;
    const v = eri[spatial[p]][spatial[r]][spatial[q]][spatial[s]];
    if (Math.abs(v) < 1e-14) continue;
    H = add(H, matmul(matmul(ad[p], ad[q]), matmul(a[s], a[r])), 0.5 * v);
  }
  for (let i = 0; i < 16; i++) H[i][i] += enuc;
  return H;
}

/** Cyclic Jacobi eigen-solver for a symmetric matrix. Returns eigenvalues ascending and matching eigenvector columns. */
export function jacobiEig(A0: Mat): { vals: number[]; vecs: Mat } {
  const n = A0.length, A = A0.map((r) => r.slice()), V = zeros(n);
  for (let i = 0; i < n; i++) V[i][i] = 1;
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j];
    if (off < 1e-26) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-300) continue;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const kp = A[k][p], kq = A[k][q]; A[k][p] = c * kp - s * kq; A[k][q] = s * kp + c * kq; }
      for (let k = 0; k < n; k++) { const pk = A[p][k], qk = A[q][k]; A[p][k] = c * pk - s * qk; A[q][k] = s * pk + c * qk; }
      for (let k = 0; k < n; k++) { const kp = V[k][p], kq = V[k][q]; V[k][p] = c * kp - s * kq; V[k][q] = s * kp + c * kq; }
    }
  }
  const idx = A.map((_, i) => i).sort((x, y) => A[x][x] - A[y][y]);
  return { vals: idx.map((i) => A[i][i]), vecs: V.map((row) => idx.map((i) => row[i])) };
}

/* ---------- Pauli decomposition ---------- */
export type PauliTerm = { label: string; coeff: number };
const PAULI_REAL: { [k: string]: Mat } = { I: I2, X: PX, Y: PK, Z: PZ };
const LETTERS = ["I", "X", "Y", "Z"];
/** Decompose a real symmetric 16 x 16 matrix. Strings with an odd number of Y vanish. */
export function pauliDecompose(H: Mat, tol = 1e-10): PauliTerm[] {
  const out: PauliTerm[] = [];
  for (let s = 0; s < 256; s++) {
    const lab = [s >> 6 & 3, s >> 4 & 3, s >> 2 & 3, s & 3].map((i) => LETTERS[i]);
    const ys = lab.filter((l) => l === "Y").length;
    if (ys % 2 === 1) continue;
    let P: Mat = [[1]]; for (const l of lab) P = kron(P, PAULI_REAL[l]);
    let tr = 0; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) tr += P[i][j] * H[j][i];
    const sign = ys % 4 === 0 ? 1 : -1; // Y = i K, so Y^m = i^m K^m
    const c = (sign * tr) / 16;
    if (Math.abs(c) > tol) out.push({ label: lab.join(""), coeff: c });
  }
  return out;
}

/* ---------- VQE with one parameter ---------- */
/** State cos(t)|1100> - sin(t)|0011> as a 16-vector. Index 12 = 1100 (g up, g down occupied), 3 = 0011. */
export function ansatzState(theta: number): number[] { const v = new Array(16).fill(0); v[12] = Math.cos(theta); v[3] = -Math.sin(theta); return v; }
export function vqeEnergy(e: Energies, theta: number): number { const c = Math.cos(theta), s = Math.sin(theta); return c * c * e.h11 + s * s * e.h22 - 2 * s * c * e.h12; }
export function vqeOptimum(e: Energies): number { return Math.atan2(e.ci[1] * -1, e.ci[0]); }

/** Exact expectation of each Pauli term in the ansatz state. Strings built from the label. */
export function pauliExpectation(label: string, psi: number[]): number {
  let P: Mat = [[1]]; let ys = 0;
  for (const l of label.split("")) { P = kron(P, PAULI_REAL[l]); if (l === "Y") ys++; }
  let tr = 0; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) tr += psi[i] * P[i][j] * psi[j];
  return (ys % 4 === 0 ? 1 : -1) * tr;
}
export function mulberry32(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** Energy estimated by measuring every Pauli term separately with `shots` shots each (no grouping). */
export function noisyEnergy(terms: PauliTerm[], theta: number, shots: number, rng: () => number): number {
  const psi = ansatzState(theta); let E = 0;
  for (const t of terms) {
    if (t.label === "IIII") { E += t.coeff; continue; }
    const ex = pauliExpectation(t.label, psi), pPlus = (1 + ex) / 2;
    let plus = 0; for (let i = 0; i < shots; i++) if (rng() < pPlus) plus++;
    E += t.coeff * ((2 * plus) / shots - 1);
  }
  return E;
}
/** Standard error of that estimate: sqrt(sum c^2 (1 - <P>^2) / shots). */
export function noisyEnergySigma(terms: PauliTerm[], theta: number, shots: number): number {
  const psi = ansatzState(theta); let v = 0;
  for (const t of terms) { if (t.label === "IIII") continue; const ex = pauliExpectation(t.label, psi); v += t.coeff * t.coeff * (1 - ex * ex); }
  return Math.sqrt(v / shots);
}

/* ---------- scaling of the exact problem ---------- */
export function choose(n: number, k: number): number { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); }
export type Size = { name: string; orbitals: number; electrons: number; qubits: number; dets: number; sz0: number };
export function sizes(): Size[] {
  const list: [string, number, number][] = [["H2", 2, 2], ["LiH", 6, 4], ["H2O", 7, 10], ["N2", 10, 14], ["Larger, 30 orbitals", 30, 30], ["Larger, 50 orbitals", 50, 50]];
  return list.map(([name, orbitals, electrons]) => ({ name, orbitals, electrons, qubits: 2 * orbitals, dets: choose(2 * orbitals, electrons), sz0: Math.pow(choose(orbitals, electrons / 2), 2) }));
}
export const curveR = [0.5, 0.75, 1.0, 1.25, 1.4, 1.75, 2.0, 2.5, 3.0, 4.0, 6.0];
