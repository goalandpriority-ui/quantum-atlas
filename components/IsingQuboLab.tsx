"use client";

import { useMemo, useState } from "react";
import { quboToIsing, quboEnergy, isingEnergy, bitsOf, spinsOf, groundQubo, groundIsing, partitionIsing, minDifference, selectGround, minPenalty, selectQubo, dynamicRange, randomIsing, localMinima, greedy, anneal, mulberry32, zeros2 } from "../lib/quantum/ising";
import type { Qubo } from "../lib/quantum/ising";

type Tab = "convert" | "partition" | "penalty" | "search";
const TABS: { id: Tab; label: string }[] = [
  { id: "convert", label: "QUBO and Ising" },
  { id: "partition", label: "Number partitioning" },
  { id: "penalty", label: "Constraints as penalties" },
  { id: "search", label: "Finding the minimum" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const f = (x: number, d = 2) => (Math.abs(x) < 5e-13 ? (0).toFixed(d) : x.toFixed(d));
function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const showBits = (k: number, n: number) => bitsOf(k, n).join("");
const showSpins = (k: number, n: number) => spinsOf(k, n).map((s) => (s > 0 ? "+" : "-")).join("");

const PRESETS: { name: string; q: Qubo }[] = [
  { name: "Two items that conflict", q: { n: 3, Q: [[-2, 3, 0], [0, -3, 1], [0, 0, -1]] } },
  { name: "A chain of four", q: { n: 4, Q: [[-1, 2, 0, 0], [0, -1, 2, 0], [0, 0, -1, 2], [0, 0, 0, -1]] } },
  { name: "A small mixed problem", q: { n: 4, Q: [[2, -3, 1, 0], [0, -1, 2, -2], [0, 0, 3, -4], [0, 0, 0, -2]] } },
];

function Convert() {
  const [pi, setPi] = useState(0), [seed, setSeed] = useState(0);
  const q = useMemo(() => {
    if (seed === 0) return PRESETS[pi].q;
    const r = mulberry32(seed * 977), n = 4, Q = zeros2(n);
    for (let i = 0; i < n; i++) for (let j = i; j < n; j++) Q[i][j] = Math.round(r() * 8 - 4);
    return { n, Q };
  }, [pi, seed]);
  const m = useMemo(() => quboToIsing(q), [q]);
  const chk = useMemo(() => { let mx = 0; for (let k = 0; k < (1 << q.n); k++) mx = Math.max(mx, Math.abs(quboEnergy(q, bitsOf(k, q.n)) - isingEnergy(m, spinsOf(k, q.n)))); return mx; }, [q, m]);
  const gq = useMemo(() => groundQubo(q), [q]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A QUBO assigns an energy to a string of bits: a cost for each bit that is 1 and a cost for each pair that are both 1. An Ising model assigns an energy to a string of spins that are plus or minus one: a field on each spin and a coupling for each pair. They are the same thing in two notations. Setting x = (1 + s) / 2 turns one into the other, with a constant offset. The table lists both forms for the problem you choose, and compares the two energies on every one of the 2^n assignments.</p>
      <div className="flex flex-wrap gap-2 items-center text-xs">
        {PRESETS.map((p, i) => <button key={p.name} className={`${btn} ${seed === 0 && pi === i ? "border-quantum bg-quantum-50" : ""}`} onClick={() => { setPi(i); setSeed(0); }}>{p.name}</button>)}
        <button className={btn} onClick={() => setSeed(seed + 1)}>Random integers</button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 text-xs">
        <div><p className="text-ink-soft mb-1">QUBO. Diagonal: cost of a bit being 1. Above: cost of a pair both being 1.</p>
          <table className="font-mono"><tbody>{q.Q.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j} className="pr-3 py-0.5">{j >= i ? f(v, 0) : ""}</td>)}</tr>)}</tbody></table></div>
        <div><p className="text-ink-soft mb-1">Ising. Diagonal: field h. Above: coupling J. Offset c = {f(m.c)}.</p>
          <table className="font-mono"><tbody>{m.J.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j} className="pr-3 py-0.5">{j === i ? f(m.h[i]) : j > i ? f(v) : ""}</td>)}</tr>)}</tbody></table></div>
      </div>
      <table className="text-sm"><tbody>
        <Row k="Largest difference of the two energies over all assignments" v={chk.toExponential(1)} note={`${1 << q.n} assignments compared`} />
        <Row k="Lowest QUBO energy" v={f(gq.e)} note={`bits ${gq.states.map((k) => showBits(k, q.n)).join(", ")}`} />
        <Row k="Same assignment as spins" v={gq.states.map((k) => showSpins(k, q.n)).join(", ")} note="plus means bit 1" />
        <Row k="Lowest Ising energy" v={f(groundIsing(m).e)} note="equal, including the offset" />
      </tbody></table>
    </div>
  );
}

