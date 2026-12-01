import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { guides, references, GROVER_REVIEWED } from "@/lib/content/groverGuides";
import { SuccessTable, ScaleTable } from "@/components/GroverTables";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = guides.find((x) => x.slug === params.slug);
  if (!g) return {};
  return {
    title: `${g.title} | ${SITE_NAME}`,
    description: g.summary,
    alternates: { canonical: `/grovers-builder/${g.slug}` },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const idx = guides.findIndex((x) => x.slug === params.slug);
  if (idx < 0) return notFound();
  const g = guides[idx];
  const related = g.related.map((s) => guides.find((x) => x.slug === s)).filter((x): x is (typeof guides)[number] => !!x);
  const prev = guides[(idx - 1 + guides.length) % guides.length];
  const next = guides[(idx + 1) % guides.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: g.title,
        description: g.summary,
        mainEntityOfPage: `${SITE_URL}/grovers-builder/${g.slug}`,
        author: { "@type": "Organization", name: SITE_NAME },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      { "@type": "FAQPage", mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/grovers-builder" className="hover:underline">Grover’s Algorithm Lab</Link> / Guides</nav>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-2">{g.title}</h1>
      <p className="text-ink-muted mb-1 leading-relaxed">{g.summary}</p>
      <p className="text-xs text-ink-soft mb-8">{g.minutes} min read · reviewed {GROVER_REVIEWED}</p>

      {g.sections.map((s) => (
        <section key={s.h} className="mb-8">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">{s.h}</h2>
          {s.p?.map((t, i) => <p key={i} className="text-sm text-ink-muted leading-relaxed mb-3">{t}</p>)}
          {s.formula && <div className="rounded-lg bg-line/30 p-3 mb-3">{s.formula.map((f) => <p key={f} className="font-mono text-sm text-ink">{f}</p>)}</div>}
          {s.list && <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1.5 mb-3">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          {s.success && <SuccessTable n={s.success.n} M={s.success.M} maxK={s.success.maxK} />}
          {s.scale && <ScaleTable />}
          {s.callout && <p className="rounded-xl border border-quantum bg-quantum-50 p-4 text-sm text-ink-muted">{s.callout}</p>}
        </section>
      ))}

      <section className="mb-8 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Try it</h2>
        <ul className="space-y-1 text-sm">{g.tryIt.map((t) => <li key={t.href + t.label}><Link href={t.href} className="text-quantum hover:underline">{t.label}</Link></li>)}</ul>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-3">Questions</h2>
        {g.faq.map((f) => (
          <div key={f.q} className="mb-3">
            <h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3>
            <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
          </div>
        ))}
      </section>

      {related.length > 0 && (
        <section className="mb-8">
          <h2 className="font-serif text-lg font-semibold text-ink mb-2">Read next</h2>
          <ul className="space-y-1 text-sm">{related.map((r) => <li key={r.slug}><Link href={`/grovers-builder/${r.slug}`} className="text-quantum hover:underline">{r.title}</Link></li>)}</ul>
        </section>
      )}

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Sources and further reading</h2>
        <ul className="space-y-1.5 text-xs text-ink-muted">
          {references.map((r) => <li key={r.label}>{r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}</li>)}
        </ul>
      </section>

      <div className="flex justify-between text-sm border-t border-line pt-4">
        <Link href={`/grovers-builder/${prev.slug}`} className="text-quantum hover:underline">← {prev.title.split(":")[0]}</Link>
        <Link href={`/grovers-builder/${next.slug}`} className="text-quantum hover:underline">{next.title.split(":")[0]} →</Link>
      </div>
    </div>
  );
}
