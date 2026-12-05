// Hamiltonian simulation by product formulas (Trotter-Suzuki) on small spin chains.
// Exact dense-matrix simulation for up to 4 qubits. Qubit 0 is the most significant bit of the basis index.

export type Mat = { d: number; re: Float64Array; im: Float64Array };

export const zeros = (d: number): Mat => ({ d, re: new Float64Array(d * d), im: new Float64Array(d * d) });
export const identity = (d: number): Mat => { const m = zeros(d); for (let i = 0; i < d; i++) m.re[i * d + i] = 1; return m; };
export const copy = (a: Mat): Mat => ({ d: a.d, re: Float64Array.from(a.re), im: Float64Array.from(a.im) });

export function mul(a: Mat, b: Mat): Mat {
  const d = a.d, c = zeros(d);
  for (let i = 0; i < d; i++) for (let k = 0; k < d; k++) {
    const ar = a.re[i * d + k], ai = a.im[i * d + k];
    if (ar === 0 && ai === 0) continue;
    for (let j = 0; j < d; j++) {
      const br = b.re[k * d + j], bi = b.im[k * d + j];
      c.re[i * d + j] += ar * br - ai * bi;
      c.im[i * d + j] += ar * bi + ai * br;
    }
  }
  return c;
}
export function add(a: Mat, b: Mat, s = 1): Mat { const c = copy(a); for (let i = 0; i < c.re.length; i++) { c.re[i] += s * b.re[i]; c.im[i] += s * b.im[i]; } return c; }
export function scale(a: Mat, sr: number, si = 0): Mat {
  const c = zeros(a.d);
  for (let i = 0; i < c.re.length; i++) { c.re[i] = a.re[i] * sr - a.im[i] * si; c.im[i] = a.re[i] * si + a.im[i] * sr; }
  return c;
}
export function dagger(a: Mat): Mat { const d = a.d, c = zeros(d); for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) { c.re[j * d + i] = a.re[i * d + j]; c.im[j * d + i] = -a.im[i * d + j]; } return c; }
export const frob = (a: Mat) => Math.sqrt(a.re.reduce((s, x, i) => s + x * x + a.im[i] * a.im[i], 0));

/** Matrix exponential by scaling and squaring with a Taylor series. */
export function expm(a: Mat): Mat {
  const d = a.d;
  const nrm = Math.max(frob(a), 1e-300);
  const sq = Math.max(0, Math.ceil(Math.log2(nrm)) + 2);
  const x = scale(a, 1 / 2 ** sq);
  let term = identity(d), sum = identity(d);
  for (let k = 1; k <= 22; k++) { term = scale(mul(term, x), 1 / k); sum = add(sum, term); }
  for (let i = 0; i < sq; i++) sum = mul(sum, sum);
  return sum;
}

/** Matrix power by repeated squaring. */
export function mpow(a: Mat, n: number): Mat {
  let r = identity(a.d), b = a;
  while (n > 0) { if (n & 1) r = mul(r, b); b = mul(b, b); n >>= 1; }
  return r;
}

/** Largest singular value of (a - b) by power iteration on its Gram matrix. Deterministic start. */
export function opDiff(a: Mat, b: Mat): number {
  const m = add(a, b, -1), g = mul(dagger(m), m), d = g.d;
  let vr = Array.from({ length: d }, (_, i) => 1 + 0.37 * Math.sin(i + 1)), vi = new Array(d).fill(0);
  let lam = 0;
  for (let it = 0; it < 200; it++) {
    const wr = new Array(d).fill(0), wi = new Array(d).fill(0);
    for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) { wr[i] += g.re[i * d + j] * vr[j] - g.im[i * d + j] * vi[j]; wi[i] += g.re[i * d + j] * vi[j] + g.im[i * d + j] * vr[j]; }
    const n = Math.sqrt(wr.reduce((s, x, i) => s + x * x + wi[i] * wi[i], 0));
    if (n < 1e-300) return 0;
    lam = n;
    vr = wr.map((x) => x / n); vi = wi.map((x) => x / n);
  }
  return Math.sqrt(lam);
}

// ---------------------------------------------------------------- Pauli algebra

const P2 = {
  I: { re: [1, 0, 0, 1], im: [0, 0, 0, 0] },
  X: { re: [0, 1, 1, 0], im: [0, 0, 0, 0] },
  Y: { re: [0, 0, 0, 0], im: [0, -1, 1, 0] },
  Z: { re: [1, 0, 0, -1], im: [0, 0, 0, 0] },
};
export type P = "I" | "X" | "Y" | "Z";

