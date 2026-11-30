"use client";

import { useState } from "react";

const machines = [
  { id: "laptop", label: "Laptop (16 GB)", bytes: 16e9 },
  { id: "server", label: "Large server (1 TB)", bytes: 1e12 },
  { id: "cluster", label: "Big cluster (1 PB)", bytes: 1e15 },
  { id: "super", label: "Top supercomputer (about 10 PB, order of magnitude)", bytes: 1e16 },
  { id: "exa", label: "Hypothetical machine (1 exabyte)", bytes: 1e18 },
];

export default function SimulationWall() {
  const [id, setId] = useState("super");
  const m = machines.find((x) => x.id === id) ?? machines[3];
  const maxQubits = Math.floor(Math.log2(m.bytes / 16));
  const nextTen = Math.pow(2, 10);

  return (
    <div className="rounded-xl border border-line bg-surface p-5 my-8 max-w-3xl not-prose">
      <p className="font-mono text-[11px] uppercase tracking-widest text-quantum mb-1">Interactive</p>
      <h3 className="font-serif text-xl font-semibold text-ink mb-3">The simulation wall: how many qubits fit in memory?</h3>
      <label htmlFor="machine" className="block text-sm text-ink-muted mb-1">Pick a classical machine</label>
      <select id="machine" value={id} onChange={(e) => setId(e.target.value)} className="w-full rounded-lg border border-line bg-paper p-2 text-sm text-ink mb-4">
        {machines.map((x) => (<option key={x.id} value={x.id}>{x.label}</option>))}
      </select>
      <div className="grid sm:grid-cols-3 gap-3 text-sm" aria-live="polite">
        <div className="rounded-lg bg-paper p-3"><p className="text-ink-soft text-xs">Largest exact simulation</p><p className="font-semibold text-ink">about {maxQubits} qubits</p></div>
        <div className="rounded-lg bg-paper p-3"><p className="text-ink-soft text-xs">Memory to add 10 more qubits</p><p className="font-semibold text-ink">{nextTen.toLocaleString("en")}× more</p></div>
        <div className="rounded-lg bg-paper p-3"><p className="text-ink-soft text-xs">Qubits on a chip today</p><p className="font-semibold text-ink">tens to a few thousand</p></div>
      </div>
      <p className="text-xs text-ink-soft mt-3">
        Assumes the full state vector is stored, with 16 bytes per amplitude. Real simulators use tricks such as tensor networks that handle many circuits far beyond this limit, especially circuits with little entanglement, so this is a ceiling for the general, hardest case only. It also ignores noise: a noisy quantum chip is not a perfect quantum computer, which is why simulation methods can sometimes keep up with it.
      </p>
    </div>
  );
}
