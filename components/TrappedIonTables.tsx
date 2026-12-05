import { modes, finalFidelity, rabiOverNu } from "../lib/quantum/ion";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const centre = (N: number) => Math.floor(N / 2) - 1;

type MRow = { N: number; f2: number; f3: number | null; fN: number; pos: number; sp: number };
let modesCache: MRow[] | null = null;
export function ModesTable() {
  if (!modesCache) modesCache = [2, 3, 4, 5, 6, 8, 10].map((N) => { const m = modes(N); return { N, f2: m.freq[1], f3: N > 2 ? m.freq[2] : null, fN: m.freq[N - 1], pos: m.pos[N - 1], sp: Math.min(...m.pos.slice(1).map((x, i) => x - m.pos[i])) }; });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Axial normal modes of N ions. Frequencies in units of the trap frequency, positions in units of l.</caption>
      <thead><tr><th className={th}>Ions</th><th className={th}>Second mode</th><th className={th}>Third mode</th><th className={th}>Highest mode</th><th className={th}>Outermost ion</th><th className={th}>Closest spacing</th></tr></thead>
      <tbody>{modesCache.map((r) => <tr key={r.N}><td className={td}>{r.N}</td><td className={td}>{r.f2.toFixed(4)}</td><td className={td}>{r.f3 === null ? "none" : r.f3.toFixed(4)}</td><td className={td}>{r.fN.toFixed(4)}</td><td className={td}>{r.pos.toFixed(4)}</td><td className={td}>{r.sp.toFixed(4)}</td></tr>)}</tbody></table></div>
  );
}

type GRow = { T: number; rabi: number; com: number; e0: number; e1: number; e5: number };
let gateCache: GRow[] | null = null;
export function GateTable() {
  if (!gateCache) gateCache = [5, 10, 20, 40].map((T) => { const p = { N: 2, i: 0, j: 1, eta: 0.1, T, nbar: 0 }; return { T, rabi: rabiOverNu(p), com: 1 - finalFidelity({ ...p, use: [0] }), e0: 1 - finalFidelity(p), e1: 1 - finalFidelity({ ...p, nbar: 1 }), e5: 1 - finalFidelity({ ...p, nbar: 5 }) }; });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Two ions, η = 0.1, calibrated laser power. Time in trap periods, which is microseconds when the trap frequency is 1 MHz (an example value). Errors are 1 minus the overlap with the ideal state. The centre-of-mass-only error is zero to rounding.</caption>
      <thead><tr><th className={th}>Gate time</th><th className={th}>Ω / ν</th><th className={th}>Both modes, n̄ = 0</th><th className={th}>n̄ = 1</th><th className={th}>n̄ = 5</th></tr></thead>
      <tbody>{gateCache.map((r) => <tr key={r.T}><td className={td}>{r.T}</td><td className={td}>{r.rabi.toFixed(3)}</td><td className={td}>{r.e0.toExponential(2)}</td><td className={td}>{r.e1.toExponential(2)}</td><td className={td}>{r.e5.toExponential(2)}</td></tr>)}</tbody></table></div>
  );
}

type RRow = { e: number; v: number[] };
let robustCache: RRow[] | null = null;
export function RobustTable() {
  if (!robustCache) {
    const p = { N: 2, i: 0, j: 1, T: 20, eta: 0.1, nbar: 0, use: [0] };
    robustCache = [0, 0.001, 0.002, 0.005, 0.01].map((e) => ({ e, v: [0, 1, 5].map((n) => 1 - finalFidelity({ ...p, eps: e, nbar: n })) }));
  }
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Centre-of-mass mode only, two ions, T = 20 periods. The laser power is calibrated at zero detuning error, and then the laser frequency is shifted by the amount shown (units of ν). The loop detuning itself is 0.05 ν.</caption>
      <thead><tr><th className={th}>Detuning error</th><th className={th}>n̄ = 0</th><th className={th}>n̄ = 1</th><th className={th}>n̄ = 5</th></tr></thead>
      <tbody>{robustCache.map((r) => <tr key={r.e}><td className={td}>{r.e}</td>{r.v.map((x, k) => <td key={k} className={td}>{r.e === 0 ? "0 (to rounding)" : x.toExponential(2)}</td>)}</tr>)}</tbody></table></div>
  );
}

type SRow = { N: number; cells: { err: number; rabi: number }[] };
const STs = [5, 10, 20, 40];
let speedCache: SRow[] | null = null;
export function SpeedTable() {
  if (!speedCache) speedCache = [2, 4, 6, 8, 10].map((N) => ({ N, cells: STs.map((T) => { const q = { N, i: centre(N), j: centre(N) + 1, T, eta: 0.1, nbar: 0 }; return { err: 1 - finalFidelity(q), rabi: rabiOverNu(q) }; }) }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Gate error for the two central neighbouring ions, all modes included, η = 0.1, n̄ = 0, with the carrier Rabi frequency Ω / ν in brackets. A bracketed value above 0.5 is outside the model&apos;s range.</caption>
      <thead><tr><th className={th}>Ions</th>{STs.map((T) => <th key={T} className={th}>T = {T}</th>)}</tr></thead>
      <tbody>{speedCache.map((r) => <tr key={r.N}><td className={td}>{r.N}</td>{r.cells.map((c, k) => <td key={k} className={td}>{c.err.toExponential(1)} ({c.rabi.toFixed(2)})</td>)}</tr>)}</tbody></table></div>
  );
}
