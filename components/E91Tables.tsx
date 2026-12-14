import {
  werner, phiPlus, pairTable, chshS, qber, eveState, EVE_LABEL, rateBB84, rateDI, wernerThreshold, sigmaS, roundsToCertify, repeatRuns, type EveMode,
} from "../lib/quantum/e91";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const roleLabel: Record<string, string> = { key: "Key", chsh: "CHSH test", discard: "Discarded" };

export function PairsTable() {
  const t = pairTable(phiPlus());
  const u = pairTable(werner(0.9));
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">The nine setting pairs of the protocol. Alice measures at 0°, 45° or 90°, Bob at 45°, 90° or 135°, in the X-Z plane. E is the correlation, computed exactly from the density matrix, for a perfect pair and for a Werner state with visibility 0.9. Each pair is chosen with chance 1/9.</caption>
        <thead><tr><th className={th}>Alice</th><th className={th}>Bob</th><th className={th}>E, perfect pair</th><th className={th}>E, v = 0.9</th><th className={th}>Use</th></tr></thead>
        <tbody>{t.map((p, k) => <tr key={k}><td className={td}>{p.aDeg}°</td><td className={td}>{p.bDeg}°</td><td className={`${td} font-mono`}>{p.E.toFixed(4)}</td><td className={`${td} font-mono`}>{u[k].E.toFixed(4)}</td><td className={td}>{roleLabel[p.role]}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export function EveTable() {
  const modes: EveMode[] = ["z", "x", "diag", "random"];
  const base = werner(1);
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Intercept and resend on Bob&apos;s side, exact for a perfect source. S and the key error rate Q are linear in the fraction f of intercepted pairs, so full interception (f = 1) and the point where S falls to 2 describe the whole line.</caption>
        <thead><tr><th className={th}>Eve&apos;s basis</th><th className={th}>S at f = 1</th><th className={th}>Q at f = 1</th><th className={th}>S = 2 reached at f =</th><th className={th}>Q at that f</th></tr></thead>
        <tbody>{modes.map((m) => {
          const s1 = chshS(eveState(base, 1, m)), q1 = qber(eveState(base, 1, m)), s0 = chshS(base);
          const fc = (s0 - 2) / (s0 - s1);
          return <tr key={m}><td className={td}>{EVE_LABEL[m]}</td><td className={`${td} font-mono`}>{s1.toFixed(4)}</td><td className={`${td} font-mono`}>{(q1 * 100).toFixed(2)}%</td><td className={`${td} font-mono`}>{fc.toFixed(4)}</td><td className={`${td} font-mono`}>{(qber(eveState(base, fc, m)) * 100).toFixed(2)}%</td></tr>;
        })}</tbody>
      </table>
    </div>
  );
}

export function RatesTable() {
  const vs = [1, 0.98, 0.95, 0.92, 0.9, 0.88, 0.86];
  const thBB = wernerThreshold((S, Q) => rateBB84(Q)), thDI = wernerThreshold((S, Q) => rateDI(S, Q));
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Werner source with visibility v: S = 2√2 v and Q = (1 − v)/2. Key fractions use 1 − 2h(Q) and a device-independent bound 1 − h(Q) − h((1 + √((S/2)² − 1))/2), from Shor and Preskill and from Pironio and colleagues (2009, Eq. 12), both for infinite key length. Thresholds where each reaches zero: v = {thBB.toFixed(3)} and v = {thDI.toFixed(3)}. Rounds: number of rounds for S − 2 to equal 3 standard errors.</caption>
        <thead><tr><th className={th}>v</th><th className={th}>S</th><th className={th}>Q</th><th className={th}>1 − 2h(Q)</th><th className={th}>DI bound</th><th className={th}>Rounds, 3σ</th></tr></thead>
        <tbody>{vs.map((v) => { const r = werner(v), S = chshS(r), Q = qber(r), n = roundsToCertify(r, 3); return (
          <tr key={v}><td className={`${td} font-mono`}>{v}</td><td className={`${td} font-mono`}>{S.toFixed(3)}</td><td className={`${td} font-mono`}>{(Q * 100).toFixed(1)}%</td><td className={`${td} font-mono`}>{rateBB84(Q).toFixed(3)}</td><td className={`${td} font-mono`}>{rateDI(S, Q).toFixed(3)}</td><td className={`${td} font-mono`}>{Number.isFinite(n) ? Math.ceil(n).toLocaleString("en-US") : "never"}</td></tr>
        ); })}</tbody>
      </table>
    </div>
  );
}

let statCache: { v: number; N: number; exact: number; sp: number; mean: number; sd: number; fail: number }[] | null = null;
export function statData() {
  if (!statCache) {
    statCache = ([[1, 1000], [0.95, 1000], [0.9, 5000], [0.85, 20000]] as [number, number][]).map(([v, N]) => {
      const r = werner(v), rr = repeatRuns(r, N, 2000, 101);
      return { v, N, exact: chshS(r), sp: sigmaS(r, N), mean: rr.meanS, sd: rr.sdS, fail: rr.failRate };
    });
  }
  return statCache;
}
export function StatsTable() {
  const d = statData();
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Each row repeats the whole protocol 2,000 times with fixed seeds. Predicted spread is the formula √(Σ(1 − E²)/(N/9)) over the four test pairs. Fail rate is the share of runs where the estimate fell to 2 or below.</caption>
        <thead><tr><th className={th}>v</th><th className={th}>Rounds N</th><th className={th}>Exact S</th><th className={th}>Mean of Ŝ</th><th className={th}>Spread of Ŝ</th><th className={th}>Predicted spread</th><th className={th}>Fail rate</th></tr></thead>
        <tbody>{d.map((r) => <tr key={`${r.v}${r.N}`}><td className={`${td} font-mono`}>{r.v}</td><td className={`${td} font-mono`}>{r.N.toLocaleString("en-US")}</td><td className={`${td} font-mono`}>{r.exact.toFixed(4)}</td><td className={`${td} font-mono`}>{r.mean.toFixed(4)}</td><td className={`${td} font-mono`}>{r.sd.toFixed(4)}</td><td className={`${td} font-mono`}>{r.sp.toFixed(4)}</td><td className={`${td} font-mono`}>{(r.fail * 100).toFixed(2)}%</td></tr>)}</tbody>
      </table>
    </div>
  );
}
