// Quantum kernel methods: feature maps simulated exactly, kernel matrices, kernel ridge classification,
// shot-noise estimation and the concentration of kernel values.
import { mulberry32 } from "./sim";
import { jacobi } from "./linalg";

export type MapId = "angle" | "zz";
export const MAPS: { id: MapId; label: string }[] = [
  { id: "angle", label: "Angle encoding (product state)" },
  { id: "zz", label: "ZZ feature map (entangling)" },
];

type St = { re: number[]; im: number[] };
/** Feature state for input x (length = number of qubits) under the chosen map. */
export function featureState(map: MapId, x: number[], reps = 2): St {
  const n = x.length, N = 2 ** n;
  if (map === "angle") {
    let re = [1], im = [0];
    for (let q = 0; q < n; q++) {
      const c = Math.cos(x[q] / 2), s = Math.sin(x[q] / 2), nr: number[] = [], ni: number[] = [];
      for (let i = 0; i < re.length; i++) { nr.push(re[i] * c, re[i] * s); ni.push(im[i] * c, im[i] * s); }
      re = nr; im = ni;
    }
    return { re, im };
  }
  // ZZ map: reps times [ Hadamard on every qubit, then diagonal phase exp(i( sum x_i s_i + sum_{i<j} (pi-x_i)(pi-x_j) s_i s_j )) ]
  const phase = new Array<number>(N).fill(0);
  for (let z = 0; z < N; z++) {
    const sg = x.map((_, q) => (((z >> (n - 1 - q)) & 1) ? -1 : 1));
    let ph = 0;
    for (let i = 0; i < n; i++) ph += x[i] * sg[i];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) ph += (Math.PI - x[i]) * (Math.PI - x[j]) * sg[i] * sg[j];
    phase[z] = ph;
  }
  let re = new Array<number>(N).fill(0), im = new Array<number>(N).fill(0);
  re[0] = 1;
  for (let r = 0; r < reps; r++) {
    for (let q = 0; q < n; q++) { // Hadamard on qubit q
      const bit = 1 << (n - 1 - q), nr = re.slice(), ni = im.slice(), s = Math.SQRT1_2;
      for (let z = 0; z < N; z++) if (!(z & bit)) {
        const a = z, b = z | bit;
        nr[a] = (re[a] + re[b]) * s; ni[a] = (im[a] + im[b]) * s; nr[b] = (re[a] - re[b]) * s; ni[b] = (im[a] - im[b]) * s;
      }
      re = nr; im = ni;
    }
    for (let z = 0; z < N; z++) { const c = Math.cos(phase[z]), s = Math.sin(phase[z]), a = re[z], b = im[z]; re[z] = a * c - b * s; im[z] = a * s + b * c; }
  }
  return { re, im };
}
export function overlap2(a: St, b: St): number {
  let r = 0, i = 0;
  for (let k = 0; k < a.re.length; k++) { r += a.re[k] * b.re[k] + a.im[k] * b.im[k]; i += a.re[k] * b.im[k] - a.im[k] * b.re[k]; }
  return r * r + i * i;
}
export const kernelValue = (map: MapId, x: number[], y: number[], reps = 2) => overlap2(featureState(map, x, reps), featureState(map, y, reps));
/** Closed form for angle encoding: product of cos^2 of half the differences. */
export const angleKernelClosed = (x: number[], y: number[]) => x.reduce((a, xi, i) => a * Math.cos((xi - y[i]) / 2) ** 2, 1);

export function gram(map: MapId, A: number[][], B: number[][], reps = 2): number[][] {
  const sa = A.map((x) => featureState(map, x, reps)), sb = B === A ? sa : B.map((x) => featureState(map, x, reps));
  return sa.map((a) => sb.map((b) => overlap2(a, b)));
}
export const rbfGram = (A: number[][], B: number[][], g: number) => A.map((a) => B.map((b) => Math.exp(-g * a.reduce((s, x, i) => s + (x - b[i]) ** 2, 0))));

