// A small quantum circuit compiler: decomposition to {rz, sx, cx}, peephole optimisation, routing with SWAPs on a coupling map,
// and a unitary-equivalence check, for circuits of up to 5 qubits.

export type Op = { g: string; q: number[]; a?: number };
export type Circ = { n: number; ops: Op[] };

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type M2 = { re: number[]; im: number[] }; // row-major 2x2
const S2 = Math.SQRT1_2;
const m2 = (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number): M2 => ({ re: [a, b, c, d], im: [e, f, g, h] });
const PHASE = (t: number): [number, number] => [Math.cos(t), Math.sin(t)];
export const ARITY: Record<string, number> = { h: 1, x: 1, z: 1, s: 1, sdg: 1, t: 1, tdg: 1, rz: 1, rx: 1, sx: 1, cx: 2, cz: 2, swap: 2, cp: 2, ccx: 3 };

export function mat1(op: Op): M2 {
  const a = op.a || 0;
  switch (op.g) {
    case "h": return m2(S2, S2, S2, -S2, 0, 0, 0, 0);
    case "x": return m2(0, 1, 1, 0, 0, 0, 0, 0);
    case "z": return m2(1, 0, 0, -1, 0, 0, 0, 0);
    case "s": return m2(1, 0, 0, 0, 0, 0, 0, 1);
    case "sdg": return m2(1, 0, 0, 0, 0, 0, 0, -1);
    case "t": return m2(1, 0, 0, S2, 0, 0, 0, S2);
    case "tdg": return m2(1, 0, 0, S2, 0, 0, 0, -S2);
    case "rz": return m2(Math.cos(a / 2), 0, 0, Math.cos(a / 2), -Math.sin(a / 2), 0, 0, Math.sin(a / 2));
    case "rx": return m2(Math.cos(a / 2), 0, 0, Math.cos(a / 2), 0, -Math.sin(a / 2), -Math.sin(a / 2), 0);
    case "sx": return m2(0.5, 0.5, 0.5, 0.5, 0.5, -0.5, -0.5, 0.5); // (1/2)[[1+i, 1-i],[1-i, 1+i]]
    default: throw new Error("not a one-qubit gate: " + op.g);
  }
}
const cmul = (a: M2, b: M2): M2 => {
  const re = [0, 0, 0, 0], im = [0, 0, 0, 0];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) {
    re[i * 2 + j] += a.re[i * 2 + k] * b.re[k * 2 + j] - a.im[i * 2 + k] * b.im[k * 2 + j];
    im[i * 2 + j] += a.re[i * 2 + k] * b.im[k * 2 + j] + a.im[i * 2 + k] * b.re[k * 2 + j];
  }
  return { re, im };
};
const ID2: M2 = m2(1, 0, 0, 1, 0, 0, 0, 0);

