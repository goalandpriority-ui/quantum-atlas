import { energies, spinHamiltonian, pauliDecompose, vqeEnergy, vqeOptimum, noisyEnergySigma, sizes } from "../lib/quantum/chem";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const f = (x: number, d = 4) => x.toFixed(d);
const sci = (x: number) => (x < 1e7 ? x.toLocaleString("en-US") : x.toExponential(2));

const RS = [0.5, 1.0, 1.4, 2.0, 3.0, 6.0];
export function CurveTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">H2 in a minimal Gaussian basis, hartree. Hartree-Fock keeps both electrons in the bonding orbital. The exact value is the lowest energy of the two-electron problem in this basis. At every bond length both values agree with PySCF to 10⁻⁸ hartree, and the exact value agrees with an independent Python calculation to 1e-13.</caption>
      <thead><tr><th className={th}>R (bohr)</th><th className={th}>Hartree-Fock</th><th className={th}>Exact in basis</th><th className={th}>Correlation energy</th><th className={th}>Antibonding weight</th></tr></thead>
      <tbody>{RS.map((R) => { const e = energies(R); return <tr key={R}><td className={td}>{R}</td><td className={td}>{f(e.hf, 5)}</td><td className={td}>{f(e.fci, 5)}</td><td className={td}>{f(e.corr, 5)}</td><td className={td}>{f(100 * e.ci[1] * e.ci[1], 2)}%</td></tr>; })}</tbody></table></div>
  );
}

export function PauliTable() {
  const terms = pauliDecompose(spinHamiltonian(1.4)), e = energies(1.4);
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">The 15 Pauli terms of H2 at R = 1.4 bohr after the Jordan-Wigner mapping, with qubit order g up, g down, u up, u down. The lowest eigenvalue of the full matrix is {f(e.fci, 6)} hartree. The four exchange terms have coefficients of equal size.</caption>
      <thead><tr><th className={th}>Pauli string</th><th className={th}>Coefficient (hartree)</th></tr></thead>
      <tbody>{terms.map((t) => <tr key={t.label}><td className={td + " font-mono"}>{t.label}</td><td className={td}>{f(t.coeff, 5)}</td></tr>)}</tbody></table></div>
  );
}

export function VqeTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">The one-angle circuit at the best angle for each bond length, with the expected scatter of an energy estimate when every Pauli term is measured separately with the given shots. Scatter in millihartree. Chemical accuracy is about 1.6 millihartree.</caption>
      <thead><tr><th className={th}>R (bohr)</th><th className={th}>Best angle</th><th className={th}>Energy</th><th className={th}>Scatter, 1,000 shots</th><th className={th}>Scatter, 100,000 shots</th></tr></thead>
      <tbody>{[0.5, 1.0, 1.4, 2.0, 3.0].map((R) => { const e = energies(R), t = pauliDecompose(spinHamiltonian(R)), o = vqeOptimum(e); return <tr key={R}><td className={td}>{R}</td><td className={td}>{f(o, 3)}</td><td className={td}>{f(vqeEnergy(e, o), 5)}</td><td className={td}>{f(1000 * noisyEnergySigma(t, o, 1000), 2)}</td><td className={td}>{f(1000 * noisyEnergySigma(t, o, 100000), 3)}</td></tr>; })}</tbody></table></div>
  );
}

export function SizeTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Number of ways to place the electrons in the spin orbitals, for minimal-basis (STO-3G) sizes as PySCF counts them, and for two made-up larger systems. Arithmetic only.</caption>
      <thead><tr><th className={th}>System</th><th className={th}>Orbitals</th><th className={th}>Electrons</th><th className={th}>Qubits</th><th className={th}>All determinants</th><th className={th}>Spin-balanced</th></tr></thead>
      <tbody>{sizes().map((r) => <tr key={r.name}><td className={td}>{r.name}</td><td className={td}>{r.orbitals}</td><td className={td}>{r.electrons}</td><td className={td}>{r.qubits}</td><td className={td}>{sci(r.dets)}</td><td className={td}>{sci(r.sz0)}</td></tr>)}</tbody></table></div>
  );
}
