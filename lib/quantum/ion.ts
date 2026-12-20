import { jacobi } from "./linalg";

/* Ion chain in a harmonic trap, axial direction. Lengths are in units of
   l = (e^2 / (4 pi eps0 m nu^2))^(1/3) and frequencies in units of the axial
   trap frequency nu. */

export const twoPi = 2 * Math.PI;

export function positions(N: number): number[] {
  const u: number[] = Array.from({ length: N }, (_, i) => (i - (N - 1) / 2) * 2.0 / Math.pow(N, 0.559));
  if (N === 1) return [0];
  for (let it = 0; it < 200; it++) {
    const g: number[] = u.map((ui, i) => {
      let s = ui;
      for (let k = 0; k < N; k++) if (k !== i) { const d = ui - u[k]; s -= Math.sign(d) / (d * d); }
      return s;
    });
    const A = hessian(u);
    // Solve A dx = g by Gaussian elimination
    const M = A.map((r, i) => r.concat([g[i]]));
    for (let c = 0; c < N; c++) {
      let p = c;
      for (let r = c + 1; r < N; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]];
      for (let r = c + 1; r < N; r++) { const f = M[r][c] / M[c][c]; for (let k = c; k <= N; k++) M[r][k] -= f * M[c][k]; }
    }
    const dx = new Array(N).fill(0);
    for (let r = N - 1; r >= 0; r--) { let s = M[r][N]; for (let k = r + 1; k < N; k++) s -= M[r][k] * dx[k]; dx[r] = s / M[r][r]; }
    let mx = 0;
    for (let i = 0; i < N; i++) { u[i] -= 0.7 * dx[i]; mx = Math.max(mx, Math.abs(dx[i])); }
    if (mx < 1e-13) break;
  }
  return u;
}

function hessian(u: number[]): number[][] {
  const N = u.length;
  const A = Array.from({ length: N }, () => new Array(N).fill(0));
  for (let i = 0; i < N; i++) {
    let s = 1;
    for (let k = 0; k < N; k++) if (k !== i) {
      const d3 = Math.pow(Math.abs(u[i] - u[k]), 3);
      s += 2 / d3;
      A[i][k] = -2 / d3;
    }
    A[i][i] = s;
  }
  return A;
}

export type Modes = { N: number; pos: number[]; freq: number[]; vec: number[][] };
const modeCache = new Map<number, Modes>();

/* freq ascending (centre-of-mass mode first, equal to 1); vec[k][ion] normalised. */
export function modes(N: number): Modes {
  const hit = modeCache.get(N);
  if (hit) return hit;
  const pos = positions(N);
  const { values, vectors } = jacobi(hessian(pos));
  const idx = values.map((v, i) => i).sort((a, b) => values[a] - values[b]);
  const freq = idx.map((i) => Math.sqrt(Math.max(values[i], 0)));
  const vec = idx.map((i) => {
    // jacobi returns each eigenvector as a row, vectors[i] belonging to values[i]
    const v = vectors[i].slice();
    // sign convention: first nonzero component positive
    const s = v.find((x) => Math.abs(x) > 1e-9);
    return s !== undefined && s < 0 ? v.map((x) => -x) : v;
  });
  const m = { N, pos, freq, vec };
  modeCache.set(N, m);
  return m;
}

export type GateParams = {
  N: number;
  i: number;          // first addressed ion
  j: number;          // second addressed ion
  T: number;          // gate time in trap periods (loop of the centre-of-mass mode closes at T)
  eta: number;        // single-ion Lamb-Dicke parameter at the axial frequency
  nbar: number;       // mean phonon number in every mode used
  use?: number[];     // modes to include (indices, ascending frequency); default all
  eps?: number;       // detuning error of the laser, in units of nu
  scale?: number;     // Rabi scale override (calibrated value if omitted)
};

type Prep = { ks: number[]; w: number[]; g: number[][]; delta: number[]; thetaUnit: number };

function prep(p: GateParams): Prep {
  const m = modes(p.N);
  const ks = (p.use ?? m.freq.map((_, k) => k)).filter((k) => k >= 0 && k < p.N);
  const w = ks.map((k) => m.freq[k]);
  const g = ks.map((k) => {
    const eta = p.eta / Math.sqrt(m.freq[k]);
    return [0.5 * eta * m.vec[k][p.i], 0.5 * eta * m.vec[k][p.j]];
  });
  const mu = 1 + 1 / p.T;
  return { ks, w, g, delta: w.map((x) => twoPi * (mu - x)), thetaUnit: 0 };
}

function thetaUnitOf(g: number[][], delta: number[], T: number): number {
  let th = 0;
  for (let q = 0; q < g.length; q++) th += 2 * g[q][0] * g[q][1] * (T / delta[q] - Math.sin(delta[q] * T) / (delta[q] * delta[q]));
  return th;
}

