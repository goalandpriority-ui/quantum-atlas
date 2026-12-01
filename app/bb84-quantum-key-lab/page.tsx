import Link from "next/link";
import BB84Lab from "@/components/BB84Lab";
import { QberTable, EvadeTable, OutcomesTable } from "@/components/BB84Tables";
import { guides, references, BB84_REVIEWED } from "@/lib/content/bb84Guides";
import { expectedQber, evadeProb, keyFraction } from "@/lib/quantum/bb84";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "BB84 Quantum Key Distribution Simulator: Alice, Bob and Eve | QuantumAtlas",
  description:
    "An interactive BB84 lab. Send photons, sift the key, add an eavesdropper and channel noise, watch the error rate rise, and see how much secret key survives. With 8 in-depth guides.",
  alternates: { canonical: "/bb84-quantum-key-lab" },
};

const faq = [
  { q: "What is BB84?", a: "The first quantum key distribution protocol, proposed by Charles Bennett and Gilles Brassard in 1984. Alice sends photons prepared in random bases, Bob measures in random bases, and they keep the positions where the bases matched." },
  { q: "How does BB84 detect an eavesdropper?", a: "Measuring a photon in the wrong basis disturbs it. An eavesdropper who intercepts every photon causes a 25 percent error rate in the sifted key, which Alice and Bob see when they compare a sample." },
  { q: "Why is only half of the key kept?", a: "Bob guesses the basis, so he is right half the time. The positions where the bases differ give random results and are discarded." },
  { q: "What is the 11 percent limit?", a: "For long keys, the secret fraction 1 − 2h(Q) reaches zero at an error rate near 11 percent. Above it, Alice and Bob abort." },
  { q: "Is the simulation exact?", a: "The quantum part is modelled exactly: the same basis gives the bit, a different basis gives a fair coin. The random choices use a seeded generator, and the simulated error rates were checked against the closed-form values." },
  { q: "Does the lab run real error correction?", a: "No. It uses the asymptotic key-fraction formula to give the final key length. It does not implement an error-correcting code or a hash function." },
  { q: "Can the lab tell me if a real QKD system is secure?", a: "No. It assumes ideal single photons and a simple attack. Real systems have extra weaknesses." },
  { q: "Is BB84 the same as post-quantum cryptography?", a: "No. BB84 uses quantum physics to distribute keys. Post-quantum cryptography is ordinary software based on maths believed to resist quantum computers." },
  { q: "Does the protocol need a secret to start?", a: "It needs an authenticated classical channel, which in practice means a small pre-shared secret or another authentication method." },
  { q: "Where do the photons go?", a: "About half are lost to sifting, some are used for the error estimate, and the rest shrinks further by error correction and privacy amplification." },
];

export default function Page() {
  const exercises = [
    { q: "Eve intercepts every photon and the channel is noiseless. What error rate do Alice and Bob see?", a: `${(expectedQber(1, 0) * 100).toFixed(1)}%.` },
    { q: "Eve intercepts half of the photons and the channel flips 3% of the bits. What is the expected error rate?", a: `${(expectedQber(0.5, 0.03) * 100).toFixed(2)}%, from e + p − 2ep with e = 12.5% and p = 3%.` },
    { q: "30 sifted bits are compared and Eve intercepts everything. How likely is she to get away?", a: `(3/4)^30 = ${evadeProb(30).toExponential(2)}.` },
    { q: "At a 5% error rate, what fraction of the sifted key becomes secret?", a: `${keyFraction(0.05).toFixed(3)}, so about ${Math.floor(1000 * keyFraction(0.05))} of every 1000 sifted bits.` },
    { q: "About how many photons must Alice send to get 1000 sifted bits?", a: "About 2000, since only the half with matching bases is kept." },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "BB84 Quantum Key Lab",
        url: `${SITE_URL}/bb84-quantum-key-lab`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any (web browser)",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / BB84 Quantum Key Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">BB84 Quantum Key Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Play Alice, Bob and Eve. Send photons in random bases, sift the matching ones into a key, switch on an eavesdropper or channel noise, and see how the error rate exposes her and how much secret key is left.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {BB84_REVIEWED}. New to this? Start on the Protocol tab and press “Add Eve (100%)”.</p>

      <BB84Lab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Protocol tab with a clean channel: count the rows where Alice’s and Bob’s bases match. Their bits always agree.</li>
            <li>Press “Add Eve (100%)”. Some kept rows now say “MISMATCH”. About a quarter of the compared bits are wrong.</li>
            <li>Lower Eve to 30% and raise the photon count. The error rate falls with her share.</li>
            <li>Eavesdropper tab: read how fast the chance of escaping shrinks as more bits are compared.</li>
            <li>Key rate tab: find where the curve hits zero.</li>
            <li>Big run tab: send 5000 photons with 2% noise and see how few secret bits remain.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Ideal single photons, no loss, noise as random bit flips.</li>
            <li>Eve uses intercept-resend on a chosen share of photons.</li>
            <li>The final key length comes from the asymptotic formula 1 − 2h(Q), not from running an actual code.</li>
            <li>The public channel is assumed authenticated.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-2">Computed by the same code as the lab.</p>
        <div className="grid lg:grid-cols-2 gap-6"><OutcomesTable /><QberTable /></div>
        <EvadeTable />
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/bb84-quantum-key-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
              <p className="text-sm font-semibold text-ink">{g.title}</p>
              <p className="text-xs text-ink-soft mt-1">{g.minutes} min read</p>
              <p className="text-xs text-ink-muted mt-2">{g.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Predict, then check</h2>
        <div className="space-y-2">
          {exercises.map((e) => (
            <details key={e.q} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm text-ink">{e.q}</summary>
              <p className="text-sm text-ink-muted mt-2 font-mono">{e.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          <li><Link href="/algorithms/bb84-protocol" className="text-quantum hover:underline">Algorithm page: BB84</Link></li>
          <li><Link href="/learn/quantum-cryptography-lesson" className="text-quantum hover:underline">Lesson: quantum cryptography</Link></li>
          <li><Link href="/research/shor-preskill-bb84-security-proof-2000" className="text-quantum hover:underline">Research: Shor and Preskill 2000</Link></li>
          <li><Link href="/myths/quantum-cryptography-is-unhackable" className="text-quantum hover:underline">Myth: quantum cryptography is unhackable</Link></li>
          <li><Link href="/people/charles-bennett" className="text-quantum hover:underline">Charles Bennett</Link></li>
          <li><Link href="/entanglement-visualizer" className="text-quantum hover:underline">Entanglement Lab</Link></li>
          <li><Link href="/shors-algorithm-lab" className="text-quantum hover:underline">Shor’s Algorithm Lab</Link></li>
          <li><Link href="/calculators/mosca-migration-risk-calculator" className="text-quantum hover:underline">Migration risk calculator</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ul className="space-y-2 text-sm text-ink-muted">
          {references.map((r) => <li key={r.label}>{r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}. {r.note}</li>)}
        </ul>
        <p className="text-xs text-ink-soft mt-2">References were written from memory of the original works. Check the originals for exact citations.</p>
      </section>
    </div>
  );
          }
