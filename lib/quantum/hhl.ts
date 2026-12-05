// HHL linear-system algorithm on small real symmetric systems, simulated exactly through the eigenbasis.
// Clock register of n qubits with exact phase-estimation amplitudes, controlled rotation with constant C,
// success defined as clock back at |0> and ancilla |1>.

export type System = { n: number; lambda: number[]; U: number[][]; b: number[] }; // U[i][j] = component i of eigenvector j

const norm = (v: number[]) => Math.sqrt(v.reduce((a, x) => a + x * x, 0));
export const normalise = (v: number[]) => { const n = norm(v) || 1; return v.map((x) => x / n); };
export const dot = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0);

/** 2x2: eigenvectors from a rotation by theta (degrees). b at angle phi (degrees). */
export function system2(l1: number, l2: number, thetaDeg: number, phiDeg: number): System {
  const t = (thetaDeg * Math.PI) / 180, p = (phiDeg * Math.PI) / 180;
  return { n: 2, lambda: [l1, l2], U: [[Math.cos(t), -Math.sin(t)], [Math.sin(t), Math.cos(t)]], b: [Math.cos(p), Math.sin(p)] };
}
/** 4x4: eigenvectors are the columns of the Hadamard matrix H x H (entries +-1/2). */
export function system4(lambda: number[], b: number[]): System {
  const h = [[1, 1], [1, -1]], U: number[][] = [];
  for (let i = 0; i < 4; i++) { U.push([]); for (let j = 0; j < 4; j++) U[i].push((h[i >> 1][j >> 1] * h[i & 1][j & 1]) / 2); }
  return { n: 4, lambda, U, b: normalise(b) };
}
export const toMatrix = (s: System): number[][] => s.U.map((_, i) => s.U.map((__, k) => s.lambda.reduce((a, l, j) => a + l * s.U[i][j] * s.U[k][j], 0)));
export const kappa = (s: System) => Math.max(...s.lambda.map(Math.abs)) / Math.min(...s.lambda.map(Math.abs));
/** Overlaps beta_j = <u_j | b>. */
export const overlaps = (s: System) => s.lambda.map((_, j) => s.U.reduce((a, row, i) => a + row[j] * s.b[i], 0));

/** Exact normalised solution direction x = A^-1 b / |A^-1 b|, plus the unnormalised norm. */
export function exactSolution(s: System): { x: number[]; norm: number; raw: number[] } {
  const be = overlaps(s), raw = s.U.map((row) => row.reduce((a, u, j) => a + (u * be[j]) / s.lambda[j], 0));
  return { x: normalise(raw), norm: norm(raw), raw };
}
/** Solve A x = b classically by Gaussian elimination with partial pivoting (for cross-checking). */
export function gauss(A: number[][], b: number[]): number[] {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = c + 1; r < n; r++) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  const x = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) { let s = M[r][n]; for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k]; x[r] = s / M[r][r]; }
  return x;
}

/** Squared amplitude of clock outcome k for a phase fraction phi (full turns), clock of m bits. Exact quantum phase estimation. */
export function qpeProbs(phi: number, m: number): number[] {
  const N = 2 ** m, out: number[] = [];
  for (let k = 0; k < N; k++) {
    let d = phi - k / N; d -= Math.round(d);
    const x = Math.PI * d;
    out.push(Math.abs(x) < 1e-12 ? 1 : (Math.sin(N * x) / (N * Math.sin(x))) ** 2);
  }
  return out;
}

export type HHLResult = {
  m: number; scale: number; C: number;
  g: number[];               // per-eigenvector effective amplitude on ancilla |1>
  success: number;           // probability of clock |0> and ancilla |1>
  state: number[];           // normalised output state in the computational basis
  fidelity: number;          // |<x_exact | state>|^2
  l2err: number;             // || state - x_exact ||
  expected: { k: number; est: number }[]; // most likely clock outcome per eigenvalue
};

/** Run HHL with m clock qubits. scale = lambda_max * N/(N-1) so that the largest eigenvalue sits near the top of the clock range; C defaults to the smallest eigenvalue. */
export function runHHL(s: System, m: number, Cin?: number): HHLResult {
  const N = 2 ** m, lmax = Math.max(...s.lambda), scale = (lmax * N) / (N - 1);
  const lmin = Math.min(...s.lambda), C = Cin ?? lmin;
  const be = overlaps(s);
  const g = s.lambda.map((l) => {
    const pr = qpeProbs(l / scale, m);
    return pr.reduce((a, p, k) => (k === 0 ? a : a + p * Math.min(1, C / ((k * scale) / N))), 0);
  });
  const vec = s.U.map((row) => row.reduce((a, u, j) => a + u * be[j] * g[j], 0));
  const success = vec.reduce((a, x) => a + x * x, 0);
  const state = normalise(vec), ex = exactSolution(s).x;
  const f = Math.abs(dot(state, ex));
  const expected = s.lambda.map((l) => { const pr = qpeProbs(l / scale, m); let k = 0; pr.forEach((p, i) => { if (p > pr[k]) k = i; }); return { k, est: (k * scale) / N }; });
  return { m, scale, C, g, success, state, fidelity: f * f, l2err: norm(state.map((x, i) => x - ex[i] * Math.sign(f || 1))), expected };
}
/** Rounds of amplitude amplification needed, about (pi/4)/sqrt(P). */
export const ampRounds = (p: number) => (p > 0 ? (Math.PI / 4) / Math.sqrt(p) : Infinity);
