import { COINS, lineWalk, classicalLine, cycleWalk, classicalCycle, cycleTimeAverage, ctqwCycle, ctrwCycle, displacementVariance } from "../lib/quantum/walk";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;

export function CoinTable() {
  const f = (x: number) => (Math.abs(x) < 1e-12 ? "0" : x.toFixed(4));
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">The coins in the lab, as 2 × 2 matrices acting on (left, right). Hadamard is the standard choice.</caption>
        <thead><tr><th className={th}>Coin</th><th className={th}>Row 1</th><th className={th}>Row 2</th><th className={th}>Effect</th></tr></thead>
        <tbody>
          {COINS.map((c) => (
            <tr key={c.id}>
              <td className={td}>{c.label}</td><td className={`${td} font-mono`}>{f(c.m[0])}, {f(c.m[1])}</td><td className={`${td} font-mono`}>{f(c.m[2])}, {f(c.m[3])}</td>
              <td className={td}>{c.id === "hadamard" ? "Mixes the two directions evenly, with a sign" : c.id === "identity" ? "No mixing: the walker runs in a straight line" : c.id === "grover" ? "Swaps directions each step: the walker bounces" : "Partial mixing: keeps its direction more often, edges farther out"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FirstStepsTable() {
  const rows = [1, 2, 3, 4].map((t) => lineWalk(t, "hadamard", "left"));
  const cols = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Hadamard walk from |L⟩: chance at each site after t steps. Exact, from the lab’s simulator. Note the lopsided shape and the zeros.</caption>
        <thead><tr><th className={th}>t</th>{cols.map((x) => <th key={x} className={`${th} font-mono`}>x = {x}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}><td className={td}>{i + 1}</td>{cols.map((x) => { const k = r.xs.indexOf(x); const p = k < 0 ? 0 : r.prob[k]; return <td key={x} className={`${td} font-mono`}>{p < 1e-12 ? "0" : p.toFixed(4)}</td>; })}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SpreadTable() {
  const ts = [10, 25, 50, 100, 200, 400];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Spread (standard deviation) of the Hadamard walk with the balanced start, against a classical walk. Computed by the lab’s simulator.</caption>
        <thead><tr><th className={th}>Steps t</th><th className={th}>Quantum</th><th className={th}>Quantum / t</th><th className={th}>Classical (√t)</th><th className={th}>Ratio</th></tr></thead>
        <tbody>
          {ts.map((t) => { const r = lineWalk(t, "hadamard", "symmetric"); const c = Math.sqrt(t); return (
            <tr key={t}><td className={td}>{t}</td><td className={`${td} font-mono`}>{r.sigma.toFixed(2)}</td><td className={`${td} font-mono`}>{(r.sigma / t).toFixed(4)}</td><td className={`${td} font-mono`}>{c.toFixed(2)}</td><td className={`${td} font-mono`}>{(r.sigma / c).toFixed(2)}</td></tr>
          ); })}
        </tbody>
      </table>
    </div>
  );
}

export function TailTable() {
  const t = 100, ds = [10, 20, 30, 50];
  const q = lineWalk(t, "hadamard", "symmetric");
  const c = classicalLine(t);
  const tail = (xs: number[], p: number[], d: number) => p.reduce((s, v, i) => (Math.abs(xs[i]) >= d ? s + v : s), 0);
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">After {t} steps: chance of being at least d sites from the start.</caption>
        <thead><tr><th className={th}>Distance d</th><th className={th}>Quantum</th><th className={th}>Classical</th></tr></thead>
        <tbody>{ds.map((d) => <tr key={d}><td className={td}>{d}</td><td className={`${td} font-mono`}>{pct(tail(q.xs, q.prob, d), 2)}</td><td className={`${td} font-mono`}>{pct(tail(c.xs, c.prob, d), 4)}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export function CycleTable() {
  const n = 11, ts = [5, 10, 25, 50, 100, 200];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Ring of {n} sites, Hadamard coin, balanced start. Distance from the uniform distribution (total variation).</caption>
        <thead><tr><th className={th}>Steps t</th><th className={th}>Quantum at step t</th><th className={th}>Classical at step t</th><th className={th}>Quantum, averaged over steps 0 to t</th></tr></thead>
        <tbody>
          {ts.map((t) => (
            <tr key={t}><td className={td}>{t}</td><td className={`${td} font-mono`}>{cycleWalk(n, t, "hadamard", "symmetric").tv.toFixed(4)}</td><td className={`${td} font-mono`}>{classicalCycle(n, t).tv.toFixed(4)}</td><td className={`${td} font-mono`}>{cycleTimeAverage(n, t, "hadamard", "symmetric").tv.toFixed(4)}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CtqwTable() {
  const ts = [2, 5, 10, 20];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Continuous-time walk on a 512-site ring (no wrap-around at these times). Variance of the displacement from site 0.</caption>
        <thead><tr><th className={th}>Time t</th><th className={th}>Quantum</th><th className={th}>2t²</th><th className={th}>Classical</th><th className={th}>2t</th></tr></thead>
        <tbody>
          {ts.map((t) => (
            <tr key={t}><td className={td}>{t}</td><td className={`${td} font-mono`}>{displacementVariance(ctqwCycle(512, t)).variance.toFixed(2)}</td><td className={`${td} font-mono`}>{2 * t * t}</td><td className={`${td} font-mono`}>{displacementVariance(ctrwCycle(512, t)).variance.toFixed(2)}</td><td className={`${td} font-mono`}>{2 * t}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
