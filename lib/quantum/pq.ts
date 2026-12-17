// Post-quantum crypto lab engine: toy LWE bit encryption, noiseless-vs-noisy key recovery,
// SHA-256, Lamport / Winternitz sizes, one-time key reuse. Toy parameters only: NOT secure.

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

const mod = (x: number, q: number) => ((x % q) + q) % q;

/* ---------- toy LWE (Regev-style) bit encryption ---------- */
export type LweParams = { n: number; m: number; q: number; sigma: number };
export type LweKey = { s: number[]; A: number[][]; b: number[] };

export function lweKeygen(p: LweParams, r: () => number): LweKey {
  const s: number[] = [];
  for (let i = 0; i < p.n; i++) s.push(Math.floor(r() * p.q));
  const A: number[][] = [];
  const b: number[] = [];
  for (let j = 0; j < p.m; j++) {
    const row: number[] = [];
    let dot = 0;
    for (let i = 0; i < p.n; i++) { const x = Math.floor(r() * p.q); row.push(x); dot += x * s[i]; }
    A.push(row);
    b.push(mod(dot + Math.round(p.sigma * gauss(r)), p.q));
  }
  return { s, A, b };
}

/** Encrypt one bit with a random subset of the m samples. */
export function lweEncrypt(p: LweParams, k: LweKey, bit: number, r: () => number): { u: number[]; v: number } {
  const u: number[] = [];
  for (let i = 0; i < p.n; i++) u.push(0);
  let v = 0;
  for (let j = 0; j < p.m; j++) {
    if (r() < 0.5) {
      for (let i = 0; i < p.n; i++) u[i] = (u[i] + k.A[j][i]) % p.q;
      v = (v + k.b[j]) % p.q;
    }
  }
  v = (v + bit * Math.floor(p.q / 2)) % p.q;
  return { u, v };
}

/** Decrypt: v - <u,s> is near 0 for bit 0 and near q/2 for bit 1. Also returns the centred residue. */
export function lweDecrypt(p: LweParams, k: LweKey, c: { u: number[]; v: number }): { bit: number; resid: number } {
  let dot = 0;
  for (let i = 0; i < p.n; i++) dot += c.u[i] * k.s[i];
  let d = mod(c.v - dot, p.q);
  if (d > p.q / 2) d -= p.q; // centred in (-q/2, q/2]
  const bit = Math.abs(d) > p.q / 4 ? 1 : 0;
  return { bit, resid: d };
}

/** Monte Carlo decryption failure rate, with a fresh key every `keysPer` messages. */
export function lweFailureRate(p: LweParams, trials: number, seed: number): { rate: number; sd: number } {
  const r = mulberry32(seed);
  let fail = 0;
  let sum2 = 0;
  let cnt = 0;
  const per = 20;
  let key = lweKeygen(p, r);
  for (let t = 0; t < trials; t++) {
    if (t % per === 0 && t > 0) key = lweKeygen(p, r);
    const bit = r() < 0.5 ? 0 : 1;
    const c = lweEncrypt(p, key, bit, r);
    const d = lweDecrypt(p, key, c);
    if (d.bit !== bit) fail++;
    // residue minus message offset = accumulated noise
    let e = d.resid - (bit ? Math.floor(p.q / 2) : 0);
    e = mod(e + p.q / 2, p.q) - p.q / 2;
    sum2 += e * e;
    cnt++;
  }
  return { rate: fail / trials, sd: Math.sqrt(sum2 / cnt) };
}

/** Normal tail Q(x) via erfc approximation (Abramowitz-Stegun 7.1.26). */
export function qfun(x: number): number {
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
  const erfc = 1 - y;
  return x >= 0 ? erfc / 2 : 1 - erfc / 2;
}

