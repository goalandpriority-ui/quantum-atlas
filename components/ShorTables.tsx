import type { ReactNode } from "react";
import { SEMIPRIMES, allBases, baseSummary, powers, orderOf, periodDist, peaks, postProcess, outcomeStats, countingQubits, bitsOf } from "@/lib/quantum/shor";

const th = "py-1 pr-3 text-left text-xs text-ink-soft font-normal";
const td = "py-1.5 pr-3 font-mono text-ink-muted";
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;

function Wrap({ cap, children }: { cap: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm min-w-[480px]">
        <caption className="text-left text-xs text-ink-soft pb-2">{cap}</caption>
        {children}
      </table>
    </div>
  );
}

export function Bases15Table() {
  const rows = allBases(15);
  return (
    <Wrap cap="Every a from 2 to 14 for N = 15. “Lucky” means gcd(a, 15) is already a factor.">
      <thead><tr><th className={th}>a</th><th className={th}>Period r</th><th className={th}>Outcome</th><th className={th}>Factors</th></tr></thead>
      <tbody>
        {rows.map((x) => (
          <tr key={x.a} className="border-t border-line">
            <td className={td}>{x.a}</td><td className={td}>{x.r || "none"}</td>
            <td className="py-1.5 pr-3 text-xs text-ink-muted">{x.status === "lucky" ? "lucky gcd" : x.status === "odd" ? "odd period" : x.status === "trivial" ? "a^(r/2) ≡ −1" : "works"}</td>
            <td className={td}>{x.f1 && x.f2 ? `${x.f1} × ${x.f2}` : "none"}</td>
          </tr>
        ))}
      </tbody>
    </Wrap>
  );
}

export function PowersTable() {
  const as = [2, 7, 11, 14];
  const idx = Array.from({ length: 9 }, (_, i) => i);
  return (
    <Wrap cap="Powers a^x mod 15 for x = 0 … 8. Each row repeats with its own period.">
      <thead><tr><th className={th}>a</th>{idx.map((i) => <th key={i} className={th}>x={i}</th>)}<th className={th}>r</th></tr></thead>
      <tbody>
        {as.map((a) => (
          <tr key={a} className="border-t border-line">
            <td className={td}>{a}</td>{powers(a, 15, 9).map((v, i) => <td key={i} className={td}>{v}</td>)}<td className="py-1.5 font-mono text-ink">{orderOf(a, 15)}</td>
          </tr>
        ))}
      </tbody>
    </Wrap>
  );
}

export function Peaks15Table() {
  const t = countingQubits(15);
  const d = periodDist(7, 15, t);
  const pk = peaks(d, 6);
  return (
    <Wrap cap={`N = 15, a = 7, r = 4, t = ${t} counting qubits (Q = ${d.Q}). The only outcomes with non-zero probability.`}>
      <thead><tr><th className={th}>y</th><th className={th}>y/Q</th><th className={th}>Probability</th><th className={th}>Recovered r</th></tr></thead>
      <tbody>
        {pk.map((p) => {
          const post = postProcess(p.y, d.Q, 7, 15);
          return <tr key={p.y} className="border-t border-line"><td className={td}>{p.y}</td><td className={td}>{(p.y / d.Q).toFixed(4)}</td><td className={td}>{pct(p.p)}</td><td className={td}>{post.rFound || "none (y = 0)"}</td></tr>;
        })}
      </tbody>
    </Wrap>
  );
}

export function Cf21Table() {
  const d = periodDist(2, 21, 9);
  const pk = peaks(d, 8).filter((p) => p.p > 0.05);
  return (
    <Wrap cap="N = 21, a = 2, r = 6, Q = 512. Five strong outcomes and what the continued fractions make of them.">
      <thead><tr><th className={th}>y</th><th className={th}>Probability</th><th className={th}>Convergents of y/512</th><th className={th}>r found</th></tr></thead>
      <tbody>
        {pk.map((p) => {
          const post = postProcess(p.y, 512, 2, 21);
          return <tr key={p.y} className="border-t border-line"><td className={td}>{p.y}</td><td className={td}>{pct(p.p)}</td><td className={td}>{post.conv.map((c) => `${c.num}/${c.den}`).join(", ") || "none"}</td><td className={td}>{post.rFound || "none"}</td></tr>;
        })}
      </tbody>
    </Wrap>
  );
}