export function minEigen(K: number[][]): number { return Math.min(...jacobi(K).values); }

function solve(A: number[][], b: number[]): number[] {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = c + 1; r < n; r++) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  const x = new Array<number>(n).fill(0);
  for (let r = n - 1; r >= 0; r--) { let s = M[r][n]; for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k]; x[r] = s / M[r][r]; }
  return x;
}
/** Kernel ridge classifier: alpha = (K + lambda I)^-1 y, labels +-1. */
export function ridgeFit(K: number[][], y: number[], lambda: number): number[] {
  return solve(K.map((r, i) => r.map((v, j) => v + (i === j ? lambda : 0))), y);
}
export const predict = (Kte: number[][], alpha: number[]) => Kte.map((r) => r.reduce((s, v, i) => s + v * alpha[i], 0));
export const accuracy = (scores: number[], y: number[]) => scores.reduce((a, s, i) => a + ((s >= 0 ? 1 : -1) === y[i] ? 1 : 0), 0) / y.length;

/** Kernel-target alignment between a Gram matrix and the label outer product. */
export function alignment(K: number[][], y: number[]): number {
  let kk = 0, ky = 0, yy = 0;
  for (let i = 0; i < y.length; i++) for (let j = 0; j < y.length; j++) { kk += K[i][j] ** 2; ky += K[i][j] * y[i] * y[j]; yy += (y[i] * y[j]) ** 2; }
  return ky / Math.sqrt(kk * yy);
}

export type Data = { X: number[][]; y: number[] };
export type DataId = "circles" | "moons" | "xor" | "engineered";
export const DATASETS: { id: DataId; label: string }[] = [
  { id: "circles", label: "Two rings" },
  { id: "moons", label: "Two interleaved arcs" },
  { id: "xor", label: "XOR quadrants" },
  { id: "engineered", label: "Engineered for the ZZ map" },
];
const TWO_PI = Math.PI * 2;
export function makeData(id: DataId, n: number, seed: number): Data {
  const rnd = mulberry32(seed), X: number[][] = [], y: number[] = [];
  const gauss = () => { const u = Math.max(rnd(), 1e-12), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TWO_PI * v); };
  const to = (a: number) => Math.min(TWO_PI, Math.max(0, a)); // keep features in [0, 2 pi]
  if (id === "engineered") {
    // label = sign of <XX> in the ZZ-map state, keeping only points with a clear margin
    const gap = 0.15; let guard = 0;
    while (X.length < n && guard++ < 20000) {
      const x = [rnd() * TWO_PI, rnd() * TWO_PI], st = featureState("zz", x, 2);
      let e = 0; // <XX> = 2 Re sum_z conj(psi[z]) psi[z ^ 3]... for two qubits flip both bits: z ^ 3
      for (let z = 0; z < 4; z++) e += st.re[z] * st.re[z ^ 3] + st.im[z] * st.im[z ^ 3];
      if (Math.abs(e) < gap) continue;
      X.push(x); y.push(e > 0 ? 1 : -1);
    }
    return { X, y };
  }
  for (let i = 0; i < n; i++) {
    const cls = i % 2 === 0 ? 1 : -1;
    if (id === "circles") { const r = cls === 1 ? 0.8 : 2.0, a = rnd() * TWO_PI; X.push([to(Math.PI + r * Math.cos(a) + 0.12 * gauss()), to(Math.PI + r * Math.sin(a) + 0.12 * gauss())]); y.push(cls); }
    else if (id === "moons") { const a = rnd() * Math.PI; X.push(cls === 1 ? [to(1.2 + 1.6 * Math.cos(a) + 0.12 * gauss()), to(2.4 + 1.6 * Math.sin(a) + 0.12 * gauss())] : [to(2.8 + 1.6 * Math.cos(a + Math.PI) + 0.12 * gauss()), to(3.9 + 1.6 * Math.sin(a + Math.PI) + 0.12 * gauss())]); y.push(cls); }
    else { const a = rnd() * TWO_PI, b = rnd() * TWO_PI; X.push([a, b]); y.push((a > Math.PI) === (b > Math.PI) ? 1 : -1); }
  }
  return { X, y };
}
export function split(d: Data, trainFrac: number): { tr: Data; te: Data } {
  const k = Math.round(d.y.length * trainFrac);
  return { tr: { X: d.X.slice(0, k), y: d.y.slice(0, k) }, te: { X: d.X.slice(k), y: d.y.slice(k) } };
}

