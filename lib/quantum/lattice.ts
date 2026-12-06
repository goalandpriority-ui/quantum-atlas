// Lattice lab engine: Gram-Schmidt, LLL, Gauss reduction, exact SVP by enumeration, Babai CVP.
// Float arithmetic on small integer bases (dimension up to about 10). Teaching code, not a cryptanalysis tool.

export type Mat = number[][];

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function gauss(r: () => number): number {
  let u = 0;
  while (u === 0) u = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

const dot = (a: number[], b: number[]) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
export const norm2 = (a: number[]) => dot(a, a);
export const norm = (a: number[]) => Math.sqrt(dot(a, a));
export const cloneM = (B: Mat): Mat => B.map((r) => r.slice());

/** Gram-Schmidt of the rows of B: returns orthogonal rows Bs, coefficients mu (lower triangular) and squared norms. */
export function gso(B: Mat): { Bs: Mat; mu: Mat; n2: number[] } {
  const n = B.length;
  const Bs: Mat = [];
  const mu: Mat = [];
  const n2: number[] = [];
  for (let i = 0; i < n; i++) {
    const v = B[i].slice();
    mu.push([]);
    for (let j = 0; j < i; j++) {
      const m = dot(B[i], Bs[j]) / n2[j];
      mu[i][j] = m;
      for (let k = 0; k < v.length; k++) v[k] -= m * Bs[j][k];
    }
    mu[i][i] = 1;
    Bs.push(v);
    n2.push(dot(v, v));
  }
  return { Bs, mu, n2 };
}

/** |det| of a square basis = product of the Gram-Schmidt lengths. */
export function absDet(B: Mat): number {
  const g = gso(B);
  let d = 1;
  for (let i = 0; i < g.n2.length; i++) d *= Math.sqrt(g.n2[i]);
  return d;
}

/** Textbook LLL with Lovasz parameter delta (default 0.99). Returns the reduced basis and the number of swaps. */
export function lll(B0: Mat, delta = 0.99): { B: Mat; swaps: number } {
  const B = cloneM(B0);
  const n = B.length;
  let swaps = 0;
  let k = 1;
  let g = gso(B);
  let guard = 0;
  while (k < n && guard++ < 200000) {
    for (let j = k - 1; j >= 0; j--) {
      const q = Math.round(g.mu[k][j]);
      if (q !== 0) {
        for (let c = 0; c < B[k].length; c++) B[k][c] -= q * B[j][c];
        g = gso(B);
      }
    }
    if (g.n2[k] >= (delta - g.mu[k][k - 1] * g.mu[k][k - 1]) * g.n2[k - 1]) k++;
    else {
      const t = B[k]; B[k] = B[k - 1]; B[k - 1] = t;
      swaps++;
      g = gso(B);
      k = Math.max(k - 1, 1);
    }
  }
  return { B, swaps };
}

/** Lagrange-Gauss reduction of a 2D basis, returning each step. */
export function gauss2d(b1: number[], b2: number[]): { steps: { b1: number[]; b2: number[]; note: string }[]; b1: number[]; b2: number[] } {
  let u = b1.slice(), v = b2.slice();
  const steps = [{ b1: u.slice(), b2: v.slice(), note: "Start" }];
  let guard = 0;
  while (guard++ < 1000) {
    if (norm2(u) > norm2(v)) { const t = u; u = v; v = t; steps.push({ b1: u.slice(), b2: v.slice(), note: "Swap so that b1 is shorter" }); }
    const m = Math.round(dot(u, v) / norm2(u));
    if (m === 0) break;
    v = [v[0] - m * u[0], v[1] - m * u[1]];
    steps.push({ b1: u.slice(), b2: v.slice(), note: `Subtract ${m} times b1 from b2` });
  }
  return { steps, b1: u, b2: v };
}

/** Exact shortest nonzero vector by Fincke-Pohst enumeration, starting from the radius of the shortest basis vector. */
export function enumerateSvp(B: Mat): { v: number[]; len: number; nodes: number } {
  const n = B.length, m = B[0].length;
  const g = gso(B);
  let best = Infinity, bestX: number[] = [];
  for (let i = 0; i < n; i++) { const l = norm2(B[i]); if (l < best) { best = l; bestX = []; for (let j = 0; j < n; j++) bestX.push(j === i ? 1 : 0); } }
  let nodes = 0;
  const x: number[] = [];
  for (let i = 0; i < n; i++) x.push(0);
  const rec = (k: number, rem: number) => {
    // choose x[k], having fixed x[k+1..n-1]; rem = R^2 minus the contribution of the levels above
    let c = 0;
    for (let j = k + 1; j < n; j++) c += x[j] * g.mu[j][k];
    const centre = -c;
    const w = Math.sqrt(Math.max(rem, 0) / g.n2[k]);
    const lo = Math.ceil(centre - w - 1e-9), hi = Math.floor(centre + w + 1e-9);
    for (let xv = lo; xv <= hi; xv++) {
      nodes++;
      x[k] = xv;
      const d = xv - centre;
      const r2 = rem - d * d * g.n2[k];
      if (r2 < -1e-9) continue;
      if (k === 0) {
        let nz = false;
        for (let j = 0; j < n; j++) if (x[j] !== 0) { nz = true; break; }
        if (!nz) continue;
        const len = best - r2 - 0; // placeholder, recomputed below
        void len;
        const v: number[] = [];
        for (let c2 = 0; c2 < m; c2++) { let s = 0; for (let j = 0; j < n; j++) s += x[j] * B[j][c2]; v.push(s); }
        const l2 = norm2(v);
        if (l2 < best - 1e-9) { best = l2; bestX = x.slice(); }
      } else rec(k - 1, r2);
    }
    x[k] = 0;
  };
  rec(n - 1, best - 1e-9);
  const v: number[] = [];
  for (let c2 = 0; c2 < m; c2++) { let s = 0; for (let j = 0; j < n; j++) s += bestX[j] * B[j][c2]; v.push(s); }
  return { v, len: Math.sqrt(best), nodes };
}

/** Brute-force shortest vector over coefficients in [-r, r]^n, used only for checking small cases. */
export function bruteSvp(B: Mat, r: number): number {
  const n = B.length, m = B[0].length;
  let best = Infinity;
  const x: number[] = [];
  for (let i = 0; i < n; i++) x.push(-r);
  for (;;) {
    let nz = false;
    for (let i = 0; i < n; i++) if (x[i] !== 0) { nz = true; break; }
    if (nz) {
      let s2 = 0;
      for (let c = 0; c < m; c++) { let s = 0; for (let j = 0; j < n; j++) s += x[j] * B[j][c]; s2 += s * s; }
      if (s2 < best) best = s2;
    }
    let i = 0;
    while (i < n) { x[i]++; if (x[i] <= r) break; x[i] = -r; i++; }
    if (i === n) break;
  }
  return Math.sqrt(best);
}

/** The q-ary "Hermite" lattice: first row (q, 0, ..., 0), then (a_i, 0, .., 1, .., 0). Determinant q. */
export function qaryLattice(n: number, q: number, seed: number): Mat {
  const r = mulberry32(seed);
  const B: Mat = [];
  const first: number[] = [q];
  for (let j = 1; j < n; j++) first.push(0);
  B.push(first);
  for (let i = 1; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) row.push(j === 0 ? Math.floor(r() * q) : j === i ? 1 : 0);
    B.push(row);
  }
  return B;
}

