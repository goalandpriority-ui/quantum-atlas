import { spectrum, levelDispersion, dispersionApprox, piPulseErrors, idleFidelity, twoPi } from "../lib/quantum/transmon";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

export function SpectrumTable() {
  const rs = [1, 5, 10, 20, 50, 100];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Exact charge-basis diagonalisation, energies in units of EC. Frequencies in GHz assume EC = 0.3 GHz.</caption>
      <thead><tr><th className={th}>EJ / EC</th><th className={th}>f01 / EC</th><th className={th}>f01 (GHz)</th><th className={th}>α / EC</th><th className={th}>|α| / f01</th><th className={th}>Peak-to-peak dispersion of f01 / EC</th></tr></thead>
      <tbody>{rs.map((r) => { const s = spectrum(r, 1); return <tr key={r}><td className={td}>{r}</td><td className={td}>{s.f01.toFixed(3)}</td><td className={td}>{(0.3 * s.f01).toFixed(2)}</td><td className={td}>{s.alpha.toFixed(3)}</td><td className={td}>{(100 * Math.abs(s.alpha / s.f01)).toFixed(1)}%</td><td className={td}>{Math.abs(s.disp01).toExponential(2)}</td></tr>; })}</tbody></table></div>
  );
}

export function DispersionTable() {
  const rs = [10, 20, 50, 100];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Charge dispersion of the ground level and of level 1 (peak-to-peak over ng, units of EC): exact against the large-ratio formula of Koch et al. (2007), Eq. (5)</caption>
      <thead><tr><th className={th}>EJ / EC</th><th className={th}>Level 0 exact</th><th className={th}>Level 0 formula</th><th className={th}>Ratio</th><th className={th}>Level 1 exact</th><th className={th}>Level 1 formula</th><th className={th}>Ratio</th></tr></thead>
      <tbody>{rs.map((r) => { const e0 = levelDispersion(r, 1, 0), a0 = dispersionApprox(r, 1, 0), e1 = levelDispersion(r, 1, 1), a1 = dispersionApprox(r, 1, 1); return <tr key={r}><td className={td}>{r}</td><td className={td}>{e0.toExponential(2)}</td><td className={td}>{a0.toExponential(2)}</td><td className={td}>{(e0 / a0).toFixed(3)}</td><td className={td}>{e1.toExponential(2)}</td><td className={td}>{a1.toExponential(2)}</td><td className={td}>{(e1 / a1).toFixed(3)}</td></tr>; })}</tbody></table></div>
  );
}

export function PulseTable() {
  const tgs = [5, 10, 20, 40];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Gaussian π pulse on a three-level transmon with α = −300 MHz, starting from |0⟩ (rotating-frame RWA model)</caption>
      <thead><tr><th className={th}>Pulse length (ns)</th><th className={th}>Plain P(|1⟩)</th><th className={th}>Plain leakage P(|2⟩)</th><th className={th}>DRAG P(|1⟩)</th><th className={th}>DRAG leakage P(|2⟩)</th></tr></thead>
      <tbody>{tgs.map((tg) => { const a = piPulseErrors({ tg, alpha: -twoPi * 0.3, drag: 0 }), b = piPulseErrors({ tg, alpha: -twoPi * 0.3, drag: 1 }); return <tr key={tg}><td className={td}>{tg}</td><td className={td}>{a.p1.toFixed(5)}</td><td className={td}>{a.leak.toExponential(2)}</td><td className={td}>{b.p1.toFixed(5)}</td><td className={td}>{b.leak.toExponential(2)}</td></tr>; })}</tbody></table></div>
  );
}

export function BudgetTable() {
  const tgs = [8, 12, 24, 48, 96], cases: [number, number][] = [[50, 50], [200, 200]];
  const err = (tg: number) => 1 - piPulseErrors({ tg, alpha: -twoPi * 0.3, drag: 1 }).p1;
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Pulse error (DRAG, |α| = 300 MHz) plus idle-decoherence error, for two choices of T1 = T2. This is a simple estimate and not a randomised-benchmarking prediction.</caption>
      <thead><tr><th className={th}>Pulse length (ns)</th><th className={th}>Pulse error</th>{cases.map(([a, b]) => <th key={a} className={th}>Decoherence, T1 = T2 = {a} µs</th>)}{cases.map(([a]) => <th key={a} className={th}>Total, {a} µs</th>)}</tr></thead>
      <tbody>{tgs.map((tg) => { const pe = err(tg), co = cases.map(([a, b]) => 1 - idleFidelity(tg, a * 1000, b * 1000)); return <tr key={tg}><td className={td}>{tg}</td><td className={td}>{pe.toExponential(2)}</td>{co.map((c, i) => <td key={i} className={td}>{c.toExponential(2)}</td>)}{co.map((c, i) => <td key={i} className={td}>{(pe + c).toExponential(2)}</td>)}</tr>; })}</tbody></table></div>
  );
}
