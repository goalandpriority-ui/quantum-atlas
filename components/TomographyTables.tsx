import { trueState2, repeat2, KIND_LABEL, measure1, len3, mulberry32, channel, processTomography, avgInfidelityChan } from "../lib/quantum/tomo";
import type { Kind2, V3, ChanKind } from "../lib/quantum/tomo";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

// ---- one qubit: share of estimates outside the Bloch ball
const OL = [1, 0.9, 0.5], ON = [30, 100, 1000];
export type OneRow = { len: number; v: number[] };
let oCache: OneRow[] | null = null;
export function oneRows(): OneRow[] {
  if (!oCache) oCache = OL.map((len) => {
    const th = (40 * Math.PI) / 180, t: V3 = [len * Math.sin(th), 0, len * Math.cos(th)];
    return { len, v: ON.map((N, j) => { const r = mulberry32(100 + j); let k = 0; const R = 2000; for (let i = 0; i < R; i++) if (len3(measure1(t, N, r)) > 1) k++; return k / R; }) };
  });
  return oCache;
}
export function OneTable() {
  const rows = oneRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Share of single-qubit tomography estimates whose Bloch vector is longer than 1, for a state at 40 degrees from the z axis in the x-z plane, 2,000 experiments per entry.</caption>
      <thead><tr><th className={th}>True Bloch vector length</th>{ON.map((n) => <th key={n} className={th}>N = {n}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.len}><td className={td}>{r.len}</td>{r.v.map((x, i) => <td key={i} className={td}>{(100 * x).toFixed(1)}%</td>)}</tr>)}</tbody></table></div>
  );
}

// ---- cost of full tomography
const CN = [1, 2, 3, 4, 5, 10];
export function TwoTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Cost of full state tomography with Pauli measurements: the number of measurement settings, 3 to the power n, and of independent real parameters of a density matrix, 4 to the power n minus 1. Entries are exact.</caption>
      <thead><tr><th className={th}>Qubits n</th><th className={th}>Settings 3^n</th><th className={th}>Parameters 4^n − 1</th><th className={th}>Shots at 1,000 per setting</th></tr></thead>
      <tbody>{CN.map((n) => <tr key={n}><td className={td}>{n}</td><td className={td}>{Math.pow(3, n).toLocaleString("en-US")}</td><td className={td}>{(Math.pow(4, n) - 1).toLocaleString("en-US")}</td><td className={td}>{(1000 * Math.pow(3, n)).toLocaleString("en-US")}</td></tr>)}</tbody></table></div>
  );
}

// ---- unphysical estimates by true state
const PK: Kind2[] = ["bell", "werner", "product", "classical", "mixed"], PN = [100, 1000, 10000];
export type PhysRow = { kind: Kind2; v: { unph: number; td: number; tdp: number }[] };
let pCache: PhysRow[] | null = null;
export function physRows(): PhysRow[] {
  if (!pCache) pCache = PK.map((kind) => ({ kind, v: PN.map((N) => { const a = repeat2(trueState2(kind, 0.8), N, 100, 7); return { unph: a.fracUnphysical, td: a.tdLin, tdp: a.tdProj }; }) }));
  return pCache;
}
export function PhysicalTable() {
  const rows = physRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Two-qubit tomography with linear inversion, 100 experiments per entry. Each cell: share of experiments with a negative eigenvalue, trace distance to the true state raw and after projection. The mixed-noise Bell state has 80 percent Bell fraction.</caption>
      <thead><tr><th className={th}>True state</th>{PN.map((n) => <th key={n} className={th}>N = {n}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.kind}><td className={td}>{KIND_LABEL[r.kind]}</td>{r.v.map((x, i) => <td key={i} className={td}>{(100 * x.unph).toFixed(0)}%, {x.td.toFixed(3)}, {x.tdp.toFixed(3)}</td>)}</tr>)}</tbody></table></div>
  );
}

// ---- process tomography and readout error
const PC: { label: string; kind: ChanKind; x: number }[] = [
  { label: "Depolarizing, strength 0.02", kind: "dep", x: 0.02 },
  { label: "Rotation about x by 0.1 rad", kind: "rot", x: 0.1 },
  { label: "Amplitude damping, 0.05", kind: "amp", x: 0.05 },
];
const PM = [0, 0.01, 0.02, 0.05];
export type ProcRow = { label: string; truth: number; est: number[] };
let qCache: ProcRow[] | null = null;
export function procRows(): ProcRow[] {
  if (!qCache) qCache = PC.map((c) => { const ch = channel(c.kind, c.x); return { label: c.label, truth: avgInfidelityChan(ch), est: PM.map((m) => avgInfidelityChan(processTomography(ch, 1e6, 0, m, mulberry32(9)))) }; });
  return qCache;
}
export function ProcessTable() {
  const rows = procRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Average gate infidelity found by single-qubit process tomography with a million shots per basis, against the measurement flip probability. Preparation is perfect. The true value is the infidelity of the channel itself.</caption>
      <thead><tr><th className={th}>Channel</th><th className={th}>True</th>{PM.map((m) => <th key={m} className={th}>measurement error {100 * m}%</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.label}><td className={td}>{r.label}</td><td className={td}>{r.truth.toExponential(3)}</td>{r.est.map((x, i) => <td key={i} className={td}>{x.toExponential(3)}</td>)}</tr>)}</tbody></table></div>
  );
}
