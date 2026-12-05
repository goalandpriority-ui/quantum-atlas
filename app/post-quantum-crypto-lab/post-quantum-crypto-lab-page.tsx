import Link from "next/link";
import PostQuantumLab from "@/components/PostQuantumLab";
import { LweTable, AttackTable, HashTable, SizeTable } from "@/components/PostQuantumTables";
import { guides, references, PQ_REVIEWED } from "@/lib/content/pqGuides";
import { lweFailureFormula, wotsParams, lamportSigBytes, merkleSigBytes, lamportForgeChance, SIZES } from "@/lib/quantum/pq";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Post-Quantum Crypto Lab: noisy equations, hash-based signatures and sizes | QuantumAtlas",
  description:
    "Build a toy lattice encryption from noisy equations, watch noise make decryption possible and sometimes fail, run the attack that fails once noise is added, compute hash-based signature sizes with a real SHA-256, and add up the bytes of a post-quantum connection. Honest about what a toy can and cannot show. 8 in-depth guides.",
  alternates: { canonical: "/post-quantum-crypto-lab" },
};

const faq = [
  { q: "What is post-quantum cryptography?", a: "Cryptography that runs on ordinary computers and is designed to resist attacks from both ordinary and quantum computers. It replaces RSA and elliptic-curve schemes, which Shor's algorithm would break on a large enough quantum computer." },
  { q: "Is it the same as quantum cryptography?", a: "No. Quantum key distribution uses quantum hardware. Post-quantum cryptography is ordinary software built on different mathematics." },
  { q: "What is learning with errors?", a: "The problem of recovering a secret vector from equations that each have a small random error added. Without the errors it is linear algebra. With them, no efficient method is known to me, classical or quantum." },
  { q: "Why does the toy scheme sometimes fail to decrypt?", a: "The same noise that hides the secret is added into every ciphertext, and if the accumulated noise passes a quarter of the modulus the bit is read wrongly. At sigma = 6 in the lab it happens in 1.7 percent of bits." },
  { q: "Why does elimination fail with noise?", a: "It returns the secret plus a term that depends on the errors, and for a random matrix that term is large in every coordinate. It succeeds only if every error is exactly zero." },
  { q: "Does the failure of elimination prove the scheme secure?", a: "No. It is the simplest attack. Lattice reduction and other methods are the real test, and the lab does not simulate them." },
  { q: "How are hash-based signatures built?", a: "A Lamport signature reveals one of two secrets for each bit of the digest. Winternitz chains shorten it, and a Merkle tree turns many one-time keys into one public key. The lab computes the sizes." },
  { q: "What happens if a one-time key is used twice?", a: "More secrets are revealed. For a Lamport key with a 256-bit digest, a random message becomes forgeable with chance 0.367 after eight signatures. A chosen-message forger does better." },
  { q: "How big are the post-quantum standards?", a: "As I recall, ML-KEM-768 has a 1,184-byte public key and a 1,088-byte ciphertext, and ML-DSA-65 has a 1,952-byte public key and a 3,309-byte signature. Check FIPS 203 and 204." },
  { q: "Is the SHA-256 in the lab real?", a: "Yes. It was checked against Python's hashlib on three inputs, including the empty string and a thousand letters a." },
  { q: "Can I use the toy encryption?", a: "No. The parameters are far too small, and the scheme has none of the protections that a real one needs." },
  { q: "Does the lab say any real scheme is secure?", a: "No. Security of ML-KEM and the other standards rests on assumptions studied by cryptographers. The lab shows mechanisms and sizes only." },
];

const terms: [string, string][] = [
  ["Post-quantum cryptography", "Ordinary-computer cryptography designed to resist quantum attackers."],
  ["Shor's algorithm", "The quantum algorithm that factors numbers and finds discrete logarithms in polynomial time."],
  ["Learning with errors", "Recovering a secret from noisy linear equations modulo a number q."],
  ["Lattice", "A regular grid of points in many dimensions. Finding short vectors in it is hard in general."],
  ["Noise", "The small random errors added to each equation, which both hide the secret and risk decryption."],
  ["Decryption failure", "A bit read wrongly because the noise passed a quarter of q."],
  ["Hash function", "A function that maps any input to a fixed-size digest and is hard to reverse."],
  ["One-time signature", "A signature scheme whose key may be used for only one message."],
  ["Winternitz chain", "A secret hashed repeatedly, so that revealing a later link signs a larger number."],
  ["Merkle tree", "A hash tree that gathers many one-time keys under one public key."],
  ["Stateful scheme", "A signature scheme that needs a counter of keys used, which must never go backward."],
  ["Harvest now, decrypt later", "Recording encrypted traffic today to decrypt it once a quantum computer exists."],
];

