import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { guides, references, QFT_REVIEWED } from "@/lib/content/qftGuides";
import { RotationTable, QpeGridTable, QpeQubitsTable, GateCostTable, AqftTable, PeriodTable, BasisPhaseTable } from "@/components/QftTables";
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
    alternates: { canonical: `/qft-phase-estimation-lab/${g.slug}` },
  };
}

function Table({ kind }: { kind: string }) {
  switch (kind) {
    case "rotations": return <RotationTable />;
    case "basis": return <BasisPhaseTable />;
    case "qpegrid": return <QpeGridTable />;
    case "qpequbits": return <QpeQubitsTable />;
    case "cost": return <GateCostTable />;
    case "aqft": return <AqftTable />;
    case "period": return <PeriodTable />;
    default: return null;
  }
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
        mainEntityOfPage: `${SITE_URL}/qft-phase-estimation-lab/${g.slug}`,
        author: { "@type": "Organization", name: SITE_NAME },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      { "@type": "FAQPage", mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/qft-phase-estimation-lab" className="hover:underline">QFT and Phase Estimation Lab</Link> / Guides</nav>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-2">{g.title}</h1>
      <p className="text-ink-muted mb-1 leading-relaxed">{g.summary}</p>
      <p className="text-xs text-ink-soft mb-8">{g.minutes} min read · reviewed {QFT_REVIEWED}</p>

      {g.sections.map((s) => (
        <section key={s.h} className="mb-8">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">{s.h}</h2>
          {s.p?.map((t, i) => <p key={i} className="text-sm text-ink-muted leading-relaxed mb-3">{t}</p>)}
          {s.formula && <div className="rounded-lg bg-line/30 p-3 mb-3 overflow-x-auto">{s.formula.map((x) => <p key={x} className="font-mono text-sm text-ink whitespace-pre">{x}</p>)}</div>}
          {s.list && <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1.5 mb-3">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          {s.code && <pre className="rounded-lg bg-line/30 p-3 mb-3 overflow-x-auto text-xs font-mono text-ink whitespace-pre">{s.code}</pre>}
          {s.table && <div className="mb-3"><Table kind={s.table} /></div>}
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
          <ul className="space-y-1 text-sm">{related.map((r) => <li key={r.slug}><Link href={`/qft-phase-estimation-lab/${r.slug}`} className="text-quantum hover:underline">{r.title}</Link></li>)}</ul>
        </section>
      )}

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Sources and further reading</h2>
        <ul className="space-y-1.5 text-xs text-ink-muted">
          {references.map((r) => <li key={r.label}>{r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}</li>)}
        </ul>
        <p className="text-xs text-ink-soft mt-2">Check the original sources for exact citations.</p>
      </section>

      <div className="flex justify-between text-sm border-t border-line pt-4">
        <Link href={`/qft-phase-estimation-lab/${prev.slug}`} className="text-quantum hover:underline">← {prev.title.split(":")[0]}</Link>
        <Link href={`/qft-phase-estimation-lab/${next.slug}`} className="text-quantum hover:underline">{next.title.split(":")[0]} →</Link>
      </div>
    </div>
  );
}
