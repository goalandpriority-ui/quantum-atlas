"use client";

import { useMemo, useState } from "react";
import { lll, qaryLattice, enumerateSvp, absDet, gaussianHeuristic, rootHermite, scramble, cvpRate, gauss2d, gso, norm } from "../lib/quantum/lattice";

type Tab = "twod" | "lll" | "cvp" | "cost";
const TABS: { id: Tab; label: string }[] = [
  { id: "twod", label: "Two dimensions" },
  { id: "lll", label: "Reduction (LLL)" },
  { id: "cvp", label: "Closest vector" },
  { id: "cost", label: "Cost of exact search" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const sel = "rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink";
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const pct = (x: number) => (100 * x).toFixed(x === 1 || x === 0 ? 0 : 1) + "%";
function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}

function Two() {
  const [a, setA] = useState(3), [b, setB] = useState(1), [c, setC] = useState(-1), [d, setD] = useState(3);
  const b1 = [a, b], b2 = [c, d];
  const det = Math.abs(a * d - b * c);
  const red = useMemo(() => (det === 0 ? null : gauss2d(b1, b2)), [a, b, c, d]); // eslint-disable-line react-hooks/exhaustive-deps
  const S = 16, W = 360, sc = W / (2 * S);
  const X = (x: number) => W / 2 + x * sc, Y = (y: number) => W / 2 - y * sc;
  const pts: number[][] = [];
  if (det !== 0) for (let i = -40; i <= 40; i++) for (let j = -40; j <= 40; j++) { const x = i * a + j * c, y = i * b + j * d; if (Math.abs(x) <= S && Math.abs(y) <= S) pts.push([x, y]); }
  const defect = det === 0 ? 0 : (norm(b1) * norm(b2)) / det;
  const preset = (v: number[]) => { setA(v[0]); setB(v[1]); setC(v[2]); setD(v[3]); };
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A lattice is the set of all whole-number combinations of some basis vectors. In two dimensions you can see it: a regular grid of dots. The same grid has many bases. A good basis has short, nearly perpendicular vectors, and a bad one has long, nearly parallel vectors, though both generate exactly the same dots. Lagrange–Gauss reduction turns a bad basis into a good one. Change the four numbers and watch the dots stay the same while the arrows change.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`b1 x = ${a}`, a, -12, 12, 1, setA)}{slider(`b1 y = ${b}`, b, -12, 12, 1, setB)}{slider(`b2 x = ${c}`, c, -12, 12, 1, setC)}{slider(`b2 y = ${d}`, d, -12, 12, 1, setD)}
        <button className={btn} onClick={() => preset([3, 1, -1, 3])}>Good basis</button>
        <button className={btn} onClick={() => preset([11, 7, 8, 6])}>Same lattice, bad basis</button>
      </div>
      <div className="flex flex-wrap gap-6 items-start">
        <svg viewBox={`0 0 ${W} ${W}`} className="w-full max-w-sm border border-line rounded-lg" role="img" aria-label="Lattice points with the chosen basis vectors in solid lines and the reduced basis in dashed lines">
          {pts.map((p, i) => <circle key={i} cx={X(p[0])} cy={Y(p[1])} r={2.2} className="fill-current text-ink-soft" />)}
          <line x1={X(0)} y1={Y(0)} x2={X(a)} y2={Y(b)} strokeWidth="2" className="stroke-current text-quantum" />
          <line x1={X(0)} y1={Y(0)} x2={X(c)} y2={Y(d)} strokeWidth="2" className="stroke-current text-quantum" />
          {red && <><line x1={X(0)} y1={Y(0)} x2={X(red.b1[0])} y2={Y(red.b1[1])} strokeWidth="2" strokeDasharray="4 3" className="stroke-current text-ink" /><line x1={X(0)} y1={Y(0)} x2={X(red.b2[0])} y2={Y(red.b2[1])} strokeWidth="2" strokeDasharray="4 3" className="stroke-current text-ink" /></>}
        </svg>
        <table className="text-sm"><tbody>
          <Row k="Determinant" v={det === 0 ? "0 (not a lattice)" : String(det)} note="Area of one cell, the same for every basis" />
          <Row k="|b1|, |b2|" v={`${norm(b1).toFixed(2)}, ${norm(b2).toFixed(2)}`} />
          <Row k="Orthogonality defect" v={det === 0 ? "none" : defect.toFixed(1)} note="1 means perpendicular" />
          {red && <Row k="Reduced basis" v={`(${red.b1.join(", ")}), (${red.b2.join(", ")})`} note="Dashed arrows" />}
          {red && <Row k="Shortest vector" v={norm(red.b1).toFixed(2)} note="Exact in two dimensions" />}
          {red && <Row k="Steps" v={String(red.steps.length - 1)} />}
        </tbody></table>
      </div>
      {red && <ol className="list-decimal pl-5 text-xs text-ink-muted space-y-0.5">{red.steps.map((s, i) => <li key={i}>{s.note}: ({s.b1.join(", ")}), ({s.b2.join(", ")})</li>)}</ol>}
    </div>
  );
}

