import { blochToRho, purity, entropy, eigenvalues, partialTrace, multiQubitState, fidelity, traceDistance, ensemble, rhoToBloch } from "../lib/quantum/density";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

export function QubitTable() {
  const rs = [0, 0.25, 0.5, 0.75, 0.9, 1];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">A qubit with Bloch vector of length r. Eigenvalues (1 ± r)/2, purity (1 + r²)/2, entropy in bits. Computed from the matrix, not from these formulas.</caption>
        <thead><tr><th className={th}>r</th><th className={th}>Eigenvalues</th><th className={th}>Purity</th><th className={th}>Entropy</th><th className={th}>Kind</th></tr></thead>
        <tbody>{rs.map((r) => { const m = blochToRho(0, 0, r); return (
          <tr key={r}><td className={`${td} font-mono`}>{r}</td><td className={`${td} font-mono`}>{eigenvalues(m).map((x) => x.toFixed(4)).join(", ")}</td><td className={`${td} font-mono`}>{purity(m).toFixed(4)}</td><td className={`${td} font-mono`}>{entropy(m).toFixed(4)}</td><td className={td}>{r === 1 ? "Pure" : r === 0 ? "Maximally mixed" : "Mixed"}</td></tr>
        ); })}</tbody>
      </table>
    </div>
  );
}

export function ReducedTable() {
  const cases: { label: string; kind: "ghz" | "w"; n: number }[] = [
    { label: "GHZ, 3 qubits", kind: "ghz", n: 3 }, { label: "W, 3 qubits", kind: "w", n: 3 }, { label: "GHZ, 4 qubits", kind: "ghz", n: 4 }, { label: "W, 4 qubits", kind: "w", n: 4 },
  ];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Reduced states of pure multi-qubit states. Each row gives the purity and entropy of keeping one qubit, and keeping the first two qubits. The whole state is pure, so a mixed part is entangled with the rest.</caption>
        <thead><tr><th className={th}>State</th><th className={th}>One qubit: purity</th><th className={th}>One qubit: entropy</th><th className={th}>Two qubits: purity</th><th className={th}>Two qubits: entropy</th></tr></thead>
        <tbody>{cases.map((c) => { const R = multiQubitState(c.kind, c.n), a = partialTrace(R, c.n, [0]), b = partialTrace(R, c.n, [0, 1]); return (
          <tr key={c.label}><td className={td}>{c.label}</td><td className={`${td} font-mono`}>{purity(a).toFixed(4)}</td><td className={`${td} font-mono`}>{entropy(a).toFixed(4)}</td><td className={`${td} font-mono`}>{purity(b).toFixed(4)}</td><td className={`${td} font-mono`}>{entropy(b).toFixed(4)}</td></tr>
        ); })}</tbody>
      </table>
    </div>
  );
}

export function DistanceTable() {
  const I = blochToRho(0, 0, 0);
  const rows: { label: string; a: ReturnType<typeof blochToRho>; b: ReturnType<typeof blochToRho> }[] = [
    { label: "|0⟩ and |0⟩", a: blochToRho(0, 0, 1), b: blochToRho(0, 0, 1) },
    { label: "|0⟩ and |+⟩", a: blochToRho(0, 0, 1), b: blochToRho(1, 0, 0) },
    { label: "|0⟩ and |1⟩", a: blochToRho(0, 0, 1), b: blochToRho(0, 0, -1) },
    { label: "|0⟩ and maximally mixed", a: blochToRho(0, 0, 1), b: I },
    { label: "Pure states 60° apart on the Bloch sphere", a: blochToRho(0, 0, 1), b: blochToRho(Math.sin(Math.PI / 3), 0, Math.cos(Math.PI / 3)) },
    { label: "Two mixed states, vectors (0.3, −0.4, 0.5) and (−0.2, 0.1, 0.6)", a: blochToRho(0.3, -0.4, 0.5), b: blochToRho(-0.2, 0.1, 0.6) },
  ];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Fidelity F = (Tr √(√ρ σ √ρ))² and trace distance T = ½ Σ|eigenvalues of ρ − σ|. The last column checks 1 − √F ≤ T ≤ √(1 − F).</caption>
        <thead><tr><th className={th}>States</th><th className={th}>F</th><th className={th}>T</th><th className={th}>1 − √F</th><th className={th}>√(1 − F)</th></tr></thead>
        <tbody>{rows.map((r) => { const F = fidelity(r.a, r.b), T = traceDistance(r.a, r.b); return (
          <tr key={r.label}><td className={td}>{r.label}</td><td className={`${td} font-mono`}>{F.toFixed(4)}</td><td className={`${td} font-mono`}>{T.toFixed(4)}</td><td className={`${td} font-mono`}>{(1 - Math.sqrt(F)).toFixed(4)}</td><td className={`${td} font-mono`}>{Math.sqrt(Math.max(0, 1 - F)).toFixed(4)}</td></tr>
        ); })}</tbody>
      </table>
    </div>
  );
}

