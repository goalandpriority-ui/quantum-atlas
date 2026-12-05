"use client";

import { useMemo, useState } from "react";
import { lweKeygen, lweEncrypt, lweDecrypt, lweFailureRate, lweFailureFormula, recoveryRate, sha256, toHex, strBytes, wotsParams, lamportSigBytes, lamportPkBytes, merkleSigBytes, lamportForgeChance, mulberry32, SIZES } from "../lib/quantum/pq";
import type { LweParams } from "../lib/quantum/pq";

type Tab = "lwe" | "attack" | "hash" | "sizes";
const TABS: { id: Tab; label: string }[] = [
  { id: "lwe", label: "Noisy encryption" },
  { id: "attack", label: "Why noise matters" },
  { id: "hash", label: "Hash-based signatures" },
  { id: "sizes", label: "Sizes and cost" },
];
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-quantum";
const sel = "rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink";
const PRIMES = [257, 521, 1031];
const slider = (lab: string, v: number, min: number, max: number, step: number, set: (x: number) => void) => <label className="flex flex-col gap-1">{lab}<input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
const pct = (x: number) => (x < 0.0005 ? "under 0.05%" : (100 * x).toFixed(x < 0.1 ? 2 : 1) + "%");
const bytes = (x: number) => (x >= 1024 ? `${x.toLocaleString("en-US")} bytes (${(x / 1024).toFixed(1)} KiB)` : `${x} bytes`);

type Curve = { name: string; xs: number[]; ys: number[]; cls: string; dash?: string };
function Plot({ curves, xTitle, yTitle, label }: { curves: Curve[]; xTitle: string; yTitle: string; label: string }) {
  const W = 560, H = 230, L = 52, R = 12, T = 10, B = 34;
  const xAll = curves.flatMap((c) => c.xs);
  const x0 = Math.min(...xAll), x1 = Math.max(...xAll);
  const px = (x: number) => L + ((x - x0) / (x1 - x0 || 1)) * (W - L - R), py = (y: number) => T + (1 - y) * (H - T - B);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label={label}>
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => <g key={i}><line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="stroke-current text-line" /><text x={L - 6} y={py(t) + 4} textAnchor="end" className="fill-current text-ink-soft" fontSize="11">{t.toFixed(2)}</text></g>)}
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => { const x = x0 + t * (x1 - x0); return <text key={i} x={px(x)} y={H - 16} textAnchor="middle" className="fill-current text-ink-soft" fontSize="11">{x.toFixed(1)}</text>; })}
        {curves.map((c) => <polyline key={c.name} fill="none" strokeWidth="2" strokeDasharray={c.dash} className={`stroke-current ${c.cls}`} points={c.xs.map((x, i) => `${px(x)},${py(c.ys[i])}`).join(" ")} />)}
        <text x={W / 2} y={H - 2} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">{xTitle}</text>
        <text x={12} y={H / 2} transform={`rotate(-90 12 ${H / 2})`} textAnchor="middle" className="fill-current text-ink-soft" fontSize="10">{yTitle}</text>
      </svg>
      <p className="text-xs text-ink-soft mt-1">{curves.map((c) => c.name).join(". ")}</p>
    </div>
  );
}
function Row({ k, v, note }: { k: string; v: string; note?: string; key?: string | number }) {
  return <tr><td className="py-1 pr-4 text-ink-soft">{k}</td><td className="py-1 pr-4 font-mono text-ink">{v}</td><td className="py-1 text-xs text-ink-soft">{note}</td></tr>;
}