function Lll() {
  const [n, setN] = useState(12), [q, setQ] = useState(1000003), [seed, setSeed] = useState(1);
  const r = useMemo(() => {
    const B = qaryLattice(n, q, seed);
    const L = lll(B);
    const e = enumerateSvp(L.B);
    const profile = (M: number[][]) => gso(M).n2.map((x) => 0.5 * Math.log(x) / Math.LN10);
    return { B, L, e, det: absDet(B), gh: gaussianHeuristic(n, absDet(B)), rhf: rootHermite(L.B), p0: profile(B), p1: profile(L.B) };
  }, [n, q, seed]);
  const W = 520, H = 190, Lm = 40, T = 10, Bm = 30;
  const all = r.p0.concat(r.p1);
  const lo = Math.min(...all), hi = Math.max(...all);
  const px = (i: number) => Lm + (i / (n - 1)) * (W - Lm - 12), py = (y: number) => T + (1 - (y - lo) / (hi - lo || 1)) * (H - T - Bm);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">LLL is the standard algorithm for improving a lattice basis. It repeatedly shortens each vector by subtracting whole multiples of earlier ones and swaps neighbours when the lengths are out of order. Here it runs on a random q-ary lattice of the kind that appears in learning with errors, whose first basis vector has length q. Exact shortest-vector search by enumeration is possible at these small sizes, so you can see how close LLL gets. In real cryptography the dimension is in the hundreds, and exact search is out of reach.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Dimension = ${n}`, n, 4, 20, 2, setN)}
        <label className="flex flex-col gap-1">q<select className={sel} value={q} onChange={(e) => setQ(Number(e.target.value))}>{[65537, 1000003].map((x) => <option key={x} value={x}>{x.toLocaleString("en-US")}</option>)}</select></label>
        <button className={btn} onClick={() => setSeed(seed + 1)}>New random lattice</button>
      </div>
      <table className="text-sm"><tbody>
        <Row k="Length of b1 before" v={norm(r.B[0]).toLocaleString("en-US", { maximumFractionDigits: 0 })} note="The vector (q, 0, ..., 0)" />
        <Row k="Length of b1 after LLL" v={norm(r.L.B[0]).toFixed(2)} note={`${r.L.swaps} swaps`} />
        <Row k="Exact shortest vector" v={r.e.len.toFixed(2)} note={`Enumeration visited ${r.e.nodes} nodes`} />
        <Row k="LLL length over exact" v={(norm(r.L.B[0]) / r.e.len).toFixed(3)} note="1 means LLL found a shortest vector" />
        <Row k="Gaussian heuristic" v={r.gh.toFixed(2)} note="A rule of thumb for the shortest length of a random lattice" />
        <Row k="Root Hermite factor" v={r.rhf.toFixed(4)} note="Below 1 is possible only in small dimensions" />
      </tbody></table>
      <div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label="Logarithm of Gram-Schmidt lengths before and after LLL">
          {[lo, (lo + hi) / 2, hi].map((t, i) => <g key={i}><line x1={Lm} x2={W - 12} y1={py(t)} y2={py(t)} className="stroke-current text-line" /><text x={Lm - 6} y={py(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{t.toFixed(1)}</text></g>)}
          <polyline fill="none" strokeWidth="2" className="stroke-current text-ink" strokeDasharray="4 3" points={r.p0.map((y, i) => `${px(i)},${py(y)}`).join(" ")} />
          <polyline fill="none" strokeWidth="2" className="stroke-current text-quantum" points={r.p1.map((y, i) => `${px(i)},${py(y)}`).join(" ")} />
          <text x={W / 2} y={H - 6} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">Index of the basis vector</text>
          <text x={10} y={H / 2} transform={`rotate(-90 10 ${H / 2})`} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">log10 of Gram-Schmidt length</text>
        </svg>
        <p className="text-xs text-ink-soft">Dashed: the input basis, one very long vector followed by short ones. Solid: after LLL, a slowly sloping profile. The area under both is the same, because the determinant does not change.</p>
      </div>
    </div>
  );
}

function Cvp() {
  const [n, setN] = useState(6), [s, setS] = useState(0.4), [seed, setSeed] = useState(3);
  const r = useMemo(() => {
    const B = qaryLattice(n, 257, seed), R = lll(B).B, S = scramble(B, 40, seed + 2);
    const safe = (M: number[][]) => Math.min(...gso(M).n2.map((x) => Math.sqrt(x) / 2));
    return { R, S, safeR: safe(R), safeS: safe(S), v: [cvpRate(R, s, 500, 1, false), cvpRate(R, s, 500, 1, true), cvpRate(S, s, 500, 1, false), cvpRate(S, s, 500, 1, true)], lenR: Math.max(...R.map(norm)), lenS: Math.max(...S.map(norm)) };
  }, [n, s, seed]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The closest vector problem asks for the lattice point nearest to a given target. Decryption in a lattice scheme is of this kind: the ciphertext is a lattice point plus a small error, and the key holder removes the error. Babai&apos;s methods do it quickly if the basis is good. They fail with a bad basis, even though the lattice and the target are the same. This is the picture of a public key and a private key: two bases of one lattice. This tab uses 500 random targets per setting.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Dimension = ${n}`, n, 2, 8, 1, setN)}
        {slider(`Noise sigma = ${s.toFixed(2)}`, s, 0.1, 1.2, 0.05, setS)}
        <button className={btn} onClick={() => setSeed(seed + 1)}>New lattice</button>
      </div>
      <table className="text-sm"><thead><tr><th className="text-left font-normal text-ink-soft pr-6">Basis</th><th className="text-left font-normal text-ink-soft pr-6">Longest vector</th><th className="text-left font-normal text-ink-soft pr-6">Safe radius</th><th className="text-left font-normal text-ink-soft pr-6">Rounding</th><th className="text-left font-normal text-ink-soft">Nearest plane</th></tr></thead>
        <tbody>
          <tr><td className="pr-6">Good (LLL-reduced)</td><td className="pr-6 font-mono">{r.lenR.toFixed(1)}</td><td className="pr-6 font-mono">{r.safeR.toFixed(2)}</td><td className="pr-6 font-mono">{pct(r.v[0])}</td><td className="font-mono">{pct(r.v[1])}</td></tr>
          <tr><td className="pr-6">Bad (scrambled)</td><td className="pr-6 font-mono">{r.lenS.toFixed(1)}</td><td className="pr-6 font-mono">{r.safeS.toFixed(3)}</td><td className="pr-6 font-mono">{pct(r.v[2])}</td><td className="font-mono">{pct(r.v[3])}</td></tr>
        </tbody></table>
      <p className="text-xs text-ink-soft">The safe radius is half the shortest Gram-Schmidt length. Nearest-plane decoding is certain to succeed when the error along every Gram-Schmidt direction is smaller than half of that direction&apos;s length, so a bad basis, whose shortest orthogonal length is tiny, tolerates almost no noise. Gaussian noise can exceed the radius in some direction, which is why success falls gradually and not suddenly.</p>
    </div>
  );
}

function Cost() {
  const [q, setQ] = useState(1000003);
  const rows = useMemo(() => [4, 6, 8, 10, 12, 14, 16, 18, 20].map((n) => {
    let nodes = 0; const T = 6;
    for (let s = 1; s <= T; s++) nodes += enumerateSvp(lll(qaryLattice(n, q, s)).B).nodes;
    return { n, nodes: nodes / T };
  }), [q]);
  const mx = Math.max(...rows.map((r) => Math.log10(r.nodes)));
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Exact search for the shortest vector, by enumeration, tries every lattice point inside a ball around the origin. The number of points to try grows quickly with the dimension. This tab counts the nodes the enumeration visits after LLL has prepared the basis. The dimensions here, 4 to 20, are tiny. Real parameters have hundreds of dimensions, where exact enumeration is far out of reach and cryptanalysts use stronger reduction methods that trade accuracy for time. Those are not implemented here.</p>
      <label className="flex flex-col gap-1 text-xs w-48">q<select className={sel} value={q} onChange={(e) => setQ(Number(e.target.value))}>{[65537, 1000003].map((x) => <option key={x} value={x}>{x.toLocaleString("en-US")}</option>)}</select></label>
      <table className="text-sm"><thead><tr><th className="text-left font-normal text-ink-soft pr-6">Dimension</th><th className="text-left font-normal text-ink-soft pr-6">Nodes visited</th><th className="text-left font-normal text-ink-soft">Relative size (log scale)</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.n}><td className="pr-6 font-mono">{r.n}</td><td className="pr-6 font-mono">{r.nodes.toFixed(0)}</td><td><div className="h-2 bg-quantum rounded" style={{ width: `${Math.max(2, (100 * Math.log10(r.nodes + 1)) / (mx + 0.001))}%`, maxWidth: 260 }} /></td></tr>)}</tbody></table>
      <p className="text-xs text-ink-soft">Averages over 6 random lattices per row. The counts grow by a factor of about two to four for every two added dimensions at the top of the range. A straight line on a log scale means exponential growth, but the lab does not extrapolate this to cryptographic sizes, since enumeration there uses pruning and the growth rate depends on the reduction method.</p>
    </div>
  );
}

export default function LatticeLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "twod");
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>
      {tab === "twod" && <Two />}
      {tab === "lll" && <Lll />}
      {tab === "cvp" && <Cvp />}
      {tab === "cost" && <Cost />}
    </div>
  );
}