/** Kronecker product of single-qubit Paulis, qubit 0 leftmost, times a real coefficient. */
export function pauliString(ops: P[], coef = 1): Mat {
  let re = [coef], im = [0], d = 1;
  for (const o of ops) {
    const p = P2[o], nd = d * 2;
    const nre = new Array(nd * nd).fill(0), nim = new Array(nd * nd).fill(0);
    for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
      const ar = re[i * d + j], ai = im[i * d + j], br = p.re[a * 2 + b], bi = p.im[a * 2 + b];
      const row = i * 2 + a, col = j * 2 + b;
      nre[row * nd + col] = ar * br - ai * bi; nim[row * nd + col] = ar * bi + ai * br;
    }
    re = nre; im = nim; d = nd;
  }
  return { d, re: Float64Array.from(re), im: Float64Array.from(im) };
}

const site = (n: number, ops: Record<number, P>): P[] => Array.from({ length: n }, (_, q) => ops[q] ?? "I");
const sumMats = (n: number, ms: Mat[]) => ms.reduce((s, m) => add(s, m), zeros(1 << n));

export type ModelId = "tfim" | "heisenberg" | "xxz";
export type Model = { id: ModelId; label: string; groups: { name: string; h: Mat }[]; note: string };

/** Open chain with n sites. Each group is a sum of mutually commuting terms. */
export function buildModel(id: ModelId, n: number, p: { J?: number; h?: number; delta?: number } = {}): Model {
  const J = p.J ?? 1, h = p.h ?? 1, delta = p.delta ?? 1;
  const bonds = Array.from({ length: n - 1 }, (_, i) => i);
  if (id === "tfim") {
    const zz = sumMats(n, bonds.map((i) => pauliString(site(n, { [i]: "Z", [i + 1]: "Z" }), -J)));
    const x = sumMats(n, Array.from({ length: n }, (_, i) => pauliString(site(n, { [i]: "X" }), -h)));
    return { id, label: "Transverse-field Ising chain", groups: [{ name: "ZZ couplings", h: zz }, { name: "X field", h: x }], note: "H = −J Σ Z_i Z_{i+1} − h Σ X_i. The two groups do not commute, so the product formula has an error." };
  }
  const mk = (a: P, c: number) => sumMats(n, bonds.map((i) => pauliString(site(n, { [i]: a, [i + 1]: a }), c)));
  if (id === "heisenberg") {
    return { id, label: "Heisenberg chain", groups: [{ name: "XX", h: mk("X", J) }, { name: "YY", h: mk("Y", J) }, { name: "ZZ", h: mk("Z", J) }], note: "H = J Σ (X_i X_{i+1} + Y_i Y_{i+1} + Z_i Z_{i+1}). Three groups; each pair fails to commute." };
  }
  return { id, label: "XXZ chain", groups: [{ name: "XX", h: mk("X", J) }, { name: "YY", h: mk("Y", J) }, { name: "ZZ", h: mk("Z", J * delta) }], note: "Like Heisenberg, with the ZZ term scaled by an anisotropy Δ. At Δ = 0 the model is the XY chain." };
}

export const totalH = (m: Model) => m.groups.reduce((s, g) => add(s, g.h), zeros(m.groups[0].h.d));
export const exactU = (m: Model, t: number) => expm(scale(totalH(m), 0, -t));

// ---------------------------------------------------------------- product formulas

const stepFactor = (g: Mat, tau: number) => expm(scale(g, 0, -tau));

function s1(m: Model, tau: number): Mat {
  let u = identity(m.groups[0].h.d);
  for (const g of m.groups) u = mul(stepFactor(g.h, tau), u);
  return u;
}

function s2(m: Model, tau: number): Mat {
  const k = m.groups.length;
  let u = identity(m.groups[0].h.d);
  for (let i = 0; i < k; i++) u = mul(stepFactor(m.groups[i].h, tau / 2), u);
  for (let i = k - 1; i >= 0; i--) u = mul(stepFactor(m.groups[i].h, tau / 2), u);
  return u;
}

const P4 = 1 / (4 - Math.cbrt(4));

function s4(m: Model, tau: number): Mat {
  const a = s2(m, P4 * tau), b = s2(m, (1 - 4 * P4) * tau);
  const aa = mul(a, a);
  return mul(aa, mul(b, aa));
}

export type Order = 1 | 2 | 4;
export const stepOf = (m: Model, tau: number, order: Order) => (order === 1 ? s1(m, tau) : order === 2 ? s2(m, tau) : s4(m, tau));

/** U_r = (S(t/r))^r */
export function trotterU(m: Model, t: number, r: number, order: Order): Mat {
  return mpow(stepOf(m, t / r, order), r);
}

/** Operator-norm error of the product formula against exact evolution. */
export function opError(m: Model, t: number, r: number, order: Order, exact?: Mat): number {
  return opDiff(exact ?? exactU(m, t), trotterU(m, t, r, order));
}

// ---------------------------------------------------------------- states and observables

