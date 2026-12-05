import { buildModel, commutator, opNorm, errorCurve, opError, stepsForError, gateCountTFIM, type Order } from "../lib/quantum/trotter";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const sci = (x: number) => (x < 1e-14 ? "below 1e-14" : x.toExponential(2));

export function ModelTable() {
  const rows = [
    { id: "tfim" as const, form: "−J Σ Z Z − h Σ X", terms: (n: number) => `${n - 1} ZZ + ${n} X` },
    { id: "heisenberg" as const, form: "J Σ (XX + YY + ZZ)", terms: (n: number) => `${3 * (n - 1)} two-body` },
    { id: "xxz" as const, form: "J Σ (XX + YY + Δ ZZ)", terms: (n: number) => `${3 * (n - 1)} two-body` },
  ];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">The three models in the lab, as open chains. Each group is a set of terms that commute with one another, so its exponential is exact and cheap.</caption>
        <thead><tr><th className={th}>Model</th><th className={th}>Hamiltonian</th><th className={th}>Groups</th><th className={th}>Terms at n = 4</th></tr></thead>
        <tbody>{rows.map((r) => { const m = buildModel(r.id, 4); return <tr key={r.id}><td className={td}>{m.label}</td><td className={`${td} font-mono`}>{r.form}</td><td className={td}>{m.groups.map((g) => g.name).join(", ")}</td><td className={`${td} font-mono`}>{r.terms(4)}</td></tr>; })}</tbody>
      </table>
    </div>
  );
}

export function OrderTable() {
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">The three product formulas for H = A + B. Exponentials per step count the factors in one step before merging neighbours.</caption>
        <thead><tr><th className={th}>Formula</th><th className={th}>One step of size τ</th><th className={th}>Error after r steps</th><th className={th}>Exponentials per step</th></tr></thead>
        <tbody>
          <tr><td className={td}>First order</td><td className={`${td} font-mono`}>e^(−iAτ) e^(−iBτ)</td><td className={td}>shrinks like 1/r</td><td className={`${td} font-mono`}>2</td></tr>
          <tr><td className={td}>Second order</td><td className={`${td} font-mono`}>e^(−iAτ/2) e^(−iBτ) e^(−iAτ/2)</td><td className={td}>shrinks like 1/r²</td><td className={`${td} font-mono`}>3</td></tr>
          <tr><td className={td}>Fourth order (Suzuki)</td><td className={`${td} font-mono`}>S₂(pτ)² S₂((1−4p)τ) S₂(pτ)²</td><td className={td}>shrinks like 1/r⁴</td><td className={`${td} font-mono`}>15</td></tr>
        </tbody>
      </table>
      <p className="text-xs text-ink-soft p-2">p = 1 / (4 − 4^(1/3)) ≈ {(1 / (4 - Math.cbrt(4))).toFixed(5)}. The middle factor has the negative-looking coefficient 1 − 4p ≈ {(1 - 4 / (4 - Math.cbrt(4))).toFixed(5)}, so part of the step runs backwards in time.</p>
    </div>
  );
}

export function ErrorTable() {
  const m = buildModel("tfim", 3), t = 1, rs = [1, 2, 4, 8, 16, 32, 64, 128];
  const curves = ([1, 2, 4] as Order[]).map((o) => errorCurve(m, t, rs, o));
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Transverse-field Ising chain, 3 qubits, J = h = 1, t = 1. Operator-norm error of each formula against steps r. Exact simulation.</caption>
        <thead><tr><th className={th}>Steps r</th><th className={th}>First order</th><th className={th}>Second order</th><th className={th}>Fourth order</th></tr></thead>
        <tbody>{rs.map((r, i) => <tr key={r}><td className={td}>{r}</td>{curves.map((c, k) => <td key={k} className={`${td} font-mono`}>{sci(c[i])}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function BoundTable() {
  const m = buildModel("tfim", 3);
  const cn = opNorm(commutator(m.groups[0].h, m.groups[1].h));
  const cases: [number, number][] = [[0.05, 1], [0.2, 2], [1, 1], [1, 400], [4, 400], [8, 50]];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">First-order error against the commutator bound t²/(2r)·‖[A,B]‖, with ‖[A,B]‖ = {cn.toFixed(4)} for the 3-qubit transverse-field Ising chain.</caption>
        <thead><tr><th className={th}>t</th><th className={th}>r</th><th className={th}>Bound</th><th className={th}>Actual error</th><th className={th}>Actual / bound</th></tr></thead>
        <tbody>{cases.map(([t, r]) => { const b = (t * t / (2 * r)) * cn, e = opError(m, t, r, 1); return <tr key={`${t}-${r}`}><td className={td}>{t}</td><td className={td}>{r}</td><td className={`${td} font-mono`}>{sci(b)}</td><td className={`${td} font-mono`}>{sci(e)}</td><td className={`${td} font-mono`}>{(e / b).toFixed(3)}</td></tr>; })}</tbody>
      </table>
    </div>
  );
}

export function CostTable() {
  const n = 3, t = 1, m = buildModel("tfim", n);
  const epss = [1e-1, 1e-2, 1e-3, 1e-4, 1e-6];
  const orders: Order[] = [1, 2, 4];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Transverse-field Ising chain, 3 qubits, t = 1. Fewest steps r that reach the target operator-norm error, and the CNOT count of the resulting circuit (2 CNOT per ZZ rotation, layers merged). Search limit 4096 steps.</caption>
        <thead><tr><th className={th}>Target error</th>{orders.map((o) => <th key={o} className={th}>{o === 1 ? "First" : o === 2 ? "Second" : "Fourth"}: r / CNOT</th>)}</tr></thead>
        <tbody>
          {epss.map((e) => (
            <tr key={e}><td className={`${td} font-mono`}>{e.toExponential(0)}</td>{orders.map((o) => { const r = stepsForError(m, t, e, o, 4096); return <td key={o} className={`${td} font-mono`}>{r ? `${r} / ${gateCountTFIM(n, r, o).cnot.toLocaleString()}` : "over 4096"}</td>; })}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
