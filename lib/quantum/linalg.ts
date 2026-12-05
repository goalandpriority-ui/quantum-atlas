// Small complex linear algebra for density matrices (up to about 4 qubits). Matrices are row-major with separate real and imaginary parts.
export type CM = { n: number; re: number[]; im: number[] };

export const zeros = (n: number): CM => ({ n, re: new Array(n * n).fill(0), im: new Array(n * n).fill(0) });
export const eye = (n: number): CM => { const m = zeros(n); for (let i = 0; i < n; i++) m.re[i * n + i] = 1; return m; };
export const fromRows = (re: number[][], im?: number[][]): CM => {
  const n = re.length, m = zeros(n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { m.re[i * n + j] = re[i][j]; m.im[i * n + j] = im ? im[i][j] : 0; }
  return m;
};
export const clone = (a: CM): CM => ({ n: a.n, re: a.re.slice(), im: a.im.slice() });
export function mul(a: CM, b: CM): CM {
  const n = a.n, c = zeros(n);
  for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) {
    const ar = a.re[i * n + k], ai = a.im[i * n + k];
    if (ar === 0 && ai === 0) continue;
    for (let j = 0; j < n; j++) { const br = b.re[k * n + j], bi = b.im[k * n + j]; c.re[i * n + j] += ar * br - ai * bi; c.im[i * n + j] += ar * bi + ai * br; }
  }
  return c;
}
export const dagger = (a: CM): CM => { const n = a.n, c = zeros(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { c.re[j * n + i] = a.re[i * n + j]; c.im[j * n + i] = -a.im[i * n + j]; } return c; };
export const add = (a: CM, b: CM): CM => ({ n: a.n, re: a.re.map((x, i) => x + b.re[i]), im: a.im.map((x, i) => x + b.im[i]) });
export const sub = (a: CM, b: CM): CM => ({ n: a.n, re: a.re.map((x, i) => x - b.re[i]), im: a.im.map((x, i) => x - b.im[i]) });
export const scale = (a: CM, c: number): CM => ({ n: a.n, re: a.re.map((x) => x * c), im: a.im.map((x) => x * c) });
export const trace = (a: CM): [number, number] => { let r = 0, i = 0; for (let k = 0; k < a.n; k++) { r += a.re[k * a.n + k]; i += a.im[k * a.n + k]; } return [r, i]; };
export function kron(a: CM, b: CM): CM {
  const n = a.n * b.n, c = zeros(n);
  for (let i = 0; i < a.n; i++) for (let j = 0; j < a.n; j++) for (let k = 0; k < b.n; k++) for (let l = 0; l < b.n; l++) {
    const ar = a.re[i * a.n + j], ai = a.im[i * a.n + j], br = b.re[k * b.n + l], bi = b.im[k * b.n + l];
    const r = i * b.n + k, s = j * b.n + l;
    c.re[r * n + s] = ar * br - ai * bi; c.im[r * n + s] = ar * bi + ai * br;
  }
  return c;
}
/** |psi><psi| from amplitudes. */
export function outer(re: number[], im: number[]): CM {
  const n = re.length, m = zeros(n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { m.re[i * n + j] = re[i] * re[j] + im[i] * im[j]; m.im[i * n + j] = im[i] * re[j] - re[i] * im[j]; }
  return m;
}

/** Eigenvalues and orthonormal eigenvectors of a real symmetric matrix by cyclic Jacobi rotations. */
export function jacobi(a: number[][]): { values: number[]; vectors: number[][] } {
  const n = a.length, A = a.map((r) => r.slice()), V: number[][] = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j];
    if (off < 1e-30) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-300) continue;
      const theta = (A[q][q] - A[p][p]) / (2 * A[p][q]);
      const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
      for (let k = 0; k < n; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
    }
  }
  const idx = Array.from({ length: n }, (_, i) => i).sort((i, j) => A[j][j] - A[i][i]);
  return { values: idx.map((i) => A[i][i]), vectors: idx.map((i) => V.map((row) => row[i])) };
}

/** Real symmetric 2n x 2n embedding [[Re, -Im],[Im, Re]] of a Hermitian matrix. */
function embed(a: CM): number[][] {
  const n = a.n, B = Array.from({ length: 2 * n }, () => new Array(2 * n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const r = a.re[i * n + j], m = a.im[i * n + j];
    B[i][j] = r; B[i + n][j + n] = r; B[i][j + n] = -m; B[i + n][j] = m;
  }
  return B;
}
/** Eigenvalues of a Hermitian matrix, in descending order. */
export function eigvalsH(a: CM): number[] {
  const { values } = jacobi(embed(a));
  return values.filter((_, i) => i % 2 === 0);
}
/** f(A) for Hermitian A, applying f to the eigenvalues. */
export function funcH(a: CM, f: (x: number) => number): CM {
  const n = a.n, { values, vectors } = jacobi(embed(a));
  const R = Array.from({ length: 2 * n }, () => new Array(2 * n).fill(0));
  for (let k = 0; k < 2 * n; k++) { const fv = f(values[k]); for (let i = 0; i < 2 * n; i++) for (let j = 0; j < 2 * n; j++) R[i][j] += fv * vectors[k][i] * vectors[k][j]; }
  const out = zeros(n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { out.re[i * n + j] = R[i][j]; out.im[i * n + j] = R[i + n][j]; }
  return out;
}
export const sqrtH = (a: CM) => funcH(a, (x) => Math.sqrt(Math.max(0, x)));