export function SuccessTable() {
  const ns = [15, 21, 33, 35, 77, 91, 143];
  return (
    <Wrap cap="Counting every a from 2 to N−1. “Works” means a coprime to N whose period is even and with a^(r/2) not ≡ −1.">
      <thead><tr><th className={th}>N</th><th className={th}>Lucky gcd</th><th className={th}>Odd period</th><th className={th}>a^(r/2) ≡ −1</th><th className={th}>Works</th><th className={th}>Share of coprime a</th></tr></thead>
      <tbody>
        {ns.map((n) => {
          const s = baseSummary(n);
          return <tr key={n} className="border-t border-line"><td className={td}>{n}</td><td className={td}>{s.lucky}</td><td className={td}>{s.odd}</td><td className={td}>{s.trivial}</td><td className={td}>{s.good}</td><td className={td}>{pct(s.good / s.coprime)}</td></tr>;
        })}
      </tbody>
    </Wrap>
  );
}

export function ShotsTable() {
  const cases: [number, number][] = [[7, 15], [2, 21], [5, 21], [2, 35], [2, 143], [3, 143]];
  return (
    <Wrap cap="Exact chance that one run of the quantum step (with t = ⌈log₂ N²⌉ counting qubits) recovers the period, and that it then yields factors.">
      <thead><tr><th className={th}>N</th><th className={th}>a</th><th className={th}>r</th><th className={th}>t</th><th className={th}>Period recovered</th><th className={th}>Factors found</th></tr></thead>
      <tbody>
        {cases.map(([a, n]) => {
          const t = Math.min(countingQubits(n), 15);
          const s = outcomeStats(a, n, t);
          return <tr key={`${a}-${n}`} className="border-t border-line"><td className={td}>{n}</td><td className={td}>{a}</td><td className={td}>{s.dist.r}</td><td className={td}>{t}</td><td className={td}>{pct(s.pPeriod)}</td><td className={td}>{pct(s.pFactor)}</td></tr>;
        })}
      </tbody>
    </Wrap>
  );
}

export function CountingTable() {
  const ts = [5, 6, 7, 8, 9, 10, 11];
  return (
    <Wrap cap="N = 21, a = 2. More counting qubits sharpen the peaks, but the single-shot chance moves only a little.">
      <thead><tr><th className={th}>t</th><th className={th}>Q = 2^t</th><th className={th}>Period recovered</th></tr></thead>
      <tbody>
        {ts.map((t) => <tr key={t} className="border-t border-line"><td className={td}>{t}</td><td className={td}>{1 << t}</td><td className={td}>{pct(outcomeStats(2, 21, t).pPeriod)}</td></tr>)}
      </tbody>
    </Wrap>
  );
}

export function ScaleTable() {
  return (
    <>
      <Wrap cap="Published resource estimates, from the papers’ own text. Fowler et al. discuss a 2,000-bit number, the later papers 2048-bit RSA.">
        <thead><tr><th className={th}>Estimate</th><th className={th}>Physical qubits</th><th className={th}>Run time</th></tr></thead>
        <tbody>
          <tr className="border-t border-line"><td className="py-1.5 pr-3 text-ink-muted">Fowler et al. 2012</td><td className={td}>about 1 billion</td><td className={td}>about a day</td></tr>
          <tr className="border-t border-line"><td className="py-1.5 pr-3 text-ink-muted">Gidney and Ekerå 2019</td><td className={td}>about 20 million</td><td className={td}>about 8 hours</td></tr>
          <tr className="border-t border-line"><td className="py-1.5 pr-3 text-ink-muted">Gidney 2025</td><td className={td}>under 1 million</td><td className={td}>under a week</td></tr>
        </tbody>
      </Wrap>
      <Wrap cap="Registers in the simplest textbook circuit, computed by the lab: t = ⌈log₂ N²⌉ counting qubits and a work register as wide as N.">
        <thead><tr><th className={th}>N</th><th className={th}>Bits</th><th className={th}>Counting qubits</th><th className={th}>Work qubits</th></tr></thead>
        <tbody>
          {[15, 143].map((n) => <tr key={n} className="border-t border-line"><td className={td}>{n}</td><td className={td}>{bitsOf(n)}</td><td className={td}>{countingQubits(n)}</td><td className={td}>{bitsOf(n)}</td></tr>)}
        </tbody>
      </Wrap>
    </>
  );
}

export const LAB_RANGE = `${SEMIPRIMES[0]} to ${SEMIPRIMES[SEMIPRIMES.length - 1]}`;
