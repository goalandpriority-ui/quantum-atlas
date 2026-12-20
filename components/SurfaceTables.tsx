import { layout, physicalQubits, weightCounts, exactFailure, pseudoThreshold, LEADING_COUNTS, leadingEstimate, monteCarlo, ruleOfThumb, distanceFor, type McResult } from "../lib/quantum/surface";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const pct = (x: number, d = 2) => `${(x * 100).toFixed(d)}%`;

const mcCache = new Map<string, McResult>();
export function cachedMc(d: number, p: number, shots: number, seed: number, model: "bitflip" | "depol"): McResult {
  const k = `${d}|${p}|${shots}|${seed}|${model}`;
  let r = mcCache.get(k);
  if (!r) { r = monteCarlo(d, p, shots, seed, model); mcCache.set(k, r); }
  return r;
}

let d3cache: { total: number[]; failing: number[] } | null = null;
export const d3Counts = () => (d3cache ??= weightCounts(3, 9));
export const d3Pseudo = () => pseudoThreshold((p) => exactFailure(d3Counts(), 9, p));

export const THRESH_P = [0.04, 0.06, 0.08, 0.09, 0.10, 0.11, 0.12];
export const THRESH_D = [3, 5, 7, 9];
export const THRESH_SHOTS = 4000;
export const SCALE_P = [0.03, 0.05];
export const SCALE_SHOTS = 20000;

export function LayoutTable() {
  const ds = [3, 5, 7, 9, 11];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Rotated surface code of distance d, built by this lab’s layout code. Counts are exact.</caption>
        <thead><tr><th className={th}>Distance d</th><th className={th}>Data qubits</th><th className={th}>X checks</th><th className={th}>Z checks</th><th className={th}>Total qubits</th><th className={th}>Shortest logical operator</th><th className={th}>Errors always corrected</th></tr></thead>
        <tbody>{ds.map((d) => { const L = layout(d); return <tr key={d}><td className={td}>{d}</td><td className={`${td} font-mono`}>{L.n}</td><td className={`${td} font-mono`}>{L.xIdx.length}</td><td className={`${td} font-mono`}>{L.zIdx.length}</td><td className={`${td} font-mono`}>{physicalQubits(d)}</td><td className={`${td} font-mono`}>{d} qubits</td><td className={`${td} font-mono`}>up to {(d - 1) / 2}</td></tr>; })}</tbody>
      </table>
    </div>
  );
}

export function D3Table() {
  const c = d3Counts();
  const ps = [0.02, 0.05, 0.1];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Distance 3, bit-flip noise: every one of the 512 error patterns was decoded. Failing patterns by weight, with this decoder’s fixed tie-breaking. The failure chance is then exact: the sum over weights of (failing patterns) × p^w × (1 − p)^(9 − w).</caption>
        <thead><tr><th className={th}>Errors w</th><th className={th}>Patterns</th><th className={th}>Failing</th><th className={th}>Share failing</th></tr></thead>
        <tbody>
          {c.total.map((t, w) => <tr key={w}><td className={td}>{w}</td><td className={`${td} font-mono`}>{t}</td><td className={`${td} font-mono`}>{c.failing[w]}</td><td className={`${td} font-mono`}>{pct(c.failing[w] / t, 1)}</td></tr>)}
        </tbody>
        <tfoot>
          {ps.map((p) => { const f = exactFailure(c, 9, p); return <tr key={p}><td className={`${td} text-ink-soft`} colSpan={2}>Exact logical failure at p = {p}</td><td className={`${td} font-mono`}>{f.toFixed(5)}</td><td className={`${td} font-mono`}>{f < p ? "better than one bare qubit" : "worse than one bare qubit"}</td></tr>; })}
          <tr><td className={`${td} text-ink-soft`} colSpan={2}>Break-even with one bare qubit (f(p) = p)</td><td className={`${td} font-mono`} colSpan={2}>p = {d3Pseudo().toFixed(4)}</td></tr>
        </tfoot>
      </table>
    </div>
  );
}

export function LeadingTable() {
  const ds = [3, 5, 7];
  const p = 0.03;
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">The smallest number of errors the decoder can fail on is (d + 1)/2, and every pattern of fewer errors is corrected. All patterns of that weight were enumerated. Leading-order failure ≈ failing × p^w × (1 − p)^(n − w), shown at p = {p}. Counts depend on the decoder’s fixed tie-breaking.</caption>
        <thead><tr><th className={th}>d</th><th className={th}>Smallest failing weight</th><th className={th}>Patterns of that weight</th><th className={th}>Failing</th><th className={th}>Share failing</th><th className={th}>Leading-order failure at p = {p}</th></tr></thead>
        <tbody>{ds.map((d) => { const c = LEADING_COUNTS[d]; return <tr key={d}><td className={td}>{d}</td><td className={`${td} font-mono`}>{c.w}</td><td className={`${td} font-mono`}>{c.total.toLocaleString()}</td><td className={`${td} font-mono`}>{c.failing.toLocaleString()}</td><td className={`${td} font-mono`}>{pct(c.failing / c.total, 1)}</td><td className={`${td} font-mono`}>{leadingEstimate(c.w, c.failing, d * d, p).toExponential(2)}</td></tr>; })}</tbody>
      </table>
    </div>
  );
}