const SETS: { name: string; a: number[] }[] = [
  { name: "4, 5, 6, 7, 8", a: [4, 5, 6, 7, 8] },
  { name: "3, 1, 1, 2, 2, 1", a: [3, 1, 1, 2, 2, 1] },
  { name: "7, 9, 13, 21, 34, 55", a: [7, 9, 13, 21, 34, 55] },
  { name: "12, 15, 31, 40, 52, 66, 71", a: [12, 15, 31, 40, 52, 66, 71] },
];
function Partition() {
  const [si, setSi] = useState(0);
  const a = SETS[si].a, total = a.reduce((x, y) => x + y, 0);
  const m = useMemo(() => partitionIsing(a), [a]);
  const md = useMemo(() => minDifference(a), [a]);
  const g = useMemo(() => groundIsing(m, 2), [m]);
  const dr = dynamicRange(m);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Split a list of numbers into two groups with sums as close as possible. Give each number a spin: plus puts it in the first group and minus in the second. The difference of the two sums is the sum of the numbers times their spins, and the energy is its square, so the lowest energy is the square of the smallest possible difference. Expanding the square gives an Ising model with no fields and a coupling of 2 a_i a_j between every pair. Every pair is coupled, and the couplings span a range that grows with the numbers.</p>
      <div className="flex flex-wrap gap-2">{SETS.map((s, i) => <button key={s.name} className={`${btn} ${si === i ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setSi(i)}>{s.name}</button>)}</div>
      <table className="text-sm"><tbody>
        <Row k="Numbers and their total" v={`${a.join(", ")}  total ${total}`} />
        <Row k="Smallest possible difference" v={String(md.diff)} note={total % 2 === 0 ? "the total is even, so 0 is possible" : "the total is odd, so at least 1"} />
        <Row k="Lowest Ising energy" v={String(g.e)} note={`equals the difference squared, ${md.diff * md.diff}`} />
        <Row k="Assignments that reach it" v={String(g.count)} note="swapping the two groups gives the same split, so they come in pairs" />
        <Row k="Gap to the next energy level" v={String(g.gap)} note="how far the best wrong split is above the best split" />
        <Row k="Range of coupling sizes" v={`${f(dr.min, 0)} to ${f(dr.max, 0)}`} note={`ratio ${f(dr.ratio, 1)}`} />
      </tbody></table>
      <p className="text-xs text-ink-soft">Number partitioning is a standard example in the literature, and the lab checks it by trying every split. Seven numbers is 128 splits.</p>
    </div>
  );
}

const VALUES = [5, 3, 8, 6, 2, 7];
function Penalty() {
  const [K, setK] = useState(3), [lam, setLam] = useState(2);
  const need = useMemo(() => minPenalty(VALUES, K), [K]);
  const s = useMemo(() => selectGround(VALUES, K, lam), [K, lam]);
  const dr = useMemo(() => { const q = selectQubo(VALUES, K, lam); return dynamicRange(quboToIsing(q)); }, [K, lam]);
  const best = useMemo(() => selectGround(VALUES, K, Math.max(lam, need + 0.01)), [K, lam, need]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Problems with rules, such as choose exactly K items, do not fit into a QUBO directly, because a QUBO has no constraints. The usual trick is to add a penalty that is zero when the rule holds and positive when it does not: lambda times (number chosen − K) squared. If lambda is too small the lowest energy breaks the rule, because the gain from breaking it is larger than the penalty. If it is too large the rule holds, but the penalty swamps the values, and the coefficients span a wide range that hardware and heuristics handle badly. The lab finds the smallest lambda that works by trying every assignment.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Items to choose, K = ${K}`, K, 1, 5, 1, setK)}
        {slider(`Penalty weight lambda = ${lam}`, lam, 0, 30, 0.25, setLam)}
      </div>
      <table className="text-sm"><tbody>
        <Row k="Item values" v={VALUES.join(", ")} note="the goal is the largest total value" />
        <Row k="Lowest-energy choice" v={s.chosen.map((b, i) => (b ? String(VALUES[i]) : "-")).join(" ")} note={`${s.count} items chosen`} />
        <Row k="Rule satisfied?" v={s.count === K ? "yes" : "no"} note={s.count === K ? "the minimum is a legal choice" : "the penalty is too small, so the minimum breaks the rule"} />
        <Row k="Smallest penalty that works" v={f(need)} note="found by checking every assignment" />
        <Row k="Range of coefficient sizes at this penalty" v={`${f(dr.ratio, 1)}`} note="largest divided by smallest nonzero, in the Ising form" />
        <Row k="Best legal total value" v={String(best.chosen.reduce((t, b, i) => t + b * VALUES[i], 0))} note="what an exact solver returns once the penalty is large enough" />
      </tbody></table>
    </div>
  );
}

