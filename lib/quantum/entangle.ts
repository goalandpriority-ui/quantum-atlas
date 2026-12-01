// Exact two- and three-qubit entanglement maths for the Entanglement Lab.
// Convention: qubit A is the LEFT bit. Basis order |00>, |01>, |10>, |11> (index = 2*A + B).
import { mulberry32 } from "./sim";

type Cx = [number, number];
export type Rho = { re: number[]; im: number[] }; // 4x4 row-major

const cmul = (a: Cx, b: Cx): Cx => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cadd = (a: Cx, b: Cx): Cx => [a[0] + b[0], a[1] + b[1]];
const csub = (a: Cx, b: Cx): Cx => [a[0] - b[0], a[1] - b[1]];
const cdiv = (a: Cx, b: Cx): Cx => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};

const zero = (): Rho => ({ re: new Array(16).fill(0), im: new Array(16).fill(0) });
const R = Math.SQRT1_2;

export function pure(psi: Cx[]): Rho {
  const r = zero();
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const v = cmul(psi[i], [psi[j][0], -psi[j][1]]);
    r.re[i * 4 + j] = v[0]; r.im[i * 4 + j] = v[1];
  }
  return r;
}
export function mix(parts: { w: number; r: Rho }[]): Rho {
  const o = zero();
  for (const { w, r } of parts) for (let k = 0; k < 16; k++) { o.re[k] += w * r.re[k]; o.im[k] += w * r.im[k]; }
  return o;
}
const ident = (): Rho => { const r = zero(); for (let i = 0; i < 4; i++) r.re[i * 5] = 0.25; return r; };

export type BaseId = "phi+" | "phi-" | "psi+" | "psi-" | "partial" | "product" | "classical";

export const BASES: { id: BaseId; name: string; note: string }[] = [
  { id: "phi+", name: "Bell state Φ+ = (|00⟩ + |11⟩)/√2", note: "Z results always match." },
  { id: "phi-", name: "Bell state Φ− = (|00⟩ − |11⟩)/√2", note: "Same Z results as Φ+, different phase." },
  { id: "psi+", name: "Bell state Ψ+ = (|01⟩ + |10⟩)/√2", note: "Z results always differ." },
  { id: "psi-", name: "Singlet Ψ− = (|01⟩ − |10⟩)/√2", note: "Opposite results in every basis." },
  { id: "partial", name: "Partly entangled: cos α|00⟩ + sin α|11⟩", note: "Use the α slider." },
  { id: "product", name: "Product state |+⟩|+⟩ (not entangled)", note: "Each qubit has its own state." },
  { id: "classical", name: "Classical mix: ½|00⟩⟨00| + ½|11⟩⟨11|", note: "Matches in Z, but nothing quantum links them." },
];

export function baseState(id: BaseId, alpha = Math.PI / 6): Rho {
  const c = (x: number): Cx => [x, 0];
  switch (id) {
    case "phi+": return pure([c(R), c(0), c(0), c(R)]);
    case "phi-": return pure([c(R), c(0), c(0), c(-R)]);
    case "psi+": return pure([c(0), c(R), c(R), c(0)]);
    case "psi-": return pure([c(0), c(R), c(-R), c(0)]);
    case "partial": return pure([c(Math.cos(alpha)), c(0), c(0), c(Math.sin(alpha))]);
    case "product": return pure([c(0.5), c(0.5), c(0.5), c(0.5)]);
    case "classical": {
      const a = pure([c(1), c(0), c(0), c(0)]), b = pure([c(0), c(0), c(0), c(1)]);
      return mix([{ w: 0.5, r: a }, { w: 0.5, r: b }]);
    }
  }
}

// depolarising noise: rho -> v rho + (1 - v) I/4  (v = "visibility")
export const depolarise = (r: Rho, v: number): Rho => mix([{ w: v, r }, { w: 1 - v, r: ident() }]);

// dephasing on qubit A with coherence factor g: rho -> (1+g)/2 rho + (1-g)/2 Z_A rho Z_A
export function dephaseA(r: Rho, g: number): Rho {
  const z = r2(r);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const si = i < 2 ? 1 : -1, sj = j < 2 ? 1 : -1;
    z.re[i * 4 + j] = si * sj * r.re[i * 4 + j];
    z.im[i * 4 + j] = si * sj * r.im[i * 4 + j];
  }
  return mix([{ w: (1 + g) / 2, r }, { w: (1 - g) / 2, r: z }]);
}
const r2 = (r: Rho): Rho => ({ re: [...r.re], im: [...r.im] });

