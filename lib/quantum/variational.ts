// Variational algorithms on small systems: QAOA for MaxCut and VQE with a real-amplitude ansatz.
// Everything is exact statevector simulation (no hardware noise), so results are reproducible.

// ---------- graphs and MaxCut ----------
export type Graph = { id: string; name: string; n: number; edges: [number, number][]; layout: [number, number][] };
const ring = (n: number): [number, number][] => Array.from({ length: n }, (_, i) => [i, (i + 1) % n] as [number, number]);
const circ = (n: number): [number, number][] => Array.from({ length: n }, (_, i) => [Math.cos((2 * Math.PI * i) / n - Math.PI / 2), Math.sin((2 * Math.PI * i) / n - Math.PI / 2)] as [number, number]);
export const GRAPHS: Graph[] = [
  { id: "triangle", name: "Triangle (3 nodes)", n: 3, edges: ring(3), layout: circ(3) },
  { id: "square", name: "Square (4-cycle)", n: 4, edges: ring(4), layout: circ(4) },
  { id: "k4", name: "Complete graph K4", n: 4, edges: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], layout: circ(4) },
  { id: "pentagon", name: "Pentagon (5-cycle)", n: 5, edges: ring(5), layout: circ(5) },
  { id: "house", name: "House (5 nodes, 6 edges)", n: 5, edges: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4]], layout: [[-0.7, 0.6], [0.7, 0.6], [0.7, -0.6], [-0.7, -0.6], [0, 1]] },
  { id: "ring6", name: "Hexagon (6-cycle)", n: 6, edges: ring(6), layout: circ(6) },
  { id: "prism", name: "Triangular prism (6 nodes)", n: 6, edges: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]], layout: [[-0.35, -0.5], [0.35, -0.5], [0, 0.0], [-0.9, 0.7], [0.9, 0.7], [0, 1.1]] },
];

export const bit = (x: number, q: number) => (x >> q) & 1;
export function cutValue(g: Graph, x: number): number {
  let c = 0; for (const [a, b] of g.edges) if (bit(x, a) !== bit(x, b)) c++; return c;
}
export function maxCut(g: Graph): { best: number; solutions: number[] } {
  let best = -1, sol: number[] = [];
  for (let x = 0; x < 1 << g.n; x++) { const c = cutValue(g, x); if (c > best) { best = c; sol = [x]; } else if (c === best) sol.push(x); }
  return { best, solutions: sol };
}

// ---------- complex statevector (little helpers) ----------
export type SV = { re: Float64Array; im: Float64Array; n: number };
export function plus(n: number): SV {
  const d = 1 << n, a = 1 / Math.sqrt(d); return { n, re: new Float64Array(d).fill(a), im: new Float64Array(d) };
}
export function zero(n: number): SV { const d = 1 << n; const re = new Float64Array(d); re[0] = 1; return { n, re, im: new Float64Array(d) }; }
export function rx(s: SV, q: number, theta: number) {
  const c = Math.cos(theta / 2), sn = Math.sin(theta / 2), m = 1 << q, d = 1 << s.n;
  for (let i = 0; i < d; i++) if (!(i & m)) {
    const j = i | m; const ar = s.re[i], ai = s.im[i], br = s.re[j], bi = s.im[j];
    // [[c, -i s],[-i s, c]]
    s.re[i] = c * ar + sn * bi; s.im[i] = c * ai - sn * br;
    s.re[j] = c * br + sn * ai; s.im[j] = c * bi - sn * ar;
  }
}
export function rzz(s: SV, a: number, b: number, theta: number) {
  // exp(-i theta/2 Z_a Z_b)
  const c = Math.cos(theta / 2), sn = Math.sin(theta / 2), d = 1 << s.n;
  for (let i = 0; i < d; i++) {
    const z = bit(i, a) === bit(i, b) ? 1 : -1; const pr = c, pi = -sn * z;
    const r = s.re[i], m = s.im[i]; s.re[i] = r * pr - m * pi; s.im[i] = r * pi + m * pr;
  }
}
export function probs(s: SV): number[] { return Array.from(s.re, (r, i) => r * r + s.im[i] * s.im[i]); }

