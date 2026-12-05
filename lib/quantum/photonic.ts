/* Linear-optics building blocks for photonic qubits: dual-rail interferometers,
   the nonlinear-sign (NS) gate, a post-selected controlled-Z gate, and loss arithmetic.
   Convention: a creation operator in input mode i becomes sum_j U[j][i] b_j^dagger. */

function perm(M: number[][]): number {
  const n = M.length;
  if (n === 0) return 1;
  const idx = Array.from({ length: n }, (_, i) => i);
  let total = 0;
  const rec = (row: number, used: number[]) => {
    if (row === n) { let p = 1; for (let r = 0; r < n; r++) p *= M[r][used[r]]; total += p; return; }
    for (const c of idx) if (!used.includes(c)) rec(row + 1, used.concat([c]));
  };
  rec(0, []);
  return total;
}
const fact = (n: number) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; };

/* Amplitude <nout| U |nin> for photon-number patterns on the modes of a real unitary U. */
export function fockAmp(U: number[][], nin: number[], nout: number[]): number {
  const cols: number[] = [], rows: number[] = [];
  nin.forEach((n, i) => { for (let k = 0; k < n; k++) cols.push(i); });
  nout.forEach((n, j) => { for (let k = 0; k < n; k++) rows.push(j); });
  if (cols.length !== rows.length) return 0;
  const sub = rows.map((r) => cols.map((c) => U[r][c]));
  let norm = 1;
  nin.forEach((n) => (norm *= fact(n)));
  nout.forEach((n) => (norm *= fact(n)));
  return perm(sub) / Math.sqrt(norm);
}

/* ---------- Dual-rail interferometer (Mach-Zehnder) ---------- */
export function beamsplitter(R: number): number[][] {
  const r = Math.sqrt(R), t = Math.sqrt(1 - R);
  return [[t, r], [-r, t]];
}
/* Probability that a single photon entering mode 0 leaves in mode 1 after BS(R1), phase phi in mode 0, BS(R2). */
export function mziProb(R1: number, R2: number, phi: number): number {
  const B1 = beamsplitter(R1), B2 = beamsplitter(R2);
  const c = Math.cos(phi), s = Math.sin(phi);
  // amplitude after B1: (B1[0][0], B1[1][0]); phase on mode 0
  const a0 = [B1[0][0] * c, B1[0][0] * s], a1 = [B1[1][0], 0];
  const re = B2[1][0] * a0[0] + B2[1][1] * a1[0], im = B2[1][0] * a0[1] + B2[1][1] * a1[1];
  return re * re + im * im;
}
export function mziVisibility(R1: number, R2: number): number {
  let lo = 1, hi = 0;
  for (let k = 0; k <= 720; k++) { const p = mziProb(R1, R2, (k * Math.PI) / 360); lo = Math.min(lo, p); hi = Math.max(hi, p); }
  return (hi - lo) / (hi + lo);
}

/* ---------- Nonlinear-sign gate ---------- */
const q = Math.SQRT2;
/* Three-mode unitary of the NS gate: mode 0 signal, mode 1 ancilla photon, mode 2 ancilla vacuum. */
export function nsUnitary(): number[][] {
  const a = Math.pow(2, -0.25), c = Math.sqrt(3 / q - 2);
  return [
    [1 - q, a, c],
    [a, 0.5, 0.5 - 1 / q],
    [c, 0.5 - 1 / q, q - 0.5],
  ];
}
/* A rotation by angle d in the plane of modes 1 and 2 applied before the gate: a simple model of component error. */
export function nsUnitaryPerturbed(d: number): number[][] {
  const U = nsUnitary();
  const R = [[1, 0, 0], [0, Math.cos(d), -Math.sin(d)], [0, Math.sin(d), Math.cos(d)]];
  return R.map((row) => U[0].map((_, j) => row.reduce((s, v, k) => s + v * U[k][j], 0)));
}
export type NsResult = { factors: number[]; success: number; out: number[]; fidelity: number };
/* Input signal state c0|0> + c1|1> + c2|2> (real amplitudes, normalised here). Success means one photon in mode 1 and none in mode 2. */
export function nsGate(c: [number, number, number], delta = 0): NsResult {
  const nrm = Math.hypot(c[0], c[1], c[2]) || 1;
  const cc = c.map((x) => x / nrm);
  const U = delta === 0 ? nsUnitary() : nsUnitaryPerturbed(delta);
  const factors = [0, 1, 2].map((m) => fockAmp(U, [m, 1, 0], [m, 1, 0]));
  const amp = cc.map((x, m) => x * factors[m]);
  const success = amp.reduce((s, v) => s + v * v, 0);
  const out = amp.map((v) => v / Math.sqrt(success || 1));
  const target = [cc[0], cc[1], -cc[2]];
  const fidelity = Math.pow(out.reduce((s, v, i) => s + v * target[i], 0), 2);
  return { factors, success, out, fidelity };
}

/* ---------- Post-selected CZ gate on two dual-rail qubits ---------- */
/* Rails a0, a1, b0, b1. Beamsplitter of transmissivity Tr between a1 and b1, amplitude attenuation att on a0 and b0.
   Success: one photon in each qubit (coincidence basis). v is the overlap between the two photons
   (1 means identical photons). Input |+>|+>. */
export type CzResult = { amps: number[]; success: number; fidelity: number; coherent11: number; incoherent11: number };
export function czPost(Tr: number, att: number, v: number): CzResult {
  const t = Math.sqrt(Tr), r = Math.sqrt(1 - Tr);
  const U = [[att, 0, 0, 0], [0, t, 0, r], [0, 0, att, 0], [0, -r, 0, t]]; // modes a0, a1, b0, b1
  const a00 = fockAmp(U, [1, 0, 1, 0], [1, 0, 1, 0]);
  const a01 = fockAmp(U, [1, 0, 0, 1], [1, 0, 0, 1]);
  const a10 = fockAmp(U, [0, 1, 1, 0], [0, 1, 1, 0]);
  const coh = t * t - r * r * v; // coherent amplitude with partial distinguishability (this page's derivation)
  const incoh = Math.pow(r, 4) * (1 - v * v);
  const amps = [a00, a01, a10, coh];
  // input |++> has amplitude 1/2 on each basis state
  const state = amps.map((x) => x / 2);
  const success = state.reduce((s, x) => s + x * x, 0) + incoh / 4;
  const ov = (state[0] + state[1] + state[2] - state[3]) / 2; // overlap of the coherent part with (1,1,1,-1)/2
  // the incoherent part sits on |11> and has overlap 1/4 with the ideal state
  const fidTotal = (ov * ov + (incoh / 4) * 0.25) / success;
  return { amps, success, fidelity: fidTotal, coherent11: coh, incoherent11: incoh };
}

/* ---------- Loss arithmetic ---------- */
/* Probability that all n photons survive d components each with transmission (1 - l). */
export function allPhotonsSurvive(n: number, d: number, l: number): number {
  return Math.pow(1 - l, n * d);
}
/* Expected number of attempts for a heralded gate with success probability p. */
export function expectedTries(p: number): number {
  return p > 0 ? 1 / p : Infinity;
}