// ---------- observables ----------

// single-qubit measurement operator in the X-Z plane: M(a) = cos a Z + sin a X
const m2 = (a: number): number[] => [Math.cos(a), Math.sin(a), Math.sin(a), -Math.cos(a)]; // 2x2 real
const I2 = [1, 0, 0, 1];
const kron = (a: number[], b: number[]): number[] => {
  const o = new Array(16).fill(0);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) for (let l = 0; l < 2; l++)
    o[(i * 2 + k) * 4 + (j * 2 + l)] = a[i * 2 + j] * b[k * 2 + l];
  return o;
};
const trReal = (r: Rho, o: number[]) => { let t = 0; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) t += r.re[i * 4 + j] * o[j * 4 + i]; return t; };

export const corr = (r: Rho, a: number, b: number) => trReal(r, kron(m2(a), m2(b)));
export const margA = (r: Rho, a: number) => trReal(r, kron(m2(a), I2));
export const margB = (r: Rho, b: number) => trReal(r, kron(I2, m2(b)));

// joint probabilities of outcomes (+,+), (+,-), (-,+), (-,-)
export function joint(r: Rho, a: number, b: number): [number, number, number, number] {
  const e = corr(r, a, b), ma = margA(r, a), mb = margB(r, b);
  return [(1 + ma + mb + e) / 4, (1 + ma - mb - e) / 4, (1 - ma + mb - e) / 4, (1 - ma - mb + e) / 4];
}

export function runRounds(r: Rho, a: number, b: number, n: number, seed: number) {
  const p = joint(r, a, b);
  const rnd = mulberry32(seed);
  const c = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) {
    const u = rnd();
    const k = u < p[0] ? 0 : u < p[0] + p[1] ? 1 : u < p[0] + p[1] + p[2] ? 2 : 3;
    c[k]++;
  }
  return { counts: c, p };
}

export const chsh = (r: Rho, a: number, a2: number, b: number, b2: number) =>
  corr(r, a, b) + corr(r, a, b2) + corr(r, a2, b) - corr(r, a2, b2);

// ---------- correlation matrix, Horodecki bound ----------

const pauli: Cx[][] = [
  [[0, 0], [1, 0], [1, 0], [0, 0]], // X
  [[0, 0], [0, -1], [0, 1], [0, 0]], // Y
  [[1, 0], [0, 0], [0, 0], [-1, 0]], // Z
];
export function corrMatrix(r: Rho): number[][] {
  const T: number[][] = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    // O = sigma_i (x) sigma_j (complex 4x4)
    let t = 0;
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) for (let d = 0; d < 2; d++) {
      const o = cmul(pauli[i][a * 2 + b], pauli[j][c * 2 + d]); // O[(a,c),(b,d)]
      const row = a * 2 + c, col = b * 2 + d;
      // Tr(rho O) = sum rho[col,row] * O[row,col]
      const rr: Cx = [r.re[col * 4 + row], r.im[col * 4 + row]];
      t += cmul(rr, o)[0];
    }
    T[i][j] = t;
  }
  return T;
}

function eigSym3(A: number[][]): number[] {
  const a = A.map((r) => [...r]);
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) off += a[i][j] * a[i][j];
    if (off < 1e-24) break;
    for (let p = 0; p < 2; p++) for (let q = p + 1; q < 3; q++) {
      if (Math.abs(a[p][q]) < 1e-30) continue;
      const th = (a[q][q] - a[p][p]) / (2 * a[p][q]);
      const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1));
      const c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < 3; k++) { const kp = a[k][p], kq = a[k][q]; a[k][p] = c * kp - s * kq; a[k][q] = s * kp + c * kq; }
      for (let k = 0; k < 3; k++) { const pk = a[p][k], qk = a[q][k]; a[p][k] = c * pk - s * qk; a[q][k] = s * pk + c * qk; }
    }
  }
  return [a[0][0], a[1][1], a[2][2]].sort((x, y) => y - x);
}