/* Rabi scale that makes the pair phase equal to pi/4 at time T, for the nominal laser frequency. */
export function calibratedScale(p: GateParams): number {
  const q = prep(p);
  const th = thetaUnitOf(q.g, q.delta, p.T);
  return Math.sqrt(Math.PI / (4 * Math.max(Math.abs(th), 1e-12)));
}

export type GateState = {
  t: number;
  fidelity: number;
  p00: number; p01: number; p10: number; p11: number;
  parity: number;
  phase: number;           // pair phase theta(t) in radians
  alpha: { x: number; re: number; im: number }[]; // first used mode, one entry per spin sum
};

const SX: [number, number][] = [[1, 1], [1, -1], [-1, 1], [-1, -1]];

export function gateAt(p: GateParams, t: number): GateState {
  const q = prep(p);
  const s = p.scale ?? calibratedScale(p);
  const thNom = thetaUnitOf(q.g, q.delta, p.T);
  const sign = thNom >= 0 ? 1 : -1;
  const eps = p.eps ?? 0;
  const delta = q.delta.map((d) => d + twoPi * eps);
  const nK = q.ks.length;
  const alpha: { re: number; im: number }[][] = SX.map(() => []);
  const phi: number[] = SX.map(() => 0);
  for (let a = 0; a < 4; a++) {
    const [xi, xj] = SX[a];
    for (let k = 0; k < nK; k++) {
      const F = s * (q.g[k][0] * xi + q.g[k][1] * xj);
      const d = delta[k];
      const c = Math.cos(d * t), sn = Math.sin(d * t);
      alpha[a].push({ re: -F * (c - 1) / d, im: -F * sn / d });
      phi[a] += F * F * (t / d - sn / (d * d));
    }
  }
  // reduced spin density matrix in the sigma_x basis
  const re: number[][] = [], im: number[][] = [];
  for (let a = 0; a < 4; a++) {
    re.push(new Array(4).fill(0)); im.push(new Array(4).fill(0));
    for (let b = 0; b < 4; b++) {
      let lr = 0, li = phi[a] - phi[b];
      for (let k = 0; k < nK; k++) {
        const A = alpha[a][k], B = alpha[b][k];
        const dr = A.re - B.re, di = A.im - B.im;
        lr -= (p.nbar + 0.5) * (dr * dr + di * di); // thermal characteristic function of the displacement difference
        li += B.re * A.im - B.im * A.re; // Im(conj(B) A)
      }
      const mag = 0.25 * Math.exp(lr);
      re[a][b] = mag * Math.cos(li); im[a][b] = mag * Math.sin(li);
    }
  }
  const th = sign * Math.PI / 4;
  let f = 0;
  for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
    const pa = th * SX[a][0] * SX[a][1], pb = th * SX[b][0] * SX[b][1];
    // t_a^* rho_ab t_b with t_a = (1/2) e^{i pa}; (1/4) factor included via 4 * ...
    const ang = pb - pa;
    f += 0.25 * (re[a][b] * Math.cos(ang) - im[a][b] * Math.sin(ang));
  }
  // z-basis populations through the Hadamard transform on both spins
  const Hm = [[1, 1], [1, -1]].map((r) => r.map((v) => v / Math.SQRT2));
  const U = (zi: number, zj: number, a: number) => Hm[zi][SX[a][0] === 1 ? 0 : 1] * Hm[zj][SX[a][1] === 1 ? 0 : 1];
  const pz = [0, 0, 0, 0];
  for (let z = 0; z < 4; z++) {
    const zi = z >> 1, zj = z & 1;
    let sum = 0;
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) sum += U(zi, zj, a) * U(zi, zj, b) * re[a][b];
    pz[z] = sum;
  }
  const first = alpha.map((arr, a) => ({ x: SX[a][0] + SX[a][1], re: arr[0].re, im: arr[0].im }));
  const thetaT = (() => { let v = 0; for (let k = 0; k < nK; k++) v += 2 * s * s * q.g[k][0] * q.g[k][1] * (t / delta[k] - Math.sin(delta[k] * t) / (delta[k] * delta[k])); return v; })();
  return { t, fidelity: f, p00: pz[0], p01: pz[1], p10: pz[2], p11: pz[3], parity: pz[0] + pz[3] - pz[1] - pz[2], phase: thetaT, alpha: first };
}

export function finalFidelity(p: GateParams): number {
  return gateAt(p, p.T).fidelity;
}

/* Rabi frequency of the calibrated gate, in units of the trap frequency (cycles). */
export function rabiOverNu(p: GateParams): number {
  return calibratedScale(p) / twoPi;
}

export function ldParam(eta: number, nbar: number): number {
  return eta * Math.sqrt(2 * nbar + 1);
}