/** Predicted failure rate: noise = sum of about m/2 rounded Gaussians, fail if |noise| > q/4. */
export function lweFailureFormula(p: LweParams): { sd: number; rate: number } {
  const v = p.sigma * p.sigma + 1 / 12; // rounding adds variance 1/12
  const sd = Math.sqrt((p.m / 2) * v);
  const rate = 2 * qfun(p.q / 4 / sd);
  return { sd, rate };
}

/* ---------- noiseless vs noisy key recovery by linear algebra ---------- */
/** Solve A x = b mod prime q for the first n rows, returns null if singular. */
export function solveMod(A: number[][], b: number[], q: number): number[] | null {
  const n = A[0].length;
  const M: number[][] = [];
  for (let j = 0; j < n; j++) M.push(A[j].slice().concat([b[j]]));
  const inv = (a: number): number => { let r = 1, base = mod(a, q), e = q - 2; while (e > 0) { if (e & 1) r = (r * base) % q; base = (base * base) % q; e >>= 1; } return r; };
  for (let c = 0; c < n; c++) {
    let p = -1;
    for (let r = c; r < n; r++) if (M[r][c] % q !== 0) { p = r; break; }
    if (p < 0) return null;
    const tmp = M[c]; M[c] = M[p]; M[p] = tmp;
    const iv = inv(M[c][c]);
    for (let k = c; k <= n; k++) M[c][k] = (M[c][k] * iv) % q;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = M[r][c];
      if (f === 0) continue;
      for (let k = c; k <= n; k++) M[r][k] = mod(M[r][k] - f * M[c][k], q);
    }
  }
  const x: number[] = [];
  for (let i = 0; i < n; i++) x.push(M[i][n]);
  return x;
}

/** Fraction of trials in which Gaussian elimination on the first n samples recovers s exactly. q must be prime. */
export function recoveryRate(n: number, q: number, sigma: number, trials: number, seed: number): number {
  const r = mulberry32(seed);
  let ok = 0, used = 0;
  for (let t = 0; t < trials; t++) {
    const s: number[] = [];
    for (let i = 0; i < n; i++) s.push(Math.floor(r() * q));
    const A: number[][] = [], b: number[] = [];
    for (let j = 0; j < n; j++) {
      const row: number[] = [];
      let dot = 0;
      for (let i = 0; i < n; i++) { const x = Math.floor(r() * q); row.push(x); dot += x * s[i]; }
      A.push(row);
      b.push(mod(dot + Math.round(sigma * gauss(r)), q));
    }
    const x = solveMod(A, b, q);
    if (x === null) continue; // singular: skip
    used++;
    let same = true;
    for (let i = 0; i < n; i++) if (x[i] !== s[i]) { same = false; break; }
    if (same) ok++;
  }
  return used === 0 ? 0 : ok / used;
}

/* ---------- SHA-256 (32-bit ops only) ---------- */
const K256 = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

export function sha256(bytes: number[]): number[] {
  const h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const msg = bytes.slice();
  const bitLen = bytes.length * 8;
  msg.push(0x80);
  while (msg.length % 64 !== 56) msg.push(0);
  const hi = Math.floor(bitLen / 4294967296), lo = bitLen >>> 0;
  msg.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255, (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
  const w = new Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < msg.length; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = ((msg[o + 4 * i] << 24) | (msg[o + 4 * i + 1] << 16) | (msg[o + 4 * i + 2] << 8) | msg[o + 4 * i + 3]) | 0;
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + K256[i] + w[i]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const mj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + mj) | 0;
      hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
    h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
  }
  const out: number[] = [];
  for (let i = 0; i < 8; i++) out.push((h[i] >>> 24) & 255, (h[i] >>> 16) & 255, (h[i] >>> 8) & 255, h[i] & 255);
  return out;
}

export const toHex = (b: number[]) => b.map((x) => (x < 16 ? "0" : "") + x.toString(16)).join("");
export const strBytes = (s: string) => { const o: number[] = []; for (let i = 0; i < s.length; i++) o.push(s.charCodeAt(i) & 255); return o; };

