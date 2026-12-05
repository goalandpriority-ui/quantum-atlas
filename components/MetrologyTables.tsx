import {
  productPlus, ghzOn, ghzGroups, fisherJz, cramerRao, productSens, ghzSens, bestGroupSize, ghzBeatsProductUpTo, estimateRuns, bestSqueeze, squeezedSens, logSlope,
} from "../lib/quantum/metrology";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

export function FisherTable() {
  const Ns = [2, 4, 6, 8, 10, 12];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Quantum Fisher information F = 4 Var(Jz) for N qubits, computed exactly from the full state vector. The best possible phase error from one run is 1/√F. Partial GHZ: GHZ on half the qubits, the rest in |+⟩. Pairs: N/2 independent two-qubit GHZ states.</caption>
        <thead><tr><th className={th}>N</th><th className={th}>Product state F</th><th className={th}>Best error 1/√F</th><th className={th}>Pairs F</th><th className={th}>Partial GHZ F</th><th className={th}>GHZ F</th><th className={th}>Best error 1/√F</th></tr></thead>
        <tbody>{Ns.map((N) => {
          const fp = fisherJz(productPlus(N), N), fg = fisherJz(ghzOn(N, N), N), f2 = fisherJz(ghzGroups(N, 2), N), fh = fisherJz(ghzOn(N, N / 2), N);
          return <tr key={N}><td className={td}>{N}</td><td className={`${td} font-mono`}>{fp.toFixed(0)}</td><td className={`${td} font-mono`}>{cramerRao(fp, 1).toFixed(4)}</td><td className={`${td} font-mono`}>{f2.toFixed(0)}</td><td className={`${td} font-mono`}>{fh.toFixed(0)}</td><td className={`${td} font-mono`}>{fg.toFixed(0)}</td><td className={`${td} font-mono`}>{cramerRao(fg, 1).toFixed(4)}</td></tr>;
        })}</tbody>
      </table>
    </div>
  );
}

export function NoiseTable() {
  const ps = [0.001, 0.005, 0.01, 0.02, 0.05];
  const N = 64;
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Independent dephasing: each qubit has chance p of a Z flip during the probe time. Best single-run phase error with parity readout at the best phase: product states 1/(√N (1 − 2p)), one GHZ state 1/(N (1 − 2p)^N). The table gives the largest N (searched up to 400) for which one GHZ state still beats N separate qubits, and, for N = {N} qubits, the best size k of independent GHZ groups.</caption>
        <thead><tr><th className={th}>Dephasing p</th><th className={th}>GHZ beats separate qubits up to N</th><th className={th}>Best group size k for N = {N}</th><th className={th}>Error with groups</th><th className={th}>Error, {N} separate qubits</th><th className={th}>Gain</th></tr></thead>
        <tbody>{ps.map((p) => { const b = bestGroupSize(N, p), up = ghzBeatsProductUpTo(p); return (
          <tr key={p}><td className={`${td} font-mono`}>{p}</td><td className={`${td} font-mono`}>{up >= 400 ? "over 400" : up}</td><td className={`${td} font-mono`}>{b.k}</td><td className={`${td} font-mono`}>{b.sens.toFixed(4)}</td><td className={`${td} font-mono`}>{productSens(N, p).toFixed(4)}</td><td className={`${td} font-mono`}>{b.gain.toFixed(2)}×</td></tr>
        ); })}</tbody>
      </table>
    </div>
  );
}

let runsCache: { k: number; V: number; std: number; crb: number }[] | null = null;
export function RunsTable() {
  const M = 400, trials = 3000;
  runsCache ??= [1, 2, 4, 8].flatMap((k) => [1, 0.8].map((V) => { const r = estimateRuns(k, V, Math.PI / (2 * k), M, trials, 100 + k * 10 + Math.round(V * 10)); return { k, V, std: r.std, crb: r.crb }; }));
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Repeating a k-qubit GHZ parity measurement M = {M} times at the best phase. Spread of the phase estimate over {trials.toLocaleString()} simulated experiments, against the formula 1/(k V √M). V is the visibility of the signal (1 with no noise). Fixed seeds.</caption>
        <thead><tr><th className={th}>GHZ size k</th><th className={th}>Visibility V</th><th className={th}>Simulated spread</th><th className={th}>1/(k V √M)</th><th className={th}>Ratio</th></tr></thead>
        <tbody>{runsCache.map((r) => <tr key={`${r.k}-${r.V}`}><td className={td}>{r.k}</td><td className={`${td} font-mono`}>{r.V}</td><td className={`${td} font-mono`}>{r.std.toExponential(3)}</td><td className={`${td} font-mono`}>{r.crb.toExponential(3)}</td><td className={`${td} font-mono`}>{(r.std / r.crb).toFixed(3)}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

let sqCache: { N: number; xi2: number; mu: number }[] | null = null;
export const SQ_N = [10, 20, 50, 100, 200, 500];
export function sqData() {
  sqCache ??= SQ_N.map((N) => { const b = bestSqueeze(N); return { N, xi2: b.xi2, mu: b.mu }; });
  return sqCache;
}
export function SqueezeTable() {
  const rows = sqData();
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">One-axis twisting of N spin-1/2 particles from a coherent spin state, computed exactly in the symmetric subspace. Best squeezing parameter ξ² over the twist strength μ, and the phase error ξ/√N it allows, against the standard quantum limit 1/√N and the Heisenberg limit 1/N. The fitted slope of log ξ² against log N is {logSlope(rows.map((r) => r.N), rows.map((r) => r.xi2)).toFixed(3)} over this range.</caption>
        <thead><tr><th className={th}>N</th><th className={th}>Best ξ²</th><th className={th}>Best twist μ</th><th className={th}>Phase error ξ/√N</th><th className={th}>Standard quantum limit</th><th className={th}>Heisenberg limit</th><th className={th}>Gain over SQL</th></tr></thead>
        <tbody>{rows.map((r) => { const s = squeezedSens(r.N, r.xi2); return <tr key={r.N}><td className={td}>{r.N}</td><td className={`${td} font-mono`}>{r.xi2.toFixed(4)}</td><td className={`${td} font-mono`}>{r.mu.toFixed(4)}</td><td className={`${td} font-mono`}>{s.toFixed(5)}</td><td className={`${td} font-mono`}>{(1 / Math.sqrt(r.N)).toFixed(5)}</td><td className={`${td} font-mono`}>{(1 / r.N).toFixed(5)}</td><td className={`${td} font-mono`}>{(1 / Math.sqrt(r.N) / s).toFixed(2)}×</td></tr>; })}</tbody>
      </table>
    </div>
  );
}