// ---------- QAOA ----------
// State: |+>^n, then for each layer: phase e^{-i gamma C(x)} then RX(2 beta) on every qubit. We maximise <C>.
export function qaoaState(g: Graph, gammas: number[], betas: number[]): SV {
  const s = plus(g.n), d = 1 << g.n;
  for (let l = 0; l < gammas.length; l++) {
    for (let x = 0; x < d; x++) { const ph = -gammas[l] * cutValue(g, x); const c = Math.cos(ph), sn = Math.sin(ph); const r = s.re[x], m = s.im[x]; s.re[x] = r * c - m * sn; s.im[x] = r * sn + m * c; }
    for (let q = 0; q < g.n; q++) rx(s, q, 2 * betas[l]);
  }
  return s;
}
// The same circuit built from RZZ gates, used only to cross-check the phase shortcut.
export function qaoaStateGates(g: Graph, gammas: number[], betas: number[]): SV {
  const s = plus(g.n);
  for (let l = 0; l < gammas.length; l++) {
    // C = sum (1 - Z Z)/2, so e^{-i gamma C} = global phase * prod e^{+i gamma ZZ/2} = RZZ(-gamma)
    for (const [a, b] of g.edges) rzz(s, a, b, -gammas[l]);
    for (let q = 0; q < g.n; q++) rx(s, q, 2 * betas[l]);
  }
  return s;
}
export function expectedCut(g: Graph, gammas: number[], betas: number[]): number {
  const p = probs(qaoaState(g, gammas, betas)); let e = 0; for (let x = 0; x < p.length; x++) e += p[x] * cutValue(g, x); return e;
}
export function landscape(g: Graph, res: number): { gs: number[]; bs: number[]; z: number[][]; best: { gamma: number; beta: number; value: number } } {
  const gs: number[] = [], bs: number[] = [];
  for (let i = 0; i < res; i++) { gs.push((i / (res - 1)) * 2 * Math.PI); bs.push((i / (res - 1)) * Math.PI); }
  let best = { gamma: 0, beta: 0, value: -1 }; const z: number[][] = [];
  for (let j = 0; j < res; j++) { const row: number[] = []; for (let i = 0; i < res; i++) { const v = expectedCut(g, [gs[i]], [bs[j]]); row.push(v); if (v > best.value) best = { gamma: gs[i], beta: bs[j], value: v }; } z.push(row); }
  return { gs, bs, z, best };
}

