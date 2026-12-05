import { system2, system4, runHHL, overlaps, exactSolution, ampRounds } from "../lib/quantum/hhl";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

export function ClockTable() {
  const s = system2(1, 0.25, 30, 20);
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">2 by 2 system, eigenvalues 1 and 0.25, eigenvector angle 30°, b at 20°</caption>
      <thead><tr><th className={th}>Clock qubits</th><th className={th}>Grid points</th><th className={th}>Fidelity</th><th className={th}>Infidelity</th><th className={th}>Success probability</th></tr></thead>
      <tbody>{[2, 3, 4, 6, 8].map((m) => { const r = runHHL(s, m); return <tr key={m}><td className={td}>{m}</td><td className={td}>{2 ** m}</td><td className={td}>{r.fidelity.toFixed(6)}</td><td className={td}>{(1 - r.fidelity).toExponential(2)}</td><td className={td}>{r.success.toFixed(5)}</td></tr>; })}</tbody></table></div>
  );
}

export function KappaTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Eigenvalues 1 and 1/κ, six clock qubits</caption>
      <thead><tr><th className={th}>κ</th><th className={th}>Success probability</th><th className={th}>Amplification rounds</th><th className={th}>Fidelity</th></tr></thead>
      <tbody>{[2, 5, 10, 20].map((k) => { const r = runHHL(system2(1, 1 / k, 30, 20), 6); return <tr key={k}><td className={td}>{k}</td><td className={td}>{r.success.toFixed(4)}</td><td className={td}>{ampRounds(r.success).toFixed(1)}</td><td className={td}>{r.fidelity.toFixed(5)}</td></tr>; })}</tbody></table></div>
  );
}

export function FourTable() {
  const s = system4([1, 0.7, 0.4, 0.2], [1, 2, 0, -1]);
  const be = overlaps(s), ex = exactSolution(s);
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">4 by 4 system, eigenvalues 1, 0.7, 0.4, 0.2, b proportional to (1, 2, 0, −1)</caption>
      <thead><tr><th className={th}>Quantity</th><th className={th}>Values</th></tr></thead>
      <tbody>
        <tr><td className={td}>Weights of b on the eigenvectors</td><td className={td}>{be.map((b) => (b * b).toFixed(3)).join(", ")}</td></tr>
        <tr><td className={td}>Exact normalised solution</td><td className={td}>{ex.x.map((x) => x.toFixed(4)).join(", ")}</td></tr>
        {[4, 6, 8].map((m) => { const r = runHHL(s, m); return <tr key={m}><td className={td}>{m} clock qubits</td><td className={td}>fidelity {r.fidelity.toFixed(6)}, success {r.success.toFixed(4)}</td></tr>; })}
      </tbody></table></div>
  );
}

export function ScalingTable() {
  const rows: [number, number, number, number][] = [[20, 100, 10, 3], [30, 100, 10, 3], [30, 10000, 10, 3], [40, 100, 100, 6]];
  const fmt = (x: number) => x.toExponential(1);
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Scaling expressions with constants dropped. They are not runtimes.</caption>
      <thead><tr><th className={th}>log₂ N</th><th className={th}>κ</th><th className={th}>s</th><th className={th}>ε</th><th className={th}>Dense (2/3)N³</th><th className={th}>CG: s N ½√κ ln(2/ε)</th><th className={th}>HHL: s² κ² log₂N / ε</th></tr></thead>
      <tbody>{rows.map(([l, k, s, e]) => { const N = 2 ** l, eps = 10 ** -e; return <tr key={l + "-" + k + "-" + s}><td className={td}>{l}</td><td className={td}>{k}</td><td className={td}>{s}</td><td className={td}>10⁻{e}</td><td className={td}>{fmt((2 / 3) * N ** 3)}</td><td className={td}>{fmt(s * N * 0.5 * Math.sqrt(k) * Math.log(2 / eps))}</td><td className={td}>{fmt(l * s * s * k * k / eps)}</td></tr>; })}</tbody></table></div>
  );
}
