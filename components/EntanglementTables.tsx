import { familyState, concurrence, eof, negativity, maxCHSH, entanglementEntropy, schmidtState, bellState, applyLocal, bellDiagonal, ptEigenvalues, type Family } from "../lib/quantum/entanglement";
import { krausOf } from "../lib/quantum/channels";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const f = (x: number) => (Math.abs(x) < 5e-10 ? "0" : x.toFixed(4));

const CASES: [Family, number, string][] = [
  ["werner", 1, "Bell state"], ["werner", 0.8, "Bell state with white noise, p = 0.8"], ["werner", 0.5, "Bell state with white noise, p = 0.5"], ["werner", 1 / 3, "Bell state with white noise, p = 1/3"],
  ["mixed00", 0.5, "Bell state mixed with |00⟩, p = 0.5"], ["noisySchmidt", 0.7, "θ = 30° state with white noise, p = 0.7"], ["noisySchmidt", 0.4, "θ = 30° state with white noise, p = 0.4"],
];

export function FamilyTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Entanglement measures for example mixed states</caption>
      <thead><tr><th className={th}>State</th><th className={th}>Concurrence</th><th className={th}>Entanglement of formation</th><th className={th}>Negativity</th><th className={th}>Largest CHSH</th></tr></thead>
      <tbody>{CASES.map(([fm, x, n]) => { const r = familyState(fm, x), C = concurrence(r); return <tr key={n}><td className={td}>{n}</td><td className={td}>{f(C)}</td><td className={td}>{f(eof(C))}</td><td className={td}>{f(negativity(r))}</td><td className={td}>{f(maxCHSH(r))}</td></tr>; })}</tbody></table></div>
  );
}

export function PureTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Pure states cos θ |00⟩ + sin θ |11⟩</caption>
      <thead><tr><th className={th}>θ</th><th className={th}>Entropy of entanglement</th><th className={th}>Concurrence</th><th className={th}>Negativity</th><th className={th}>Largest CHSH</th></tr></thead>
      <tbody>{[10, 20, 30, 45].map((d) => { const r = schmidtState((d * Math.PI) / 180); return <tr key={d}><td className={td}>{d}°</td><td className={td}>{f(entanglementEntropy(r))}</td><td className={td}>{f(concurrence(r))}</td><td className={td}>{f(negativity(r))}</td><td className={td}>{f(maxCHSH(r))}</td></tr>; })}</tbody></table></div>
  );
}

export function PptTable() {
  const S: [number[], string][] = [[[1, 0, 0, 0], "Pure Bell state"], [[0.7, 0.1, 0.1, 0.1], "Weights 0.7, 0.1, 0.1, 0.1"], [[0.5, 0.5, 0, 0], "Equal mix of two Bell states"], [[0.4, 0.2, 0.2, 0.2], "Weights 0.4, 0.2, 0.2, 0.2"]];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Partial-transpose eigenvalues of Bell-diagonal states</caption>
      <thead><tr><th className={th}>State</th><th className={th}>Eigenvalues, ascending</th><th className={th}>Verdict</th></tr></thead>
      <tbody>{S.map(([w, n]) => { const e = ptEigenvalues(bellDiagonal(w)).slice().sort((a, b) => a - b); return <tr key={n}><td className={td}>{n}</td><td className={td}>{e.map(f).join(", ")}</td><td className={td}>{e[0] < -1e-9 ? "entangled" : "separable"}</td></tr>; })}</tbody></table></div>
  );
}

export function NoiseTable() {
  const phi = bellState(0);
  const R: [string, "ampdamp" | "depolarizing" | "phasedamp", number][] = [["Amplitude damping, γ = 0.2", "ampdamp", 0.2], ["Amplitude damping, γ = 0.5", "ampdamp", 0.5], ["Depolarizing, p = 0.3", "depolarizing", 0.3], ["Depolarizing, p = 0.5", "depolarizing", 0.5], ["Phase damping, λ = 0.5", "phasedamp", 0.5]];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Concurrence of a Bell state after noise</caption>
      <thead><tr><th className={th}>Channel</th><th className={th}>One side</th><th className={th}>Both sides</th></tr></thead>
      <tbody>{R.map(([n, c, p]) => { const k = krausOf(c, p)!; return <tr key={n}><td className={td}>{n}</td><td className={td}>{f(concurrence(applyLocal(phi, k, "B")))}</td><td className={td}>{f(concurrence(applyLocal(phi, k, "both")))}</td></tr>; })}</tbody></table></div>
  );
}
