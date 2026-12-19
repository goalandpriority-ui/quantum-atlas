import { meanHop, sweepHop, crossingR, qFromInfidelity, blocksFor, hopEstimate, publishedLevel, PT_HEAVY } from "../lib/quantum/qv";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

const MN = [2, 3, 4, 5], MC = [1000, 600, 300, 200];
export type ModelRow = { n: number; N: number; blocks: number; ideal: number };
let mCache: ModelRow[] | null = null;
export function modelRows(): ModelRow[] {
  if (!mCache) mCache = MN.map((n, i) => ({ n, N: MC[i], blocks: blocksFor(n), ideal: meanHop(n, MC[i], 9, 0, 0).ideal }));
  return mCache;
}
export function ModelTable() {
  const rows = modelRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Mean ideal heavy output probability of the model circuits (n qubits, n layers), over the number of circuits shown. For large circuits that look like random states the value approaches (1 + ln 2)/2, which is {PT_HEAVY.toFixed(3)}.</caption>
      <thead><tr><th className={th}>Qubits n</th><th className={th}>Two-qubit blocks</th><th className={th}>Circuits averaged</th><th className={th}>Mean ideal heavy output probability</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.n}><td className={td}>{r.n}</td><td className={td}>{r.blocks}</td><td className={td}>{r.N}</td><td className={td}>{r.ideal.toFixed(3)}</td></tr>)}</tbody></table></div>
  );
}

const NR = [0.005, 0.02, 0.05, 0.1];
export type NoiseRow = { n: number; v: number[] };
let nCache: NoiseRow[] | null = null;
export function noiseRows(): NoiseRow[] {
  if (!nCache) nCache = MN.map((n) => ({ n, v: sweepHop(n, 40, 11, NR.map(qFromInfidelity), 0).noisy }));
  return nCache;
}
export function NoiseTable() {
  const rows = noiseRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Mean heavy output probability with noise, 40 circuits per entry, no readout error. r is the average infidelity of each two-qubit block. Entries below 0.667 would fail.</caption>
      <thead><tr><th className={th}>Qubits n</th>{NR.map((r) => <th key={r} className={th}>r = {r}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.n}><td className={td}>{r.n}</td>{r.v.map((x, i) => <td key={i} className={td}>{x.toFixed(3)}</td>)}</tr>)}</tbody></table></div>
  );
}

export type CrossRow = { n: number; mean: number; margin: number; published: number };
let cCache: CrossRow[] | null = null;
export function crossRows(): CrossRow[] {
  if (!cCache) cCache = MN.map((n) => ({ n, mean: crossingR(n, 40, 13, 2 / 3, 0), margin: crossingR(n, 40, 13, 2 / 3 + 2 * Math.sqrt((2 / 9) / 10000), 0), published: crossingR(n, 40, 13, publishedLevel(200), 0) }));
  return cCache;
}
export function StatsTable() {
  const rows = crossRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Block infidelity at which the mean heavy output probability falls to two thirds, and to the level where the pass test with 10,000 shots in total fails (two thirds plus two standard errors, about 0.676), and where the published test of Cross et al. with 200 circuits fails, at a mean of about {publishedLevel(200).toFixed(3)} whatever the shots. The same 40 circuits are used for all three.</caption>
      <thead><tr><th className={th}>Qubits n</th><th className={th}>Mean reaches 2/3 at r =</th><th className={th}>Lab test fails at r =</th><th className={th}>Published test, 200 circuits, fails at r =</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.n}><td className={td}>{r.n}</td><td className={td}>{r.mean.toFixed(4)}</td><td className={td}>{r.margin.toFixed(4)}</td><td className={td}>{r.published.toFixed(4)}</td></tr>)}</tbody></table></div>
  );
}

const SR = [0.02, 0.05];
export type ScaleRow = { n: number; G: number; v: { r: number; exact: number; est: number }[] };
let sCache: ScaleRow[] | null = null;
export function scaleRows(): ScaleRow[] {
  if (!sCache) sCache = [3, 4, 5].map((n) => {
    const s = sweepHop(n, 40, 11, SR.map(qFromInfidelity), 0);
    return { n, G: blocksFor(n), v: SR.map((r, j) => ({ r, exact: s.noisy[j], est: hopEstimate(s.ideal, qFromInfidelity(r), blocksFor(n)) })) };
  });
  return sCache;
}
export function ScaleTable() {
  const rows = scaleRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Exact mean heavy output probability against the crude estimate 1/2 + (ideal − 1/2)(1 − q)^G, where q = 4r/3 and G is the number of blocks. Same 40 circuits for both.</caption>
      <thead><tr><th className={th}>Qubits n</th><th className={th}>Blocks G</th>{SR.map((r) => <th key={r} className={th}>r = {r}, exact and estimate</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.n}><td className={td}>{r.n}</td><td className={td}>{r.G}</td>{r.v.map((x, i) => <td key={i} className={td}>{x.exact.toFixed(3)} and {x.est.toFixed(3)}</td>)}</tr>)}</tbody></table></div>
  );
}