/** log Gamma by the Lanczos approximation (g = 7, 9 terms). */
function lgamma(z: number): number {
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z);
  z -= 1;
  let x = c[0];
  for (let i = 1; i < 9; i++) x += c[i] / (z + i);
  const t = z + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}

/** Volume of the unit ball in n dimensions. */
export function unitBallVolume(n: number): number {
  return Math.exp((n / 2) * Math.log(Math.PI) - lgamma(n / 2 + 1));
}

/** Gaussian heuristic for the length of the shortest vector: the radius at which a ball of lattice determinant d holds one point on average, (d / V(n))^(1/n). */
export function gaussianHeuristic(n: number, det: number): number {
  return Math.pow(det / unitBallVolume(n), 1 / n);
}

/** Root Hermite factor of a basis: (|b1| / det^(1/n))^(1/n). */
export function rootHermite(B: Mat): number {
  const n = B.length;
  return Math.pow(norm(B[0]) / Math.pow(absDet(B), 1 / n), 1 / n);
}

/** Random unimodular scrambling: adds random multiples of rows to other rows, making a long, skewed basis of the same lattice. */
export function scramble(B0: Mat, rounds: number, seed: number): Mat {
  const B = cloneM(B0);
  const n = B.length;
  const r = mulberry32(seed);
  for (let t = 0; t < rounds; t++) {
    const i = Math.floor(r() * n);
    let j = Math.floor(r() * n);
    if (j === i) j = (j + 1) % n;
    const s = r() < 0.5 ? 1 : -1;
    for (let c = 0; c < B[i].length; c++) B[i][c] += s * B[j][c];
  }
  return B;
}

