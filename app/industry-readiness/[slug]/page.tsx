import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  readiness,
  getReadiness,
  stageInfo,
  scoreLabels,
  commonVendorQs,
  READINESS_REVIEWED,
} from "@/lib/content/industryReadiness";
import { industries } from "@/lib/content/industries";
import { SITE_NAME, SITE_URL } from "@/lib/siteInfo";

export const dynamicParams = false;

export function generateStaticParams() {
  return readiness.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = getReadiness(params.slug);
  if (!r) return {};
  return {
    title: `Is ${r.label} Quantum-Ready? Readiness Assessment | ${SITE_NAME}`,
    description: `${r.verdict} Includes best bets, what not to expect, a 90-day plan and vendor questions for ${r.label.toLowerCase()}.`,
    alternates: { canonical: `/industry-readiness/${r.slug}` },
  };
}

function Bar({ label, v }: { label: string; v: number }) {
  return (
    <div>
      <p className="text-xs text-ink-muted mb-1">{label}</p>
      <div className="h-2 rounded bg-line"><div className="h-2 rounded bg-quantum" style={{ width: `${(v / 5) * 100}%` }} /></div>
      <p className="font-mono text-xs mt-1 text-ink">{v}/5</p>
    </div>
  );
}

const mat = {
  early: "Early research",
  piloting: "Active piloting",
  promising: "Most promising",
} as const;

export default function Page({ params }: { params: { slug: string } }) {
  const r = getReadiness(params.slug);
  if (!r) return notFound();
  const ind = industries.find((i) => i.slug === r.slug);
  const related = (ind?.relatedIndustries ?? [])
    .map((s) => readiness.find((x) => x.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const faq = (ind?.faq ?? []).slice(0, 4);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `Is ${r.label} quantum-ready?`,
      description: r.verdict,
      author: { "@type": "Person", name: "Ajithkumar Eswaran" },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}/industry-readiness/${r.slug}`,
    },
    ...(faq.length
      ? [{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }]
      : []),
  ];

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Industry Readiness</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Is {r.label} quantum-ready?</h1>
      <p className="font-mono text-xs uppercase tracking-wide text-quantum mb-4">Recommended stage: {stageInfo[r.stage].label}</p>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-6">{r.verdict}</p>
      <p className="text-sm text-ink-muted max-w-2xl mb-8">{stageInfo[r.stage].meaning}</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mb-12">
        <Bar label={scoreLabels.fit} v={r.scores.fit} />
        <Bar label={scoreLabels.hardware} v={r.scores.hardware} />
        <Bar label={scoreLabels.evidence} v={r.scores.evidence} />
        <Bar label={scoreLabels.urgency} v={r.scores.urgency} />
      </div>

      <section className="max-w-2xl mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Where quantum could matter</h2>
        <div className="space-y-3">
          {r.bestBets.map((b) => (
            <div key={b.name} className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-semibold text-ink text-sm">{b.name}</h3>
                <span className="font-mono text-[10px] uppercase tracking-wide text-quantum shrink-0">{mat[b.maturity]}</span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">{b.why}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-2xl mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">What not to expect</h2>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">
          {r.notYet.map((n) => (<li key={n}>{n}</li>))}
        </ul>
      </section>

      {ind?.useCases && ind.useCases.length > 0 && (
        <section className="max-w-2xl mb-12">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-2">Reality check by use case</h2>
          <p className="text-sm text-ink-muted mb-4">
            Summarised from our{" "}
            <Link href={`/industries/${r.slug}`} className="text-quantum hover:underline">full industry guide</Link>, which has the problem, the
            quantum approach and the algorithms for each.
          </p>
          <div className="space-y-3">
            {ind.useCases.map((u) => (
              <div key={u.title} className="rounded-xl border border-line bg-surface p-5">
                <h3 className="font-semibold text-ink text-sm mb-1">{u.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{u.reality}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {ind?.timeline && (
        <section className="max-w-2xl mb-12">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Realistic timeline</h2>
          <ol className="border-l-2 border-quantum-100 space-y-4 pl-5">
            {ind.timeline.map((t) => (
              <li key={t.horizon} className="relative">
                <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full bg-quantum" />
                <p className="font-mono text-xs text-quantum">{t.horizon}</p>
                <p className="text-sm text-ink-muted leading-relaxed">{t.outlook}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {ind?.obstacles && (
        <section className="max-w-2xl mb-12">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Main obstacles</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2">
            {ind.obstacles.map((o) => (<li key={o}>{o}</li>))}
          </ul>
        </section>
      )}

      <section className="max-w-2xl mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">What to do now</h2>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2">
          {r.doNow.map((d) => (<li key={d}>{d}</li>))}
        </ul>
      </section>

      <section className="max-w-2xl mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Your first 90 days</h2>
        <ol className="space-y-3">
          {r.ninety.map((n, i) => (
            <li key={n} className="flex gap-3 rounded-xl border border-line bg-surface p-4">
              <span className="font-mono text-quantum text-sm shrink-0">{i + 1}</span>
              <span className="text-sm text-ink-muted leading-relaxed">{n}</span>
            </li>
          ))}
        </ol>
        <p className="text-sm text-ink-muted mt-4"><strong>Who to involve:</strong> {r.teams.join(", ")}.</p>
      </section>

      <section className="max-w-2xl mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Questions to ask vendors</h2>
        <p className="text-sm text-ink-muted mb-2">For this industry:</p>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1 mb-4">
          {r.vendorQs.map((q) => (<li key={q}>{q}</li>))}
        </ul>
        <p className="text-sm text-ink-muted mb-2">For any quantum vendor:</p>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">
          {commonVendorQs.map((q) => (<li key={q}>{q}</li>))}
        </ul>
      </section>

      {faq.length > 0 && (
        <section className="max-w-2xl mb-12">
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
      )}

      <div className="max-w-2xl rounded-2xl bg-quantum-50 border border-quantum-100 p-8 mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-3">Go deeper</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href={`/industries/${r.slug}`} className="text-quantum hover:underline">→ Full industry guide: {r.label}</Link>
          <Link href="/hype-cycle" className="text-quantum hover:underline">→ Hype cycle tracker</Link>
          <Link href="/dictionary/post-quantum-cryptography" className="text-quantum hover:underline">→ Post-quantum cryptography</Link>
          <Link href="/jobs" className="text-quantum hover:underline">→ Quantum jobs</Link>
        </div>
      </div>

      {related.length > 0 && (
        <section className="max-w-2xl mb-10">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related industries</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {related.map((x) => (
              <Link key={x.slug} href={`/industry-readiness/${x.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
                <p className="text-sm font-medium text-ink">{x.label}</p>
                <p className="text-[11px] font-mono text-ink-soft mt-1">{stageInfo[x.stage].short}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <p className="text-xs text-ink-soft max-w-2xl mb-6">
        Reviewed {READINESS_REVIEWED}. Scores and stages are editorial judgements and not professional advice. See our{" "}
        <Link href="/editorial-policy" className="text-quantum hover:underline">editorial policy</Link> to request a correction.
      </p>
      <Link href="/industry-readiness" className="text-quantum hover:underline text-sm">← All industries</Link>
    </article>
  );
        }
