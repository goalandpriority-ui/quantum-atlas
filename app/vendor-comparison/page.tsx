import Link from "next/link";
import { companies } from "@/lib/content/companies";
import {
  vendors,
  modalityInfo,
  accessRoutes,
  criteria,
  pilotSteps,
  mistakes,
  faq,
  VENDORS_REVIEWED,
  Modality,
} from "@/lib/content/vendors";
import VendorExplorer, { VendorRow } from "@/components/VendorExplorer";
import VendorWizard from "@/components/VendorWizard";

export const metadata = {
  title: "Quantum Vendor Comparison: IBM, Google, IonQ, Quantinuum, D-Wave and More | QuantumAtlas",
  description:
    "Compare 20 quantum computing vendors side by side: technology, access, strengths, challenges, who each suits and what to verify. Includes a vendor finder, access routes and a fair pilot playbook.",
  alternates: { canonical: "/vendor-comparison" },
};

const order: Modality[] = ["superconducting", "trapped-ion", "neutral-atom", "photonic", "annealing", "bosonic", "topological", "software"];

export default function VendorComparisonPage() {
  const rows: VendorRow[] = vendors
    .map((v) => {
      const c = companies.find((x) => x.slug === v.slug);
      if (!c) return null;
      return {
        slug: v.slug,
        name: c.name.replace(" (Google Quantum AI)", ""),
        hq: c.headquarters,
        technology: c.technology,
        funding: c.funding,
        kind: v.kind,
        modality: v.modality,
        modalityLabel: modalityInfo[v.modality].label,
        tags: v.tags,
        access: v.access,
        scores: v.scores,
        chooseIf: v.chooseIf,
        skipIf: v.skipIf,
        verify: v.verify,
        strengths: (c.strengths ?? []).slice(0, 3),
        challenges: (c.challenges ?? []).slice(0, 3),
      } as VendorRow;
    })
    .filter((r): r is VendorRow => r !== null);

  const wizardVendors = rows.map((r) => ({
    slug: r.slug,
    name: r.name,
    tags: r.tags,
    scores: r.scores,
    kind: r.kind,
    chooseIf: r.chooseIf,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Decision Tool</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Which Quantum Vendor Should You Pilot With?</h1>
      <p className="text-ink-muted max-w-3xl leading-relaxed mb-3">
        There is no single best quantum computer. The right vendor depends on what you want to do, what you can spend, and how much
        evidence you need. This guide compares {rows.length} companies on technology, access, strengths and challenges, tells you who
        each suits, and gives a short playbook for running a pilot you can trust.
      </p>
      <p className="text-sm text-ink-muted max-w-3xl mb-10">
        Reviewed {VENDORS_REVIEWED}. Company facts come from our{" "}
        <Link href="/companies" className="text-quantum hover:underline">company profiles</Link>, which carry their own update dates.
        Scores and “choose if” advice are editorial judgements, and access terms change often, so check each vendor’s site before you commit.
        Not investment advice. See our <Link href="/editorial-policy" className="text-quantum hover:underline">editorial policy</Link>.
      </p>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Find your shortlist</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4">Three questions, and a shortlist of vendors to look at first.</p>
        <VendorWizard vendors={wizardVendors} />
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Compare vendors</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-5">
          Filter by what you want to do, then tick up to three vendors to see them side by side. The dots score maturity of the offering,
          size of the surrounding ecosystem, ease of access for learners, and readiness for enterprise customers.
        </p>
        <VendorExplorer rows={rows} />
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The technologies behind the vendors</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-5">
          Vendors differ first by how they build a qubit. Each approach has trade-offs, and none has clearly won.
          For a deeper look, see the <Link href="/hardware" className="text-quantum hover:underline">hardware database</Link>.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {order.map((m) => {
            const i = modalityInfo[m];
            const names = rows.filter((r) => r.modality === m).map((r) => r.name);
            return (
              <div key={m} className="rounded-xl border border-line bg-surface p-5">
                <h3 className="font-serif text-lg font-semibold text-ink mb-1">{i.label}</h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-3">{i.how}</p>
                <p className="font-mono text-[11px] uppercase text-quantum mb-1">Strengths</p>
                <ul className="list-disc pl-4 text-xs text-ink-muted space-y-1 mb-3">{i.strengths.map((s) => (<li key={s}>{s}</li>))}</ul>
                <p className="font-mono text-[11px] uppercase text-collapse mb-1">Limits</p>
                <ul className="list-disc pl-4 text-xs text-ink-muted space-y-1 mb-3">{i.limits.map((s) => (<li key={s}>{s}</li>))}</ul>
                <p className="text-xs text-ink-muted mb-1"><strong>Suits:</strong> {i.suits}</p>
                {names.length > 0 && <p className="text-xs text-ink-soft">Here: {names.join(", ")}</p>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">How to get access</h2>
        <div className="space-y-3">
          {accessRoutes.map((a) => (
            <div key={a.name} className="rounded-xl border border-line bg-surface p-4">
              <p className="font-semibold text-ink text-sm mb-1">{a.name}</p>
              <p className="text-sm text-ink-muted leading-relaxed">{a.text}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-ink-muted mt-4 leading-relaxed">
          If you are learning, start with the <Link href="/frameworks" className="text-quantum hover:underline">frameworks guide</Link> and
          the <Link href="/circuit-builder" className="text-quantum hover:underline">circuit builder</Link>, then try a free tier.
          Students in India and Singapore can find free routes in our <Link href="/tracks" className="text-quantum hover:underline">country learning tracks</Link>.
        </p>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">What to weigh when you choose</h2>
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs font-mono uppercase text-ink-muted">
              <tr><th className="p-3">Criterion</th><th className="p-3">Weight</th><th className="p-3">What to ask</th></tr>
            </thead>
            <tbody>
              {criteria.map((c) => (
                <tr key={c.name} className="border-t border-line align-top">
                  <td className="p-3 text-ink">{c.name}</td>
                  <td className="p-3 text-ink-muted whitespace-nowrap">{c.weight}</td>
                  <td className="p-3 text-ink-muted">{c.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">How to run a fair pilot</h2>
        <ol className="space-y-3">
          {pilotSteps.map((s, i) => (
            <li key={s.title} className="flex gap-3 rounded-xl border border-line bg-surface p-4">
              <span className="font-mono text-quantum text-sm shrink-0">{i + 1}</span>
              <span className="text-sm text-ink-muted leading-relaxed"><strong className="text-ink">{s.title}.</strong> {s.text}</span>
            </li>
          ))}
        </ol>
        <h3 className="font-semibold text-ink mt-6 mb-2">Common mistakes</h3>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">
          {mistakes.map((m) => (<li key={m}>{m}</li>))}
        </ul>
        <p className="text-sm text-ink-muted mt-4">
          See also <Link href="/industry-readiness" className="text-quantum hover:underline">industry readiness</Link> and{" "}
          <Link href="/news/how-to-read-quantum-news" className="text-quantum hover:underline">how to read quantum news</Link>.
        </p>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-ink mb-1">{f.q}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Related</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/companies" className="text-quantum hover:underline">→ All company profiles</Link>
          <Link href="/hardware" className="text-quantum hover:underline">→ Hardware database</Link>
          <Link href="/compare" className="text-quantum hover:underline">→ Compare quantum technologies</Link>
          <Link href="/hype-cycle" className="text-quantum hover:underline">→ Hype cycle tracker</Link>
          <Link href="/investment-tracker" className="text-quantum hover:underline">→ Investment tracker</Link>
        </div>
      </div>
    </div>
  );
}
