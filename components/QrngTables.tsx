import { h2, hmin, vnYield, leftoverLength, genSource, runAllTests, passRate, certifiedMinEntropy, wernerS, SOURCE_LABEL, type SourceKind } from "../lib/quantum/qrng";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const pf = (p: number) => (p < 0.0001 ? "< 0.0001" : p.toFixed(4));

export function EntropyTable() {
  const ps = [0.5, 0.55, 0.6, 0.7, 0.8, 0.9, 0.99];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">A biased bit with chance p of a 1. Shannon entropy h(p), min-entropy −log2 max(p, 1 − p), the von Neumann yield p(1 − p) per input bit, and the length of seeded hashing output from 1,000 raw bits with safety margin 2^−64, by the leftover hash lemma in the form given by Ma, Xu, Xu, Tan, Qi and Lo: floor(n Hmin − 2 × 64). Guess resistance of 128 raw bits is 128 Hmin.</caption>
        <thead><tr><th className={th}>p</th><th className={th}>Shannon</th><th className={th}>Min-entropy</th><th className={th}>Von Neumann yield</th><th className={th}>Hashed bits from 1,000</th><th className={th}>Guess resistance of 128 bits</th></tr></thead>
        <tbody>{ps.map((p) => <tr key={p}><td className={`${td} font-mono`}>{p}</td><td className={`${td} font-mono`}>{h2(p).toFixed(4)}</td><td className={`${td} font-mono`}>{hmin(p).toFixed(4)}</td><td className={`${td} font-mono`}>{vnYield(p).toFixed(4)}</td><td className={`${td} font-mono`}>{leftoverLength(1000, hmin(p), 64)}</td><td className={`${td} font-mono`}>{(128 * hmin(p)).toFixed(1)} bits</td></tr>)}</tbody>
      </table>
    </div>
  );
}

const CASES: { kind: SourceKind; param: number; label: string }[] = [
  { kind: "ideal", param: 0, label: SOURCE_LABEL.ideal },
  { kind: "biased", param: 0.505, label: "Biased coin, p = 0.505" },
  { kind: "biased", param: 0.52, label: "Biased coin, p = 0.52" },
  { kind: "sticky", param: 0.52, label: "Sticky source, r = 0.52" },
  { kind: "sticky", param: 0.55, label: "Sticky source, r = 0.55" },
  { kind: "lcg", param: 0, label: SOURCE_LABEL.lcg },
];
let testCache: { label: string; p: number[]; pass: boolean[] }[] | null = null;
export function TestsTable() {
  if (!testCache) testCache = CASES.map((c) => { const r = runAllTests(genSource(c.kind, 10000, c.param, 5)); return { label: c.label, p: r.map((t) => t.p), pass: r.map((t) => t.pass) }; });
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">p-values for three tests on 10,000 bits, one fixed seed per row. A p-value below 0.01 is a fail. These are one sample each, so a single row can fail by chance. The next table repeats the tests.</caption>
        <thead><tr><th className={th}>Source</th><th className={th}>Monobit</th><th className={th}>Runs</th><th className={th}>Block frequency</th></tr></thead>
        <tbody>{testCache.map((r) => <tr key={r.label}><td className={td}>{r.label}</td>{r.p.map((p, i) => <td key={i} className={`${td} font-mono`}>{pf(p)}{r.pass[i] ? "" : " fail"}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

let passCache: { label: string; rates: number[] }[] | null = null;
export function PassTable() {
  if (!passCache) passCache = [
    { kind: "ideal" as SourceKind, param: 0, label: SOURCE_LABEL.ideal },
    { kind: "biased" as SourceKind, param: 0.51, label: "Biased coin, p = 0.51" },
    { kind: "biased" as SourceKind, param: 0.52, label: "Biased coin, p = 0.52" },
    { kind: "sticky" as SourceKind, param: 0.52, label: "Sticky source, r = 0.52" },
    { kind: "sticky" as SourceKind, param: 0.55, label: "Sticky source, r = 0.55" },
    { kind: "lcg" as SourceKind, param: 0, label: SOURCE_LABEL.lcg },
  ].map((c) => ({ label: c.label, rates: passRate(c.kind, 10000, c.param, 500, 1).rates }));
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Share of 500 samples of 10,000 bits that pass each test at the 1% level. A fair source should pass about 99%. Weak flaws are caught by only some tests, and a small bias can pass most of the time.</caption>
        <thead><tr><th className={th}>Source</th><th className={th}>Monobit</th><th className={th}>Runs</th><th className={th}>Block frequency</th></tr></thead>
        <tbody>{passCache.map((r) => <tr key={r.label}><td className={td}>{r.label}</td>{r.rates.map((x, i) => <td key={i} className={`${td} font-mono`}>{(x * 100).toFixed(1)}%</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function CertTable() {
  const vs = [0.75, 0.8, 0.85, 0.9, 0.95, 1];
  return (
    <div className={wrap}>
      <table className="w-full text-xs">
        <caption className="text-left text-xs text-ink-soft p-2">Min-entropy per run certified by a CHSH value S, 1 − log2(1 + √(2 − S²/4)), equation 6 of Pironio et al. (2010). S for a Werner source with visibility v is 2√2 v. Runs for 1,000 bits is 1,000 divided by the bound, ignoring the seed and finite-size corrections.</caption>
        <thead><tr><th className={th}>v</th><th className={th}>S</th><th className={th}>Bits per run</th><th className={th}>Runs for 1,000 bits</th></tr></thead>
        <tbody>{vs.map((v) => { const S = wernerS(v), h = certifiedMinEntropy(S); return <tr key={v}><td className={`${td} font-mono`}>{v}</td><td className={`${td} font-mono`}>{S.toFixed(3)}</td><td className={`${td} font-mono`}>{h.toFixed(4)}</td><td className={`${td} font-mono`}>{Math.ceil(1000 / h).toLocaleString("en-US")}</td></tr>; })}</tbody>
      </table>
    </div>
  );
}