// Horodecki: the largest CHSH value any measurements can give is 2 sqrt(u1 + u2),
// where u1 >= u2 are the two largest eigenvalues of T^T T.
export function maxChsh(r: Rho): number {
  const T = corrMatrix(r);
  const M: number[][] = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) M[i][j] += T[k][i] * T[k][j];
  const u = eigSym3(M).map((x) => Math.max(0, x));
  return 2 * Math.sqrt(u[0] + u[1]);
}

// Best measurement angles in the X-Z plane (Alice a, a2; Bob b, b2) by grid search plus local refinement.
export function bestAngles(r: Rho): { a: number; a2: number; b: number; b2: number; S: number } {
  let best = { a: 0, a2: Math.PI / 2, b: Math.PI / 4, b2: -Math.PI / 4, S: -9 };
  const G = 72;
  const ang = (i: number) => (i / G) * 2 * Math.PI;
  for (let i = 0; i < G / 2; i++) for (let j = 0; j < G; j++) for (let k = 0; k < G; k++) {
    const a = ang(i), a2 = a + Math.PI / 2, b = ang(j), b2 = ang(k);
    const S = chsh(r, a, a2, b, b2);
    if (S > best.S) best = { a, a2, b, b2, S };
  }
  // refine all four angles
  let step = 0.03;
  for (let it = 0; it < 40; it++) {
    let improved = false;
    for (const key of ["a", "a2", "b", "b2"] as const) for (const d of [step, -step]) {
      const t = { ...best, [key]: best[key] + d };
      const S = chsh(r, t.a, t.a2, t.b, t.b2);
      if (S > best.S + 1e-12) { best = { ...t, S }; improved = true; }
    }
    if (!improved) step /= 2;
  }
  return best;
}

// ---------- concurrence (Wootters) ----------

type CM = Cx[][];
const cm = (): CM => Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => [0, 0] as Cx));
const toCM = (r: Rho): CM => { const m = cm(); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) m[i][j] = [r.re[i * 4 + j], r.im[i * 4 + j]]; return m; };
const mmul = (a: CM, b: CM): CM => { const o = cm(); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s: Cx = [0, 0]; for (let k = 0; k < 4; k++) s = cadd(s, cmul(a[i][k], b[k][j])); o[i][j] = s; } return o; };

function spinFlip(r: Rho): CM {
  // rho~ = (sy x sy) rho* (sy x sy); sy x sy has entries: |00>->-|11>, |01>->|10>, |10>->|01>, |11>->-|00>
  const perm = [3, 2, 1, 0], sg = [-1, 1, 1, -1];
  const m = cm();
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const v: Cx = [r.re[perm[i] * 4 + perm[j]], -r.im[perm[i] * 4 + perm[j]]];
    m[i][j] = [v[0] * sg[i] * sg[j], v[1] * sg[i] * sg[j]];
  }
  return m;
}

function eigenvalues4(A: CM): number[] {
  // Faddeev-LeVerrier characteristic polynomial, then Durand-Kerner roots.
  const n = 4;
  const I = cm(); for (let i = 0; i < n; i++) I[i][i] = [1, 0];
  let M = cm();
  const c: Cx[] = [[1, 0]];
  for (let k = 1; k <= n; k++) {
    // M_k = A M_{k-1} + c_{k-1} I ; c_k = -tr(A M_k)/k
    const AM = mmul(A, M);
    const Mk = cm();
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) Mk[i][j] = cadd(AM[i][j], cmul(c[k - 1], I[i][j]));
    M = Mk;
    const AMk = mmul(A, Mk);
    let tr: Cx = [0, 0]; for (let i = 0; i < n; i++) tr = cadd(tr, AMk[i][i]);
    c.push([-tr[0] / k, -tr[1] / k]);
  }
  // polynomial x^4 + c1 x^3 + c2 x^2 + c3 x + c4
  const poly = (x: Cx): Cx => { let v: Cx = [1, 0]; for (let k = 1; k <= n; k++) v = cadd(cmul(v, x), c[k]); return v; };
  let roots: Cx[] = [[0.4, 0.9], [-0.7, 0.3], [0.2, -0.6], [-0.1, -0.8]];
  for (let it = 0; it < 4000; it++) {
    let delta = 0;
    roots = roots.map((z, i) => {
      let d: Cx = [1, 0];
      for (let j = 0; j < n; j++) if (j !== i) d = cmul(d, csub(z, roots[j]));
      if (Math.hypot(d[0], d[1]) < 1e-300) d = [1e-150, 0];
      const step = cdiv(poly(z), d);
      delta = Math.max(delta, Math.hypot(step[0], step[1]));
      return csub(z, step);
    });
    if (delta < 1e-15) break;
  }
  return roots.map((z) => z[0]);
}

