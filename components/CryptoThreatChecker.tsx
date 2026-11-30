"use client";

import { useState } from "react";
import Link from "next/link";

const schemes = [
  { id: "ecdsa", name: "ECDSA / secp256k1 signatures (Bitcoin, Ethereum wallets)", now: "About 128-bit classical security", q: "Broken by Shor’s algorithm on a large fault-tolerant quantum computer", level: "High", note: "Needs a very large machine that does not exist yet. Exposed public keys are the target.", href: "/algorithms/shors-algorithm", link: "Shor’s algorithm" },
  { id: "rsa", name: "RSA-2048", now: "About 112-bit classical security", q: "Broken by Shor’s algorithm", level: "High", note: "The main reason for post-quantum migration across the internet.", href: "/dictionary/post-quantum-cryptography", link: "Post-quantum cryptography" },
  { id: "sha256", name: "SHA-256 (mining, block links, addresses)", now: "256-bit preimage resistance", q: "Grover’s algorithm halves this to about 128 bits in theory", level: "Low", note: "Grover runs serially and is hard to parallelise, so real attacks are costlier than the theory suggests.", href: "/algorithms/grovers-algorithm", link: "Grover’s algorithm" },
  { id: "aes128", name: "AES-128", now: "128-bit classical security", q: "Grover reduces the theoretical search to about 64 bits", level: "Medium", note: "In practice the cost is far higher than 2^64 simple operations, but many guidelines prefer AES-256 for long-term data.", href: "/algorithms/grovers-algorithm", link: "Grover’s algorithm" },
  { id: "aes256", name: "AES-256", now: "256-bit classical security", q: "About 128 bits under Grover", level: "Low", note: "Considered safe against known quantum attacks.", href: "/algorithms/grovers-algorithm", link: "Grover’s algorithm" },
  { id: "mldsa", name: "ML-DSA (Dilithium) signatures, a NIST post-quantum standard", now: "Designed for 128-bit or more", q: "No known efficient quantum attack", level: "Low", note: "Signatures are much larger than ECDSA, which affects blockchain throughput and fees.", href: "/dictionary/post-quantum-cryptography", link: "Post-quantum cryptography" },
];

export default function CryptoThreatChecker() {
  const [id, setId] = useState("ecdsa");
  const s = schemes.find((x) => x.id === id) ?? schemes[0];
  const cls = s.level === "High" ? "bg-collapse-50 text-collapse border-line" : s.level === "Medium" ? "bg-paper text-ink border-line" : "bg-quantum-50 text-quantum border-quantum-100";

  return (
    <div className="rounded-xl border border-line bg-surface p-5 my-8 max-w-3xl not-prose">
      <p className="font-mono text-[11px] uppercase tracking-widest text-quantum mb-1">Interactive</p>
      <h3 className="font-serif text-xl font-semibold text-ink mb-3">Which parts of crypto does quantum actually threaten?</h3>
      <label htmlFor="scheme" className="block text-sm text-ink-muted mb-1">Pick a building block</label>
      <select id="scheme" value={id} onChange={(e) => setId(e.target.value)} className="w-full rounded-lg border border-line bg-paper p-2 text-sm text-ink mb-4">
        {schemes.map((x) => (<option key={x.id} value={x.id}>{x.name}</option>))}
      </select>
      <div className="rounded-lg bg-paper p-4" aria-live="polite">
        <span className={`inline-block font-mono text-[11px] uppercase tracking-wide px-2 py-0.5 rounded-full border ${cls}`}>Long-term quantum risk: {s.level}</span>
        <p className="text-sm text-ink mt-2"><strong>Today:</strong> {s.now}</p>
        <p className="text-sm text-ink mt-1"><strong>Quantum:</strong> {s.q}</p>
        <p className="text-sm text-ink-muted mt-1">{s.note}</p>
        <Link href={s.href} className="text-sm text-quantum hover:underline inline-block mt-2">{s.link} →</Link>
      </div>
      <p className="text-xs text-ink-soft mt-3">Simplified for learning. Security levels are rounded textbook figures, not a security audit.</p>
    </div>
  );
}