/* ---------- hash-based signature sizes ---------- */
export type WotsInfo = { w: number; len1: number; len2: number; len: number; sigBytes: number; hashesSign: number };

/** Winternitz parameters for an n-byte hash (n=32 gives 256-bit digests): len1 = ceil(8n/log2 w), len2 as in the WOTS+ papers. */
export function wotsParams(w: number, nBytes: number): WotsInfo {
  const lw = Math.log(w) / Math.log(2);
  const len1 = Math.ceil((8 * nBytes) / lw);
  const len2 = Math.floor(Math.log(len1 * (w - 1)) / Math.log(2) / lw) + 1;
  const len = len1 + len2;
  return { w, len1, len2, len, sigBytes: len * nBytes, hashesSign: Math.round((len * (w - 1)) / 2) };
}

export const lamportSigBytes = (nBytes: number) => 8 * nBytes * nBytes;
export const lamportPkBytes = (nBytes: number) => 16 * nBytes * nBytes;

/** Merkle tree of 2^h one-time keys: signature = OTS signature + h hashes; public key = one hash. */
export function merkleSigBytes(w: number, h: number, nBytes: number): number {
  return wotsParams(w, nBytes).sigBytes + h * nBytes;
}

/** Probability that a random message is forgeable after k Lamport signatures with the same key, d-bit digest. */
export function lamportForgeChance(k: number, d: number): number {
  return Math.pow(1 - Math.pow(2, -k), d);
}

/** Simulate: d-bit digests, k random signed messages, then is a fresh random message covered? */
export function lamportForgeSim(k: number, d: number, trials: number, seed: number): number {
  const r = mulberry32(seed);
  let ok = 0;
  for (let t = 0; t < trials; t++) {
    const known: boolean[][] = [];
    for (let i = 0; i < d; i++) known.push([false, false]);
    for (let j = 0; j < k; j++) for (let i = 0; i < d; i++) known[i][r() < 0.5 ? 0 : 1] = true;
    let cover = true;
    for (let i = 0; i < d; i++) if (!known[i][r() < 0.5 ? 0 : 1]) { cover = false; break; }
    if (cover) ok++;
  }
  return ok / trials;
}

/* ---------- size table (FIPS 203 Table 3, FIPS 204 size table, FIPS 205 Table 2; classical rows are raw sizes) ---------- */
export type SizeRow = { name: string; kind: "kem" | "sig" | "classical"; pk: number; ct: number; note: string };
export const SIZES: SizeRow[] = [
  { name: "X25519 (key exchange)", kind: "classical", pk: 32, ct: 32, note: "Broken by Shor's algorithm" },
  { name: "RSA-2048 (signature)", kind: "classical", pk: 256, ct: 256, note: "Broken by Shor's algorithm" },
  { name: "ECDSA P-256 (signature)", kind: "classical", pk: 64, ct: 64, note: "Broken by Shor's algorithm" },
  { name: "ML-KEM-512", kind: "kem", pk: 800, ct: 768, note: "Lattice, FIPS 203" },
  { name: "ML-KEM-768", kind: "kem", pk: 1184, ct: 1088, note: "Lattice, FIPS 203" },
  { name: "ML-KEM-1024", kind: "kem", pk: 1568, ct: 1568, note: "Lattice, FIPS 203" },
  { name: "ML-DSA-44", kind: "sig", pk: 1312, ct: 2420, note: "Lattice, FIPS 204" },
  { name: "ML-DSA-65", kind: "sig", pk: 1952, ct: 3309, note: "Lattice, FIPS 204" },
  { name: "ML-DSA-87", kind: "sig", pk: 2592, ct: 4627, note: "Lattice, FIPS 204" },
  { name: "SLH-DSA-128s", kind: "sig", pk: 32, ct: 7856, note: "Hash-based, FIPS 205" },
  { name: "SLH-DSA-128f", kind: "sig", pk: 32, ct: 17088, note: "Hash-based, FIPS 205" },
];