function Lwe() {
  const [n, setN] = useState(16), [m, setM] = useState(40), [q, setQ] = useState(257), [sigma, setSigma] = useState(6), [seed, setSeed] = useState(1);
  const p: LweParams = { n, m, q, sigma };
  const f = useMemo(() => lweFailureFormula(p), [n, m, q, sigma]); // eslint-disable-line react-hooks/exhaustive-deps
  const sim = useMemo(() => lweFailureRate(p, 4000, 11), [n, m, q, sigma]); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useMemo(() => { const r = mulberry32(seed); const k = lweKeygen(p, r); const bits = [1, 0, 1, 1, 0, 0, 1, 0]; return bits.map((b) => { const d = lweDecrypt(p, k, lweEncrypt(p, k, b, r)); return { b, d: d.bit, resid: d.resid }; }); }, [n, m, q, sigma, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const curve = useMemo(() => { const xs: number[] = [], fs: number[] = [], ss: number[] = []; for (let s = 1; s <= 20; s += 1) { const pp = { n, m, q, sigma: s }; xs.push(s); fs.push(lweFailureFormula(pp).rate); ss.push(lweFailureRate(pp, 600, 5).rate); } return { xs, fs, ss }; }, [n, m, q]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">This is a toy of the idea behind lattice cryptography: learning with errors. The public key is a list of noisy equations b = A s + e (mod q) in a secret vector s. To encrypt one bit, add a random half of the equations together and add q/2 if the bit is 1. The owner of s subtracts, and what is left is either close to 0 or close to q/2, because the noise is small. The parameters here are tiny and the scheme is not secure. It shows how noise lets decryption work and also makes it fail sometimes.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`n = ${n} (secret length)`, n, 8, 32, 4, setN)}
        {slider(`m = ${m} (equations)`, m, 16, 96, 8, setM)}
        <label className="flex flex-col gap-1">q (prime)<select className={sel} value={q} onChange={(e) => setQ(Number(e.target.value))}>{PRIMES.map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
        {slider(`Noise sigma = ${sigma}`, sigma, 1, 20, 0.5, setSigma)}
        <button className={btn} onClick={() => setSeed(seed + 1)}>New key and messages</button>
      </div>
      <table className="text-sm"><tbody>
        <Row k="Noise added to one ciphertext" v={`about ${f.sd.toFixed(1)} (standard deviation)`} note="The sum of about m/2 rounded Gaussian errors" />
        <Row k="Decryption fails when the noise exceeds" v={`${(q / 4).toFixed(1)}`} note="A quarter of q, since 0 and q/2 are q/2 apart" />
        <Row k="Failure rate, formula" v={pct(f.rate)} note="Two-sided Gaussian tail, my own derivation" />
        <Row k="Failure rate, simulated" v={pct(sim.rate)} note="4,000 bits with fresh keys, same parameters" />
      </tbody></table>
      <div>
        <p className="text-xs text-ink-soft mb-1">Eight bits encrypted with one key. The residue should be near 0 for a 0 bit and near {Math.floor(q / 2)} or its negative for a 1 bit.</p>
        <table className="text-xs"><thead><tr><th className="pr-4 text-left font-normal text-ink-soft">Bit sent</th>{demo.map((d, i) => <th key={i} className="px-2 font-mono">{d.b}</th>)}</tr></thead>
          <tbody><tr><td className="pr-4 text-ink-soft">Residue</td>{demo.map((d, i) => <td key={i} className="px-2 font-mono">{d.resid}</td>)}</tr>
            <tr><td className="pr-4 text-ink-soft">Decrypted</td>{demo.map((d, i) => <td key={i} className={`px-2 font-mono ${d.b !== d.d ? "text-red-600" : ""}`}>{d.d}{d.b !== d.d ? " wrong" : ""}</td>)}</tr></tbody></table>
      </div>
      <Plot label="Decryption failure rate against noise sigma, formula and simulation" xTitle="Noise sigma" yTitle="Failure rate" curves={[{ name: "Solid: formula", xs: curve.xs, ys: curve.fs, cls: "text-quantum" }, { name: "Dashed: simulation, 600 bits per point", xs: curve.xs, ys: curve.ss, cls: "text-ink", dash: "4 3" }]} />
      <p className="text-xs text-ink-soft">The formula assumes the noise does not wrap around modulo q, so it drifts above the simulation when the noise standard deviation approaches q/2, and at small failure rates it is a little under the simulation because the subset size varies. Real schemes choose parameters so that the failure rate is astronomically small and use extra error correction on the message.</p>
    </div>
  );
}

function Attack() {
  const [n, setN] = useState(8), [q, setQ] = useState(257);
  const sigmas = [0, 0.25, 0.5, 1, 2];
  const rows = useMemo(() => sigmas.map((s) => ({ s, r: recoveryRate(n, q, s, 300, 7) })), [n, q]); // eslint-disable-line react-hooks/exhaustive-deps
  const logSearch = n * Math.log10(q);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Without the noise, a public key is a set of linear equations and the secret falls out by Gaussian elimination in a few steps. With even a small noise, the same method returns a wrong answer, because the errors are multiplied and added during elimination. This tab runs the attack: it takes n noisy equations, solves them exactly, and checks whether the secret was found. The attack is an honest, well-known failure, and the noise is the whole defence of the scheme, so how well the real problem resists cleverer attacks is a question for the lattice lab and for the literature.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        {slider(`n = ${n}`, n, 4, 16, 1, setN)}
        <label className="flex flex-col gap-1">q (prime)<select className={sel} value={q} onChange={(e) => setQ(Number(e.target.value))}>{PRIMES.map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
      </div>
      <table className="text-sm"><thead><tr><th className="text-left font-normal text-ink-soft pr-6">Noise sigma</th><th className="text-left font-normal text-ink-soft">Secret recovered by elimination</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.s}><td className="pr-6 font-mono">{r.s}</td><td className="font-mono">{pct(r.r)}</td></tr>)}</tbody></table>
      <p className="text-xs text-ink-soft">300 random secrets per row, elimination on the first n equations. Elimination can only succeed when every error happens to be zero, so for sigma = 0.5 the rate is the chance that all n errors round to 0.</p>
      <table className="text-sm"><tbody>
        <Row k="Brute-force guesses for this n and q" v={`about 10^${logSearch.toFixed(1)}`} note="q^n candidates for the secret, without the elimination shortcut" />
      </tbody></table>
      <p className="text-xs text-ink-soft">The brute-force count is the size of the search space and not a measured attack time. Cleverer attacks on noisy equations exist and are studied as lattice reduction. They are not simulated here.</p>
    </div>
  );
}