// ---------- simulation ----------
type St = { re: Float64Array; im: Float64Array };
function apply(st: St, n: number, op: Op) {
  const D = 1 << n, { re, im } = st;
  if (ARITY[op.g] === 1) {
    const u = mat1(op), b = 1 << op.q[0];
    for (let i = 0; i < D; i++) if (!(i & b)) {
      const j = i | b, ar = re[i], ai = im[i], br = re[j], bi = im[j];
      re[i] = u.re[0] * ar - u.im[0] * ai + u.re[1] * br - u.im[1] * bi; im[i] = u.re[0] * ai + u.im[0] * ar + u.re[1] * bi + u.im[1] * br;
      re[j] = u.re[2] * ar - u.im[2] * ai + u.re[3] * br - u.im[3] * bi; im[j] = u.re[2] * ai + u.im[2] * ar + u.re[3] * bi + u.im[3] * br;
    }
    return;
  }
  const sw = (i: number, j: number) => { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; };
  if (op.g === "cx") { const c = 1 << op.q[0], t = 1 << op.q[1]; for (let i = 0; i < D; i++) if ((i & c) && !(i & t)) sw(i, i | t); return; }
  if (op.g === "swap") { const a = 1 << op.q[0], b = 1 << op.q[1]; for (let i = 0; i < D; i++) if ((i & a) && !(i & b)) sw(i, (i ^ a) | b); return; }
  if (op.g === "ccx") { const c1 = 1 << op.q[0], c2 = 1 << op.q[1], t = 1 << op.q[2]; for (let i = 0; i < D; i++) if ((i & c1) && (i & c2) && !(i & t)) sw(i, i | t); return; }
  const mask = (1 << op.q[0]) | (1 << op.q[1]);
  const [pr, pi] = op.g === "cz" ? [-1, 0] : PHASE(op.a || 0);
  for (let i = 0; i < D; i++) if ((i & mask) === mask) { const r = re[i], m = im[i]; re[i] = pr * r - pi * m; im[i] = pr * m + pi * r; }
}
export function unitary(c: Circ): { re: Float64Array[]; im: Float64Array[] } {
  const D = 1 << c.n, cols: St[] = [];
  for (let x = 0; x < D; x++) {
    const st: St = { re: new Float64Array(D), im: new Float64Array(D) };
    st.re[x] = 1;
    for (const op of c.ops) apply(st, c.n, op);
    cols.push(st);
  }
  return { re: cols.map((s) => s.re), im: cols.map((s) => s.im) }; // column x = image of basis state x
}
/** Largest entry difference between two circuits' unitaries, up to a global phase and a qubit relabelling: compiled[pout(y), pin(x)] = phase * original[y, x]. */
export function equivalence(orig: Circ, comp: Circ, initial?: number[], final?: number[]): number {
  const n = orig.n, D = 1 << n;
  if (comp.n !== n) throw new Error("size");
  const ini = initial || Array.from({ length: n }, (_, i) => i), fin = final || ini;
  const place = (x: number, lay: number[]) => { let r = 0; for (let k = 0; k < n; k++) if ((x >> k) & 1) r |= 1 << lay[k]; return r; };
  const A = unitary(orig), B = unitary(comp);
  let pr = 1, pi = 0, best = -1;
  for (let x = 0; x < D; x++) for (let y = 0; y < D; y++) {
    const mag = Math.hypot(A.re[x][y], A.im[x][y]);
    if (mag > best + 1e-9) { best = mag; const br = B.re[place(x, ini)][place(y, fin)], bi = B.im[place(x, ini)][place(y, fin)]; const bm = Math.hypot(br, bi) || 1; const ar = A.re[x][y], ai = A.im[x][y]; // phase = B / A
      pr = (br * ar + bi * ai) / (mag * mag); pi = (bi * ar - br * ai) / (mag * mag); const pm = Math.hypot(pr, pi) || 1; pr /= pm; pi /= pm; void bm; }
  }
  let worst = 0;
  for (let x = 0; x < D; x++) for (let y = 0; y < D; y++) {
    const ar = A.re[x][y], ai = A.im[x][y];
    const er = pr * ar - pi * ai, ei = pr * ai + pi * ar;
    const dr = B.re[place(x, ini)][place(y, fin)] - er, di = B.im[place(x, ini)][place(y, fin)] - ei;
    worst = Math.max(worst, Math.hypot(dr, di));
  }
  return worst;
}