const myths: [string, string][] = [
  ["Post-quantum cryptography needs a quantum computer.", "It runs on ordinary computers."],
  ["It is the same as quantum key distribution.", "Quantum key distribution is hardware. Post-quantum cryptography is software."],
  ["Noise is a flaw in the scheme.", "The noise is the security. Without it the secret falls out of linear algebra in a moment."],
  ["A failed attack proves a scheme secure.", "Elimination fails against noise, and better attacks exist. Candidates have been broken years into the process."],
  ["Bigger RSA keys are quantum-safe.", "Shor's algorithm breaks RSA at any size. A larger key only makes it somewhat more work."],
  ["Hash-based signatures are as small as the old ones.", "They are the most conservative family and the largest, at 2 to 17 KB against 64 bytes."],
  ["The lab's toy parameters are realistic.", "They are tiny. A real scheme has structured modules and far larger dimensions."],
];

const checks = [
  "Which assumption does the scheme rest on, and how long has it been studied?",
  "Is it a standard, a candidate or an experiment, and who reviewed it?",
  "What are the key, ciphertext and signature sizes, and does the protocol have room for them?",
  "For a signature, does it need state, and can that state be kept safely?",
  "Is it deployed in a hybrid with a classical scheme?",
  "How long must the data stay secret, and how long will migration take?",
];

