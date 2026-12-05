import { swapProb, sqrtSwapInfidelity, czCalib, czInfidelity, noisyInfidelity, t2StarFromSigma, ramseyDrift, echoDrift } from "../lib/quantum/spin";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const fe = (x: number) => (x === 0 ? "0" : x < 0.001 ? x.toExponential(2) : x.toFixed(4));

type SRow = { dE: number; Om: number; maxP: number; period: number; inf: number };
let sCache: SRow[] | null = null;
export function SwapTable() {
  if (!sCache) sCache = [0, 0.5, 1, 2, 5, 10, 20, 50].map((dE) => { const Om = Math.hypot(10, dE); return { dE, Om, maxP: 100 / (Om * Om), period: 1000 / Om, inf: sqrtSwapInfidelity(10, dE, 0.025) }; });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Exchange oscillation at J = 10 MHz for several field differences ΔE. The last column is the infidelity of a square-root-of-swap pulse of length 1/(4J) = 25 ns.</caption>
      <thead><tr><th className={th}>ΔE (MHz)</th><th className={th}>Ω (MHz)</th><th className={th}>Period (ns)</th><th className={th}>Largest swap probability</th><th className={th}>Square-root-of-swap infidelity</th></tr></thead>
      <tbody>{sCache.map((r) => <tr key={r.dE}><td className={td}>{r.dE}</td><td className={td}>{r.Om.toFixed(3)}</td><td className={td}>{r.period.toFixed(1)}</td><td className={td}>{r.maxP.toFixed(4)}</td><td className={td}>{fe(r.inf)}</td></tr>)}</tbody></table></div>
  );
}

type CRow = { r: number; label: string; turns: number; inf: number; sw: number };
let cCache: CRow[] | null = null;
type MRow = { what: string; v: number[] };
let mCache: MRow[] | null = null;
export function CzTable() {
  if (!cCache) {
    const items: [number, string][] = [[0.5, ""], [1, ""], [Math.sqrt(3), "n = 1"], [2, ""], [3, ""], [Math.sqrt(15), "n = 2"], [5, ""], [Math.sqrt(35), "n = 3"], [11, ""], [21, ""]];
    cCache = items.map(([r, label]) => ({ r, label, turns: Math.sqrt(1 + r * r) / 2, inf: czInfidelity(1, r, 0.5), sw: swapProb(1, r, 0.5) }));
  }
  if (!mCache) {
    const c = czCalib(1, 5), c2 = czCalib(2, 5), c3 = czCalib(3, 5);
    const es = [0.01, 0.02, 0.05];
    mCache = [
      { what: "J too large by", v: es.map((e) => czInfidelity(5 * (1 + e), c.dE, c.t)) },
      { what: "Pulse too long by", v: es.map((e) => czInfidelity(5, c.dE, c.t * (1 + e))) },
      { what: "ΔE too large by, n = 1", v: es.map((e) => czInfidelity(5, c.dE * (1 + e), c.t)) },
      { what: "ΔE too large by, n = 2", v: es.map((e) => czInfidelity(5, c2.dE * (1 + e), c2.t)) },
      { what: "ΔE too large by, n = 3", v: es.map((e) => czInfidelity(5, c3.dE * (1 + e), c3.t)) },
    ];
  }
  return (
    <div className="space-y-4">
      <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Square-pulse controlled-Z gate with J t = 1/2, for several ratios ΔE/J. Swap probability is the chance that |↑↓⟩ ends as |↓↑⟩. The rows marked n are the calibrated points, where the swap oscillation completes n whole turns.</caption>
        <thead><tr><th className={th}>ΔE / J</th><th className={th}>Calibrated?</th><th className={th}>Swap turns completed</th><th className={th}>Swap probability</th><th className={th}>Infidelity</th></tr></thead>
        <tbody>{cCache.map((r) => <tr key={r.r}><td className={td}>{r.r.toFixed(3)}</td><td className={td}>{r.label || "no"}</td><td className={td}>{r.turns.toFixed(3)}</td><td className={td}>{fe(r.sw)}</td><td className={td}>{fe(r.inf)}</td></tr>)}</tbody></table></div>
      <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Calibration errors at J = 5 MHz, with one parameter changed and the others at their calibrated values. Entries are process infidelity.</caption>
        <thead><tr><th className={th}>Error</th><th className={th}>1 percent</th><th className={th}>2 percent</th><th className={th}>5 percent</th></tr></thead>
        <tbody>{mCache.map((r) => <tr key={r.what}><td className={td}>{r.what}</td>{r.v.map((x, i) => <td key={i} className={td}>{fe(x)}</td>)}</tr>)}</tbody></table></div>
    </div>
  );
}

type NRow = { s: number; t2: number; v: number[] };
let nCache: NRow[] | null = null;
export function NoiseTable() {
  if (!nCache) nCache = [0.02, 0.05, 0.1, 0.2, 0.5].map((s) => ({ s, t2: t2StarFromSigma(s), v: [1, 2, 3].map((n) => { const c = czCalib(n, 5); return noisyInfidelity("cz", 5, c.dE, c.t, s, 0); }).concat([noisyInfidelity("sqrtswap", 10, 0, 0.025, s, 0)]) }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Gate infidelity with a static Gaussian nuclear field of spread σ on each spin. Controlled-Z: J = 5 MHz, pulse length 100 ns. Square root of swap: J = 10 MHz, pulse length 25 ns. T2* is the single-spin dephasing time for the same σ.</caption>
      <thead><tr><th className={th}>σ (MHz)</th><th className={th}>T2* (µs)</th><th className={th}>Controlled-Z, n = 1</th><th className={th}>Controlled-Z, n = 2</th><th className={th}>Controlled-Z, n = 3</th><th className={th}>Square root of swap</th></tr></thead>
      <tbody>{nCache.map((r) => <tr key={r.s}><td className={td}>{r.s}</td><td className={td}>{r.t2.toFixed(2)}</td>{r.v.map((x, i) => <td key={i} className={td}>{fe(x)}</td>)}</tr>)}</tbody></table></div>
  );
}

const CT = [0.5, 1, 2, 3, 5, 10, 20];
type KRow = { t: number; v: number[] };
let kCache: KRow[] | null = null;
export function CoherenceTable() {
  if (!kCache) kCache = CT.map((t) => ({ t, v: [ramseyDrift(t, 0.1, 0), ramseyDrift(t, 0.1, 0.005), echoDrift(t, 0.002), echoDrift(t, 0.005), echoDrift(t, 0.02)] }));
  const f = (x: number) => (x < 0.001 ? x.toExponential(1) : x.toFixed(3));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Single-spin signal against free evolution time. Ramsey uses a constant spread of 0.1 MHz (T2* = 2.25 µs) without and with a drift spread of 0.005 MHz per microsecond. The echo columns use the drift spreads shown and no constant part.</caption>
      <thead><tr><th className={th}>Time (µs)</th><th className={th}>Ramsey, no drift</th><th className={th}>Ramsey, drift 0.005</th><th className={th}>Echo, drift 0.002</th><th className={th}>Echo, drift 0.005</th><th className={th}>Echo, drift 0.02</th></tr></thead>
      <tbody>{kCache.map((r) => <tr key={r.t}><td className={td}>{r.t}</td>{r.v.map((x, i) => <td key={i} className={td}>{f(x)}</td>)}</tr>)}</tbody></table></div>
  );
}
