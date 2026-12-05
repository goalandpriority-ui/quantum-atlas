import { randomCircuit, run, probs, porterThomas, xebExact, noisyDistribution, predictedFidelity, droppedDistribution, cutDistribution, memoryBytes } from "../lib/quantum/rcs";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;

let ptCache: { d: number; coll: number; def: number; self: number }[] | null = null;
export function DepthTable() {
  if (!ptCache) ptCache = [1, 2, 4, 8, 12, 20].map((d) => {
    const cs = Array.from({ length: 12 }, (_, s) => { const p = probs(run(randomCircuit(8, d, 200 + s))), pt = porterThomas(p, 10, 5); return { coll: 256 * pt.collision, def: pt.maxEntropy - pt.entropy, self: xebExact(p, p) }; });
    return { d, coll: avg(cs.map((x) => x.coll)), def: avg(cs.map((x) => x.def)), self: avg(cs.map((x) => x.self)) };
  });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Eight qubits, average of 12 random circuits per depth. Porter-Thomas values: N·Σp² = 2N/(N+1) = 1.992, entropy deficit about 0.423, noise-free XEB near 1.</caption>
      <thead><tr><th className={th}>Layers</th><th className={th}>N · Σp²</th><th className={th}>ln N minus entropy</th><th className={th}>Noise-free XEB, N·Σp² − 1</th></tr></thead>
      <tbody>{ptCache.map((r) => <tr key={r.d}><td className={td}>{r.d}</td><td className={td}>{r.coll.toFixed(3)}</td><td className={td}>{r.def.toFixed(3)}</td><td className={td}>{r.self.toFixed(3)}</td></tr>)}</tbody></table></div>
  );
}

let nzCache: { e2: number; pred: number; scaled: number; meas: number }[] | null = null;
export function NoiseTable() {
  if (!nzCache) nzCache = [0.002, 0.006, 0.012, 0.03, 0.06].map((e2) => {
    const r = [0, 1, 2].map((s) => { const c = randomCircuit(8, 12, 300 + s), p = probs(run(c)), self = xebExact(p, p); return { pred: predictedFidelity(c, e2 / 5, e2), scaled: predictedFidelity(c, e2 / 5, e2) * self, meas: xebExact(p, noisyDistribution(c, e2 / 5, e2, 150, 21 + s)) }; });
    return { e2, pred: avg(r.map((x) => x.pred)), scaled: avg(r.map((x) => x.scaled)), meas: avg(r.map((x) => x.meas)) };
  });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Eight qubits, twelve layers, Pauli errors after each gate (CZ error ε, one-qubit error ε/5), average of 3 circuits with 150 noisy runs each</caption>
      <thead><tr><th className={th}>CZ error ε</th><th className={th}>Product of gate fidelities</th><th className={th}>Product times noise-free XEB</th><th className={th}>Measured XEB</th></tr></thead>
      <tbody>{nzCache.map((r) => <tr key={r.e2}><td className={td}>{(100 * r.e2).toFixed(1)}%</td><td className={td}>{r.pred.toFixed(3)}</td><td className={td}>{r.scaled.toFixed(3)}</td><td className={td}>{r.meas.toFixed(3)}</td></tr>)}</tbody></table></div>
  );
}

let scCache: { label: string; x: number }[] | null = null;
export function ShortcutTable() {
  if (!scCache) {
    const cs = Array.from({ length: 10 }, (_, s) => { const c = randomCircuit(8, 12, 400 + s); return { c, p: probs(run(c)) }; });
    scCache = [0, 0.05, 0.1, 0.25, 0.5, 1].map((f) => ({ label: f === 0 ? "No gates deleted" : f === 1 ? "All CZ gates deleted (product state)" : `${100 * f}% of CZ gates deleted at random`, x: avg(cs.map(({ c, p }, i) => (f === 0 ? xebExact(p, p) : avg([0, 1, 2].map((k) => xebExact(p, droppedDistribution(c, f, 50 + 3 * i + k))))))) }));
    scCache.push({ label: "Cut in the middle (qubits 0-3 and 4-7 never interact)", x: avg(cs.map(({ c, p }) => xebExact(p, cutDistribution(c, 4)))) });
  }
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Noise-free classical shortcuts: XEB against the ideal circuit, eight qubits, twelve layers, average over 10 circuits</caption>
      <thead><tr><th className={th}>Shortcut</th><th className={th}>XEB</th></tr></thead>
      <tbody>{scCache.map((r) => <tr key={r.label}><td className={td}>{r.label}</td><td className={td}>{r.x.toFixed(3)}</td></tr>)}</tbody></table></div>
  );
}

export function MemoryTable() {
  const ns = [20, 30, 40, 50, 53, 60, 70];
  const fmt = (b: number) => { const u = ["bytes", "kB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"]; let i = 0; while (b >= 1000 && i < u.length - 1) { b /= 1000; i++; } return `${b.toPrecision(3)} ${u[i]}`; };
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Memory for a full state vector, 16 bytes per amplitude, decimal units</caption>
      <thead><tr><th className={th}>Qubits</th><th className={th}>Amplitudes</th><th className={th}>Memory</th></tr></thead>
      <tbody>{ns.map((n) => <tr key={n}><td className={td}>{n}</td><td className={td}>{Math.pow(2, n).toExponential(2)}</td><td className={td}>{fmt(memoryBytes(n))}</td></tr>)}</tbody></table></div>
  );
}
