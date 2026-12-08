"use client";

import { useMemo, useState } from "react";
import { energies, spinHamiltonian, pauliDecompose, vqeEnergy, vqeOptimum, noisyEnergy, noisyEnergySigma, mulberry32, sizes, curveR, HARTREE_PER_KCAL } from "../lib/quantum/chem";

type Tab = "curve" | "qubits" | "vqe" | "scale";
const TABS: { id: Tab; label: string }[] = [
  { id: "curve", label: "Bond curve" },
  { id: "qubits", label: "Qubit Hamiltonian" },
  { id: "vqe", label: "Variational circuit" },
  { id: "scale", label: "Why it gets hard" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const f = (x: number, d = 4) => x.toFixed(d);
function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}
const sci = (x: number) => (x < 1e7 ? x.toLocaleString("en-US") : x.toExponential(2));

function Curve() {
  const [R, setR] = useState(1.4);
  const e = useMemo(() => energies(R), [R]);
  const pts = useMemo(() => { const out: { R: number; hf: number; fci: number }[] = []; for (let r = 0.4; r <= 6.001; r += 0.1) { const x = energies(r); out.push({ R: r, hf: x.hf, fci: x.fci }); } return out; }, []);
  const W = 560, H = 230, L = 52, Rm = 12, T = 12, B = 34, ymin = -1.2, ymax = 0.2;
  const px = (r: number) => L + ((r - 0.4) / 5.6) * (W - L - Rm), py = (y: number) => T + ((ymax - y) / (ymax - ymin)) * (H - T - B);
  const line = (k: "hf" | "fci") => pts.map((p) => `${px(p.R)},${py(Math.max(ymin, Math.min(ymax, p[k])))}`).join(" ");
  const atoms = 2 * energies(8).fci / 2;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Two hydrogen atoms in the smallest sensible basis: one function per atom, so two molecular orbitals and two electrons. The lab computes every integral from the Gaussian functions, finds the Hartree-Fock energy, where both electrons sit in the bonding orbital, and the exact energy within this basis, which mixes in the antibonding orbital. The curve shows what happens as the bond is stretched. Hartree-Fock keeps the electrons paired and fails badly. The exact curve goes to two separate atoms.</p>
      {slider(`Bond length R = ${R.toFixed(2)} bohr`, R, 0.4, 6, 0.05, setR)}
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label="Energy of H2 against bond length for Hartree-Fock and exact">
        {[-1, -0.5, 0].map((y) => <g key={y}><line x1={L} x2={W - Rm} y1={py(y)} y2={py(y)} className="stroke-current text-line" /><text x={L - 6} y={py(y) + 4} textAnchor="end" fontSize="11" className="fill-current text-ink-soft">{y}</text></g>)}
        {[1, 2, 3, 4, 5, 6].map((r) => <text key={r} x={px(r)} y={H - 16} textAnchor="middle" fontSize="11" className="fill-current text-ink-soft">{r}</text>)}
        <line x1={L} x2={W - Rm} y1={py(atoms)} y2={py(atoms)} strokeDasharray="4 3" className="stroke-current text-ink-soft" />
        <polyline fill="none" strokeWidth="2" className="stroke-current text-ink" strokeDasharray="5 3" points={line("hf")} />
        <polyline fill="none" strokeWidth="2" className="stroke-current text-quantum" points={line("fci")} />
        <line x1={px(R)} x2={px(R)} y1={T} y2={H - B} className="stroke-current text-ink-soft" opacity="0.5" />
        <text x={W / 2} y={H - 2} textAnchor="middle" fontSize="10" className="fill-current text-ink-soft">Bond length in bohr. Energy in hartree.</text>
      </svg>
      <p className="text-xs text-ink-soft">Solid: exact within the basis. Dashed dark: Hartree-Fock. Thin dashed line: two separate atoms in this basis.</p>
      <table className="text-sm"><tbody>
        <Row k="Hartree-Fock energy" v={`${f(e.hf)} hartree`} note="both electrons in the bonding orbital" />
        <Row k="Exact energy in this basis" v={`${f(e.fci)} hartree`} note="mixes in the antibonding orbital" />
        <Row k="Correlation energy" v={`${f(e.corr)} hartree`} note={`${f(-e.corr / HARTREE_PER_KCAL * 1, 1)} kcal/mol, chemical accuracy is about 1.6 millihartree`} />
        <Row k="Weight of the antibonding configuration" v={`${f(100 * e.ci[1] * e.ci[1], 2)}%`} note="zero would mean Hartree-Fock is exact" />
        <Row k="Nuclear repulsion" v={`${f(e.enuc)} hartree`} note="1 / R" />
      </tbody></table>
    </div>
  );
}

