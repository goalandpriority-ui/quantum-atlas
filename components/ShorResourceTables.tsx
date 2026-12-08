import { runStats, baseStats, order, estimate, DEFAULT_RES, fmtBig, fmtTime, log2 } from "@/lib/quantum/shorresource";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const f = (x: number, d = 1) => x.toFixed(d);

export type PeriodRow = { n: number; a: number; m: number; r: number; pExact: number };
export function periodRows(): PeriodRow[] {
  const cases: [number, number, number][] = [[15, 7, 8], [15, 7, 4], [21, 2, 10], [21, 2, 6], [35, 2, 12], [35, 2, 8]];
  return cases.map(([n, a, m]) => { const s = runStats(n, a, m); return { n, a, m, r: order(a, n), pExact: s.pExact }; });
}
export function PeriodTable() {
  const rows = periodRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Exact output distribution of the period-finding circuit, with continued-fraction recovery. A run recovers r when the smallest convergent denominator q with a^q = 1 equals r. Values were reproduced by an independent FFT calculation in Python.</caption>
      <thead><tr><th className={th}>N</th><th className={th}>Base a</th><th className={th}>Register bits m</th><th className={th}>Q = 2^m</th><th className={th}>Period r</th><th className={th}>One run recovers r</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.n + "-" + r.m}><td className={td}>{r.n}</td><td className={td}>{r.a}</td><td className={td}>{r.m}</td><td className={td}>{1 << r.m}</td><td className={td}>{r.r}</td><td className={td}>{f(100 * r.pExact, 1)}%</td></tr>)}</tbody></table></div>
  );
}

const BN = [15, 21, 35, 77, 143];
export function BasesTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">How many bases a work. A base works if the period is even and a^(r/2) is not congruent to −1 modulo N. Counted by running every base, with the true period.</caption>
      <thead><tr><th className={th}>N</th><th className={th}>Bases sharing a factor</th><th className={th}>Coprime bases</th><th className={th}>Bases that give a factor</th><th className={th}>Fraction</th></tr></thead>
      <tbody>{BN.map((n) => { const b = baseStats(n); return <tr key={n}><td className={td}>{n}</td><td className={td}>{b.lucky}</td><td className={td}>{b.coprime}</td><td className={td}>{b.good}</td><td className={td}>{f(100 * b.fraction, 1)}%</td></tr>; })}</tbody></table></div>
  );
}

const SN = [512, 1024, 2048, 3072, 4096];
export function ScalingTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">The lab&apos;s own resource model at physical error rate 1e-3, one-microsecond cycles, 3n logical qubits, 0.3 n^3 Toffoli gates, a 10 percent failure budget and 25 percent magic-state overhead. It is illustrative. Published estimates differ in design and in numbers.</caption>
      <thead><tr><th className={th}>Modulus bits</th><th className={th}>Logical qubits</th><th className={th}>Toffoli gates, log2</th><th className={th}>Distance</th><th className={th}>Physical qubits</th><th className={th}>Run time</th></tr></thead>
      <tbody>{SN.map((n) => { const e = estimate({ ...DEFAULT_RES, n }); return <tr key={n}><td className={td}>{n}</td><td className={td}>{e.logical.toLocaleString("en-US")}</td><td className={td}>{f(log2(e.toffoli))}</td><td className={td}>{e.d}</td><td className={td}>{fmtBig(e.physical)}</td><td className={td}>{fmtTime(e.seconds)}</td></tr>; })}</tbody></table></div>
  );
}

const PE = [-2.5, -3, -3.5, -4];
export function SweepTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">A 2,048-bit modulus under the same model, for four physical error rates.</caption>
      <thead><tr><th className={th}>Physical error rate</th><th className={th}>Distance</th><th className={th}>Physical qubits</th><th className={th}>Run time</th><th className={th}>Failure of one run</th></tr></thead>
      <tbody>{PE.map((pe) => { const e = estimate({ ...DEFAULT_RES, n: 2048, p: Math.pow(10, pe) }); return <tr key={pe}><td className={td}>1e{pe}</td><td className={td}>{e.d}</td><td className={td}>{fmtBig(e.physical)}</td><td className={td}>{fmtTime(e.seconds)}</td><td className={td}>{f(100 * e.failure, 1)}%</td></tr>; })}</tbody></table></div>
  );
}
