import { depolarizing, coherentX, relaxation, avgInfidelity, meanSurvival, fitDecay, pFromR, rFromP, sequenceSurvival, rng, sigmaR, bestLength, interleavedError, CLIFFORDS } from "../lib/quantum/rb";
import type { Aff } from "../lib/quantum/rb";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";

const DR = [0.001, 0.01, 0.05], DM = [1, 10, 50, 100, 200, 500];
type DRow = { r: number; v: number[]; best: number };
let dCache: DRow[] | null = null;
export function DecayTable() {
  if (!dCache) dCache = DR.map((r) => ({ r, best: bestLength(pFromR(r)).m, v: DM.map((m) => sequenceSurvival(m, depolarizing(pFromR(r)), rng(1))) }));
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Survival probability after m random Cliffords and the recovery gate, for depolarizing noise of error r per gate. The best length for measuring r is where the signal has fallen to about 0.73.</caption>
      <thead><tr><th className={th}>Error per Clifford r</th>{DM.map((m) => <th key={m} className={th}>m = {m}</th>)}<th className={th}>Best length</th></tr></thead>
      <tbody>{dCache.map((row) => <tr key={row.r}><td className={td}>{row.r}</td>{row.v.map((x, i) => <td key={i} className={td}>{x.toFixed(4)}</td>)}<td className={td}>{row.best.toFixed(0)}</td></tr>)}</tbody></table></div>
  );
}

function lengths(r: number, cap: number) {
  const top = Math.min(cap, Math.max(10, Math.round(2.5 / (2 * r))));
  const out: number[] = [];
  for (let i = 0; i < 14; i++) out.push(Math.max(1, Math.round(Math.pow(top, i / 13))));
  return out.filter((m, i) => i === 0 || m !== out[i - 1]);
}
const NOISES: { label: string; nz: Aff }[] = [
  { label: "Depolarizing, r = 0.001", nz: depolarizing(pFromR(0.001)) },
  { label: "Coherent rotation 0.05 rad", nz: coherentX(0.05) },
  { label: "Coherent rotation 0.1 rad", nz: coherentX(0.1) },
  { label: "Coherent rotation 0.2 rad", nz: coherentX(0.2) },
  { label: "Relaxation: 50 ns gate, T1 = 50 µs, T2 = 40 µs", nz: relaxation(0.05, 50, 40) },
  { label: "Relaxation: 50 ns gate, T1 = T2 = 100 µs", nz: relaxation(0.05, 100, 100) },
];
type NRow = { label: string; ana: number; fits: number[] };
let nCache: NRow[] | null = null;
export function NoiseTable() {
  if (!nCache) nCache = NOISES.map(({ label, nz }) => { const ana = avgInfidelity(nz); const ms = lengths(ana, 300); return { label, ana, fits: [50, 1000].map((K) => rFromP(fitDecay(ms, ms.map((m) => meanSurvival(m, nz, K, 5).mean)).p)) }; });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Average gate infidelity computed from the noise channel, and the error per Clifford fitted from simulated experiments with 50 and with 1,000 random sequences per length. Lengths go up to 300 at most.</caption>
      <thead><tr><th className={th}>Noise after every gate</th><th className={th}>From the channel</th><th className={th}>Fit, 50 sequences</th><th className={th}>Fit, 1,000 sequences</th></tr></thead>
      <tbody>{nCache.map((r) => <tr key={r.label}><td className={td}>{r.label}</td><td className={td}>{r.ana.toExponential(3)}</td>{r.fits.map((x, i) => <td key={i} className={td}>{x.toExponential(3)}</td>)}</tr>)}</tbody></table></div>
  );
}

const PS = [0.0005, 0.001, 0.01, 0.05];
type PRow = { r: number; m: number; v: number[] };
let pCache: PRow[] | null = null;
export function PrecisionTable() {
  if (!pCache) pCache = PS.map((r) => { const p = pFromR(r); const m = bestLength(p).m; return { r, m, v: [1e3, 1e4, 1e5, 1e6].map((S) => sigmaR(m, p, S) / r) }; });
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Relative standard error of r at the best sequence length, in the shot-noise limit, against the total number of shots. Each entry is close to 2.5 divided by the square root of the shots, whatever r is.</caption>
      <thead><tr><th className={th}>Error per Clifford r</th><th className={th}>Best length</th><th className={th}>1,000 shots</th><th className={th}>10,000 shots</th><th className={th}>100,000 shots</th><th className={th}>1,000,000 shots</th></tr></thead>
      <tbody>{pCache.map((r) => <tr key={r.r}><td className={td}>{r.r}</td><td className={td}>{r.m.toFixed(0)}</td>{r.v.map((x, i) => <td key={i} className={td}>{(100 * x).toFixed(2)}%</td>)}</tr>)}</tbody></table></div>
  );
}

const XG = CLIFFORDS.find((R) => R[0][0] === 1 && R[1][1] === -1 && R[2][2] === -1) || CLIFFORDS[0];
type IRow = { label: string; truth: number; est: number[] };
let iCache: IRow[] | null = null;
export function InterleavedTable() {
  if (!iCache) {
    const ref = depolarizing(pFromR(0.002));
    const ms = lengths(0.004, 150);
    const fr = fitDecay(ms, ms.map((m) => meanSurvival(m, ref, 100, 3).mean));
    const items: { label: string; ng: Aff }[] = [
      { label: "Depolarizing, r = 0.001", ng: depolarizing(pFromR(0.001)) },
      { label: "Depolarizing, r = 0.005", ng: depolarizing(pFromR(0.005)) },
      { label: "Depolarizing, r = 0.02", ng: depolarizing(pFromR(0.02)) },
      { label: "Coherent rotation 0.05 rad", ng: coherentX(0.05) },
      { label: "Coherent rotation 0.1 rad", ng: coherentX(0.1) },
      { label: "Coherent rotation 0.2 rad", ng: coherentX(0.2) },
    ];
    iCache = items.map(({ label, ng }) => ({ label, truth: avgInfidelity(ng), est: [50, 1000].map((K) => interleavedError(fitDecay(ms, ms.map((m) => meanSurvival(m, ref, K, 4, undefined, { G: XG, noiseG: ng }).mean)).p, fr.p)) }));
  }
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Interleaved estimate of the error of an X gate, against the true average infidelity of its noise. The reference noise is depolarizing with r = 0.002. Estimates use 50 or 1,000 random sequences per length for the interleaved curve, and lengths up to 150.</caption>
      <thead><tr><th className={th}>Noise on the X gate</th><th className={th}>True average infidelity</th><th className={th}>Estimate, 50 sequences</th><th className={th}>Estimate, 1,000 sequences</th></tr></thead>
      <tbody>{iCache.map((r) => <tr key={r.label}><td className={td}>{r.label}</td><td className={td}>{r.truth.toExponential(3)}</td>{r.est.map((x, i) => <td key={i} className={td}>{x.toExponential(3)}</td>)}</tr>)}</tbody></table></div>
  );
}
