// Exact maths for Shor's algorithm on small numbers.
// The quantum step (order finding) is computed analytically: no random approximation is used.
import { mulberry32 } from "./sim";

export const MAX_N = 143;

export const gcd = (a: number, b: number): number => { while (b) { [a, b] = [b, a % b]; } return Math.abs(a); };
export function modPow(b: number, e: number, m: number): number {
  let r = 1; b %= m;
  while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e = Math.floor(e / 2); }
  return r;
}
export function orderOf(a: number, N: number): number {
  if (gcd(a, N) !== 1) return 0;
  let x = a % N;
  for (let r = 1; r <= N; r++) { if (x === 1) return r; x = (x * a) % N; }
  return 0;
}
export function smallestFactor(n: number): number { for (let p = 2; p * p <= n; p++) if (n % p === 0) return p; return n; }
export function isPrime(n: number) { return n > 1 && smallestFactor(n) === n; }
export function isPrimePower(n: number) {
  const p = smallestFactor(n); if (p === n) return true;
  let m = n; while (m % p === 0) m /= p; return m === 1;
}
export const validN = (n: number) => Number.isInteger(n) && n >= 15 && n <= MAX_N && n % 2 === 1 && !isPrimePower(n);
export const SEMIPRIMES = Array.from({ length: MAX_N - 14 }, (_, i) => i + 15).filter(validN);

// ---------- classical reduction ----------

export type Reduction = {
  a: number; N: number; g: number; r: number;
  status: "lucky" | "odd" | "trivial" | "ok";
  half?: number; // a^(r/2) mod N
  f1?: number; f2?: number;
  reason: string;
};

export function reduce(a: number, N: number, rOverride?: number): Reduction {
  const g = gcd(a, N);
  if (g > 1 && g < N) return { a, N, g, r: 0, status: "lucky", f1: g, f2: N / g, reason: `gcd(${a}, ${N}) = ${g} is already a factor, with no quantum computer needed.` };
  const r = rOverride ?? orderOf(a, N);
  if (r % 2 === 1) return { a, N, g, r, status: "odd", reason: `The period r = ${r} is odd, so a^(r/2) does not make sense. Try another a.` };
  const half = modPow(a, r / 2, N);
  if (half === N - 1) return { a, N, g, r, half, status: "trivial", reason: `a^(r/2) = ${half} ≡ −1 (mod ${N}), so both gcds are trivial. Try another a.` };
  const f1 = gcd(half - 1, N), f2 = gcd(half + 1, N);
  return { a, N, g, r, half, status: "ok", f1, f2, reason: `a^(r/2) = ${half}. gcd(${half} − 1, ${N}) = ${f1} and gcd(${half} + 1, ${N}) = ${f2}.` };
}

export function allBases(N: number) {
  const out: Reduction[] = [];
  for (let a = 2; a < N; a++) out.push(reduce(a, N));
  return out;
}
export function baseSummary(N: number) {
  const all = allBases(N);
  const coprime = all.filter((x) => x.status !== "lucky");
  const good = coprime.filter((x) => x.status === "ok").length;
  return { total: all.length, lucky: all.length - coprime.length, coprime: coprime.length, good, odd: coprime.filter((x) => x.status === "odd").length, trivial: coprime.filter((x) => x.status === "trivial").length };
}

export function powers(a: number, N: number, count: number): number[] {
  const out: number[] = []; let x = 1;
  for (let i = 0; i < count; i++) { out.push(x); x = (x * a) % N; }
  return out;
}

// ---------- quantum period finding (exact distribution) ----------

export function countingQubits(N: number, extra = 0): number {
  let t = 1; while ((1 << t) < N * N) t++;
  return t + extra;
}

export type Dist = { Q: number; t: number; r: number; P: Float64Array };