export function concurrence(r: Rho): number {
  const A = mmul(toCM(r), spinFlip(r));
  const ev = eigenvalues4(A).map((x) => Math.sqrt(Math.max(0, x))).sort((a, b) => b - a);
  const C = Math.max(0, ev[0] - ev[1] - ev[2] - ev[3]);
  return C < 1e-5 ? 0 : Math.min(1, C);
}

const h2 = (x: number) => (x <= 0 || x >= 1 ? 0 : -x * Math.log2(x) - (1 - x) * Math.log2(1 - x));
export const formationEntropy = (C: number) => h2((1 + Math.sqrt(Math.max(0, 1 - C * C))) / 2);
export const purity = (r: Rho) => { let t = 0; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) t += r.re[i * 4 + j] ** 2 + r.im[i * 4 + j] ** 2; return t; };

export function reduced(r: Rho, which: "A" | "B"): { re: number[]; im: number[] } { // 2x2
  const o = { re: [0, 0, 0, 0], im: [0, 0, 0, 0] };
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) {
    const row = which === "A" ? i * 2 + k : k * 2 + i;
    const col = which === "A" ? j * 2 + k : k * 2 + j;
    o.re[i * 2 + j] += r.re[row * 4 + col]; o.im[i * 2 + j] += r.im[row * 4 + col];
  }
  return o;
}
export const purity1 = (m: { re: number[]; im: number[] }) => m.re.reduce((s, v, i) => s + v * v + m.im[i] * m.im[i], 0);

// ---------- CHSH game ----------

export type GameStrategy = { a: [number, number]; b: [number, number] }; // angles for inputs 0 and 1
export function gameWin(r: Rho, s: GameStrategy): number {
  let w = 0;
  for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) {
    const E = corr(r, s.a[x], s.b[y]);
    w += 0.25 * (x * y === 1 ? (1 - E) / 2 : (1 + E) / 2);
  }
  return w;
}
// all 16 deterministic classical strategies: outputs a(x), b(y) in {0,1}
export function classicalGame(): { a: [number, number]; b: [number, number]; win: number }[] {
  const out: { a: [number, number]; b: [number, number]; win: number }[] = [];
  for (let m = 0; m < 16; m++) {
    const a: [number, number] = [m & 1, (m >> 1) & 1], b: [number, number] = [(m >> 2) & 1, (m >> 3) & 1];
    let w = 0;
    for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) if (((a[x] ^ b[y]) & 1) === (x & y)) w += 0.25;
    out.push({ a, b, win: w });
  }
  return out;
}
// best deterministic classical CHSH value over local strategies (+-1 outputs)
export function classicalChshMax(): number {
  let best = -9;
  for (let m = 0; m < 16; m++) {
    const A = [m & 1 ? 1 : -1, m & 2 ? 1 : -1], B = [m & 4 ? 1 : -1, m & 8 ? 1 : -1];
    best = Math.max(best, A[0] * B[0] + A[0] * B[1] + A[1] * B[0] - A[1] * B[1]);
  }
  return best;
}
export const OPTIMAL = { a: 0, a2: Math.PI / 2, b: Math.PI / 4, b2: -Math.PI / 4 };

// ---------- three qubits ----------

