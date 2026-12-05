import { groverAngle, successAfter, bestIterations, expectedAbsError, errorBound, probWithinBound, groverCalls, typicalQaeError, typicalMcError, estimateDist, estimateOf, countingQubitsFor, probExactCount } from "../lib/quantum/amplitude";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;

export function GroverTable() {
  const N = 1024, Ms = [1, 4, 16, 64];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Search space N = {N}. Grover rotation angle, best iteration count and the success chance there. Exact.</caption>
        <thead><tr><th className={th}>Marked M</th><th className={th}>θ (degrees)</th><th className={th}>Best k</th><th className={th}>Chance at best k</th><th className={th}>Chance at k + 3 (overshoot)</th></tr></thead>
        <tbody>{Ms.map((M) => { const k = bestIterations(M, N); return <tr key={M}><td className={td}>{M}</td><td className={`${td} font-mono`}>{(groverAngle(M, N) * 180 / Math.PI).toFixed(3)}</td><td className={`${td} font-mono`}>{k}</td><td className={`${td} font-mono`}>{pct(successAfter(k, M, N), 2)}</td><td className={`${td} font-mono`}>{pct(successAfter(k + 3, M, N), 2)}</td></tr>; })}</tbody>
      </table>
    </div>
  );
}

export function GridTable() {
  const t = 5, ms = [1, 3, 7, 11];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">When a sits exactly on the grid, a = sin²(πm/2^t), the estimate is exact with chance 100%. Here t = {t}.</caption>
        <thead><tr><th className={th}>m</th><th className={th}>a = sin²(πm/{1 << t})</th><th className={th}>Chance of returning exactly this a</th></tr></thead>
        <tbody>{ms.map((m) => { const a = estimateOf(m, 1 << t); const d = estimateDist(t, a).find((x) => x.m === m)!; return <tr key={m}><td className={td}>{m}</td><td className={`${td} font-mono`}>{a.toFixed(6)}</td><td className={`${td} font-mono`}>{pct(d.p, 3)}</td></tr>; })}</tbody>
      </table>
    </div>
  );
}

export function EstimateTable() {
  const a = 0.3, ts = [3, 4, 5, 6, 7, 8, 9, 10];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">True a = {a}, which is not on the grid. Accuracy of the t-qubit estimate against the textbook bound. Exact, from the lab’s simulator formulas. The expected error is not smooth in t because it depends on how near a sits to a grid point.</caption>
        <thead><tr><th className={th}>t</th><th className={th}>Grover calls</th><th className={th}>Bound</th><th className={th}>Chance within bound</th><th className={th}>Expected error</th></tr></thead>
        <tbody>{ts.map((t) => <tr key={t}><td className={td}>{t}</td><td className={`${td} font-mono`}>{groverCalls(t).toLocaleString()}</td><td className={`${td} font-mono`}>{errorBound(t, a).toExponential(2)}</td><td className={`${td} font-mono`}>{pct(probWithinBound(t, a), 1)}</td><td className={`${td} font-mono`}>{expectedAbsError(t, a).toExponential(2)}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export function CompareTable() {
  const ts = [2, 3, 4, 5, 6, 7, 8, 9, 10];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Expected absolute error, averaged over 40 values of a between 0.02 and 0.98. Amplitude estimation with t counting qubits against a classical sample mean using the same number of calls.</caption>
        <thead><tr><th className={th}>t</th><th className={th}>Calls</th><th className={th}>Quantum</th><th className={th}>Classical</th><th className={th}>Classical / quantum</th></tr></thead>
        <tbody>{ts.map((t) => { const q = typicalQaeError(t), m = typicalMcError(groverCalls(t)); return <tr key={t}><td className={td}>{t}</td><td className={`${td} font-mono`}>{groverCalls(t).toLocaleString()}</td><td className={`${td} font-mono`}>{q.toExponential(2)}</td><td className={`${td} font-mono`}>{m.toExponential(2)}</td><td className={`${td} font-mono`}>{(m / q).toFixed(1)}</td></tr>; })}</tbody>
      </table>
    </div>
  );
}

export function CountTable() {
  const N = 1024, Ms = [1, 5, 20, 100];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Quantum counting on N = {N} items. Counting qubits needed to return the exact M, and the Grover calls that costs. This page’s own search over t from 1 to 14.</caption>
        <thead><tr><th className={th}>True M</th><th className={th}>t for ≥ 50% exact</th><th className={th}>Calls</th><th className={th}>t for ≥ 90% exact</th><th className={th}>Calls</th><th className={th}>Chance exact at the 90% t</th></tr></thead>
        <tbody>{Ms.map((M) => { const a = countingQubitsFor(M, N, 0.5), b = countingQubitsFor(M, N, 0.9); return <tr key={M}><td className={td}>{M}</td><td className={`${td} font-mono`}>{a ?? "over 14"}</td><td className={`${td} font-mono`}>{a ? groverCalls(a).toLocaleString() : "–"}</td><td className={`${td} font-mono`}>{b ?? "over 14"}</td><td className={`${td} font-mono`}>{b ? groverCalls(b).toLocaleString() : "–"}</td><td className={`${td} font-mono`}>{b ? pct(probExactCount(b, M, N), 1) : "–"}</td></tr>; })}</tbody>
      </table>
    </div>
  );
}
