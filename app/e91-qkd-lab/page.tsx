import Link from "next/link";
import E91Lab from "@/components/E91Lab";
import { PairsTable, EveTable, RatesTable, StatsTable } from "@/components/E91Tables";
import { guides, references, E91_REVIEWED } from "@/lib/content/e91Guides";
import { werner, phiPlus, chshS, qber, eveState, rateBB84, rateDI, wernerThreshold, roundsToCertify, sigmaS } from "@/lib/quantum/e91";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "E91 and CHSH Key Distribution Lab: entangled pairs, Bell test and eavesdropping | QuantumAtlas",
  description:
    "Simulate the E91 protocol: entangled pairs, three measurement angles, the CHSH value, noise, an intercept-and-resend eavesdropper, sampling statistics and key-rate bounds. 8 in-depth guides.",
  alternates: { canonical: "/e91-qkd-lab" },
};

const faq = [
  { q: "What is E91?", a: "A quantum key distribution protocol proposed by Artur Ekert in 1991. A source sends entangled pairs to Alice and Bob, who measure at random angles. Matching angles give the key and the others run a Bell test." },
  { q: "How does it differ from BB84?", a: "BB84 sends single qubits that Alice prepares. In E91 the qubits come from an entangled source, and a Bell inequality violation is used to check the pairs." },
  { q: "What is the CHSH value?", a: "A combination of four correlations. Any local model gives at most 2. Entangled pairs can reach 2√2, about 2.828." },
  { q: "Why are only 2/9 of the rounds key?", a: "With three random angles on each side, two of the nine combinations have matching angles. Four combinations are used for the CHSH test and three are discarded." },
  { q: "What does the intercept-and-resend attack do?", a: "Eve measures a qubit on its way to Bob and sends on the collapsed state. That breaks the entanglement, so S for those pairs cannot exceed 2." },
  { q: "Is a violation of 2 enough for a key?", a: "No. A Werner source violates 2 at visibility 0.707, where the error rate is 14.6%, but key by the BB84-style formula needs the error rate below about 11%." },
  { q: "How many rounds does the Bell test need?", a: "About 237 for a three-sigma violation from a perfect source and about 650 at visibility 0.9, by the lab's calculation. A real key needs more." },
  { q: "Is the simulation exact?", a: "Correlations, S, error rates and attack effects are exact density-matrix calculations. The protocol run is Monte Carlo with a seed. Key-rate formulas are recalled from the literature, and they are asymptotic." },
  { q: "Is this a secure QKD implementation?", a: "No. It shows the statistics. A real system also needs authentication, error correction, privacy amplification and a security proof." },
  { q: "Does this model real hardware?", a: "No. It has no loss, no detector model and no multi-pair emission. Real systems perform worse than the ideal numbers here." },
];