// ---------- circuits ----------
export type Bench = "ghz" | "qft" | "toffoli" | "random";
export const BENCH_LABEL: Record<Bench, string> = { ghz: "GHZ state (fan-out)", qft: "Quantum Fourier transform", toffoli: "Toffoli chain", random: "Random circuit" };
export function benchmark(kind: Bench, n: number, seed = 1): Circ {
  const ops: Op[] = [];
  if (kind === "ghz") { ops.push({ g: "h", q: [0] }); for (let i = 1; i < n; i++) ops.push({ g: "cx", q: [0, i] }); }
  else if (kind === "qft") {
    for (let j = n - 1; j >= 0; j--) { ops.push({ g: "h", q: [j] }); for (let k = j - 1; k >= 0; k--) ops.push({ g: "cp", q: [k, j], a: Math.PI / Math.pow(2, j - k) }); }
    for (let i = 0; i < Math.floor(n / 2); i++) ops.push({ g: "swap", q: [i, n - 1 - i] });
  } else if (kind === "toffoli") { for (let i = 0; i + 2 < n; i++) ops.push({ g: "ccx", q: [i, i + 1, i + 2] }); }
  else {
    const r = mulberry32(seed * 7919), one = ["h", "t", "s", "x"];
    for (let l = 0; l < 2 * n; l++) {
      for (let k = 0; k < n; k++) ops.push({ g: one[Math.floor(r() * one.length)], q: [k] });
      const a = Math.floor(r() * n); let b = Math.floor(r() * (n - 1)); if (b >= a) b++;
      ops.push({ g: "cx", q: [a, b] });
    }
  }
  return { n, ops };
}

// ---------- decomposition ----------
const cxs = (c: number, t: number): Op => ({ g: "cx", q: [c, t] });
const one = (g: string, q: number, a?: number): Op => ({ g, q: [q], a });
/** Replace every multi-qubit gate by one-qubit gates and CX (exact up to a global phase). */
export function decomposeTo2q(c: Circ): Circ {
  const out: Op[] = [];
  for (const op of c.ops) {
    const q = op.q;
    if (op.g === "cz") out.push(one("h", q[1]), cxs(q[0], q[1]), one("h", q[1]));
    else if (op.g === "swap") out.push(cxs(q[0], q[1]), cxs(q[1], q[0]), cxs(q[0], q[1]));
    else if (op.g === "cp") { const l = op.a || 0; out.push(one("rz", q[0], l / 2), cxs(q[0], q[1]), one("rz", q[1], -l / 2), cxs(q[0], q[1]), one("rz", q[1], l / 2)); }
    else if (op.g === "ccx") {
      const [a, b, t] = q;
      out.push(one("h", t), cxs(b, t), one("tdg", t), cxs(a, t), one("t", t), cxs(b, t), one("tdg", t), cxs(a, t), one("t", b), one("t", t), one("h", t), cxs(a, b), one("t", a), one("tdg", b), cxs(a, b));
    } else out.push(op);
  }
  return { n: c.n, ops: out };
}

