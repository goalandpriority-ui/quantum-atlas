import { blockadeEvolve, czGate, loadTail, allSurvive } from "../lib/quantum/rydberg";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

type BRow = { v: number; rr: number; w: number; t: number };
let bCache: BRow[] | null = null;
export function BlockadeTable() {
  if (!bCache) {
    const ts = Array.from({ length: 1201 }, (_, i) => i * 0.01);
    bCache = [0, 1, 3, 10, 30].map((v) => { const a = blockadeEvolve(v, ts); const w = a.w.slice(0, 500), mw = Math.max(...w); return { v, rr: Math.max(...a.rr), w: mw, t: ts[w.indexOf(mw)] }; });
  }
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Two atoms driven together on resonance, time in units of 1/Ω. The first maximum of the shared state is searched in the first 5 units, and the highest doubly excited probability over 12 units.</caption>
      <thead><tr><th className={th}>V / Ω</th><th className={th}>Highest P(both excited)</th><th className={th}>First maximum of the shared state</th><th className={th}>Time of it</th></tr></thead>
      <tbody>{bCache.map((r) => <tr key={r.v}><td className={td}>{r.v}</td><td className={td}>{r.rr.toFixed(4)}</td><td className={td}>{r.w.toFixed(4)}</td><td className={td}>{r.t.toFixed(2)}</td></tr>)}</tbody></table></div>
  );
}

type GRow = { om: number; T: number; tot: number; dec: number; blk: number; ratio: number };
let gCache: GRow[] | null = null;
export function GateTable() {
  if (!gCache) gCache = [0.5, 1, 2, 5, 10, 20].map((om) => ({ om, T: czGate({ omegaMHz: om, vMHz: 50, tauUs: 100 }).gateTimeUs, tot: 1 - czGate({ omegaMHz: om, vMHz: 50, tauUs: 100 }).fidelity, dec: 1 - czGate({ omegaMHz: om, vMHz: 1e5, tauUs: 100 }).fidelity, blk: 1 - czGate({ omegaMHz: om, vMHz: 50, tauUs: 1e9 }).fidelity, ratio: 50 / om }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Three-pulse controlled-phase gate with V/2π = 50 MHz and a Rydberg lifetime of 100 µs (example values). Rabi frequencies are Ω/2π.</caption>
      <thead><tr><th className={th}>Ω/2π (MHz)</th><th className={th}>V / Ω</th><th className={th}>Gate time (µs)</th><th className={th}>Total error</th><th className={th}>Decay only</th><th className={th}>Blockade only</th></tr></thead>
      <tbody>{gCache.map((r) => <tr key={r.om}><td className={td}>{r.om}</td><td className={td}>{r.ratio.toFixed(0)}</td><td className={td}>{r.T.toFixed(2)}</td><td className={td}>{r.tot.toExponential(2)}</td><td className={td}>{r.dec.toExponential(2)}</td><td className={td}>{r.blk.toExponential(2)}</td></tr>)}</tbody></table></div>
  );
}

type TRow = { v: number; om: number; err: number; T: number; ratio: number };
let tCache: TRow[] | null = null;
export function TradeoffTable() {
  if (!tCache) tCache = [10, 20, 50, 100, 200, 300].map((v) => {
    let best = 1, bo = 0;
    for (let i = 0; i <= 200; i++) { const o = Math.pow(10, -0.5 + (i * 2) / 200); const e = 1 - czGate({ omegaMHz: o, vMHz: v, tauUs: 100 }).fidelity; if (e < best) { best = e; bo = o; } }
    return { v, om: bo, err: best, T: 2 / bo, ratio: v / bo };
  });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Best Rabi frequency for a fixed interaction V, with a 100 µs Rydberg lifetime (example). Search over 201 log-spaced values from 0.3 to 30 MHz.</caption>
      <thead><tr><th className={th}>V/2π (MHz)</th><th className={th}>Best Ω/2π (MHz)</th><th className={th}>V / Ω there</th><th className={th}>Gate time (µs)</th><th className={th}>Error</th></tr></thead>
      <tbody>{tCache.map((r) => <tr key={r.v}><td className={td}>{r.v}</td><td className={td}>{r.om.toFixed(2)}</td><td className={td}>{r.ratio.toFixed(1)}</td><td className={td}>{r.T.toFixed(2)}</td><td className={td}>{r.err.toExponential(2)}</td></tr>)}</tbody></table></div>
  );
}

type ARow = { n: number; m95: number; two: number; s: number[] };
let aCache: ARow[] | null = null;
export function ArrayTable() {
  if (!aCache) aCache = [50, 100, 200].map((n) => { let m = n; while (loadTail(m, 0.5, n) < 0.95) m++; return { n, m95: m, two: loadTail(2 * n, 0.5, n), s: [0.99, 0.995, 0.999].map((s) => allSurvive(n, s)) }; });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Each tweezer loads with probability 0.5 (an example value). Tweezers needed for a 95 percent chance of at least the required number of atoms, the chance with exactly twice as many tweezers, and the probability that all atoms survive one image at three per-atom survival rates.</caption>
      <thead><tr><th className={th}>Atoms needed</th><th className={th}>Tweezers for 95%</th><th className={th}>P(enough) with 2N tweezers</th><th className={th}>All survive, 0.99</th><th className={th}>0.995</th><th className={th}>0.999</th></tr></thead>
      <tbody>{aCache.map((r) => <tr key={r.n}><td className={td}>{r.n}</td><td className={td}>{r.m95}</td><td className={td}>{r.two.toFixed(3)}</td>{r.s.map((x, k) => <td key={k} className={td}>{x.toFixed(3)}</td>)}</tr>)}</tbody></table></div>
  );
}
