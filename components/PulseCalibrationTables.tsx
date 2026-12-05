import { pulse, idealX, avgInfidelity, rabiFirstMax, ramseySigma, ramseyBest, amplifySigma, amplifyBestN } from "../lib/quantum/pulsecal";
import type { Shape } from "../lib/quantum/pulsecal";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const fe = (x: number) => (x === 0 ? "0" : x < 0.001 ? x.toExponential(2) : x.toFixed(4));

type RRow = { r: number; w: number; t: number; p: number };
let rCache: RRow[] | null = null;
export function RabiTable() {
  if (!rCache) rCache = [0, 0.25, 0.5, 1, 2].map((r) => { const f = rabiFirstMax(10, 10 * r); return { r, w: Math.hypot(10, 10 * r), t: 1000 * f.t, p: f.p }; });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Square-pulse Rabi oscillation with a drive of 10 MHz and several detunings. A π pulse is only a π pulse on resonance.</caption>
      <thead><tr><th className={th}>Detuning ÷ Ω</th><th className={th}>Oscillation frequency (MHz)</th><th className={th}>First maximum at (ns)</th><th className={th}>Highest population</th></tr></thead>
      <tbody>{rCache.map((r) => <tr key={r.r}><td className={td}>{r.r}</td><td className={td}>{r.w.toFixed(3)}</td><td className={td}>{r.t.toFixed(2)}</td><td className={td}>{r.p.toFixed(4)}</td></tr>)}</tbody></table></div>
  );
}

const RT = [0.1, 0.5, 1, 2, 3.5355, 5, 8];
type MRow = { t: number; c: number; s: number };
let mCache: MRow[] | null = null;
export function RamseyTable() {
  if (!mCache) mCache = RT.map((t) => ({ t, c: Math.exp(-Math.pow(t / 5, 2)), s: ramseySigma(t, 5, 1000) }));
  const b = ramseyBest(5, 1000);
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Precision of a Ramsey frequency measurement with T2* = 5 µs and 1,000 shots, against the delay. The best delay is T2*/√2 = {b.tau.toFixed(2)} µs, which gives {(1000 * b.sigma).toFixed(2)} kHz.</caption>
      <thead><tr><th className={th}>Delay (µs)</th><th className={th}>Contrast</th><th className={th}>Standard error of the detuning (kHz)</th></tr></thead>
      <tbody>{mCache.map((r) => <tr key={r.t}><td className={td}>{r.t}</td><td className={td}>{r.c.toFixed(4)}</td><td className={td}>{(1000 * r.s).toFixed(2)}</td></tr>)}</tbody></table></div>
  );
}

const AN = [2, 10, 50, 100, 500, 1000, 2000];
type ARow = { n: number; v: number[] };
let aCache: ARow[] | null = null;
export function AmplifyTable() {
  if (!aCache) aCache = AN.map((n) => ({ n, v: [0.9999, 0.999, 0.99].map((c) => amplifySigma(n, c, 1000)) }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Standard error of a relative amplitude error ε with 1,000 shots, against the number of pulses N, for three values of the contrast kept per pulse. The best N is −1/ln c, which is {amplifyBestN(0.9999).toFixed(0)}, {amplifyBestN(0.999).toFixed(0)} and {amplifyBestN(0.99).toFixed(0)}.</caption>
      <thead><tr><th className={th}>N</th><th className={th}>c = 0.9999</th><th className={th}>c = 0.999</th><th className={th}>c = 0.99</th></tr></thead>
      <tbody>{aCache.map((r) => <tr key={r.n}><td className={td}>{r.n}</td>{r.v.map((x, i) => <td key={i} className={td}>{x.toExponential(2)}</td>)}</tr>)}</tbody></table></div>
  );
}

const SH: { id: Shape; label: string }[] = [{ id: "square", label: "Square" }, { id: "gaussian", label: "Gaussian" }, { id: "hann", label: "Sine-squared" }];
type PRow = { label: string; peak: number; v: number[] };
let pCache: PRow[] | null = null;
export function PulseTable() {
  if (!pCache) pCache = SH.map((s) => ({ label: s.label, peak: 0, v: [0, 1, 2, 5].map((d) => avgInfidelity(idealX(Math.PI), pulse(s.id, Math.PI, 0.05, 0, d, 400))).concat([0.01, 0.02].map((e) => avgInfidelity(idealX(Math.PI), pulse(s.id, Math.PI, 0.05, e, 0, 400)))) }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Average gate infidelity of a π pulse of 50 ns with the given detuning or amplitude error. The amplitude error costs the same for every shape.</caption>
      <thead><tr><th className={th}>Shape</th><th className={th}>δ = 0</th><th className={th}>δ = 1 MHz</th><th className={th}>δ = 2 MHz</th><th className={th}>δ = 5 MHz</th><th className={th}>ε = 1%</th><th className={th}>ε = 2%</th></tr></thead>
      <tbody>{pCache.map((r) => <tr key={r.label}><td className={td}>{r.label}</td>{r.v.map((x, i) => <td key={i} className={td}>{x < 1e-9 ? "0" : fe(x)}</td>)}</tr>)}</tbody></table></div>
  );
}
