import { groverBestK, groverProb, groverSim, makePairs, survivors, expectedSurvivors, parallelGrover, parallelClassical, serialIterations, KEYS, log2 } from "@/lib/quantum/groverattack";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const f = (x: number, d = 1) => x.toFixed(d);

const GN = [4, 6, 8, 10, 12];
export type SearchRow = { n: number; M: number; N: number; k: number; p: number; ps: number; est: number; kHalf: number; pHalf: number; pDouble: number };
let sCache: SearchRow[] | null = null;
export function searchRows(): SearchRow[] {
  if (!sCache) {
    sCache = [];
    for (const n of GN) for (const M of [1, 4]) {
      const N = 1 << n, k = groverBestK(N, M), marked: number[] = [];
      for (let i = 0; i < M; i++) marked.push(Math.floor((i * N) / M));
      sCache.push({ n, M, N, k, p: groverProb(N, M, k), ps: groverSim(n, marked, k), est: (Math.PI / 4) * Math.sqrt(N / M), kHalf: Math.round(k / 2), pHalf: groverProb(N, M, Math.round(k / 2)), pDouble: groverProb(N, M, 2 * k) });
    }
  }
  return sCache;
}
export function SearchTable() {
  const rows = searchRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Grover search over N = 2^n items with M marked. The best iteration count maximises sin squared of (2k + 1) theta. The last two columns show what happens with half and twice as many iterations. Simulated probabilities come from an exact state-vector run.</caption>
      <thead><tr><th className={th}>n</th><th className={th}>Marked M</th><th className={th}>Items N</th><th className={th}>Best k</th><th className={th}>pi/4 sqrt(N/M)</th><th className={th}>Success at best k</th><th className={th}>Simulated</th><th className={th}>At k/2</th><th className={th}>At 2k</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.n + "-" + r.M}><td className={td}>{r.n}</td><td className={td}>{r.M}</td><td className={td}>{r.N.toLocaleString("en-US")}</td><td className={td}>{r.k}</td><td className={td}>{f(r.est, 2)}</td><td className={td}>{f(100 * r.p, 2)}%</td><td className={td}>{f(100 * r.ps, 2)}%</td><td className={td}>{f(100 * r.pHalf, 1)}%</td><td className={td}>{f(100 * r.pDouble, 1)}%</td></tr>)}</tbody></table></div>
  );
}

export type CipherRow = { m: number; mean: number; exp: number; k: number; p: number };
let cCache: CipherRow[] | null = null;
export function cipherRows(): CipherRow[] {
  if (!cCache) cCache = [1, 2, 3].map((m) => {
    let tot = 0; const T = 30;
    for (let t = 1; t <= T; t++) tot += survivors(12, makePairs(12, (t * 977) % 4096, m, t)).length;
    const mean = tot / T, M = Math.max(1, Math.round(mean)), k = groverBestK(4096, M);
    return { m, mean, exp: expectedSurvivors(12, m), k, p: groverProb(4096, M, k) };
  });
  return cCache;
}
export function CipherTable() {
  const rows = cipherRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Key search on the lab's small cipher with a 12-bit key, brute-forced for 30 random secret keys per row. With too few known pairs several keys fit, and Grover finds one of them, not necessarily the right one.</caption>
      <thead><tr><th className={th}>Known pairs</th><th className={th}>Keys that fit, mean</th><th className={th}>Predicted</th><th className={th}>Best Grover k</th><th className={th}>Chance of a fitting key</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.m}><td className={td}>{r.m}</td><td className={td}>{f(r.mean, 2)}</td><td className={td}>{f(r.exp, 2)}</td><td className={td}>{r.k}</td><td className={td}>{f(100 * r.p, 1)}%</td></tr>)}</tbody></table></div>
  );
}

const PS = [0, 16, 32, 48, 64];
export function ParallelTable() {
  const bits = 128;
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Search of a 128-bit key space with 2^s machines. Classical machines each try a share of the keys, and the quantum machines each run Grover on a share. Figures are base-2 logarithms, in oracle calls, and they ignore the cost of one call.</caption>
      <thead><tr><th className={th}>log2 machines</th><th className={th}>Classical, per machine</th><th className={th}>Classical, total</th><th className={th}>Grover, per machine</th><th className={th}>Grover, total</th><th className={th}>Grover depth saved by parallelism</th></tr></thead>
      <tbody>{PS.map((s) => { const c = parallelClassical(bits, s), g = parallelGrover(bits, s), g0 = parallelGrover(bits, 0); return <tr key={s}><td className={td}>{s}</td><td className={td}>{f(log2(c.perMachine))}</td><td className={td}>{f(log2(c.total))}</td><td className={td}>{f(log2(g.perMachine))}</td><td className={td}>{f(log2(g.total))}</td><td className={td}>{f(log2(g0.perMachine) - log2(g.perMachine))} bits</td></tr>; })}</tbody></table></div>
  );
}

export function KeysTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Serial Grover iterations against classical trials. One iteration contains one evaluation of the cipher or hash in superposition, which costs far more than one classical evaluation, so the iteration count is a lower bound on the cost. Collision search is not shown.</caption>
      <thead><tr><th className={th}>Target</th><th className={th}>Search space, log2</th><th className={th}>Classical trials, log2 (average)</th><th className={th}>Grover iterations, log2</th></tr></thead>
      <tbody>{KEYS.map((k) => <tr key={k.name}><td className={td}>{k.name}</td><td className={td}>{k.bits}</td><td className={td}>{k.bits - 1}</td><td className={td}>{f(log2(serialIterations(k.bits)), 2)}</td></tr>)}</tbody></table></div>
  );
}