export default function Page() {
  const p6 = lweFailureFormula({ n: 16, m: 40, q: 257, sigma: 6 });
  const w16 = wotsParams(16, 32);
  const kem = SIZES.filter((s) => s.name === "ML-KEM-768")[0];
  const dsa = SIZES.filter((s) => s.name === "ML-DSA-65")[0];
  const mlTotal = kem.pk + kem.ct + dsa.pk + dsa.ct;
  const ex = [
    { q: "How many chains does a Winternitz signature with w = 16 and a 256-bit digest need?", a: `${w16.len1} message chains plus ${w16.len2} checksum chains, ${w16.len} in all, and a signature of ${w16.sigBytes.toLocaleString("en-US")} bytes.` },
    { q: "How big is a Lamport signature with SHA-256?", a: `${lamportSigBytes(32).toLocaleString("en-US")} bytes, 256 revealed values of 32 bytes.` },
    { q: "How big is a Merkle signature of height 10 with w = 16?", a: `${merkleSigBytes(16, 10, 32).toLocaleString("en-US")} bytes, and the public key is 32 bytes.` },
    { q: "In the toy scheme with n = 16, m = 40, q = 257 and sigma = 6, how large is the noise in a ciphertext, and what is the threshold?", a: `A standard deviation of about ${p6.sd.toFixed(1)}, against a threshold of ${(257 / 4).toFixed(2)}.` },
    { q: "So what failure rate do you predict?", a: `${(100 * p6.rate).toFixed(2)} percent, from the Gaussian formula.` },
    { q: "Elimination on 4 noisy equations with sigma = 0.5 succeeds only if all four errors round to zero. What share of attempts succeed?", a: `About ${(100 * Math.pow(0.6827, 4)).toFixed(1)} percent, from 0.683 to the fourth power.` },
    { q: "A Lamport key signs 8 messages. What is the chance that a random new message can be forged?", a: `${lamportForgeChance(8, 256).toFixed(3)}.` },
    { q: "How many bytes do ML-KEM-768 and ML-DSA-65 add to a connection, against X25519 with ECDSA at 192 bytes?", a: `${mlTotal.toLocaleString("en-US")} bytes, ${(mlTotal / 192).toFixed(0)} times as many.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Post-Quantum Crypto Lab", url: `${SITE_URL}/post-quantum-crypto-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Post-Quantum Crypto Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Post-Quantum Crypto Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        When you open a secure website, two public-key steps happen: your browser and the server agree on a secret key, and the server proves who it is with a signature. The mathematics behind the common versions is factoring or discrete logarithms, and Shor&apos;s algorithm solves both on a large enough quantum computer. Post-quantum cryptography is the work of replacing these steps with ones built on other problems, and it runs on ordinary computers.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab builds small versions of two of the ideas. In the first, a public key is a list of noisy linear equations, and you can watch the noise let the owner decrypt, sometimes fail, and defeat the simplest attack. In the second, a signature is made from nothing but a hash function, and you can see how Winternitz chains and Merkle trees set its size and how fast a reused key leaks. The last tab adds up the bytes that the published standards cost in a connection. The SHA-256 is real and was checked against a reference.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot do is show that any real scheme is secure. The toy parameters are tiny, the real standards use structured modules with far larger dimensions, and the serious attacks on lattices are not simulated. The sizes of the real schemes are cited from memory of the NIST standards, so check them before you quote them.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {PQ_REVIEWED}. New to this? Open the first tab, leave sigma at 6 and press the new-key button a few times, then raise sigma to 12 and watch the red wrong bits appear. Then go to the second tab and compare sigma 0 with sigma 1.</p>

      <PostQuantumLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Noisy encryption tab: keep sigma at 6 and read the noise standard deviation and the threshold. The failure rate is about 1.7 percent.</li>
            <li>Raise sigma to 12. The failure rate climbs past 20 percent and wrong bits appear in the eight-bit demo.</li>
            <li>Raise q from 257 to 1,031 and see the failure rate fall for the same sigma.</li>
            <li>Why noise matters tab: with sigma 0 the secret is always found. Raise sigma to 1 and it almost never is.</li>
            <li>Hash-based signatures tab: compare w = 4, 16 and 256, then slide the reuse control from 1 to 16 and find where forgery becomes likely.</li>
            <li>Sizes tab: choose ML-KEM-768 with ML-DSA-65 and compare the total with the classical pair.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The SHA-256 matches Python&apos;s hashlib on three inputs, and the signature sizes match an independent Python calculation.</li>
            <li>The toy encryption&apos;s failure rate matches an independent NumPy simulation within the spread between runs, about 0.2 percentage points at sigma = 8. The Gaussian formula is this page&apos;s own derivation.</li>
            <li>The elimination success rates match the exact chance that all errors are zero, 0.683 to the power n at sigma = 0.5.</li>
            <li>The Lamport reuse formula, (1 − 2^−k)^d, is my own derivation and agreed with a simulation at 16-bit digests.</li>
            <li>Sizes of ML-KEM, ML-DSA and SLH-DSA are cited from memory of FIPS 203, 204 and 205.</li>
            <li>No lattice reduction, no structured modules, no chosen-message forger, no timing, and no claim that any real scheme is secure.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Key ideas in plain words</h2>
        <dl className="grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm">
          {terms.map(([t, d]) => <div key={t}><dt className="font-semibold text-ink">{t}</dt><dd className="text-ink-muted leading-relaxed">{d}</dd></div>)}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Common misconceptions</h2>
        <div className="space-y-3">
          {myths.map(([mm, c]) => <div key={mm} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{mm}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any post-quantum claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">The first, second and third tables are computed by the same code as the lab, so they agree with it. The last is a list of sizes cited from memory.</p>
        <div className="space-y-6"><LweTable /><AttackTable /><HashTable /><SizeTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/post-quantum-crypto-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
              <p className="text-sm font-semibold text-ink">{g2.title}</p>
              <p className="text-xs text-ink-soft mt-1">{g2.minutes} min read</p>
              <p className="text-xs text-ink-muted mt-2">{g2.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Predict, then check</h2>
        <div className="space-y-2">
          {ex.map((e) => (
            <details key={e.q} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm text-ink">{e.q}</summary>
              <p className="text-sm text-ink-muted mt-2">{e.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          <li><Link href="/dictionary/post-quantum-cryptography" className="text-quantum hover:underline">Dictionary: post-quantum cryptography</Link></li>
          <li><Link href="/dictionary/lattice-based-cryptography" className="text-quantum hover:underline">Dictionary: lattice-based cryptography</Link></li>
          <li><Link href="/dictionary/shors-algorithm" className="text-quantum hover:underline">Dictionary: Shor&apos;s algorithm</Link></li>
          <li><Link href="/dictionary/grovers-algorithm" className="text-quantum hover:underline">Dictionary: Grover&apos;s algorithm</Link></li>
          <li><Link href="/myths/post-quantum-and-quantum-cryptography-same" className="text-quantum hover:underline">Myth: post-quantum and quantum cryptography are the same</Link></li>
          <li><Link href="/myths/bigger-rsa-keys-make-it-quantum-safe" className="text-quantum hover:underline">Myth: bigger RSA keys make it quantum-safe</Link></li>
          <li><Link href="/shors-algorithm-lab" className="text-quantum hover:underline">Shor&apos;s Algorithm Lab</Link></li>
          <li><Link href="/calculators/rsa-break-resource-estimator" className="text-quantum hover:underline">Calculator: RSA break resource estimator</Link></li>
          <li><Link href="/e91-qkd-lab" className="text-quantum hover:underline">E91 QKD Lab</Link></li>
          <li><Link href="/quantum-random-number-lab" className="text-quantum hover:underline">Quantum Random Number Lab</Link></li>
          <li><Link href="/grovers-builder" className="text-quantum hover:underline">Grover&apos;s Builder</Link></li>
          <li><Link href="/learn/quantum-error-correction" className="text-quantum hover:underline">Learn: quantum error correction</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">{faq.map((f) => <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>)}</div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ul className="space-y-2 text-sm text-ink-muted">{references.map((r) => <li key={r.label}>{r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}. {r.note}</li>)}</ul>
        <p className="text-xs text-ink-soft mt-2">Items marked as cited from memory were written from memory of the original works. Check the originals for exact citations and for exact statements.</p>
      </section>
    </div>
  );
}
