import { qftGateCount, aqftFidelity, qpeClosed, qpeWithin, qpeRequiredT, periodicDist, recoverDenominator, totient, bits } from "../lib/quantum/qft";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;

export function RotationTable() {
  const ks = [1, 2, 3, 4, 5, 6, 8, 10];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">The rotation R_k used in the QFT circuit: a phase of 2π/2^k on the state where both qubits are 1.</caption>
        <thead><tr><th className={th}>Gate</th><th className={th}>Angle</th><th className={th}>Degrees</th><th className={th}>Common name</th></tr></thead>
        <tbody>
          {ks.filter((k) => k >= 2).map((k) => (
            <tr key={k}>
              <td className={`${td} font-mono`}>R{k}</td>
              <td className={`${td} font-mono`}>2π / {2 ** k}</td>
              <td className={`${td} font-mono`}>{(360 / 2 ** k).toFixed(k > 6 ? 3 : 2)}°</td>
              <td className={td}>{k === 2 ? "S gate (controlled)" : k === 3 ? "T gate (controlled)" : "none"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function QpeGridTable() {
  const rows = [2, 3, 4, 5, 6, 8, 10];
  const phi = 0.3;
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">True phase φ = 0.3 turns (not a binary fraction). More counting qubits, finer grid. Computed by the lab’s simulator formulas.</caption>
        <thead><tr><th className={th}>Counting qubits t</th><th className={th}>Grid spacing 1/2^t</th><th className={th}>Best outcome</th><th className={th}>Chance of best</th><th className={th}>Chance within one step</th></tr></thead>
        <tbody>
          {rows.map((t) => {
            const N = 1 << t;
            const cl = qpeClosed(t, phi);
            const bi = cl.reduce((b, p, i) => (p > cl[b] ? i : b), 0);
            const best = bi, p = cl[bi];
            return (
              <tr key={t}>
                <td className={td}>{t}</td>
                <td className={`${td} font-mono`}>{(1 / N).toFixed(5)}</td>
                <td className={`${td} font-mono`}>{best}/{N} = {(best / N).toFixed(5)}</td>
                <td className={`${td} font-mono`}>{pct(p, 1)}</td>
                <td className={`${td} font-mono`}>{pct(qpeWithin(t, phi, 1), 1)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function QpeQubitsTable() {
  const accs = [4, 8, 12, 16];
  const eps = [0.25, 0.1, 0.01];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Counting qubits t from the textbook rule t = n + ⌈log₂(2 + 1/(2ε))⌉, for n bits of accuracy and failure chance ε. The rule is a sufficient count, so a smaller t may often work.</caption>
        <thead><tr><th className={th}>Bits n</th>{eps.map((e) => <th key={e} className={th}>ε = {pct(e, 0)}</th>)}</tr></thead>
        <tbody>{accs.map((n) => <tr key={n}><td className={td}>{n}</td>{eps.map((e) => <td key={e} className={`${td} font-mono`}>{qpeRequiredT(n, e)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function GateCostTable() {
  const ns = [4, 8, 16, 32, 64];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Exact gate counts of the QFT circuit against the order-of-growth size of a classical FFT on N = 2^n numbers.</caption>
        <thead><tr><th className={th}>Qubits n</th><th className={th}>Hadamards</th><th className={th}>Controlled phases</th><th className={th}>Swaps</th><th className={th}>Total gates</th><th className={th}>Classical FFT, about n·2^n</th></tr></thead>
        <tbody>
          {ns.map((n) => {
            const c = qftGateCount(n);
            return (
              <tr key={n}>
                <td className={td}>{n}</td><td className={`${td} font-mono`}>{c.h}</td><td className={`${td} font-mono`}>{c.cp}</td><td className={`${td} font-mono`}>{c.sw}</td>
                <td className={`${td} font-mono`}>{c.total}</td><td className={`${td} font-mono`}>{n <= 40 ? (n * 2 ** n).toLocaleString() : `${n} × 2^${n}`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function AqftTable() {
  const n = 8;
  const ms = [2, 3, 4, 5, 6, 8];
  const full = qftGateCount(n).cp;
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Approximate QFT on 8 qubits. Fidelity is the average over 6 random input states in this page’s own simulation, a sample and not a bound.</caption>
        <thead><tr><th className={th}>Keep rotations up to</th><th className={th}>Controlled phases kept</th><th className={th}>Share of the full {full}</th><th className={th}>Average fidelity</th></tr></thead>
        <tbody>
          {ms.map((m) => {
            const c = qftGateCount(n, m).cp;
            return <tr key={m}><td className={`${td} font-mono`}>R{m}</td><td className={`${td} font-mono`}>{c}</td><td className={`${td} font-mono`}>{pct(c / full, 0)}</td><td className={`${td} font-mono`}>{pct(aqftFidelity(n, m), 2)}</td></tr>;
          })}
        </tbody>
      </table>
    </div>
  );
}

export function PeriodTable() {
  const N = 64, B = 30;
  const rs = [2, 4, 8, 3, 5, 6, 10];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Register of 6 qubits (N = 64), denominator bound {B}. Chance that one measurement plus continued fractions returns the full period r. Exact sum over the output distribution.</caption>
        <thead><tr><th className={th}>Period r</th><th className={th}>Divides 64?</th><th className={th}>Chance of the full period</th><th className={th}>φ(r)/r, this page’s own arithmetic</th></tr></thead>
        <tbody>
          {rs.map((r) => {
            const d = periodicDist(N, r, 0);
            let s = 0;
            d.forEach((p, m) => { const c = recoverDenominator(m, N, B); if (c && c.q === r) s += p; });
            return (
              <tr key={r}>
                <td className={td}>{r}</td><td className={td}>{N % r === 0 ? "yes" : "no"}</td>
                <td className={`${td} font-mono`}>{pct(s, 1)}</td><td className={`${td} font-mono`}>{N % r === 0 ? pct(totient(r) / r, 1) : "not exact"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function BasisPhaseTable() {
  const n = 3, N = 8;
  const js = [0, 1, 2, 3];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">QFT of a basis state |j⟩ on 3 qubits. Every output has chance 1/8; the phase of |k⟩ is j·k/8 of a turn (mod 1).</caption>
        <thead><tr><th className={th}>j</th>{Array.from({ length: N }, (_, k) => <th key={k} className={`${th} font-mono`}>k = {bits(k, n)}</th>)}</tr></thead>
        <tbody>{js.map((j) => <tr key={j}><td className={td}>{j}</td>{Array.from({ length: N }, (_, k) => <td key={k} className={`${td} font-mono`}>{(((j * k) % N) / N).toFixed(3)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