function Qubits() {
  const [R, setR] = useState(1.4);
  const terms = useMemo(() => pauliDecompose(spinHamiltonian(R)), [R]);
  const ground = energies(R).fci;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">To run the problem on qubits, each of the four spin orbitals becomes a qubit, and the Hamiltonian is rewritten with the Jordan-Wigner mapping as a sum of Pauli strings, each a product of I, X, Y and Z acting on the four qubits. For H2 in this basis it has 15 terms. The coefficients below come from the integrals at the chosen bond length, and the lowest eigenvalue of the whole 16 by 16 matrix equals the exact energy of the previous tab.</p>
      {slider(`Bond length R = ${R.toFixed(2)} bohr`, R, 0.4, 6, 0.1, setR)}
      <p className="text-sm text-ink-muted">{terms.length} Pauli terms. Exact ground energy {f(ground, 6)} hartree.</p>
      <div className="overflow-x-auto rounded-xl border border-line"><table className="w-full text-xs"><thead><tr><th className="text-left font-normal text-ink-soft px-2 py-1">Pauli string</th><th className="text-left font-normal text-ink-soft px-2">Coefficient (hartree)</th><th className="text-left font-normal text-ink-soft px-2">Kind</th></tr></thead>
        <tbody>{terms.map((t) => <tr key={t.label} className="border-t border-line"><td className="px-2 py-1 font-mono">{t.label}</td><td className="px-2 font-mono">{f(t.coeff, 5)}</td><td className="px-2">{t.label === "IIII" ? "constant" : /[XY]/.test(t.label) ? "exchange" : "diagonal"}</td></tr>)}</tbody></table></div>
    </div>
  );
}