function Search() {
  const [n, setN] = useState(10), [seed, setSeed] = useState(1), [sweeps, setSweeps] = useState(20);
  const m = useMemo(() => randomIsing(n, 100 + seed), [n, seed]);
  const gr = useMemo(() => groundIsing(m, 1), [m]);
  const lm = useMemo(() => localMinima(m), [m]);
  const res = useMemo(() => {
    let g = 0, a = 0; const runs = 100;
    for (let k = 0; k < runs; k++) { if (greedy(m, 7000 + k) <= gr.e + 1e-9) g++; if (anneal(m, 9000 + k, sweeps) <= gr.e + 1e-9) a++; }
    return { g: g / runs, a: a / runs, runs };
  }, [m, gr, sweeps]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A random Ising model with a coupling between every pair, drawn from a Gaussian. The lab finds the exact lowest energy by trying all 2^n assignments, counts the local minima, which are the assignments where no single flip helps and where a greedy search can get stuck, and measures how often greedy descent and simulated annealing find the true minimum from random starts. Each run starts from a different random state.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Spins n = ${n}`, n, 6, 14, 1, setN)}
        {slider(`Annealing sweeps = ${sweeps}`, sweeps, 2, 200, 2, setSweeps)}
        <button className={btn} onClick={() => setSeed(seed + 1)}>New random instance</button>
      </div>
      <table className="text-sm"><tbody>
        <Row k="Assignments" v={(1 << n).toLocaleString("en-US")} />
        <Row k="Exact lowest energy" v={f(gr.e, 3)} note={`reached by ${gr.count} assignments (a state and its mirror count as two)`} />
        <Row k="Gap to the next level" v={f(gr.gap, 3)} />
        <Row k="Single-flip local minima" v={String(lm)} note="the lowest-energy state and its mirror are among them" />
        <Row k="Greedy descent finds the minimum" v={`${f(100 * res.g, 0)}%`} note={`${res.runs} random starts`} />
        <Row k="Simulated annealing finds the minimum" v={`${f(100 * res.a, 0)}%`} note={`${sweeps} sweeps, ${res.runs} runs`} />
      </tbody></table>
      <p className="text-xs text-ink-soft">Small instances are easy for annealing. The exponential cost shows only as n grows far beyond what the lab can enumerate, and even then annealing often does well on random instances. Hard instances need structure.</p>
    </div>
  );
}

export default function IsingQuboLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "convert");
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>
      {tab === "convert" && <Convert />}
      {tab === "partition" && <Partition />}
      {tab === "penalty" && <Penalty />}
      {tab === "search" && <Search />}
    </div>
  );
}
