import type { ReactNode } from "react";
import { CHANNELS, channelBloch, pureDephasingTime, gatesUntil, gatesUntilCoherence, relax, pZero } from "@/lib/quantum/noise";

const th = "py-1 pr-3 text-left text-xs text-ink-soft font-normal";
const td = "py-1.5 pr-3 font-mono text-xs text-ink-muted";
const f3 = (x: number) => (Math.abs(x) < 5e-4 ? "0.000" : x.toFixed(3));
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;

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

export function DecayTable() {
  const ts = [0.25, 0.5, 1, 2, 3, 5];
  return (
    <Wrap cap="Starting in |1⟩ with T1 = 1 (time measured in units of T1): the chance of still reading 1, and the Bloch height z.">
      <thead><tr><th className={th}>Time (units of T1)</th><th className={th}>P(1) = e^(−t/T1)</th><th className={th}>z</th></tr></thead>
      <tbody>{ts.map((t) => { const v = relax([0, 0, -1], t, 1, 2); return <tr key={t} className="border-t border-line"><td className={td}>{t}</td><td className={td}>{pct(1 - pZero(v), 2)}</td><td className={td}>{f3(v[2])}</td></tr>; })}</tbody>
    </Wrap>
  );
}

export function LimitsTable() {
  const rows: [number, number][] = [[100, 200], [100, 150], [100, 100], [100, 50], [100, 20]];
  return (
    <Wrap cap="For a given T1, how much pure dephasing is hiding behind a measured T2? The limit T2 = 2·T1 means no extra dephasing.">
      <thead><tr><th className={th}>T1</th><th className={th}>T2</th><th className={th}>Pure dephasing time Tφ</th><th className={th}>Comment</th></tr></thead>
      <tbody>{rows.map(([a, b]) => { const tp = pureDephasingTime(a, b); return <tr key={`${a}-${b}`} className="border-t border-line"><td className={td}>{a}</td><td className={td}>{b}</td><td className={td}>{tp === Infinity ? "∞" : tp.toFixed(1)}</td><td className="py-1.5 text-xs text-ink-muted">{b === 2 * a ? "energy loss is the only limit" : b === a ? "dephasing as strong as the T1 effect" : "extra dephasing dominates"}</td></tr>; })}</tbody>
    </Wrap>
  );
}

export function ExperimentsTable() {
  return (
    <Wrap cap="The four basic experiments." min={640}>
      <thead><tr><th className={th}>Experiment</th><th className={th}>Pulse sequence</th><th className={th}>What it measures</th><th className={th}>P(reading 1)</th></tr></thead>
      <tbody>
        <tr className="border-t border-line"><td className="py-1.5 pr-3 text-xs text-ink">T1 decay</td><td className={td}>π, wait t, read</td><td className="py-1.5 pr-3 text-xs text-ink-muted">Energy relaxation time T1</td><td className={td}>e^(−t/T1)</td></tr>
        <tr className="border-t border-line"><td className="py-1.5 pr-3 text-xs text-ink">Ramsey</td><td className={td}>π/2, wait t, π/2, read</td><td className="py-1.5 pr-3 text-xs text-ink-muted">Dephasing time T2* and the qubit frequency</td><td className={td}>½(1 − e^(−t/T2*) cos δt)</td></tr>
        <tr className="border-t border-line"><td className="py-1.5 pr-3 text-xs text-ink">Spin echo</td><td className={td}>π/2, wait, π, wait, π/2</td><td className="py-1.5 pr-3 text-xs text-ink-muted">T2 with slow frequency drift cancelled</td><td className={td}>½(1 − e^(−t/T2))</td></tr>
        <tr className="border-t border-line"><td className="py-1.5 pr-3 text-xs text-ink">Rabi</td><td className={td}>drive for t, read</td><td className="py-1.5 pr-3 text-xs text-ink-muted">Pulse calibration; decay of the oscillation</td><td className={td}>½(1 − e^(−t/T) cos Ωt) in this lab’s model</td></tr>
      </tbody>
    </Wrap>
  );
}

export function ChannelsTable() {
  return (
    <Wrap cap="What each channel does to the Bloch vector (x, y, z) with strength p. The amplitude and phase damping parameters are γ and λ." min={640}>
      <thead><tr><th className={th}>Channel</th><th className={th}>x</th><th className={th}>y</th><th className={th}>z</th><th className={th}>|+⟩ at p = 0.3 becomes</th></tr></thead>
      <tbody>
        {CHANNELS.map((c) => {
          const form: Record<string, string[]> = {
            amp: ["x√(1−γ)", "y√(1−γ)", "z(1−γ) + γ"], phase: ["x√(1−λ)", "y√(1−λ)", "z"], depol: ["x(1−4p/3)", "y(1−4p/3)", "z(1−4p/3)"],
            bitflip: ["x", "y(1−2p)", "z(1−2p)"], phaseflip: ["x(1−2p)", "y(1−2p)", "z"],
          };
          const a = channelBloch(c.id, 0.3, [1, 0, 0]);
          return <tr key={c.id} className="border-t border-line"><td className="py-1.5 pr-3 text-xs text-ink">{c.name}</td>{form[c.id].map((s, i) => <td key={i} className={td}>{s}</td>)}<td className={td}>({a.map(f3).join(", ")})</td></tr>;
        })}
      </tbody>
    </Wrap>
  );
}

export function BudgetTable() {
  const ps = [0.001, 0.005, 0.01, 0.02, 0.05];
  return (
    <Wrap cap="How many depolarizing gates a pure state survives before its fidelity falls below a threshold.">
      <thead><tr><th className={th}>Error per gate</th><th className={th}>Fidelity above 99%</th><th className={th}>Fidelity above 90%</th><th className={th}>Fidelity above 75%</th></tr></thead>
      <tbody>{ps.map((p) => <tr key={p} className="border-t border-line"><td className={td}>{pct(p, 1)}</td><td className={td}>{gatesUntil(p, 0.99)}</td><td className={td}>{gatesUntil(p, 0.9)}</td><td className={td}>{gatesUntil(p, 0.75)}</td></tr>)}</tbody>
    </Wrap>
  );
}

export function CoherenceBudgetTable() {
  const ratios = [20, 100, 500, 1000, 5000];
  return (
    <Wrap cap="Number of gates before the coherence factor e^(−t/T2) drops to a given level, as a function of the ratio T2 / gate time.">
      <thead><tr><th className={th}>T2 ÷ gate time</th><th className={th}>Coherence 90%</th><th className={th}>Coherence 50%</th><th className={th}>Coherence 1/e</th></tr></thead>
      <tbody>{ratios.map((r) => <tr key={r} className="border-t border-line"><td className={td}>{r}</td><td className={td}>{gatesUntilCoherence(1, r, 0.9)}</td><td className={td}>{gatesUntilCoherence(1, r, 0.5)}</td><td className={td}>{gatesUntilCoherence(1, r, 1 / Math.E)}</td></tr>)}</tbody>
    </Wrap>
  );
}