export function ThresholdTable() {
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Bit-flip noise, perfect measurements. Logical failure rate per round from this page’s own simulation: {THRESH_SHOTS.toLocaleString()} shots per cell, fixed seeds, so the statistical error is about ±0.5 percentage points. A lower rate at larger d means the code is below threshold at that p.</caption>
        <thead><tr><th className={th}>Physical p</th>{THRESH_D.map((d) => <th key={d} className={th}>d = {d}</th>)}<th className={th}>Best d</th></tr></thead>
        <tbody>{THRESH_P.map((p) => {
          const rs = THRESH_D.map((d) => cachedMc(d, p, THRESH_SHOTS, 1000 + d, "bitflip"));
          const best = THRESH_D[rs.reduce((bi, r, i) => (r.rate < rs[bi].rate ? i : bi), 0)];
          return <tr key={p}><td className={`${td} font-mono`}>{p.toFixed(2)}</td>{rs.map((r, i) => <td key={i} className={`${td} font-mono`}>{pct(r.rate, 1)}</td>)}<td className={`${td} font-mono`}>{best}</td></tr>;
        })}</tbody>
      </table>
    </div>
  );
}

export function ScalingTable() {
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Bit-flip noise below threshold. Logical failure rate from {SCALE_SHOTS.toLocaleString()} shots per cell (fixed seeds), with the number of failures seen in brackets. A cell with fewer than 10 failures is a rough guide only. Λ is the rate at distance d divided by the rate at d + 2.</caption>
        <thead><tr><th className={th}>Physical p</th><th className={th}>Distance</th><th className={th}>Logical rate</th><th className={th}>Failures seen</th><th className={th}>Λ to next distance</th></tr></thead>
        <tbody>{SCALE_P.flatMap((p) => THRESH_D.map((d, i) => {
          const r = cachedMc(d, p, SCALE_SHOTS, 2000 + d, "bitflip");
          const nx = i + 1 < THRESH_D.length ? cachedMc(THRESH_D[i + 1], p, SCALE_SHOTS, 2000 + THRESH_D[i + 1], "bitflip") : null;
          return <tr key={`${p}-${d}`}><td className={`${td} font-mono`}>{i === 0 ? p.toFixed(2) : ""}</td><td className={td}>{d}</td><td className={`${td} font-mono`}>{r.rate.toExponential(2)}</td><td className={`${td} font-mono`}>{r.fails}{r.fails < 10 ? " (few)" : ""}</td><td className={`${td} font-mono`}>{nx && nx.fails > 0 ? (r.rate / nx.rate).toFixed(2) : "–"}</td></tr>;
        }))}</tbody>
      </table>
    </div>
  );
}

export function ResourceTable() {
  const ps = [0.001, 0.003];
  const targets = [1e-6, 1e-9, 1e-12];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Rule of thumb, not a simulation: logical error per round ≈ 0.1 × (p / 0.01)^((d + 1)/2), with a circuit-level threshold of about 1%, round numbers chosen for this page and compared with published fits in the guide. Smallest odd distance that meets the target, and the qubits one logical qubit then occupies (2d² − 1). Real overheads are larger: routing space, magic states and decoding are not counted.</caption>
        <thead><tr><th className={th}>Physical p</th><th className={th}>Target logical error</th><th className={th}>Distance</th><th className={th}>Qubits per logical qubit</th><th className={th}>Predicted rate at that distance</th></tr></thead>
        <tbody>{ps.flatMap((p) => targets.map((t, i) => { const d = distanceFor(t, p); return <tr key={`${p}-${t}`}><td className={`${td} font-mono`}>{i === 0 ? p : ""}</td><td className={`${td} font-mono`}>{t.toExponential(0)}</td><td className={`${td} font-mono`}>{d ?? "none"}</td><td className={`${td} font-mono`}>{d ? physicalQubits(d).toLocaleString() : "–"}</td><td className={`${td} font-mono`}>{d ? ruleOfThumb(p, d).toExponential(1) : "–"}</td></tr>; }))}</tbody>
      </table>
    </div>
  );
}
