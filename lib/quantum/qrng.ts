// Random-number toolkit: biased and flawed sources, extractors, NIST SP 800-22 style tests, and the CHSH-based entropy bound.
import { mulberry32 } from "./sim";

export const h2 = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));
/** Min-entropy per bit of a source with P(1) = p. */
export const hmin = (p: number) => -Math.log2(Math.max(p, 1 - p));

// ------------------------------------------------------------------ sources

export type SourceKind = "ideal" | "biased" | "sticky" | "lcg";
export const SOURCE_LABEL: Record<SourceKind, string> = {
  ideal: "Seeded software generator (fair)",
  biased: "Biased coin (unbalanced beam splitter)",
  sticky: "Sticky source (bits tend to repeat)",
  lcg: "Low bit of a linear congruential generator",
};

/** Independent bits with P(1) = p. */
export function genBits(n: number, p: number, seed: number): Uint8Array {
  const rng = mulberry32(seed), out = new Uint8Array(n);
  for (let i = 0; i < n; i++) out[i] = rng() < p ? 1 : 0;
  return out;
}
/** Markov source: each bit repeats the previous with chance r, first bit fair. */
export function genSticky(n: number, r: number, seed: number): Uint8Array {
  const rng = mulberry32(seed), out = new Uint8Array(n);
  out[0] = rng() < 0.5 ? 1 : 0;
  for (let i = 1; i < n; i++) out[i] = rng() < r ? out[i - 1] : 1 - out[i - 1];
  return out;
}
/** Lowest bit of x -> 1664525 x + 1013904223 (mod 2^32). The lowest bit alternates. */
export function genLcgLow(n: number, seed: number): Uint8Array {
  let x = seed >>> 0;
  const out = new Uint8Array(n);
  for (let i = 0; i < n; i++) { x = (Math.imul(1664525, x) + 1013904223) >>> 0; out[i] = x & 1; }
  return out;
}
export function genSource(kind: SourceKind, n: number, param: number, seed: number): Uint8Array {
  if (kind === "ideal") return genBits(n, 0.5, seed);
  if (kind === "biased") return genBits(n, param, seed);
  if (kind === "sticky") return genSticky(n, param, seed);
  return genLcgLow(n, seed);
}

// ------------------------------------------------------------------ extractors

/** Von Neumann: pairs 01 -> 0, 10 -> 1, 00 and 11 discarded. Correct for independent bits of any fixed bias. */
export function vonNeumann(bits: Uint8Array): Uint8Array {
  const out: number[] = [];
  for (let i = 0; i + 1 < bits.length; i += 2) if (bits[i] !== bits[i + 1]) out.push(bits[i]);
  return Uint8Array.from(out);
}
/** Expected output bits per input bit: each pair gives a bit with chance 2p(1-p), and a pair uses two inputs. */
export const vnYield = (p: number) => p * (1 - p);

/** Output length of seeded hashing from the leftover hash lemma, m = k - 2 log2(1/eps) with k = n Hmin (Ma, Xu, Xu, Tan, Qi and Lo, arXiv 1207.1473, eq. 9). */
export function leftoverLength(n: number, hminPerBit: number, log2InvEps: number): number {
  return Math.max(0, Math.floor(n * hminPerBit - 2 * log2InvEps));
}
/** Toeplitz hashing over GF(2): output_i = XOR_j s[i - j + n - 1] x_j, with a seed of n + m - 1 random bits (the seed length given by Ma et al., arXiv 1207.1473). */
export function toeplitz(bits: Uint8Array, m: number, seed: number): Uint8Array {
  const n = bits.length, rng = mulberry32(seed), s = new Uint8Array(n + m - 1);
  for (let i = 0; i < s.length; i++) s[i] = rng() < 0.5 ? 1 : 0;
  const out = new Uint8Array(m);
  for (let i = 0; i < m; i++) { let acc = 0; for (let j = 0; j < n; j++) acc ^= s[i - j + n - 1] & bits[j]; out[i] = acc; }
  return out;
}

// ------------------------------------------------------------------ special functions

