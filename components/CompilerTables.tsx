import { benchmark, compile, toNative, stats, successEstimate, BENCH_LABEL, TOPO_LABEL } from "../lib/quantum/qc";
import type { Bench, Topo, Level } from "../lib/quantum/qc";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

const GATES: { label: string; n: number; g: string; q: number[]; a?: number }[] = [
  { label: "Hadamard", n: 1, g: "h", q: [0] },
  { label: "X", n: 1, g: "x", q: [0] },
  { label: "S", n: 1, g: "s", q: [0] },
  { label: "T", n: 1, g: "t", q: [0] },
  { label: "Controlled-Z", n: 2, g: "cz", q: [0, 1] },
  { label: "Controlled phase (0.8 rad)", n: 2, g: "cp", q: [0, 1], a: 0.8 },
  { label: "SWAP", n: 2, g: "swap", q: [0, 1] },
  { label: "Toffoli", n: 3, g: "ccx", q: [0, 1, 2] },
];
export type GateRow = { label: string; cx: number; rz: number; sx: number; depth: number };
let gCache: GateRow[] | null = null;
export function gateRows(): GateRow[] {
  if (!gCache) gCache = GATES.map((x) => { const s = stats(toNative({ n: x.n, ops: [{ g: x.g, q: x.q, a: x.a }] }, 0)); return { label: x.label, cx: s.cx, rz: s.rz, sx: s.sx, depth: s.depth }; });
  return gCache;
}
export function GateTable() {
  const rows = gateRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Native gate counts after translating one gate to rz, sx and cx at optimisation level 0. The decompositions are standard ones and not the cheapest possible.</caption>
      <thead><tr><th className={th}>Gate</th><th className={th}>cx</th><th className={th}>rz</th><th className={th}>sx</th><th className={th}>Depth</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.label}><td className={td}>{r.label}</td><td className={td}>{r.cx}</td><td className={td}>{r.rz}</td><td className={td}>{r.sx}</td><td className={td}>{r.depth}</td></tr>)}</tbody></table></div>
  );
}

const BS: Bench[] = ["ghz", "qft", "toffoli", "random"], LV: Level[] = [0, 1, 2];
export type OptRow = { kind: Bench; v: { cx: number; one: number; depth: number }[] };
let oCache: OptRow[] | null = null;
export function optRows(): OptRow[] {
  if (!oCache) oCache = BS.map((kind) => ({ kind, v: LV.map((l) => { const s = stats(toNative(benchmark(kind, 4, 1), l)); return { cx: s.cx, one: s.rz + s.sx, depth: s.depth }; }) }));
  return oCache;
}
export function OptimizeTable() {
  const rows = optRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Four-qubit circuits at the three optimisation levels, all-to-all connectivity. Each cell: cx, one-qubit gates, depth.</caption>
      <thead><tr><th className={th}>Circuit</th>{LV.map((l) => <th key={l} className={th}>Level {l}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.kind}><td className={td}>{BENCH_LABEL[r.kind]}</td>{r.v.map((x, i) => <td key={i} className={td}>{x.cx}, {x.one}, {x.depth}</td>)}</tr>)}</tbody></table></div>
  );
}

const TP: Topo[] = ["all", "line", "ring", "star"];
export type RouteRow = { kind: Bench; v: { swaps: number; cx: number; cx20: number; ok1: number; ok20: number }[] };
let rCache: RouteRow[] | null = null;
export function routeRows(): RouteRow[] {
  if (!rCache) rCache = BS.map((kind) => ({ kind, v: TP.map((t) => { const c = benchmark(kind, 5, 1); const a = compile(c, t, 2, 1, 3), b = compile(c, t, 2, 20, 3); return { swaps: a.swaps, cx: a.stats.cx, cx20: b.stats.cx, ok1: successEstimate(a.stats, 0.0003, 0.01), ok20: successEstimate(b.stats, 0.0003, 0.01) }; }) }));
  return rCache;
}
export function RouteTable() {
  const rows = routeRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Five-qubit circuits routed onto four coupling maps. Each cell: SWAPs inserted with the identity layout, cx after optimisation with that layout, and cx with the best of 20 layouts.</caption>
      <thead><tr><th className={th}>Circuit</th>{TP.map((t) => <th key={t} className={th}>{TOPO_LABEL[t]}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.kind}><td className={td}>{BENCH_LABEL[r.kind]}</td>{r.v.map((x, i) => <td key={i} className={td}>{x.swaps}, {x.cx}, {x.cx20}</td>)}</tr>)}</tbody></table></div>
  );
}

export function SuccessTable() {
  const rows = routeRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">First-order estimate of the probability that a five-qubit circuit runs without error, for a two-qubit error of 1 percent and a one-qubit error of 0.03 percent per sx gate, with the identity layout and with the best of 20 layouts. This is an estimate and not a simulation of a device.</caption>
      <thead><tr><th className={th}>Circuit</th>{TP.map((t) => <th key={t} className={th}>{TOPO_LABEL[t]}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.kind}><td className={td}>{BENCH_LABEL[r.kind]}</td>{r.v.map((x, i) => <td key={i} className={td}>{x.ok1.toFixed(3)} and {x.ok20.toFixed(3)}</td>)}</tr>)}</tbody></table></div>
  );
}
