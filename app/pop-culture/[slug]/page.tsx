import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { entries, TONE_LABEL, POP_REVIEWED, type Tone } from "@/lib/content/popCulture";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const dynamicParams = false;

export function generateStaticParams() {
  return entries.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const e = entries.find((x) => x.slug === params.slug);
  if (!e) return {};
  return {
    title: `${e.title} (${e.year}): Is the Quantum Science Real? | ${SITE_NAME}`,
    description: `${e.title}: what it says about quantum physics, what is real, what is invented. Verdict: ${e.verdict}.`,
    alternates: { canonical: `/pop-culture/${e.slug}` },
  };
}

const toneColor: Record<Tone, string> = { grounded: "text-quantum", mixed: "text-ink", magic: "text-collapse", none: "text-ink-muted" };

export default function Page({ params }: { params: { slug: string } }) {
  const idx = entries.findIndex((x) => x.slug === params.slug);
  if (idx < 0) return notFound();
  const e = entries[idx];
  const prev = entries[(idx - 1 + entries.length) % entries.length];
  const next = entries[(idx + 1) % entries.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: `${e.title} (${e.year}): quantum science fact-check`,
        description: e.takeaway,
        mainEntityOfPage: `${SITE_URL}/pop-culture/${e.slug}`,
        author: { "@type": "Organization", name: SITE_NAME },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      { "@type": "FAQPage", mainEntity: e.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/pop-culture" className="hover:underline">Quantum in Pop Culture</Link> / {e.title}</nav>
      <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft mb-1">{e.kind} · {e.year}</p>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-3">{e.title}</h1>
      <p className="mb-2"><span className={`font-mono text-[11px] uppercase tracking-wide rounded-full px-2.5 py-1 ${toneColor[e.tone]} bg-paper border border-line`}>{e.verdict}</span> <span className="text-xs text-ink-soft ml-2">{TONE_LABEL[e.tone]}</span></p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {POP_REVIEWED}</p>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">The story in one paragraph</h2>
        <p className="text-sm text-ink-muted leading-relaxed">{e.premise}</p>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">What it says about quantum physics</h2>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1.5">{e.says.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-quantum mb-2">What is real</h2>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1.5">{e.real.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-collapse mb-2">What is invented or wrong</h2>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1.5">{e.fiction.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      <section className="mb-8 rounded-xl border border-quantum bg-quantum-50 p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-1">Bottom line</h2>
        <p className="text-sm text-ink-muted leading-relaxed">{e.takeaway}</p>
      </section>

      <section className="mb-8 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Learn the real version</h2>
        <ul className="space-y-1 text-sm">{e.learn.map((l) => <li key={l.href + l.label}><Link href={l.href} className="text-quantum hover:underline">{l.label}</Link></li>)}</ul>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-3">Questions</h2>
        {e.faq.map((f) => (
          <div key={f.q} className="mb-3"><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>
        ))}
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Sources</h2>
        <ul className="space-y-1.5 text-xs text-ink-muted">
          {e.sources.map((s) => <li key={s.label}>{s.href ? <a href={s.href} rel="noopener noreferrer" target="_blank" className="text-quantum hover:underline">{s.label}</a> : s.label}</li>)}
        </ul>
        <p className="text-xs text-ink-soft mt-2">Plot points are described from memory unless a source is listed. Check the film or series for exact details.</p>
      </section>

      <div className="flex justify-between text-sm border-t border-line pt-4">
        <Link href={`/pop-culture/${prev.slug}`} className="text-quantum hover:underline">← {prev.title}</Link>
        <Link href={`/pop-culture/${next.slug}`} className="text-quantum hover:underline">{next.title} →</Link>
      </div>
    </div>
  );
          }