export type Tri = Cx[]; // 8 amplitudes, index = 4*A + 2*B + C
export const GHZ3: Tri = [[R, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [R, 0]];
const w3 = 1 / Math.sqrt(3);
export const W3: Tri = [[0, 0], [w3, 0], [w3, 0], [0, 0], [w3, 0], [0, 0], [0, 0], [0, 0]];
export const TRIS: { id: string; name: string; amps: Tri }[] = [
  { id: "ghz", name: "GHZ: (|000⟩ + |111⟩)/√2", amps: GHZ3 },
  { id: "w", name: "W: (|001⟩ + |010⟩ + |100⟩)/√3", amps: W3 },
  { id: "bell-spec", name: "Bell pair on A,B plus spare qubit C", amps: [[R, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [R, 0], [0, 0]] },
];
// the last state is (|00> + |11>)/sqrt2 on A,B times |0> on C, i.e. |000> (index 0) and |110> (index 6)

export function reducedPair(psi: Tri, drop: 0 | 1 | 2): Rho {
  // trace out qubit `drop` (0 = A, 1 = B, 2 = C); remaining qubits keep their order
  const keep = [0, 1, 2].filter((q) => q !== drop);
  const rho = zero();
  const bit = (idx: number, q: number) => (idx >> (2 - q)) & 1;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    if (bit(i, drop) !== bit(j, drop)) continue;
    const ri = bit(i, keep[0]) * 2 + bit(i, keep[1]);
    const rj = bit(j, keep[0]) * 2 + bit(j, keep[1]);
    const v = cmul(psi[i], [psi[j][0], -psi[j][1]]);
    rho.re[ri * 4 + rj] += v[0]; rho.im[ri * 4 + rj] += v[1];
  }
  return rho;
}

export function tangleOneVsRest(psi: Tri, q: 0 | 1 | 2): number {
  // C^2 of qubit q against the other two = 2 (1 - Tr rho_q^2) for a pure state
  const rho = { re: [0, 0, 0, 0], im: [0, 0, 0, 0] };
  const bit = (idx: number, k: number) => (idx >> (2 - k)) & 1;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const others = (idx: number) => [0, 1, 2].filter((k) => k !== q).map((k) => bit(idx, k)).join("");
    if (others(i) !== others(j)) continue;
    const v = cmul(psi[i], [psi[j][0], -psi[j][1]]);
    rho.re[bit(i, q) * 2 + bit(j, q)] += v[0]; rho.im[bit(i, q) * 2 + bit(j, q)] += v[1];
  }
  return 2 * (1 - purity1(rho));
}

export function pairConcurrences(psi: Tri, q: 0 | 1 | 2): { with: number; C: number }[] {
  // concurrence between qubit q and each other qubit (the third traced out)
  const out: { with: number; C: number }[] = [];
  for (const o of [0, 1, 2]) {
    if (o === q) continue;
    const drop = [0, 1, 2].find((k) => k !== q && k !== o) as 0 | 1 | 2;
    out.push({ with: o, C: concurrence(reducedPair(psi, drop)) });
  }
  return out;
}

// measure qubit k in the Z or X basis; returns each outcome's probability and the remaining pair's concurrence
export function measureOne(psi: Tri, k: 0 | 1 | 2, basis: "Z" | "X") {
  const t: Tri = psi.map((x) => [...x] as Cx);
  if (basis === "X") {
    // apply Hadamard on qubit k
    const n: Tri = t.map(() => [0, 0] as Cx);
    for (let i = 0; i < 8; i++) {
      const b = (i >> (2 - k)) & 1, base = i & ~(1 << (2 - k));
      for (let nb = 0; nb < 2; nb++) {
        const sign = b === 1 && nb === 1 ? -1 : 1;
        const dst = base | (nb << (2 - k));
        n[dst] = [n[dst][0] + (sign * R * t[i][0]), n[dst][1] + (sign * R * t[i][1])];
      }
    }
    for (let i = 0; i < 8; i++) t[i] = n[i];
  }
  const res: { outcome: 0 | 1; p: number; C: number }[] = [];
  for (const o of [0, 1] as const) {
    const rest: Cx[] = [];
    let p = 0;
    for (let i = 0; i < 8; i++) if (((i >> (2 - k)) & 1) === o) { rest.push(t[i]); p += t[i][0] ** 2 + t[i][1] ** 2; }
    if (p < 1e-12) { res.push({ outcome: o, p: 0, C: 0 }); continue; }
    const n = rest.map((x) => [x[0] / Math.sqrt(p), x[1] / Math.sqrt(p)] as Cx);
    res.push({ outcome: o, p, C: concurrence(pure(n)) });
  }
  return res;
}
