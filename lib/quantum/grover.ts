// Grover attack lab engine: exact state-vector Grover search, a small block cipher for a key-search demo,
// and cost arithmetic for parallel Grover. Everything is classical simulation.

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

/** Rotation angle: sin(theta) = sqrt(M / N). */
export const groverTheta = (N: number, M: number) => Math.asin(Math.sqrt(M / N));
/** Probability of measuring a marked item after k iterations, sin^2((2k+1) theta). */
export const groverProb = (N: number, M: number, k: number) => { const s = Math.sin((2 * k + 1) * groverTheta(N, M)); return s * s; };
/** Number of iterations that maximises the success probability: round(pi / (4 theta) - 1/2). */
export const groverBestK = (N: number, M: number) => Math.max(0, Math.round(Math.PI / (4 * groverTheta(N, M)) - 0.5));

/** Exact state-vector simulation of Grover search over N = 2^n items. Returns the probability of the marked set after k iterations. */
export function groverSim(n: number, marked: number[], k: number): number {
  const N = 1 << n;
  const a = new Float64Array(N);
  const init = 1 / Math.sqrt(N);
  for (let i = 0; i < N; i++) a[i] = init;
  const isM = new Uint8Array(N);
  for (const m of marked) isM[m] = 1;
  for (let it = 0; it < k; it++) {
    for (let i = 0; i < N; i++) if (isM[i]) a[i] = -a[i];
    let mean = 0;
    for (let i = 0; i < N; i++) mean += a[i];
    mean /= N;
    for (let i = 0; i < N; i++) a[i] = 2 * mean - a[i];
  }
  let p = 0;
  for (let i = 0; i < N; i++) if (isM[i]) p += a[i] * a[i];
  return p;
}

/** Probability trace for k = 0..kmax from one simulation pass. */
export function groverTrace(n: number, marked: number[], kmax: number): number[] {
  const N = 1 << n;
  const a = new Float64Array(N);
  const init = 1 / Math.sqrt(N);
  for (let i = 0; i < N; i++) a[i] = init;
  const isM = new Uint8Array(N);
  for (const m of marked) isM[m] = 1;
  const out: number[] = [];
  for (let it = 0; it <= kmax; it++) {
    let p = 0;
    for (let i = 0; i < N; i++) if (isM[i]) p += a[i] * a[i];
    out.push(p);
    for (let i = 0; i < N; i++) if (isM[i]) a[i] = -a[i];
    let mean = 0;
    for (let i = 0; i < N; i++) mean += a[i];
    mean /= N;
    for (let i = 0; i < N; i++) a[i] = 2 * mean - a[i];
  }
  return out;
}

/* ---------- a small block cipher: 8-bit block, K-bit key (8 to 14), 4 rounds ---------- */
const SBOX = [0xc, 0x5, 0x6, 0xb, 0x9, 0x0, 0xa, 0xd, 0x3, 0xe, 0xf, 0x8, 0x4, 0x7, 0x1, 0x2];
const PERM = [0, 2, 4, 6, 1, 3, 5, 7]; // bit i moves to position PERM[i]

function rotK(key: number, r: number, K: number) { const m = (1 << K) - 1; r %= K; return ((key << r) | (key >>> (K - r))) & m; }

export function toyEncrypt(pt: number, key: number, K: number): number {
  let x = pt & 0xff;
  for (let r = 0; r < 4; r++) {
    x ^= rotK(key, 3 * r, K) & 0xff;
    x = (SBOX[x >> 4] << 4) | SBOX[x & 15];
    let y = 0;
    for (let i = 0; i < 8; i++) if ((x >> i) & 1) y |= 1 << PERM[i];
    x = y;
  }
  return x ^ (rotK(key, 12, K) & 0xff);
}

export type Pair = { p: number; c: number };
export function makePairs(K: number, secret: number, m: number, seed: number): Pair[] {
  const r = mulberry32(seed);
  const out: Pair[] = [];
  const used: Record<number, boolean> = {};
  while (out.length < m) {
    const p = Math.floor(r() * 256);
    if (used[p]) continue;
    used[p] = true;
    out.push({ p, c: toyEncrypt(p, secret, K) });
  }
  return out;
}

/** All keys consistent with every known pair, found by brute force. */
export function survivors(K: number, pairs: Pair[]): number[] {
  const out: number[] = [];
  for (let k = 0; k < (1 << K); k++) {
    let ok = true;
    for (const pr of pairs) if (toyEncrypt(pr.p, k, K) !== pr.c) { ok = false; break; }
    if (ok) out.push(k);
  }
  return out;
}

/** Expected number of surviving keys for m pairs: 1 + (2^K - 1) / 256^m (random-function approximation). */
export const expectedSurvivors = (K: number, m: number) => 1 + ((1 << K) - 1) / Math.pow(256, m);

/* ---------- cost arithmetic ---------- */
/** Grover iterations to find one of M marked among 2^bits items, serial, as a number. */
export const serialIterations = (bits: number, M = 1) => (Math.PI / 4) * Math.sqrt(Math.pow(2, bits) / M);

/** Parallel Grover: split the key space into 2^s parts, one machine each. Returns iterations per machine and total oracle calls. */
export function parallelGrover(bits: number, s: number) {
  const perMachine = (Math.PI / 4) * Math.pow(2, (bits - s) / 2);
  return { perMachine, machines: Math.pow(2, s), total: perMachine * Math.pow(2, s) };
}
/** Classical parallel brute force: 2^s machines each try 2^(bits - s) keys, average half of them. */
export function parallelClassical(bits: number, s: number) {
  const perMachine = Math.pow(2, bits - s) / 2;
  return { perMachine, machines: Math.pow(2, s), total: perMachine * Math.pow(2, s) };
}
/** Smallest s (log2 of the number of machines) so that the Grover depth per machine fits a depth limit of 2^dBits oracle-depth units, given oracle depth 2^oBits. */
export function machinesForDepth(bits: number, oBits: number, dBits: number): number {
  for (let s = 0; s <= bits; s++) {
    const depth = parallelGrover(bits, s).perMachine * Math.pow(2, oBits);
    if (depth <= Math.pow(2, dBits)) return s;
  }
  return bits;
}

export const log2 = (x: number) => Math.log(x) / Math.LN2;

export type KeyRow = { name: string; bits: number; kind: string };
export const KEYS: KeyRow[] = [
  { name: "AES-128 key search", bits: 128, kind: "key" },
  { name: "AES-192 key search", bits: 192, kind: "key" },
  { name: "AES-256 key search", bits: 256, kind: "key" },
  { name: "SHA-256 preimage search", bits: 256, kind: "preimage" },
];
