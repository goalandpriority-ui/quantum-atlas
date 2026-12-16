import { lweFailureFormula, lweFailureRate, recoveryRate, wotsParams, lamportSigBytes, lamportPkBytes, merkleSigBytes, lamportForgeChance, SIZES } from "../lib/quantum/pq";

const wrap = "rounded-xl border border-line overflow-x-auto";
const th = "text-left font-normal text-ink-soft py-1 px-2";
const td = "py-1 px-2 border-t border-line";
const pct = (x: number) => (x < 0.0005 ? "under 0.05%" : (100 * x).toFixed(x < 0.1 ? 2 : 1) + "%");

export const LWE_SIGMAS = [2, 4, 6, 8, 10, 12];
export type LweRow = { sigma: number; sd: number; formula: number; sim: number };
let lCache: LweRow[] | null = null;
export function lweRows(): LweRow[] {
  if (!lCache) lCache = LWE_SIGMAS.map((sigma) => { const p = { n: 16, m: 40, q: 257, sigma }; const f = lweFailureFormula(p); return { sigma, sd: f.sd, formula: f.rate, sim: lweFailureRate(p, 20000, 3).rate }; });
  return lCache;
}
export function LweTable() {
  const rows = lweRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Toy LWE encryption with n = 16, m = 40 and q = 257: decryption failure rate against the noise sigma. Simulation uses 20,000 bits, 20 per key, so the run-to-run spread is about 0.4 percentage points at sigma 8. The scheme is a teaching toy and is not secure.</caption>
      <thead><tr><th className={th}>Noise sigma</th><th className={th}>Noise sd in ciphertext</th><th className={th}>Fails above</th><th className={th}>Failure, formula</th><th className={th}>Failure, simulated</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.sigma}><td className={td}>{r.sigma}</td><td className={td}>{r.sd.toFixed(1)}</td><td className={td}>{(257 / 4).toFixed(1)}</td><td className={td}>{pct(r.formula)}</td><td className={td}>{pct(r.sim)}</td></tr>)}</tbody></table></div>
  );
}

const AN = [4, 8, 12], AS = [0, 0.25, 0.5, 1];
export type AttackRow = { n: number; v: number[] };
let aCache: AttackRow[] | null = null;
export function attackRows(): AttackRow[] {
  if (!aCache) aCache = AN.map((n) => ({ n, v: AS.map((s) => recoveryRate(n, 257, s, 1500, 9)) }));
  return aCache;
}
export function AttackTable() {
  const rows = attackRows();
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Share of random secrets recovered by exact Gaussian elimination on n noisy equations, q = 257, 1,500 secrets per cell. With no noise the secret is always found.</caption>
      <thead><tr><th className={th}>n</th>{AS.map((s) => <th key={s} className={th}>sigma {s}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.n}><td className={td}>{r.n}</td>{r.v.map((x, i) => <td key={i} className={td}>{pct(x)}</td>)}</tr>)}</tbody></table></div>
  );
}

export function HashTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Signature sizes for hash-based schemes with a 32-byte hash, computed from the formulas. The Merkle rows use w = 16 and a public key of one hash.</caption>
      <thead><tr><th className={th}>Scheme</th><th className={th}>Signatures per key</th><th className={th}>Signature bytes</th><th className={th}>Public key bytes</th></tr></thead>
      <tbody>
        <tr><td className={td}>Lamport</td><td className={td}>1</td><td className={td}>{lamportSigBytes(32).toLocaleString("en-US")}</td><td className={td}>{lamportPkBytes(32).toLocaleString("en-US")}</td></tr>
        {[4, 16, 256].map((w) => <tr key={w}><td className={td}>Winternitz, w = {w}</td><td className={td}>1</td><td className={td}>{wotsParams(w, 32).sigBytes.toLocaleString("en-US")}</td><td className={td}>{(wotsParams(w, 32).len * 32).toLocaleString("en-US")} (or 32 if hashed)</td></tr>)}
        {[4, 10, 16, 20].map((h) => <tr key={h}><td className={td}>Merkle tree, height {h}</td><td className={td}>{Math.pow(2, h).toLocaleString("en-US")}</td><td className={td}>{merkleSigBytes(16, h, 32).toLocaleString("en-US")}</td><td className={td}>32</td></tr>)}
        {[1, 2, 4, 8, 16].map((k) => <tr key={"f" + k}><td className={td}>Lamport key used for {k} messages</td><td className={td}>{k}</td><td className={td} colSpan={2}>Random message forgeable with chance {lamportForgeChance(k, 256) < 1e-6 ? lamportForgeChance(k, 256).toExponential(1) : lamportForgeChance(k, 256).toFixed(4)}</td></tr>)}
      </tbody></table></div>
  );
}

export function SizeTable() {
  return (
    <div className={wrap}><table className="w-full text-sm"><caption className="text-left text-xs text-ink-soft p-2">Public key and ciphertext or signature sizes in bytes. Post-quantum sizes as in Table 3 of FIPS 203, the size table of FIPS 204 and Table 2 of FIPS 205. Classical sizes are the raw lengths of the numbers, before encoding.</caption>
      <thead><tr><th className={th}>Scheme</th><th className={th}>Public key</th><th className={th}>Ciphertext or signature</th><th className={th}>Family</th></tr></thead>
      <tbody>{SIZES.map((s) => <tr key={s.name}><td className={td}>{s.name}</td><td className={td}>{s.pk.toLocaleString("en-US")}</td><td className={td}>{s.ct.toLocaleString("en-US")}</td><td className={td}>{s.note}</td></tr>)}</tbody></table></div>
  );
}
