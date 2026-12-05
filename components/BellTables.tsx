import { werner, bellState, chsh, corr, IDEAL, localMax, gameWin, chshWithEfficiency, etaThreshold } from "../lib/quantum/bell";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const f = (x: number) => x.toFixed(4);

export function WorldsTable() {
  const R: [string, number, string][] = [["Local hidden variables", localMax().max, "16 deterministic strategies, mixtures cannot beat the best"], ["Quantum mechanics", 2 * Math.SQRT2, "Bell state, angles 0, 90, 45 and −45 degrees"], ["No-signalling (PR box)", 4, "algebraic maximum"]];
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Three ceilings for the CHSH value</caption>
      <thead><tr><th className={th}>World</th><th className={th}>Largest S</th><th className={th}>CHSH game win chance</th><th className={th}>How</th></tr></thead>
      <tbody>{R.map(([n, s, h]) => <tr key={n}><td className={td}>{n}</td><td className={td}>{f(s)}</td><td className={td}>{(100 * gameWin(s)).toFixed(2)}%</td><td className={td}>{h}</td></tr>)}</tbody></table></div>
  );
}

function need(v: number, z: number) {
  const rho = v === 1 ? bellState(0) : werner(v);
  const e = [corr(rho, IDEAL.a0, IDEAL.b0), corr(rho, IDEAL.a0, IDEAL.b1), corr(rho, IDEAL.a1, IDEAL.b0), corr(rho, IDEAL.a1, IDEAL.b1)];
  const S = chsh(rho, IDEAL), sum = e.reduce((a, x) => a + (1 - x * x), 0);
  return { S, n: S > 2 ? Math.ceil(sum * (z / (S - 2)) ** 2) : null };
}
export function VisibilityTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Noisy Bell state with the ideal angles, and rounds needed for a 5 standard-error violation</caption>
      <thead><tr><th className={th}>Weight v</th><th className={th}>S</th><th className={th}>Violates 2?</th><th className={th}>Rounds per setting pair for 5 standard errors</th></tr></thead>
      <tbody>{[1, 0.95, 0.9, 0.85, 0.8, 0.75, 0.7].map((v) => { const r = need(v, 5); return <tr key={v}><td className={td}>{v.toFixed(2)}</td><td className={td}>{f(r.S)}</td><td className={td}>{r.S > 2 ? "yes" : "no"}</td><td className={td}>{r.n ?? "never"}</td></tr>; })}</tbody></table></div>
  );
}

export function EfficiencyTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">CHSH value against detection efficiency (no click recorded as +1)</caption>
      <thead><tr><th className={th}>Efficiency η</th><th className={th}>S</th><th className={th}>Violates 2?</th></tr></thead>
      <tbody>{[1, 0.95, 0.9, 0.85, etaThreshold(), 0.8, 0.7].map((e, i) => { const s = chshWithEfficiency(e); return <tr key={i}><td className={td}>{f(e)}{i === 4 ? " (threshold)" : ""}</td><td className={td}>{f(s)}</td><td className={td}>{s > 2 + 1e-9 ? "yes" : "no"}</td></tr>; })}</tbody></table></div>
  );
}