const lgamma = (x: number) => {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  // Lanczos-style series from Numerical Recipes, refined with a Stirling series for large x.
  if (x > 15) { const x2 = x * x; return (x - 0.5) * Math.log(x) - x + 0.5 * Math.log(2 * Math.PI) + 1 / (12 * x) - 1 / (360 * x * x2) + 1 / (1260 * x2 * x2 * x); }
  let y = x, tmp = x + 5.5; tmp -= (x + 0.5) * Math.log(tmp);
  let ser = 1.000000000190015;
  for (let j = 0; j < 6; j++) ser += c[j] / ++y;
  return -tmp + Math.log((2.5066282746310005 * ser) / x);
};
/** Regularised upper incomplete gamma Q(a, x). */
export function igamc(a: number, x: number): number {
  if (x <= 0) return 1;
  const gln = lgamma(a);
  if (x < a + 1) {
    let ap = a, sum = 1 / a, del = sum;
    for (let n = 0; n < 1000; n++) { ap += 1; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-16) break; }
    return 1 - sum * Math.exp(-x + a * Math.log(x) - gln);
  }
  let b = x + 1 - a, c = 1e300, d = 1 / b, hh = d;
  for (let i = 1; i < 1000; i++) {
    const an = -i * (i - a); b += 2;
    d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300;
    c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300;
    d = 1 / d; const del = d * c; hh *= del;
    if (Math.abs(del - 1) < 1e-16) break;
  }
  return Math.exp(-x + a * Math.log(x) - gln) * hh;
}
export const erfc = (x: number) => (x >= 0 ? igamc(0.5, x * x) : 2 - igamc(0.5, x * x));

// ------------------------------------------------------------------ statistical tests (NIST SP 800-22 style)

export type TestResult = { name: string; stat: number; p: number; pass: boolean; note?: string };
const ALPHA = 0.01;

export function monobit(bits: ArrayLike<number>): TestResult {
  const n = bits.length; let s = 0;
  for (let i = 0; i < n; i++) s += bits[i] ? 1 : -1;
  const sobs = Math.abs(s) / Math.sqrt(n), p = erfc(sobs / Math.SQRT2);
  return { name: "Frequency (monobit)", stat: sobs, p, pass: p >= ALPHA };
}
export function runsTest(bits: ArrayLike<number>): TestResult {
  const n = bits.length; let ones = 0;
  for (let i = 0; i < n; i++) ones += bits[i];
  const pi = ones / n, tau = 2 / Math.sqrt(n);
  if (Math.abs(pi - 0.5) >= tau) return { name: "Runs", stat: NaN, p: 0, pass: false, note: "Prerequisite frequency test failed, so the runs test gives p = 0." };
  let v = 1;
  for (let i = 0; i < n - 1; i++) if (bits[i] !== bits[i + 1]) v++;
  const p = erfc(Math.abs(v - 2 * n * pi * (1 - pi)) / (2 * Math.sqrt(2 * n) * pi * (1 - pi)));
  return { name: "Runs", stat: v, p, pass: p >= ALPHA };
}
export function blockFreq(bits: ArrayLike<number>, M: number): TestResult {
  const N = Math.floor(bits.length / M); let chi = 0;
  for (let b = 0; b < N; b++) { let s = 0; for (let i = 0; i < M; i++) s += bits[b * M + i]; chi += (s / M - 0.5) ** 2; }
  chi *= 4 * M;
  const p = igamc(N / 2, chi / 2);
  return { name: `Block frequency (M = ${M})`, stat: chi, p, pass: p >= ALPHA };
}
/** Block size follows SP 800-22 Rev 1a, section 2.2.7: M ≥ 20, M > 0.01 n and N = floor(n / M) < 100. */
export const blockSize = (n: number) => Math.max(20, Math.floor(n / 100) + 1);
export function runAllTests(bits: ArrayLike<number>): TestResult[] {
  return [monobit(bits), runsTest(bits), blockFreq(bits, blockSize(bits.length))];
}
export const bitsFromString = (s: string) => Uint8Array.from(s.split("").map(Number));

// ------------------------------------------------------------------ Bell-certified entropy

/** Min-entropy per run certified by a CHSH value S, 1 - log2(1 + sqrt(2 - S^2/4)): eq. 6 of Pironio et al., Nature 464, 1021 (2010). */
export function certifiedMinEntropy(S: number): number {
  if (S <= 2) return 0;
  const s = Math.min(S, 2 * Math.SQRT2);
  return 1 - Math.log2(1 + Math.sqrt(Math.max(0, 2 - (s * s) / 4)));
}
/** CHSH value of a Werner source with visibility v. */
export const wernerS = (v: number) => 2 * Math.SQRT2 * v;

// ------------------------------------------------------------------ pass rates

export function passRate(kind: SourceKind, n: number, param: number, reps: number, seed: number) {
  const names: string[] = []; const pass: number[] = [];
  for (let r = 0; r < reps; r++) {
    const res = runAllTests(genSource(kind, n, param, seed + r * 104729));
    res.forEach((t, i) => { names[i] = t.name; pass[i] = (pass[i] ?? 0) + (t.pass ? 1 : 0); });
  }
  return { names, rates: pass.map((x) => x / reps) };
}
