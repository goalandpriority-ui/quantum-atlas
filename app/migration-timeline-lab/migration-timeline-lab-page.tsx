import Link from "next/link";
import MigrationLab from "@/components/MigrationLab";
import { MoscaTable, ArrivalTable, InventoryTable, PlanTable } from "@/components/MigrationTables";
import { guides, references, MIGRATION_REVIEWED } from "@/lib/content/migrationGuides";
import { moscaMargin, exposedFraction, latestStart, probLate, triQuantile, planYears, DEFAULT_PHASES, assessAssets } from "@/lib/quantum/migration";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Migration Timeline Lab: Mosca's inequality, harvest now decrypt later and quantum-safe planning | QuantumAtlas",
  description:
    "Put numbers on the move to post-quantum cryptography: shelf life, migration time and an uncertain arrival date. See the margin, the share of data exposed, the chance of being late, a ranked list of asset classes and the latest start date. Honest that the inputs are yours and nobody knows when. 8 in-depth guides.",
  alternates: { canonical: "/migration-timeline-lab" },
};

const faq = [
  { q: "What is harvest now, decrypt later?", a: "Recording encrypted traffic today so that it can be decrypted when a quantum computer able to break the key exchange exists." },
  { q: "What is Mosca's inequality?", a: "The statement that if the time the data must stay secret (x) plus the time to migrate (y) is greater than the time until a suitable quantum computer (z), the data is at risk. Cited from memory." },
  { q: "When will a quantum computer break RSA?", a: "Nobody knows. The lab takes the arrival time as an input and, in the second tab, as a range." },
  { q: "What is the margin?", a: "z − (x + y), in years. Negative means the inequality holds." },
  { q: "What is the exposed share?", a: "The share of data created during the migration that is still sensitive when the machine arrives, assuming data is created at an even rate. It is the lab's own addition." },
  { q: "Why does delay matter so much?", a: "Each year of delay moves the finish line later and raises the chance of being late. In the lab's example 33.1 percent becomes 63.7 percent after a delay of 5 years." },
  { q: "Do signatures face the same threat?", a: "On a different timeline. A forgery needs the machine at the time, and only signatures and keys that are still relied on are at risk." },
  { q: "Why start with an inventory?", a: "Because the plan needs the shelf life and migration time of each use of public-key cryptography, and most organisations do not have them." },
  { q: "Why do migrations overrun?", a: "Dependencies on suppliers, compatibility problems found late, hardware that must change, and a long tail of legacy systems." },
  { q: "What is a hybrid key exchange?", a: "One that runs a classical and a post-quantum exchange together, so that the result is safe if either holds." },
  { q: "Are the lab's asset classes real?", a: "No. They are made-up illustrations of shelf lives and migration times." },
  { q: "Does the lab tell me when to migrate?", a: "It tells you the latest start for the inputs you give. The inputs are yours, and nobody knows the arrival time." },
];

const terms: [string, string][] = [
  ["Shelf life (x)", "How long the information must stay secret."],
  ["Migration time (y)", "How long it takes to replace the vulnerable cryptography."],
  ["Arrival time (z)", "How long until a quantum computer able to break it exists."],
  ["Margin", "z − (x + y), the years to spare."],
  ["Exposed share", "The share of data created during migration that is still sensitive when the machine arrives."],
  ["Latest start", "z − x − y years from now."],
  ["Harvest now, decrypt later", "Recording ciphertext today to read it later."],
  ["Key exchange", "A protocol by which two parties agree on a secret key over an open channel."],
  ["Hybrid mode", "Running a classical and a post-quantum scheme together."],
  ["Crypto-agility", "The ability to change algorithms without rebuilding the system."],
  ["Trust anchor", "A key that a system trusts without needing proof, such as a root certificate."],
  ["Cryptographic inventory", "A list of where public-key cryptography is used, with shelf life and migration time."],
];

const myths: [string, string][] = [
  ["We can wait until a quantum computer is demonstrated.", "The inequality counts from the time data is recorded, not from the arrival. By the time the machine exists, the recordings are already made."],
  ["Everything must migrate immediately.", "Short-lived data has a large margin. Ranking by margin tells you what must go first."],
  ["Harvesting applies to signatures too.", "A forgery needs the machine at the time of forgery. Signatures have a different timeline."],
  ["The arrival date is known.", "It is not. A range, and a chance of being late, is more honest than a date."],
  ["A migration finishes when the new algorithm is deployed.", "It finishes when the old one is removed, so that nothing can be downgraded to it."],
  ["Re-encrypting stored data removes the risk from recordings.", "Copies already taken stay as they are."],
  ["The lab's asset values describe my organisation.", "They are illustrations. Replace them with your inventory."],
];

const checks = [
  "What shelf life was assumed, and is it the life of the secret or of the document?",
  "What arrival time or range was used, and where did it come from?",
  "Is the migration time a plan or an expectation with overrun?",
  "Is the asset about confidentiality, where recordings matter, or authenticity, where they do not?",
  "Which items cannot be updated, and what is the plan for them?",
  "Does a compliance date bind earlier than the quantum threat?",
];

