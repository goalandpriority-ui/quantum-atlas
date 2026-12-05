import { mziVisibility, nsGate, czPost, allPhotonsSurvive } from "../lib/quantum/photonic";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

type MRow = { r1: number; r2: number; vis: number };
let mCache: MRow[] | null = null;
export function MziTable() {
  if (!mCache) mCache = ([[0.5, 0.5], [0.45, 0.55], [0.4, 0.5], [0.4, 0.6], [0.3, 0.5], [0.2, 0.5], [0.1, 0.5]] as [number, number][]).map(([r1, r2]) => ({ r1, r2, vis: mziVisibility(r1, r2) }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Fringe visibility of a Mach-Zehnder interferometer with two beam splitters of the given reflectivities.</caption>
      <thead><tr><th className={th}>First reflectivity</th><th className={th}>Second reflectivity</th><th className={th}>Fringe visibility</th><th className={th}>Fraction that cannot be switched off (1 − visibility)</th></tr></thead>
      <tbody>{mCache.map((r, i) => <tr key={i}><td className={td}>{r.r1}</td><td className={td}>{r.r2}</td><td className={td}>{r.vis.toFixed(4)}</td><td className={td}>{(1 - r.vis).toExponential(2)}</td></tr>)}</tbody></table></div>
  );
}

type NRow = { d: number; succ: number; fid: number; f: number[] };
let nCache: NRow[] | null = null;
export function NsTable() {
  if (!nCache) nCache = [0, 0.02, 0.05, 0.1, 0.2].map((d) => { const r = nsGate([1, 1, 1], d); return { d, succ: r.success, fid: r.fidelity, f: r.factors }; });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Nonlinear-sign gate with input (|0⟩ + |1⟩ + |2⟩)/√3 and a rotation of the two extra modes by the error angle. Ideal factors are 0.5, 0.5, −0.5.</caption>
      <thead><tr><th className={th}>Error angle (rad)</th><th className={th}>Factors for 0, 1, 2 photons</th><th className={th}>Success probability</th><th className={th}>Infidelity</th></tr></thead>
      <tbody>{nCache.map((r) => <tr key={r.d}><td className={td}>{r.d}</td><td className={td}>{r.f.map((x) => x.toFixed(4)).join("  ")}</td><td className={td}>{r.succ.toFixed(4)}</td><td className={td}>{Math.max(0, 1 - r.fid).toExponential(2)}</td></tr>)}</tbody></table></div>
  );
}

type CRow = { label: string; p: number; f: number };
let cCache: CRow[] | null = null;
export function CzTable() {
  if (!cCache) {
    const s = Math.sqrt(1 / 3);
    cCache = [
      ...[1, 0.99, 0.95, 0.9, 0.5, 0].map((v) => { const r = czPost(1 / 3, s, v); return { label: `Ideal splitter, photon overlap ${v}`, p: r.success, f: r.fidelity }; }),
      ...[0.3, 0.32, 0.36, 0.4].map((T) => { const r = czPost(T, s, 1); return { label: `Transmissivity ${T}, dimming fixed at the ideal value, identical photons`, p: r.success, f: r.fidelity }; }),
    ];
  }
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Post-selected controlled-Z gate on input |+⟩|+⟩. Success is the probability of finding one photon in each qubit. Fidelity is with the ideal entangled output.</caption>
      <thead><tr><th className={th}>Setting</th><th className={th}>Success probability</th><th className={th}>Fidelity</th></tr></thead>
      <tbody>{cCache.map((r) => <tr key={r.label}><td className={td}>{r.label}</td><td className={td}>{r.p.toFixed(4)}</td><td className={td}>{r.f.toFixed(4)}</td></tr>)}</tbody></table></div>
  );
}

const LN = [2, 10, 50], LD = [10, 50], LL = [0.001, 0.01, 0.05];
let lCache: { n: number; d: number; v: number[] }[] | null = null;
export function LossTable() {
  if (!lCache) lCache = LN.flatMap((n) => LD.map((d) => ({ n, d, v: LL.map((l) => allPhotonsSurvive(n, d, l)) })));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Probability that every photon survives, for the given number of photons, each passing through the given number of components, with equal independent loss per component.</caption>
      <thead><tr><th className={th}>Photons</th><th className={th}>Components each</th>{LL.map((l) => <th key={l} className={th}>Loss {(100 * l).toFixed(1)}% per component</th>)}</tr></thead>
      <tbody>{lCache.map((r) => <tr key={`${r.n}-${r.d}`}><td className={td}>{r.n}</td><td className={td}>{r.d}</td>{r.v.map((x, k) => <td key={k} className={td}>{x < 0.001 ? x.toExponential(1) : x.toFixed(3)}</td>)}</tr>)}</tbody></table></div>
  );
}
