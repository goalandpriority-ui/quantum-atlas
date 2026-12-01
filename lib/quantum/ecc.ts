// Stabilizer-code error-correction engine. Pauli errors are pairs of bit masks (x, z).
// For each code every one of the 4^n Pauli errors is decoded with a minimum-weight lookup table,
// and the number of failing errors of each weight is counted. Logical error rates then follow exactly.
import { mulberry32 } from "./sim";

export type Code = { id: string; name: string; n: number; k: number; d: number; gens: string[]; note: string };

export const CODES: Code[] = [
  { id: "rep3", name: "3-qubit repetition", n: 3, k: 1, d: 1, gens: ["ZZI", "IZZ"], note: "Corrects one bit flip. A phase flip on any qubit is invisible to it, so its distance against general Pauli errors is 1." },
  { id: "five", name: "5-qubit code", n: 5, k: 1, d: 3, gens: ["XZZXI", "IXZZX", "XIXZZ", "ZXIXZ"], note: "The smallest code that corrects any single-qubit error. It is a perfect code: every one-qubit error has its own syndrome and no syndrome is left over." },
  { id: "steane", name: "Steane 7-qubit code", n: 7, k: 1, d: 3, gens: ["IIIXXXX", "IXXIIXX", "XIXIXIX", "IIIZZZZ", "IZZIIZZ", "ZIZIZIZ"], note: "Built from the classical Hamming code twice, once for bit flips and once for phase flips." },
  { id: "shor", name: "Shor 9-qubit code", n: 9, k: 1, d: 3, gens: ["ZZIIIIIII", "IZZIIIIII", "IIIZZIIII", "IIIIZZIII", "IIIIIIZZI", "IIIIIIIZZ", "XXXXXXIII", "IIIXXXXXX"], note: "The first quantum code: a repetition code for bit flips nested inside a repetition code for phase flips." },
];
export const codeById = (id: string) => CODES.find((c) => c.id === id) ?? CODES[0];

export type P = { x: number; z: number };
const pop = (v: number) => { let c = 0; while (v) { v &= v - 1; c++; } return c; };
const par = (v: number) => pop(v) & 1;

// Qubit 0 is the leftmost character.
export function parse(s: string): P {
  let x = 0, z = 0;
  for (let i = 0; i < s.length; i++) { const b = 1 << i; if (s[i] === "X" || s[i] === "Y") x |= b; if (s[i] === "Z" || s[i] === "Y") z |= b; }
  return { x, z };
}
export function show(p: P, n: number): string {
  let s = "";
  for (let i = 0; i < n; i++) { const b = 1 << i; s += p.x & b ? (p.z & b ? "Y" : "X") : p.z & b ? "Z" : "I"; }
  return s;
}
export const weight = (p: P) => pop(p.x | p.z);

export function syndrome(code: Code, e: P): number {
  let s = 0;
  code.gens.forEach((g, i) => { const q = parse(g); if (par((e.x & q.z) ^ (e.z & q.x))) s |= 1 << i; });
  return s;
}

type Basis = { v: number; lead: number }[];
function makeBasis(code: Code): Basis {
  const n = code.n; const rows: number[] = [];
  for (const g of code.gens) { const q = parse(g); rows.push(q.x | (q.z << n)); }
  const basis: Basis = [];
  for (let r of rows) {
    for (const b of basis) if (r & (1 << b.lead)) r ^= b.v;
    if (r) { let lead = 0; while (!(r & (1 << lead))) lead++; for (const b of basis) if (b.v & (1 << lead)) b.v ^= r; basis.push({ v: r, lead }); }
  }
  return basis;
}
function inStab(basis: Basis, p: P, n: number): boolean {
  let r = p.x | (p.z << n);
  for (const b of basis) if (r & (1 << b.lead)) r ^= b.v;
  return r === 0;
}

export type Analysis = {
  code: Code; A: number[]; table: Map<number, P>; basis: Basis;
  decode: (e: P) => { syn: number; corr: P; residual: P; ok: boolean; kind: "stabilizer" | "logical" };
};

const cache = new Map<string, Analysis>();
export function analyze(code: Code): Analysis {
  const hit = cache.get(code.id); if (hit) return hit;
  const n = code.n, N = 1 << n;
  const table = new Map<number, P>(); const best = new Map<number, number>();
  for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) {
    const e = { x, z }, s = syndrome(code, e), w = weight(e);
    if (!best.has(s) || w < best.get(s)!) { best.set(s, w); table.set(s, e); }
  }
  const basis = makeBasis(code);
  const A = new Array(n + 1).fill(0);
  for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) {
    const e = { x, z }, c = table.get(syndrome(code, e))!;
    if (!inStab(basis, { x: x ^ c.x, z: z ^ c.z }, n)) A[weight(e)]++;
  }
  const decode = (e: P) => {
    const syn = syndrome(code, e), corr = table.get(syn)!;
    const residual = { x: e.x ^ corr.x, z: e.z ^ corr.z };
    const ok = inStab(basis, residual, n);
    return { syn, corr, residual, ok, kind: ok ? ("stabilizer" as const) : ("logical" as const) };
  };
  const res = { code, A, table, basis, decode };
  cache.set(code.id, res);
  return res;
}

// Depolarizing noise: each qubit independently suffers X, Y or Z with probability p/3 each.
export function logicalError(a: Analysis, p: number): number {
  const n = a.code.n; let s = 0;
  for (let w = 0; w <= n; w++) s += a.A[w] * Math.pow(p / 3, w) * Math.pow(1 - p, n - w);
  return s;
}
export function pseudoThreshold(a: Analysis): number {
  // Largest p in (0, 0.75] at which the code is better than an unencoded qubit (failure < p), found by scanning.
  let last = 0;
  for (let i = 1; i <= 7500; i++) { const p = i / 10000; if (logicalError(a, p) < p) last = p; else if (last > 0) break; }
  return last;
}
export function leadingCoeff(a: Analysis) { const w = a.A.findIndex((v, i) => i > 0 && v > 0); return { w, count: a.A[w] }; }

export function sampleError(n: number, p: number, rnd: () => number): P {
  let x = 0, z = 0;
  for (let i = 0; i < n; i++) if (rnd() < p) { const t = Math.floor(rnd() * 3); if (t !== 1) x |= 1 << i; if (t !== 0) z |= 1 << i; }
  return { x, z };
}
export function monteCarlo(a: Analysis, p: number, trials: number, seed: number) {
  const rnd = mulberry32(seed); let f = 0;
  for (let t = 0; t < trials; t++) if (!a.decode(sampleError(a.code.n, p, rnd)).ok) f++;
  return f / trials;
}

// ---------- repetition code with independent bit flips ----------
export function choose(n: number, k: number) { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); }
export function repLogical(d: number, p: number): number {
  let s = 0; for (let k = (d + 1) / 2; k <= d; k++) s += choose(d, k) * Math.pow(p, k) * Math.pow(1 - p, d - k); return s;
}
export function repSyndrome(bits: number[]): number[] { return bits.slice(0, -1).map((b, i) => b ^ bits[i + 1]); }
export function repDecode(bits: number[]): { word: number[]; vote: number } {
  const ones = bits.reduce((a, b) => a + b, 0); const vote = ones * 2 > bits.length ? 1 : 0;
  return { word: bits.map(() => vote), vote };
}
export function repMC(d: number, p: number, trials: number, seed: number) {
  const rnd = mulberry32(seed); let f = 0;
  for (let t = 0; t < trials; t++) { let flips = 0; for (let i = 0; i < d; i++) if (rnd() < p) flips++; if (flips * 2 > d) f++; }
  return f / trials;
}
