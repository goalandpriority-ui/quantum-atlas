import { pSuccess, optimalK, classicalExpected, classicalGuaranteed } from "@/lib/quantum/grover";

const pct = (p: number) => `${(p * 100).toFixed(1)}%`;

function big(x: number): string {
  if (x < 1000) return x < 10 ? x.toFixed(1) : Math.round(x).toString();
  if (x < 1e9) return Math.round(x).toLocaleString("en-US");
  return x.toExponential(2).replace("e+", " × 10^");
}

export function SuccessTable({ n, M, maxK }: { n: number; M: number; maxK: number }) {
  const N = 1 << n;
  const best = optimalK(N, M);
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm min-w-[360px]">
        <caption className="text-left text-xs text-ink-soft pb-2">N = {N} items, {M} marked. Exact values from sin²((2k + 1)θ).</caption>
        <thead><tr className="text-left text-xs text-ink-soft"><th className="py-1 pr-3">Iterations k</th><th className="pr-3">Chance of a marked result</th><th>Note</th></tr></thead>
        <tbody>
          {Array.from({ length: maxK + 1 }, (_, k) => {
            const p = pSuccess(N, M, k);
            return (
              <tr key={k} className={`border-t border-line font-mono ${k === best ? "text-ink" : "text-ink-muted"}`}>
                <td className="py-1.5 pr-3">{k}</td>
                <td className="pr-3">{pct(p)}</td>
                <td className="text-xs font-sans">{k === best ? "best count" : k === 0 ? "plain guess" : k > best ? "overshoot" : ""}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function ScaleTable() {
  const rows = [10, 20, 30, 40, 64, 128];
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm min-w-[560px]">
        <caption className="text-left text-xs text-ink-soft pb-2">One correct answer. Counts are checker calls and ignore the cost of the checker itself.</caption>
        <thead><tr className="text-left text-xs text-ink-soft"><th className="py-1 pr-3">Items (N)</th><th className="pr-3">Classical average</th><th className="pr-3">Classical, guaranteed</th><th>Grover iterations</th></tr></thead>
        <tbody>
          {rows.map((e) => {
            const N = Math.pow(2, e);
            return (
              <tr key={e} className="border-t border-line font-mono text-ink-muted">
                <td className="py-1.5 pr-3 text-ink">2^{e}</td>
                <td className="pr-3">{big(classicalExpected(N, 1))}</td>
                <td className="pr-3">{big(classicalGuaranteed(N, 1))}</td>
                <td>{big(optimalK(N, 1))}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
