// Fock-state boson sampling in a linear-optical network, computed exactly with permanents.
// A network is an m x m unitary U. n photons enter modes 0..n-1, one per mode.
// P(output pattern s) = |Perm(U_{s,T})|^2 / prod(s_k!) for bosons.
// Distinguishable particles: P(s) = Perm(|U_{s,T}|^2) / prod(s_k!).
import { mulberry32 } from "./sim";

export type CMat = { re: number[][]; im: number[][] };

export function haarUnitary(m: number, seed: number): CMat {
  const rnd = mulberry32(seed), g = () => { const u = Math.max(rnd(), 1e-12), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const re: number[][] = [], im: number[][] = [];
  // build columns by Gram-Schmidt on complex Gaussian vectors
  const cols: { r: number[]; i: number[] }[] = [];
  for (let c = 0; c < m; c++) {
    let r = Array.from({ length: m }, g), i = Array.from({ length: m }, g);
    for (const q of cols) {
      let dr = 0, di = 0; for (let k = 0; k < m; k++) { dr += q.r[k] * r[k] + q.i[k] * i[k]; di += q.r[k] * i[k] - q.i[k] * r[k]; }
      for (let k = 0; k < m; k++) { r[k] -= dr * q.r[k] - di * q.i[k]; i[k] -= dr * q.i[k] + di * q.r[k]; }
    }
    let nr = 0; for (let k = 0; k < m; k++) nr += r[k] * r[k] + i[k] * i[k]; nr = Math.sqrt(nr);
    r = r.map((x) => x / nr); i = i.map((x) => x / nr); cols.push({ r, i });
  }
  for (let a = 0; a < m; a++) { re.push(cols.map((c) => c.r[a])); im.push(cols.map((c) => c.i[a])); }
  return { re, im };
}
export function beamsplitter(): CMat { const h = Math.SQRT1_2; return { re: [[h, h], [h, -h]], im: [[0, 0], [0, 0]] }; }
/** Check U U-dagger = I, returns the largest deviation. */
export function unitarityError(U: CMat): number {
  const m = U.re.length; let e = 0;
  for (let a = 0; a < m; a++) for (let b = 0; b < m; b++) { let r = 0, i = 0; for (let k = 0; k < m; k++) { r += U.re[a][k] * U.re[b][k] + U.im[a][k] * U.im[b][k]; i += U.im[a][k] * U.re[b][k] - U.re[a][k] * U.im[b][k]; } e = Math.max(e, Math.abs(r - (a === b ? 1 : 0)), Math.abs(i)); }
  return e;
}

/** Permanent of a complex n x n matrix by Ryser's formula with Gray-code updates, about n 2^n multiply-adds. */
export function permanent(re: number[][], im: number[][]): [number, number] {
  const n = re.length; if (n === 0) return [1, 0];
  const sr = new Array<number>(n).fill(0), si = new Array<number>(n).fill(0);
  let tr = 0, ti = 0, prev = 0;
  for (let k = 1; k < 1 << n; k++) {
    const gray = k ^ (k >> 1), diff = gray ^ prev; prev = gray;
    const bit = 31 - Math.clz32(diff), add = (gray & diff) !== 0;
    for (let i = 0; i < n; i++) { if (add) { sr[i] += re[i][bit]; si[i] += im[i][bit]; } else { sr[i] -= re[i][bit]; si[i] -= im[i][bit]; } }
    let pr = 1, pi = 0;
    for (let i = 0; i < n; i++) { const a = pr * sr[i] - pi * si[i]; pi = pr * si[i] + pi * sr[i]; pr = a; }
    let pop = gray, c = 0; while (pop) { c += pop & 1; pop >>= 1; }
    if (c & 1) { tr -= pr; ti -= pi; } else { tr += pr; ti += pi; }
  }
  const sign = n & 1 ? -1 : 1; return [sign * tr, sign * ti];
}
/** Brute-force permanent over all permutations, for checking small cases. */
export function permanentBrute(re: number[][], im: number[][]): [number, number] {
  const n = re.length; let tr = 0, ti = 0; const used = new Array<boolean>(n).fill(false);
  const go = (row: number, pr: number, pi: number) => {
    if (row === n) { tr += pr; ti += pi; return; }
    for (let c = 0; c < n; c++) if (!used[c]) { used[c] = true; go(row + 1, pr * re[row][c] - pi * im[row][c], pr * im[row][c] + pi * re[row][c]); used[c] = false; }
  };
  go(0, 1, 0); return [tr, ti];
}

/** All ways to place n photons in m modes: occupation vectors. Count is C(m+n-1, n). */
export function patterns(m: number, n: number): number[][] {
  const out: number[][] = [], cur = new Array<number>(m).fill(0);
  const go = (k: number, left: number) => { if (k === m - 1) { cur[k] = left; out.push(cur.slice()); return; } for (let a = left; a >= 0; a--) { cur[k] = a; go(k + 1, left - a); } };
  go(0, n); return out;
}
export const binom = (a: number, b: number) => { let r = 1; for (let i = 1; i <= b; i++) r = (r * (a - b + i)) / i; return Math.round(r); };
const fact = (k: number) => { let r = 1; for (let i = 2; i <= k; i++) r *= i; return r; };

/** Submatrix with rows by output modes (with repetition) and columns by the first n input modes. */
function sub(U: CMat, s: number[], n: number): CMat {
  const rows: number[] = []; s.forEach((c, k) => { for (let j = 0; j < c; j++) rows.push(k); });
  return { re: rows.map((r) => U.re[r].slice(0, n)), im: rows.map((r) => U.im[r].slice(0, n)) };
}
export function probBoson(U: CMat, s: number[], n: number): number {
  const A = sub(U, s, n), [pr, pi] = permanent(A.re, A.im); return (pr * pr + pi * pi) / s.reduce((a, c) => a * fact(c), 1);
}
export function probDistinct(U: CMat, s: number[], n: number): number {
  const A = sub(U, s, n), re = A.re.map((r, i) => r.map((x, j) => x * x + A.im[i][j] * A.im[i][j])), z = re.map((r) => r.map(() => 0));
  return permanent(re, z)[0] / s.reduce((a, c) => a * fact(c), 1);
}
export type Dist = { pat: number[][]; boson: number[]; dist: number[] };
export function distribution(U: CMat, n: number): Dist {
  const pat = patterns(U.re.length, n); return { pat, boson: pat.map((s) => probBoson(U, s, n)), dist: pat.map((s) => probDistinct(U, s, n)) };
}
export const isCollisionFree = (s: number[]) => s.every((c) => c <= 1);
export const tvDistance = (a: number[], b: number[]) => 0.5 * a.reduce((t, x, i) => t + Math.abs(x - b[i]), 0);
export function klDivergence(p: number[], q: number[]): number { let t = 0; p.forEach((x, i) => { if (x > 1e-15) t += x * Math.log(x / Math.max(q[i], 1e-300)); }); return t; }


/** Average over Haar-random networks of m modes with n photons. */
export function averages(m: number, n: number, draws: number, seed0: number) {
  let cfB = 0, cfD = 0, tv = 0, kl = 0;
  for (let d = 0; d < draws; d++) {
    const D = distribution(haarUnitary(m, seed0 + d), n);
    D.pat.forEach((s, i) => { if (isCollisionFree(s)) { cfB += D.boson[i]; cfD += D.dist[i]; } });
    tv += tvDistance(D.boson, D.dist); kl += klDivergence(D.boson, D.dist);
  }
  return { cfBoson: cfB / draws, cfDist: cfD / draws, tv: tv / draws, kl: kl / draws };
}
/** Multiply-add count of Ryser with Gray code for an n x n permanent, as used on this page: n * 2^n. */
export const ryserOps = (n: number) => n * 2 ** n;
/** Probability that all n photons survive independent loss with transmission eta. */
export const allSurvive = (eta: number, n: number) => Math.pow(eta, n);

/** Two photons, one in each input, on a beam splitter with reflectivity r. x is the overlap of the photons (1 identical, 0 distinguishable). Probability of one photon in each output. */
export const hom11 = (r: number, x: number) => r * r + (1 - r) * (1 - r) - 2 * x * r * (1 - r);
/** Network for the same beam splitter, for checking hom11 against the permanent. */
export function splitter(r: number): CMat { const a = Math.sqrt(r), b = Math.sqrt(1 - r); return { re: [[a, b], [b, -a]], im: [[0, 0], [0, 0]] }; }
/** Haar average probability of a collision-free outcome for bosons, as a closed form: C(m,n) / C(m+n-1,n). */
export const cfBosonClosed = (m: number, n: number) => binom(m, n) / binom(m + n - 1, n);