export default function Page() {
  const t = { lo: 8, mode: 15, hi: 35 };
  const assets = assessAssets(15, 1);
  const y85 = planYears(DEFAULT_PHASES, 1), y15 = planYears(DEFAULT_PHASES, 1.5);
  const ex = [
    { q: "For x = 10, y = 6 and z = 12, what is the margin?", a: `${moscaMargin(10, 6, 12)} years. The inequality holds.` },
    { q: "What share of the data created during the migration is exposed in that case?", a: `${(100 * exposedFraction(10, 6, 12)).toFixed(0)} percent, from (6 − (12 − 10)) / 6.` },
    { q: "What is the latest start?", a: `${-latestStart(10, 6, 12)} years ago, since z − x − y = ${latestStart(10, 6, 12)}.` },
    { q: "With the arrival between 8 and 35 years and most likely 15, what are the 10th, 50th and 90th percentiles?", a: `${triQuantile(t, 0.1).toFixed(1)}, ${triQuantile(t, 0.5).toFixed(1)} and ${triQuantile(t, 0.9).toFixed(1)} years.` },
    { q: "For x = 10 and y = 6, what is the chance of being late if you start now, and after a 5-year delay?", a: `${(100 * probLate(t, 10, 6, 0)).toFixed(1)} percent and ${(100 * probLate(t, 10, 6, 5)).toFixed(1)} percent.` },
    { q: "At z = 15, which of the lab's ten asset classes is most urgent, and which least?", a: `${assets[0].name} (margin ${assets[0].margin}) and ${assets[assets.length - 1].name} (margin ${assets[assets.length - 1].margin}).` },
    { q: "A four-phase plan of 1, 1.5, 4 and 2 years has an overrun factor of 1.5. How long does it take?", a: `${y15} years, against ${y85} years as planned.` },
    { q: "With that plan, x = 10 and z = 25, what is the latest start?", a: `${latestStart(10, y15, 25)} years from now.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Migration Timeline Lab", url: `${SITE_URL}/migration-timeline-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Migration Timeline Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Migration Timeline Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        The quantum computers that could break today&apos;s public-key cryptography do not exist yet, and the move to quantum-resistant cryptography has already begun. The reason is a piece of arithmetic that fits on one line. If information must stay secret for x years, and replacing the cryptography takes y years, and a machine that can break it arrives in z years, then there is a problem whenever x + y is greater than z. Anyone who records encrypted traffic today can read it when the machine arrives.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab turns that line into something you can play with. The first tab draws the three numbers on a timeline and reports the margin, the share of data exposed and the latest date to start. The second replaces the single arrival date with a range and gives the chance of being late, and what each year of delay costs. The third ranks ten illustrative kinds of asset, and the fourth builds a migration schedule from phases with an overrun factor.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot do is tell you when a quantum computer will exist, how long your migration will really take, or how long your data stays sensitive. Those are your inputs, and the lab is honest about that. Its asset classes are made up, its arrival distribution is a convenient shape, and the standards and expert surveys it points to are cited from memory. It checks arithmetic and shows how the pieces interact. The decisions are yours.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {MIGRATION_REVIEWED}. New to this? Open the first tab, set x = 10, y = 6 and z = 12, and then slide z up until the margin turns positive.</p>

      <MigrationLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Three numbers tab: x = 10, y = 6, z = 12. Read the margin of −4 and the exposed share of 67 percent.</li>
            <li>Move z up to 16 and watch the exposed share fall to zero as the margin reaches zero.</li>
            <li>Raise x to 30 and see that even z = 25 does not rescue it.</li>
            <li>Uncertain arrival tab: read the chance of being late if you start now, then the delay table.</li>
            <li>Asset classes tab: at z = 15 find the most urgent class and the least urgent.</li>
            <li>Schedule tab: set the overrun factor to 1, then 2, and watch the latest start move.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The chance of being late and the exposed share were checked against simulations of millions of draws in Python.</li>
            <li>The inequality is attributed to Michele Mosca and cited from memory. The exposed share and the phase model are my own.</li>
            <li>The asset classes, shelf lives and migration times are illustrations I made up, not data.</li>
            <li>The triangular arrival distribution is a convenience, not a forecast.</li>
            <li>The standards and survey reports named in the guides are cited from memory. Read the current documents.</li>
            <li>No claim about when a quantum computer will exist, about who is recording traffic, or about any organisation.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Key ideas in plain words</h2>
        <dl className="grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm">
          {terms.map(([tt, d]) => <div key={tt}><dt className="font-semibold text-ink">{tt}</dt><dd className="text-ink-muted leading-relaxed">{d}</dd></div>)}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Common misconceptions</h2>
        <div className="space-y-3">
          {myths.map(([mm, c]) => <div key={mm} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{mm}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any migration plan</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. Every input is an assumption, and the tables show how the arithmetic behaves.</p>
        <div className="space-y-6"><MoscaTable /><ArrivalTable /><InventoryTable /><PlanTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/migration-timeline-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/post-quantum-crypto-lab" className="text-quantum hover:underline">Post-Quantum Crypto Lab</Link></li>
          <li><Link href="/lattice-problems-lab" className="text-quantum hover:underline">Lattice Problems Lab</Link></li>
          <li><Link href="/shor-resource-lab" className="text-quantum hover:underline">Shor Resource Lab</Link></li>
          <li><Link href="/grover-attack-lab" className="text-quantum hover:underline">Grover Attack Lab</Link></li>
          <li><Link href="/dictionary/post-quantum-cryptography" className="text-quantum hover:underline">Dictionary: post-quantum cryptography</Link></li>
          <li><Link href="/myths/bigger-rsa-keys-make-it-quantum-safe" className="text-quantum hover:underline">Myth: bigger RSA keys make it quantum-safe</Link></li>
          <li><Link href="/myths/post-quantum-and-quantum-cryptography-same" className="text-quantum hover:underline">Myth: post-quantum and quantum cryptography are the same</Link></li>
          <li><Link href="/calculators/rsa-break-resource-estimator" className="text-quantum hover:underline">Calculator: RSA break resource estimator</Link></li>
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