/** Solve x B = t for x (rows of B are the basis), by Gauss-Jordan on the transpose. */
export function coords(B: Mat, t: number[]): number[] {
  const n = B.length;
  const M: number[][] = [];
  for (let c = 0; c < n; c++) { const row: number[] = []; for (let r = 0; r < n; r++) row.push(B[r][c]); row.push(t[c]); M.push(row); }
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    const tmp = M[c]; M[c] = M[p]; M[p] = tmp;
    const piv = M[c][c];
    for (let k = c; k <= n; k++) M[c][k] /= piv;
    for (let r = 0; r < n; r++) { if (r === c) continue; const f = M[r][c]; if (f === 0) continue; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  const x: number[] = [];
  for (let i = 0; i < n; i++) x.push(M[i][n]);
  return x;
}

/** Babai rounding: round the coordinates of the target in the given basis. */
export function babaiRound(B: Mat, t: number[]): number[] {
  const x = coords(B, t).map(Math.round);
  const v: number[] = [];
  for (let c = 0; c < B[0].length; c++) { let s = 0; for (let j = 0; j < B.length; j++) s += x[j] * B[j][c]; v.push(s); }
  return v;
}

/** Babai nearest plane algorithm. */
export function babaiPlane(B: Mat, t: number[]): number[] {
  const n = B.length;
  const g = gso(B);
  const r = t.slice();
  const v: number[] = [];
  for (let c = 0; c < t.length; c++) v.push(0);
  for (let i = n - 1; i >= 0; i--) {
    const m = Math.round(dot(r, g.Bs[i]) / g.n2[i]);
    for (let c = 0; c < t.length; c++) { r[c] -= m * B[i][c]; v[c] += m * B[i][c]; }
  }
  return v;
}

/** Share of random targets (lattice point plus Gaussian error of standard deviation s per coordinate) that Babai recovers exactly. */
export function cvpRate(B: Mat, s: number, trials: number, seed: number, plane: boolean): number {
  const r = mulberry32(seed);
  const n = B.length;
  let ok = 0;
  for (let t = 0; t < trials; t++) {
    const x: number[] = [];
    for (let i = 0; i < n; i++) x.push(Math.floor(r() * 7) - 3);
    const p: number[] = [];
    for (let c = 0; c < B[0].length; c++) { let sum = 0; for (let j = 0; j < n; j++) sum += x[j] * B[j][c]; p.push(sum); }
    const tg = p.map((v) => v + s * gauss(r));
    const got = plane ? babaiPlane(B, tg) : babaiRound(B, tg);
    let same = true;
    for (let c = 0; c < p.length; c++) if (Math.abs(got[c] - p[c]) > 1e-6) { same = false; break; }
    if (same) ok++;
  }
  return ok / trials;
}