function Vqe() {
  const [R, setR] = useState(1.4), [th, setTh] = useState(0), [shots, setShots] = useState(1000), [seed, setSeed] = useState(1);
  const e = useMemo(() => energies(R), [R]);
  const terms = useMemo(() => pauliDecompose(spinHamiltonian(R)), [R]);
  const opt = vqeOptimum(e);
  const est = useMemo(() => noisyEnergy(terms, th, shots, mulberry32(seed * 7919 + shots)), [terms, th, shots, seed]);
  const sig = useMemo(() => noisyEnergySigma(terms, th, shots), [terms, th, shots]);
  const W = 560, Ht = 190, L = 50, Rm = 12, T = 10, B = 30;
  const xs: number[] = []; for (let t = -0.8; t <= 0.8001; t += 0.02) xs.push(t);
  const ys = xs.map((t) => vqeEnergy(e, t)), lo = Math.min(...ys), hi = Math.max(...ys);
  const px = (t: number) => L + ((t + 0.8) / 1.6) * (W - L - Rm), py = (y: number) => T + ((hi - y) / (hi - lo || 1)) * (Ht - T - B);
  const exact = vqeEnergy(e, th);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">A variational circuit prepares a trial state with one adjustable angle, cos(theta) times the Hartree-Fock configuration minus sin(theta) times the doubly excited one, and measures the energy. A classical optimiser moves the angle to the minimum. For H2 in this basis one angle is enough to reach the exact answer. On hardware the energy comes from measurements, so it carries statistical noise, which the lab models by measuring each Pauli term separately with the number of shots you choose.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`Bond length R = ${R.toFixed(2)} bohr`, R, 0.4, 6, 0.1, setR)}
        {slider(`Angle theta = ${th.toFixed(2)} rad`, th, -0.8, 0.8, 0.02, setTh)}
        {slider(`Shots per term = ${shots}`, shots, 100, 100000, 100, setShots)}
        <button className={btn} onClick={() => setSeed(seed + 1)}>Measure again</button>
      </div>
      <svg viewBox={`0 0 ${W} ${Ht}`} className="w-full max-w-2xl" role="img" aria-label="Energy of the trial state against the angle">
        <polyline fill="none" strokeWidth="2" className="stroke-current text-quantum" points={xs.map((t, i) => `${px(t)},${py(ys[i])}`).join(" ")} />
        <circle cx={px(th)} cy={py(exact)} r="5" className="fill-current text-ink" />
        <circle cx={px(opt)} cy={py(vqeEnergy(e, opt))} r="4" className="fill-current text-quantum" />
        <text x={L - 6} y={py(hi) + 4} textAnchor="end" fontSize="10" className="fill-current text-ink-soft">{f(hi, 3)}</text>
        <text x={L - 6} y={py(lo) + 4} textAnchor="end" fontSize="10" className="fill-current text-ink-soft">{f(lo, 3)}</text>
        <text x={W / 2} y={Ht - 4} textAnchor="middle" fontSize="10" className="fill-current text-ink-soft">angle theta, from −0.8 to 0.8</text>
      </svg>
      <table className="text-sm"><tbody>
        <Row k="Exact energy of the trial state" v={`${f(exact, 5)} hartree`} />
        <Row k="Lowest energy over the angle" v={`${f(vqeEnergy(e, opt), 5)} hartree`} note={`at theta = ${f(opt, 3)}. Exact answer ${f(e.fci, 5)}`} />
        <Row k="One measured estimate" v={`${f(est, 5)} hartree`} note={`error ${f(1000 * (est - exact), 2)} millihartree`} />
        <Row k="Expected scatter of an estimate" v={`${f(1000 * sig, 2)} millihartree`} note="chemical accuracy is about 1.6 millihartree" />
        <Row k="Shots needed for scatter of 1.6 millihartree" v={sci(Math.ceil(shots * (sig / 0.0016) * (sig / 0.0016)))} note="per term, at this angle" />
      </tbody></table>
    </div>
  );
}

function Scale() {
  const rows = sizes();
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">The exact answer for H2 comes from diagonalising a 2 by 2 matrix. For larger molecules the number of ways to place the electrons in the orbitals grows combinatorially, and exact diagonalisation soon becomes impossible on any computer. Each spin orbital is one qubit on a quantum computer, so the register grows only linearly. The table gives the sizes. It counts only the arithmetic, and says nothing about how large a quantum circuit would have to be to prepare and measure the ground state accurately.</p>
      <div className="overflow-x-auto rounded-xl border border-line"><table className="w-full text-xs"><thead><tr><th className="text-left font-normal text-ink-soft px-2 py-1">System (minimal basis, as I recall)</th><th className="text-left font-normal text-ink-soft px-2">Spatial orbitals</th><th className="text-left font-normal text-ink-soft px-2">Electrons</th><th className="text-left font-normal text-ink-soft px-2">Qubits</th><th className="text-left font-normal text-ink-soft px-2">All determinants</th><th className="text-left font-normal text-ink-soft px-2">Spin-balanced</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.name} className="border-t border-line"><td className="px-2 py-1">{r.name}</td><td className="px-2">{r.orbitals}</td><td className="px-2">{r.electrons}</td><td className="px-2">{r.qubits}</td><td className="px-2 font-mono">{sci(r.dets)}</td><td className="px-2 font-mono">{sci(r.sz0)}</td></tr>)}</tbody></table></div>
      <p className="text-xs text-ink-soft">Bond-length grid used elsewhere in the lab: {curveR.join(", ")} bohr. The last two rows are not molecules. They show the count for a system with as many orbitals as electrons. Real calculations use methods that avoid the full space, with errors that the lab does not model.</p>
    </div>
  );
}

export default function QuantumChemistryLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "curve");
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>
      {tab === "curve" && <Curve />}
      {tab === "qubits" && <Qubits />}
      {tab === "vqe" && <Vqe />}
      {tab === "scale" && <Scale />}
    </div>
  );
}