export function ChordTable() {
  const r = 0.6;
  const angs = [0, 30, 60, 80];
  const rho = blochToRho(0, 0, r);
  const k = (n: number[]) => { const t = Math.acos(Math.max(-1, Math.min(1, n[2]))); return { re: [Math.cos(t / 2), Math.sin(t / 2) * (n[0] < 0 ? -1 : 1)], im: [0, 0] }; };
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">One mixed state, Bloch vector (0, 0, 0.6), written as a mixture of two pure states along chords of the Bloch ball with different directions. The weights change with the chord, and the matrix does not.</caption>
        <thead><tr><th className={th}>Chord direction</th><th className={th}>Pure state A (x, z)</th><th className={th}>Weight A</th><th className={th}>Pure state B (x, z)</th><th className={th}>Weight B</th><th className={th}>Largest difference from ρ</th></tr></thead>
        <tbody>{angs.map((ang) => {
          const a = (ang * Math.PI) / 180, d = [Math.sin(a), Math.cos(a)], bq = r * d[1], disc = Math.sqrt(bq * bq - (r * r - 1)), t1 = -bq - disc, t2 = -bq + disc;
          const n1 = [t1 * d[0], 0, r + t1 * d[1]], n2 = [t2 * d[0], 0, r + t2 * d[1]], p = t2 / (t2 - t1);
          const ch = ensemble([p, 1 - p], [k(n1), k(n2)]);
          const diff = Math.max(...ch.re.map((x, i) => Math.abs(x - rho.re[i])), ...ch.im.map((x, i) => Math.abs(x - rho.im[i])));
          return <tr key={ang}><td className={`${td} font-mono`}>{ang}°</td><td className={`${td} font-mono`}>({n1[0].toFixed(3)}, {n1[2].toFixed(3)})</td><td className={`${td} font-mono`}>{p.toFixed(4)}</td><td className={`${td} font-mono`}>({n2[0].toFixed(3)}, {n2[2].toFixed(3)})</td><td className={`${td} font-mono`}>{(1 - p).toFixed(4)}</td><td className={`${td} font-mono`}>{diff.toExponential(1)}</td></tr>;
        })}</tbody>
      </table>
    </div>
  );
}

export function MeasureTable() {
  const rho = blochToRho(0.3, -0.4, 0.5);
  const b = rhoToBloch(rho);
  const rows = [["Z", b[2]], ["X", b[0]], ["Y", b[1]]] as [string, number][];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">The state with Bloch vector (0.3, −0.4, 0.5). The average of a Pauli observable is Tr(ρP), and the chance of the outcome +1 is (1 + average)/2.</caption>
        <thead><tr><th className={th}>Observable</th><th className={th}>Average Tr(ρP)</th><th className={th}>Chance of +1</th><th className={th}>Chance of −1</th></tr></thead>
        <tbody>{rows.map(([n, v]) => <tr key={n}><td className={td}>{n}</td><td className={`${td} font-mono`}>{v.toFixed(4)}</td><td className={`${td} font-mono`}>{((1 + v) / 2).toFixed(4)}</td><td className={`${td} font-mono`}>{((1 - v) / 2).toFixed(4)}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