function Hash() {
  const [w, setW] = useState(16), [h, setH] = useState(10), [k, setK] = useState(2), [text, setText] = useState("abc");
  const wp = wotsParams(w, 32);
  const dig = useMemo(() => toHex(sha256(strBytes(text))), [text]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Hash-based signatures rest on one assumption: a hash function is hard to reverse. A Lamport signature reveals, for each bit of the message digest, one of two secret values. A Winternitz signature compresses this by hashing a secret several times along a chain. A Merkle tree combines many one-time keys under one public key. The sizes below are computed from the formulas. The SHA-256 below is the real function, checked against a reference implementation.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        <label className="flex flex-col gap-1">Winternitz w<select className={sel} value={w} onChange={(e) => setW(Number(e.target.value))}>{[4, 16, 256].map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
        {slider(`Tree height = ${h} (${(Math.pow(2, h)).toLocaleString("en-US")} signatures)`, h, 0, 20, 1, setH)}
        {slider(`Signatures with one Lamport key = ${k}`, k, 1, 16, 1, setK)}
      </div>
      <table className="text-sm"><tbody>
        <Row k="Lamport signature" v={bytes(lamportSigBytes(32))} note="256 revealed values of 32 bytes" />
        <Row k="Lamport public key" v={bytes(lamportPkBytes(32))} note="512 hashes of 32 bytes" />
        <Row k="Winternitz chains" v={`${wp.len} (${wp.len1} message plus ${wp.len2} checksum)`} note="Larger w means fewer chains" />
        <Row k="Winternitz signature" v={bytes(wp.sigBytes)} note="One value per chain" />
        <Row k="Hashes to sign, on average" v={wp.hashesSign.toLocaleString("en-US")} note="About len x (w - 1) / 2" />
        <Row k={`Merkle signature, height ${h}`} v={bytes(merkleSigBytes(w, h, 32))} note="One-time signature plus the path of h hashes. Public key: one hash, 32 bytes" />
        <Row k="Chance a random message is forgeable after k signatures with one Lamport key" v={lamportForgeChance(k, 256) < 1e-6 ? lamportForgeChance(k, 256).toExponential(1) : lamportForgeChance(k, 256).toFixed(4)} note="(1 - 2^-k)^256, my own derivation" />
      </tbody></table>
      <p className="text-xs text-ink-soft">The reuse figure is for a message chosen at random by the forger. A forger who can choose the message needs fewer signatures, and the point of the number is that a one-time key must be used once. With a 16-bit digest instead of 256, a simulation matched the formula within 0.0004 for k = 2, 4, 8 and 16.</p>
      <div>
        <label className="flex flex-col gap-1 text-xs max-w-md">Message for SHA-256<input className="rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink" value={text} onChange={(e) => setText(e.target.value)} /></label>
        <p className="text-xs font-mono text-ink break-all mt-2">{dig}</p>
        <p className="text-xs text-ink-soft mt-1">For the text abc the digest starts ba7816bf, as the standard says.</p>
      </div>
    </div>
  );
}

function Sizes() {
  const kems = SIZES.filter((s) => s.kind !== "sig");
  const sigs = SIZES.filter((s) => s.kind === "sig" || s.name.indexOf("RSA") === 0 || s.name.indexOf("ECDSA") === 0);
  const [ki, setKi] = useState(1), [si, setSi] = useState(2);
  const ke = kems[ki], sg = sigs[si];
  const total = ke.pk + ke.ct + sg.ct + sg.pk;
  const base = 32 + 32 + 64 + 64;
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">Post-quantum schemes have larger keys and signatures than the ones they replace. The sizes below are for the final NIST standards as I recall them, and for common classical schemes. They are cited from memory of the standards (FIPS 203, 204 and 205), so check the documents for exact figures. Pick a key-exchange scheme and a signature scheme to see the bytes added in one handshake.</p>
      <div className="flex flex-wrap gap-4 items-end text-xs">
        <label className="flex flex-col gap-1">Key exchange<select className={sel} value={ki} onChange={(e) => setKi(Number(e.target.value))}>{kems.map((x, i) => <option key={x.name} value={i}>{x.name}</option>)}</select></label>
        <label className="flex flex-col gap-1">Signature<select className={sel} value={si} onChange={(e) => setSi(Number(e.target.value))}>{sigs.map((x, i) => <option key={x.name} value={i}>{x.name}</option>)}</select></label>
      </div>
      <table className="text-sm"><tbody>
        <Row k="Key exchange: public key plus ciphertext" v={bytes(ke.pk + ke.ct)} note={ke.note} />
        <Row k="Signature: public key plus one signature" v={bytes(sg.pk + sg.ct)} note={sg.note} />
        <Row k="Total for one exchange and one signature" v={bytes(total)} note={`Classical X25519 with ECDSA P-256: ${base} bytes`} />
        <Row k="Ratio to the classical pair" v={(total / base).toFixed(1) + " times"} note="A real handshake also sends certificate chains, which this ignores" />
      </tbody></table>
      <p className="text-xs text-ink-soft">The sizes are of keys and signatures only. They say nothing about speed, which for the lattice schemes is usually fast, and nothing about security, which rests on assumptions studied by cryptographers and not on this lab. Hybrid schemes that run a classical and a post-quantum exchange together add the two sizes.</p>
    </div>
  );
}

export default function PostQuantumLab({ initial }: { initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial || "lwe");
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">{TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`${btn} ${tab === t.id ? "border-quantum bg-quantum-50" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>
      {tab === "lwe" && <Lwe />}
      {tab === "attack" && <Attack />}
      {tab === "hash" && <Hash />}
      {tab === "sizes" && <Sizes />}
    </div>
  );
}
