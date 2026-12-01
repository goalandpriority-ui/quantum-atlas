import type { ReactNode } from "react";
import { GRAPHS, maxCut, optimiseQaoa, MODELS, hamiltonian, toMatrix, exactGround, bestVqe, numParams } from "@/lib/quantum/variational";

const th = "py-1 pr-3 text-left text-xs text-ink-soft font-normal";
const td = "py-1.5 pr-3 font-mono text-xs text-ink-muted";

function Wrap({ cap, children, min = 480 }: { cap: string; children: ReactNode; min?: number }) {
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm" style={{ minWidth: min }}>
        <caption className="text-left text-xs text-ink-soft pb-2">{cap}</caption>
        {children}
      </table>
    </div>
  );
}

export function QaoaTable() {
  const rows = GRAPHS.map((g) => {
    const m = maxCut(g).best;
    const r = [1, 2, 3].map((p) => optimiseQaoa(g, p, 3, 6).value);
    return { g, m, r };
  });
  return (
    <Wrap cap="Best expected cut found by the optimiser (6 random starts per row), and its ratio to the true maximum. The values are lower bounds on what the best parameters could reach." min={640}>
      <thead><tr><th className={th}>Graph</th><th className={th}>Edges</th><th className={th}>Max cut</th><th className={th}>p = 1</th><th className={th}>p = 2</th><th className={th}>p = 3</th></tr></thead>
      <tbody>{rows.map(({ g, m, r }) => (
        <tr key={g.id} className="border-t border-line">
          <td className="py-1.5 pr-3 text-xs text-ink">{g.name}</td><td className={td}>{g.edges.length}</td><td className={td}>{m}</td>
          {r.map((v, i) => <td key={i} className={td}>{v.toFixed(3)} ({(v / m).toFixed(3)})</td>)}
        </tr>
      ))}</tbody>
    </Wrap>
  );
}

export function VqeTable() {
  const n = 3;
  const rows = MODELS.map((m) => {
    const p = 1; const M = toMatrix(hamiltonian(m.id, n, p), n); const ex = exactGround(m.id, n, p);
    return { m, ex, errs: [0, 1, 2, 3].map((L) => bestVqe(M, n, L, 200, 0.1, [1, 2, 3]) - ex) };
  });
  return (
    <Wrap cap={`Energy error of VQE with ${n} qubits and parameter 1, after 200 gradient steps, best of 3 random starts. Error = circuit energy minus exact ground energy.`} min={600}>
      <thead><tr><th className={th}>Model</th><th className={th}>Exact energy</th><th className={th}>0 layers</th><th className={th}>1 layer</th><th className={th}>2 layers</th><th className={th}>3 layers</th></tr></thead>
      <tbody>{rows.map(({ m, ex, errs }) => (
        <tr key={m.id} className="border-t border-line"><td className="py-1.5 pr-3 text-xs text-ink">{m.name}</td><td className={td}>{ex.toFixed(4)}</td>{errs.map((e, i) => <td key={i} className={td}>{e.toFixed(5)}</td>)}</tr>
      ))}</tbody>
    </Wrap>
  );
}

export function ParamsTable() {
  return (
    <Wrap cap="Parameters in the lab’s ansatz: one RY rotation per qubit before every CNOT ladder and after the last. CNOTs per layer = qubits − 1.">
      <thead><tr><th className={th}>Qubits</th><th className={th}>0 layers</th><th className={th}>1 layer</th><th className={th}>2 layers</th><th className={th}>3 layers</th><th className={th}>4 layers</th></tr></thead>
      <tbody>{[2, 3, 4].map((n) => <tr key={n} className="border-t border-line"><td className={td}>{n}</td>{[0, 1, 2, 3, 4].map((L) => <td key={L} className={td}>{numParams(n, L)}</td>)}</tr>)}</tbody>
    </Wrap>
  );
}

export function MemoryTable() {
  return (
    <Wrap cap="Memory needed to hold all 2^n complex amplitudes at 16 bytes each.">
      <thead><tr><th className={th}>Qubits</th><th className={th}>Amplitudes</th><th className={th}>Memory</th></tr></thead>
      <tbody>{[10, 20, 30, 40, 50].map((n) => {
        const b = 16 * 2 ** n;
        const u = b >= 2 ** 50 ? `${(b / 2 ** 50).toFixed(0)} PiB` : b >= 2 ** 40 ? `${(b / 2 ** 40).toFixed(0)} TiB` : b >= 2 ** 30 ? `${(b / 2 ** 30).toFixed(0)} GiB` : b >= 2 ** 20 ? `${(b / 2 ** 20).toFixed(0)} MiB` : `${(b / 1024).toFixed(0)} KiB`;
        return <tr key={n} className="border-t border-line"><td className={td}>{n}</td><td className={td}>2^{n}</td><td className={td}>{u}</td></tr>;
      })}</tbody>
    </Wrap>
  );
}