export type Eval = { quantum: number; rbf: number; gamma: number; align: number; minEig: number };
/** Fit the quantum kernel and the best-of-a-grid RBF kernel on a train/test split. */
export function evaluate(d: Data, map: MapId, reps: number, lambda = 0.01): Eval {
  const { tr, te } = split(d, 0.6);
  const K = gram(map, tr.X, tr.X, reps), Kt = gram(map, te.X, tr.X, reps);
  const a = ridgeFit(K, tr.y, lambda);
  const quantum = accuracy(predict(Kt, a), te.y);
  let best = -1, bg = 1;
  for (const g of [0.1, 0.3, 1, 3, 10]) {
    const R = rbfGram(tr.X, tr.X, g), Rt = rbfGram(te.X, tr.X, g), ac = accuracy(predict(Rt, ridgeFit(R, tr.y, lambda)), te.y);
    if (ac > best) { best = ac; bg = g; }
  }
  return { quantum, rbf: best, gamma: bg, align: alignment(K, tr.y), minEig: minEigen(K) };
}

/** Estimate a Gram matrix with a finite number of shots per entry (compute-uncompute test). */
export function noisyGram(K: number[][], shots: number, seed: number): number[][] {
  const rnd = mulberry32(seed), n = K.length, out = K.map((r) => r.slice());
  for (let i = 0; i < n; i++) { out[i][i] = 1; for (let j = i + 1; j < n; j++) { let c = 0; for (let s = 0; s < shots; s++) if (rnd() < K[i][j]) c++; out[i][j] = out[j][i] = c / shots; } }
  return out;
}

/** Variance of kernel values over random input pairs for nq qubits (inputs uniform in [0, 2 pi]). */
export function kernelSpread(nq: number, reps: number, pairs: number, seed: number): { mean: number; variance: number } {
  const rnd = mulberry32(seed), vals: number[] = [];
  for (let p = 0; p < pairs; p++) { const x = Array.from({ length: nq }, () => rnd() * TWO_PI), y = Array.from({ length: nq }, () => rnd() * TWO_PI); vals.push(kernelValue("zz", x, y, reps)); }
  const mean = vals.reduce((a, b) => a + b, 0) / pairs;
  return { mean, variance: vals.reduce((a, v) => a + (v - mean) ** 2, 0) / (pairs - 1) };
}

/** Rectangular version: every entry estimated independently with the given shots. */
export function noisyRect(K: number[][], shots: number, seed: number): number[][] {
  const rnd = mulberry32(seed);
  return K.map((r) => r.map((v) => { let c = 0; for (let s = 0; s < shots; s++) if (rnd() < v) c++; return c / shots; }));
}
/** Accuracy of the quantum kernel when every kernel entry is estimated with a finite number of shots. */
export function shotAccuracy(d: Data, map: MapId, reps: number, shots: number, seed: number, lambda = 0.01): { acc: number; minEig: number } {
  const { tr, te } = split(d, 0.6);
  const K = noisyGram(gram(map, tr.X, tr.X, reps), shots, seed), Kt = noisyRect(gram(map, te.X, tr.X, reps), shots, seed + 1);
  return { acc: accuracy(predict(Kt, ridgeFit(K, tr.y, lambda)), te.y), minEig: minEigen(K) };
}