// After measuring the work register, the counting register holds a uniform superposition over x = x0 + k r < Q.
// The QFT output distribution, averaged over the (random) x0, is
//   P(y) = (1/Q^2) * sum_{x0=0}^{r-1} | sum_{k=0}^{M(x0)-1} exp(2 pi i y r k / Q) |^2.
export function periodDist(a: number, N: number, t: number): Dist {
  const Q = 1 << t;
  const r = orderOf(a, N);
  const P = new Float64Array(Q);
  if (r === 0) return { Q, t, r, P };
  const base = Math.floor(Q / r), rem = Q % r;
  const fm = (M: number, th: number) => {
    const s = Math.sin(th / 2);
    if (Math.abs(s) < 1e-9) return M * M;
    const u = Math.sin((M * th) / 2) / s;
    return u * u;
  };
  for (let y = 0; y < Q; y++) {
    const th = (2 * Math.PI * ((y * r) % Q)) / Q;
    const hi = rem > 0 ? rem * fm(base + 1, th) : 0;
    const lo = (r - rem) * fm(base, th);
    P[y] = (hi + lo) / (Q * Q);
  }
  return { Q, t, r, P };
}

// ---------- continued fractions ----------

export type Convergent = { k: number; num: number; den: number };
export function convergents(y: number, Q: number, maxDen: number): Convergent[] {
  const out: Convergent[] = [];
  let a = y, b = Q;
  let h1 = 1, h0 = 0, k1 = 0, k0 = 1; // h_{-1}=1, h_{-2}=0; k_{-1}=0, k_{-2}=1
  let i = 0;
  while (b !== 0 && i < 40) {
    const q = Math.floor(a / b);
    const h = q * h1 + h0, k = q * k1 + k0;
    if (k > maxDen) break;
    out.push({ k: i, num: h, den: k });
    h0 = h1; h1 = h; k0 = k1; k1 = k;
    [a, b] = [b, a - q * b];
    i++;
  }
  return out;
}

export type Post = {
  y: number; Q: number; conv: Convergent[];
  rFound: number; // 0 when no period was recovered
  tried: { den: number; mult: number; value: number }[];
  red?: Reduction;
};

// Standard post-processing: y = 0 carries no information; for each convergent denominator d, test d, 2d, ..., 8d.
export function postProcess(y: number, Q: number, a: number, N: number): Post {
  const conv = y === 0 ? [] : convergents(y, Q, N);
  const tried: Post["tried"] = [];
  let rFound = 0;
  for (const c of [...conv].reverse()) {
    if (c.den < 1) continue;
    for (let m = 1; m <= 8 && c.den * m <= N; m++) {
      const cand = c.den * m;
      const value = modPow(a, cand, N);
      tried.push({ den: c.den, mult: m, value });
      if (value === 1) { rFound = cand; break; }
    }
    if (rFound) break;
  }
  return { y, Q, conv, rFound, tried, red: rFound ? reduce(a, N, rFound) : undefined };
}

export function outcomeStats(a: number, N: number, t: number) {
  const d = periodDist(a, N, t);
  let pPeriod = 0, pFactor = 0;
  for (let y = 0; y < d.Q; y++) {
    if (d.P[y] < 1e-12) continue;
    const p = postProcess(y, d.Q, a, N);
    if (p.rFound === d.r) { pPeriod += d.P[y]; if (p.red && p.red.status === "ok") pFactor += d.P[y]; }
  }
  return { dist: d, pPeriod, pFactor };
}

export function sampleY(d: Dist, seed: number): number {
  const rnd = mulberry32(seed)();
  let acc = 0;
  for (let y = 0; y < d.Q; y++) { acc += d.P[y]; if (rnd < acc) return y; }
  return d.Q - 1;
}

export function peaks(d: Dist, count = 8): { y: number; p: number }[] {
  const arr: { y: number; p: number }[] = [];
  for (let y = 0; y < d.Q; y++) if (d.P[y] > 0) arr.push({ y, p: d.P[y] });
  return arr.sort((x, z) => z.p - x.p).slice(0, count).sort((x, z) => x.y - z.y);
}

// ---------- toy RSA ----------

export function egcd(a: number, b: number): [number, number, number] {
  if (b === 0) return [a, 1, 0];
  const [g, x, y] = egcd(b, a % b);
  return [g, y, x - Math.floor(a / b) * y];
}
export function modInv(e: number, m: number): number { const [g, x] = egcd(e, m); return g === 1 ? ((x % m) + m) % m : 0; }
export function toyRsa(p: number, q: number, e: number) {
  const N = p * q, phi = (p - 1) * (q - 1);
  const d = modInv(e, phi);
  return { N, phi, e, d };
}

export function bitsOf(n: number) { return Math.ceil(Math.log2(n + 1)); }
