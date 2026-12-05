"use client";

import { useMemo, useState } from "react";
import {
  runCircuit, canonical, entropy, presets, randomClifford, gateText, stabStrings, destabStrings, stabilizerStateCount, cliffordGroupSize,
  enumerateStabilizerStates, tableauBits, stateVectorBytes, gateBitOps, measureBitOpsWorst, measureZ, type Gate,
} from "../lib/quantum/stabilizer";
import { mulberry32 } from "../lib/quantum/sim";

type Tab = "tableau" | "entanglement" | "counting" | "cost";
const TABS: { id: Tab; label: string }[] = [
  { id: "tableau", label: "Circuit and tableau" },
  { id: "entanglement", label: "Entanglement" },
  { id: "counting", label: "How many states" },
  { id: "cost", label: "Cost of simulation" },
];

const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum disabled:opacity-40";
const btnOn = "rounded-lg border border-quantum bg-quantum-50 px-3 py-1.5 text-sm text-ink";
const sel = "rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink";
const GATES = ["H", "S", "Sdg", "X", "Y", "Z", "CX", "CZ", "SWAP", "MZ", "MX"] as const;
const TWO = new Set(["CX", "CZ", "SWAP"]);

function EntropyBars({ values, max, label }: { values: number[]; max: number[]; label: string }) {
  const top = Math.max(...max, 1);
  return (
    <div>
      <div className="flex items-end gap-2 h-28 rounded-lg border border-line p-2" role="img" aria-label={label}>
        {values.map((v, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end h-full" title={`k = ${i + 1}: ${v.toFixed(2)} bits (largest possible ${max[i]})`}>
            <div className="w-full relative flex items-end" style={{ height: `${(max[i] / top) * 100}%` }}>
              <div className="absolute inset-0 rounded-sm border border-line" />
              <div className="w-full rounded-sm bg-quantum relative" style={{ height: `${Math.max(v > 1e-9 ? 4 : 0, (v / max[i]) * 100)}%` }} />
            </div>
            <span className="text-[10px] text-ink-soft font-mono mt-1">{i + 1}</span>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-ink-soft mt-1">Filled bar: entropy in bits between the first k qubits and the rest. Outline: the largest value possible for that cut.</p>
    </div>
  );
}

// ------------------------------------------------------------------ circuit and tableau

function TableauTab() {
  const [n, setN] = useState(3);
  const [gates, setGates] = useState<Gate[]>(() => presets.ghz(3));
  const [seed, setSeed] = useState(1);
  const [g, setG] = useState<(typeof GATES)[number]>("H");
  const [a, setA] = useState(0);
  const [b, setB] = useState(1);
  const [showDestab, setShowDestab] = useState(false);

  const run = useMemo(() => runCircuit(n, gates, mulberry32(seed)), [n, gates, seed]);
  const stabs = stabStrings(run.tab);
  const destabs = destabStrings(run.tab);
  const known = useMemo(() => {
    const key = canonical(run.tab).join("|");
    const cands: [string, Gate[]][] = [["the all-zero state |0…0⟩", []], ["the product state |+…+⟩", presets.plus(n)], ["the GHZ state", presets.ghz(n)], ["the linear cluster state", presets.cluster(n)]];
    if (n >= 2) cands.push(["a Bell pair on qubits 0 and 1 with the rest in |0⟩", presets.bell(n)]);
    for (const [name, c] of cands) if (canonical(runCircuit(n, c, mulberry32(1)).tab).join("|") === key) return name;
    return null;
  }, [run, n]);

  const changeN = (m: number) => { setN(m); setGates([]); setA(0); setB(Math.min(1, m - 1)); };
  const add = () => {
    const gate: Gate = TWO.has(g) ? { g: g as "CX" | "CZ" | "SWAP", a, b } : { g: g as Exclude<(typeof GATES)[number], "CX" | "CZ" | "SWAP">, a };
    if (TWO.has(g) && a === b) return;
    setGates((x) => [...x, gate]);
  };
  const measured = run.log.filter((l) => l.m);

  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">The state of {n} qubits is stored as {n} Pauli strings, the stabilizers, which the state obeys with eigenvalue +1. A Clifford gate rewrites each string. A measurement either has a fixed answer or is a fair coin, and the tableau says which. Nothing here uses amplitudes. Add gates and watch the strings change.</p>
      <div className="flex flex-wrap gap-3 items-end mb-3 text-xs">
        <label className="flex flex-col gap-1">Qubits
          <select className={sel} value={n} onChange={(e) => changeN(Number(e.target.value))}>{[2, 3, 4, 5, 6].map((v) => <option key={v} value={v}>{v}</option>)}</select>
        </label>
        <label className="flex flex-col gap-1">Gate
          <select className={sel} value={g} onChange={(e) => setG(e.target.value as (typeof GATES)[number])}>{GATES.map((v) => <option key={v} value={v}>{v === "MZ" ? "Measure Z" : v === "MX" ? "Measure X" : v === "CX" ? "CNOT" : v}</option>)}</select>
        </label>
        <label className="flex flex-col gap-1">{TWO.has(g) ? "Control / first qubit" : "Qubit"}
          <select className={sel} value={a} onChange={(e) => setA(Number(e.target.value))}>{Array.from({ length: n }, (_, i) => <option key={i} value={i}>{i}</option>)}</select>
        </label>
        {TWO.has(g) && (
          <label className="flex flex-col gap-1">Target / second qubit
            <select className={sel} value={b} onChange={(e) => setB(Number(e.target.value))}>{Array.from({ length: n }, (_, i) => <option key={i} value={i}>{i}</option>)}</select>
          </label>
        )}
        <button className={btn} onClick={add} disabled={TWO.has(g) && a === b}>Add gate</button>
        <button className={btn} onClick={() => setGates((x) => x.slice(0, -1))} disabled={!gates.length}>Undo</button>
        <button className={btn} onClick={() => setGates([])}>Reset</button>
        <button className={btn} onClick={() => setSeed((s) => s + 1)}>Re-roll random outcomes</button>
      </div>
      <div className="flex flex-wrap gap-2 mb-4 text-xs">
        <span className="text-ink-soft self-center">Presets:</span>
        <button className={btn} onClick={() => setGates(presets.ghz(n))}>GHZ</button>
        <button className={btn} onClick={() => setGates(presets.cluster(n))}>Cluster</button>
        <button className={btn} onClick={() => setGates(presets.plus(n))}>All |+⟩</button>
        {n >= 2 && <button className={btn} onClick={() => setGates(presets.bell(n))}>Bell pair on 0, 1</button>}
        <button className={btn} onClick={() => setGates(randomClifford(n, 4 * n, mulberry32(seed + 100)))}>Random Clifford</button>
        <button className={showDestab ? btnOn : btn} onClick={() => setShowDestab((v) => !v)} aria-pressed={showDestab}>Show destabilizers</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Circuit ({gates.length} step{gates.length === 1 ? "" : "s"})</p>
          <p className="font-mono text-ink break-words">{gates.length ? gates.map(gateText).join(" · ") : "empty, the state is |0…0⟩"}</p>
          {measured.length > 0 && (
            <div>
              <p className="text-ink mt-2">Measurements</p>
              <ul className="font-mono space-y-0.5">{measured.map((l) => <li key={l.step}>step {l.step + 1}: {gateText(l.gate)} gave {l.m!.outcome}, {l.m!.random ? "a fair coin" : "fixed by the state"}</li>)}</ul>
            </div>
          )}
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Stabilizer generators {known ? `, this is ${known}` : ""}</p>
          <ul className="font-mono text-ink space-y-0.5">{stabs.map((s, i) => <li key={i}>{s}</li>)}</ul>
          {showDestab && <><p className="text-ink mt-2">Destabilizers (the partner of each generator)</p><ul className="font-mono space-y-0.5">{destabs.map((s, i) => <li key={i}>{s}</li>)}</ul></>}
          <p>Entropy between qubit 0 and the rest: <span className="font-mono text-ink">{entropy(run.tab, [0])}</span> bit{entropy(run.tab, [0]) === 1 ? "" : "s"}.{n >= 2 && <> Between qubits 0..{Math.floor(n / 2) - 1} and the rest: <span className="font-mono text-ink">{entropy(run.tab, Array.from({ length: Math.floor(n / 2) }, (_, i) => i))}</span>.</>}</p>
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">Try this: with the GHZ preset, add Measure Z on qubit 0. The result is a fair coin and every other generator becomes a Z string, so the other qubits are now fixed to match. Measure qubit 1: it is no longer random. That is a whole GHZ collapse, tracked with a handful of bits.</p>
    </div>
  );
}

// ------------------------------------------------------------------ entanglement

function EntanglementTab() {
  const [n, setN] = useState(8);
  const [family, setFamily] = useState<"ghz" | "cluster" | "bell" | "random">("random");
  const [depth, setDepth] = useState(6);
  const [seed, setSeed] = useState(1);
  const tab = useMemo(() => {
    const rng = mulberry32(seed);
    let gates: Gate[];
    if (family === "ghz") gates = presets.ghz(n);
    else if (family === "cluster") gates = presets.cluster(n);
    else if (family === "bell") gates = Array.from({ length: Math.floor(n / 2) }, (_, i) => [{ g: "H", a: 2 * i } as Gate, { g: "CX", a: 2 * i, b: 2 * i + 1 } as Gate]).flat();
    else gates = randomClifford(n, depth * n, rng);
    return runCircuit(n, gates, rng).tab;
  }, [n, family, depth, seed]);
  const vals = Array.from({ length: n - 1 }, (_, k) => entropy(tab, Array.from({ length: k + 1 }, (_, i) => i)));
  const max = Array.from({ length: n - 1 }, (_, k) => Math.min(k + 1, n - k - 1));
  const avg = useMemo(() => {
    if (family !== "random") return null;
    const rng = mulberry32(seed * 31 + 5);
    const S = 200, sums = Array(n - 1).fill(0);
    for (let s = 0; s < S; s++) { const t = runCircuit(n, randomClifford(n, depth * n, rng), rng).tab; for (let k = 1; k < n; k++) sums[k - 1] += entropy(t, Array.from({ length: k }, (_, i) => i)); }
    return sums.map((v) => v / S);
  }, [family, n, depth, seed]);
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">For a stabilizer state the entanglement entropy across any cut is a whole number of bits, read off from the rank of the generators restricted to one side. It needs no amplitudes and no density matrices. Shallow circuits give little entanglement. Deep random Clifford circuits approach the largest possible value.</p>
      <div className="flex flex-wrap gap-3 items-end mb-3 text-xs">
        <label className="flex flex-col gap-1">State
          <select className={sel} value={family} onChange={(e) => setFamily(e.target.value as typeof family)}>
            <option value="random">Random Clifford circuit</option><option value="ghz">GHZ</option><option value="cluster">Linear cluster</option><option value="bell">Bell pairs on (0,1), (2,3), …</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">Qubits {n}<input type="range" min={4} max={12} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
        {family === "random" && <label className="flex flex-col gap-1">Circuit depth (layers per qubit) {depth}<input type="range" min={0} max={8} value={depth} onChange={(e) => setDepth(Number(e.target.value))} /></label>}
        {family === "random" && <button className={btn} onClick={() => setSeed((s) => s + 1)}>New random circuit</button>}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3">
          <p className="text-xs text-ink mb-2">Entropy across the cut after the first k qubits</p>
          <EntropyBars values={vals} max={max} label="Entanglement entropy across each prefix cut" />
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Reading it</p>
          <p>Largest possible total over all cuts: <span className="font-mono text-ink">{max.reduce((s, v) => s + v, 0)}</span>. This state: <span className="font-mono text-ink">{vals.reduce((s, v) => s + v, 0)}</span>.</p>
          {family === "ghz" && <p>A GHZ state has exactly one bit of entanglement across every cut, however many qubits there are. It is highly correlated but not very entangled in this sense.</p>}
          {family === "cluster" && <p>A linear cluster state has one bit across every cut: each neighbouring pair is linked once. A 2D cluster state would grow with the size of the cut’s boundary.</p>}
          {family === "bell" && <p>Cuts that split a pair carry one bit and cuts between pairs carry none, so the pattern alternates.</p>}
          {family === "random" && avg && (
            <>
              <p>Mean over 200 fresh random circuits at this depth: <span className="font-mono text-ink">{avg.map((v) => v.toFixed(2)).join(", ")}</span>.</p>
              <p>At depth 0 there is no entanglement. By about six layers per qubit the average is close to its limit, which is a little below the largest possible value at the middle cut.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ counting

function CountingTab() {
  const found = useMemo(() => [1, 2, 3].map((n) => enumerateStabilizerStates(n)), []);
  const ns = [1, 2, 3, 4, 5, 6, 8, 10];
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">Stabilizer states are special. A single qubit has six of them: the two eigenstates of each of X, Y and Z, which sit on the six points where the Bloch sphere meets its axes. For n qubits the count is 2^n ∏ (2^k + 1), a finite number, while the set of all states is a continuum. The lab finds the small cases by exhaustive search from |0…0⟩ using only H, S and CNOT.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">n</th><th className="font-normal">Formula</th><th className="font-normal">Found by search</th><th className="font-normal">Clifford operations</th></tr></thead>
            <tbody>{ns.map((n) => <tr key={n} className="border-t border-line"><td>{n}</td><td>{stabilizerStateCount(n).toLocaleString("en-US", { maximumFractionDigits: 0 })}</td><td>{n <= 3 ? found[n - 1].toLocaleString() : "–"}</td><td>{cliffordGroupSize(n).toExponential(2)}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">Why this matters</p>
          <p>Every circuit made only of H, S and CNOT, with Z-basis inputs and measurements, keeps the state inside this finite set. That is why a classical computer can follow it efficiently. Add a single T gate and the state leaves the set: for one qubit, T applied to |+⟩ gives a Bloch vector at 45 degrees between the X and Y axes, which is none of the six.</p>
          <p>The count of Clifford operations grows roughly like 2^(2n²), so it dwarfs the number of states. Different circuits give the same operation, and many operations give the same state from |0…0⟩.</p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ cost

const human = (b: number) => {
  const u = ["bytes", "kilobytes", "megabytes", "gigabytes", "terabytes", "petabytes", "exabytes"];
  let i = 0, v = b;
  while (v >= 1000 && i < u.length - 1) { v /= 1000; i++; }
  return v >= 1e6 ? `${v.toExponential(1)} ${u[i]}` : `${v < 10 ? v.toFixed(1) : Math.round(v).toLocaleString()} ${u[i]}`;
};

function CostTab() {
  const [size, setSize] = useState(100);
  const [result, setResult] = useState<{ n: number; outcomes: number[]; fixed: number; allEqual: boolean } | null>(null);
  const runGhz = () => {
    const rng = mulberry32(size);
    const r = runCircuit(size, presets.ghz(size), rng);
    const outcomes: number[] = []; let fixed = 0;
    for (let q = 0; q < size; q++) { const m = measureZ(r.tab, q, rng); outcomes.push(m.outcome); if (!m.random) fixed++; }
    setResult({ n: size, outcomes, fixed, allEqual: new Set(outcomes).size === 1 });
  };
  const ns = [10, 30, 50, 100, 1000];
  return (
    <div className="text-sm text-ink-muted">
      <p className="text-xs mb-3">A state vector for n qubits needs 2^n amplitudes. A stabilizer tableau needs about 4n² bits. At n = 50 that is the difference between 18 petabytes and about a kilobyte. The catch is the gate set: only Clifford gates and Pauli measurements are allowed. Use the demo below to simulate a GHZ state far beyond what any state-vector simulator could hold.</p>
      <div className="flex flex-wrap gap-3 items-end mb-3 text-xs">
        <label className="flex flex-col gap-1">GHZ size
          <select className={sel} value={size} onChange={(e) => setSize(Number(e.target.value))}>{[50, 100, 200, 400].map((v) => <option key={v} value={v}>{v} qubits</option>)}</select>
        </label>
        <button className={btn} onClick={runGhz}>Build it and measure every qubit</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line p-3 text-xs overflow-x-auto">
          <table className="w-full font-mono">
            <thead className="text-ink-soft font-sans"><tr className="text-left"><th className="font-normal">n</th><th className="font-normal">Tableau bits</th><th className="font-normal">State vector</th><th className="font-normal">Bit ops per gate</th></tr></thead>
            <tbody>{ns.map((n) => <tr key={n} className="border-t border-line"><td>{n}</td><td>{tableauBits(n).toLocaleString()}</td><td>{human(stateVectorBytes(n))}</td><td>{gateBitOps(n).toLocaleString()}</td></tr>)}</tbody>
          </table>
          <p className="font-sans mt-2">Worst-case bit operations for one measurement: 2n², for example {measureBitOpsWorst(100).toLocaleString()} at n = 100.</p>
        </div>
        <div className="rounded-xl border border-line p-3 text-xs space-y-2">
          <p className="text-ink">GHZ demo</p>
          {result ? (
            <>
              <p>Built a {result.n}-qubit GHZ state and measured every qubit in the Z basis.</p>
              <p>All {result.n} outcomes equal: <strong className="text-ink">{result.allEqual ? "yes" : "no"}</strong>. First outcome: <span className="font-mono text-ink">{result.outcomes[0]}</span>.</p>
              <p>Outcomes that were fixed by earlier measurements: <span className="font-mono text-ink">{result.fixed}</span> of {result.n}. Only the first was a coin flip.</p>
              <p className="font-mono break-all text-[10px]">{result.outcomes.slice(0, 120).join("")}{result.n > 120 ? "…" : ""}</p>
            </>
          ) : <p>Press the button. The state-vector version of this would need 2^{size} amplitudes.</p>}
        </div>
      </div>
      <p className="text-xs mt-3 leading-relaxed">This is the Gottesman–Knill theorem at work. It does not say quantum computers are useless: Clifford circuits alone are not universal. It says the speedup must come from somewhere else, and the cost of that something, non-Clifford gates, is what dominates fault-tolerant designs.</p>
    </div>
  );
}

export default function StabilizerLab({ initial = "tableau" }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" className="flex flex-wrap gap-2 mb-4">
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)}
            className={`rounded-full px-3 py-1 text-sm border ${tab === x.id ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"}`}>{x.label}</button>
        ))}
      </div>
      {tab === "tableau" && <TableauTab />}
      {tab === "entanglement" && <EntanglementTab />}
      {tab === "counting" && <CountingTab />}
      {tab === "cost" && <CostTab />}
    </div>
  );
}