// ---------- one-qubit translation to rz and sx ----------
const wrap = (a: number) => { let x = a % (2 * Math.PI); if (x > Math.PI) x -= 2 * Math.PI; if (x <= -Math.PI) x += 2 * Math.PI; return x; };
const EPS = 1e-9;
/** Angles (theta, phi, lambda) with U = phase * [[cos t/2, -e^{i l} sin t/2],[e^{i p} sin t/2, e^{i(p+l)} cos t/2]]. */
export function eulerAngles(u: M2): { th: number; ph: number; la: number } {
  const a00 = Math.hypot(u.re[0], u.im[0]), a10 = Math.hypot(u.re[2], u.im[2]);
  const th = 2 * Math.atan2(a10, a00);
  const arg = (r: number, i: number) => Math.atan2(i, r);
  let ph = 0, la = 0;
  if (a10 < EPS) { la = arg(u.re[3], u.im[3]) - arg(u.re[0], u.im[0]); }
  else if (a00 < EPS) { ph = arg(u.re[2], u.im[2]) - arg(-u.re[1], -u.im[1]); }
  else { const d = arg(u.re[0], u.im[0]); ph = arg(u.re[2], u.im[2]) - d; la = arg(-u.re[1], -u.im[1]) - d; }
  return { th, ph, la };
}
/** Gates, in time order, that implement a one-qubit unitary up to a global phase using rz and sx only. */
export function zsx(u: M2, q: number): Op[] {
  const { th, ph, la } = eulerAngles(u);
  const ops: Op[] = [];
  const rz = (a: number) => { const w = wrap(a); if (Math.abs(w) > EPS) ops.push({ g: "rz", q: [q], a: w }); };
  if (Math.abs(th) < EPS) { rz(ph + la); return ops; }
  if (Math.abs(th - Math.PI / 2) < EPS) { rz(la - Math.PI / 2); ops.push({ g: "sx", q: [q] }); rz(ph + Math.PI / 2); return ops; }
  rz(la); ops.push({ g: "sx", q: [q] }); rz(th + Math.PI); ops.push({ g: "sx", q: [q] }); rz(ph + Math.PI);
  return ops;
}
/** Translate all one-qubit gates to rz and sx, merging each uninterrupted run on a qubit into one unitary if merge is true. */
export function translate1q(c: Circ, merge: boolean): Circ {
  const out: Op[] = [];
  const acc: (M2 | null)[] = Array.from({ length: c.n }, () => null);
  const flush = (q: number) => { const m = acc[q]; if (m) { out.push(...zsx(m, q)); acc[q] = null; } };
  for (const op of c.ops) {
    if (ARITY[op.g] === 1) {
      if (merge) acc[op.q[0]] = cmul(mat1(op), acc[op.q[0]] || ID2);
      else out.push(...zsx(mat1(op), op.q[0]));
    } else { op.q.forEach(flush); out.push(op); }
  }
  for (let q = 0; q < c.n; q++) flush(q);
  return { n: c.n, ops: out };
}
/** Remove pairs of identical CX gates with nothing in between on either qubit. */
export function cancelCx(c: Circ): Circ {
  const ops = c.ops.slice(), dead = new Array(ops.length).fill(false);
  const last: number[] = new Array(c.n).fill(-1); // index of last live op touching the qubit
  const stack: number[][] = Array.from({ length: c.n }, () => []);
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    if (op.g === "cx") {
      const [a, b] = op.q, pa = stack[a][stack[a].length - 1], pb = stack[b][stack[b].length - 1];
      if (pa !== undefined && pa === pb && ops[pa].g === "cx" && ops[pa].q[0] === a && ops[pa].q[1] === b) {
        dead[pa] = dead[i] = true; stack[a].pop(); stack[b].pop(); continue;
      }
    }
    for (const q of op.q) stack[q].push(i);
  }
  void last;
  return { n: c.n, ops: ops.filter((_, i) => !dead[i]) };
}
export type Level = 0 | 1 | 2;
/** Level 0: decompose and translate. Level 1: merge one-qubit runs. Level 2: also cancel CX pairs, repeated until nothing changes. */
export function toNative(c: Circ, level: Level): Circ {
  let x = decomposeTo2q(c);
  if (level === 0) return translate1q(x, false);
  x = translate1q(x, true);
  if (level === 1) return x;
  for (let it = 0; it < 10; it++) {
    const y = translate1q(cancelCx(x), true);
    if (y.ops.length === x.ops.length) return y;
    x = y;
  }
  return x;
}

// ---------- metrics ----------
export type Stats = { cx: number; rz: number; sx: number; total: number; depth: number; cxDepth: number };
export function stats(c: Circ): Stats {
  const lv = new Array(c.n).fill(0), lc = new Array(c.n).fill(0);
  let cx = 0, rz = 0, sx = 0, depth = 0, cxDepth = 0;
  for (const op of c.ops) {
    if (op.g === "cx") cx++; else if (op.g === "rz") rz++; else if (op.g === "sx") sx++;
    const d = Math.max(...op.q.map((q) => lv[q])) + 1;
    op.q.forEach((q) => { lv[q] = d; });
    depth = Math.max(depth, d);
    if (op.g === "cx") { const e = Math.max(...op.q.map((q) => lc[q])) + 1; op.q.forEach((q) => { lc[q] = e; }); cxDepth = Math.max(cxDepth, e); }
  }
  return { cx, rz, sx, total: c.ops.length, depth, cxDepth };
}