export default function Page() {
  const thBB = wernerThreshold((S, Q) => rateBB84(Q)), thDI = wernerThreshold((S, Q) => rateDI(S, Q));
  const w95 = werner(0.95), w90 = werner(0.9);
  const z5 = eveState(phiPlus(), 0.5, "z"), x5 = eveState(phiPlus(), 0.5, "x");
  const exercises = [
    { q: "A perfect pair. What is S, and how much is it over the classical bound?", a: `S = ${chshS(phiPlus()).toFixed(4)} = 2√2, which is ${(chshS(phiPlus()) - 2).toFixed(4)} above 2.` },
    { q: "Source visibility 0.9. S and the key error rate?", a: `S = ${chshS(w90).toFixed(4)}, Q = ${(qber(w90) * 100).toFixed(1)}%.` },
    { q: "Eve intercepts every pair in some basis. What is S?", a: `S = ${chshS(eveState(phiPlus(), 1, "z")).toFixed(4)} = √2, in every basis tried.` },
    { q: "Eve intercepts half the pairs in the Z basis. S and Q?", a: `S = ${chshS(z5).toFixed(4)}, Q = ${(qber(z5) * 100).toFixed(2)}%. The same S from pure noise would give Q = 12.5%.` },
    { q: "Same, but in the X basis?", a: `S = ${chshS(x5).toFixed(4)}, Q = ${(qber(x5) * 100).toFixed(2)}%. The key error rate is below what noise would give, so S has to be checked.` },
    { q: "Rounds needed for a three-sigma violation at visibility 0.95, and its standard error at that N?", a: `${Math.ceil(roundsToCertify(w95, 3)).toLocaleString("en-US")} rounds, standard error ${sigmaS(w95, Math.ceil(roundsToCertify(w95, 3))).toFixed(3)}.` },
    { q: "Visibility at which each key-rate formula reaches zero?", a: `Trusted devices ${thBB.toFixed(3)} (Q = ${(((1 - thBB) / 2) * 100).toFixed(1)}%), device-independent bound ${thDI.toFixed(3)} (Q = ${(((1 - thDI) / 2) * 100).toFixed(2)}%).` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "E91 and CHSH Key Distribution Lab",
        url: `${SITE_URL}/e91-qkd-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / E91 and CHSH Key Distribution Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">E91 and CHSH Key Distribution Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        In E91 key distribution a source sends entangled pairs to Alice and Bob. Rounds where they measure along the same direction give key bits, and other rounds run a Bell test that checks the pairs. This lab computes the exact correlations and the CHSH value, adds source noise and an intercept-and-resend eavesdropper, simulates the whole protocol with error bars, and evaluates two asymptotic key-rate bounds.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {E91_REVIEWED}. New to this? On the first tab slide the visibility from 1 down to 0.7 and watch S, then try the Eavesdropper tab.</p>

      <E91Lab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Pairs tab at v = 1: S = 2.8284 and the two key pairs have E = 1.</li>
            <li>Lower v to 0.9. S falls to 2.546 and the error rate rises to 5%. Find the visibility where S reaches 2.</li>
            <li>Eavesdropper tab: Z basis, f = 0.5. S is 2.12 and Q is 18.75%. Switch to the X basis and note that Q drops to 6.25% while S stays the same.</li>
            <li>Move f to 1. S is √2 whichever basis you pick.</li>
            <li>Protocol run tab: v = 0.95, N = 500, press New run a few times, then Repeat 500 runs. The spread of Ŝ matches the predicted standard error.</li>
            <li>Key rate tab: find where the two curves reach zero, near v = 0.78 and v = 0.86.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Correlations, S, error rates and the attack are exact density-matrix calculations for two qubits.</li>
            <li>S = 2√2 v and Q = (1 − v)/2 for the Werner source are checked numerically. The classical bound 2 is checked over all 16 deterministic strategies.</li>
            <li>The protocol run samples from the exact probabilities with a seeded generator. Its spread is compared with the predicted standard error.</li>
            <li>Key-rate formulas are recalled from the literature, for infinite key, and are not a security proof.</li>
            <li>No loss, detector model, multi-pair emission, finite-key analysis, error correction or privacy amplification. Only one attack is modelled.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab.</p>
        <div className="space-y-6">
          <PairsTable />
          <EveTable />
          <RatesTable />
          <StatsTable />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/e91-qkd-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/algorithms/e91-protocol" className="text-quantum hover:underline">Algorithm: E91 protocol</Link></li>
          <li><Link href="/algorithms/device-independent-qkd" className="text-quantum hover:underline">Algorithm: Device-independent QKD</Link></li>
          <li><Link href="/bb84-quantum-key-lab" className="text-quantum hover:underline">BB84 Quantum Key Lab</Link></li>
          <li><Link href="/dictionary/bell-inequality" className="text-quantum hover:underline">Dictionary: Bell inequality</Link></li>
          <li><Link href="/calculators/chsh-bell-test-calculator" className="text-quantum hover:underline">Calculator: CHSH Bell test</Link></li>
          <li><Link href="/calculators/qkd-key-rate-distance-calculator" className="text-quantum hover:underline">Calculator: QKD key rate and distance</Link></li>
          <li><Link href="/entanglement-visualizer/chsh-game" className="text-quantum hover:underline">Entanglement Visualizer: CHSH game</Link></li>
          <li><Link href="/research/ekert-quantum-cryptography-bell-1991" className="text-quantum hover:underline">Research: Ekert 1991</Link></li>
          <li><Link href="/people/artur-ekert" className="text-quantum hover:underline">Person: Artur Ekert</Link></li>
          <li><Link href="/future/qkd-future" className="text-quantum hover:underline">Future: QKD</Link></li>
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
        <p className="text-xs text-ink-soft mt-2">References were written from memory of the original works. Check the originals for exact citations and for the exact form of the key-rate bounds.</p>
      </section>
    </div>
  );
                 }
