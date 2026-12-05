import { gram, makeData, evaluate, shotAccuracy, kernelSpread, DATASETS } from "../lib/quantum/qkernel";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

export function GramTable() {
  const P = [[0.3, 1.1], [2.0, 4.5], [5.5, 0.7], [3.1, 3.1]], K = gram("zz", P, P, 2);
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">ZZ-map kernel (two repetitions) between four inputs</caption>
      <thead><tr><th className={th}>Input</th>{P.map((p, i) => <th key={i} className={th}>({p[0]}, {p[1]})</th>)}</tr></thead>
      <tbody>{P.map((p, i) => <tr key={i}><td className={td}>({p[0]}, {p[1]})</td>{K[i].map((v, j) => <td key={j} className={td}>{v.toFixed(4)}</td>)}</tr>)}</tbody></table></div>
  );
}

let accCache: { id: string; label: string; reps: number; q: number; r: number; al: number }[] | null = null;
export function AccuracyTable() {
  if (!accCache) {
    accCache = [];
    for (const d of DATASETS) for (const reps of [1, 2, 3]) {
      let q = 0, r = 0, al = 0; const R = 20;
      for (let s = 0; s < R; s++) { const e = evaluate(makeData(d.id, 60, 100 + s), "zz", reps); q += e.quantum / R; r += e.rbf / R; al += e.align / R; }
      accCache.push({ id: d.id, label: d.label, reps, q, r, al });
    }
  }
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Test accuracy averaged over 20 random samples of 60 points, 36 for training. RBF is the best of five widths.</caption>
      <thead><tr><th className={th}>Dataset</th><th className={th}>ZZ repetitions</th><th className={th}>Quantum kernel</th><th className={th}>Best RBF kernel</th><th className={th}>Alignment</th></tr></thead>
      <tbody>{accCache.map((x) => <tr key={x.id + x.reps}><td className={td}>{x.label}</td><td className={td}>{x.reps}</td><td className={td}>{(100 * x.q).toFixed(1)}%</td><td className={td}>{(100 * x.r).toFixed(1)}%</td><td className={td}>{x.al.toFixed(3)}</td></tr>)}</tbody></table></div>
  );
}

let shotCache: { lam: number; shots: number; acc: number }[] | null = null;
export function ShotTable() {
  if (!shotCache) {
    shotCache = []; const d = makeData("engineered", 60, 100);
    for (const lam of [0.01, 0.5]) for (const shots of [10, 100, 1000, 10000]) { let a = 0; for (let k = 0; k < 3; k++) a += shotAccuracy(d, "zz", 2, shots, 10 + 7 * k, lam).acc / 3; shotCache.push({ lam, shots, acc: a }); }
  }
  const ex = [0.01, 0.5].map((lam) => ({ lam, acc: evaluate(makeData("engineered", 60, 100), "zz", 2, lam).quantum }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Engineered dataset, ZZ map: accuracy when each kernel entry is estimated from a finite number of shots (average of three noise draws)</caption>
      <thead><tr><th className={th}>Regularisation λ</th><th className={th}>Exact kernel</th><th className={th}>10 shots</th><th className={th}>100 shots</th><th className={th}>1,000 shots</th><th className={th}>10,000 shots</th></tr></thead>
      <tbody>{ex.map((e) => <tr key={e.lam}><td className={td}>{e.lam}</td><td className={td}>{(100 * e.acc).toFixed(0)}%</td>{shotCache!.filter((x) => x.lam === e.lam).map((x) => <td key={x.shots} className={td}>{(100 * x.acc).toFixed(0)}%</td>)}</tr>)}</tbody></table></div>
  );
}

let concCache: { nq: number; mean: number; variance: number }[] | null = null;
export function ConcTable() {
  if (!concCache) concCache = [2, 4, 6, 8, 10].map((nq) => ({ nq, ...kernelSpread(nq, 2, 300, 7 + nq) }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">ZZ-map kernel between 300 random input pairs, two repetitions</caption>
      <thead><tr><th className={th}>Qubits</th><th className={th}>Mean kernel value</th><th className={th}>Variance</th><th className={th}>2^(−qubits)</th></tr></thead>
      <tbody>{concCache.map((r) => <tr key={r.nq}><td className={td}>{r.nq}</td><td className={td}>{r.mean.toExponential(2)}</td><td className={td}>{r.variance.toExponential(2)}</td><td className={td}>{(2 ** -r.nq).toExponential(2)}</td></tr>)}</tbody></table></div>
  );
}