export type StateId = "zeros" | "neel" | "plus";
export function initialState(n: number, id: StateId): { re: number[]; im: number[] } {
  const d = 1 << n, re = new Array(d).fill(0), im = new Array(d).fill(0);
  if (id === "zeros") re[0] = 1;
  else if (id === "neel") { let idx = 0; for (let q = 0; q < n; q++) idx = idx * 2 + (q % 2); re[idx] = 1; }
  else for (let i = 0; i < d; i++) re[i] = 1 / Math.sqrt(d);
  return { re, im };
}

export function applyU(u: Mat, v: { re: number[]; im: number[] }) {
  const d = u.d, re = new Array(d).fill(0), im = new Array(d).fill(0);
  for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) { re[i] += u.re[i * d + j] * v.re[j] - u.im[i * d + j] * v.im[j]; im[i] += u.re[i * d + j] * v.im[j] + u.im[i * d + j] * v.re[j]; }
  return { re, im };
}

export const fidelity = (a: { re: number[]; im: number[] }, b: { re: number[]; im: number[] }) => {
  let re = 0, im = 0;
  for (let i = 0; i < a.re.length; i++) { re += a.re[i] * b.re[i] + a.im[i] * b.im[i]; im += a.re[i] * b.im[i] - a.im[i] * b.re[i]; }
  return re * re + im * im;
};

/** Expectation of Z on qubit q (qubit 0 most significant). */
export function zExpect(v: { re: number[]; im: number[] }, n: number, q: number) {
  let s = 0;
  for (let i = 0; i < v.re.length; i++) { const bit = (i >> (n - 1 - q)) & 1; s += (bit ? -1 : 1) * (v.re[i] ** 2 + v.im[i] ** 2); }
  return s;
}

/** <Z_q>(t) for exact and Trotter evolution at the given times. */
export function zTrace(m: Model, n: number, q: number, state: StateId, tMax: number, points: number, r: number, order: Order) {
  const v0 = initialState(n, state);
  const times: number[] = [], ex: number[] = [], tr: number[] = [];
  const stepU = stepOf(m, tMax / points / r, order);
  const stepE = expm(scale(totalH(m), 0, -(tMax / points)));
  const blockU = mpow(stepU, r);
  let ve = v0, vt = v0;
  times.push(0); ex.push(zExpect(v0, n, q)); tr.push(zExpect(v0, n, q));
  for (let k = 1; k <= points; k++) {
    ve = applyU(stepE, ve); vt = applyU(blockU, vt);
    times.push((tMax * k) / points); ex.push(zExpect(ve, n, q)); tr.push(zExpect(vt, n, q));
  }
  return { times, exact: ex, trotter: tr };
}

// ---------------------------------------------------------------- commutators and scaling

export const commutator = (a: Mat, b: Mat) => add(mul(a, b), mul(b, a), -1);
/** Operator norm of a matrix, by power iteration. */
export const opNorm = (a: Mat) => opDiff(a, zeros(a.d));

/** Error against step count r, for r in the given list. */
export function errorCurve(m: Model, t: number, rs: number[], order: Order) {
  const ex = exactU(m, t);
  return rs.map((r) => opError(m, t, r, order, ex));
}

/** Least-squares slope of log(err) against log(r), skipping values at the numerical floor. */
export function slope(rs: number[], errs: number[], floor = 1e-11): number {
  const pts = rs.map((r, i) => [Math.log(r), Math.log(errs[i])]).filter((_, i) => errs[i] > floor);
  if (pts.length < 2) return NaN;
  const n = pts.length, mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
  const num = pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0), den = pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0);
  return num / den;
}

/** Smallest r with error at most eps, by doubling then bisection. Returns null above rMax. */
export function stepsForError(m: Model, t: number, eps: number, order: Order, rMax = 4096): number | null {
  const ex = exactU(m, t);
  const ok = (r: number) => opError(m, t, r, order, ex) <= eps;
  let hi = 1;
  while (!ok(hi)) { hi *= 2; if (hi > rMax) return null; }
  let lo = Math.floor(hi / 2) || 0;
  if (hi === 1) return 1;
  while (hi - lo > 1) { const mid = Math.floor((lo + hi) / 2); if (ok(mid)) hi = mid; else lo = mid; }
  return hi;
}

// ---------------------------------------------------------------- gate counts (transverse-field Ising chain)

/** Layers after merging neighbouring layers of the same kind. A = ZZ layer, B = X layer. */
export function layers(r: number, order: Order) {
  if (order === 1) return { a: r, b: r };
  if (order === 2) return { a: r + 1, b: r };
  return { a: 5 * r + 1, b: 5 * r };
}

/** Each ZZ rotation = 2 CNOT + 1 Rz; each X rotation = 1 Rx. */
export function gateCountTFIM(n: number, r: number, order: Order) {
  const { a, b } = layers(r, order);
  const cnot = a * 2 * (n - 1);
  const rot = a * (n - 1) + b * n;
  return { cnot, rot, total: cnot + rot, layersA: a, layersB: b };
}