// ---------- derivative-free optimiser (Nelder-Mead) ----------
export function nelderMead(f: (x: number[]) => number, x0: number[], step = 0.4, iters = 300): { x: number[]; fx: number; evals: number } {
  const n = x0.length; let evals = 0; const F = (x: number[]) => { evals++; return f(x); };
  let simplex = [x0.slice(), ...x0.map((_, i) => x0.map((v, j) => (i === j ? v + step : v)))];
  let vals = simplex.map(F);
  for (let it = 0; it < iters; it++) {
    const idx = vals.map((_, i) => i).sort((a, b) => vals[a] - vals[b]); simplex = idx.map((i) => simplex[i]); vals = idx.map((i) => vals[i]);
    if (Math.abs(vals[n] - vals[0]) < 1e-12) break;
    const c = Array.from({ length: n }, (_, j) => simplex.slice(0, n).reduce((a, p) => a + p[j], 0) / n);
    const at = (t: number) => c.map((v, j) => v + t * (simplex[n][j] - v));
    const xr = at(-1), fr = F(xr);
    if (fr < vals[0]) { const xe = at(-2), fe = F(xe); if (fe < fr) { simplex[n] = xe; vals[n] = fe; } else { simplex[n] = xr; vals[n] = fr; } }
    else if (fr < vals[n - 1]) { simplex[n] = xr; vals[n] = fr; }
    else { const xc = at(fr < vals[n] ? -0.5 : 0.5), fc = F(xc); if (fc < Math.min(fr, vals[n])) { simplex[n] = xc; vals[n] = fc; } else { for (let i = 1; i <= n; i++) { simplex[i] = simplex[i].map((v, j) => simplex[0][j] + 0.5 * (v - simplex[0][j])); vals[i] = F(simplex[i]); } } }
  }
  const bi = vals.indexOf(Math.min(...vals)); return { x: simplex[bi], fx: vals[bi], evals };
}
export function mulberry(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Optimise QAOA with p layers from several random starts. Returns the best parameters found.
export function optimiseQaoa(g: Graph, p: number, seed = 1, starts = 6): { gammas: number[]; betas: number[]; value: number; evals: number } {
  const rnd = mulberry(seed); let best = { gammas: [] as number[], betas: [] as number[], value: -1, evals: 0 }; let total = 0;
  for (let s = 0; s < starts; s++) {
    const x0 = Array.from({ length: 2 * p }, (_, i) => (i < p ? rnd() * 2 * Math.PI : rnd() * Math.PI));
    const r = nelderMead((x) => -expectedCut(g, x.slice(0, p), x.slice(p)), x0, 0.4, 250); total += r.evals;
    if (-r.fx > best.value) best = { gammas: r.x.slice(0, p), betas: r.x.slice(p), value: -r.fx, evals: 0 };
  }
  best.evals = total; return best;
}
export function sampleCuts(g: Graph, gammas: number[], betas: number[], shots: number, seed: number): { counts: Map<number, number>; mean: number } {
  const p = probs(qaoaState(g, gammas, betas)); const rnd = mulberry(seed); const counts = new Map<number, number>(); let tot = 0;
  for (let k = 0; k < shots; k++) { let r = rnd(), x = 0; for (; x < p.length - 1; x++) { r -= p[x]; if (r <= 0) break; } counts.set(x, (counts.get(x) ?? 0) + 1); tot += cutValue(g, x); }
  return { counts, mean: tot / shots };
}

// ---------- VQE ----------
// Hamiltonians are sums of Pauli strings with an even number of Y operators, so the matrix is real.
export type PauliTerm = { c: number; ops: string }; // ops like "ZZII"
export type Model = { id: "tfim" | "heis" | "xxz"; name: string; param: string; pmin: number; pmax: number; pdef: number; blurb: string };
export const MODELS: Model[] = [
  { id: "tfim", name: "Transverse-field Ising chain", param: "field h", pmin: 0, pmax: 2, pdef: 1, blurb: "H = −Σ Z·Z − h Σ X on an open chain" },
  { id: "heis", name: "Heisenberg chain", param: "anisotropy Δ", pmin: 0, pmax: 2, pdef: 1, blurb: "H = Σ (X·X + Y·Y + Δ Z·Z) on an open chain" },
];
export function hamiltonian(model: Model["id"], n: number, p: number): PauliTerm[] {
  const mk = (pos: [number, string][]) => { const a = Array(n).fill("I"); for (const [i, o] of pos) a[i] = o; return a.join(""); };
  const t: PauliTerm[] = [];
  for (let i = 0; i < n - 1; i++) {
    if (model === "tfim") t.push({ c: -1, ops: mk([[i, "Z"], [i + 1, "Z"]]) });
    else { t.push({ c: 1, ops: mk([[i, "X"], [i + 1, "X"]]) }, { c: 1, ops: mk([[i, "Y"], [i + 1, "Y"]]) }, { c: p, ops: mk([[i, "Z"], [i + 1, "Z"]]) }); }
  }
  if (model === "tfim") for (let i = 0; i < n; i++) t.push({ c: -p, ops: mk([[i, "X"]]) });
  return t;
}
// Qubit q is bit q of the basis index. Dense real matrix.
export function toMatrix(terms: PauliTerm[], n: number): number[][] {
  const d = 1 << n; const M = Array.from({ length: d }, () => new Array(d).fill(0));
  for (const { c, ops } of terms) {
    for (let col = 0; col < d; col++) {
      let row = col, ph = 1, im = 0; // phase as (re, im) via counting
      let re = 1; im = 0;
      for (let q = 0; q < n; q++) {
        const o = ops[q]; const b = bit(col, q);
        if (o === "X") row ^= 1 << q;
        else if (o === "Z") { if (b) re = -re, im = -im; }
        else if (o === "Y") { row ^= 1 << q; // Y|0> = i|1>, Y|1> = -i|0>
          const f = b ? [0, -1] : [0, 1]; const nr = re * f[0] - im * f[1], ni = re * f[1] + im * f[0]; re = nr; im = ni; }
      }
      if (Math.abs(im) > 1e-12) throw new Error("complex term");
      M[row][col] += c * re * ph;
    }
  }
  return M;
}
// Jacobi eigenvalue method for real symmetric matrices.
export function eigenvalues(A0: number[][]): number[] {
  const n = A0.length; const A = A0.map((r) => r.slice());
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j];
    if (off < 1e-22) break;
    for (let p = 0; p < n - 1; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-15) continue;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]); const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)); const c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const kp = A[k][p], kq = A[k][q]; A[k][p] = c * kp - s * kq; A[k][q] = s * kp + c * kq; }
      for (let k = 0; k < n; k++) { const pk = A[p][k], qk = A[q][k]; A[p][k] = c * pk - s * qk; A[q][k] = s * pk + c * qk; }
    }
  }
  return Array.from({ length: n }, (_, i) => A[i][i]).sort((a, b) => a - b);
}
// Hardware-efficient ansatz with real amplitudes: layers of RY on every qubit, then a CNOT ladder. Final RY layer.
export function numParams(n: number, layers: number) { return n * (layers + 1); }
export function ansatz(n: number, layers: number, th: number[]): Float64Array {
  const d = 1 << n; let v = new Float64Array(d); v[0] = 1; let k = 0;
  const ry = (q: number, t: number) => { const c = Math.cos(t / 2), s = Math.sin(t / 2), m = 1 << q; for (let i = 0; i < d; i++) if (!(i & m)) { const a = v[i], b = v[i | m]; v[i] = c * a - s * b; v[i | m] = s * a + c * b; } };
  const cx = (a: number, b: number) => { const w = new Float64Array(d); for (let i = 0; i < d; i++) w[bit(i, a) ? i ^ (1 << b) : i] = v[i]; v = w; };
  for (let l = 0; l <= layers; l++) {
    for (let q = 0; q < n; q++) ry(q, th[k++]);
    if (l < layers) for (let q = 0; q < n - 1; q++) cx(q, q + 1);
  }
  return v;
}
export function energy(M: number[][], v: Float64Array): number { let e = 0; for (let i = 0; i < v.length; i++) { let r = 0; for (let j = 0; j < v.length; j++) r += M[i][j] * v[j]; e += v[i] * r; } return e; }
export type VqeRun = { energies: number[]; theta: number[]; evals: number };
// Gradient descent with the parameter-shift rule: dE/dθ = [E(θ+π/2) − E(θ−π/2)] / 2, exact for RY.
export function runVqe(M: number[][], n: number, layers: number, steps: number, lr: number, seed: number): VqeRun {
  const rnd = mulberry(seed); const np = numParams(n, layers); let th = Array.from({ length: np }, () => (rnd() - 0.5) * 0.6);
  const E = (t: number[]) => energy(M, ansatz(n, layers, t)); const energies = [E(th)]; let evals = 1;
  for (let s = 0; s < steps; s++) {
    const g = th.map((_, i) => { const a = th.slice(), b = th.slice(); a[i] += Math.PI / 2; b[i] -= Math.PI / 2; return (E(a) - E(b)) / 2; }); evals += 2 * np;
    th = th.map((t, i) => t - lr * g[i]); energies.push(E(th)); evals++;
  }
  return { energies, theta: th, evals };
}
// Finite-difference gradient, used only to test the parameter-shift rule.
export function gradFD(M: number[][], n: number, layers: number, th: number[], h = 1e-6): number[] {
  const E = (t: number[]) => energy(M, ansatz(n, layers, t));
  return th.map((_, i) => { const a = th.slice(), b = th.slice(); a[i] += h; b[i] -= h; return (E(a) - E(b)) / (2 * h); });
}
export function gradPS(M: number[][], n: number, layers: number, th: number[]): number[] {
  const E = (t: number[]) => energy(M, ansatz(n, layers, t));
  return th.map((_, i) => { const a = th.slice(), b = th.slice(); a[i] += Math.PI / 2; b[i] -= Math.PI / 2; return (E(a) - E(b)) / 2; });
}
export function exactGround(model: Model["id"], n: number, p: number): number { return eigenvalues(toMatrix(hamiltonian(model, n, p), n))[0]; }
// Best energy over several seeds for a given depth.
export function bestVqe(M: number[][], n: number, layers: number, steps: number, lr: number, seeds: number[]): number {
  let best = Infinity; for (const s of seeds) { const r = runVqe(M, n, layers, steps, lr, s); best = Math.min(best, r.energies[r.energies.length - 1]); } return best;
}
