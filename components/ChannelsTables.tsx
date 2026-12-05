import { makeMap, compose, blochMap, semiAxes, choiEigenvalues, isUnital, avgFidelityBloch, iterate, type ChannelId } from "../lib/quantum/channels";
import { blochToRho, rhoToBloch, purity } from "../lib/quantum/density";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const CASES: [ChannelId, number, string][] = [
  ["bitflip", 0.2, "Bit flip, p = 0.2"], ["phaseflip", 0.2, "Phase flip, p = 0.2"], ["bitphaseflip", 0.2, "Bit-phase flip, p = 0.2"], ["depolarizing", 0.3, "Depolarizing, p = 0.3"],
  ["ampdamp", 0.4, "Amplitude damping, γ = 0.4"], ["phasedamp", 0.36, "Phase damping, λ = 0.36"], ["thermal", 0.5, "Thermal damping, γ = 0.5, N = 0.2"],
];

export function SummaryTable() {
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Seven qubit channels, each at one parameter value. The Bloch map r → M r + t is found by applying the channel to the density matrix, so the diagonal of M is read off numerically. Average fidelity is that of the channel with doing nothing, 1/2 + Tr(M)/6.</caption>
        <thead><tr><th className={th}>Channel</th><th className={th}>Kraus operators</th><th className={th}>Diagonal of M</th><th className={th}>Shift t</th><th className={th}>Unital</th><th className={th}>Average fidelity</th></tr></thead>
        <tbody>{CASES.map(([id, p, label]) => { const m = makeMap(id, p), { M, t } = blochMap(m); return (
          <tr key={label}><td className={td}>{label}</td><td className={`${td} font-mono`}>{m.kraus!.length}</td><td className={`${td} font-mono`}>{[M[0][0], M[1][1], M[2][2]].map((x) => x.toFixed(4)).join(", ")}</td><td className={`${td} font-mono`}>{t.map((x) => x.toFixed(2)).join(", ")}</td><td className={td}>{isUnital(m) ? "yes" : "no"}</td><td className={`${td} font-mono`}>{avgFidelityBloch(M).toFixed(4)}</td></tr>
        ); })}</tbody>
      </table>
    </div>
  );
}

export function ChoiTable() {
  const rows = [...CASES.map(([id, p, label]) => ({ label, m: makeMap(id, p) })), { label: "Transpose (not a channel)", m: makeMap("transpose", 0) }];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Eigenvalues of the Choi matrix, which always sum to 2 for a trace-preserving qubit map. A channel needs all of them to be non-negative. The number of non-zero eigenvalues is the smallest number of Kraus operators that can describe it. Semi-axes are the singular values of M.</caption>
        <thead><tr><th className={th}>Map</th><th className={th}>Choi eigenvalues</th><th className={th}>Non-zero</th><th className={th}>Completely positive</th><th className={th}>Semi-axes of the image</th></tr></thead>
        <tbody>{rows.map(({ label, m }) => { const ev = choiEigenvalues(m), ax = semiAxes(blochMap(m).M); return (
          <tr key={label}><td className={td}>{label}</td><td className={`${td} font-mono`}>{ev.map((x) => (Math.abs(x) < 5e-10 ? "0" : x.toFixed(4))).join(", ")}</td><td className={`${td} font-mono`}>{ev.filter((x) => x > 1e-9).length}</td><td className={td}>{ev.every((x) => x > -1e-10) ? "yes" : "no"}</td><td className={`${td} font-mono`}>{ax.map((x) => x.toFixed(4)).join(", ")}</td></tr>
        ); })}</tbody>
      </table>
    </div>
  );
}

export function RepeatTable() {
  const m = makeMap("ampdamp", 0.1), ns = [0, 1, 2, 5, 10, 20, 50];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Amplitude damping with γ = 0.1 applied n times to |+⟩. The closed forms are x = 0.9^(n/2) and z = 1 − 0.9^n, since each application multiplies the transverse components by √(1 − γ) and moves z toward 1 by a factor 1 − γ.</caption>
        <thead><tr><th className={th}>n</th><th className={th}>x</th><th className={th}>x, closed form</th><th className={th}>z</th><th className={th}>z, closed form</th><th className={th}>Purity</th></tr></thead>
        <tbody>{ns.map((n) => { const r = iterate(m, blochToRho(1, 0, 0), n), b = rhoToBloch(r); return (
          <tr key={n}><td className={`${td} font-mono`}>{n}</td><td className={`${td} font-mono`}>{b[0].toFixed(4)}</td><td className={`${td} font-mono`}>{Math.pow(0.9, n / 2).toFixed(4)}</td><td className={`${td} font-mono`}>{b[2].toFixed(4)}</td><td className={`${td} font-mono`}>{(1 - Math.pow(0.9, n)).toFixed(4)}</td><td className={`${td} font-mono`}>{purity(r).toFixed(4)}</td></tr>
        ); })}</tbody>
      </table>
    </div>
  );
}

export function ComposeTable() {
  const rows: { label: string; a: ReturnType<typeof makeMap>; b: ReturnType<typeof makeMap>; single: ReturnType<typeof makeMap>; rule: string }[] = [
    { label: "Bit flip 0.1, then bit flip 0.25", a: makeMap("bitflip", 0.1), b: makeMap("bitflip", 0.25), single: makeMap("bitflip", 0.1 * 0.75 + 0.25 * 0.9), rule: "p = p1(1 − p2) + p2(1 − p1) = 0.3" },
    { label: "Amplitude damping 0.3, then 0.4", a: makeMap("ampdamp", 0.3), b: makeMap("ampdamp", 0.4), single: makeMap("ampdamp", 1 - 0.7 * 0.6), rule: "γ = 1 − (1 − γ1)(1 − γ2) = 0.58" },
    { label: "Phase damping 0.2, then 0.5", a: makeMap("phasedamp", 0.2), b: makeMap("phasedamp", 0.5), single: makeMap("phasedamp", 1 - 0.8 * 0.5), rule: "λ = 1 − (1 − λ1)(1 − λ2) = 0.6" },
    { label: "Depolarizing 0.2, then 0.3", a: makeMap("depolarizing", 0.2), b: makeMap("depolarizing", 0.3), single: makeMap("depolarizing", 1 - 0.8 * 0.7), rule: "p = 1 − (1 − p1)(1 − p2) = 0.44" },
  ];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Composing two channels of the same family gives one channel of that family. The table compares the Bloch map of the composition with the single channel from the rule in the last column. Largest difference in any entry of M and t is shown.</caption>
        <thead><tr><th className={th}>Composition</th><th className={th}>Rule</th><th className={th}>Kraus operators of the composition</th><th className={th}>Largest difference</th></tr></thead>
        <tbody>{rows.map((r) => { const c = compose(r.a, r.b), x = blochMap(c), y = blochMap(r.single); let d = 0; for (let i = 0; i < 3; i++) { d = Math.max(d, Math.abs(x.t[i] - y.t[i])); for (let j = 0; j < 3; j++) d = Math.max(d, Math.abs(x.M[i][j] - y.M[i][j])); }
          return <tr key={r.label}><td className={td}>{r.label}</td><td className={`${td} font-mono`}>{r.rule}</td><td className={`${td} font-mono`}>{c.kraus!.length} ({r.a.kraus!.length} × {r.b.kraus!.length})</td><td className={`${td} font-mono`}>{d.toExponential(1)}</td></tr>; })}</tbody>
      </table>
    </div>
  );
}
