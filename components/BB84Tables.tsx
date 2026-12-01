import type { ReactNode } from "react";
import { run, expectedQber, evadeProb, keyFraction, h2, finalKeyBits } from "@/lib/quantum/bb84";

const th = "py-1 pr-3 text-left text-xs text-ink-soft font-normal";
const td = "py-1.5 pr-3 font-mono text-ink-muted";
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;

function Wrap({ cap, children }: { cap: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm min-w-[480px]">
        <caption className="text-left text-xs text-ink-soft pb-2">{cap}</caption>
        {children}
      </table>
    </div>
  );
}

export function EncodingTable() {
  return (
    <Wrap cap="The four states Alice can send. Each basis holds two orthogonal states.">
      <thead><tr><th className={th}>Basis</th><th className={th}>Bit 0</th><th className={th}>Bit 1</th></tr></thead>
      <tbody>
        <tr className="border-t border-line"><td className={td}>Rectilinear (+, the Z basis)</td><td className={td}>|0⟩</td><td className={td}>|1⟩</td></tr>
        <tr className="border-t border-line"><td className={td}>Diagonal (×, the X basis)</td><td className={td}>|+⟩ = (|0⟩+|1⟩)/√2</td><td className={td}>|−⟩ = (|0⟩−|1⟩)/√2</td></tr>
      </tbody>
    </Wrap>
  );
}

export function OutcomesTable() {
  return (
    <Wrap cap="What Bob reads, given Alice’s basis and his own.">
      <thead><tr><th className={th}>Alice’s basis</th><th className={th}>Bob’s basis</th><th className={th}>Bob’s bit</th><th className={th}>Kept?</th></tr></thead>
      <tbody>
        <tr className="border-t border-line"><td className={td}>+</td><td className={td}>+</td><td className={td}>Alice’s bit, for certain</td><td className={td}>yes</td></tr>
        <tr className="border-t border-line"><td className={td}>×</td><td className={td}>×</td><td className={td}>Alice’s bit, for certain</td><td className={td}>yes</td></tr>
        <tr className="border-t border-line"><td className={td}>+</td><td className={td}>×</td><td className={td}>0 or 1, 50% each</td><td className={td}>no</td></tr>
        <tr className="border-t border-line"><td className={td}>×</td><td className={td}>+</td><td className={td}>0 or 1, 50% each</td><td className={td}>no</td></tr>
      </tbody>
    </Wrap>
  );
}

export function QberTable() {
  const fs = [0, 0.1, 0.25, 0.44, 0.5, 0.75, 1];
  return (
    <Wrap cap="Expected error rate in the sifted key when Eve intercepts a share of the photons, with no other noise.">
      <thead><tr><th className={th}>Share intercepted</th><th className={th}>Error rate</th><th className={th}>Above 11%?</th></tr></thead>
      <tbody>{fs.map((f) => <tr key={f} className="border-t border-line"><td className={td}>{pct(f, 0)}</td><td className={td}>{pct(expectedQber(f, 0))}</td><td className={td}>{expectedQber(f, 0) > 0.11 ? "yes, abort" : "no"}</td></tr>)}</tbody>
    </Wrap>
  );
}

export function EvadeTable() {
  return (
    <Wrap cap="Chance that an eavesdropper who intercepts every photon goes unnoticed when m sifted bits are compared.">
      <thead><tr><th className={th}>m</th><th className={th}>(3/4)^m</th></tr></thead>
      <tbody>{[5, 10, 20, 40, 80, 160].map((m) => <tr key={m} className="border-t border-line"><td className={td}>{m}</td><td className={td}>{evadeProb(m).toExponential(2)}</td></tr>)}</tbody>
    </Wrap>
  );
}

export function RateTable() {
  const qs = [0, 0.01, 0.02, 0.03, 0.05, 0.07, 0.09, 0.11];
  return (
    <Wrap cap="Asymptotic secret fraction 1 − 2h(Q) of the sifted key.">
      <thead><tr><th className={th}>Error rate Q</th><th className={th}>h(Q)</th><th className={th}>Secret fraction</th><th className={th}>Secret bits from 1000 sifted</th></tr></thead>
      <tbody>{qs.map((q) => <tr key={q} className="border-t border-line"><td className={td}>{pct(q, 0)}</td><td className={td}>{h2(q).toFixed(4)}</td><td className={td}>{keyFraction(q).toFixed(4)}</td><td className={td}>{Math.floor(1000 * keyFraction(q))}</td></tr>)}</tbody>
    </Wrap>
  );
}

export function WorkedTable() {
  const r = run({ n: 12, eve: 0, noise: 0, seed: 7, sample: 2 });
  return (
    <Wrap cap="A 12-photon run with no Eve and no noise (seed 7), produced by the lab’s own simulator.">
      <thead><tr><th className={th}>#</th><th className={th}>Alice bit</th><th className={th}>Alice basis</th><th className={th}>Bob basis</th><th className={th}>Bob bit</th><th className={th}>Kept</th></tr></thead>
      <tbody>{r.rows.map((x) => <tr key={x.i} className="border-t border-line"><td className={td}>{x.i + 1}</td><td className={td}>{x.aBit}</td><td className={td}>{x.aBasis ? "×" : "+"}</td><td className={td}>{x.bBasis ? "×" : "+"}</td><td className={td}>{x.bBit}</td><td className={td}>{x.kept ? "yes" : "no"}</td></tr>)}</tbody>
    </Wrap>
  );
}

export function BudgetTable() {
  const rows = [10000, 100000].map((n) => {
    const r = run({ n, eve: 0, noise: 0.02, seed: 11, sample: Math.round(n * 0.5 * 0.25) });
    return { n, r, key: finalKeyBits(r) };
  });
  return (
    <Wrap cap="Where the photons go, in two seeded runs with 2% channel noise and a quarter of the sifted bits compared.">
      <thead><tr><th className={th}>Photons sent</th><th className={th}>Sifted</th><th className={th}>Compared</th><th className={th}>Measured error</th><th className={th}>Secret bits (asymptotic)</th></tr></thead>
      <tbody>{rows.map(({ n, r, key }) => <tr key={n} className="border-t border-line"><td className={td}>{n}</td><td className={td}>{r.siftedLen}</td><td className={td}>{r.sampleLen}</td><td className={td}>{pct(r.qberEst)}</td><td className={td}>{key}</td></tr>)}</tbody>
    </Wrap>
  );
}