// ---------- routing ----------
export type Topo = "all" | "line" | "ring" | "star";
export const TOPO_LABEL: Record<Topo, string> = { all: "All-to-all", line: "Line", ring: "Ring", star: "Star" };
export function edges(t: Topo, n: number): [number, number][] {
  const e: [number, number][] = [];
  if (t === "all") { for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) e.push([i, j]); }
  else if (t === "line") { for (let i = 0; i + 1 < n; i++) e.push([i, i + 1]); }
  else if (t === "ring") { for (let i = 0; i < n; i++) if (n > 2 || i === 0) e.push([i, (i + 1) % n]); }
  else { for (let i = 1; i < n; i++) e.push([0, i]); }
  return e;
}
function pathOf(n: number, es: [number, number][], a: number, b: number): number[] {
  const adj: number[][] = Array.from({ length: n }, () => []);
  es.forEach(([x, y]) => { adj[x].push(y); adj[y].push(x); });
  const prev = new Array(n).fill(-1), seen = new Array(n).fill(false);
  const q = [a]; seen[a] = true;
  while (q.length) { const u = q.shift() as number; if (u === b) break; for (const v of adj[u]) if (!seen[v]) { seen[v] = true; prev[v] = u; q.push(v); } }
  const p = [b]; while (p[0] !== a) p.unshift(prev[p[0]]);
  return p;
}
export type Routed = { circ: Circ; initial: number[]; final: number[]; swaps: number };
/** Route a circuit that has only one-qubit gates and CX: logical qubit i starts on physical qubit initial[i]; SWAPs are inserted along shortest paths. */
export function route(c: Circ, topo: Topo, initial?: number[]): Routed {
  const n = c.n, es = edges(topo, n);
  const ini = initial || Array.from({ length: n }, (_, i) => i);
  const lay = ini.slice(); // logical -> physical
  const adj = (a: number, b: number) => es.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const ops: Op[] = []; let swaps = 0;
  for (const op of c.ops) {
    if (op.q.length === 1) { ops.push({ ...op, q: [lay[op.q[0]]] }); continue; }
    const [a, b] = op.q;
    while (!adj(lay[a], lay[b])) {
      const p = pathOf(n, es, lay[a], lay[b]);
      const from = p[0], to = p[1];
      ops.push({ g: "swap", q: [from, to] }); swaps++;
      const la = lay.indexOf(from), lb = lay.indexOf(to);
      lay[la] = to; if (lb >= 0) lay[lb] = from;
    }
    ops.push({ g: "cx", q: [lay[a], lay[b]] });
  }
  return { circ: { n, ops }, initial: ini, final: lay, swaps };
}
/** Full pipeline: decompose, route on the coupling map (best of `tries` random initial layouts, the first being the identity), then translate and optimise. */
export function compile(c: Circ, topo: Topo, level: Level, tries = 1, seed = 1): { circ: Circ; initial: number[]; final: number[]; swaps: number; stats: Stats } {
  const base = translate1q(decomposeTo2q(c), level > 0);
  const r = mulberry32(seed * 104729);
  let best: { circ: Circ; initial: number[]; final: number[]; swaps: number; stats: Stats } | null = null;
  for (let k = 0; k < tries; k++) {
    let ini = Array.from({ length: c.n }, (_, i) => i);
    if (k > 0) for (let i = c.n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = ini[i]; ini[i] = ini[j]; ini[j] = t; }
    const ro = route(base, topo, ini);
    const nat = toNative(ro.circ, level);
    const st = stats(nat);
    if (!best || st.cx < best.stats.cx || (st.cx === best.stats.cx && st.depth < best.stats.depth)) best = { circ: nat, initial: ro.initial, final: ro.final, swaps: ro.swaps, stats: st };
  }
  return best as NonNullable<typeof best>;
}
/** First-order success estimate: every sx costs e1 and every cx costs e2, rz is virtual and free. */
export const successEstimate = (s: Stats, e1: number, e2: number) => Math.pow(1 - e1, s.sx) * Math.pow(1 - e2, s.cx);
